# CUP-2026-12-14-HYBRID-AI-V4 — Nâng cấp Cơ cấu Toàn diện: Antigravity Hybrid Cognitive Stack v4.0

- **CUP ID:** `CUP-2026-12-14-HYBRID-AI-V4`
- **Ngày lập:** `2026-12-14` (`Asia/Bangkok`)
- **Chủ sở hữu:** `L0 Lương Thế Thắng` (Principal)
- **Phân tầng:** `T1 (Architectural & Runtime Evolution)`
- **Trạng thái hiện hành (`EPI-005`):**
  - Bước 1 (Pha 0 — Vá `evolution_ledger`, đối soát `CUP-EVOLVER-20261209-V020`, dựng `.venv-ai`): **`VERIFIED_IN_SCOPE`**
  - Bước 2 (POC Pha 1 — Benchmark `Hybrid Local RAG`): **`VERIFIED_IN_SCOPE`**
  - Pha 1–3 triển khai Production (`JavisOS` / `aio-engineer-profile` / `QuantMarket Pro` Shadow): **`PROPOSED_AWAITING_L0_APPROVAL`** *(chưa sửa bất kỳ tệp live `T1` hay dịch vụ production nào)*

---

## 1. Bối cảnh, Kiểm kê Phần cứng (`E1`) & Đối chiếu 8 Hạng mục AI Engineer

### 1.1. Ground Truth phần cứng & dịch vụ đang chạy (`2026-12-14`)
- **CPU / RAM:** `Intel(R) Xeon(R) CPU E5-2680 v4 @ 2.40GHz` (`14 cores / 28 logical threads`), `31.9 GB RAM`.
- **GPU / CUDA / Local LLM:** `NVIDIA Quadro K2200` (`4.096 MiB VRAM`, kiến trúc Maxwell SM 5.0, driver `582.16`); `NVCC = NOT_INSTALLED`, `Ollama = NOT_INSTALLED`.
- **Dịch vụ sống (`TcpTestSucceeded = True`):** Paperclip (`127.0.0.1:3100`), JavisOS (`127.0.0.1:7777`), QuantMarket Pro v4.5.2 (`127.0.0.1:18888`).
- **Ràng buộc `UBN` cốt lõi:** `Quadro K2200 4 GB` (SM 5.0) không hỗ trợ stack PyTorch/CUDA hiện đại (`SM >= 7.0`) và không đủ VRAM train DL/LLM cục bộ. Mọi năng lực AI mới bắt buộc đi theo chiến lược **CPU-First Xeon 28-Thread + ONNX Runtime INT8**, bọc ngoài bởi lớp bảo vệ cấu trúc `T0`.

### 1.2. Ma trận Áp dụng / Biến thể / Loại bỏ 8 Hạng mục từ Lộ trình AI Engineer
| # | Hạng mục | Hiện trạng trước CUP (`E1`) | Quyết định Kiến trúc | Đích nâng cấp trong Hệ thống |
|---|---|---|---|---|
| 1 | **Python for AI** | Đã có `numpy/pandas/scipy/duckdb` + skill `data-query` | **Nâng cấp chiều sâu** | Bổ sung Data Quality & EDA Profiler (schema/missing/outlier/drift) trên `data-query` |
| 2 | **Machine Learning** | `0%` ML trong lõi Antigravity (`VoC_S2`, `habit_modeler` dùng luật tay) | **Áp dụng trọng tâm** | `LightGBM + scikit-learn` trên CPU 28T xuất ONNX cho phân loại ma sát/intent & Meta-Labeling (Shadow) |
| 3 | **Deep Learning** | Đã có `onnxruntime`, chưa có model neural nhẹ | **Biến thể CPU-First** | Chỉ dùng **ONNX Runtime INT8 Inference-Only** (`fastembed`, zero `torch`/`tensorflow` local) |
| 4 | **Computer Vision** | Gate 6 mới kiểm DOM/console; chưa có diff ảnh tự động | **Áp dụng hẹp** | Bỏ `YOLO`/`Face Rec`; chỉ dùng `Pillow + opencv-python-headless` làm Visual QA Diff Gate 6 |
| 5 | **NLP** | 4 nơi tự viết NFKD/regex Việt; `metacog_v36` holdout `37.5%` | **Hợp nhất + Semantic** | Bỏ `NLTK`/`spaCy`; gom 1 module `vn_text_core` + Semantic Classifier bổ trợ 32 guard |
| 6 | **LLMs & RAG** | JavisOS `memory_index.py` chỉ dùng FTS5 từ khóa | **Áp dụng trọng tâm** | Bỏ `LangChain`/`LlamaIndex`/`Pinecone`; dựng Hybrid Side-Index `FTS5 + FAISS + RRF` |
| 7 | **Reinforcement Learning** | Chưa có log `(s, a, r, s')`; `evolution_ledger = 0` | **Biến thể Safe Bandit** | Bỏ `DQN`/`OpenAI Gym`; ghi MDP Trajectory + Contextual Bandit (`LinUCB`/TS) có OPE & `T0` shield |
| 8 | **Advanced AI & XAI** | Đã có `ARENA-3WAY` và ngưỡng `>= 100` mẫu; thiếu công cụ đo | **Áp dụng toàn diện** | Tích hợp `Optuna` đa mục tiêu, `SHAP` Top-3 attribution, `ECE/Brier` & Drift `PSI/KS` |

