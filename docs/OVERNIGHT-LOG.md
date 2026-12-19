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
