# Kokoro-82M renderer for make_voices.mjs. Usage: python kokoro_render.py jobs.json
# jobs.json: [{"text":..., "voice":"am_michael", "speed":1.0, "lang":"en-us", "out":"/abs/path.wav"}]. Apache-2.0 model, runs on the box.
# Model files: KOKORO_MODEL / KOKORO_VOICES env, default /workspace/tts-models/kokoro-v1.0.onnx and voices-v1.0.bin.
import sys, json, os, soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro(os.environ.get('KOKORO_MODEL','/workspace/tts-models/kokoro-v1.0.onnx'),os.environ.get('KOKORO_VOICES','/workspace/tts-models/voices-v1.0.bin'))
ok=0
for j in json.load(open(sys.argv[1])):
    try:
        s,sr=k.create(j['text'],voice=j['voice'],speed=float(j.get('speed',1.0)),lang=j.get('lang','en-us')); sf.write(j['out'],s,sr); ok+=1
    except Exception as e: print('FAIL',j['out'],e,file=sys.stderr)
print('kokoro ok',ok)
