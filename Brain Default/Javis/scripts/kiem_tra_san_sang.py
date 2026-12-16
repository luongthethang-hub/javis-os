"""Kiểm tra ba điều kiện tiên quyết trước khi Javis chạy SOP đăng bài.

Chỉ đọc, không tạo gì. Trả mã 0 nếu đủ cả ba; 1 nếu thiếu, kèm dòng nói thiếu cái nào.
"""
from __future__ import annotations

import json
import sys
import urllib.request

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

CDP = "http://127.0.0.1:9333"


def main() -> int:
    missing = []
    try:
        with urllib.request.urlopen(f"{CDP}/json/version", timeout=4) as r:
            info = json.loads(r.read())
        print("1. CDP: OK", info.get("Browser", ""))
    except Exception as e:
        missing.append(f"1. CDP 9333 chưa mở ({type(e).__name__})")
        print("1. CDP: THIẾU")

    if not missing:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.connect_over_cdp(CDP)
            ctx = b.contexts[0]

            def check(url: str, need_selector: str, label: str) -> bool:
                """Dùng lại tab sẵn có nếu đúng URL; nếu phải mở tab mới thì đóng ngay sau khi kiểm."""
                own = None
                page = next((x for x in ctx.pages if x.url.startswith(url)), None)
                if page is None:
                    page = ctx.new_page()
                    own = page
                try:
                    page.goto(url, wait_until="domcontentloaded", timeout=45000)
                    page.wait_for_timeout(2500)
                    ok = page.locator(need_selector).count() > 0
                    return ok
                except Exception:
                    return False
                finally:
                    if own is not None:
                        try:
                            own.close()   # không để lại tab rác
                        except Exception:
                            pass

            ok_dola = check("https://dolai.art/ai-image", "button.studio-generate-button", "dola")
            print("2. Dola:", "OK" if ok_dola else "THIẾU khung tạo ảnh")
            if not ok_dola:
                missing.append("2. Dola chưa đăng nhập hoặc đổi giao diện")

            ok_fb = check("https://www.facebook.com/", 'div[role="navigation"]', "facebook")
            print("3. Facebook:", "OK" if ok_fb else "THIẾU đăng nhập")
            if not ok_fb:
                missing.append("3. Facebook chưa đăng nhập trong cửa sổ debug")

    if missing:
        print("THIẾU:", "; ".join(missing))
        return 1
    print("ĐỦ ĐIỀU KIỆN")
    return 0


if __name__ == "__main__":
    sys.exit(main())
