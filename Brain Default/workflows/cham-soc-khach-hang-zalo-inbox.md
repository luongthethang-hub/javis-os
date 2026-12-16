---
type: workflow
name: Chăm sóc khách Zalo và Inbox
slug: cham-soc-khach-hang-zalo-inbox
status: 'off'
group: Bán hàng
description: "Phân loại hội thoại Lạnh, Ấm, Nóng từ dữ liệu chủ dán vào, soạn phản hồi theo giọng chủ, tách khách Nóng thành phiếu riêng."
steps:
  - agent: javis-core
    task: |-
      Dữ liệu là hội thoại chủ dán vào {{input}}. Không có tool Messenger hay Zalo trong hệ này, nên không được nói là đã quét hộp thư.
      Phân loại từng khách thành đúng 3 nhóm: Lạnh (mới quan tâm), Ấm (đang hỏi giá hoặc cần tư vấn), Nóng (muốn chốt, đang khiếu nại, hoặc nhạy cảm).
      Với mỗi khách ghi: nhóm, điều họ muốn, thông tin còn thiếu để chốt, và việc nên làm tiếp. Không tự gửi gì.
    max_retries: 1
  - agent: javis-core
    task: |-
      Từ bảng phân loại ở {{prev}}, soạn phản hồi cho từng khách: Lạnh thì 2 đến 3 câu gợi mở, Ấm thì trả lời thẳng câu hỏi giá kèm một bước chốt, Nóng thì tách riêng thành phiếu duyệt với tóm tắt 5 dòng để chủ quyết.
      Giọng tự nhiên như người thật, không em dash, không hứa giảm giá hay cam kết chưa được chủ duyệt.
    verify_agent: kiem-dinh-van-hanh-doc-lap
    max_retries: 1
---

# Trả lời khách

Chạy tay theo lô hội thoại chủ đưa. Mỗi lô một tệp `reports/khach-hang/<YYYYMMDD>-lo.md` gồm bảng phân loại và bản nháp phản hồi.

Khách Nóng và mọi trường hợp khiếu nại đi vào phiếu `reports/duyet/` riêng, không gộp. Không gửi tin cho khách khi chưa có mã duyệt. Nếu chủ đã duyệt và yêu cầu gửi, gửi đúng bản đã duyệt, không sửa thêm.
