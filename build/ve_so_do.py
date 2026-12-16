"""Vẽ các sơ đồ vector cho slide (thay hình AI cũ), xuất SVG + PNG.

Chạy: uv run --no-project --with cairosvg --with pillow python build/ve_so_do.py
Ra:   noi_dung/hinh/so_do_*.svg và *.png (PNG rộng 2400 px để chèn vào .pptx)
Bảng màu theo synthesis.md (đề xuất agy): nền ngà, mực xanh, xanh lượng tử, đồng cổ, đỏ đất.
"""

from pathlib import Path

import io

import cairosvg
from PIL import Image, ImageChops

OUT = Path(__file__).resolve().parent.parent / "noi_dung" / "hinh"
INK, SUB, QBLUE, BRONZE, RED = "#0F1B33", "#475569", "#0B5D8A", "#8A5A12", "#A83B1E"
PAPER, CARD, LINE = "#F8F7F4", "#EFECE6", "#D6D0C4"
SANS = "Carlito"
MATH = "DejaVu Serif"


def svg(w, h, body, bg=PAPER):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
        f'<rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>'
    )


def text(x, y, s, size=28, fill=INK, anchor="middle", weight="normal", family=SANS, style="normal"):
    return (
        f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" fill="{fill}" '
        f'text-anchor="{anchor}" font-weight="{weight}" font-style="{style}">{s}</text>'
    )


# ---------- Hổ phù dạng nét: thân hổ phục, chia đôi theo đường răng cưa ----------
TIGER = (
    "M 150 250 C 150 214 176 180 216 172 C 222 150 240 132 258 140 C 272 146 270 160 266 168 "
    "C 300 170 330 178 360 186 C 480 168 650 164 780 184 C 812 188 836 200 848 214 "
    "C 868 168 912 126 950 150 C 972 166 960 200 930 196 C 912 194 914 172 928 170 "
    "C 902 178 884 212 872 246 C 878 292 872 330 862 360 L 878 386 L 800 386 L 800 356 "
    "C 790 330 770 322 740 322 L 430 322 C 410 332 402 350 404 364 L 416 386 L 330 386 L 334 360 "
    "C 332 330 302 302 262 294 C 222 292 186 286 164 272 L 200 262 L 152 258 Z"
)
STRIPES = "".join(
    f'<path d="M {x} 196 q 16 32 0 66" fill="none" stroke="{INK}" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>'
    for x in (480, 545, 610, 675, 740)
) + f'<circle cx="214" cy="206" r="9" fill="{INK}" fill-opacity="0.6"/>'


def zigzag(x0=140, x1=990, y=256, amp=12, step=30):
    pts, x, up = [], x0, True
    while x <= x1:
        pts.append((x, y - amp if up else y + amp))
        x += step
        up = not up
    return pts


def tiger_halves(dx=0, dy=0, scale=1.0, gap=34, top_fill=BRONZE, bottom_fill="#6F4810", stroke=INK, uid="t"):
    """Hai nửa hổ phù tách theo đường răng cưa; trả về nhóm SVG."""
    z = zigzag()
    zs = " ".join(f"{x},{y}" for x, y in z)
    zr = " ".join(f"{x},{y}" for x, y in reversed(z))
    top_clip = f"0,0 1100,0 1100,{z[-1][1]} {zr} 0,{z[0][1]}"
    bot_clip = f"0,{z[0][1]} {zs} 1100,{z[-1][1]} 1100,500 0,500"
    half = lambda clip, fill, off: (
        f'<g transform="translate(0,{off})"><g clip-path="url(#{uid}{clip})">'
        f'<path d="{TIGER}" fill="{fill}" stroke="{stroke}" stroke-width="5" stroke-linejoin="round"/>{STRIPES}</g>'
        f'<g clip-path="url(#{uid}body)"><polyline points="{zs}" fill="none" stroke="{stroke}" stroke-width="5" stroke-linejoin="round"/></g></g>'
    )
    return (
        f'<defs><clipPath id="{uid}top"><polygon points="{top_clip}"/></clipPath>'
        f'<clipPath id="{uid}bot"><polygon points="{bot_clip}"/></clipPath>'
        f'<clipPath id="{uid}body"><path d="{TIGER}"/></clipPath></defs>'
        f'<g transform="translate({dx},{dy}) scale({scale})">'
        + half("top", top_fill, -gap / 2)
        + half("bot", bottom_fill, gap / 2)
        + "</g>"
    )


