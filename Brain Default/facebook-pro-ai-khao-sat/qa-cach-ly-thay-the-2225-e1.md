# QA thử hướng cách ly thay thế #2225 — E1

**Chưa đạt cổng cách ly:** chưa tạo được môi trường cách ly khả dụng; không có vế bị chặn, do đó không có đối chứng cùng đích. Không tải extension, dùng Facebook, thay firewall/quyền/cấu hình mạng hay dùng tab/debugger. Không đánh giá cổng độc quyền workspace. Các kiểm tra dưới đây chỉ là khảo sát và đối chứng máy chủ, không chứng minh ngăn thoát mạng.

## Tìm môi trường và proxy — PowerShell

```powershell
$ErrorActionPreference='Continue'
foreach($n in 'docker','podman','wsl','WindowsSandbox','bwrap','firejail','sandboxie','unshare'){ $c=Get-Command $n -ErrorAction SilentlyContinue; if($c){"$n=$($c.Source)"}else{"$n=NOT_IN_PATH"} }
foreach($p in 'C:\Program Files\Sandboxie-Plus\Start.exe','C:\Program Files\Docker\Docker\Docker Desktop.exe','C:\Program Files\Oracle\VirtualBox\VBoxManage.exe'){"$p=$(Test-Path $p)"}
foreach($k in 'HTTP_PROXY','HTTPS_PROXY','ALL_PROXY','NO_PROXY','http_proxy','https_proxy','all_proxy','no_proxy'){if([Environment]::GetEnvironmentVariable($k)){"$k=set"}else{"$k=unset"}}
netsh winhttp show proxy
python -c "import socket; print('DNS localhost:', sorted(set((a[0].name,a[4][0]) for a in socket.getaddrinfo('localhost',None,0,socket.SOCK_STREAM)))); print('hostname addresses:',sorted(set((a[0].name,a[4][0]) for a in socket.getaddrinfo(socket.gethostname(),None,0,socket.SOCK_STREAM))))"
```

E1 exit 0: chỉ thấy `wsl=C:\Windows\system32\wsl.exe`; các tên còn lại `NOT_IN_PATH`, ba đường dẫn `False`. Tám biến proxy unset; WinHTTP `Direct access (no proxy server)`. localhost phân giải IPv4 `127.0.0.1`, IPv6 `::1`; hostname có địa chỉ cả hai họ. Localhost có thể được giải từ hosts/cache, không chứng minh DNS ngoài hoạt động hay bị chặn. Không thấy proxy tại các điểm trên không loại trừ PAC, proxy trình duyệt hay kênh IPC.

```powershell
python -c "import subprocess; p=subprocess.run(['wsl.exe','--list','--quiet'],capture_output=True,timeout=15); print('WSL_LIST_EXIT',p.returncode); print('WSL_STDOUT',repr(p.stdout.decode('utf-16le','replace').replace(chr(0),''))); print('WSL_STDERR',repr(p.stderr.decode('utf-16le','replace').replace(chr(0),'')))"
Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings' -Name ProxyEnable,AutoDetect,AutoConfigURL -ErrorAction SilentlyContinue | Select-Object ProxyEnable,AutoDetect,@{n='AutoConfigURL_present';e={[bool]$_.AutoConfigURL}} | Format-List
```

E1: WSL exit 1, stdout là hướng dẫn `wsl --install` và `--list --online`, stderr rỗng, không liệt kê distro; không khẳng định WSL không thể cài. Internet Settings: `ProxyEnable: 0`, `AutoDetect:` rỗng, `AutoConfigURL_present: False`; chỉ phản ánh khóa/giá trị đọc được. Cả chuỗi lệnh chạy chung với thử Python TCP bị lỗi cú pháp do quote PowerShell (exit 1); kết quả TCP hợp lệ là lệnh PowerShell riêng bên dưới.

## Đối chứng TCP host IPv4/IPv6 loopback

```powershell
foreach($ip in '127.0.0.1','::1'){ try { $addr=[System.Net.IPAddress]::Parse($ip); $l=[System.Net.Sockets.TcpListener]::new($addr,0); $l.Start(); $port=$l.LocalEndpoint.Port; $c=[System.Net.Sockets.TcpClient]::new($addr.AddressFamily); $c.Connect($addr,$port); $a=$l.AcceptTcpClient(); $b=[byte[]](69,49); $c.GetStream().Write($b,0,2); $r=[byte[]]::new(2); $n=$a.GetStream().Read($r,0,2); "host=$ip port=$port bytes=$n payload=$([Text.Encoding]::ASCII.GetString($r)) PASS"; $a.Close();$c.Close();$l.Stop() } catch { "host=$ip ERROR=$($_.Exception.Message)" } }
```

E1 exit 0: `host=127.0.0.1 port=56924 bytes=2 payload=E1 PASS`; `host=::1 port=56926 bytes=2 payload=E1 PASS`. Port động, listener đóng sau mỗi thử. Đây là hai thử loopback trên host, **không phải đối chứng sandbox**, không chứng minh kết nối non-loopback, UDP, DNS hay Internet. Đối chứng host non-loopback IPv4 trước đó tại `qa-cach-ly-2209-e1.md`.

## Còn thiếu

Cần launcher/container/VM khả dụng thực sự và listener đồng thời: cùng đích host thành công, client đúng ranh giới cách ly thất bại, listener xác nhận không nhận kết nối; kiểm IPv4, IPv6, UDP/DNS, proxy/PAC, loopback/IPC, và xác minh trình duyệt/extension thực sự nằm trong ranh giới đó. Khảo sát không tìm thấy trong PATH/đường dẫn cụ thể không chứng minh không tồn tại ở nơi khác. Chưa khẳng định mọi giải pháp bất khả thi; chưa xác minh WSL/AppContainer hoạt động. Không mở cổng chỉ dựa vào các kết quả này.
