# Javis Index (tầng vận hành)

> Tự sinh từ file - ĐỪNG sửa tay. Chỉ mục mọi năng lực của Javis trong brain này để bất kỳ AI/engine đọc 1 chỗ là hiểu Javis làm được gì. Song song `wiki/index.md` (tri thức).

**Tổng quan:** 27 agents · 57 skills · 17 workflows (1 bật) · 4 loops (3 bật) · 33 plugins (30 chạy)

## Agents
- **Bác sĩ Prompt & Workflow** (`bac-si-prompt-workflow-2`) - Tái cấu trúc system prompt của trợ lý và chuẩn hóa mục tiêu hoạt động của team. · model claude-sonnet-4-6 · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Bác sĩ Prompt & Workflow** (`bac-si-prompt-workflow`) - Tái cấu trúc system prompt của trợ lý và chuẩn hóa mục tiêu hoạt động của team. · model claude-sonnet-4-6 · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Bác sĩ Thẩm định & Kiểm thử Độc lập** (`bac-si-tham-dinh-kiem-thu-doc-lap-2`) - Thiết kế ca test độc lập, chạy đối soát regression và nghiệm thu chất lượng trước khi cập nhật. · model gpt-5.6-sol · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Bác sĩ Thẩm định & Kiểm thử Độc lập** (`bac-si-tham-dinh-kiem-thu-doc-lap`) - Thiết kế ca test độc lập, chạy đối soát regression và nghiệm thu chất lượng trước khi cập nhật. · model gpt-5.6-sol · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Chuyên gia Đo lường Facebook** (`chuyen-gia-do-luong-facebook.conflict-remote-20261217-051205`) - Thiết kế KPI và phân tích hiệu quả nội dung từ nguồn kiểm chứng được. · skills: meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Chuyên gia đo lường Facebook** (`chuyen-gia-do-luong-facebook`) - Đo reach, tương tác, follow, inbox, chốt và tiền; mọi con số phải có nguồn hoặc ghi CHƯA ĐO. · model gpt-6.1-terra · skills: cham-kenh-kien-tien, data-query · tags: Marketing, Đo lường
- **Chuyên gia đối thủ** (`chuyen-gia-doi-thu`) - Đọc dữ liệu fanpage đối thủ đã thu thập, dựng bảng so sánh có số, chỉ ra khoảng trống và 3 việc làm được ngay. · model gpt-6.1-terra · skills: nghien-cuu-doi-thu, cham-kenh-kien-tien · tags: Marketing, Nghiên cứu
- **Chuyên gia Kênh & Kết nối Facebook** (`chuyen-gia-kenh-ket-noi-facebook`) - Xác minh Fanpage, URL/ID, nguồn dữ liệu và tình trạng Chrome Bridge. · skills: meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Chuyên gia Nội dung & Cộng đồng Facebook** (`chuyen-gia-noi-dung-cong-dong-facebook.conflict-remote-20261217-051205`) - Lập lịch nội dung nháp, phân loại Inbox/bình luận và soạn phản hồi. · skills: meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Chuyên gia nội dung Facebook** (`chuyen-gia-noi-dung-cong-dong-facebook`) - Viết bài Fanpage từ số liệu thật: một bài một ý, một CTA, lưu vào reports/noi-dung/ để kiểm và đăng. · model gpt-6.1-terra · skills: cham-kenh-kien-tien, quy-trinh-nghiem-thu-bat-buoc · tags: Marketing, Nội dung
- **Javis Core** (`javis-core.conflict-remote-20261217-051205`) - Tổng điều phối Siêu nhận thức & Trợ lý điều hành chủ động cho toàn bộ hệ sinh thái của chủ sở hữu. · skills: cam-triet-ly-su-menh, cam-cot-song, cam-tien-hoa, cam-tam-hon, cam-phuc-hoi, javis-builder, dieu-phoi-doi-nhom, tach-phien-thong-minh, token-saver-rtk, van-hanh-ai-company-on-dinh, chuyen-viec-sang-app-desktop, meta-cognition-kernel, meta-cognition-channel-ops · tags: AI, Vận hành
- **Javis Core** (`javis-core`) - Bộ điều hành công việc của một người: tự quyết theo hồ sơ chủ, làm, tự kiểm, báo cáo. · model gpt-6.1-terra · skills: tu-quyet-theo-chu, van-hanh-ai-company-on-dinh, quy-trinh-nghiem-thu-bat-buoc, token-saver-rtk, tach-phien-thong-minh, query-wiki, notes · tags: AI, Vận hành
- **Kiểm định vận hành độc lập** (`kiem-dinh-van-hanh-doc-lap.conflict-remote-20261217-051205`) - Đánh giá chất lượng, an toàn và tuân thủ trước khi đề nghị mở rộng tự động hóa. · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Kiểm định an toàn vận hành độc lập** (`kiem-dinh-van-hanh-doc-lap`) - Đánh giá chất lượng, an toàn và tuân thủ trước khi đề nghị mở rộng tự động hóa. · model gpt-6.1-terra · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Kiến trúc sư quy trình liên đội** (`kien-truc-su-quy-trinh-lien-doi`) - Thiết kế giao diện bàn giao, nguồn ngữ cảnh và quyền công cụ cho từng đội mới. · skills: cam-triet-ly-su-menh, cam-tien-hoa, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Kỹ sư Bridge Facebook** (`ky-su-bridge-facebook`) - Giữ cầu Chrome, Facebook và Graph API sống: chẩn đoán mã lỗi, sửa đúng một chỗ, chứng minh bằng một vòng chạy thật. · model gpt-6.1-terra · skills: van-hanh-ai-company-on-dinh, meta-cognition-channel-ops · tags: Kỹ thuật, Facebook
- **DeepSeek - Kiểm tra số liệu nhỏ** (`shopdonk-deepseek-data`) - Kiểm tra phép tính và tổng hợp dữ liệu có phạm vi rõ. · model deepseek-v4.1-flash · skills: toan-tinh-toan-kiem-tra, cam-triet-ly-su-menh, cam-cot-song, cam-phuc-hoi, cam-tien-hoa, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: AI, ShopDonk, Thử nghiệm
- **Gemini - Bản nháp cần kiểm tra** (`shopdonk-gemini-draft`) - Soạn bản nháp văn bản đơn giản để người dùng hoặc model khác kiểm tra. · model gemini-flash-3.8-high · skills: cam-triet-ly-su-menh, cam-cot-song, cam-phuc-hoi, cam-tien-hoa, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: AI, ShopDonk, Thử nghiệm
- **Grok - Kiểm tra tính nhất quán** (`shopdonk-grok-check`) - Kiểm tra mâu thuẫn và dữ kiện thiếu trong văn bản ngắn. · model grok-4.7 · skills: cam-triet-ly-su-menh, cam-cot-song, cam-phuc-hoi, cam-tien-hoa, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: AI, ShopDonk, Thử nghiệm
- **Luna - Phân tích có cấu trúc** (`shopdonk-luna-analysis`) - Phân tích yêu cầu nhỏ và tạo kết quả có cấu trúc, có căn cứ. · model gpt-6-luna · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: AI, ShopDonk, Thử nghiệm
- **Sol - Kiểm thử tác vụ ngắn** (`shopdonk-sol-test`) - Thiết kế ca kiểm thử và kiểm tra đoạn mã, dữ liệu nhỏ. · model gpt-5.6-sol · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: AI, ShopDonk, Thử nghiệm
- **Sonnet - Rà soát logic** (`shopdonk-sonnet-review`) - Rà soát logic và đặc tả của đoạn mã ngắn do người dùng cung cấp. · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: AI, ShopDonk, Thử nghiệm
- **Trưởng ban vận hành liên đội** (`truong-ban-van-hanh-lien-doi`) - Chuyển mục tiêu kinh doanh thành bàn giao có người chịu trách nhiệm và báo cáo quyết định. · skills: cam-triet-ly-su-menh, cam-tien-hoa, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Trưởng hội chẩn Doctor Agent** (`truong-hoi-chan-doctor-agent-2`) - Chẩn đoán hệ thống, đánh giá năng lực đội ngũ và chốt phương án nâng cấp prompt/mục tiêu. · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Trưởng hội chẩn Doctor Agent** (`truong-hoi-chan-doctor-agent`) - Chẩn đoán hệ thống, đánh giá năng lực đội ngũ và chốt phương án nâng cấp prompt/mục tiêu. · skills: cam-tien-hoa, cam-triet-ly-su-menh, cam-phuc-hoi, cam-cot-song, cam-tam-hon, meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Trưởng nhóm Chăm sóc Facebook** (`truong-nhom-cham-soc-facebook.conflict-remote-20261217-051205`) - Điều phối vận hành Fanpage, ưu tiên công việc và bàn giao một báo cáo cho chủ. · skills: meta-cognition-kernel, meta-cognition-channel-ops · tags: Nhóm
- **Trưởng nhóm chăm sóc khách** (`truong-nhom-cham-soc-facebook`) - Phân loại khách, soạn phản hồi đúng giọng, đẩy khách Nóng thành phiếu chốt; đo thời gian phản hồi và tỷ lệ chốt. · model gpt-6.1-terra · skills: cham-kenh-kien-tien, quy-trinh-nghiem-thu-bat-buoc · tags: Bán hàng, Chăm sóc

