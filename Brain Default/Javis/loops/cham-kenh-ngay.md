---
type: loop
name: "Chăm kênh mỗi ngày"
slug: cham-kenh-ngay
enabled: true
mode: auto
goal: custom
interval_min: 2160
owner_chat: "telegram:1894254685"
updated: 2026-12-06
---

MỤC TIÊU, ghi lại bằng một câu ở đầu câu trả lời: "Mỗi ngày vẫn ra đúng 1 bài nháp, kể cả khi chưa đọc được số." Không làm gì ngoài việc đó.

Thứ tự bắt buộc:
1. Gọi `fb_ext_status`. Nếu `connected` khác true hoặc `paused` bằng true: dừng, gửi đúng 1 dòng lý do, hết.
2. Gọi `fb_ext_open_url` với `https://www.facebook.com/profile.php?id=61597083788565`, chờ 4 giây, rồi `fb_ext_inspect_controls`. Nếu `is_group` hoặc `is_pages_directory` bằng true: dừng.
3. Đọc số: `fb_page_insights` cho 7 ngày và `fb_ext_read_page` với limit 8. Cái nào lỗi thì chép nguyên mã lỗi và ghi `CHƯA ĐO` vào cột tương ứng. **Không dừng cả vòng vì bước này.** Đọc được thì ghi số thật, không được thì đi tiếp bước 4.
4. Viết đúng 1 bài 400 đến 600 chữ: một ý, câu mở gây dừng lướt, thân là chuyện thật hoặc kiến thức dùng được, chốt bằng một CTA duy nhất, không em dash. Nếu có số thì chọn chủ đề từ bài thắng; nếu không có số thì chọn đúng 1 trong 3 chủ đề cốt lõi: thi hạng B, tuyển sinh nghề, câu chuyện học viên.
5. Ảnh chủ đề phải là ảnh THẬT của cơ sở trong `attachments/`; không có ảnh thật thì dừng, ghi BỊ CHẶN, không dùng ảnh AI. Đồ hoạ phụ thì tạo bằng tao_anh_dola.py (Dola qua CDP, 2K) hoặc tao_anh_bai.py khi Dola hết credit:  `python Javis/scripts/tao_anh_bai.py --prompt ... --out reports/noi-dung/<YYYYMMDD>-anh.png --title ...`. Rồi gọi `fb_ext_draft_post` với nội dung bài và `auto_publish: false`, và ghi đường dẫn ảnh vào phiếu duyệt để chủ đính kèm. Không đặt true. Nếu trả mã lỗi thì chép nguyên mã và dừng sau bước 6.
6. Ghi một dòng vào `reports/kinh-doanh/<YYYY-MM>.md`: bài = 1 nháp, các cột số = số đọc được hoặc `CHƯA ĐO` kèm mã lỗi ngắn, chốt = 0, doanh thu = 0, chi phí = 0.
7. Tạo phiếu `reports/duyet/<YYYYMMDD>-bai-fanpage.md` với nội dung nguyên văn và mã `D-<YYYYMMDD>-bai-fanpage`.
8. Gửi chủ tối đa 10 dòng: bài hôm nay nhắm chỉ số nào, mã duyệt để bấm Đăng, số nào chưa đo được và vì sao, một việc cần anh làm.

## Chống ồn
- Cùng một blocker xuất hiện 3 vòng liền: ghi đúng một dòng "vẫn tắc: <blocker>, đã nhắc 3 lần" rồi thôi nhắc cho tới khi blocker đổi.
- Nháp quá 24 giờ chưa duyệt: nhắc đúng một lần, không nhắc lại.
- Không gửi báo cáo dài, không liệt kê toàn bộ sổ.

## Bàn giao
Toàn bộ trình tự nằm trong `Javis/SOP-dang-bai-hang-ngay.md`. Đọc file đó trước, làm đúng thứ tự, dừng đúng điều kiện dừng.

## Cấm
Không đăng công khai. Không trả lời khách. Không đổi cấu hình extension. Không gọi tool ngoài danh sách trên.
Kết thúc bằng dòng: `đã đọc: <tệp>; đã gọi: <tool>; không gọi tool ngoài.`
