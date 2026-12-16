# QA cách ly mạng có đối chứng — E1

**Kết luận: CHƯA ĐẠT.** Đã chứng minh đối chứng TCP IPv4 trên địa chỉ mạng của chính máy hoạt động; chưa tạo được môi trường cách ly nên không có kết quả thử chặn bên trong. Đây chỉ là kết nối nội bộ cùng máy, không chứng minh đường ra Internet hay IPv6/UDP/DNS. Không chạy DOM/CDP, không dùng tab/debugger thật, không chạm Facebook, không đổi firewall/cấu hình.

## Lệnh và E1 thực tế

1. `python -c "import os,platform,shutil; print(platform.platform()); print('cwd',os.getcwd()); [print(x,shutil.which(x)) for x in ['docker','podman','wsl','WindowsSandbox','vmrun','VBoxManage','unshare','node','python']]"`

Exit 0: Windows-10-10.0.19045-SP0; docker, podman, WindowsSandbox, vmrun, VBoxManage, unshare đều None trong PATH; wsl, node, python tìm thấy. Không khẳng định chúng không được cài ngoài PATH.

2. `powershell -NoProfile -Command "[Security.Principal.WindowsIdentity]::GetCurrent().Name; (New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator); Get-Service vmcompute,LxssManager,hns -ErrorAction SilentlyContinue | Select-Object Name,Status,StartType | Format-Table -AutoSize; Get-Command New-NetFirewallRule,New-AppContainerProfile -ErrorAction SilentlyContinue | Select-Object Name,Source | Format-Table -AutoSize"`

Exit 1; danh tính DESKTOP-GRL3P0P\Admin; elevated Administrator `False`; không có dòng dịch vụ trong output; thấy New-NetFirewallRule, không thấy New-AppContainerProfile qua Get-Command. Do exit 1 và lỗi bị ẩn không kết luận chắc trạng thái dịch vụ hay khả năng sử dụng API AppContainer.

3. `python -c "import subprocess; p=subprocess.run(['wsl.exe','--list','--verbose'],capture_output=True); print('exit',p.returncode); print('stdout',p.stdout.decode('utf-16le',errors='replace')); print('stderr',p.stderr.decode('utf-16le',errors='replace'))"`

Exit của wrapper 0, exit WSL 1: WSL in hướng dẫn `--install`, không liệt kê distro; chưa có bằng chứng distro usable. Không cài phần mềm hay kích hoạt tính năng.

4. Đối chứng server/client ngắn hạn cùng tiến trình, bind IPv4 không loopback của máy, cổng ngẫu nhiên; không kết nối thiết bị khác:

```shell
python -c "import socket,threading; ip=next(x[4][0] for x in socket.getaddrinfo(socket.gethostname(),None,socket.AF_INET,socket.SOCK_STREAM) if not x[4][0].startswith('127.')); s=socket.socket(); s.bind((ip,0)); s.listen(1); s.settimeout(3); port=s.getsockname()[1]; print('CONTROL listener=host-nonloopback port='+str(port),flush=True); c=socket.create_connection((ip,port),timeout=3); a,addr=s.accept(); c.sendall(b'E1'); print('CONTROL received='+repr(a.recv(2))+' result=PASS',flush=True); a.close(); c.close(); s.close()"
```

E1 exit 0: `CONTROL listener=host-nonloopback port=53089`; `CONTROL received=b'E1' result=PASS`. Port biến thiên khi chạy lại, socket đóng khi kết thúc. Không có môi trường cô lập tương ứng để chạy client thứ hai; listener chỉ tồn tại trong lệnh, không thể coi đây là cặp thử đồng thời trong/ngoài.

## Điều kiện thực sự còn thiếu
Cần một môi trường OS cách ly dùng được (ví dụ VM đã được cấp riêng, hoặc container runtime hoạt động với network none), có quyền chạy tương ứng; phiên hiện tại không elevated và các runtime được tìm trong PATH đều không có. Cần listener đối chứng tồn tại đồng thời và chạy client từ cùng identity/tiến trình dự kiến test trong môi trường cô lập: IPv4, IPv6, UDP/DNS liên quan; ghi lỗi, mã thoát, log listener, kiểm tra IPC/mount và loopback tránh vòng qua host/browser. Chỉ mở cổng khi chứng minh được chặn và các điều kiện Bridge độc lập cũng đạt. Không tự ý thay đổi firewall máy chủ, cài runtime, hay khẳng định rằng nhất thiết phải có admin cho mọi phương án.
