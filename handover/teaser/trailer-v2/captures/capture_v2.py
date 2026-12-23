#!/usr/bin/env python3
"""Get Home v2 trailer - 3 NEW animated 2560x1440 30 fps captures (v2-B building blocks).
Run with /workspace/pw-venv/bin/python. Serves nothing itself: expects /workspace/get-home/app on http://127.0.0.1:8891.

  captures/toy_b7_chem_balance.mp4   Build 7 step 6 (#/b7/6) -> BALANCE HOLO (Sabatier counting-atoms bar balance).
                                     Zoomed/cropped onto the atom-bar balance interface with CDP clip scale (re-rendered
                                     crisply at 2560x1440, not upscaled); popup header "KAY // ... TOOL" cropped out;
                                     page behind the popup hidden (capture-only) so the crop surround is clean navy.
  captures/toy_b11_parts_picker.mp4  Build 11 step 4 (#/b11/4) M11 PART & TOOL PICKER: hover + pick the 3 right parts.
  captures/drawer_origin_stories.mp4 Origin Stories drawer (#/stories): fullest thumbnail view (7 cards), gentle hover.

All pages get the v1 capture-only DOM scrubber (ghrec.INIT: demo strip hidden, glowing cursor, AVI -> ENGINEER,
Yo / Stowaway strings scrubbed) and every mark re-checks window.__ghLeaks().
Parts picker + stories use Playwright video recording (as v1). The chemistry clip is a deterministic
frame sequence (one CDP screenshot per 1/30 s step) so the zoom crop is exact.
"""
import sys, os, json, time, base64, subprocess, shutil
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
import ghrec
from ghrec import INIT, launch, Rec
from playwright.sync_api import sync_playwright
from PIL import Image
import io

ROOT = '/workspace/get-home/trailer-v2'
CAP = f'{ROOT}/captures'
RAW = f'{CAP}/raw'
FR = f'{CAP}/frames_b7'
for d in (RAW, FR, f'{ROOT}/qa'):
    os.makedirs(d, exist_ok=True)
ghrec.RAW = RAW
FPS = 30
ENC = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', '-r', '30', '-an', '-movflags', '+faststart']
ONLY = sys.argv[1:]  # optional subset

def ease(t):
    return t * t * (3 - 2 * t)

