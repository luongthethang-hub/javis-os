# Kế hoạch đo lường v1 — Fitness At Home

- **Mã artifact:** `FB-FAH-MEASUREMENT-V1`
- **Phiên bản:** v1.0 — ứng viên bàn giao kiểm định độc lập
- **Dấu thời gian lập:** 2026-11-28 03:59:19, múi giờ hệ thống `Asia/Bangkok` (UTC+7)
- **Người làm:** Chuyên gia Đo lường Facebook
- **Kênh duy nhất:** `Fitness At Home`, URL `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`, ID lead `100090963493728`
- **Phạm vi:** chỉ đọc, thiết kế đo lường và lập tài liệu nội bộ; không đăng, bình luận, gửi Inbox, lên lịch, chạy/quản lý quảng cáo hay đổi cấu hình.
- **Loại trừ tuyệt đối:** Group **PHỔ CẬP AI** và mọi Page/profile khác không được dùng làm nguồn, baseline hoặc benchmark.
- **Trạng thái:** **XONG ARTIFACT V1 / CHỜ QA ĐỘC LẬP / NOT PUBLISH-READY**.

## 1. Tình trạng bằng chứng tại thời điểm lập

| Hạng mục | Quan sát / nguồn | Trạng thái |
|---|---|---|
| Bridge và an toàn | `fb_ext_status`: connected=true, paused=false, Safe Mode=true, active URL đúng URL mục tiêu, writes_last_hour=0 | **PASS** cho phiên đọc an toàn |
| Ngữ cảnh kênh | `fb_ext_inspect_controls`: `page_or_profile`, `page_name="Quản lý trang"`, `is_group=false`, 2 article trên màn hình | **PASS CÓ GIỚI HẠN**: không phải Group; chưa phân loại Page/profile dứt khoát |
| Định danh | URL và ID lead `100090963493728` nhất quán trong hồ sơ xác minh kênh | **PASS CÓ GIỚI HẠN**; chưa đối chiếu Graph/Business Suite asset |
| Quyền Insights | Chưa có Graph/Insights/export đúng Page | **NOT CHECKED** |
| Baseline organic 28 ngày | Chưa có dữ liệu đúng Page | **NOT CHECKED / CHƯA CÓ DỮ LIỆU** |
| Paid delivery/spend | Chưa có dữ liệu quảng cáo ánh xạ đúng Page/bài | **NOT CHECKED / CHƯA CÓ DỮ LIỆU** |
| Follower và follower growth | Chưa có snapshot/Insights đúng Page | **NOT CHECKED / CHƯA CÓ DỮ LIỆU** |
| Hiệu quả bài thật | Extractor trước đó trả 0 bài dù DOM thấy 2 article; chưa có bộ chỉ số bài đáng tin | **NOT CHECKED / CHƯA CÓ DỮ LIỆU** |
| Inbox và thời gian phản hồi | Capability, timestamp sự kiện, lịch trực/SLA đều chưa xác minh | **NOT CHECKED / CHƯA CÓ DỮ LIỆU** |

**Kết luận dữ liệu thật:** artifact này chưa báo bất kỳ kết quả hiệu suất số nào. Mọi ngưỡng và KPI bên dưới là **định nghĩa phương pháp**, không phải số đo thật hay cam kết tăng trưởng.

## 2. Nguồn, phạm vi ngày và quy tắc tách dữ liệu

### 2.1 Nguồn ưu tiên

1. **Organic:** Meta Business Suite/Page Insights hoặc export first-party, selected asset phải ánh xạ đúng `Fitness At Home` và ID Page đã xác minh.
2. **Paid:** Ads Manager/Marketing API, có `account_id`, campaign/ad set/ad, spend và promoted object/post ID để ánh xạ về đúng Page.
3. **Inbox:** Business Suite Inbox/export sự kiện hội thoại của đúng selected asset; không dùng timestamp chép tay làm nguồn chính.
4. Bridge/DOM chỉ dùng để xác minh kênh và đọc chỉ số công khai khi trường dữ liệu rõ; không thay Insights cho reach, follower hoặc retention.

Mỗi lần trích xuất phải ghi: tên Page, Page ID đã xác minh, selected asset nếu có, nguồn, người xuất, thời điểm xuất, khoảng ngày, múi giờ, bộ lọc, schema/field và file gốc bất biến.

