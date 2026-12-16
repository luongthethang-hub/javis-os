"""Thu thập dữ liệu fanpage đối thủ qua CDP. Không dùng chuột/phím thật.

Chạy:
    python fb_doi_thu.py --keyword "học lái xe Tam Điệp" --max-pages 5 \
        --out reports/kinh-doanh/doi-thu-20261206.json

Điều kiện: Chrome debug cổng 9333 đang mở VÀ đã đăng nhập Facebook (cần cho trang tìm kiếm).
Nếu chưa đăng nhập, script trả mã 2 và nói rõ, không cố đoán dữ liệu.

Nguyên tắc:
- Chỉ đọc dữ liệu công khai đang hiển thị; không bấm thích, không bình luận, không nhắn tin.
- Mỗi tab tự mở thì tự đóng; không để lại tab rác.
- Mọi số liệu kèm nguồn là URL trang; chỗ không đọc được ghi null, không suy ra.
"""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys
import time

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

from playwright.sync_api import sync_playwright

CDP = "http://127.0.0.1:9333"
FOLLOWER_RE = re.compile(r"([\d.,]+\s*(?:N|K|M|tr|nghìn|triệu)?)\s*(?:người theo dõi|followers)", re.I)


def text_or_none(el) -> str | None:
    try:
        t = el.inner_text().strip()
        return t or None
    except Exception:
        return None


def search_pages(pg, keyword: str, limit: int) -> list[str]:
    import urllib.parse
    url = "https://www.facebook.com/search/pages/?q=" + urllib.parse.quote(keyword)
    pg.goto(url, wait_until="domcontentloaded", timeout=60000)
    pg.wait_for_timeout(5000)
    hrefs = pg.eval_on_selector_all(
        "a[href]",
        "els => els.map(e => e.href).filter(Boolean)")
    out, seen = [], set()
    for h in hrefs:
        if "facebook.com/" not in h:
            continue
        path = h.split("facebook.com/", 1)[1].split("?")[0].strip("/")
        if not path or " " in path:
            continue
        if path.startswith(("search", "hashtag", "watch", "groups", "events", "login", "help",
                            "policies", "business", "ads", "marketplace", "gaming", "reel",
                            "stories", "photo", "video", "permalink", "sharer", "dialog")):
            continue
        if path.count("/") > 1:          # chỉ nhận trang gốc, không nhận bài viết
            continue
        u = "https://www.facebook.com/" + path
        if u in seen:
            continue
        seen.add(u)
        out.append(u)
        if len(out) >= limit * 3:        # lấy dư để lọc
            break
    return out[:limit]


def read_page(pg, url: str) -> dict:
    rec = {"url": url, "name": None, "followers": None, "followers_raw": None,
           "posts": [], "error": None}
    try:
        pg.goto(url, wait_until="domcontentloaded", timeout=60000)
        pg.wait_for_timeout(4500)
        title = pg.title()
        rec["name"] = re.sub(r"\s*\|\s*Facebook\s*$", "", title).strip() or None
        body = pg.inner_text("body")[:6000]
        m = FOLLOWER_RE.search(body)
        if m:
            rec["followers_raw"] = m.group(0)
            rec["followers"] = m.group(1).strip()
        arts = pg.locator('div[role="article"]')
        n = min(arts.count(), 8)
        for i in range(n):
            a = arts.nth(i)
            txt = text_or_none(a)
            if not txt:
                continue
            reactions = None
            try:
                lbl = a.locator('[aria-label*="bày tỏ cảm xúc"], [aria-label*="reaction"]').first
                reactions = lbl.get_attribute("aria-label")
            except Exception:
                pass
            comments = None
            try:
                cb = a.locator('[aria-label*="bình luận"], [aria-label*="comment"]').first
                comments = cb.get_attribute("aria-label")
            except Exception:
                pass
            rec["posts"].append({
                "text": txt[:600],
                "reactions": reactions,
                "comments": comments,
            })
    except Exception as e:
        rec["error"] = f"{type(e).__name__}: {e}"
    return rec


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--keyword", default="")
    ap.add_argument("--urls-file", default="", help="tệp chứa danh sách URL fanpage, mỗi dòng một URL")
    ap.add_argument("--max-pages", type=int, default=5)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()

    try:
        pw = sync_playwright().start()
        b = pw.chromium.connect_over_cdp(CDP)
    except Exception as e:
        print(f"BỊ CHẶN: không kết nối được Chrome debug 9333 ({type(e).__name__})")
        return 3

    with pw:
        ctx = b.contexts[0]
        pg = ctx.new_page()
        try:
            pg.goto("https://www.facebook.com/", wait_until="domcontentloaded", timeout=45000)
            pg.wait_for_timeout(3000)
            if pg.locator('input[name="email"]').count():
                print("BỊ CHẶN: Chrome debug chưa đăng nhập Facebook")
                return 2
            if a.urls_file:
                raw = pathlib.Path(a.urls_file).read_text(encoding="utf-8")
                urls = [l.strip() for l in raw.splitlines() if l.strip().startswith("http")]
                urls = urls[:a.max_pages]
                print("đọc danh sách:", len(urls), "URL")
            else:
                if not a.keyword:
                    print("BỊ CHẶN: cần --keyword hoặc --urls-file")
                    return 2
                urls = search_pages(pg, a.keyword, a.max_pages)
            print("ứng viên:", len(urls))
            records = []
            for u in urls:
                r = read_page(pg, u)
                print(f"- {r['name']} | {r['followers'] or '?'} | {len(r['posts'])} bài | {r['error'] or 'ok'}")
                records.append(r)
                time.sleep(1.5)
        finally:
            try:
                pg.close()
            except Exception:
                pass

    out = pathlib.Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"keyword": a.keyword, "records": records}, ensure_ascii=False, indent=1),
                   encoding="utf-8")
    print("đã lưu:", out, out.stat().st_size // 1024, "KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
