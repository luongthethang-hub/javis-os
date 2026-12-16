---
type: workflow
name: Nghiệm thu bắt buộc trước khi chốt việc
slug: nghiem-thu-bat-buoc
status: 'off'
group: Vận hành
description: "Lập phiếu tiêu chí, đối chiếu đầu ra thật, để agent kiểm định độc lập chấm; chưa đạt thì không chuyển bước."
steps:
  - agent: javis-core
    task: |-
      Lập phiếu nghiệm thu cho việc: {{input}}. Ghi mã việc, đầu ra mong đợi, phạm vi, quyền thực tế, danh sách tiêu chí bắt buộc quan sát được (mỗi tiêu chí phải kiểm được bằng file, dòng, mã trả về hoặc số đo), bằng chứng cần có, và người nghiệm thu độc lập.
      Không đặt tiêu chí dễ đạt. Thiếu tiêu chí thì đề xuất và ghi rõ đang chờ chủ xác nhận.
    max_retries: 1
  - agent: javis-core
    task: |-
      Đối chiếu đầu ra thật với phiếu ở {{prev}} và yêu cầu gốc {{input}}. Không dựa vào lời báo của người làm.
      Trả bảng: tiêu chí | bằng chứng (file:dòng, mã, số) | đạt hay không | lỗi còn lại | điều kiện thử lại.
      Chỉ dùng trạng thái: ĐANG LÀM, CHỜ NGHIỆM THU, KHÔNG ĐẠT, CHƯA ĐỦ BẰNG CHỨNG, ĐẠT.
      Không ghi ĐẠT khi thiếu bằng chứng. Kết thúc bằng 1 dòng: việc bị chặn và bước tiếp duy nhất.
    verify_agent: kiem-dinh-van-hanh-doc-lap
    max_retries: 1
---

# Nghiệm thu trước khi chốt

Tách "đã làm xong" khỏi "đã được nghiệm thu đạt". Còn tiêu chí bắt buộc chưa đạt hoặc chưa đủ bằng chứng thì không chuyển sang bước phụ thuộc.

Hai bước: lập phiếu tiêu chí, rồi đối chiếu đầu ra thật và để agent kiểm định độc lập chấm.

Quy trình đang `off` để chủ xem trước. Bật ở trang Quy trình khi đã đồng ý cách chấm. Bật quy trình không đổi quyền của agent nào.
