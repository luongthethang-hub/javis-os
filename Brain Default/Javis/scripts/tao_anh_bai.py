"""Tạo ảnh bài đăng 1080x1080: ảnh AI (hoặc ảnh chủ đưa) + dải thương hiệu phía dưới.

Vì sao có file này: bản free của nguồn ảnh AI có watermark ở góc phải dưới, và ảnh trả về
thường chỉ 768px. Cắt đúng dải watermark rồi ghép vào khung 1080x1080 có dải chữ của trang
là cách rẻ nhất để có ảnh dùng được ngay mà không cần key.

Dùng:
    python tao_anh_bai.py --photo <ảnh nguồn> --out <đích.png> \
        --title "Dạy lái xe NINH BÌNH" --line "Nhắn tin để nhận lịch khai giảng"

Nếu không có --photo, script tự tạo ảnh AI qua endpoint không cần key (Pollinations), có
thử lại khi bị 402 (giới hạn tạm thời). Mọi bước đều in ra đường dẫn và mã lỗi thật.
"""
from __future__ import annotations

import argparse
import pathlib
import sys
import time
import urllib.parse
import urllib.request

from PIL import Image, ImageDraw, ImageFont

# Console Windows mặc định cp1252: in tiếng Việt là crash sau khi đã ghi ảnh, khiến
# vòng chạy tưởng lỗi. Ép UTF-8 ngay từ đầu.
try:
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_REG = r"C:\Windows\Fonts\segoeui.ttf"
BG = (11, 61, 46)
ACC = (255, 196, 64)
FG = (245, 247, 245)
MUT = (196, 214, 205)
CANVAS = 1080
PHOTO_H = 810
WATERMARK_CROP = 52  # dải logo của bản free nằm sát đáy ảnh


def fetch_ai(prompt: str, out: pathlib.Path, tries: int = 5) -> pathlib.Path:
    q = urllib.parse.quote(prompt)
    url = f"https://image.pollinations.ai/prompt/{q}?width=1024&height=1024&seed={int(time.time()) % 100000}"
    last = ""
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=120) as r:
                data = r.read()
            out.write_bytes(data)
            print(f"[ai] lần {i+1}: {len(data)//1024} KB -> {out}")
            return out
        except Exception as e:  # 402 là giới hạn tạm, chờ rồi thử lại
            last = f"{type(e).__name__}: {e}"
            print(f"[ai] lần {i+1} lỗi {last}")
            time.sleep(40)
    raise SystemExit(f"không tạo được ảnh AI: {last}")


def build(photo: pathlib.Path, out: pathlib.Path, title: str, line: str, fmt: str = "square") -> pathlib.Path:
    canvas_w, photo_h = (1080, 1080) if fmt == "square" else (1080, 1080)
    canvas_h = 1080 if fmt == "square" else 1350
    img = Image.open(photo).convert("RGB")
    # cắt dải watermark dưới đáy rồi cắt giữa cho khớp khung
    w, h = img.size
    img = img.crop((0, 0, w, max(1, h - WATERMARK_CROP)))
    w, h = img.size
    target_ratio = canvas_w / photo_h
    cur = w / h
    if cur > target_ratio:
        nw = int(h * target_ratio)
        img = img.crop(((w - nw) // 2, 0, (w + nw) // 2, h))
    else:
        nh = int(w / target_ratio)
        img = img.crop((0, (h - nh) // 2, w, (h + nh) // 2))
    img = img.resize((canvas_w, photo_h), Image.LANCZOS)

    canvas = Image.new("RGB", (canvas_w, canvas_h), BG)
    canvas.paste(img, (0, 0))
    d = ImageDraw.Draw(canvas)
    d.rectangle([0, photo_h, canvas_w, canvas_h], fill=BG)

    fb = lambda s: ImageFont.truetype(FONT_BOLD, s)
    fr = lambda s: ImageFont.truetype(FONT_REG, s)
    d.text((56, photo_h + 34), title.upper(), font=fb(42), fill=FG)
    d.text((56, photo_h + 96), line, font=fr(32), fill=MUT)
    d.rounded_rectangle([56, photo_h + 168, 470, photo_h + 224], radius=28, fill=ACC)
    d.text((88, photo_h + 180), "NHẮN TIN CHO TRANG", font=fb(26), fill=BG)

    out.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out, "PNG", optimize=True)
    print(f"[ảnh] {canvas.size[0]}x{canvas.size[1]} -> {out} ({out.stat().st_size//1024} KB)")
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--prompt", default="")
    ap.add_argument("--photo", default="")
    ap.add_argument("--out", required=True)
    ap.add_argument("--title", default="Dạy lái xe NINH BÌNH")
    ap.add_argument("--line", default="Nhắn tin để nhận lịch khai giảng")
    ap.add_argument("--format", choices=["square", "4:5"], default="square")
    a = ap.parse_args()

    out = pathlib.Path(a.out)
    if a.photo:
        photo = pathlib.Path(a.photo)
    else:
        if not a.prompt:
            raise SystemExit("cần --photo hoặc --prompt")
        photo = fetch_ai(a.prompt, pathlib.Path(a.out).with_suffix(".src.jpg"))
    build(photo, out, a.title, a.line, a.format)
    return 0


if __name__ == "__main__":
    sys.exit(main())
