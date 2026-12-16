# Prototype policy cô lập — chưa triển khai công cụ desktop dùng chung

## Thay đổi / diff
Tạo mới `sandbox/desktop-control-prototype/policy.py` và `sandbox/desktop-control-prototype/test_policy.py`; không sửa source production, plugin, Bridge hay cấu hình. Đây chỉ là mô hình Python bộ nhớ: danh tính fixture bằng object, quan sát before/after tổng hợp, whitelist hai hành động giả, khóa đồng bộ stop chốt, giới hạn số bước, từ chối đầu vào tùy ý. Không có API chuột/phím/hệ điều hành, không có cửa sổ thật, không chứa hoặc ghi mật khẩu/OTP. Không tái sử dụng hoặc giả mạo Safe Mode/anti-ban. Hai file mới nên không có bản cũ cần backup.

## Lệnh và kết quả thật
Trong gốc brain: `python -m unittest discover -s sandbox\desktop-control-prototype -v` — Python 3.12.10, exit 0, 4 tests pass: test_closed, test_deny_sensitive, test_observe, test_target_stop_limit. Đây là unit test mô hình; không chứng minh chính sách áp vào desktop thực. Lệnh khảo sát terminal ban đầu `pwd; ls -la | head; uname -a` không phù hợp PowerShell: head và uname không có; không ảnh hưởng test Python.

## Chưa làm / blocker
Chưa triển khai khả năng dùng chung hay điều khiển chuột/phím thực tế; chưa thử cửa sổ thử nghiệm, GUI focus/overlay, race stop thực, ảnh che nhạy cảm, hạn mức hay điều kiện duyệt thực. Không thể an toàn cho phép hành động GUI chung khi chưa có cơ chế đáng tin xác thực mục tiêu, trường bí mật và ngữ nghĩa hành động; dùng click tọa độ có thể vượt Safe Mode. Chưa chứng minh quyền truy cập của team Chăm sóc Facebook, chưa bàn giao, chưa kiểm thử live Facebook; cần QA độc lập và triển khai cách ly/duyệt production riêng. Tham khảo khảo sát `reports/facebook-desktop-control-architecture-survey-20261128.md` và kế hoạch `reports/desktop-input-independent-safety-test-plan-20261128.md`.

## Rollback
Chỉ xóa hai file mới trong `sandbox/desktop-control-prototype/` và thư mục `__pycache__` Python sinh ra, rồi xóa thư mục nếu rỗng; xóa báo cáo này nếu muốn hoàn tác toàn bộ artifact. Không có thay đổi production cần hoàn tác.
