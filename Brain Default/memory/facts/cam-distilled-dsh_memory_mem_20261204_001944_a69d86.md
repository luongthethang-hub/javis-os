---
type: fact
title: "[DSH] PROCEDURE: Lỗi DSH MISSING_CREDENTIAL khi chạy `dsh headless` (worker deepseek củ"
created: 2026-12-04
tags: [fact, cam-distilled, aitep, sync]
source: "cam:cam_primary:memory/facts/dsh_memory_mem_20261204_001944_a69d86.md"
evidence: E1
cam_content_hash: 1891f850cabe43cb38fdccc370aa920db3b5db65fbcee2f49b0abfeac9f1eacb
cam_bundle_hash: ad13397371d38de1
---

# [DSH] PROCEDURE: Lỗi DSH MISSING_CREDENTIAL khi chạy `dsh headless` (worker deepseek củ

---
slug: dsh_memory_mem_20261204_001944_a69d86
title: [DSH] PROCEDURE: Lỗi DSH MISSING_CREDENTIAL khi chạy `dsh headless` (worker deepseek củ
evidence: E1
source: cam-council
updated: 2026-12-04T01:26:06+07:00
tags: [dsh, ruulee, memory, procedure]
---

# [DSH] PROCEDURE: Lỗi DSH MISSING_CREDENTIAL khi chạy `dsh headless` (worker deepseek củ

Lỗi DSH MISSING_CREDENTIAL khi chạy `dsh headless` (worker deepseek của sổ việc): nguyên nhân là profile headless có plugin `credentials` (@deepseek-ai/dsh-credentials-local) disabled, nên key trong C:\Users\Admin\.dsh\.credentials.yaml không được giải mã. Sửa bằng cách thêm vào C:\Users\Admin\.dsh\profiles\headless\cordis.patch.yml dòng "- id: credentials" + "disabled: false" (thay thế dòng "[]", không thêm vào sau nó), kiểm bằng `dsh --profile headless --dump-config | Select-String 'id: credentials'`, rồi chạy thử `echo "Reply: OK" | dsh headless --json -`. Đã kiểm E1 00:22 04/12: exit=0, text OK.

Provenance: trace lab-load-20261203, sửa thật 2026-12-04 00:20 · kind=PROCEDURE · at=2026-12-03T17:19:44.121Z

