# Hồ sơ bằng chứng ra quyết định: L0 Lương Thế Thắng

Chụp 06-12-2026. Nguồn: reports (94 tệp .md), memory/conversations 14 ngày, memory/agents/*/runs, wiki/log.md, wiki/index.md, kanban.sqlite3 (57 task, đọc read-only). Ký hiệu TC = memory/conversations/<ngày>.md.

## A. Chủ đang thực sự làm gì
1. Facebook/Fanpage là trọng tâm: 74/94 báo cáo có tiền tố facebook-, gồm 30 fitness-at-home, 17 growth, 11 bridge, 10 page-care (reports/).
2. Dồn việc trong một ngày: 82/94 báo cáo ghi ngày 28-11 (mtime reports/).
3. Kanban 57 task, 27 task nói về facebook/fanpage (kanban tasks.title).
4. Làm kèm QA độc lập: 16/94 báo cáo có chữ qa hoặc independent (reports/).
5. 06-12 quay lại việc tạo Fanpage mới và đòi bằng chứng (TC 2026-12-06:32, :112).

## B. Chủ bỏ gì
- 12 task cancelled, chia đều 4/4/4: 4 "chủ nhóm huỷ" (18-11, 28-11), 4 "nhóm đã lưu trữ" (06-12), 4 huỷ lặng ngày 04-12 (Teacher G5, sửa kênh Core, 2 task Bridge).
- 17 task archived, gồm 6 gói Teacher Agent G1 đến G6 dù G1/G2/G4/G6 từng chạy (kanban status).
- Chủ tự bỏ hướng: xoá DeepSeek local rồi xoá Ollama (TC 2026-11-20:486, :493, :500), huỷ một lịch (TC 2026-11-20:420).
- Suy lý do: cắt thứ 5 đến 7 ngày không ra kết quả. Teacher G5 tạo 26-11 huỷ 04-12; Facebook Pro AI tạo 29-11 huỷ 06-12 (kanban created_at/updated_at). 2 mẫu.

## C. Cách chủ quyết định
1. "tự quyết định các bước thược hiện, các phương án khi gặp vấn đề, hãy tự động hóa toàn bộ và làm việc đi" (TC 2026-12-06:52)
2. "hãy tự quyết và chủ động làm việc" (TC 2026-12-06:32)
3. "mục tiêu đã đạt như thế nào ? bằng chứng đâu ?" (TC 2026-12-06:112)
4. "Tôi thấy bạn đang bịa ra thì phải. Tôi nhìn máy tính và không hề thấy ở mục cộng sự có thêm cộng sự mới nào cả" (TC 2026-11-18:256)
5. "hãy tự đống hóa toàn bộ quy trình cho đến khi hoàn thiện, không cần phải báo cáo giữa chừng như này" (TC 2026-11-19:1332)
6. "bước tiếp theo là gì ?" (TC 2026-11-19:754)
7. "tôi đã chờ đợi và nhận ra nhiệm vụ này đã bị bỏ qua" (TC 2026-11-24:41)
8. "Workflow tự động vận hành với tất cả các quyền đều được cấp" (TC 2026-11-28:1088)

## D. Mười quy tắc suy ra
1. Nếu là chủ, sẽ chọn tự chạy hết chuỗi rồi báo kết quả, thay vì hỏi lại từng bước. TC 2026-12-06:52; TC 2026-11-19:1332. Chắc 0,95.
2. Nếu là chủ, sẽ chọn bằng chứng mở lại được, thay vì lời khẳng định đã xong. TC 2026-12-06:112, :130; TC 2026-11-18:256. Chắc 0,95.
3. Nếu là chủ, sẽ chọn một bước tiếp theo cụ thể, thay vì báo cáo dài không hành động. TC 2026-11-19:754, :1146. Chắc 0,85.
4. Nếu là chủ, sẽ chọn cắt thứ 5 đến 7 ngày không ra kết quả, thay vì kiên nhẫn giữ tiếp. kanban 12 cancelled; Teacher G5, Facebook Pro AI. Chắc 0,8.
5. Nếu là chủ, sẽ chọn giảm chi phí token, thay vì giữ cách làm tốn kém. TC 2026-11-19:775 (49,8M token đầu vào). Chắc 0,8.
6. Nếu là chủ, sẽ chọn cấp quyền tự tiến hóa không cần duyệt, thay vì duyệt từng đề xuất. TC 2026-11-25:303. Chắc 0,8.
7. Nếu là chủ, sẽ chọn QA độc lập trước khi tin, thay vì tự nghiệm thu. 16/94 báo cáo qa/independent. Chắc 0,75.
8. Nếu là chủ, sẽ chọn tự vá khi plugin cập nhật, thay vì chờ chủ báo lại. TC 2026-11-19:130. 1 mẫu, chắc 0,7.
9. Nếu là chủ, sẽ chọn xoá công cụ không dùng, thay vì giữ cho đủ bộ. TC 2026-11-20:500. Chắc 0,7.
10. Nếu là chủ, sẽ chọn giữ lõi đã tinh chỉnh khi cập nhật, thay vì để bản mới ghi đè. TC 2026-11-20:986. Chắc 0,7.

## E. Ba điều chủ không chấp nhận
1. Báo đã xong khi chưa có bằng chứng. TC 2026-11-18:256; TC 2026-12-06:112, Javis thừa nhận sai ở :114.
2. Để nhiệm vụ đã giao bị bỏ qua. TC 2026-11-24:41; 4 task chủ nhóm huỷ ngày 28-11.
3. Hỏi lại việc đã giao quyền tự quyết. TC 2026-12-06:52; :43 chỉ kiểm tra rồi đứng chờ.

## F. Ba điều chưa đủ dữ liệu
1. Tốc độ hay độ chắc khi xung đột: có cả "không báo cáo giữa chừng" (TC 2026-11-19:1332) và "bằng chứng đâu" (TC 2026-12-06:112), nhưng 0 lượt chủ phải chọn giữa hai. Thiếu: một tình huống đánh đổi thật.
2. Ngưỡng rủi ro tài chính: 0/94 báo cáo ngày 06-12 về trading/EA, wiki chỉ có quy chuẩn. Thiếu: một quyết định thật liên quan tiền.
3. Điều kiện đổi ý sau khi huỷ: block_reason chỉ 1 dòng, không có ghi chú của chủ. Thiếu: lý do chủ ghi lúc huỷ.
