# Audit nội dung gần đây & số liệu Page — `facebook-growth-leadership-1656`

- **Phiên bản:** v1.0
- **Múi giờ báo cáo:** `Asia/Ho_Chi_Minh` (UTC+7)
- **Phạm vi:** chỉ đọc; audit theo registry `reports/facebook-growth-leadership-1656-channel-registry-v1.md`; không đăng/gửi, không đổi tab để chọn Page, không đổi cấu hình/quyền.
- **Giới hạn thử:** tối đa 2 tuyến an toàn; đã dùng đủ 2 tuyến.
- **Trạng thái:** **XONG audit bằng chứng khả dụng; NOT CHECKED nội dung/số liệu từng Page; CHƯA ĐẠT điều kiện chọn Page hoặc baseline thật.**

## 1. Bằng chứng live và tuyến an toàn đã thử

### Tuyến 1 — Facebook Trang qua Graph API

- Gọi live `fb_pages_list` trong lượt audit; kết quả: **“Chưa nối Fanpage nào”**.
- Vì không nhận được Page node/ID nên không thể gọi `fb_page_posts` đúng Page và không có nguồn Page Insights/Ads để audit.
- Diễn giải đúng: nguồn Graph API Page chưa nối; **không** diễn giải thành chủ không có Page, Page không tồn tại, hoặc Page có 0 bài/0 tương tác.

### Tuyến 2 — Facebook Chrome Bridge / Meta Business Suite

- `fb_ext_status`: `connected=true`, `paused=false`, `safe_mode=true`; tab hoạt động `https://business.facebook.com/latest/home`; `pending_commands=0`, `writes_last_hour=0`.
- `fb_ext_discover_pages(auto_open_directory=false)`: nhận diện màn hình Meta Business Suite và các mục điều hướng chung, gồm **Nội dung**, **Quảng cáo**, **Thông tin chi tiết**; không trả selected Page name, canonical Page URL hay Page ID. Các mục điều hướng chung không phải Page assets.
- `fb_ext_inspect_controls`: `channel_type_detected=business_suite`, `page_name="Meta Business Suite"`, `articles_on_screen=0`, không có cảnh báo tư cách cá nhân. “Meta Business Suite” là tên bề mặt công cụ, **không được ghi thành tên Page**.
- Có tab Group PHỔ CẬP AI ID `712410908881271`; giữ ngoài audit Page. Không dùng bài, thành viên hay tương tác Group thay số Page.
- Không gọi `fb_ext_read_page` với URL suy đoán và không điều hướng vào Nội dung/Insights khi chưa xác định selected Page; làm vậy có nguy cơ trộn asset hoặc gán dữ liệu sai Page.

## 2. Audit theo từng Page lead trong registry

| Page lead | URL / Page ID | Audit bài gần đây | Organic | Paid/Ads | Quyền Insights | Kết luận |
|---|---|---|---|---|---|---|
| Fitness At Home | **CHƯA XÁC MINH** | **NOT CHECKED — CHƯA CÓ DỮ LIỆU** | Reach/tương tác/follow: **CHƯA CÓ DỮ LIỆU** | Spend/impressions/reach/results: **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** | Chỉ mới thấy tên trong “Trang của bạn” ở bằng chứng registry; chưa có node/capability để ánh xạ dữ liệu |
| Răng sún | **CHƯA XÁC MINH** | **NOT CHECKED — CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** | Như trên |
| Adam Rockie | **CHƯA XÁC MINH** | **NOT CHECKED — CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** | Như trên |
| Moments Of Love Official | **CHƯA XÁC MINH** | **NOT CHECKED — CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** | Như trên; không ánh xạ file local theo tên gần giống |

**Không điền 0:** “CHƯA CÓ DỮ LIỆU” nghĩa là nguồn/định danh chưa đủ để đọc, không phải giá trị hiệu suất bằng 0.

## 3. Khoảng ngày, KPI và khả năng baseline

- **Khoảng audit bài gần đây:** **NOT CHECKED** vì chưa có Page/post source hợp lệ; không tự đặt cửa sổ rồi coi là đã audit.
- **Baseline đề xuất khi đủ nguồn:** 28 ngày hoàn chỉnh `[D-28 00:00, D0 00:00)` theo `Asia/Ho_Chi_Minh`, theo `reports/facebook-growth-leadership-1656-measurement-trend-kpi-v1.md`.
- **Organic và paid:** bắt buộc tách bảng/source; không cộng hai reach để giả lập unique total. Paid chỉ lấy từ nguồn Ads first-party có account/timezone; hiện **CHƯA CÓ DỮ LIỆU**.
- **ERR theo reach:** `(reactions + comments + shares + saves_available) / reach_unique_cùng phạm vi × 100`; chỉ tính khi reach > 0 và tử/mẫu cùng organic hoặc cùng paid. Hiện **N/A**.
- **Thời gian phản hồi:** cần comment/message timestamp và first-response timestamp cùng nguồn, loại bot/test; chưa đọc Inbox/comment nên **CHƯA CÓ DỮ LIỆU / NOT CHECKED**.

## 4. Blocker chính xác và điều kiện thử lại

1. Không có Page nào đủ canonical URL/Page ID để ánh xạ chắc chắn từ registry sang Graph API/Business Suite.
2. Graph API Page chưa nối; không có capability `view/insights` hoặc export first-party.
3. Business Suite hiện chỉ xác nhận bề mặt công cụ, không xác nhận selected Page; màn hình đang có `articles_on_screen=0` nên không có post evidence để audit.
4. Chưa có Ads export/account timezone; không thể kiểm paid hay tách paid khỏi organic bằng số thật.

**Điều kiện thử lại an toàn:** có canonical Page URL/Page ID và selected Page context tường minh → kiểm quyền đọc Page/Insights → đọc post gần đây và export 28 ngày, lưu timestamp, timezone, metric label/key, version → xuất organic và paid riêng → QA đối chiếu. Không cần và không được dùng dữ liệu Group/profile thay thế.

## 5. Bàn giao trạng thái

- **XONG:** đã kiểm lại hai tuyến live, lập audit từng Page lead, ghi rõ nguồn, giới hạn và blocker; không có side effect công khai.
- **ĐẠT:** kiểm soát đúng kênh, không trộn Group/profile, không bịa baseline/số liệu.
- **NOT CHECKED:** nội dung gần đây, quyền Insights, baseline organic, paid/Ads và thời gian phản hồi của cả bốn Page.
- **Không thể chọn “best Page” theo hiệu suất** từ bằng chứng hiện tại; mọi lựa chọn lúc này sẽ là suy đoán.

## 6. Tham chiếu

- Live: `fb_pages_list`, `fb_ext_status`, `fb_ext_discover_pages(auto_open_directory=false)`, `fb_ext_inspect_controls`.
- Registry: `reports/facebook-growth-leadership-1656-channel-registry-v1.md`.
- Khung KPI: `reports/facebook-growth-leadership-1656-measurement-trend-kpi-v1.md`.
