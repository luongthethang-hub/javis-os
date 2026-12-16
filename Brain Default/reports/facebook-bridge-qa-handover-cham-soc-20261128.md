# Bàn giao QA độc lập Facebook Bridge — Chăm sóc Facebook

Trace: `facebook-bridge-reload-loop-fix-20261128`. **Kết luận: CHƯA ĐẠT nghiệm thu, chưa bàn giao vận hành như bản sửa ổn định.** Có mã sửa và một số kiểm thử pass, nhưng kiểm thử âm guard thất bại, xử lý zero-result chưa chứng minh fail-closed, và không có live corpus pass. Không kết luận Fanpage trống hoặc có nội dung publish-ready.

## Phạm vi file và phiên bản

Thư mục Extension: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`. Theo báo cáo patch và đối chiếu backup, `background.js` và `content.js` đã thay đổi; `tests\navigation-guard.test.cjs` là test mới. Có backup `tests\read-page-regression.test.cjs.bak.20261128-045754`; xem báo cáo patch để biết phạm vi, không khẳng định file test cũ có diff khi chưa đối chiếu. Plugin `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge\plugin.py` theo báo cáo patch không sửa. Surface gate, diagnostics, scroll proof đã có trước lượt patch; không nhận là tính năng mới.

SHA-256 file trên đĩa lúc QA chạy lại:
```
9CB394C54EF2D1CE2C3271CAC71E294BE3D74C380D7402902A656E0DC3FDA8F9  background.js
D00B6491ED95C5E8669B431090B57AE0A60DCA513105B864907DBB2C4A2F6D4F  content.js
3384B2EC63645B0F342B920852A4A6C1CC10F10E0CABEE3D3BDA9BF8AC866B5F  background.js.bak.20261128-045754
9D6BD95395B80BD58A96A0E7F5D1A39BDBD392A334CE045F6F8701F96536983B  content.js.bak.20261128-045754
DE01AFF7694C29D948137EF4E2E05B05EF256ED3CCF243ADA273E5C4CB611470  manifest.json
```
Không có baseline manifest độc lập, vì vậy hash hiện tại không chứng minh quyền chưa từng mở rộng. `git -C <extension> status --short` báo `fatal: not a git repository`; rollback dựa trên backup, không dựa trên commit. Hash trên đĩa không chứng minh Chrome đã nạp đúng phiên bản.

## Lệnh tái lập automated (PowerShell; giả lập, không tác động Facebook)

```
Set-Location 'D:\AI AGENT\Extension Chrome\Javis-FB-Bridge'
node --check background.js
node --check content.js
node --test tests\navigation-guard.test.cjs tests\read-page-regression.test.cjs
Set-Location 'C:\Users\Admin\JavisOS\brains\Brain Default'
node reports\facebook-bridge-independent-regression-20261128.cjs
node reports\facebook-bridge-guard-alternating-negative-20261128.cjs
```

E1 chạy lại: hai syntax check exit 0; node test exit 0, `tests 2 / pass 2 / fail 0`, gồm `RESULT 6/6 PASS` và `PASS repeated redirect capped, guard unavailable fails closed, Safe Mode preserved`. Fixture độc lập exit 0, `RESULT independent 3/3 PASS`, có hai bài giả `posts_count:2, accepted_count:2`; zero-result trả `ok:true, error_code:EXTRACTION_EMPTY`; scroll giả không dịch trả `SCROLL_NO_DELTA` cùng `scroll_proof` delta 0. Pass của fixture zero-result chỉ xác nhận hành vi quan sát, không phải xác nhận rejection fail-closed.

E1 kiểm thử âm cuối **exit 1**:
```
E1 alternating URLs: {"first":{"ok":true},"second":{"ok":true},"updates":3}
AssertionError: actual undefined; expected 'RELOAD_GUARD_TRIGGERED'
```
Chuỗi giả A→B→A gây ba lần điều hướng; guard chưa chứng minh chặn vòng luân phiên hoặc race đồng thời. Đây không chứng minh Facebook thực sự lặp trong browser. Output và ngữ cảnh đầy đủ: `reports/facebook-bridge-independent-qa-20261128.md`.

## Live corpus và an toàn

Bằng chứng live đọc duy nhất và MCP calls tái lập nằm tại `reports/facebook-bridge-live-readonly-e1-20261128.md`. Trên URL Trang yêu cầu ID `100090963493728`, E1 trả `WRONG_SURFACE_MANAGEMENT_SHELL`, `identity_verified:false`, `articles_seen:2`, `accepted_count:0`, `posts_count:0`, `reload_count:0`, `scroll_proof:[]`. Hai article bị loại do shell; không có bài thật được xác minh. Một lần gọi và `reload_count:0` không loại trừ vòng reload ngoài khoảng quan sát; không có bằng chứng cuộn feed hoặc phiên bản extension nạp trong Chrome. Đây là **live blocker, không phải live pass**.

Status mới nhất trong lượt QA: connected=true, paused=false, safe_mode=true, pending=0, writes_last_hour=0/12. Không đăng, bình luận, gửi inbox, đổi tài khoản, reload extension hoặc cuộn Facebook thật trong lượt này. Fixture Safe Mode chỉ kiểm tra strip `send`/`auto_publish` ở read_page; chưa kiểm toàn bộ đường ghi, quota/cooldown hay quyền extension so với baseline. Cũng chưa có contract test qua plugin và consumer; `ok:true` đồng thời `EXTRACTION_EMPTY` có thể khiến consumer coi nhầm là thành công. Không khẳng định anti-ban, tương thích ngược hay absence of uncontrolled scrolling đã được chứng minh toàn diện.

## Hướng dẫn an toàn cho Chăm sóc Facebook

- Giữ Safe Mode và hạn mức hiện hành; không thực hiện đăng, bình luận, gửi inbox, đổi tài khoản hoặc thao tác vượt quyền trong quy trình kiểm này.
- Không dùng kết quả shell/zero post để kết luận Trang rỗng, không tự tạo nội dung dựa trên fixture. Dừng khi nhận `WRONG_SURFACE_MANAGEMENT_SHELL`, `EXTRACTION_EMPTY`, `RELOAD_GUARD_TRIGGERED`, lỗi identity, hoặc cuộn không có delta; chuyển lại kỹ thuật kèm E1 và thời gian.
- Chỉ thử live read-only sau khi kỹ thuật sửa và xác minh regression, xác định đúng bản Extension đang nạp và quy trình nạp; kiểm danh tính Trang bằng evidence thực tế. Một lần đọc có thể điều hướng tab, không phải thao tác thụ động; không thử lặp liên tục. `scroll_proof` phải có delta/bối cảnh thực khi kiểm feed, không tự suy diễn từ mảng rỗng.

## Rollback chính xác (chỉ thực hiện khi có quyết định vận hành)

Dừng/tạm dừng Bridge và giữ bản hiện tại trước khi ghi đè; PowerShell:
```
$p = 'D:\AI AGENT\Extension Chrome\Javis-FB-Bridge'
Copy-Item "$p\background.js.bak.20261128-045754" "$p\background.js" -Force
Copy-Item "$p\content.js.bak.20261128-045754" "$p\content.js" -Force
Get-FileHash "$p\background.js", "$p\content.js" -Algorithm SHA256
```
So hash với hai backup ở trên, sau đó nạp lại extension theo quy trình vận hành và kiểm tra kết nối/Safe Mode. Hai test fixture có thể giữ lại; không tự xoá. Plugin không cần hoàn tác theo báo cáo patch. Backup là trạng thái trước lượt patch, không bảo đảm bản đó sửa được lỗi; rollback chưa được thực hiện trong QA.

## Cần đóng trước nghiệm thu

Sửa và test guard tổng quát giới hạn luân phiên/concurrency, làm rõ và test consumer xử lý zero-result fail-closed mà vẫn kiểm tra contract tương thích; đối chiếu baseline manifest, test độc lập Safe Mode và giới hạn anti-ban/đường ghi không phát hành thật. Sau đó chứng minh bản nạp bằng đối chiếu phiên bản, chạy live read-only đúng Trang với E1 identity và bài thật, kiểm bounded scrolling và reload trong phạm vi quan sát; nếu không đạt ghi blocker thay vì tuyên bố hoàn tất.
