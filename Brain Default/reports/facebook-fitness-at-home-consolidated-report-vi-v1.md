# Báo cáo hợp nhất v1 — Fitness At Home

- **Mã hồ sơ:** `FB-FAH-CONSOLIDATED-V1`
- **Phiên bản:** v1.0 — ứng viên kiểm định độc lập
- **Ngày lập:** 28/11/2026 (UTC+7 theo dấu thời gian hồ sơ nguồn)
- **Chủ việc hợp nhất:** Trưởng nhóm Chăm sóc Facebook
- **Người kiểm độc lập bắt buộc:** Kiểm định vận hành độc lập (`ag_19618f171157ebd8`), khác người làm
- **Kênh duy nhất:** `Fitness At Home` — URL đích `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **Phạm vi:** đọc, phân tích và soạn tài liệu nội bộ; không đăng, bình luận, gửi Inbox, lên lịch, chạy quảng cáo, đổi quyền/cấu hình hoặc thử quyền ghi.
- **Phán quyết hiện tại:** **XONG BẢN HỢP NHẤT / CHỜ NGHIỆM THU / NOT PUBLISH-READY**.

## 1. Kết quả điều hành

1. Đã đọc và chuẩn hóa hai quy trình `workflows/cham-soc-fanpage-facebook.md` và `workflows/nghiem-thu-bat-buoc.md`. Cả hai workflow hiện `off`, nên checklist đang được áp thủ công, không phải runtime guard tự động.
2. Bridge đã được tiền kiểm trên đúng URL: `connected=true`, `paused=false`, `safe_mode=true`, `writes_last_hour=0`, hạn mức quan sát 0/12 lượt ghi; DOM trả `page_or_profile`, `page_name="Quản lý trang"`, `is_group=false` và 2 article trên màn hình.
3. Định danh hiện **PASS có giới hạn**: URL và numeric ID lead `100090963493728` nhất quán; tín hiệu DOM ủng hộ mạnh đây là Page trong ngữ cảnh quản lý và chắc chắn không phải Group. Tuy nhiên chưa có Graph/Business Suite first-party để khóa dứt khoát node Page, canonical Page ID, selected asset và capability.
4. Lần đọc hiện có trả `posts_count=0` trong khi DOM thấy 2 article. Đây là xung đột extractor/selector hoặc ngữ cảnh “Quản lý trang”, **không phải bằng chứng Page trống**. Audit bài, phân tích hiệu suất thật và mức tương tác vẫn **NOT CHECKED**.
5. Đã có khung nội dung/cộng đồng gồm 6 trụ cột giả thuyết, CTA an toàn, hai mẫu 4-1-1 A/B chỉ đổi CTA và playbook phản hồi. Đây chỉ là **PASS về phương pháp/cấu trúc**; brand fit, offer, claim, asset, lịch, SLA và khả năng áp dụng thật đều chưa được xác minh.
6. Đã có kế hoạch đo baseline organic 28 ngày, tách paid/mixed, KPI có mẫu số, cửa sổ D+1/D+7 và KEEP/ADJUST/STOP. Chưa có Insights/export đúng Page nên không có số hiệu suất thật và không có tuyên bố tăng trưởng.

## 2. Phân biệt Page với Group

- Group **PHỔ CẬP AI** là tài nguyên ngẫu nhiên của phép thử, **bị loại tuyệt đối** khỏi phạm vi, nguồn, benchmark, baseline và mọi căn cứ nội dung của Fitness At Home.
- Fitness At Home không phải Group: URL không có `/groups/` và Bridge trả `is_group=false` — **PASS**.
- Fitness At Home là Page thay vì profile: giao diện “Quản lý trang”, composer, planner/monetization/Business Suite và registry `owner_page` là dấu hiệu mạnh, nhưng detector chỉ trả `page_or_profile`; do đó **PASS có giới hạn**, chưa phải xác nhận first-party đầy đủ.

## 3. Bằng chứng chính

| Mã | Bằng chứng | Kết luận được phép | Mức |
|---|---|---|---|
| EV-01 | `reports/facebook-fitness-at-home-process-acceptance-checklist-v1.md` | Có 12 đầu ra, 8 cổng, thang E0–E3; workflow `off` | E1 |
| EV-02 | `reports/facebook-fitness-at-home-bridge-preflight-channel-verification-v1.md` | Bridge sống, Safe Mode, 0 lượt ghi, đúng URL, không phải Group | E1 |
| EV-03 | `reports/facebook-fitness-at-home-channel-verification-evidence-ledger-v1.md` | URL/ID lead nhất quán; Page context mạnh; quyền và node đầy đủ chưa khóa | E1 |
| EV-04 | `reports/facebook-fitness-at-home-scope-objective-brief-v1.md` | Phạm vi, giả thuyết đối tượng/mục tiêu và ranh giới an toàn | E1 |
| EV-05 | `reports/facebook-fitness-at-home-content-community-strategy-v1.md` | Khung chiến lược, nháp A/B và playbook; publish fit chưa xác minh | E1 |
| EV-06 | `reports/facebook-fitness-at-home-measurement-plan-v1.md` | Phương pháp đo đã khóa; toàn bộ số thực tế chưa có | E1 |
| EV-07 | Bridge read/inspect trong ledger | `articles_on_screen=2` nhưng `posts_count=0` | E1 — blocker kỹ thuật |

## 4. Ma trận PASS / NOT CHECKED

| Hạng mục | Chủ việc chuyên môn | Đầu ra/tiêu chí | Trạng thái | Căn cứ kiểm |
|---|---|---|---|---|
| Quy trình và nghiệm thu | Kênh & Kết nối | 12 đầu ra, 8 cổng, bằng chứng E0–E3 | **PASS artifact** | EV-01 |
| Đúng URL, không phải Group | Kênh & Kết nối | URL tường minh, `is_group=false` | **PASS** | EV-02, EV-03 |
| Page/canonical ID | Kênh & Kết nối | Node Page first-party + canonical Page ID | **PASS có giới hạn / NOT CHECKED phần first-party** | EV-03 |
| Capability view/Insights/publish/moderate/inbox | Kênh & Kết nối | Kiểm riêng trên đúng selected asset | **NOT CHECKED** | EV-03 |
| Audit tối đa 20 bài và tương tác | Kênh + Nội dung | Post ID/URL, format, hook, CTA, số có nguồn | **NOT CHECKED** | Extractor trả 0 dù DOM thấy 2 article |
| Brief mục tiêu/đối tượng | Trưởng nhóm | Tách dữ kiện và giả thuyết | **PASS artifact**; fit thật **NOT CHECKED** | EV-04 |
| Nội dung/cộng đồng | Nội dung & Cộng đồng | 6 trụ cột, CTA, A/B một biến, playbook | **PASS phương pháp**; publish fit **NOT CHECKED** | EV-05 |
| Brand/offer/claim/asset/pháp lý | Nội dung + chủ thương hiệu | Brief và quyền thật có phiên bản | **NOT CHECKED** | EV-05 |
| Đo lường | Đo lường | Baseline 28 ngày, KPI, D+1/D+7, decision rule | **PASS phương pháp**; số thật **NOT CHECKED** | EV-06 |
| Lịch, roster, SLA, kênh riêng | Nội dung + vận hành | Lịch có căn cứ và tuyến trực xác minh | **NOT CHECKED** | EV-05, EV-06 |
| QA độc lập toàn hồ sơ | Kiểm định vận hành độc lập | Đối chiếu file nguồn, chấm PASS/FAIL/NOT CHECKED | **NOT CHECKED** | Chưa có biên bản QA cho batch này |
| Không có thao tác công khai | Trưởng nhóm | Không đăng/gửi/lên lịch/đổi cấu hình | **PASS theo log/phạm vi** | EV-02; `writes_last_hour=0` |

## 5. Tám cổng publish-ready

| Cổng | Trạng thái v1 | Lý do |
|---|---|---|
| Page | **CHƯA PASS đầy đủ** | Node/canonical Page ID first-party chưa khóa |
| Quyền | **NOT CHECKED** | Capability riêng chưa xác minh |
| Nội dung | **NOT CHECKED** | Mới có mẫu giả thuyết, chưa có brand/source QA toàn bài |
| Asset | **NOT CHECKED** | Chưa có manifest/quyền/brand approval |
| Lịch | **NOT CHECKED** | Chưa có Insights, roster, SLA |
| Playbook runtime | **NOT CHECKED** | Khung có, tuyến thật/kênh riêng chưa xác minh |
| Đo lường | **NOT CHECKED** | Phương pháp có, baseline thực chưa có |
| QA độc lập | **NOT CHECKED** | Chưa có biên bản nghiệm thu batch |

**Kết luận:** chưa đủ 8/8 cổng; không lập gói A1 và không thực hiện thao tác bên ngoài.

## 6. Blocker và bước sửa tối thiểu

1. **Extractor bài:** `fb_ext_read_page` trả 0 trong khi DOM có 2 article. Cần chạy lại đúng URL sau `fb_ext_status` + `fb_ext_inspect_controls`, dùng `humanReadScroll`, giới hạn tối đa 20 bài và lưu log từng lần. Nếu vẫn 0, sửa tối thiểu là cập nhật selector/extractor cho feed trong ngữ cảnh “Quản lý trang” hoặc chuyển sang chế độ xem Page công khai nhưng vẫn giữ đúng URL/ID và chỉ đọc.
2. **Định danh/capability:** nối nguồn Graph đúng Page hoặc đối chiếu selected Business Suite asset `118197257880664` với Page ID, category và task/capability; không thử ghi.
3. **Dữ liệu:** lấy export organic 28 ngày, follower, video và paid mapping đúng Page; không dùng Group/Page khác thay thế.
4. **Thương hiệu/vận hành:** cần brand brief, offer, giới hạn claim, manifest asset, lịch trực, SLA, kênh riêng và tuyến escalation có chủ sở hữu.
5. **Nghiệm thu:** Kiểm định vận hành độc lập phải kiểm trực tiếp artifact và nguồn; người làm không tự tuyên bố ĐẠT.

## 7. Quyết định thực sự cần chủ

- **Hiện chưa cần chủ duyệt hành động A1**, vì chưa có gói publish-ready và không có đề nghị đăng/gửi/lên lịch.
- Để mở khóa hồ sơ ở vòng sau, chủ chỉ cần cung cấp/xác nhận khi được hỏi theo một gói duy nhất: (a) brand brief, mục tiêu kinh doanh, offer và giới hạn claim; (b) cho phép kết nối chỉ đọc Graph/Insights hoặc xác nhận selected Business Suite asset đúng Fitness At Home; (c) roster/SLA/kênh hỗ trợ riêng. Việc kết nối hay thao tác bên ngoài chỉ thực hiện sau phê duyệt riêng.

## 8. Bàn giao kiểm định

Kiểm định vận hành độc lập cần đối chiếu EV-01…EV-07, ma trận §4 và tám cổng §5; ghi rõ phiên bản nguồn, PASS/FAIL/NOT CHECKED và mức E0–E3. Nghiệm thu artifact không được nâng thành xác nhận quyền Page, hiệu suất thật hoặc quyền xuất bản.

**Xác nhận side effect:** hồ sơ nguồn ghi nhận Safe Mode bật, `writes_last_hour=0`; không đăng bài, bình luận, gửi Inbox, lên lịch, chạy quảng cáo, đổi quyền/cấu hình hoặc dùng dữ liệu Group PHỔ CẬP AI.