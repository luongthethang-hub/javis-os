"""Ghi một dòng vào sổ kênh, để việc ghi sổ không phụ thuộc trí nhớ của model.

Dùng:
    python ghi_so_kenh.py --thang 2026-12 --kênh "Dạy lái xe NINH BÌNH (61597083788565)" \
        --bai "đã hẹn 19:30" --anh "20261206-anh.png" --gio "19:30" --ghi-chu "..."

Không ghi đè dòng cũ; chèn ngay sau dòng dữ liệu cuối cùng của bảng. Nếu dòng y hệt đã có
thì bỏ qua (idempotent).
"""
from __future__ import annotations

import argparse
import pathlib
import sys

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

ROOT = pathlib.Path(r"C:\Users\Admin\JavisOS\brains\Brain Default\reports\kinh-doanh")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--thang", required=True, help="YYYY-MM")
    ap.add_argument("--kenh", required=True)
    ap.add_argument("--bai", default="CHƯA ĐO")
    ap.add_argument("--anh", default="")
    ap.add_argument("--gio", default="")
    ap.add_argument("--reo", default="CHƯA ĐO")
    ap.add_argument("--tuong-tac", default="CHƯA ĐO")
    ap.add_argument("--follow", default="CHƯA ĐO")
    ap.add_argument("--inbox", default="CHƯA ĐO")
    ap.add_argument("--chot", default="0")
    ap.add_argument("--doanh-thu", default="0")
    ap.add_argument("--chi-phi", default="0")
    ap.add_argument("--ghi-chu", default="")
    a = ap.parse_args()

    path = ROOT / f"{a.thang}.md"
    if not path.is_file():
        print("BỊ CHẶN: chưa có sổ", path)
        return 2
    note = a.ghi_chu or ""
    if a.anh:
        note = (f"ảnh {a.anh}; " + note).strip("; ")
    if a.gio:
        note = (note + f"; hẹn {a.gio}").strip("; ")
    row = (f"| 2026-12-06 | {a.kenh} | {a.bai} | {a.reo} | {a.tuong_tac} | {a.follow} | {a.inbox} | "
           f"{a.chot} | {a.doanh_thu} | {a.chi_phi} | {note} |")
    text = path.read_text(encoding="utf-8")
    if row in text:
        print("đã có dòng này, bỏ qua")
        return 0
    lines = text.splitlines(True)
    idx = max((i for i, l in enumerate(lines) if l.startswith("| 2026-")), default=None)
    if idx is None:
        print("BỊ CHẶN: bảng sổ chưa có dòng nào để neo")
        return 2
    lines.insert(idx + 1, row + "\n")
    path.write_text("".join(lines), encoding="utf-8")
    print("đã ghi:", row)
    return 0


if __name__ == "__main__":
    sys.exit(main())
