#!/usr/bin/env python3
"""Run 6-point QA on builds/get-home-trailer-v1.mp4."""
import json
import os
import shutil
import struct
import subprocess
from PIL import Image, ImageDraw, ImageFont

BASE = "/workspace/get-home/trailer-v1"
MP4 = os.path.join(BASE, "builds/get-home-trailer-v1.mp4")
BACKUP = os.path.join(BASE, "builds/backups/get-home-trailer-v1.mp4")
QA_DIR = os.path.join(BASE, "qa")
FRAME0 = os.path.join(QA_DIR, "v1_frame0.png")
SHEET = os.path.join(QA_DIR, "v1_final_contact_sheet.jpg")
STT_OUT = os.path.join(QA_DIR, "v1_stt_transcript.txt")

os.makedirs(QA_DIR, exist_ok=True)

# Check size & re-encode if > 49.0 MB
size_bytes = os.path.getsize(MP4)
size_mb = size_bytes / (1024 * 1024)
print(f"=== SIZE === {size_bytes} bytes ({size_mb:.2f} MB)")
if size_bytes > 49 * 1024 * 1024:
    print("Exceeds 49.0 MB, re-encoding with -maxrate 2050k -bufsize 4100k...")
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", os.path.join(BASE, "builds/get-home-trailer-v1-crf12.mkv"),
        "-i", os.path.join(BASE, "audio/master_mix.wav"),
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "22",
        "-maxrate", "2050k", "-bufsize", "4100k", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-movflags", "+faststart", MP4
    ], check=True)
    size_bytes = os.path.getsize(MP4)
    size_mb = size_bytes / (1024 * 1024)
    print(f"=== RE-ENCODED SIZE === {size_bytes} bytes ({size_mb:.2f} MB)")

shutil.copy2(MP4, BACKUP)
print(f"Backup saved: {BACKUP}")

# (a) Extract Frame 0
subprocess.run([
    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
    "-i", MP4, "-vframes", "1", FRAME0
], check=True)
print(f"(a) Extracted Frame 0: {FRAME0}")

# (b) Parse MP4 top-level atoms for moov < mdat
atoms = []
with open(MP4, "rb") as f:
    pos = 0
    fsize = os.path.getsize(MP4)
    while pos < fsize:
        f.seek(pos)
        hdr = f.read(8)
        if len(hdr) < 8:
            break
        sz, typ = struct.unpack(">I4s", hdr)
        typ_str = typ.decode("latin1")
        if sz == 1:
            sz = struct.unpack(">Q", f.read(8))[0]
        elif sz == 0:
            sz = fsize - pos
        atoms.append((typ_str, pos, sz))
        pos += sz

print("(b) MP4 top-level boxes:")
moov_off = mdat_off = None
for typ, off, sz in atoms:
    print(f"    {typ}: offset={off} (size={sz})")
    if typ == "moov":
        moov_off = off
    elif typ == "mdat":
        mdat_off = off
print(f"    moov_before_mdat = {moov_off is not None and mdat_off is not None and moov_off < mdat_off} (moov={moov_off}, mdat={mdat_off})")

# (c) ffprobe
pr = subprocess.check_output([
    "ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", MP4
], text=True)
info = json.loads(pr)
v = next(s for s in info["streams"] if s["codec_type"] == "video")
a = next(s for s in info["streams"] if s["codec_type"] == "audio")
dur = float(info["format"]["duration"])
print(f"(c) Video: {v['width']}x{v['height']}, fps={v['r_frame_rate']}, pix_fmt={v['pix_fmt']}, codec={v['codec_name']} ({v.get('profile')})")
print(f"    Audio: {a['codec_name']}, {a['sample_rate']} Hz, ch={a['channels']}, bit_rate={a.get('bit_rate')}")
print(f"    Duration: {dur:.2f}s ({int(dur//60)}:{dur%60:05.2f}), Size: {size_mb:.2f} MB")

