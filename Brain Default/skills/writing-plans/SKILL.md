---
name: writing-plans
description: "Viết kế hoạch triển khai phần mềm theo mốc, tệp, dependency, tiêu chí kiểm và đường hoàn tác."
group: AI
---

# writing-plans

## Khi nào dùng
Viết kế hoạch triển khai phần mềm theo mốc, tệp, dependency, tiêu chí kiểm và đường hoàn tác.

## Quy trình
Chia bước nhỏ theo phụ thuộc. Chốt đầu ra, lệnh kiểm hợp lệ và đường lùi. Không ép task nhỏ lập kế hoạch dài, không tự commit hoặc thay đổi production.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/writing-plans/SKILL.md`. Đây là bản chưng cất cho Javis.
