---
name: gsap-performance
description: "Đo và tối ưu hiệu năng GSAP khi giật, tụt FPS hoặc layout thrashing; đối chiếu trace trước và sau."
group: Nội dung
---

# gsap-performance

## Khi nào dùng
Đo và tối ưu hiệu năng GSAP khi giật, tụt FPS hoặc layout thrashing; đối chiếu trace trước và sau.

## Quy trình
Đo trace cùng kịch bản trước và sau. Tách layout, paint và scripting. Ưu tiên transform và opacity; gom DOM reads trước writes. Dùng will-change có giới hạn và kiểm trên thiết bị yếu.

## Bẫy
Các ví dụ upstream chỉ là tài liệu. Không tự cài package hoặc đổi môi trường; chỉ thực hiện khi phù hợp yêu cầu và quyền.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: greensock/gsap-skills tại `aed9cfd3277740755f6bfc1155c7aa645403b760`, bản gốc `skills/gsap-performance/SKILL.md`. Đây là bản chưng cất cho Javis.
