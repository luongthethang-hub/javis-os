---
source: chat 2026-12-06 (386dfb0e)
---
# Javis v2 - Hợp đồng vận hành mới (2026-12-06)

## Chuyện gì đã xảy ra
Chủ (L0) báo Javis "làm việc loanh quanh", sửa luật nhiều lần không đạt. Nguyên nhân đo được trên đĩa ngày 2026-12-06:

1. Luật nạp mỗi lượt quá nặng: `AGENTS.md` 12.7 KB, `CLAUDE.md` 13.3 KB, `memory/MEMORY.md` 20.5 KB (vượt trần ~20.000 ký tự), cộng role block `agents/javis-core.md` và 20 skill được bơm vào. Tổng trên 50 KB luật trước khi làm việc.
2. `javis-core.md` cũ khai 23 skill (router chỉ bơm 20) và ra lệnh đi tìm tool không tồn tại: `javis_search_tools`, 12 tool `fb_ext_*`, `javis_antigravity_delegate`, A2A Bus. Sau quyết định một-agent 2026-12-04 các đường này đã chết nhưng luật vẫn bắt "tự quét trước khi kết luận thiếu" và "cấm trả lời thụ động", nên model thử vòng thay vì dừng.
3. 19 agent mang cùng một khối boilerplate "Lõi Siêu Nhận Thức" chứa đúng hai lệnh trên; 2 skill `meta-cognition-kernel` và `meta-cognition-channel-ops` vẫn phát tán chúng cho 41 chỗ khai skill.
4. 7 workflow viết theo đội hình 8 thành viên cũ (grok, codex, antigravity, perplexity, dola, deepseek) chưa ánh xạ sang slug thật. 2 workflow còn ở trạng thái bật nên chạy im lặng không ra việc. Nhiều workflow kết ở `CHỜ CHỦ DUYỆT` mà không có bước sau khi duyệt.
5. `AGENTS.md` §10b bắt mọi agent mang đủ 5 skill và khối nghiệm thu, làm phình mọi cộng sự.

## Đã đổi (2026-12-06)
- `agents/javis-core.md` viết lại thành Hợp đồng vận hành v2: 4 luật cứng (dừng sớm 2 lần, không bịa, 1 câu hỏi, không gọi tool không tồn tại), khuôn báo cáo 6 dòng, vòng duyệt khép kín bằng phiếu `reports/duyet/` + mã `DUYỆT <mã>`, kỷ luật bộ nhớ, ranh giới kỹ thuật. Skills 23 xuống 6. Bỏ `seed_sha` để file thuộc về chủ.
- `AGENTS.md` §12 thay bằng Lõi điều hành; §10b hạ yêu cầu skill và nghỉ script `ap_dung_cong_nghiem_thu.py`.
- 19 agent: thay khối "Lõi Siêu Nhận Thức" bằng khối `## Lõi điều hành` trỏ về javis-core.
- 2 skill meta-cognition viết lại thành v3.6/v2: bỏ lệnh quét lại, bỏ Antigravity, bỏ `fb_ext_*`, thêm điều kiện dừng. Đã đồng bộ mirror `.claude/skills`.
- 3 workflow marketing viết lại theo cùng hợp đồng: `xay-dung-thuong-hieu-ca-nhan`, `cham-soc-fanpage-facebook`, `cham-soc-khach-hang-zalo-inbox`. Chỉ dùng `javis-core` và `kiem-dinh-van-hanh-doc-lap`, mỗi bước `max_retries: 1`, `verify_agent` khác người làm, không giả vờ có tool Meta.
- 4 workflow chết chuyển sang `workflows/.disabled/` kèm README nêu thiếu gì để bật lại: san-xuat-video-ngan-1-phut, xay-kenh-tiktok-youtube, tuong-tac-facebook-tu-dong-co-kiem-soat, red-blue-team-review.
- Loop `Javis/loops/bao-cao-ngay.md`: 1440 phút, owner_chat `telegram:1894254685`, báo cáo ≤ 15 dòng, không mở việc mới.
- Máy kiểm `Javis/scripts/kiem_tra_luat_javis.py`: 7 luật C1..C7 trên agent, workflow, loop, skill.

## Bằng chứng đã kiểm
- Handler `/loops` và `/background` trả về loop `bao-cao-ngay` enabled true, notify true (máy chủ đang chạy, không cần restart).
- Lượt thật 1 (10:39, agent javis-core, host ops-check): trả đúng khuôn 6 dòng và ghi thật `reports/bao-cao-2026-12-06.md` 1053 bytes.
- Lượt thật 2 (agent `truong-nhom-cham-soc-facebook`, host ops-check-2): xem `chat-test-3.json` trong thư mục backup.
- Máy kiểm sau sửa: `FAIL=0 WARN=4 PASS=7`, exit 0. WARN còn lại: 3 agent thân 6.0 đến 6.9 KB, 1 dòng phủ định ở javis-core.
- Backup trước khi sửa: `D:\AI AGENT\Hệ thống\javis-backup\20261206-1041` (434 file, 3.0 MB).

## Còn mở
- `MEMORY.md` 20.487 ký tự, vượt trần ~20.000: dòng T2 mới nhất có thể bị cắt khi nạp. Cần một lượt gộp riêng.
- 4 workflow đã tắt: muốn dùng video/TikTok/Facebook phải ánh xạ lại model và có tool kênh thật.
- Chưa có tool Meta Ads, Messenger, Zalo trong hệ: chăm sóc khách hiện chạy trên dữ liệu chủ dán vào.
- `settings.json` còn một key dự phòng dạng plaintext; `Javis/kanban.json` chỉ là bản sao đọc được.
