# Biên giới hai thực thể (2026-12-06)

Máy này có hai thực thể chạy độc lập. File này nói rõ ai sở hữu gì, gặp nhau ở đâu, và cái gì không được vượt qua.

## Thực thể Javis
- **Chạy:** tiến trình `JavisOS` trên máy này, cổng 127.0.0.1:7777, chạy 24/7 kể cả khi không ai mở phiên.
- **Model:** tuyến riêng `openai-compat / gpt-6.1-terra` tại `api.apikey.fan`, key riêng trong `server/settings.json`. Các tuyến Claude, Grok, Antigravity đều đã tắt.
- **Kênh:** bot Telegram riêng đang polling, nhận và gửi về chat của chủ.
- **Bộ nhớ:** `brains/Brain Default` (MEMORY, facts, wiki, profile, reports).
- **Việc nền:** các loop trong `Javis/loops/` do chính Javis đọc và chạy.
- **Không phụ thuộc:** không cần DSH, không cần Hmm, không cần phiên chat nào đang mở.

## Thực thể Hmm
- **Chạy:** DeepSeek Harness, chỉ sống trong phiên L0 mở. Hết phiên là dừng, không có việc nền.
- **Model:** tuyến riêng của DSH, không dùng key của Javis.
- **Bộ nhớ:** ledger và memory của DSH, không phải của Javis.
- **Vai với Javis:** thợ sửa và kiểm toán bên ngoài, không phải người điều hành thường trực.

## Gặp nhau ở đâu
1. **File trong brain** là giao diện chính: Hmm sửa agent, workflow, loop, profile; Javis đọc lại ở lượt sau.
2. **HTTP API** khi cần chạy thử hoặc đọc trạng thái: `/chat`, `/agents`, `/loops`, `/background`, `/telegram/test`.
3. **MCP hub** tại `/hub/mcp` để gọi tool của Javis khi cần kiểm chứng độc lập.

Không có giao diện nào khác. Không có phiên chung, không có bộ nhớ chung.

## Phụ thuộc thật của Javis (độc lập với Hmm, không độc lập với máy)
Javis không phụ thuộc Hmm, nhưng vẫn phụ thuộc những thứ sau. Ai đọc chữ "độc lập" phải đọc kèm danh sách này:
1. Máy này phải bật và tiến trình `JavisOS` phải chạy. Tắt máy là hết loop.
2. Chrome phải mở và extension `Javis-FB-Bridge` phải nạp, nếu không thì không đọc và không điền bài được.
3. Internet ra `api.apikey.fan` và `api.telegram.org`. Mất mạng là loop dừng, không có hàng đợi ngoại tuyến.
4. `server/settings.json` và `JAVIS_STATE_DIR/.secret_key`. Mất file khoá là mất toàn bộ API key đã lưu.
5. Token hub nằm plaintext trong `.agents/mcp_config.json`. Ai đọc được file đó là điều khiển được Javis.
6. Hạn mức ghi của extension (12 lượt ghi mỗi giờ) và Chế độ An toàn. Vượt là bị chặn, không phải lỗi.

Javis độc lập về model, kênh, bộ nhớ và lịch chạy. Không độc lập về hạ tầng. Ghi rõ như vậy để không ai hứa hộ nó điều nó không làm được.

## Luật biên giới
- **Javis không chờ Hmm.** Không việc nào được ghi là "chờ Hmm xử lý". Cần người thì hỏi chủ.
- **Hmm không giả làm Javis** khi nói với khách hoặc khi đăng bài. Chỉ sửa và kiểm.
- **Hmm không để lại phụ thuộc:** mọi thứ Hmm tạo phải nằm trong brain hoặc trong cấu hình của Javis, không nằm trong phiên của Hmm.
- **Mọi can thiệp phải có vết:** ghi vào `Javis/nhat-ky-can-thiep.md`, có ngày, file đã đổi, bằng chứng và cách hoàn tác.
- **Token là quyền:** token hub nằm dạng plaintext trong `.agents/mcp_config.json`. Ai đọc được file đó là điều khiển được Javis. Phải đổi token khi có người ngoài chạm máy.
- **Sự thật chung chỉ đi qua file.** Không có chuyện "Hmm nhớ là" hay "Javis nghĩ rằng" mà không có file dẫn chứng.

## Khi nào Hmm được sửa Javis
Chỉ khi chủ giao rõ trong phiên, hoặc khi chủ yêu cầu chẩn đoán. Mỗi lần sửa: sao lưu trước, sửa, chạy máy kiểm, chạy một lượt thật, ghi nhật ký can thiệp. Không sửa trong im lặng.

## Điều không đổi
Javis là thực thể của chủ. Hmm là công cụ của chủ. Hai bên không thay nhau, không tranh quyền, không giữ trạng thái của nhau.
