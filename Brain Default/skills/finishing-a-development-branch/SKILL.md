---
name: finishing-a-development-branch
description: "Chốt nhánh phát triển sau test: rà diff, trạng thái working tree và phương án bàn giao hoặc tích hợp."
group: AI
---

# finishing-a-development-branch

## Khi nào dùng
Chốt nhánh phát triển sau test: rà diff, trạng thái working tree và phương án bàn giao hoặc tích hợp.

## Quy trình
Đối chiếu diff với mục tiêu, kiểm test thực tế, nêu phương án bàn giao. Không merge, push, tạo PR, xoá nhánh hoặc worktree nếu chưa có yêu cầu và quyền tương ứng.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/finishing-a-development-branch/SKILL.md`. Đây là bản chưng cất cho Javis.
