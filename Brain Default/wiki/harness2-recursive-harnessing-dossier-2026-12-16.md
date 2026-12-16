# Hồ sơ Nghiên cứu & Lưu trữ: `google-research/harness2` (2026-12-16)

> **Trạng thái:** `ARCHIVED_PARTIALLY_ABSORBED` (`~20%` lõi thực chiến đã nạp vào `antigravity-evolver v0.5.2`; `~80%` vòng lặp test-time recursion lưu trữ chờ điều kiện kích hoạt).
> **Bản gốc cục bộ SSOT:** `F:\AI AGENT\Hệ thống\nghien-cuu\HARNESS2-DOSSIER-2026-12-16.md`

## 1. Tổng quan & Giá trị đã kiểm chứng (`E1`/`E2`)
- **Repo:** `https://github.com/google-research/harness2` (`main`, Apache-2.0, `v0.1.0`, `arXiv:2610.14224`).
- **Kết quả nổi bật (`E2`):** GLM-5 tăng `+11.5` điểm trên WorkBuddy-Bench (`64.2 → 75.7`, vượt Gemini 3.5 Flash gốc `72.4`); ablation chứng minh **Skills + Scripts + Hooks > nhồi system prompt**, và gỡ **Experience Library** làm tụt `-3.1` điểm WorkBuddy / `-1.8` JobBench.
- **Lý do không chạy thẳng trên đường nóng:** cần POSIX/Linux + Docker + Bun + Vertex ADC; xung đột `T0/T1` (tự sửa `AGENTS.md`/`hooks.json`, khuyến nghị tắt sandbox Codex); đốt `R = 4k` + `P = 3k` lượt (`>= 9x` ở `k=1`).

## 2. Phần ĐÃ HẤP THỤ vào `antigravity-evolver v0.5.2`
1. **Static Harness Validator (`harness_validator.py`, `cli harness-validate`, cổng `harness_validation` trong `qa_automation.py`):** kiểm `always-on` byte/char cap, YAML frontmatter `SKILL.md` (gồm block scalar `>`/`>-`/`|`/`|-`), skill chưa có trigger, script-ref chết, compile `.py`, schema `hooks.json` Antigravity & Codex, và pairwise line-Jaccard `compute_tree_diversity()`.
2. **Anti-Attribution-Poisoning Experience Guard (`experience_guard.py`, bảng `experience_lessons` trong `storage.py`, `ledger.py`, `cli experience-record`):** phân tách trục `INV` vs `DOM`, ép nhãn `confounded` khi sửa nhiều thành phần không cô lập hoặc thiếu `observed`, chặn `NO_ENTRY` với generic slop / thiếu bằng chứng / secrets / vi phạm T0.
3. **Cross-Model Worker Harness Packager (`harness_transfer.py`, `cli harness-export`):** đóng gói `AGENTS.md` gọn (`<= 8,000` chars) + `skills/arena-engineering-standards` + script tất định `verify_worker_output.py` + `apply_bundle.ps1 -ConfirmedByL0` cho worker Codex/Paperclip.
4. **Subprocess Secret Scrubbing (`security.py:scrub_subprocess_env` -> `arena.py`):** lọc biến môi trường nhạy cảm khi spawn `codex` và `claude` CLI.

## 3. Phần LƯU TRỮ (~80%) & 5 Điều kiện Kích hoạt
- **Lưu trữ:** Vòng lặp đệ quy `Propose–Probe–Compose` (`parallel`/`sequential`), blind deliverable selector (`KEEP_BASE`), `harness2-bridge` LiteLLM/Vertex, OpenCode substrate.
- **Chỉ kích hoạt lại trong WSL2 khi đủ 5 điều kiện:**
  1. Có lô `>= 50` tác vụ lặp lại cần tối ưu chi phí/chất lượng.
  2. Đội worker dùng model giá rẻ / open-weight (GLM, DeepSeek, Codex mini) cần *offline harness transfer*.
  3. Có bộ kiểm chứng E1 / Shadow Oracle độc lập ngoài tầm sửa của agent.
  4. Chạy được ở chế độ offline ngoài giờ cao điểm L0 (`UTC+7`).
  5. Giữ đúng checklist T0/T1: chặn egress firewall (`huggingface.co`, `hf.co`, `github.com`), bật sandbox Codex, khóa đường dẫn T0/T1 ngoài `SurfaceSpec`, áp `SCRUB_ENV`, và chỉ nạp kết quả qua gói CUP có `-ConfirmedByL0`.
