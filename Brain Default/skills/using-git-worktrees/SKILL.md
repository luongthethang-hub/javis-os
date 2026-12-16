---
name: using-git-worktrees
description: "Chuẩn bị workspace riêng bằng Git worktree cho thay đổi cần cách ly với thư mục đang làm."
group: AI
---

# using-git-worktrees

## Khi nào dùng
Chuẩn bị workspace riêng bằng Git worktree cho thay đổi cần cách ly với thư mục đang làm.

## Quy trình
Kiểm status, nhánh, vị trí và quyền trước khi tạo. Không di chuyển hoặc ghi đè file đang làm. Kiểm baseline trong worktree mới. Không xoá worktree hoặc dùng lệnh force khi chưa được cho phép.

## Bẫy
Bản tích hợp không chạy script upstream, không mở rộng quyền, không tự khởi tạo job và không gửi dữ liệu ra ngoài.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: obra/superpowers tại `22f0b463e7a5e579904dd6211a520321035526f7`, bản gốc `skills/using-git-worktrees/SKILL.md`. Đây là bản chưng cất cho Javis.
