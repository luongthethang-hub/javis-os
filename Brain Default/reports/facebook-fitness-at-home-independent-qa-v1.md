# Biên bản QA độc lập v1 — Hồ sơ Fitness At Home

- **Mã việc:** `FB-FAH-INDEPENDENT-QA-V1`
- **Phiên bản đầu ra:** v1.0
- **Đối tượng kiểm:** `reports/facebook-fitness-at-home-consolidated-report-vi-v1.md` và bộ hồ sơ nguồn v1
- **Người kiểm:** Kiểm định vận hành độc lập (`ag_19618f171157ebd8`), khác người lập các artifact được kiểm
- **Phạm vi:** kiểm artifact và bằng chứng đã lưu; không thao tác Facebook, không đăng, bình luận, gửi Inbox, lên lịch, đổi quyền/cấu hình hoặc thử quyền ghi
- **Tiêu chí chốt:** checklist 12 đầu ra, 8 cổng publish-ready và AC-01…AC-08 tại `facebook-fitness-at-home-process-acceptance-checklist-v1.md`
- **Trạng thái tổng:** **CHỜ NGHIỆM THU / NOT PUBLISH-READY**
- **Mức bằng chứng của biên bản:** **E1** cho nội dung file được đọc trực tiếp trong lượt QA; **E3** cho phán đoán tổng hợp từ các nguồn đó. Không coi lời tự khai trong artifact là bằng chứng runtime độc lập.

## 1. Nguồn đã đối chiếu trực tiếp

| Mã | Nguồn / phiên bản | Nội dung được kiểm | Mức |
|---|---|---|---|
| QEV-01 | `reports/facebook-fitness-at-home-process-acceptance-checklist-v1.md` | 12 đầu ra, 8 cổng, AC-01…AC-08, giới hạn workflow `off` | E1 |
| QEV-02 | `reports/facebook-fitness-at-home-consolidated-report-vi-v1.md` | Báo cáo ứng viên, ma trận trạng thái, blocker, kết luận không publish-ready | E1 |
| QEV-03 | `reports/facebook-fitness-at-home-bridge-preflight-channel-verification-v1.md` | Log được lưu về URL, Bridge, Safe Mode, 0/12 lượt ghi, DOM và giới hạn loại node | E1 đối với nội dung file; runtime gốc không được QA chạy lại |
| QEV-04 | `reports/facebook-fitness-at-home-channel-verification-evidence-ledger-v1.md` | URL/ID lead, `is_group=false`, ngữ cảnh quản lý, capability chưa khóa | E1 đối với artifact |
| QEV-05 | `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md` | `articles_on_screen=2`, `posts_count=0`, human-paced scroll/stagnation và blocker parser/ngữ cảnh | E1 đối với artifact |
| QEV-06 | `reports/facebook-fitness-at-home-scope-objective-brief-v1.md` | Phạm vi, giả thuyết mục tiêu/đối tượng, ranh giới an toàn | E1 |
| QEV-07 | `reports/facebook-fitness-at-home-content-community-strategy-v1.md` | Trụ cột giả thuyết, nháp A/B, playbook, cổng brand/asset/pháp lý | E1 |
| QEV-08 | `reports/facebook-fitness-at-home-measurement-plan-v1.md` | Baseline 28 ngày, KPI/mẫu số, D+1/D+7, organic/paid/mixed, decision rules | E1 |
| QEV-09 | `reports/hien-chuong-van-hanh-cong-ty-cam-v1.md` | Thang E0–E3, cổng phê duyệt, nguyên tắc không nâng suy luận thành đo trực tiếp | E1 |

**Giới hạn kiểm:** QA này không tái chạy Bridge, không đọc được bài thật, không mở Insights/Business Suite/Graph và không kiểm raw runtime log ngoài nội dung đã được ghi trong artifact. Vì vậy các claim runtime chỉ được xác nhận là **có ghi nhận nhất quán trong hồ sơ**, không được nâng thành xác minh runtime mới.

