---
slug: chong-loi-access-denied-uac-1click-20261210
title: Chống lỗi Access Denied khi L0 thao tác CLI — quy chuẩn .bat 1-click UAC & cảm biến evolver
type: fact
memory_tier: T2
provenance: antigravity-root-cause-20261210
evidence: E1
created: 2026-12-10
updated: 2026-12-10
decay_days: 60
tags: [fact, windows-uac, access-denied, acl, zero-regression, antigravity-evolver]
source: "Phiên di trú D:\AI AGENT -> F:\AI AGENT + cam-distilled-dsh_memory_mem_20261204_002619_562622"
---

# Chống lỗi `Access Denied` khi L0 thao tác hệ thống trên Windows

## 1. Nguyên nhân gốc (E1 — 2026-12-10)
- L0 thường gặp `Access Denied` khi làm theo hướng dẫn vì hai lý do kết hợp:
  1. Agent vẫn đưa lệnh PowerShell/CLI trần cho L0 tự chạy trong PowerShell thường (không có quyền Administrator) hoặc ngay khi tiến trình/IDE vẫn đang giữ handle khóa thư mục (`STATUS_DELETE_PENDING`).
  2. Máy có tiền sử lệch Owner SID / ACL từ bản Windows cũ (đã ghi nhận ngày `04/12/2026`).
- Đồng thời `antigravity-evolver` trước đây thiếu cảm biến bắt ma sát `access denied` / `access denis` / `lỗi quyền` nên không đưa thành thói quen nhắc đầu phiên.

## 2. Quy chuẩn khắc phục bắt buộc (T1 + T2)
- **`zero-regression-lessons.md` §2:** Cấm đẩy lệnh PowerShell/CLI trần cần quyền Admin hoặc xử lý ACL cho L0 tự copy-paste; mọi thao tác xóa/sửa có nguy cơ gặp `Access Denied` phải do Agent tự chạy hoặc đóng gói thành tệp `.bat` 1-click tự bật hộp thoại UAC (`Start-Process -Verb RunAs`), tự chạy `takeown` / `icacls` / `attrib` và tự kiểm chứng kết quả.
- **`antigravity-evolver`:** Bổ sung `manual_cli_permission_friction` (`pair_classifier.py`) và trait `no_manual_admin_cli` (`habit_modeler.py`, `diagnosis.py`) kèm tinh gọn `agent_directive` giữ tổng thẻ `SessionStart` dưới trần `450` tokens.
