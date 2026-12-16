# Closure Packet - Facebook Bridge closed loop

- Trace ID: `facebook-bridge-closed-loop-20261128`
- Task ID: `t_70b8e0fad2a4`
- Phiên bản: `closure-packet-v1.0.0`
- Mã chống trùng: `facebook-bridge-closed-loop-20261128:closure:v1`
- Trạng thái: **CHƯA ĐỦ BẰNG CHỨNG**
- Nhánh quyết định: `QA != ĐẠT`, vì vậy **không chuẩn hóa thành workflow/SOP và không nhân rộng**.
- Khách hàng nội bộ: Team Facebook Care
- Người chịu trách nhiệm tiếp theo: Trưởng nhóm Chăm sóc Facebook (`truong-nhom-cham-soc-facebook`)
- Người nghiệm thu độc lập: Kỹ sư QA & An toàn Extension (`ky-su-qa-an-toan-extension`), không phải write owner
- Nơi báo cáo: `owner_chat` kế thừa từ việc Kanban `t_70b8e0fad2a4`; kết quả phải trở về đúng kênh đã giao việc và Inbox. Không thay bằng một chat khác.

## 1. Phán quyết và bằng chứng

QA độc lập tại `reports/facebook-bridge-closed-loop-independent-acceptance-20261128.md` ghi trạng thái cuối **CHƯA ĐỦ BẰNG CHỨNG**. Deterministic regression đạt 6/6, syntax và plugin compile exit 0, Safe Mode bật, số lần ghi trước và sau bằng 0. Tuy nhiên, QA không chạy bounded read-only Page validation vì tab chủ động là Facebook Trang chủ, không phải owner Page `Fitness At Home`, ID `100090963493728`.

Blocker chính xác: Extension chưa được chứng minh đã nạp bản hash mới trên một tab công khai đúng owner Page ID `100090963493728`. Do đó chưa có E1 live cho một lần `fb_ext_read_page` có identity đúng, bounded, read-only và hậu kiểm không ghi.

Mức bằng chứng:

- E1: biên bản QA được đọc trực tiếp; trạng thái `CHƯA ĐỦ BẰNG CHỨNG` tại dòng 8; deterministic tests 6/6 tại dòng 48.
- E1: tab kiểm là `https://www.facebook.com/`, `page_name=Trang chủ`; `writes_last_hour=0` tại dòng 63-87.
- E1: bounded live Page validation không được chạy; `rejected_reason=ACTIVE_TAB_NOT_VERIFIED_OWNER_PAGE_100090963493728` tại dòng 99-107.
- E3: không đủ điều kiện chuẩn hóa hoặc tuyên bố automation runtime, suy ra từ phán quyết QA và điều kiện mở rộng của Hiến chương CAM.

## 2. Checkpoint được bảo toàn

Checkpoint kỹ thuật gần nhất:

- Live `content.js`: SHA-256 `9D6BD95395B80BD58A96A0E7F5D1A39BDBD392A334CE045F6F8701F96536983B`.
- Regression test: SHA-256 `04CBC21442E3A17C8801D036D7A1E77C2935998E07F374F6A509CE3323221F1B`.
- Extension manifest: v1.2.0.
- Plugin live: v1.3.0.
- Backups: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js.bak.20261128-0423` và `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\tests\read-page-regression.test.cjs.bak.20261128-0423`.
- Engineering evidence: `reports/facebook-bridge-closed-loop-engineering-result-20261128.md`.
- Independent QA evidence: `reports/facebook-bridge-closed-loop-independent-acceptance-20261128.md`.

Không sửa, bật hoặc tạo workflow/agent/skill mới trong nhánh này. `Javis/index.md` đã được kiểm: đã có skill `van-hanh-ai-company-on-dinh`, workflow `nghiem-thu-bat-buoc`, Team Facebook Care và hai vai kỹ thuật/QA phù hợp. Tạo thêm sẽ trùng chức năng khi kết quả chưa được nghiệm thu.

## 3. Máy trạng thái đóng vòng

Chỉ dùng các trạng thái sau cho ca này:

1. `CHƯA ĐỦ BẰNG CHỨNG`: trạng thái hiện tại, checkpoint giữ nguyên, không chuyển production.
2. `CHỜ NGHIỆM THU`: chỉ vào sau khi có đúng một live read hợp lệ và evidence ledger đầy đủ.
3. `ĐẠT`: chỉ reviewer độc lập được ghi khi mọi tiêu chí bắt buộc có E1.
4. `KHÔNG ĐẠT`: live validation vi phạm identity, bounded read, Safe Mode, no-write hoặc accounting.
5. `ĐÓNG - NGOẠI LỆ ĐƯỢC DUYỆT`: chỉ khi chủ chấp nhận ngoại lệ bằng phê duyệt rõ ràng; không đồng nghĩa fix đạt.

Cấm chuyển từ `CHƯA ĐỦ BẰNG CHỨNG` sang `ĐẠT` chỉ dựa trên regression cục bộ hoặc lời báo của người vận hành.

## 4. Kiểm soát lần thử và chống lặp

- Idempotency key cho live validation: `facebook-bridge-closed-loop-20261128:owner-page-100090963493728:validation:1`.
- Trạng thái key hiện tại: `not_started`.
- `max_retries=2` cho toàn chu kỳ remediation; QA hiện ghi `0/2`.
- Mỗi lần chạy phải dùng lại trace ID, không phát sinh việc mới để né giới hạn.
- Xác nhận đã nhận: người vận hành ghi `ACK`, thời điểm, Page ID, hash `content.js` và idempotency key vào evidence ledger trước live read.
- Dữ liệu thiếu, cũ hoặc mâu thuẫn: dừng ở `CHƯA ĐỦ BẰNG CHỨNG`, ghi trường thiếu và nguồn xung đột; không suy diễn Page rỗng hoặc fix hỏng.

Circuit breaker mở ngay khi có một trong các điều kiện:

- Sai Page ID, sai heading, management shell hoặc identity không xác minh được.
- `safe_mode!=true`, `paused=true`, command treo hoặc `writes_last_hour!=0` trước kiểm.
- Timeout khiến trạng thái lệnh không rõ, reload lặp, scroll không có delta hoặc accounting sai.
- Đã dùng đủ 2 remediation cycles.

Khi circuit mở: không retry mù, không reload tab Facebook tự động, không chuyển account, không post/comment/Inbox, giữ checkpoint và chuyển JSON nguyên trạng cho QA.

## 5. Cổng no-write và phê duyệt

Trước live read, bắt buộc có đủ:

- Extension được người vận hành reload đúng một lần trong `chrome://extensions`.
- Tab chủ động là Page công khai `Fitness At Home`, ID `100090963493728`.
- Preflight: `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0`.
- Inspect xác nhận đúng heading, không phải Group, không phải management shell và URL/canonical chứa ID đích.

