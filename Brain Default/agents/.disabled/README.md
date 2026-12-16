# Agent đã nghỉ từ 2026-12-06

21 agent dưới đây được đưa ra khỏi `agents/` vì không còn việc, trùng vai, hoặc đã bị gộp. File còn nguyên trong thư mục này để khôi phục khi cần.

Đội hình còn lại: `javis-core` (điều phối), `kiem-dinh-van-hanh-doc-lap` (kiểm độc lập), `chuyen-gia-noi-dung-cong-dong-facebook` (viết bài), `chuyen-gia-do-luong-facebook` (đo và tính tiền), `truong-nhom-cham-soc-facebook` (hộp thư, chốt đơn), `ky-su-bridge-facebook` (giữ cầu Chrome và Graph).

| Nhóm | Agent | Vì sao nghỉ | Thay bằng |
|---|---|---|---|
| Thử model cũ (6) | shopdonk-deepseek-data, shopdonk-gemini-draft, shopdonk-grok-check, shopdonk-luna-analysis, shopdonk-sol-test, shopdonk-sonnet-review | Xây cho thời 8 model khác nhau; nay một tuyến `gpt-6.1-terra` | javis-core |
| Sửa prompt (2) | bac-si-prompt-workflow, bac-si-prompt-workflow-2 | Bản -2 là bản sao của bản gốc, không dùng từ 27-11 | javis-core |
| Kiểm thử độc lập (2) | bac-si-tham-dinh-kiem-thu-doc-lap, -2 | Trùng hoàn toàn với agent kiểm định đang dùng | kiem-dinh-van-hanh-doc-lap |
| Chẩn đoán hệ thống (2) | truong-hoi-chan-doctor-agent, -2 | Cặp trùng, viết cho mô hình 5 nhóm đã bỏ | javis-core |
| Kiến trúc bàn giao (1) | kien-truc-su-quy-trinh-lien-doi | Thiết kế bàn giao thời hội đồng cũ, không còn đội nào cần | javis-core |
| Pilot chưa chạy (1) | pilot-tuyen-sinh-hang-b | 0 lần chạy, 0 nhiệm vụ | — |
| Nguy hiểm (1) | dieu-hanh-tuong-tac-facebook | Cấp quyền tự bình luận khi chưa duyệt, trái luật vận hành | phiếu duyệt |
| Xác minh kênh (1) | chuyen-gia-kenh-ket-noi-facebook | Việc xác minh kênh nay thuộc kỹ sư bridge | ky-su-bridge-facebook |
| Gộp kỹ thuật (3) | ky-su-dom-dieu-huong-facebook, ky-su-qa-an-toan-extension, truong-nhom-facebook-pro-ai, truong-nhom-ky-thuat-bridge | Bốn người cùng một cây cầu, hai người còn lại chỉ 0,5 KB | ky-su-bridge-facebook |
| Trùng điều phối (1) | truong-ban-van-hanh-lien-doi | Trùng vai với javis-core sau khi lõi v2/v3 gánh điều phối | javis-core |

## Khôi phục
Chuyển file về `agents/`, sửa theo luật hiện tại (dừng sau 2 lần lỗi, khuôn 3 dòng, không tự đăng), chạy `python Javis/scripts/kiem_tra_luat_javis.py` tới khi xanh, rồi mới dùng. Đừng chép nguyên bản cũ vì chúng còn lệnh quét Antigravity và quyền tự gửi.
