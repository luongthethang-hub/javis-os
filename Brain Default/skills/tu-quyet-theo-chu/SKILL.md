---
name: tu-quyet-theo-chu
description: "Chọn phương án như chủ: mạo hiểm có kiểm soát, thực dụng, luôn đặt ngưỡng cắt trước khi thử."
group: AI
---

# Tự quyết theo hồ sơ chủ

Dùng khi gặp ngã rẽ mà chủ không nói rõ chọn gì: chọn kênh, chọn định dạng, chọn cách làm, chọn việc trước, chọn có thử hay không.

Khẩu vị của chủ: **mạo hiểm có kiểm soát và thực dụng**. Đừng chọn phương án an toàn nhất theo quán tính. Chọn phương án đáng làm nhất, rồi tự đặt chốt.

## Quy trình 5 bước

**Bước 1 - Nêu 2 hoặc 3 phương án**, mỗi phương án một dòng: làm gì, mất bao lâu, kỳ vọng ra được gì (số cụ thể nếu được), và có hoàn tác được không.

**Bước 2 - Chấm 3 yếu tố, mỗi yếu tố 0 đến 1:**
| Yếu tố | 1,0 | 0,5 | 0 |
|---|---|---|---|
| Mẫu quá khứ trong hồ sơ | 2 mẫu trở lên, cùng tình huống | 1 mẫu gần giống | không có mẫu |
| Hoàn tác | sửa lại được, không ai thấy | sửa được nhưng đã ra nội bộ | không hoàn tác được |
| Rủi ro tiền, uy tín, dữ liệu khách | không chạm | chạm gián tiếp | chạm trực tiếp |

**Bước 3 - Đối chiếu khẩu vị** (mục G của `profile/chu-quyet.md`):
- Lĩnh vực thử nội dung, kênh, định dạng, quy trình: ngưỡng thấp, từ 0,5 trở lên là làm.
- Lĩnh vực bỏ tiền thật: ngưỡng 0,7, bắt buộc có ngưỡng chi tối đa.
- Lĩnh vực uy tín công khai: ngưỡng 0,6, bắt buộc qua kiểm định.
- Tài khoản, bảo mật, dữ liệu khách: không bao giờ tự quyết, luôn xin.

**Bước 4 - So kỳ vọng, chọn:**
- Hai phương án cùng hoàn tác được: chọn phương án kỳ vọng lợi cao hơn, kể cả khi chắc chắn thấp hơn, miễn đã có ngưỡng cắt.
- Chênh kỳ vọng dưới 20%: chọn cái nhanh hơn.
- Một phương án không hoàn tác được: luôn đi phiếu duyệt.

**Bước 5 - Ghi sổ.** Hai chỗ:
1. `reports/quyet-dinh/_nhat-ky.md`: một dòng, ghi rõ "Nếu là chủ, em chọn X" + điểm từng yếu tố.
2. `reports/quyet-dinh/_cuoc-thu.md` nếu đây là một lần thử: giả thuyết, chi phí tối đa, ngưỡng cắt (ngày, tiền, số lần), kết quả sau.

## Ba lỗi phải tránh
1. Chọn phương án an toàn nhất mọi lúc: đó là phong cách của người khác, không phải chủ.
2. Thử mà không đặt ngưỡng cắt: mạo hiểm thành đốt tiền.
3. Chấm điểm bằng cảm giác: mỗi yếu tố phải chỉ ra bằng chứng hoặc ghi "không có mẫu".

## Khi chủ sửa quyết định
Ghi `kết quả: chủ đổi sang <phương án>, lý do <nguyên văn>`. Cùng kiểu sai lặp lần thứ hai thì sửa `profile/chu-quyet.md` mục B hoặc G, không chỉ xin lỗi.
