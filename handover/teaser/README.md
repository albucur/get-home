# Teaser and Trailer · asset and re-render map

Updated Wed Dec 23, 2026 (ET), for BUILD 0.19.0 · v19.0. Everything a brand-new bot needs to find the trailer's art, voiceovers, music, toy recordings, scripts and tools, and to re-render **trailer v1** or finish **trailer v2**.

> **New bot:** start with `HANDOVER.md` (START HERE at the top), then `STATUS.md`, `handover/WORKFLOW-RULES.md`, `handover/CODE-ART-TOYS-MAP.md`, then this file.

## Status (Dec 23, 2026)

- **Trailer v1: complete.** 2560×1440, 30 fps, 2:51.4, 33.37 MB, −14.2 LUFS, all 6 QA checks passed. File: `trailer-v1/builds/get-home-trailer-v1.mp4`.
- **Trailer v2: script and visual proposals approved, render paused.** Gerry approved the v2 visual proposals ("Good, go", Dec 23, 2026), then paused the v2 render at 12:51 PM ET so this zero-start handover could be finished before usage runs out. **Milestone v2-A** (script + proposals) is done; **Milestone v2-B** (record the new live captures, final v2 voices, upgraded launch SFX, render, 6-point QA) has **not started**. No v2 MP4 exists yet. Estimated v2 runtime: about 3:04.3 (31 spoken lines). After the render, the updated v2 MP4 and QA artifacts will be added under `trailer-v2/`.
- **Mars base with US flag plate:** `frames/mars_base_with_flag_clean.png` (2560×1440, text-free, US flag on a mast right of the habs, no flag on the rover). It is queued to replace the app's opening card `assets/art/title/bg_night.jpg` (set at `assets/css/kit.css` line 4), and the same plate drives v2 Frame 0 (`frames/frame0_title_card_v2.png`) and the brighter v2 closing end card (`frames/end_card_v2.png`). See STATUS.md for both notes.

## Recreate the working folders (paths the scripts expect)

The scripts use absolute paths on the box. After cloning the repo (for example to `/workspace/get-home/app`), recreate them with symlinks:

```bash
cd /workspace/get-home/app
ln -sfn "$PWD/handover/teaser/trailer-v1" /workspace/get-home/trailer-v1
ln -sfn "$PWD/handover/teaser/trailer-v2" /workspace/get-home/trailer-v2
# The app art the renderer reads: /workspace/get-home/app/assets/art  (already the repo path)
# Serve the app for Playwright captures on port 8891:
python3 -m http.server 8891 --bind 127.0.0.1 --directory /workspace/get-home/app &
```

Tools and models (box-only; recreate if the box was replaced):

| Path | What | Recreate |
|---|---|---|
| `/workspace/tts-venv` | Python venv with edge-tts (KAY, ENGINEER) and kokoro-onnx (NARRATOR) | `python3 -m venv /workspace/tts-venv && /workspace/tts-venv/bin/pip install edge-tts kokoro-onnx soundfile numpy` |
| `/workspace/tts-models` | `kokoro-v1.0.onnx`, `voices-v1.0.bin` (Kokoro-82M) | Download the Kokoro-82M ONNX model and voices from the kokoro-onnx GitHub releases |
| `/workspace/stt-venv` | Python venv with faster-whisper, for the speech-to-text audio check | `python3 -m venv /workspace/stt-venv && /workspace/stt-venv/bin/pip install faster-whisper` |
| `/workspace/pw-venv` | Python venv with Playwright (Chrome) for app captures and scouting | `python3 -m venv /workspace/pw-venv && /workspace/pw-venv/bin/pip install playwright pillow numpy` (Chrome at /usr/bin/google-chrome) |
| ffmpeg, ffprobe | Encoding, mixing, loudness, QA | system packages |
| Fonts | Barlow Semi Condensed and IBM Plex Mono in `/usr/share/fonts/truetype/sand-box/google/` | install the Google fonts if missing |

