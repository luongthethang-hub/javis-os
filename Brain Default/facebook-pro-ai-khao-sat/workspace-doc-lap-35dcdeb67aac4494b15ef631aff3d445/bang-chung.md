# Bằng chứng vùng làm việc độc lập

Thời điểm UTC: 2026-11-29T00:25:37.351345+00:00.

- Nguồn: `D:\AI AGENT\Extension Chrome\Facebook Pro AI`.
- Backup: `facebook-pro-ai-khao-sat/kiem-tra-sao-luu-a6e3f233ec1e40f59528bcfd901a260e/backup`.
- Vùng mới tạo bằng UUID, sao chép từ backup: `facebook-pro-ai-khao-sat/workspace-doc-lap-35dcdeb67aac4494b15ef631aff3d445/source`.

So sánh toàn bộ tập tên và SHA-256: nguồn, backup, vùng mới đều có 5 file và khớp hoàn toàn. Đọc hash hai lần liên tiếp đều ổn định ở cả ba nơi. SHA-256 từng file ở cả ba nơi:

| File | SHA-256 |
|---|---|
| Info + change log.txt | 6cfe2ddaac95eda9cc6029be0598040f94c6a95c4f30333280f96a01ef8726e2 |
| background.js | 1a29e4f6ee985fd2938e500e092c1847bf7668e11d38dc239d1fd223e00d5aae |
| content.js | ae08e525ccba06361bde1ef2cfe0487cea0fc1e7fbf7b9cd1b0a7b7f94d422e0 |
| icon.png | bc343de92a881cd503870d352ae9c607c3a123789e3b24cb9f6bc47bb0a31b9b |
| manifest.json | 652599c723267b7cf5ac18b0383978b08eb663b18ddceb8911ddb5f4a2ea4970 |

Ba đường dẫn resolve khác nhau. Kiểm tra `os.path.samefile` cho từng cặp file tương ứng backup/vùng mới: không có cặp dùng chung file ID; không phát hiện symlink trong vùng mới. Vùng UUID khác các đường dẫn Bridge đã ghi nhận; điều này không chứng minh phạm vi ghi tương lai của Bridge hay ngăn tiến trình khác ghi. Chưa thiết lập ACL hay khóa độc quyền.

Điều kiện tối thiểu để bảo đảm một đầu mối ghi: thống nhất loại trừ vùng mới khỏi phạm vi ghi Bridge hoặc dùng cơ chế cưỡng chế quyền ghi riêng; đối chiếu hash trước/sau sửa. Chỉ test khi QA chứng minh cách ly mạng. Không sửa mã, khởi chạy extension, sử dụng tab/debugger hay truy cập Facebook trong bước này.
