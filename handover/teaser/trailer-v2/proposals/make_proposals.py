#!/usr/bin/env python3
"""Proposal previews: Blue Marble + early inventory start; proposal sheets 1 & 2."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

V2 = '/workspace/get-home/trailer-v2'
ART = '/workspace/get-home/app/assets/art'
SC = f'{V2}/captures/scout'
W, H = 2560, 1440
FD = '/usr/share/fonts/truetype/sand-box/google'
def FB(sz, w='SemiBold'): return ImageFont.truetype(f'{FD}/Barlow Semi Condensed/BarlowSemiCondensed-{w}.ttf', sz)
def FM(sz, w='SemiBold'): return ImageFont.truetype(f'{FD}/IBM Plex Mono/IBMPlexMono-{w}.ttf', sz)
C_NAVY=(11,20,38); C_PANEL=(18,29,51); C_LINE=(36,49,77); C_STEEL=(188,208,238); C_WHITE=(230,238,249)
C_MUTED=(176,176,204); C_CYAN=(79,216,235); C_ORANGE=(255,106,26); C_AMBER=(242,169,59)
ACC={'orange':C_ORANGE,'amber':C_AMBER,'cyan':C_CYAN,'steel':C_STEEL}

def cover(path):
    im = Image.open(path).convert('RGB')
    return im.resize((W, H), Image.LANCZOS)

def stat_card(num, sub, accent):
    cw, ch = 700, 128
    img = Image.new('RGBA', (cw, ch), (0,0,0,0)); d = ImageDraw.Draw(img)
    d.rectangle([0,0,cw-1,ch-1], fill=(11,20,38,232), outline=C_LINE+(225,), width=2)
    for y in range(4, ch-2, 4): d.line([(8,y),(cw-3,y)], fill=(79,216,235,11), width=1)
    d.rectangle([0,0,9,ch-1], fill=ACC[accent]+(255,))
    d.line([(cw-18,2),(cw-2,2),(cw-2,18)], fill=ACC[accent]+(210,), width=2)
    d.text((28,22), num, font=FM(36,'Bold'), fill=C_WHITE+(255,))
    d.text((28,78), sub, font=FM(19,'Medium'), fill=ACC[accent]+(235,))
    return img

def caption(speaker, text):
    fc, fk = FB(44), FM(24,'Bold')
    tmp = ImageDraw.Draw(Image.new('RGBA',(10,10)))
    cb = tmp.textbbox((0,0), speaker, font=fk)
    dot = 22 if speaker=='KAY' else 0
    chip_w = cb[2]-cb[0] + dot + 30; chip_h = cb[3]-cb[1] + 16
    tb = tmp.textbbox((0,0), text, font=fc); tw = tb[2]
    pad_x, pad_y, gap = 34, 22, 26
    bw = pad_x*2 + chip_w + gap + tw; bh = max(chip_h, 54) + pad_y*2
    img = Image.new('RGBA',(bw,bh),(0,0,0,0)); d = ImageDraw.Draw(img)
    d.rounded_rectangle([0,0,bw-1,bh-1], radius=10, fill=(10,18,36,222), outline=(C_CYAN if speaker=='KAY' else C_LINE)+(210,), width=2)
    cx0, cy0 = pad_x, (bh-chip_h)//2
    if speaker=='ENGINEER':
        d.rounded_rectangle([cx0,cy0,cx0+chip_w,cy0+chip_h], radius=6, fill=C_PANEL+(245,), outline=C_STEEL+(220,), width=2)
        d.text((cx0+15, cy0+8-cb[1]), speaker, font=fk, fill=C_STEEL+(255,))
    else:
        d.rounded_rectangle([cx0,cy0,cx0+chip_w,cy0+chip_h], radius=6, fill=(14,22,38,235), outline=C_MUTED+(150,), width=2)
        d.text((cx0+15, cy0+8-cb[1]), speaker, font=fk, fill=C_MUTED+(255,))
    d.text((cx0+chip_w+gap, (bh-54)//2 - 4), text, font=fc, fill=C_WHITE+(255,))
    return img

def hud(text, accent):
    f = FM(26); tmp = ImageDraw.Draw(Image.new('RGBA',(10,10)))
    bb = tmp.textbbox((0,0), text, font=f); tw, th = bb[2]-bb[0], bb[3]-bb[1]
    pw, ph = 6 + 48 + tw, 26 + th + 4
    img = Image.new('RGBA',(pw,ph),(0,0,0,0)); d = ImageDraw.Draw(img)
    d.rectangle([0,0,pw-1,ph-1], fill=C_NAVY+(226,), outline=C_LINE+(220,), width=2)
    d.rectangle([0,0,6,ph-1], fill=ACC[accent]+(255,))
    d.text((6+24, 13-bb[1]), text, font=f, fill=C_WHITE+(255,))
    return img

# ---- Blue Marble + early inventory preview: first 2 cards in, 3rd sliding in ----
bm = cover(f'{ART}/launch/b16_bluemarble.jpg').convert('RGBA')
bm.alpha_composite(hud('EARTH · ARRIVAL', 'steel'), (54, 48))
cards = [('16 BUILDS · 5 MISSION LEGS', 'FROM NOSTOS BASE TO EARTH', 'orange', 0),
         ('20 LIVE BLUEPRINTS', 'HARDWARE + INTERACTIVE SCHEMATICS', 'cyan', 0),
         ('37 CODE LAWS', 'EARNED THROUGH HANDS-ON SCIENCE', 'orange', 90)]
for i, (n, s, a, dx) in enumerate(cards):
    c = stat_card(n, s, a)
    if dx:
        c.putalpha(c.split()[3].point(lambda v: int(v*0.55)))
    bm.alpha_composite(c, (W - 700 - 54 + dx, 68 + i*144))
cap = caption('ENGINEER', 'Can you bring everyone home?')
bm.alpha_composite(cap, ((W - cap.width)//2, H - cap.height - 52))
bm.convert('RGB').save(f'{V2}/frames/bluemarble_inventory_preview_v2.jpg', quality=93)
print('bluemarble preview ok')

# ---- proposal sheets ----
def sheet(items, cols, out, title, cell_w=1240):
    cell_h = int(cell_w * 9 / 16)
    lab_h = 64; pad = 28; top = 110
    rows = (len(items) + cols - 1)//cols
    SW = cols*cell_w + (cols+1)*pad
    SH = top + rows*(cell_h+lab_h) + (rows+1)*pad
    sh = Image.new('RGB', (SW, SH), (6,10,20)); d = ImageDraw.Draw(sh)
    d.text((pad, 30), title, font=FB(52), fill=C_WHITE)
    d.rectangle([pad, 96, pad+260, 101], fill=C_ORANGE)
    for i, (path, label, sub) in enumerate(items):
        r, c = divmod(i, cols)
        x = pad + c*(cell_w+pad); y = top + pad + r*(cell_h+lab_h+pad)
        src = Image.open(path).convert('RGB')
        if abs(src.width / src.height - 16/9) < 0.05:
            im = src.resize((cell_w, cell_h), Image.LANCZOS)
        else:
            from PIL import ImageEnhance
            im = ImageEnhance.Brightness(src.resize((cell_w, cell_h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(30))).enhance(0.35)
            s = min(cell_w / src.width, cell_h / src.height)
            fg = src.resize((int(src.width*s), int(src.height*s)), Image.LANCZOS)
            im.paste(fg, ((cell_w - fg.width)//2, (cell_h - fg.height)//2))
        sh.paste(im, (x, y))
        d.rectangle([x, y, x+cell_w-1, y+cell_h-1], outline=C_LINE, width=2)
        d.rectangle([x, y+cell_h, x+cell_w, y+cell_h+lab_h], fill=C_NAVY)
        d.rectangle([x, y+cell_h, x+8, y+cell_h+lab_h], fill=C_ORANGE)
        d.text((x+24, y+cell_h+6), label, font=FB(34), fill=C_WHITE)
        if sub:
            fs = FM(18, 'Medium')
            while d.textlength(sub, font=fs) > cell_w - 40 and fs.size > 12:
                fs = FM(fs.size - 1, 'Medium')
            d.text((x+24, y+cell_h+40), sub, font=fs, fill=C_STEEL)
    sh.save(out, quality=92)
    print('wrote', out, sh.size)

os.makedirs(f'{V2}/proposals', exist_ok=True)
sheet([
  (f'{V2}/frames/frame0_title_card_v2.png', '1. Opening Frame 0 (Mars Base + US Flag)', 'frames/frame0_title_card_v2.png · clean text-free plate: frames/mars_base_with_flag_clean.png'),
  (f'{V2}/frames/end_card_v2.png', '2. Closing End Card (Same Base + Flag, 2 Top Lines Only, No "GET HOME")', 'frames/end_card_v2.png · brightened so the base + flag read clearly'),
  (f'{V2}/frames/tease_stowaway_v2.jpg', '3. Stowaway Tease (Foil Blown Off Revealing Small Prints)', 'frames/tease_stowaway_v2.jpg · KAY: "And 1 more question. Could there be a stowaway on this base?"'),
  (f'{V2}/frames/bluemarble_inventory_preview_v2.jpg', '4. Blue Marble + Early Inventory Start Preview', '"Can you bring everyone home?" + cards 1-2 in, card 3 arriving; rest finish on the deep-space arc'),
], 2, f'{V2}/proposals/v2_art_proposals.jpg', 'GET HOME · TRAILER v2 · VISUAL PROPOSALS · SHEET 1: NEW FRAMES')

# copy chosen app stills with clear names
import shutil
shutil.copy(f'{SC}/bal_sab_holo.png', f'{V2}/captures/A_chem_balance_b7_6.png')
shutil.copy(f'{SC}/pick_b11_4.png', f'{V2}/captures/B_parts_picker_b11_4.png')
shutil.copy(f'{SC}/stories_pos0.png', f'{V2}/captures/C_origin_stories_full.png')

sheet([
  (f'{V2}/captures/A_chem_balance_b7_6.png', 'A. Counting-Atoms Chemistry Bar-Balance Toy', 'Build 7 · step 6 wrap (#/b7/6) → BALANCE HOLO · Sabatier CO2 + H2 → CH4 + H2O'),
  (f'{V2}/captures/B_parts_picker_b11_4.png', 'B. Rich Parts Picker Screen', 'Build 11 · step 4 (#/b11/4) · M11 PART & TOOL PICKER · FIX THE FEED · 6 drawn part cards'),
  (f'{V2}/captures/C_origin_stories_full.png', 'C. Fuller Origin Stories Thumbnail Grid', 'Main Deck → ORIGIN STORIES (#/stories), top of list · Builds 1 to 4 · 7 thumbnails'),
  (f'{ART}/intro/t_window_avram_v2.jpg', 'D. Human / Life Candidate 1: At the Hab Window', 'intro/t_window_avram_v2.jpg · the teen alone, looking out at the wreck · zero Yo'),
  (f'{ART}/hab/pose_win.jpg', 'E. Human / Life Candidate 2: A Quiet Breath', 'hab/pose_win.jpg · portrait, eyes closed, resting · zero Yo'),
  (f'{ART}/launch/b16_pods_waking.jpg', 'F. Human / Life Candidate 3: Crew Waking to Earth', 'launch/b16_pods_waking.jpg · the crew stretches awake, Earth in the window · zero Yo'),
  (f'{ART}/intro/t_pod_pov_v2.jpg', 'G. Human / Life Candidate 4 (alt): Waking Up Alone', 'intro/t_pod_pov_v2.jpg · frost on the pod glass · zero Yo (already used in Act 1)'),
], 3, f'{V2}/proposals/v2_app_and_human_proposals.jpg', 'GET HOME · TRAILER v2 · VISUAL PROPOSALS · SHEET 2: APP CAPTURES + HUMAN / LIFE PANELS', cell_w=820)