# (d) Loudness on final MP4
eb = subprocess.run([
    "ffmpeg", "-hide_banner", "-i", MP4, "-af", "ebur128=peak=true", "-f", "null", "-"
], capture_output=True, text=True, check=True)
print("(d) Final MP4 ebur128:")
lines_eb = eb.stderr.splitlines()
idx_sum = next((i for i, l in enumerate(lines_eb) if "Summary:" in l), len(lines_eb) - 15)
for l in lines_eb[idx_sum:]:
    print("   ", l)

# (e) 30-frame Visual Contact Sheet (5 cols x 6 rows)
times = [
    (0.0,   "0:00.0 Frame 0 Title"),
    (4.65,  "0:04.7 Title Fade"),
    (6.8,   "0:06.8 A1 Pod POV"),
    (11.0,  "0:11.0 A1 KAY 40%"),
    (18.5,  "0:18.5 A1 Crew Pods"),
    (24.9,  "0:24.9 Cyan Wipe 1"),
    (27.5,  "0:27.5 A2 Skylab"),
    (31.0,  "0:31.0 A2 Model 299"),
    (35.0,  "0:35.0 Glitch -17m"),
    (39.2,  "0:39.2 A2 88 kPa"),
    (42.0,  "0:42.0 A2 KAY Smirk"),
    (44.9,  "0:44.9 Stowaway +1"),
    (49.5,  "0:49.5 A3 Toy 3B"),
    (55.0,  "0:55.0 A3 Toy 5B"),
    (59.8,  "0:59.8 A3 Toy 6A"),
    (62.5,  "1:02.5 A3 Toy 8"),
    (67.0,  "1:07.0 A3 Toy 10A"),
    (73.0,  "1:13.0 A3 Toy 11B"),
    (78.5,  "1:18.5 A3 Toy 13A"),
    (84.5,  "1:24.5 A3 Swiss"),
    (90.0,  "1:30.0 Bulkhead Red"),
    (97.0,  "1:37.0 A4 Blueprint"),
    (104.5, "1:44.5 A4 The Code"),
    (114.0, "1:54.0 A5 Liftoff"),
    (119.5, "1:59.5 A5 ARGO"),
    (129.5, "2:09.5 A5 Toy 16C"),
    (138.0, "2:18.0 A5 Home."),
    (148.5, "2:28.5 A6 Stat Cards"),
    (157.0, "2:37.0 A6 All 6 Stats"),
    (166.0, "2:46.0 A6 End Card"),
]

COLS, ROWS = 5, 6
TW, TH = 512, 288
PAD = 8
LBL_H = 26
sheet_w = COLS * TW + (COLS + 1) * PAD
sheet_h = ROWS * (TH + LBL_H) + (ROWS + 1) * PAD
sheet = Image.new("RGB", (sheet_w, sheet_h), (6, 10, 20))
draw = ImageDraw.Draw(sheet)
font = ImageFont.truetype("/usr/share/fonts/truetype/sand-box/google/IBM Plex Mono/IBMPlexMono-SemiBold.ttf", 16)

for i, (ts, lbl) in enumerate(times):
    tmp_jpg = os.path.join(QA_DIR, f"_tmp_cs_{i:02d}.jpg")
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-ss", f"{ts:.2f}", "-i", MP4, "-vframes", "1",
        "-vf", f"scale={TW}:{TH}", "-q:v", "2", tmp_jpg
    ], check=True)
    im = Image.open(tmp_jpg).convert("RGB")
    r, c = divmod(i, COLS)
    x = PAD + c * (TW + PAD)
    y = PAD + r * (TH + LBL_H + PAD)
    sheet.paste(im, (x, y))
    draw.rectangle([x, y + TH, x + TW, y + TH + LBL_H], fill=(11, 20, 38))
    draw.text((x + 8, y + TH + 4), lbl, font=font, fill=(188, 208, 238))
    os.remove(tmp_jpg)

sheet.save(SHEET, quality=92)
print(f"(e) Saved 30-frame contact sheet: {SHEET} ({sheet_w}x{sheet_h})")
