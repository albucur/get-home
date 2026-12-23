#!/usr/bin/env python3
"""STT check of the v2 voices stem (faster-whisper small.en). Run with /workspace/stt-venv/bin/python.
Transcribes audio/stems/voices_stem.wav, and for each of the 31 timeline lines compares the script caption/tts text
with the words heard inside that line's window -> qa/v2_voices_stt.txt"""
import json, re, difflib
from faster_whisper import WhisperModel
B = '/workspace/get-home/trailer-v2'
tl = json.load(open(f'{B}/audio/timeline.json'))
man = json.load(open(f'{B}/audio/voices_manifest.json'))['clips']
m = WhisperModel('small.en', device='cpu', compute_type='int8')
import subprocess, numpy as np
_pcm = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'{B}/audio/stems/voices_stem.wav', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'])
audio = np.frombuffer(_pcm, np.float32).copy()
segs, info = m.transcribe(audio, word_timestamps=True, beam_size=5, vad_filter=False)
segs = list(segs)
words = [(w.start, w.end, w.word.strip()) for s in segs for w in (s.words or [])]
NUM = {'0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine',
       '40': 'forty', '88': 'eightyeight', '16': 'sixteen', '20': 'twenty', '23': 'twentythree', '32': 'thirtytwo', '37': 'thirtyseven', '200': 'twohundred'}
def toks(t):
    t = t.lower().replace('%', ' percent').replace('’', "'")
    t = re.sub(r'(\d+)', lambda m: ' ' + NUM.get(m.group(1), m.group(1)) + ' ', t)
    t = t.replace('kay', 'kay').replace('kpa', 'kilopascals')
    return re.findall(r"[a-z']+", t)
out = []
out.append('Get Home v2 trailer - faster-whisper small.en STT check of audio/stems/voices_stem.wav')
out.append(f'language={info.language} duration={info.duration:.2f}s  segments={len(segs)}')
out.append('')
out.append('--- full transcript ---')
for s in segs:
    out.append(f'[{s.start:7.2f} -> {s.end:7.2f}] {s.text.strip()}')
out.append('')
out.append('--- per-line check (31 lines) ---')
scores = []
for c in tl['cues']:
    if c['type'] != 'voice':
        continue
    lid = c['id']
    heard = ' '.join(w for a, b, w in words if (a + b) / 2 >= c['start_s'] - 0.25 and (a + b) / 2 <= c['end_s'] + 0.25)
    ref = man[lid]['tts_text']
    r = difflib.SequenceMatcher(None, toks(ref), toks(heard)).ratio()
    scores.append((lid, r))
    flag = 'OK ' if r >= 0.75 else 'CHECK'
    out.append(f"{flag} {lid:6s} {c['speaker']:8s} {c['start_s']:7.2f}-{c['end_s']:7.2f}  match={r:.2f}\n      script: {ref}\n      heard : {heard}")
allheard = ' '.join(w for _, _, w in words)
out.append('')
out.append(f'lines OK (>=0.75 word match): {sum(1 for _, r in scores if r >= 0.75)}/{len(scores)}; min match {min(r for _, r in scores):.2f}')
out.append(f'"physics"/"math" heard in transcript: {bool(re.search(r"physics|\bmath", allheard, re.I))}')
open(f'{B}/qa/v2_voices_stt.txt', 'w').write('\n'.join(out) + '\n')
print('\n'.join(out))
