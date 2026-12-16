---
type: fact
title: "[DSH] FACT: Trên máy DESKTOP-GRL3P0P của Admin, cửa sổ PowerShell đen nhấp nháy ~0"
created: 2026-12-03
tags: [fact, cam-distilled, aitep, sync]
source: "cam:cam_primary:memory/facts/dsh_memory_mem_20261202_221119_95fb18.md"
evidence: E1
cam_content_hash: 655d7c5ce292555ceb96870a99ef99a78824812a369a3c85209d59240a50848a
cam_bundle_hash: ee091da7bfba2ea6
---

# [DSH] FACT: Trên máy DESKTOP-GRL3P0P của Admin, cửa sổ PowerShell đen nhấp nháy ~0

---
slug: dsh_memory_mem_20261202_221119_95fb18
title: [DSH] FACT: Trên máy DESKTOP-GRL3P0P của Admin, cửa sổ PowerShell đen nhấp nháy ~0
evidence: E1
source: cam-council
updated: 2026-12-03T01:25:41+07:00
tags: [dsh, ruulee, memory, fact]
---

# [DSH] FACT: Trên máy DESKTOP-GRL3P0P của Admin, cửa sổ PowerShell đen nhấp nháy ~0

Trên máy DESKTOP-GRL3P0P của Admin, cửa sổ PowerShell đen nhấp nháy ~0,2-0,9 giây mỗi 2 phút do scheduled task AntigravityBridgeSupervisor (LogonType InteractiveToken, ẩn=False) chạy powershell.exe -WindowStyle Hidden -File watchdog.ps1; -WindowStyle Hidden không kịp ẩn cửa sổ console do Task Scheduler tạo. Task liên quan thứ hai cùng kiểu: JavisComputerUseGuard (mỗi 4 giờ).

Provenance: session:dieu-tra-powershell-an; trace:winflash-20261202; measurement 2026-12-02 22:08 & 22:10 · kind=FACT · at=2026-12-02T15:11:19.171Z

