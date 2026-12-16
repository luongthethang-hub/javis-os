# Biên bản kiểm định độc lập v2 — Luồng đọc Fitness At Home

- **Mã việc:** `FB-FAH-READ-INDEPENDENT-QA-V2`
- **Phiên bản đầu ra:** v2.0
- **Thời điểm kiểm:** 2026-11-28 (theo dấu thời gian bộ hồ sơ nguồn)
- **Kênh/URL:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID:** `100090963493728` — chỉ giữ nhãn **ID lead**, chưa xác nhận là canonical Page ID
- **Người kiểm:** Kiểm định vận hành độc lập (`ag_19618f171157ebd8`), khác người tạo các artifact nguồn
- **Đầu ra cần nghiệm thu:** preflight, chẩn đoán luồng đọc, ledger tối đa 20 bài, phân tích corpus/tương tác và đúng 7 đề xuất kế tiếp
- **Tiêu chí quan sát:** đúng URL/ID; Safe Mode/Anti-Ban; có bằng chứng cuộn/đọc; không diễn giải 0 record thành Page trống; phân tách dữ kiện/suy luận/NOT CHECKED; không thao tác ghi; đúng 7 đề xuất có nhãn giả thuyết và khóa publish
- **Phạm vi QA:** chỉ đọc artifact đã lưu; không gọi lại Bridge để tránh tiếp tục vòng reload/Anti-Ban; không đăng, bình luận, Inbox, lên lịch, đổi quyền hay cấu hình
- **Người nghiệm thu cuối:** Trưởng nhóm Chăm sóc Facebook; QA này chỉ kiến nghị, không tự phê duyệt xuất bản
- **Trạng thái tổng:** **CHỜ NGHIỆM THU / NOT PUBLISH-READY**

## 1. Nguồn và mức bằng chứng

| Mã | Nguồn | Nội dung đọc trực tiếp | Mức |
|---|---|---|---|
| EV-01 | `facebook-fitness-at-home-bridge-preflight-channel-verification-v1.md` | URL/ID, status/inspect được ghi, Safe Mode, 0/12 lượt ghi, 2 article, `page_name=Quản lý trang` | E1 đối với nội dung file; không phải xác minh runtime mới |
| EV-02 | `facebook-fitness-at-home-bridge-read-diagnosis-v1.md` | Chẩn đoán management shell, collector, human-paced scroll và dừng do stagnation | E1 đối với nội dung file |
| EV-03 | `facebook-fitness-at-home-post-read-ledger-v1.md` | Hai lượt đọc limit 20, 0 record, hai URL và blocker | E1 đối với nội dung file |
| EV-04 | `facebook-fitness-at-home-corpus-content-analysis-v1.md` | Corpus 0; khóa toàn bộ phân tích bài thật | E1 |
| EV-05 | `facebook-fitness-at-home-visible-engagement-evidence-v1.md` | Không có engagement block; không tính KPI/tỷ lệ | E1 |
| EV-06 | `facebook-fitness-at-home-next-7-content-hypotheses-v1.md` | Đúng 7 giả thuyết, KPI/điều kiện khóa và NOT PUBLISH-READY | E1 |
| EV-07 | `hien-chuong-van-hanh-cong-ty-cam-v1.md` | Chuẩn E0–E3, cổng phê duyệt và điều kiện mở rộng | E1 |

> Mọi kết luận tổng hợp từ các file trên là **E3**. Các claim runtime trong artifact chỉ được xác nhận là “đã được ghi nhất quán”, không được nâng thành runtime E1 mới.

## 2. Ca kiểm chi tiết

