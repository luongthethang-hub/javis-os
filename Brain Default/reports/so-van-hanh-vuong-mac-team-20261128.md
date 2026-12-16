# Sổ chung vướng mắc đội và cộng sự

Phạm vi: ảnh chụp hồ sơ được đọc ngày 28/11/2026, không phải giám sát liên tục hoặc danh mục đầy đủ. Mã việc `t_a868251ba0f5`. Trạng thái dưới đây phân biệt dữ liệu nguồn với xác minh trong lượt này.

## Vai trò theo hồ sơ

- Danh sách nhóm hiện hành `javis_team list` cho thấy Hội đồng Huấn luyện - Teacher Agent `tm_398ab42dc2571a64` đang active, trưởng `shopdonk-luna-analysis`. Đây là đầu mối huấn luyện, không chứng minh được giao chủ xử lý từng việc kẹt.
- `agents/truong-hoi-chan-doctor-agent.md` và bản `-2.md` giao hai vai trò Doctor chẩn đoán, đánh giá và đề xuất nâng cấp đội ngũ. Danh sách nhóm hiện hành không có Hội đồng Doctor active, nên chưa xác định nhóm hay cá nhân hiện chịu trách nhiệm thực tế cho mọi nâng cấp.
- Ban Vận hành liên đội `tm_5ee9d640d0039c57` active, trưởng `truong-ban-van-hanh-lien-doi`, có vai trò điều phối và chốt người nhận, không mặc định sở hữu mọi nhóm.
- Đội Kỹ thuật Facebook Bridge `tm_8d2ea541d52eab90` active, trưởng `truong-nhom-ky-thuat-bridge`. Đây là đầu mối kỹ thuật theo hồ sơ, không phải xác nhận đã nhận việc mới.

## Vấn đề và xử lý tức thời

1. **G2, hợp đồng artifact và schema lệch.** `t_e2e5b01a4ed0` hiện `blocked`. Lượt kiểm này xác nhận thiếu `teacher-agent/hoc-vien/hv-001-cam/ho-so.yaml`; dữ liệu golden hiện dùng `cap`, `nhom`, `D`, thay vì các trường nhiệm vụ yêu cầu. Báo cáo Doctor trong `Javis/kanban.json`, task `t_bf2d94ac9139`, ghi xung đột giữa chỉ trả văn bản và checker đòi tệp. Tác động: không nghiệm thu được gói, có nguy cơ ghi đè dữ liệu thật nếu tạo lại tùy tiện. Chủ việc thực tế: chưa xác định; đầu mối đề nghị: trưởng Teacher. Xử lý: đối chiếu intent và checker thực tế, thống nhất hợp đồng và schema, tạo fixture cách ly, chạy mẫu đúng/sai rồi giao kiểm độc lập. Không thay schema hoặc dữ liệu hiện hành khi chưa chốt tương thích.

2. **G5, trạng thái blocked dù kết quả cuối đã chứa lại dữ liệu.** `t_f998f654131b` hiện `blocked`. Lượt này parse trực tiếp `result` trong `Javis/kanban.json`: 20 JSONL hợp lệ, 20 ID riêng, đủ 8 khóa yêu cầu, phân bố loại 8/4/5/3; tìm thấy 5 tiêu đề kịch bản. Tác động: công việc vẫn chưa được nghiệm thu, không thể suy ra blocker hiện tại chỉ từ chẩn đoán retry cũ. Các kịch bản là thiết kế, chưa chứng minh đã diễn tập. Chủ việc: chưa xác định; đầu mối đề nghị: trưởng Teacher. Xử lý: chạy lại checker trên đúng result hiện tại sau khi kiểm cấu hình và quyền; lưu lỗi cụ thể, không sửa trạng thái thủ công. Chưa kiểm semantic đủ 35 bước hay đã chạy mock.

3. **G6, trạng thái và sản phẩm chưa đồng nhất.** `t_a8cf631f328f` hiện `done`; result ghi bản sửa chưa ghi được vì lượt chạy chỉ đọc. Tệp `teacher-agent/lich/lo-trinh-30-ngay-v1.md` có tồn tại, nhưng chưa đối chiếu nó với toàn bộ bản sửa. Tác động: `done` không chứng minh bản sửa được áp dụng hoặc đạt tiêu chí. Chủ việc: chưa xác định; đầu mối đề nghị: trưởng Teacher. Xử lý: so sánh bản tệp với result và tiêu chí, đề xuất diff; chỉ cập nhật sau khi đối soát, có bản sao và kiểm độc lập.

4. **Bridge đọc Group và chọn tab.** Task `t_fa7dae992ca3` ghi một lần đọc Group đúng URL trả 0 bài, trong khi inspect thấy 4 `article`; không URL chọn Business Suite. Đây là bằng chứng lịch sử trong kết quả task, không phải phép đo mới. Selector sai là giả thuyết, vì `read_page` chỉ cam kết Fanpage; số `article` không chứng minh toàn bộ là bài hợp lệ. Tác động: không có nội dung Group đáng tin, có thể đọc sai bề mặt. Đầu mối theo vai trò: trưởng kỹ thuật Bridge, chưa xác nhận người nhận. Xử lý ngay: không suy diễn 0 bài là Group trống; dùng URL tường minh và xác minh bề mặt trước đọc, nếu vẫn 0 thì báo không trích xuất được. Cần xem source và test fixture cô lập trước khi đề xuất hỗ trợ Group; không thay production tự động.