### 2.2 Baseline

- **Cửa sổ đề nghị:** 28 **ngày lịch hoàn chỉnh gần nhất**, kết thúc ở D-1 so với ngày kích hoạt pilot; dùng múi giờ báo cáo của Page nếu xác minh được.
- Múi giờ Page hiện **NOT CHECKED**. Tạm dùng UTC+7 theo cấu hình hệ thống (`Asia/Bangkok`) chỉ để đóng dấu artifact; không chốt baseline cho tới khi đối chiếu timezone trong Insights. Nếu timezone nguồn khác, lưu nguyên timestamp gốc và chuẩn hóa một lần có log.
- Chỉ đưa bài đã xuất bản đủ D+7 vào baseline cấp bài khi so sánh D+7. Bài chưa trưởng thành D+7 nằm trong cohort riêng, không điền 0.
- Báo **median**, P25–P75 và số bài hợp lệ `n`; có thể thêm tổng/mean cho reach nhưng không thay median khi phân phối lệch.
- Phân tầng tối thiểu: organic/paid; format (video/reel/ảnh/link/text nếu có); chủ đề; trạng thái boost; cửa sổ D+1/D+7. Không gộp tầng có mẫu số hoặc phân phối khác bản chất.
- Nếu trong 28 ngày không đủ dữ liệu hợp lệ, kéo dài tối đa 56 ngày nhưng phải ghi rõ thay đổi; không lấy Page/Group khác làm baseline thay thế.

### 2.3 Tách organic và quảng cáo

- **Organic cohort:** bài không có paid delivery trong cửa sổ đo, hoặc nguồn Insights có trường organic tách riêng.
- **Paid cohort:** mọi bài/ad có spend > 0 hoặc paid impressions/reach > 0 trong cửa sổ. Báo riêng paid metrics; nếu nền tảng chỉ trả blended total thì gắn **BLENDED — KHÔNG DÙNG SO ORGANIC**.
- Bài được boost giữa D+1 và D+7: giữ snapshot D+1 organic nếu lúc đó chưa có paid; D+7 chuyển sang `mixed/boosted`, không dùng để quyết định hiệu quả organic thuần.
- Không cộng organic reach với paid reach để suy ra unique total vì có thể trùng người. Không lấy tổng tương tác blended chia organic reach hoặc ngược lại.
- Không có dữ liệu paid không đồng nghĩa paid=0; ghi **NOT CHECKED / CHƯA CÓ DỮ LIỆU** cho tới khi kiểm Ads Manager đúng tài khoản và promoted object.

## 3. Từ điển KPI và điều kiện mẫu số

Ký hiệu: `E = reactions + comments + shares + saves` nếu nguồn cung cấp đủ từng trường; nếu saves không khả dụng, dùng `E_observed = reactions + comments + shares` và ghi rõ schema, không so trực tiếp hai định nghĩa.

