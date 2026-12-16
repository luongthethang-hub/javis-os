---
name: test-driven-development
description: "Phát triển tính năng hoặc sửa bug bằng chu trình test đỏ, sửa tối thiểu, test xanh và refactor."
group: AI
---

# test-driven-development

## Khi nào dùng
Phát triển tính năng hoặc sửa bug bằng chu trình test đỏ, sửa tối thiểu, test xanh và refactor.

## Quy trình
Viết ca kiểm đầu ra hợp lệ, chạy để thấy fail đúng lý do, sửa tối thiểu rồi chạy lại. Chỉ refactor khi test xanh. Không tạo exploit hoặc test xâm nhập; dùng ca phòng thủ an toàn khi phù hợp.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/test-driven-development/SKILL.md`. Đây là bản chưng cất cho Javis.
