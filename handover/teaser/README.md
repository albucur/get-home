# Teaser: re-cut kit (self-contained)

Everything a bot needs to re-cut the Get Home teaser without the previous bot's computer. Latest cut: **teaser-v4.mp4** (1280×720, 30 fps, 105.1 s, about 24 MB). Script: **teaser-script-v5.docx** (.md alongside), which is v4's script checked against Master File revision 3, plus an art inventory and briefs for the only optional art changes.

## Start here
1. Watch teaser-v4.mp4.
2. Read teaser-script-v5.md (beats, times, lines, frame per beat, art inventory).
3. To re-cut: edit cut-v4/render.py (shot list, holds, captions, sound cues), then run it.

```
cd handover/teaser/cut-v4
python3 -m pip install numpy pillow     # plus ffmpeg and ffprobe on PATH
python3 render.py                       # writes work/ and teaser-recut.mp4 here
```
The render was tested from a fresh copy of cut-v4/ on Dec 17 2026 (see "Render check" below).

## Folder contents
| Path | What |
|---|---|
| teaser-v4.mp4 | Latest cut, 105.1 s. Under the 50 MB git limit, so it is in git |
| teaser-v3.mp4, teaser-v2.mp4 | Earlier cuts (104 s and 89.6 s), for the record |
| teaser-script-v5.docx / .md | Current script: v4 lines, checked against Master File rev 3; art inventory per beat; optional art briefs |
| teaser-script-v4.docx, v3.docx, v2.1.docx | Earlier scripts, for the record |
| **cut-v4/** | **The self-contained re-cut kit for v4** |
| cut-v4/render.py | The render script: shot list with captions, timing rules, Ken Burns push-ins, glow-line wipes, caption burn-in, the audio mix. Paths are relative to the script |
| cut-v4/frames/ | All 13 frames, 1280×720, in beat order (beat00 to beat14). beat06_gauge.jpg is the 88 kPa gauge (assets/art/intro/t_gauge.jpg) |
| cut-v4/voices/ | All 27 voice clips used by v4, plus lines.csv (file, speaker, line, duration) |
| cut-v4/sfx/ | bang.wav (layered opening crash) and alert.wav (pressure-loss alert), made for the teaser; alarm, emitter, hiss, hum, send, tap, tape (.mp3) copied from the game's assets/audio/sfx/ (synthesized, CC0, tools/sfx/make_sfx.py) |
| cut-v4/fonts/ | Barlow Semi Condensed Medium (captions) and IBM Plex Mono Medium (speaker labels), with their SIL Open Font License files |
| cut-v4/plan4.json | The timing plan the v4 render produced (shot start times, line starts, caption times) |
| frames/, voices/, timing-plan.json | The v2 frame set, voices and timing (kept for the record) |
| v3/, v4/ | The v3 and v4 working files as first saved (v3 frames, voices, sfx, render3.py; v4's two new clips and render4.py, which uses the old computer's paths). cut-v4/ supersedes them |

## Edit decisions (keep these on any re-cut)
- **Frame zero is the title card**, held for 3 frames (0.1 s), so the video thumbnail is the title. Then a hard cut to black.
- **Cold open on black** with a big layered crash-boom-bang (deep boom, metal crash, crack, debris and a creaking tail; bang.wav, peak about -1.2 dBFS), then the hab's callout through the alarm, then the Narrator, all on black.
- **Captions** are burned in as lower thirds and name the speaker: IBM Plex Mono speaker label, Barlow Semi Condensed line, on a translucent navy box. KAY cyan, Avi white, Narrator grey, Hab system amber. Captions use digits and abbreviated units (Pod 4, 140 bpm, 40%, 98 kPa, 88, 2 kPa/min, 20 min, 11 light-minutes, 22 min) while the audio says the words. Caption font is 2 sizes smaller than v3 (31 px, was 34), with wider lines so most fit on one line.
- **Transitions** are blue glow-line wipes: a cyan-blue line sweeps across, alternating horizontal and vertical, revealing the next frame (0.7 s). Each frame holds about 1.35 s after its last line before the wipe; the holds after Kestrel (beat 8) and after calling Earth (beat 10) are cut by half.
- **Pressure-loss beat (9):** the alert sound first, then the Hab system's "Pressure loss alert. Two kilopascals per minute." This same alarm and line go into the game's build 1 in v06 (patch 9).
- **Beat 10:** "So... no, then." is two clips spliced with 0.6 s of silence after "So"; caption "So… no, then."
- **Beat 12** ends with KAY's "Everything is a trade-off."
- **Exit card** holds about 3 s after the Narrator's end line. Voiceover only, no caption on it.
- **The gauge frame reads 88** (beat06_gauge.jpg = t_gauge.jpg). t_gauge_v2 reads zero; never use it.
- **No spoilers:** no descent log, no override, no Yohan. Mission name Nostos; hero Avi; teen KAY.

## Voices (final cast)
| Role | Engine and voice | Settings |
|---|---|---|
| KAY | Edge TTS en-US-AvaMultilingualNeural | rate +0%, pitch -2Hz |
| Avi | Edge TTS en-US-AndrewMultilingualNeural | rate +4%, pitch +2Hz |
| Narrator | Kokoro-82M am_michael | speed 1.0 |
| Mom | Edge TTS en-US-MichelleNeural | rate -3%, pitch -2Hz (not in the teaser) |
| Hab system | Edge TTS en-US-AriaNeural | rate -6%, pitch -2Hz |
| Dad | Kokoro-82M am_santa | speed 0.88 (not in the teaser) |

Making a new clip (setup in HANDOVER.md section 10):
```
~/.venv-tts/bin/edge-tts --voice en-US-AvaMultilingualNeural --rate=+0% --pitch=-2Hz --text "Everything is a trade-off." --write-media beat12_kay_3.mp3
~/.venv-kokoro/bin/python - <<'EOF'
from kokoro_onnx import Kokoro; import soundfile as sf
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
a, sr = k.create("The only way home is the one you build.", voice="am_michael", speed=1.0, lang="en-us")
sf.write("beat14_narrator_1.wav", a, sr)
EOF
ffmpeg -i beat14_narrator_1.wav -b:a 128k beat14_narrator_1.mp3
```
Name new clips beatNN_speaker_k.mp3, add a row to lines.csv, and reference the clip in render.py's shot list. Kokoro model files: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0

## Sound mix (in render.py)
A low hum bed under the whole cut (fades in 1.5 s, out 2.5 s). Cues per shot: bang (opening), alarm (hab callout and pod), emitter (KAY), tap (gauge), alert then hiss (seam), send (Earth call), tape then hiss (tape). Voices at full level.

## Render check
Tested Dec 17 2026 (ET): a fresh copy of cut-v4/ was rendered on a clean folder with python3 render.py. It finished in about 1.5 minutes with exit code 0 and produced teaser-recut.mp4 at 1280×720, H.264 + AAC, 105.1 s, with the same shot start times as v4 (s03 at 2.6 s ... s14 at 99.27 s). work/ and teaser-recut.mp4 are outputs; don't commit them.

## History
- v2 (Dec 16): script v2.1, 89.6 s. v3 (Dec 16): bigger bang, 88 kPa gauge, captions, glow-line wipes, 3 s exit hold, 104 s. v4 (Dec 16): no exit-card caption, smaller captions with digits, shorter holds after beats 8 and 10, "So... no, then.", "Everything is a trade-off.", 105.1 s.
- v5 script (Dec 17): no line or picture changes needed after checking against Master File revision 3; adds the art inventory and two optional art briefs.