CJK = "Noto Serif CJK SC"


def tally(cx, cy, w=520, h=300, gap=60, uid="p", scale=1.0):
    """Tấm phù đồng khắc 虎符, tách đôi theo đường răng cưa dọc (hai nửa trái/phải như hổ phù thật)."""
    x0, y0 = -w / 2, -h / 2
    pts, y, left = [], y0 - 10, True
    while y <= -y0 + 10:
        pts.append((10 if left else -10, y))
        y += 30
        left = not left
    seam = " ".join(f"{x},{yy}" for x, yy in pts)
    rseam = " ".join(f"{x},{yy}" for x, yy in reversed(pts))
    lclip = f"{x0-20},{y0-20} {pts[0][0]},{y0-20} {seam} {pts[-1][0]},{-y0+20} {x0-20},{-y0+20}"
    rclip = f"{-x0+20},{y0-20} {pts[0][0]},{y0-20} {seam} {pts[-1][0]},{-y0+20} {-x0+20},{-y0+20}"
    plate = (
        f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="34" fill="{{fill}}" stroke="{INK}" stroke-width="6"/>'
        f'<rect x="{x0+26}" y="{y0+26}" width="{w-52}" height="{h-52}" rx="18" fill="none" stroke="{INK}" stroke-opacity="0.35" stroke-width="4"/>'
    )
    glyph = lambda gx, ch: f'<text x="{gx}" y="{h*0.17}" font-family="{CJK}" font-size="{h*0.5}" fill="{INK}" fill-opacity="0.75" text-anchor="middle" font-weight="bold">{ch}</text>'
    half = lambda side, fill, off, gx, ch: (
        f'<g transform="translate({off},0)"><g clip-path="url(#{uid}{side})">{plate.replace("{fill}", fill)}{glyph(gx, ch)}</g>'
        f'<g clip-path="url(#{uid}in)"><polyline points="{seam}" fill="none" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/></g></g>'
    )
    return (
        f'<defs><clipPath id="{uid}L"><polygon points="{lclip}"/></clipPath><clipPath id="{uid}R"><polygon points="{rclip}"/></clipPath>'
        f'<clipPath id="{uid}in"><rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="34"/></clipPath></defs>'
        f'<g transform="translate({cx},{cy}) scale({scale})">'
        + half("L", BRONZE, -gap / 2, -w / 4, "虎") + half("R", "#6F4810", gap / 2, w / 4, "符") + "</g>"
    )


def so_do_ho_phu():
    body = tally(800, 440, w=640, h=360, gap=90)
    body += text(800, 150, "Hổ phù tách đôi: vua giữ một nửa, tướng giữ nửa kia", 34, SUB)
    body += text(800, 760, "Hai nửa khớp răng cưa thì lệnh điều binh mới có hiệu lực", 30, BRONZE, weight="bold")
    return svg(1600, 900, body)


# ---------- Nguồn phát cặp rối tới hai máy đo ----------
def detector(x, y, label, color):
    return (
        f'<rect x="{x-70}" y="{y-70}" width="140" height="140" rx="6" fill="{CARD}" stroke="{color}" stroke-width="5"/>'
        f'<circle cx="{x}" cy="{y}" r="34" fill="none" stroke="{color}" stroke-width="5"/>'
        + text(x, y + 13, label, 40, color, weight="bold")
    )


def tape(x, y, bits, color):
    out = ""
    for i, b in enumerate(bits):
        cx = x + (i - (len(bits) - 1) / 2) * 62
        out += f'<rect x="{cx-26}" y="{y-30}" width="52" height="60" rx="4" fill="#FFFFFF" stroke="{LINE}" stroke-width="3"/>'
        out += text(cx, y + 13, b, 34, color, weight="bold", family=MATH)
    return out


