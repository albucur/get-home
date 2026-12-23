#!/usr/bin/env python3
"""Frame 0 title card, native 2560x1440. Re-creates the approved Get Home title B
(night horizon) lockup at 4/3 scale with vector text, over a Lanczos-upscaled bg_night."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import numpy as np

SRC = "/workspace/get-home/app/assets/art/title/"
BG = "/workspace/get-home/trailer-v2/frames/mars_base_with_flag_clean.png"  # v2: Mars base + US flag (text-free)
OUT = "/workspace/get-home/trailer-v2/frames/frame0_title_card_v2.png"
FB = "/usr/share/fonts/truetype/sand-box/google/Barlow Semi Condensed/BarlowSemiCondensed-SemiBold.ttf"
FM = "/usr/share/fonts/truetype/sand-box/google/IBM Plex Mono/IBMPlexMono-Medium.ttf"
W, H = 2560, 1440
S = 4 / 3  # 1920 -> 2560

def hx(c, a=255):
    c = c.lstrip("#"); return tuple(int(c[i:i+2], 16) for i in (0, 2, 4)) + (a,)

# ---- background: 1280x720 -> 2560x1440, cover at 62% vertical (as title.html) ----
bg = Image.open(BG).convert("RGB").resize((W, H), Image.LANCZOS)
bg = ImageEnhance.Color(bg).enhance(0.9)
base = bg.convert("RGBA")

# ---- shadows (CSS gradients) ----
x = np.linspace(0, 1, W)[None, :]
stops_x = [0.0, 0.38, 0.70]; vals_x = [0.92, 0.72, 0.10]
gx = np.interp(x, stops_x, vals_x)
y = np.linspace(0, 1, H)[:, None]
gy = np.where(y < 0.35, 0.75 * (1 - y / 0.35), 0.0)
a1 = np.broadcast_to(gx, (H, W)); a2 = np.broadcast_to(gy, (H, W))
alpha = 1 - (1 - a1) * (1 - a2)
sh = np.zeros((H, W, 4), np.uint8); sh[..., :3] = (6, 10, 20); sh[..., 3] = (alpha * 255).astype(np.uint8)
base = Image.alpha_composite(base, Image.fromarray(sh, "RGBA"))

ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(ov)

def s(v): return v * S

# layout of title B at 1920: lock left 84, bottom 58, patch 200, gap 32, bar 2x226
L = s(84); B = H - s(58)
P = int(round(s(200)))
patch = Image.open(SRC + "patch.png").convert("RGBA").resize((P, P), Image.LANCZOS)
lock_top = B - P - 100  # lift so NOSTOS + cyan rule stay inside the frame
# patch drop shadow
shm = Image.new("RGBA", (W, H), (0, 0, 0, 0))
pa = patch.split()[3]
blk = Image.new("RGBA", (P, P), (0, 0, 0, int(0.75 * 255))); blk.putalpha(pa.point(lambda v: int(v * 0.75)))
shm.paste(blk, (int(L), int(lock_top + s(14))), blk)
shm = shm.filter(ImageFilter.GaussianBlur(s(15)))
base = Image.alpha_composite(base, shm)
base.paste(patch, (int(L), int(round(lock_top))), patch)

# vertical divider bar
bx = L + P + s(32)
cy = lock_top + P / 2
bh = s(226)
for i in range(int(bh)):
    t = i / bh
    a = (t / 0.5) if t < 0.5 else (1 - t) / 0.5
    d.line([(bx, cy - bh / 2 + i), (bx + s(2), cy - bh / 2 + i)], fill=(243, 239, 230, int(140 * a)))

tx = bx + s(2) + s(32)   # text column left
# ticks row
ty = lock_top + s(6)
tk = tx + s(4)
for i, (hgt, al) in enumerate([(12, .7), (7, .45), (7, .45), (12, .7)]):
    xx = tk + i * s(12)
    d.rectangle([xx, ty + s(12 - hgt), xx + s(2), ty + s(12)], fill=(188, 208, 238, int(255 * al)))
lx0 = tk + 4 * s(12)
for i in range(int(s(120))):
    a = 0.7 * (1 - i / s(120))
    d.line([(lx0 + i, ty + s(6)), (lx0 + i, ty + s(7))], fill=(188, 208, 238, int(255 * a)))

# GET / HOME
f1 = ImageFont.truetype(FB, int(round(s(104))))
adv = s(104) * 0.1  # letter-spacing .1em
def draw_tracked(draw, pos, text, font, fill, tracking, shadow=None):
    xx, yy = pos
    for ch in text:
        if shadow:
            for dx, dy, col in shadow:
                draw.text((xx + dx, yy + dy), ch, font=font, fill=col, anchor="la")
        draw.text((xx, yy), ch, font=font, fill=fill, anchor="la")
        xx += draw.textlength(ch, font=font) + tracking
    return xx - tracking

asc, desc = f1.getmetrics()
line_h = s(104) * 0.9
y1 = ty + s(12) + s(18)
# shadow layer for text-shadow
tl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); td = ImageDraw.Draw(tl)
sh_list = [(0, s(2), (185, 119, 90, 140))]
e1 = draw_tracked(td, (tx, y1), "GET", f1, hx("#E6ECF5"), adv, sh_list)
e2 = draw_tracked(td, (tx, y1 + line_h), "HOME", f1, hx("#E6ECF5"), adv, sh_list)
text_right = max(e1, e2)
base = Image.alpha_composite(base, tl)
d = ImageDraw.Draw(ov)

# rule with chevron
ry = y1 + line_h + s(104) * 0.9 * 0 + s(20)  # placeholder
# bottom of second line: use font bbox
bb = f1.getbbox("HOME")
second_bottom = y1 + line_h + bb[3]
ry = second_bottom + s(20)
mid = (tx + text_right) / 2
d.line([(tx, ry + s(10)), (mid - s(15), ry + s(10))], fill=(188, 208, 238, 166), width=max(1, int(round(s(1)))))
d.line([(mid + s(15), ry + s(10)), (text_right, ry + s(10))], fill=(188, 208, 238, 166), width=max(1, int(round(s(1)))))
d.line([(mid - s(16), ry + s(10.5)), (mid, ry + s(2)), (mid + s(16), ry + s(10.5))], fill=(188, 208, 238, 204), width=max(2, int(round(s(1.6)))), joint="curve")

# NOSTOS
f2 = ImageFont.truetype(FM, int(round(s(27))))
ny = ry + s(14) + s(12)
draw_tracked(d, (tx, ny), "NOSTOS", f2, hx("#BCD0EE"), s(27) * 0.62)

# thin cyan telemetry rule under NOSTOS (subtle KAY-cyan accent)
nb = f2.getbbox("NOSTOS")
cyr = ny + nb[3] + s(16)
for i in range(int(text_right - tx)):
    t = i / (text_right - tx)
    a = 0.55 * (1 - t) ** 1.3
    d.line([(tx + i, cyr), (tx + i, cyr + 1)], fill=(79, 216, 235, int(255 * a)))
# small orange tick at the start of the cyan rule (accent)
d.rectangle([tx, cyr - s(4), tx + s(22), cyr + s(1)], fill=hx("#FF6A1A", 230))

# foot: MISSION 01 · MARS bottom right
f3 = ImageFont.truetype(FM, int(round(s(15))))
foot = "MISSION 01 · MARS"
tr3 = s(15) * 0.3
fw = sum(d.textlength(ch, font=f3) + tr3 for ch in foot) - tr3
fx = W - s(110) - fw
fy = H - s(78) - s(15) * 1.2
draw_tracked(d, (fx, fy), foot, f3, (188, 208, 238, 153), tr3)

base = Image.alpha_composite(base, ov).convert("RGB")
base.save(OUT, optimize=True)
print("wrote", OUT, base.size)
