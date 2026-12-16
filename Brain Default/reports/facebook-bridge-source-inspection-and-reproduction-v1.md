# Kiểm tra nguồn và tái hiện trước sửa — Facebook Bridge reload loop

- Trace: `facebook-bridge-reload-loop-fix-20261128`
- Phạm vi bước: đọc 4 báo cáo, kiểm nguồn khả dụng, khóa nguyên nhân/luồng trước khi sửa.
- An toàn: chỉ đọc; không `read_page`, không open/reload/scroll, không ghi Facebook, không đổi tư cách/cấu hình.

## 1. Nguồn đã đọc trực tiếp

1. `reports/facebook-fitness-at-home-consolidated-report-vi-v2.md`
2. `reports/facebook-fitness-at-home-independent-qa-v2.md`
3. `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`
4. `reports/facebook-bridge-reload-loop-core-technical-proposal-v1.md`
5. Hồ sơ E1 bổ trợ: `facebook-fitness-at-home-bridge-read-diagnosis-v1.md`, `facebook-fitness-at-home-post-read-ledger-v1.md`, `facebook-fitness-at-home-retry-freeze-ledger-v1.md`.
6. Plugin thật đọc qua tool quản trị plugin: `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge\plugin.py`, `plugin.yaml`; plugin đang bật, manifest v1.3.0, có backup `plugin.py.bak.20261128_0257`.
7. Extension path thật được status xác nhận: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`; tuy nhiên engine API hiện tại không có filesystem/terminal ngoài vault. Hai lần truy cập trực tiếp bằng file/list/search đều bị giới hạn ngoài vault, nên nội dung `content.js` trong bước này chỉ được đối chiếu từ E1 đã ghi, không giả là đọc nguồn mới.

## 2. Luồng mã đã xác định

### Plugin/server

- `tool_read_page` (đăng ký thành `fb_ext_read_page`) nhận `url`, `limit`, kiểm URL Facebook rồi đẩy command qua bảng SQLite `commands` và đợi Extension trả kết quả.
- Hàng đợi nằm trong `bridge.sqlite3`; schema chỉ có `id/action/payload/status/result/created_at/updated_at`. Không có execution context riêng cho navigation budget, reload count, scroll proof hay article diagnostics.
- Timeout toàn cục `CMD_TIMEOUT_SEC=35.0`; heartbeat giữ `tab_url`, `tab_title`, `paused`, `safe_mode`, `ext_ver`.
- Safe Mode/Anti-Ban nằm ở plugin (`safe_mode`, write ledger, `MAX_WRITES_PER_HOUR=12`, cooldown). Luồng đọc không được phép làm suy yếu các guard này.
- Plugin chủ yếu chuyển tiếp result JSON của Extension; vì Extension không phát `rejected_reason`/scroll/reload telemetry, API hiện cũng không thể trả các trường đó.

### Extension (đối chiếu E1 source inspection đã đóng dấu)

File liên quan: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js`.

- `readPage()`: mặc định `autoScroll=true`; limit 20 tính `maxScrolls=16`; mỗi vòng gọi `collectVisiblePosts()`, nếu chưa đủ thì `humanPacedReadScroll()`.
- Guard hiện tại chỉ là stagnation theo số post: dừng khi `stagnantRounds >= 4`. Nó không phải reload guard và không chứng minh scroll delta.
- `collectVisiblePosts()`: quét `div[role="article"]`; chọn message/`div[dir="auto"]`, fallback `art.innerText`; bỏ node nếu text rỗng hoặc `<8` ký tự.
- Nhánh loại article im lặng: không lưu `visible`, text length, permalink/timestamp/message/engagement presence hay `rejected_reason`.
- Không thấy trong schema/output hiện tại các trường `surface_type`, `navigation_events`, `reload_count`, `scrollY_before/after`, `scroll_attempts`, `stop_reason`.

## 3. Tái hiện xác định trước sửa

Chuỗi E1 đã có và đủ tái hiện mâu thuẫn mà không cần gây thêm reload:

