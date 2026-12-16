---
name: writing-skills
description: "Thiết kế ca hồi quy cho skill: tình huống nên nạp, không nên nạp và giới hạn quyền; bổ trợ Javis Builder."
group: AI
---

# writing-skills

## Khi nào dùng
Thiết kế ca hồi quy cho skill: tình huống nên nạp, không nên nạp và giới hạn quyền; bổ trợ Javis Builder.

## Quy trình
Chọn ca có tín hiệu dương, âm và giao thoa. Đo baseline rồi kiểm lại sau chỉnh sửa. Javis Builder giữ chuẩn YAML và đường dẫn. Không ép chạy agent, cài tool hoặc push để coi là hoàn tất.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/writing-skills/SKILL.md`. Đây là bản chưng cất cho Javis.
