#!/usr/bin/env python3
"""Milestone 2 · Script 2: batch generate & level all 27 voice stems + build audio/timeline.json.
Run with /workspace/tts-venv/bin/python (edge-tts + kokoro-onnx installed there).

  KAY      Edge en-US-AvaMultilingualNeural    rate +0%  pitch -2Hz
  ENGINEER Edge en-US-AndrewMultilingualNeural rate +4%  pitch +2Hz
  NARRATOR Kokoro-82M am_michael               speed 1.0

Each clip: gentle silence trim (start & end, with padding so consonants/plosives survive)
-> two-pass ffmpeg loudnorm to -16 LUFS -> 48 kHz mono PCM WAV in audio/voices/<id>.wav.
Then measures dur_s (ffprobe) and integrated LUFS (ebur128) -> audio/voices_manifest.json,
and lays out audio/timeline.json (voice cues, acts, title hold, wipes, teases, stat cards, closer).
Raw TTS files are kept in audio/voices/_raw/ (clean stems for any later re-mix).
"""
import asyncio, json, os, re, subprocess, sys
import edge_tts
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = '/workspace/get-home/trailer-v1'
LINES = f'{ROOT}/script/lines.json'
VDIR = f'{ROOT}/audio/voices'
RAW = f'{VDIR}/_raw'
MODELS = '/workspace/tts-models'
VOICES = {
    'KAY':      dict(engine='edge', voice='en-US-AvaMultilingualNeural', rate='+0%', pitch='-2Hz'),
    'ENGINEER': dict(engine='edge', voice='en-US-AndrewMultilingualNeural', rate='+4%', pitch='+2Hz'),
    'NARRATOR': dict(engine='kokoro', voice='am_michael', speed=1.0),
}
EDGE_PARALLEL = 6
RETRIES = 3
MIN_BYTES = 1024
TARGET_LUFS = -16.0

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(' '.join(cmd) + '\n' + r.stderr[-2000:])
    return r

async def gen_edge(line, sem):
    v = VOICES[line['speaker']]
    out = f"{RAW}/{line['id']}.mp3"
    async with sem:
        for attempt in range(1, RETRIES + 1):
            try:
                c = edge_tts.Communicate(line['tts_text'], v['voice'], rate=v['rate'], pitch=v['pitch'])
                await c.save(out)
                if os.path.getsize(out) >= MIN_BYTES:
                    return line['id'], out, attempt
                print(f"  {line['id']}: {os.path.getsize(out)} bytes (<1 KB), retry {attempt}", flush=True)
            except Exception as e:
                print(f"  {line['id']}: edge error {e!r}, retry {attempt}", flush=True)
            await asyncio.sleep(1.5 * attempt)
    raise RuntimeError(f"{line['id']}: edge-tts failed after {RETRIES} tries")

def gen_kokoro(lines, k):
    res = {}
    for line in lines:
        out = f"{RAW}/{line['id']}.wav"
        for attempt in range(1, RETRIES + 1):
            samples, sr = k.create(line['tts_text'], voice='am_michael', speed=1.0, lang='en-us')
            sf.write(out, samples, sr)
            if os.path.getsize(out) >= MIN_BYTES and len(samples) > sr * 0.2:
                res[line['id']] = (out, attempt); break
            print(f"  {line['id']}: kokoro short/small output, retry {attempt}", flush=True)
        else:
            raise RuntimeError(f"{line['id']}: kokoro failed")
    return res

# ---- trim + two-pass loudnorm -------------------------------------------------------------
TRIM = ('silenceremove=start_periods=1:start_duration=0.01:start_threshold=-55dB:start_silence=0.04:detection=rms,'
        'areverse,'
        'silenceremove=start_periods=1:start_duration=0.01:start_threshold=-55dB:start_silence=0.12:detection=rms,'
        'areverse')

def loudnorm_json(stderr):
    m = re.findall(r'\{[^{}]*"input_i"[^{}]*\}', stderr, re.S)
    if not m:
        raise RuntimeError('no loudnorm json: ' + stderr[-800:])
    return json.loads(m[-1])

def ebur(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True)
    I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr)[-1])
    tp = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r.stderr)[-1])
    return I, tp

