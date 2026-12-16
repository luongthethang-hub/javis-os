# Chẩn đoán Facebook Bridge - t_a65ef37fefd0

Thời điểm: khoảng 06:16 ngày 29/11/2026, UTC+7.

## Kết nối và danh tính
- fb_ext_status: connected=true, paused=false, safe_mode=false, writes_last_hour=0, max_writes_per_hour=12. Chế độ an toàn đang tắt trước khi kiểm tra; không thay đổi cấu hình.
- Mở https://www.facebook.com/me chuyển tới https://www.facebook.com/profile.php?id=100090963493728. Bộ phân loại trả management_shell, identity_verified=false, identity_text=Quản lý trang. Chuyển hướng này không chứng minh tài khoản thuộc chủ hoặc tư cách cá nhân.

## Kiểm thử thực tế và chẩn đoán
- fb_ext_read_page trên https://www.facebook.com/: EXTRACTION_EMPTY, posts_count=0, accepted_count=0. Hai phần tử article được quét hai lượt, cả bốn bản ghi NO_MESSAGE_SELECTOR. Đây là hai phần tử qua hai lượt, không phải bốn bài độc lập.
- Đã đọc mã thực tế D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js, khoảng dòng 310-370 và 460-466. Hàm collectVisiblePosts chỉ nhận message qua [data-ad-preview="message"] hoặc [data-ad-comet-preview="message"], không thấy selector thì từ chối. EXTRACTION_EMPTY được trả khi posts_count bằng 0. Đây là nguyên nhân trực tiếp theo mã, chưa xác minh chính xác cấu trúc DOM thực tế hoặc selector thay thế.
- Trên /me, fb_ext_read_page trả WRONG_SURFACE_MANAGEMENT_SHELL và không trích xuất bài. Không thể suy từ kiểm thử feed sang hồ sơ cá nhân.
- fb_ext_read_inbox được gọi khi tab đang ở trang chủ và trả chuỗi nội dung feed, không phải bằng chứng hội thoại hay tương tác. Không sử dụng kết quả đó làm dữ liệu inbox.

## Thay đổi, hoàn tác và giới hạn
- Không sửa mã hoặc cấu hình, không tạo bản vá. Vì selector thay thế và danh tính/tư cách chưa xác minh, chưa có cơ sở kiểm thử an toàn trên hồ sơ; sửa extension đang vận hành cần phương án sao lưu và phê duyệt thay đổi production theo quy tắc chủ.
- Chưa có thay đổi để hoàn tác. Các tệp .bak có sẵn là từ trước, không xác nhận là bản sao của lần chạy này.
- Chưa kiểm thử hồi quy hay xác nhận khắc phục. Cần xác nhận tài khoản, thu thập DOM phù hợp mà không lộ dữ liệu riêng tư, thử selector trên bản sao, kiểm tra hồi quy và có bản sao lưu trước khi đề xuất triển khai.

## Kiểm tra bổ sung khoảng 06:19 ngày 29/11/2026
- Kết nối vẫn connected=true, paused=false, safe_mode=false, writes_last_hour=0, max_writes_per_hour=12. Không đổi Safe Mode hay hạn mức.
- Danh bạ kênh lưu hồ sơ chủ Thắng Lương tại facebook.com/luongthang1990 và Fanpage Fitness At Home có ID 100090963493728. Công cụ discover_pages cũng thấy Fitness At Home với ID này. Đây là bằng chứng đối chiếu danh bạ và giao diện, không phải xác minh tài khoản hoặc tư cách đang hoạt động.
- /me vẫn chuyển đến profile.php?id=100090963493728; inspect_controls ghi Quản lý trang và cảnh báo có nút Chuyển ngay. Không thể xác định chắc danh tính/tư cách đang hoạt động chỉ từ chuyển hướng này.
- Thử lại thực tế trang chủ: home_feed, identity_verified=false, EXTRACTION_EMPTY, posts_count=0. Hai article hiển thị đều NO_MESSAGE_SELECTOR ở cả hai lượt quét; hai article khác không hiển thị. Hai lượt quét không phải bốn bài khác nhau. Tool xác nhận cuộn 341 pixel.
- Chưa thể thu thập lịch sử hay phong cách của chủ từ bài được xác minh; không có cơ sở chọn selector thay thế hay đo chất lượng bản vá. Chưa sửa extension production: thay đổi production cần xác nhận, sao lưu và kế hoạch hoàn tác theo quy tắc chủ. Nếu triển khai sau khi được duyệt, sao lưu content.js, kiểm thử trên bản sao, rồi khôi phục từ bản sao nếu hồi quy. Chưa có bản sao hoặc bản vá của lần chạy này.
- Phần còn lại: chủ xác nhận danh tính/tư cách Facebook trên giao diện; sau đó cần kiểm tra DOM thực tế, thử selector trên bản sao và xin xác nhận trước khi thay đổi production. Chưa có bài công khai nào được phê duyệt.