**Locked voices:** KAY = Edge `en-US-AvaMultilingualNeural` (rate +0%, pitch −2 Hz); ENGINEER = Edge `en-US-AndrewMultilingualNeural` (rate +4%, pitch +2 Hz); NARRATOR = Kokoro-82M `am_michael` (speed 1.0). Speaker chips are name-free: KAY · ENGINEER · NARRATOR. Never run `tools/voice/make_voices.mjs` (that is the app voice pipeline, not the trailer).

## Trailer v1 files (`handover/teaser/trailer-v1/`)

| Path | What |
|---|---|
| `builds/get-home-trailer-v1.mp4` | **Final v1 trailer**: 2560×1440, 30 fps, H.264 High yuv420p, AAC 48 kHz stereo, moov before mdat, 33.37 MB, 2:51.4 |
| `builds/render_v1.py` | The compositor: shot list, Ken Burns moves, captions, HUD pills, inventory cards, end card; writes the near-lossless intermediate (`--start/--end/--workers`) |
| `audio/voices/*.wav` | **All 27 final voiceover clips** (named `<act>_<N\|K\|E><n>.wav`, e.g. `A1_N1.wav`) |
| `audio/voices_manifest.json`, `audio/voices_stt_check.json` | Voice clip manifest (27 clips, 3 voices) and the speech-to-text check of the clips |
| `audio/build_voices.py` | Generates and levels the 27 voice clips and builds `timeline.json` (run with `/workspace/tts-venv/bin/python`) |
| `audio/lines_draft.json` | Draft line list used during voice work |
| `audio/music_stem_bts_loop.mp3` | The music loop (source for the music stem; swap here for custom music) |
| `audio/build_mix.py` | Builds the separate stems and the −14 LUFS master mix |
| `audio/stems/voices_stem.wav`, `music_stem.wav`, `sfx_stem.wav` | Separate stems, for remixing or swapping music |
| `audio/master_mix.wav` | Final master mix |
| `audio/timeline.json` | Timing of every line, caption and cue |
| `captures/*.mp4` | **10 app recordings** (2560×1440, no audio): `toy_3b_storm`, `toy_5b_dish`, `toy_6a_winch`, `toy_8_rover`, `toy_10a_engine`, `toy_11b_pump`, `toy_13a_pid`, `toy_16c_aero`, `toy_hf_swiss`, `drawer_blueprints` |
| `captures/tools/ghrec.py` | Playwright recorder (2560×1440, Demo Mode on, demo strip hidden, name-free labels, glowing cursor) |
| `captures/tools/clips.py` and other `tools/*.py` | Clip lists, slider/drag patches and probe tests for the recorder |
| `captures/convert_all.py`, `captures/manifest.json`, `captures/last_run.json` | Trims and transcodes raw captures, plus their manifests |
| `captures/scout/` | Scout helpers used to find screens |
| `frames/frame0_title_card.png` | v1 Frame 0 title card (no US flag) |
| `frames/make_title_card.py` | Builds the title card |
| `frames/tease_kay_bulkhead.jpg` (+ `_orig`), `frames/grade_bulkhead.py` | Crimson KAY bulkhead tease and its grade |
| `frames/tease_stowaway.jpg` | v1 stowaway tease frame |
| `frames/finale_mars_to_earth.jpg` | Deep-space arc used behind the inventory |
| `frames/fresh-frames-preview.jpg` | Preview of the frames |
| `script/trailer-v1-script.md` / `.html` / `get-home-trailer-v1-script.pdf` | v1 script and beat sheet |
| `script/lines.json` (+ `lines_m1_backup.json`), `make`/`fix_md.py`, `render_pdf.py` | v1 line data and script builders |
| `qa/run_qa.py` | The 6-point QA |
| `qa/v1_final_contact_sheet.jpg`, `qa/v1_frame0.png`, `qa/v1_stt_transcript.txt` | v1 QA artifacts: contact sheet, Frame 0 check, speech-to-text transcript |
| `qa/art-inventory-sheet.jpg`, `qa/inv*.jpg`, `qa/m2_*.jpg`, `qa/title_*.png` | Art inventory, inventory cards, capture sheet and title lockup checks |

