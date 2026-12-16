# Biên nhận Submit GitHub issue — Facebook Bridge reload loop

- **Phiên bản:** v1.0
- **Trạng thái:** `SUBMITTED / OPEN / INDEPENDENT QA PASSED (E1)`
- **Issue ID:** `#1919`
- **URL:** https://github.com/blogminhquy/javis-os/issues/1919
- **Repository:** `blogminhquy/javis-os`
- **Submitted at:** `2026-11-28T04:20:30+07:00` (`2026-11-27T21:20:30Z` theo GitHub)
- **Người Submit:** GitHub account `luongthethang-hub`
- **Nguồn nội dung:** `reports/facebook-fitness-at-home-javis-core-issue-escalation-v1.md`
- **Mã hồ sơ:** `FB-BRIDGE-FAH-RELOAD-LOOP-V1`

## Bằng chứng Submit

Lệnh thực thi đã được chủ duyệt:

```text
gh issue create --repo blogminhquy/javis-os \
  --title "[Facebook Bridge][Safe Mode] Reload loop trên management shell, không cuộn thật và parser bỏ 2 article không có lý do" \
  --body-file "reports/facebook-fitness-at-home-javis-core-issue-escalation-v1.md"
```

Kết quả lệnh:

```text
exit=0
https://github.com/blogminhquy/javis-os/issues/1919
```

Hậu kiểm độc lập qua GitHub CLI (`gh issue view 1919 --repo blogminhquy/javis-os --json number,title,url,state,createdAt,author,body`) xác nhận:

```json
{
  "number": 1919,
  "state": "OPEN",
  "url": "https://github.com/blogminhquy/javis-os/issues/1919",
  "createdAt": "2026-11-27T21:20:30Z",
  "author": {"login": "luongthethang-hub"},
  "title": "[Facebook Bridge][Safe Mode] Reload loop trên management shell, không cuộn thật và parser bỏ 2 article không có lý do"
}
```

Body trên GitHub chứa nguyên hồ sơ nguồn, gồm mã `FB-BRIDGE-FAH-RELOAD-LOOP-V1`, URL/ID lead của Fitness At Home, expected/actual, bằng chứng, đề xuất sửa và checklist retest.

## Lưu ý tính nhất quán

Do body được Submit nguyên văn từ artifact đã duyệt, mục 11 trong body vẫn lưu câu lịch sử **`PREFILLED / NOT SUBMITTED`**. Đây là trạng thái của artifact trước thao tác Submit, không phải trạng thái GitHub hiện tại. Trạng thái có thẩm quyền sau thao tác là metadata GitHub ở biên nhận này: **issue `#1919`, `OPEN`, createdAt như trên**. Không sửa nội dung issue sau Submit trong bước này.

## Hậu kiểm an toàn Facebook

- Trước thao tác: Bridge connected, Safe Mode=true, pending=0, writes=0/12; `fb_ext_inspect_controls` không truyền URL xác nhận vẫn ở shell `Quản lý trang`, `is_group=false`, có cảnh báo `Chuyển ngay`.
- Sau thao tác: Bridge connected, Safe Mode=true, pending=0, writes=0/12, URL vẫn là `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`.
- Không gọi `fb_ext_read_page`, không cuộn, không reload/điều hướng Facebook, không click, không đăng/bình luận/Inbox, không đổi cấu hình hoặc tư cách.
- Freeze retest tiếp tục giữ cho đến khi Core có bản sửa/build xác định và QA cho phép chạy checklist.

## Cổng nghiệm thu

- [x] Issue có URL và ID.
- [x] Metadata GitHub xác nhận `OPEN` và timestamp.
- [x] Body khớp hồ sơ nguồn đã duyệt.
- [x] Safe Mode và freeze được giữ nguyên.
- [x] Kiểm định viên độc lập xác nhận **PASS / ĐẠT (E1)** tại `reports/facebook-fitness-at-home-javis-core-issue-submit-independent-qa-v1.md` (`2026-11-28T04:22:36+07:00`).

Bước Submit được phép đóng. Đây không phải xác nhận Core đã sửa lỗi; freeze retest vẫn giữ.