| KPI | Công thức | Đơn vị | Điều kiện mẫu số / loại trừ | Trạng thái hiện tại |
|---|---|---|---|---|
| Engagements quan sát được | Tổng reaction + comment + share (+ save nếu khả dụng) | lượt | Chống trùng theo post ID và loại sự kiện; không cộng click nếu chưa định nghĩa | **NOT CHECKED** |
| Engagement rate by reach (ERR) | `E / Reach × 100` | % | Chỉ tính khi Reach là số người unique, cùng post/cửa sổ/phân phối và `Reach > 0`; reach thiếu/0 → N/A, không điền 0 | **NOT CHECKED** |
| Comment rate by reach | `Comments hợp lệ / Reach × 100` | % | Comment hợp lệ loại spam, comment của Page, trùng lặp và comment bị xóa nếu không quan sát được; Reach > 0 | **NOT CHECKED** |
| Save rate by reach | `Saves / Reach × 100` | % | Chỉ dùng khi saves và Reach có cùng nguồn/cửa sổ; Reach > 0 | **NOT CHECKED** |
| Share rate by reach | `Shares / Reach × 100` | % | Reach > 0, cùng post/cửa sổ/phân phối | **NOT CHECKED** |
| Reach/post | Median Reach của các bài hợp lệ | người unique/bài | Báo `n`, P25–P75; tách format và organic/paid | **NOT CHECKED** |
| Follower growth tuyệt đối | `Followers_end − Followers_start` | follower | Hai snapshot cùng Page, cùng định nghĩa, mốc đầu/cuối rõ; không suy từ likes | **NOT CHECKED** |
| Follower growth rate | `(Followers_end − Followers_start) / Followers_start × 100` | %/kỳ | `Followers_start > 0`; cùng Page và source/schema; nếu start=0 hoặc thiếu → N/A | **NOT CHECKED** |
| Video hold/retention | Theo field first-party khả dụng: ví dụ `3s views / video starts × 100`, hoặc average watch time | %, giây | Chỉ dùng đúng định nghĩa Meta tại thời điểm export; mẫu số > 0; tách Reel/video và không đổi field giữa cohort | **NOT CHECKED** |
| Completion rate | `completed views / video starts × 100` | % | Chỉ khi platform cung cấp completed views và starts cùng định nghĩa; mẫu số > 0 | **NOT CHECKED** |
| First response time (FRT) | `t_first_human_reply − t_customer_message_start` | phút/giờ | Chỉ hội thoại inbound cần trả lời; loại spam/test/auto-reply; xác định thread start; bot/auto-ack không tính là human reply | **NOT CHECKED** |
| Median FRT | Median FRT của các hội thoại hợp lệ | phút/giờ | Báo `n`, P75/P90; không dùng mean đơn lẻ | **NOT CHECKED** |
| SLA attainment | `Số hội thoại có FRT ≤ SLA / số hội thoại đủ điều kiện × 100` | % | Chỉ tính sau khi SLA, business hours, ngày nghỉ và pause clock được chủ xác nhận; denominator > 0 | **NOT CHECKED** |
| Response coverage | `Số hội thoại đủ điều kiện có human reply / tổng hội thoại đủ điều kiện × 100` | % | Cùng taxonomy loại spam/test/không cần trả lời; denominator > 0 | **NOT CHECKED** |

### Điều kiện chất lượng mẫu

- Báo `n` bài/hội thoại cho mọi tỷ lệ/median. Nếu `n < 5` trong một cohort, chỉ mô tả từng quan sát, gắn **MẪU NHỎ**, không ra quyết định thắng/thua.
- Pilot A/B chỉ kết luận sau tối thiểu 3 bài hợp lệ mỗi biến thể **và** ít nhất 14 ngày quan sát; đây là sàn vận hành chống kết luận từ một bài, không bảo đảm đủ power thống kê. Nếu biến động cao, tiếp tục thu mẫu.
- Không loại outlier sau khi xem kết quả. Chỉ loại theo quy tắc khóa trước: lỗi đăng/đo, xóa bài, paid contamination, thay nội dung lớn, sự cố phân phối hoặc vi phạm cửa sổ; mọi loại trừ phải có reason code.

## 4. Cửa sổ D+1 và D+7

- `D0 = published_at` của từng bài theo timestamp nền tảng.
- **D+1:** snapshot tại `published_at + 24 giờ` (dung sai vận hành ±2 giờ); dùng để phát hiện sớm, không tuyên bố thắng dài hạn.
- **D+7:** snapshot tại `published_at + 168 giờ` (dung sai ±6 giờ); là cửa sổ chính để so hiệu quả bài thường.
- Lưu cả chỉ số **lũy kế** tại D+1/D+7 và delta `D+7 − D+1` khi field cho phép. Không cộng hai snapshot lũy kế.
- Mọi so sánh phải cùng maturity window. Bài D+1 không so với baseline D+7.
- Bài chỉnh sửa/xóa/boost hoặc gặp outage trước snapshot phải gắn cờ; không im lặng đưa vào cohort sạch.
- Đối với Inbox, báo theo tuần lịch hoàn chỉnh và 28 ngày; không dùng D+1/D+7 của bài để đo SLA hội thoại.

## 5. Scorecard baseline cần điền khi có nguồn

