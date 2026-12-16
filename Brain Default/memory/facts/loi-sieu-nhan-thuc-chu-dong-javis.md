---
type: rule
provenance: agent
origin: antigravity-bridge
created: 2026-11-28
updated: 2026-12-15
source: chat 2026-11-28 (73b7d347) + upgrade 2026-12-15 (v3.6)
---
Lệnh L0: Lõi Siêu Nhận Thức Chủ Động (Distilled Kernel -> **Lõi v3.6**) với trục định vị cố định: **Javis OS là đối tượng phát triển trung tâm**, **Antigravity là nhà nghiên cứu & phát triển lõi (R&D)**. Mọi lượt xử lý chạy 4 nhịp: (1) Xác định ý định & kênh chủ sở hữu; (2) Quét công cụ sống, Second Brain (`MEMORY.md` + `archive_index.md` + `bitemporal_index.sqlite3`) và tài nguyên cục bộ trước khi kết luận thiếu; (3) Thực thi trọn phần trong quyền, gom A0/A1 thành 1 gói duyệt; (4) Tự bẻ luồng khi gặp lỗi thay vì trả lời thụ động.

Mốc nâng cấp Lõi v3.6 + Tiến hóa 2026-12-15 (E1 Verified):
- Thay thế hoàn toàn `v3.5` (bị soát `42/100` ngày `03/12/2026`) bằng **Lõi v3.6** tại `F:\AI AGENT\lab\loi-v3.6` và `F:\AI AGENT\03-Teacher-Loi\Lõi siêu nhận thức\v3.6`: cổng hành động cấu trúc `action_gate.py`, guard bảo vệ bất suy giảm, kiểm tra dương `confirmed=true`, cô lập kho `METACOG_HOME`, hiệu chuẩn độc lập `>= 100` mẫu, Epistemic Gate `G1–G8`.
- **Tiến hóa P0 (15/12/2026):** Bổ sung **CaMeL Capability & Taint Tracking** (`TaintTracker` / `arg_taint`) vào `action_gate.py` và **Conformal Prediction Routing (`CP-Router`)** vào `metacog_v36.py` (`27/27` pytest xanh).
- **Tiến hóa P1 (15/12/2026):** Triển khai chỉ mục **Bi-Temporal SQLite FTS5** (`memory/bitemporal_index.sqlite3`, `valid_from`/`valid_until`/`superseded_by`, `0` token) và nén nóng/lạnh `MEMORY.md` về vùng ngọt `12–18 KB`, bảo toàn `100%` `T0` (SHA-256 `8/8`), `T1` và toàn bộ tệp gốc `facts/`.
