---
type: fact
title: "[DSH] PROCEDURE: Vòng lặp Telegram DSH đang chạy: supervisor giữ bridge.js long-poll (C"
created: 2026-12-04
tags: [fact, cam-distilled, aitep, sync]
source: "cam:cam_primary:memory/facts/dsh_memory_mem_20261203_232645_213397.md"
evidence: E1
cam_content_hash: b6c683a061ec377ec4a688ee87f6f86f4cd6d2272528d0c87edb44822f1c791b
cam_bundle_hash: ad13397371d38de1
---

# [DSH] PROCEDURE: Vòng lặp Telegram DSH đang chạy: supervisor giữ bridge.js long-poll (C

---
slug: dsh_memory_mem_20261203_232645_213397
title: [DSH] PROCEDURE: Vòng lặp Telegram DSH đang chạy: supervisor giữ bridge.js long-poll (C
evidence: E1
source: cam-council
updated: 2026-12-04T01:26:04+07:00
tags: [dsh, ruulee, memory, procedure]
---

# [DSH] PROCEDURE: Vòng lặp Telegram DSH đang chạy: supervisor giữ bridge.js long-poll (C

Vòng lặp Telegram DSH đang chạy: supervisor giữ bridge.js long-poll (C:\Users\Admin\.dsh\telegram-bridge), mỗi tin hợp lệ ghi inbox\msg-<id>.json rồi bridge thoát; DSH background job chạy watch-inbox.ps1 -MaxHours 12 chờ file rồi thoát để đánh thức agent; agent trả lời bằng send.js <file UTF-8 trong outbox>, chuyển msg sang inbox\processed, rồi chạy lại watcher. Chỉ nhận chat 1894254685.

Provenance: session 2026-12-03, telegram connect request; verified message_id=66 · kind=PROCEDURE · at=2026-12-03T16:26:45.828Z

