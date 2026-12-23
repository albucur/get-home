#!/usr/bin/env python3
"""Get Home v2 trailer - upgraded rocket launch SFX, clean separate stems, -14 LUFS master (AUDIO ONLY; no video).
Run with python3 (numpy). Reads audio/timeline.json (31 voice cues) and audio/voices/*.wav.

Outputs (all 48 kHz):
  audio/sfx_rocket_launch_v2.wav          upgraded cinematic launch SFX (stereo)
  audio/stems/voices_stem.wav             31 leveled lines placed at timeline starts
  audio/stems/music_stem.wav              Build the Suit music loop, ducked under voices (swappable)
  audio/stems/sfx_stem.wav                launch SFX + alarms, UI clicks, cyan wipe whooshes, red glitch, pings, closer hit
  audio/master_mix.wav                    two-pass loudnorm to -14.0 LUFS, true peak <= -1.0 dBFS
  audio/mix_report_v2.json                loudness measurements
"""
import json, math, os, re, subprocess
import numpy as np

BASE = '/workspace/get-home/trailer-v2'
AUD = f'{BASE}/audio'
STEMS = f'{AUD}/stems'
MUSIC_PATH = '/workspace/get-home/trailer-v1/audio/music_stem_bts_loop.mp3'
SFX_APP = '/workspace/get-home/app/assets/audio/sfx'
SFX_V4 = '/workspace/get-home/app/handover/teaser/cut-v4/sfx'
SR = 48000
FPS = 30
os.makedirs(STEMS, exist_ok=True)
tl = json.load(open(f'{AUD}/timeline.json'))
TOTAL_S = int(round(tl['total_s'] * FPS)) / FPS
N = int(round(TOTAL_S * SR))
rng = np.random.default_rng(20261223)
print(f'timeline {TOTAL_S:.3f}s, {N} samples')

def decode_audio(path, channels=2):
    raw = subprocess.check_output(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', path, '-ar', str(SR), '-ac', str(channels), '-f', 'f32le', '-'])
    arr = np.frombuffer(raw, dtype=np.float32)
    return arr.copy() if channels == 1 else arr.reshape(-1, channels).copy()

def write_wav(path, arr, bits='pcm_s24le'):
    a = np.clip(arr, -0.999, 0.999).astype(np.float32)
    ch = 1 if a.ndim == 1 else a.shape[1]
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-',
                    '-ar', str(SR), '-ac', str(ch), '-c:a', bits, path], input=a.tobytes(), check=True)

def add_clip(buf, clip, start_s, gain=1.0, fade_in=0.0, fade_out=0.0, max_dur=None):
    if clip.ndim == 1:
        clip = np.stack([clip, clip], axis=1)
    if max_dur is not None:
        clip = clip[:int(max_dur * SR)]
    c = clip.astype(np.float32) * gain
    L = len(c)
    if fade_in > 0:
        fi = min(L, int(fade_in * SR)); c[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    if fade_out > 0:
        fo = min(L, int(fade_out * SR)); c[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    i0 = int(round(start_s * SR))
    if i0 >= len(buf) or i0 + L <= 0:
        return
    src0 = max(0, -i0); dst0 = max(0, i0)
    cnt = min(L - src0, len(buf) - dst0)
    if cnt > 0:
        buf[dst0:dst0 + cnt] += c[src0:src0 + cnt]

def load_sfx(name):
    for d in (SFX_V4, SFX_APP):
        p = os.path.join(d, name)
        if os.path.exists(p):
            return decode_audio(p, 2)
    raise FileNotFoundError(name)

def ebur(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True)
    I = float(re.findall(r'I:\s+(-?[-\d.]+) LUFS', r.stderr)[-1])
    tp = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r.stderr)[-1])
    return I, tp

def fft_filter(x, lo=None, hi=None, slope_db_oct=24):
    """Zero-phase FFT band filter with smooth slopes."""
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    g = np.ones_like(f)
    if lo:
        with np.errstate(divide='ignore'):
            r = np.where(f > 0, f / lo, 1e-9)
        g *= 1 / np.sqrt(1 + r ** (-2 * slope_db_oct / 6))
    if hi:
        r = f / hi
        g *= 1 / np.sqrt(1 + r ** (2 * slope_db_oct / 6))
    return np.fft.irfft(X * g, n)

def norm(x, peak=1.0):
    m = np.max(np.abs(x))
    return x * (peak / m) if m > 0 else x

