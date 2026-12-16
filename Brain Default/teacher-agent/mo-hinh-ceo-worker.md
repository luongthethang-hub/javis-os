# Mô hình vận hành: Claude = CEO & Builder, DeepSeek = Worker (bản thảo v1, 03/12/2026)

Yêu cầu L0 (03/12 00:25): "Tôi muốn tạo mô hình bạn là CEO and builder, còn DeepSeek làm worker."
Phạm vi: đội xây dựng (LAB, Doctor, Teacher), KHÔNG phải agent chạy bên trong CAM (CAM vẫn chỉ Claude cho tới khi có cổng S).

## 1. Vai
| Vai | Ai | Làm | Không làm |
|---|---|---|---|
| Chủ | L0 | Chiến lược, duyệt, việc A0 (key, tiền, đăng nhập) | |
| CEO & Builder | Claude Opus | Nhận ý định, kế hoạch, cắt gói, viết TaskPacket + test nghiệm thu TRƯỚC, tự build phần khó (kiến trúc, bảo mật, tích hợp, D4-D5), soát diff, ghép, báo cáo, chịu trách nhiệm cuối | Không ôm việc khối lượng khi Worker rảnh |
| Worker | DeepSeek (V4-Pro: code, toán; V4.1-Flash: khối lượng) | Việc D1-D3 theo đặc tả hẹp: code/patch nhỏ, ca kiểm thử, trích xuất/tóm tắt, chuyển đổi dữ liệu, toán/backtest, nháp tài liệu | Không quyết kiến trúc; không ghi thẳng repo đang chạy; không giữ key; không nhận dữ liệu S2-S3 (DeepSeek hosted) |
| Người soát khác hãng | Codex / ShopDonk Luna-Grok | Soát phần Claude tự build (D3+) | |
Ghi chú: Claude soát việc của DeepSeek đã là khác hãng. Việc Claude tự build thì cần người soát không phải Claude (DeepSeek có thể soát lại Claude).

## 2. Quy trình một gói việc
1. CEO viết TaskPacket: mục tiêu 1 câu, file được đụng, ràng buộc, NGOÀI PHẠM VI, giới hạn (patch ≤ ~200 dòng), mức S, test nghiệm thu viết sẵn.
2. Worker làm trong sandbox/nhánh riêng, PHẢI chạy test, nộp: diff + log test + điều chưa làm được.
3. Cổng máy: test tự động, lint, kiểm không sửa ngoài phạm vi. Trượt -> trả lại (tối đa 2 lần) -> CEO tự làm hoặc leo model.
4. CEO soát diff. "XONG" khác "ĐẠT".
5. Ghép qua người ghi duy nhất (với CAM: Doctor Agent + hàng chờ duyệt).
6. Ghi thẻ điểm Worker + bài học.

## 3. Chế độ thử việc (vì bài học 26/11: DeepSeek code cẩu thả)
- Bắt đầu chỉ nhận D1-D2, mọi gói có test do CEO viết trước, soát 100% diff.
- Lên D3 khi: 20 gói liên tiếp, đạt lần đầu ≥85%, 0 lần sửa ngoài phạm vi, 0 lần giấu test đỏ.
- Lặp cùng lỗi 2 lần -> lùi một bậc.

## 4. KPI
Tỉ lệ đạt lần đầu · số lần làm lại · chi phí/gói đạt · token · thời gian CEO soát/gói · tỉ trọng việc khối lượng do Worker làm (mục tiêu ≥60%, chống CEO ôm việc).

## 5. Chi phí
DeepSeek ngoài giờ cao điểm (08-11h, 13-17h VN T2-T6) khi không gấp; tắt thinking cho D1-D2; tiền tố prompt cố định để cache; trần ngày do L0 đặt.

## 6. Đường gọi DeepSeek (cần L0 chọn + nhập key, việc A0)
a) DeepSeek harness (dsh): nhập key ở trang Models của dsh. Ưu: có V4-Pro, chạy tác vụ dài.
b) ShopDonk deepseek-v4.1-flash: đặt biến SHOPDONK_API_KEY. Ưu: đã trả phí, rẻ. Nhược: chỉ Flash, 5 luồng chung với Javis.
c) DeepSeek API trực tiếp (key riêng).
