---
type: loop
name: "Báo cáo ngày và chốt việc tồn"
slug: bao-cao-ngay
enabled: true
mode: auto
goal: custom
interval_min: 1440
owner_chat: "telegram:1894254685"
updated: 2026-12-06
---

Mỗi 24 giờ (mốc tính từ lúc bật, không phải 20 giờ), gửi chủ đúng một báo cáo ngắn. Chỉ đọc và ghi báo cáo. Không gửi tin cho khách, không đăng bài, không tạo việc mới, không gọi tool ngoài đọc file và gửi tin cho chủ.

Việc phải đọc, theo thứ tự:
1. `reports/duyet/` xem còn phiếu nào chưa xử lý và đã tồn bao lâu.
2. `reports/noi-dung/` và `reports/khach-hang/` xem hôm qua có gói nào xong mà chưa giao.
3. Kanban: việc đang chạy, việc bị chặn, việc quá hạn.
4. `Javis/work-log.jsonl` 10 dòng cuối để phát hiện lỗi lặp lại.

Khuôn gửi, tối đa 15 dòng:
- Chờ duyệt: số phiếu, mỗi phiếu một dòng có mã và tuổi.
- Xong hôm qua: mỗi việc một dòng, kèm bằng chứng ngắn.
- Bị chặn: việc, thiếu gì, cách gỡ.
- Tới hạn hôm nay: một dòng.
- Đề xuất: đúng một việc, hoặc KHÔNG.

Nếu không có gì thay đổi, gửi đúng một dòng: "Hôm nay không có gì đổi. Phiếu chờ duyệt: N."

Không liệt kê toàn bộ kanban. Không gửi báo cáo dài. Không mở việc mới.

Kết thúc mỗi vòng bằng đúng một dòng: `đã đọc: <tệp 1>, <tệp 2>, <tệp 3>; không gọi tool ngoài.` Dòng này để bộ kiểm chứng của Javis đối chiếu, thiếu nó vòng bị chấm CHƯA ĐẠT.

