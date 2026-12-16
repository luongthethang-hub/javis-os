# Kế hoạch đo lường pilot Facebook 7 ngày — `facebook-growth-leadership-1656`

- **Phiên bản:** v2.0 — 28/11/2026
- **Múi giờ chuẩn:** `Asia/Ho_Chi_Minh` (UTC+7); nếu Ads account dùng múi giờ khác phải lưu cả hai và quy đổi, không trộn cửa sổ.
- **Phạm vi:** thiết kế đo nội bộ, chỉ đọc/soạn nháp; không đăng, gửi, chi tiền, đổi chiến dịch hoặc cấu hình.
- **Page/pilot:** **KHÔNG CÓ PAGE ĐƯỢC XÁC MINH; PILOT CHƯA KÍCH HOẠT**.
- **Trạng thái:** **XONG kế hoạch đo; CHỜ NGHIỆM THU. Baseline số, bài thật và kết quả D+1/D+7: N/A / NOT CHECKED.**

## 1. Cổng dữ liệu và nguồn

Chỉ mở đo khi có đủ: canonical Page URL + Page ID; selected Page context; quyền đọc Page/Insights; Post ID/URL và thời điểm đăng thật; export first-party kèm thời điểm trích, metric label/key, định nghĩa, API/export version; cờ organic/paid; Ads account timezone nếu có paid. Thiếu định danh hoặc không tách được nguồn thì ghi **N/A / NOT CHECKED**, không điền `0`.

Nguồn theo thứ tự ưu tiên:
1. Page/Content Insights hoặc export Meta Business Suite đúng Page — organic.
2. Ads Manager/Marketing API đúng ad account — paid.
3. Inbox/comment log đúng Page — thời gian phản hồi.

Không dùng dữ liệu Group/profile, số hiển thị công khai thiếu định nghĩa, hoặc cộng organic reach với paid reach để tạo unique total. `PHỔ CẬP AI` ID `712410908881271` là **Group**, bị loại khỏi measurement plan Page.

## 2. Cửa sổ đo và baseline

### 2.1 Baseline khóa trước pilot

- **Baseline chính:** 28 ngày hoàn chỉnh ngay trước D0, `[D-28 00:00, D0 00:00)`.
- **Đối chiếu mùa vụ ngắn:** `[D-56 00:00, D-28 00:00)` nếu có dữ liệu cùng định nghĩa.
- **Cohort nội dung tương đồng:** bài organic cùng Page, chủ đề/mục tiêu và format trong baseline; báo `n`, median và IQR. `n < 5` → chỉ mô tả, không dùng làm ngưỡng hiệu suất.
- **Baseline chăm sóc:** comment và Inbox tách riêng trong cùng 28 ngày; chỉ tính item đủ timestamp nhận và timestamp phản hồi đầu tiên.
- **Paid:** baseline riêng theo Ads source/account timezone. Không dùng paid làm baseline cho bài organic.

### 2.2 Baseline có dẫn chứng hiện tại

| Hạng mục | Organic | Paid | Comment/Inbox | Căn cứ | Trạng thái |
|---|---|---|---|---|---|
| Page ID/URL, selected Page | N/A | N/A | N/A | Audit v1: Graph API chưa nối Page; Bridge không trả selected Page | **NOT CHECKED** |
| Reach/tương tác/like/follow 28 ngày | N/A | N/A | — | Không có Page Insights/Ads export | **NOT CHECKED** |
| Thời gian phản hồi 28 ngày | — | — | N/A | Chưa đọc Inbox/comment log đúng Page | **NOT CHECKED** |
| Cohort bài tương đồng | N/A | N/A | — | Không có post evidence đúng Page | **NOT CHECKED** |

`N/A` ở đây nghĩa là chưa đủ nguồn/mẫu số, **không phải bằng 0**. Không có baseline số nào được xác nhận trong phiên bản này.

## 3. KPI khóa trước pilot

### 3.1 KPI chính

| Mã | KPI | Công thức | Đơn vị và điều kiện mẫu số | Phạm vi |
|---|---|---|---|---|
| **P1** | ERR theo reach | `(reactions + comments + shares + saves_available) / reach_unique_cùng post × 100` | `%`; reach unique phải `> 0`. Thiếu reach/không rõ scope → N/A. Nếu export không có saves, công thức thực tế phải ghi rõ, không thay saves bằng 0. | Từng post, organic và paid tách riêng. |
| **P2** | CTA comment rate | `eligible_CTA_root_comments / reach_unique_cùng post × 100` | `%`; reach `> 0`. Eligible = bình luận cấp gốc trả lời CTA, loại spam/bot/trùng, Page/test và bình luận không liên quan. Báo cả tử/mẫu. | Chỉ dùng khi A/B đang test CTA hoặc mục tiêu đã khóa là tạo hội thoại. |

**Thứ tự quyết định:** P1 là KPI chính mặc định. P2 là KPI đồng chính chỉ khi mục tiêu/biến thử CTA được khóa trước đăng; không đổi KPI sau khi xem kết quả.

