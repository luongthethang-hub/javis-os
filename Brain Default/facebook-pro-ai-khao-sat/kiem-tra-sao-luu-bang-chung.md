# Kiểm tra bản sao và phục hồi

Nguồn: `D:\AI AGENT\Extension Chrome\Facebook Pro AI`. Đường dẫn tồn tại, đọc/liệt kê được 5 file, tổng 98.635 byte; ACL gồm Authenticated Users Modify và Users ReadAndExecute (ACL không chứng minh quyền ghi thực tế của mọi tài khoản). Không thử ghi vào nguồn.

Đã tạo trong vault `facebook-pro-ai-khao-sat/kiem-tra-sao-luu-a6e3f233ec1e40f59528bcfd901a260e/` ba thư mục: `backup`, `ban-sao-doc-lap` (sao từ backup), `phuc-hoi-thu` (sao từ backup). So sánh tên tương đối và SHA-256: nguồn/backup 0 khác biệt, backup/bản sao 0 khác biệt, backup/phục hồi thử 0 khác biệt; mỗi thư mục 5 file. Không phát hiện reparse point trong nguồn. Đây là bản sao độc lập về đường dẫn và nội dung, không chứng minh cách ly mạng hoặc không có tiến trình khác cùng truy cập. Chưa thử phục hồi đè lên nguồn; phương án là dừng mọi tiến trình ghi, đối chiếu hash, lưu trạng thái hiện tại, phục hồi từ backup rồi so sánh hash và kiểm tra trước khi vận hành, chỉ thực hiện khi được phép.

SHA-256 nguồn tại lúc kiểm tra:
- background.js: 1A29E4F6EE985FD2938E500E092C1847BF7668E11D38DC239D1FD223E00D5AAE
- content.js: AE08E525CCBA06361BDE1EF2CFE0487CEA0FC1E7FBF7B9CD1B0A7B7F94D422E0
- icon.png: BC343DE92A881CD503870D352AE9C607C3A123789E3B24CB9F6BC47BB0A31B9B
- Info + change log.txt: 6CFE2DDAAC95EDA9CC6029BE0598040F94C6A95C4F30333280F96A01EF8726E2
- manifest.json: 652599C723267B7CF5AC18B0383978B08EB663B18DDCEB8911DDB5F4A2EA4970

Lần lệnh đầu đã tạo và sao chép ba thư mục nhưng bước tính hash lỗi do tên hàm `H` trùng alias PowerShell `Get-History`; lệnh sau dùng `Get-Hashes` và so sánh thành công. Không sửa mã gốc, không điều khiển Facebook, tab hay debugger. Chưa xác minh phạm vi ghi các việc Bridge và chưa chứng minh cách ly mạng cấp hệ điều hành; kết quả này không cho phép kết luận đủ điều kiện sửa/test.
