---
type: workflow
name: Nghiên cứu fanpage đối thủ
slug: nghien-cuu-doi-thu
group: Marketing
description: "Thu thập 3 đến 5 fanpage đối thủ bằng script, phân tích thành bảng có số, rồi kiểm định độc lập trước khi giao việc."
steps:
  - agent: javis-core
    task: |-
      Chạy bằng shell: `python "Javis/scripts/fb_doi_thu.py" --keyword "{{input}}" --max-pages 5 --out "reports/kinh-doanh/doi-thu-<YYYYMMDD>.json"`.
      Chép nguyên văn mã trả về. Nếu mã 2 (chưa đăng nhập Facebook) thì dừng ngay, trả đúng một dòng `BỊ CHẶN: Chrome debug chưa đăng nhập Facebook`, không thử lại, không thay bằng dữ liệu đoán.
    max_retries: 0
  - agent: chuyen-gia-doi-thu
    task: |-
      Từ tệp JSON ở bước trước, dựng bảng so sánh 3 đến 5 trang theo `skills/nghien-cuu-doi-thu/SKILL.md`: tên, theo dõi, nhịp đăng, 3 bài mạnh nhất, dạng bài, CTA, và một dòng cho trang của chủ.
      Nêu đúng 3 khoảng trống khai thác được trong tuần này và 3 việc làm được trong 7 ngày. Lưu vào `reports/kinh-doanh/doi-thu-<YYYYMMDD>.md`.
    max_retries: 1
  - agent: chuyen-gia-doi-thu
    task: |-
      Tự soát lại bảng ở {{prev}}: mỗi dòng có URL nguồn chưa, có suy đoán doanh thu hay học phí không, có chép nguyên văn bài đối thủ không, 3 việc đề xuất có số đo không.
      Sửa đúng chỗ sai, không viết lại từ đầu. Giữ nguyên phần đã đúng.
    verify_agent: kiem-dinh-van-hanh-doc-lap
    max_retries: 1
---

# Nghiên cứu đối thủ

Ba bước: thu thập bằng script, phân tích bằng chuyên gia đối thủ, soát độc lập bằng agent kiểm định.

Đạt khi: có tệp JSON, có bảng markdown có nguồn, có 3 khoảng trống và 3 việc. Không đạt thì ghi rõ dừng ở đâu và vì sao.
