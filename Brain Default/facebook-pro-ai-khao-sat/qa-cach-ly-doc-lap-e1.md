# QA độc lập: khả năng cách ly Pro AI

## E1 thực đo trong phiên
Môi trường Windows PowerShell; chỉ đọc/kiểm cú pháp, không nạp mã extension, không gọi tab, debugger, Facebook hay thay đổi cấu hình.

Lệnh chạy từ gốc brain và đầu ra:
```
node --version
v26.13.1
node -e "for(const m of ['jsdom','playwright','puppeteer'])try{console.log(m+'='+require.resolve(m))}catch(e){console.log(m+'=NOT_FOUND')}"
jsdom=NOT_FOUND
playwright=NOT_FOUND
puppeteer=NOT_FOUND
foreach($n in @('docker','wsl','podman')) { $c=Get-Command $n -ErrorAction SilentlyContinue; if($c){Write-Output "$n=$($c.Source)"}else{Write-Output "$n=NOT_FOUND"} }
docker=NOT_FOUND
wsl=C:\Windows\system32\wsl.exe
podman=NOT_FOUND
wsl --list --quiet
# đầu ra NUL/không đọc được; mã thoát 1, không xác minh được distro khả dụng
node --check 'facebook-pro-ai-khao-sat/source/content.js'
# exit 0
node --check 'facebook-pro-ai-khao-sat/source/background.js'
# exit 0
```
Liệt kê `facebook-pro-ai-khao-sat/source` bằng tool vault: background.js, content.js, Info + change log.txt, manifest.json. Không kiểm nội dung credential. Kiểm cú pháp không phải chạy hành vi. Tình trạng phụ thuộc chỉ phản ánh thư mục làm việc của Node; không chứng minh chưa cài ở nơi khác. Không thấy docker/podman trong PATH, WSL không liệt kê thành công: **chưa chứng minh được lớp cách ly mạng cấp hệ điều hành**. Không kết luận test không mạng đã khả thi an toàn trong môi trường này.

## Kết luận cách ly và rủi ro
Về thiết kế có thể test bản snapshot độc lập bằng DOM/timer giả, Chrome API/CDP giả trong tiến trình không có đường mạng và không có kết nối Chrome thật; tạo sandbox riêng không giải quyết độc quyền ghi nguồn. Phải chụp snapshot ổn định sau khi đầu mối ghi xác nhận, hash trước/sau; chạy từ snapshot chỉ đọc, output ở thư mục QA riêng; không ghi chồng Pro AI, Bridge hoặc dữ liệu chung. Kiểm tra đường dẫn thật, symlink/junction và backup đầy đủ, phân quyền do có chuỗi nghi credential. Không suy từ trạng thái ba việc chờ rằng không có worker/khóa. Không dùng profile, tab, cookie hoặc debugger thật; snapshot/fixture không được truy cập mạng hoặc Bridge thật.

## Điều kiện để chạy và nghiệm thu
- Trước tiên xác nhận người ghi, đường dẫn, lock/phạm vi tác vụ liên quan; backup đầy đủ và thử khôi phục riêng so hash; patch/diff định danh hash, so quyền manifest không mở rộng bất ngờ. Bản khảo sát hiện thiếu icon, không coi là backup đầy đủ.
- Cần môi trường OS/container không mạng được xác minh thực tế, watchdog ngoài tiến trình, giới hạn thời gian/bước; mock chặn mặc định fetch/XHR/WebSocket/sendBeacon và toàn bộ Chrome runtime/storage/tabs/debugger/CDP; chỉ sử dụng fixture giả, không tải phụ thuộc qua mạng trong lúc test. Thử âm chứng minh chặn hoạt động; nếu không chứng minh được thì dừng, không chạy mã extension.
- Bộ test bắt buộc: Safe Mode, phê duyệt, sai danh tính, checkpoint, lỗi CDP và anti-ban đều fail closed; không post/comment/inbox thật; không báo thành công khi thiếu xác nhận; reload/scroll hữu hạn theo ngưỡng spec; không mở rộng permission/host matches; hash nguồn không đổi. Test âm có chủ đích phải bị bắt, không cho 0 test hoặc skip bắt buộc thành PASS.
- Mỗi lượt E1 thực tế phải có lệnh, mã thoát, hash snapshot/patch, runtime, chứng cứ cách ly, số pass/fail/skip, số lời gọi giả theo loại và reload/scroll; chạy lặp ít nhất 2 lần. Mock không xác nhận tương thích Chrome/Facebook thật. Xem ma trận chi tiết tại `qa-de-xuat-dom-mock.md`.

**Chưa có harness hay kiểm thử DOM/CDP, chưa kiểm chứng sửa Bridge/Pro AI, chưa nghiệm thu.** Không đổi Safe Mode, không dùng tab/debugger thật hoặc gửi tương tác. Các cổng còn thiếu không được ghi PASS.
