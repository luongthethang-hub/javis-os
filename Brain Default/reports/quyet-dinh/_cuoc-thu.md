# Sổ các cuộc thử (mạo hiểm có kiểm soát)

Mỗi lần thử một cách làm mới có một dòng. Luật: đặt ngưỡng cắt TRƯỚC khi bắt đầu, quá ngưỡng là dừng, không gia hạn bằng cảm giác.

| Ngày bắt đầu | Giả thuyết | Đơn vị nhỏ nhất | Chi phí tối đa | Ngưỡng cắt | Kết quả | Trạng thái |
|---|---|---|---|---|---|---|
| 2026-12-06 | Điền nháp bài bằng bridge rồi chủ bấm Đăng thì nhanh hơn tự viết tay | 1 bài cho trang Việt Xô Tam Điệp | 0 đồng (chỉ token) | 3 bài hoặc 7 ngày | DRAFT_FILLED, chờ chủ bấm Đăng; `cắt` ngày 2026-12-13 vì đã quá ngưỡng 7 ngày, chưa có kết quả đo | cắt |
| 2026-12-06 | Tự quyết theo hồ sơ thay vì xin duyệt từng việc giúp chủ không phải sửa nhiều | 1 lượt có ngã rẽ | 0 đồng | 5 lượt hoặc 7 ngày | 1 lượt đã chạy, điểm chắc 0,83, chủ chưa sửa; `cắt` ngày 2026-12-13 vì đã quá ngưỡng 7 ngày, chưa đủ 5 lượt và chưa có kết quả xác nhận | cắt |

| 2026-12-06 | Một bài kể chuyện hành trình học lái xe hạng B có thể tạo tỷ lệ tương tác trên lượt tiếp cận cao hơn trung vị các bài gần đây | 1 bài, chỉ đăng sau duyệt; không bịa học viên thật | 0 đồng, tối đa 30 phút chuẩn bị | Dừng sau 48 giờ từ lúc đăng, tối đa 1 bài; không có số đo hoặc tỷ lệ tương tác không vượt trung vị bài đối chứng thì cắt, không gia hạn | Chưa đăng, chưa đo; cần số tiếp cận và tương tác cùng kỳ của bài đối chứng | chuẩn bị |

## Luật ghi
- Chỉ ghi khi bắt đầu thử, không ghi khi đã xong.
- "Ngưỡng cắt" phải có số: ngày, đồng, hoặc số lần. Cấm ghi "đến khi thấy ổn".
- Kết quả ghi bằng số hoặc bằng chứng, không ghi "có vẻ tốt".
- Quá ngưỡng mà không có kết quả: ghi `cắt` và một dòng lý do. Không để dòng nào treo quá 30 ngày.
- Thử thành công thì chuyển thành luật hoặc workflow, không để nằm mãi trong sổ.