---

## 2. Kết quả Thực nghiệm `E1` Bước 1 (Pha 0 — Reliability & `.venv-ai`)

### 2.1. Sửa gốc `evolution_ledger = 0` & Chốt số liệu Ngày 5 `CUP-EVOLVER-20261209-V020`
- **Nguyên nhân gốc (`E1`):** `evolution.db` được tạo lại lúc `2026-12-14 15:00:04` (`harvest_runs = 1`, `evolution_ledger = 0`) trong khi live `aio-engineer-profile/hooks.json` (`sha256 = b584d00436770c17881242b1bf885dcc252517b72a86194a625d4440ae24ac60`) đang bật `evolver-session-start-habits` và `evolver-marathon-guard`. Thiếu bước đối soát hooks <-> ledger nên `daily_refresh` không bật nhắc hạn ngày 5 và `audit` không phát hiện orphan hooks.
- **Thay đổi đã áp dụng trong repo `F:\AI AGENT\Antigravity Project`:**
  - `antigravity_evolver/ledger.py`: bổ sung `detect_live_evolver_hooks()`, `compute_trial_outcome_metrics()` (đối chứng thật `pre_trial` vs `post_trial`), `reconcile_live_hooks_with_ledger()`, `set_ledger_decision()`.
  - `antigravity_evolver/daily_refresh.py` & `cli.py`: tự động đối soát trước `evaluate_ledger_pruning()`, thêm lệnh `ledger-decide`, nâng cấp Check #5 `cup_t1_non_mutation` bắt `orphan_active_hooks` (giữ tương thích ngược 100% cho bộ test cô lập).
  - Bổ sung `tests/test_ledger_reconcile.py` (`3` regression tests mới).
- **Đối chứng Thử nghiệm 5 ngày `CUP-EVOLVER-20261209-V020` (mốc cắt `2026-12-14T12:13:29+07:00`, dữ liệu thật trong `evolution.db`):**
  - **Trước trial (`< 2026-12-09T12:13:29+07:00`):** `1.605` tool events, `31` lỗi (`error_rate = 1.9315%`), `31` lỗi `edit_file`, `1` `LOOP_STUCK`; `26` correction pairs với `12` cặp ma sát (`46.15%`: `4` đòi E1, `5` slop/rườm rà, `1` hỏi nhiều, `2` quyền CLI) và `14` cặp duyệt 1 nhịp.
  - **Sau trial (`>= 2026-12-09T12:13:29+07:00`):** `1.148` tool events, `9` lỗi (`error_rate = 0.784%`, **giảm tương đối `59.4%`**), `9` lỗi `edit_file`, **`0` `LOOP_STUCK`**; `9` correction pairs với `2` cặp ma sát (`22.22%`: chỉ còn `2` quyền CLI; **`0` đòi E1, `0` slop, `0` hỏi nhiều**) và `7` cặp duyệt 1 nhịp.
  - **Kết luận đo thật & Quyết định Ngày 5 (`2026-12-14`):** `verified_gain = True` (`delta_error_reduction = +0.011475`, `delta_friction_reduction = +0.239316`). Đã chốt chính thức trạng thái **`KEPT`** trong `evolution_ledger` qua `ledger-decide`; `daily-refresh` đã tự gỡ nhắc hạn `DAY5_REVIEW_DUE.md` (`due_for_prune_count = 0`, `audit = 6/6 PASS`).
- **Kiểm chứng `E1`:** `pytest -q` **`43/43 PASS`**; `audit` trước reconcile `5/6` (bắt đúng `orphan_active_hooks=true`) -> sau reconcile **`6/6 PASS`** (`exit 0`).

