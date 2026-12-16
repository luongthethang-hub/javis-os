# Kiểm tra điều kiện cách ly mạng cấp OS — E1

## Kết luận
**CHƯA ĐẠT / chưa chứng minh cách ly.** Kiểm tra chỉ đọc cho thấy phiên Windows không chạy nâng quyền; chưa tìm thấy công cụ container trong PATH và chưa tạo hay thử môi trường cô lập. Firewall đang bật không chứng minh chặn lưu lượng test. Không chạy DOM/CDP, không kết nối Facebook, không thao tác debugger thật, không thay đổi firewall/cấu hình.

## Bằng chứng thực tế, lệnh lặp lại

1. Lệnh: `python -c "import os,platform,shutil; print('OS:',platform.platform()); print('user:',os.environ.get('USERNAME') or os.environ.get('USER')); print('cwd:',os.getcwd()); print('unshare:',shutil.which('unshare')); print('docker:',shutil.which('docker')); print('podman:',shutil.which('podman')); print('powershell:',shutil.which('powershell')); print('bwrap:',shutil.which('bwrap'))"`

E1: exit 0; `OS: Windows-10-10.0.19045-SP0`; cwd `C:\Users\Admin\JavisOS\brains\Brain Default`; `unshare: None`, `docker: None`, `podman: None`, `bwrap: None`, `powershell: C:\Windows\System32\WindowsPowerShell\v1.0\powershell.EXE`. Chỉ là tra PATH, không chứng minh tuyệt đối không có cài đặt ở nơi khác. Biến user là None, không suy diễn danh tính từ biến này.

2. Lệnh: `powershell -NoProfile -Command "[Security.Principal.WindowsIdentity]::GetCurrent().Name; (New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator); Get-Command wsl.exe,WindowsSandbox.exe,docker.exe -ErrorAction SilentlyContinue | Select-Object Name,Source; Get-NetFirewallProfile | Format-List Name,Enabled,DefaultOutboundAction"`

E1 tổng hợp từ hai lượt thực chạy tương đương các biểu thức: danh tính `DESKTOP-GRL3P0P\Admin`, IsInRole Administrator `False`; tìm thấy `wsl.exe C:\Windows\system32\wsl.exe`, không thấy WindowsSandbox.exe hoặc docker.exe qua Get-Command; cả ba profile Domain/Private/Public `Enabled: True`, `DefaultOutboundAction: NotConfigured`. Lệnh firewall riêng exit 1 do lệnh WSL kèm theo, nhưng đã trả các giá trị trên; lệnh quyền và Get-Command exit 0. Chưa xác minh policy hiệu lực hoặc các rule; không suy ra có chặn outbound.

3. `wsl.exe --status; wsl.exe --list --quiet` chạy trong cùng PowerShell với kiểm tra profile: exit 1, trả trang hướng dẫn cài WSL; không có danh sách distro hợp lệ. Chưa chứng minh được có distro usable hay có thể tạo network namespace. Không cài hoặc bật thành phần nào. Một lượt thử PowerShell khác lỗi parse do shell mở rộng `$p`, exit 1, bỏ kết quả đó.

## Quyền và phương án xác minh trước khi mở cổng
- Có thể dùng VM kiểm thử chuyên dụng với card mạng bị ngắt hoặc network namespace/container riêng `--network none` nếu môi trường được thiết lập sẵn; quyền để tạo/chạy VM hoặc container phụ thuộc host và chính sách, thường cần quyền quản trị để cài/đổi cấu hình; tài khoản hiện tại không elevated. Không đổi firewall toàn máy hay tạo rule ảnh hưởng tiến trình khác trong bước kiểm tra này.
- Chạy kiểm chứng **từ chính môi trường và identity tiến trình sẽ chạy test**, bao gồm tiến trình con: thử TCP tới endpoint nội bộ do nhóm kiểm soát đang xác nhận hoạt động từ môi trường đối chứng; thử cả địa chỉ IPv4/IPv6 và DNS/UDP nếu liên quan. Đối chứng cùng thời điểm phải kết nối thành công; môi trường cô lập phải bị chặn, ghi lệnh, exit code, lỗi, thời điểm và log endpoint. Thất bại DNS hoặc timeout đơn lẻ không chứng minh firewall chặn, vì endpoint có thể không hoạt động. Xác minh loopback chỉ dùng mock nội bộ và không thể chạm CDP/browser thật; kiểm tra đường IPC/mount/host network để tránh đi vòng.
- Chỉ khi có bằng chứng E1 của đối chứng và chặn, cùng độc lập khỏi tab/debugger thật và điều kiện phạm vi ghi Bridge được xác nhận, mới xem xét test DOM/CDP giả lập. Không có E1 thử kết nối trong lượt này; chưa thể nghiệm thu patch hoặc chứng nhận cách ly.
