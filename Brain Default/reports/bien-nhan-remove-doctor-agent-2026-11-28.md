# Biên nhận REMOVE Hội đồng Hội chẩn - Doctor Agent

- Task nghiệm thu: `t_3c26a5d5fdeb`
- Ca thực chiến: `t_bf2d94ac9139`
- Nhóm xác minh: `tm_62a7d5f807acdd21`
- Tên chính xác: `Hội đồng Hội chẩn - Doctor Agent`
- Trạng thái trước xử lý: `active`
- Thành viên: `truong-hoi-chan-doctor-agent-2` (trưởng nhóm), `bac-si-tham-dinh-kiem-thu-doc-lap-2`, `bac-si-prompt-workflow-2`
- Quyết định: **REMOVE**

## Căn cứ nghiệm thu cố định

1. **Dữ liệu thật: ĐẠT một phần.** Kết quả ca đọc các bản ghi Kanban và artifact Teacher Agent thật.
2. **Bằng chứng kiểm chứng: ĐẠT cho chẩn đoán, KHÔNG ĐẠT cho hiệu quả sửa.** Kết quả chỉ nêu evidence refs cho triệu chứng và nguyên nhân. Không có bằng chứng chạy bản vá hay hồi quy.
3. **Giải quyết vấn đề thực tế: KHÔNG ĐẠT.** Ca chỉ tạo phác đồ diff đề xuất và danh sách RG-01 đến RG-07. Không sửa workflow/prompt, không chạy ca hồi quy, và vẫn để ba việc nguồn ở `KHÔNG ĐẠT` hoặc `CHƯA ĐỦ BẰNG CHỨNG`.
4. **Không dùng tự báo XONG: ĐẠT.** Kết luận REMOVE dựa trên nội dung kết quả, tool trace và trạng thái nguồn, không dựa vào `status: done`.

## Evidence refs

- `Javis/kanban.json`, task `t_bf2d94ac9139`: intent tại dòng 1171; kết quả tại dòng 1190; tool trace từ dòng 1228.
- Chính kết quả ca ghi rõ `Chẩn đoán chỉ đọc v1`, `CHỜ NGHIỆM THU`, ba task nguồn chưa đạt, và phần sửa chỉ là `Phác đồ sửa đề xuất` cùng `Kiểm hồi quy bắt buộc`.
- Tool quản lý nhóm `javis_team get`: xác nhận ID, tên và ba thành viên của nhóm.
- Tool `javis_team job` với task nguồn trả: không có việc `t_bf2d94ac9139` trong nhóm. Vì vậy không có bằng chứng đây là job do chính nhóm thực thi.

## Kiểm tra phụ thuộc trước xóa

- `javis_team list(include_archived=true)`: ba agent hậu tố `-2` chỉ xuất hiện trong nhóm `tm_62a7d5f807acdd21`, không là thành viên nhóm khác.
- `Javis/index.md` cờ sức khỏe: ba agent này chưa workflow nào dùng.
- Tìm kiếm trong vault: chỉ có tham chiếu tài liệu, lịch sử, memory và báo cáo. Không phát hiện workflow hoặc nhóm vận hành khác phụ thuộc ID nhóm.
- Việc xóa chỉ áp dụng cho group record. Không xóa file agent, memory, báo cáo hoặc lịch sử.

## Kết quả thao tác

1. Đã lưu biên nhận trước khi xóa.
2. Đã archive đúng nhóm `tm_62a7d5f807acdd21`; kiểm tra trung gian trả trạng thái `archived` cùng đúng ba thành viên.
3. Đã delete đúng nhóm đã archive với `confirm=true` theo lệnh REMOVE đã được chủ chốt trong task.
4. Đã gọi `javis_team list(include_archived=true)` sau xóa: ID `tm_62a7d5f807acdd21` không còn; Teacher Agent `tm_398ab42dc2571a64` vẫn active.
5. Phạm vi xóa: group record và cuộc trò chuyện nhóm. File agent, memory, báo cáo và lịch sử không bị xóa.
