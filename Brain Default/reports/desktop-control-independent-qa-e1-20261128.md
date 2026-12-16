# QA độc lập E1 — desktop control prototype

**Kết luận: KHÔNG NGHIỆM THU / CHƯA BÀN GIAO.** Bản hiện có là mô hình Python trong bộ nhớ, không có API GUI hay cửa sổ thật; không thể kiểm thử điều khiển thật, tương thích hoặc an toàn thực thi desktop. Không thao tác Facebook, không gửi/đăng, không đổi production hay tắt bảo mật.

## Đối tượng và tái lập
Gốc brain, PowerShell, Python. `sandbox/desktop-control-prototype/policy.py` SHA256 `E3098F7AE78F9F1D58A2E0E28DC584DF333AFCA4F8BC137DC3DF910DD208A5AF`; test tác giả `test_policy.py` SHA256 `68608B9F2B534D26C611C313EB1DAA9347DFF9E286BAA01AFF933101AB4ADA4A`; test độc lập `reports/desktop-control-independent-qa-20261128.py` SHA256 `DC8282B3897263A8288C73A68AF31B66045EDD49487AD6AA642A6CF1BB7FE8D3`.

E1 `python -B -m unittest discover -s sandbox\desktop-control-prototype -v` exit 0:
```
test_closed ... ok
test_deny_sensitive ... ok
test_observe ... ok
test_target_stop_limit ... ok
Ran 4 tests in 0.000s
OK
```
E1 `python -B reports\desktop-control-independent-qa-20261128.py` exit 0:
```
test_before_after_and_limit ... ok
test_changed_target_and_inactive_never_mutate ... ok
test_rejected_inputs_do_not_mutate_or_consume_limit ... ok
test_stop_ack_blocks_future_actions_across_threads ... ok
Ran 4 tests in 0.001s
OK
```
Test độc lập kiểm tra đổi identity/active, ảnh trạng thái tổng hợp, quota, input từ chối không làm đổi fixture hay quota và stop hoàn tất ở thread khác chặn 100 lệnh sau đó. Không phải thử race khi action đang chạy hoặc kiểm tra event OS. Chuỗi giả lập bí mật chỉ dùng trong bộ nhớ test; không dùng thông tin thật. Đọc mã thấy không có chức năng log/ảnh/clipboard, nhưng chưa kiểm toàn bộ đường dữ liệu của công cụ thực vì chưa có công cụ đó.

## Snapshot Bridge
`fb_ext_status()` trước và sau test đều trả `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0`, `max_writes_per_hour=12`; đang có tab Meta Business Suite. Snapshot chỉ phản ánh Bridge, không chứng minh GUI bị cưỡng chế Safe Mode/anti-ban, không loại trừ mọi thao tác ngoài Bridge. Không thực hiện hành động GUI hay Facebook.

## Chưa chạy / blocker
- Nhận diện PID/handle, focus, overlay, quan sát trước/sau của cửa sổ thật: BLOCKED, chưa có implementation GUI.
- Dừng khẩn đang chạy, hủy hàng đợi, timeout, race OS và khóa sau ACK: BLOCKED; test model không thay thế.
- Ngăn đăng/gửi, nhập mật khẩu/OTP qua tọa độ, phím tắt, paste; kiểm log, ảnh, clipboard thực: BLOCKED.
- Tương thích Extension, hồi quy Bridge, cưỡng chế anti-ban qua GUI; quyền công cụ của team Chăm sóc Facebook: NOT RUN/chưa chứng minh. Không tuyên bố bàn giao.
- Lệnh khảo sát đầu `pwd; ls -la; find . -iname '*desktop*control*' -o -iname '*sandbox*' | head -80` chạy dưới PowerShell báo `ls` không nhận `-la` và không có `head`, dù wrapper trả exit 0; không dùng làm bằng chứng khảo sát thành công.

Rollback: không sửa prototype hay production; gỡ riêng hai artifact QA mới `reports/desktop-control-independent-qa-20261128.py` và báo cáo này nếu cần. Bản prototype có rollback riêng trong `reports/desktop-control-sandbox-prototype-20261128.md`.
