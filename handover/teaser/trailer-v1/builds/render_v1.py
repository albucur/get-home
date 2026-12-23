#!/usr/bin/env python3
"""2560x1440 30fps Get Home v1 Trailer Compositor (Get Home Native Visual Print)."""
import argparse
import json
import math
import os
import subprocess
import sys
import time
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

BASE = "/workspace/get-home/trailer-v1"
ART_ROOT = "/workspace/get-home/app/assets/art"
FRAMES_DIR = os.path.join(BASE, "frames")
CAPTURES_DIR = os.path.join(BASE, "captures")
TIMELINE_PATH = os.path.join(BASE, "audio/timeline.json")
BUILDS_DIR = os.path.join(BASE, "builds")
CRF12_OUT = os.path.join(BUILDS_DIR, "get-home-trailer-v1-crf12.mkv")

FONT_DIR = "/usr/share/fonts/truetype/sand-box/google"
F_BARLOW_MED = os.path.join(FONT_DIR, "Barlow Semi Condensed/BarlowSemiCondensed-Medium.ttf")
F_BARLOW_SEMI = os.path.join(FONT_DIR, "Barlow Semi Condensed/BarlowSemiCondensed-SemiBold.ttf")
F_BARLOW_BOLD = os.path.join(FONT_DIR, "Barlow Semi Condensed/BarlowSemiCondensed-Bold.ttf")
F_MONO_MED = os.path.join(FONT_DIR, "IBM Plex Mono/IBMPlexMono-Medium.ttf")
F_MONO_SEMI = os.path.join(FONT_DIR, "IBM Plex Mono/IBMPlexMono-SemiBold.ttf")
F_MONO_BOLD = os.path.join(FONT_DIR, "IBM Plex Mono/IBMPlexMono-Bold.ttf")

W, H = 2560, 1440
FPS = 30

# Get Home strict color law (NO green anywhere in HUD!)
C_VOID = (6, 10, 20)        # #060A14
C_NAVY = (11, 20, 38)       # #0B1426
C_PANEL = (18, 29, 51)      # #121D33
C_LINE = (36, 49, 77)       # #24314D
C_STEEL = (188, 208, 238)   # #BCD0EE
C_WHITE = (230, 238, 249)   # #E6EEF9
C_MUTED = (176, 176, 204)   # #B0B0CC
C_CYAN = (79, 216, 235)     # #4FD8EB (KAY only + glow wipes)
C_ORANGE = (255, 106, 26)   # #FF6A1A
C_AMBER = (242, 169, 59)    # #F2A93B
C_RED = (240, 82, 90)       # #F0525A

ACCENTS = {
    "cyan": C_CYAN,
    "orange": C_ORANGE,
    "amber": C_AMBER,
    "red": C_RED,
    "steel": C_STEEL,
}

with open(TIMELINE_PATH, "r", encoding="utf-8") as f:
    TL = json.load(f)

TOTAL_FRAMES = int(round(TL["total_s"] * FPS))  # 5143
TOTAL_S = TOTAL_FRAMES / FPS

# Voice caption list (exclude A6_N4 and A6_N5 which appear as minimalist End Card closer lines)
CAPTIONS = []
for c in TL["cues"]:
    if "id" in c and c["id"] not in ("A6_N4", "A6_N5"):
        CAPTIONS.append({
            "id": c["id"],
            "start": float(c["start_s"]),
            "end": float(c["end_s"]),
            "speaker": c["speaker"],
            "text": c["caption"],
        })

# Stat cards (exact timeline.json times)
STAT_CARDS = [
    {"start": 143.64, "end": 159.70, "num": "16 BUILDS · 5 LEGS", "sub": "MARS HAB TO EARTH ORBIT", "accent": "orange"},
    {"start": 145.64, "end": 159.70, "num": "4 INTERLUDES", "sub": "MEDICAL · HUMAN FACTORS · MORE", "accent": "amber"},
    {"start": 147.77, "end": 159.70, "num": "20 LIVE BLUEPRINTS", "sub": "HARDWARE + INTERACTIVE SCHEMATICS", "accent": "cyan"},
    {"start": 149.67, "end": 159.70, "num": "37 CODE LAWS", "sub": "EARNED THROUGH HANDS-ON PHYSICS", "accent": "orange"},
    {"start": 151.58, "end": 159.70, "num": "23 ORIGIN STORIES", "sub": "TRUE ENGINEERING HISTORY", "accent": "steel"},
    {"start": 155.28, "end": 159.70, "num": "102 LOST MEMORIES", "sub": "INCLUDING 32 EVENING STREAMS", "accent": "cyan"},
]

# Cyan glow-line wipes: (t_start, t_end, direction)
WIPES = [
    (24.61, 25.21, "h"),   # Act 1 -> Act 2
    (46.95, 47.55, "v"),   # Act 2 -> Act 3
    (52.48, 52.74, "h"),   # Toy 3B -> 5B
    (57.88, 58.14, "v"),   # Toy 5B -> 6A
    (61.08, 61.34, "h"),   # Toy 6A -> 8
    (64.28, 64.54, "v"),   # Toy 8 -> 10A
    (70.28, 70.54, "h"),   # Toy 10A -> 11B
    (75.68, 75.94, "v"),   # Toy 11B -> 13A
    (81.68, 81.94, "h"),   # Toy 13A -> Swiss Cheese
    (92.20, 92.55, "v"),   # Act 3 -> Act 4
    (108.58, 109.18, "h"), # Act 4 -> Act 5
    (142.25, 142.65, "v"), # Act 5 -> Act 6
]