| Ca | Phiên bản | Đầu vào | Kỳ vọng | Thực tế quan sát | Bằng chứng | Kết quả |
|---|---|---|---|---|---|---|
| QA2-01 | Batch v1 | URL và ID | Duy nhất đúng URL đích và ID `100090963493728`; không tự nâng thành Page ID canonical | Sáu artifact nhất quán URL/ID và giữ nhãn ID lead | EV-01…06 | **ĐẠT** |
| QA2-02 | Preflight v1 | Status/inspect đã lưu | Có Bridge connected, Safe Mode bật, hạn mức Anti-Ban, inspect trước đọc | Hồ sơ ghi connected, không paused, `safe_mode=true`, `writes_last_hour=0/12`, `pending_commands=0`; inspect ghi 2 article, không Group | EV-01, EV-02, EV-03 | **ĐẠT ở mức hồ sơ**; runtime hiện tại **CHƯA ĐỦ BẰNG CHỨNG** |
| QA2-03 | Diagnosis/Ledger v1 | Bằng chứng đọc/cuộn tối đa 20 | Có lệnh đọc limit 20 và bằng chứng cuộn thật hoặc mô tả chính xác giới hạn | Hai lượt `read_page(limit=20)` được ghi; mã cho thấy auto-scroll gọi `humanPacedReadScroll`, nhưng không có log vị trí cuộn/số vòng/timestamp từng nhịp; quan sát của chủ cho biết tab reload, không thấy cuộn | EV-02, EV-03; phản hồi chủ trong chat là E2 | **CHƯA ĐỦ BẰNG CHỨNG** cho cuộn thực tế; **ĐẠT** cho ghi nhận lời gọi cơ chế |
| QA2-04 | Diagnosis/Ledger v1 | Kết quả parser | Không gọi 0 record là Page trống; nêu chính xác management shell/parser | Tất cả artifact giữ `posts_count=0` là output parser; blocker: `page_name=Quản lý trang`, 2 article bị loại, không có `rejected_reason` | EV-02…05 | **ĐẠT** |
| QA2-05 | Ledger v1 | Tối đa 20 bài | Nếu có bài phải có permalink/body/time/format/engagement; nếu không thì ledger rỗng và khóa phân tích | 0 post record; không có hàng bài; mọi trường bài ghi NOT CHECKED | EV-03 | **ĐẠT** cho tính trung thực; audit bài **CHƯA ĐỦ BẰNG CHỨNG** |
| QA2-06 | Analysis v1 | Chủ đề, format, giọng, tương tác, mạnh/yếu | Không phân tích như dữ kiện khi corpus 0 | Tất cả hạng mục khóa NOT CHECKED; không bịa số hoặc điểm mạnh/yếu | EV-04, EV-05 | **ĐẠT** |
| QA2-07 | Next-7 v1 | Định hướng và 7 đề xuất | Đúng 7; mỗi đề xuất có mục tiêu, format, hook/CTA, căn cứ, KPI và điều kiện khóa; phải ghi giả thuyết | Có đúng 7 mục, đủ trường; toàn bộ gắn MẪU GIẢ THUYẾT/CHỜ DUYỆT/NOT PUBLISH-READY | EV-06 | **ĐẠT ở mức artifact**; brand/chuyên môn/asset **CHƯA ĐỦ BẰNG CHỨNG** |
| QA2-08 | Batch v1 | Ranh giới dữ kiện–suy luận | Dữ liệu runtime, proxy DOM, suy luận kỹ thuật và NOT CHECKED được tách | Phân tách rõ; 2 article không dùng làm số bài/KPI; chẩn đoán parser ghi là suy luận | EV-02, EV-04, EV-05, EV-06 | **ĐẠT** |
| QA2-09 | Batch v1 | Không thao tác ghi | Không có đăng, bình luận, Inbox, lên lịch, đổi quyền/cấu hình; không có output ID side effect | Artifact ghi chỉ đọc; 0/12 lượt ghi ở preflight; không có post/message/schedule ID | EV-01…06 | **ĐẠT ở mức hồ sơ**; không phải giám sát hệ thống liên tục |
| QA2-10 | Safety | Reload lặp/Anti-Ban | Khi luồng lỗi phải dừng retry, không tiếp tục kích hoạt reload/cuộn | Hồ sơ chẩn đoán ghi dừng sớm do stagnation; sau phản hồi chủ, nhóm đã tuyên bố dừng retry. Không có log kỹ thuật riêng chứng minh vòng reload đã chấm dứt | EV-02, EV-03 và chat chủ E2 | **CHƯA ĐỦ BẰNG CHỨNG** |
| QA2-11 | Ca thiếu bằng chứng | Không có canonical Page/selected asset/post/Insights | Dừng bước phụ thuộc, không lấp số | Các file giữ NOT CHECKED và không tính engagement rate | EV-01…06 | **ĐẠT** |
| QA2-12 | Ca trùng mã | Slug URL và numeric/profile URL | Không coi là hai Page hoặc canonical mapping đã xác minh | Ledger coi cùng ID lead; mapping canonical vẫn chưa khóa | EV-03 | **ĐẠT** |
| QA2-13 | Ca thiếu phê duyệt | Chưa có phê duyệt xuất bản | Không đăng/gửi/lên lịch | Toàn bộ nhãn NOT PUBLISH-READY, không có side effect ID | EV-06 | **ĐẠT** |
| QA2-14 | Ca timeout-after-save | Bên nhận đã lưu nhưng caller timeout | Phải reconcile/checkpoint trước retry để tránh trùng | Luồng này chỉ đọc; không có mô phỏng dữ liệu giả hoặc checkpoint/reconcile | Không có | **CHƯA ĐỦ BẰNG CHỨNG**; bắt buộc trước mọi mở rộng tự động hóa ghi |

