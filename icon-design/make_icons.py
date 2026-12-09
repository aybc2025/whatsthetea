"""Generate the app icons. Concept: the same matcha tea cup with oolong steam
used as the in-app logo, on a deep tea-ink tile. Run: python3 icon-design/make_icons.py"""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / "public" / "icons"
INK = (22, 43, 34)          # ~oklch(24% .03 160)
MATCHA = (102, 176, 104)    # lighter matcha so it reads on the dark tile
OOLONG = (222, 160, 72)     # ~oklch(72% .12 70)
S = 4096                    # draw big, downscale with LANCZOS


def cup(draw, cx, cy, scale, stroke_steam=True):
    """Cup in a 26-unit box (matching the SVG logo), centred at cx, cy."""
    import math
    u = scale / 26.0
    ox, oy = cx - 13 * u, cy - 12.3 * u   # composition spans y 2.6..22 -> centre 12.3
    P = lambda x, y: (ox + x * u, oy + y * u)
    # handle: ring on the right, drawn first so the bowl covers its left half
    draw.ellipse([P(15.2, 10.0), P(23.6, 18.4)], fill=MATCHA)
    draw.ellipse([P(17.4, 12.2), P(21.4, 16.2)], fill=INK)
    # bowl: straight top, rounded bottom
    draw.rectangle([P(4, 9), P(19, 15)], fill=MATCHA)
    draw.pieslice([P(4, 8), P(19, 22)], 0, 180, fill=MATCHA)
    if stroke_steam:
        r = 0.9 * u
        for x in (9.2, 13.4):
            for i in range(400):
                t = i / 399
                px, py = P(x + 0.7 * math.sin(t * math.pi * 2), 2.8 + t * 4.2)
                draw.ellipse([px - r, py - r, px + r, py + r], fill=OOLONG)


def tile(content_scale, rounded=True, steam=True):
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=INK)
    else:
        d.rectangle([0, 0, S, S], fill=INK)
    cup(d, S / 2 - S * 0.04 * content_scale, S / 2, S * content_scale, steam)
    return img


def save(img, size, name):
    img.resize((size, size), Image.LANCZOS).save(OUT / name)


OUT.mkdir(parents=True, exist_ok=True)
regular = tile(0.78)
save(regular, 512, "icon-512.png")
save(regular, 192, "icon-192.png")
save(tile(0.78, rounded=False), 180, "apple-touch-icon.png")
save(tile(0.56, rounded=False), 512, "icon-512-maskable.png")   # content inside ~72% safe zone
save(tile(0.92, steam=False), 32, "favicon-32.png")             # simplified for tiny size
print("icons written to", OUT)