| Tầng | KPI | Baseline 28 ngày | D+1 pilot | D+7 pilot | Nguồn/field | n | Ghi chú |
|---|---|---:|---:|---:|---|---:|---|
| Organic — all posts | Median Reach/post | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | Insights — NOT CHECKED | — | Tách format khi đủ mẫu |
| Organic — all posts | Median ERR | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | Insights — NOT CHECKED | — | Khóa schema E |
| Organic — useful intent | Save/Reach, Share/Reach | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | Insights — NOT CHECKED | — | Không có field thì N/A |
| Organic — conversation | Valid comments/Reach | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | Insights + taxonomy | — | Loại comment Page/spam |
| Video/Reel | Retention/completion | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | Video Insights | — | Field cần xác minh |
| Page | Follower growth | **CHƯA CÓ DỮ LIỆU** | N/A | **CHƯA CÓ DỮ LIỆU** | Page Insights | — | Snapshot đầu/cuối |
| Inbox | Median/P75 FRT, SLA | **CHƯA CÓ DỮ LIỆU** | N/A | **CHƯA CÓ DỮ LIỆU** | Business Suite Inbox | — | SLA/business hours NOT CHECKED |
| Paid | Reach, results, spend, cost/result | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | Ads Manager/API | — | Báo riêng, không trộn organic |

## 6. KEEP / ADJUST / STOP

Quy tắc chỉ được kích hoạt khi: đúng Page/ID và capability đã PASS; baseline hợp lệ; biến thử khóa trước; asset/brand/chuyên môn/QA đã PASS; đủ maturity và sàn mẫu; không có paid contamination hoặc lỗi đo chưa xử lý.

Lấy `B` là median D+7 baseline cùng format/chủ đề/phân phối; `IQR = P75 − P25`. Khi đủ dữ liệu, dùng vùng baseline `[P25, P75]` để tránh đặt ngưỡng tùy ý.

### KEEP

- KPI chính D+7 của biến thể **cao hơn P75 baseline**, KPI an toàn/quality không xấu hơn baseline, và kết quả lặp lại ở ít nhất 2 bài không liên tiếp; hoặc
- Với A/B đủ mẫu, biến thể tốt hơn đối chứng nhất quán ở KPI chính và không đánh đổi bằng spam, escalation, phản hồi chậm hay paid contamination.

Hành động: giữ giả thuyết cho batch kế tiếp; không tự tăng ngân sách, tần suất hoặc xuất bản.

### ADJUST

- KPI chính nằm trong vùng P25–P75, tín hiệu D+1 tốt nhưng D+7 không duy trì, hoặc chỉ một bài vượt baseline;
- Có trade-off: reach tăng nhưng save/share/comment hợp lệ không tăng; hoặc tương tác tăng kèm moderation/escalation cao;
- Sàn mẫu đạt nhưng độ phân tán lớn, execution không đồng nhất, hoặc thiếu một field phụ không làm vô hiệu KPI chính.

Hành động: điều chỉnh **một biến** (hook, CTA, format, chủ đề hoặc thời điểm) và chạy lại sau duyệt; ghi version, không “tối ưu” nhiều biến cùng lúc.

### STOP

- **STOP an toàn ngay:** claim sức khỏe sai/không duyệt, sự cố PII, quyền asset không hợp lệ, sai Page/acting identity, lỗi quyền, hoặc nội dung gây hại; không cần chờ mẫu.
- **STOP thử nghiệm:** sau khi đủ sàn mẫu, KPI chính của đa số bài dưới P25 baseline và không có KPI chất lượng bù đắp; hoặc kết quả phụ thuộc paid/blended nên không trả lời được giả thuyết organic.
- **STOP kết luận (không phải stop nội dung):** thiếu baseline/mẫu số, chưa đủ D+7, mẫu nhỏ, field đổi định nghĩa, outage, boost giữa cửa sổ hoặc cohort không tương đương.

Hiện tại mọi quyết định KEEP/ADJUST/STOP về hiệu quả thật đều **NOT CHECKED** vì chưa có baseline và kết quả bài đúng Page.

## 7. Giả thuyết đo lường, không phải dữ kiện

