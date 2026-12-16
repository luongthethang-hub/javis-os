# KTNL-01: Đối chiếu danh sách, v1

Thời điểm ghi nhận: khoảng 04:56 ngày 28-11-2026, UTC+7, theo đồng hồ máy. Nguồn E1: kết quả trực tiếp `javis_team` op=list và op=list_agents trong lượt này. Hai lệnh gọi song song, không phải snapshot giao dịch nguyên tử. Phạm vi: nhóm active của brain hiện tại và danh mục trợ lý do công cụ trả về. Người nghiệm thu độc lập: chưa chỉ định.

## Danh sách theo nhóm (E1)
- Hội đồng Huấn luyện: shopdonk-sonnet-review; shopdonk-gemini-draft; shopdonk-deepseek-data; shopdonk-grok-check; shopdonk-luna-analysis; shopdonk-sol-test.
- Chăm sóc Facebook: kiem-dinh-van-hanh-doc-lap; truong-nhom-cham-soc-facebook; chuyen-gia-do-luong-facebook; chuyen-gia-kenh-ket-noi-facebook; chuyen-gia-noi-dung-cong-dong-facebook.
- Đội Kỹ thuật Facebook Bridge: ky-su-qa-an-toan-extension; ky-su-dom-dieu-huong-facebook; truong-nhom-ky-thuat-bridge.
- Ban Vận hành liên đội: kiem-dinh-van-hanh-doc-lap; truong-ban-van-hanh-lien-doi; kien-truc-su-quy-trinh-lien-doi.
- Team Social: shopdonk-gemini-draft; shopdonk-grok-check; shopdonk-luna-analysis.

Suy luận E3: 20 lượt thành viên = 6+5+3+3+3; bốn slug xuất hiện hai lần: kiem-dinh-van-hanh-doc-lap, shopdonk-gemini-draft, shopdonk-grok-check, shopdonk-luna-analysis. Vì vậy 16 slug duy nhất, không phải 15. Lưu ý cả #1804 và bản kiểm tra Sol trước đây đều ghi 19 lượt, còn kết quả trực tiếp lượt này ghi 20; không có snapshot gốc của các lần trước để xác định do thay đổi danh sách hay sai đếm.

## Ngoài năm nhóm active
E1 `list_agents` trả 22 slug; lấy hiệu hai tập, E3 có 6 slug ngoài năm nhóm active:
- bac-si-prompt-workflow-2: Tối ưu Prompt & Mục tiêu đội 2.
- bac-si-prompt-workflow: Tối ưu Prompt & Mục tiêu đội 1.
- bac-si-tham-dinh-kiem-thu-doc-lap-2: Kiểm thử & Nghiệm thu độc lập 2.
- bac-si-tham-dinh-kiem-thu-doc-lap: Kiểm thử & Nghiệm thu độc lập 1.
- truong-hoi-chan-doctor-agent-2: Chẩn đoán & Nâng cấp đội ngũ 2.
- truong-hoi-chan-doctor-agent: Chẩn đoán & Nâng cấp đội ngũ 1.

Ngoài nhóm active không chứng minh không thuộc nhóm lưu trữ, không hoạt động hoặc không có đầu việc. Kết quả `list_agents` và `list` không có dấu thời gian hoặc phiên bản snapshot gắn kèm; không chứng minh hoàn toàn cùng thời điểm nếu có thay đổi đồng thời.

## Đối chiếu 15/16 và giới hạn
E1: tin #1804 và nhật ký `memory/agents/shopdonk-grok-check/runs/2026-11-28.md` ghi 15 duy nhất và 19 lượt; #1805, #1807 và `sol-nghiem-thu-kiem-toan-gia-model-v1.md` ghi 16 duy nhất, trong đó Sol cũng ghi 19 lượt. Lượt này đọc được 16 duy nhất và 20 lượt. Chưa có danh sách thành viên gốc có dấu thời gian của từng lần cũ, nên không thể xác định người khác biệt, khẳng định số 15 là sai tại thời điểm cũ, hoặc kết luận có thay đổi nhân sự. So sánh cùng một kết quả hiện tại xác nhận 16; không đồng nghĩa đã tái dựng được hai snapshot cũ cùng thời điểm. Cần Javis hỗ trợ xuất kết quả `javis_team list` nguyên bản hoặc lịch sử thay đổi thành viên kèm timestamp của các lần dẫn tới #1804 và #1807 để phân định.

| Mã việc | Đầu ra | Tiêu chí | Bằng chứng | Kết quả tiêu chí | Trạng thái | Lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|
| KTNL-01-danh-sach | v1, file này | Kiểm đếm và định danh nhóm hiện tại, người ngoài nhóm | E1 hai kết quả tool; E3 phép hợp và hiệu tập | Đã có kết quả hiện tại, chưa kiểm độc lập | CHỜ NGHIỆM THU | Hai lệnh không phải snapshot nguyên tử; cần kiểm độc lập. |
| KTNL-01-danh-sach | v1, file này | Giải thích khác biệt 15/16 tại cùng thời điểm cũ | #1804, #1807, kết quả hiện tại | Không có snapshot gốc lịch sử | CHƯA ĐỦ BẰNG CHỨNG | Javis cung cấp snapshot hoặc audit log có timestamp, sau đó đối chiếu từng slug. |
