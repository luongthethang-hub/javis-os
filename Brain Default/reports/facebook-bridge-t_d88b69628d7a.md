# Facebook Bridge - t_d88b69628d7a

Kiểm tra ngày 06/12/2026, khoảng 10:55 UTC+7. Kết luận: tái lập được điểm chặn surface gate, chưa chứng minh được nguyên nhân gốc hay đọc thành công bài viết.

## Bằng chứng thực tế
- Extension báo connected=true, paused=false, safe_mode=false, writes_last_hour=0. Không thay đổi các cấu hình này.
- `fb_ext_inspect_controls` với URL `https://www.facebook.com/VietXoTamDiep` trả hostname www.facebook.com, page_name `Quản lý trang`, hai article trên màn hình. Nhãn channel_type chỉ là nhận diện sơ bộ.
- `fb_ext_read_page` với URL trên trả `management_shell`, evidence `management_label:quan ly trang`, canonical rỗng, expected_identity có page_id và name đều rỗng, identity_verified=false. Hai article bị loại với `WRONG_SURFACE_MANAGEMENT_SHELL`, accepted_count=0, posts_count=0, reload_count=0, scroll_proof rỗng.
- `text_length=0`, `has_message=false`, `has_permalink=false` ở các diagnostic không chứng minh article thực sự trống: theo bản mã tham chiếu, collector dừng tại nhánh shell trước khi đọc các selector.
- Gọi read_page không truyền URL nhắm vào tab Meta Business Suite inbox, không phải URL mục tiêu; kết quả shell ở tab đó không phải bằng chứng về trang mục tiêu. Web fetch độc lập trả HTTP 400.

## Bổ sung kiểm tra lượt tiếp theo, 06/12/2026
- `fb_ext_discover_pages(auto_open_directory=false)` đọc tab đúng URL mục tiêu. DOM có các liên kết `/VietXoTamDiep/followers`, `/about`, `/reels_tab`, `/photos` và thanh Bài viết, Giới thiệu, Reels, Ảnh. Điều này chứng minh có thành phần hồ sơ và điều hướng nội dung ngay trên bề mặt bị gọi là shell; chưa chứng minh tên hoặc page ID của Trang, hay tư cách sở hữu.
- Cùng DOM hiển thị dòng “Đoàn trường Cơ điện NN & MT - CAEE đã phát trực tiếp.” và liên kết `/doantruongvietxo`. Đây là bằng chứng có nội dung hoạt động hiển thị, không chứng minh đó là bài do Trang mục tiêu đăng hoặc có permalink bài.
- Danh bạ chỉ có Fitness At Home và Thắng Lương, không có VietXoTamDiep. Chưa có căn cứ đối chiếu danh tính Trang hoặc xác nhận URL thuộc chủ sở hữu.
- Hai lần `fb_ext_read_page`, một lần có URL và một lần không truyền URL, đều trả `RELOAD_GUARD_TRIGGERED`, navigation event reload tại start_time=0, articles_seen=0. Không thể suy ra tool chủ động reload hoặc đã đọc bài; hai lần có duration lần lượt 2859,5 ms và 1276,7 ms. Một lần `fb_ext_scan_trending` cũng trả cùng guard và navigation event 1276,7 ms. Event có thể là navigation lịch sử; chưa có bằng chứng xác định nguồn reload hay lỗi guard.
- Kiểm tra môi trường thực tế bằng PowerShell: `Test-Path 'D:\AI AGENT\Extension Chrome\Javis-FB-Bridge'` trả `False`; không thấy tiến trình Chrome/Edge trong môi trường terminal. Extension vẫn báo connected. Không đủ căn cứ khẳng định terminal và browser cùng filesystem hay host.
- Nhãn `Quản lý trang` trên bề mặt có các tab và liên kết hồ sơ làm giả thuyết false positive đáng kiểm tra. Tuy nhiên chưa biết hai article bị loại là bài hợp lệ; chưa chứng minh mã production trùng bản sao, nên chưa kết luận root cause hoặc tạo diff production.
- Không có connector Graph API được liệt kê trong `javis_connections`; danh bạ extension không cung cấp định danh Trang mục tiêu. Không thể xác minh page ID hay kiểm thử đọc bài thật qua nguồn độc lập trong phiên này.
- Điểm còn chặn: thiếu truy cập DOM chi tiết và đúng mã extension đang chạy, thêm reload guard khiến lần đọc hiện tại dừng trước collector. Không thay guard, production, bảo mật; không đăng hay gửi. Chưa có diff, backup hay rollback đáng tin cậy để trình duyệt. Muốn vá phải xác minh host, sao lưu mã thực tế và hash, tạo fixture đối chứng identity/surface/reload, chuẩn bị diff và rollback trước khi xin duyệt triển khai.

## Phân tích và giới hạn
- Bản sao cũ `reports/facebook-bridge-t_a65ef37fefd0-copy/content.js`, dòng 224-241, phân loại shell khi h1 chứa `quan ly trang`. Dòng 212-220 chỉ trích danh tính kỳ vọng từ URL số hoặc dạng /people/, nên slug /VietXoTamDiep không tạo expected identity. Điều này phù hợp với telemetry live, nhưng chưa xác nhận mã thực thi hiện tại trùng bản sao.
- Chưa đủ bằng chứng để kết luận đây là shell thật, hay heading quản trị xuất hiện trên timeline hợp lệ gây false positive. Cũng chưa xác minh danh tính Trang, tư cách hoạt động hoặc nội dung hai article. Không được bỏ qua guard chỉ để lấy bài.
- Đường dẫn extension mà status báo `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js` hiện không tồn tại trong môi trường terminal phiên này. Vì vậy không kiểm tra được phiên bản production, sao lưu đúng phiên bản hay tạo diff có cơ sở. SHA-256 bản sao cũ: `be453ed10dd218169f39e1873ef7ec1ce95b6940e54474280004bf781190500f`.

## Tự kiểm thử
- Chạy `node --test reports/facebook-bridge-t_a65ef37fefd0-copy/tests/*.test.cjs` trên Node v26.13.1: 3 file đạt, 1 file thất bại. `read-page-regression.test.cjs` báo 6/6 case đạt, gồm shell gate và identity mismatch. Đây là fixture cũ, không chứng minh live đã sửa.
- `empty-result-contract.test.cjs` thất bại ENOENT vì hard-code đường dẫn production trên D:. Không coi là test đạt.
- Chưa có bản vá, chưa có backup production mới và chưa có diff để duyệt. Không sửa production, cấu hình bảo mật hay đăng/gửi lên Facebook. Cần có quyền truy cập đúng bản mã đang chạy và bằng chứng DOM/identity đọc được, trước khi thiết kế bản vá và fixture. Sau đó sao lưu phiên bản thực tế, đối chiếu hash, trình diff và kế hoạch hoàn tác trước triển khai.
