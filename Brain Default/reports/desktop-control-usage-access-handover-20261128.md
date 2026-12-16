# Hướng dẫn và kiểm chứng bàn giao điều khiển desktop — 2026-11-28

**Trạng thái: CHƯA NGHIỆM THU, CHƯA BÀN GIAO.** Chưa tồn tại công cụ chuột/phím GUI thực trong prototype; không có hướng dẫn vận hành cho chăm sóc khách bằng prototype này. Không sử dụng click tọa độ để né Bridge, Safe Mode hay anti-ban; không đăng/gửi khách nếu chưa được duyệt.

## Thay đổi và đường dẫn
- `sandbox/desktop-control-prototype/policy.py`: mô hình chính sách Python trong bộ nhớ, không gọi chuột/phím hoặc hệ điều hành.
- `sandbox/desktop-control-prototype/test_policy.py`: 4 unit test của tác giả.
- `reports/desktop-control-independent-qa-20261128.py`: 4 test độc lập.
- Khảo sát kiến trúc: `reports/facebook-desktop-control-architecture-survey-20261128.md`; mô tả prototype: `reports/desktop-control-sandbox-prototype-20261128.md`; bằng chứng QA: `reports/desktop-control-independent-qa-e1-20261128.md`.
- Chỉ tạo artifact sandbox và báo cáo; theo các báo cáo nguồn, không sửa production, Bridge hay bảo mật.

## Cách dùng hiện có — chỉ để kiểm thử mô hình
Từ gốc brain trên Windows PowerShell, có Python 3:
```
python -B -m unittest discover -s sandbox\desktop-control-prototype -v
python -B reports\desktop-control-independent-qa-20261128.py
```
Hai lệnh chỉ chạy fixture trong bộ nhớ; không mở cửa sổ, không điều khiển GUI và không cung cấp công cụ cho nhân viên chăm sóc. Không đưa mật khẩu hoặc OTP thật vào test. Tool desktop sẵn có trong phiên này chỉ cho liệt kê/mở/đóng ứng dụng; không phải giải pháp điều khiển chuột/phím an toàn.

## Kết quả và các test chưa chạy
QA độc lập báo cả 4 test tác giả và 4 test độc lập pass; test giới hạn ở model, không chứng minh bảo vệ trên GUI thật. Chưa chạy kiểm thử cửa sổ thật, nhận diện HWND/PID/focus/overlay, quan sát trước/sau thực, dừng khẩn khi thao tác đang chạy, chống nhập bí mật hoặc chặn gửi/đăng thực. Chưa kiểm chứng tương thích hay cưỡng chế Safe Mode/anti-ban qua GUI. Theo snapshot QA, Safe Mode bật và Bridge writes_last_hour=0 trước/sau; đây không chứng minh an toàn cho GUI.

## Kiểm chứng quyền team Chăm sóc Facebook
Đã gọi `javis_team(op=list)` trong phiên kỹ thuật: xác nhận nhóm `Chăm sóc Facebook` đang active, mã `tm_e8dcc17d9c78814b`. Đã tìm tool desktop trong phiên kỹ thuật: thấy tool mở/đóng và danh mục liệt kê app, không thấy tool chuột/phím/ảnh desktop tương ứng trong kết quả tìm. Đây không phải kiểm thử từ phiên của team Chăm sóc, không chứng minh quyền hay khả năng truy cập của team đó. Hơn nữa prototype không được đăng ký thành tool, nên hiện chưa có công cụ GUI hoàn chỉnh để kiểm chứng quyền và bàn giao. Không tự giao việc cho team khác hoặc thay quyền chỉ để kiểm tra.

Điều kiện xác minh sau khi có implementation cách ly và QA đạt: từ chính phiên/team Chăm sóc với engine và quyền thực tế, tìm tool đã đăng ký, kiểm tra tên/phiên bản/quyền và chỉ chạy phép thử không gây tác động trên cửa sổ thử nghiệm được phép; lưu kết quả thật, bao gồm lỗi từ chối nếu có. Không suy quyền từ kiến trúc plugin global hay kết quả tra cứu ở team kỹ thuật.

## Rủi ro và rollback
GUI tọa độ có thể thao tác nhầm cửa sổ, vượt gate Bridge hoặc lộ bí mật; prototype không bảo vệ được các đường đi đó. Dừng khẩn và quan sát trong model không phải chức năng OS. Giữ trạng thái chưa triển khai; không thay đổi production hoặc tắt bảo mật khi chưa xác nhận.

Rollback các artifact prototype: xóa riêng `sandbox/desktop-control-prototype/policy.py`, `sandbox/desktop-control-prototype/test_policy.py` và `__pycache__` do test sinh ra, sau đó xóa thư mục nếu rỗng; gỡ các báo cáo/fixture QA mới nếu cần hoàn tác toàn bộ tài liệu. Không có production cần phục hồi theo phạm vi thay đổi đã ghi. Nếu sau này triển khai plugin thì quy trình rollback phải được xác nhận theo bản triển khai thực, không áp dụng giả định ở đây.
