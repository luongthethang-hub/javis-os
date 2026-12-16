"""Tạo ảnh bằng Dola AI qua CDP, không dùng chuột hay bàn phím thật.

Điều kiện: cửa sổ Chrome debug (cổng 9333) đang mở và đã đăng nhập dolai.art.
Mỗi ảnh 2K tốn khoảng 40 credit; tài khoản free có 60 đến 120 credit mỗi ngày.

Dùng:
    python tao_anh_dola.py --prompt "<mô tả>" --out reports/noi-dung/<ngày>.png [--ratio 4:5] [--res 2K]

Ghi chú vận hành:
- Nút tạo ảnh là `button.studio-generate-button`, không phải button có tên "Generate"
  ở lớp accessibility (đã thử get_by_role và trượt), nên chọn theo class.
- Ảnh trả về nằm trong `img[src]` trỏ về `/api/storage/file?key=generated/...`; tải bằng
  request context của Playwright để giữ cookie phiên.
- Không gỡ watermark hay logo của dịch vụ. Ảnh dùng nguyên trạng.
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
NEG = "cartoon, illustration, cgi, deformed hands, extra fingers, text, watermark, logo"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--prompt", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--ratio", default="4:5")
    ap.add_argument("--res", default="2K")
    ap.add_argument("--wait", type=int, default=300)
    a = ap.parse_args()

    with sync_playwright() as p:
        b = p.chromium.connect_over_cdp(CDP)
        ctx = b.contexts[0]
        pg = next((x for x in ctx.pages if "dolai.art" in x.url), None)
        own = None
        if pg is None:
            pg = ctx.new_page(); own = pg
        pg.goto("https://dolai.art/ai-image", wait_until="domcontentloaded")
        pg.wait_for_timeout(3500)
        pg.bring_to_front()

        for label in (a.ratio, a.res):
            try:
                btn = pg.get_by_role("button", name=label, exact=True).first
                if btn.count():
                    btn.click()
                    pg.wait_for_timeout(400)
            except Exception:
                pass

        tas = pg.locator("textarea")
        tas.first.click()
        tas.first.fill(a.prompt)
        if tas.count() > 1:
            tas.nth(1).fill(NEG)
        pg.wait_for_timeout(400)

        btn = pg.locator("button.studio-generate-button").first
        if not btn.count():
            print("BỊ CHẶN: không thấy nút tạo ảnh (giao diện đổi?)")
            return 2
        btn.click()
        print("đã gửi prompt:", a.prompt[:70], "…")

        deadline = time.time() + a.wait
        got = None
        while time.time() < deadline:
            pg.wait_for_timeout(5000)
            imgs = pg.eval_on_selector_all(
                "img", "els => els.map(e => ({s:e.currentSrc||e.src,w:e.naturalWidth,h:e.naturalHeight}))")
            cands = [i for i in imgs if i["s"].startswith("http") and i["w"] >= 700]
            body = pg.inner_text("body")
            if cands and "Creating your image" not in body:
                got = max(cands, key=lambda i: i["w"] * i["h"])
                break
        if not got:
            print("CHƯA có ảnh trong", a.wait, "giây")
            return 1
        r = pg.request.get(got["s"])
        if not r.ok:
            print("tải ảnh lỗi HTTP", r.status)
            return 1
        out = pathlib.Path(a.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(r.body())
        print(f"OK {got['w']}x{got['h']} -> {out} ({out.stat().st_size//1024} KB)")
        if own is not None:
            own.close()
        return 0


if __name__ == "__main__":
    sys.exit(main())
