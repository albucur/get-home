#!/usr/bin/env python3
"""Get Home v2 trailer - build all 31 final leveled voice WAVs + voices_manifest.json + timeline.json.
Run with /workspace/tts-venv/bin/python.

  KAY      Edge en-US-AvaMultilingualNeural    rate +0%  pitch -2Hz
  ENGINEER Edge en-US-AndrewMultilingualNeural rate +4%  pitch +2Hz
  NARRATOR Kokoro-82M am_michael               speed 1.0

Lines whose speaker AND tts_text are identical to v1 reuse the identical v1 final WAV
(/workspace/get-home/trailer-v1/audio/voices/<id>.wav). New/changed lines are generated fresh,
trimmed and leveled exactly as v1 (two-pass linear loudnorm to -16 LUFS, or gain + 4x oversampled
peak limiter for short peaky lines) -> 48 kHz mono PCM 24-bit WAV in audio/voices/<id>.wav.
Then builds audio/timeline.json: the approved v2 estimate spacing (script/timeline_estimate_v2.json)
re-timed with the real measured WAV durations, snapped to 30 fps frames.
"""
import asyncio, json, os, re, shutil, subprocess, sys, math
sys.path.insert(0, '/workspace/get-home/trailer-v1/audio')
import importlib.util
spec = importlib.util.spec_from_file_location('bv1', '/workspace/get-home/trailer-v1/audio/build_voices.py')
bv1 = importlib.util.module_from_spec(spec); spec.loader.exec_module(bv1)
import edge_tts, soundfile as sf
from kokoro_onnx import Kokoro

V2 = '/workspace/get-home/trailer-v2'
V1 = '/workspace/get-home/trailer-v1'
VDIR = f'{V2}/audio/voices'
RAW = f'{VDIR}/_raw'
os.makedirs(RAW, exist_ok=True)
bv1.RAW = RAW
bv1.VDIR = VDIR
VOICES = bv1.VOICES
FPS = 30

lines = json.load(open(f'{V2}/script/lines.json'))['lines']
v1lines = {l['id']: l for l in json.load(open(f'{V1}/script/lines.json'))['lines']}
v1man = json.load(open(f'{V1}/audio/voices_manifest.json'))['clips']

