---
type: workflow
name: Nghiên cứu đối thủ qua web công khai
slug: nghien-cuu-doi-thu-web
group: Marketing
description: "Tìm đối thủ bằng tìm kiếm web, đọc trang công khai của họ, dựng bảng so sánh có nguồn. Không cần đăng nhập Facebook."
steps:
  - agent: javis-core
    task: |-
      Chạy đúng ba truy vấn bằng `javis_web_search` (limit 6 mỗi truy vấn): (1) "học lái xe hạng B Ninh Bình", (2) "trung tâm dạy lái xe Tam Điệp", (3) "thi bằng lái B2 Ninh Bình học phí".
      Ghi tất cả kết quả vào `reports/kinh-doanh/doi-thu-web-<YYYYMMDD>-tho.md` dưới dạng bảng: truy vấn | tiêu đề | URL | đoạn trích.
      Không lọc bớt, không tóm tắt thay. Nếu một truy vấn lỗi thì ghi rõ lỗi đó.
    max_retries: 1
  - agent: chuyen-gia-doi-thu
    task: |-
      Từ bảng thô ở {{prev}}, chọn 3 đến 5 đơn vị là đối thủ thật (cùng khu vực hoặc cùng dạy hạng B). Với mỗi đơn vị, gọi `javis_web_fetch` đọc trang chủ hoặc trang học phí của họ.
      Dựng bảng: đơn vị | khu vực | hạng đào tạo | học phí công bố | kênh liên hệ/CTA | điểm mạnh nội dung | nguồn URL.
      Sau bảng: 3 khoảng trống trang của chủ khai thác được, và 3 việc làm được trong 7 ngày có số đo.
      Lưu vào `reports/kinh-doanh/doi-thu-web-<YYYYMMDD>.md`. Chỗ nào không đọc được ghi `KHÔNG ĐỌC ĐƯỢC`, không suy đoán.
    max_retries: 1
  - agent: chuyen-gia-doi-thu
    task: |-
      Tự soát bảng ở {{prev}}: mỗi dòng có URL nguồn thật chưa, học phí có đúng như nguồn ghi không, có suy doanh thu hay số học viên không, 3 việc có số đo không.
      Sửa chỗ sai, giữ chỗ đúng, không viết lại từ đầu.
    verify_agent: kiem-dinh-van-hanh-doc-lap
    max_retries: 1
---

# Đối thủ qua nguồn công khai

Đường không cần đăng nhập Facebook: dùng tìm kiếm web và đọc website, trang tuyển sinh, bài báo của đối thủ. Số liệu fanpage (người theo dõi, tương tác từng bài) chỉ có khi có phiên Facebook, dùng `fb_doi_thu.py` sau.

Đạt khi: có bảng thô, có bảng phân tích 3 đến 5 đơn vị kèm URL, có 3 khoảng trống và 3 việc. Không đạt thì ghi rõ dừng ở đâu.
