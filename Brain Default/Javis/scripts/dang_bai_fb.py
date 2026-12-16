"""Đăng bài lên Fanpage kèm ảnh và hẹn giờ, hoàn toàn qua CDP (không dùng chuột/phím thật).

Điều kiện: Chrome debug cổng 9333 đã đăng nhập Facebook (quét QR một lần là xong).

Dùng:
    python dang_bai_fb.py --page "61597083788565" --text-file <tệp chữ> \
        --image <ảnh.jpg|png> --schedule "2026-12-06 19:30"

Nguyên tắc:
- Không bấm "Đăng" công khai khi có --schedule; chỉ hẹn giờ.
- Ảnh đính bằng set_input_files trên input[type=file] ẩn của composer, nên không cần hộp
  thoại chọn tệp của Windows.
- Mọi bước in ra trạng thái thật; bước nào không thấy phần tử thì dừng và chụp màn hình
  để biết giao diện đổi chỗ nào.
"""
from __future__ import annotations

import argparse
import pathlib
import sys
import time

try:
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

from playwright.sync_api import sync_playwright

CDP = "http://127.0.0.1:9333"


def open_composer(pg, page_id: str) -> bool:
    url = f"https://www.facebook.com/profile.php?id={page_id}"
    pg.goto(url, wait_until="domcontentloaded")
    pg.wait_for_timeout(6000)
    for label in ["Bạn đang nghĩ gì", "What's on your mind", "Tạo bài viết", "Create post", "Viết gì đó"]:
        loc = pg.get_by_text(label, exact=False)
        if loc.count():
            try:
                loc.first.click()
                pg.wait_for_timeout(3000)
                return True
            except Exception:
                continue
    return False


def fill_text(pg, text: str) -> bool:
    for sel in ['div[role="dialog"] div[contenteditable="true"]',
                'div[aria-label="Tạo bài viết"] div[contenteditable="true"]',
                'div[contenteditable="true"][role="textbox"]']:
        loc = pg.locator(sel)
        if loc.count():
            loc.first.click()
            pg.keyboard.insert_text(text)
            pg.wait_for_timeout(1200)
            return True
    return False


def attach_image(pg, image: pathlib.Path) -> bool:
    """Đính ảnh vào composer. Chỉ nhận input file có accept ảnh, rồi chờ ảnh hiện trong khung."""
    sel = 'div[role="dialog"] input[type="file"][accept*="image"]'
    inputs = pg.locator(sel)
    if not inputs.count():
        inputs = pg.locator('input[type="file"][accept*="image"]')
    if not inputs.count():
        return False
    try:
        inputs.first.set_input_files(str(image))
    except Exception:
        return False
    # chờ ảnh hoặc video hiện trong dialog (blob: hoặc https)
    for _ in range(20):
        pg.wait_for_timeout(1500)
        n = pg.evaluate("""() => {
            const d = document.querySelector('div[role="dialog"]');
            if (!d) return 0;
            return Array.from(d.querySelectorAll('img,video'))
                .filter(e => (e.currentSrc||e.src||'').startsWith('blob:') ||
                             ((e.currentSrc||e.src||'').includes('scontent')))
                .length;
        }""")
        if n:
            print("ảnh đã hiện trong khung:", n)
            return True
    return False

