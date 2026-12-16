# SOP: đăng bài Fanpage hằng ngày (bàn giao cho Javis)

Người thực hiện: Javis (agent `javis-core`). Người giao: L0, qua Hmm.
Ngày lập: 2026-12-06. Phiên bản: 1.
Mục tiêu: mỗi ngày có đúng một bài lên trang, có ảnh thật chất lượng, hẹn giờ, và một dòng sổ.

## 0. Điều kiện tiên quyết (kiểm trước, không thoả thì dừng)
1. Cổng debug `http://127.0.0.1:9333/json/version` trả về `Browser`. Không có thì mở Chrome:
   `chrome.exe --remote-debugging-port=9333 --user-data-dir="D:\AI AGENT\_tmp\cdp-ai-profile" --no-first-run`
2. Trong cửa sổ đó, `dolai.art` đã đăng nhập (thấy số credit, không thấy nút Sign in).
3. Trong cửa sổ đó, `facebook.com` đã đăng nhập và tài khoản quản lý trang `61597083788565`.

Kiểm bằng script, không đoán:
`python Javis/scripts/kiem_tra_san_sang.py`


### 0b. Không dùng kết quả kiểm cũ
Mỗi lượt chạy phải gọi lại `kiem_tra_san_sang.py` và đọc mã trả về MỚI trong chính lượt đó. Kết quả của lượt trước, kể cả lỗi `TargetClosedError`, không được dùng để kết luận lượt này. Nếu script trả 0 thì đi tiếp ngay, không viện lý do cũ.

## 1. Ảnh (dùng lại nếu đã có)
- Nếu `reports/noi-dung/<YYYYMMDD>-anh.png` đã tồn tại và > 200 KB: dùng luôn, không tạo mới, không tiêu credit.
- Nếu chưa có: chạy
  `python Javis/scripts/tao_anh_dola.py --prompt "<cảnh thật, không chữ>" --out reports/noi-dung/<YYYYMMDD>-anh.png --ratio 4:5 --res 2K`
- Ảnh chủ đề phải là ảnh thật của cơ sở (sân, xe, thầy, học viên) hoặc ảnh AI mô tả đúng bối cảnh dạy lái xe. Cấm ảnh minh hoạ chung chung kiểu xe đậu trống.
- Không gỡ watermark hay logo của dịch vụ.

## 2. Bài viết
- Đọc `profile/chu-quyet.md` mục A và G để biết ngách và khẩu vị.
- Viết 400 đến 600 chữ: một ý, mở bằng câu gây dừng lướt, thân là kiến thức dùng được hoặc chuyện thật, chốt một CTA.
- Không em dash, không số liệu bịa, không hứa giảm giá hay cam kết chưa được duyệt.
- Lưu vào `reports/noi-dung/<YYYYMMDD>-bai.md`.

## 3. Đăng và hẹn giờ (một lệnh)
`python Javis/scripts/dang_bai_fb.py --page 61597083788565 --text-file reports/noi-dung/<YYYYMMDD>-bai.md --image reports/noi-dung/<YYYYMMDD>-anh.png --schedule "<YYYY-MM-DD> 19:30"`

- Script mở khung soạn, điền chữ, đính ảnh bằng `set_input_files`, mở hộp hẹn giờ.
- Không bấm "Đăng" công khai. Chỉ hẹn giờ.
- Script trả mã: 0 xong, 2 bị chặn (chép nguyên lý do), 1 lỗi khác.


### 3b. Ranh giới khi chạy script
`dang_bai_fb.py`, `tao_anh_dola.py`, `kiem_tra_san_sang.py` là công cụ đã được duyệt và do người bảo trì sửa. Người thực hiện **không đọc lại mã, không tự đánh giá code, không dừng vì nghi ngờ code**. Việc của người thực hiện là: chạy đúng lệnh, đọc mã trả về, chép nguyên văn log. Nếu mã trả về khác 0 thì báo đúng mã đó cho người bảo trì sửa, không tự sửa.

## 4. Ghi sổ và báo cáo
- Thêm một dòng vào `reports/kinh-doanh/<YYYY-MM>.md`: ngày, trang, bài, ảnh, giờ hẹn, trạng thái.
- Gửi L0 một tin tối đa 8 dòng: bài gì, ảnh nào, hẹn giờ nào, cái gì chưa kiểm.

## 5. Điều kiện dừng (không thử vòng)
- Thiếu một trong ba điều kiện tiên quyết: dừng, báo đúng điều kiện thiếu bằng một dòng, không thử lại trong cùng ngày.
- `tao_anh_dola.py` trả mã khác 0: dừng, chép nguyên văn lỗi và số credit còn lại.
- `dang_bai_fb.py` trả mã 2: dừng, chép nguyên văn, chụp màn hình nếu có.
- Không tự tạo ảnh lần hai trong cùng một ngày quá 2 lần (mỗi ảnh 2K tốn khoảng 40 credit).

## 6. Tiêu chí nghiệm thu
1. Có tệp ảnh và tệp bài của đúng ngày.
2. `dang_bai_fb.py` trả 0 hoặc 2 kèm lý do.
3. Sổ kênh có dòng của ngày.
4. Tin báo gửi L0 có đủ bốn thông tin: bài, ảnh, giờ, phần chưa kiểm.

### 6b. Dọn máy sau khi chạy (bắt buộc)
- Mỗi tab do script tự mở phải tự đóng; script đã được sửa để làm việc đó.
- Nếu chính vòng chạy này đã mở Chrome debug thì đóng nó khi xong: `taskkill /PID <pid> /F` sau khi kiểm tra không còn việc.
- Không để lại quá 1 tab trong cửa sổ debug. Không mở cửa sổ Chrome thứ hai.
- Máy của chủ không phải chỗ thử nghiệm: xong việc là trả lại trạng thái sạch.