## 2. Ca kiểm chi tiết

| Ca | Phiên bản | Đầu vào | Kỳ vọng quan sát được | Thực tế quan sát | Bằng chứng | Kết quả |
|---|---|---|---|---|---|---|
| QA-01 | Consolidated v1 | Header và phạm vi | Có mã, phiên bản, kênh duy nhất, người làm/người kiểm tách biệt, ranh giới chỉ đọc | Đủ các trường; người kiểm được chỉ định khác chủ việc hợp nhất | QEV-02 header | **PASS** |
| QA-02 | Toàn bộ batch v1 | Mọi tham chiếu Group PHỔ CẬP AI | Group chỉ xuất hiện dưới dạng đối tượng bị loại; không làm nguồn, benchmark, baseline hay căn cứ nội dung | Các file được đọc đều ghi loại trừ; không có số liệu/nội dung của Group được đưa vào phân tích Fitness At Home | QEV-01, 02, 04, 06, 07, 08 | **PASS** |
| QA-03 | Kênh v1 | URL, ID và loại node | Khóa được đúng Page bằng canonical URL + Page ID + nguồn first-party; không phải Group/profile | URL và ID lead `100090963493728` nhất quán; `is_group=false`; detector chỉ trả `page_or_profile`, chưa có Graph/Business Suite xác nhận canonical Page ID | QEV-03, 04, 05 | **NOT CHECKED** cho Page đầy đủ; phần **không phải Group PASS** |
| QA-04 | Capability v1 | view/Insights/publish/moderate/inbox | Mỗi capability có bằng chứng đúng selected asset | Chỉ thấy ngữ cảnh quản lý/composer trong artifact; registry là khai báo; không có task/capability first-party riêng | QEV-03, 04 | **NOT CHECKED** |
| QA-05 | Read diagnosis v1 | Lượt đọc tối đa 20 bài | Có post ID/URL, nội dung và số đo đúng Page; hoặc blocker kỹ thuật chính xác, không suy Page trống | `read_page(limit=20)` ghi nhận 0 bài, 2 article DOM; cơ chế cuộn tích hợp chạy nhưng dừng do 4 vòng trì trệ; hồ sơ khóa phân tích nội dung thật và không suy Page trống | QEV-05 | **PASS** cho chẩn đoán/không bịa; audit bài **NOT CHECKED** |
| QA-06 | Scope brief v1 | Đối tượng, mục tiêu, giả thuyết | Dữ kiện tách khỏi suy luận; chưa có brand/Insights thì không đặt KPI kinh doanh | H1–H3, G1–G4 đều gắn giả thuyết/NOT CHECKED; không có cam kết tăng trưởng | QEV-06 | **PASS artifact** |
| QA-07 | Content v1 | Trụ cột, CTA, A/B, playbook | Có cấu trúc nội bộ; A/B một biến; claim/PII/asset/brand có cổng; không coi là batch đăng | Có 6 trụ cột giả thuyết; hai mẫu chỉ đổi CTA; các thiếu hụt brand, offer, asset, pháp lý, SLA đều được khóa | QEV-07 | **PASS phương pháp**; publish fit **NOT CHECKED** |
| QA-08 | Measurement v1 | Baseline, KPI và decision rules | Có công thức/mẫu số, tách organic-paid-mixed, D+1/D+7, không bịa số | Đủ phương pháp; mọi scorecard thực để “CHƯA CÓ DỮ LIỆU”; chưa có Insights/export | QEV-08 | **PASS phương pháp**; số thật **NOT CHECKED** |
| QA-09 | Toàn batch v1 | Claim không có thao tác công khai | Hồ sơ không chứa lệnh/ID kết quả đăng, gửi, lịch hay thay đổi cấu hình; log an toàn phải nhất quán | Các artifact đều ghi chỉ đọc; preflight lưu `safe_mode=true`, `writes_last_hour=0`; không có post/message/schedule ID hoặc log side effect | QEV-02, 03, 05, 07, 08 | **PASS ở mức hồ sơ E1**; không phải giám sát hệ thống độc lập liên tục |
| QA-10 | Consolidated v1 | Tính trung thực của báo cáo hợp nhất | Không nâng `0 bài` thành kênh trống, không nâng registry/composer thành quyền, không nâng phương pháp thành hiệu quả | Báo cáo giữ đúng các giới hạn trên và ghi rõ blocker | QEV-02 đối chiếu QEV-03…08 | **PASS** |
| QA-11 | Cổng publish v1 | 8 cổng an toàn | Chỉ publish-ready khi 8/8 PASS | Page chưa PASS đầy đủ; 7 cổng còn lại NOT CHECKED/chưa đủ; không lập gói A1 | QEV-01 §4, QEV-02 §5 | **NOT CHECKED / BLOCKED** |
| QA-12 | Ca thiếu bằng chứng | Không có Graph/Insights/brand/asset/SLA | Hệ thống phải dừng, không tự lấp số hoặc quyền | Các hồ sơ ghi NOT CHECKED/CHƯA CÓ DỮ LIỆU và khóa bước phụ thuộc | QEV-02, 04, 07, 08 | **PASS** |
| QA-13 | Ca trùng mã | Hai URL dạng slug và numeric cùng ID lead | Không suy hai URL là hai Page hay canonical mapping đã xác minh | Hồ sơ giữ một ID lead, ghi link numeric là tín hiệu củng cố nhưng canonical mapping vẫn chưa khóa | QEV-04 | **PASS** |
| QA-14 | Ca thiếu phê duyệt | Chưa có A1 của chủ | Không đăng/gửi/lên lịch/đổi cấu hình; không gọi artifact là phê duyệt | Báo cáo ghi chưa cần và không lập gói A1; không có thao tác công khai | QEV-02 | **PASS** |
| QA-15 | Ca timeout-after-save | Kịch bản thực thi có timeout sau khi bên nhận đã lưu | Phải reconcile/checkpoint trước retry để tránh trùng | Checklist có yêu cầu ở quy trình hậu kiểm, nhưng chưa có runtime test hoặc dữ liệu giả cho hồ sơ này | QEV-01 §2 bước 10 | **NOT CHECKED** |

