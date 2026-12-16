# Xác minh kênh và Evidence Ledger — Fitness At Home

- **Phiên bản:** v1.0 — phiên làm việc hiện tại
- **Mã bước:** `FB-FAH-CHANNEL-VERIFY-V1`
- **Phạm vi:** chỉ đọc; xác minh loại node, URL/ID và tư cách truy cập bằng nguồn trực tiếp hiện có.
- **Không thực hiện:** đăng, gửi, lên lịch, thử quyền ghi, chọn tab ngầm, sửa Bridge/cấu hình hoặc ghi Sổ Danh Bạ.
- **Loại trừ tuyệt đối:** Group **PHỔ CẬP AI** không thuộc phạm vi và không được dùng làm bằng chứng/benchmark cho Fitness At Home.
- **Phương pháp:** meta-cognition-channel-ops — đọc trạng thái → đọc Sổ kênh/nguồn được cấp → đối chiếu URL tường minh → soi DOM không bấm → tách xác minh, mới thấy, thiếu nguồn và lỗi công cụ.

## 1. Kết luận ngắn

1. URL trực tiếp đang hoạt động là `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`; link numeric trực tiếp `https://www.facebook.com/100090963493728` cũng được DOM trả về. **ID lead: `100090963493728`**.
2. Bridge nhận diện node là `page_or_profile`, `is_group=false`; giao diện trả nhãn **“Quản lý trang”**, có công cụ lập kế hoạch, kiếm tiền, Meta Business Suite và post composer. Các dấu hiệu trực tiếp này **ủng hộ mạnh đây là Facebook Page có ngữ cảnh quản lý**, không phải Group.
3. Tuy nhiên extractor không tách dứt khoát `Page` khỏi `profile`, còn Graph API chưa nối Fanpage. Vì vậy tiêu chí kỹ thuật **“đúng Page, không phải profile” chỉ PASS CÓ GIỚI HẠN**, chưa nâng thành PASS đầy đủ.
4. Sổ kênh ghi `owner_page`/`owner` và Inbox `asset_id=118197257880664`, nhưng đây là cấu hình nội bộ, không tự chứng minh capability. Quyền xem ngữ cảnh quản lý có bằng chứng DOM; quyền **Insights / publish / moderate / inbox** đều **NOT CHECKED**.
5. `posts_count=0` không được diễn giải là Page trống: công cụ chỉ không bóc được bài trong lần đọc này, trong khi inspect controls thấy `articles_on_screen=2`.

## 2. Bản đồ kênh bàn giao

| Tên | Loại | URL / ID | Bằng chứng | Trạng thái | Bước kiểm tiếp |
|---|---|---|---|---|---|
| Fitness At Home | Facebook `page_or_profile`; **không phải Group**; dấu hiệu mạnh của Page quản lý | URL: `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`; ID lead: `100090963493728`; Business Inbox lead: `asset_id=118197257880664` | Bridge mở đúng URL; `is_group=false`; `page_name="Quản lý trang"`; có planner/monetization/Business Suite/composer; registry ghi `owner_page`, role `owner` | **PASS CÓ GIỚI HẠN** cho định danh/không phải Group; **NOT CHECKED** cho phân biệt Page-profile bằng API và từng capability | Nối đúng Page vào Graph hoặc mở Business Suite đúng `asset_id`, rồi đọc selected asset + task/capability; không thử ghi |

## 3. Evidence Ledger

| ID | Nguồn trực tiếp | Quan sát | Điều được chứng minh | Không được suy diễn | Mức / trạng thái |
|---|---|---|---|---|---|
| EV-01 | `fb_ext_status()` | `connected=true`, `paused=false`, `safe_mode=true`; active URL đúng Fitness At Home; `pending_commands=0`, `writes_last_hour=0` | Bridge sống, an toàn, không có ghi trong giờ; URL đích tường minh | Không chứng minh Page type hay quyền | E1 — **PASS** |
| EV-02 | `fb_ext_channel_registry(op=list)` | Một bản ghi `fitness-at-home`, `channel_type=owner_page`, `role=owner`, URL numeric nêu trên, Inbox `asset_id=118197257880664` | Có ánh xạ sổ kênh hiện hữu | Registry là cấu hình/lời khai, không phải bằng chứng first-party cho quyền | E1 — **THAM CHIẾU** |
| EV-03 | `fb_ext_inspect_controls(url=...)` | `channel_type_detected=page_or_profile`, `page_name="Quản lý trang"`, `is_group=false`, không cảnh báo tư cách cá nhân, có composer, 2 article trên màn hình | URL không phải Group; có ngữ cảnh quản lý và khả năng thấy composer | Không tách dứt khoát Page/profile; không chứng minh publish thật, Insights, moderate hay inbox | E1 — **PASS CÓ GIỚI HẠN** |
| EV-04 | `fb_ext_discover_pages(auto_open_directory=false)` | Không điều hướng; active tab đúng URL. DOM trả các công cụ planner, monetization, Meta Business Suite và link `https://www.facebook.com/100090963493728`; registry đi kèm | Củng cố numeric ID/URL và ngữ cảnh chuyên nghiệp/quản lý | `pages_count=7` là số link/công cụ extractor thấy, không phải 7 Page; không chứng minh capability | E1 — **PASS CÓ GIỚI HẠN** |
| EV-05 | `fb_ext_read_page(url=..., limit=5)` | `channel_type_detected=page_or_profile`, `page_name="Quản lý trang"`, `posts_count=0` | Công cụ đọc được đúng URL/ngữ cảnh | Không suy `0` là không có bài; không đủ xác minh loại node | E1 — **KHÔNG KẾT LUẬN NỘI DUNG** |
| EV-06 | `fb_pages_list()` | Lỗi xác định: “Chưa nối Fanpage nào” | Nguồn Graph hiện chưa được cấp/nối Page | Không có nghĩa người dùng không quản lý Page; không phải danh sách 0 Page | E1 — **THIẾU NGUỒN / NOT CHECKED** |
| EV-07 | `javis_web_fetch` trên URL numeric và `/people/...` | Cả hai trả HTTP/tool error 400 | Tuyến web fetch không dùng được cho Facebook URL này | Không phải bằng chứng Page không tồn tại hay bị hạn chế | E1 — **LỖI CÔNG CỤ** |