def process(lid, src):
    """Trim silence, then level to -16 LUFS.
    Pass A: two-pass linear loudnorm (TP ceiling -1.5 dBTP).
    If linear loudnorm cannot reach -16 LUFS without breaking the peak ceiling (short, peaky lines),
    Pass B: iterative static gain + transparent 4x-oversampled peak limiter (ceiling ~-1.9 dBTP)."""
    trimmed = f'{RAW}/{lid}_trim.wav'
    run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', TRIM, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_f32le', trimmed])
    p1 = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', trimmed, '-af',
                         f'loudnorm=I={TARGET_LUFS}:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
                        capture_output=True, text=True)
    m = loudnorm_json(p1.stderr)
    out = f'{VDIR}/{lid}.wav'
    ln = (f"loudnorm=I={TARGET_LUFS}:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    run(['ffmpeg', '-y', '-v', 'error', '-i', trimmed, '-af', ln + ',aresample=48000', '-ar', '48000', '-ac', '1',
         '-c:a', 'pcm_s24le', out])
    I, _ = ebur(out)
    method = 'two-pass linear loudnorm'
    if abs(I - TARGET_LUFS) > 0.5:
        I0, _ = ebur(trimmed)
        g = TARGET_LUFS - I0
        for _ in range(8):
            run(['ffmpeg', '-y', '-v', 'error', '-i', trimmed, '-af',
                 f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.80:attack=3:release=60:level=disabled:asc=1,'
                 'aresample=48000', '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s24le', out])
            I, _ = ebur(out)
            if abs(I - TARGET_LUFS) <= 0.3:
                break
            g += TARGET_LUFS - I
        method = f'gain {g:+.2f} dB + 4x oversampled peak limiter (linear loudnorm peak-limited)'
    return out, method

def measure(path):
    dur = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path]).stdout)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True)
    I = re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr)[-1]
    TP = re.findall(r'Peak:\s+(-?[\d.inf]+) dBFS', r.stderr)
    sr = run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate,channels,codec_name',
              '-of', 'csv=p=0', path]).stdout.strip()
    return round(dur, 3), float(I), (TP[-1] if TP else None), sr