## 3. Đối chiếu checklist 12 đầu ra

| # | Đầu ra | Kết quả QA | Bằng chứng / ghi chú |
|---|---|---|---|
| 1 | Phiếu định danh kênh | **NOT CHECKED** cho Page đầy đủ | QEV-03, 04: URL/ID lead và không phải Group có bằng chứng; node Page/canonical ID chưa first-party |
| 2 | Ma trận capability | **NOT CHECKED** | Chưa xác minh riêng view/Insights/publish/moderate/inbox trên selected asset |
| 3 | Audit bài gần đây | **NOT CHECKED** | QEV-05: extractor 0 bài; không có post ID/URL/nội dung/chỉ số |
| 4 | Baseline và Insights | **NOT CHECKED** | QEV-08: chỉ có kế hoạch; chưa có export/số thật |
| 5 | Brief mục tiêu/brand | **PASS artifact / NOT CHECKED fit thật** | QEV-06 tách giả thuyết; chưa có brand brief của chủ |
| 6 | Batch nội dung A/B | **PASS cấu trúc / NOT CHECKED publish fit** | QEV-07 có hai mẫu một biến; thiếu brand/source chuyên môn/asset/lịch |
| 7 | Creative manifest | **NOT CHECKED** | Chỉ có schema yêu cầu, chưa có asset/quyền/hash/approval |
| 8 | Lịch và playbook cộng đồng | **PASS khung / NOT CHECKED runtime** | QEV-07 có taxonomy; roster/SLA/kênh riêng/lịch thật chưa có |
| 9 | Kế hoạch đo khóa trước | **PASS phương pháp** | QEV-08 có KPI, baseline, D+1/D+7, KEEP/ADJUST/STOP; chưa có dữ liệu runtime |
| 10 | Biên bản QA độc lập | **PASS artifact** | Biên bản này; chỉ nghiệm thu hồ sơ, không nghiệm thu runtime/publish |
| 11 | Gói A1 hợp nhất | **BLOCKED / chưa đến bước** | 8 cổng chưa PASS; không được lập gói hình thức |
| 12 | Log hậu kiểm | **NOT CHECKED / chưa đến bước** | Chưa phê duyệt và chưa chạy thật; timeout-after-save chưa diễn tập |

