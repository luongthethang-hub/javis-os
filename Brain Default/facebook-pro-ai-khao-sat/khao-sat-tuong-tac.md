# Khảo sát tĩnh luồng tương tác Facebook Pro AI

Phạm vi: bốn file trong `facebook-pro-ai-khao-sat/source/`, không chạy extension, không sửa nguồn gốc hay tương tác Facebook. Bản sao không có icon.png theo thông tin bước sao chép, nên không dùng bản sao này để kết luận khả năng cài đặt của bản gốc.

## Mục đích và thiết kế quan sát được
- `manifest.json`: MV3, content script trên Facebook, quyền storage/debugger và host rộng; `content.js:413-428,760-776,792-896` theo dõi bài feed, lọc bài, tương tác cảm xúc và bình luận AI; có UI bật/tắt, giới hạn và cấu hình (`content.js:622-660,723-755`).
- `content.js:290-329`, `background.js:160-227`: gửi nội dung bài vào AI OpenRouter/Gemini, lưu tóm tắt theo tác giả trong IndexedDB (`background.js:26-51`). Cần xem xét quyền riêng tư trước khi dùng dữ liệu thực.
- Tài liệu `Info + change log.txt` mô tả v30, nhưng manifest là v31.2, background header v33.0 và content header v33.4; không thể coi tài liệu v30 là mô tả chính xác phiên bản mã này. Ví dụ tài liệu nêu Groq/Gemini, mã hiện dùng OpenRouter/Gemini.

## Phát hiện xác nhận bằng đọc mã, chưa kiểm thử thực tế
1. **Chuỗi trông như API key được gán sẵn:** `content.js:11-12` chứa giá trị trong `apiKeyGemini` dù bước quét sơ bộ không phát hiện. Không chép giá trị vào báo cáo. Chưa xác minh đó là key thật hoặc còn hiệu lực; cần coi là bí mật tiềm ẩn, hạn chế truy cập bản sao và chủ sở hữu kiểm tra/thu hồi hoặc xoay khóa nếu hợp lệ.
2. **Báo thành công không đáng tin:** `background.js:54-80` nuốt lỗi attach, CDP và timeout; `background.js:106-116,121-153` vẫn trả success sau các lệnh; `content.js:565-578` không kiểm tra phản hồi gõ/gửi hay trạng thái bình luận mà trả true, và dòng 891-892 tăng bộ đếm. Đây là lỗi đường xử lý lỗi tĩnh; chưa chứng minh một bình luận thực tế bị mất.
3. **Gõ thiếu ký tự:** `background.js:130-143` thỉnh thoảng gửi Backspace sau khi chèn đoạn nhưng không chèn lại ký tự bị xóa, dù chú thích nói sửa lỗi. Có thể làm sai nội dung bình luận; chưa chạy để xác nhận trong DOM thực.
4. **Đếm/ngày và cấu hình có thể mất khi ghi gần nhau:** `content.js:60-65` dùng một timer chung và mỗi lần ghi chỉ lưu object mới nhất; các lời gọi khác nhau như dòng 875 và 892 có thể hủy nhau nếu trong vòng 3 giây. Đây là lỗi logic có điều kiện, chưa đo tần suất thực tế.
5. **Chuyển tab detach nhầm đối tượng:** `background.js:15-23` chú thích gỡ debugger khỏi tab bị ẩn, nhưng query tab đang active và detach tab đó. Hệ quả thực tế phụ thuộc trạng thái debugger và tab.
6. **Thiếu kiểm soát trước khi tương tác:** luồng `content.js:792-896` chọn bài từ feed và tự tạo/gửi nội dung khi chạy; không thấy đối chiếu URL bài cụ thể, danh tính thực hiện, QA hay nội dung đã duyệt trong luồng này. Giá trị mặc định `autoComment: true`, `dailyLimit: 800` tại dòng 8-16; mặc định chạy là false nhưng storage có thể khôi phục trạng thái đã bật tại dòng 932-938. Không phù hợp quy trình tương tác có kiểm soát; chưa xác minh trạng thái cài đặt hiện tại.
7. **Xử lý checkpoint không dừng hẳn:** `content.js:97-119,581-586,760-765` nhận diện URL checkpoint là sai trang rồi điều hướng quay lại feed, không phải cơ chế dừng/chờ chủ kiểm tra. Đây là quan sát mã, không kiểm thử checkpoint.

## Bridge, ranh giới sửa và kiểm thử an toàn
- Kiểm tra Kanban hiện tại: `t_3ac5bee43154` chờ trả lời sau khi đọc được 4 article nhưng không trích xuất được bài và cuộn `SCROLL_NO_DELTA`; `t_e2e1397799b5` và `t_a65ef37fefd0` kẹt chờ chọn sau tự kiểm chưa qua. Danh sách không cho biết chính xác file nào đang được giữ hoặc có thể được ghi khi các việc tiếp tục, nên không chứng minh không có tranh chấp.
- Kiểm tra trạng thái Bridge chỉ đọc: đang kết nối ở `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`, tab Facebook trang chủ, `safe_mode=false`, không có lệnh chờ và không có lượt ghi trong giờ theo công cụ. Đây là Bridge, không phải bằng chứng Pro AI hoạt động hay danh tính đã xác minh.
- Ranh giới hiện tại: chỉ khảo sát bản sao `facebook-pro-ai-khao-sat/source/`; không sửa bản gốc Pro AI, Bridge, cấu hình, hay các việc đang kẹt. Trước sửa cần đối chiếu người/việc có thể ghi, xác định từng file và sao lưu/rollback; không coi thư mục riêng là bằng chứng đủ để loại trừ tranh chấp qua Chrome/tab/debugger dùng chung.
- Có thể kiểm thử an toàn bằng fixture DOM giả lập và mock Chrome/CDP/API, không gửi mạng hoặc thao tác Facebook: đường lỗi gửi, bảo toàn Unicode, lưu cấu hình đồng thời, xử lý checkpoint và kiểm soát danh tính/duyệt. Đọc DOM thực tế chỉ khi xác định đúng tab và bảo đảm không kích hoạt tự động; không bật luồng like/comment hay dùng dữ liệu thật gửi AI.

## Giới hạn
Chỉ khảo sát tĩnh; chưa xác thực UI Facebook hiện tại, runtime, kết nối API, tài khoản, an toàn hay hiệu quả. Không khuyến nghị chạy tự động trên tài khoản thật cho tới khi kiểm thử và phê duyệt riêng. Các cơ chế giả lập hành vi trong tài liệu không chứng minh an toàn hay tránh checkpoint.
