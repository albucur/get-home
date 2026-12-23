#!/usr/bin/env python3
"""Build clean separate audio stems and -14 LUFS master mix for Get Home v1 trailer."""
import json
import math
import os
import subprocess
import numpy as np

BASE = "/workspace/get-home/trailer-v1"
TIMELINE_PATH = os.path.join(BASE, "audio/timeline.json")
MUSIC_PATH = os.path.join(BASE, "audio/music_stem_bts_loop.mp3")
STEMS_DIR = os.path.join(BASE, "audio/stems")
MASTER_PATH = os.path.join(BASE, "audio/master_mix.wav")

SFX_APP = "/workspace/get-home/app/assets/audio/sfx"
SFX_V4 = "/workspace/get-home/app/handover/teaser/cut-v4/sfx"

SR = 48000
FPS = 30

os.makedirs(STEMS_DIR, exist_ok=True)

with open(TIMELINE_PATH, "r", encoding="utf-8") as f:
    tl = json.load(f)

TOTAL_FRAMES = int(round(tl["total_s"] * FPS))  # 5143 frames -> 171.4333 s
TOTAL_S = TOTAL_FRAMES / FPS
N = int(round(TOTAL_S * SR))
print(f"Timeline: {TOTAL_FRAMES} frames ({TOTAL_S:.4f}s), {N} samples @ {SR} Hz")


def decode_audio(path, channels=2):
    """Decode any audio file to float32 numpy array of shape (samples, channels) at 48 kHz."""
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error",
        "-i", path,
        "-ar", str(SR), "-ac", str(channels),
        "-f", "f32le", "-"
    ]
    raw = subprocess.check_output(cmd)
    arr = np.frombuffer(raw, dtype=np.float32)
    if channels == 1:
        return arr.copy()
    return arr.reshape(-1, channels).copy()


def write_wav_stereo(path, arr):
    """Write float32 stereo array (-1..1) to 16-bit PCM WAV via ffmpeg."""
    arr_clip = np.clip(arr, -0.999, 0.999).astype(np.float32)
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", path
    ]
    subprocess.run(cmd, input=arr_clip.tobytes(), check=True)


def add_clip(buf, clip, start_s, gain=1.0, fade_in=0.0, fade_out=0.0, max_dur=None):
    """Mix a stereo or mono clip into stereo buf at start_s."""
    if clip.ndim == 1:
        clip = np.stack([clip, clip], axis=1)
    if max_dur is not None:
        clip = clip[:int(max_dur * SR)]
    c = clip.astype(np.float32) * gain
    L = len(c)
    if L == 0:
        return
    if fade_in > 0:
        fi = min(L, int(fade_in * SR))
        if fi > 1:
            c[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)[:, None]
    if fade_out > 0:
        fo = min(L, int(fade_out * SR))
        if fo > 1:
            c[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)[:, None]
    i0 = int(round(start_s * SR))
    if i0 >= len(buf) or i0 + L <= 0:
        return
    src0 = max(0, -i0)
    dst0 = max(0, i0)
    count = min(L - src0, len(buf) - dst0)
    if count > 0:
        buf[dst0:dst0 + count] += c[src0:src0 + count]


def load_sfx(name):
    for d in (SFX_V4, SFX_APP):
        p = os.path.join(d, name)
        if os.path.exists(p):
            return decode_audio(p, channels=2)
    raise FileNotFoundError(f"SFX not found: {name}")


# ============================================================
# 1. VOICES STEM (exact placement from timeline.json)
# ============================================================
voices_stem = np.zeros((N, 2), dtype=np.float32)
voice_intervals = []
voice_count = 0

for cue in tl["cues"]:
    if cue.get("type") == "voice" and ("file" in cue or "wav" in cue):
        wav_path = cue.get("file") or cue.get("wav")
        if not os.path.exists(wav_path):
            raise FileNotFoundError(f"Missing voice WAV: {wav_path}")
        clip = decode_audio(wav_path, channels=1)
        start_s = float(cue["start_s"])
        dur_s = len(clip) / SR
        add_clip(voices_stem, clip, start_s, gain=1.0, fade_in=0.005, fade_out=0.008)
        voice_intervals.append((start_s, start_s + dur_s))
        voice_count += 1

