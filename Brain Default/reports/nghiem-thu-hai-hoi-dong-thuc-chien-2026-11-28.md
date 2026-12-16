# Nghiệm thu độc lập hai hội đồng sau ca thực chiến

- Task nghiệm thu: `t_3c26a5d5fdeb`
- Trace ca thực chiến: `councils-field-test-20261128`
- Thời điểm: 2026-11-28 UTC+7
- Nguyên tắc cố định: chỉ KEEP khi đầu ra dựa trên dữ liệu thật, có bằng chứng kiểm chứng và giải quyết vấn đề thực tế. Không dùng trạng thái tự báo XONG làm bằng chứng ĐẠT.

## 1. Hội đồng Huấn luyện - Teacher Agent

- Nhóm đã xác minh: `tm_398ab42dc2571a64`
- Ca thực chiến: `t_8160f3f31f2b`
- Kết luận: **KEEP**

### Đối chiếu tiêu chí cố định

1. **Dựa trên dữ liệu thật: ĐẠT.** Ca kiểm đọc trực tiếp `reports/facebook-fitness-at-home-consolidated-report-vi-v1.md`, `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md`, `teacher-agent/hoc-vien/hv-001-cam/golden-tests.jsonl`, `teacher-agent/evolution/kiem-tra-schema.py` và `teacher-agent/lich/lo-trinh-30-ngay-v1.md`.
2. **Có bằng chứng kiểm chứng: ĐẠT.** Ca chỉ ra các sai lệch có thể đối chiếu: claim cuộn thực tế thiếu telemetry; claim không phải Group cần hạ mức kết luận; golden test thực tế dùng schema `cap/nhom/D` trong khi validator yêu cầu `tang/loai/d_level`; lộ trình ghi mục tiêu E0 nhưng chưa có kết quả chạy.
3. **Giải quyết vấn đề thực tế: ĐẠT.** Các lỗi bằng chứng đã được phản ánh trong bản hợp nhất v2: `reports/facebook-fitness-at-home-consolidated-report-vi-v2.md` dòng 18, 33, 65 và 72-77 hạ claim cuộn, giữ ID lead/capability ở NOT CHECKED, thêm điều kiện telemetry và khóa retry. Đây là thay đổi kiểm soát vận hành thật, không chỉ là báo cáo lý thuyết.
4. **Không dựa vào tự báo XONG: ĐẠT.** Phán quyết dựa trên nội dung file nguồn và sự thay đổi quan sát được từ v1 sang v2, không dựa vào trường `status` của Kanban.

### Evidence refs

- `Javis/kanban.json`: bản ghi `t_8160f3f31f2b`, kết quả ca kiểm và danh sách nguồn.
- `reports/facebook-fitness-at-home-consolidated-report-vi-v1.md`: ứng viên đầu vào.
- `reports/facebook-fitness-at-home-consolidated-report-vi-v2.md`: bản sau QA, đặc biệt các dòng 18, 33, 60-77 và 79-87.
- `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md`: dữ liệu runtime/parser, đặc biệt các dòng 35-47 và 74-95.
- `teacher-agent/hoc-vien/hv-001-cam/golden-tests.jsonl`: schema dữ liệu thực tế.
- `teacher-agent/evolution/kiem-tra-schema.py`: schema validator thực tế, dòng 78-80.
- `teacher-agent/lich/lo-trinh-30-ngay-v1.md`: các mục tiêu E0 và kế hoạch chưa chạy.

## 2. Hội đồng Hội chẩn - Doctor Agent

- Nhóm đã xác minh: `tm_62a7d5f807acdd21`
- Ca thực chiến: `t_bf2d94ac9139`
- Kết luận: **REMOVE**

### Đối chiếu tiêu chí cố định

1. **Dựa trên dữ liệu thật: ĐẠT một phần.** Ca đọc các bản ghi Kanban và artifact Teacher Agent thật để chẩn đoán ba việc bị kẹt.
2. **Có bằng chứng kiểm chứng: ĐẠT cho chẩn đoán, KHÔNG ĐẠT cho hiệu quả sửa.** Evidence refs chứng minh triệu chứng và nguyên nhân, nhưng không chứng minh bản sửa hay hồi quy đã chạy.
3. **Giải quyết vấn đề thực tế: KHÔNG ĐẠT.** Kết quả chỉ tạo `Phác đồ sửa đề xuất` và danh sách RG-01 đến RG-07. Không sửa workflow/prompt, không chạy hồi quy, và ba việc nguồn vẫn `KHÔNG ĐẠT` hoặc `CHƯA ĐỦ BẰNG CHỨNG`.
4. **Không dựa vào tự báo XONG: ĐẠT.** Phán quyết dựa trên nội dung kết quả và tool trace, không dựa vào `status: done` hay câu tự kết luận KEEP.

### Evidence refs

- `Javis/kanban.json`: task `t_bf2d94ac9139`, intent tại dòng 1171, kết quả tại dòng 1190 và tool trace từ dòng 1228.
- Chính kết quả tự ghi `Chẩn đoán chỉ đọc v1`, `CHỜ NGHIỆM THU`, ba task nguồn chưa đạt; phần sửa chỉ là đề xuất và ca hồi quy bắt buộc.
- `javis_team job(team=tm_62a7d5f807acdd21, task=t_bf2d94ac9139)` trả không có việc này trong nhóm. Không có bằng chứng job do chính group record thực thi.
- Không dùng các artifact Facebook của ca Teacher Agent làm bằng chứng cho Doctor Agent.

## 3. Quyết định xóa và kiểm tra định danh

- **KEEP** Teacher Agent `tm_398ab42dc2571a64`. Nhóm vẫn active sau xử lý.
- **REMOVE** Doctor Agent `tm_62a7d5f807acdd21`.
- `javis_team get` xác nhận đúng tên và ba thành viên của Doctor Agent trước xóa.
- Kiểm phụ thuộc: ba agent hậu tố `-2` không thuộc nhóm khác; `Javis/index.md` ghi chưa workflow nào dùng; tìm kiếm không phát hiện workflow phụ thuộc ID nhóm.
- Đã lưu biên nhận trước xóa tại `reports/bien-nhan-remove-doctor-agent-2026-11-28.md`.
- Đã archive rồi delete với xác nhận đúng ID `tm_62a7d5f807acdd21`.
- `javis_team list(include_archived=true)` sau xóa không còn ID Doctor Agent và vẫn còn Teacher Agent active.
- Chỉ xóa group record và cuộc trò chuyện nhóm. Không xóa file agent, memory, báo cáo hoặc lịch sử.

## 4. Tự kiểm

- Hai ca nguồn hoàn tất trước nghiệm thu, nhưng không coi `done` là bằng chứng đạt.
- Mỗi hội đồng có phán quyết riêng theo cùng fixed done-criteria và evidence refs riêng.
- Teacher Agent đạt giá trị thực tế qua thay đổi artifact quan sát được, nên KEEP.
- Doctor Agent chỉ chẩn đoán và đề xuất, không sửa hoặc chạy hồi quy, nên REMOVE.
- Đã xác minh sau xóa: `tm_62a7d5f807acdd21` không còn trong danh sách kể cả archived; `tm_398ab42dc2571a64` vẫn active.
