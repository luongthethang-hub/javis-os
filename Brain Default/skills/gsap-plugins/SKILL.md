---
name: gsap-plugins
description: "Chọn và đăng ký plugin GSAP: Flip, Draggable, SplitText, MotionPath, ScrollToPlugin và plugin SVG."
group: Nội dung
---

# gsap-plugins

## Khi nào dùng
Chọn và đăng ký plugin GSAP: Flip, Draggable, SplitText, MotionPath, ScrollToPlugin và plugin SVG.

## Quy trình
Chọn plugin theo hiệu ứng và kiểm export theo phiên bản dự án. Đăng ký bằng gsap.registerPlugin trong ngữ cảnh phù hợp. Với Flip, lưu state trước đổi DOM. Với SplitText, kiểm accessibility và revert khi teardown. ScrollTrigger chuyên biệt dùng gsap-scrolltrigger.

## Bẫy
Các ví dụ upstream chỉ là tài liệu. Không tự cài package hoặc đổi môi trường; chỉ thực hiện khi phù hợp yêu cầu và quyền.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: greensock/gsap-skills tại `aed9cfd3277740755f6bfc1155c7aa645403b760`, bản gốc `skills/gsap-plugins/SKILL.md`. Đây là bản chưng cất cho Javis.
