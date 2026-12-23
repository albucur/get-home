#!/usr/bin/env python3
"""2560x1440 30fps Get Home v2 Trailer Compositor (adapted from render_v1.py)."""
import argparse
import json
import math
import os
import subprocess
import sys
import time
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

BASE = "/workspace/get-home/trailer-v2"
ART_ROOT = "/workspace/get-home/app/assets/art"
FRAMES_DIR = os.path.join(BASE, "frames")
CAPTURES_DIR = os.path.join(BASE, "captures")
V1_CAPTURES_DIR = "/workspace/get-home/trailer-v1/captures"
V1_FRAMES_DIR = "/workspace/get-home/trailer-v1/frames"
TIMELINE_PATH = os.path.join(BASE, "audio/timeline.json")
BUILDS_DIR = os.path.join(BASE, "builds")
CRF12_OUT = os.path.join(BUILDS_DIR, "get-home-trailer-v2-crf12.mkv")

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

# Voice captions: all lines except A6_N4 (shown as the 2 End Card closer lines)
CAPTIONS = []
for c in TL["cues"]:
    if "id" in c and c["id"] != "A6_N4":
        CAPTIONS.append({
            "id": c["id"],
            "start": float(c["start_s"]),
            "end": float(c["end_s"]),
            "speaker": c["speaker"],
            "text": c["caption"],
        })

# v2 stat cards: 5 items, start on Blue Marble (timeline stat_card cues), finish on finale
STAT_CARDS = [
    {"start": 165.37, "end": 177.77, "num": "16 BUILDS · 5 MISSION LEGS", "sub": "MARS HAB TO EARTH", "accent": "orange"},
    {"start": 168.83, "end": 177.77, "num": "20 LIVE BLUEPRINTS", "sub": "HARDWARE + INTERACTIVE SCHEMATICS", "accent": "cyan"},
    {"start": 170.70, "end": 177.77, "num": "37 CODE LAWS", "sub": "EARNED THROUGH HANDS-ON SCIENCE", "accent": "orange"},
    {"start": 172.63, "end": 177.77, "num": "23 ORIGIN STORIES", "sub": "TRUE ENGINEERING HISTORY", "accent": "steel"},
    {"start": 175.00, "end": 177.77, "num": "32 EVENING STREAMS", "sub": "EVERY ONE EARNED", "accent": "cyan"},
]

WIPES = [
    (24.60, 25.20, "h"),    # Act 1 -> Act 2
    (59.67, 60.27, "v"),    # Act 2 -> Act 3
    (62.12, 62.38, "h"),
    (64.07, 64.33, "v"),
    (74.00, 74.26, "h"),
    (76.32, 76.58, "v"),
    (78.50, 78.76, "h"),
    (80.68, 80.94, "v"),
    (83.10, 83.36, "h"),
    (90.64, 90.90, "v"),
    (94.51, 94.77, "h"),
    (116.00, 116.60, "v"),  # Act 3 -> Act 4
    (133.70, 134.30, "h"),  # Act 4 -> Act 5
    (168.03, 168.43, "v"),  # Blue Marble -> finale deep-space arc
]

