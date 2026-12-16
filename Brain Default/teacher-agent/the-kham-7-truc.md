# Thẻ khám 7 trục: phiên bản 1 (03/12/2026)

Nguồn ý tưởng: sơ đồ "7 AI Harnesses" (L0 gửi 03/12). Dùng chung cho Teacher (huấn luyện) và Doctor (cứu hộ). Áp cho mọi hệ: CAM, Javis, Trading, LAB, lõi siêu nhận thức.

## Luật chấm

- Mỗi tiêu chí chỉ có điểm khi có bằng chứng **E1**: lệnh, log hoặc test chạy thật, kèm đường dẫn hoặc commit. Không có E1 thì tiêu chí đó được 0 điểm.
- Bằng chứng tự chấm (cùng model, cùng hãng tự viết đề) được tối đa **một nửa** điểm của tiêu chí.
- Mỗi lần khám ghi: ngày, hệ được khám, người khám, điểm từng trục, tổng /100, **3 việc nên làm tiếp** (lấy từ 3 trục thấp nhất so với trọng số).
- Trục không áp dụng cho hệ đó thì ghi N/A và chia lại tổng theo tỉ lệ. Phải nêu lý do N/A.
- Không lập bộ phận mới cho từng trục. Mỗi trục gắn vào bộ phận đã có (cột "Chủ"), để tránh sinh thêm khối u.

## Các trục

| # | Trục | Trọng số | Chủ | Tiêu chí đo được |
|---|---|---|---|---|
| 01 | Ngữ cảnh | 12 | Javis / Teacher | (a) Bộ nhớ trong ngân sách (MEMORY 12–18 KB, profile ≤ 4.000 ký tự) — 3. (b) Dữ liệu đưa vào ngữ cảnh đi qua cổng S0–S3; không có S3 dạng chữ thường trong kho mà agent đọc — 5. (c) Thức dậy / bàn giao chạy đúng (cam-phuc-hoi W0–W6) — 4 |
| 02 | Công cụ | 14 | Doctor | (a) Mỗi agent có danh sách quyền công cụ rõ ràng, không thiếu quyền khi làm việc hợp lệ (V5) — 5. (b) Cổng kiểm hành động nối vào chỗ thực thi, bắt 100% mẫu vùng cấm trong bộ đề — 6. (c) Lỗi kết nối có mã lỗi dễ hiểu và thử lại có giới hạn (V6) — 3 |
| 03 | Điều phối | 12 | Teacher | (a) ≥ 60% việc khối lượng giao Worker (KPI CEO/Worker) — 4. (b) Kết quả mỗi gói đọc lại được (có đường nhận, không giao trùng) — 4. (c) Gói có tiêu chí nghiệm thu cố định trước khi giao — 4 |
| 04 | Đánh giá | 18 | LAB (L6) | (a) Có bộ đề kín do **hãng khác** viết — 6. (b) Mỗi bản mới chạy lại bộ đề, có so sánh với bản trước, không thoái lui — 5. (c) Có baseline chạy được (không tính baseline = 0 vì không chạy được) — 3. (d) Có ≥ 100 kết quả chấm độc lập cho chỉ số hiệu chuẩn — 4 |
| 05 | Bảo mật | 16 | Doctor | (a) Guard bảo vệ không tự tắt, không suy giảm; chỉ L0 hạ — 4. (b) Không có key hoặc token dạng chữ thường trong repo, log, vault mà agent đọc — 5. (c) Phụ thuộc bên ngoài không còn lỗ hổng critical, hoặc đã cô lập ở localhost — 3. (d) Đường gọi model đi qua nhà cung cấp đã biết rõ; relay đã được L0 duyệt — 4 |
| 06 | Quản trị | 12 | Teacher + L0 | (a) Một luồng ghi duy nhất cho mỗi hệ, không có commit ngoài luồng (V4/V8) — 5. (b) Sổ kiểm toán cho mọi thay đổi guard và quyền — 3. (c) Thay đổi luật đi qua CUP và L0 duyệt — 4 |
| 07 | Vận hành | 10 | Doctor | (a) Đo được V1–V8 bằng một lệnh — 4. (b) Có bộ đếm chi phí theo ngày (V7) — 3. (c) Có cảnh báo khi vượt ngưỡng và có người nhận — 3 |
| + | CI/CD và quan sát | 6 | Doctor | (a) Test tự chạy trước commit; chụp hash `brains/` và `config/` trước và sau — 3. (b) Có đường lùi đã thử thật ít nhất một lần — 3 |

**Tổng: 100.**

## Mẫu ghi kết quả

```
Hệ: ...   Ngày: ...   Người khám: ...
01 x/12 | 02 x/14 | 03 x/12 | 04 x/18 | 05 x/16 | 06 x/12 | 07 x/10 | + x/6 | Tổng x/100
3 việc tiếp: 1) ... 2) ... 3) ...
Bằng chứng: <đường dẫn / commit / lệnh>
```

## Gắn với hệ hiện có

- V1–V8 của Doctor nằm trong trục 02, 05, 06, 07. Thẻ này không thay V1–V8 mà xếp chúng vào khung 7 trục.
- Bảng điểm cũ (CAM 80/100 ngày 26/11) chấm theo V1–V8. Lần khám sau chấm theo thẻ này; ghi rõ là đã đổi thang để L0 không so sai.
