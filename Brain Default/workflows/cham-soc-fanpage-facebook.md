---
type: workflow
name: Chăm sóc Fanpage Facebook
slug: cham-soc-fanpage-facebook
status: 'off'
group: Marketing
description: "Từ dữ liệu chủ cung cấp: tìm bài thắng, soạn 1 bài 4-1-1, giao phiếu duyệt. Không gọi API Meta."
steps:
  - agent: javis-core
    task: |-
      Dữ liệu đầu vào do chủ cung cấp trong {{input}} (bài đã đăng, số liệu tương tác, hoặc mô tả tệp export). Hệ này KHÔNG có tool Meta Ads hay Facebook Pages, nên không được giả vờ đọc được số liệu chưa có.
      Việc phải làm: (1) liệt kê bài có số liệu tốt nhất và lý do, chỉ dựa trên số chủ đưa, (2) chỉ ra 2 khoảng trống nội dung, (3) nêu rõ dữ kiện còn thiếu nếu muốn kết luận chắc hơn.
      Không suy ra tỷ lệ chuyển đổi khi chưa có số chốt đơn.
    max_retries: 1
  - agent: javis-core
    task: |-
      Từ phân tích ở {{prev}}, soạn đúng 1 bài Fanpage theo cấu trúc 4-1-1: câu mở gây dừng lướt, phần giá trị hoặc câu chuyện thật, CTA dẫn tới inbox hoặc Zalo. Kèm 1 mô tả ảnh minh họa bằng lời.
      Giọng tự nhiên, câu ngắn, không em dash, không bịa số. Độ dài 400 đến 600 chữ.
    verify_agent: kiem-dinh-van-hanh-doc-lap
    max_retries: 1
---

# Nhịp Fanpage

Chạy tay khi chủ có dữ liệu mới. Không tự đăng, không tự trả lời bình luận.

Xong thì ghi vào `reports/noi-dung/<YYYYMMDD>-fanpage.md` và tạo một phiếu trong `reports/duyet/` ghi rõ: bài nguyên văn, giờ đề xuất, và 1 dòng rủi ro (claim chưa kiểm, tên riêng chưa xác nhận). Không có phiếu thì không được đăng.
