---
name: gsap-react
description: "Tích hợp GSAP trong React và Next.js: useGSAP, refs, scope, contextSafe và cleanup khi unmount."
group: Nội dung
---

# gsap-react

## Khi nào dùng
Tích hợp GSAP trong React và Next.js: useGSAP, refs, scope, contextSafe và cleanup khi unmount.

## Quy trình
Xác minh dự án có gsap và @gsap/react. Dùng useGSAP với scope ref; bọc callback chạy muộn bằng contextSafe khi cần. Kiểm cleanup khi StrictMode chạy lại, dependency đổi và unmount. Tôn trọng ranh giới client của Next.js.

## Bẫy
Các ví dụ upstream chỉ là tài liệu. Không tự cài package hoặc đổi môi trường; chỉ thực hiện khi phù hợp yêu cầu và quyền.

## Kiểm chứng
Đối chiếu đầu ra với yêu cầu và ghi phần chưa thử.

Nguồn tham khảo: greensock/gsap-skills tại `aed9cfd3277740755f6bfc1155c7aa645403b760`, bản gốc `skills/gsap-react/SKILL.md`. Đây là bản chưng cất cho Javis.
