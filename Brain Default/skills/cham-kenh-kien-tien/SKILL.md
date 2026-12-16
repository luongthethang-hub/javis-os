---
name: cham-kenh-kien-tien
description: "Một vòng chăm kênh có số: đọc số thật, chọn chủ đề, viết bài, điền nháp, đo lại và ghi sổ tiền."
group: Marketing
---

# Chăm kênh để ra tiền

Áp cho Facebook, YouTube, TikTok. Mục đích không phải "đăng cho đều" mà là tăng uy tín, follow, inbox và đơn.

## Định nghĩa kết quả (đo được, không cảm tính)
| Chỉ số | Lấy từ đâu | Ghi vào |
|---|---|---|
| Bài đã đăng | composer hoặc `fb_page_insights` | sổ kênh |
| Reach, hiển thị | `fb_page_insights` | sổ kênh |
| Tương tác (like, comment, share) | `fb_ext_read_page` hoặc `fb_page_ig_posts` | sổ kênh |
| Follow mới | `fb_page_insights` | sổ kênh |
| Inbox mới, inbox đã trả lời | `inbox_find`, `inbox_reply` | sổ khách |
| Chốt, doanh thu | chủ nhập hoặc phiếu chốt | sổ tiền |
| Chi phí (ads, tool) | `meta_ads_insights` hoặc chủ nhập | sổ tiền |

Chỉ số nào chưa lấy được thì ghi `CHƯA ĐO`, không điền số ước lượng vào cột số.

## Một vòng 5 bước
1. **Đọc số** trước khi viết: trạng thái bridge, tư cách đang đứng, insights 7 ngày, 8 bài gần nhất kèm tương tác.
2. **Chọn 1 chủ đề** dựa trên bài thắng gần nhất và hồ sơ chủ. Một bài một ý, không gộp.
3. **Viết**: 400 đến 600 chữ, mở bằng câu gây dừng lướt, thân là chuyện thật hoặc kiến thức dùng được, chốt bằng đúng một CTA (inbox hoặc comment một từ khoá).
4. **Điền nháp** vào composer bằng `fb_ext_draft_post` với `auto_publish: false`, kèm mô tả ảnh. Chủ bấm Đăng, hoặc trả mã `DUYỆT D-...` nếu đã cho phép đăng tự động.
5. **Ghi sổ** dòng hôm nay vào `reports/kinh-doanh/<YYYY-MM>.md`: ngày, kênh, bài, reach, tương tác, follow, inbox, chốt, doanh thu, chi phí.

> **Ảnh thật là bắt buộc, ảnh AI thì cấm làm ảnh chủ đề.** Với trang địa phương (dạy lái xe, trường nghề),
> ảnh AI về một cơ sở có thật là nói dối người xem: người cùng huyện nhận ra ngay, và Facebook hạ phân phối
> nội dung ảnh tổng hợp. Ảnh chủ đề phải là ảnh thật của chính cơ sở (sân, xe, thầy, học viên đã đồng ý).
> Không có ảnh thật thì KHÔNG đăng bài, ghi `BỊ CHẶN: thiếu ảnh thật`.
> Ảnh AI chỉ dùng cho đồ hoạ phụ: lịch khai giảng, bảng giá, thông báo giờ học.
> Nguồn ảnh AI ưu tiên: Dola AI qua CDP (`python Javis/scripts/tao_anh_dola.py`), 2K, khoảng 40 credit mỗi ảnh.
> Nguồn dự phòng không cần key: `tao_anh_bai.py --prompt ...`. Không gỡ logo hay watermark của dịch vụ.
> Mỗi bài phải có đúng 1 ảnh: chạy `python Javis/scripts/tao_anh_bai.py --prompt "<cảnh thật>" --out <đích.png> --title "<tên trang>"`
> (ảnh AI qua HTTP, không cần key) hoặc dùng ảnh chủ cung cấp. Script tự cắt watermark và ghép dải thương hiệu 1080x1080. Không có tool tạo ảnh thì ghi `BỊ CHẶN: thiếu tool ảnh` và KHÔNG coi bài là xong.

## Luật chống tự lừa
- Không báo "đã đăng" khi mới điền nháp. Nháp là nháp.
- Không cộng follow hay reach của bài chưa đăng vào báo cáo tuần.
- Không đổi số trong sổ để khớp mục tiêu. Lệch thì ghi lệch.
- Một bài chỉ được tính một lần cho một kênh.

## Nhịp
- Ngày: 1 bài cho kênh chính, trả lời mọi inbox trong 2 giờ làm việc.
- Tuần: đọc lại 4 bài, giữ cấu trúc bài thắng, đổi phần yếu.
- Tháng: tính doanh thu trừ chi phí. Âm thì cắt kênh hoặc cắt dạng bài, không tăng tần suất.