async def main():
    reuse_ids, gen_lines = [], []
    for l in lines:
        o = v1lines.get(l['id'])
        if o and o['tts_text'] == l['tts_text'] and o['speaker'] == l['speaker']:
            reuse_ids.append(l['id'])
        else:
            gen_lines.append(l)
    print('reuse v1:', reuse_ids)
    print('generate:', [l['id'] for l in gen_lines])
    srcs, attempts = {}, {}
    for lid in reuse_ids:
        shutil.copy2(f'{V1}/audio/voices/{lid}.wav', f'{VDIR}/{lid}.wav')
        raw_src = v1man[lid]['raw']
        if os.path.exists(raw_src):
            dst = f"{RAW}/{os.path.basename(raw_src)}"; shutil.copy2(raw_src, dst); srcs[lid] = dst
        else:
            srcs[lid] = f'{V1}/audio/voices/{lid}.wav'
    todo = [l for l in gen_lines if not ('--reuse-raw' in sys.argv and any(os.path.exists(f"{RAW}/{l['id']}{e}") for e in ('.mp3', '.wav')))]
    sem = asyncio.Semaphore(6)
    edge_lines = [l for l in todo if l['speaker'] != 'NARRATOR']
    for lid, out, att in await asyncio.gather(*[bv1.gen_edge(l, sem) for l in edge_lines]):
        srcs[lid] = out; attempts[lid] = att
    kok = [l for l in todo if l['speaker'] == 'NARRATOR']
    if kok:
        k = Kokoro('/workspace/tts-models/kokoro-v1.0.onnx', '/workspace/tts-models/voices-v1.0.bin')
        for lid, (out, att) in bv1.gen_kokoro(kok, k).items():
            srcs[lid] = out; attempts[lid] = att
    for l in gen_lines:
        lid = l['id']
        if lid not in srcs:
            srcs[lid] = next(f"{RAW}/{lid}{e}" for e in ('.mp3', '.wav') if os.path.exists(f"{RAW}/{lid}{e}"))
            attempts[lid] = 1
        bv1.process(lid, srcs[lid])

    manifest = {'project': 'Get Home v2 trailer', 'target_lufs': -16.0, 'format': '48 kHz mono PCM 24-bit WAV',
                'voices': VOICES, 'clips': {}}
    durs = {}
    for l in lines:
        lid = l['id']
        out = f'{VDIR}/{lid}.wav'
        dur, I, tp, fmt = bv1.measure(out)
        durs[lid] = dur
        manifest['clips'][lid] = dict(file=f'audio/voices/{lid}.wav', speaker=l['speaker'], voice=VOICES[l['speaker']]['voice'],
                                      tts_text=l['tts_text'], caption=l['caption_text'],
                                      source=('reused identical v1 final WAV' if lid in reuse_ids else 'generated for v2 (same locked voice)'),
                                      raw=srcs.get(lid), dur_s=dur, lufs_i=I, true_peak_dbfs=tp, stream=fmt)
        print(f"{lid:6s} {l['speaker']:8s} {dur:6.3f}s {I:6.1f} LUFS TP {tp} {fmt} {'v1' if lid in reuse_ids else 'NEW'}", flush=True)
    lu = [c['lufs_i'] for c in manifest['clips'].values()]
    allt = ' '.join(l['tts_text'] + ' ' + l['caption_text'] for l in lines)
    manifest['checks'] = dict(physics_or_math_mentions=re.findall(r'\b(physics|math|maths)\b', allt, re.I),
                              spelled_numbers_in_captions=[l['id'] for l in lines if re.search(r'\b(one|two|three|forty|eighty|hundred|sixteen|twenty|thirty|five)\b', l['caption_text'], re.I)])
    manifest['summary'] = dict(count=len(manifest['clips']), reused_from_v1=len(reuse_ids), generated_for_v2=len(gen_lines),
                               lufs_min=min(lu), lufs_max=max(lu), total_speech_s=round(sum(durs.values()), 3))
    json.dump(manifest, open(f'{V2}/audio/voices_manifest.json', 'w'), indent=1, ensure_ascii=False)
    print('summary', manifest['summary'], manifest['checks'])
    tl = build_timeline(lines, durs)
    json.dump(tl, open(f'{V2}/audio/timeline.json', 'w'), indent=1, ensure_ascii=False)
    print('timeline total', tl['total_s'], tl['total_tc'], 'overlaps', tl['voice_overlaps'])
    for c in tl['cues']:
        if c['type'] == 'voice':
            print(f"  {c['id']:6s} {c['start_s']:7.2f} - {c['end_s']:7.2f}  {c['caption']}")

def snap(t):
    return round(round(t * FPS) / FPS, 4)

