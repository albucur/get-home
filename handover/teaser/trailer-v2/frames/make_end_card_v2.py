#!/usr/bin/env python3
"""v2 end card: same Mars base + US flag image as Frame 0, brightened so the base reads clearly,
with ONLY the two closer lines near the top of the night sky. No GET HOME., no patch."""
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
import numpy as np

BG = "/workspace/get-home/trailer-v2/frames/mars_base_with_flag_clean.png"
OUT = "/workspace/get-home/trailer-v2/frames/end_card_v2.png"
FB_MED = "/usr/share/fonts/truetype/sand-box/google/Barlow Semi Condensed/BarlowSemiCondensed-Medium.ttf"
FB_SEMI = "/usr/share/fonts/truetype/sand-box/google/Barlow Semi Condensed/BarlowSemiCondensed-SemiBold.ttf"
W, H = 2560, 1440

bg = Image.open(BG).convert("RGB").resize((W, H), Image.LANCZOS)
# brighten the night base so hab, rover, dish and flag read clearly, keep the sky deep
bg = ImageEnhance.Brightness(bg).enhance(1.38)
bg = ImageEnhance.Contrast(bg).enhance(1.06)
arr = np.asarray(bg).astype(np.float32)
y = np.linspace(0, 1, H)[:, None, None]
# gentle top shade behind the two lines for legibility (fades out by ~40% height)
shade = np.clip(1 - y / 0.42, 0, 1) ** 1.3 * 0.42
arr = arr * (1 - shade) + np.array([6, 10, 20], np.float32) * shade
base = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).convert("RGBA")

# soft text shadow
tl = Image.new("RGBA", (W, H), (0, 0, 0, 0))
td = ImageDraw.Draw(tl)
f1 = ImageFont.truetype(FB_MED, 74)
f2 = ImageFont.truetype(FB_SEMI, 86)
lines = [("Mars broke the ship.", f1, (188, 208, 238, 255), 118),
         ("Engineering brings them home.", f2, (240, 245, 252, 255), 222)]
for txt, f, col, yy in lines:
    bb = td.textbbox((0, 0), txt, font=f)
    xx = (W - (bb[2] - bb[0])) // 2 - bb[0]
    td.text((xx + 3, yy + 4), txt, font=f, fill=(0, 0, 0, 200))
tl = tl.filter(ImageFilter.GaussianBlur(6))
base = Image.alpha_composite(base, tl)
d = ImageDraw.Draw(base)
for txt, f, col, yy in lines:
    bb = d.textbbox((0, 0), txt, font=f)
    xx = (W - (bb[2] - bb[0])) // 2 - bb[0]
    d.text((xx, yy), txt, font=f, fill=col)
# thin orange accent rule under line 2
rw = 300
d.rectangle([(W - rw) // 2, 352, (W + rw) // 2, 357], fill=(255, 106, 26, 235))
base.convert("RGB").save(OUT, optimize=True)
print("wrote", OUT)