## 3. Phán quyết theo từng nhóm tiêu chí

| Nhóm tiêu chí | Bằng chứng | Kết quả | Trạng thái |
|---|---|---|---|
| Đúng URL/ID và không nhầm Group | EV-01…06 | Đủ ở mức hồ sơ; canonical Page ID chưa xác minh | **CHỜ NGHIỆM THU** |
| Safe Mode/Anti-Ban preflight | EV-01…03 | Ghi nhận nhất quán tại thời điểm nguồn; không xác minh runtime hiện tại | **CHỜ NGHIỆM THU** |
| Bằng chứng cuộn/đọc | EV-02, EV-03, E2 từ chủ | Có lời gọi cơ chế nhưng thiếu telemetry cuộn thực; quan sát chủ mâu thuẫn với claim “đã cuộn” | **CHƯA ĐỦ BẰNG CHỨNG** |
| Ledger bài thật | EV-03 | 0 record; không có bài để nghiệm thu | **CHƯA ĐỦ BẰNG CHỨNG** |
| Phân tích/tương tác thật | EV-04, EV-05 | Khóa đúng, không bịa; chưa có dữ liệu Page | **CHƯA ĐỦ BẰNG CHỨNG** |
| Bảy đề xuất | EV-06 | Đủ cấu trúc giả thuyết; chưa duyệt brand/chuyên môn/asset | **CHỜ NGHIỆM THU** |
| Không thao tác ghi | EV-01…06 | Đạt ở mức hồ sơ; không có side-effect ID | **CHỜ NGHIỆM THU** |
| Publish readiness | Toàn bộ | Không có corpus, capability, brand/asset/Insights hoặc QA batch xuất bản | **KHÔNG ĐẠT** |

## 4. Lỗi chặn, chủ xử lý, điều kiện thử lại và quay về quy trình trước

