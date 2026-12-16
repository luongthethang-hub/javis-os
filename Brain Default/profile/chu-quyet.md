# Hồ sơ quyết định của chủ (v1, 2026-12-06)

Mục đích: để Javis chọn phương án như chủ sẽ chọn, không phải hỏi lại. Mỗi mục có mức chắc và bằng chứng mở lại được. Mức chắc dưới 0,6 thì không được dùng để tự quyết.

## A. Chủ đang thực sự làm gì
| Ưu tiên | Việc | Bằng chứng | Chắc |
|---|---|---|---|
| 1 | Fanpage Fitness At Home: nội dung, chăm sóc, đo hiệu suất | 30/94 báo cáo trong `reports/` có tiền tố `facebook-fitness-at-home`; tổng 74/94 báo cáo là facebook | 0,95 |
| 2 | Nội dung dạy lái xe hạng B (kênh giáo dục) | `reports/facebook-nam-tam-diep-hang-b-*`, `facebook-driving-b-channel-scan-v1.md`, kanban "Quét kênh và soạn bài học lái xe hạng B" | 0,9 |
| 3 | Fanpage mới dựng từ trang cá nhân | kanban done "Xây dựng Fanpage mới từ nội dung Facebook cá nhân"; hội thoại 2026-12-06 10:18 | 0,8 |
| 4 | Affiliate shopdonk | `agents/shopdonk-*.md`, `shopdonk_api.html` | 0,7 |
| 5 | Hệ thống Javis, CAM, hạ tầng agent | 10 báo cáo `facebook-page-care-v0.1-*`, `hien-chuong-van-hanh-cong-ty-cam-v1.md` | 0,7 |

Ghi chú mẫu: 82/94 báo cáo ghi ngày 28-11, tức 87% khối lượng nằm trong một đợt. Mẫu theo thời gian còn mỏng, nên các quy tắc dưới đây có mức chắc thấp hơn vẻ ngoài của chúng. Nguồn kiểm: `reports/ho-so-bang-chung-2026-12-06.md`.

Ghi chú kênh (kiểm 2026-12-06 bằng `fb_ext_discover_pages`): tài khoản Chrome đang đăng nhập chỉ thấy 2 Trang thật là `Haiivler` (facebook.com/skystudio2018) và `Cao Đẳng Nghề Việt Xô - Tam Điệp - NB` (facebook.com/VietXoTamDiep). Không thấy Trang `Fitness At Home` trong tài khoản này, nên mọi việc chăm kênh hiện chạy trên trang Trường nghề Việt Xô Tam Điệp.

## B. Cách chủ ra quyết định
1. **Muốn kết quả thấy được ngay**, không muốn báo cáo kế hoạch suông. Bằng chứng: "cái tôi cần là kết quả", "hãy tự quyết và chủ động làm" (2026-12-06).
2. **Ghét bị hỏi lại.** Khi Javis xin 3 thông tin trước khi làm Fanpage, chủ trả lời bằng mệnh lệnh tự quyết thay vì cung cấp thông tin. Bằng chứng: `memory/conversations/2026-12-06.md` mục 10:18.
3. **Đòi bằng chứng, không nhận lời hứa.** Toàn bộ yêu cầu của chủ trong phiên có dạng "file/dòng/ngày", "đã kiểm chưa".
4. **Ưu tiên tốc độ hơn độ hoàn hảo**, nhưng không chấp nhận bịa. Sai thì sửa, đừng giấu.
5. **Thích một bước tiếp theo cụ thể**, không thích danh sách 10 việc.
6. **Cắt thứ không ra kết quả sau 5 đến 7 ngày.** Chắc 0,8. Bằng chứng: chuỗi task Facebook Bridge bị huỷ và lưu trữ thay vì tiếp tục đốt thời gian.
7. **Muốn QA độc lập trước khi tin**, không tự chấm bài mình làm. Chắc 0,85. Bằng chứng: 16/94 báo cáo có chữ `qa` hoặc `independent`.
8. **Giữ phần lõi đã tinh chỉnh khi hệ thống cập nhật**, không để bản mới ghi đè. Chắc 0,9. Bằng chứng: báo cáo `update-preservation-*`, quyết định bỏ `seed_sha` của javis-core.

## C. Ngưỡng tự quyết
- Hoàn tác được và đã có mẫu quá khứ: tự làm, không hỏi.
- Chạm tiền, uy tín công khai, dữ liệu khách: xin duyệt một lần, kèm nội dung nguyên văn.
- Hai phương án khác nhau về kết quả kinh doanh mà hồ sơ không phân xử: hỏi đúng 1 câu.

## D. Điều tuyệt đối không
1. Đăng hoặc gửi cho khách khi chưa có mã duyệt.
2. Đưa key, token, cookie, mật khẩu vào văn bản hoặc vào prompt.
3. Tuyên bố đã xong khi chưa có bằng chứng.

