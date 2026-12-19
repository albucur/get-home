# GET HOME — Overnight Log

## Build 3 · Keep the Lights On (BUILD 0.8.0 · v08.0) — Dec 19, 2026 (staging only, not published)

### What was built
- **Build 3 at `#/b3/1` … `#/b3/7`** (`chapters/power/b3.js`, `b3-data.js`, `b3.css`):
  1. Dust Storm & Bus Overload: storm crisis, Dad memory beat, M11 hardware picker (right answer in position 3), bus relays and heavy cable cost 3 parts.
  2. Toy 3A String Builder: series / 2×3 hybrid / parallel, cable gauge and length, live I²R cable heat (parallel 24 V loses 1,650 W; series 144 V loses 46 W).
  3. Toy 3B State Machine & 10-Sol Storm: DAY / NIGHT / STORM load masks and trigger rules, Musk Step 2 "delete" the dead weather mast (+1 relay part), 10-sol storm run to STATUS GREEN with a 34% battery floor.
  4. Storm Hit & Branch Breaker: conditional Build 1 B "Weaker storm shelter" Risk Card callback (bracing it sets the card to REDUCED), Yo's power-strip overload (18 A > 15 A branch breaker).
  5. Long-Term Power Plan trade-off (A big solar / B RTG / C hybrid), post-commit RISK CARD pop-up (OPEN, no future spoiler), Mom's sunscreen message.
  6. Got It quiz (right answer in position 3, all 4 explanations on a first-try right pick) + More for My Notes (2 concept questions, scrambled).
  7. Grid Nominal wrap: Build 3 laws decrypted in THE CODE (Ohm & I²R, Finite State Machine, Sun Angle).
- **Main Deck:** Leg 2 (Power & Comms) silo now links BUILD 3 once Build 2 is done (or Demo Mode); DONE checkmark after finishing.
- **THE CODE:** 3 new Build 3 law cards; new KAY holo pop-up tools **OHM & I²R** (slide 24 / 72 / 144 V, see current and cable heat fall) and **STATE MACHINE** (tap triggers or slide through DAY / NIGHT / STORM, see which loads stay on).
- **Units:** tappable A, Ω, Wh, kWh, Ah added.
- **Audio:** 17 new Build 3 voice MP3s; new SFX `wind.mp3` (storm) and `sag.mp3` (brownout/overload), plus existing alarm, breaker, ok, beep, tap. Sound cues stay out of the TTS text.
- **Version:** `BUILD 0.8.0 · v08.0`; version checks in m4, m14, m15, m16 updated.

### Regression cleanup (final pass)
- The Ohm and State Machine pop-ups left by the previous pass used the wrong argument order (`build(d)` instead of `build(T,d,h)`), which crashed m1. They were rewritten in the standard KAY holo pop-up layout (drawing, LIVE cue, value line, slider, CLOSE).
- `tests/m14.test.mjs`, `m15.test.mjs` and `m16.test.mjs` had been cut short (about 200 lines of checks removed). They were restored from v07.2 in full; only their version checks now expect 0.8.0.
- m13 had no failure in the final run (42 PASS).

### Art
- **Reused earlier generated art** (byte-identical copies of older swatches): `b3_dust_storm.jpg` (swatches-r5 `dust_storm`), `b3_kestrel_rtg.jpg` (swatches-r5 `lander_found`), `b3_night_brownout.jpg` (swatches-r7 `night_brownout_final`), `b3_night_lit.jpg` (swatches-r7 `night_lit_clean`), `b3_pose_panel.jpg` (swatches-r7 `pose_panel_c`).
- **Newly generated:** `b3_power_bench.jpg`, `b3_yo_breaker.jpg`. Both backed up in the store at `get-home/v08-art/`.

