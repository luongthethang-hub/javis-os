# QA độc lập bản sao — 2026

## E1: phạm vi và nguy cơ bí mật
- `facebook-pro-ai-khao-sat/source/` có 4 file: background.js (11291 byte), content.js (48179 byte), Info + change log.txt (10825 byte), manifest.json (701 byte). SHA-256 bản sao lần lượt: `1a29e4f6ee985fd2938e500e092c1847bf7668e11d38dc239d1fd223e00d5aae`, `ae08e525ccba06361bde1ef2cfe0487cea0fc1e7fbf7b9cd1b0a7b7f94d422e0`, `6cfe2ddaac95eda9cc6029be0598040f94c6a95c4f30333280f96a01ef8726e2`, `652599c723267b7cf5ac18b0383978b08eb663b18ddceb8911ddb5f4a2ea4970`. Đây là hash bản sao; QA không tự đối chiếu bản gốc.
- **Cảnh báo:** `content.js:12` chứa chuỗi không rỗng gán cứng cho `apiKeyGemini`, phải coi là credential có khả năng lộ dù chưa xác minh hiệu lực. Không chép giá trị vào báo cáo/log; hạn chế truy cập bản sao, không chia sẻ/commit, đề nghị chủ sở hữu kiểm tra và thu hồi/luân chuyển nếu là khóa thật. Nhận định quét sơ bộ trước đó không phát hiện credential là không đủ tin cậy. Chưa sửa bản sao hoặc bản gốc vì ngoài phạm vi và cần giữ bằng chứng.
- manifest tham chiếu `icon.png` nhưng bản sao không có; không coi là gói extension đầy đủ, chưa thử nạp Chrome. Không có chứng cứ về file nguồn ngoài 4 file và icon do đồng đội báo.

## E1: kiểm tra tĩnh lặp lại
Chạy tại gốc vault: `node --check facebook-pro-ai-khao-sat/source/background.js` và `node --check facebook-pro-ai-khao-sat/source/content.js`: mỗi lệnh exit 0, không output. Chỉ xác nhận cú pháp, không xác nhận hành vi an toàn.

Lệnh liệt kê, hash và đếm chỉ báo (không in giá trị): `python -c "import pathlib,hashlib,re; p=pathlib.Path('facebook-pro-ai-khao-sat/source'); [(print(f.name, f.stat().st_size, hashlib.sha256(f.read_bytes()).hexdigest(), 'secret_indicators=',len(re.findall(r'(?i)(api[_-]?key|bearer|password|token|secret)',f.read_text(encoding='utf-8',errors='replace'))))) for f in sorted(p.iterdir()) if f.is_file()]"`. E1: background 6, content 6, tài liệu 2, manifest 0; đây là số lần từ khóa, không phải số bí mật, không chứng minh không còn bí mật khác.

## Nhận định tĩnh và hạn chế
- `manifest.json` yêu cầu debugger và `*://*/*`: quyền rất rộng sẵn có, không có baseline manifest cũ để kết luận mở rộng quyền hay không.
- `content.js:9,13`: mặc định isRunning=false nhưng autoComment=true, dailyLimit=800; `:737,750` đọc trạng thái đã lưu, vì vậy không giả định mặc định là trạng thái lúc chạy. `background.js:121` xử lý cdpType và phát Enter; không chạy thử trên tài khoản thật. `:255` reload sau hơn 30 lần cuộn không like; `:250–277` cuộn và `:109–118` điều hướng. Không có bằng chứng runtime về dừng vòng lặp hoặc reload vô hạn.
- `background.js` gửi prompt và key đến nhà cung cấp AI; nội dung bài và lịch sử có thể được truyền ra ngoài. Chưa gọi API hay xác minh policy.
- Tài liệu v30, manifest v31.2, comment đầu source v33.x khác nhau; không dùng tài liệu cũ làm bằng chứng hành vi hiện tại.
- Không có bản sửa Bridge trong phạm vi bằng chứng này; không nghiệm thu Bridge, Safe Mode, anti-ban, không đăng/comment/inbox, không cuộn vô hạn hoặc reload vô hạn chỉ bằng kiểm tra tĩnh.

## Đề xuất kiểm thử cách ly
1. Xử lý credential trước khi chia sẻ; tạo bản fixture riêng đã redaction, không sửa bản gốc; mock chrome.storage, chrome.debugger, fetch, timers, window.scroll, history và location; chặn mạng mặc định. Không nạp bản sao hiện tại vào Chrome đang đăng nhập.
2. Test `isRunning=false` và persisted true, dừng trong từng vòng; assert số lệnh CDP click/type/Enter, fetch, scroll và reload khi dừng đều bằng 0. Dùng fake timers, thử chạy lại sau reload và sau lỗi DOM, đặt giới hạn số bước và timeout.
3. Test quyền bằng so sánh manifest trước/sau và allowlist: fail nếu thêm `debugger`, host wildcard hay quyền mới chưa duyệt; manifest hiện tại đã có cả debugger lẫn wildcard.
4. Test 429, lỗi fetch/CDP, checkpoint/login, tab ẩn, không có bài, scroll delta=0: phải dừng hữu hạn, không fallback sang tương tác công khai, không tự phục hồi lặp. Mock phải ghi output E1 (lệnh, mã thoát, assertions và số hành động). Kiểm thử thực tế chỉ trong môi trường giả lập cô lập; không thực hiện post/comment/inbox.