# ------------------------------------------------------------------ chemistry (frame sequence)
def chem(br):
    ctx = br.new_context(viewport={'width': 2560, 'height': 1440}, device_scale_factor=1)
    ctx.add_init_script(INIT)
    pg = ctx.new_page()
    cdp = ctx.new_cdp_session(pg)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(ghrec.BASE)
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(900)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1400)
    pg.evaluate("h=>location.hash=h", '#/b7/6'); pg.wait_for_timeout(1800)
    hb = pg.locator('[data-holo="bal_sab"]').first.bounding_box()
    pg.mouse.move(hb['x'] + hb['width'] / 2, hb['y'] + hb['height'] / 2)
    pg.mouse.down(); pg.wait_for_timeout(90); pg.mouse.up(); pg.wait_for_timeout(1500)
    # capture-only: hide everything behind the popup so the zoomed crop surround is clean
    pg.evaluate("""()=>{ const t=document.querySelector('#sc-tool'); let keep=new Set(); let e=t; while(e){keep.add(e); e=e.parentElement;}
      document.querySelectorAll('body *').forEach(el=>{ if(!keep.has(el) && !t.contains(el) && el.id!=='ghcur' && !el.closest('#ghcur')) el.style.visibility='hidden'; });
      t.style.visibility='visible'; }""")
    box = pg.evaluate("(()=>{const b=document.querySelector('#sc-tool .box').getBoundingClientRect();const h=document.querySelector('#sc-tool .hd2').getBoundingClientRect();return [b.x,b.y,b.width,b.height,h.y+h.height]})()")
    bx, by, bw, bh, hdr_b = box
    cw = bw + 8
    s = 2560 / cw
    ch = 1440 / s
    cx = bx - 4
    cy = hdr_b + 2
    clip = {'x': cx, 'y': cy, 'width': cw, 'height': ch, 'scale': s}
    print('chem box', box, 'clip', clip, flush=True)
    shutil.rmtree(FR, ignore_errors=True); os.makedirs(FR)
    state = {'n': 0, 'mx': 1240.0, 'my': 950.0, 'leaks': []}
    pg.mouse.move(state['mx'], state['my'])

    def snap(k=1):
        for _ in range(k):
            pg.evaluate('window.__ghScrub && window.__ghScrub()')
            r = cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': 96, 'clip': clip})
            open(f"{FR}/f{state['n']:05d}.jpg", 'wb').write(base64.b64decode(r['data']))
            state['n'] += 1
            pg.wait_for_timeout(int(1000 / FPS))

    def mark(label):
        marks[label] = round(state['n'] / FPS, 2)
        lk = pg.evaluate('window.__ghLeaks ? window.__ghLeaks() : ["noscrub"]')
        if lk:
            state['leaks'].append({'mark': label, 'leaks': lk})

    def move(x, y, secs):
        n = max(1, int(round(secs * FPS))); x0, y0 = state['mx'], state['my']
        for i in range(1, n + 1):
            e = ease(i / n)
            pg.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e)
            snap()
        state['mx'], state['my'] = x, y

    def click(label):
        pg.mouse.down(); snap(3); pg.mouse.up()
        mark(label)
        snap(2)

    def center(sel):
        b = pg.locator(sel).first.bounding_box()
        return b['x'] + b['width'] / 2, b['y'] + b['height'] / 2

    marks = {}
    plus_h2 = '#sc-tool button.btn.sm[data-i="1"][data-d="1"]'
    plus_h2o = '#sc-tool button.btn.sm[data-i="3"][data-d="1"]'
    snap(int(0.8 * FPS)); mark('start_unbalanced')
    move(*center(plus_h2), 0.9)
    snap(int(0.3 * FPS))
    for k in range(3):
        click(f'h2_plus_{k+1}')
        snap(int(0.55 * FPS))
    move(*center(plus_h2o), 0.8)
    snap(int(0.25 * FPS))
    click('h2o_plus_balanced')
    snap(int(0.5 * FPS))
    move(1560, 905, 0.7)   # park cursor away from the controls
    snap(int(1.4 * FPS)); mark('end')
    status = pg.evaluate("document.querySelector('#sc-tool .val').innerText")
    coeffs = pg.evaluate("[...document.querySelectorAll('#sc-tool b.n')].map(e=>e.textContent.trim()).join(',')")
    ctx.close()
    out = f'{CAP}/toy_b7_chem_balance.mp4'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', str(FPS), '-i', f'{FR}/f%05d.jpg', *ENC, out], check=True)
    return dict(path=out, route='#/b7/6 -> [data-holo=bal_sab] BALANCE HOLO', frames=state['n'], marks_in_clip_s=marks,
                crop_clip_css=clip, popup_box_css=box, final_status=status, final_coefficients=coeffs,
                leaks=state['leaks'], errors=errs,
                method='deterministic 30 fps CDP clip-scale frame sequence (crop re-rendered at 2560x1440), page behind popup hidden, header cropped out')

