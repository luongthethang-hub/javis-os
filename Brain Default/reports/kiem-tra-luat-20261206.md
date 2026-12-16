# Kiểm tra luật brain Javis

- Brain: `C:\Users\Admin\JavisOS\brains\Brain Default`
- Thời điểm chạy: 2026-12-06 16:30:28 +0700
- Script: `C:\Users\Admin\JavisOS\brains\Brain Default\Javis\scripts\kiem_tra_luat_javis.py`
- Đã quét: 7 agent, 8 workflow, 4 loop, 33 thư mục skill

## Tổng hợp theo luật

| Luật | Nội dung | FAIL | WARN | Kết luận |
|---|---|---|---|---|
| C1 | Frontmatter và trường bắt buộc | 0 | 0 | ĐẠT |
| C2 | Tham chiếu agent có thật | 0 | 0 | ĐẠT |
| C3 | verify_agent khác agent | 0 | 0 | ĐẠT |
| C4 | Chuỗi chết | 0 | 0 | ĐẠT |
| C5 | Ngân sách | 0 | 0 | ĐẠT |
| C6 | Skill có SKILL.md | 0 | 0 | ĐẠT |
| C7 | owner_chat của loop | 0 | 0 | ĐẠT |

## Phát hiện

| Mức | Luật | Vị trí | Mô tả |
|---|---|---|---|
| - | - | - | Không có phát hiện |

## Tổng kết

FAIL=0 WARN=0 PASS=7

PASS là số luật trong C1..C7 không có phát hiện FAIL. C4 quét chuỗi chết theo nghĩa đen trên cả frontmatter và thân file; dòng có dấu hiệu phủ định chỉ ghi WARN để tránh báo sai.