# ============================================================ voices
voices_stem = np.zeros((N, 2), dtype=np.float32)
voice_intervals = []
vc = 0
for cue in tl['cues']:
    if cue.get('type') == 'voice':
        p = os.path.join(BASE, cue['file'])
        clip = decode_audio(p, 1)
        add_clip(voices_stem, clip, float(cue['start_s']), 1.0, 0.005, 0.008)
        voice_intervals.append((float(cue['start_s']), float(cue['start_s']) + len(clip) / SR, cue['id']))
        vc += 1
assert vc == 31, vc
write_wav(f'{STEMS}/voices_stem.wav', voices_stem, 'pcm_s16le')
print('voices placed', vc)

def vt(lid, which=0):
    for s0, s1, i in voice_intervals:
        if i == lid:
            return (s0, s1)[which]
    raise KeyError(lid)

def ev_time(kind, key=None, val=None):
    out = []
    for c in tl['cues']:
        if c['type'] == kind and (key is None or c.get(key) == val):
            out.append(c)
    return out

# ============================================================ music (v1 approach, re-timed)
mus_raw = decode_audio(MUSIC_PATH, 2)
xf = int(1.5 * SR)
mus_loop = np.zeros((N, 2), dtype=np.float32)
pos = 0; first = True
while pos < N:
    chunk = mus_raw
    if first:
        take = min(len(chunk), N - pos); mus_loop[pos:pos + take] = chunk[:take]; pos += take - xf; first = False
    else:
        rem = N - pos; take = min(len(chunk), rem)
        if take <= 0: break
        ov = min(xf, take)
        t_xf = np.linspace(0, 1, ov, dtype=np.float32)[:, None]
        mus_loop[pos:pos + ov] = mus_loop[pos:pos + ov] * np.cos(t_xf * math.pi / 2) + chunk[:ov] * np.sin(t_xf * math.pi / 2)
        if take > ov:
            mus_loop[pos + ov:pos + take] = chunk[ov:take]
        if pos + take >= N: break
        pos += take - xf

duck = 10 ** (-11 / 20)
CR = 200
NC = int(math.ceil(TOTAL_S * CR)) + 1
target = np.ones(NC, dtype=np.float32)
for s0, s1, _ in voice_intervals:
    target[max(0, int(round((s0 - 0.15) * CR))):min(NC, int(round((s1 + 0.12) * CR)))] = duck
# tension dips: Descent Log tease and stowaway reveal
dl = ev_time('tease', 'tease', 'crash_telemetry_glitch')[0]
sw = ev_time('tease', 'tease', 'stowaway')[0]
target[int(dl['start_s'] * CR):int((dl['start_s'] + 0.7) * CR)] = np.minimum(target[int(dl['start_s'] * CR):int((dl['start_s'] + 0.7) * CR)], 0.20)
# launch: let the rocket breathe - music eases back a little under the ascent
launch_t = vt('A5_E1')
target[int((launch_t - 0.3) * CR):int((launch_t + 6.0) * CR)] = np.minimum(target[int((launch_t - 0.3) * CR):int((launch_t + 6.0) * CR)], 0.55)
c_env = np.zeros(NC, dtype=np.float32); c_env[0] = target[0]
att = (1 - duck) / (0.15 * CR); rel = (1 - duck) / (0.35 * CR)
for k in range(1, NC):
    if target[k] < c_env[k - 1]:
        c_env[k] = max(target[k], c_env[k - 1] - att)
    else:
        c_env[k] = min(target[k], c_env[k - 1] + rel)
env = np.interp(np.linspace(0, TOTAL_S, N), np.linspace(0, TOTAL_S, NC), c_env).astype(np.float32)
fi0, fi1 = int(5.2 * SR), int(6.1 * SR)
env[:fi0] = 0; env[fi0:fi1] *= np.linspace(0, 1, fi1 - fi0, dtype=np.float32)
hit_t = [c for c in tl['cues'] if c['type'] == 'sfx' and 'synth hit' in c.get('sfx', '')][0]['start_s']
fo0, fo1 = int((hit_t - 0.75) * SR), int((hit_t - 0.05) * SR)
env[fo0:fo1] *= np.linspace(1, 0, fo1 - fo0, dtype=np.float32); env[fo1:] = 0
music_stem = mus_loop * (0.48 * env[:, None])
write_wav(f'{STEMS}/music_stem.wav', music_stem, 'pcm_s16le')
print('music stem written; closer hit at', hit_t)

