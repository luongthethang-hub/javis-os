---
name: Tuyển sinh hạng B (pilot chờ chủ duyệt)
slug: pilot-tuyen-sinh-hang-b
status: inactive
supplied_data_only: true
execution_guard:
  enabled: true
  wall_seconds: 45
  idle_seconds: 20
  max_model_stages: 1
  required_input_fields: [brief]
contract_steps:
  - id: draft
    agent: pilot-tuyen-sinh-hang-b
    max_retries: 0
    require_first_line: CHỜ CHỦ DUYỆT
    task: |-
      Dòng đầu ghi CHỜ CHỦ DUYỆT. Với dữ kiện {{input}}, soạn một bản nháp tư vấn hạng B bằng tiếng Việt. Bên dưới ghi báo cáo cho chủ gồm dữ kiện đã dùng, thông tin cần xác nhận và quyết định cần duyệt. Dừng tại đây.
---