print(f"Placed {voice_count} voice clips into voices_stem.wav")
assert voice_count == 27, f"Expected 27 voices, got {voice_count}"
write_wav_stereo(os.path.join(STEMS_DIR, "voices_stem.wav"), voices_stem)

# ============================================================
# 2. MUSIC STEM (seamless loop + smooth -11 dB voice ducking + clean cutoff before 159.70s synth hit)
# ============================================================
mus_raw = decode_audio(MUSIC_PATH, channels=2)
print(f"Loaded music loop: {len(mus_raw)/SR:.2f}s")

# Seamless loop with 1.5s equal-power crossfade
xf = int(1.5 * SR)
mus_loop = np.zeros((N, 2), dtype=np.float32)
pos = 0
first = True
while pos < N:
    chunk = mus_raw
    if first:
        take = min(len(chunk), N - pos)
        mus_loop[pos:pos + take] = chunk[:take]
        pos += take - xf
        first = False
    else:
        rem = N - pos
        take = min(len(chunk), rem)
        if take <= 0:
            break
        ov = min(xf, take, N - pos)
        t_xf = np.linspace(0.0, 1.0, ov, dtype=np.float32)[:, None]
        fade_out_curve = np.cos(t_xf * math.pi * 0.5)
        fade_in_curve = np.sin(t_xf * math.pi * 0.5)
        mus_loop[pos:pos + ov] = mus_loop[pos:pos + ov] * fade_out_curve + chunk[:ov] * fade_in_curve
        if take > ov:
            mus_loop[pos + ov:pos + take] = chunk[ov:take]
        if pos + take >= N:
            break
        pos += take - xf

# Build smooth voice-ducking envelope (-11 dB during speech)
# Parameters: 0.15s pre-duck, 0.12s post-hold, 0.15s attack, 0.35s release
duck_gain = 10.0 ** (-11.0 / 20.0)  # ~0.2818
env = np.ones(N, dtype=np.float32)

# Control-rate envelope at 200 Hz for fast, smooth ramps
CR = 200
NC = int(math.ceil(TOTAL_S * CR)) + 1
target = np.ones(NC, dtype=np.float32)

for s0, s1 in voice_intervals:
    # pre-duck 0.15s before, post-hold 0.12s after
    i0 = max(0, int(round((s0 - 0.15) * CR)))
    i1 = min(NC, int(round((s1 + 0.12) * CR)))
    target[i0:i1] = duck_gain

# Also gently dip during title card (0..5.0s) and during tension silence teases (34.7..35.4, 44.4..47.1)
target[:int(5.0 * CR)] = 0.0  # silence/hum only under Frame 0 title card & bang
# Music enters cleanly at 5.2s with 0.8s fade-in
# Brief dip during crash glitch (34.74-35.34) and stowaway silence (44.45-47.0)
target[int(34.65 * CR):int(35.40 * CR)] = np.minimum(target[int(34.65 * CR):int(35.40 * CR)], 0.20)
target[int(44.35 * CR):int(46.95 * CR)] = np.minimum(target[int(44.35 * CR):int(46.95 * CR)], 0.18)

# Smooth attack (0.15s) and release (0.35s)
c_env = np.zeros(NC, dtype=np.float32)
c_env[0] = target[0]
att_step = (1.0 - duck_gain) / (0.15 * CR)
rel_step = (1.0 - duck_gain) / (0.35 * CR)
for k in range(1, NC):
    if target[k] < c_env[k - 1]:
        c_env[k] = max(target[k], c_env[k - 1] - att_step)
    else:
        c_env[k] = min(target[k], c_env[k - 1] + rel_step)

# Interpolate control envelope to sample rate
t_ctrl = np.linspace(0, TOTAL_S, NC)
t_samp = np.linspace(0, TOTAL_S, N)
env = np.interp(t_samp, t_ctrl, c_env).astype(np.float32)

# Clean fade-in at 5.2s..6.1s
fi0, fi1 = int(5.2 * SR), int(6.1 * SR)
env[:fi0] = 0.0
env[fi0:fi1] *= np.linspace(0.0, 1.0, fi1 - fi0, dtype=np.float32)

