# QA phương án cách ly bổ sung — E1

**Chưa đạt cổng cách ly.** Khảo sát phương án chưa thử: AppContainer, QEMU và trạng thái tính năng Windows Sandbox/Hyper-V. Chưa có launcher AppContainer và môi trường thử extension được chứng minh tương thích; chỉ thấy profile/API không chứng minh cách ly. Chưa thực hiện cặp thử kết nối đồng thời thành công/bị chặn, nên không được mở cổng. Đối chứng cũ tại `qa-cach-ly-doi-chung-bridge-e1.md` không phải cặp thử mới. Không thay đổi quyền, firewall, profile, mạng hay chạy Facebook/CDP.

## Lệnh PowerShell và đầu ra E1

```powershell
$p='HKCU:\Software\Classes\Local Settings\Software\Microsoft\Windows\CurrentVersion\AppContainer\Mappings'
if(Test-Path $p){Get-ChildItem $p -ErrorAction Continue | Select-Object -First 10 -ExpandProperty PSChildName} else {'mapping registry absent'}
foreach($n in 'psexec','runas','qemu-system-x86_64','bwrap','firejail','procexp','pythonw','msedge'){ $x=Get-Command $n -ErrorAction SilentlyContinue; if($x){"$n : $($x.Source)"}else{"$n : unavailable in PATH"}}
foreach($p in @('C:\Program Files (x86)\Windows Kits\10\bin','C:\Program Files\Sandboxie-Plus\Start.exe','C:\Program Files\qemu\qemu-system-x86_64.exe')){ "$p : $(Test-Path $p)" }
```

E1: có ít nhất 10 khóa profile SID AppContainer trong registry người dùng; không sử dụng hoặc sửa các profile đó. `qemu-system-x86_64`, `bwrap`, `firejail`, `psexec`, `procexp`, `msedge` không thấy trong PATH; `runas` và `pythonw` có trong PATH. Cả ba đường dẫn được kiểm tra trả `False`. Điều này không loại trừ cài đặt ở đường dẫn khác.

```powershell
foreach($f in 'Containers-DisposableClientVM','Microsoft-Hyper-V-All'){ "=== $f ==="; Get-WindowsOptionalFeature -Online -FeatureName $f -ErrorAction Continue | Select-Object FeatureName,State | Format-List }
Get-Command CheckNetIsolation.exe -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source
foreach($p in @('C:\Program Files\VMware\VMware Workstation\vmrun.exe','C:\Program Files\qemu\qemu-system-x86_64.exe','C:\Program Files\Oracle\VirtualBox\VBoxManage.exe')){"$p = $(Test-Path $p)"}
```

E1: cả hai truy vấn tính năng trả lỗi `The requested operation requires elevation`; **không xác định được trạng thái tính năng**. PowerShell tổng exit 0 không có nghĩa các truy vấn thành công. `CheckNetIsolation.exe` có tại `C:\Windows\system32\CheckNetIsolation.exe`; đây là tiện ích chẩn đoán, không phải bằng chứng môi trường sandbox hoạt động. Ba đường dẫn VM được kiểm tra đều `False`. Lệnh đầu tiên có thử truyền mảng cho `-FeatureName`, bị `ParameterBindingException`; lệnh trên đã sửa và kết quả là lỗi elevation.

## Hướng tiếp theo không nới cổng

AppContainer có thể nghiên cứu bằng launcher riêng không có network capability, nhưng cần xác minh thực sự khởi tạo được Chrome/extension, quyền đọc fixture và sandbox, các ngoại lệ loopback/IPC; hiện chưa có bằng chứng. Nếu có launcher hợp lệ thì phải chạy listener host và hai client đồng thời cùng đích: host thành công, tiến trình test bị chặn, listener không nhận kết nối sandbox; kiểm tra IPv4/IPv6/UDP/DNS và các đường qua host, không dùng tab/debugger thật. Điều này vẫn không thay thế cổng độc quyền ghi Bridge. Không khẳng định mọi phương án đã cạn hay bắt buộc nâng quyền.
