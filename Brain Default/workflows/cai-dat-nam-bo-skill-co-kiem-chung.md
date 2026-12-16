---
type: workflow
name: Cài đặt năm bộ skill có kiểm chứng
slug: cai-dat-nam-bo-skill-co-kiem-chung
group: AI
description: "Cài tuần tự năm nguồn, kiểm chứng từng bước, dừng khi lỗi và bàn giao giới hạn thực tế."
steps:
  - agent: javis-core
    task: |-
      Thực hiện theo hướng dẫn trong phần thân workflow này. Đối chiếu trạng thái thực tế và quyền trước mỗi bước. Chỉ chạy một lệnh cài tại một thời điểm; dừng khi lỗi và báo chủ. Không tự chạy lại sau lỗi khi chưa được chủ đồng ý.
    max_retries: 0
---

# Cài đặt năm bộ skill có kiểm chứng

## Mục tiêu và giới hạn
Hoàn thành yêu cầu cài Caveman, Playwright MCP, Taste Skill, GSAP Skills và Superpowers theo đúng thứ tự chủ đã đưa. Cài đặt là thực thi mã bên thứ ba: kiểm nguồn, môi trường, phạm vi cài và thay đổi dự kiến trước khi chạy. Không tự nâng quyền, tắt bảo mật, xóa dữ liệu hoặc đổi production. Nếu cần lựa chọn phạm vi hay agent đích mà không xác định an toàn, hỏi chủ trước.

## Quy trình
1. Ghi baseline: workspace, hệ điều hành, phiên bản Node/npm, nơi cài dự kiến và trạng thái hiện tại của từng nguồn. Kiểm hậu điều kiện của lần Caveman trước khi thử lại vì lần đó timeout, kết quả chưa rõ. Không coi timeout là bằng chứng chưa có thay đổi.
2. Trước khi tiếp tục sau lỗi timeout đã báo, xin chủ đồng ý chạy lại. Kiểm khả năng cần tương tác và phương án timeout phù hợp. Mỗi lệnh dưới đây chạy riêng, theo đúng thứ tự; kiểm mã thoát và hậu điều kiện, báo thành công/thất bại trước lệnh tiếp theo:
   - `npx skills add JuliusBrussee/caveman`
   - `npx @playwright/mcp@latest`
   - `npx skills add Leonxlnx/taste-skill`
   - `npx skills add greensock/gsap-skills`
   - `npx skills add obra/superpowers`
3. Sau mỗi lệnh, kiểm bằng chứng phù hợp: nơi tệp được cài, tên skill thực tế, agent có thể phát hiện và phiên bản hoặc commit khi xác định được. Nếu tiến trình treo, cần tương tác, thiếu quyền, lỗi hoặc không kiểm được hậu điều kiện, dừng và báo chính xác. Chỉ thử giải pháp khác hoặc chạy lại sau khi chủ đồng ý, bảo toàn yêu cầu dừng khi lỗi.
4. Playwright MCP là server, không mặc định là skill; lệnh `npx @playwright/mcp@latest` có thể khởi chạy server thay vì hoàn tất cài đặt. Kiểm thực tế mà không chờ vô hạn. Nếu mục tiêu là kết nối server với Javis, dùng `javis_add_mcp` qua kho Kết nối theo chính sách, không tự sửa cấu hình MCP. Không khẳng định đã kết nối khi chưa có xác nhận từ gateway.
5. Nếu tất cả bước trước được xác minh, rà phiên bản Node, npm, package và cấu hình liên quan thực tế; phân biệt xung đột được chứng minh với rủi ro chưa kiểm. Không tự thay đổi phiên bản để xử lý xung đột nếu chưa xác định tác động.
6. Bàn giao danh sách từng nguồn và trạng thái, bằng chứng, phạm vi cài, cú pháp kích hoạt đã kiểm, những điều chưa kiểm và đề xuất xử lý xung đột. Không tự nhận `/caveman` hoặc lệnh slash khác hoạt động nếu chưa xác minh môi trường hỗ trợ.

## Điều kiện dừng và nghiệm thu
- Thành công chỉ khi từng mục có bằng chứng hoạt động phù hợp trên môi trường đích và phần bàn giao đủ; không suy từ mã thoát hoặc tên package đơn lẻ.
- Gặp lỗi, quyền thiếu, xác nhận bắt buộc hoặc kết quả chưa rõ thì dừng, ghi vị trí, lỗi, thay đổi đã xác nhận và lựa chọn tiếp theo. Không lặp vô hạn.
- Workflow này là hướng dẫn vận hành, không phải tiến trình nền, lịch tự động hay bảo đảm hoàn thành. Nó không tự chạy khi được tạo.
