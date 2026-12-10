#!/usr/bin/env python3
"""PIL assets for USSD Naija: letter-mark icons + banner (deep green + gold)."""
import os
from PIL import Image, ImageDraw, ImageFont

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
BG = (11, 61, 46)          # #0b3d2e deep green
ACC = (232, 185, 62)       # #e8b93e gold
WHITE = (244, 251, 247)


def icon(size, path):
    img = Image.new("RGB", (size, size), BG)
    d = ImageDraw.Draw(img)
    m = size * 0.08
    d.rounded_rectangle([m, m, size - m, size - m], radius=size * 0.22, fill=ACC)
    f = ImageFont.truetype(BOLD, int(size * 0.62))
    t = "*"
    bb = d.textbbox((0, 0), t, font=f)
    d.text(((size - (bb[2] - bb[0])) / 2 - bb[0], (size - (bb[3] - bb[1])) / 2 - bb[1] + size * 0.06),
           t, font=f, fill=BG)
    img.save(path)


icon(192, os.path.join(SITE, "icon-192.png"))
icon(512, os.path.join(SITE, "icon-512.png"))
icon(180, os.path.join(SITE, "apple-touch-icon.png"))

# banner 1200x630
b = Image.new("RGB", (1200, 630), BG)
d = ImageDraw.Draw(b)
for i in range(630):
    c = tuple(int(BG[j] + (ACC[j] - BG[j]) * (i / 630) * 0.22) for j in range(3))
    d.line([(0, i), (1200, i)], fill=c)
f1 = ImageFont.truetype(BOLD, 118)
f2 = ImageFont.truetype(BOLD, 42)
f3 = ImageFont.truetype(BOLD, 64)
d.text((70, 185), "USSD", font=f1, fill=WHITE)
w = d.textbbox((0, 0), "USSD ", font=f1)[2]
d.text((70 + w, 185), "Naija", font=f1, fill=ACC)
d.text((74, 345), "Every Nigerian USSD code,", font=f2, fill=(190, 224, 205))
d.text((74, 405), "one search away.", font=f2, fill=(190, 224, 205))
# keypad motif, right side
for r in range(3):
    for cidx in range(3):
        cx, cy = 930 + cidx * 92, 175 + r * 92
        d.rounded_rectangle([cx - 36, cy - 36, cx + 36, cy + 36], radius=18,
                            outline=ACC, width=5)
d.text((930 - 20, 175 + 2 * 92 - 34), "*", font=f3, fill=ACC)
b.save(os.path.join(SITE, "banner.png"))
print("assets written to", SITE)
