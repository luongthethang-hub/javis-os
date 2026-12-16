# Patch DOM/navigation — 28/11/2026

Trace: facebook-bridge-reload-loop-fix-20261128. Không thực hiện thao tác Facebook trực tiếp ở bước này.

## Nguồn và backup

Terminal của phiên này thực tế truy cập được hai đường dẫn Windows, khác kết luận blocker cũ. Extension đã có sẵn surface gate, article diagnostics/rejected_reason, scroll proof, và guard dựa PerformanceNavigationTiming từ trước lượt này; không nhận các chức năng đó là code mới của lượt này. Backup ngay trước sửa, hậu tố `.bak.20261128-045754`: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\background.js`, `content.js`, `tests\read-page-regression.test.cjs`. Plugin `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge\plugin.py` được kiểm tra, không chỉnh sửa; result `_dispatch` được trả thẳng.

## Diff của lượt này

- `background.js`: trước `tabs.update` cho `read_page`, lưu cặp tab/URL và thời gian trong `chrome.storage.session`; nếu cùng cặp trong 60 giây, từ chối `RELOAD_GUARD_TRIGGERED` / `REPEATED_READ_NAVIGATION`, không điều hướng; storage session không khả dụng thì fail closed `NAVIGATION_GUARD_UNAVAILABLE`. Guard tập trung trường hợp vòng lặp qua nhiều lệnh sau redirect, không khẳng định chặn Facebook tự reload. Cửa sổ hạn chế 60 giây, không phải chặn vô thời hạn.
- `content.js`: giữ query `story_fbid` trong permalink; khi scroll không di chuyển, vẫn trả posts đã thu được trước lỗi thay vì mâu thuẫn accepted_count và posts rỗng. Không đổi logic Safe Mode/anti-ban.
- `tests\navigation-guard.test.cjs`: fixture nền giả lập redirect, xác nhận tối đa một tabs.update cho hai lệnh trong cửa sổ, storage thiếu fail closed, Safe Mode vẫn strip send/auto_publish. Test không gửi Facebook.

## Test đã chạy

`node --check background.js`, `node --check content.js`: thành công. `node --test tests\navigation-guard.test.cjs tests\read-page-regression.test.cjs`: 2 test file pass; fixture cũ in 6/6 pass gồm shell, reload performance, scroll không dịch, accepted article, sai Page ID, hai lượt quét; fixture mới pass guard và Safe Mode. Lệnh diff `git diff --no-index` trả exit 1 bình thường vì có khác biệt.

## Hoàn tác

Đóng/tạm dừng Bridge theo quy trình vận hành, sau đó sao chép từng file `.bak.20261128-045754` đè file gốc `background.js`, `content.js`; test mới `tests\navigation-guard.test.cjs` có thể bỏ khi hoàn tác nếu được phép. Reload extension theo quy trình và xác nhận Safe Mode. Không cần restore plugin vì không sửa.

## Còn lại/rủi ro

Chưa live-check, chưa độc lập QA. Chrome đang nạp extension cũ cho tới khi reload theo quy trình; không kết luận production đã chạy bản mới. Test hiện hữu chưa chứng minh trích xuất hai bài thật, không chứng minh Facebook không tự reload, không xác minh DOM live, không chứng minh Page rỗng. Guard session chỉ giới hạn mỗi cặp tab/URL trong 60 giây, chưa là cơ chế global chống luân phiên nhiều URL; canonical/identity và shell detection phụ thuộc DOM Facebook. Performance navigation reload cũ chặn cả lần reload người dùng chủ động. Cần QA độc lập và live read-only riêng trước bàn giao.
