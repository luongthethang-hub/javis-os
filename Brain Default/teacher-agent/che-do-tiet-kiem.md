# Chế độ tiết kiệm quota: một phiên liền mạch (L0 duyệt 03/12/2026 22:35)

L0 muốn làm việc trên MỘT phiên Teacher duy nhất, không chuyển phiên. Áp dụng luôn, mọi lượt.

## 1. Trí nhớ nằm trong file, không nằm trong chat
- Nguồn sự thật: `teacher-agent/ban-giao-phien-20261203.md` (bàn giao) và `D:\AI AGENT\lab\hang-cho\BANG.md` (sổ việc).
- Sau mỗi đợt việc lớn (quyết định của L0, giao việc, kết quả soát): cập nhật hai file này NGAY, trước khi trả lời L0.
- Khi phiên tự nén: đọc lại bàn giao + BANG.md, không hỏi lại L0 những gì đã có trong file.

## 2. Việc nặng làm ở nơi khác
- Soát Doctor/LAB/Trading: chạy bằng lịch hẹn (phiên riêng). Phiên riêng ghi `teacher-agent/bao-cao/<ngày>-<buổi>.md` (≤ 40 dòng). Phiên chính CHỈ đọc file đó.
- Lịch nhắc 07:20 04/12 (trig_018ULWNSfCMhJDnUSRaA3YPm, không xóa được) = bước nhẹ: đọc `teacher-agent/bao-cao/2026-12-04-sang.md`. File chưa có thì báo L0 "phiên soát chưa xong" và hẹn lại, KHÔNG tự đi soát từng dự án trong phiên chính.
- Việc khối lượng: tạo gói trong sổ việc giao Worker (DeepSeek khi có key), không tự làm trong chat.
- Giao việc cho dự án khác: một tin ngắn trỏ tới gói trong sổ việc, không chép lại cả kế hoạch.

## 3. Kỷ luật đọc của Teacher
- Không kéo cả trang (get_page_text không giới hạn). Dùng find, hoặc JS trích đúng đoạn, giới hạn ≤ 3.000 ký tự.
- Không liệt kê thư mục đệ quy khi chỉ cần 1 file.
- Không đọc lại file vừa ghi. Không chụp màn hình khi đọc chữ là đủ.
- Đọc BANG.md thay vì mở từng dự án.

## 4. Kỷ luật trả lời
- Câu hỏi ngắn thì trả lời ngắn. Không nhắc lại bối cảnh L0 đã biết.
- Danh sách chờ L0: trỏ tới mục "Việc chờ L0" trong BANG.md, chỉ nêu các mục mới hoặc đã thay đổi.

## 5. L0 tự chọn model
- Hỏi đáp, xem tiến độ, quyết định nhanh: Sonnet, hoặc Opus mức suy nghĩ thấp.
- Thiết kế, soát kỹ, viết mã quan trọng: Opus.
- Teacher nhắc một dòng khi thấy việc sắp làm cần đổi model.
