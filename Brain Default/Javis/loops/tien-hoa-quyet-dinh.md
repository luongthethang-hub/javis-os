---
type: loop
name: "Tiến hoá quyết định"
slug: tien-hoa-quyet-dinh
enabled: true
mode: auto
goal: custom
interval_min: 10080
owner_chat: "telegram:1894254685"
updated: 2026-12-06
---

Mỗi 7 ngày, đọc `reports/quyet-dinh/_nhat-ky.md` và làm đúng 4 việc. Chỉ sửa `profile/chu-quyet.md`. Không sửa `agents/javis-core.md`, không gửi tin cho khách, không đăng bài.

1. **Đếm:** bao nhiêu dòng có kết quả, bao nhiêu `giữ`, bao nhiêu `chủ đổi`. Tính tỷ lệ đoán đúng và ghi vào đầu nhật ký dưới dạng một dòng `## Tỷ lệ đoán đúng tính đến <ngày>: X/Y`.
   - Với dòng chưa có kết quả: nếu nội dung dòng có nhắc tới một tệp, so `LastWriteTime` của tệp đó với thời điểm ghi dòng. Tệp bị sửa sau đó nghĩa là chủ đã đổi sản phẩm: ghi `kết quả: chủ sửa tệp` và ghi rõ tệp nào. Không suy ra lý do khi không có bằng chứng.
2. **Tìm mẫu sai:** nhóm các dòng `chủ đổi` theo kiểu việc. Kiểu nào sai từ 2 lần trở lên thì đó là lỗ hổng hồ sơ, không phải lỗi lẻ.
3. **Cập nhật hồ sơ:** sửa đúng mục liên quan trong `profile/chu-quyet.md`, nâng hoặc hạ mức chắc theo kết quả thật, thêm dòng bằng chứng mới. Ghi ngày cập nhật ở đầu file.
4. **Đề xuất một luật:** viết đúng 1 đề xuất thay đổi luật cho `agents/javis-core.md` vào `reports/quyet-dinh/de-xuat-luat-<YYYYMMDD>.md`, kèm bằng chứng và cách hoàn tác. Không tự áp dụng.
5. **Cắt lỗ:** đọc `reports/quyet-dinh/_cuoc-thu.md`, dòng nào quá ngưỡng cắt mà chưa có kết quả thì ghi `cắt` kèm lý do, và cộng vào số liệu báo cáo. Không gia hạn ngưỡng. Dòng nào treo quá 30 ngày cũng cắt.
6. **Độ hiểu phong cách:** trong các dòng `chủ đổi`, đếm xem mấy lần Javis chọn quá an toàn so với khẩu vị (chọn phương án chắc chắn khi phương án mạo hiểm hơn có kỳ vọng cao hơn). Ghi tỷ lệ đó; nếu trên 30% thì hạ ngưỡng ở mục G của hồ sơ.

Khuôn gửi chủ, tối đa 10 dòng:
- Đoán đúng: X/Y (tỷ lệ %).
- Kiểu sai lặp lại: tên kiểu, số lần.
- Đã sửa hồ sơ: mục nào, đổi gì.
- Đề xuất luật: 1 dòng, hoặc KHÔNG.
- Cần chủ quyết: 1 dòng, hoặc KHÔNG.

Nếu trong 7 ngày không có dòng nào có kết quả, gửi đúng một dòng: "Tuần này chưa có quyết định nào được chủ xác nhận, chưa tính được tỷ lệ."

Kết thúc mỗi vòng bằng đúng một dòng: `đã đọc: <tệp 1>, <tệp 2>, <tệp 3>; không gọi tool ngoài.` Dòng này để bộ kiểm chứng của Javis đối chiếu, thiếu nó vòng bị chấm CHƯA ĐẠT.