A = ART_ROOT
SHOTS = [
    # Act 1 · The Hook
    {"s": 0.00,   "e": 5.00,   "kind": "title",  "src": os.path.join(FRAMES_DIR, "frame0_title_card_v2.png")},
    {"s": 5.00,   "e": 5.30,   "kind": "black"},
    {"s": 5.30,   "e": 9.25,   "kind": "still",  "src": os.path.join(A, "intro/t_pod_pov_v2.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.01), "hud": ("NOSTOS BASE · SOL 1", "amber")},
    {"s": 9.25,   "e": 13.80,  "kind": "still",  "src": os.path.join(A, "intro/t_kay_meet_v3.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, -0.01), "hud": ("KAY · CORE 40%", "cyan"), "flicker_in": True},
    {"s": 13.80,  "e": 16.00,  "kind": "still",  "src": os.path.join(A, "intro/t_pod_pov_v2.jpg"), "z0": 1.03, "z1": 1.06, "px": (-0.01, 0.01), "hud": ("POD 4 · HEART RATE 140", "amber")},
    {"s": 16.00,  "e": 22.50,  "kind": "still",  "src": os.path.join(A, "intro/t_pods_v2.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.015), "hud": ("EARTH LINK · 22 MIN ROUND TRIP", "cyan")},
    {"s": 22.50,  "e": 25.20,  "kind": "still",  "src": os.path.join(A, "intro/t_window_avram_v2.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, -0.01), "hud": ("NOSTOS HAB · VIEWPORT", "orange")},

    # Act 2 · True History + Mystery Teases
    {"s": 25.20,  "e": 27.40,  "kind": "still",  "src": os.path.join(A, "power/b3_dust_storm.jpg"), "z0": 1.00, "z1": 1.05, "px": (-0.01, 0.01), "hud": ("LEG 2 · DUST STORM", "orange")},
    {"s": 27.40,  "e": 29.00,  "kind": "still",  "src": os.path.join(A, "story/skylab-parasol/p1_skylab.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · SKYLAB 1973", "steel")},
    {"s": 29.00,  "e": 30.50,  "kind": "still",  "src": os.path.join(A, "story/sabatier-mars-direct/p2_mars_direct.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · MARS DIRECT", "steel")},
    {"s": 30.50,  "e": 32.10,  "kind": "still",  "src": os.path.join(A, "story/b17-checklist/p1_model299.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · MODEL 299 · 1935", "steel")},
    {"s": 32.10,  "e": 33.00,  "kind": "still",  "src": os.path.join(A, "story/goddard-apology/p1_goddard_1926.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · GODDARD 1926", "steel")},
    {"s": 33.00,  "e": 33.90,  "kind": "still",  "src": os.path.join(A, "story/minorsky-apollo11/p3_eagle_descent.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · APOLLO 11", "steel")},
    {"s": 33.90,  "e": 34.77,  "kind": "still",  "src": os.path.join(A, "story/hohmann-aerobraking/p3_mro_aerobraking.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("ORIGIN · MRO AEROBRAKING", "steel")},
    # verbalized anomaly setup (A2_N3) then the held 3.3 s Descent Log clue
    {"s": 34.77,  "e": 41.67,  "kind": "still",  "src": os.path.join(A, "kay/kt06_glitch_confused.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("SHIP LOG · CHECKSUM", "amber"), "dim": 0.72},
    {"s": 41.67,  "e": 44.97,  "kind": "glitch", "src": os.path.join(A, "intro/t_pod_pov_v2.jpg"), "hud": ("DESCENT LOG · -17m OFFSET", "red")},
    {"s": 44.97,  "e": 47.47,  "kind": "still",  "src": os.path.join(A, "kay/kt01_neutral_listening.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("KAY · FLIGHT ENG", "cyan")},
    {"s": 47.47,  "e": 49.90,  "kind": "still",  "src": os.path.join(A, "intro/t_gauge.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.0), "hud": ("HAB PRESSURE · 88 kPa", "amber")},
    {"s": 49.90,  "e": 52.70,  "kind": "still",  "src": os.path.join(A, "kay/kt02_dry_smirk.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("KAY · FLIGHT ENG", "cyan")},
    {"s": 52.70,  "e": 60.27,  "kind": "still",  "src": os.path.join(FRAMES_DIR, "tease_stowaway_v2.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.008), "stowaway": True},

    # Act 3 · Science, Parts, Toys, Chemistry, Human beat, AI off the rails
    {"s": 60.27,  "e": 62.25,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_3b_storm.mp4"),   "offset": 10.5, "hud": ("BUILD 3 · 10-SOL DUST STORM", "orange")},
    {"s": 62.25,  "e": 64.20,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_5b_dish.mp4"),    "offset": 11.5, "hud": ("BUILD 5 · DEEP SPACE LINK", "orange")},
    {"s": 64.20,  "e": 74.13,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_b11_parts_picker.mp4"), "offset": 1.0, "hud": ("BUILD 11 · PARTS PICKER", "orange")},
    {"s": 74.13,  "e": 76.45,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_6a_winch.mp4"),   "offset": 9.8,  "hud": ("BUILD 6 · A-FRAME WINCH", "orange")},
    {"s": 76.45,  "e": 78.63,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_8_rover.mp4"),    "offset": 10.8, "hud": ("BUILD 8 · ROVER PATHFINDER", "orange")},
    {"s": 78.63,  "e": 80.81,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_10a_engine.mp4"), "offset": 9.5,  "hud": ("BUILD 10 · ENGINE TEST BENCH", "orange")},
    {"s": 80.81,  "e": 83.23,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_11b_pump.mp4"),   "offset": 12.2, "hud": ("BUILD 11 · PUMP CAVITATION", "amber")},
    {"s": 83.23,  "e": 90.77,  "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "toy_b7_chem_balance.mp4"), "offset": 0.2, "hud": ("BUILD 7 · COUNT THE ATOMS", "orange")},
    {"s": 90.77,  "e": 94.64,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_13a_pid.mp4"),    "offset": 12.0, "hud": ("BUILD 13 · PID BALANCE LAB", "orange")},
    {"s": 94.64,  "e": 98.50,  "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_hf_swiss.mp4"),   "offset": 0.8,  "hud": ("HUMAN FACTORS · SWISS CHEESE MODEL", "amber")},
    {"s": 98.50,  "e": 102.10, "kind": "still",  "src": os.path.join(A, "intro/t_window_avram_v2.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("NOSTOS HAB · VIEWPORT", "steel")},
    {"s": 102.10, "e": 104.30, "kind": "still",  "src": os.path.join(CAPTURES_DIR, "A_chem_balance_b7_6.png"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("CHEMISTRY · SABATIER BALANCE", "orange")},
    {"s": 104.30, "e": 106.50, "kind": "still",  "src": os.path.join(A, "ascent/b9_cryo_yard.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("MATERIAL SCIENCE · CRYOGENICS", "steel")},
    {"s": 106.50, "e": 108.60, "kind": "still",  "src": os.path.join(A, "fuel/hf_opening.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("HUMAN FACTORS", "amber")},
    {"s": 108.60, "e": 110.80, "kind": "still",  "src": os.path.join(A, "kay/kt06_glitch_confused.jpg"), "z0": 1.02, "z1": 1.07, "px": (0.0, 0.0), "hud": ("KAY · ANOMALY", "red"), "flicker_in": True},
    {"s": 110.80, "e": 116.60, "kind": "still",  "src": os.path.join(V1_FRAMES_DIR, "tease_kay_bulkhead.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("BULKHEAD · SEALED", "red"), "pulse_red": True},

    # Act 4 · Slowdown: "What if the science is too hard?"
    {"s": 116.60, "e": 119.53, "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "drawer_blueprints.mp4"), "offset": 3.5,  "hud": ("BLUEPRINTS · LIVE DRAWINGS", "cyan")},
    {"s": 119.53, "e": 124.87, "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "drawer_blueprints.mp4"), "offset": 19.5, "hud": ("LIVE BLUEPRINT · SPLIT VIEW", "cyan")},
    {"s": 124.87, "e": 127.20, "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "drawer_blueprints.mp4"), "offset": 26.5, "hud": ("THE CODE · 37 LAWS", "orange")},
    {"s": 127.20, "e": 130.40, "kind": "clip",   "src": os.path.join(CAPTURES_DIR, "drawer_origin_stories.mp4"), "offset": 0.3, "hud": ("ORIGIN STORIES · 23 ENTRIES", "steel")},
    {"s": 130.40, "e": 134.30, "kind": "still",  "src": os.path.join(A, "hab/pose_win.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("NOSTOS HAB · SOL NIGHT", "steel")},

    # Act 5 · The long way home
    {"s": 134.30, "e": 137.60, "kind": "still",  "src": os.path.join(A, "launch/b13_test_hop.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.0), "hud": ("BUILD 13 · MAV TEST HOP", "orange")},
    {"s": 137.60, "e": 143.30, "kind": "still",  "src": os.path.join(A, "launch/b14_ascent_liftoff.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, -0.015), "hud": ("BUILD 14 · TWO-STAGE ASCENT", "orange")},
    {"s": 143.30, "e": 146.60, "kind": "still",  "src": os.path.join(A, "launch/b14_orbit_argo.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.01, 0.0), "hud": ("MARS ORBIT · ARGO RENDEZVOUS", "cyan")},
    {"s": 146.60, "e": 152.40, "kind": "still",  "src": os.path.join(A, "launch/b16_docking_argo.jpg"), "z0": 1.00, "z1": 1.05, "px": (-0.01, 0.0), "hud": ("ARGO · HARD DOCK", "cyan")},
    {"s": 152.40, "e": 154.10, "kind": "still",  "src": os.path.join(A, "launch/b16_departure.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("TRANS-EARTH INJECTION", "orange")},
    {"s": 154.10, "e": 156.60, "kind": "clip",   "src": os.path.join(V1_CAPTURES_DIR, "toy_16c_aero.mp4"), "offset": 9.5, "hud": ("BUILD 16 · EARTH AEROBRAKING", "amber")},
    {"s": 156.60, "e": 157.70, "kind": "still",  "src": os.path.join(A, "launch/b16_starship_reentry.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.0), "hud": ("ASTRA X · ATMOSPHERIC ENTRY", "orange")},
    {"s": 157.70, "e": 158.77, "kind": "still",  "src": os.path.join(A, "launch/b16_earth_aero.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("ENTRY CORRIDOR · NOMINAL", "cyan")},
    {"s": 158.77, "e": 162.77, "kind": "still",  "src": os.path.join(A, "launch/b16_pods_waking.jpg"), "z0": 1.00, "z1": 1.05, "px": (0.0, 0.0), "hud": ("CREW · EARTH IN SIGHT", "steel")},
    {"s": 162.77, "e": 168.43, "kind": "still",  "src": os.path.join(A, "launch/b16_bluemarble.jpg"), "z0": 1.00, "z1": 1.06, "px": (0.0, 0.0), "hud": ("EARTH · ARRIVAL", "steel"), "stat_stage": True},

    # Act 6 · Finale stat count & closer
    {"s": 168.43, "e": 177.90, "kind": "still",  "src": os.path.join(FRAMES_DIR, "finale_mars_to_earth.jpg"), "z0": 1.00, "z1": 1.04, "px": (0.0, 0.0), "hud": ("NOSTOS MISSION · COMPLETE", "cyan"), "stat_stage": True},
    {"s": 177.90, "e": 189.00, "kind": "endcard"},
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
    """v2 end card background: same brightened Mars base + US flag as end_card_v2.png, WITHOUT the text
    (the 2 closer lines are faded in one by one). Mirrors frames/make_end_card_v2.py."""
    bg = Image.open(os.path.join(FRAMES_DIR, "mars_base_with_flag_clean.png")).convert("RGB").resize((W, H), Image.LANCZOS)
    bg = ImageEnhance.Brightness(bg).enhance(1.38)
    bg = ImageEnhance.Contrast(bg).enhance(1.06)
    arr = np.asarray(bg).astype(np.float32)
    y = np.linspace(0, 1, H)[:, None, None]
    shade = np.clip(1 - y / 0.42, 0, 1) ** 1.3 * 0.42
    arr = arr * (1 - shade) + np.array([6, 10, 20], np.float32) * shade
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).convert("RGB")


def make_endcard_text_layers(fonts):
    """Pre-render the 2 closer lines + orange rule exactly as placed in end_card_v2.png."""
    f1 = ImageFont.truetype(F_BARLOW_MED, 74)
    f2 = ImageFont.truetype(F_BARLOW_SEMI, 86)
    lines = [("Mars broke the ship.", f1, (188, 208, 238, 255), 118),
             ("Engineering brings them home.", f2, (240, 245, 252, 255), 222)]
    out = []
    for txt, f, col, yy in lines:
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        td = ImageDraw.Draw(sh)
        bb = td.textbbox((0, 0), txt, font=f)
        xx = (W - (bb[2] - bb[0])) // 2 - bb[0]
        td.text((xx + 3, yy + 4), txt, font=f, fill=(0, 0, 0, 200))
        sh = sh.filter(ImageFilter.GaussianBlur(6))
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        lay = Image.alpha_composite(lay, sh)
        ImageDraw.Draw(lay).text((xx, yy), txt, font=f, fill=col)
        out.append(lay)
    rule = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(rule).rectangle([(W - 300) // 2, 352, (W + 300) // 2, 357], fill=(255, 106, 26, 235))
    out.append(rule)
    return out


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
    endcard_layers = None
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
                endcard_layers = make_endcard_text_layers(fonts)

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
                    if sh.get("dim"):
                        frame = ImageEnhance.Brightness(frame).enhance(sh["dim"])
                    if sh.get("flicker_in") and (t - sh["s"]) < 0.18:
                        if f % 2 == 0:
                            frame = ImageEnhance.Brightness(frame).enhance(1.18)
                    # Crimson bulkhead subtle red warning pulse
                    if sh.get("pulse_red"):
                        pulse = 0.5 + 0.5 * math.sin((t - sh["s"]) * 5.2)
                        ov_r = Image.new("RGBA", (W, H), (240, 42, 50, int(26 * pulse)))
                        frame = Image.alpha_composite(frame.convert("RGBA"), ov_r).convert("RGB")
                elif kind == "endcard":
                    rgba = endcard_bg.convert("RGBA")
                    l1, l2, rule = endcard_layers
                    # fade in from previous shot
                    if t >= 178.57:
                        a1 = min(1.0, (t - 178.57) / 0.45)
                        lay = l1.copy(); lay.putalpha(lay.getchannel("A").point(lambda v: int(v * a1)))
                        rgba.alpha_composite(lay)
                    if t >= 180.27:
                        a2 = min(1.0, (t - 180.27) / 0.45)
                        for lay0 in (l2, rule):
                            lay = lay0.copy(); lay.putalpha(lay.getchannel("A").point(lambda v: int(v * a2)))
                            rgba.alpha_composite(lay)
                    frame = rgba.convert("RGB")
                    if t < 178.10:
                        frame = Image.blend(void_frame, frame, max(0.0, (t - 177.90) / 0.20))
                    # slow final fade to void 186.90 -> 188.90
                    if t >= 186.90:
                        fa = min(1.0, (t - 186.90) / 2.0)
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
                if 52.70 <= t <= 54.10:
                    # Flashing amber/red stowaway alert
                    pulse = 0.65 + 0.35 * math.sin((t - 52.70) * 18.0)
                    pill = render_hud_pill("LIFE SUPPORT LOAD: +1 UNACCOUNTED", "amber", fonts, flash_alpha=pulse, big=True)
                    overlays_to_paste.append((pill, (54, 48)))
                    need_rgba = True
                elif t > 54.10:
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
