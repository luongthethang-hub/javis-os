# Báo cáo hợp nhất sau QA v2 — Fitness At Home

- **Mã hồ sơ:** `FB-FAH-CONSOLIDATED-V2`
- **Phiên bản:** v2.0
- **Ngày hợp nhất:** 28/11/2026 (UTC+7 theo dấu thời gian hồ sơ nguồn)
- **Chủ việc hợp nhất:** Trưởng nhóm Chăm sóc Facebook (`ag_2dfe03bcef742624`)
- **Người kiểm độc lập:** Kiểm định vận hành độc lập (`ag_19618f171157ebd8`), khác người làm
- **Kênh đích:** Fitness At Home — `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID trên URL:** `100090963493728` — chỉ là **ID lead**, chưa xác nhận là canonical Page ID
- **Phạm vi:** đọc và lập tài liệu nội bộ; không đăng, bình luận, gửi Inbox, lên lịch, đổi quyền/cấu hình hay thử quyền ghi
- **Phán quyết theo QA độc lập v2:** **CHỜ NGHIỆM THU / NOT PUBLISH-READY**

## 1. Kết quả đọc thực tế

1. Hồ sơ ghi nhận hai lượt `fb_ext_read_page(limit=20)`, một lượt trên URL được cấp và một lượt trên đường dẫn theo numeric ID. Cả hai trả `ok=true`, `posts_count=0`, `posts=[]`.
2. Không có post record hợp lệ; permalink/ID, thời gian, caption, format, CTA và chỉ số tương tác đều **NOT CHECKED**.
3. DOM thấy 2 node `article`, nhưng đây chỉ là proxy DOM trong shell quản lý, không được tính là hai bài và không được dùng làm mẫu số/KPI.
4. Cơ chế đọc có lời gọi `humanReadScroll`, nhưng không có telemetry `scrollY` trước/sau, số vòng và timestamp từng nhịp. Chủ trực tiếp quan sát tab reload lặp và không thấy cuộn. Vì vậy **chưa có bằng chứng cuộn thực tế**.
5. Sau phản hồi của chủ, retry/read/scroll đã được đóng băng. Ledger đóng băng ghi Safe Mode bật, `pending_commands=0`, `writes_last_hour=0/12`, không có thao tác ghi.
6. Preflight read-only ngay trước khi lập báo cáo này: Bridge `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0/12`. `fb_ext_inspect_controls` trên URL đích vẫn trả `page_name="Quản lý trang"`, `channel_type_detected="page_or_profile"`, `is_group=false`, `articles_on_screen=2`, đồng thời cảnh báo đang thấy nút **“Chuyển ngay / Switch Now”**, nên có khả năng còn ở tư cách cá nhân. Không gọi lại `read_page`, không retry và không thao tác công khai.

## 2. Bằng chứng và mức kết luận

| Mã | Bằng chứng | Kết luận được phép |
|---|---|---|
| EV-01 | `reports/facebook-fitness-at-home-post-read-ledger-v1.md` | Hai lượt đọc limit 20 trả 0 record; không suy Page trống |
| EV-02 | `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md` | Điểm chặn ở shell “Quản lý trang”/extractor; claim cuộn thật chưa đủ telemetry |
| EV-03 | `reports/facebook-fitness-at-home-retry-freeze-ledger-v1.md` | Đã dừng retry; Safe Mode bật; 0 thao tác ghi tại thời điểm đóng băng |
| EV-04 | `reports/facebook-fitness-at-home-corpus-content-analysis-v1.md` | Corpus hợp lệ bằng 0; khóa phân tích bài thật |
| EV-05 | `reports/facebook-fitness-at-home-visible-engagement-evidence-v1.md` | Không có reaction/comment/share/view/reach hợp lệ; không tính tỷ lệ |
| EV-06 | `reports/facebook-fitness-at-home-next-7-content-hypotheses-v1.md` | Đúng 7 giả thuyết nội dung, đủ mục tiêu/format/hook/CTA/KPI/điều kiện khóa |
| EV-07 | `reports/facebook-fitness-at-home-independent-qa-v2.md` | QA độc lập: artifact đạt ở phạm vi kiểm soát nội bộ; luồng đọc thật chưa đủ bằng chứng; NOT PUBLISH-READY |
| EV-08 | Preflight runtime trong lượt hợp nhất v2 | Bridge sống/Safe Mode; vẫn ở “Quản lý trang”, 2 article, không phải Group, có cảnh báo tư cách cá nhân |

**Phân loại:** kết quả tool/file là dữ kiện có nguồn; chẩn đoán selector/ngữ cảnh là suy luận kỹ thuật; Page canonical, capability, nội dung thật và Insights giữ **NOT CHECKED**.

## 3. Phân tích nội dung và hiệu suất

- **Chủ đề:** NOT CHECKED.
- **Định dạng:** NOT CHECKED.
- **Giọng điệu:** NOT CHECKED.
- **Mức tương tác:** CHƯA CÓ DỮ LIỆU; không điền 0 cho reaction/comment/share/view/reach.
- **Điểm mạnh/yếu của nội dung Page:** NOT CHECKED.
- **Tăng tương tác/like/follow:** chỉ có khung giả thuyết; chưa thể tuyên bố format thắng, đặt target hay cá nhân hóa theo lịch sử Page.

`posts_count=0` là output extractor trong ngữ cảnh lỗi, **không phải bằng chứng Fanpage trống hoặc nội dung kém**.

## 4. Bảy đề xuất kế tiếp — chỉ là giả thuyết nội bộ

1. Poll/ảnh “Rào cản bắt đầu tại nhà”: thời gian, không gian hay chưa biết bắt đầu.
2. Carousel checklist chuẩn bị góc vận động trước khi tập.
3. Reel “Một động tác, ba điểm tự kiểm”, động tác/cue phải qua chuyên gia.
4. Carousel “Biến thể nhẹ hơn không có nghĩa là kém hơn”.
5. Series 7 ngày “Một khoảng vận động nhỏ”, không hứa thay đổi hình thể.
6. Poll cộng đồng chọn chủ đề kế tiếp.
7. Q&A tuần với câu hỏi chung, lược PII và không chẩn đoán.

Bản chi tiết: `reports/facebook-fitness-at-home-next-7-content-hypotheses-v1.md`. Toàn bộ mang nhãn **MẪU GIẢ THUYẾT / CHỜ DUYỆT / NOT PUBLISH-READY**; chưa có brand brief, duyệt chuyên môn, quyền asset, lịch/roster, baseline hay capability xuất bản.

## 5. Blocker kỹ thuật chính xác

- Tab/DOM vẫn ở management shell **“Quản lý trang”**, chưa chứng minh timeline/tab Bài viết canonical với heading **Fitness At Home**.
- Có cảnh báo **“Chuyển ngay / Switch Now”**; chưa xác minh đang hành động đúng tư cách Page.
- Hai `article` bị parser loại nhưng tool không trả `rejected_reason`, permalink/timestamp/body/engagement presence của từng node.
- Luồng tích hợp có lời gọi humanReadScroll nhưng thiếu telemetry cuộn; quan sát của chủ cho thấy reload lặp, không cuộn thật.
- Canonical Page ID, selected asset và các capability view/Insights/publish/moderate/Inbox chưa được xác minh first-party.

## 6. Bước sửa tối thiểu và điều kiện chạy lại

**Javis Core/đội Bridge cần sửa trước:**

1. Chặn reload loop và chỉ điều hướng một lần tới timeline/Bài viết canonical.
2. Ghi telemetry `scrollY` trước/sau, số vòng, timestamp và nguyên nhân dừng; phân biệt reload với scroll.
3. Với từng `article` bị loại, trả `rejected_reason`, visibility, text length và sự hiện diện của permalink, timestamp, message body, engagement block.
4. Không tự chuyển tư cách; expose rõ selected identity/asset để kiểm read-only.

**Chỉ tái kiểm sau khi có bản sửa/version:** `status → inspect` phải ổn định, Safe Mode bật, heading là **Fitness At Home**, đúng URL/ID, không reload ngoài chủ đích. Sau đó chạy đúng **một** lượt `read_page(limit=20)`; nếu lỗi tái diễn thì dừng ngay. Phân tích chỉ mở khi có ít nhất một post record có permalink/body/time/format; KPI chỉ mở khi có đúng nguồn và mẫu số.

## 7. Kết luận QA và trạng thái nghiệm thu

QA độc lập v2 chấm:

- Đạt ở mức artifact: đúng URL/ID lead, không nhầm Group; ghi trung thực 0 record; không suy Page trống; khóa phân tích; tách dữ kiện/suy luận; đúng 7 giả thuyết; không có side effect theo hồ sơ.
- Chưa đủ bằng chứng: cuộn thực tế, ledger bài thật, chấm dứt reload loop, canonical Page/capability, Insights và ca timeout-after-save.
- Publish readiness: **KHÔNG ĐẠT**.

Do đó, trưởng nhóm không tự nâng trạng thái: toàn gói giữ **CHỜ NGHIỆM THU / NOT PUBLISH-READY**. Không đăng, bình luận, Inbox, lên lịch, đổi cấu hình/quyền hoặc mở rộng tự động hóa.

## 8. Quyết định thực sự cần chủ

- **Hiện không cần chủ duyệt A1**, vì chưa có gói publish-ready và không có đề nghị thao tác công khai.
- Lỗi Bridge đã được tách thành việc Javis Core; giữ freeze cho tới khi có bản sửa và kiểm chứng telemetry cuộn.
- Chỉ sau khi đọc được corpus thật mới gom một gói hỏi chủ về brand brief/claim, quyền asset, lịch/roster và—nếu cần—phê duyệt riêng cho hành động công khai. Không yêu cầu chủ ra quyết định hình thức khi bằng chứng kỹ thuật còn thiếu.
