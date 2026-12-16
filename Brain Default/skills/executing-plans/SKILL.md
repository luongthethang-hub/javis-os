---
name: executing-plans
description: "Thực thi kế hoạch kỹ thuật đã chốt theo từng mốc, cập nhật bằng chứng và dừng khi lệch phạm vi."
group: AI
---

# executing-plans

## Khi nào dùng
Thực thi kế hoạch kỹ thuật đã chốt theo từng mốc, cập nhật bằng chứng và dừng khi lệch phạm vi.

## Quy trình
Đọc mốc, dependency và tiêu chí kiểm trước khi sửa. Chạy từng đợt nhỏ và ghi phần đạt/chưa đạt. Dừng phần bị chặn nếu kế hoạch mâu thuẫn hoặc thiếu quyền; không gọi helper script upstream tự động.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/executing-plans/SKILL.md`. Đây là bản chưng cất cho Javis.