def tc(t):
    m = int(t // 60); s = t - 60 * m
    return f'{m}:{s:04.1f}'

def build_timeline(lines, durs):
    L = {l['id']: l for l in lines}
    est = json.load(open(f'{V2}/script/timeline_estimate_v2.json'))
    E = est['events'] if 'events' in est else est['cues']
    # estimated voice windows
    ev_voice = {e['id']: e for e in E if e['type'] == 'voice'}
    order = [l['id'] for l in lines]
    # anchors: events tied to a voice line keep their offset from that line's start; others keep offset from previous voice end
    new_start = {}
    cues = []
    # First lay voices sequentially preserving the estimated gaps (gap = next est start - prev est end), using real durations.
    prev_est_end = None
    t = None
    for i, lid in enumerate(order):
        e = ev_voice[lid]
        if i == 0:
            t = e['start_s']
        else:
            gap = e['start_s'] - prev_est_end
            t = prev_end + gap
        new_start[lid] = snap(t)
        prev_end = new_start[lid] + durs[lid]
        prev_est_end = e['end_s']
    # map estimated time -> new time piecewise: inside a voice, proportional; between voices, linear between anchors
    anchors = [(0.0, 0.0)]
    for lid in order:
        e = ev_voice[lid]
        anchors.append((e['start_s'], new_start[lid]))
        anchors.append((e['end_s'], new_start[lid] + durs[lid]))
    anchors.append((est['total_s'], None))
    def mapt(x):
        # linear interpolation between consecutive anchors; tail extrapolated with last gap shift
        pts = [(a, b) for a, b in anchors if b is not None]
        if x <= pts[0][0]:
            return x
        for (a0, b0), (a1, b1) in zip(pts, pts[1:]):
            if a0 <= x <= a1:
                if a1 == a0:
                    return b0
                return b0 + (x - a0) * (b1 - b0) / (a1 - a0)
        a0, b0 = pts[-1]
        return b0 + (x - a0)
    last_voice_end_est = ev_voice[order[-1]]['end_s']
    tail_shift = (new_start[order[-1]] + durs[order[-1]]) - last_voice_end_est
    total = snap(est['total_s'] + tail_shift)
    for e in E:
        if e['type'] == 'voice':
            lid = e['id']; l = L[lid]
            s = new_start[lid]
            cues.append(dict(type='voice', id=lid, speaker=l['speaker'], act=l['act'], start_s=round(s, 3),
                             end_s=round(s + durs[lid], 3), dur_s=durs[lid], file=f'audio/voices/{lid}.wav',
                             caption=l['caption_text'], hud_pill=l.get('hud_pill', ''), visual=l.get('visual_ref', ''),
                             sfx=l.get('sfx', '')))
        else:
            c = {k: v for k, v in e.items() if k not in ('start_tc', 'end_tc')}
            s0 = snap(mapt(e['start_s'])); s1 = snap(mapt(e['end_s']))
            if e['type'] == 'title_card':
                s0, s1 = 0.0, 5.0
            if e['type'] in ('closer_line', 'hold') and abs(e['end_s'] - est['total_s']) < 0.01:
                s1 = total
            if e['type'] == 'sfx' and e.get('sfx', '').startswith('layered'):
                s0, s1 = 5.0, 5.6
            c['start_s'] = round(s0, 3); c['end_s'] = round(s1, 3)
            cues.append(c)
    cues.sort(key=lambda c: (c['start_s'], 0 if c['type'] != 'voice' else 1))
    for c in cues:
        c['start_tc'] = tc(c['start_s']); c['end_tc'] = tc(c['end_s'])
    # overlaps
    vs = sorted([c for c in cues if c['type'] == 'voice'], key=lambda c: c['start_s'])
    overlaps = [(a['id'], b['id']) for a, b in zip(vs, vs[1:]) if b['start_s'] < a['end_s'] - 1e-6]
    acts = []
    for a in est['acts']:
        s0 = 0.0 if a['start_s'] == 0 else snap(mapt(a['start_s']))
        s1 = total if abs(a['end_s'] - est['total_s']) < 0.01 else snap(mapt(a['end_s']))
        acts.append(dict(act=a['act'], name=a['name'], start_s=round(s0, 3), end_s=round(s1, 3), start_tc=tc(s0), end_tc=tc(s1),
                         length_s=round(s1 - s0, 2)))
    return dict(project='Get Home v2 trailer', status='v2-B building blocks: voices final, timeline re-timed to real WAV durations; final composite NOT rendered',
                fps=FPS, resolution='2560x1440', total_s=round(total, 3), total_tc=tc(total), total_frames=int(round(total * FPS)),
                voice_count=len(vs), voice_overlaps=overlaps, acts=acts, cues=cues,
                timing_basis='script/timeline_estimate_v2.json spacing (approved v2 outline pacing) with measured final WAV durations; events between lines re-mapped proportionally; all times snapped to 30 fps',
                stems_note='audio/stems/{voices_stem,music_stem,sfx_stem}.wav + audio/master_mix.wav (-14 LUFS) built from this timeline')

if __name__ == '__main__':
    asyncio.run(main())