# ------------------------------------------------------------------ video-recorded clips
def detect_title_end(raw, fps=25):
    W, H = 320, 180
    p = subprocess.run(['ffmpeg', '-v', 'error', '-t', '7', '-i', raw, '-vf', f'scale={W}:{H},format=gray',
                        '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    a = np_=None
    frames = []
    for i in range(0, len(p), W * H):
        frames.append(sum(p[i:i + W * H]) / (W * H))
    m = frames
    light = [i for i, v in enumerate(m[:int(4 * fps)]) if v > 48]
    if len(light) == 0:
        return 0.0
    last_light = light[-1]
    for i in range(last_light + 1, len(m) - 5):
        if all(v < 45 for v in m[i:i + 5]):
            return i / fps
    return (last_light + 1) / fps

def convert(name, info, out_name):
    raw = info['raw']
    trim = round(detect_title_end(raw) + 0.12, 2)
    out = f'{CAP}/{out_name}.mp4'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{trim:.3f}', '-i', raw, *ENC, out], check=True)
    off = info['marks'].get('start@wall', info['t_created']) - info['t_created']
    marks = {k: round(t + off - trim, 2) for k, t in info['marks'].items() if '@' not in k}
    return dict(path=out, raw=raw, trim_s=trim, marks_in_clip_s=marks, leaks=info['leaks'], errors=info['errors'],
                method='Playwright 2560x1440 video recording, title screen trimmed (v1 convert_all method)')

def parts(br):
    r = Rec(br, 'toy_b11_parts_picker')
    r.start_clock(); r.mark('start')
    r.go('#/b11/4', 1800)
    r.park(1300, 1180)
    r.mark('picker_shown'); r.wait(0.8)
    plan = [('seals', 0.9), ('wide', 0.9), ('inducer', 0.9)]
    # hover over a wrong part first? No: hover the right parts in order, with a brief hover on the narrow pipe as a "weighing" pass
    x, y = r.center('button.b11-pick[data-pick="narrow"]')
    r.move(x, y, 0.8); r.mark('hover_narrow'); r.wait(0.7)
    for name, _ in plan:
        x, y = r.center(f'button.b11-pick[data-pick="{name}"]')
        r.move(x, y - 6, 0.75); r.mark(f'hover_{name}'); r.wait(0.55)
        r.pg.mouse.down(); time.sleep(0.09); r.pg.mouse.up()
        r.mark(f'pick_{name}'); r.wait(1.3)
    r.move(1300, 1120, 0.8)
    r.wait(1.2); r.mark('end')
    info = r.done()
    res = convert('toy_b11_parts_picker', info, 'toy_b11_parts_picker')
    res['route'] = '#/b11/4 M11 PART & TOOL PICKER'
    return res

def stories(br):
    r = Rec(br, 'drawer_origin_stories')
    r.start_clock(); r.mark('start')
    r.go('#/stories', 1900)
    r.park(2150, 760)
    r.mark('stories_top'); r.wait(0.8)
    cards = r.pg.locator('#lp a.stile2')
    n = cards.count()
    order = [0, 1, 3, 4, 5]
    for i in order:
        b = cards.nth(i).bounding_box()
        r.move(b['x'] + b['width'] * 0.55, b['y'] + b['height'] * 0.5, 0.8)
        r.mark(f'hover_card_{i}'); r.wait(0.55)
    # gentle scroll down a little and back, keeping the fullest thumbnail view
    r.move(2150, 760, 0.6)
    steps = 36
    for i in range(1, steps + 1):
        r.pg.evaluate('t=>document.querySelector("#lp").scrollTop=t', 150 * ease(i / steps)); time.sleep(1.2 / steps)
    r.mark('scroll_down_150'); r.wait(0.6)
    for i in range(1, steps + 1):
        r.pg.evaluate('t=>document.querySelector("#lp").scrollTop=t', 150 * (1 - ease(i / steps))); time.sleep(1.2 / steps)
    r.mark('scroll_back_top'); r.wait(1.0); r.mark('end')
    info = r.done()
    res = convert('drawer_origin_stories', info, 'drawer_origin_stories')
    res['route'] = '#/stories ORIGIN STORIES drawer'
    res['cards_in_dom'] = n
    return res

def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_frames',
                          '-show_entries', 'stream=codec_name,profile,width,height,r_frame_rate,pix_fmt,nb_read_frames:format=duration,size',
                          '-of', 'json', path], capture_output=True, text=True, check=True).stdout
    j = json.loads(out); st = j['streams'][0]
    num, den = st['r_frame_rate'].split('/')
    return dict(codec=st['codec_name'], profile=st['profile'], width=st['width'], height=st['height'],
                fps=round(float(num) / float(den), 3), pix_fmt=st['pix_fmt'], frames=int(st['nb_read_frames']),
                duration_s=round(float(j['format']['duration']), 3), bytes=int(j['format']['size']))

def main():
    res = {}
    mp = f'{CAP}/manifest.json'
    if os.path.exists(mp):
        res = json.load(open(mp)).get('clips', {})
    with sync_playwright() as p:
        br = launch(p)
        for name, fn in (('toy_b7_chem_balance', chem), ('toy_b11_parts_picker', parts), ('drawer_origin_stories', stories)):
            if ONLY and name not in ONLY:
                continue
            r = fn(br)
            r.update(probe(r['path']))
            res[name] = r
            print(name, json.dumps({k: r[k] for k in ('width', 'height', 'fps', 'duration_s', 'marks_in_clip_s', 'leaks', 'errors')}), flush=True)
        br.close()
    json.dump({'project': 'Get Home v2 trailer', 'built': time.strftime('%Y-%m-%d %H:%M %Z'),
               'encode': 'libx264 -preset slow -crf 14 -pix_fmt yuv420p -r 30 -an',
               'scrubber': 'v1 capture-only DOM scrubber (trailer-v1/captures/tools/ghrec.py INIT)', 'clips': res},
              open(mp, 'w'), indent=1, ensure_ascii=False)

if __name__ == '__main__':
    main()
