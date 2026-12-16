---
name: subagent-driven-development
description: "Thực thi kế hoạch phần mềm qua subagent, kiểm riêng độ đúng đặc tả và chất lượng của từng phần."
group: AI
---

# subagent-driven-development

## Khi nào dùng
Thực thi kế hoạch phần mềm qua subagent, kiểm riêng độ đúng đặc tả và chất lượng của từng phần.

## Quy trình
Cấp mỗi subagent phạm vi nhỏ và ranh giới tệp. Kiểm đặc tả trước, chất lượng sau. Chỉ giao qua công cụ được phép; thiếu công cụ thì thực thi tuần tự và không tự nhận đã có reviewer độc lập.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/subagent-driven-development/SKILL.md`. Đây là bản chưng cất cho Javis.