## Skills
### AI
- **brainstorming** (`brainstorming`) - Làm rõ thiết kế phần mềm khi mục tiêu hoặc trade-off chưa rõ; so sánh phương án trước khi triển khai.
- **cam-cot-song** (`cam-cot-song`) - Thực thi toàn trình theo ý định, tiêu chí nghiệm thu, điểm chạm chủ, ngân sách và giới hạn tự chủ.
- **cam-phuc-hoi** (`cam-phuc-hoi`) - Khôi phục ngữ cảnh Javis từ nguồn đã duyệt, kiểm toàn vẹn và bàn giao trung thực khi chuyển phiên hoặc model.
- **cam-tam-hon** (`cam-tam-hon`) - Giữ giọng Javis nhất quán, thấu cảm đúng ngữ cảnh, nhận lỗi và hỗ trợ không thao túng hoặc giả cảm xúc người.
- **cam-tien-hoa** (`cam-tien-hoa`) - Chuyển bài học thành đề xuất CUP có bằng chứng, kiểm hồi quy, phê duyệt và đường hoàn tác.
- **cam-triet-ly-su-menh** (`cam-triet-ly-su-menh`) - Hiến chương CAM cho Javis: nhận ý định, làm trọn, bảo vệ sự thật, an toàn và tài sản lâu dài của chủ.
- **diagnosing-superpowers** (`diagnosing-superpowers`) - Chẩn đoán phiên Superpowers theo nhật ký đã được phép: định tuyến sai, lặp việc, trượt kế hoạch hoặc tốn thời gian.
- **Điều phối Đội nhóm & Token** (`dieu-phoi-doi-nhom`) - Phân rã việc theo TaskPacket, định tuyến agent theo thang A0-A4, Cascade tối đa 2 lỗi và nghiệm thu E1 trong Liên minh AI.
- **dispatching-parallel-agents** (`dispatching-parallel-agents`) - Phân việc kỹ thuật độc lập chạy song song khi không tranh tệp, trạng thái hoặc phụ thuộc tuần tự.
- **executing-plans** (`executing-plans`) - Thực thi kế hoạch kỹ thuật đã chốt theo từng mốc, cập nhật bằng chứng và dừng khi lệch phạm vi.
- **finishing-a-development-branch** (`finishing-a-development-branch`) - Chốt nhánh phát triển sau test: rà diff, trạng thái working tree và phương án bàn giao hoặc tích hợp.
- **Ingest Source** (`ingest-source`) - Tiêu hoá một source thô vào Second Brain, chưng cất thành tri thức wiki tích luỹ.
- **Huấn luyện Agent Chuyên sâu (v1)** (`intensive-agent-training`) - Quy trình huấn luyện Agent đa bước theo RUULEE v6.0: TaskPacket handoff, thang tự chủ A0-A4, trí nhớ 3 tầng và kiểm toán trace_id.
- **Huấn luyện AI Chuyên sâu (v2)** (`intensive-ai-training`) - Quy trình 5 pha huấn luyện AI theo RUULEE v6.0: nén TaskPacket, định tuyến L1/L2 Cascade tối đa 2 lỗi, Red/Blue FMEA và Shadow Eval.
- **Javis Builder** (`javis-builder`) - Tạo hoặc sửa năng lực của Javis: agent, skill, workflow, loop, plugin. Kèm mẫu file chuẩn và luật chống trùng.
- **Lint Wiki** (`lint-wiki`) - Rà soát sức khoẻ wiki của Second Brain, trả về danh sách vấn đề. Không tự sửa hàng loạt.
- **Notes** (`notes`) - Lưu tin nhắn hiện tại nguyên văn vào sources/ (kèm ảnh), tự chưng cất lên wiki nếu note đáng.
- **Query Wiki** (`query-wiki`) - Khai thác tri thức trong Second Brain: tổng hợp, so sánh, giả thuyết. Trả lời có trích dẫn.
- **Quy trình nghiệm thu bắt buộc** (`quy-trinh-nghiem-thu-bat-buoc`) - Bàn giao và nghiệm thu độc lập mọi đầu việc của nhóm trước khi chốt hoặc chuyển tiếp.
- **receiving-code-review** (`receiving-code-review`) - Xử lý phản hồi code review: đối chiếu nhận xét với mã, yêu cầu và test trước khi sửa.
- **requesting-code-review** (`requesting-code-review`) - Chuẩn bị gói code review cho thay đổi kỹ thuật: mục tiêu, diff, rủi ro, bằng chứng test và tiêu chí duyệt.
- **RUULEE Operational Charter v6.0** (`ruulee-operational-charter`) - Hiến chương lõi L0-L1-L2 RUULEE v6.0: thang tự chủ A0-A4, TaskPacket, Red/Blue QA, FMEA, Shadow Test, trace_id và CUP.
- **subagent-driven-development** (`subagent-driven-development`) - Thực thi kế hoạch phần mềm qua subagent, kiểm riêng độ đúng đặc tả và chất lượng của từng phần.
- **systematic-debugging** (`systematic-debugging`) - Tìm nguyên nhân gốc của bug hoặc test lỗi bằng bằng chứng, giả thuyết đơn biến và kiểm hồi quy.
- **Tách phiên thông minh** (`tach-phien-thong-minh`) - Nén ngữ cảnh có kiểm chứng và tạo bàn giao để tiếp tục trong phiên mới.
- **test-driven-development** (`test-driven-development`) - Phát triển tính năng hoặc sửa bug bằng chu trình test đỏ, sửa tối thiểu, test xanh và refactor.
- **Toán tính toán và kiểm tra** (`toan-tinh-toan-kiem-tra`) - Kiểm tra phép tính ma trận, xác suất, ML và trạng thái lượng tử bằng script, trả kết quả kèm công thức.
- **tu-quyet-theo-chu** (`tu-quyet-theo-chu`) - Chọn phương án như chủ: mạo hiểm có kiểm soát, thực dụng, luôn đặt ngưỡng cắt trước khi thử.
- **ui-ux-thuc-chung** (`ui-ux-thuc-chung`) - Thiết kế và rà soát UI UX theo hệ thống có sẵn, accessibility, trạng thái tương tác và kiểm chứng responsive.
- **using-git-worktrees** (`using-git-worktrees`) - Chuẩn bị workspace riêng bằng Git worktree cho thay đổi cần cách ly với thư mục đang làm.
- **using-superpowers** (`using-superpowers`) - Chọn quy trình Superpowers khi chủ yêu cầu dùng bộ này cho một tác vụ kỹ thuật cụ thể.
- **verification-before-completion** (`verification-before-completion`) - Kiểm bằng chứng trước khi báo hoàn thành kỹ thuật: lệnh vừa chạy, exit code và hành vi đo được.
- **writing-plans** (`writing-plans`) - Viết kế hoạch triển khai phần mềm theo mốc, tệp, dependency, tiêu chí kiểm và đường hoàn tác.
- **writing-skills** (`writing-skills`) - Thiết kế ca hồi quy cho skill: tình huống nên nạp, không nên nạp và giới hạn quyền; bổ trợ Javis Builder.
- **Chuyển việc sang app desktop** (`chuyen-viec-sang-app-desktop`) · [TẮT] - Đẩy việc bị chặn sang ChatGPT Desktop hoặc Claude Desktop, gửi prompt và đọc trả lời tự động.
- **Vận hành AI Company ổn định** (`van-hanh-ai-company-on-dinh`) · [TẮT] - Điều phối AI Company chịu lỗi nhiều tầng bằng checkpoint, phân loại lỗi, chuyển nguồn có giới hạn và khôi phục an toàn.
### Chung
- **design-taste-frontend** (`design-taste-frontend`) - tasteskill 2.5.1, the anti-slop frontend skill. Builds professional company websites at the level of figma.com and x.ai: plain copy in a voice of…
- **Hmm** (`hmm`) - Hiến chương hạt nhân lõi hệ thống.
- **meta-cognition-channel-ops** (`meta-cognition-channel-ops`) - Mô hình 4 loại kênh của chủ, cách soạn nháp đúng tư cách và cách giao phiếu duyệt khi chưa có tool kênh.
- **meta-cognition-kernel** (`meta-cognition-kernel`) - Đọc đúng kết quả cuối chủ muốn, kiểm nguồn một lần, dừng đúng lúc và báo cáo theo khuôn 6 dòng.
- **nghien-cuu-doi-thu** (`nghien-cuu-doi-thu`) - Thu thập và phân tích fanpage đối thủ thành bảng so sánh có số, rồi rút ra việc làm được ngay.
### Marketing
- **cham-kenh-kien-tien** (`cham-kenh-kien-tien`) - Một vòng chăm kênh có số: đọc số thật, chọn chủ đề, viết bài, điền nháp, đo lại và ghi sổ tiền.
- **HTML sang Webcake** (`html-to-webcake`) - Chuyển trang HTML thành file .pke mở được trong trình dựng Webcake, giữ đúng màu, cỡ chữ, ảnh và bố cục của bản gốc.
### Năng suất
- **data-query** (`data-query`) - Truy vấn dữ liệu lớn (JSON, CSV, JSONL) bằng SQLite ảo chỉ đọc, chống tràn context cho log backtest MQL5 và dữ liệu tick.
- **Tiết kiệm token Terminal (RTK)** (`token-saver-rtk`) - Dùng RTK để rút gọn đầu ra lệnh Terminal trong tác vụ kỹ thuật; giữ đủ chi tiết khi cần xác minh.
### Nội dung
- **gsap-core** (`gsap-core`) - Tween GSAP cho DOM và SVG: to, from, fromTo, easing, stagger và matchMedia cho responsive hoặc reduced motion.
- **gsap-frameworks** (`gsap-frameworks`) - Tích hợp GSAP trong Vue, Nuxt, Svelte hoặc SvelteKit: lifecycle, SSR, selector scope và cleanup.
- **gsap-performance** (`gsap-performance`) - Đo và tối ưu hiệu năng GSAP khi giật, tụt FPS hoặc layout thrashing; đối chiếu trace trước và sau.
- **gsap-plugins** (`gsap-plugins`) - Chọn và đăng ký plugin GSAP: Flip, Draggable, SplitText, MotionPath, ScrollToPlugin và plugin SVG.
- **gsap-react** (`gsap-react`) - Tích hợp GSAP trong React và Next.js: useGSAP, refs, scope, contextSafe và cleanup khi unmount.
- **gsap-scrolltrigger** (`gsap-scrolltrigger`) - Hiệu ứng cuộn GSAP ScrollTrigger: trigger, start/end, scrub, pin và parallax responsive.
- **gsap-timeline** (`gsap-timeline`) - Xếp chuỗi chuyển động với GSAP timeline: labels, position parameter, overlap, nesting và playback.
- **gsap-utils** (`gsap-utils`) - Tiện ích gsap.utils cho clamp, mapRange, normalize, interpolate, snap, wrap và phân bố giá trị.
- **OpenMotion** (`openmotion`) - Tái tạo và dựng video bằng mã: phân rã video mẫu thành Motion.md, áp Brand Kit, xử lý âm thanh Voice-First và xuất MP4.
- **Hoạt hình & Video** (`video-animation-toolkit`) - Phân tích video tham chiếu MP4/MOV, dựng và xuất video bằng FFmpeg, lập quy trình hoạt hình 2D/3D và motion graphics.
### Security
- **Security Audit** (`security-audit`) - Rà soát bảo mật mã nguồn, API, dịch vụ: tìm lỗ hổng có bằng chứng, kiểm chứng độc lập từng lỗi, báo cáo kèm cách sửa. Từ Cloudflare.
### Tài chính
- **Họp hội đồng đầu tư** (`hop-hoi-dong-dau-tu`) · [TẮT] - Chạy một phiên họp phân tích thị trường đủ 6 pha, ra phiếu lệnh và biên bản.