### 2.2. Môi trường AI Cô lập CPU-First (`.venv-ai`)
- **Đường dẫn:** `F:\AI AGENT\Antigravity Project\.venv-ai` (`requirements-ai.txt`, `55` gói ghim phiên bản).
- **Gói cốt lõi đã cài & import pass (`22.267s` lần đầu):** `numpy==2.5.5`, `pandas==3.1.2`, `scipy==1.18.1`, `scikit-learn==1.10.0`, `lightgbm==4.7.0`, `optuna==5.1.0`, `shap==0.54.1`, `faiss-cpu==1.16.1`, `fastembed==0.10.0`, `onnxruntime==1.32.0` (`['AzureExecutionProvider', 'CPUExecutionProvider']`), `pillow==13.0.0`, `opencv-python-headless==5.1.0.95`, `pytest==9.2.0`.
- **Tính cô lập (`E1`):** `TORCH_INSTALLED = False`; Python global vẫn sạch (`global_sklearn = False`, `global_torch = False`); 3 cổng `3100/7777/18888` giữ nguyên `TcpTestSucceeded = True`.
- **Phát hiện kỹ thuật `E1` trên Windows:** Import `onnxruntime 1.32.0` đơn lẻ gây `0xC0000005` Access Violation ở `_pybind_state.py`; import `faiss` (hoặc `sklearn`) trước `onnxruntime` khởi tạo runtime tương thích ổn định (`RC = 0`).

---

## 3. Kết quả Thực nghiệm `E1` Bước 2 (POC Pha 1 — Hybrid Local RAG)