# ============================================================ upgraded rocket launch SFX
def rocket_launch(dur_s=10.5, t_ign=0.9):
    """Cinematic launch: ignition transient + 35-85 Hz sub rumble + mid thrust roar + 1.5-6 kHz crackle.
    t_ign = ignition moment within the clip (build-up rumble before it)."""
    n = int(dur_s * SR)
    t = np.arange(n) / SR
    ti = t - t_ign
    # envelope: low pre-ignition rumble, sharp ignition swell, full thrust plateau, slow tail
    pre = np.clip((t - 0.0) / max(t_ign, 1e-3), 0, 1) ** 2 * 0.22
    ign = np.where(ti >= 0, 1 - np.exp(-np.maximum(ti, 0) / 0.28), 0)
    tail = np.clip((dur_s - t) / 2.6, 0, 1) ** 1.5
    env_main = np.maximum(pre, ign) * tail
    chans = []
    for ch in range(2):
        w = rng.standard_normal(n)
        # sub rumble 35-85 Hz (plus a touch of 30 Hz body)
        sub = fft_filter(w, 32, 88, 36)
        sub = norm(sub) * (0.95 + 0.12 * np.sin(2 * np.pi * 6.5 * t + ch))
        sub += 0.35 * np.sin(2 * np.pi * 41.0 * t + 0.3 * ch) * (0.8 + 0.2 * np.sin(2 * np.pi * 3.1 * t))
        # low-mid body 80-300 Hz
        body = norm(fft_filter(rng.standard_normal(n), 80, 320, 24))
        # mid thrust roar 250-1800 Hz, slowly modulated
        roar = norm(fft_filter(rng.standard_normal(n), 220, 1900, 18))
        roar *= 0.85 + 0.15 * np.sin(2 * np.pi * 11.0 * t + 1.7 * ch + 0.4 * np.sin(2 * np.pi * 2.3 * t))
        # supersonic crackle 1.5-6 kHz: sparse sharp impulses exciting the band, denser at full thrust
        dens = np.clip(env_main, 0, 1)
        imp = (rng.random(n) < (0.0009 + 0.0045 * dens)).astype(np.float64) * rng.standard_normal(n) * 3.0
        crack = norm(fft_filter(imp, 1500, 6000, 24))
        # ignition transient: crisp crack (broadband burst, 5 ms) + low thump
        crackt = np.exp(-np.maximum(ti, 0) / 0.012) * (ti >= 0) * fft_filter(rng.standard_normal(n), 700, 9000, 12)
        crackt = norm(crackt)
        f_th = 70 * np.exp(-np.maximum(ti, 0) * 7) + 36
        thump = np.sin(2 * np.pi * np.cumsum(f_th) / SR) * np.exp(-np.maximum(ti, 0) / 0.35) * (ti >= 0)
        y = (0.95 * sub + 0.55 * body + 0.62 * roar) * env_main + 0.30 * crack * dens ** 1.3 * tail \
            + 0.55 * crackt + 0.7 * thump
        chans.append(y)
    st = np.stack(chans, axis=1)
    st = norm(st, 0.89)
    fo = int(0.05 * SR)
    st[:fo] *= np.linspace(0, 1, fo)[:, None]
    return st.astype(np.float32)

launch_sfx = rocket_launch()
write_wav(f'{AUD}/sfx_rocket_launch_v2.wav', launch_sfx, 'pcm_s24le')
print('rocket launch sfx written')

# ============================================================ sfx stem
sfx = np.zeros((N, 2), dtype=np.float32)

def synth_hum(dur_s, amp=0.065):
    n = int(dur_s * SR); tt = np.arange(n) / SR
    w = (np.sin(2 * np.pi * 68 * tt) * 0.7 + np.sin(2 * np.pi * 136 * tt) * 0.25 + np.sin(2 * np.pi * 204 * tt) * 0.08) * amp
    return (w * np.clip(tt / 0.35, 0, 1) * np.clip((dur_s - tt) / 0.9, 0, 1)).astype(np.float32)

def synth_act_chime(f1=880.0, f2=1318.5, amp=0.11):
    n = int(1.6 * SR); tt = np.arange(n) / SR
    w1 = (np.sin(2 * np.pi * f1 * tt) + 0.25 * np.sin(2 * np.pi * 2 * f1 * tt)) * np.exp(-tt / 0.42) * np.clip(tt / 0.005, 0, 1)
    tt2 = np.maximum(0, tt - 0.10); m2 = (tt >= 0.10)
    w2 = m2 * (np.sin(2 * np.pi * f2 * tt2) + 0.20 * np.sin(2 * np.pi * 2 * f2 * tt2)) * np.exp(-tt2 / 0.48) * np.clip(tt2 / 0.005, 0, 1)
    return ((w1 + 0.8 * w2) * amp).astype(np.float32)

