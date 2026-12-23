import asyncio, json, subprocess, os
import edge_tts
from kokoro_onnx import Kokoro
OUT = '/workspace/get-home/trailer-v2/audio/vo_draft'
os.makedirs(OUT, exist_ok=True)
L = [
 ('A2_N3','NARRATOR','But the ship logs hold something strange: unexplained gaps and anomalies nobody has accounted for.'),
 ('A2_K2','KAY','And one more question. Could there be a stowaway on this base?'),
 ('A2_N4','NARRATOR','Could there be a stowaway on this base?'),
 ('A3_N1','NARRATOR',"Here, you don't just read the science. You run it."),
 ('A3_N3','NARRATOR','In every build, you pick real parts, weigh the trade-offs, and make the engineering call.'),
 ('A3_N4','NARRATOR','You count the atoms and balance the chemistry, bar by bar.'),
 ('A3_N2','NARRATOR','Every build is a hands-on toy. Every toy reveals an underlying engineering law.'),
 ('A3_N5','NARRATOR','To get home, you bring chemistry, material science, and human factors to bear, and face an AI that goes off the rails.'),
 ('A3_K2','KAY','And when I sound too sure of myself... be very skeptical.'),
 ('A4_E1','ENGINEER','What if the science is too hard?'),
 ('A4_K1','KAY',"Then don't memorize it. Drag the hardware and watch the science move."),
 ('A5_E1','ENGINEER','Go for throttle up.'),
 ('A5_K1','KAY','Master orbital mechanics to rendezvous and dock. Easy on the thrusters.'),
 ('A5_E2','ENGINEER','Can you bring everyone home?'),
 ('A6_N1','NARRATOR','Sixteen builds across five mission legs.'),
 ('A6_N3','NARRATOR','Twenty-three origin stories. Thirty-two evening streams, every one earned.'),
]
V = {'KAY': ('en-US-AvaMultilingualNeural','+0%','-2Hz'), 'ENGINEER': ('en-US-AndrewMultilingualNeural','+4%','+2Hz')}
k = Kokoro('/workspace/tts-models/kokoro-v1.0.onnx', '/workspace/tts-models/voices-v1.0.bin')
import soundfile as sf
async def edge(lid, spk, txt):
    v = V[spk]
    p = f'{OUT}/{lid}.mp3'
    for a in range(3):
        await edge_tts.Communicate(txt, v[0], rate=v[1], pitch=v[2]).save(p)
        if os.path.getsize(p) > 1024: return p
    raise RuntimeError(lid)
res = {}
for lid, spk, txt in L:
    if spk == 'NARRATOR':
        s, sr = k.create(txt, voice='am_michael', speed=1.0, lang='en-us')
        raw = f'{OUT}/{lid}.wav'; sf.write(raw, s, sr)
    else:
        raw = asyncio.run(edge(lid, spk, txt))
    trim = f'{OUT}/{lid}_trim.wav'
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',raw,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',trim], check=True)
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',trim]).decode())
    res[lid] = round(d, 2)
    print(lid, spk, round(d,2), txt)
json.dump(res, open(f'{OUT}/draft_durations.json','w'), indent=1)