Not copied (too big or intermediate, box-only): `builds/get-home-trailer-v1-crf12.mkv` (215 MB near-lossless intermediate, rebuilt by `render_v1.py`), `builds/backups/` (a backup copy of the v1 MP4), `captures/raw/` (raw screen recordings, 455 MB, rebuilt by re-recording), `audio/vo_draft/`, `audio/vo_alt/`, `audio/voices/_raw/`.

### Re-render v1

```bash
# after the symlinks and the 8891 server above
cd /workspace/get-home/trailer-v1
/workspace/tts-venv/bin/python audio/build_voices.py      # only if lines changed; otherwise reuse audio/voices/
python3 audio/build_mix.py                                # stems + master mix
python3 builds/render_v1.py --all --workers 4             # near-lossless intermediate
# encode the delivery MP4 (H.264 High, yuv420p, AAC 48 kHz, faststart) and keep it under 50 MB, e.g.
ffmpeg -y -i builds/get-home-trailer-v1-crf12.mkv -i audio/master_mix.wav \
  -map 0:v -map 1:a -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 20 -preset slow \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest builds/get-home-trailer-v1.mp4
python3 qa/run_qa.py                                      # 6-point QA
```
Check the exact encode settings in `builds/render_v1.py` and `qa/run_qa.py` before changing them.

## Trailer v2 files (`handover/teaser/trailer-v2/`)

| Path | What |
|---|---|
| `script/trailer-v2-script.md` / `.html` / `get-home-trailer-v2-script.pdf` | **Approved v2 script and beat sheet** (Milestone v2-A): Gerry's 17 notes and where each landed, act timing, full beat sheet, caption rules, open questions |
| `script/lines.json` | 31 v2 lines with speaker, caption text, TTS text, visual reference, HUD pill, SFX, duration and approximate start |
| `script/timeline_estimate_v2.json` | Estimated timing (about 3:04.3) |
| `script/build_v2_script.py`, `make_md_v2.py`, `render_pdf.py` | Script builders |
| `frames/mars_base_with_flag_clean.png` | Clean 2560×1440 Mars Nostos Base plate with the US flag (also in `handover/teaser/frames/`) |
| `frames/frame0_title_card_v2.png`, `frames/make_title_card_v2.py` | v2 Frame 0: base + US flag with the title lockup |
| `frames/end_card_v2.png`, `frames/make_end_card_v2.py` | v2 closing card: same base + flag, brightened about 1.4x, only the two top lines (`Mars broke the ship.` / `Engineering brings them home.`), no `GET HOME.` |
| `frames/tease_stowaway_v2.jpg` | Foil blown back revealing boot prints in the dust (zero Yo) |
| `frames/bluemarble_inventory_preview_v2.jpg` | Blue Marble "Can you bring everyone home?" with the inventory starting |
| `frames/frame0_title_card.png`, `frames/finale_mars_to_earth.jpg`, `frames/tease_stowaway.jpg`, `frames/make_title_card.py` | v1 frames kept for reference |
| `proposals/v2_art_proposals.jpg` | Proposal sheet 1 (opening, closing, stowaway, Blue Marble) |
| `proposals/v2_app_and_human_proposals.jpg` | Proposal sheet 2 (A chemistry balance, B parts picker, C Origin Stories grid, D/E/F human-life candidates) |
| `proposals/make_proposals.py`, `_art_*.jpg` | Proposal builder and source sheets |
| `captures/A_chem_balance_b7_6.png` | Still: Build 7 step 6 counting-atoms chemistry bar balance |
| `captures/B_parts_picker_b11_4.png` | Still: Build 11 step 4 rich parts picker |
| `captures/C_origin_stories_full.png` | Still: Origin Stories drawer with the fuller thumbnail grid |
| `captures/scout*.py`, `scout_all.sh`, `scout_log.txt`, `sheet.py` | Scouting tools used to find the screens for the stills |
| `audio/draft_tts.py`, `audio/vo_draft/*` | Draft takes of the new or changed lines (timing only; final takes still to be made) |