def synth_stat_ping(idx, amp=0.22):
    n = int(0.85 * SR); tt = np.arange(n) / SR
    fq = [587.33, 659.25, 739.99, 880.00, 987.77, 1174.66][min(idx, 5)]
    ping = (np.sin(2 * np.pi * fq * tt) + 0.40 * np.sin(2 * np.pi * 1.5 * fq * tt) + 0.18 * np.sin(2 * np.pi * 2.0 * fq * tt)) * np.exp(-tt / 0.18) * np.clip(tt / 0.003, 0, 1)
    sub_f = 95.0 * np.exp(-tt * 6.0) + 48.0
    thump = np.sin(2 * np.pi * np.cumsum(sub_f) / SR) * np.exp(-tt / 0.14) * np.clip(tt / 0.004, 0, 1) * 0.75
    return ((ping * 0.65 + thump * 0.75) * amp).astype(np.float32)

def synth_deep_closer_hit(dur_s=7.5, f_root=55.0, amp=0.46):
    n = int(dur_s * SR); tt = np.arange(n) / SR
    f_inst = f_root * (1.0 + 0.35 * np.exp(-tt / 0.035))
    ph = 2 * np.pi * np.cumsum(f_inst) / SR
    sub = np.sin(ph) * np.exp(-tt / 2.6); oct1 = np.sin(2 * ph) * 0.45 * np.exp(-tt / 1.9)
    fifth = np.sin(3 * ph) * 0.22 * np.exp(-tt / 1.3); shimmer = np.sin(2 * np.pi * (f_root * 4.0) * tt) * 0.10 * np.exp(-tt / 0.9)
    ph_r = 2 * np.pi * np.cumsum(f_inst * 1.003) / SR
    sub_r = np.sin(ph_r) * np.exp(-tt / 2.6); oct1_r = np.sin(2 * ph_r) * 0.45 * np.exp(-tt / 1.9)
    a = np.clip(tt / 0.012, 0, 1) * np.clip((dur_s - tt) / 1.2, 0, 1) * amp
    return np.stack([(sub + oct1 + fifth + shimmer) * a, (sub_r + oct1_r + fifth + shimmer) * a], axis=1).astype(np.float32)

def synth_foil_whoosh(dur_s=1.1):
    """Thermal foil blown back: airy whoosh with a crinkly flutter."""
    n = int(dur_s * SR); tt = np.arange(n) / SR
    w = fft_filter(rng.standard_normal(n), 900, 7000, 18)
    flut = 0.6 + 0.4 * np.sign(np.sin(2 * np.pi * (18 + 25 * tt) * tt))
    e = np.sin(np.pi * np.clip(tt / dur_s, 0, 1)) ** 1.5
    y = norm(w * flut * e)
    return np.stack([y, np.roll(y, 60)], axis=1).astype(np.float32)

S = {k: load_sfx(v) for k, v in dict(bang='bang.wav', alert='alert.wav', alarm='alarm.mp3', boot='boot.mp3', chime='chime.mp3',
     glitch='glitch.mp3', static='static.mp3', thud='thud.mp3', wipe='wipe.mp3', medbeep='medbeep.mp3', carrier='carrier.mp3',
     hiss='hiss.mp3', roar='roar.mp3', wind='wind.mp3', tap='tap.mp3', relay='relay.mp3', snap='snap.mp3', servo='servo.mp3',
     gear='gear.mp3', bubble='bubble.mp3', clang='clang.mp3', crackle='crackle.mp3').items()}

placed = []
def put(name, clip, t0, **kw):
    add_clip(sfx, clip, t0, **kw); placed.append((round(t0, 2), name))

