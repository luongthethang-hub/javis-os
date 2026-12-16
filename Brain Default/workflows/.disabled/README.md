# Workflow đã tắt từ 2026-12-06

Bốn workflow dưới đây trỏ tới model/agent không còn tồn tại trong hệ một-agent (`grok`, `codex`,
`antigravity`, `perplexity`, `dola`, `deepseek`) và/hoặc tool `fb_ext_*` chưa từng có trong danh sách
tool của lượt. Trước hôm nay chúng vẫn ở trạng thái bật nên chạy im lặng, không ra việc.
Đã đưa ra khỏi `workflows/` để không còn được liệt kê hay kích hoạt.

| File | Thiếu gì để bật lại |
|---|---|
| san-xuat-video-ngan-1-phut.md | Thay 6 bước model cũ bằng 1 agent + quyền terminal cho FFmpeg, hoặc nối tool render thật |
| xay-kenh-tiktok-youtube.md | Thay agent cũ bằng `javis-core` + `kiem-dinh-van-hanh-doc-lap` |
| tuong-tac-facebook-tu-dong-co-kiem-soat.md | Cần tool đọc/ghi Facebook thật (bridge) và quyền đăng đã duyệt |
| red-blue-team-review.md | Thay 3 bước hội đồng cũ bằng 2 bước: `javis-core` phản biện, `kiem-dinh-van-hanh-doc-lap` chấm |

Muốn khôi phục: chuyển file về `workflows/`, sửa theo bảng trên, chạy
`python Javis/scripts/kiem_tra_luat_javis.py` tới khi xanh, rồi mới bật.
