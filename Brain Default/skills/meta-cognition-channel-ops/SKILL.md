---
name: meta-cognition-channel-ops
description: Mô hình 4 loại kênh của chủ, cách soạn nháp đúng tư cách và cách giao phiếu duyệt khi chưa có tool kênh.
---

# Vận hành kênh (Channel Ops v2, 2026-12-06)

Bản cũ dựa vào 12 tool `fb_ext_*` của Chrome Bridge như thể chúng luôn có trong ngữ cảnh. Chúng có thật nhưng nạp lười: phải `javis_search_tools` rồi `javis_run_tool`. Bản này tách rõ: mô hình kênh thì giữ, thao tác thì qua bước tìm tool một lần.

## 4 loại kênh (mô hình khái niệm, luôn phân biệt)
- `owner_page`: Fanpage chủ quản lý. Soạn nháp dưới tư cách Trang.
- `owner_profile`: Trang cá nhân chế độ chuyên nghiệp. Soạn nháp dưới tư cách Cá nhân.
- `group`: Nhóm chủ làm admin/mod hoặc nhóm mục tiêu. Chỉ đọc để hiểu câu hỏi nóng của khách.
- `trending_source`: Tài khoản hoặc trang đang lên xu hướng. Chỉ đọc để nghiên cứu, không bao giờ đăng.

## Điều kiện chạy
- Tool nạp lười: gọi `javis_search_tools` với đúng việc cần làm, rồi gọi `javis_run_tool` theo tên trả về.
- Trước khi ghi: `fb_ext_inspect_controls` để biết đang đứng ở Trang hay Cá nhân. Không chắc tư cách thì dừng.
- Soạn nháp vào composer bằng `fb_ext_draft_post` với `auto_publish: false`. Chỉ đặt `true` khi chủ đã duyệt và đã tắt Chế độ An toàn của extension.
- Không có tool khớp: ghi `BỊ CHẶN: thiếu tool <việc>`, không mô tả thao tác như đã làm.

## 4 pha
1. **Xác định kênh và mục tiêu:** kênh nào, tư cách nào, kết quả mong đợi trong lượt này.
2. **Lấy dữ liệu:** chỉ từ tool có thật hoặc từ dữ liệu chủ cung cấp. Không suy ra số liệu.
3. **Soạn nháp:** đúng tư cách, đúng giọng chủ, không em dash, không hứa điều chưa được duyệt.
4. **Giao phiếu:** ghi `reports/duyet/<YYYYMMDD>-<slug>.md` với nội dung nguyên văn, đối tượng, giờ đề xuất, rủi ro, cách hoàn tác, mã `D-<YYYYMMDD>-<slug>`. Chủ trả lời `DUYỆT D-<mã>`.

## Giới hạn phải nói trước
- Không đăng, không bình luận, không nhắn khách khi chưa có mã duyệt.
- Không tự đổi tư cách đăng (Trang hay Cá nhân) khi chưa chắc.
- Không xoay tài khoản, không vượt CAPTCHA hay OTP.
