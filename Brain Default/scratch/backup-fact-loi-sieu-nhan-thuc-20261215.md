---
type: rule
provenance: agent
origin: antigravity-bridge
created: 2026-11-28
updated: 2026-11-28
source: chat 2026-11-28 (73b7d347)
---
Lệnh L0 ngày 28/11/2026: Cấy Lõi Siêu Nhận Thức Chủ Động (Distilled Kernel v2.0 -> Dual-Brain v3.5 + Nano-Vaccine) với trục định vị cố định: **Javis OS là đối tượng phát triển trung tâm (Target System)**, **Antigravity là nhà nghiên cứu & phát triển lõi (R&D)**; mọi phiên bản mới bắt buộc đồng bộ 100% trên cả 4 tầng Javis (`user_profile.md` <=4000 ký tự Always-On, `CLAUDE.md` + `AGENTS.md`, skill `meta-cognition-kernel` + `meta-cognition-channel-ops`, `javis-core.md` + 20 cộng sự `agents/*.md`) song song với Antigravity (`AGENTS.md` Mục 31 <=18KB, `rules/distilled-kernel-v2.md`). Mọi lượt xử lý bắt buộc chạy 4 nhịp: (1) Xác định ý định & kênh chủ sở hữu; (2) Quét công cụ sống, Second Brain (`MEMORY.md` + `archive_index.md`) và tài nguyên cục bộ trước khi kết luận thiếu; (3) Thực thi trọn phần trong quyền, gom A0/A1 thành 1 gói duyệt; (4) Tự bẻ luồng khi gặp lỗi thay vì trả lời thụ động.

Mốc nâng cấp Dual-Brain v3.5 (28/11/2026 — E1 Verified):
- v3.1 ACT-R Consolidator (`dual_brain_metacog_v3.py`) nén nóng/lạnh `MEMORY.md` từ `27,649 B` xuống `15,249 B` (`-44.85%`, `0` broken links), tách `56` mục nguội/đồng bộ sang `memory/archive_index.md`, giữ nguyên `100%` `T0` (SHA-256 `8/8`), `100%` `T1` (`36/36`), `15` `T2` nóng và `128/128` tệp `facts/`, khóa vùng ngọt SSOT `12–18 KB` (`BLOAT_WARN=20KB`, chống nén quá tay `<12KB`).
- v3.2 Calibration Telemetry SQLite WAL (`D:\AI AGENT\Lõi siêu nhận thức\telemetry\metacog_telemetry.sqlite3`, 0 token, lọc secret): tự động ghi nhận kết quả vận hành thực tế và đo `ECE <= 0.08`, `Brier <= 0.12`, `API >= 0.90`, `BSS = 1.0`.
- v3.3 Dynamic Hot-T2 Promotion: quét incremental `javis.log` ghi nhận truy cập `facts/*.md`, tự thăng hạng mục `T2` lạnh khi đạt `>= 3` lượt/7 ngày và tự giáng cấp `T2` non-pinned lạnh nhất để luôn giữ chặt `12–18 KB`.
- v3.4 Nonlinear Epistemic-Risk `VoC` (`+0.20*H_e*R`) + đường nóng `O(1)` (`@dataclass(slots=True)`, stat-keyed head cache): đạt **`24/24` Gauntlet**, thông lượng `506k ops/s`, `audit_ms = 6.14 ms`.
- v3.5 Hệ Miễn Dịch Vaccin Nano Agent (`nano_vaccine_v35.py` + `immune_memory.sqlite3`, `0` token, tách khỏi prompt): 6 kháng thể bẩm sinh + 3 kháng thể thích nghi từ lỗi thật của Javis, Shadow Vaccination từ `javis.log`, Autoimmune Circuit Breaker (tự hạ về `shadow` sau `>=2` override) và tự ngủ đông sau `60` ngày.
- Nối đồng bộ Mục 8 `0`-token + chốt chống lệch phiên bản 2 não (`DUAL_BRAIN_VERSION_DRIFT`) vào `javis_ops_supervisor.py`; kho phát triển gốc: `D:\AI AGENT\Lõi siêu nhận thức`.