- **Mã nguồn POC (chỉ đọc nguồn gốc):** `F:\AI AGENT\Antigravity Project\hybrid_rag_poc\` (`vn_text_core.py`, `corpus_loader.py`, `index_engine.py`, `benchmark_queries.json`, `run_benchmark.py`, `test_hybrid_rag_poc.py` — `4/4 PASS`).
- **Tập dữ liệu thật:** `35` tệp Markdown (`Javis Brain Default wiki/facts/workflows/profile`, `00 - NGUỒN SỰ THẬT`, `Antigravity/QuantMarket HANDOVER.md`) + `35` cặp trong `evolution.db` = **`36` tài liệu, `377` đoạn**, model `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2` (`384`-dim ONNX).
- **Thông số vận hành thực đo:** Build ấm `9.592s`; dung lượng side-index **`1.998 MB`** (`2.094.854` bytes); RSS tiến trình (`K32GetProcessMemoryInfo`): `44.96 MB -> 697.31 MB` (**`+652.35 MB`**); kiểm chứng xóa & dựng lại (`rebuildability_proof.verified = True`, khớp `377` đoạn & điểm).

| Chế độ Truy xuất (`30` câu thật) | `Recall@5` Tổng | `Hit@1` Tổng | `MRR@5` Tổng | `exact_term` (`R@5 / MRR`) | `vi_paraphrase` (`R@5 / MRR`) | `cross_lingual` (`R@5 / MRR`) | `p50 / p95 (ms)` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`FTS5_ONLY` (OR + BM25)** | **`0.9667`** (`29/30`) | `0.6667` | `0.7844` | **`1.000 / 1.000`** | **`1.000 / 0.6583`** | `0.900 / 0.6950` | `5.58 / 8.41` |
| **`VECTOR_ONLY` (ONNX + FAISS)** | `0.8000` (`24/30`) | **`0.7000`** | `0.7500` | `1.000 / 0.9500` | `0.600 / 0.5000` | `0.800 / 0.8000` | `12.10 / 14.70` |
| **`HYBRID_RRF` (`k = 60`)** | `0.9333` (`28/30`) | **`0.7000`** | **`0.8111`** | `1.000 / 0.9500` | `0.800 / 0.5833` | **`1.000 / 0.9000`** | `16.04 / 18.97` |

- **Phân tích trung thực `E1` (không tô hồng):**
  1. `HYBRID_RRF` đạt **tốc độ `p95 = 18.97 ms`** (nhanh gấp `4.2x` trần `80 ms`), **đứng #1 toàn diện ở chất lượng xếp hạng (`MRR@5 = 0.8111`, `Hit@1 = 0.7000`)** và **kéo `cross_lingual Recall@5` lên `1.000` (`MRR 0.695 -> 0.900`)**.
  2. Tuy nhiên, trên nhóm `vi_paraphrase`, `MiniLM-L12-v2-onnx-Q` chỉ đạt `0.600` (yếu ở tiếng Việt kỹ thuật miền hẹp), khiến RRF đồng trọng số làm tụt 2 câu (`q11`, `q16`) so với `FTS5_ONLY` (`1.000 -> 0.800`).
  3. Mức RSS tăng thêm `+652.35 MB` vượt ngưỡng `<= 500 MB` nếu giữ model ONNX thường trú trong tiến trình chính.

### 3.1. Kết quả Tối ưu Trọng số RRF, So sánh Model Nhẹ & Đóng gói Công cụ (`E1`, `2026-12-14`)
- **Đo tách tiến trình (`hybrid_rag_poc/benchmark_variants.py`, `variant_benchmark_report.json` — `36` tệp / `404` đoạn / giữ nguyên `30` câu benchmark):**
  - `FTS5_ONLY` baseline: `Recall@5 = 0.9667`, `Hit@1 = 0.6333`, `MRR@5 = 0.7594`, `p95 = 5.87 ms`.
  - **`MiniLM-L12-v2 + Weighted RRF (w_fts=1.5, w_vec=0.8)` (Thắng cuộc):** `Recall@5 = 0.9333` (`vi_paraphrase = 0.90`, `cross_lingual = 0.90`), **`Hit@1 = 0.7333` (+10.0%)**, **`MRR@5 = 0.8233` (+0.0639)**, `p95 = 18.85 ms`, side-index `2.17 MB`, delta RSS `+654.48 MB`.
  - `MiniLM-L12-v2 + Equal RRF (1.0 / 1.0)`: `Recall@5 = 0.9333`, `Hit@1 = 0.7000`, `MRR@5 = 0.8056`, `cross_lingual = 1.00`, `vi_paraphrase = 0.80`.
  - `minishlab/potion-multilingual-128M` (`256d` tĩnh): `Equal RRF` đạt `Recall@5 = 0.9000`, `MRR@5 = 0.7594`, `p95 = 7.31 ms` nhưng tiêu tốn **`+1.073.24 MB` RAM** (nặng hơn `MiniLM` `+418.76 MB` và kém chính xác hơn -> loại).
- **Công cụ tra cứu chạy theo nhu cầu (`0 MB` RAM khi nghỉ):** Đóng gói [`hybrid_rag_poc/search_cli.py`](../hybrid_rag_poc/search_cli.py) mặc định cấu hình thắng cuộc (`w_fts=1.5, w_vec=0.8`, nạp `faiss` trước `fastembed`), `6/6` test pass và chạy thật `HYBRID_RRF` thành công cho cả truy vấn tiếng Việt lẫn tiếng Anh.
- **Bộ tách phiên chống mất trí nhớ (`iss-agent-core`):** Đã cài đặt editable vào `.venv-ai` (`pydantic 2.14.4`, Python global giữ nguyên `global_iss = False`), toàn bộ **`23/23` test** (`test_phase1_shadow.py` -> `test_phase4_shadow.py`) **PASS** (`5.35s`).

---

## 4. Kiến trúc Đích 4 Tầng (`Antigravity Hybrid Cognitive Stack v4.0`)

1. **Tầng 0 — `T0 Structural Shield` (Bất biến):** Giữ nguyên `action_gate.py`, `PROTECTED_CATEGORIES`, `Epistemic Gate G1–G8`, `AGENTS.md <= 11 KB`. Mọi điểm số từ ML/RAG/Bandit/Optuna chỉ có quyền **đề xuất hoặc siết chặt**, cấm tự nới quyền hay ghi đè `T0/T1`.
2. **Tầng 1 — Unified Data, `vn_text_core` & Hybrid Semantic Memory:**
   - Hợp nhất 1 bộ chuẩn hóa tiếng Việt (`vn_text_core.py`) dùng chung cho `metacog_v36`, `runtime_guard_hook`, `habit_modeler`, `memory_index`.
   - Side-index `FTS5 + FAISS + RRF` có trọng số tối ưu & cross-encoder nhẹ, mọi hit bắt buộc kèm `provenance` (`file:line` / `db:id`) trước khi bơm `TaskPacket <= 3.000 tokens`.
   - Cài editable `iss-agent-core` gắn với `evolver-marathon-guard` cho tách phiên dài (`>= 500` bước) bằng `Handover JSON v1`.
3. **Tầng 2 — CPU-First Learned Intelligence & Visual QA (`< 25 ms`):**
   - **Semantic Guard:** Bộ phân loại injection/exfiltration (`TF-IDF + LightGBM` hoặc ONNX INT8) song song 32 regex `metacog_v36` (nhắm recall bộ đề mù khác hãng `>= 80%`, `FPR <= 2%`, trễ `< 20 ms`).
   - **Intent & Friction ML:** Thay luật cứng `< 28` từ trong `master-prompt` và mở rộng `pair_classifier.py` bắt ma sát ẩn.
   - **Visual QA Gate 6:** Script `Pillow + opencv-python-headless` kiểm SSIM/màn trắng/tràn layout `< 50 ms/ảnh` trong `pro-release-gate`.
   - **QuantMarket Meta-Labeling (Shadow):** Lớp `LightGBM + SHAP` lọc nhiễu tín hiệu phụ trợ 21 chiến lược hiện hữu (kiểm định bắt buộc bằng Purged WFO + Null Permutation, `0` đụng `QuantBridge_MT5.mq5`).
4. **Tầng 3 — Safe Contextual Bandit, `Optuna` & XAI Reliability:**
   - Chuẩn hóa log `(state, route_action, reward)` từ `PostToolUse` + `evolver`; chỉ kích hoạt `LinUCB`/`Thompson Sampling` thay trọng số `VoC_S2` sau khi có `>= 100` nhãn độc lập + Offline Policy Evaluation (IPS/DR).
   - `Optuna` đa mục tiêu + `TreeSHAP/LinearSHAP` Top-3 attribution + `Calibration (ECE/Brier)` + `Drift (PSI/KS)`.

---

## 5. Impact Preview, Ngân sách Tài nguyên & Kế hoạch Backup / Rollback

| Pha | Tệp / Hệ thống dự kiến chạm khi L0 duyệt | Ngân sách Tài nguyên & Độ trễ | Điểm sao lưu (`06-Luu-tru`) & Kill Criteria |
|---|---|---|---|
| **Pha 1** (Hybrid RAG + `vn_text_core` + `iss-agent-core`) | `aio-engineer-profile/scripts/`, `JavisOS/server/memory_index.py` (adapter side-index, không xóa Markdown), `evolver/hooks/` | Disk side-index `<= 25 MB`; query `p95 <= 80 ms`; RAM worker `<= 500 MB` (cô lập process) | `06-Luu-tru/<YYYY-MM-DD>-hybrid-v4-p1/` (`MANIFEST.md` SHA-256 + `rollback.ps1`); cắt nếu `Recall@5` tổng thấp hơn baseline hoặc `p95 > 80 ms` |
| **Pha 2** (Semantic Guard + Intent/Friction + Visual QA + Meta-Labeling Shadow) | `metacog_v36.py`, `master_prompt_hook.py`, `pair_classifier.py`, `pro-release-gate`, nhánh Shadow riêng cho `QuantMarket Pro` | Hook `PreToolUse` / `PreInvocation` `< 25 ms`; `AGENTS.md <= 11 KB`; `0` chạm EA MQL5 | `06-Luu-tru/<YYYY-MM-DD>-hybrid-v4-p2/`; cắt sau `5–7` ngày nếu `FPR > 2%`, `blind recall < 80%` hoặc lỗi tool tăng |
| **Pha 3** (Bandit Router + `Optuna`/`SHAP` + Calibration/Drift) | `ruulee_kernel.py`, `antigravity_evolver` (Shadow Eval + CUP), báo cáo telemetry | Chỉ bật sau `>= 100` mẫu chấm độc lập; Shadow Test `7` ngày trước CUP | `06-Luu-tru/<YYYY-MM-DD>-hybrid-v4-p3/`; tự rollback 1 lệnh `rollback_cup.ps1` nếu ma sát L0 hoặc lỗi tool không giảm |

---

## 6. Trạng thái Triển khai Thực tế (Cập nhật `2026-12-14`)
- **Đã tự động hoàn tất an toàn (không đụng file live `T1`/production):**
  1. Đã chốt **`KEPT`** cho `CUP-EVOLVER-20261209-V020` và gỡ nhắc hạn ngày 5.
  2. Đã chuẩn hóa & đóng gói công cụ tìm kiếm trí nhớ cục bộ `hybrid_rag_poc/search_cli.py` (`Hit@1 = 0.7333`, `MRR@5 = 0.8233`, `0 MB` RAM khi nghỉ).
  3. Đã cài sẵn và kiểm định `23/23 PASS` bộ tách phiên `iss-agent-core` trong môi trường cô lập `.venv-ai`.
- **Phần giữ nguyên chờ duyệt riêng khi L0 muốn triển khai Production:** Gắn trực tiếp vào `JavisOS/server/memory_index.py`, huấn luyện Semantic Guard cho `metacog_v36`, và Meta-Labeling Shadow trên `QuantMarket Pro`.
