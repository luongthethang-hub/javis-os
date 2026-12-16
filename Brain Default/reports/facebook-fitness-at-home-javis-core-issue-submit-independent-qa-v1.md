# Kiểm định độc lập — Submit GitHub issue Facebook Bridge

- **Mã việc:** `FB-BRIDGE-FAH-ISSUE-SUBMIT-QA-V1`
- **Phiên bản đầu ra:** v1.0
- **Thời điểm kiểm định:** `2026-11-28T04:22:36+07:00`
- **Người thực hiện Submit:** Chuyên gia Kênh & Kết nối Facebook
- **Người kiểm định độc lập:** Kiểm định vận hành độc lập
- **Nguồn chuẩn:** `reports/facebook-fitness-at-home-javis-core-issue-escalation-v1.md`
- **Biên nhận được kiểm:** `reports/facebook-fitness-at-home-javis-core-issue-submit-receipt-v1.md`
- **Đối tượng thật:** https://github.com/blogminhquy/javis-os/issues/1919
- **Phạm vi:** chỉ hậu kiểm issue/biên nhận và trạng thái an toàn; không retest, read, scroll, reload, điều hướng, đăng, bình luận hay Inbox Facebook.

## Kết quả từng tiêu chí

| Mã việc | Đầu ra/phiên bản | Tiêu chí quan sát được | Bằng chứng | Kết quả | Trạng thái | Lỗi còn lại / điều kiện thử lại |
|---|---|---|---|---|---|---|
| FB-BRIDGE-FAH-ISSUE-SUBMIT-QA-V1 | Issue #1919 + receipt v1.0 | URL/ID/repository/state xác thực được | GitHub CLI và trang GitHub trực tiếp: `number=1919`, URL đúng, repo `blogminhquy/javis-os`, `state=OPEN` | Đạt — E1, đọc trực tiếp metadata GitHub | ĐẠT | Không |
| FB-BRIDGE-FAH-ISSUE-SUBMIT-QA-V1 | Issue #1919 + receipt v1.0 | Timestamp và tác giả khớp biên nhận | GitHub CLI: `createdAt=2026-11-27T21:20:30Z`, tương đương `2026-11-28T04:20:30+07:00`; author `luongthethang-hub` | Đạt — E1 | ĐẠT | Không |
| FB-BRIDGE-FAH-ISSUE-SUBMIT-QA-V1 | Issue #1919 + source v1.0 | Title và body khớp hồ sơ nguồn đã duyệt | Đối chiếu trực tiếp body từ `gh issue view` với file nguồn: **142/142 dòng giống nhau theo nội dung**; chênh byte/hash chỉ do quy ước xuống dòng CRLF/LF, không có chênh nội dung | Đạt — E1 | ĐẠT | Không |
| FB-BRIDGE-FAH-ISSUE-SUBMIT-QA-V1 | Receipt v1.0 | Biên nhận ghi đủ URL, ID, timestamp, author, lệnh và exit code | Đọc trực tiếp file biên nhận; các trường khớp metadata GitHub | Đạt — E1 | ĐẠT | Không |
| FB-BRIDGE-FAH-ISSUE-SUBMIT-QA-V1 | Snapshot an toàn hậu kiểm | Safe Mode bật, không có lệnh chờ hoặc lượt ghi | `fb_ext_status` lúc QA: connected=true, paused=false, safe_mode=true, URL đúng kênh, pending=0, writes=0/12 | Đạt — E1 | ĐẠT | Không |
| FB-BRIDGE-FAH-ISSUE-SUBMIT-QA-V1 | Snapshot DOM hậu kiểm | Freeze được giữ, không retest; chỉ inspect không truyền URL | `fb_ext_inspect_controls`: URL không đổi, `page_name=Quản lý trang`, cảnh báo `Chuyển ngay`, 2 article; QA không gọi read_page/scroll/reload/click | Đạt — E1 cho snapshot và nhật ký thao tác phiên QA; tuyên bố “không có mọi thao tác ngoài phiên QA” dựa biên nhận là E3 | ĐẠT | Chỉ mở freeze sau build sửa xác định và cổng retest độc lập |

## Đối chiếu kỳ vọng / thực tế

- **Kỳ vọng:** issue thật tồn tại và mở; URL/ID/timestamp xác thực được; nội dung khớp hồ sơ nguồn; Safe Mode/freeze không bị phá.
- **Thực tế:** issue `#1919` đang `OPEN`; metadata khớp biên nhận; body khớp đủ 142 dòng với hồ sơ nguồn; Safe Mode=true, pending=0, writes=0/12; không chạy retest Facebook.
- **Lưu ý:** câu `PREFILLED / NOT SUBMITTED` nằm trong mục lịch sử của body nguồn. Metadata GitHub và biên nhận là nguồn có thẩm quyền cho trạng thái hiện tại `SUBMITTED / OPEN`; không cần sửa issue trong bước này.

## Kết luận

**PASS / ĐẠT** cho việc Submit issue và biên nhận, mức bằng chứng **E1** từ GitHub, file nguồn, biên nhận và snapshot Bridge đọc trực tiếp. Có thể đóng **bước Submit issue**; không được hiểu là lỗi Core đã sửa hay retest đã đạt. Freeze tiếp tục giữ cho tới khi có build/commit sửa xác định và đáp ứng checklist retest read-only.

## Giới hạn và hoàn tác

- Chưa kiểm thử bản sửa Core; chưa chạy lại Facebook.
- Không có thay đổi Facebook để hoàn tác. Nếu issue bị gửi nhầm, hướng hoàn tác quản trị là đóng issue kèm lý do; QA không tự thực hiện vì ngoài phạm vi phê duyệt hiện tại.