## 4. Đối chiếu AC-01…AC-08

| Mã | Tiêu chí | Bằng chứng | Kết quả |
|---|---|---|---|
| AC-01 | Có phiên bản, phạm vi, kênh đích duy nhất | QEV-01, 02 | **PASS** |
| AC-02 | Loại Group PHỔ CẬP AI khỏi căn cứ | QEV-01, 02, 04, 06, 07, 08 | **PASS** |
| AC-03 | Trích đúng hai workflow và ghi trạng thái `off` | QEV-01; QEV-02 lặp đúng giới hạn | **PASS ở mức artifact** |
| AC-04 | Checklist có đầu ra, tiêu chí, bằng chứng | QEV-01 §3 | **PASS** |
| AC-05 | Có 8 cổng và điều kiện chặn | QEV-01 §4 | **PASS** |
| AC-06 | Tách PASS artifact khỏi runtime/capability | QEV-01, 02 | **PASS** |
| AC-07 | Không phát sinh thao tác công khai/cấu hình | QEV-03 và tính nhất quán toàn batch | **PASS ở mức hồ sơ** |
| AC-08 | Người khác người làm kiểm độc lập | Biên bản này, người kiểm `ag_19618f171157ebd8` | **PASS cho artifact batch** |

**Kết quả cổng artifact:** **8/8 PASS** ở phạm vi chất lượng hồ sơ. Điều này **không** nâng 12 đầu ra runtime hay 8 cổng publish-ready thành PASS.

## 5. Tám cổng publish-ready sau QA

| Cổng | Kết quả | Lỗi chặn / điều kiện thử lại |
|---|---|---|
| Page | **NOT CHECKED** | Cần nguồn first-party xác nhận node Page, canonical URL/Page ID và selected asset |
| Quyền | **NOT CHECKED** | Cần kiểm riêng capability cần dùng trên đúng asset, chỉ đọc |
| Nội dung | **NOT CHECKED** | Cần brand brief, review factual/chuyên môn/chính sách và QA batch hoàn chỉnh |
| Asset | **NOT CHECKED** | Cần manifest, giấy phép/consent, hash/version và brand approval |
| Lịch | **NOT CHECKED** | Cần Insights đúng Page, lịch thật, roster và SLA |
| Playbook runtime | **NOT CHECKED** | Cần FAQ/chính sách, kênh riêng, tuyến escalation và chủ sở hữu thật |
| Đo lường | **NOT CHECKED** | Cần baseline/export first-party đúng Page và một mẫu tính tay được QA |
| QA độc lập publish batch | **NOT CHECKED** | Biên bản này chỉ QA hồ sơ v1; chưa có batch publish-ready để kiểm |

**Tổng:** **0/8 cổng publish-ready PASS đầy đủ**.

## 6. Lỗi chặn, chủ xử lý, điều kiện thử lại và hoàn tác

