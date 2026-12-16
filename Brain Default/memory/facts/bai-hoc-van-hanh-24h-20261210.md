---
slug: bai-hoc-van-hanh-24h-20261210
title: Bài học vận hành hệ thống 24h (09–10/12/2026) — Antigravity & Liên minh
type: fact
memory_tier: T2
provenance: antigravity-e1-audit
evidence: E1
created: 2026-12-10
updated: 2026-12-10
decay_days: 30
tags: [fact, antigravity-evolver, master-prompt, action-gate, quant-trading, arena-3way]
source: "antigravity-evolver v0.5.0 live telemetry + phiên 198ff8ee, fd7c087c, 4e612818 (2026-12-09..10)"
---

# Bài học vận hành hệ thống 24h (09–10/12/2026)

Tổng hợp từ kiểm toán `E1` trên `1.130` lượt người thật, `2.038` sự kiện tool trace (`30` cặp hội thoại 2 chiều) và kết quả trận đấu đối kháng 3 bên `ARENA-3WAY v2`:

1. **Hiệu chỉnh UX `master-prompt` chống máy móc (phiên `198ff8ee`):**
   - Khi L0 phản hồi lựa chọn ngắn (`1`, `2`, `3`, `y`, `ok`) hoặc trao đổi tiếp nối theo mạch trước, hook/agent phải chuyển sang nâng cấp ngầm (`SILENT_UPGRADE`) và bám sát ngữ cảnh, tránh in khung Master Prompt cứng nhắc gây cảm giác máy móc.

2. **Cân bằng `ActionGate` đa ổ đĩa trên Windows (phiên `fd7c087c`):**
   - Mở `allow_all_drives=true` cho thao tác ghi/sửa trên các ổ đĩa cục bộ `A:\–Z:\` để không chặn nhầm tác vụ hợp lệ ngoài `D:\AI AGENT`, trong khi vẫn khóa bất biến toàn bộ vùng cấm `T0` (`.ssh`, `.claude`, `.codex`, `vault`, `C:\Windows`, tệp bí mật, xóa đệ quy và bảo vệ chống lộ key).

3. **Định vị cổ chai hiệu năng Quant Trading MT4/MT5 (phiên `4e612818`):**
   - Nghẽn tốc độ không nằm ở tầng giao diện Web localhost `FastAPI/HTML` (`10.7 ms`), mà nằm ở lõi tính chỉ báo & backtest chạy vòng lặp Python thuần đơn luồng (`1/28` nhân CPU). Đổi UI sang Desktop thuần mà giữ lõi đơn luồng sẽ không giải quyết được độ trễ.

4. **Hiệu quả thực tế sau 24h bật `CUP-EVOLVER-20261209-V020` + `ARENA-3WAY v2`:**
   - `evolver-marathon-guard` đã kích hoạt cảnh báo thật ở phiên dài (`4e612818`, `eaee586c`), giữ lỗi 24h ở mức `4/645` (`0.62%`) và `0` ca `LOOP_STUCK`; `7/7` cặp hội thoại 2 chiều trong 24h là duyệt 1 nhịp tích cực.
   - 10 chốt chặn kỹ thuật `ARENA-3WAY v2` (`206/220` tokens) đã được chưng cất từ trận 3 bên `60` ca (`match_20261209_223426_45eae5`: Antigravity `60/60`, Codex `60/60`, Claude `60/60`) vào `zero-regression-lessons.md` §5 và `SessionStart`.
   - Lưu ý kiểm soát vòng đời: cần giữ khớp đồng bộ trạng thái `evolution_ledger` và tránh chạy tác vụ dọn/lưu trữ lấn mất thư mục `cups/` khi bản ghi `ACTIVE_TRIAL` chưa kết thúc hạn 5 ngày (`2026-12-14`).
