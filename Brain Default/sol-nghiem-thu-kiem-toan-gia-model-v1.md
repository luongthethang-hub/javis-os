# KT-GIA-01: Nghiệm thu độc lập báo cáo #1805, phiên bản 1

Người kiểm: Sol. Phạm vi: kiểm tĩnh bản báo cáo #1805, đọc trực tiếp danh mục nhóm/trợ lý qua `javis_team` và trang công khai https://shopdonk.com/api. Không kiểm toàn bộ nhật ký, hóa đơn, hiệu quả Facebook hay chạy thử hành vi. Người nghiệm thu độc lập sản phẩm kiểm toán: Sol; bản kiểm tra này chưa được nghiệm thu độc lập. E1: trực tiếp đọc đầu ra; E3: suy luận từ đầu ra; các khẳng định theo báo cáo khác không tự coi là E1 của nguồn gốc.

| Tiêu chí | Bằng chứng | Kết quả |
|---|---|---|
| Đủ đúng 5 nhóm hoạt động | E1: `javis_team list` trả 5 active, tên trùng 5 nhóm trong #1805. | Đạt kiểm tra số lượng và tên tại thời điểm gọi, không đánh giá chất lượng phân loại. |
| Đủ toàn bộ cộng sự | E1: `list_agents` có 22 danh mục; `list` có 19 lượt trong 5 nhóm, suy ra E3: 16 người duy nhất, 6 ngoài nhóm. #1805 nêu đủ 16 vai trong nhóm và 6 ngoài nhóm theo nhóm chức năng nhưng không định danh từng người ngoài nhóm; chưa đối chiếu nhật ký từng cá nhân. | CHƯA ĐỦ BẰNG CHỨNG về kiểm toán từng cá nhân; số 15 ở #1804 không được dùng kết luận thay đổi nhân sự. |
| Giá model, đơn vị, giá và thời điểm hoặc phiên bản | E1: đọc trực tiếp trang công khai, cột giá VND nhưng bảng hiện “Đang tải model…”, không có dòng giá; #1805 dẫn phiên bản JS `20261127-readable1` và 401 theo báo cáo khác, chưa tự kiểm nguồn 401. | CHƯA ĐỦ BẰNG CHỨNG: không có model/đơn vị/giá cụ thể. Không chứng minh bảng giá thực tế không tồn tại. |
| Từng phân loại có bằng chứng, bao gồm đầu ra, lỗi, tài nguyên, tác động Facebook | E1: #1805 có phân loại và ví dụ đầu ra chung; nêu thiếu quyết toán và tác động. E1: danh sách hiện hiển thị cấu hình gpt-6.1-terra, không chứng minh model chạy thực tế. Chưa kiểm độc lập từng artifact, lỗi và mức tiêu thụ. E3: chưa thể xác nhận hợp lý từng phân loại hoặc tối ưu chi phí. | CHƯA ĐỦ BẰNG CHỨNG. |
| Tối đa 5 bullet | E1: #1805 gồm đúng 5 bullet. | Đạt kiểm tĩnh. |
| Đúng một gói thay đổi cần duyệt | E1: bullet cuối nêu một gói thử tối đa 2 lần/người và đối chiếu giá bằng phiên đăng nhập; không đổi roster/model. | Đạt về cấu trúc, không đồng nghĩa được duyệt hoặc xác định được chi phí. |
| Không suy đoán giá, tác động; giữ trạng thái phù hợp | E1: #1805 ghi thiếu giá, chi phí và tác động; kết luận chưa đủ bằng chứng. Các phân loại tạm thời chưa được xác minh độc lập. | Đạt kiểm tĩnh cách trình bày giới hạn; chưa xác nhận toàn bộ cơ sở dữ kiện. |

**Trạng thái tổng: CHƯA ĐỦ BẰNG CHỨNG**, chưa nghiệm thu nội dung kiểm toán và chưa xác nhận tối ưu chi phí. Điều kiện thử lại: lấy bảng giá có model/đơn vị/giá, thời điểm hoặc phiên bản từ phiên được phép; đối chiếu từng người, nhóm với nhật ký đầu việc, chi phí quyết toán và số liệu tác động Facebook; làm rõ 15/16 theo cùng thời điểm. Không triển khai thay đổi hay chạy thử phát sinh chi phí trước phê duyệt.

Sample Input: bản #1805, danh mục 5 nhóm và danh mục trợ lý, trang giá công khai. Expected Output: xác định được mọi nhóm/người, giá có đủ bốn trường và phân loại có chứng cứ; tối đa 5 bullet, một gói duyệt. Ca biên: thành viên thuộc nhiều nhóm chỉ đếm một lần; giá hiển thị “đang tải” không phải giá 0; thiếu tác động không suy ra không có tác động. Pass khi mọi tiêu chí bắt buộc có chứng cứ đối chiếu; thiếu chứng cứ là CHƯA ĐỦ BẰNG CHỨNG.
