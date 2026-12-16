# Thử tìm môi trường cô lập không nâng quyền — E1

**Kết quả: CHƯA ĐẠT cổng cách ly.** Đã thử gọi WSL và kiểm tra các runtime tại PATH cùng một số vị trí cài mặc định; chưa có môi trường chạy được để thực hiện vế chặn. Không đổi firewall, không cài phần mềm, không chạy Facebook hay tab/debugger. Không suy ra toàn máy chắc chắn không có runtime ở vị trí khác.

## Lệnh chạy lại và đầu ra E1

```
python -c "import os,shutil,ctypes; names=['docker','podman','wsl','WindowsSandbox','vmrun','VBoxManage','unshare','sandboxie','start','chromium','chrome','firefox']; [print(x,shutil.which(x)) for x in names]; paths=[r'C:\Program Files\Docker\Docker\resources\bin\docker.exe',r'C:\Program Files\Oracle\VirtualBox\VBoxManage.exe',r'C:\Program Files\Sandboxie-Plus\Start.exe',r'C:\Windows\System32\WindowsSandbox.exe']; [print('path',p,os.path.exists(p)) for p in paths]; print('AppContainer API',hasattr(ctypes.windll.userenv,'CreateAppContainerProfile'))"
```

E1 exit 0: docker/podman/WindowsSandbox/vmrun/VBoxManage/unshare/sandboxie đều `None`; wsl = `C:\Windows\system32\wsl.EXE`; bốn đường dẫn runtime mặc định nêu trên đều `False`; `AppContainer API True`. Có API không chứng minh tạo/khởi chạy sandbox, không chứng minh chặn mạng hoặc kiểm thử extension.

```
python -c "import subprocess,os; p=subprocess.run(['wsl.exe','--list','--verbose'],capture_output=True); print('WSL_EXIT',p.returncode); print('WSL_OUT',p.stdout.decode('utf-16le',errors='replace').strip()); print('WSL_ERR',p.stderr.decode('utf-16le',errors='replace').strip()); print('LOCAL_WSL',os.path.exists(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\WindowsApps\ubuntu.exe'))); print('WSL_CONFIG',os.path.exists(os.path.expanduser('~/.wslconfig')))"
```

E1 wrapper exit 0, `WSL_EXIT 1`; output của WSL là hướng dẫn `--install`, không liệt kê distro; `WSL_ERR` rỗng, `LOCAL_WSL False`, `WSL_CONFIG False`. Việc không có file cấu hình riêng không chứng minh WSL không cài; ở đây chưa chạy được distro.

Đối chứng TCP trước đó có lệnh và E1 tại `qa-cach-ly-doi-chung-bridge-e1.md`: host nhận `b'E1'` thành công trên IPv4 nội bộ. Đó không phải cặp thử cùng thời điểm trong/ngoài: chưa có client trong môi trường cô lập, do đó không thể kết luận chặn mạng. Chưa kiểm tra AppContainer vì cần xây dựng launcher, cấp ACL và xác minh các đường IPC/loopback; chỉ thấy API là không đủ.

## Đường xử lý khả thi, điều kiện tối thiểu

Cấp một VM Linux riêng đã có sẵn, không gắn card mạng, không thư mục chia sẻ/tunnel/clipboard/host socket, có công cụ cần dùng và dữ liệu kiểm thử giả; người thực thi phải có quyền khởi động/sử dụng VM đó. Đối chứng bằng listener tồn tại đồng thời bên host: client host cùng đích thành công, client VM thất bại có timeout/mã lỗi, listener không nhận gói; lặp cho IPv4, IPv6 và UDP/DNS nếu được hỗ trợ. Kiểm tra cấu hình thiết bị mạng VM, IPC và phương thức đưa fixture vào trước khi cho chạy; không dùng debugger hoặc profile Chrome chung. Một container runtime đã hoạt động với quyền chạy và `--network none` là phương án khác, nhưng phải kiểm tra mount/socket và loopback; bản thân `--network none` không phải bằng chứng kiểm thử end-to-end.

Nếu chưa có VM/runtime như trên, cần người quản trị cấp sẵn một môi trường hoặc cài và cấu hình runtime phù hợp; không khẳng định mọi phương án đều cần admin. Riêng điều phối phạm vi ghi Bridge vẫn là cổng độc lập, không được coi là đạt vì có VM. Chưa sửa mã, chưa test extension.