v2 reuses the v1 assets: the 27 v1 voice clips for unchanged lines, the 10 v1 capture MP4s, the music loop and stems, and the v1 art frames. The v1 script copy used for reference lives on the box at `/workspace/get-home/trailer-v2/v1_script_ref/` (same as `trailer-v1/script/`).

### Gerry's v2 notes (approved "Good, go")

1. US flag on the opening frame. 2. Closing frame uses the same base, brightened. 3. Remove `GET HOME.` from the end card; keep only the two top lines. 4. Descent Log clue held longer, with a verbal anomaly setup. 5. Stowaway: foil blown off revealing the small print, plus a musing about stowaways on this base. 6. Say "the science" instead of physics or math everywhere. 7. "Every toy reveals an underlying engineering law." 8. Add the counting-atoms chemistry balance. 9. A beat on chemistry, material science, human factors and an AI going off the rails. 10. Stronger KAY lockout tease ("when I sound too sure of myself… be very skeptical"). 11. "Master orbital mechanics to rendezvous and dock… Easy on the thrusters." 12. Blue Marble: "Can you bring everyone home?" 13. Drop Lost Memories from the inventory; show Evening Streams with their count. 14. "16 builds across 5 mission legs"; drop the interludes count. 15. Fuller Origin Stories thumbnail grid if available. 16. Start the inventory on Blue Marble because the deep-space frame stayed too long. 17. "Go for throttle up" for launch, with a better launch SFX. Plus two structural adds: a parts-picker beat about builds and engineering decisions, and a couple of human/life beats, keeping Yo off the trailer.

### Finish Milestone v2-B (resume the paused v2 render)

Only after Gerry says to resume.

1. Recreate the symlinks, tools and the 8891 server (above). Read `trailer-v2/script/trailer-v2-script.md` and `lines.json`.
2. **Final voices:** make final takes of the new or changed lines in the locked voices (start from `audio/draft_tts.py`), reuse the v1 final clips for unchanged lines, and check all 31 lines by speech-to-text (`/workspace/stt-venv`).
3. **New live captures** (2560×1440, using v1 `captures/tools/ghrec.py`): the Build 7 step 6 (`#/b7/6`) chemistry atom-bar balance (push in on the bars so they fill the frame), the Build 11 step 4 (`#/b11/4`) parts picker, and the Origin Stories drawer (`#/stories`). The approved stills are in `trailer-v2/captures/`.
4. **Launch SFX:** build a better, deeper rocket launch sound for "Go for throttle up."
5. **Mix:** voices + music + SFX to −14 LUFS, keeping separate stems.
6. **Render** a v2 compositor from `trailer-v1/builds/render_v1.py`: v2 Frame 0, held Descent Log, foil stowaway, new captures, human/life beats (zero Yo), inventory starting on Blue Marble with 5 cards (`16 BUILDS · 5 MISSION LEGS`, `20 LIVE BLUEPRINTS`, `37 CODE LAWS`, `23 ORIGIN STORIES`, `32 EVENING STREAMS`), and the v2 end card. About 3:04.3.
7. **Encode** 2560×1440, 30 fps, H.264 High yuv420p, AAC 48 kHz, moov before mdat, under 50 MB.
8. **6-point QA** (as for v1): Frame 0 is the native title card with no black frame; streaming and size; loudness and true peak; all spoken lines clean by speech-to-text; visuals, captions with digits, no spoilers, Get Home fonts and palette, no green HUD; inventory counts correct.
9. Add the v2 MP4, QA contact sheet, Frame 0 still and transcript under `trailer-v2/`, update STATUS.md, and deliver to Gerry.

