# Kiểm định độc lập checklist an toàn tương tác khẩn v1

- Mã việc: FB-FAH-EMERGENCY-INTERACTION-GATES-V1; đối tượng: `reports/facebook-fitness-at-home-emergency-interaction-safety-gates-v1.md` v1.0.
- Người lập checklist: Kiểm định an toàn vận hành độc lập; người kiểm độc lập: Đo lường hiệu quả nội dung Facebook. Không đánh giá hoặc tự duyệt báo cáo KPI do người kiểm lập.
- Phán quyết: **CHƯA ĐỦ BẰNG CHỨNG** để nghiệm thu checklist chính thức: chưa có bằng chứng người giao chốt tiêu chí trước thực hiện. Nội dung kiểm được có thể dùng tham khảo tạm thời, không thay phê duyệt, không mở freeze. Trạng thái vận hành độc lập: **CHƯA ĐỦ BẰNG CHỨNG; RETEST NOT RUN**.
- Phạm vi: đọc trực tiếp tài liệu trong vault; E1 là đọc nội dung tệp, không phải tự xác minh hiện trạng Facebook, issue, test hay build. Không thao tác Facebook, không gọi read/scroll/reload, không gửi hay thay cấu hình.

## Đối chiếu theo tiêu chí đề xuất và nguồn

| Nội dung kiểm | Kết quả | Bằng chứng trực tiếp và giới hạn |
|---|---|---|
| Mã việc, người lập, đầu ra, tiêu chí và bằng chứng | ĐẠT về sự hiện diện trong artifact | Checklist § đầu và bảng: có mã, version, người lập, từng cổng, nguồn, bằng chứng và điều kiện dừng; người nghiệm thu được chỉ định bằng bước hiện tại. |
| Tiêu chí chốt trước thực hiện | CHƯA KIỂM / THIẾU BẰNG CHỨNG | `skills/quy-trinh-nghiem-thu-bat-buoc/SKILL.md` yêu cầu người giao xác nhận tiêu chí trước khi tuyên bố đạt; checklist ghi tiêu chí đề xuất, chưa có bằng chứng chốt. Không tự thay thế phê chuẩn. |
| Phân biệt reviewer độc lập, phê duyệt ngoài | ĐẠT về thiết kế | Skill yêu cầu người nghiệm thu khác người tạo và QA không thay quyền phê duyệt; checklist tách QA khỏi các quyết định đăng, bình luận, Inbox, lịch và cấu hình. Không đồng nghĩa đã được duyệt. |
| Preflight và identity | ĐẠT về bao phủ | Checklist retest `reports/facebook-fitness-at-home-safe-mode-readonly-retest-checklist-v1.md` §3–4: status, inspect không URL, Safe Mode, pending, writes, URL, warning, composer và canonical surface. Cần lưu JSON có timestamp; canonical ID không suy từ URL. |
| Giới hạn retest và fail-safe | ĐẠT về bao phủ | Nguồn retest §5–9: một command, tối đa một nhịp scroll, bằng chứng delta hoặc sentinel/height, accounting parser, hậu kiểm, dừng sai surface/timeout/reload. Không được diễn giải guard pass là extraction pass. Không coi các cổng này là đã chạy. |
| Không nhầm trạng thái bản sửa | CHƯA ĐỦ BẰNG CHỨNG runtime | `reports/facebook-fitness-at-home-urgent-bridge-status-1919-v1.md` ghi snapshot issue OPEN/Backlog, chưa xác minh build và surface sai; đây là báo cáo thứ cấp được đọc, không phải issue/Bridge hiện hành tự đo. Ngoài ra `reports/facebook-bridge-closed-loop-closure-packet-20261128.md` mô tả checkpoint có regression 6/6 nhưng chưa live xác minh; `reports/facebook-bridge-qa-handover-cham-soc-20261128.md` mô tả một trace patch khác còn negative test lỗi. Không mặc định hai trace cùng build hay quy kết chắc chắn cho #1919; cần đối chiếu trace, hash, build đang nạp và test liên quan trước retest. |
| Căn cứ ba ca nghiệm thu | CẦN LÀM RÕ diễn đạt | `reports/hien-chuong-van-hanh-cong-ty-cam-v1.md` §7 đặt 1 ca thật, 1 ca nhiễu, 1 ca biên do reviewer độc lập nghiệm thu làm điều kiện **nhân rộng quy trình**, không nói bắt buộc trước từng tương tác đơn lẻ. Checklist đặt trong hàng vận hành tự động/phê duyệt; nếu dùng như yêu cầu nghiêm hơn cho mọi vận hành, cần đánh dấu là tiêu chí bổ sung đề xuất và được người giao chốt, không gán trực tiếp cho §7. Không hạ ngưỡng hiện tại. |
| Workflow off và chống tự cấp quyền | ĐẠT về trích nguồn | `workflows/cham-soc-fanpage-facebook.md` ghi `status: off`, đăng sau phê duyệt; checklist không yêu cầu tự bật. Trạng thái tệp không chứng minh mọi cơ chế vận hành khác đều đang tắt. |
| Dữ liệu thực và bảo mật | ĐẠT về thiết kế | Checklist yêu cầu nguồn quan sát thật, ẩn dữ liệu và không coi parser 0 là Page trống. Chưa kiểm ca nội dung thật hoặc quyền live. |

## Tồn đọng và điều kiện xem xét lại
1. Trưởng nhóm trình người giao xác nhận các tiêu chí đề xuất; tác giả checklist làm rõ phạm vi §7 như trên, sau đó reviewer khác tác giả kiểm lại đúng phiên bản.
2. Người phụ trách kết nối và kỹ thuật cung cấp bằng chứng cùng trace: issue/PR, bản sửa, phiên bản/hash thực sự đang nạp, feature flags, test và snapshot preflight mới; đối chiếu các hồ sơ kỹ thuật khác trace thay vì lấy kết quả 6/6 làm bằng chứng bản sửa #1919 đã đạt.
3. Chỉ khi tất cả cổng mở freeze theo checklist được xác minh và QA độc lập cho phép mới xem xét một retest chỉ đọc; mọi hành động công khai, gửi Inbox, lịch hoặc thay cấu hình vẫn cần phê duyệt riêng đúng phạm vi. Chưa kiểm hay thực hiện retest trong báo cáo này.
