# QA độc lập Bridge — 28/11/2026
Trace: facebook-bridge-reload-loop-fix-20261128. Kết luận: **CHƯA NGHIỆM THU**. Fixture thông thường pass nhưng guard không chặn chuỗi URL luân phiên; zero-result vẫn trả `ok:true`; chưa chứng minh tương thích ngược, anti-ban đầy đủ hoặc live bản vá. Không suy Page rỗng.

## Lệnh lặp lại (PowerShell)
```
Set-Location 'D:\AI AGENT\Extension Chrome\Javis-FB-Bridge'
node --check background.js
node --check content.js
node --test tests\navigation-guard.test.cjs tests\read-page-regression.test.cjs
Set-Location 'C:\Users\Admin\JavisOS\brains\Brain Default'
node reports\facebook-bridge-independent-regression-20261128.cjs
node reports\facebook-bridge-guard-alternating-negative-20261128.cjs
```
Test thứ tư cố ý đòi guard chặn A→B→A; hiện exit 1, không phải pass. Hai file fixture độc lập tham chiếu đường dẫn nguồn tuyệt đối; VM giả DOM/Chrome, không tương tác Facebook. Hai lệnh check không in output khi thành công.

## Output nguyên bản, test hiện hữu
```
PASS repeated redirect capped, guard unavailable fails closed, Safe Mode preserved
✔ tests\navigation-guard.test.cjs (56.0947ms)
PASS management-shell gate + explicit rejected_reason
PASS reload guard stops before collection/scroll
PASS scroll telemetry rejects zero delta
PASS accepted article accounting + verified owner identity
PASS owner Page ID mismatch fails closed before scroll
PASS scroll second pass preserves first-pass accounting
RESULT 6/6 PASS
✔ tests\read-page-regression.test.cjs (69.026ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 89.6911
```

## Output nguyên bản E1 fixture bổ sung
```
E1 two articles: {"ok":true,"posts_count":2,"accepted_count":2,"posts":[{"index":1,"author":"","author_url":"","text":"First workout sample","link":"https://www.facebook.com/x/posts/1","engagement":"","engagement_score":0},{"index":2,"author":"","author_url":"","text":"Second workout sample","link":"https://www.facebook.com/story.php?story_fbid=222&id=100090963493728","engagement":"","engagement_score":0}]}
E1 zero-result: {"ok":true,"error_code":"EXTRACTION_EMPTY","rejected":["NO_MESSAGE_SELECTOR","NO_MESSAGE_SELECTOR"]}
E1 bounded scroll: {"error_code":"SCROLL_NO_DELTA","posts_count":1,"scroll_proof":[{"container":"document","scroll_top_before":0,"scroll_top_after":0,"scroll_delta":0,"height_before":3000,"height_after":3000,"requested_delta":640,"started_at":"2026-11-27T22:00:09.875Z","ended_at":"2026-11-27T22:00:09.876Z","scrolled":false,"stop_reason":"SCROLL_NO_DELTA"}]}
RESULT independent 3/3 PASS
```
`ok:true` cùng `EXTRACTION_EMPTY` là phát hiện, không chứng minh từ chối zero-result ở tầng consumer; test kiểm tra hành vi hiện tại chứ không công nhận yêu cầu fail-closed.

## Output nguyên bản E1 kiểm thử âm guard
```
E1 alternating URLs: {"first":{"ok":true},"second":{"ok":true},"updates":3}
AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
+ actual - expected

+ undefined
- 'RELOAD_GUARD_TRIGGERED'

    at C:\Users\Admin\JavisOS\brains\Brain Default\reports\facebook-bridge-guard-alternating-negative-20261128.cjs:21:116 {
  generatedMessage: true,
  code: 'ERR_ASSERTION',
  actual: undefined,
  expected: 'RELOAD_GUARD_TRIGGERED',
  operator: 'strictEqual',
  diff: 'simple'
}
```
Trong fixture, storage chỉ giữ fingerprint gần nhất, A→B→A điều hướng ba lần. Không phải bằng chứng browser đang tự lặp; đây là phản ví dụ chặn tổng quát. Test cùng URL pass không chứng minh chặn URL luân phiên hoặc race đồng thời, hay Facebook tự reload.

## Đối chiếu an toàn và tương thích
- So sánh background/content với `.bak.20261128-045754`: guard session 60 giây fail-closed khi thiếu session, giữ `story_fbid`, giữ posts khi scroll không dịch; không thấy sửa logic Safe Mode trong diff. Không thấy chỉnh manifest trong báo cáo patch; không có baseline manifest độc lập nên không chứng minh không mở rộng quyền trước đó.
- Test background giả chỉ chứng minh strip `send`, `auto_publish` trong read_page và guard cùng URL. Chưa bao phủ mọi đường đăng/bình luận/inbox; không khẳng định toàn bộ đường ghi an toàn. Plugin đọc thấy cap 12/giờ, cooldown 15 giây; chưa chạy test quota độc lập. Snapshot status: connected=true, safe_mode=true, pending=0, writes=0/12. Không thực hiện đăng, bình luận, gửi inbox, chuyển tài khoản, hay cuộn thật.
- Các trường cũ `posts`, `posts_count`, `ok` vẫn có trên đường đọc thông thường; lỗi mới và `ok:false` có thể ảnh hưởng consumer. Chưa có contract test end-to-end qua plugin và consumer, không khẳng định tương thích ngược.
- Chưa live E1: extension kết nối nhưng chưa xác minh Chrome nạp bản patch; không phát lệnh Facebook ở lượt QA này. Bằng chứng fixture không chứng minh bài thật hoặc sửa lỗi live.

## Hoàn tác
Backup từ lượt patch: sao chép `background.js.bak.20261128-045754` và `content.js.bak.20261128-045754` đè tương ứng khi Bridge đã dừng, rồi reload extension theo quy trình và xác nhận Safe Mode. Plugin không sửa ở lượt patch; các file fixture trong vault có thể giữ riêng. Không tự reload extension trong QA.
