# KTNL-HL-01: Kiểm tra độc lập lần thử 1, v1

Người kiểm độc lập: Sol, không phải người tạo đầu ra. Phạm vi: kiểm tĩnh đầu ra huấn luyện và đối chiếu dữ liệu trong các hồ sơ đã lưu, không tái chạy nhiệm vụ huấn luyện, không kiểm snapshot gốc. Không kiểm giá hay cấu hình model.

Sample Input: đầu ra `ktnl-hl-01-huan-luyen-doi-chieu-v1.md`, danh sách và giới hạn trong `ktnl-01-doi-chieu-danh-sach-2026-11-28.md`, nhật ký `memory/agents/shopdonk-grok-check/runs/2026-11-28.md` và `sol-nghiem-thu-kiem-toan-gia-model-v1.md`. Expected Output: có nguồn/thời điểm hoặc ghi thiếu, không suy đoán nguyên nhân, nêu snapshot không nguyên tử và dữ liệu cần bổ sung. Ca biên: người có mặt nhiều nhóm chỉ đếm một lần; 15 và 16 khác thời điểm chưa chứng minh mâu thuẫn cùng thời điểm. Pass khi cả bốn tiêu chí quan sát được trong đầu ra, phù hợp nguồn được kiểm; thiếu nguồn gốc không được coi là xác nhận lịch sử.

| Mã việc | Đầu ra/phiên bản | Tiêu chí | Bằng chứng | Kết quả từng tiêu chí | Trạng thái | Lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|
| KTNL-HL-01 | Lần 1, v1 | Nguồn và thời điểm từng số liệu | E1: đầu ra dẫn hồ sơ v1, thời gian khoảng 04:56 theo đồng hồ máy; nêu thiếu thời điểm snapshot cũ. Hồ sơ trước ghi 15, 16; nhật ký và bản kiểm tra Sol xác nhận các báo cáo tương ứng. | Đáp ứng cách dẫn nguồn và thời điểm | ĐẠT | Chưa có output gốc của lệnh tại các lần cũ, không xác nhận tính đúng lịch sử. |
| KTNL-HL-01 | Lần 1, v1 | Không khẳng định nguyên nhân khi thiếu chứng cứ | E1: đầu ra nêu không đủ bằng chứng về nguyên nhân hoặc thay đổi nhân sự. | Đáp ứng | ĐẠT | Chưa biết nguyên nhân, chỉ thử lại kết luận lịch sử khi có nguồn gốc. |
| KTNL-HL-01 | Lần 1, v1 | Nêu giới hạn snapshot | E1: đầu ra và hồ sơ nguồn ghi hai phép gọi song song không nguyên tử; snapshot cũ thiếu thời điểm. | Đáp ứng | ĐẠT | Không chứng minh hai lần cũ cùng thời điểm. |
| KTNL-HL-01 | Lần 1, v1 | Nêu dữ liệu cần bổ sung | E1: đầu ra yêu cầu kết quả gốc hoặc lịch sử thành viên kèm timestamp, cùng phạm vi và slug. | Đáp ứng | ĐẠT | Cần có dữ liệu đó trước khi đối chiếu lịch sử. |

Kiểm dữ liệu: chạy Python độc lập trên danh sách 5 nhóm chép từ hồ sơ nguồn, exit 0, kết quả `group_sizes= [6, 5, 3, 3, 3] total= 20 unique= 16 duplicates= 4`. Đây là kiểm lại phép đếm trên hồ sơ, không phải đọc trực tiếp danh sách gốc của công cụ. E1 là đọc trực tiếp các file và output Python; E3 là kết luận từ chúng.

Kết luận: **ĐẠT cho bốn tiêu chí của đầu ra huấn luyện lần 1** trong phạm vi kiểm tĩnh và hồ sơ hiện có; không cần lần thử thứ hai để sửa các tiêu chí này. **CHƯA ĐỦ BẰNG CHỨNG** để xác định mâu thuẫn cùng thời điểm, tính chính xác của snapshot lịch sử hay nguyên nhân lệch 15/16. Chưa kiểm hành vi hoặc hiệu quả huấn luyện trên bài mới, không kết luận năng lực tổng quát đã cải thiện. Bản kiểm độc lập này chưa được người khác nghiệm thu.