### 3.2 KPI phụ và guardrail

| Mã | KPI | Công thức | Đơn vị và điều kiện mẫu số | Lưu ý |
|---|---|---|---|---|
| S1 | Tổng tương tác | `reactions + comments + shares + saves_available` | lượt; không mẫu số | Không cộng clicks/views nếu chưa khóa định nghĩa. |
| S2 | Like reaction rate | `Like reactions / reach_unique × 100` | `%`; reach `>0` và export tách được reaction Like | Không đồng nhất với Page likes. |
| S3 | New follows | `follows trong cửa sổ` | tài khoản; đúng Page/cửa sổ | Page-level; không gán cho post nếu thiếu attribution. |
| S4 | Net follows | `follows − unfollows` | tài khoản; chỉ khi có cả hai trường cùng scope | Nếu không tách organic/paid đáng tin cậy, ghi `unattributed Page-level`. |
| S5 | Follow conversion | `post-attributed follows / reach_unique_cùng post × 100` | `%`; chỉ khi nguồn trả attribution post-level và reach `>0` | Thiếu attribution → N/A. |
| S6 | Page likes delta | `Page likes cuối snapshot − đầu snapshot` | lượt thích Trang; cùng định nghĩa | Chỉ số phụ Page-level, không tuyên bố do post gây ra. |
| G1 | First response time | `first_human_or_Page_response_ts − eligible_item_created_ts` cho từng item; báo median, P75 và `n` | phút/giờ; chỉ item có đủ hai timestamp | Comment và Inbox tách riêng; không lấy bot/auto-reply làm phản hồi người thật. |
| G2 | Response coverage | `eligible_items có phản hồi hợp lệ / tổng eligible_items × 100` | `%`; mẫu số `>0` | Eligible loại spam/bot/test, item bị xóa trước khi thấy và nội dung Page tự tạo. |
| G3 | SLA attainment | `eligible_items được phản hồi trong SLA / eligible_items × 100` | `%`; mẫu số `>0` và SLA phải được duyệt trước | SLA hiện **N/A / NOT CHECKED**; không tự đặt hoặc hồi tố. |

Không gộp comment với Inbox trong một chỉ số thời gian phản hồi. Không đưa PII/nội dung nhạy cảm vào bảng đo; chỉ lưu mã item, timestamp và reason code tối thiểu.

## 4. Snapshot và cấu trúc A/B

- `t_publish`: timestamp đăng thật đã xác minh cho từng post.
- **D+1:** dữ liệu tích lũy `[t_publish, t_publish+24h]`, thu trong dung sai ±30 phút; ghi timestamp thực.
- **D+7:** dữ liệu tích lũy `[t_publish, t_publish+168h]`, dung sai ±2 giờ; ghi timestamp thực.
- Bài A và B có checkpoint riêng theo thời điểm đăng; không dùng một ngày lịch chung làm D+7 cho cả hai.
- Với số đếm: `increment_D1_to_D7 = count_D7 − count_D1` khi cùng định nghĩa/version/scope.
- Với tỷ lệ: tính lại từ tử và mẫu D+7; chỉ báo chênh lệch điểm phần trăm, không cộng/trừ tỷ lệ như số đếm.
- Mỗi dòng phải lưu Page ID/URL, Post ID/URL, A/B, biến duy nhất, `t_publish`, `t_snapshot`, timezone, organic/paid, tử, mẫu, metric version/source và cờ dữ liệu thiếu.

So sánh A/B chỉ mang tính định hướng khi cùng Page, chủ đề, asset/format và điều kiện thời gian tương đương, chỉ đổi một biến. Báo reach và paid support của từng biến thể. Hai post đơn lẻ không đủ để tuyên bố ý nghĩa thống kê hay quan hệ nhân quả.

## 5. Checkpoint vận hành

### D+1 — kiểm sớm, không tuyên bố thắng

1. Xác minh đúng Page/Post/variant và cửa sổ 24 giờ.
2. Kiểm data quality: trường metric, version, organic/paid, tử/mẫu và paid support.
3. Tính P1; tính P2 nếu đã khóa; ghi S1–S6 và G1–G3 nếu đủ điều kiện.
4. So với median/IQR baseline chỉ khi cohort `n ≥ 5` và cùng scope; nếu không ghi N/A.
5. Chỉ áp dụng STOP an toàn/dữ liệu ở §6; không chọn winner và không sửa post làm hỏng A/B.

### D+7 — kết luận mô tả và quyết định vòng sau

1. Tính lại KPI từ dữ liệu 168 giờ; đối chiếu D+1 bằng tử/mẫu.
2. So sánh A/B và baseline cùng phạm vi; công khai chênh lệch reach, paid support, thời điểm và ngoại lệ.
3. Chọn KEEP/ADJUST/STOP theo §6; nếu điều kiện so sánh không đạt thì kết luận **INCONCLUSIVE / NOT CHECKED**, không ép chọn winner.
4. QA độc lập đối chiếu source/export, công thức và timestamp trước khi ghi “ĐẠT”.