## Lần kiểm tra tiếp theo, khoảng 06:20 ngày 29/11/2026
- Extension connected=true, paused=false; safe_mode=false từ trước, 0 lượt ghi trong giờ, giới hạn 12 lượt/giờ. Không thay đổi cấu hình.
- Trên hồ sơ ID 100090963493728, inspect_controls trả “Quản lý trang”, cảnh báo “Chuyển ngay”. Trên trang chủ, inspect_controls không thấy cảnh báo chuyển tư cách, nhưng không chứng minh danh tính. Vẫn chưa xác minh được tài khoản đang hoạt động.
- Đọc thực tế trang chủ: EXTRACTION_EMPTY, posts_count=0; hai article hiển thị NO_MESSAGE_SELECTOR trong cả hai lượt quét. Hai article còn lại không hiển thị. Tool xác nhận điều hướng và cuộn 341 pixel.
- Kiểm tra lại content.js thực tế: collectVisiblePosts chỉ tìm hai thuộc tính data-ad-preview và data-ad-comet-preview có giá trị message. Thiếu cả hai khiến article bị loại; không có bài được nhận dẫn đến EXTRACTION_EMPTY. Đây là quan hệ xử lý theo mã, chưa chứng minh vì sao DOM Facebook thiếu các thuộc tính đó.
- inspect_controls chỉ cung cấp số lượng và trạng thái điều khiển, không xuất cấu trúc DOM hoặc selector ứng viên. Đã tìm công cụ DOM/DevTools qua hub nhưng không thấy công cụ đọc DOM tùy ý. Kiểm tra các cổng Chrome debugging 9222, 9223, 9229 không thấy cổng lắng nghe. Không khẳng định mọi cơ chế truy cập DOM đều không khả dụng.
- Chưa thử selector trên bản sao, chưa có bản vá và chưa kiểm thử hồi quy. Không sửa production vì chưa có bằng chứng DOM cho selector và quy tắc chủ yêu cầu xác nhận trước thay đổi production. Không có thay đổi extension cần hoàn tác. Phương án sau khi có selector và được duyệt: sao lưu content.js, kiểm tra bản sao, triển khai có kiểm soát rồi khôi phục bản sao nếu hồi quy.
- Không thực hiện thích, bình luận, gửi tin hoặc đăng bài; không có bằng chứng tương tác từ người khác. Không đủ dữ liệu tin cậy để học phong cách hoặc chăm sóc bằng hành động ghi.

