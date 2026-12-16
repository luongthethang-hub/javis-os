# Tiền kiểm Bridge và xác minh ngữ cảnh kênh — Fitness At Home

- **Phiên bản:** v1.0
- **Mã bước:** `FB-FAH-BRIDGE-PREFLIGHT-V1`
- **Timestamp:** `2026-11-28T03:59:25+07:00` (Asia/Bangkok)
- **Phạm vi:** chỉ đọc; kiểm checklist, Bridge, tab đích, Safe Mode, DOM controls và sổ kênh. Không đọc Inbox, không đăng/bình luận/gửi tin, không bấm control, không đổi cấu hình hay ghi Sổ kênh.
- **URL mục tiêu:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID trên URL:** `100090963493728` — giữ nhãn **ID lead**, chưa nâng thành Page ID canonical đã xác minh.

## 1. Trình tự và bằng chứng trực tiếp

| EV | Nguồn/lệnh | Quan sát trực tiếp | Mức |
|---|---|---|---|
| EV-01 | Đọc `reports/facebook-fitness-at-home-process-acceptance-checklist-v1.md` trước thao tác Bridge | Checklist yêu cầu khóa đúng kênh, kiểm capability riêng; cổng Page cần canonical URL + Page ID + loại node; workflow đang `off` | E1 |
| EV-02 | `fb_ext_status()` | `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0`, `max_writes_per_hour=12`; tab hoạt động mang URL Fitness At Home đúng ID lead, có query `?javis_reload=1764301500` | E1 |
| EV-03 | `fb_ext_inspect_controls(url=URL mục tiêu)` — chạy sau status, không bấm | `ok=true`; URL vẫn đúng đích/ID lead; `channel_type_detected=page_or_profile`; `page_name='Quản lý trang'`; `is_group=false`; `is_business_suite=false`; không có cảnh báo tư cách cá nhân; có composer trigger, 2 article trên màn hình, không có dialog bài/inbox/comment mở | E1 |
| EV-04 | `fb_ext_channel_registry(op=list)` — chỉ đọc | Bản ghi cấu hình: key `fitness-at-home`, type `owner_page`, role `owner`, cùng URL; Inbox có `asset_id=118197257880664` | E1 |
| EV-05 | `javis_now()` | `2026-11-28T03:59:25+07:00`, múi giờ Asia/Bangkok | E1 |

> Registry là khai báo cấu hình, không tự chứng minh quyền owner/capability. Nhãn DOM `page_or_profile` chưa phân biệt dứt khoát Fanpage với profile. Hai `article` là số node DOM đang thấy, không đồng nghĩa đã trích xuất được hai bài.

## 2. Xác minh kênh và capability

| Hạng mục | Trạng thái | Bằng chứng / giới hạn |
|---|---|---|
| Bridge kết nối và không pause | **PASS** | EV-02 |
| Safe Mode | **PASS** | `safe_mode=true` tại EV-02 |
| Hạn mức Anti-Ban quan sát được | **PASS tiền kiểm** | 0/12 lượt ghi trong giờ, 0 lệnh chờ; lượt này không ghi Facebook |
| Tab đúng URL/ID lead | **PASS** | EV-02 và EV-03 cùng URL chứa `Fitness-At-Home/100090963493728/` |
| Không phải Group | **PASS** | `is_group=false`; đường dẫn không có `/groups/` |
| Fanpage thay vì profile | **PASS có giới hạn / chưa khóa loại node** | Giao diện `Quản lý trang` và registry `owner_page` là dấu hiệu mạnh; detector chỉ trả `page_or_profile`, nên phân loại first-party dứt khoát vẫn **NOT CHECKED** |
| Canonical Page URL và numeric Page ID | **NOT CHECKED** | URL/ID hiện chỉ là lead; chưa có canonical redirect/API/metadata first-party xác nhận |
| Quyền xem ngữ cảnh hiện tại | **PASS có giới hạn** | DOM đọc được và thấy 2 article; chưa chứng minh khả năng trích nội dung bài |
| Quyền owner/admin | **NOT CHECKED** | Registry khai `owner`; nhãn “Quản lý trang” là tín hiệu, không phải bằng chứng capability đầy đủ |
| Insights | **NOT CHECKED** | Không mở/đọc Insights |
| Publish | **NOT CHECKED** | Thấy composer trigger nhưng không bấm; sự hiện diện control không chứng minh publish thành công |
| Moderate/comment | **NOT CHECKED** | Không có comment input mở; không thử ghi |
| Inbox | **NOT CHECKED** | Không ở Business Suite, không có inbox input; registry URL không chứng minh quyền |
| Bài viết đã trích xuất | **NOT CHECKED** | Preflight chỉ thấy `articles_on_screen=2`; chưa chạy bước đọc/cuộn trong artifact này |

## 3. Kết luận và bước kiểm tiếp

- **PASS tiền kiểm:** Bridge sống, Safe Mode bật, Anti-Ban không có lượt ghi, tab đang ở đúng URL/ID lead Fitness At Home, và ngữ cảnh không phải Group.
- **Không suy diễn:** chưa gọi ID lead là Page ID đã xác minh; chưa gọi `page_or_profile` là Fanpage dứt khoát; không suy 2 article thành 2 bài đọc được; không suy control/registry thành quyền publish, Insights, moderation hoặc Inbox.
- **Bước kiểm tiếp an toàn:** đội đọc chạy `fb_ext_read_page` tối đa 20 trên đúng URL và cơ chế cuộn humanReadScroll; lưu kết quả/log từng lần. Nếu vẫn 0 bài trong khi DOM còn article, ghi blocker tại tầng extractor/selector hoặc ngữ cảnh “Quản lý trang”, không kết luận kênh trống.
- **Trạng thái artifact:** **XONG / CHỜ QA ĐỘC LẬP / CHỈ ĐỌC**. Không có side effect Facebook hoặc thay đổi cấu hình.
