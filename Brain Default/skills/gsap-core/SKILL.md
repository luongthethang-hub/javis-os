---
name: gsap-core
description: "Tween GSAP cho DOM và SVG: to, from, fromTo, easing, stagger và matchMedia cho responsive hoặc reduced motion."
group: Nội dung
---

# gsap-core

## Khi nào dùng
Tween GSAP cho DOM và SVG: to, from, fromTo, easing, stagger và matchMedia cho responsive hoặc reduced motion.

## Quy trình
Chọn to khi có trạng thái đích, from khi cần khai báo điểm xuất phát, fromTo khi cần cả hai. Dùng transform và opacity khi phù hợp. Giới hạn selector trong component, dọn animation khi unmount. Kiểm prefers-reduced-motion; không giấu nội dung ở trạng thái tĩnh.

## Bẫy
Các ví dụ upstream chỉ là tài liệu. Không tự cài package hoặc đổi môi trường; chỉ thực hiện khi phù hợp yêu cầu và quyền.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: greensock/gsap-skills tại `aed9cfd3277740755f6bfc1155c7aa645403b760`, bản gốc `skills/gsap-core/SKILL.md`. Đây là bản chưng cất cho Javis.