## Kiểm tra tiếp theo, khoảng 06:23 ngày 29/11/2026
- Extension connected=true, paused=false, safe_mode=false; 0 lượt ghi trong giờ, giới hạn 12 lượt/giờ. Không thay đổi cấu hình. inspect_controls trên trang chủ trả home feed, không xác minh danh tính.
- Đọc thực tế trang chủ: 4 article được quét, 2 hiển thị bị NO_MESSAGE_SELECTOR, 2 không hiển thị, 0 bài được nhận. Lần này mã tổng là SCROLL_NO_DELTA vì cuộn yêu cầu 640 pixel nhưng dịch chuyển 0 pixel; không khẳng định lần này trả EXTRACTION_EMPTY.
- Đã kiểm tra lại mã production: chỉ hai selector message được tìm; không tìm thấy thì loại article. Chưa biết DOM thật thiếu thuộc tính vì lý do gì, chưa xác định được selector thay thế chính xác.
- Đã tạo bản sao content.js, background.js và tests tại reports/facebook-bridge-t_a65ef37fefd0-copy/. Get-FileHash xác nhận SHA-256 của content.js bản sao trùng production tại thời điểm sao chép.
- Chạy Node v26.13.1: `node --test "C:\Users\Admin\JavisOS\brains\Brain Default\reports\facebook-bridge-t_a65ef37fefd0-copy\tests\*.test.cjs"`. Cả 4 tệp test đều đạt; gồm kiểm tra mẫu 2 article, EXTRACTION_EMPTY/NO_MESSAGE_SELECTOR, scroll, Safe Mode và identity gate. Đây là kiểm thử giả lập trên bản sao chưa sửa, không phải hồi quy của bản vá hoặc xác minh DOM thực tế.
- Tìm công cụ DOM/DevTools qua hub không thấy công cụ đọc DOM tùy ý; kiểm tra cổng 9222, 9223, 9229 không thấy listener. Đây không chứng minh mọi đường thu thập DOM bị chặn. Không thử selector thay thế vì không có cấu trúc DOM thực tế và không muốn suy đoán lấy nhầm văn bản.
- Chưa sửa extension production, chưa có bản vá và chưa kiểm thử thực tế sau sửa. Bản sao là mốc tham chiếu, không cần hoàn tác production. Nếu sau này thay đổi production, cần xác nhận theo quy tắc chủ, sao lưu bản đang chạy và có kế hoạch khôi phục; bản sao hiện tại chưa chứng minh tương thích với phiên bản tương lai.
- Chưa xác minh danh tính/tư cách đang hoạt động; không thu thập được dữ liệu đủ tin cậy để xác lập phong cách. Không thực hiện lượt thích, bình luận, gửi tin hay đăng bài; không có bằng chứng tương tác từ người khác.

## Kiểm tra bổ sung khoảng 06:26 ngày 29/11/2026
- fb_ext_status: connected=true, paused=false, safe_mode=false, 0 lượt ghi trong giờ; hạn mức 12. Có 1 lệnh đang chờ, không xác định nội dung hay kết quả của lệnh đó. Không thay đổi cấu hình.
- inspect_controls: đang ở https://www.facebook.com/, feed_or_reels, tên bề mặt Trang chủ, 4 article; không có dữ kiện xác minh tài khoản. Không có cảnh báo chuyển tư cách không chứng minh đó là tài khoản cá nhân.
- fb_ext_read_page: 4 article được quét, 2 hiển thị bị NO_MESSAGE_SELECTOR, 2 không hiển thị, 0 bài được chấp nhận. Cuộn 0 pixel; kết quả SCROLL_NO_DELTA, không phải EXTRACTION_EMPTY. Lần này không có tương tác ghi.
- Kiểm tra bổ sung toàn bộ TCP listener thuộc tiến trình Chrome bằng Get-NetTCPConnection: không trả listener nào. Danh sách tiến trình Chrome có tham số chỉ thấy crashpad-handler với user-data-dir, không thấy remote-debugging trong kết quả lọc. Đây là kiểm tra tại thời điểm chạy, không chứng minh mọi đường thu thập DOM đều bị chặn.
- Manifest extension xác nhận quyền scripting và content script trên Facebook, nhưng công cụ hiện có chỉ trả chẩn đoán, không xuất DOM tùy ý; tìm công cụ browser/DevTools không tìm thấy công cụ đó. Có thể còn đường khác chưa kiểm tra, ví dụ thao tác DevTools qua giao diện. Không khẳng định bất khả thi tuyệt đối.
- Chưa có DOM thực để xác định selector, chưa thử selector trên bản sao, chưa sửa hoặc kiểm thử thực tế sau sửa. Sửa production khi chưa có bằng chứng DOM có nguy cơ trích nhầm nội dung; quy tắc chủ yêu cầu xác nhận trước khi thay đổi production. Bản sao và kết quả test giả lập cũ không phải bằng chứng sửa lỗi. Không thay đổi production nên không cần hoàn tác.
- Chưa xác minh danh tính, chưa học phong cách và chưa thực hiện chăm sóc bằng hành động ghi. Không đăng công khai, không khẳng định tương tác của người khác.

