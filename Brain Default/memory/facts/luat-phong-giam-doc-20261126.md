---
slug: luat-phong-giam-doc-20261126
title: Luật làm việc chung Phòng Giám Đốc (bài học chung 26/11/2026)
type: rule
memory_tier: T1
provenance: darklord-distilled
evidence: E2
created: 2026-11-26
updated: 2026-11-26
decay_days: 365
tags: [fact, lien-minh-ai, phoi-hop, bai-hoc, an-toan, cam-os]
source: "project-files cam-van-hanh/bai-hoc-chung-20261126.md (Darklord, 26/11 ~18:30)"
---

# Luật làm việc chung Phòng Giám Đốc (cập nhật 26/11/2026)

Khối luật do Darklord chưng cất từ sự cố trong ngày. Có thể hợp nhất, sửa hoặc ngừng áp dụng quy tắc lỗi thời khi có lý do, phạm vi và cách hoàn tác; giữ nguồn gốc để truy vết. Quyền và chỉ dẫn cấp cao hơn vẫn được ưu tiên.

1. Mỗi repo chỉ một bên được ghi. Bên khác chỉ đọc, quét, soát, hoặc soạn bản vá trên BẢN SAO (ví dụ `D:\AI AGENT\cam-banvao-ag`) để bên giữ quyền ghi duyệt.
2. Lượt kiểm tra/giám sát chỉ đọc: không chạy pytest (kể cả `--collect-only`, vì nó ghi `logs/repair_packet.md`), không gọi `cam_monitor measure`, không bật CAM.
3. Kiểm tra đường gọi khi cần xác minh khả năng giao việc. Nếu không giao được, tự làm hoặc dùng công cụ khác trong phạm vi được phép; báo rõ bên thực hiện và kết quả thực tế.
4. Antigravity headless (`agy -p`) không được duyệt công cụ và máy không có terminal sandbox: chỉ giao việc "sinh văn bản" (nhận code trong prompt, trả unified diff hoặc bảng); bên gọi tự áp và chạy test trên bản sao. Không dùng `--dangerously-skip-permissions` cho việc giao từ CAM.
5. Codex: luôn gọi `-s read-only` khi soát (config mặc định đang là danger-full-access).
6. Việc thông thường do người thực hiện tự kiểm và cung cấp bằng chứng. Soát độc lập khi rủi ro cao hoặc chủ yêu cầu; chỉ báo đã soát độc lập khi thực sự có người hoặc model khác kiểm. "Xong" chưa phải "Đạt".
7. Không gửi dữ liệu S2 (`brains/`, accounts_pool, `*.db`, owner_feedback) hay S3 (key, token, mật khẩu) tới model hosted. Không in, không đọc file chứa key.
8. Sau khi máy khởi động lại: kiểm tiến trình chạy trùng (bridge.py bật cả từ Run key lẫn Startup) và tác vụ hẹn giờ lỗi (Sync_4h 0x800710E0).
9. Ghi vết tập trung cho quyết định, sự cố và thay đổi quan trọng; không bắt buộc ghi Sổ Cái cho mọi việc nhỏ.
10. Trước thay đổi, bảo đảm có cách khôi phục phù hợp. Với sửa nhỏ, có thể dùng cơ chế khôi phục sẵn có nếu đã xác minh; không bắt buộc tạo thêm `.bak` riêng. Với thay đổi rủi ro cao, chuẩn bị và kiểm tra phương án sao lưu, hoàn tác phù hợp trước khi thực hiện.

## Mâu thuẫn
- Bản gốc luật 1 ghi "CAM OS chỉ Doctor Agent sửa và commit". Từ 18:31 L0 cho thread Darklord "Tái cấu trúc lõi CAM OS" giữ quyền ghi (Sổ Cái `khoa-ghi:cam-os = dang-giu`), xem [[quyet-dinh-l0-20261126]] mục 4-6. Đọc luật 1 là "chỉ bên đang giữ `khoa-ghi:cam-os`". Hai cách viết giữ nguyên cả hai; L0 quyết hợp nhất.
- Trạng thái áp dụng thực tế: ghi khối này vào `~/.codex/AGENTS.md` và luật plugin của agy bị chặn lúc 21:25, nên Codex/Antigravity chưa nạp bản này.