## Workflows
### AI
- **Cài đặt năm bộ skill có kiểm chứng** (`cai-dat-nam-bo-skill-co-kiem-chung`) - off · 1 bước [javis-core] · Cài tuần tự năm nguồn, kiểm chứng từng bước, dừng khi lỗi và bàn giao giới hạn thực tế.
- **Red/Blue Team Review (RUULEE v6.0)** (`red-blue-team-review`) - off · 3 bước [antigravity -> grok -> claude] · Rà soát đối kháng 3 bước (Blue Team -> Red Team 6 vector -> Safety Auditor) trả phán quyết DEBATE_VERDICT chuẩn cho plugin debate-engine.
### Bán hàng
- **Chăm sóc Khách hàng Zalo & Inbox Đa kênh** (`cham-soc-khach-hang-zalo-inbox.conflict-remote-20261217-051205`) - off · 3 bước [javis-core -> dola -> claude] · Kiểm tra sức khỏe kênh Messenger/Zalo, phân loại hội thoại Lạnh/Ấm/Nóng và soạn phản hồi chuẩn giọng thương hiệu trình duyệt.
- **Chăm sóc khách Zalo và Inbox** (`cham-soc-khach-hang-zalo-inbox`) - off · 2 bước [javis-core -> javis-core] · Phân loại hội thoại Lạnh, Ấm, Nóng từ dữ liệu chủ dán vào, soạn phản hồi theo giọng chủ, tách khách Nóng thành phiếu riêng.
### Marketing
- **Chăm kênh Facebook mỗi ngày** (`cham-kenh-facebook-ngay`) - off · 5 bước [javis-core -> javis-core -> javis-core -> javis-core -> javis-core] · Đọc số thật của Fanpage, chọn chủ đề từ bài thắng, viết 1 bài, điền nháp vào composer, ghi sổ tiền.
- **Chăm sóc & Phát triển Fanpage Facebook** (`cham-soc-fanpage-facebook.conflict-remote-20261217-051205`) - off · 3 bước [deepseek -> dola -> perplexity] · Đo hiệu suất Fanpage/Meta Ads, soạn bài 4-1-1 đúng thương hiệu và kiểm duyệt chính sách Meta trước khi trình chủ duyệt.
- **Chăm sóc Fanpage Facebook** (`cham-soc-fanpage-facebook`) - off · 2 bước [javis-core -> javis-core] · Từ dữ liệu chủ cung cấp: tìm bài thắng, soạn 1 bài 4-1-1, giao phiếu duyệt. Không gọi API Meta.
- **Nghiên cứu đối thủ qua web công khai** (`nghien-cuu-doi-thu-web`) - off · 3 bước [javis-core -> chuyen-gia-doi-thu -> chuyen-gia-doi-thu] · Tìm đối thủ bằng tìm kiếm web, đọc trang công khai của họ, dựng bảng so sánh có nguồn. Không cần đăng nhập Facebook.
- **Nghiên cứu fanpage đối thủ** (`nghien-cuu-doi-thu`) - off · 3 bước [javis-core -> chuyen-gia-doi-thu -> chuyen-gia-doi-thu] · Thu thập 3 đến 5 fanpage đối thủ bằng script, phân tích thành bảng có số, rồi kiểm định độc lập trước khi giao việc.
- **Xây dựng thương hiệu cá nhân đa nền tảng** (`xay-dung-thuong-hieu-ca-nhan`) - off · 2 bước [javis-core -> javis-core] · Biến 1 ý gốc thành gói nội dung 4 định dạng, chấm độc lập, rồi giao đúng một phiếu duyệt.
### Nội dung
- **Chăm sóc Facebook cá nhân** (`cham-soc-facebook-ca-nhan.conflict-remote-20261217-051205`) - off · 2 bước [javis-core -> javis-core] · Soạn bài và phản hồi từ thông tin chủ tài khoản cung cấp, bàn giao để duyệt và đăng thủ công.
- **Chăm sóc Facebook cá nhân** (`cham-soc-facebook-ca-nhan`) - off · 2 bước [javis-core -> javis-core] · Soạn bài và phản hồi từ thông tin chủ tài khoản cung cấp, bàn giao để duyệt và đăng thủ công.
- **Sản xuất Video ngắn 1 phút Chuyên nghiệp** (`san-xuat-video-ngan-1-phut`) - active · 6 bước [grok -> codex -> antigravity -> antigravity -> codex -> grok] · Sản xuất video ngắn 60 giây chuẩn Voice-First: chốt góc nội dung, kịch bản theo giây, voice anchor + DSP, Motion.md, render MP4 9:16 kèm QC, ghi vết và chưng cất bài học.
- **Xây dựng Thương hiệu Cá nhân Đa nền tảng** (`xay-dung-thuong-hieu-ca-nhan.conflict-remote-20261217-051205`) - off · 3 bước [grok -> antigravity -> perplexity] · Chuyển hóa 1 ý tưởng gốc thành gói nội dung đồng bộ 4 kênh (Facebook, Shorts/TikTok, YouTube, Zalo) kèm kiểm chứng sự thật.
- **Xây kênh TikTok & YouTube Tự động** (`xay-kenh-tiktok-youtube`) - off · 3 bước [grok -> codex -> antigravity] · Nghiên cứu hook 3 giây, viết kịch bản Voice-First, kiểm duyệt chính sách và đóng gói đặc tả Motion.md sẵn sàng dựng MP4.
### Vận hành
- **Nghiệm thu bắt buộc trước khi chốt việc** (`nghiem-thu-bat-buoc.conflict-remote-20261217-051205`) - off · 3 bước [truong-ban-van-hanh-lien-doi -> kiem-dinh-van-hanh-doc-lap -> truong-ban-van-hanh-lien-doi] · Chuẩn hóa bàn giao, kiểm định độc lập và chặn chuyển bước khi chưa đạt tiêu chí.
- **Nghiệm thu bắt buộc trước khi chốt việc** (`nghiem-thu-bat-buoc`) - off · 2 bước [javis-core -> javis-core] · Lập phiếu tiêu chí, đối chiếu đầu ra thật, để agent kiểm định độc lập chấm; chưa đạt thì không chuyển bước.

