# QA cách ly mạng — bước #2209, E1

**Kết quả: CHƯA ĐẠT cổng cách ly.** Đã chạy lại đối chứng TCP nội bộ; chưa có môi trường cách ly khả dụng và không có vế bị chặn, không phải cặp đối chứng. Không chạy extension/Facebook, không đổi quyền, firewall, profile hay cấu hình mạng. Chưa kiểm tra độc quyền workspace; đó là cổng độc lập.

## Khảo sát tại phiên này (PowerShell)

```powershell
$ErrorActionPreference='Continue'
[Security.Principal.WindowsIdentity]::GetCurrent().Name
(New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
foreach($n in 'docker','podman','wsl','WindowsSandbox','vmrun','VBoxManage','qemu-system-x86_64','node','python','msedge','chrome'){ $c=Get-Command $n -ErrorAction SilentlyContinue; if($c){"$n=$($c.Source)"}else{"$n=NOT_IN_PATH"} }
python -c "import subprocess; p=subprocess.run(['wsl.exe','--list','--quiet'],capture_output=True); print('wsl_exit=',p.returncode); print('stdout=',p.stdout.decode('utf-16le',errors='replace').replace(chr(0),'')); print('stderr=',p.stderr.decode('utf-16le',errors='replace').replace(chr(0),''))"
foreach($k in 'HTTP_PROXY','HTTPS_PROXY','ALL_PROXY','NO_PROXY'){if([Environment]::GetEnvironmentVariable($k)){"$k=set"}else{"$k=unset"}}
```

E1: PowerShell exit 0; identity `DESKTOP-GRL3P0P\Admin`, elevated Administrator `False`. docker, podman, WindowsSandbox, vmrun, VBoxManage, qemu-system-x86_64, msedge, chrome: `NOT_IN_PATH`; node và python có trong Program Files/Users; wsl tại `C:\Windows\system32\wsl.exe`. Tiến trình wsl exit 1, stdout in hướng dẫn sử dụng/install, không liệt kê distro; stderr rỗng. Bốn biến proxy được kiểm tra đều unset. Không khẳng định runtime không tồn tại ngoài PATH, không kết luận hệ thống không có proxy hay WSL không thể cài.

## Đối chứng TCP không loopback, chỉ trên máy này

```powershell
python -c "import socket; ip=next(x[4][0] for x in socket.getaddrinfo(socket.gethostname(),None,socket.AF_INET,socket.SOCK_STREAM) if not x[4][0].startswith('127.')); s=socket.socket(); s.bind((ip,0)); s.listen(1); s.settimeout(3); port=s.getsockname()[1]; print('CONTROL listener=host-nonloopback port='+str(port),flush=True); c=socket.create_connection((ip,port),timeout=3); a,addr=s.accept(); c.sendall(b'E1'); print('CONTROL received='+repr(a.recv(2))+' result=PASS',flush=True); a.close(); c.close(); s.close()"
```

E1: exit 0; `CONTROL listener=host-nonloopback port=56733`; `CONTROL received=b'E1' result=PASS`. Port động; listener tự đóng. Chỉ chứng minh TCP IPv4 cùng máy thông; không chứng minh Internet, IPv6, UDP, DNS, hay cách ly. Không có client trong sandbox nên không có kết quả bị chặn tại cùng đích và không có listener log đối chứng tương ứng.

## Hướng khả thi và giới hạn

Có thể thử VM/container đã có sẵn và không có network adapter/network none, hoặc launcher AppContainer không network capability nếu thực sự hoạt động với Chrome và extension, nhưng chưa chứng minh được phương án nào tại phiên này. Trước khi mở cổng cần listener tồn tại đồng thời; test cùng đích bằng host thành công và đúng tiến trình sandbox thất bại, ghi lỗi và log listener; kiểm tra IPv4/IPv6, UDP/DNS, proxy, IPC/loopback và xác thực extension chạy trong cùng ranh giới. Đối chứng này không thay thế việc xác nhận workspace/tab/debugger độc lập. Bằng chứng khảo sát AppContainer và quyền hệ thống trước đó: `qa-phuong-an-bo-sung-2133-e1.md`.
