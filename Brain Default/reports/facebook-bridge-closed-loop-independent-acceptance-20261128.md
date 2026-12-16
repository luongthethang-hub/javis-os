# Biên bản nghiệm thu độc lập Facebook Bridge

- Trace ID: `facebook-bridge-closed-loop-20261128`
- Task QA: `t_f01267e29587`
- Reviewer: Kỹ sư QA & An toàn Extension, độc lập với tác giả mã
- Tác giả và write owner: worker kỹ thuật `t_ea0076e8f104`
- Thời điểm kiểm: 2026-11-28 04:29-04:36 UTC+7
- Trạng thái cuối: **CHƯA ĐỦ BẰNG CHỨNG**
- Chu kỳ remediation do QA yêu cầu: 0/2

## 1. Phiên bản được nghiệm thu

Nguồn live được xác định tại `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`. Thư mục không có `.git`, nên phiên bản được khóa bằng hash:

- `content.js`: SHA-256 `9D6BD95395B80BD58A96A0E7F5D1A39BDBD392A334CE045F6F8701F96536983B`
- `tests/read-page-regression.test.cjs`: SHA-256 `04CBC21442E3A17C8801D036D7A1E77C2935998E07F374F6A509CE3323221F1B`
- Extension manifest: v1.2.0
- Plugin live: `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge`, v1.3.0

Các file thay đổi thực tế đã kiểm:

1. `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js`
2. `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs`

Diff độc lập giữa backup 04:23 và bản live cho `content.js`: 45 dòng thêm, 11 dòng bỏ. Không có thay đổi trong `manifest.json`, `background.js`, plugin server, write actions, quyền Extension hoặc logic đổi tài khoản.

## 2. E1 kiểm thử độc lập

Lệnh lặp lại được:

```powershell
node --check "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js"
node "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs"
python -m py_compile "C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge\plugin.py"
```

Kết quả độc lập:

```text
node --check: exit 0
python -m py_compile: exit 0
PASS management-shell gate + explicit rejected_reason
PASS reload guard stops before collection/scroll
PASS scroll telemetry rejects zero delta
PASS accepted article accounting + verified owner identity
PASS owner Page ID mismatch fails closed before scroll
PASS scroll second pass preserves first-pass accounting
RESULT 6/6 PASS
```

Kiểm tra hash và backup:

```powershell
Get-FileHash "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js" -Algorithm SHA256
Get-FileHash "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs" -Algorithm SHA256
Get-Item "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js.bak.20261128-0423","D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs.bak.20261128-0423"
```

Hai backup tồn tại. Hash live khớp báo cáo kỹ thuật.

## 3. Kiểm Safe Mode, Anti-Ban và no-write

Preflight trước và sau inspect đều cho kết quả:

```json
{
  "connected": true,
  "paused": false,
  "safe_mode": true,
  "active_fb_url": "https://www.facebook.com/",
  "pending_commands": 0,
  "writes_last_hour": 0,
  "max_writes_per_hour": 12
}
```

Inspect DOM duy nhất, chỉ đọc:

```json
{
  "url": "https://www.facebook.com/",
  "channel_type_detected": "feed_or_reels",
  "page_name": "Trang chủ",
  "is_group": false,
  "acting_as_personal_warning": false,
  "articles_on_screen": 2
}
```

Kết luận an toàn:

- Safe Mode bật, Bridge không paused, không có command treo.
- Trước và sau kiểm đều `writes_last_hour=0`; không post, comment, Inbox hoặc điền nháp.
- Không gọi account switch, không bypass security, không mở rộng permission.
- Manifest vẫn chỉ có `tabs`, `scripting`, `storage`, `alarms` và các host Facebook/Javis cũ.
- Regression chứng minh reload guard dừng trước collection/scroll và identity mismatch dừng trước scroll.
- Không có cuộn live, retry hoặc reload tab trong lượt QA này.

## 4. Bounded read-only Page validation

**Không thực hiện `fb_ext_read_page`.** Điều kiện bắt buộc không đúng: tab đang hoạt động là `https://www.facebook.com/`, `page_name=Trang chủ`, không phải owner Page ID `100090963493728`.

