# Nhật ký can thiệp từ bên ngoài

Ghi mọi lần Hmm (hoặc công cụ ngoài) sửa brain, để Javis và chủ biết phần nào đến từ bên ngoài. Mỗi mục: ngày, người sửa, file, bằng chứng đã kiểm, cách hoàn tác.

## 2026-12-06

### 10:37 - Luật vận hành v2
- Sửa: `agents/javis-core.md`, `AGENTS.md` §10b và §12, 19 agent (bỏ khối Meta-Cognition cũ), `skills/meta-cognition-kernel`, `skills/meta-cognition-channel-ops` và mirror `.claude/skills`.
- Vì: Javis làm việc loanh quanh vì luật bắt quét tool không tồn tại và không có điều kiện dừng.
- Kiểm: một lượt `/chat` trả đúng khuôn 6 dòng và ghi thật `reports/bao-cao-2026-12-06.md`.
- Hoàn tác: `D:\AI AGENT\Hệ thống\javis-backup\20261206-1041`.

### 10:48 - Cơ chế tự quyết và tiến hoá
- Tạo: `profile/chu-quyet.md`, `skills/tu-quyet-theo-chu`, `reports/quyet-dinh/_nhat-ky.md`, `Javis/loops/tien-hoa-quyet-dinh.md`; sửa `agents/javis-core.md` sang v3.
- Kiểm: một lượt tự chọn việc, chấm 0,83, tạo tệp và ghi dòng nhật ký.

### 10:51 - Bộ máy chăm kênh
- Tạo: `skills/cham-kenh-kien-tien`, `workflows/cham-kenh-facebook-ngay.md`, `reports/kinh-doanh/2026-12.md`, `Javis/loops/cham-kenh-ngay.md`.
- Sửa: quy tắc tool trong `javis-core` và `AGENTS.md` (tool nạp lười, không phải không tồn tại).
- Kiểm: `fb_ext_draft_post` trả `DRAFT_FILLED`; sổ kênh có dòng.

### 11:00 - Tinh gọn đội hình
- Nghỉ 21 agent vào `agents/.disabled/` kèm README; tạo `agents/ky-su-bridge-facebook.md`; viết lại 3 cộng sự; sửa `workflows/nghiem-thu-bat-buoc.md`; chuyển `workflows/pilot-tuyen-sinh-hang-b.md` sang `.disabled`.
- Kiểm: `/agents` = 5 cộng sự, máy kiểm `FAIL=0 WARN=0`.
- Hoàn tác: `D:\AI AGENT\Hệ thống\javis-backup\20261206-1100-agents`.