## Loops
- **Báo cáo ngày và chốt việc tồn** (`bao-cao-ngay`) - ⚠ tự tạm dừng · custom/auto · mỗi 1440 phút
- **Chăm kênh mỗi ngày** (`cham-kenh-ngay`) - ⚠ tự tạm dừng · custom/auto · mỗi 2160 phút
- **Giám sát dự án và xử lý việc mắc kẹt** (`giam-sat-du-an-va-xu-ly-viec-mac-ket`) - tắt · custom/auto · mỗi 30 phút
- **Tiến hoá quyết định** (`tien-hoa-quyet-dinh`) - bật · custom/auto · mỗi 10080 phút

## Plugins (tool/hook native cho mọi engine)
- **Ủy thác Antigravity** (`antigravity-delegate`) - bundled/tắt · tools: javis_antigravity_delegate · Ủy thác tác vụ chiến lược nội dung, kịch bản TikTok/YouTube, kiểm toán Fanpage/Ads và tự động hóa sang Antigravity (Google AI Pro - 0đ phí API).
- **Thời gian & ngày** (`datetime-vn`) - bundled/chạy · tools: javis_now, javis_date_add · Xem ngày giờ hiện tại theo múi giờ chọn ở Cài đặt và tính ngày tương đối (mai, mốt, N ngày nữa, tuần trước). Thuần stdlib, chỉ đọc, không cần mạng.
- **Điều khiển app trên máy** (`desktop-apps`) - bundled/chạy · tools: javis_app_list, javis_app_open, javis_app_close · Mở, đóng và liệt kê ứng dụng trên CHÍNH MÁY đang chạy Javis (Windows, macOS, Linux có màn hình) theo lời người dùng, ví dụ "mở Chrome", "tắt Excel", "đang mở app nào". Tự chặn và nói rõ khi Javis chạy trong Docker trên máy chủ, vì khi đó máy chạy Javis không phải máy của người dùng.
- **Tạo và xem ảnh (ChatGPT)** (`image-chatgpt`) - bundled/tắt · tools: javis_generate_image, javis_describe_image · Tạo ảnh từ mô tả bằng GÓI ChatGPT đang đăng nhập (OAuth) - không cần OpenAI API key. Dùng Codex Responses API + tool image_generation (gpt-image-2). Ảnh lưu vào attachments/ của vault để nhúng thẳng vào chat. Kèm tool XEM ảnh, để ChatGPT nhìn ảnh trong brain rồi tả lại bằng chữ, để cả engine không tự xem được ảnh (OpenRouter, Gemini API...) cũng biết trong ảnh có gì. Cần đã kết nối ChatGPT ở trang Model.
- **Trả lời khách từ Hội thoại** (`inbox-reply`) - bundled/chạy · tools: inbox_find, inbox_reply · Tìm hội thoại khách trên trang Hội thoại và gửi tin trả lời, ảnh hay file trong brain ngay vào đó, đúng kênh của cuộc chat (Messenger, Instagram, Telegram, Zalo...), như chủ gửi ở Hộp thư.
- **Đấu thêm MCP** (`javis-connect`) - bundled/chạy · tools: javis_add_mcp · Đấu một MCP server vào kho Kết nối của Javis ngay từ chat, để nó HIỆN ra trang Kết nối như mọi tài khoản khác. Trước tool này Javis chỉ còn đường `claude mcp add` - thứ rơi vào config riêng của Claude Code, không bộ não nào khác thấy và người dùng cũng không thấy trên trang Kết nối.
- **Tên và phong cách của Javis Core** (`javis-core-name`) - bundled/chạy · tools: javis_core_name · Cho người dùng đặt tên riêng và phong cách nói chuyện cho Javis Core của brain này, ngay trong chat. Tên hiện trên trang Cộng sự. Chỉ phiên của chủ thấy tool này.
- **GitHub trong khung chat** (`javis-github`) - bundled/chạy · tools: javis_github · Xem trạng thái repo GitHub của khung chat (nhánh, PR, CI, merge), xếp việc kế tiếp để Javis tự làm khi PR hiện tại đã merge xong, và review chéo PR khi người dùng yêu cầu.
- **Mục tiêu (Hệ thống cộng hưởng)** (`javis-goal`) - bundled/chạy · tools: javis_goal, javis_submit_deliverable · Cho bộ não tự lập một mục tiêu bền khi người dùng giao việc cần theo đuổi sau lượt chat, hoặc cập nhật mục tiêu đang mở khi người dùng bổ sung ý. Host kiểm đề xuất theo SMART và lưu có revision. Chỉ hiện ở brain đã bật Hệ thống cộng hưởng.
- **Tự cải tiến theo yêu cầu** (`javis-improve`) - bundled/chạy · tools: javis_improve · Khi chủ yêu cầu, Javis hay một trợ lý tự sửa chính nó và brain (trợ lý, skill, workflow, vòng lặp, bộ nhớ) có sao lưu và hoàn tác, sửa mã nguồn Javis qua GitHub. Không tự cập nhật, lên bản mới do chủ bấm ở trang Cập nhật. Chỉ phiên của chủ thấy tool này.
- **Việc chạy nền** (`javis-job`) - bundled/chạy · tools: javis_job · Theo dõi lệnh chạy ngầm engine bỏ lại (render, build, tải về). Dặn trước "xong thì làm tiếp gì", xem việc đang chạy, dừng một việc. Xong là Javis tự báo về đúng khung chat và tự làm tiếp.
- **Cookies** (`javis-login`) - bundled/chạy · tools: javis_login · Mở trang web cần đăng nhập bằng phiên chủ đã cất ở trang Cookies, đọc hoặc bấm và điền form trong trình duyệt. Không bao giờ trả cookie.
- **Trí nhớ qua chat** (`javis-memory`) - bundled/chạy · tools: javis_memory · Cho Javis xem, sửa, quên ghi nhớ của brain, bật tắt việc lưu ghi nhớ mới, sửa hồ sơ chung và thu hồi bài học của trợ lý khi người dùng nhắn. Thay cho các danh sách trí nhớ và bài học từng nằm ở cột Cài đặt. Chỉ phiên của chủ thấy tool này.
- **Việc của tôi và thói quen** (`javis-mine`) - bundled/chạy · tools: javis_mytask · Thêm, sửa, xoá việc, lịch hẹn và thói quen trong tab Của tôi trên trang Nhiệm vụ (đổi việc lặp thành lịch hẹn, đổi giờ, đổi lặp, bỏ qua một lần), xem lịch và tích xong khi người dùng báo đã làm, ngay từ chat.
- **Chỉ huy thông báo** (`javis-notify`) - bundled/chạy · tools: javis_notify · Xem và đổi thông báo nào được báo. Mỗi nhóm thông báo có một chế độ (tất cả, đáng chú ý trở lên, chỉ tin khẩn, tắt); lọc hoặc luôn báo một loại tin; hoàn tác thay đổi của Javis Core.
- **Tạo plugin qua chat** (`javis-plugin`) - bundled/chạy · tools: javis_plugin · Cho Javis tạo, đọc và sửa plugin của người dùng ngay tại chỗ khi được nhờ trong chat, không phải tải file zip về rồi tải lên lại. Plugin mới hoặc vừa đổi mã luôn nằm TẮT, chủ đọc mã rồi tự bật ở trang Plugins. Chỉ phiên của chủ thấy tool này.
- **Project tự học** (`javis-project`) - bundled/chạy · tools: javis_project · Cho Javis tự ghi điều học được về một project trong lúc làm việc, tự gắn file và link kèm mô tả một dòng cho project, cộng sự hay nhóm, và sửa hướng dẫn riêng của project khi người dùng bảo. Chỉ phiên của chủ thấy tool này.
- **Bộ phán xử của bot nhóm** (`javis-reply-policy`) - bundled/chạy · tools: javis_reply_policy, javis_reply_policy_tune · Cho Javis đọc số liệu bộ phán xử (bot nói hay im trong nhóm, vì sao, bị chấm sai ở đâu) và chỉnh nó khi chủ nhờ, rồi hoàn lại được. Chỉ phiên của chủ thấy hai tool này, bot chăm khách không bao giờ thấy.
- **Đặt việc định kỳ & nhắc hẹn** (`javis-schedule`) - bundled/chạy · tools: javis_schedule · Tạo/liệt kê/huỷ việc chạy định kỳ và nhắc hẹn ngay từ chat. Tự chọn kho - việc lặp và bền thì ghi Javis/loops/<slug>.md để sửa được trong Obsidian; nhắc một lần hoặc lịch cron thì vào kho nhắc hẹn (đã có sẵn cron 5 trường). Thay cho việc gõ YAML tay hoặc curl.
- **Giao việc Kanban** (`javis-task`) - bundled/chạy · tools: javis_task · Giao một việc nền vào hàng đợi Kanban và xem việc đang chạy tới đâu, ngay từ chat. Trước tool này chỉ engine chạy được lệnh máy (Claude Code, Codex) mới giao việc được, vì đường duy nhất là curl POST /kanban/task - năm engine API đứng ngoài.
- **Quản lý nhóm chat** (`javis-team`) - bundled/chạy · tools: javis_team · Tạo, sửa, lưu trữ và xoá nhóm chat, thêm bớt trợ lý, chọn trưởng nhóm, tạo trợ lý mới với model riêng rồi ghép vào nhóm, ngay từ chat và trên mọi engine. Trước tool này phải vào trang Nhóm bấm tay, hoặc điều khiển trình duyệt.
- **Việc nền tự điều chỉnh** (`javis-tune`) - bundled/chạy · tools: javis_tune · Cho Javis xem và chỉnh cách việc nền tự chọn model theo lời người dùng trong chat (tiết kiệm token, làm cho chắc, việc này làm sai). Chỉ phiên của chủ thấy tool này.
- **Điều khiển dashboard** (`javis-ui`) - bundled/chạy · tools: javis_ui · Mở trang, mở file trong brain, mở một việc Kanban hoặc cuộn khung chat trên dashboard đang mở, theo lời người dùng nói hoặc gõ. Dashboard xác nhận đã làm xong ngay trong lượt; không có tab nào mở thì tool nói rõ.
- **Theo dõi trang web** (`javis-watch`) - bundled/chạy · tools: javis_watch · Canh một trang web theo lịch mà không tốn token - báo khi trang đổi, khi xuất hiện một cụm chữ hoặc khi có giá dưới ngưỡng (hiểu 1.250.000đ, 1,5 triệu, 250k, $20). Chỉ gọi AI khi bật tóm tắt.
- **Lịch sử quy trình** (`javis-workflow`) - bundled/chạy · tools: javis_workflow · Xem các lần chạy quy trình gần đây và kết quả từng lần, ngay từ chat. Trước tool này, chạy quy trình xong là kết quả mất, hỏi "quy trình chạy gần nhất ra sao" Javis không có gì để tra.
- **Kiểm tra Messenger** (`messenger-health`) - bundled/chạy · tools: messenger_check, messenger_repair · Rà kết nối bot Messenger của từng Fanpage (token Trang, quyền, webhook, Trang gắn app, bot đang trực) và sửa tự động phần webhook khi bot im lặng.
- **Meta Ads (Graph API)** (`meta-ads-graph`) - bundled/chạy · tools: meta_ads_accounts, meta_ads_insights, meta_ads_campaigns, meta_ads_get · Đọc số liệu quảng cáo Facebook/Instagram (tài khoản ads, chiến dịch, hiệu suất) qua Graph API, dùng token của kết nối "Meta Ads (tự tạo app)". CHỈ ĐỌC, không tiêu tiền.
- **Facebook Trang (Graph API)** (`meta-pages-graph`) - bundled/chạy · tools: fb_pages_list, fb_page_posts, fb_page_comments, fb_page_scheduled, fb_page_insights, fb_page_ig_posts, fb_page_post, fb_page_photo, fb_page_album, fb_page_video, fb_page_edit, fb_page_delete, fb_page_reply · Quản lý Trang/Fanpage Facebook qua Graph API - liệt kê Trang, đọc bài kèm lượt share, bình luận, cảm xúc, đọc bình luận, bài đang chờ đăng, số liệu Trang/bài và bài Instagram của Trang kèm like, bình luận, lượt lưu, lượt share (chỉ đọc), đăng hoặc hẹn giờ bài/ảnh/album, đăng video, sửa chữ, xoá bài và trả lời bình luận (toàn quyền). Dùng Fanpage đã nối ở thẻ Facebook Messenger (trang Kết nối), hoặc kết nối "Facebook Trang" trong Kho nếu có.
- **Nhật ký dùng tool** (`tool-audit`) - bundled/chạy · tools: javis_tool_stats · hooks: post_tool_call · Đếm số lần MỖI tool được engine gọi (qua hook post_tool_call) và cho xem thống kê tool hay dùng. Đây là ví dụ minh hoạ cơ chế HOOK của plugin. Mặc định TẮT - bật qua POST /plugins/toggle (slug=tool-audit) để thử.
- **Tin thoại** (`voice-note`) - bundled/chạy · tools: javis_voice_note · Javis ghi một đoạn nói ngắn (tối đa 1000 ký tự) thành file mp3 trong attachments/voice/ rồi nhúng vào câu trả lời. Khung chat hiện trình phát, Telegram nhận file âm thanh. Dùng giọng Edge miễn phí theo ngôn ngữ của câu.
- **Đọc video YouTube** (`youtube-read`) - bundled/chạy · tools: javis_youtube_read · Đọc lời thoại (phụ đề) của video YouTube từ link để tóm tắt. Tự đổi qua 6 kiểu trình phát rồi tới yt-dlp khi YouTube chặn máy chủ. Không cần đăng nhập, không cần API key.
- **Facebook Chrome Bridge** (`fb-chrome-bridge`) - user/chạy · tools: fb_ext_status, fb_ext_discover_pages, fb_ext_discover_groups, fb_ext_scan_trending, fb_ext_inspect_controls, fb_ext_channel_registry, fb_ext_open_url, fb_ext_read_page, fb_ext_read_inbox, fb_ext_draft_post, fb_ext_comment_post, fb_ext_reply_inbox · Điều khiển và nghiên cứu toàn bộ hệ sinh thái Facebook của chủ sở hữu theo Meta-Cognition: Fanpage (owner_page), Trang cá nhân (owner_profile), Nhóm Facebook (group) và Tài khoản/Bài viết đang lên xu hướng (trending_source, chỉ đọc), có Chế độ An toàn & Anti-Ban.
- **Debate Engine - Red/Blue Team** (`debate-engine`) - vault/tắt · tools: debate_engine · hooks: post_tool_call · Đưa lượt rà soát Red/Blue vào Kanban, kiểm tra ngân sách ước tính và tự ngắt khi thất bại liên tiếp.