1. Preflight: `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0/12`.
2. Active URL chứa ID lead `100090963493728`.
3. `inspect_controls`: `page_name="Quản lý trang"`, `is_group=false`, `articles_on_screen=2`.
4. Hai lượt lịch sử `read_page(limit=20)` ở URL people và numeric/profile đều trả `ok=true`, `posts_count=0`, `posts=[]`.
5. Chủ quan sát tab load/reload lặp và không cuộn xuống; hệ thống thiếu telemetry để định lượng trigger/count/delta.
6. Freeze sau lỗi xác nhận không retry, pending=0, writes=0.

Kết quả tái hiện: **PASS ở mức deterministic E1 log corpus** cho bốn triệu chứng: sai surface management shell; DOM 2 article nhưng accepted 0; quan sát reload lặp; không có scroll/reload/rejection telemetry. Không chạy lại live vì bản sửa chưa tồn tại và freeze yêu cầu không retry.

## 4. Nguyên nhân kỹ thuật đã khóa / chưa khóa

Đã khóa:

- Surface gate thiếu: URL đúng nhưng collector vẫn chạy trên heading `Quản lý trang`.
- Accounting thiếu: 2 article có thể bị điều kiện text/selector loại im lặng, nên `articles_seen != accepted + rejected` không kiểm được.
- Scroll không quan sát được: lời gọi `humanPacedReadScroll()` không chứng minh `scrollY` thay đổi.
- Stagnation guard dựa trên số post không thay thế bounded reload/navigation guard.
- Server schema/forwarding chưa tạo telemetry mà Extension không gửi.

Chưa khóa:

- Hàm/trigger chính xác gây reload; chưa có navigation event/stack/count.
- Hai article là admin card, skeleton hay post shape khác.
- Canonical Page ID/selected identity/capability và corpus thật.

`posts_count=0` chỉ là extractor-empty trong sai ngữ cảnh; **không phải bằng chứng Fanpage rỗng**.

## 5. File/hàm cần sửa ở bước triển khai

- Extension `content.js`: `readPage()`, `collectVisiblePosts()`, `humanPacedReadScroll()` và dispatcher command đọc/điều hướng.
  - Thêm surface classifier fail-closed cho `management_shell`.
  - Thêm bounded navigation/reload context; read không tự reload, tối đa một navigation có chủ ý.
  - Thêm scroll samples before/after + timestamp/container/height/stop reason; delta 0 thì không claim scrolled.
  - Thêm diagnostic record cho mọi article và reason chuẩn hóa.
- Plugin `plugin.py`: đường `tool_read_page`/command-result forwarding.
  - Bảo toàn backward compatibility (`posts`, `posts_count`, `ok`) và cộng các trường additive: `surface`, `reload_count`, `navigation_events`, `scroll_proof`, `article_diagnostics`, `stop_reason`, `error_code`.
  - Không đổi Safe Mode, write ledger, cooldown hay hạn mức 12/giờ.
- `plugin.yaml`: chỉ tăng version nếu thay mã plugin; không đổi min_mode/tool permissions.

## 6. Lệnh/tool và bằng chứng bước này

- Đọc báo cáo bằng `javis_read_file`.
- Thử `javis_list_dir` trên hai absolute path: bị từ chối vì ngoài vault (mỗi hướng không quá hai lần).
- Đọc plugin thật bằng `javis_plugin(op=read, slug=fb-chrome-bridge)`; xác nhận source/manifest/backup.
- `fb_ext_status()` read-only hiện tại: `connected=true`, `paused=false`, `safe_mode=true`, active URL đúng Fitness At Home, `pending_commands=0`, `writes_last_hour=0/12`, extension folder đúng path.
- Không gọi inspect/read/open do chưa có patch và freeze chỉ cho live verification sau regression pass.

## 7. Blocker chính xác

Engine API của lượt này không có terminal/filesystem ngoài vault, nên chưa thể đọc từng dòng hay chạy fixture/test trực tiếp trong thư mục Extension. Đây là giới hạn công cụ của engine, không phải lỗi quyền. Cần bước sửa chạy bằng engine có filesystem/terminal (Claude Code) hoặc đưa checkout Extension vào vault/repo kết nối; sau đó mới tạo backup, sửa và chạy test. Plugin có thể đọc qua quản trị plugin nhưng việc cập nhật sẽ làm plugin tự tắt chờ chủ bật lại, nên không sửa trong bước tái hiện này.