def so_do_nguon_roi():
    bits = ["0", "1", "1", "0", "1"]
    b = f'<line x1="300" y1="380" x2="1300" y2="380" stroke="{SUB}" stroke-width="4" stroke-dasharray="14 12"/>'
    b += f'<rect x="700" y="320" width="200" height="120" rx="6" fill="{INK}"/>' + text(800, 392, "Nguồn", 32, PAPER, weight="bold")
    for cx in (560, 1040):
        b += f'<circle cx="{cx}" cy="380" r="22" fill="{QBLUE}"/>'
    b += f'<path d="M 490 380 l 30 -18 v 36 z" fill="{QBLUE}"/>'
    b += f'<path d="M 1110 380 l -30 -18 v 36 z" fill="{QBLUE}"/>'
    b += detector(230, 380, "A", BRONZE) + detector(1370, 380, "B", BRONZE)
    b += text(800, 250, "Một cặp hạt rối bay về hai phía", 32, SUB)
    b += tape(330, 620, bits, QBLUE) + tape(1270, 620, bits, QBLUE)
    b += text(330, 540, "Kết quả ở A", 28, SUB) + text(1270, 540, "Kết quả ở B", 28, SUB)
    b += text(800, 760, "Mỗi bên tự xem: ngẫu nhiên như tung đồng xu", 32, INK)
    b += text(800, 815, "Đem so hai danh sách (cùng cách đo): luôn khớp nhau", 32, QBLUE, weight="bold")
    return svg(1600, 900, b)


# ---------- So sánh hổ phù và cặp rối ----------
def so_do_so_sanh():
    b = f'<rect x="60" y="60" width="700" height="780" rx="6" fill="{CARD}" stroke="{LINE}" stroke-width="3"/>'
    b += f'<rect x="840" y="60" width="700" height="780" rx="6" fill="{CARD}" stroke="{LINE}" stroke-width="3"/>'
    b += text(410, 130, "Hổ phù (cổ điển)", 40, BRONZE, weight="bold")
    b += text(1190, 130, "Cặp hạt rối (lượng tử)", 40, QBLUE, weight="bold")
    b += tally(410, 330, w=420, h=240, gap=60, uid="s")
    b += text(410, 520, "Khớp nhau vì đã được đúc sẵn", 30, INK)
    b += text(410, 565, "từ trước khi tách ra", 30, INK)
    for cx, lab in ((1010, "A"), (1370, "B")):
        b += f'<circle cx="{cx}" cy="330" r="62" fill="#FFFFFF" stroke="{QBLUE}" stroke-width="6"/>'
        b += text(cx, 352, "?", 60, QBLUE, weight="bold")
        b += text(cx, 440, lab, 32, SUB, weight="bold")
    b += f'<path d="M 1075 330 C 1130 280 1250 380 1305 330" fill="none" stroke="{QBLUE}" stroke-width="5" stroke-dasharray="12 10"/>'
    b += text(1190, 520, "Không có “bảng đáp án” soạn sẵn", 30, INK)
    b += text(1190, 565, "nào giải thích được kết quả đo", 30, INK)
    b += f'<line x1="120" y1="640" x2="700" y2="640" stroke="{LINE}" stroke-width="3"/>'
    b += f'<line x1="900" y1="640" x2="1480" y2="640" stroke="{LINE}" stroke-width="3"/>'
    b += text(410, 720, "|S| ≤ 2", 64, BRONZE, weight="bold", family=MATH)
    b += text(1190, 720, "S = 2,42", 64, QBLUE, weight="bold", family=MATH)
    b += text(410, 790, "giới hạn của mọi mô hình kiểu hổ phù", 26, SUB)
    b += text(1190, 790, "đo thật, vượt giới hạn 2 (Hensen và cộng sự, 2015)", 26, SUB)
    return svg(1600, 900, b)


# ---------- Viễn tải lượng tử ----------
def badge(x, y, n, color):
    return f'<circle cx="{x}" cy="{y}" r="26" fill="{color}"/>' + text(x, y + 10, n, 28, "#FFFFFF", weight="bold")