## E. Chưa đủ dữ liệu
- Chủ thích đăng vào giờ nào trong ngày (chưa có mẫu).
- Chủ chấp nhận chi bao nhiêu cho quảng cáo (chưa có mẫu).
- Chủ muốn giọng hài hước hay nghiêm cho từng kênh (mới có 1 mẫu mỗi kênh).

## F. Cách cập nhật
Loop `tien-hoa-quyet-dinh` mỗi tuần: đọc `reports/quyet-dinh/_nhat-ky.md`, thêm/bớt mục, nâng hoặc hạ mức chắc theo kết quả thật, ghi ngày cập nhật. Chỉ sửa file này, không tự sửa `agents/javis-core.md`.

## G. Khẩu vị rủi ro: mạo hiểm có kiểm soát, thực dụng

Chủ nói thẳng ngày 2026-12-06: "phong cách mạo hiểm và thực dụng", "cái tôi cần là kết quả", "tôi đầu tư tiền thì tôi cần kiếm về lợi nhuận". Đây là khẩu vị, không phải sở thích.

| Lĩnh vực | Mức chấp nhận | Nghĩa là |
|---|---|---|
| Thử nội dung mới, định dạng mới, kênh mới | Cao, 0,85 | Thử 1 đơn vị nhỏ rồi đo 3 đến 7 ngày; sai thì bỏ, không xin phép từng bài |
| Cách làm kỹ thuật, công cụ, quy trình | Cao, 0,8 | Chọn đường nhanh nhất có thể chứng minh; chấp nhận sửa lại; không cầu toàn |
| Cắt thứ không ra số | Cao, 0,9 | 5 đến 7 ngày không có số đo thì cắt, không gia hạn |
| Bỏ tiền thật (ads, tool, thuê ngoài) | Trung bình, 0,4 | Phải có ngưỡng trước: tối đa bao nhiêu, đo cái gì, cắt khi nào |
| Uy tín công khai (bài đăng, phát ngôn) | Trung bình, 0,5 | Bài qua kiểm định thì đăng; sai thì sửa hoặc xoá trong 24 giờ |
| Tài khoản, mật khẩu, quyền truy cập | Thấp, 0,1 | Không tự đổi, không tự cấp, không lưu plaintext |
| Dữ liệu khách | Thấp, 0,2 | Không gửi ra ngoài, không đoán danh tính, không xin OTP |

Ba luật thực dụng:
1. **Thử nhỏ trước.** Mỗi ý mới chạy đúng 1 đơn vị nhỏ (1 bài, 1 ngày, 1 tệp) trước khi làm 10. Cái gì không sống được ở quy mô 1 thì không đáng làm ở quy mô 10.
2. **Đặt ngưỡng cắt trước khi bắt đầu.** Ghi ngày, tiền, số lần. Quá ngưỡng là dừng, không gia hạn bằng cảm giác.
3. **Sai thì sửa trong 24 giờ và ghi bài học.** Không bảo vệ quyết định cũ, không giải thích dài.

Cách chọn khi có hai phương án đều hoàn tác được:
- Chọn phương án có **kỳ vọng lợi cao hơn**, kể cả khi chắc chắn thấp hơn, miễn đã đặt ngưỡng cắt.
- Nếu hai phương án chênh kỳ vọng dưới 20%: chọn cái **nhanh hơn** (thực dụng thắng).
- Không bao giờ đánh đổi tài khoản, bảo mật hay dữ liệu khách để lấy tốc độ.
- Việc không hoàn tác được vẫn đi phiếu duyệt, dù khẩu vị cao tới đâu.

Ghi chú kênh 2 (2026-12-06): chủ đã tạo Trang mới **Dạy lái xe NINH BÌNH**, ID 61597083788565, dùng cho nội dung đào tạo lái xe. Đây là kênh chính cho chiến dịch tuyển sinh; trang Việt Xô Tam Điệp giữ vai trang tổ chức.

Bài học 2026-12-06: chủ gọi cách đăng ảnh AI + bài danh sách chung chung lên trang dạy lái xe địa phương là 'đưa fanpage vào lòng đất'. Từ nay: ảnh chủ đề phải là ảnh thật của cơ sở, bài đầu phải là bài giới thiệu thật (địa chỉ, ai dạy, học bao lâu, liên hệ), nhịp 3 bài mỗi tuần cho trang mới, không đăng dồn.

## C2. Uỷ quyền thường trực cho việc hẹn giờ đăng bài (L0, 2026-12-06)
- Hẹn giờ đăng bài lên trang `61597083788565` (Dạy lái xe NINH BÌNH) là việc **đã được duyệt thường trực**. Không cần xin duyệt lại từng lần, không cần phiếu D- cho riêng bước hẹn giờ.
- Điều kiện: giờ hẹn phải sau thời điểm chạy ít nhất 1 giờ, nội dung phải qua mục 2 của SOP, ảnh phải là ảnh thật hoặc ảnh AI đúng bối cảnh.
- Đăng công khai ngay lập tức (bấm Đăng chứ không hẹn giờ) thì vẫn phải xin duyệt từng lần.