# Frame 0 hum + crash
put('hum', synth_hum(4.7, 0.075), 0.0)
put('bang', S['bang'], 4.98, gain=0.72, fade_out=0.25)
put('thud', S['thud'], 5.00, gain=0.45)
put('hiss tail', S['hiss'], 5.15, gain=0.14, fade_in=0.05, fade_out=0.5, max_dur=1.4)
put('boot', S['boot'], vt('A1_K1') + 0.04, gain=0.30)
put('glitch', S['glitch'], vt('A1_K1') + 0.29, gain=0.14, max_dur=0.35)
put('medbeep', S['medbeep'], vt('A1_E1') + 0.25, gain=0.22)
put('carrier', S['carrier'], vt('A1_K2') + 0.42, gain=0.16, fade_out=0.2, max_dur=0.7)
wipes = ev_time('wipe')
w1 = wipes[0]['start_s']
put('wipe act2', S['wipe'], w1, gain=0.36); put('chime', synth_act_chime(880, 1318.5, 0.09), w1 + 0.24)
# Act 2 history wind, anomaly static under A2_N3, held Descent Log glitch
put('wind', S['wind'], vt('A2_N1') - 0.3, gain=0.10, fade_in=0.6, fade_out=0.8, max_dur=8.0)
put('anomaly static', S['static'], vt('A2_N3') + 0.2, gain=0.10, fade_in=0.8, fade_out=0.8, max_dur=vt('A2_N3', 1) - vt('A2_N3'))
put('descent log glitch', S['glitch'], dl['start_s'], gain=0.45, max_dur=0.9, fade_out=0.2)
put('descent log static', S['static'], dl['start_s'] + 0.04, gain=0.26, fade_out=0.6, max_dur=2.2)
put('descent log flicker', S['glitch'], dl['start_s'] + 1.6, gain=0.18, max_dur=0.35)
put('dial tap', S['tap'], vt('A2_K1') + 1.6, gain=0.22)
# stowaway: foil blown back + muffled thump + alert blip, under KAY's question
put('foil whoosh', synth_foil_whoosh(1.1), sw['start_s'], gain=0.30)
put('foil crackle', S['crackle'], sw['start_s'] + 0.05, gain=0.16, fade_out=0.3, max_dur=0.9)
put('stowaway thump', S['thud'], sw['start_s'] + 0.75, gain=0.55)
put('stowaway alert', S['alert'], sw['start_s'] + 0.95, gain=0.22, fade_out=0.12, max_dur=0.75)
w2 = wipes[1]['start_s']
put('wipe act3', S['wipe'], w2, gain=0.38); put('chime', synth_act_chime(987.8, 1480, 0.09), w2 + 0.25)
# Act 3 shots/captures: wipe + relay at each cut, toy accents
cuts = [c['start_s'] for c in tl['cues'] if c['type'] in ('shots', 'capture', 'human_beat') and c['start_s'] > w2 and c['start_s'] < vt('A3_N5')]
for t_cut in cuts[1:]:
    put('wipe cut', S['wipe'], t_cut, gain=0.20); put('relay', S['relay'], t_cut + 0.08, gain=0.22)
cap_parts = [c for c in tl['cues'] if c['type'] == 'capture' and 'parts' in c.get('clip', '')][0]
for dt in (2.6, 4.6, 6.6):
    put('parts pick tap', S['tap'], cap_parts['start_s'] + dt, gain=0.26)
    put('parts pick relay', S['relay'], cap_parts['start_s'] + dt + 0.05, gain=0.14)
put('winch gear', S['gear'], cuts[2] + 0.6 if len(cuts) > 2 else vt('A3_E1'), gain=0.14, max_dur=1.6, fade_out=0.4)
put('engine roar', S['roar'], vt('A3_K1') + 0.3, gain=0.14, fade_in=0.2, fade_out=0.4, max_dur=2.4)
cap_bal = [c for c in tl['cues'] if c['type'] == 'capture' and 'balance' in c.get('clip', '')][0]
for dt in (2.1, 2.8, 3.5, 5.2):
    put('coefficient tick', S['tap'], cap_bal['start_s'] + dt, gain=0.24)
