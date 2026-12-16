---
type: project
provenance: agent
origin: antigravity-bridge
created: 2026-12-07
updated: 2026-12-07
---
QuantMarket Pro AI Terminal v2.2 (commit 531b0a4) tai D:\AI AGENT\01-Trading\QuantMarket-Pro da hoan tat & kiem chung E1: (1) env_detector.py tu nhan dien HOME_PC vs VPS_SERVER (winreg <1ms): KHOA TU DONG MCP chuot/phim tren VPS + bao Telegram, cho phep tren HOME_PC Console; (2) 4 lop chong tu huy (safety_gate.py): Pre-Upgrade Snapshot zip -> Shadow Canary dau song song ban cu -> Probation tu dong Rollback sau 3 thua/DD>1.3x -> Quarantine blacklist & Cooldown 48h; (3) Telegram 2 chieu fail-closed chat_id (/status, /pause, /resume CONFIRM, /approve, /rollback, /backup, /restart_mt5, /screen, /kill); (4) Dual Watchdog vps\watchdog_vps.ps1 giam sat ca Python Core lan MT5 terminal64.exe (0 syntax errors); (5) 29/29 pytest PASSED, launch_app smoke-test HTTP 200 OK.
