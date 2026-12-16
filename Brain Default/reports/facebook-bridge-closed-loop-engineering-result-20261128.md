# Kết quả kỹ thuật Facebook Bridge closed loop

- Trace ID: `facebook-bridge-closed-loop-20261128`
- Task ID: `t_ea0076e8f104`
- Write owner duy nhất: worker `t_ea0076e8f104`
- Kết quả: đạt deterministic QA 6/6 sau khi sửa đúng hai lỗi nghiệm thu. Không gọi Facebook và không thực hiện thao tác ghi/live retest.

## 1. E1 nguồn live và quyền ghi

- Extension live: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`.
- `manifest.json` v1.2.0 nạp `content.js` tại `document_idle` trên Facebook/Business Facebook.
- Plugin live: `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge`, `plugin.yaml` v1.3.0, `enabled: true`, `min_mode: safe`.
- Tiến trình Javis Core thực tế chạy `C:\Users\Admin\JavisOS\server\main.py`.
- Plugin chuyển payload/result `read_page` giữa Core và Extension. Bản sửa chỉ cần chạm Extension và fixture.
- Task Capsule ban đầu: `reports/task-capsule-facebook-bridge-closed-loop-20261128.md`.
- Checkpoint trước lượt sửa QA: `reports/task-capsule-facebook-bridge-qa-remediation-20261128.md`.
- Extension không có `.git`; rollback bằng backup checksum cố định.

## 2. E1 lỗi gốc và lỗi nghiệm thu

Nguồn lịch sử `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md` ghi nhận URL chứa ID `100090963493728`, shell `Quản lý trang`, hai article nhưng hai lượt read trả 0, cùng quan sát reload lặp.

QA trước chấm chưa đạt vì:

1. Surface gate chỉ nhận diện loại bề mặt, chưa xác minh heading và canonical Page ID đúng `Fitness At Home` / `100090963493728`.
2. Sau scroll, `article_diagnostics` bị thay bằng second pass, làm mất accounting lượt đầu.

Hai lỗi đã được khóa bằng test deterministic từng fail theo hành vi cũ và nay PASS.

## 3. File đã đổi

### Nguồn live

`D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js`

- Hash trước lượt QA: `E3CA89594FF6961D87A1AA35655083B2F7A432F556812241885E58011BCFE591`.
- Hash sau: `9D6BD95395B80BD58A96A0E7F5D1A39BDBD392A334CE045F6F8701F96536983B`.
- Diff lượt QA: 45 dòng thêm, 11 dòng bỏ.
- Điểm chính: `expectedPageIdentity` dòng 212; identity proof dòng 257-276; `scan_pass` dòng 320; fail-closed mismatch dòng 442-443; cộng dồn diagnostics dòng 452.

### Regression test

`D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs`

- Hash trước: `AD2A2B067DB58E4E68EBB110F6399640A8D2C932208121FEA5F4C620213250BD`.
- Hash sau: `04CBC21442E3A17C8801D036D7A1E77C2935998E07F374F6A509CE3323221F1B`.
- Diff lượt QA: 38 dòng thêm, 5 dòng bỏ.
- Unified diff kiểm chứng: `reports/facebook-bridge-qa-remediation-20261128.diff`.

## 4. Hành vi sửa tối thiểu

- Tách expected Page ID và tên từ URL yêu cầu.
- Xác minh ID bằng canonical URL nếu có, nếu không mới dùng location URL.
- Xác minh identity bằng heading đã normalize.
- Sai ID/tên trả `SURFACE_IDENTITY_MISMATCH` với `PAGE_ID_MISMATCH` hoặc `IDENTITY_HEADING_MISMATCH`, dừng trước scroll.
- Management shell vẫn fail closed bằng `WRONG_SURFACE_MANAGEMENT_SHELL`.
- Mỗi scan gắn `scan_pass`; second pass được nối vào diagnostics lượt đầu, không thay thế.
- Accounting toàn lệnh luôn thỏa `articles_seen = accepted_count + rejected_count`.
- Giữ reload guard, scroll proof, `rejected_reason`, Safe Mode và Anti-Ban hiện có.
- Không sửa `background.js`, write action, write ledger, cooldown, account switching hoặc Meta controls.

## 5. Lệnh test và output

```powershell
node --check "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js"
node "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs"
python -m py_compile "C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge\plugin.py"
```

Exit chính xác:

```text
node_check=0
regression=0
plugin_py_compile=0
```

Output regression:

```text
PASS management-shell gate + explicit rejected_reason
PASS reload guard stops before collection/scroll
PASS scroll telemetry rejects zero delta
PASS accepted article accounting + verified owner identity
PASS owner Page ID mismatch fails closed before scroll
PASS scroll second pass preserves first-pass accounting
RESULT 6/6 PASS
```

## 6. Rollback

Backup ngay trước lượt QA:

- `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js.bak.20261128-0423`
- `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs.bak.20261128-0423`

```powershell
Copy-Item -Force "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js.bak.20261128-0423" "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js"
Copy-Item -Force "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs.bak.20261128-0423" "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs"
node --check "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js"
node "D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs"
```

Sau áp dụng hoặc rollback, QA reload Extension đúng một lần trong `chrome://extensions`. Không tự reload tab Facebook.

## 7. Rủi ro còn lại

- Chưa reload Extension, nên Chrome hiện tại có thể còn content script cũ.
- Test local chứng minh guard và accounting, không chứng minh nội dung Fanpage thật.
- Identity name dựa trên heading và slug URL. Facebook đổi heading/URL sẽ fail closed, không đọc nhầm.
- Navigation telemetry vẫn chỉ thấy document hiện tại, chưa có chuỗi event xuyên document.

## 8. Gói handoff QA độc lập

1. Xác minh hai hash sau sửa và unified diff trong brain.
2. Chạy lại ba lệnh test, yêu cầu 6/6 PASS và exit 0.
3. Kiểm diff không chạm write actions, Safe Mode, Anti-Ban, account switching hoặc Meta controls.
4. Reload Extension đúng một lần.
5. Preflight read-only: connected, paused=false, safe_mode=true, pending=0, writes=0.
6. Chạy đúng một `fb_ext_read_page` cho URL có ID `100090963493728`; không retry.
7. Management shell phải dừng với `WRONG_SURFACE_MANAGEMENT_SHELL`; sai ID/tên phải dừng với `SURFACE_IDENTITY_MISMATCH`; cả hai không scroll.
8. Timeline hợp lệ phải có `identity_verified=true`, scroll proof và accounting toàn bộ scan pass.
9. Hậu kiểm pending=0, writes=0; không post/comment/Inbox/account switch.

## 9. Giới hạn thao tác

Không thực hiện post, comment, Inbox, account switch, live read, reload Facebook hoặc bypass Meta controls. Không có claim về corpus hay nội dung thật của Fanpage.
