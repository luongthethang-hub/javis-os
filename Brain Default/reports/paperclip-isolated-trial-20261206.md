# Paperclip isolated trial

- Thời điểm: 2026-12-06, Asia/Bangkok
- Repo: `D:\AI\paperclip-isolated-trial`
- Commit: `c31026565e2cc106a09356e08bf571f02898f1fd`
- Mục tiêu: thiết lập sandbox, cài dependencies và chạy thử loopback.

## Kiểm tra

- Node.js: `v26.13.1`, đạt yêu cầu repo `>=24.11.0`.
- Git: có tại `C:\Program Files\Git\cmd\git.exe`.
- npm: `11.20.0`.
- pnpm: chưa có trên PATH; `packageManager` yêu cầu `pnpm@9.15.4`.
- Docker/Podman: không tìm thấy.
- WSL: `wsl.exe --status` trả mã `50`.
- Windows Sandbox: chưa xác minh được; kiểm tra feature cần quyền elevation.
- Phiên hiện tại không có quyền Administrator.
- Virtualization/Hyper-V: chưa xác minh đầy đủ do thiếu quyền và lệnh tương ứng.

## Quyết định an toàn

Chưa chạy `pnpm install`, script postinstall, server hoặc `npx paperclipai`, vì hiện chưa có sandbox thực sự. Thư mục riêng chỉ tách file, không ngăn script Node truy cập hệ thống.

## Tiêu chí nghiệm thu

- Sandbox khả dụng và đã kiểm tra độc lập.
- Dependencies cài đúng lockfile.
- Paperclip chạy loopback, không kết nối production.
- Health/UI truy cập được bằng URL local.
- Có lệnh dừng và bằng chứng log.

## Trạng thái

`CHƯA ĐỦ BẰNG CHỨNG`.

## Bước tiếp theo

Bật hoặc cấp quyền để dùng Windows Sandbox/WSL2 hoặc Docker Desktop, sau đó chạy lại kiểm tra môi trường trước khi cài.