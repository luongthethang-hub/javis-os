# Kiểm kê luật brain Javis 2026-12-06

Chụp 10:38:48, sau khi 4 tệp bị sửa 10:37:34-40.

a/=agents, w/=workflows. AG=Antigravity, gr=grok, cx=codex, cl=claude, px=perplexity, ds=deepseek. "chết" = chuỗi:dòng. "vòng" = số câu gây vòng:dòng. "điểm chết" = kết ở chờ duyệt mà không có bước sau. * = trùng.

| tệp | kt | sk | chết | vòng | điểm chết | P |
|---|---|---|---|---|---|---|
| a/bac-si-prompt-workflow | 7276 | 7 | AG:92 | 1:90 | - | P1 |
| a/bac-si-prompt-workflow-2 * | 3512 | 7 | AG:56 | 1:54 | - | P2 |
| a/bac-si-tham-dinh | 3482 | 7 | AG:57 | 1:55 | - | P2 |
| a/bac-si-tham-dinh-2 * | 3482 | 7 | AG:57 | 1:55 | - | P2 |
| a/chuyen-gia-do-luong | 1023 | 2 | AG:25 | 1:23 | - | P3 |
| a/chuyen-gia-kenh-ket-noi | 1072 | 2 | AG:26 | 1:24 | - | P3 |
| a/chuyen-gia-noi-dung | 1134 | 2 | AG:26 | 1:24 | - | P3 |
| a/dieu-hanh-tuong-tac | 1496 | 2 | - | 0 | L22 tự cấp quyền gửi | P1 |
| a/javis-core | 3605 | 6 | - L34 là câu cấm | 0 | - | P2 |
| a/kiem-dinh-van-hanh | 3850 | 7 | AG:55 | 1:53 | - | P2 |
| a/kien-truc-su | 3899 | 7 | AG:55 | 1:53 | - | P2 |
| a/ky-su-dom-dieu-huong | 289 | 0 | - | 0 | - thân mỏng | P3 |
| a/ky-su-qa-an-toan | 237 | 0 | - | 0 | - thân mỏng | P3 |
| a/pilot-tuyen-sinh-hang-b | 142 | 0 | - | 0 | - thiếu type/slug | P2 |
| a/shopdonk-deepseek-data | 6006 | 8 | ds:30 AG:83 | 1:81 | - | P2 |
| a/shopdonk-gemini-draft | 4746 | 7 | AG:76 | 1:74 | - | P2 |
| a/shopdonk-grok-check | 6413 | 7 | gr:29 AG:94 | 1:92 | - | P2 |
| a/shopdonk-luna-analysis | 5502 | 7 | AG:79 | 1:77 | - | P2 |
| a/shopdonk-sol-test | 5326 | 7 | AG:77 | 1:75 | - | P2 |
| a/shopdonk-sonnet-review | 6975 | 7 | AG:94 | 1:92 | - | P2 |
| a/truong-ban-van-hanh | 5640 | 7 | AG:65 | 1:63 | - | P2 |
| a/truong-hoi-chan-doctor * | 3474 | 7 | AG:57 | 1:55 | - | P2 |
| a/truong-hoi-chan-doctor-2 * | 3474 | 7 | AG:57 | 1:55 | - | P2 |
| a/truong-nhom-cham-soc | 2212 | 2 | AG:33 | 1:31 | - | P3 |
| a/truong-nhom-pro-ai | 991 | 0 | - | 0 | - chờ kênh L19 | P3 |
| a/truong-nhom-bridge | 1074 | 0 | - | 0 | - chờ kênh L20 | P3 |
| w/cham-soc-ca-nhan | 196 | 0 | - | 0 | không bước sau duyệt | P2 |
| w/cham-soc-fanpage | 326 | 0 | - | 0 | thiếu bước sau duyệt | P2 |
| w/cham-soc-zalo-inbox | 354 | 0 | - | 0 | có L26 | P3 |
| w/nghiem-thu-bat-buoc | 582 | 0 | - | 0 | bước 3 xin duyệt, thiếu nhánh | P3 |
| w/pilot-tuyen-sinh-hang-b | 3 | 0 | - | 0 | dừng tại đây, không verify | P3 |
| w/red-blue-team-review | 632 | 0 | AG:9 gr:12 cl:15 px:17 | 0 | - cả 3 bước chết | P1 |
| w/san-xuat-video | 2234 | 0 | gr:9 cx:20 AG:18 | 0 | bước 6 dừng, thiếu bước sau | P1 |
| w/tuong-tac-facebook | 930 | 0 | fb_ext_:11,15,25 | 0 | tự gửi trái core L47 | P1 |
| w/xay-dung-thuong-hieu | 392 | 0 | - | 0 | thiếu bước sau duyệt | P2 |
| w/xay-kenh-tiktok | 230 | 0 | gr:9 cx:13 AG:16 | 0 | chờ duyệt, không render | P1 |

Không còn cụm gây vòng nào khác; không có mâu thuẫn 1 câu với 3 câu; mọi skill khai báo đều tồn tại.

## Nguyên nhân gốc

1. Boilerplate "Lõi Siêu Nhận Thức Chủ Động" dán vào 19 agent: "tự quét công cụ đang sống, Second Brain" cộng "đề xuất chuyển Antigravity". Slug không tồn tại, nên vừa bắt quét lại vừa trỏ đồng nghiệp chết. Xoá một lần ở nguồn.
2. Workflow chưa ánh xạ lại slug: grok, antigravity, perplexity, dola, deepseek, claude, codex đều không có tệp trong agents/. 4 workflow còn chết, 2 đang bật, chạy im lặng không ra việc.
3. Thiếu mẫu "sau khi duyệt": nhiều luồng kết ở CHỜ CHỦ DUYỆT mà không có bước kế; verify_agent trỏ slug chết hoặc do người làm tự xác nhận.

## Thứ tự sửa

1. Sửa 4 workflow P1 theo bảng ánh xạ.
2. Gỡ quyền tự gửi ở dieu-hanh L22.
3. Xoá boilerplate 19 agent, gộp 3 cặp tệp trùng.
4. Bổ sung status cho 3 workflow vừa sửa.
5. Thêm bước sau duyệt cho 4 workflow còn điểm chết.
