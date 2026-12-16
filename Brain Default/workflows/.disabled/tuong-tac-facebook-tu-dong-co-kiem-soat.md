---
type: workflow
name: Tương tác Facebook tự động có kiểm soát
slug: tuong-tac-facebook-tu-dong-co-kiem-soat
status: 'off'
group: Marketing
description: Tự phát hiện bài phù hợp, phản hồi theo quyền thường trực, đo hiệu quả và đề xuất cải tiến có kiểm soát.
steps:
  - agent: chuyen-gia-kenh-ket-noi-facebook
    task: "Xác minh kết nối, URL nguồn, loại bề mặt và danh tính Facebook từ {{input}} bằng nguồn sống. Soi controls, không suy diễn từ tên tab. Trả CHANNEL_OK kèm bằng chứng hoặc BLOCKED. Thiếu nguồn hay không xác minh chắc chắn danh tính thì dừng, không tự chọn profile thay Fanpage."
    tools: [fb_ext_status, fb_ext_discover_pages, fb_ext_channel_registry, fb_ext_inspect_controls]
    max_retries: 1
  - agent: ky-su-dom-dieu-huong-facebook
    task: "Nếu {{prev}} là CHANNEL_OK, đọc bài từ URL hoặc từ khóa trong {{input}}. Chỉ quét khi DOM ổn định; lọc trùng bằng post_id hoặc permalink kết hợp content_hash. Bỏ quảng cáo, bài cũ, ngoài chủ đề và bài đã xử lý. Giữ tối đa 5 phiếu gồm URL, tác giả, tuổi bài, 300-600 ký tự, tín hiệu, điểm liên quan, lý do và rủi ro. Không gửi DOM/HTML đầy đủ, không dùng random delay để giả người."
    tools: [fb_ext_open_url, fb_ext_read_page, fb_ext_scan_trending]
    max_retries: 1
  - agent: chuyen-gia-noi-dung-cong-dong-facebook
    task: "Từ {{prev}}, chọn tối đa 1 bài vượt ngưỡng mục tiêu trong {{input}}. Soạn 1 phản hồi tự nhiên, hữu ích, đúng ngữ cảnh, không bịa trải nghiệm, không spam và không CTA ép buộc. Trả URL, danh tính, nội dung cuối, lý do, confidence và action_mode=send. Không đủ căn cứ thì SKIPPED."
    max_retries: 1
  - agent: ky-su-qa-an-toan-extension
    task: "Kiểm định độc lập {{prev}} với {{input}}. Xác nhận đúng URL, đúng danh tính, không trùng lịch sử, nội dung phù hợp, confidence đạt ngưỡng, tối đa 1 hành động và không có checkpoint, CAPTCHA, cảnh báo hay rate limit. Quyền thường trực của chủ cho phép gửi khi mọi cổng đạt. Trả đúng JSON {\"pass\":true|false,\"reason\":\"...\",\"url\":\"...\",\"identity\":\"...\",\"text\":\"...\",\"action_mode\":\"send\",\"standing_authorization\":true|false}. Không xác minh được bất kỳ điều kiện nào thì pass=false."
    max_retries: 1
  - agent: dieu-hanh-tuong-tac-facebook
    task: "Thực thi gói JSON ở {{prev}}. Nếu pass=false, standing_authorization=false hoặc thiếu trường thì SKIPPED. Soi controls lần cuối; chỉ send=true khi URL, nội dung và danh tính khớp chính xác, không có cảnh báo và hạn mức còn cho phép. Mỗi lượt tối đa 1 bình luận. Không thử lại lượt ghi nếu kết quả bất định."
    tools: [fb_ext_inspect_controls, fb_ext_comment_post]
    verify_agent: ky-su-qa-an-toan-extension
    max_retries: 0
  - agent: chuyen-gia-do-luong-facebook
    task: "Đánh giá kết quả thực thi ở {{prev}} và trace của lần chạy. Ghi số bài quét, số bài hợp lệ, lý do loại, token đầu vào ước tính nếu có dữ liệu, độ trễ nếu có dữ liệu, trạng thái gửi và lỗi. Đề xuất tối đa 3 thay đổi cho trọng số, ngưỡng hoặc bước xử lý. Không bịa KPI và không tự sửa workflow, agent, quyền, lịch chạy hay rào an toàn."
    max_retries: 1
updated: '2026-11-28'
---
# Tương tác Facebook tự động có kiểm soát

## Phạm vi quyền thường trực
- Workflow được bật và có thể tự gửi tối đa 1 bình luận mỗi lần chạy khi toàn bộ cổng xác minh đạt.
- `source_url` hoặc nguồn tìm kiếm, `acting_identity`, tiêu chí bài, tuổi tối đa và ngưỡng liên quan vẫn là đầu vào bắt buộc.
- Quyền thường trực không thay thế quyền gateway, hạn mức Extension hoặc chính sách Meta.

## Cơ chế tối ưu
- Ưu tiên lọc, chống trùng và chấm điểm cục bộ trước khi gửi nội dung cho AI.
- Mỗi lần chạy đo trace thực tế và tạo tối đa 3 đề xuất cải tiến có bằng chứng.
- Chỉ áp dụng thay đổi workflow sau kiểm thử hồi quy và phê duyệt riêng; không tự sửa mã hoặc tự mở rộng quyền.

## Rào an toàn
Workflow không bypass checkpoint, CAPTCHA hoặc hệ thống chống spam. Không giả lập hành vi người dùng, không like, follow, kết bạn hàng loạt và không tự tạo lịch lặp. Dừng khi sai danh tính, cảnh báo, kết quả ghi bất định hoặc công cụ lỗi.