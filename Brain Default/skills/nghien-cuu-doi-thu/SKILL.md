---
name: nghien-cuu-doi-thu
description: Thu thập và phân tích fanpage đối thủ thành bảng so sánh có số, rồi rút ra việc làm được ngay.
---

# Nghiên cứu đối thủ trên fanpage

Mục đích: biết đối thủ đăng gì, bao lâu một lần, kiểu bài nào ăn tương tác, họ chốt khách bằng cách nào, và mình đang thiếu chỗ nào. Không phải sưu tầm ảnh đẹp.

## Dữ liệu lấy được và không lấy được
Lấy được (công khai, khi đã đăng nhập trình duyệt robot):
- Tên trang, số người theo dõi, 8 bài gần nhất: nội dung, cảm xúc, bình luận.
- Nhịp đăng: khoảng cách giữa các bài gần nhất.
- Dạng nội dung: ảnh, video, chữ dài, câu hỏi, bán hàng trực tiếp.

Không lấy được: doanh thu, học phí thật, số học viên, dữ liệu quảng cáo. Cấm đoán mấy thứ đó.

## Cách phân tích (5 lớp)
1. **Định vị:** trang bán gì, cho ai, khác mình ở đâu. Một câu.
2. **Nhịp:** trung bình mấy bài mỗi tuần. So với nhịp mình đang chạy.
3. **Dạng bài ăn nhất:** lấy 3 bài có nhiều cảm xúc/bình luận nhất, gọi tên cấu trúc của chúng (kể chuyện, hỏi đáp, bảng giá, bằng chứng học viên).
4. **Đường chốt khách:** CTA xuất hiện ở đâu, dạng gì (nhắn tin, gọi, để lại số, comment một từ).
5. **Khoảng trống:** chủ đề họ không làm mà mình có lợi thế (ví dụ ảnh thật sân tập, lịch khai giảng theo tuần, câu chuyện học viên thi đỗ).

## Luật
- Mỗi nhận định phải kèm số hoặc bài cụ thể. "Họ làm nội dung tốt" là câu vô nghĩa.
- Không chép nguyên văn bài của họ. Học cấu trúc, không copy nội dung.
- Không bình luận, không nhắn tin, không thích bài đối thủ. Chỉ đọc.
- Không kết luận về hiệu quả kinh doanh của họ khi chỉ có số tương tác.
- Thiếu số thì ghi `KHÔNG ĐỌC ĐƯỢC`, không điền ước lượng vào bảng.

## Đầu ra
`reports/kinh-doanh/doi-thu-<YYYYMMDD>.md`: bảng so sánh 3 đến 5 trang (tên, theo dõi, nhịp, dạng bài mạnh, CTA), một mục "khoảng trống mình khai thác được", và đúng 3 việc làm được trong tuần này.

## Kiểm số điện thoại và mã số
Trang Việt Nam hay viết số theo ba kiểu: `0916 013 862`, `0916.013.862`, `0916013862`. Khi đối chiếu phải thử cả ba trước khi kết luận sai; chỉ cần một kiểu khớp là số đó có thật trên trang. Đừng buộc tội tài liệu bằng một lần grep.