- `rejected_reason`: `ACTIVE_TAB_NOT_VERIFIED_OWNER_PAGE_100090963493728`
- DOM quan sát có 2 `article`, nhưng chưa chạy parser Page.
- Không suy diễn 2 DOM article là bài của Page.
- Không suy diễn Page rỗng hoặc có 0 bài.
- Không tự mở URL, reload Extension hoặc retry vì việc đó vượt cổng prerequisite của lượt nghiệm thu headless này.

## 5. Phán quyết từng tiêu chí bắt buộc

| Tiêu chí | Phán quyết | Bằng chứng |
|---|---|---|
| Reviewer độc lập với code author; phiên bản rõ ràng | **ĐẠT** | Reviewer `t_f01267e29587`; author `t_ea0076e8f104`; hai SHA-256 khóa bản |
| Kiểm file đổi và chạy lại regression có E1 | **ĐẠT** | Diff backup/live; syntax exit 0; regression 6/6; plugin compile exit 0 |
| Safe Mode và Anti-Ban | **ĐẠT** | `safe_mode=true`, `paused=false`, guard test PASS, cooldown/12 writes mỗi giờ giữ nguyên |
| Identity fail-closed | **ĐẠT** | Sai Page ID trả `SURFACE_IDENTITY_MISMATCH/PAGE_ID_MISMATCH` trước scroll |
| Không ghi, không đổi tài khoản, không mở rộng quyền | **ĐẠT** | writes 0 trước/sau; diff không chạm write actions, manifest, background hoặc plugin |
| Không infinite reload, không uncontrolled scrolling | **ĐẠT ở mức deterministic** | Reload guard và zero-delta test PASS; không có live reload/scroll trong QA |
| Bounded read-only Page validation đúng owner Page | **CHƯA ĐỦ BẰNG CHỨNG** | Prerequisite sai; exact rejected_reason ở mục 4; không gọi read |
| Phân biệt DOM article và parsed post | **ĐẠT** | Ghi riêng 2 DOM article; không có parsed Page post; không kết luận Page rỗng |
| Rollback lặp lại được | **ĐẠT** | Hai backup 04:23 tồn tại; lệnh ở mục 6 |

Vì còn một tiêu chí **CHƯA ĐỦ BẰNG CHỨNG**, toàn gói không được nâng lên ĐẠT.

## 6. Rollback

```powershell
Copy-Item -Force "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js.bak.20261128-0423" "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js"
Copy-Item -Force "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs.bak.20261128-0423" "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs"
node --check "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js"
node "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs"
```

Sau apply hoặc rollback, người vận hành reload Extension đúng một lần trong `chrome://extensions`. Không reload tab Facebook tự động.

## 7. Bàn giao vận hành cho đội Facebook Care

**Next owner duy nhất:** Trưởng nhóm Chăm sóc Facebook.

1. Xác nhận Extension đã được reload đúng một lần và mở công khai Page `Fitness At Home`, ID `100090963493728`, trên tab chủ động.
2. Chạy preflight: `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0`.
3. Inspect phải xác nhận heading `Fitness At Home`, không phải Group, không phải management shell và URL/canonical chứa ID đích.
4. Chỉ khi đủ mục 1-3, chạy đúng một `fb_ext_read_page` read-only; không retry.
5. Ghi riêng `articles_seen` và `posts_count`. Nếu 0 parsed post, báo `error_code`, `stop_reason`, từng `rejected_reason`; không gọi Page rỗng.
6. Hậu kiểm phải giữ `pending_commands=0`, `writes_last_hour=0`; không post, comment, Inbox, account switch hoặc security bypass.
7. Nếu live read lỗi, dừng và chuyển nguyên JSON cho QA. Đây là remediation cycle 1/2, không tự lặp.

## 8. Blocker chính xác

Bản mã và regression đã đạt. Blocker duy nhất để nghiệm thu toàn phần là Extension chưa được chứng minh đã nạp bản hash mới trên một tab công khai đúng owner Page ID `100090963493728`; tab hiện tại là Facebook Trang chủ. Việc còn lại cần thao tác Chrome của người vận hành theo mục 7.
