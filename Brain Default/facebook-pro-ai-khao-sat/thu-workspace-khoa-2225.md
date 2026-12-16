# Thử workspace và khóa — bước #2225

Thời gian máy 2026-12-06 10:20 +07. Không sửa nguồn, không thay ACL, không thao tác tab/debugger hay Facebook, không tải hoặc chạy extension.

## Workspace và phép thử
Tạo thư mục mới `facebook-pro-ai-khao-sat/workspace-thu-khoa-c1513b87412549bdb0adf7415e1450dc/`, chỉ chứa `writer.lock`, chưa sao chép mã. PowerShell tạo file bằng `[IO.File]::Open(path, CreateNew, ReadWrite, FileShare.None)`, thử mở lần thứ hai với `Open, ReadWrite, FileShare.None` trong cùng tiến trình, rồi đóng handle thứ nhất và mở lại.

Kết quả: `while-locked: denied MethodInvocationException`; `after-release: acquired`. Đây chỉ chứng minh xung đột mở file cùng tiến trình trong thời gian handle còn mở; chưa thử khác tiến trình và chưa chứng minh lỗi cụ thể ngoài exception bọc. Khóa đã được giải phóng sau phép thử. Khóa một file KHÔNG khóa các file còn lại trong thư mục; muốn dùng làm mutex phải có mọi bên ghi tự nguyện phối hợp và giữ handle suốt thao tác. Chưa chứng minh Bridge tuân thủ; không thể coi workspace là độc quyền.

`icacls` cho thấy quyền kế thừa Modify của nhiều SID và nhóm CodexSandboxUsers, SYSTEM/Administrators/Admin Full. Không thay quyền; tên thư mục ngẫu nhiên không ngăn bên cùng quyền ghi. Chưa xác minh được mọi bên ghi hay quyền truy cập thực tế của các worker.

## Bridge và tab
`javis_task(op=list)` hiện chỉ trả một việc đang chạy `t_f5885b768700` xây Fanpage, không trả ba việc Bridge; danh sách này không chứng minh chúng không chạy ở kênh khác. Snapshot lịch sử và giới hạn xem `kiem-tra-workspace-bridge-2206.md`; chưa có xác nhận trực tiếp của Bridge về phạm vi ghi hay cơ chế khóa.

`fb_ext_status` hiện connected=true, paused=false, safe_mode=false, pending_commands=0, active_fb_url là một trang Facebook; đây là trạng thái Bridge chứ không xác định chủ tab, debugger hay bảo đảm không dùng chung. Chrome browser PID 6276 không có cờ remote-debugging trên command line; có các tiến trình renderer extension, song không ánh xạ được extension/tab/owner và việc không có cờ không loại trừ chrome.debugger. Không attach hay điều khiển Chrome để thăm dò.

## Kết luận
Chưa đạt cổng độc quyền workspace lẫn xác minh không dùng chung tab/debugger. Cần cơ chế bắt buộc hoặc được tất cả writer xác nhận phối hợp, kiểm tra khóa giữa các tiến trình trong toàn thời gian ghi, cùng tài nguyên trình duyệt riêng hoặc chứng cứ điều phối chủ sở hữu tab/debugger. Không suy luận cổng cách ly mạng; nhánh QA phụ trách. Không sửa hay kiểm thử extension.