# ---- timeline -------------------------------------------------------------------------------
def tc(t):
    m = int(t // 60); s = t - 60 * m
    return f'{m}:{s:04.1f}'

def build_timeline(lines, durs):
    L = {l['id']: l for l in lines}
    cues = []
    def say(lid, start):
        l = L[lid]; end = start + durs[lid]
        cues.append(dict(type='voice', id=lid, speaker=l['speaker'], act=l['act'], start_s=round(start, 2),
                         end_s=round(end, 2), dur_s=durs[lid], file=f'{VDIR}/{lid}.wav',
                         caption=l['caption_text'], hud_pill=l.get('hud_pill', ''), visual=l.get('visual_ref', ''),
                         sfx=l.get('sfx', '')))
        return end
    def ev(kind, start, end, **kw):
        cues.append(dict(type=kind, start_s=round(start, 2), end_s=round(end, 2), **kw))

    GAP = 0.30
    # Act 1
    ev('title_card', 0.0, 5.0, hold_s=[0.0, 4.3], fade_s=[4.3, 5.0], frame='frames/frame0_title_card.png',
       note='Frame 0 = title card (iPad/Messages thumbnail); held 0.0-4.3 s, fades 4.3-5.0 s')
    ev('sfx', 5.0, 5.6, sfx='layered crash bang + metal groan + debris tail', visual='hard cut to black')
    t = 5.3
    e = say('A1_N1', t)
    e = say('A1_K1', e + 0.35)
    e = say('A1_E1', e + GAP)
    e = say('A1_K2', e + GAP)
    e = say('A1_E2', e + GAP)
    act1_end = e + 1.2
    ev('wipe', act1_end - 0.5, act1_end + 0.1, style='cyan glow-line wipe', into='Act 2')
    # Act 2
    a2 = act1_end
    e = say('A2_N1', a2 + 1.0)
    n2s = e + 0.4
    e = say('A2_N2', n2s)
    g0 = e + 0.25
    ev('tease', g0, g0 + 0.6, tease='crash_telemetry_glitch', hud='DESCENT LOG · -17m OFFSET',
       sfx='glitch + static burst, cut', note='0.6 s glitch, no dialogue, no explanation')
    e1s = g0 + 0.6 + 0.9
    e = say('A2_E1', e1s)
    e = say('A2_K1', e + GAP)
    s0 = e + 1.4   # comic beat of silence after KAY's dry line
    ev('tease', s0, s0 + 1.2, tease='stowaway', frame='frames/tease_stowaway.jpg',
       hud='LIFE SUPPORT LOAD: +1 UNACCOUNTED (amber flash 0.8 s)', sfx='one muffled thump from behind the hatch, hard cut',
       note='bootprint + ajar storage hatch; nothing names or shows who is behind it')
    a2_end = s0 + 1.2 + 1.8
    ev('hold', s0 + 1.2, a2_end, visual='quiet corridor hold')
    ev('wipe', a2_end - 0.5, a2_end + 0.1, style='cyan glow-line wipe', into='Act 3')
    # Act 3
    a3 = a2_end
    e = say('A3_N1', a3 + 1.0)
    ev('shots', a3, a3, clips=['toy_3b_storm', 'toy_5b_dish'], _end_marker='A3_E1')
    e = say('A3_E1', max(e + 0.6, a3 + 11.5))
    e = say('A3_K1', e + GAP)
    e = say('A3_N2', max(e + 0.6, a3 + 23.5))
    # fast re-hits of best toy moments until the bulkhead tease
    b0 = max(e + 9.0, a3 + 40.5)
    k2s = b0 + 0.9
    ev('tease', b0, k2s + durs['A3_K2'] + 0.6, tease='trust_the_ai_bulkhead', frame='frames/tease_kay_bulkhead.jpg',
       hud='BULKHEAD · SEALED (red)', sfx='low alarm pulse, glitch, hard cut', note='crimson bulkhead, slow push-in')
    e = say('A3_K2', k2s)
    a3_end = e + 0.9
    # Act 4
    a4 = a3_end
    e = say('A4_E1', a4 + 1.4)
    e = say('A4_K1', e + 0.5)
    e = say('A4_N1', e + 0.6)
    a4_end = e + 3.0
    ev('wipe', a4_end - 0.5, a4_end + 0.1, style='cyan glow-line wipe', into='Act 5')
    # Act 5
    a5 = a4_end
    e = say('A5_N1', a5 + 1.6)
    e = say('A5_E1', e + 0.6)
    e = say('A5_K1', e + 3.4)
    e = say('A5_N2', e + 4.2)
    e = say('A5_E2', e + 6.8)
    a5_end = e + 4.4
    # Act 6
    a6 = a5_end
    n1s = a6 + 1.0
    e = say('A6_N1', n1s)
    e2 = say('A6_N2', e + 0.4)
    e3 = say('A6_N3', e2 + 0.4)
    stat_defs = [('16 BUILDS · 5 LEGS', n1s + 0.2), ('4 INTERLUDES', n1s + 2.2),
                 ('20 LIVE BLUEPRINTS', e + 0.4 + 0.2), ('37 CODE LAWS', e + 0.4 + 2.1),
                 ('23 ORIGIN STORIES', e2 + 0.4 + 0.3), ('102 LOST MEMORIES', e2 + 0.4 + 4.0)]
    for i, (txt, st) in enumerate(stat_defs):
        ev('stat_card', st, st, card=txt, position='top right', sfx='heavy telemetry ping' if i < 2 else 'telemetry ping',
           backdrop='frames/finale_mars_to_earth.jpg')
    hit = e3 + 0.7
    ev('sfx', hit, hit + 0.3, sfx='music cuts to a deep resonant synth hit', visual='end card: night Mars base + NOSTOS patch')
    n4s = hit + 0.8
    e4 = say('A6_N4', n4s)
    ev('closer_line', n4s, n4s, line=1, text='Mars broke the ship.')
    ev('closer_line', n4s + 1.6, n4s + 1.6, line=2, text='Engineering brings them home.')
    n5s = e4 + 0.45
    e5 = say('A6_N5', n5s)
    ev('closer_line', n5s, n5s, line=3, text='GET HOME.', sfx='final low hit and tail')
    total = e5 + 6.3
    ev('hold', e5, total, visual='GET HOME. holds, slow fade to end', sfx='tail')

    acts = [dict(act=1, name='The Hook', start_s=0.0, end_s=round(a2, 2)),
            dict(act=2, name='True History & Stakes + First Mystery Teases', start_s=round(a2, 2), end_s=round(a3, 2)),
            dict(act=3, name='Rapid-Fire Live Toys', start_s=round(a3, 2), end_s=round(a4, 2)),
            dict(act=4, name='Slowdown: What if the math is too hard?', start_s=round(a4, 2), end_s=round(a5, 2)),
            dict(act=5, name='Escalation: Leg 5 to Earth', start_s=round(a5, 2), end_s=round(a6, 2)),
            dict(act=6, name='Finale, Stat Count & Closer', start_s=round(a6, 2), end_s=round(total, 2))]
    # fill open-ended shot/stat/closer ranges
    voice = {c['id']: c for c in cues if c['type'] == 'voice'}
    for c in cues:
        if c['type'] == 'shots':
            c['end_s'] = round(b0, 2); c.pop('_end_marker', None)
            c['note'] = 'live 2x captures; 1:16-equiv. fast re-hits of best toy moments follow A3_N2'
        if c['type'] == 'stat_card':
            c['end_s'] = round(hit, 2)
        if c['type'] == 'closer_line':
            c['end_s'] = round(total, 2)
    for a in acts:
        a['start_tc'] = tc(a['start_s']); a['end_tc'] = tc(a['end_s'])
    cues.sort(key=lambda c: (c['start_s'], 0 if c['type'] == 'voice' else 1))
    for c in cues:
        c['start_tc'] = tc(c['start_s'])
        if c.get('end_s') is not None:
            c['end_tc'] = tc(c['end_s'])
    # sanity: voices never overlap
    vs = sorted([c for c in cues if c['type'] == 'voice'], key=lambda c: c['start_s'])
    overlaps = [(a['id'], b['id']) for a, b in zip(vs, vs[1:]) if b['start_s'] < a['end_s'] - 1e-6]
    return dict(project='Get Home v1 Trailer', milestone='Milestone 2 · voice stems + timeline',
                fps=30, resolution='2560x1440', total_s=round(total, 2), total_tc=tc(total),
                under_3_min=total < 180.0, voice_count=len(vs), voice_overlaps=overlaps,
                title_card=dict(hold_s=[0.0, 4.3], fade_s=[4.3, 5.0]),
                acts=acts, cues=cues,
                stems_note='Keep music loop (audio/music_stem_bts_loop.mp3, placeholder), SFX and individual voice WAVs as separate stems; rebuild the mix from stems after any line change.')

async def main():
    os.makedirs(RAW, exist_ok=True)
    reuse = '--reuse' in sys.argv
    data = json.load(open(LINES))
    lines = data['lines']
    assert len(lines) == 27, len(lines)
    edge_lines = [l for l in lines if VOICES[l['speaker']]['engine'] == 'edge']
    kok_lines = [l for l in lines if VOICES[l['speaker']]['engine'] == 'kokoro']
    sem = asyncio.Semaphore(EDGE_PARALLEL)
    edge_res = [] if reuse else await asyncio.gather(*[gen_edge(l, sem) for l in edge_lines])
    srcs = {lid: p for lid, p, _ in edge_res}
    attempts = {lid: a for lid, _, a in edge_res}
    if reuse:
        prev = json.load(open(f'{ROOT}/audio/voices_manifest.json'))['clips']
        srcs = {lid: c['raw'] for lid, c in prev.items()}
        attempts = {lid: c['attempts'] for lid, c in prev.items()}
    k = None if reuse else Kokoro(f'{MODELS}/kokoro-v1.0.onnx', f'{MODELS}/voices-v1.0.bin')
    for lid, (p, a) in ({} if reuse else gen_kokoro(kok_lines, k)).items():
        srcs[lid] = p; attempts[lid] = a
    print(f'generated {len(srcs)} raw TTS clips', flush=True)

    manifest = {'target_lufs': TARGET_LUFS, 'format': '48 kHz mono PCM 24-bit WAV', 'voices': VOICES, 'clips': {}}
    durs = {}
    for l in lines:
        lid = l['id']
        out, method = process(lid, srcs[lid])
        dur, I, tp, fmt = measure(out)
        durs[lid] = dur
        manifest['clips'][lid] = dict(path=out, speaker=l['speaker'], voice=VOICES[l['speaker']]['voice'],
                                      tts_text=l['tts_text'], caption=l['caption_text'], raw=srcs[lid],
                                      raw_bytes=os.path.getsize(srcs[lid]), attempts=attempts[lid],
                                      level_method=method, dur_s=dur, draft_dur_s=l.get('dur_s'), lufs_i=I, true_peak_dbfs=tp, stream=fmt)
        print(f"{lid:6s} {l['speaker']:8s} {dur:6.2f}s  {I:6.1f} LUFS  TP {tp}  [{method}]", flush=True)
    lufs = [c['lufs_i'] for c in manifest['clips'].values()]
    manifest['summary'] = dict(count=len(manifest['clips']), lufs_min=min(lufs), lufs_max=max(lufs),
                               total_speech_s=round(sum(durs.values()), 2))
    json.dump(manifest, open(f'{ROOT}/audio/voices_manifest.json', 'w'), indent=1, ensure_ascii=False)
    tl = build_timeline(lines, durs)
    json.dump(tl, open(f'{ROOT}/audio/timeline.json', 'w'), indent=1, ensure_ascii=False)
    print('LUFS range', min(lufs), max(lufs), '| total', tl['total_s'], tl['total_tc'], '| overlaps', tl['voice_overlaps'])
    for a in tl['acts']:
        print(f"  Act {a['act']} {a['start_tc']} - {a['end_tc']}  {a['name']}")

if __name__ == '__main__':
    asyncio.run(main())
