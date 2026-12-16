# QA tích hợp độc lập — E1

## Kết luận
**CHƯA NGHIỆM THU**: chưa có bản sửa Pro AI/Bridge được giao kèm định danh và ranh giới ghi, backup/rollback chưa được thực hiện; không thể chứng minh hành vi sau sửa. Khảo sát này là kiểm tra baseline, không phải test tích hợp hay test runtime. Bản sao không đầy đủ để nạp extension: thiếu icon. Không nạp bản sao vào Chrome đang đăng nhập vì có thể khôi phục trạng thái tự tương tác. Không thực hiện đọc Facebook, cuộn, chuyển tài khoản, đăng, bình luận hoặc gửi inbox trong lượt này.

## E1 có thể lặp lại (PowerShell tại gốc vault)
```
$s='facebook-pro-ai-khao-sat/source'; $o='D:\AI AGENT\Extension Chrome\Facebook Pro AI'
foreach($f in @('manifest.json','background.js','content.js','Info + change log.txt')) {
 if ((Test-Path "$o\$f") -and (Test-Path "$s\$f")) {
  $a=(Get-FileHash "$o\$f" -Algorithm SHA256).Hash; $b=(Get-FileHash "$s\$f" -Algorithm SHA256).Hash
  Write-Output "E1 $f source_copy_equal=$($a -eq $b) sha256=$b"
 } else { Write-Output "E1 $f missing" }
}
node --check "$s/background.js"; Write-Output "E1 background_syntax_exit=$LASTEXITCODE"
node --check "$s/content.js"; Write-Output "E1 content_syntax_exit=$LASTEXITCODE"
Write-Output "E1 copy_icon_exists=$(Test-Path "$s/icon.png")"
Write-Output "E1 original_icon_exists=$(Test-Path "$o/icon.png")"
```
E1 lệnh PowerShell exit 0; bốn cặp hash bằng nhau: manifest `652599C723267B7CF5AC18B0383978B08EB663B18DDCEB8911DDB5F4A2EA4970`, background `1A29E4F6EE985FD2938E500E092C1847BF7668E11D38DC239D1FD223E00D5AAE`, content `AE08E525CCBA06361BDE1EF2CFE0487CEA0FC1E7FBF7B9CD1B0A7B7F94D422E0`, tài liệu `6CFE2DDAAC95EDA9CC6029BE0598040F94C6A95C4F30333280F96A01EF8726E2`. Hai kiểm tra cú pháp exit 0; copy_icon_exists=False, original_icon_exists=True. Hash khớp chỉ với bốn file tại thời điểm kiểm tra, không chứng minh không có thay đổi khác hay rollback sẵn sàng.

## E1 Bridge (tool fb_ext_status, chỉ đọc)
Kết nối=true, paused=false, safe_mode=false, pending_commands=0, writes_last_hour=0, max_writes_per_hour=12, active URL https://www.facebook.com/; extension_folder là `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`, không phải Pro AI. Đây là ảnh chụp thời điểm, không chứng minh Bridge kiểm soát Pro AI, không chứng minh không có hành động do thành phần khác, không chứng minh danh tính tài khoản hay chức năng anti-ban. Không đổi cấu hình.

## Bảo mật và giới hạn
Manifest baseline đã yêu cầu `debugger` và host wildcard; không có manifest trước/sau patch để đánh giá mở rộng quyền. `content.js:12` chứa chuỗi nghi credential: không đưa vào log, hạn chế chia sẻ/commit, chủ sở hữu cần kiểm tra và thu hồi/luân chuyển nếu có hiệu lực. Các rủi ro reload, điều hướng checkpoint, tự tương tác và báo thành công sai là phát hiện tĩnh tại `qa-an-toan-ban-sao.md`, `ranh-gio-doc-dieu-huong.md`, `khao-sat-tuong-tac.md`, chưa xác minh runtime. Không có backup đầy đủ được xác nhận, chưa thử rollback; không tự sửa nguồn.

## Cổng nghiệm thu cần chạy sau khi có patch
- Có định danh patch, hash trước/sau, quyền ghi độc quyền và backup đầy đủ hạn chế truy cập; thử phục hồi tại bản tạm, đối chiếu hash, không ghi đè thay đổi người khác.
- Bộ test cách ly mock Chrome/DOM/network/CDP/timer: mặc định chặn mạng, đếm và assert 0 post/comment/inbox; test chạy/dừng và trạng thái lưu, sai tài khoản, thiếu DOM, checkpoint/login, 429/CDP lỗi; không được báo thành công giả. Test giới hạn thời gian, số reload và scroll, dừng khi delta=0. Xuất E1 lệnh, exit, assertion, số đếm và hash patch.
- So sánh manifest trước/sau: không thêm quyền hoặc host chưa duyệt; kiểm Safe Mode và anti-ban bằng kiểm thử âm/dương, không suy diễn từ một ảnh trạng thái.
- Chỉ thử Chrome đọc sau khi xác nhận chính xác extension, tab/tài khoản, cơ chế tự tương tác thực sự đã tắt và điều kiện an toàn; giới hạn thời gian/số cuộn, dừng khi bất thường. Thu E1 không chứa dữ liệu riêng tư và xác minh không phát lệnh ghi. Hiện chưa đạt các điều kiện này.
