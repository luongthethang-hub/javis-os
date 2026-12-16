# Ranh giới sửa và khảo sát đọc/điều hướng Facebook Pro AI

## Kết luận bước
Chưa xác minh được quyền ghi độc quyền cho `D:\AI AGENT\Extension Chrome\Facebook Pro AI\content.js` so với công việc Bridge và người đang sửa luồng tương tác. Dừng sửa theo điều kiện bước giao: không sửa bản gốc, bản sao, Bridge hoặc Chrome; không tạo bản sao lưu mới chứa credential tiềm ẩn, không có patch nên không có rollback sửa đổi. Bản sao bốn file là bằng chứng khảo sát, không phải backup khôi phục đầy đủ extension (thiếu icon và chưa xác nhận đầy đủ các tệp). Chưa có test runtime cho bản sửa vì không có bản sửa.

## Bằng chứng về tranh chấp chưa được loại trừ
- `content.js` đồng thời chứa điều hướng, trích xuất, logic tương tác (`:97–119`, `:231–277`, `:385–428`, `:760–896`); đồng đội đang phụ trách tương tác có thể cần sửa cùng file. Chưa có thỏa thuận phân vùng đoạn mã/khóa file hoặc thông tin về tiến trình ghi của họ.
- Kanban kiểm tra lượt này: `t_3ac5bee43154` đang chờ trả lời; `t_e2e1397799b5` và `t_a65ef37fefd0` đang chờ chọn sau tự kiểm chưa qua. Danh sách không cho biết các đường dẫn sẽ được ghi khi tiếp tục, nên không xác nhận độc quyền hoặc kết luận rằng có xung đột thực tế.
- `fb_ext_status` chỉ đọc: Bridge kết nối tại `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`, tab Facebook trang chủ, `safe_mode=false`, pending 0. Khác thư mục không chứng minh an toàn với cùng tab, debugger và tài khoản; trạng thái này không chứng minh extension Pro AI hoạt động.

## Phát hiện tĩnh liên quan đọc và điều hướng
- `source/content.js:250–255`: sau hơn 30 lượt `humanReadScroll` không có lượt like thành công, gọi `location.reload()`; `:876` chỉ đặt lại bộ đếm khi like thành công. `:932–938` khôi phục cấu hình đã lưu rồi khởi động vòng lặp, vì thế có nguy cơ lặp reload khi bật; chưa kiểm chứng runtime.
- `:97–118,760–765`: checkpoint/login bị xếp vào trang sai và gọi history.back hoặc quay về feed; không phải dừng bảo toàn trạng thái. Không thử checkpoint thật.
- `:385–400`: trích xuất ưu tiên React Fiber nội bộ, duyệt `child || sibling` tối đa 40 bước, nếu không có nội dung dùng toàn bộ `innerText`; có nguy cơ thiếu hoặc lẫn nội dung UI/bình luận, chưa xác thực DOM thực tế. `:423–427` chỉ quan sát `div[role=article]` không lồng nhau; có thể bỏ sót biến thể khác.
- `:231–247` cuộn window nhưng không báo delta thực, còn `:250–277` không kiểm tra đã cuộn được; chưa chứng minh đây là nguyên nhân lỗi Bridge `SCROLL_NO_DELTA`, vì đây là hai mã khác nhau.
- Bản sao chứa giá trị nghi credential tại `content.js:12`; không đưa giá trị vào báo cáo, không chia sẻ hoặc commit; chủ sở hữu cần kiểm tra và thu hồi/luân chuyển nếu là khóa thật.

## Điều kiện tiếp tục đề xuất
1. Thống nhất với người phụ trách tương tác quyền ghi chính xác `content.js`, thời gian và thứ tự tích hợp; xác nhận các việc Bridge không tiếp tục ghi hoặc tương tác cùng tab/debugger trong thời gian kiểm thử. Không đổi trạng thái các việc khác khi chưa được phép.
2. Sau khi có ranh giới, tạo backup toàn bộ các file cần sửa ở vị trí hạn chế truy cập, ghi hash trước sửa và kiểm tra khôi phục trên bản tạm; giữ nguyên credential, không in vào log. Rollback bằng phục hồi đúng file backup và so hash; không ghi đè thay đổi mới của người khác.
3. Kiểm thử fixture cô lập không mạng: checkpoint/login dừng không chuyển trang, điều hướng SPA và queue, DOM article lồng/ẩn/thiếu text, delta cuộn bằng 0, giới hạn thử và reload. Chỉ test live đọc khi xác nhận extension/tab đúng, tắt và xác minh cơ chế tự tương tác; không gửi nội dung đi AI hay click like/comment.

Không có bằng chứng runtime Pro AI, xác minh danh tính tài khoản, hay bằng chứng sửa thành công trong bước này.