# Clean fade-out right before the Act 6 synth closer hit at 159.70s (fade 158.95 -> 159.65)
fo0, fo1 = int(158.95 * SR), int(159.65 * SR)
env[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0, dtype=np.float32)
env[fo1:] = 0.0

music_stem = mus_loop * (0.48 * env[:, None])
write_wav_stereo(os.path.join(STEMS_DIR, "music_stem.wav"), music_stem)
print("Wrote music_stem.wav")

# ============================================================
# 3. SFX STEM (Get Home native SFX + synthesized cinematic hits & pings)
# ============================================================
sfx_stem = np.zeros((N, 2), dtype=np.float32)

def synth_hum(dur_s, amp=0.065):
    n = int(dur_s * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    w = (np.sin(2 * np.pi * 68.0 * tt) * 0.7
         + np.sin(2 * np.pi * 136.0 * tt) * 0.25
         + np.sin(2 * np.pi * 204.0 * tt) * 0.08) * amp
    env_h = np.clip(tt / 0.35, 0, 1) * np.clip((dur_s - tt) / 0.9, 0, 1)
    return (w * env_h).astype(np.float32)

def synth_act_chime(f1=880.0, f2=1318.5, amp=0.11):
    n = int(1.6 * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    w1 = (np.sin(2 * np.pi * f1 * tt) + 0.25 * np.sin(2 * np.pi * 2 * f1 * tt)) * np.exp(-tt / 0.42) * np.clip(tt / 0.005, 0, 1)
    tt2 = np.maximum(0.0, tt - 0.10)
    mask2 = (tt >= 0.10).astype(np.float32)
    w2 = mask2 * (np.sin(2 * np.pi * f2 * tt2) + 0.20 * np.sin(2 * np.pi * 2 * f2 * tt2)) * np.exp(-tt2 / 0.48) * np.clip(tt2 / 0.005, 0, 1)
    return ((w1 + 0.8 * w2) * amp).astype(np.float32)

def synth_stat_ping(idx, amp=0.22):
    """Heavy rising telemetry ping with crisp metallic transient + low punch."""
    n = int(0.85 * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    # Rising musical telemetry frequencies
    freqs = [587.33, 659.25, 739.99, 880.00, 987.77, 1174.66]
    fq = freqs[min(idx, len(freqs) - 1)]
    ping = (np.sin(2 * np.pi * fq * tt)
            + 0.40 * np.sin(2 * np.pi * 1.5 * fq * tt)
            + 0.18 * np.sin(2 * np.pi * 2.0 * fq * tt)) * np.exp(-tt / 0.18) * np.clip(tt / 0.003, 0, 1)
    # Heavy low telemetry thump underneath
    sub_f = 95.0 * np.exp(-tt * 6.0) + 48.0
    phase = 2 * np.pi * np.cumsum(sub_f) / SR
    thump = np.sin(phase) * np.exp(-tt / 0.14) * np.clip(tt / 0.004, 0, 1) * 0.75
    return ((ping * 0.65 + thump * 0.75) * amp).astype(np.float32)

def synth_deep_closer_hit(dur_s=7.5, f_root=55.0, amp=0.46):
    """Deep resonant cinematic bass synth hit with rich fifth harmonic and warm tail."""
    n = int(dur_s * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    # Subtle downward pitch settle on impact
    f_inst = f_root * (1.0 + 0.35 * np.exp(-tt / 0.035))
    ph = 2 * np.pi * np.cumsum(f_inst) / SR
    sub = np.sin(ph) * np.exp(-tt / 2.6)
    oct1 = np.sin(2 * ph) * 0.45 * np.exp(-tt / 1.9)
    fifth = np.sin(3 * ph) * 0.22 * np.exp(-tt / 1.3)
    shimmer = np.sin(2 * np.pi * (f_root * 4.0) * tt) * 0.10 * np.exp(-tt / 0.9)
    # Soft stereo width via tiny detune on R channel
    ph_r = 2 * np.pi * np.cumsum(f_inst * 1.003) / SR
    sub_r = np.sin(ph_r) * np.exp(-tt / 2.6)
    oct1_r = np.sin(2 * ph_r) * 0.45 * np.exp(-tt / 1.9)
    attack = np.clip(tt / 0.012, 0, 1)
    tail_fade = np.clip((dur_s - tt) / 1.2, 0, 1)
    L = (sub + oct1 + fifth + shimmer) * attack * tail_fade * amp
    R = (sub_r + oct1_r + fifth + shimmer) * attack * tail_fade * amp
    return np.stack([L, R], axis=1).astype(np.float32)

# Load native SFX
sfx_bang = load_sfx("bang.wav")
sfx_alert = load_sfx("alert.wav")
sfx_alarm = load_sfx("alarm.mp3")
sfx_boot = load_sfx("boot.mp3")
sfx_chime = load_sfx("chime.mp3")
sfx_glitch = load_sfx("glitch.mp3")
sfx_static = load_sfx("static.mp3")
sfx_thud = load_sfx("thud.mp3")
sfx_wipe = load_sfx("wipe.mp3")
sfx_medbeep = load_sfx("medbeep.mp3")
sfx_carrier = load_sfx("carrier.mp3")
sfx_hiss = load_sfx("hiss.mp3")
sfx_roar = load_sfx("roar.mp3")
sfx_wind = load_sfx("wind.mp3")
sfx_tap = load_sfx("tap.mp3")
sfx_relay = load_sfx("relay.mp3")
sfx_snap = load_sfx("snap.mp3")

# Opening subtle hum under Frame 0 title card
add_clip(sfx_stem, synth_hum(4.7, amp=0.075), 0.0)

# 5.00s: Layered crash bang + metal thud + debris hiss tail
add_clip(sfx_stem, sfx_bang, 4.98, gain=0.72, fade_out=0.25)
add_clip(sfx_stem, sfx_thud, 5.00, gain=0.45)
add_clip(sfx_stem, sfx_hiss, 5.15, gain=0.14, fade_in=0.05, fade_out=0.5, max_dur=1.4)

# Act 1 native accents
add_clip(sfx_stem, sfx_boot, 9.20, gain=0.30)
add_clip(sfx_stem, sfx_glitch, 9.45, gain=0.14, max_dur=0.35)
add_clip(sfx_stem, sfx_medbeep, 13.75, gain=0.22)
add_clip(sfx_stem, sfx_carrier, 16.00, gain=0.16, fade_out=0.2, max_dur=0.7)

# 24.61s: Wipe into Act 2
add_clip(sfx_stem, sfx_wipe, 24.61, gain=0.36)
add_clip(sfx_stem, synth_act_chime(880.0, 1318.5, amp=0.09), 24.85)

# 34.74s: Crash telemetry glitch tease (DESCENT LOG · -17m OFFSET)
add_clip(sfx_stem, sfx_glitch, 34.74, gain=0.45, max_dur=0.58)
add_clip(sfx_stem, sfx_static, 34.78, gain=0.26, fade_out=0.08, max_dur=0.52)

# 44.45s: Stowaway tease (LIFE SUPPORT LOAD: +1 UNACCOUNTED)
add_clip(sfx_stem, sfx_thud, 44.48, gain=0.55)
add_clip(sfx_stem, sfx_alert, 44.62, gain=0.22, fade_out=0.12, max_dur=0.75)

# 46.95s: Wipe into Act 3
add_clip(sfx_stem, sfx_wipe, 46.95, gain=0.38)
add_clip(sfx_stem, synth_act_chime(987.8, 1480.0, amp=0.09), 47.20)

# Act 3 rapid-fire toy accents (crisp clicks/relays/engine roar)
for t_cut in [52.6, 58.0, 64.4, 70.4, 75.8, 81.8]:
    add_clip(sfx_stem, sfx_wipe, t_cut, gain=0.20)
    add_clip(sfx_stem, sfx_relay, t_cut + 0.08, gain=0.22)
add_clip(sfx_stem, sfx_roar, 62.0, gain=0.14, fade_in=0.2, fade_out=0.4, max_dur=2.4)
add_clip(sfx_stem, sfx_tap, 55.2, gain=0.25)
add_clip(sfx_stem, sfx_snap, 78.2, gain=0.24)

# 87.95s: Crimson bulkhead warning pulse (Trust the AI? tease)
add_clip(sfx_stem, sfx_alarm, 87.98, gain=0.28, fade_in=0.04, fade_out=0.25, max_dur=1.1)
add_clip(sfx_stem, sfx_glitch, 91.55, gain=0.30, max_dur=0.42)

# 92.33s: Act 4 slowdown transition
add_clip(sfx_stem, sfx_wipe, 92.20, gain=0.28)
add_clip(sfx_stem, sfx_chime, 92.45, gain=0.26)

# 108.58s: Wipe into Act 5
add_clip(sfx_stem, sfx_wipe, 108.58, gain=0.38)
add_clip(sfx_stem, synth_act_chime(1046.5, 1568.0, amp=0.10), 108.85)

# Act 5 ascent roar & aerobraking plasma wind
add_clip(sfx_stem, sfx_roar, 113.4, gain=0.22, fade_in=0.25, fade_out=0.6, max_dur=3.6)
add_clip(sfx_stem, sfx_wind, 128.5, gain=0.18, fade_in=0.3, fade_out=0.7, max_dur=3.2)

# 142.44s: Act 6 transition chime
add_clip(sfx_stem, sfx_wipe, 142.25, gain=0.32)
add_clip(sfx_stem, synth_act_chime(1046.5, 1568.0, amp=0.11), 142.50)

# Act 6 rising heavy telemetry pings on all 6 stat cards
stat_times = [c["start_s"] for c in tl["cues"] if c.get("type") == "stat_card"]
print("Stat card ping times:", stat_times)
for idx, t0 in enumerate(stat_times):
    add_clip(sfx_stem, synth_stat_ping(idx, amp=0.26), t0)

# 159.70s: Deep resonant bass synth hit on end card closer!
add_clip(sfx_stem, synth_deep_closer_hit(dur_s=6.5, f_root=55.0, amp=0.46), 159.70)
# 164.29s: Final low resonant hit + tail on "GET HOME."
add_clip(sfx_stem, synth_deep_closer_hit(dur_s=6.8, f_root=49.0, amp=0.38), 164.29)

write_wav_stereo(os.path.join(STEMS_DIR, "sfx_stem.wav"), sfx_stem)
print("Wrote sfx_stem.wav")

# ============================================================
# 4. MIX STEMS + TWO-PASS LOUDNORM (-14.0 LUFS, TP -1.2 dBFS)
# ============================================================
raw_mix = voices_stem * 0.95 + music_stem + sfx_stem
raw_mix_path = os.path.join(STEMS_DIR, "_raw_mix.wav")
write_wav_stereo(raw_mix_path, raw_mix)

# Pass 1: measure
p1 = subprocess.run(
    [
        "ffmpeg", "-hide_banner", "-i", raw_mix_path,
        "-af", "loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json",
        "-f", "null", "-"
    ],
    capture_output=True, text=True, check=True
)
stderr = p1.stderr
j = json.loads(stderr[stderr.rindex("{"):stderr.rindex("}") + 1])
print(f"Loudnorm pass 1: I={j['input_i']} LUFS, TP={j['input_tp']} dBTP, LRA={j['input_lra']}")

# Pass 2: linear loudnorm + gentle limiter at -1.2 dBFS (0.871)
af = (
    f"loudnorm=I=-14:TP=-1.2:LRA=11"
    f":measured_I={j['input_i']}:measured_TP={j['input_tp']}"
    f":measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}"
    f":offset={j['target_offset']}:linear=true,"
    f"alimiter=limit=0.87:attack=2:release=60:level=false,"
    f"aresample={SR}"
)
subprocess.run(
    [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", raw_mix_path, "-af", af,
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", MASTER_PATH
    ],
    check=True
)
os.remove(raw_mix_path)

# Verify with ebur128
eb = subprocess.run(
    [
        "ffmpeg", "-hide_banner", "-i", MASTER_PATH,
        "-af", "ebur128=peak=true", "-f", "null", "-"
    ],
    capture_output=True, text=True, check=True
)
print("=== MASTER MIX EBUR128 ===")
for line in eb.stderr.splitlines():
    if any(k in line for k in ("Integrated loudness:", "I:", "LRA:", "True peak:", "Peak:")):
        print(line)
print("Done:", MASTER_PATH)