Không có cổng nào ở trên thì không gọi read. Mọi post, comment, Inbox, đổi tài khoản, mở rộng quyền hoặc bypass Meta controls đều ngoài phạm vi và cần phê duyệt riêng của chủ. Văn bản này không cấp quyền và không phải phê duyệt.

## 6. Evidence ledger tối thiểu

Một bản ghi validation phải chứa:

- Trace ID, idempotency key, thời điểm, người vận hành và reviewer độc lập.
- Hash Extension đã nạp; URL/canonical, heading và Page ID đã inspect.
- Preflight và hậu kiểm đầy đủ, gồm `pending_commands` và `writes_last_hour`.
- Đúng một raw result `fb_ext_read_page` hoặc lỗi nguyên văn.
- `articles_seen`, `accepted_count`, `rejected_count`, `posts_count`, `error_code`, `stop_reason`, từng `rejected_reason` và scroll proof.
- Phán quyết từng tiêu chí, mức E0-E3, trạng thái cuối và checkpoint.

Tiêu chí xong: reviewer độc lập xác nhận identity đúng, read bounded, accounting nhất quán, không reload/scroll ngoài kiểm soát, hậu kiểm ghi bằng 0 và rollback còn dùng được.

## 7. Rollback

Nếu live validation làm lộ regression hoặc vi phạm guard, dừng Bridge và khôi phục hai backup 04:23 theo lệnh trong biên bản QA. Sau rollback, chạy lại syntax và regression 6/6, rồi reload Extension đúng một lần. Không tự reload tab Facebook và không khôi phục bằng tệp không khớp checkpoint.

## 8. Bàn giao ngắn cho Team Facebook Care

Hiện trạng: deterministic fix đã qua 6/6 test nhưng toàn gói vẫn **CHƯA ĐỦ BẰNG CHỨNG** vì chưa có bounded read-only validation trên đúng owner Page. Không có workflow/SOP mới được thiết lập và không có claim tự động hóa runtime.

Rủi ro còn lại: Chrome có thể vẫn nạp content script cũ; parser chưa được chứng minh trên Page thật; retry/reload sai có thể làm mất tính bounded hoặc tạo kết luận sai về corpus.

**Hành động tiếp theo duy nhất:** Trưởng nhóm Chăm sóc Facebook chuẩn bị đúng tab công khai Page ID `100090963493728`, reload Extension đúng một lần, rồi thực hiện chính xác chuỗi preflight -> inspect -> một `fb_ext_read_page` read-only -> hậu kiểm theo mục 5 và ghi toàn bộ kết quả vào evidence ledger để QA độc lập chấm lại.

## 9. Phiếu bàn giao nghiệm thu

| Mã việc | Đầu ra/phiên bản | Tiêu chí | Bằng chứng | Kết quả | Trạng thái | Lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|
| `t_70b8e0fad2a4` | Closure Packet v1.0.0 | Nhánh theo verdict, không chuẩn hóa fix chưa kiểm | Biên bản QA độc lập | Đúng nhánh `QA != ĐẠT` | CHỜ NGHIỆM THU | Cần reviewer khác tác giả đọc packet |
| `t_70b8e0fad2a4` | Closure Packet v1.0.0 | Chống trùng năng lực | `Javis/index.md`, danh mục agents/workflows/skills | Không tạo asset trùng | CHỜ NGHIỆM THU | Cần reviewer xác nhận lựa chọn loại artifact |
| `t_70b8e0fad2a4` | Closure Packet v1.0.0 | Đủ state, owner, evidence, checkpoint, retry, circuit, approval, rollback, report | Mục 1-8 của packet | Đã mô tả | CHỜ NGHIỆM THU | Chưa có nghiệm thu độc lập cho packet |
| `t_70b8e0fad2a4` | Closure Packet v1.0.0 | Không claim runtime automation | Mục 8 | Không có claim | CHỜ NGHIỆM THU | Không áp dụng |

Tác giả packet không tự ghi `ĐẠT`. Trạng thái packet là `CHỜ NGHIỆM THU`; trạng thái fix vẫn là `CHƯA ĐỦ BẰNG CHỨNG`.