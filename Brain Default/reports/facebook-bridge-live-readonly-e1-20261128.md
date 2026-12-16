# Kiểm chứng live chỉ đọc — Facebook Bridge

Trace: facebook-bridge-reload-loop-fix-20261128. Một lần gọi đọc; không retry. Thời điểm 20261128 theo ngữ cảnh tác vụ; không khẳng định giờ hệ thống.

## Lệnh tái lập qua Javis MCP
1. `fb_ext_status({})`
2. `fb_ext_read_page({"url":"https://www.facebook.com/profile.php?id=100090963493728","limit":5})`
3. `fb_ext_status({})`

Lưu ý: đọc chuyển tab Facebook tới URL được chỉ định; không thực hiện đăng, bình luận, gửi inbox hay đổi tài khoản. Gọi lại sẽ điều hướng/đọc live, không phải fixture.

## E1 — trạng thái trước
`connected:true, paused:false, safe_mode:true, active_fb_url:"https://www.facebook.com/", pending_commands:0, writes_last_hour:0, max_writes_per_hour:12`.

## E1 — kết quả đọc thực
```json
{"url":"https://www.facebook.com/profile.php?id=100090963493728","channel_type_detected":"profile_or_page","page_name":"Quản lý trang","surface":{"surface_type":"management_shell","identity_text":"Quản lý trang","canonical_url_observed":"","page_id_evidence_url":"https://www.facebook.com/profile.php?id=100090963493728","expected_identity":{"page_id":"","name":""},"identity_verified":false,"identity_mismatch_reason":null,"confidence":"high","evidence":["management_label:quan ly trang"]},"navigation_events":[{"type":"navigate","start_time":0,"duration_ms":1446.6000000089407,"url":"https://www.facebook.com/profile.php?id=100090963493728"}],"reload_count":0,"scroll_proof":[],"article_diagnostics":[{"article_index":0,"scan_pass":1,"fingerprint":"a55edc429","visible":true,"text_length":0,"has_message":false,"has_permalink":false,"has_timestamp":false,"accepted":false,"rejected_reason":"WRONG_SURFACE_MANAGEMENT_SHELL","selector_stage":"start","surface_type":"management_shell"},{"article_index":1,"scan_pass":1,"fingerprint":"a4feb7c20","visible":true,"text_length":0,"has_message":false,"has_permalink":false,"has_timestamp":false,"accepted":false,"rejected_reason":"WRONG_SURFACE_MANAGEMENT_SHELL","selector_stage":"start","surface_type":"management_shell"}],"articles_seen":2,"accepted_count":0,"rejected_count":2,"posts_count":0,"posts":[],"ok":false,"error_code":"WRONG_SURFACE_MANAGEMENT_SHELL","stop_reason":"WRONG_SURFACE_MANAGEMENT_SHELL"}
```

## E1 — trạng thái sau
`connected:true, paused:false, safe_mode:true, active_fb_url:"https://www.facebook.com/profile.php?id=100090963493728", pending_commands:0, writes_last_hour:0, max_writes_per_hour:12`.

## Nhận định và giới hạn
- Live có kết nối, nhưng bề mặt đang là management shell, identity_verified=false; URL chứa ID yêu cầu không chứng minh identity thực sự đã xác minh. Hai article bị loại; không đọc được bài thật. Không suy ra Trang trống hay có nội dung sẵn đăng.
- `reload_count:0` là telemetry của một lần gọi, không chứng minh không có vòng reload ngoài khoảng quan sát. `scroll_proof:[]` không chứng minh telemetry cuộn hoạt động, cũng không chứng minh mọi cuộn đều được ghi nhận; do dừng ở shell chưa kiểm thử được cuộn feed.
- Không có bằng chứng phiên bản/hash extension đang nạp khớp patch trên đĩa. Kết quả live không nghiệm thu toàn bộ bản vá, không chứng minh anti-ban đầy đủ hay tương thích ngược. Chỉ ghi nhận chỉ số writes không đổi và Safe Mode bật trước/sau.