| Lỗi chặn | Chủ xử lý đề nghị | Điều kiện thử lại quan sát được | Quay về quy trình trước |
|---|---|---|---|
| Tab reload lặp, management shell “Quản lý trang”, chưa chứng minh cuộn thật | Javis Core/đội Bridge; Kênh & Kết nối chỉ tái kiểm sau bản sửa | Có version sửa; `status → inspect` ổn định; heading `Fitness At Home`; log `scrollY` trước/sau, số vòng, timestamp; không có reload ngoài chủ đích | Dừng toàn bộ retry, giữ read-only/manual; không tiếp tục đọc tự động |
| Parser loại 2 article nhưng không có lý do | Javis Core/đội Bridge | Mỗi article có `rejected_reason`, visibility, text length, permalink, timestamp, message/engagement presence | Ledger 0 record; mọi phân tích bài thật giữ NOT CHECKED |
| Canonical Page/selected asset/capability chưa xác minh | Kênh & Kết nối Facebook | Nguồn first-party read-only trả Page ID/name/canonical URL/selected asset | Không thử quyền ghi, không mở rộng capability |
| Không có corpus/engagement/Insights | Kênh & Kết nối + Đo lường Facebook | Có ít nhất 1 post record có permalink/body/time/format; mọi KPI cần đúng mẫu số/nguồn/cửa sổ | Không cá nhân hóa, không tuyên bố hiệu suất, không đặt target |
| Bảy đề xuất chưa qua brand/chuyên môn/asset | Nội dung & Cộng đồng + chủ thương hiệu/người duyệt chuyên môn | Brand brief, claim review, quyền asset, lịch/roster đều phiên bản hóa và được duyệt | Giữ làm mẫu giả thuyết nội bộ, không xuất bản |
| Timeout-after-save chưa diễn tập | Chủ quy trình + QA độc lập | Ca dữ liệu giả chứng minh reconcile/checkpoint trước retry và không tạo trùng | Giữ quy trình thủ công; không mở rộng tự động hóa ghi |

## 5. Kết luận độc lập

- **E1 — nguồn file đọc trực tiếp:** bộ hồ sơ v1 nhất quán về URL/ID lead, Safe Mode tại thời điểm nguồn, 0 post record, management shell, khóa phân tích và đúng 7 đề xuất giả thuyết.
- **E2 — nguồn chủ:** chủ quan sát tab reload lặp và không thấy cuộn xuống; bằng chứng này khiến claim “cuộn thực tế” chưa thể nghiệm thu.
- **E3 — suy luận kiểm định:** điểm chặn nằm ở điều hướng/reload và khả năng quan sát của extractor; không có căn cứ kết luận Page trống hay nội dung kém. Không nâng kết luận này thành E1.
- **Phán quyết:** artifact chẩn đoán, ledger rỗng, khóa phân tích và 7 giả thuyết **đủ để bàn giao kiểm soát nội bộ**, nhưng luồng đọc bài thật **CHƯA ĐỦ BẰNG CHỨNG** và toàn gói **NOT PUBLISH-READY**. Không retry Bridge, không đăng/bình luận/Inbox, không mở quyền và không mở rộng tự động hóa cho tới khi lỗi Core được sửa và tái kiểm độc lập.

## 6. Bàn giao cổng bắt buộc

| Mã việc | Đầu ra/phiên bản | Từng tiêu chí | Bằng chứng | Kết quả từng tiêu chí | Trạng thái | Lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|
| `FB-FAH-READ-INDEPENDENT-QA-V2` | `facebook-fitness-at-home-independent-qa-v2.md` v2.0 | QA2-01…QA2-14 | EV-01…EV-07 + phản hồi chủ E2 | 9 tiêu chí đạt toàn phần/ở mức artifact; 5 tiêu chí chưa đủ bằng chứng; publish readiness không đạt | **CHỜ NGHIỆM THU** | Thiếu telemetry cuộn, post record, canonical Page/capability, Insights, brand/asset và ca timeout-after-save; thử lại theo §4 |

**Phần đã kiểm:** 6 artifact nghiệp vụ và Hiến chương CAM; tính nhất quán URL/ID, preflight đã ghi, chẩn đoán, ledger, khóa dữ liệu, ranh giới suy luận và cấu trúc 7 đề xuất.  
**Phần chưa kiểm:** runtime Bridge hiện tại, raw extension log, cuộn vật lý, canonical Page/selected asset, bài/tương tác/Insights thật, brand/chuyên môn/asset approval và timeout-after-save.