### Assumptions / decisions not written in the script (please confirm)
1. Build 3 follows the later Build 3 content used for the build (7 screens, Yo breaker beat, Mom sunscreen message, hybrid Option C), which differs in places from the Dec 17 draft `docs/scripts/build3-script.md` (21 beats, "Yohan left out", separate Sol Simulator stress test and Stories/Design Review beats). Please check the flow against the version you intend.
2. Build 3 opens from the Leg 2 silo once Build 2 is done, or any time in Demo Mode.
3. The Ohm pop-up uses the card's example numbers: 1,200 W load, 0.66 Ω cable, 24 / 72 / 144 V.
4. The State Machine pop-up shows a teaching example: DAY all 4 loads on (2,700 W); NIGHT sheds grow lights and welder; STORM sheds the welder and keeps the grow lights on (the script's pass rule says "the lights hold through the storm"). The card's own example text says the storm sheds the grow lights too — these two disagree, so please pick one.
5. Build 1 B storm-shelter callback appears only for players who picked Build 1 option B (as in the draft script, Conflict 3).
6. Stories for Build 3 (Opportunity, Kilopower) are not written in the Master File, so no story stage was built.

### Testing for Gerry (iPad landscape)
- Play Build 3 from the Main Deck Leg 2 silo, stages 1–7, and check pacing and dialogue.
- Toy 3A: compare parallel vs series and watch the cable-heat number.
- Toy 3B: set the state masks, delete the dead mast, run the 10-sol storm.
- Stage 4: with a Build 1 B save, check the storm-shelter callback and bracing.
- Stage 5: commit each option A / B / C and check the Risk Card pop-up.
- THE CODE: open the Build 3 cards and try the OHM & I²R and STATE MACHINE pop-ups.
- Sound: storm wind, alarm, sag/brownout, breaker trip; muted play still shows cues.

---

## Build 4 · Don't Freeze (`BUILD 0.9.0 · v09.0`)
- **What was built:** Complete 6-stage Build 4 (`#/b4/1..6`) in `chapters/power/b4-data.js`, `b4.js`, `b4.css`, plus Code Law #7 (`heat_paths`) in `data/code-cards.js`, its interactive KAY holo pop-up (`heat3`) in `assets/js/kit/tools-extra.js`, takeaway note `t_b4_quiz` in `data/notes.js`, Main Deck Leg 2 unlocking & progression in `assets/js/kit/deck.js`, Demo Mode hooks in `assets/js/kit/demo.js`, and Playwright suite `tests/m18_build4.spec.js`.
- **Art reused vs. newly generated:**
  - *Reused:* Intro M11 inventory tiles (`tile_tool.jpg`, `tile_cartridge.jpg`, `tile_kevlar.jpg`, `tile_clamps.jpg`) and existing KAY portraits (`kt01_neutral_listening.jpg`, `kt02_dry_smirk.jpg`, `kt04_grudging_approval.jpg`).
  - *Newly generated (3 images, `1280×720`, backed up to `v09-art/`):* `b4_frost_hull.jpg` (frost-rimmed viewport + probe bolted to cold aluminum hull rib + glowing heater bay), `b4_yo_gelpack.jpg` (canonical 9-year-old Yo taping a blue medical gel pack onto the wall thermostat with open med kit nearby), and `b4_mylar_hab.jpg` (Hollywood day-for-night Mylar-wrapped Nostos hab with understated US flag + rover).
- **Audio:** 16 new TTS voice MP3s (`b4_s1_alarm` through `b4_s4_avi`, including Kokoro `am_santa` for Dad Memory; all SFX/stage-direction cues stripped from TTS) + 2 new WebAudio SFX (`relay.mp3`, `frost.mp3`).
- **Assumptions / decisions logged:**
  - Added an explicit `HEATER: AUTO / OFF` toggle in the Stage 2 simulator so players can directly run KAY's scripted *"crank insulation up and turn the heater off — insulation buys time, not heat"* experiment without losing the green-lock path.
  - Provided both pointer-drag on the Thermostat Probe track AND accessible quick-place buttons (`Hull Cold Bridge`, `Cabin Center Air`, `Beside Heater Bay`) so touch, mouse, and keyboard play all feel effortless.
  - Used `en-US-AnaNeural` (+6%/+6Hz) for Yo's Stage 3 line to match bright 9-year-old energy.
- **Anything set aside:** None — every single control, readout, callback, and beat from Full Game Script Rev 2 (pp. 28–30) was implemented in full.
- **Playtest areas for Gerry:**
  1. **Stage 2 Simulator (`#/b4/2`):** Try cranking insulation to 15 cm with Heater OFF (watch the curve still cool, just slower), toggle `THERMAL CAM: ON` to see the airlock cold bridge, drag the Thermostat Probe pin across all 3 spots, and watch the 3 colored arrows + duty cycle drop from 100% red to green.
  2. **Stage 3 Yo's QA Beat (`#/b4/3`):** Check Yo's likeness in `b4_yo_gelpack.jpg`, verify the Dad Memory voice and that the white Message lamp stays OFF.
  3. **Stage 4 Trade-Off (`#/b4/4`):** Test committing Single Probe to verify the `RISK CARD` pop-up (`OPEN`, zero `COMES DUE IN` spoiler) and the `VIEW RISK CARD` button, and check the Build 3 RTG 20% bonus line when Build 3 Option B is active.
  4. **Code Law #7 Holo Pop-up (`#/b4/6` or THE CODE):** Open `Three Heat Paths & Sensor Redundancy` and launch the `Three heat paths` KAY holo pop-up.
- **Test results:** All 18 Playwright suites (`m1`–`m18`) at `1180×820`: **1,102 PASS, 0 FAIL**.
