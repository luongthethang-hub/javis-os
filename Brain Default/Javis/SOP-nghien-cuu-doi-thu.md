# SOP: nghiên cứu fanpage đối thủ (bàn giao cho Javis)

Người thực hiện: Javis. Người giao: L0 qua Hmm. Ngày: 2026-12-06. Bản 1.

## 0. Điều kiện tiên quyết (kiểm trước, không thoả thì dừng)
1. `http://127.0.0.1:9333/json/version` trả về `Browser`. Không có thì chạy:
   `chrome.exe --remote-debugging-port=9333 --user-data-dir="D:\AI AGENT\_tmp\cdp-ai-profile" --no-first-run about:blank`
2. Trong cửa sổ đó đã đăng nhập Facebook. `python "Javis/scripts/kiem_tra_san_sang.py"` phải trả 0.
3. Không đóng cửa sổ Chrome đó trong lúc chạy. Chỉ đóng tab.

## 1. Thu thập
`python "Javis/scripts/fb_doi_thu.py" --keyword "<từ khoá>" --max-pages 5 --out "reports/kinh-doanh/doi-thu-<YYYYMMDD>.json"`

Mã trả về: 0 xong, 2 chưa đăng nhập Facebook, 3 không kết nối được CDP. Khác 0 thì dừng và chép nguyên văn.

Từ khoá gợi ý theo thứ tự: `học lái xe hạng B <tỉnh>`, `trung tâm dạy lái xe <huyện>`, `thi bằng lái B2 <tỉnh>`.


## 1b. Đường hai pha (khuyến nghị)
**Pha A, không cần đăng nhập Facebook:** tìm URL fanpage bằng `javis_web_search` với truy vấn `site:facebook.com <từ khoá>`.
Ghi bảng: tên theo tiêu đề kết quả | URL | truy vấn đã dùng | ghi chú. Chỉ ghi URL xuất hiện nguyên văn trong kết quả; không tự ghép URL từ tên.
Nếu công cụ tìm kiếm đòi xác minh người thật, ghi `KHÔNG ĐỌC ĐƯỢC`, không kết luận "0 kết quả".

**Pha B, cần phiên Facebook:** đọc số của từng trang đã tìm được, không cần tìm lại:
`python "Javis/scripts/fb_doi_thu.py" --urls-file "reports/kinh-doanh/<tệp-pha-A>.txt" --max-pages 8 --out "reports/kinh-doanh/doi-thu-fb-<YYYYMMDD>.json"`
Tệp đầu vào: mỗi dòng một URL https://www.facebook.com/...

**Pha C:** gộp Pha A (định vị, học phí, CTA) và Pha B (theo dõi, nhịp, tương tác) thành một bảng trong `reports/kinh-doanh/doi-thu-<YYYYMMDD>.md`.

## 2. Phân tích
Theo `skills/nghien-cuu-doi-thu/SKILL.md`: bảng 3 đến 5 trang, nhịp đăng, 3 bài mạnh nhất, dạng bài, CTA, khoảng trống, 3 việc làm được trong 7 ngày. Lưu `reports/kinh-doanh/doi-thu-<YYYYMMDD>.md`.

## 3. Soát
Agent `kiem-dinh-van-hanh-doc-lap` soát: mỗi dòng có URL nguồn, không suy doanh thu, không chép nguyên văn, 3 việc có số đo.

## 4. Báo cáo cho L0
Tối đa 8 dòng: số trang đọc được, trang mạnh nhất và vì sao, 3 khoảng trống, 3 việc đề xuất, phần chưa đọc được, bước tiếp.

## 5. Điều kiện dừng
- Thiếu điều kiện tiên quyết: dừng, một dòng, không thử lại trong ngày.
- Script trả 2 hoặc 3: dừng, chép nguyên văn mã.
- JSON rỗng hoặc mọi trường null: trả `CẦN DỮ LIỆU`, không tự viết bảng từ trí nhớ.

## 6. Dọn máy
Chỉ đóng tab do script mở. Không tắt cửa sổ Chrome, không kill tiến trình: cửa sổ đó đang giữ phiên đăng nhập, tắt là mất phiên và phải đăng nhập lại.
