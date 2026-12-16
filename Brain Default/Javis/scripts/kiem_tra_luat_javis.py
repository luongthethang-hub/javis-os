#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Máy kiểm cấu trúc brain Javis theo 7 luật C1..C7.

Mục đích: chặn tái phát "luật phình" trong brain Javis. Script chỉ đọc
agents/, workflows/, skills/, Javis/loops/ và chỉ ghi đúng một file báo cáo.

Luật:
    C1  Frontmatter đọc được và đủ trường bắt buộc theo loại file.
    C2  Mọi agent/verify_agent trong workflow phải có trong agents/.
    C3  verify_agent trong cùng bước phải khác agent.
    C4  Không còn chuỗi chết; dòng phủ định chỉ ghi WARN.
    C5  Ngân sách: thân agent, số skill, số bước, max_retries, thân workflow.
    C6  Mọi skill agent khai phải có skills/<slug>/SKILL.md.
    C7  owner_chat của loop phải khớp ^[a-z_]+:\\S+$.

Dòng phát hiện in ra theo khuôn: MỨC | LUẬT | file:dòng | mô tả

Exit code: 0 khi không có FAIL, 1 khi có FAIL, 2 khi thiếu brain/PyYAML.
"""

from __future__ import annotations

import argparse
import datetime as dt
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.stderr.write("LỖI: thiếu PyYAML (cần gói yaml, không cài thêm gì khác)\n")
    raise SystemExit(2)


RULES: tuple[str, ...] = ("C1", "C2", "C3", "C4", "C5", "C6", "C7")

RULE_TITLES: dict[str, str] = {
    "C1": "Frontmatter và trường bắt buộc",
    "C2": "Tham chiếu agent có thật",
    "C3": "verify_agent khác agent",
    "C4": "Chuỗi chết",
    "C5": "Ngân sách",
    "C6": "Skill có SKILL.md",
    "C7": "owner_chat của loop",
}

DEAD_STRINGS: tuple[str, ...] = (
    
    
    "javis_antigravity_delegate",
    "A2A Bus",
)

# Slug ngoài hệ thống mà workflow hay trỏ tới. Chỉ tính khi không có trong agents/.
EXTERNAL_SLUGS: frozenset[str] = frozenset(
    {"grok", "antigravity", "perplexity", "dola", "deepseek"}
)

# Dấu hiệu câu phủ định: chuỗi chết chỉ là ghi chú, không phải lệnh thật.
NEGATION_MARKERS: tuple[str, ...] = ("không", "cấm", "thay cho", "đã nghỉ")

REQUIRED: dict[str, tuple[str, ...]] = {
    "agent": ("name", "slug", "role", "skills"),
    "workflow": ("name", "slug"),
    "loop": ("name", "slug", "enabled", "interval_min", "owner_chat"),
}

AGENT_BODY_MAX = 6000
AGENT_SKILLS_MAX = 10
WORKFLOW_STEPS_MAX = 6
MAX_RETRIES_MAX = 2
WORKFLOW_BODY_MAX = 3000
OWNER_CHAT_RE = re.compile(r"^[a-z_]+:\S+$")


@dataclass
class Finding:
    level: str
    rule: str
    rel: str
    line: int
    message: str

    def render(self) -> str:
        return f"{self.level} | {self.rule} | {self.rel}:{self.line} | {self.message}"


@dataclass
class Doc:
    path: Path
    rel: str
    lines: list[str]
    fm_text: str | None
    fm_lines: list[str]
    closing: int  # dòng đóng frontmatter, 1-based; 0 nếu không có
    body: str
    body_line: int
    data: dict[str, Any] | None = None
    fm_error: tuple[int, str] | None = None


def read_doc(path: Path, root: Path) -> Doc:
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    rel = path.relative_to(root).as_posix()

    if not lines or lines[0].strip() != "---":
        return Doc(
            path=path,
            rel=rel,
            lines=lines,
            fm_text=None,
            fm_lines=[],
            closing=0,
            body=text,
            body_line=1,
            data=None,
            fm_error=(1, "thiếu khối frontmatter mở đầu file"),
        )

    closing = 0
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            closing = i + 1
            break

    if closing == 0:
        return Doc(
            path=path,
            rel=rel,
            lines=lines,
            fm_text="\n".join(lines[1:]),
            fm_lines=lines[1:],
            closing=0,
            body="",
            body_line=1,
            data=None,
            fm_error=(1, "thiếu dấu --- đóng frontmatter"),
        )

    fm_lines = lines[1 : closing - 1]
    fm_text = "\n".join(fm_lines)
    body = "\n".join(lines[closing:])
    doc = Doc(
        path=path,
        rel=rel,
        lines=lines,
        fm_text=fm_text,
        fm_lines=fm_lines,
        closing=closing,
        body=body,
        body_line=closing + 1,
    )

    try:
        loaded = yaml.safe_load(fm_text)
    except yaml.YAMLError as exc:
        mark = getattr(exc, "problem_mark", None)
        line = 2 + mark.line if mark is not None else 2
        line = max(2, min(line, closing))
        detail = getattr(exc, "problem", None) or str(exc).splitlines()[0]
        doc.fm_error = (line, f"YAML không phân tích được: {detail}".strip())
        return doc

    if loaded is None:
        loaded = {}
    if not isinstance(loaded, dict):
        doc.fm_error = (2, "frontmatter không phải ánh xạ YAML")
        return doc

    doc.data = loaded
    return doc


def is_int(value: Any) -> bool:
    return isinstance(value, int) and not isinstance(value, bool)


def coerce_int(value: Any) -> int | None:
    if is_int(value):
        return int(value)
    if isinstance(value, str) and value.strip().lstrip("+-").isdigit():
        return int(value.strip())
    return None


class Checker:
    def __init__(self, brain: Path) -> None:
        self.brain = brain
        self.findings: list[Finding] = []
        self._seen: set[tuple[str, str, str, int, str]] = set()
        self.counts = {"agents": 0, "workflows": 0, "loops": 0, "skills": 0}
        self._step_starts: dict[Path, list[int]] = {}

    # ------------------------------------------------------------- tiện ích

    def add(self, level: str, rule: str, rel: str, line: int, message: str) -> None:
        line = max(int(line), 1)
        key = (level, rule, rel, line, message)
        if key in self._seen:
            return
        self._seen.add(key)
        self.findings.append(Finding(level, rule, rel, line, message))

    def sorted_findings(self) -> list[Finding]:
        order = {rule: i for i, rule in enumerate(RULES)}
        return sorted(
            self.findings,
            key=lambda f: (order.get(f.rule, 99), f.rel, f.line, f.level, f.message),
        )

    def rule_counts(self, rule: str) -> tuple[int, int]:
        fails = sum(1 for f in self.findings if f.rule == rule and f.level == "FAIL")
        warns = sum(1 for f in self.findings if f.rule == rule and f.level == "WARN")
        return fails, warns

    def field_line(self, doc: Doc, key: str) -> int:
        pat = re.compile(r"^\s*(?:-\s*)?" + re.escape(key) + r"\s*:")
        limit = doc.closing - 1 if doc.closing else 0
        for idx, text in enumerate(doc.lines[:limit], start=1):
            if pat.match(text):
                return idx
        return 2 if doc.closing else 1

    def item_line(self, doc: Doc, value: str) -> int:
        pat = re.compile(r"^\s*-\s*" + re.escape(value) + r"\s*$")
        limit = doc.closing - 1 if doc.closing else 0
        for idx, text in enumerate(doc.lines[:limit], start=1):
            if pat.match(text):
                return idx
        return self.field_line(doc, "skills")

    def step_starts_of(self, doc: Doc) -> list[int]:
        if doc.path in self._step_starts:
            return self._step_starts[doc.path]
        starts: list[int] = []
        limit = doc.closing - 1 if doc.closing else 0
        for idx in range(1, limit):
            if re.match(r"^\s*-\s*agent\s*:", doc.lines[idx]):
                starts.append(idx)
        self._step_starts[doc.path] = starts
        return starts

    def step_line(self, doc: Doc, index: int) -> int:
        starts = self.step_starts_of(doc)
        if 0 <= index < len(starts):
            return starts[index] + 1
        return self.field_line(doc, "steps")

    def key_in_step(self, doc: Doc, index: int, key: str) -> int:
        starts = self.step_starts_of(doc)
        if not (0 <= index < len(starts)):
            return self.field_line(doc, "steps")
        start = starts[index]
        end = starts[index + 1] if index + 1 < len(starts) else max(doc.closing - 1, start + 1)
        pat = re.compile(r"^\s*" + re.escape(key) + r"\s*:")
        for idx in range(start, end):
            if pat.match(doc.lines[idx]):
                return idx + 1
        return start + 1

    # --------------------------------------------------------------- nạp file

    def md_docs(self, sub: str) -> list[Doc] | None:
        folder = self.brain / sub
        if not folder.is_dir():
            self.add("FAIL", "C1", sub + "/", 1, f"thiếu thư mục {sub}/")
            return None
        return [read_doc(p, self.brain) for p in sorted(folder.glob("*.md"))]

    def run(self) -> None:
        agent_docs = self.md_docs("agents") or []
        workflow_docs = self.md_docs("workflows") or []
        loop_docs = self.md_docs("Javis/loops") or []

        skills_root = self.brain / "skills"
        skill_dirs: list[Path] = []
        if not skills_root.is_dir():
            self.add("FAIL", "C1", "skills/", 1, "thiếu thư mục skills/")
        else:
            skill_dirs = sorted(d for d in skills_root.iterdir() if d.is_dir())

        self.counts["agents"] = len(agent_docs)
        self.counts["workflows"] = len(workflow_docs)
        self.counts["loops"] = len(loop_docs)
        self.counts["skills"] = len(skill_dirs)

        agent_slugs: set[str] = {doc.path.stem for doc in agent_docs}
        for doc in agent_docs:
            slug = (doc.data or {}).get("slug")
            if isinstance(slug, str) and slug.strip():
                agent_slugs.add(slug.strip())

        for doc in agent_docs:
            self.check_frontmatter(doc, "agent")
            self.check_dead_strings(doc)
            self.check_agent_budget_and_skills(doc)

        for doc in workflow_docs:
            self.check_frontmatter(doc, "workflow")
            self.check_dead_strings(doc)
            self.check_workflow_refs(doc, agent_slugs)
            self.check_external_slugs(doc, agent_slugs)
            self.check_workflow_budget(doc)

        for doc in loop_docs:
            self.check_frontmatter(doc, "loop")
            self.check_loop_owner(doc)

    # ------------------------------------------------------------------ C1

    def check_frontmatter(self, doc: Doc, kind: str) -> None:
        if doc.fm_text is None or doc.fm_error:
            line, message = doc.fm_error or (1, "frontmatter không đọc được")
            self.add("FAIL", "C1", doc.rel, line, message)
            return

        data = doc.data or {}
        start = 2 if doc.closing else 1

        for key in REQUIRED[kind]:
            if key not in data:
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    start,
                    f"thiếu trường bắt buộc '{key}' trong frontmatter {kind}",
                )

        if kind == "agent" and "skills" in data:
            skills = data.get("skills")
            if skills is not None and not isinstance(skills, list):
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    self.field_line(doc, "skills"),
                    "trường skills phải là danh sách",
                )

        if kind == "workflow":
            steps = data.get("steps", data.get("contract_steps"))
            if steps is None:
                self.add("FAIL", "C1", doc.rel, start, "workflow cần 'steps' hoặc 'contract_steps'")
            elif not isinstance(steps, list):
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    self.field_line(doc, "steps"),
                    "steps hoặc contract_steps phải là danh sách",
                )

        if kind == "loop" and "interval_min" in data:
            value = data.get("interval_min")
            if not is_int(value):
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    self.field_line(doc, "interval_min"),
                    "interval_min phải là số nguyên",
                )

    # ------------------------------------------------------------------ C2/C3

    def steps_of(self, doc: Doc) -> list[Any]:
        if doc.data is None:
            return []
        steps = doc.data.get("steps")
        if not isinstance(steps, list):
            steps = doc.data.get("contract_steps")
        return steps if isinstance(steps, list) else []

    def check_workflow_refs(self, doc: Doc, agent_slugs: set[str]) -> None:
        if doc.data is None or doc.fm_error:
            return  # C1 đã báo, không kiểm tiếp phần phụ thuộc frontmatter
        steps = self.steps_of(doc)
        for index, step in enumerate(steps):
            line = self.step_line(doc, index)
            if not isinstance(step, dict):
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    line,
                    f"bước {index + 1} không phải ánh xạ YAML",
                )
                continue

            agent = step.get("agent")
            if agent is None or (isinstance(agent, str) and not agent.strip()):
                self.add("FAIL", "C2", doc.rel, line, f"bước {index + 1} thiếu agent")
            elif not isinstance(agent, str):
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    line,
                    f"agent ở bước {index + 1} phải là chuỗi",
                )
            else:
                agent = agent.strip()
                if agent not in agent_slugs:
                    self.add(
                        "FAIL",
                        "C2",
                        doc.rel,
                        line,
                        f"agent '{agent}' không có trong agents/",
                    )

            verify = step.get("verify_agent")
            if isinstance(verify, str) and verify.strip():
                verify = verify.strip()
                verify_line = self.key_in_step(doc, index, "verify_agent")
                if verify not in agent_slugs:
                    self.add(
                        "FAIL",
                        "C2",
                        doc.rel,
                        verify_line,
                        f"verify_agent '{verify}' không có trong agents/",
                    )
                if isinstance(agent, str) and verify == agent:
                    self.add(
                        "FAIL",
                        "C3",
                        doc.rel,
                        verify_line,
                        f"verify_agent trùng agent '{agent}' ở bước {index + 1}",
                    )
            elif verify is not None:
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    self.key_in_step(doc, index, "verify_agent"),
                    f"verify_agent ở bước {index + 1} phải là chuỗi",
                )

    # ------------------------------------------------------------------ C4

    def check_dead_strings(self, doc: Doc) -> None:
        for line_no, text in enumerate(doc.lines, start=1):
            hits = [token for token in DEAD_STRINGS if token in text]
            if not hits:
                continue
            joined = ", ".join(hits)
            if any(marker in text.lower() for marker in NEGATION_MARKERS):
                self.add(
                    "WARN",
                    "C4",
                    doc.rel,
                    line_no,
                    f"chuỗi chết nằm trong câu phủ định, chỉ ghi chú: {joined}",
                )
            else:
                self.add("FAIL", "C4", doc.rel, line_no, f"chuỗi chết: {joined}")

    def check_external_slugs(self, doc: Doc, agent_slugs: set[str]) -> None:
        """Áp dụng cùng C4 cho workflow trỏ tới slug ngoài hệ thống."""
        if doc.data is None or doc.fm_error:
            return
        for index, step in enumerate(self.steps_of(doc)):
            if not isinstance(step, dict):
                continue
            for key in ("agent", "verify_agent"):
                value = step.get(key)
                if not isinstance(value, str):
                    continue
                value = value.strip()
                if value in EXTERNAL_SLUGS and value not in agent_slugs:
                    line = (
                        self.step_line(doc, index)
                        if key == "agent"
                        else self.key_in_step(doc, index, key)
                    )
                    self.add(
                        "FAIL",
                        "C4",
                        doc.rel,
                        line,
                        f"workflow dùng slug ngoài agents/: '{value}' ở bước {index + 1}",
                    )

    # ------------------------------------------------------------------ C5

    def check_agent_budget_and_skills(self, doc: Doc) -> None:
        size = len(doc.body)
        if size > AGENT_BODY_MAX:
            self.add(
                "WARN",
                "C5",
                doc.rel,
                doc.body_line,
                f"thân agent {size} ký tự, vượt {AGENT_BODY_MAX}",
            )

        if doc.data is None or doc.fm_error:
            return

        skills = doc.data.get("skills")
        if isinstance(skills, list):
            count = len(skills)
            if count > AGENT_SKILLS_MAX:
                self.add(
                    "FAIL",
                    "C5",
                    doc.rel,
                    self.field_line(doc, "skills"),
                    f"agent khai {count} skill, vượt {AGENT_SKILLS_MAX}",
                )

            dirty = False
            for skill in skills:
                if not isinstance(skill, str) or not skill.strip():
                    dirty = True
                    continue
                slug = skill.strip()
                skill_file = self.brain / "skills" / slug / "SKILL.md"
                if not skill_file.is_file():
                    self.add(
                        "FAIL",
                        "C6",
                        doc.rel,
                        self.item_line(doc, slug),
                        f"skill '{slug}' không có skills/{slug}/SKILL.md",
                    )
            if dirty:
                self.add(
                    "FAIL",
                    "C1",
                    doc.rel,
                    self.field_line(doc, "skills"),
                    "trường skills chứa mục không phải chuỗi",
                )

    def check_workflow_budget(self, doc: Doc) -> None:
        size = len(doc.body)
        if size > WORKFLOW_BODY_MAX:
            self.add(
                "WARN",
                "C5",
                doc.rel,
                doc.body_line,
                f"thân workflow {size} ký tự, vượt {WORKFLOW_BODY_MAX}",
            )

        if doc.data is None or doc.fm_error:
            return

        steps = self.steps_of(doc)
        if len(steps) > WORKFLOW_STEPS_MAX:
            self.add(
                "FAIL",
                "C5",
                doc.rel,
                self.field_line(doc, "steps"),
                f"workflow có {len(steps)} bước, vượt {WORKFLOW_STEPS_MAX}",
            )

        for index, step in enumerate(steps):
            if not isinstance(step, dict):
                continue
            retries = coerce_int(step.get("max_retries"))
            if retries is not None and retries > MAX_RETRIES_MAX:
                self.add(
                    "FAIL",
                    "C5",
                    doc.rel,
                    self.key_in_step(doc, index, "max_retries"),
                    f"max_retries={retries} ở bước {index + 1}, vượt {MAX_RETRIES_MAX}",
                )

    # ------------------------------------------------------------------ C7

    def check_loop_owner(self, doc: Doc) -> None:
        if doc.data is None or doc.fm_error:
            return
        owner = doc.data.get("owner_chat")
        if owner is None:
            return  # C1 đã báo thiếu
        if not isinstance(owner, str) or not OWNER_CHAT_RE.fullmatch(owner):
            self.add(
                "FAIL",
                "C7",
                doc.rel,
                self.field_line(doc, "owner_chat"),
                f"owner_chat {owner!r} không khớp mẫu ^[a-z_]+:\\S+$",
            )


def build_report(
    brain: Path,
    script: Path,
    stamp: dt.datetime,
    checker: Checker,
    findings: list[Finding],
) -> str:
    fails = sum(1 for f in findings if f.level == "FAIL")
    warns = sum(1 for f in findings if f.level == "WARN")
    passed = sum(
        1 for rule in RULES if checker.rule_counts(rule)[0] == 0
    )
    counts = checker.counts

    rows: list[str] = []
    for rule in RULES:
        rf, rw = checker.rule_counts(rule)
        verdict = "ĐẠT" if rf == 0 else "CÓ LỖI"
        if rf == 0 and rw > 0:
            verdict = "ĐẠT, có cảnh báo"
        rows.append(f"| {rule} | {RULE_TITLES[rule]} | {rf} | {rw} | {verdict} |")

    detail: list[str] = []
    if findings:
        for f in findings:
            message = f.message.replace("|", "/").replace("\n", " ")
            detail.append(f"| {f.level} | {f.rule} | {f.rel}:{f.line} | {message} |")
    else:
        detail.append("| - | - | - | Không có phát hiện |")

    return "\n".join(
        [
            "# Kiểm tra luật brain Javis",
            "",
            f"- Brain: `{brain}`",
            f"- Thời điểm chạy: {stamp:%Y-%m-%d %H:%M:%S %z}",
            f"- Script: `{script}`",
            (
                f"- Đã quét: {counts['agents']} agent, {counts['workflows']} workflow, "
                f"{counts['loops']} loop, {counts['skills']} thư mục skill"
            ),
            "",
            "## Tổng hợp theo luật",
            "",
            "| Luật | Nội dung | FAIL | WARN | Kết luận |",
            "|---|---|---|---|---|",
            *rows,
            "",
            "## Phát hiện",
            "",
            "| Mức | Luật | Vị trí | Mô tả |",
            "|---|---|---|---|",
            *detail,
            "",
            "## Tổng kết",
            "",
            f"FAIL={fails} WARN={warns} PASS={passed}",
            "",
            (
                "PASS là số luật trong C1..C7 không có phát hiện FAIL. "
                "C4 quét chuỗi chết theo nghĩa đen trên cả frontmatter và thân file; "
                "dòng có dấu hiệu phủ định chỉ ghi WARN để tránh báo sai."
            ),
            "",
        ]
    )


def main(argv: list[str] | None = None) -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, OSError):
        pass

    default_brain = Path(__file__).resolve().parents[2]
    parser = argparse.ArgumentParser(
        description="Kiểm tra cấu trúc brain Javis theo 7 luật C1..C7."
    )
    parser.add_argument(
        "--brain",
        type=Path,
        default=default_brain,
        help=f"thư mục brain cần kiểm (mặc định: {default_brain})",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=None,
        help="file báo cáo markdown (mặc định: <brain>/reports/kiem-tra-luat-YYYYMMDD.md)",
    )
    args = parser.parse_args(argv)

    brain: Path = args.brain.expanduser().resolve()
    if not brain.is_dir():
        sys.stderr.write(f"LỖI: không thấy thư mục brain: {brain}\n")
        return 2

    now = dt.datetime.now().astimezone()
    report_path = (
        args.out.expanduser().resolve()
        if args.out
        else brain / "reports" / f"kiem-tra-luat-{now:%Y%m%d}.md"
    )

    checker = Checker(brain)
    checker.run()
    findings = checker.sorted_findings()

    report = build_report(brain, Path(__file__).resolve(), now, checker, findings)
    try:
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report_path.write_text(report, encoding="utf-8")
    except OSError as exc:
        sys.stderr.write(f"LỖI: không ghi được báo cáo {report_path}: {exc}\n")
        return 2

    for finding in findings:
        print(finding.render())

    fails = sum(1 for f in findings if f.level == "FAIL")
    warns = sum(1 for f in findings if f.level == "WARN")
    passed = sum(1 for rule in RULES if checker.rule_counts(rule)[0] == 0)

    print(f"Báo cáo: {report_path}")
    print(f"FAIL={fails} WARN={warns} PASS={passed}")
    return 0 if fails == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