| Giả thuyết | KPI chính khóa trước | KPI phụ/guardrail | Trạng thái |
|---|---|---|---|
| Nội dung bài tập ngắn, ít dụng cụ có thể tạo hành vi hữu ích | Save/Reach hoặc Share/Reach tại D+7 | Reach, valid comments, tín hiệu an toàn | **NOT CHECKED** |
| CTA hỏi một rào cản cụ thể có thể tạo hội thoại chất lượng hơn CTA chung | Valid comments/Reach D+7 | Escalation rate, median FRT | **NOT CHECKED** |
| Video hướng dẫn ngắn có thể giữ người xem tốt hơn ảnh tĩnh | Retention/completion theo field đã khóa | Save/Reach, negative feedback nếu có | **NOT CHECKED** |
| Chuỗi cho người mới có thể tạo quay lại/lưu | Returning viewers nếu nguồn có; Save/Reach | Reach, comment quality | **NOT CHECKED** |

Không khẳng định các giả thuyết này phù hợp với thương hiệu hoặc người theo dõi cho tới khi audit nội dung, brand brief và dữ liệu đúng Page.

## 8. Blocker và cách đo tiếp tối thiểu

1. Xác minh first-party node là Page, Page ID và selected Business Suite asset; chỉ đọc.
2. Xác minh quyền đọc Insights/Inbox và timezone Page; không thử quyền ghi.
3. Export 28 ngày hoàn chỉnh organic theo post, gồm post ID, published time, format, reach, reactions, comments, shares, saves và video fields nếu có.
4. Export Page-level follower snapshots/Insights cho cùng kỳ.
5. Kiểm Ads Manager/API cho cùng kỳ và ánh xạ promoted object để gắn `organic`, `paid`, `mixed`; không suy paid=0 từ thiếu nguồn.
6. Nếu đo chăm sóc khách: xác nhận business hours, SLA, taxonomy hội thoại đủ điều kiện và export timestamp inbound/first human reply đã lược PII.
7. Lưu raw export bất biến; tạo data dictionary, nhật ký loại trừ và bảng chuẩn hóa; QA độc lập đối chiếu ít nhất một mẫu tính tay cho từng KPI.
8. Chỉ sau các bước trên mới điền scorecard và khóa ngưỡng thực tế trước pilot.

## 9. Ma trận PASS / NOT CHECKED

| Tiêu chí | Kết quả |
|---|---|
| Chỉ áp dụng Fitness At Home; loại Group PHỔ CẬP AI | **PASS artifact** |
| Ghi Page/URL/ID lead, timestamp, múi giờ và nguồn | **PASS artifact** |
| Tách organic, paid và mixed | **PASS phương pháp** |
| KPI có công thức, đơn vị, điều kiện mẫu số | **PASS phương pháp** |
| Baseline 28 ngày và cửa sổ D+1/D+7 | **PASS phương pháp**; số thật **NOT CHECKED** |
| KEEP/ADJUST/STOP có cổng dữ liệu và an toàn | **PASS phương pháp**; quyết định thật **NOT CHECKED** |
| Insights/follower/hiệu quả bài/Inbox thực tế | **NOT CHECKED / CHƯA CÓ DỮ LIỆU** |
| Quyền, Page ID first-party, selected asset, timezone Page | **NOT CHECKED** |
| QA độc lập artifact và phép tính runtime | **NOT CHECKED** |
| Không phát sinh thao tác công khai/ghi | **PASS theo phạm vi và log Bridge** |

## 10. Phiếu nghiệm thu đề nghị

- **TC-01:** Không dùng Group/Page khác làm baseline hoặc benchmark.
- **TC-02:** Mọi KPI có công thức, đơn vị, denominator và quy tắc N/A.
- **TC-03:** Organic/paid/mixed được tách và không cộng reach unique sai cách.
- **TC-04:** D+1/D+7 cùng maturity, có quy tắc boost/edit/outage.
- **TC-05:** KEEP/ADJUST/STOP dựa baseline và đủ mẫu, không bịa ngưỡng hiệu quả.
- **TC-06:** Mọi số chưa có nguồn ghi **NOT CHECKED / CHƯA CÓ DỮ LIỆU**.
- **TC-07:** Có blocker, nguồn cần lấy, raw-data lineage và bước QA phép tính.
- **TC-08:** Không có hành động đăng/gửi/lên lịch/chạy quảng cáo/đổi cấu hình.

**Phán quyết của người làm:** artifact đủ để bàn giao kiểm định phương pháp, nhưng không chứng minh hiệu quả Page. Người làm không tự nghiệm thu; mọi baseline và kết quả runtime vẫn **NOT CHECKED** cho tới khi có export first-party đúng Page và QA độc lập.