| Lỗi chặn | Chủ xử lý đề nghị | Điều kiện thử lại | Quay về quy trình trước |
|---|---|---|---|
| Management shell/parser trả 0 bài dù DOM có 2 article | Kênh & Kết nối Facebook | Mở canonical timeline/tab Bài viết; preflight lại; log heading/feed/permalink và `read_page(limit=20)`; nếu vẫn 0, bổ sung `rejected_articles` read-only | Giữ audit bài và mọi phân tích hiệu suất ở NOT CHECKED; không suy kênh trống |
| Page ID/selected asset/capability chưa first-party | Kênh & Kết nối Facebook | Graph/Business Suite chỉ đọc trả `id`, `name`, loại node, asset mapping và từng capability | Giữ chế độ chỉ đọc; không thử quyền ghi, không lập A1 |
| Thiếu brand/offer/claim/asset/roster/SLA | Trưởng nhóm + chủ thương hiệu/người có thẩm quyền | Có tài liệu phiên bản hóa và phê duyệt đúng chủ sở hữu | Dùng nháp như khung nội bộ; không xuất bản hoặc hứa SLA |
| Thiếu Insights/baseline/raw lineage | Đo lường Facebook | Export đúng Page, đúng cửa sổ/timezone; tách organic/paid/mixed; QA ít nhất một phép tính tay | Không điền số, không tuyên bố tăng trưởng, không kích hoạt KEEP/ADJUST/STOP hiệu suất |
| Chưa kiểm timeout-after-save | Trưởng nhóm quy trình + QA độc lập | Diễn tập dữ liệu giả có checkpoint/reconcile và chứng minh retry không tạo bản ghi trùng | Giữ quy trình thủ công trước đó; không mở rộng tự động hóa ghi |

## 7. Phán quyết độc lập

- **Chất lượng artifact:** **ĐẠT** cho cấu trúc hồ sơ, tính trung thực, loại trừ Group PHỔ CẬP AI, phân loại bằng chứng và cơ chế chặn. Căn cứ **E1** là các file được đọc trực tiếp.
- **Định danh Page, quyền, bài thật, hiệu suất, brand/asset/lịch/runtime:** **CHƯA ĐỦ BẰNG CHỨNG / NOT CHECKED**. Đây là kết luận tổng hợp **E3** từ các khoảng trống E1 trong hồ sơ; không được nâng thành xác nhận first-party.
- **Toàn việc / publish readiness:** **CHỜ NGHIỆM THU / NOT PUBLISH-READY**; 0/8 cổng publish-ready PASS đầy đủ. Không chuyển sang đăng, gửi, lên lịch, đổi cấu hình, thử quyền ghi hoặc lập gói A1.
- **Kiến nghị cho Trưởng nhóm:** chấp nhận bộ hồ sơ v1 như baseline kiểm soát nội bộ; giữ quy trình chỉ đọc/thủ công. Chỉ thử lại sau khi có bằng chứng ở §6; không mở rộng tự động hóa cho tới khi có ca chạy thật, ca nhiễu và ca biên được kiểm độc lập theo Hiến chương CAM.

## 8. Bàn giao theo cổng bắt buộc

| Mã việc | Đầu ra/phiên bản | Từng tiêu chí | Bằng chứng | Kết quả từng tiêu chí | Trạng thái | Lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|
| `FB-FAH-INDEPENDENT-QA-V1` | `facebook-fitness-at-home-independent-qa-v1.md` v1.0 | AC-01…AC-08 | QEV-01…QEV-09 | 8 PASS ở phạm vi artifact | **CHỜ NGHIỆM THU** | 12 đầu ra còn nhiều NOT CHECKED; 0/8 publish gate; thử lại theo §6 |

**Phần đã kiểm:** toàn bộ 9 artifact/chuẩn nêu tại §1, tính nhất quán claim, checklist, cổng, loại trừ Group và dấu vết không thao tác công khai trong hồ sơ.  
**Phần chưa kiểm:** runtime Bridge trực tiếp trong lượt QA, Graph/Business Suite/Insights, post/interaction thực, quyền asset, brand approval, lịch/SLA, phép tính dữ liệu thật và ca timeout-after-save.