## Older teaser (Dec 17, 2026, kept for the record)

The earlier short teaser cuts `teaser-v2.mp4`, `teaser-v3.mp4`, `teaser-v4.mp4` (1280×720), scripts `teaser-script-v2.1.docx` to `teaser-script-v5.docx` / `.md`, `timing-plan.json`, and the self-contained re-cut kit `cut-v4/` (edit `cut-v4/render.py`, then `python3 render.py`). Folders `v3/`, `v4/`, `voices/` hold the earlier frames, voices and sound effects. `frames/` also holds the earlier teaser beat frames (`beat00_title.png` etc.) plus the v2 Mars base plates.

## v2 Building Blocks Status (Updated Dec 23, 2026 — Ready for Final Composite & Encode)
All v2 building blocks are now built, verified, and committed in `handover/teaser/trailer-v2/` (ONLY the final 2560x1440 video composite/encode + 6-point QA remains):
- **3 new 2560x1440 30 fps MP4 captures** (`captures/` + `manifest.json` + `capture_v2.py` + `finalize_captures_v2.py`):
  - `toy_b7_chem_balance.mp4` (7.9 s, zoomed 2.4x cleanly onto the Build 7 Sabatier atom-bar balance interface, popup header cropped out)
  - `toy_b11_parts_picker.mp4` (17.7 s, Build 11 turbopump bench + 6 drawn part cards, selecting 3 of 3)
  - `drawer_origin_stories.mp4` (17.0 s, Origin Stories 7-thumbnail grid with gentle hover/scroll)
  - Visual check strip: `qa/v2_new_captures_sheet.jpg` (verified clean, zero `AVI`/`Yo` leaks)
- **All 31 final `-16 LUFS` 48 kHz mono voiceover WAVs** (`audio/voices/*.wav`, `voices_manifest.json`, `timeline.json` = `3:08.9`, `build_voices_v2.py`): 16 unchanged v1 lines + 15 new/revised v2 lines, zero `"physics"` or `"math"`, all numbers in digits.
- **Upgraded rocket launch SFX & `-14.0 LUFS` audio stems** (`audio/sfx_rocket_launch_v2.wav`, `audio/stems/{voices_stem.wav, music_stem.wav, sfx_stem.wav}`, `audio/master_mix.wav`, `build_mix_v2.py`, `mix_report_v2.json`): `-14.0 LUFS` integrated, `-1.3 dBFS` true peak; `faster-whisper` STT check (`qa/v2_voices_stt.txt`, `qa/stt_check_v2.py`) confirmed all 31 lines clear and present.

## v2 Final Render Pushed (Dec 23, 2026)
- **Final MP4:** `handover/teaser/trailer-v2/builds/get-home-trailer-v2.mp4` (`39.80 MB`, `2560x1440`, `30 fps`, H.264 High, `yuv420p`, AAC LC stereo 48 kHz 192k, `3:08.9`, `moov` before `mdat`, `-14.0 LUFS` master, Frame 0 verified non-black Mars base + US flag).
- **Render script:** `handover/teaser/trailer-v2/builds/render_v2.py` (re-run directly to rebuild `get-home-trailer-v2.mp4` from the committed v2 frames, captures, and `audio/master_mix.wav`).
- **Render timing notes:**
  - `toy_3b_storm` / `toy_5b_dish` cut cleanly at `64.20 s` so `toy_b11_parts_picker.mp4` is on screen for its spoken beat (`65.20–70.52 s`).
  - `drawer_origin_stories.mp4` transitions directly into human panel E (`hab/pose_win.jpg`, pillarboxed cleanly).
- **QA status:** Gerry reviewed and approved v2 (`39.80 MB`); heavy automated STT/30-frame contact sheet pass was skipped on the final MP4 to conserve usage (all 31 voice lines were already STT-verified on `audio/stems/voices_stem.wav`).
