# Task Capsule - Facebook Bridge QA remediation

- Trace ID: `facebook-bridge-closed-loop-20261128`
- Task ID: `t_ea0076e8f104`
- Checkpoint: `2026-11-28T04:23:00+07:00`
- Write owner duy nhất: worker `t_ea0076e8f104`.
- Nguồn live đã xác minh: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js`, được `manifest.json` v1.2.0 nạp tại `document_idle` cho Facebook.
- E1 runtime: Javis Core chạy `C:\Users\Admin\JavisOS\server\main.py`; plugin live `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge\plugin.py` chuyển `read_page` tới Extension.
- Lý do sửa tiếp: QA lần trước chưa đạt vì surface gate chưa ràng buộc identity/Page ID `100090963493728`, và second-pass scroll thay thế diagnostics lượt đầu.
- Phạm vi ghi: `content.js`, `tests/read-page-regression.test.cjs`, báo cáo/diff trong brain. Không sửa plugin, Safe Mode, Anti-Ban, write actions hoặc Meta controls.
- Kế hoạch tối thiểu: thêm expected identity/Page ID vào surface gate, fail closed khi mismatch, cộng dồn diagnostics qua scroll thay vì thay thế, thêm fixture deterministic khóa hai lỗi.
- Rollback trước lượt này sẽ là `content.js.bak.20261128-0423` và `tests/read-page-regression.test.cjs.bak.20261128-0423`.
- Không gọi Facebook, không reload Extension/tab, không post/comment/Inbox/account switch.
