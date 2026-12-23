#!/usr/bin/env python3
"""Milestone 2 · Script 1: batch convert & QA all 10 raw 2560x1440 Playwright captures.
Reads raw/last_run.json, detects where the 'TAP TO START' title screen has fully gone
(mean-luma drop from the light title screen ~59 to the dark app UI), trims there + a small
margin, transcodes to captures/<name>.mp4 (libx264 crf 14, 30 fps, yuv420p, no audio) with up
to 4 parallel ffmpeg workers, writes captures/manifest.json, and builds qa/m2_captures_sheet.jpg.
"""
import json, subprocess, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = '/workspace/get-home/trailer-v1'
CAP = f'{ROOT}/captures'
RUN = f'{CAP}/raw/last_run.json'
ORDER = ['toy_3b_storm', 'toy_5b_dish', 'toy_6a_winch', 'toy_8_rover', 'toy_10a_engine',
         'toy_11b_pump', 'toy_13a_pid', 'toy_hf_swiss', 'drawer_blueprints', 'toy_16c_aero']
MARGIN = 0.12   # s after the title screen is gone
WORKERS = 4

def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_frames',
                          '-show_entries', 'stream=width,height,r_frame_rate,nb_read_frames:format=duration',
                          '-of', 'json', path], capture_output=True, text=True, check=True).stdout
    j = json.loads(out); s = j['streams'][0]
    num, den = s['r_frame_rate'].split('/')
    return dict(width=s['width'], height=s['height'], fps=round(float(num) / float(den), 3),
                duration_s=round(float(j['format']['duration']), 3), frames=int(s.get('nb_read_frames', 0)))

def detect_title_end(raw, fps=25):
    """Return the time (s) of the first frame after the light title/'TAP TO START' screen."""
    W, H = 320, 180
    p = subprocess.run(['ffmpeg', '-v', 'error', '-t', '7', '-i', raw, '-vf', f'scale={W}:{H},format=gray',
                        '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(p, np.uint8).reshape(-1, H, W).astype(np.float32)
    m = a.mean(axis=(1, 2))
    light = np.where(m[:int(4 * fps)] > 48)[0]          # TAP TO START screen ~59
    if len(light) == 0:
        return 0.0, None
    last_light = light[-1]
    # first frame after it that is dark (< 45) and stays dark for 5 frames
    for i in range(last_light + 1, len(m) - 5):
        if all(m[i:i + 5] < 45):
            return i / fps, round(last_light / fps, 3)
    return (last_light + 1) / fps, round(last_light / fps, 3)

def convert(job):
    name, raw, trim = job
    out = f'{CAP}/{name}.mp4'
    cmd = ['ffmpeg', '-y', '-v', 'error', '-ss', f'{trim:.3f}', '-i', raw, '-c:v', 'libx264', '-preset', 'fast',
           '-crf', '14', '-pix_fmt', 'yuv420p', '-r', '30', '-an', '-movflags', '+faststart', out]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(f'{name}: {r.stderr}')
    return name, out

def main():
    run = json.load(open(RUN))
    missing = [n for n in ORDER if n not in run]
    if missing:
        sys.exit(f'missing clips in last_run.json: {missing}')
    info = {}
    jobs = []
    for name in ORDER:
        v = run[name]
        raw = v['raw']
        t_end, last_light = detect_title_end(raw)
        trim = round(t_end + MARGIN, 2)
        info[name] = dict(raw=raw, title_last_light_s=last_light, title_gone_s=round(t_end, 3), trim_s=trim,
                          recorded_s=v.get('recorded_s'), leaks_reported=v.get('leaks'), errors_reported=v.get('errors'),
                          marks={k: t for k, t in v.get('marks', {}).items() if '@' not in k})
        jobs.append((name, raw, trim))
        print(f'{name:18s} title gone {t_end:.2f}s -> trim {trim:.2f}s', flush=True)
    with ThreadPoolExecutor(WORKERS) as ex:
        list(ex.map(convert, jobs))

    manifest = {'source': RUN, 'encode': 'libx264 -preset fast -crf 14 -pix_fmt yuv420p -r 30 -an', 'clips': {}}
    for name in ORDER:
        out = f'{CAP}/{name}.mp4'
        pr = probe(out)
        e = info[name]
        # map raw-time marks into the trimmed clip timeline (marks are relative to the recorder 'start' mark,
        # which sits ~1.97 s after the file was created; offset estimated from start@wall - t_created)
        v = run[name]
        off = v['marks'].get('start@wall', v['t_created']) - v['t_created']
        marks_clip = {k: round(t + off - e['trim_s'], 2) for k, t in e['marks'].items()}
        manifest['clips'][name] = dict(path=out, width=pr['width'], height=pr['height'], fps=pr['fps'],
                                       duration_s=pr['duration_s'], trim_s=e['trim_s'], raw=e['raw'],
                                       title_gone_raw_s=e['title_gone_s'], raw_marks_offset_s=round(off, 2),
                                       marks_in_clip_s=marks_clip, recorder_leaks=e['leaks_reported'],
                                       recorder_errors=e['errors_reported'])
        print(f"{name:18s} {pr['width']}x{pr['height']} {pr['fps']}fps {pr['duration_s']}s trim {e['trim_s']}")
    json.dump(manifest, open(f'{CAP}/manifest.json', 'w'), indent=1)

    # QA sheet: early frame (0.10 s, proves title is gone) + early-mid + late per clip
    os.makedirs(f'{ROOT}/qa', exist_ok=True)
    W, H = 560, 315
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
    except Exception:
        font = ImageFont.load_default()
    tmp = f'{CAP}/qa_tmp/_qa.png'
    sheet = Image.new('RGB', (W * 3, H * len(ORDER)), 'black')
    for j, name in enumerate(ORDER):
        c = manifest['clips'][name]
        d = c['duration_s']
        for i, (lab, t) in enumerate([('start', 0.10), ('early-mid', d * 0.35), ('late', max(0.1, d - 0.6))]):
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.2f}', '-i', c['path'], '-frames:v', '1',
                            '-vf', f'scale={W}:{H}', tmp], check=True)
            im = Image.open(tmp).convert('RGB'); dr = ImageDraw.Draw(im)
            txt = f"{name} · {lab} · {t:.2f}s (trim {c['trim_s']}s)"
            dr.rectangle([0, 0, 14 + int(dr.textlength(txt, font=font)), 30], fill='black')
            dr.text((6, 4), txt, fill='yellow', font=font)
            sheet.paste(im, (i * W, j * H))
    sheet.save(f'{ROOT}/qa/m2_captures_sheet.jpg', quality=88)
    print('sheet ->', f'{ROOT}/qa/m2_captures_sheet.jpg')

if __name__ == '__main__':
    main()
