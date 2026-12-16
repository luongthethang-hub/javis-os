---
type: workflow
name: Xây dựng thương hiệu cá nhân đa nền tảng
slug: xay-dung-thuong-hieu-ca-nhan
status: 'off'
group: Marketing
description: "Biến 1 ý gốc thành gói nội dung 4 định dạng, chấm độc lập, rồi giao đúng một phiếu duyệt."
steps:
  - agent: javis-core
    task: |-
      Nhận ý gốc trong {{input}}. Chọn đúng 1 luận điểm sắc, bỏ góc sáo rỗng, và nêu 3 dữ kiện phải kiểm trước khi viết.
      Xuất bản nháp 4 định dạng tiếng Việt: (1) bài Facebook 400 đến 600 chữ, mở bằng một câu gây dừng lướt, (2) kịch bản video 45 giây viết theo nhịp nói, (3) dàn ý video dài 5 mục, (4) tin Zalo dưới 300 chữ chốt một hành động.
      Không dùng em dash, không bịa số liệu. Ghi rõ chỗ nào cần chủ xác nhận.
    max_retries: 1
  - agent: javis-core
    task: |-
      Chấm bản nháp ở {{prev}} theo 4 điểm: (a) mọi số liệu và tên riêng có nguồn, hoặc phải hạ thành câu hỏi mở, (b) 4 định dạng giữ đúng một luận điểm và một giọng, (c) không em dash, không từ sáo rỗng, (d) CTA rõ ở Facebook và Zalo.
      Sửa đúng các mục chưa đạt, không viết lại từ đầu. Ghi 1 dòng những gì đã sửa.
    verify_agent: kiem-dinh-van-hanh-doc-lap
    max_retries: 1
---

# Gói nội dung 4 kênh

Một ý gốc vào, một gói ra. Bước 1 viết, bước 2 tự chấm và sửa, agent khác kiểm độc lập.

Đạt thì ghi gói vào `reports/noi-dung/<YYYYMMDD>-<slug>.md` và tạo đúng một phiếu trong `reports/duyet/` (nội dung nguyên văn, kênh sẽ đăng, giờ đăng đề xuất). Chưa đạt sau 1 lần sửa thì vẫn giao phiếu nhưng ghi rõ `CHƯA ĐẠT` và lý do, không tự đăng, không đăng lại ở kênh khác.