## 4. Ma trận định danh và quyền

| Tiêu chí | Kết quả | Căn cứ |
|---|---|---|
| URL tường minh | **PASS** | EV-01, EV-03, EV-04 |
| Numeric ID `100090963493728` | **PASS CÓ GIỚI HẠN** | Có trong URL first-party và link numeric DOM; Graph chưa đối chiếu |
| Không phải Group | **PASS** | `is_group=false`, URL không có `/groups/` |
| Đúng Facebook Page, không phải profile | **PASS CÓ GIỚI HẠN / cần củng cố** | “Quản lý trang” + bộ công cụ chuyên nghiệp; extractor vẫn chỉ trả `page_or_profile` |
| Có phiên truy cập xem ngữ cảnh quản lý | **PASS CÓ GIỚI HẠN** | DOM quản lý và composer hiển thị; không cảnh báo personal context |
| Owner/admin theo nguồn first-party | **NOT CHECKED** | Registry ghi owner nhưng Graph/Business Suite task list chưa đối chiếu |
| Insights | **NOT CHECKED** | Chưa có Graph/Insights/export đúng asset |
| Publish | **NOT CHECKED** | Có composer không đồng nghĩa đã thử/đủ quyền đăng; cấm thử ghi |
| Moderate/comment | **NOT CHECKED** | Không có control/capability tương ứng |
| Inbox | **NOT CHECKED** | Chỉ có Inbox URL lead; chưa xác minh selected Page và quyền đọc |
| Bài viết thực tế / Page trống | **NOT CHECKED** | `posts_count=0` mâu thuẫn với `articles_on_screen=2`; không suy diễn |

## 5. Blocker và tiêu chí kiểm tiếp

- **Blocker chính:** Facebook Trang (Graph API) chưa nối Page; Bridge extractor chưa phân biệt Page với profile ở cấp node; chưa có selected asset/task/capability từ Business Suite.
- **Kiểm tiếp hợp lệ, chỉ đọc:** (1) nối/ủy quyền đúng Fitness At Home vào nguồn Graph; (2) đối chiếu `id`, `name`, `category` và Page tasks; hoặc (3) mở URL Business Suite đã biết rồi xác nhận selected asset `118197257880664` ánh xạ về Page ID nào và đọc capability riêng.
- Chỉ nâng cổng **Page** thành PASS đầy đủ khi nguồn first-party trả rõ node là Page và ánh xạ ID; chỉ nâng từng quyền khi có bằng chứng riêng cho đúng asset.
- Không dùng tên, registry, composer hay `0 bài` để suy rộng thành ownership, quyền xuất bản hoặc kênh trống.

## 6. Phán quyết artifact

- **PASS:** URL tường minh; ID lead nhất quán; không phải Group; Bridge sống/Safe Mode; hồ sơ phân loại đúng bằng chứng và giới hạn.
- **PASS CÓ GIỚI HẠN:** dấu hiệu Page/ngữ cảnh quản lý và quyền xem.
- **NOT CHECKED:** xác nhận Page-vs-profile bằng Graph/Business Suite, owner/admin first-party, Insights, publish, moderate, inbox và nội dung thực tế.
- **Trạng thái:** **XONG ARTIFACT V1 — CHỜ QA ĐỘC LẬP — NOT PUBLISH-READY**.
- **Side effect:** không đăng/gửi/lên lịch, không thử quyền ghi, không sửa Sổ/Bridge/cấu hình.
