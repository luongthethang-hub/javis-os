# Bàn giao phiên Teacher: 25/11 đến 03/12/2026 (cập nhật 22:40 03/12)

L0 làm việc trên MỘT phiên duy nhất (xem `teacher-agent/che-do-tiet-kiem.md`). Khi phiên tự nén: đọc file này + `D:\AI AGENT\lab\hang-cho\BANG.md` là đủ để làm tiếp, không hỏi lại L0.

## 1. Người dùng và luật nền
- L0 = Thắng Lee, máy DESKTOP-GRL3P0P (Windows). Gọi "anh/chị", tiếng Việt, báo cáo thang 100, lời dễ hiểu.
- Giá trị: An toàn > Trung thực > Ý định thật của L0 > Tài sản lâu dài > Hiệu quả > Tốc độ. XONG ≠ ĐẠT. L0 là người nghiệm thu cuối.
- **CẤM đụng dự án CLAUDE - Darklord** (Teacher, Doctor, LAB). Chỉ L0 gỡ lệnh cấm.
- A0 chỉ L0 làm: mật khẩu, OTP, key, tiền, mua bán. Không in, không đọc key. Không gửi key/.env/vault/brains cho model khác. Không curl|bash.
- Doctor là người ghi DUY NHẤT vào repo CAM. Mỗi bước 1 commit + smoke test thật.
- Giám sát phải có tiêu chí cụ thể (V1–V8 + thẻ 7 trục), không lan man thành "khối u".

## 2. Hệ thống và đường dẫn
| Thứ | Ở đâu |
|---|---|
| Chế độ tiết kiệm quota | vault `teacher-agent/che-do-tiet-kiem.md` (áp dụng mọi lượt) |
| Sổ việc chung (MỌI dự án) | `D:\AI AGENT\lab\hang-cho\` — `BANG.md`, `muc-tieu\`, `goi\`, `so_viec.py` (8 luật cứng, 16 test), `LUAT-SO-VIEC.md` |
| Lõi siêu nhận thức v3.6 (ứng viên) | `D:\AI AGENT\lab\loi-v3.6\` (metacog_v36.py, action_gate.py, test 21/21, redteam A+B 55/55, C 9/15) |
| Thẻ khám 7 trục | vault `teacher-agent/the-kham-7-truc.md` |
| Sổ bài học | vault `teacher-agent/bai-hoc.jsonl` (12 bài, mới nhất GT-GUARD-001, GT-BENCH-001) |
| Báo cáo soát (phiên lịch hẹn ghi) | vault `teacher-agent/bao-cao/` |
| Hồ sơ ShopDonk | vault `teacher-agent/nguon-shopdonk.md` (ĐÃ NGỪNG) |
| Mô hình CEO/Worker | vault `teacher-agent/mo-hinh-ceo-worker.md` |
| Plugin CAM 1.1.0 | 8 skill (cam-seed, cot-song, tam-hon, phuc-hoi, tien-hoa, ma-tran, triet-ly, deepseek-team-routing) |
| Dự án claude.ai | Teacher chan_014CnuGJco7pyBa6CiWRBSMs · Doctor chan_01JVAmybgMdL37gHW1jGSN7q · LAB chan_01KFyodBSQB7rCDEaqkVG4hE · Trading chan_01MCxyRJTv44ozpazyUSsTtd · Agent Gate chan_01NhKb8NHR5j3AZxgzoEsjPv · Studio chan_01Eu53AwwZ2V5h3BA4AQ6Rxa (chưa rõ mục tiêu) · Darklord (CẤM) |

## 3. Quyết định của L0 (đã chốt)
- 03/12 21:30: triển khai nâng cấp 7 trục (Doctor D0–D2, LAB L6 + bộ đề kín Codex).
- 03/12 21:58: Claude trong CAM **giữ relay apikey.fan**; **từ chối prop_5e5e1f1e**; **ngừng ShopDonk**, key sẽ xóa.
- 03/12 22:20: dựng **sổ việc chung** làm cơ chế quản lý thống nhất mọi dự án.
- 03/12 22:35: **một phiên duy nhất + chế độ tiết kiệm quota**.
- Trước đó: CEO = Claude, Worker = DeepSeek qua dsh (thử việc D1–D2; ≥ 60% việc khối lượng giao Worker). Soát khác hãng: Codex (+ DeepSeek khi có key). Grok không mua.

## 4. Đang chạy (trạng thái mới nhất xem BANG.md)
- Doctor: CAM-20261203-01..05 (D0 kiểm v3.5 lọt CAM; D1 S-gate shadow; D2 cổng test trước commit; V7 bộ đếm relay; reject prop).
- LAB: LAB-20261203-01 (L6 khung đề), -02 (Codex bộ đề kín ~60 ca; **Teacher KHÔNG được xem nội dung ca**, chỉ điểm + nhóm lỗi), -03 (gói thử Worker DeepSeek, chờ key).
- Lịch hẹn:
  - trig_017fydNLusYTuSJnbeAxTm6Y, 07:05 04/12, phiên riêng: soát Doctor + LAB, ghi `teacher-agent/bao-cao/2026-12-04-sang.md`.
  - trig_018ULWNSfCMhJDnUSRaA3YPm, 07:20 04/12, nhắc vào phiên chính: CHỈ đọc file báo cáo trên rồi báo L0, cập nhật BANG.md.

## 5. Điểm gần nhất
- CAM 80/100 theo V1–V8 (26/11). Lần sau chấm bằng thẻ 7 trục; ghi rõ đã đổi thang.
- Lõi v3.5: 42/100. v3.6 tự chấm khoảng 73, chưa kiểm chéo.
- LAB khởi động: 48/100 (LAB tự chấm 55).

## 6. Chờ L0 (14 việc, đã gửi danh sách lúc 22:27)
1. Xóa key ShopDonk + gỡ trong Javis. 2. Nhập key DeepSeek vào dsh. 3–4. Trading: margin mode + vốn, Edge Triage, 3 quyết định (Track 2 DCA, Evolution Gate, "sống sót trước"). 5. Agent Gate: đặt claude-sub làm mặc định (khuyên có). 6. Cho Javis nhận việc qua sổ việc. 7. Gắn thẻ 7 trục vào hướng dẫn Teacher/Doctor. 8. Bật Auto memory? 9. Duyệt thẻ mục tiêu nháp + viết trading/agent-gate/loi. 10. Agent Gate: chạy lại bat; tên repo GitHub. 11. Studio làm gì. 12. Nút Allow ở Darklord. 13. Sync_4h bật lại hay bỏ. 14. (Để sau) L2 FreeLLMAPI: Node 22, key Groq/Mistral/Google.

## 7. Bài học quan trọng nhất của phiên
- Không tự chấm rồi dán VERIFIED; đề thi phải do hãng khác viết và giữ kín.
- Lớp chặn bằng mẫu chữ chỉ là chuông báo; an toàn thật nằm ở cổng kiểm hành động và phân quyền.
- Giao việc phải có đường nhận kết quả (sổ việc), không giao trùng, có tiêu chí trước.
- Kiểm thực tế trước khi trả lời (vd: mở dự án xem trước khi nói "đã shadow test").
- Phiên chính chỉ đọc kết quả ngắn; việc nặng làm ở phiên riêng hoặc ở Worker.