## 6. Quy tắc KEEP / ADJUST / STOP

Các quy tắc này chỉ kích hoạt sau khi có Page, baseline và post thật. Hiện tại quyết định là **STOP/CHƯA KÍCH HOẠT vì cổng dữ liệu**, không phải STOP do hiệu suất.

### KEEP — giữ giả thuyết/biến thể cho vòng xác nhận tiếp

Chỉ KEEP khi đồng thời:
- Dữ liệu D+7 đầy đủ, cùng scope/version; organic/paid tách được; không có vi phạm guardrail/an toàn.
- Biến thể có P1 tốt hơn biến đối chiếu **và** không thấp hơn median baseline tương đồng (chỉ khi `n ≥ 5`); nếu P2 là đồng chính thì P2 không xấu đi.
- Chênh lệch không chỉ do paid support hoặc reach/khung thời gian không tương đương.

Nhãn đúng là **“ứng viên KEEP cho vòng xác nhận”**, không phải “đã chứng minh thắng”.

### ADJUST — sửa một yếu tố rồi đo lại

Dùng ADJUST khi:
- Dữ liệu hợp lệ nhưng P1/P2 hỗn hợp, bằng hoặc thấp hơn baseline; hoặc reach giữa A/B chênh khiến kết luận yếu.
- KPI chính ổn nhưng guardrail phản hồi xấu đi, ví dụ coverage giảm hoặc response time tăng; chỉ kết luận khi có baseline chăm sóc hợp lệ.
- Cohort baseline `n < 5`, mẫu số nhỏ, hoặc chỉ có một cặp A/B: giữ kết luận mô tả, điều chỉnh thiết kế/một biến và chạy vòng xác nhận.

Mỗi vòng chỉ sửa **một biến**; khóa lại giả thuyết, copy, cửa sổ và KPI trước khi chạy.

### STOP — dừng xuất bản/đánh giá hoặc loại dữ liệu

STOP ngay nếu có một trong các điều kiện:
- Sai thông tin, rủi ro pháp lý/an toàn, quyền asset/consent không hợp lệ, lộ PII, hoặc phản hồi cần chuyển người thật mà chưa có tuyến xử lý.
- Sai Page/Post, thiếu phê duyệt A1, không xác minh quyền, hoặc có thao tác paid/chi tiêu ngoài phê duyệt.
- Không tách được organic/paid; mất tử/mẫu; metric/version đổi làm hai snapshot không so sánh được; dữ liệu nghi bot/spam nhưng không lọc được.
- A/B đổi nhiều hơn một biến hoặc post bị chỉnh giữa cửa sổ khiến so sánh không còn hợp lệ.

STOP hiệu suất định lượng chỉ được đặt sau khi có baseline hợp lệ và ngưỡng được khóa trước vòng tiếp theo; phiên bản này **không bịa ngưỡng số**.

## 7. Mẫu bàn giao

| Page/Post | Variant | Snapshot | Organic reach | Paid reach | P1 ERR | P2 CTA rate | Like rate | New/net follows | FRT comment / Inbox | Coverage | Nguồn/version | Quyết định |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|---|---|
| N/A | N/A | D+1 | N/A | N/A | N/A | N/A | N/A | N/A | N/A / N/A | N/A | NOT CHECKED | CHƯA KÍCH HOẠT |
| N/A | N/A | D+7 | N/A | N/A | N/A | N/A | N/A | N/A | N/A / N/A | N/A | NOT CHECKED | CHƯA KÍCH HOẠT |

## 8. Bằng chứng và giới hạn

- `reports/facebook-growth-leadership-1656-page-content-insights-audit-v1.md`: hai tuyến live không trả Page node/selected Page/Insights; số thật và thời gian phản hồi NOT CHECKED.
- `reports/facebook-growth-leadership-1656-page-selection-matrix-v1.md`: không ứng viên nào đủ C1–C7; không có “best Page”.
- `reports/facebook-growth-leadership-1656-measurement-trend-kpi-v1.md`: định nghĩa baseline 28 ngày, K1–K8 và D+1/D+7.
- `reports/facebook-growth-leadership-1656-channel-measurement-independent-qa-v1.md`: phương pháp Đo lường PASS có giới hạn; baseline/audit/kết quả thật NOT CHECKED.
- `reports/facebook-growth-leadership-1656-content-community-exercise-v1.md`: A/B chưa kích hoạt; lịch tương đối và SLA chưa có dữ liệu.

**XONG:** công thức, mẫu số, nguồn, cửa sổ, KPI chính/phụ, phản hồi, checkpoint và quyết định đã khóa ở mức phương pháp.  
**ĐẠT:** chưa tự tuyên bố; chờ nghiệm thu độc lập.  
**NOT CHECKED:** Page, quyền Insights, baseline số, SLA, post/pilot thật và mọi kết quả tương lai. Không có side effect công khai.