## Kiểm tra bổ sung lúc 07:33 ngày 29/11/2026
- fb_ext_status: connected=true, paused=false, safe_mode=false từ trước; 0 lượt ghi trong giờ, giới hạn 12. Không đổi cài đặt.
- inspect_controls: tab https://www.facebook.com/ là home_feed, có 2 article; tên Trang chủ không xác minh người dùng hay tư cách. Không có cơ sở xác định tài khoản cá nhân đang hoạt động.
- fb_ext_read_page thực tế: EXTRACTION_EMPTY, 0 bài được chấp nhận, 2 article hiển thị mỗi article bị NO_MESSAGE_SELECTOR qua 2 lượt quét. Đã cuộn 640 pixel; đây là 2 article chứ không phải 4 bài khác nhau.
- Thử thêm đường Windows UI Automation qua pywinauto trên cửa sổ Facebook - Google Chrome: cây accessibility chứa Document Facebook và 2 nút article; mỗi nút chỉ có 1 con loại status, đều báo offscreen. Đây là cây accessibility, không phải DOM hoặc thuộc tính CSS, nên không đủ để xác định selector message hoặc khẳng định nguyên nhân DOM. Cửa sổ có tọa độ (-1088,-725)-(8,1171). Không thu thập hoặc lưu nội dung cá nhân.
- Theo mã production đã đọc, NO_MESSAGE_SELECTOR phát sinh khi không thấy hai selector message được quy định; EXTRACTION_EMPTY là kết quả tổng khi không nhận bài. Chưa xác định được DOM thật có cấu trúc gì hoặc selector thay thế nào chính xác. Kiểm tra UI Automation bổ sung không chứng minh mọi đường thu thập DOM đều bị chặn; DevTools giao diện chưa thử. Thao tác tự động vào console khi chưa xác định trạng thái cửa sổ và quyền truy cập có thể làm gián đoạn phiên, nên không giả nhận đã thu DOM.
- Không sửa production, không đổi Safe Mode, không thử selector trên bản sao và không kiểm thử thực tế sau sửa. Bản sao/test giả lập trước đó không chứng minh đã khắc phục; không có thay đổi production cần hoàn tác. Để triển khai cần bản sao lưu đúng phiên bản, thử DOM/selector và hồi quy, cùng xác nhận trước thay đổi production theo quy tắc chủ.
- Công cụ xác nhận đọc, điều hướng và cuộn trang; không có lượt thích, bình luận, gửi tin hay đăng bài trong lượt này. Chưa xác minh danh tính hoặc thu thập phong cách đáng tin cậy, nên chưa chăm sóc bằng hành động ghi. Không xác nhận tương tác từ người khác.

## Tương tác
- Công cụ xác nhận đã điều hướng, đọc trang và cuộn trang chủ một lần 640 pixel. Không có lượt thích, bình luận, gửi tin hoặc đăng bài nào được xác nhận trong lần chạy này.
- Không đăng nội dung công khai và không khẳng định có tương tác từ người khác. Chưa chăm sóc tài khoản bằng hành động ghi vì chưa xác minh đúng tài khoản và mục tiêu/người nhận.