put('balanced ok', S['chime'], cap_bal['start_s'] + 5.5, gain=0.12)
put('swiss snap', S['snap'], vt('A3_N2', 1) - 1.0, gain=0.24)
# multidisciplinary beat -> glitch on "off the rails", crimson bulkhead alarm
put('off rails glitch', S['glitch'], vt('A3_N5', 1) - 1.6, gain=0.32, max_dur=0.5)
bh = ev_time('tease', 'tease', 'trust_the_ai_bulkhead')[0]
put('bulkhead alarm', S['alarm'], bh['start_s'] + 0.03, gain=0.28, fade_in=0.04, fade_out=0.25, max_dur=1.1)
put('bulkhead glitch', S['glitch'], vt('A3_K2') + 2.2, gain=0.30, max_dur=0.42)
put('act4 chime', S['chime'], vt('A4_E1') - 0.9, gain=0.26)
put('drawer tick', S['tap'], vt('A4_N1') + 2.4, gain=0.18)
put('drawer tick', S['tap'], vt('A4_N1') + 3.6, gain=0.18)
w5 = wipes[2]['start_s']
put('wipe act5', S['wipe'], w5, gain=0.38); put('chime', synth_act_chime(1046.5, 1568, 0.10), w5 + 0.27)
# UPGRADED LAUNCH: ignition lands just before "Go for throttle up." ends, roar swells through the Mars ascent
put('ROCKET LAUNCH v2', launch_sfx, launch_t - 0.9, gain=0.62)
put('docking clang', S['clang'], vt('A5_K1', 1) + 0.5, gain=0.20)
put('docking hiss', S['hiss'], vt('A5_K1', 1) + 0.7, gain=0.12, fade_out=0.4, max_dur=1.2)
put('plasma wind', S['wind'], vt('A5_N2') + 2.6, gain=0.18, fade_in=0.3, fade_out=0.7, max_dur=3.2)
put('blue marble swell chime', synth_act_chime(1046.5, 1568, 0.08), vt('A5_E2') - 0.6)
for idx, c in enumerate(ev_time('stat_card')):
    put(f"stat ping {c['card']}", synth_stat_ping(idx, 0.26), c['start_s'])
w6 = [w for w in wipes if 'finale' in w.get('into', '')]
if w6:
    put('wipe finale', S['wipe'], w6[0]['start_s'], gain=0.30)
put('closer hit', synth_deep_closer_hit(min(7.5, TOTAL_S - hit_t), 55.0, 0.46), hit_t)
write_wav(f'{STEMS}/sfx_stem.wav', sfx, 'pcm_s16le')
print('sfx placed:'); [print('  ', p) for p in sorted(placed)]

# ============================================================ master: two-pass loudnorm -14 LUFS
raw_mix = voices_stem * 0.95 + music_stem + sfx
raw_path = f'{STEMS}/_raw_mix.wav'
write_wav(raw_path, raw_mix, 'pcm_f32le')
p1 = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw_path, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True, check=True)
j = json.loads(p1.stderr[p1.stderr.rindex('{'):p1.stderr.rindex('}') + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
      f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample={SR}")
MASTER = f'{AUD}/master_mix.wav'
MASTER_BITS = 'pcm_s16le'  # 16-bit keeps the 3:09 stereo master under 49 MB for GitHub
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', raw_path, '-af', af, '-ar', str(SR), '-ac', '2', '-c:a', MASTER_BITS, MASTER], check=True)
I, tp = ebur(MASTER)
# trim gain if integrated is off by > 0.3 (linear mode can miss when limiter would engage)
if abs(I + 14.0) > 0.3 or tp > -1.0:
    g = -14.0 - I
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', MASTER, '-af',
                    f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=disabled:asc=1,aresample={SR}',
                    '-ar', str(SR), '-ac', '2', '-c:a', MASTER_BITS, MASTER + '.tmp.wav'], check=True)
    os.replace(MASTER + '.tmp.wav', MASTER)
    I, tp = ebur(MASTER)
if 0.04 < abs(I + 14.0) <= 0.3 and tp + (-14.0 - I) <= -1.05:
    g = -14.0 - I
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', MASTER, '-af', f'volume={g:.2f}dB', '-c:a', MASTER_BITS, MASTER + '.tmp.wav'], check=True)
    os.replace(MASTER + '.tmp.wav', MASTER)
    I, tp = ebur(MASTER)
os.remove(raw_path)
rep = {'master': dict(path='audio/master_mix.wav', integrated_lufs=I, true_peak_dbfs=tp), 'pass1_raw_mix': j, 'stems': {}}
for nm in ('voices_stem', 'music_stem', 'sfx_stem'):
    i2, t2 = ebur(f'{STEMS}/{nm}.wav')
    rep['stems'][nm] = dict(integrated_lufs=i2, true_peak_dbfs=t2)
i3, t3 = ebur(f'{AUD}/sfx_rocket_launch_v2.wav')
rep['sfx_rocket_launch_v2'] = dict(integrated_lufs=i3, true_peak_dbfs=t3)
rep['sfx_events'] = sorted(placed)
json.dump(rep, open(f'{AUD}/mix_report_v2.json', 'w'), indent=1)
print(json.dumps({k: v for k, v in rep.items() if k != 'sfx_events'}, indent=1))
