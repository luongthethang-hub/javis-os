---
name: systematic-debugging
description: "Tìm nguyên nhân gốc của bug hoặc test lỗi bằng bằng chứng, giả thuyết đơn biến và kiểm hồi quy."
group: AI
---

# systematic-debugging

## Khi nào dùng
Tìm nguyên nhân gốc của bug hoặc test lỗi bằng bằng chứng, giả thuyết đơn biến và kiểm hồi quy.

## Quy trình
Thu lỗi đã lọc dữ liệu nhạy cảm. Khoanh bước sai đầu tiên và thử một giả thuyết mỗi lần trong phạm vi cho phép. Sửa nhỏ rồi chạy regression lành tính. Không in biến môi trường, đọc token hay chạy script đi kèm.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/systematic-debugging/SKILL.md`. Đây là bản chưng cất cho Javis.
