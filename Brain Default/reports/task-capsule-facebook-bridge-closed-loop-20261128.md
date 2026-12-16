# Task Capsule - Facebook Bridge closed loop

- Trace ID: `facebook-bridge-closed-loop-20261128`
- Task ID: `t_ea0076e8f104`
- Thời điểm checkpoint: `2026-11-28T04:17:00+07:00`
- Write owner duy nhất: worker `t_ea0076e8f104` trong lượt này. Không giao hoặc cho tiến trình khác sửa nguồn.
- Nguồn live Extension: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`, được memory hệ thống và plugin status trước đó xác nhận; `manifest.json` khai báo `content.js` tại `document_idle`. Thư mục không có `.git`.
- Nguồn live server plugin: `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge`, manifest `plugin.yaml` v1.3.0, tiến trình Javis Core chạy từ `C:\Users\Admin\JavisOS\server\main.py`.
- Phạm vi ghi dự kiến: chỉ `content.js` của Extension và fixture/test cục bộ nếu cần. Không sửa plugin nếu result JSON đã được forward nguyên trạng.
- E1 lỗi gốc: management shell `Quản lý trang`, DOM có 2 article, hai lượt read trả 0 post; người vận hành quan sát reload lặp; thiếu scroll/reload/rejection telemetry. Nguồn: `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`.
- Bất biến: không gọi Facebook write action; không đổi tài khoản; giữ Safe Mode và Anti-Ban; tối đa hai lần thử; fail closed trên sai surface.
- Hash trước sửa `content.js`: `65C485C7DD4D5ABEF2FD89490FC8CBBCFC269493860DC88D1C88E011A536B10C`.
- Rollback hiện có: `content.js.bak.20261128-0344`; sẽ tạo thêm backup checkpoint ngay trước ghi.