def so_do_vien_tai():
    b = text(350, 110, "Alice", 40, INK, weight="bold") + text(1250, 110, "Bob", 40, INK, weight="bold")
    # 1. nguồn cặp Bell chia cho hai bên
    b += f'<rect x="690" y="700" width="220" height="100" rx="6" fill="{INK}"/>' + text(800, 760, "Cặp Bell", 30, PAPER, weight="bold")
    b += f'<path d="M 700 720 C 600 680 500 640 452 590" fill="none" stroke="{QBLUE}" stroke-width="5" stroke-dasharray="12 10"/>'
    b += f'<path d="M 900 720 C 1000 680 1100 640 1148 590" fill="none" stroke="{QBLUE}" stroke-width="5" stroke-dasharray="12 10"/>'
    b += badge(800, 650, "1", QBLUE)
    # 2. Alice: |ψ⟩ và nửa cặp vào phép đo Bell
    b += f'<circle cx="250" cy="560" r="50" fill="#FFFFFF" stroke="{BRONZE}" stroke-width="5"/>' + text(250, 574, "|ψ⟩", 36, BRONZE, weight="bold", family=MATH)
    b += text(250, 645, "trạng thái cần gửi", 24, SUB)
    b += f'<circle cx="430" cy="560" r="38" fill="{QBLUE}"/>'
    b += f'<line x1="250" y1="510" x2="300" y2="345" stroke="{SUB}" stroke-width="4"/>'
    b += f'<line x1="430" y1="522" x2="400" y2="345" stroke="{SUB}" stroke-width="4"/>'
    b += f'<rect x="230" y="255" width="240" height="90" rx="6" fill="{CARD}" stroke="{QBLUE}" stroke-width="5"/>'
    b += text(350, 312, "Đo Bell", 32, QBLUE, weight="bold")
    b += badge(200, 300, "2", QBLUE)
    # 3. kênh cổ điển 2 bit
    b += f'<line x1="470" y1="300" x2="1085" y2="300" stroke="{BRONZE}" stroke-width="6" stroke-dasharray="20 12"/>'
    b += f'<path d="M 1110 300 l -30 -18 v 36 z" fill="{BRONZE}"/>'
    b += text(790, 270, "2 bit qua kênh cổ điển (điện thoại, internet)", 28, BRONZE, weight="bold")
    b += badge(790, 345, "3", BRONZE)
    # 4. Bob: nửa cặp + 2 bit -> X/Z -> |ψ⟩
    b += f'<circle cx="1170" cy="560" r="38" fill="{QBLUE}"/>'
    b += f'<line x1="1170" y1="522" x2="1200" y2="345" stroke="{SUB}" stroke-width="4"/>'
    b += f'<rect x="1110" y="255" width="180" height="90" rx="6" fill="{CARD}" stroke="{QBLUE}" stroke-width="5"/>'
    b += text(1200, 312, "X / Z", 32, QBLUE, weight="bold", family=MATH)
    b += badge(1200, 210, "4", QBLUE)
    b += f'<line x1="1290" y1="300" x2="1352" y2="300" stroke="{SUB}" stroke-width="4"/>'
    b += f'<path d="M 1372 300 l -24 -14 v 28 z" fill="{SUB}"/>'
    b += f'<circle cx="1430" cy="300" r="50" fill="#FFFFFF" stroke="{BRONZE}" stroke-width="5"/>' + text(1430, 314, "|ψ⟩", 36, BRONZE, weight="bold", family=MATH)
    b += text(1430, 385, "Bob nhận được", 24, SUB)
    return svg(1600, 860, b)


def cat_sat(im, le=60):
    """Cắt PNG sát nội dung (bỏ lề nền ngà thừa), chừa lề đều `le` px để hình to hơn trong khung slide."""
    nen = Image.new("RGB", im.size, PAPER)
    x0, y0, x1, y1 = ImageChops.difference(im, nen).getbbox()
    return im.crop((max(x0 - le, 0), max(y0 - le, 0), min(x1 + le, im.width), min(y1 + le, im.height)))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn in [("so_do_ho_phu", so_do_ho_phu), ("so_do_nguon_roi", so_do_nguon_roi), ("so_do_so_sanh", so_do_so_sanh), ("so_do_vien_tai", so_do_vien_tai)]:
        s = fn()
        (OUT / f"{name}.svg").write_text(s, encoding="utf-8")
        png = cairosvg.svg2png(bytestring=s.encode("utf-8"), output_width=2400)
        cat_sat(Image.open(io.BytesIO(png)).convert("RGB")).save(OUT / f"{name}.png")
        print("đã vẽ", name)


if __name__ == "__main__":
    main()
