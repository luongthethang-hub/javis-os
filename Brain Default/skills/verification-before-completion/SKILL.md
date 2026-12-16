---
name: verification-before-completion
description: "Kiểm bằng chứng trước khi báo hoàn thành kỹ thuật: lệnh vừa chạy, exit code và hành vi đo được."
group: AI
---

# verification-before-completion

## Khi nào dùng
Kiểm bằng chứng trước khi báo hoàn thành kỹ thuật: lệnh vừa chạy, exit code và hành vi đo được.

## Quy trình
Đối chiếu tuyên bố với bằng chứng mới. Phân biệt kiểm tĩnh, chạy unit test, tích hợp, nạp skill và hành vi. Ghi rõ phần chưa kiểm; không thay thế nghiệm thu độc lập của Javis.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/verification-before-completion/SKILL.md`. Đây là bản chưng cất cho Javis.
