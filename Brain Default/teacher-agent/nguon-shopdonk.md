# Nguồn API ShopDonk: ĐÃ NGỪNG DÙNG (L0 quyết 03/12/2026 21:58)

## Trạng thái
- L0 ngừng dùng hẳn ShopDonk. Key sẽ bị xóa.
- Teacher, Doctor và LAB **không gọi ShopDonk, không đặt SHOPDONK_API_KEY**.
- Soát khác hãng chuyển sang: **Codex** (trả phí, đã cài), và **DeepSeek qua dsh** khi L0 nhập key.

## Việc dọn (theo thứ tự)
1. [L0, A0] Xóa hoặc thu hồi key tại trang quản lý của ShopDonk. Đây là bước duy nhất làm key bị lộ mất tác dụng.
2. [L0 hoặc Javis Core, L0 duyệt] Gỡ kết nối "ShopDonk" (OpenAI Compatible) trong cài đặt model của Javis và tắt 6 cộng sự shopdonk-*. Javis chính chạy bằng gói thuê bao, ShopDonk chỉ là dự phòng cuối, nên Javis không chết.
3. [Sau bước 1] Che dòng chứa key trong memory/conversations/2026-11-25.md bằng script cục bộ thay theo mẫu, không in key ra. Key đã thu hồi thì bản trong lịch sử git vô hại, không cần viết lại lịch sử.

## Mất gì khi bỏ
- 6 cộng sự Javis qua ShopDonk: luna-analysis, sol-test, grok-check, deepseek-data, gemini-draft, sonnet-review.
- Người soát "Luna + Grok" giá rẻ. Thay bằng Codex. Nếu Codex quá tải hoặc quá đắt, quay lại quyết với L0, không tự tìm nguồn khác.

## Lịch sử (giữ để tra)
- Nối vào Javis 25/11, giới hạn 120 yêu cầu/phút, 5 luồng; L0 chọn 6 model.
- Báo cáo thử model: reports/model-benchmark-20261125/.
- 26/11: phát hiện key nằm dạng chữ thường trong log hội thoại 25/11.
