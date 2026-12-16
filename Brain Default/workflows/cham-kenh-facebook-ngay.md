---
type: workflow
name: Chăm kênh Facebook mỗi ngày
slug: cham-kenh-facebook-ngay
group: Marketing
description: "Đọc số thật của Fanpage, chọn chủ đề từ bài thắng, viết 1 bài, điền nháp vào composer, ghi sổ tiền."
steps:
  - agent: javis-core
    task: |-
      Bước đọc số, không viết bài. Gọi lần lượt và ghi lại kết quả: `fb_ext_status`, `fb_ext_inspect_controls`, `fb_page_insights`, `fb_ext_read_page` (limit 8).
      Nếu bridge chưa nối, đang tạm dừng, hoặc tư cách đang đứng là Cá nhân thay vì Trang: dừng ngay, trả `BỊ CHẶN: <lý do>` và không đi tiếp.
      Xuất bảng: 7 ngày qua reach, tương tác, follow mới; 3 bài tương tác cao nhất kèm lý do; 3 bài thấp nhất kèm lý do. Chỉ dùng số đọc được, chỗ nào không có ghi CHƯA ĐO.
    max_retries: 1
  - agent: javis-core
    task: |-
      Từ bảng số ở {{prev}} và hồ sơ chủ, chọn đúng 1 chủ đề cho hôm nay và viết 1 bài: 400 đến 600 chữ, tiếng Việt, không em dash, mở bằng câu gây dừng lướt, thân là chuyện thật hoặc kiến thức dùng được, chốt bằng đúng 1 CTA (inbox hoặc comment một từ khoá).
      Kèm 1 mô tả ảnh 2 câu. Nêu rõ bài này nhắm chỉ số nào trong 4 chỉ số: reach, tương tác, follow, inbox.
    max_retries: 1
  - agent: javis-core
    task: |-
      Chấm bản nháp ở {{prev}} theo 5 điểm: (a) đúng 1 ý, (b) câu mở có lý do để dừng lướt, (c) không claim chưa kiểm, không số liệu bịa, (d) CTA chỉ một và rõ, (e) đúng giọng chủ, không sáo rỗng, không em dash.
      Sửa đúng các mục chưa đạt, không viết lại từ đầu. Ghi 1 dòng đã sửa gì.
    verify_agent: kiem-dinh-van-hanh-doc-lap
    max_retries: 1
  - agent: javis-core
    task: |-
      Tạo đúng 1 ảnh 1080x1080 bằng `python Javis/scripts/tao_anh_bai.py --prompt "<cảnh thật, không chữ>" --out reports/noi-dung/<YYYYMMDD>-anh.png --title "<tên trang>"`. Ghi lại đường dẫn ảnh và mã trả về. Lệnh lỗi thì ghi BỊ CHẶN kèm lỗi thật.
    max_retries: 1
  - agent: javis-core
    task: |-
      Gọi `fb_ext_draft_post` với nội dung đã duyệt và `auto_publish: false`. Không đặt true.
      Rồi ghi đúng một dòng vào `reports/kinh-doanh/<YYYY-MM>.md` với: ngày, kênh, bài = 1 nháp, reach và tương tác = CHƯA ĐO, follow = CHƯA ĐO, inbox = CHƯA ĐO, chốt = 0, doanh thu = 0, chi phí = 0, ghi chú = tên bài.
      Cuối cùng tạo phiếu `reports/duyet/` để chủ bấm Đăng, kèm mã `D-<YYYYMMDD>-<slug>`.
    max_retries: 1
---

# Nhịp ngày cho Fanpage

Mỗi ngày một bài, một lần đo, một dòng sổ. Không đăng khi chưa có mã duyệt. Bài chỉ được tính là "đã đăng" sau khi `fb_ext_read_page` thấy nó trên trang.

Đạt khi: nháp nằm trong composer, sổ có dòng hôm nay, và phiếu duyệt đã giao. Chưa đạt thì ghi rõ dừng ở bước nào.