def schedule(pg, when: str) -> tuple[bool, str]:
    """Hẹn giờ đăng. Trả (ok, lý do). Chỉ bấm xác nhận khi đã đọc lại được cả ngày và giờ."""
    # 1. mở menu
    for label in ["Lên lịch", "Schedule"]:
        btn = pg.get_by_text(label, exact=True)
        if btn.count():
            try:
                btn.first.click(); pg.wait_for_timeout(2000); break
            except Exception:
                pass
    dlg = pg.locator('div[role="dialog"]:has-text("Lựa chọn lịch đăng")')
    if not dlg.count():
        dlg = pg.locator('div[role="dialog"]:has-text("Chọn lịch đăng")')
    if not dlg.count():
        return False, "không thấy hộp thoại Lựa chọn lịch đăng"
    dlg = dlg.first

    # 2. chọn "Lên lịch đăng sau"
    radios = dlg.locator('input[type="radio"]')
    picked = False
    for i in range(radios.count()):
        if "SCHEDULE" in (radios.nth(i).get_attribute("value") or "").upper():
            radios.nth(i).check(force=True); pg.wait_for_timeout(900); picked = True; break
    if not picked:
        return False, "không thấy lựa chọn hẹn giờ"

    # 3. đặt giờ, rồi đọc lại
    gio = when.split(" ")[-1]
    texts = dlg.locator('input[type="text"]')
    date_val, time_val = "", ""
    for i in range(texts.count()):
        v = texts.nth(i).input_value()
        if ":" in v:
            texts.nth(i).click(); texts.nth(i).fill(gio); pg.wait_for_timeout(600)
            time_val = texts.nth(i).input_value()
        else:
            date_val = v
    if time_val != gio:
        return False, f"giờ không nhận: đọc lại '{time_val}', cần '{gio}'"

    # 4. kiểm ngày khớp hôm nay (định dạng hiển thị '6 Tháng 12, 2026')
    import datetime
    now = datetime.datetime.now()
    if str(now.day) not in date_val or str(now.month) not in date_val:
        return False, f"ngày trong hộp là '{date_val}', không khớp hôm nay ({now.day}/{now.month})"

    # 5. Xong
    done = dlg.get_by_role("button", name="Xong", exact=False)
    if not done.count():
        return False, "không thấy nút Xong"
    done.first.click(); pg.wait_for_timeout(3000)
    if pg.locator('div[role="dialog"]').last.inner_text()[:40].strip() == "":
        pass
    # 6. nút xác nhận của composer phải đổi thành Lên lịch (không phải Đăng)
    for label in ["Lên lịch", "Schedule"]:
        b2 = pg.locator(f'div[role="dialog"] [role="button"]:has-text("{label}")')
        if b2.count():
            b2.last.click(); pg.wait_for_timeout(5000)
            return True, f"đã bấm {label} với ngày {date_val}, giờ {time_val}"
    return False, "đã đặt giờ nhưng không thấy nút xác nhận lịch"



def confirm_submit(pg) -> tuple[bool, str]:
    """Bấm nút chính của composer khi nó đã đổi thành 'Lên lịch', rồi xác nhận composer đóng."""
    for _ in range(3):
        btn = pg.locator('div[role="dialog"] div[role="button"]:text-is("Lên lịch")')
        if not btn.count():
            btn = pg.locator('div[role="dialog"] div[role="button"]:text-is("Schedule")')
        if not btn.count():
            return False, "không thấy nút xác nhận 'Lên lịch' trong footer"
        btn.last.click()
        pg.wait_for_timeout(6000)
        left = pg.locator('div[role="dialog"]:has-text("Tạo bài viết")').count()
        if left == 0:
            return True, "composer đã đóng, bài vào lịch"
        # có thể bị popup chèn lên, đóng rồi thử lại
        for lbl in ["Lúc khác", "Để sau", "Not now"]:
            loc = pg.get_by_text(lbl, exact=True)
            if loc.count():
                loc.first.click(); pg.wait_for_timeout(800); break
    return False, "bấm xác nhận nhưng composer vẫn mở"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--page", required=True)
    ap.add_argument("--text-file", required=True)
    ap.add_argument("--image", default="")
    ap.add_argument("--schedule", default="")
    a = ap.parse_args()

    text = pathlib.Path(a.text_file).read_text(encoding="utf-8")
    with sync_playwright() as p:
        b = p.chromium.connect_over_cdp(CDP)
        ctx = b.contexts[0]
        pg = next((x for x in ctx.pages if "facebook.com" in x.url), None)
        own = None
        if pg is None:
            pg = ctx.new_page(); own = pg
        pg.bring_to_front()
        if not open_composer(pg, a.page):
            print("BỊ CHẶN: không mở được khung soạn bài")
            pg.screenshot(path=r"D:\AI AGENT\_tmp\fb-composer-fail.png")
            return 2
        print("mở được khung soạn")
        if not fill_text(pg, text):
            print("BỊ CHẶN: không điền được chữ")
            return 2
        print("đã điền chữ", len(text), "ký tự")
        if a.image:
            if not attach_image(pg, pathlib.Path(a.image)):
                print("CẢNH BÁO: không đính được ảnh")
            else:
                print("đã đính ảnh")
        if a.schedule:
            ok, why = schedule(pg, a.schedule)
            print("hẹn giờ:", "OK" if ok else "THẤT BẠI", "-", why)
            if not ok:
                pg.screenshot(path=r"D:\AI AGENT\_tmp\fb-schedule-fail.png")
                return 3
            done, why2 = confirm_submit(pg)
            print("xác nhận:", "OK" if done else "THẤT BẠI", "-", why2)
            if not done:
                pg.screenshot(path=r"D:\AI AGENT\_tmp\fb-confirm-fail.png")
                return 4
        pg.screenshot(path=r"D:\AI AGENT\_tmp\fb-composer-state.png")
        print("ảnh trạng thái: D:\\AI AGENT\\_tmp\\fb-composer-state.png")
        if own is not None and not own.is_closed():
            own.close()
        return 0


if __name__ == "__main__":
    sys.exit(main())
