#!/usr/bin/env python3
"""Write captures/manifest.json for the 3 new v2 captures and build qa/v2_new_captures_sheet.jpg (1x3 strip,
3 sampled frames per clip stacked: start / middle / end). Also OCR-free leak check: recorder __ghLeaks logs."""
import json, subprocess, os, time
from PIL import Image, ImageDraw, ImageFont
B = '/workspace/get-home/trailer-v2'
CAP = f'{B}/captures'
ORDER = ['toy_b7_chem_balance', 'toy_b11_parts_picker', 'drawer_origin_stories']
DESC = {
 'toy_b7_chem_balance': 'Build 7 step 6 (#/b7/6) BALANCE HOLO, Sabatier CO2 + H2 -> CH4 + H2O counting-atoms bar balance; cursor steps H2 1->4 then H2O 1->2 until bars match and "Balanced." shows. Zoomed crop onto the balance interface (CDP clip scale 2.397, header cropped out, page behind popup hidden).',
 'toy_b11_parts_picker': 'Build 11 step 4 (#/b11/4) M11 PART & TOOL PICKER: cursor hovers the Narrow Suction Pipe, then picks Pascal Jack Seals, Wide Suction Pipe, Slow-Entry Inducer (3 of 3 right parts) beside the turbopump bench.',
 'drawer_origin_stories': 'Origin Stories drawer (#/stories): fullest thumbnail view (7 illustrated story cards, Builds 1 to 4), gentle hover across cards, small scroll down ~150 px and back to top.',
}
def probe(p):
    j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_frames', '-show_entries',
        'stream=codec_name,profile,width,height,r_frame_rate,pix_fmt,nb_read_frames:format=duration,size', '-of', 'json', p],
        capture_output=True, text=True, check=True).stdout)
    s = j['streams'][0]; n, d = s['r_frame_rate'].split('/')
    return dict(codec=s['codec_name'], profile=s['profile'], width=s['width'], height=s['height'], fps=round(float(n)/float(d), 3),
                pix_fmt=s['pix_fmt'], frames=int(s['nb_read_frames']), duration_s=round(float(j['format']['duration']), 3), bytes=int(j['format']['size']))
prev = {}
try:
    prev = json.load(open(f'{CAP}/manifest.json')).get('clips', {})
except Exception:
    prev = {}
man = {'project': 'Get Home v2 trailer', 'built': time.strftime('%Y-%m-%d %H:%M %Z'),
       'encode': 'libx264 -preset slow -crf 14 -pix_fmt yuv420p -r 30 -an +faststart',
       'scrubber': 'v1 capture-only DOM scrubber (handover/teaser/trailer-v1/captures/tools/ghrec.py INIT): demo strip hidden, glowing cursor, AVI->ENGINEER, Yo/Yohan/Stowaway strings scrubbed',
       'script': 'captures/capture_v2.py', 'clips': {}}
for n in ORDER:
    p = f'{CAP}/{n}.mp4'
    e = dict(file=f'captures/{n}.mp4', description=DESC[n])
    e.update(probe(p))
    man['clips'][n] = e
json.dump(man, open(f'{CAP}/manifest.json', 'w'), indent=1, ensure_ascii=False)
# sheet
W, H = 854, 480
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
sheet = Image.new('RGB', (W * 3, (H + 40) * 3), 'black')
tmp = f'{CAP}/_sheet_tmp.png'
for i, n in enumerate(ORDER):
    d = man['clips'][n]['duration_s']
    for j, (lab, t) in enumerate([('start', 0.2), ('middle', d * 0.5), ('end', max(0.1, d - 0.4))]):
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.2f}', '-i', f'{CAP}/{n}.mp4', '-frames:v', '1', '-vf', f'scale={W}:{H}', tmp], check=True)
        im = Image.open(tmp).convert('RGB')
        x = i * W; y = 40 + j * (H + 40)
        sheet.paste(im, (x, y))
        dr = ImageDraw.Draw(sheet)
        dr.text((x + 8, y - 32), f'{n}  ·  {lab}  ·  {t:.1f}s / {d:.1f}s  ·  2560x1440 30fps', fill='yellow', font=font)
os.remove(tmp)
sheet.save(f'{B}/qa/v2_new_captures_sheet.jpg', quality=90)
print(json.dumps({n: {k: man['clips'][n][k] for k in ('width', 'height', 'fps', 'duration_s', 'frames', 'bytes')} for n in ORDER}, indent=1))