5. **Bridge Fanpage chưa có nghiệm thu live.** `reports/facebook-bridge-closed-loop-independent-acceptance-20261128.md` ghi QA độc lập 6/6 regression đạt, nhưng chưa đọc Page thật vì tab không đúng Page; trạng thái `CHƯA ĐỦ BẰNG CHỨNG`. Không suy rộng bản sửa Fanpage thành sửa lỗi Group. Tác động: chưa xác nhận đọc thực tế đúng phiên bản và đúng chủ thể. Báo cáo chỉ định Trưởng nhóm Chăm sóc Facebook làm next owner. Xử lý: theo handoff, kiểm Safe Mode và đúng Page ID, reload Extension một lần nếu được phép, rồi thực hiện một lượt đọc chỉ đọc; dừng nếu sai danh tính. Thay đổi production hoặc bảo mật cần phê duyệt phù hợp.

## Checklist bàn giao ngắn áp dụng ngay cho các hồ sơ trên

- Trước khi giao lại: ghi ID, phiên bản result/artifact, mode và tiêu chí checker; nếu chỉ đọc thì không đòi tạo file.
- Mỗi lần sửa result: nộp toàn bộ nội dung tự chứa; kiểm số mục, cú pháp, phần kết và đối chiếu schema.
- Nghiệm thu: ghi lệnh, mã thoát, đầu ra và người kiểm độc lập; lỗi hoặc thiếu bằng chứng thì không đổi thành đạt.
- Trước tác động production, security, xóa hoặc hành động công khai: chuẩn bị diff, kiểm cô lập, backup/rollback và trình chủ duyệt.

## Kết quả xử lý bổ sung, 28/11/2026

- **G2:** Đã chạy checker Python trích từ result G2 trên fixture tạm độc lập. Mẫu đúng exit 0; ID trùng và JSON lỗi exit 1. Checker hiện hành chạy với đường dẫn hồ sơ thật exit 1, báo không đọc được hoặc sai cú pháp; đường dẫn `ho-so.yaml` chưa có. Không ghi hay thay schema thật. Hai checker và hợp đồng kiểm Kanban không được chứng minh tương đương.
- **G5:** Đã áp dụng kiểm cấu trúc tự động lên result hiện tại: 20 đối tượng, ID duy nhất, đủ đúng 8 khóa, phân bố 8/4/5/3, D1-D5 và 5 kịch bản có đủ nhãn R0-R6. Đây là kiểm cấu trúc, không phải chấm nội dung, diễn tập hay chạy lại checker Kanban. G2 và G5 có schema khác nhau; chưa tự hợp nhất.
- **G6:** Đã tạo `reports/teacher-g6-doi-chieu-20261128.diff` so sánh file thật với toàn bộ văn bản từ tiêu đề lộ trình trong result G6. Diff có 132 dòng; chứng minh có khác biệt, không chứng minh bản nào đã được duyệt. Chưa áp bản thay thế, chưa sửa `done`.
- **Bridge:** Chạy lại fixture `node reports/facebook-bridge-independent-regression-20261128.cjs`: exit 0, 3/3 ca độc lập đạt trên source được script nạp từ đĩa. Chạy `node reports/facebook-bridge-guard-alternating-negative-20261128.cjs`: exit 1, test kỳ vọng `RELOAD_GUARD_TRIGGERED` nhưng nhận `undefined`, `updates=3`. Đây là kiểm thử mock có kỳ vọng riêng, cần kỹ thuật xác minh hợp đồng guard; không chứng minh reload live hay lỗi Group đã sửa. Tác động tiềm ẩn: chuỗi URL luân phiên có thể lọt guard theo giả định test. Chủ xử lý thực tế chưa xác nhận; đầu mối đề nghị trưởng Bridge. Xử lý tức thời: giữ freeze, tránh retry live và chuyển fixture thất bại cùng output cho đầu mối, trước khi đề xuất patch và hồi quy cô lập.
- Status chỉ đọc của Extension: connected, Safe Mode bật, URL `https://www.facebook.com/`, pending 0, writes 0/12. Không gọi đọc live, không kiểm tra phiên bản nạp. Báo cáo `reports/facebook-bridge-live-readonly-e1-20261128.md` đã có một lần live trên management shell: `identity_verified=false`, `WRONG_SURFACE_MANAGEMENT_SHELL`; không nghiệm thu feed thật hay Group.

**Tái lập Teacher:** `python -X utf8 reports/kiem-chung-vuong-mac-teacher-20261128.py` exit 0, Python 3 và PyYAML 6.0.3. Script chỉ đọc hồ sơ, ghi fixture vào thư mục tạm và tự xóa fixture; không đổi Kanban hay dữ liệu Teacher. Chạy đầu tiên lỗi assertion do mẫu regex của chính script; đã sửa và chạy lại thành công. Kiểm thử tự thực hiện, chưa có nghiệm thu độc lập.

Checklist là hướng dẫn bàn giao tại chỗ. Chưa sửa orchestration, checker production, prompt, sản phẩm Teacher hoặc Bridge. Các đầu mối đề nghị chưa được giao việc tự động. Thay đổi production, bảo mật, xóa dữ liệu thật hoặc hành động công khai cần phê duyệt; chưa có thay đổi nào như vậy.
