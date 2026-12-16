# Kiểm tra bổ sung điều phối Bridge và kênh Core

Nguồn đọc trong lượt: `javis_task(op=list)`, các trường trong `Javis/kanban.json` (snapshot, chỉ đọc), `javis_team(op=list/get/list_agents)`, `javis_connections`, tìm công cụ liên hệ, `fb_ext_status`, `reports/core-routing-audit-t_060bb0cd2bf4.md` và `facebook-pro-ai-khao-sat/doi-chieu-pham-vi-bridge.md`. Không thay trạng thái việc hay dùng Facebook thật.

## Ba việc
- `t_3ac5bee43154`: blocked/needs_input; metadata.agent là `ky-su-dom-dieu-huong-facebook` (Xử lý đọc & Điều hướng Facebook). Intent sửa và kiểm tra Bridge, gồm thu thập DOM và kiểm tra đọc thực tế; không có danh sách file ghi cố định. Kết quả cuối nói chưa sửa/tạo file. 
- `t_e2e1397799b5`: blocked/acceptance_failed; metadata.agent là `truong-nhom-ky-thuat-bridge` (Điều phối sửa lỗi Facebook Bridge). Intent nêu tránh hai worker cùng sửa repo, chẩn đoán/sửa/test và đọc thật; không chỉ định các file được phép ghi. Kết quả cuối nói chưa vá hoặc tạo file.
- `t_a65ef37fefd0`: blocked/acceptance_failed; metadata.agent cũng là `truong-nhom-ky-thuat-bridge`. Intent khắc phục Bridge và chăm sóc cá nhân theo phạm vi cấp; kết quả cuối nêu chưa sửa production, có cập nhật `reports/facebook-bridge-t_a65ef37fefd0.md`. Báo cáo trước ghi từng tạo bản sao `reports/facebook-bridge-t_a65ef37fefd0-copy/`; là lịch sử, không là quyền hay ranh giới tương lai.

Cả ba snapshot Kanban có `claimed_by` rỗng, `claim_expires_at=0`, `current_run_id` rỗng, `team_id`/`assignee_key` rỗng; metadata.agent cho biết trợ lý được ghi nhận, không chứng minh người đang giữ khóa, người chịu trách nhiệm tương lai hoặc độc quyền tài nguyên. Trạng thái này không chứng minh không có tiến trình ngoài Kanban; sau khi trả lời/fix, phạm vi hoạt động cụ thể và tab/debugger vẫn chưa được xác nhận. Không tự trả lời/duyệt để khởi động lại.

## Tab/debugger
`fb_ext_status` cho Bridge: connected=true, paused=false, safe_mode=false, pending_commands=0, writes_last_hour=0, active_fb_url là trang chủ; không xác định chủ sở hữu debugger hoặc tab có độc quyền. Extension Pro AI dùng `chrome.debugger` theo đối chiếu trước; chưa có bằng chứng hai extension đang tranh chấp CDP, không coi status là quyền sử dụng. Trong lượt này không điều hướng, đọc nội dung Facebook hay gắn debugger.

## Kênh Core
Danh sách connector chỉ có Graphify readonly. Danh sách nhóm/trợ lý không có Core; `javis_core_name` chỉ đặt/đọc tên, không phải kênh nhắn. `javis_team` có dispatch tới nhóm chứ không có công cụ nhắn Core; báo cáo `reports/core-routing-audit-t_060bb0cd2bf4.md` mô tả probe trên source chặn team/team_gate, không chứng minh runtime toàn hệ thống hay mọi kênh. Do chưa xác minh tuyến hai chiều, không gửi và không khẳng định đã liên hệ Core. Việc `t_7bffc9b2c74e` đã xong nhưng kết quả trong Kanban ghi **chưa gửi được Telegram**, không phải đã liên hệ Core.

## Đề xuất giảm xung đột
Chỉ làm trên workspace Pro AI riêng với một đầu mối ghi và hash baseline/rollback; không ghi Bridge, không nạp extension hay mở tab/debugger thật, test giả lập trong môi trường được chứng minh cách ly. Trước hoạt động live hoặc tiếp tục ba việc cần xác nhận đầu mối, tập file/tài nguyên, lịch và quyền độc chiếm tab/debugger; trạng thái blocked hoặc claim rỗng không thay thế được xác nhận. Cổng cách ly do QA kiểm chứng độc lập; báo cáo này không khẳng định đã đạt. Không sửa mã nguồn hoặc thay đổi hệ thống trong bước này.
