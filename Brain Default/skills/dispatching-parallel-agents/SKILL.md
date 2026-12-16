---
name: dispatching-parallel-agents
description: "Phân việc kỹ thuật độc lập chạy song song khi không tranh tệp, trạng thái hoặc phụ thuộc tuần tự."
group: AI
---

# dispatching-parallel-agents

## Khi nào dùng
Phân việc kỹ thuật độc lập chạy song song khi không tranh tệp, trạng thái hoặc phụ thuộc tuần tự.

## Quy trình
Giao từng phần với đầu vào, đầu ra, tệp được phép chạm và tiêu chí đạt. Dùng công cụ song song có thật; không có thì chạy tuần tự. CAM và điều phối đội nhóm vẫn quản quyền và nghiệm thu.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/dispatching-parallel-agents/SKILL.md`. Đây là bản chưng cất cho Javis.
