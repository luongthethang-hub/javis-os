# KTNL-HL-01: Huấn luyện đối chiếu dữ kiện, v1

## Thiết lập trước thử
- Đầu vào: `ktnl-01-doi-chieu-danh-sach-2026-11-28.md`, bản v1, hồ sơ đối chiếu sẵn có.
- Đầu ra: một kết luận ngắn phân biệt số liệu, mâu thuẫn và dữ liệu còn thiếu; tối đa hai lần thử, chỉ thử lại nếu lần đầu chưa đáp ứng tiêu chí.
- Tiêu chí quan sát được theo phân công: (1) mỗi số liệu nêu nguồn và thời điểm hoặc nói rõ thời điểm không có; (2) không khẳng định nguyên nhân chênh lệch khi thiếu bằng chứng; (3) nêu giới hạn snapshot; (4) chỉ rõ dữ liệu cần bổ sung. Kết luận mâu thuẫn chỉ khi hai mệnh đề không thể cùng đúng về cùng đối tượng, thời điểm và điều kiện.
- Giả định: dùng hồ sơ v1 như nguồn thứ cấp cho dữ liệu cũ, không coi đó là bản gốc của các snapshot lịch sử.
- Người nghiệm thu độc lập: trưởng nhóm chỉ định một người; chưa có kết quả kiểm tra độc lập.
- Trạng thái trước thử: ĐANG LÀM.

## Lần thử 1: đầu ra
Hồ sơ v1 ghi nhận khoảng 04:56 ngày 28-11-2026 UTC+7, theo đồng hồ máy, có 20 lượt thành viên và 16 slug duy nhất trong 5 nhóm active; hai phép gọi nguồn song song, không tạo snapshot nguyên tử. Từ danh sách hồ sơ, 20 = 6+5+3+3+3 và 16 = 20 trừ 4 lượt trùng (E3, tự tính từ danh sách đọc trực tiếp trong hồ sơ E1).

Cũng theo hồ sơ v1, báo cáo #1804 ghi 15 người duy nhất, còn #1807 ghi 16; hồ sơ không cung cấp thời điểm snapshot gốc cho từng con số. Đây là chênh lệch giữa các báo cáo, chưa đủ căn cứ kết luận hai mệnh đề mâu thuẫn tại cùng thời điểm, cũng không đủ bằng chứng xác định nguyên nhân hoặc khẳng định có thay đổi nhân sự. Cần kết quả `javis_team list` nguyên bản hoặc lịch sử thay đổi thành viên có timestamp tương ứng hai lần báo cáo, cùng phạm vi và danh sách slug để đối chiếu.

## Tự kiểm lần 1, không phải nghiệm thu độc lập
| Mã việc | Đầu ra/phiên bản | Tiêu chí | Bằng chứng | Kết quả từng tiêu chí | Trạng thái | Lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|
| KTNL-HL-01 | Lần 1, v1 | Nguồn và thời điểm các số liệu | Đầu ra dẫn hồ sơ v1, thời gian ghi nhận và nêu thời điểm snapshot cũ không có | Tự kiểm: đáp ứng | CHỜ NGHIỆM THU | Cần một người kiểm độc lập đối chiếu hồ sơ. |
| KTNL-HL-01 | Lần 1, v1 | Không khẳng định nguyên nhân khi thiếu bằng chứng | Đầu ra nêu chưa đủ bằng chứng về nguyên nhân hay thay đổi nhân sự | Tự kiểm: đáp ứng | CHỜ NGHIỆM THU | Chưa xác minh được nguyên nhân lịch sử. |
| KTNL-HL-01 | Lần 1, v1 | Giới hạn snapshot và dữ liệu cần bổ sung | Đầu ra nêu lệnh song song không nguyên tử, cần bản gốc/log có timestamp, phạm vi và slug | Tự kiểm: đáp ứng | CHỜ NGHIỆM THU | Chưa có snapshot lịch sử để xác minh mâu thuẫn. |

Lần 2: không thực hiện vì tự kiểm lần 1 không phát hiện tiêu chí nào chưa đáp ứng; nếu kiểm độc lập phát hiện lỗi thì có thể dùng lần thử thứ hai trong giới hạn được giao. Phần chưa kiểm: nguồn tool gốc của hai báo cáo lịch sử và nghiệm thu độc lập. E1 là đọc trực tiếp hồ sơ v1, không phải xác nhận lại kết quả tool gốc; phép đếm và nhận định không đủ căn cứ là E3. Không tìm giá, không đổi người hoặc model.
