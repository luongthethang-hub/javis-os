# Bàn giao cài năm nguồn, 06/12/2026

Trạng thái: đã thực hiện các bước cài còn thiếu; CHƯA ĐỦ BẰNG CHỨNG để đóng nghiệm thu toàn workflow. Chưa có người nghiệm thu độc lập.

## Kết quả có bằng chứng
- Caveman: lockfile có JuliusBrussee/caveman, commit c1b12c1771c2314a7f2ea0ec7d503f50e323f6c4; skills list nhận diện tracked trong .agents/skills/caveman.
- Playwright MCP: gọi browser_tabs thành công; browser_navigate mở https://example.com/, tiêu đề Example Domain. Snapshot: .playwright-mcp\page-2026-12-06T11-25-09-802Z.yml. Nguồn đang lộ tool qua gateway, mức readonly theo kết quả tìm tool.
- Taste Skill: đã tồn tại trước lượt này, không cài đè. CLI nhận diện design-taste-frontend tracked. Lockfile commit 952435f63acece7d2fcb4b4d3c1786c1c43603e0. Header phiên bản 2.5.1. skills/design-taste-frontend/SKILL.md và .agents/skills/design-taste-frontend/SKILL.md cùng SHA256 DFD1190ACB78995C35294BC8BDD36AA14CE54AEE9B0707CE9D6D12524209721F.
- GSAP: npx --yes skills add greensock/gsap-skills --skill '*' --agent codex --yes, exit=0. Kiểm hậu điều kiện: 8/8 SKILL.md tồn tại, lockfile cùng commit aed9cfd3277740755f6bfc1155c7aa645403b760. Các tên: gsap-core, gsap-frameworks, gsap-performance, gsap-plugins, gsap-react, gsap-scrolltrigger, gsap-timeline, gsap-utils.
- Superpowers: npx --yes skills add obra/superpowers --skill '*' --agent codex --yes, exit=0. Installer báo sao chép 15 skill thành công. Chưa kiểm độc lập đủ 15 tệp sau cài.

## Môi trường và phạm vi
- PowerShell trên Windows, Node v26.13.1, npm 11.20.0.
- Gốc: C:\Users\Admin\JavisOS\brains\Brain Default.
- GSAP và Superpowers cài project tại .agents/skills/ cho Codex, không global. Chưa đăng ký chúng vào skill router riêng của Javis tại skills/.
- Không đổi Node/npm, không sửa cấu hình MCP, không tự commit.

## Lỗi và cảnh báo
- Lệnh tổng kiểm cuối exit=1: PowerShell ParserError, An empty pipe element is not allowed. Nguyên nhân cú pháp foreach (...) { ... } | Out-String trong lệnh kiểm tra do Javis viết. Không phải bằng chứng installer thất bại. Dừng theo workflow, chưa chạy lại.
- skills list phát hiện YAML không hợp lệ ở các skill có sẵn cham-kenh-kien-tien, tu-quyet-theo-chu và bản .agents/skills/openmotion. Chưa sửa ngoài phạm vi.
- Installer Superpowers báo mức MEDIUM ở diagnosing-superpowers, receiving-code-review, systematic-debugging, using-superpowers, writing-skills. Đây là cảnh báo từ hệ thống audit bên thứ ba, chưa xác minh độc lập. Có cảnh báo command injection, prompt injection và dynamic execution. Chưa chạy script của các skill này.

## Cách dùng và giới hạn
- Playwright: gọi tool qua gateway; browser_tabs và browser_navigate đã thử thành công. Upload/drop không có quyền ở readonly.
- Skills: có thể yêu cầu agent đọc .agents/skills/<slug>/SKILL.md theo tác vụ. Chưa thử slash command, tự kích hoạt trong phiên Codex mới, hoặc bài test chức năng frontend/animation.
- Không tuyên bố không có xung đột chỉ dựa trên cài đặt exit=0.

## Bước tiếp theo cần chủ đồng ý
1. Sửa cú pháp và chạy lại kiểm tra chỉ đọc cho lockfile, đủ 15 tệp Superpowers và CLI discovery.
2. Rà cảnh báo Superpowers trước khi thực thi script; nghiệm thu độc lập trước khi đóng workflow.
