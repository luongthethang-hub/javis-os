---
name: diagnosing-superpowers
description: "Chẩn đoán phiên Superpowers theo nhật ký đã được phép: định tuyến sai, lặp việc, trượt kế hoạch hoặc tốn thời gian."
group: AI
---

# diagnosing-superpowers

## Khi nào dùng
Chẩn đoán phiên Superpowers theo nhật ký đã được phép: định tuyến sai, lặp việc, trượt kế hoạch hoặc tốn thời gian.

## Quy trình
Chỉ đọc đoạn log hoặc transcript được chỉ định. Tách sự kiện, nhận định và phần chưa có bằng chứng. Không rà log toàn máy, sao chép bí mật, tạo bundle hay gửi báo cáo ra ngoài mặc định.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/diagnosing-superpowers/SKILL.md`. Đây là bản chưng cất cho Javis.