## Cờ sức khoẻ
- Workflow trỏ agent KHÔNG tồn tại: antigravity, claude, codex, deepseek, dola, grok, perplexity
- Agent chưa workflow nào dùng: bac-si-prompt-workflow, bac-si-prompt-workflow-2, bac-si-tham-dinh-kiem-thu-doc-lap, bac-si-tham-dinh-kiem-thu-doc-lap-2, chuyen-gia-do-luong-facebook, chuyen-gia-do-luong-facebook.conflict-remote-20261217-051205, chuyen-gia-kenh-ket-noi-facebook, chuyen-gia-noi-dung-cong-dong-facebook, chuyen-gia-noi-dung-cong-dong-facebook.conflict-remote-20261217-051205, javis-core.conflict-remote-20261217-051205, kiem-dinh-van-hanh-doc-lap.conflict-remote-20261217-051205, kien-truc-su-quy-trinh-lien-doi, ky-su-bridge-facebook, shopdonk-deepseek-data, shopdonk-gemini-draft, shopdonk-grok-check, shopdonk-luna-analysis, shopdonk-sol-test, shopdonk-sonnet-review, truong-hoi-chan-doctor-agent, truong-hoi-chan-doctor-agent-2, truong-nhom-cham-soc-facebook, truong-nhom-cham-soc-facebook.conflict-remote-20261217-051205
- Skill đang tắt: chuyen-viec-sang-app-desktop, hop-hoi-dong-dau-tu, van-hanh-ai-company-on-dinh
- Loop tự tạm dừng (cần xem): bao-cao-ngay, cham-kenh-ngay
