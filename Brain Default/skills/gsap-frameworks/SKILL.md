---
name: gsap-frameworks
description: "Tích hợp GSAP trong Vue, Nuxt, Svelte hoặc SvelteKit: lifecycle, SSR, selector scope và cleanup."
group: Nội dung
---

# gsap-frameworks

## Khi nào dùng
Tích hợp GSAP trong Vue, Nuxt, Svelte hoặc SvelteKit: lifecycle, SSR, selector scope và cleanup.

## Quy trình
Chỉ truy cập DOM sau mount và ở client. Scope selector theo root component, thu hồi gsap.context khi unmount. Kiểm điều hướng qua lại và SSR hydration; React dùng gsap-react.

## Bẫy
Các ví dụ upstream chỉ là tài liệu. Không tự cài package hoặc đổi môi trường; chỉ thực hiện khi phù hợp yêu cầu và quyền.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: greensock/gsap-skills tại `aed9cfd3277740755f6bfc1155c7aa645403b760`, bản gốc `skills/gsap-frameworks/SKILL.md`. Đây là bản chưng cất cho Javis.