# Shot plan covering 0.00 -> 171.433s seamlessly
# kind: "title", "black", "still", "glitch", "clip", "endcard"
SHOTS = [
    # Act 1 · The Hook
    {"s": 0.00,   "e": 5.00,   "kind": "title",  "src": os.path.join(FRAMES_DIR, "frame0_title_card.png")},
    {"s": 5.00,   "e": 5.30,   "kind": "black"},
    {"s": 5.30,   "e": 9.25,   "kind": "still",  "src": os.path.join(ART_ROOT, "intro/t_pod_pov_v2.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.01), "hud": ("NOSTOS BASE · SOL 1", "amber")},
    {"s": 9.25,   "e": 13.80,  "kind": "still",  "src": os.path.join(ART_ROOT, "intro/t_kay_meet_v3.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, -0.01), "hud": ("KAY · CORE 40%", "cyan"), "flicker_in": True},
    {"s": 13.80,  "e": 16.00,  "kind": "still",  "src": os.path.join(ART_ROOT, "intro/t_pod_pov_v2.jpg"), "z0": 1.03, "z1": 1.06, "px": (-0.01, 0.01), "hud": ("POD 4 · HEART RATE 140", "amber")},
    {"s": 16.00,  "e": 22.50,  "kind": "still",  "src": os.path.join(ART_ROOT, "intro/t_pods_v2.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.015), "hud": ("EARTH LINK · 22 MIN ROUND TRIP", "cyan")},
    {"s": 22.50,  "e": 25.11,  "kind": "still",  "src": os.path.join(ART_ROOT, "intro/t_window_avram_v2.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, -0.01), "hud": ("NOSTOS HAB · VIEWPORT", "orange")},

    # Act 2 · True History & Stakes + First Mystery Teases
    {"s": 25.11,  "e": 26.85,  "kind": "still",  "src": os.path.join(ART_ROOT, "power/b3_dust_storm.jpg"), "z0": 1.00, "z1": 1.05, "px": (-0.01, 0.01), "hud": ("LEG 2 · DUST STORM", "orange")},
    {"s": 26.85,  "e": 28.60,  "kind": "still",  "src": os.path.join(ART_ROOT, "story/skylab-parasol/p1_skylab.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · SKYLAB 1973", "steel")},
    {"s": 28.60,  "e": 30.35,  "kind": "still",  "src": os.path.join(ART_ROOT, "story/sabatier-mars-direct/p2_mars_direct.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · MARS DIRECT", "steel")},
    {"s": 30.35,  "e": 32.15,  "kind": "still",  "src": os.path.join(ART_ROOT, "story/b17-checklist/p1_model299.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · MODEL 299 · 1935", "steel")},
    {"s": 32.15,  "e": 33.05,  "kind": "still",  "src": os.path.join(ART_ROOT, "story/goddard-apology/p1_goddard_1926.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · GODDARD 1926", "steel")},
    {"s": 33.05,  "e": 33.90,  "kind": "still",  "src": os.path.join(ART_ROOT, "story/minorsky-apollo11/p3_eagle_descent.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · APOLLO 11", "steel")},
    {"s": 33.90,  "e": 34.74,  "kind": "still",  "src": os.path.join(ART_ROOT, "story/hohmann-aerobraking/p3_mro_aerobraking.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · MRO AEROBRAKING", "steel")},
    {"s": 34.74,  "e": 35.34,  "kind": "glitch", "src": os.path.join(ART_ROOT, "intro/t_pod_pov_v2.jpg"), "hud": ("DESCENT LOG · -17m OFFSET", "red")},
    {"s": 35.34,  "e": 38.10,  "kind": "still",  "src": os.path.join(ART_ROOT, "kay/kt01_neutral_listening.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("KAY · FLIGHT ENG", "cyan")},
    {"s": 38.10,  "e": 40.70,  "kind": "still",  "src": os.path.join(ART_ROOT, "intro/t_gauge.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.0), "hud": ("HAB PRESSURE · 88 kPa", "amber")},
    {"s": 40.70,  "e": 44.45,  "kind": "still",  "src": os.path.join(ART_ROOT, "kay/kt02_dry_smirk.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("KAY · FLIGHT ENG", "cyan")},
    {"s": 44.45,  "e": 47.45,  "kind": "still",  "src": os.path.join(FRAMES_DIR, "tease_stowaway.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.008), "stowaway": True},

    # Act 3 · Rapid-Fire Live Toys (2560x1440 native captures)
    {"s": 47.45,  "e": 52.60,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_3b_storm.mp4"),   "offset": 10.5, "hud": ("BUILD 3 · 10-SOL DUST STORM", "orange")},
    {"s": 52.60,  "e": 58.00,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_5b_dish.mp4"),    "offset": 11.5, "hud": ("BUILD 5 · DEEP SPACE LINK", "orange")},
    {"s": 58.00,  "e": 61.20,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_6a_winch.mp4"),   "offset": 9.8,  "hud": ("BUILD 6 · A-FRAME WINCH", "orange")},
    {"s": 61.20,  "e": 64.40,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_8_rover.mp4"),    "offset": 10.8, "hud": ("BUILD 8 · ROVER PATHFINDER", "orange")},
    {"s": 64.40,  "e": 70.40,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_10a_engine.mp4"), "offset": 9.5,  "hud": ("BUILD 10 · ENGINE TEST BENCH", "orange")},
    {"s": 70.40,  "e": 75.80,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_11b_pump.mp4"),   "offset": 12.2, "hud": ("BUILD 11 · PUMP CAVITATION", "amber")},
    {"s": 75.80,  "e": 81.80,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_13a_pid.mp4"),    "offset": 12.0, "hud": ("BUILD 13 · PID BALANCE LAB", "orange")},
    {"s": 81.80,  "e": 87.95,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_hf_swiss.mp4"),   "offset": 0.8,  "hud": ("INTERLUDE · SWISS CHEESE MODEL", "amber")},
    {"s": 87.95,  "e": 92.33,  "kind": "still",  "src": os.path.join(FRAMES_DIR, "tease_kay_bulkhead.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("BULKHEAD · SEALED", "red"), "pulse_red": True},

    # Act 4 · Slowdown: "What if the math is too hard?"
    {"s": 92.33,  "e": 100.80, "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "drawer_blueprints.mp4"), "offset": 3.5,  "hud": ("BLUEPRINTS · LIVE DRAWINGS", "cyan")},
    {"s": 100.80, "e": 103.60, "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "drawer_blueprints.mp4"), "offset": 19.5, "hud": ("BLUEPRINTS · CRYO TANK", "cyan")},
    {"s": 103.60, "e": 106.30, "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "drawer_blueprints.mp4"), "offset": 26.5, "hud": ("THE CODE · 37 LAWS", "orange")},
    {"s": 106.30, "e": 109.08, "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "drawer_blueprints.mp4"), "offset": 33.0, "hud": ("ORIGIN STORIES · 23 ENTRIES", "steel")},

    # Act 5 · Escalation: Leg 5 to Earth
    {"s": 109.08, "e": 112.80, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b13_test_hop.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.0), "hud": ("BUILD 13 · MAV TEST HOP", "orange")},
    {"s": 112.80, "e": 117.50, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b14_ascent_liftoff.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, -0.015), "hud": ("BUILD 14 · TWO-STAGE ASCENT", "orange")},
    {"s": 117.50, "e": 120.50, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b14_orbit_argo.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.01, 0.0), "hud": ("MARS ORBIT · ARGO RENDEZVOUS", "cyan")},
    {"s": 120.50, "e": 124.50, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b16_docking_argo.jpg"), "z0": 1.00, "z1": 1.05, "px": (-0.01, 0.0), "hud": ("ARGO · HARD DOCK", "cyan")},
    {"s": 124.50, "e": 127.40, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b16_departure.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("TRANS-EARTH INJECTION", "orange")},
    {"s": 127.40, "e": 132.40, "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_16c_aero.mp4"), "offset": 9.5, "hud": ("BUILD 16 · EARTH AEROBRAKING", "amber")},
    {"s": 132.40, "e": 134.80, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b16_starship_reentry.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.0), "hud": ("ASTRA X · ATMOSPHERIC ENTRY", "orange")},
    {"s": 134.80, "e": 137.00, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b16_earth_aero.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("ENTRY CORRIDOR · NOMINAL", "cyan")},
    {"s": 137.00, "e": 142.44, "kind": "still",  "src": os.path.join(ART_ROOT, "launch/b16_bluemarble.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("EARTH · ARRIVAL", "steel")},

    # Act 6 · Finale, Stat Count & Closer
    {"s": 142.44, "e": 159.70, "kind": "still",  "src": os.path.join(FRAMES_DIR, "finale_mars_to_earth.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("NOSTOS MISSION · COMPLETE", "cyan"), "stat_stage": True},
    {"s": 159.70, "e": 172.00, "kind": "endcard"},
]


def load_fonts():
    return {
        "hud": ImageFont.truetype(F_MONO_SEMI, 26),
        "hud_big": ImageFont.truetype(F_MONO_BOLD, 34),
        "chip": ImageFont.truetype(F_MONO_BOLD, 24),
        "cap": ImageFont.truetype(F_BARLOW_SEMI, 44),
        "stat_num": ImageFont.truetype(F_MONO_BOLD, 36),
        "stat_sub": ImageFont.truetype(F_MONO_MED, 19),
        "close1": ImageFont.truetype(F_BARLOW_MED, 62),
        "close2": ImageFont.truetype(F_BARLOW_SEMI, 70),
        "close3": ImageFont.truetype(F_BARLOW_BOLD, 136),
        "close_tag": ImageFont.truetype(F_MONO_MED, 24),
    }


def prep_still_canvas(path):
    """Prepare a 2764x1555 (1.08x 1440p) RGB canvas. Non-16:9 images get a darkened blurred 16:9 bg."""
    im = Image.open(path).convert("RGB")
    iw, ih = im.size
    TW, TH = int(round(W * 1.08)), int(round(H * 1.08))
    aspect = iw / ih
    target_aspect = W / H

    if abs(aspect - target_aspect) < 0.08:
        canvas = im.resize((TW, TH), Image.LANCZOS)
        if iw < W:
            canvas = canvas.filter(ImageFilter.UnsharpMask(radius=1.5, percent=55, threshold=3))
        return canvas

    # Non-16:9 (1024x1024 Origin Stories or 864x1152 KAY portraits): blurred darkened 16:9 bg + crisp centered panel
    scale_bg = max(TW / iw, TH / ih)
    bw, bh = int(round(iw * scale_bg)), int(round(ih * scale_bg))
    bg = im.resize((bw, bh), Image.LANCZOS)
    x0 = (bw - TW) // 2
    y0 = (bh - TH) // 2
    bg = bg.crop((x0, y0, x0 + TW, y0 + TH))
    bg = bg.filter(ImageFilter.GaussianBlur(radius=34))
    bg = ImageEnhance.Brightness(bg).enhance(0.36)

    # Fit foreground comfortably with breathing room for HUD & captions
    max_fh = int(TH * 0.84)
    max_fw = int(TW * 0.78)
    s_fg = min(max_fw / iw, max_fh / ih)
    fw, fh = int(round(iw * s_fg)), int(round(ih * s_fg))
    fg = im.resize((fw, fh), Image.LANCZOS)

    fx = (TW - fw) // 2
    fy = (TH - fh) // 2 - int(TH * 0.02)

    # Soft shadow + subtle #24314D tactical border
    bg_rgba = bg.convert("RGBA")
    sh = Image.new("RGBA", (TW, TH), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    sd.rectangle([fx - 10, fy - 10, fx + fw + 10, fy + fh + 10], fill=(6, 10, 20, 175))
    sh = sh.filter(ImageFilter.GaussianBlur(radius=16))
    bg_rgba = Image.alpha_composite(bg_rgba, sh)
    bg_rgba.paste(fg.convert("RGBA"), (fx, fy))
    bd = ImageDraw.Draw(bg_rgba)
    bd.rectangle([fx - 2, fy - 2, fx + fw + 1, fy + fh + 1], outline=C_LINE + (230,), width=3)
    return bg_rgba.convert("RGB")


def ken_burns(canvas, progress, z0=1.00, z1=1.05, px=(0.0, 0.0)):
    """Fast smooth Ken Burns crop+resize from pre-scaled 1.08x canvas to 2560x1440."""
    TW, TH = canvas.size
    z = z0 + (z1 - z0) * progress
    cw = int(round(W * 1.08 / z))
    ch = int(round(H * 1.08 / z))
    cw = min(cw, TW)
    ch = min(ch, TH)
    pan_x = px[0] + (px[1] - px[0]) * progress
    cx = (TW - cw) / 2.0 + pan_x * TW
    cy = (TH - ch) / 2.0
    x0 = int(round(max(0, min(TW - cw, cx))))
    y0 = int(round(max(0, min(TH - ch, cy))))
    return canvas.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)


def make_viewport_frame_overlay():
    """Subtle Get Home tactical viewport frame for live 2560x1440 captures (preserves full sharpness)."""
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    m = 14
    d.rectangle([m, m, W - m - 1, H - m - 1], outline=C_LINE + (190,), width=2)
    t = 42
    w = 4
    # Top-left & bottom-right cyan ticks
    d.line([(m, m + t), (m, m), (m + t, m)], fill=C_CYAN + (230,), width=w)
    d.line([(W - m - 1 - t, H - m - 1), (W - m - 1, H - m - 1), (W - m - 1, H - m - 1 - t)], fill=C_CYAN + (230,), width=w)
    # Top-right & bottom-left orange ticks
    d.line([(W - m - 1 - t, m), (W - m - 1, m), (W - m - 1, m + t)], fill=C_ORANGE + (230,), width=w)
    d.line([(m, H - m - 1 - t), (m, H - m - 1), (m + t, H - m - 1)], fill=C_ORANGE + (230,), width=w)
    return ov


def make_endcard_bg():
    """Darkened night Mars base + subtle NOSTOS patch + void vignette for Act 6 closer."""
    bg = Image.open(os.path.join(ART_ROOT, "title/bg_night.jpg")).convert("RGB").resize((W, H), Image.LANCZOS)
    bg = ImageEnhance.Brightness(bg).enhance(0.32)
    bg = ImageEnhance.Color(bg).enhance(0.85)
    base = bg.convert("RGBA")

    # Deep void radial/vertical vignette
    yy = np.linspace(-1.0, 1.0, H)[:, None]
    xx = np.linspace(-1.0, 1.0, W)[None, :]
    r = np.sqrt(xx * xx * 0.7 + yy * yy)
    alpha = np.clip(0.38 + 0.52 * r, 0.0, 0.92)
    vig = np.zeros((H, W, 4), dtype=np.uint8)
    vig[..., :3] = C_VOID
    vig[..., 3] = (alpha * 255).astype(np.uint8)
    base = Image.alpha_composite(base, Image.fromarray(vig, "RGBA"))

    # Centered NOSTOS patch above closer text
    P = 216
    patch = Image.open(os.path.join(ART_ROOT, "title/patch.png")).convert("RGBA").resize((P, P), Image.LANCZOS)
    # Subtle 78% opacity
    r_ch, g_ch, b_ch, a_ch = patch.split()
    patch = Image.merge("RGBA", (r_ch, g_ch, b_ch, a_ch.point(lambda v: int(v * 0.78))))
    px = (W - P) // 2
    py = 240
    base.alpha_composite(patch, (px, py))
    return base.convert("RGB")


def render_hud_pill(text, accent_name, fonts, flash_alpha=1.0, big=False):
    """Pre-render a crisp top-left HUD feed pill as an RGBA image."""
    accent = ACCENTS.get(accent_name, C_STEEL)
    font = fonts["hud_big"] if big else fonts["hud"]
    tmp = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    bbox = tmp.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad_x, pad_y = (28, 16) if big else (24, 13)
    bar_w = 8 if big else 6
    pw = bar_w + pad_x * 2 + tw
    ph = pad_y * 2 + th + 4
    img = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    bg_alpha = int(226 * flash_alpha)
    d.rectangle([0, 0, pw - 1, ph - 1], fill=C_NAVY + (bg_alpha,), outline=C_LINE + (int(220 * flash_alpha),), width=2)
    d.rectangle([0, 0, bar_w, ph - 1], fill=accent + (int(255 * flash_alpha),))
    txt_col = accent if accent_name in ("red", "amber") and big else C_WHITE
    d.text((bar_w + pad_x, pad_y - bbox[1]), text, font=font, fill=txt_col + (int(255 * flash_alpha),))
    return img


def wrap_text(draw, text, font, max_w):
    words = text.split()
    lines = []
    cur = ""
    for w in words:
        test = (cur + " " + w).strip()
        bw = draw.textbbox((0, 0), test, font=font)[2]
        if bw <= max_w or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def render_caption_box(speaker, text, fonts):
    """Pre-render a crisp bottom-center Get Home caption box with mono speaker chip."""
    font_cap = fonts["cap"]
    font_chip = fonts["chip"]
    tmp = ImageDraw.Draw(Image.new("RGBA", (10, 10)))

    # Speaker chip geometry
    cb = tmp.textbbox((0, 0), speaker, font=font_chip)
    cw_txt, ch_txt = cb[2] - cb[0], cb[3] - cb[1]
    has_dot = (speaker == "KAY")
    dot_space = 22 if has_dot else 0
    chip_w = cw_txt + dot_space + 30
    chip_h = ch_txt + 16

    max_text_w = 1720
    lines = wrap_text(tmp, text, font_cap, max_text_w)
    line_h = 54
    text_w = max(tmp.textbbox((0, 0), ln, font=font_cap)[2] for ln in lines)
    text_h = line_h * len(lines)

    pad_x, pad_y = 34, 22
    gap_x = 26
    box_w = min(2240, pad_x * 2 + chip_w + gap_x + text_w)
    box_h = max(chip_h, text_h) + pad_y * 2

    img = Image.new("RGBA", (box_w, box_h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Dark navy semi-transparent backing rgba(10,18,36,0.86) + #24314D border
    border_col = C_CYAN if speaker == "KAY" else C_LINE
    d.rounded_rectangle([0, 0, box_w - 1, box_h - 1], radius=10, fill=(10, 18, 36, 222), outline=border_col + (210,), width=2)

    # Speaker chip
    cx0 = pad_x
    cy0 = (box_h - chip_h) // 2
    if speaker == "KAY":
        d.rounded_rectangle([cx0, cy0, cx0 + chip_w, cy0 + chip_h], radius=6, fill=(12, 34, 52, 240), outline=C_CYAN + (255,), width=2)
        # Glowing cyan dot
        dot_x = cx0 + 16
        dot_y = cy0 + chip_h // 2
        d.ellipse([dot_x - 6, dot_y - 6, dot_x + 6, dot_y + 6], fill=C_CYAN + (110,))
        d.ellipse([dot_x - 4, dot_y - 4, dot_x + 4, dot_y + 4], fill=C_CYAN + (255,))
        d.text((cx0 + 15 + dot_space, cy0 + 8 - cb[1]), speaker, font=font_chip, fill=C_CYAN + (255,))
    elif speaker == "ENGINEER":
        d.rounded_rectangle([cx0, cy0, cx0 + chip_w, cy0 + chip_h], radius=6, fill=C_PANEL + (245,), outline=C_STEEL + (220,), width=2)
        d.text((cx0 + 15, cy0 + 8 - cb[1]), speaker, font=font_chip, fill=C_STEEL + (255,))
    else:  # NARRATOR
        d.rounded_rectangle([cx0, cy0, cx0 + chip_w, cy0 + chip_h], radius=6, fill=(14, 22, 38, 235), outline=C_MUTED + (150,), width=2)
        d.text((cx0 + 15, cy0 + 8 - cb[1]), speaker, font=font_chip, fill=C_MUTED + (255,))

    # Caption text
    tx = cx0 + chip_w + gap_x
    ty = (box_h - text_h) // 2 - 4
    for i, ln in enumerate(lines):
        d.text((tx, ty + i * line_h), ln, font=font_cap, fill=C_WHITE + (255,))

    return img


def render_stat_card(card, fonts):
    """Pre-render an Act 6 telemetry stat card with subtle scanlines & colored left accent bar."""
    cw, ch = 630, 128
    accent = ACCENTS.get(card["accent"], C_ORANGE)
    img = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Panel fill + subtle border
    d.rectangle([0, 0, cw - 1, ch - 1], fill=(11, 20, 38, 232), outline=C_LINE + (225,), width=2)
    # Subtle horizontal scanlines
    for y in range(4, ch - 2, 4):
        d.line([(8, y), (cw - 3, y)], fill=(79, 216, 235, 11), width=1)
    # Left accent bar
    d.rectangle([0, 0, 9, ch - 1], fill=accent + (255,))
    # Corner micro-tick top-right
    d.line([(cw - 18, 2), (cw - 2, 2), (cw - 2, 18)], fill=accent + (210,), width=2)

    # Main stat text
    d.text((28, 22), card["num"], font=fonts["stat_num"], fill=C_WHITE + (255,))
    d.text((28, 78), card["sub"], font=fonts["stat_sub"], fill=accent + (235,))
    return img


def apply_cyan_wipe(frame_rgb, progress, direction="h"):
    """Overlay Get Home's signature cyan glow-line wipe (#4FD8EB)."""
    # Smooth ease-in-out sweep across frame
    p = 0.5 - 0.5 * math.cos(progress * math.pi)
    arr = np.asarray(frame_rgb, dtype=np.float32)
    if direction == "h":
        cx = p * W
        xs = np.arange(W, dtype=np.float32)
        dist = np.abs(xs - cx)
        glow = np.exp(-(dist / 42.0) ** 2)
        core = np.exp(-(dist / 7.0) ** 2)
        # Fade envelope at ends
        env = math.sin(progress * math.pi)
        g = (glow * 0.55 + core * 0.95) * env
        arr[..., 0] = np.clip(arr[..., 0] + g * C_CYAN[0], 0, 255)
        arr[..., 1] = np.clip(arr[..., 1] + g * C_CYAN[1], 0, 255)
        arr[..., 2] = np.clip(arr[..., 2] + g * C_CYAN[2], 0, 255)
    else:
        cy = p * H
        ys = np.arange(H, dtype=np.float32)[:, None]
        dist = np.abs(ys - cy)
        glow = np.exp(-(dist / 36.0) ** 2)
        core = np.exp(-(dist / 6.0) ** 2)
        env = math.sin(progress * math.pi)
        g = (glow * 0.55 + core * 0.95) * env
        arr[..., 0] = np.clip(arr[..., 0] + g * C_CYAN[0], 0, 255)
        arr[..., 1] = np.clip(arr[..., 1] + g * C_CYAN[1], 0, 255)
        arr[..., 2] = np.clip(arr[..., 2] + g * C_CYAN[2], 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGB")


def apply_glitch_effect(canvas_rgb, f_idx, fonts):
    """0.6s DESCENT LOG -17m OFFSET corrupted telemetry glitch frame."""
    im = canvas_rgb.resize((W, H), Image.BILINEAR)
    arr = np.asarray(im, dtype=np.uint8).copy()
    # Darken & tint
    arr = (arr.astype(np.float32) * 0.42).astype(np.uint8)

    rng = np.random.default_rng(1337 + f_idx)
    # Horizontal RGB slice displacement
    for _ in range(14):
        y0 = int(rng.integers(0, H - 60))
        bh = int(rng.integers(12, 70))
        dx = int(rng.integers(-90, 90))
        arr[y0:y0 + bh] = np.roll(arr[y0:y0 + bh], dx, axis=1)

    # Chromatic red/cyan channel split
    arr[..., 0] = np.roll(arr[..., 0], 14, axis=1)
    arr[..., 2] = np.roll(arr[..., 2], -14, axis=1)

    # Scanlines
    arr[::4, :, :] = (arr[::4, :, :].astype(np.float32) * 0.55).astype(np.uint8)

    out = Image.fromarray(arr, "RGB").convert("RGBA")
    d = ImageDraw.Draw(out)

    # Flashing central corrupted telemetry overlay
    jx = int(rng.integers(-8, 9))
    jy = int(rng.integers(-5, 6))
    bx, by, bw, bh = 680 + jx, 540 + jy, 1200, 250
    d.rectangle([bx, by, bx + bw, by + bh], fill=(16, 8, 18, 228), outline=C_RED + (245,), width=3)
    d.rectangle([bx, by, bx + 12, by + bh], fill=C_RED + (255,))
    d.text((bx + 44, by + 34), "DESCENT LOG · -17m OFFSET", font=fonts["hud_big"], fill=C_RED + (255,))
    d.text((bx + 44, by + 104), "TELEMETRY CHECKSUM MISMATCH  //  FRAME CORRUPT", font=fonts["hud"], fill=C_AMBER + (240,))
    d.text((bx + 44, by + 162), "SOURCE: KAY_SCHEDULER_04  ·  [REDACTED]", font=fonts["hud"], fill=C_CYAN + (210,))
    return out.convert("RGB")


class ClipReader:
    """Sequential ffmpeg rawvideo RGB24 pipe reader for 2560x1440 30fps clips."""
    def __init__(self, path, start_offset_s):
        self.path = path
        self.proc = subprocess.Popen(
            [
                "ffmpeg", "-hide_banner", "-loglevel", "error",
                "-ss", f"{start_offset_s:.3f}",
                "-i", path,
                "-vf", f"scale={W}:{H},fps={FPS}",
                "-f", "rawvideo", "-pix_fmt", "rgb24", "-"
            ],
            stdout=subprocess.PIPE
        )
        self.frame_bytes = W * H * 3
        self.last_img = None

    def read_frame(self):
        raw = self.proc.stdout.read(self.frame_bytes)
        if len(raw) == self.frame_bytes:
            self.last_img = Image.frombytes("RGB", (W, H), raw)
            return self.last_img
        # Hold last valid frame if clip ends slightly early
        return self.last_img if self.last_img is not None else Image.new("RGB", (W, H), C_VOID)

    def close(self):
        if self.proc:
            try:
                self.proc.stdout.close()
                self.proc.terminate()
                self.proc.wait(timeout=2)
            except Exception:
                pass
            self.proc = None


def find_shot_idx(t):
    for i, sh in enumerate(SHOTS):
        if sh["s"] <= t < sh["e"]:
            return i
    return len(SHOTS) - 1


def render_chunk(f_start, f_end, out_path):
    t0_wall = time.time()
    fonts = load_fonts()
    viewport_ov = make_viewport_frame_overlay()

    # Pre-cache static overlays
    caption_cache = {}
    for cap in CAPTIONS:
        caption_cache[cap["id"]] = render_caption_box(cap["speaker"], cap["text"], fonts)

    hud_cache = {}
    def get_hud(text, accent, big=False):
        key = (text, accent, big)
        if key not in hud_cache:
            hud_cache[key] = render_hud_pill(text, accent, fonts, big=big)
        return hud_cache[key]

    stat_cache = [render_stat_card(sc, fonts) for sc in STAT_CARDS]

    # Pre-load only stills needed in this chunk
    still_cache = {}
    endcard_bg = None
    title_img = None
    needed_shots = set()
    for f in range(f_start, f_end):
        needed_shots.add(find_shot_idx(f / FPS))
    for idx in needed_shots:
        sh = SHOTS[idx]
        if sh["kind"] == "title":
            title_img = Image.open(sh["src"]).convert("RGB").resize((W, H), Image.LANCZOS)
        elif sh["kind"] in ("still", "glitch"):
            if sh["src"] not in still_cache:
                still_cache[sh["src"]] = prep_still_canvas(sh["src"])
        elif sh["kind"] == "endcard":
            if endcard_bg is None:
                endcard_bg = make_endcard_bg()

    # Launch ffmpeg encoder for this chunk (CRF 12 near-lossless intermediate)
    enc = subprocess.Popen(
        [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-f", "rawvideo", "-pix_fmt", "rgb24",
            "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
            "-c:v", "libx264", "-preset", "fast", "-crf", "12",
            "-pix_fmt", "yuv420p", out_path
        ],
        stdin=subprocess.PIPE
    )

    active_clip_idx = None
    clip_reader = None
    void_frame = Image.new("RGB", (W, H), C_VOID)

    try:
        for f in range(f_start, f_end):
            t = f / FPS
            s_idx = find_shot_idx(t)
            sh = SHOTS[s_idx]
            kind = sh["kind"]

            # Manage sequential clip reader
            if kind == "clip":
                if active_clip_idx != s_idx:
                    if clip_reader:
                        clip_reader.close()
                    # Compute exact offset inside clip for frame f
                    clip_t = sh["offset"] + max(0.0, t - sh["s"])
                    clip_reader = ClipReader(sh["src"], clip_t)
                    active_clip_idx = s_idx
                frame = clip_reader.read_frame().copy()
                # Subtle tactical viewport frame
                frame = Image.alpha_composite(frame.convert("RGBA"), viewport_ov).convert("RGB")
            else:
                if clip_reader:
                    clip_reader.close()
                    clip_reader = None
                    active_clip_idx = None

                if kind == "title":
                    # Frame 0..4.30s: 100% full opacity; 4.30..5.00s: smooth fade to void
                    if t <= 4.30:
                        frame = title_img.copy()
                    else:
                        alpha = max(0.0, min(1.0, (t - 4.30) / 0.70))
                        frame = Image.blend(title_img, void_frame, alpha)
                elif kind == "black":
                    frame = void_frame.copy()
                elif kind == "glitch":
                    frame = apply_glitch_effect(still_cache[sh["src"]], f, fonts)
                elif kind == "still":
                    prog = max(0.0, min(1.0, (t - sh["s"]) / max(0.01, sh["e"] - sh["s"])))
                    frame = ken_burns(still_cache[sh["src"]], prog, sh.get("z0", 1.0), sh.get("z1", 1.05), sh.get("px", (0.0, 0.0)))
                    # KAY emitter brief cyan flicker-in
                    if sh.get("flicker_in") and (t - sh["s"]) < 0.18:
                        if f % 2 == 0:
                            frame = ImageEnhance.Brightness(frame).enhance(1.18)
                    # Crimson bulkhead subtle red warning pulse
                    if sh.get("pulse_red"):
                        pulse = 0.5 + 0.5 * math.sin((t - sh["s"]) * 5.2)
                        ov_r = Image.new("RGBA", (W, H), (240, 42, 50, int(26 * pulse)))
                        frame = Image.alpha_composite(frame.convert("RGBA"), ov_r).convert("RGB")
                elif kind == "endcard":
                    frame = endcard_bg.copy()
                    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                    d = ImageDraw.Draw(ov)

                    # Line 1: 160.50s "Mars broke the ship."
                    if t >= 160.50:
                        a1 = min(1.0, (t - 160.50) / 0.45)
                        txt1 = "Mars broke the ship."
                        b1 = d.textbbox((0, 0), txt1, font=fonts["close1"])
                        d.text(((W - (b1[2] - b1[0])) // 2, 545), txt1, font=fonts["close1"], fill=C_STEEL + (int(255 * a1),))

                    # Line 2: 162.10s "Engineering brings them home."
                    if t >= 162.10:
                        a2 = min(1.0, (t - 162.10) / 0.45)
                        txt2 = "Engineering brings them home."
                        b2 = d.textbbox((0, 0), txt2, font=fonts["close2"])
                        d.text(((W - (b2[2] - b2[0])) // 2, 645), txt2, font=fonts["close2"], fill=C_WHITE + (int(255 * a2),))

                    # Line 3: 164.29s "GET HOME."
                    if t >= 164.29:
                        a3 = min(1.0, (t - 164.29) / 0.35)
                        txt3 = "GET HOME."
                        b3 = d.textbbox((0, 0), txt3, font=fonts["close3"])
                        tw3 = b3[2] - b3[0]
                        tx3 = (W - tw3) // 2
                        d.text((tx3, 795), txt3, font=fonts["close3"], fill=(255, 255, 255, int(255 * a3)))
                        # Crisp Get Home orange accent rule underneath
                        rw = int(tw3 * 0.52 * a3)
                        rx = (W - rw) // 2
                        d.rectangle([rx, 978, rx + rw, 984], fill=C_ORANGE + (int(235 * a3),))
                        # Subtle mission tag
                        tag = "NOSTOS · MISSION 01 · MARS"
                        bt = d.textbbox((0, 0), tag, font=fonts["close_tag"])
                        d.text(((W - (bt[2] - bt[0])) // 2, 1020), tag, font=fonts["close_tag"], fill=C_STEEL + (int(190 * a3),))

                    frame = Image.alpha_composite(frame.convert("RGBA"), ov).convert("RGB")
                    # Smooth final fade to void 169.40 -> 171.43s
                    if t >= 169.40:
                        fa = min(1.0, (t - 169.40) / 1.95)
                        frame = Image.blend(frame, void_frame, fa)

            # Apply cyan glow-line wipes if active
            for ws, we, wdir in WIPES:
                if ws <= t <= we:
                    wp = (t - ws) / max(0.01, we - ws)
                    frame = apply_cyan_wipe(frame, wp, wdir)

            # Overlays (HUD pill, Act 6 stat cards, bottom-center caption)
            need_rgba = False
            overlays_to_paste = []

            # Top-left HUD pill
            if sh.get("stowaway"):
                if 44.45 <= t <= 45.65:
                    # Flashing amber/red stowaway alert
                    pulse = 0.65 + 0.35 * math.sin((t - 44.45) * 18.0)
                    pill = render_hud_pill("LIFE SUPPORT LOAD: +1 UNACCOUNTED", "amber", fonts, flash_alpha=pulse, big=True)
                    overlays_to_paste.append((pill, (54, 48)))
                    need_rgba = True
                elif t > 45.65:
                    pill = get_hud("CARGO CORRIDOR · CAM 03", "steel")
                    overlays_to_paste.append((pill, (54, 48)))
                    need_rgba = True
            elif "hud" in sh and kind != "glitch":
                htext, hacc = sh["hud"]
                if sh.get("pulse_red"):
                    pulse = 0.60 + 0.40 * math.sin((t - sh["s"]) * 10.0)
                    pill = render_hud_pill(htext, "red", fonts, flash_alpha=pulse, big=True)
                else:
                    pill = get_hud(htext, hacc)
                overlays_to_paste.append((pill, (54, 48)))
                need_rgba = True

            # Act 6 rhythmic stat cards (right column, cleanly above bottom caption zone)
            if sh.get("stat_stage"):
                for idx, sc in enumerate(STAT_CARDS):
                    if sc["start"] <= t <= sc["end"]:
                        dt = t - sc["start"]
                        # Crisp 0.22s eased slide-in from right
                        ease = 1.0 - (1.0 - min(1.0, dt / 0.22)) ** 3
                        dx = int((1.0 - ease) * 120)
                        cx = W - 630 - 54 + dx
                        cy = 68 + idx * 144
                        card_img = stat_cache[idx]
                        if dt < 0.16:
                            # Brief entrance glow flash
                            glow = int(130 * (1.0 - dt / 0.16))
                            fl = Image.new("RGBA", card_img.size, ACCENTS[sc["accent"]] + (glow,))
                            card_img = Image.alpha_composite(card_img, fl)
                        overlays_to_paste.append((card_img, (cx, cy)))
                        need_rgba = True

            # Bottom-center caption box
            for cap in CAPTIONS:
                if cap["start"] <= t <= cap["end"]:
                    cbox = caption_cache[cap["id"]]
                    cx = (W - cbox.width) // 2
                    cy = H - cbox.height - 52
                    overlays_to_paste.append((cbox, (cx, cy)))
                    need_rgba = True
                    break

            if need_rgba:
                rgba = frame.convert("RGBA")
                for ov_img, pos in overlays_to_paste:
                    rgba.alpha_composite(ov_img, pos)
                frame = rgba.convert("RGB")

            enc.stdin.write(frame.tobytes())

            if (f - f_start + 1) % 300 == 0:
                elapsed = time.time() - t0_wall
                fps_eff = (f - f_start + 1) / max(0.01, elapsed)
                print(f"[chunk {f_start}-{f_end}] {f - f_start + 1}/{f_end - f_start} frames ({fps_eff:.1f} fps)", flush=True)
    finally:
        if clip_reader:
            clip_reader.close()
        enc.stdin.close()
        rc = enc.wait()
        if rc != 0:
            raise RuntimeError(f"ffmpeg chunk encoder exited with {rc}")

    elapsed = time.time() - t0_wall
    print(f"[chunk {f_start}-{f_end}] DONE in {elapsed:.1f}s -> {out_path}", flush=True)


def run_all_parallel(workers=4):
    t0 = time.time()
    step = math.ceil(TOTAL_FRAMES / workers)
    procs = []
    part_paths = []
    for i in range(workers):
        fs = i * step
        fe = min(TOTAL_FRAMES, (i + 1) * step)
        if fs >= fe:
            continue
        pp = os.path.join(BUILDS_DIR, f"_part_{i}.mkv")
        part_paths.append(pp)
        cmd = [sys.executable, __file__, "--start", str(fs), "--end", str(fe), "--out", pp]
        procs.append(subprocess.Popen(cmd))

    for i, p in enumerate(procs):
        rc = p.wait()
        if rc != 0:
            raise RuntimeError(f"Worker {i} failed with exit code {rc}")

    concat_txt = os.path.join(BUILDS_DIR, "_concat.txt")
    with open(concat_txt, "w", encoding="utf-8") as f:
        for pp in part_paths:
            f.write(f"file '{pp}'\n")

    subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-f", "concat", "-safe", "0", "-i", concat_txt,
            "-c", "copy", CRF12_OUT
        ],
        check=True
    )
    for pp in part_paths:
        if os.path.exists(pp):
            os.remove(pp)
    os.remove(concat_txt)
    print(f"ALL DONE in {time.time() - t0:.1f}s -> {CRF12_OUT}", flush=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--start", type=int, default=0)
    ap.add_argument("--end", type=int, default=TOTAL_FRAMES)
    ap.add_argument("--out", type=str, default=CRF12_OUT)
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()
    if args.all:
        run_all_parallel(args.workers)
    else:
        render_chunk(args.start, args.end, args.out)
