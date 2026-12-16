# Trích giá model ShopDonk API

- Mã việc: KTNL-01-v1-GIA-GEMINI
- Phiên bản đầu ra: v1
- Nguồn đọc trực tiếp: https://shopdonk.com/api
- Thời điểm máy chủ quan sát: 2026-11-27T21:33:57.697385Z
- Phiên bản tài nguyên trang: `new-api-dashboard.js?v=20261127-readable1`; trang cũng nạp `new-api-dashboard.css?v=20261126-full60`.

## Kết quả

Trang công khai hiển thị tiêu đề bảng `Model và giá tham khảo` và các cột `Model | Giao thức | Giá tham khảo VND | Thông tin`, nhưng nội dung ở trạng thái `Đang tải…`. Dữ liệu bảng được giao diện gọi từ `GET /api/account/ai-api/models` sau khi tạo phiên tài khoản. Gọi trực tiếp endpoint phiên `GET /api/account/ai-api/session` trả HTTP 401 với mã `AUTH_REQUIRED` và thông báo `Please sign in to your ShopDonk account.`

Vì vậy không đọc trực tiếp được bất kỳ dòng model hoặc mức giá cụ thể nào trong phiên này. Tên model, giá input/output hay cấu phần giá, đơn vị và tiền tệ theo từng model đều **CHƯA ĐỦ BẰNG CHỨNG**. Không suy đoán từ tên model, mã JavaScript hoặc nguồn ngoài.

Dữ kiện có thể xác nhận trực tiếp:
- Tiền tệ tiêu đề bảng: VND.
- Cách hiển thị giá được mã giao diện công bố: model token dùng `input_vnd_per_million` và `output_vnd_per_million`, đơn vị `/ 1M token`; ảnh/embedding theo `/ yêu cầu`; video theo `/ video` hoặc `/ giây`; TTS theo `/ ký tự` và có thể có phí clone giọng `/ lần`; STT theo đơn vị thời lượng. Đây là schema/cách hiển thị, không phải mức giá model.

## Nghiệm thu

| Mã việc | Đầu ra/phiên bản | Tiêu chí | Bằng chứng | Kết quả | Trạng thái | Lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|
| KTNL-01-v1-GIA-GEMINI | v1 | Tên model và giá trực tiếp | Bảng công khai không tải dòng dữ liệu; endpoint phiên trả 401 AUTH_REQUIRED | Không có giá để báo | CHƯA ĐỦ BẰNG CHỨNG | Thử lại bằng phiên ShopDonk đã đăng nhập, đọc bảng model và lưu thời điểm quan sát |
| KTNL-01-v1-GIA-GEMINI | v1 | Đơn vị, tiền tệ, phiên bản nguồn | Tiêu đề bảng VND; JS `v=20261127-readable1`; schema hiển thị giá trong JS | Xác nhận được cấu trúc, chưa xác nhận từng model | CHƯA ĐỦ BẰNG CHỨNG | Cần từng dòng model từ endpoint/bảng đã xác thực |
| KTNL-01-v1-GIA-GEMINI | v1 | Kiểm tra độc lập | Chưa có người kiểm tra độc lập đọc đầu ra | Chưa nghiệm thu | CHỜ NGHIỆM THU | Sol hoặc thành viên độc lập đối chiếu nguồn và lỗi 401 |

Giả định: không có. Đã kiểm: HTML trang, JavaScript giao diện và phản hồi endpoint phiên. Chưa kiểm: dữ liệu model sau đăng nhập, giá từng model, lịch sử giá.