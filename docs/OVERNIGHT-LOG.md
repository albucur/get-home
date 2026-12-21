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

## Medical Interlude (`MED`) & Build 5: Phone Home (`BUILD 0.10.0 · v10.0`)
- **What was built:**
  - **Medical Interlude at `#/med/1` … `#/med/4`** (`chapters/power/med-data.js`, `med.js`, `med.css`), Full Game Script Rev 2 pp. 31–33:
    1. Sol 17 Morning galley: Yo's mild fever (38.3 °C, vitals 99% green), KAY's "think structurally".
    2. **7-Step Structured Diagnosis Board:** 7-step tracker, 4 evidence pins (drag or tap to pin), 4 hypothesis cards (A bad cabin air and B hypothermia eliminated, C dusty frost tummy bug confirmed, D ordinary viral bug monitored), Yo's sample-bag confession, Surgeon's weight-based dose card (20 / 28 / 45 kg → 200 / 280 / 450 mg), care protocol, 2-hour verify, Step 7 debrief (sample bags on the top shelf). 0 parts spent, no Risk Card.
    3. Scrambled Got It quiz (right answer in position 3, all explanations shown) + More for My Notes.
    4. Wrap with `START BUILD 5 · PHONE HOME ▸`.
  - **Build 5 at `#/b5/1` … `#/b5/7`** (`chapters/power/b5-data.js`, `b5.js`, `b5.css`), Rev 2 pp. 34–37 + p. 8 conditional Nearby-Cache Digging Panel:
    1. Dead carrier crisis + scrambled M11 picker (transistor driver right, position 3, −3 parts).
    2. **Toy 5A Transistor Switch Board:** 0–5 V base slider (switches above 0.7 V), collector bus buttons, live current-flow drawing and load meter.
    3. **Toy 5B Kepler Refresher & Dish-Scan Loop:** 0–26 month calendar slider (Earth/Mars ellipses, distance, light delay, 1/d² bar); beam 30° / 10° / 2°, step 1° / 2° / 5°, WHILE/FOR scan with live sky heatmap and SNR; lock at (48°, 22°).
    4. Yo's light-delay mic test.
    5. Dish plan A / B / C (A logs OPEN Risk Card "Hair-trigger dish pointing" via post-commit pop-up; C −2 parts or +3 sols, with the conditional digging panel), Houston relay on the white Message lamp, Mystery **Clue Step 2** (14:02 vs 14:19).
    6. Scrambled Got It quiz + More for My Notes (2 concept questions).
    7. Wrap: Code Laws #8 (Inverse-Square Signal Drop & Light Delay) and #9 (Loop with Condition) decrypted, each with a KAY holo pop-up (`invsq`, `scanloop`).
  - **Main Deck:** new `MED` item in the Leg 2 silo; Build 4 → MED → Build 5 progression (Demo Mode opens all); footer steps `LEG 2 · MED INTERLUDE LIVE` → `LEG 2 · BUILD 5 LIVE` → `LEG 2 · ALL BUILDS COMPLETE`.
  - **Units:** tappable mA, dB, dBm, AU added.
  - **Audio:** 29 new voice MP3s (11 MED, 18 Build 5, incl. Houston and the digging beat; SFX cues stripped from TTS). 5 new SFX: `medbeep`, `carrier`, `static`, `servo`, `clang`.
- **Art reused vs. newly generated:**
  - *Reused:* `assets/art/yohan/yohan_grin.jpg` (MED wrap) and `assets/art/hab/b1_bootprint.jpg` (digging panel).
  - *Newly generated (5 images, `1280×720`, backed up to persistent store `v10-art/`):* `med_yo_galley.jpg`, `b5_comms_dish.jpg`, `b5_transistor_bench.jpg`, `b5_yo_mic.jpg`, `b5_dish_lock.jpg` (the two exterior dish shots carry an understated US flag, per their alt text).
- **Assumptions / decisions logged:**
  - MED is its own Leg 2 deck item between Build 4 and Build 5, and Build 5 opens only after MED is finished (or in Demo Mode).
  - MED evidence pins can be dragged onto a hypothesis or tapped then tapped onto it, so touch play is easy.
  - Leg 2 footer text after Build 5 reads `LEG 2 · ALL BUILDS COMPLETE`.
  - Test fixes in the wrap-up: `tests/m4.test.mjs` still expected version 0.9.0 and now expects 0.10.0. `tests/m1.test.mjs` checks that every KAY pop-up is "live" by moving a slider or stepper; the new `scanloop` pop-up only has step buttons, so m1 now clicks an unselected button in a pop-up that has no slider. No game behavior changed by either fix.
- **Anything set aside:** None known.
- **Playtest areas for Gerry:**
  1. **MED Stage 2 (`#/med/2`):** Pin all 4 evidence cards, eliminate/confirm hypotheses, try the 20 kg and 45 kg doses, then the correct 28 kg → 280 mg dose, verify after 2 h and run the debrief. Check Yo's likeness in `med_yo_galley.jpg`.
  2. **Build 5 Toy 5A (`#/b5/2`):** Slide the base voltage through 0.7 V and switch collector buses; check the current-flow drawing reads clearly.
  3. **Build 5 Toy 5B (`#/b5/3`):** Slide the Kepler calendar; try a 5° step with the 2° beam (should skip Earth) and a 2° step (should lock); check the heatmap.
  4. **Build 5 Stage 5 (`#/b5/5`):** Commit Option A and check the Risk Card pop-up (OPEN, no spoiler); try Option C and the digging panel; check the Houston Message lamp and Clue Step 2.
  5. **THE CODE / Stage 7 (`#/b5/7`):** Open Code Laws #8 and #9 and their holo pop-ups.
  6. **Main Deck:** Play Build 4 → MED → Build 5 and check NEXT / DONE badges and the footer text; listen to the new voices and SFX.
- **Test results:** All 19 Playwright suites (`m1`–`m19`) at `1180×820`: **1,156 PASS, 0 FAIL**.


## Leg 2 Recap (`BUILD 0.10.5 · v10.5`) — Dec 19, 2026 (staging only, not published)
- **What was built:**
  - Leg 2 Recap at `#/recap/power`, reusing the Leg 1 recap screen: pinned Leg 2 notes on the left, Avi's recap and two scrambled quick checks on the right, then `✓ LEG 2 · POWER & COMMS COMPLETED`.
  - Main Deck Leg 2 silo: footer `LEG 2 RECAP · AFTER BUILD 5` until Build 3, Build 4, MED and Build 5 are done, then `LEG 2 RECAP ▸` as the orange NEXT step (Demo Mode shows it any time); after the recap `✓ LEG 2 RECAP · COMPLETED`, the `LEG 2 COMPLETED` silo badge, and NEXT moves to Leg 3.
  - Avi's Notes links the finished Leg 2 recap.
  - Fix: pinned notes showed the literal `{P}` name placeholder; note text now goes through the player-name helper.
  - Fix: Demo Mode `SHOW ANSWER` on the Leg 2 recap used the Leg 1 checks; it now uses the open recap's checks.
  - Fix: on the completed recap, the `▼ MORE` cue and bottom fade covered the bottom of the `COMPLETED` banner. The right-hand recap panel now keeps 60 px of space below the banner (Leg 1 and Leg 2).
- **Art reused vs. newly generated:** no new art; the recap reuses the notes board and the existing recap screen. No new audio.
- **Assumptions / decisions logged (please confirm):**
  1. **Next up:** after the Leg 2 Recap comes the **Hermes Resupply Manifest** interlude with **Formal Risk Review #2**, per Full Game Script Rev 2 p. 38. It is not built yet.
  2. **Leg 2 recap wording:** the script has no written Leg 2 recap text, so Avi's three recap paragraphs and the two quick checks were written in the style of the Leg 1 recap, using the Leg 2 takeaways (higher voltage and cable heat, state machine, three heat paths and lying sensors, structured diagnosis, inverse-square signal and sky-scan loop, Clue Step 2). Right answers are in positions 3 and 2.
  3. **`{P}` name-placeholder fix:** pinned notes on the recap board and notes board now show the player's name in place of `{P}`.
  4. Leg 2 counts as complete only after the recap's two checks are passed, and the recap needs MED done as well as Builds 3–5 (or Demo Mode).
  5. In Demo Mode the Leg 2 silo footer shows the jumpable `LEG 2 RECAP` button instead of the old progress text (e.g. `LEG 2 · MED INTERLUDE LIVE`). The m18 test runs in Demo Mode, so its footer check was updated to match.
- **Anything set aside:** None.
- **Playtest areas for Gerry (iPad landscape):**
  1. **Main Deck:** finish Build 5 and check the `LEG 2 RECAP ▸` button is the orange next step; before Build 5 check the `AFTER BUILD 5` footer.
  2. **Leg 2 recap (`#/recap/power`):** read Avi's recap wording, try a wrong answer on each check, then pass both; check the COMPLETED banner is fully visible and not covered by `▼ MORE`, including after scrolling.
  3. **After the recap:** Main Deck shows `LEG 2 COMPLETED` and NEXT on Leg 3; reopening the recap shows it complete; Avi's Notes links it.
  4. **Names:** pinned notes show the player's name, not `{P}` (e.g. the Dad three-foot-world note).
  5. **Leg 1 recap (`#/recap/hab`):** still works and its COMPLETED banner is unobstructed.
- **Test results:** All 20 Playwright suites (`m1`–`m16`, `m17_build3`, `m18_build4`, `m19_build5`, `m20_leg2recap`) at `1180×820`: **1,194 PASS, 0 FAIL**.

## Hermes Resupply Manifest & Formal Risk Review #2 (`BUILD 0.10.8 · v10.8`) — Dec 19, 2026 (staging only, not published)
- **What was built:**
  - `#/hm/1..7`: Stage 1 Sol 22 evening scene (hoodie off the list), Stage 2 22-crate Knapsack board (greedy 435 kg / 65 kg stranded vs manual 495 kg), Stage 3 Expected-Value ship picker (92 vs 75), Stage 4 Formal Risk Review #2 (SCORE = L × I), Stage 5 Yo's hidden note, Stage 6 scrambled Got It quiz + More for my notes, Stage 7 wrap.
  - Code Law #10 (Knapsack Packing & Expected Value) in THE CODE with the `TOOLS.knapsack` holo pop-up.
  - Main Deck `HERMES · Resupply Manifest` item after Build 5; the Leg 2 Recap now waits for Hermes.
  - Demo Mode support on all Hermes stages.
  - 13 TTS voice MP3s (`hm_s1_*` … `hm_s5_*`); existing tap/ok/tape/send SFX reused.
  - Art: reused `resupply_landing.jpg` as `assets/art/hab/hm_resupply_landing.jpg`, backed up in the persistent store `v108-art/`. No new art generated.
  - Wrap-up fixes: `MORE FOR MY NOTES` crash (`mo is not defined`, misplaced `)` in `hm.js`); quiz options now 20px (were overridden to 17px); crate names renamed to `Sensor pack spares` and `Battery pack` so the banned word never appears; `tests/m21_hermes.spec.js` finished: the Stage 1 (and Stage 6 More-for-notes) right-hand dialogue column is allowed to scroll inside its panel, provided the `▼ MORE` control is visible and the page itself does not scroll.
- **Decisions logged for Gerry (please confirm):**
  1. Avi's line says the fast ship "shaves six sols", while Sol 162 vs Sol 176 is 14 sols. The script's wording is kept verbatim for Gerry to decide.
  2. The script gives no payoff numbers for the ship EV choice; both ships use a payoff of 100 (EV 92 vs 75).
  3. The 22-crate weights were tuned so greedy packing hits 435 kg (65 kg stranded) and manual packing reaches 495 kg. The 3 medium crates map to the scrubber, thermal-sensor and dish-pointing risk cards; only logged cards flip to `REDUCED`, and if none were logged the review shows the 2 Review #1 baseline cards as a fallback.
  4. The reused `resupply_landing.jpg` (`assets/art/hab/hm_resupply_landing.jpg`) has no US flag yet; flagged for a targeted edit if Gerry wants one added.
  5. The Stage 1 bottom-bar prompt was shortened to `"TAKE THE HOODIE OFF THE LIST"` so it never clips.
- **Anything set aside:** None.
- **Playtest areas for Gerry (iPad landscape):**
  1. **Main Deck:** after Build 5, check the `HERMES · Resupply Manifest` item is the next step and the Leg 2 recap footer says `AFTER HERMES MANIFEST`; after Hermes, the recap opens.
  2. **Stage 1 (`#/hm/1`):** read the scene, scroll the right-hand column with `▼ MORE`, check the cost formulas sit on their own lines, take the hoodie off, listen to the voices.
  3. **Stage 2 (`#/hm/2`):** run GREEDY (435 kg), then pack manually to 495 kg; check crate labels are readable.
  4. **Stage 3 (`#/hm/3`):** pick each ship; check EV 92 vs 75 and the six-sols wording.
  5. **Stage 4 (`#/hm/4`):** check which risk cards show `REDUCED`, and the no-logged-cards fallback.
  6. **Stage 5 (`#/hm/5`):** find Yo's note in the sensor foam.
  7. **Stage 6 (`#/hm/6`):** quiz option size (20px), open `MORE FOR MY NOTES`, solve both concept questions.
  8. **Stage 7 / THE CODE:** wrap art (flag question), open Code Law #10 and the KNAPSACK holo pop-up.
  9. **Demo Mode:** step through `#/hm/1..7`.
- **Test results:** All 21 Playwright suites (`m1`–`m21`) at `1180×820`: **1,298 PASS, 0 FAIL** (m21: 96 PASS, 0 FAIL).

## Build 6 — Find Water · Leg 3 First Build (`BUILD 0.11.0 · v11.0`) — Dec 19, 2026 (staging only, not published)
- **What was built:**
  - `#/b6/1..7` in `chapters/fuel/b6-data.js`, `b6.js`, `b6.css`: Stage 1 crater opening + Fourth-Wall Slip `J-4W1` + Eureka #3 + Dad Memory (`Slow is smooth, and smooth is fast`) + scrambled M11 picker; Stage 2 Toy 6A (A-frame cable angle `10°–85°` with live force-vector triangle & snap overload, meshing turning winch gears `1:1/3:1/6:1/12:1`, motor torque limit slider `60–140 N·m`, lift load toggle `1,200 N / 2,000 N`, constant Work Joules bar); Stage 3 Yo's backwards jumper-cable QA beat; Stage 4 Toy 6B (polarity flip switch, fuse & diode slots with spark-and-pop vs silent block, electrolysis current slider `0–20 A`, exact `2:1` H₂:O₂ bubbling tubes); Stage 5 Expected-Value water-source comparator + Option A `OPEN` Risk Card popup (`Winch cable fatigue`, zero `COMES DUE IN` spoiler) + Option C Split Lander Tanks (`WATER` share only, `OXIDIZER` untouched for Build 7); Stage 6 scrambled Got It quiz (20px / 0.78 opacity, all 4 explanations on first try) + `More for my notes` (3 scrambled concept questions); Stage 7 wrap + Code Laws #11–#13.
  - Code Laws #11 (`c11_trig`), #12 (`c12_gear`), #13 (`c13_elec`) + `PW_SC_ORDER` update + 3 interactive KAY holo pop-ups (`TOOLS.aframe`, `TOOLS.winch`, `TOOLS.electrolysis`).
  - Main Deck Leg 3 `BUILD 6 · Find Water` unlock & completion checkmark; `N·m`, `J`, `mL` clickable units; Demo Mode support.
  - 14 new TTS voice MP3s (13 `edge-tts` + 1 Kokoro `am_santa` Dad Memory, SFX cues stripped) + 4 new SFX MP3s (`snap`, `gear`, `spark`, `bubble`).
- **Art reused vs. newly generated:**
  - Checked all repo & store art first; existing `ice_miner.jpg` / `ice_melt.jpg` / `tanks.jpg` swatches were portrait `864×1152` (3:4), so per no-cropping rules, generated **3 new 16:9 `1280×720` panels** in `assets/art/fuel/` and backed them up to persistent store `v11-art/`:
    1. `b6_crater_drill.jpg` (Avi & Yo in EVA suits at crater rim above stalled drill rig + rover with understated US flag)
    2. `b6_yo_jumper.jpg` (Yo in youth EVA suit clipping red jumper backwards + spark/popping glass fuse)
    3. `b6_aframe_hoist.jpg` (steep A-frame rover hoist lifting crater ice block + understated US flag on rover & distant Mars base/Kestrel)
- **Assumptions / decisions logged for Gerry:**
  1. **Expected-Value water yields/probabilities (Stage 5):** The script gives qualitative EV trade-offs without fixed kg/probability numbers; used Option A `4,000 kg × 0.85 = 3,400 kg`, Option B `2,400 kg × 0.96 = 2,304 kg`, Option C `2,800 kg × 0.98 = 2,744 kg` so Option A has the highest EV while Option C stays attractive without locking out Build 7's oxidizer share.
  2. **Toy 6A physics numbers:** Set cable snap limit at `1,450 N`, ice block `1,200 N`, stalled drill rig `2,000 N`, lift height `30 m` (constant Work `36,000 J` / `60,000 J`), drum radius `0.40 m`, so `12°` snaps cleanly and `>= 55°` + `6:1` or `12:1` puts both tension and torque into green.
  3. **Targeted art polish flag:** In `b6_yo_jumper.jpg`, Yo's face/suit/spark look great, but his hand holding the red alligator clip rendered bare instead of gloved in an EVA glove. Kept as-is per token conservation; flagged here for a quick targeted edit if Gerry wants a white EVA glove painted over the hand.
- **Anything set aside:** None.
- **Playtest areas for Gerry (iPad landscape):**
  1. **Main Deck:** after Leg 2 completes, confirm `BUILD 6 · Find Water` unlocks as NEXT in Leg 3 and gets its DONE checkmark after Stage 7.
  2. **Stage 2 Toy 6A (`#/b6/2`):** drag angle from `12°` (snap!) past `55°` (green), toggle `Ice Block` vs `Stalled Drill Rig`, swap gear ratios `1:1 → 3:1 → 6:1 → 12:1` and verify gears turn slower while Work stays constant.
  3. **Stage 3 & 4 (`#/b6/3–4`):** test Yo-Backwards WITHOUT diode (fuse blows + spark SFX), replace fuse, snap in diode, test Yo-Backwards (silent 0 A block), then flip Forward and pump electrolysis to verify exact `2:1` H₂:O₂ tubes.
  4. **Stage 5 (`#/b6/5`):** test Option A Risk Card popup (explicit `RISK CARD` header, `OPEN` badge, no `COMES DUE IN` spoiler, `VIEW RISK CARD` reopen) and Option C Split Lander Tanks banner.
  5. **Stage 6 & 7 (`#/b6/6–7`):** verify Got It quiz option sizing (20px / 0.78), all 4 explanations on first-try pick, `More for my notes` (3 concept questions), and all 3 new KAY holo pop-ups (`aframe`, `winch`, `electrolysis`).
- **Test results:** All 22 Playwright suites (`m1`–`m22`) at `1180×820`: **1,355 PASS, 0 FAIL** (`m22_build6`: 42 PASS, 0 FAIL).

## Build 7 — Fuel Factory · Leg 3 Second Build (`BUILD 0.12.0 · v12.0`) — Dec 19, 2026 (staging only, not published)
- **What was built:**
  - `#/b7/1..6` in `chapters/fuel/b7-data.js`, `b7.js`, `b7.css`: Stage 1 propellant shed opening + scrambled M11 hardware picker; Stage 2 Atom Kitchen simulator with all 6 scripted controls/links (`CO₂` slider, `H₂` slider, `Reactor Heater` watts slider, `Water-Recycle Loop` toggle, `O₂-Margin Top-Up` selector, live coupling to Build 3 kW & Build 6 ice reserve) plus live animated SVG, exhaust vent puffs, atom counters, limiting-reagent tag, green O₂-margin bar (`≥ 3.5:1`), `kWh/kg` readout, and sols-to-fill forecast; Stage 3 Yo's `< 1.23 V` electrolyzer brownout QA stress test; Stage 4 O₂-margin trade-off (Option A clean +2 sols, Option B MOXIE `OPEN` Risk Card `R-06` "Hot catalyst wear" with explicit `RISK CARD` header & zero `COMES DUE IN` spoiler, Option C Kestrel dedicated `OXIDIZER` share never greyed out) + 4-item `PARTS −4` shortage cliffhanger into Build 8; Stage 5 scrambled Got It quiz (20px / 0.78 opacity, all 4 explanations on first try) + `More for my notes` (2 scrambled concepts); Stage 6 wrap + Code Law #14 (`bal_sab` + `o2margin` holos).
  - Attached brand-new interactive `TOOLS.o2margin` KAY holo pop-up alongside `bal_sab` on Code Law #14 (`sabatier`, `ch: 7`) in `data/code-cards.js` & `assets/js/kit/tools-extra.js`.
  - Main Deck Leg 3 `BUILD 7 · Fuel Factory` unlock & completion checkmark; Demo Mode support.
  - 16 new Build 7 TTS voice MP3s (`edge-tts`, SFX cues stripped); reused existing WebAudio SFX (`hum`, `hiss`, `bubble`, `relay`, `sag`, `alarm`, `ok`, `beep`, `tap`).
- **Art reused vs. newly generated:**
  - Checked all repo & store art first; no existing 16:9 propellant shed or Yo brownout art existed, so generated **2 new 16:9 `1280×720` panels** in `assets/art/fuel/` and backed them up to persistent store `v12-art/`:
    1. `b7_fuel_shed.jpg` (propellant shed with Sabatier reactor, blue crater-water tank, glass electrolyzer, white methane tank with red warning bar, Mars hab & understated US flag outside; reused cleanly on Stage 1 & Stage 6)
    2. `b7_yo_brownout.jpg` (character-kit locked Yo & Avi at the electrolyzer bench during the `< 1.23 V` brownout prank)
- **Assumptions / decisions logged for Gerry:**
  1. **Banned-word substitution in Stage 4 Parts Shortage Alarm:** The Rev 2 PDF alarm lists item (4) as `THERMAL SENSOR MODULE`. To strictly honor the banned-word rule (`module` never appears in code, UI, labels, or docs), item (4) is worded `THERMAL SENSOR UNIT` on screen and in TTS.
  2. **Atom Kitchen numerical scaling:** Set `CO₂` `1` to `12` mol/hr, `H₂` `4` to `32` mol/hr, optimal heater `600` to `1000` W (`300` to `400 °C`), Sabatier + water recycle O/F = `2.0:1`, and Extra Electrolysis / MOXIE top-up bringing O/F to `3.6:1` / `3.7:1` (`≥ 3.5:1` green) so every stoichiometry & energy-per-kg coupling behavior is crisp and intuitive.
  3. **Code Law #14 card reuse:** The `sabatier` card (`ch: 7`) and `bal_sab` equation balancer already existed in `sourcecode-data.js` & `PW_SC_ORDER`; kept it intact so `m1`–`m5` stay green, updated `PW_SC_BUILDS[7]` to `BUILD 7 · FUEL FACTORY`, and attached our new `o2margin` interactive KAY holo pop-up directly to it.
- **Anything set aside:** None.
- **Playtest areas for Gerry (iPad landscape):**
  1. **Main Deck:** after Build 6 completes, confirm `BUILD 7 · Fuel Factory` unlocks as NEXT in Leg 3 and gets its DONE checkmark after Stage 6.
  2. **Stage 2 Atom Kitchen (`#/b7/2`):** watch excess CO₂ vent at initial `8 CO₂ / 12 H₂` (`LIMITING REAGENT: H₂`), balance `1:4` (e.g. `6 CO₂ / 24 H₂`), flip `Water-Recycle Loop` ON, select `Extra Electrolysis` or `MOXIE`, and verify the O₂-margin bar turns green and sols-to-fill responds to Build 3 kW & Build 6 ice.
  3. **Stage 3 (`#/b7/3`):** trigger Yo's prank (`0.85 V < 1.23 V` brownout alarm) and restore power above `1.23 V`.
  4. **Stage 4 (`#/b7/4`):** verify Option C (Kestrel dedicated `OXIDIZER` share) is never greyed out even if Build 6 used Kestrel's water share; test Option B `OPEN` Risk Card `R-06` popup (explicit `RISK CARD` header, zero `COMES DUE IN` spoiler, `VIEW RISK CARD` reopen) and the 4-item `PARTS −4` shortage cliffhanger.
  5. **Stage 5 & 6 (`#/b7/5–6`):** verify scrambled Got It (20px / 0.78, all 4 explanations on first try), `More for my notes` (2 scrambled concepts), and both Code Law #14 holo pop-ups (`bal_sab` + `o2margin`).
- **Test results:** All 23 Playwright suites (`m1`–`m23`) at `1180×820`: **1,396 PASS, 0 FAIL** (`m23_build7`: 37 PASS, 0 FAIL).

### Build 8 · Code the Rover Brain (`BUILD 0.13.0 · v13.0`) — Sol 72 Morning
- **Built:** Full 7-stage Build 8 (`#/b8/1`..`#/b8/7`), real 16×12 Mars grid pathfinding engine (DFS, BFS, Dijkstra, A* + live heuristic weight slider), Yo’s dry-erase marker & bad-heuristic sand-trap QA beat, visual 4-crate TSP map (Greedy `4% RED` crossing X → 2-opt swap `28% GREEN` + order preview), mod-10 checksum ridge-static lab + Risk Card R-07 (`CLOSED`/`OPEN`) + `+6` parts recovery (`22 → 28`), scrambled Got It + 3 More-for-my-notes concepts, Code Law #15 (`c15_route`) + `route` & `checksum` KAY/Ada holo pop-ups, Main Deck Leg 3 Build 8 unlock, Demo Mode, and `tests/m24_build8.spec.js`.
- **Art Reused vs. Generated:**
  - Reused: `assets/art/ada/ada_neutral.jpg`, `ada_warm.jpg`, `ada_skeptical.jpg`, `ada_concerned.jpg` as Ada’s indigo-accented speaker portraits.
  - Newly generated (1280×720, backed up to `v13-art/`): `assets/art/fuel/b8_rover_console.jpg`, `assets/art/fuel/b8_yo_marker.jpg`.
- **Audio:** 22 Build 8 TTS voice MP3s generated (Ada `en-US-AvaNeural -4%/-4Hz`, KAY `AvaNeural +0%/-2Hz`, Avi `AndrewNeural +4%/+2Hz`, Yo `AnaNeural +6%/+6Hz`, Hab `AriaNeural -6%/-2Hz`, Dad Kokoro `am_santa 0.88`; all on-screen SFX cues stripped from TTS text) + WebAudio SFX wired (`ok`, `beep`, `tap`, `thud`, `alarm`, `relay`, `static`).
- **Decisions / Assumptions Logged:**
  - Heuristic slider range set to `0.0 to 5.0` (with `w = 1.0` admissible optimal and `w = 5.0` bad overestimate) so pure unmodified A* math genuinely panics into the 8-cost soft sand pit at `w = 5.0` while cutting checked squares by 76% (28 vs 118 BFS) at `w = 1.0`.
  - Ada’s TTS voice uses `en-US-AvaNeural` at `-4% / -4Hz` to sound like a calmer, slightly deeper archived adult KAY.
  - Added both `TOOLS.route` and `TOOLS.checksum` holo pop-ups for Code Law #15 so players can play with both search strategies and mod-10 checksums directly from THE CODE.
- **Set Aside:** None — all Build 8 toys, beats, and checks implemented in full.
- **Playtest Focus for Gerry:**
  - Try swapping LIFO Stack, FIFO Queue, Dijkstra, and A* on `#/b8/2` and sliding heuristic weight `w` from `1.0` to `5.0`.
  - Try tapping two crates on the `#/b8/4` Mars map (or `SWAP B ↔ C`) after `GREEDY NEAREST-NEIGHBOR` and watching the orange X untangle into the `28% GREEN` loop.
  - Check Ada’s indigo styling (`#818cf8`) vs KAY’s cyan (`#7ee8ff`) and listen to Ada’s voice lines on `#/b8/1`.
- **Final fixes (Dec 19, 2026):** R-07 `status`→`state`; Stage 7 holos open via `PW_SCX.mathTool`; m4/m15 version regex fixed to 0.13.0; m1 sweep clicks visible `.kbtn` for the checksum holo; judgment call: `b8_gotit` note shortened to ≤130 chars (Got It answer unchanged). Known gap for discussion: R-07 pop-up shows the CLOSED/OPEN badge and title but its explanation text is stored as `body` (popup reads `detail`) and its id as `code` (popup reads `id`), so the explanation line is blank. All 24 suites: **1,452 PASS, 0 FAIL**. Staging only, not published.


### Leg 3 Recap + Risk Card Pop-up Fix (`BUILD 0.13.5 · v13.5`) — Dec 19, 2026 (staging only, not published)
- **Built:** Leg 3 Recap `#/recap/fuel` (all 5 pinned Leg 3 notes with `{P}` replaced, Avi's 3-paragraph recap, two scrambled quick checks with right answers in positions 2 and 3, 20px / 0.78 options, Demo Mode `SHOW ANSWER`), the Main Deck `LEG 3 RECAP ▸` button (unlocks after Build 8, jumpable in Demo Mode), Leg 3 `COMPLETED`, `✓ LEG 3 RECAP · COMPLETED`, and `NEXT` on Leg 4. Risk Card pop-ups now read `state`/`status`, `id`/`code` and `detail`/`body`/`why`, and show the card number in the header.
- **Risk board wiring:** Build 7 Option B logs OPEN R-06 and Build 8 logs R-07 to the Risk Cards board. Before this, neither build called `GH.addRisk`. Build 7 Options A and C log no risk and clear an earlier R-06.
- **Decisions / assumptions logged for Gerry:**
  1. **R-05 label:** Build 6's winch risk is stored under the internal key `r05b_winch_cable`. I added `code: 'R-05'` so the pop-up shows R-05, and kept the storage key so the existing removal logic still works.
  2. **R-06 future-spoiler trim (as instructed):** removed “Reducible with Hermes ceramic cell spares if available.” from the OPEN R-06 explanation.
  3. **Leg 3 recap wording:** the script has no Leg 3 Recap text, so Avi's 3 paragraphs and the two quick checks (winch cable tension; mod-10 checksum) were written to match the Leg 1 and Leg 2 recap style.
  4. **Footer before Build 8:** reads `LEG 3 RECAP · AFTER BUILD 8` (Build 7 done) instead of the old `BUILD 8 READY · CODE THE ROVER BRAIN`.
  5. Build 7 Options A and C pop-ups show the IDs `R-06-NONE` and `R-06-KESTREL`, although neither logs a real risk. Left unchanged; flag for discussion.
- **Set aside:** none.
- **Playtest for Gerry (iPad landscape):** finish Build 8, open `LEG 3 RECAP ▸` on the Leg 3 silo, try a wrong answer then the right one on both checks, and confirm Leg 3 COMPLETED and Leg 4 NEXT. Commit Build 6 Option A, Build 7 Option B and Build 8 Options A/B and check each Risk Card pop-up (header, badge, ID, explanation, no spoiler), then check the RISK CARDS drawer for R-06 and R-07.
- **Test results:** all 25 Playwright suites (`m1`–`m25`) at 1180×820: **1,516 PASS, 0 FAIL** (`m25_leg3recap`: 64 PASS, 0 FAIL).


## Run 2 (Dec 20) — Build 9 · Cold Storage (`BUILD 0.14.0 · v14.0`) — staging only, not published

### Gerry's approved decisions
- **3:17 PM ET — R-01 payoff (Build 1 Option A, "Fewer panels left for fuel tanks"):** follows the Build 9 header (p. 52) and parts table (p. 88). If mitigated (Shared Bulkhead on, or card already REDUCED), there is no extra cost and R-01 goes straight to CLOSED. Otherwise Avi chooses **−2 extra parts** or **+4 sols**, and the Nearby-Cache Digging Panel opens for exactly 2 tank plates when paying in sols / when parts are at zero.
- **3:17 PM ET — KAY quiz explanation (p. 55):** "lesson" changed to "point" ("not the engineering point itself").
- **3:27 PM ET — R-04 "Single thermal sensor":** handled on the Risk Cards board only. If OPEN, it becomes WORSE when Build 9 ends; if REDUCED, it stays REDUCED. No new beat was added to Build 9.

### Assumptions / layout decisions (please review)
- Tank Lab is split across steps 2 (stress–strain tester) and 3 (boil-off, Shared Bulkhead, proof test). Step 3 uses three tabs so all 8 scripted Tank Lab controls fit; material, temperature and wall thickness repeat on step 3.
- The sensor cross-check (Sensor A vs Sensor B + frost-plume camera) is on step 4.
- Tank Lab numbers tuned by us: working pressure 200 kPa, proof pressure 300 kPa, relief valve 500 kPa, tank radius 1.5 m, factor of safety 1.5.
- "Hermes spares" counts as mitigation only if R-01 is already REDUCED, because the Hermes manifest has no panel-spares tag.
- Builds 4–8 never changed the parts counter, so the step 5 parts balance starts from the nominal −3 Build 9 draw.
- The digging panel reuses the Build 5 digging dialogue and art (`b1_bootprint.jpg`).
- The R-01 payoff has its own step 5.
- The R-04 WORSE card text was written by us.
- Step 1: Yo's gasket button sits below the fold; the visible ▼ MORE cue leads to it.
- Houston's voice uses Aria, as in Build 5.
- Only one new art panel, `b9_cryo_yard.jpg`; no separate Yo gasket panel.
- The ▼ MORE cue sits in its own row under each scrolling panel, so it never covers text or controls. The step 5 payoff header is split onto intentional lines.

### Layout fixes (Dec 20, finish pass)
- **Digging panel cleanup:** the step 5 digging panel is attached to `<body>` (so it sits above the fixed MAIN DECK strip). Any existing `#b9DigModal` is now removed before step 5 redraws, before any Build 9 step renders, and on leaving step 5 (hash change to any other step, Main Deck or browser Back). It disappears after GRAB THE 2 TANK PLATES. Covered by new m26 checks (repeated resizes, leaving to steps 6/4/3 and the deck, browser Back, simulated stale duplicate).
- **Art no longer cropped:** steps 1, 5, 6 and 8 show the whole 1280×720 `b9_cryo_yard.jpg` (frame matches the 16:9 image, `object-fit: contain`), with the art column widened so the art stays prominent. The digging panel art (`b1_bootprint.jpg`) was also cropped by its tall frame; the panel now puts the whole 16:9 image on top with the dialogue in two columns below and the grab button visible.
- **Step 3 tabs:** the controls column was widened and spacing tightened (text sizes unchanged, dialogue stays 22px) so the Shared Bulkhead, sunlight and proof-test buttons are fully visible on all three tabs, with every Tank Lab control kept.
- **Other screens:** step 4's BACK button label wraps onto two lines because of the long prompt; this was already the case before these fixes and was left unchanged.

### Build 10 · Light the Fire (`BUILD 0.15.0 · v15.0`) — Dec 20, 2026 (staging only, not published)

#### Gerry's approved decisions
- **4:45 PM ET — Build 1 Option C fire risk (R-01C) comes due in Build 10:** if Build 1 Option C was chosen, a static spark trips the hab wiring alarm during ignition telemetry prep; Avi chooses the inert purge and wiring check (**+1 sol**) or skips it (**+4 sols**); R-01C closes either way. If Build 1 Option C was not chosen, the beat is absent entirely.

#### Assumptions / layout decisions (please review)
- **Toys split across steps:** Toy 10A Engine Bench is on step 2; Toy 10B truss, I-beam and resonance lab is on step 3 (after Yo's wrench tap and the alarm); the Build 3 ignition state-machine board is on step 4. The static fire itself is on step 5.
- **Step 4 "DRY RUN THE SEQUENCE" button:** after wiring the six states, Avi presses it to step the highlight through the sequence; the step turns done after the dry run. SIMULATE SENSOR SPIKE → ABORT sits beside it.
- **Step 5 ABORT controls:** a manual ABORT button and SIMULATE SENSOR SPIKE → AUTO-ABORT were added so the abort path from every active state can be tried on the live fire; after an abort, FIRE runs the sequence again.
- **Toy 10B controls moved:** once the alarm sounds, the Toy 10B controls move above the story so all four are visible without scrolling.
- **Engine Bench tuned numbers (not in the script):** chamber 10 to 100 bar, throat 50 to 120 mm, bell expansion ratio 10 to 800 on a log slider, Mars ambient 0.6 kPa. The plume counts as matched when exit pressure ÷ ambient is 0.8 to 1.25; the peak mixture is O/F 3.0 to 3.8. Step 2 turns green only when all four sliders have been moved and the nozzle is tuned.
- **Resonance tuned numbers (not in the script):** the bare frame rings at 42 Hz; two braces + I-beam + 100% stiffness reach exactly 78 Hz (the script's STATUS GREEN line). The FFT green zone starts at 76 Hz.
- **Option C pop-up label:** Option C's engine-risk card has no R-number in the script, so its pop-up shows "FILM-COOLED THROAT" instead of the internal storage id `b10_engine`.
- **Nominal −4 parts** (nozzle throat rings, igniter coils, test-stand struts) is charged once on step 1.
- **Step 6 titles:** each option title is split so "Option A/B/C" sits on the first line and the rest of the title on a second full-width line; the cost tag splits its "·" phrase onto separate lines.
- **Quiz wording:** the resonance concept's irrelevant explanation was restored to the script's "Aesthetics don’t damp 42 Hz vibrations."
- **R-01C card text:** the closed-card detail was written by us for each choice (purge +1 sol, skipped +4 sols) and is stored in `detail` only, so the pop-up shows it once.
- **Art and audio:** one new art panel, `b10_test_stand.jpg`; 20 new voice MP3s; new SFX `bong`, `chime` and `roar`.

#### Fixes found while testing (Dec 20, finish pass)
- **Slider style leak:** the `b10.css` rule for slider styling used a bare `.b8-box input[type=range]` selector and changed the Build 9 Tank Lab sliders; it is now scoped to Build 10 screens.
- **m13 test-only change:** `b10_gotit` keeps the script's 149-character Right Principle word for word, so m13 now allows up to 150 characters for that note only; every other take-away stays limited to 130.
- **m27 deck checks:** the Leg 4 silo only renders once the roadmap is open, so m27 now opens the roadmap before checking that Build 10 is locked or open; a sanity check that Build 9 itself is open was added.

#### Test results
- All 27 suites (`m1`–`m27`) at 1180×820, rerun after the step 6 title split: **1,748 PASS, 0 FAIL** (`m27_b10`: 87 PASS, 0 FAIL).

## Run 3 (Dec 20, evening) — Build 11 · Feed the Beast (`BUILD 0.16.0 · v16.0`) — piecemeal blocks, staging only

Gerry (Dec 20, 6:40 PM ET): build Build 11 in small blocks (art, then toys, etc.), push each to GitHub, keep track of what each block achieved. 6:45 PM ET: keep the art as is and keep chipping away.
Gerry approved (6:17 PM ET): blackout escalation follows the ledger. Swap "boil-off drift" for "throat thermal margin" in KAY's blackout list. Board: OPEN R-02/R-03/R-06 become WORSE, REDUCED stay REDUCED; R-08 unchanged until Build 15; OPEN R-09 becomes REDUCED if the feed toy ends cavitation-free, else WORSE.

### Block checklist
- [x] Block 1 · Art: `assets/art/ascent/b11_feed_bench.jpg` (1280×720), pushed to staging (`3bbdcae`). Kept as is per Gerry.
- [x] Block 2 · Toys: pushed to staging (`6d4e741`). Minimal shell `#/b11/1..4`, not on the deck. Step 1 art + opening lines; step 2 Toy 11A Pascal jack (input force 10 to 200 N, D₁ 1 to 5 cm, D₂ 5 to 20 cm, push; outputs output force, stroke ratio, fluid pressure, output stroke; equal gauges; engine lifts when F₂ ≥ 1,113 N). Step 3 Toy 11B pump loop (tank head 0.5 to 8 m, suction pipe 2 to 12 cm, RPM 0 to 110%, inlet/ullage 20 to 160 kPa; cavitation bubbles and flashes). Step 4 series chain (3 to 8 components, 0.90 to 0.99 each; starts at 7 with the bypass valve; deleting it gives six at 0.95 = 73.5%). Toy 11B split across steps 3 and 4 so all controls fit. Tuned: input stroke 30 cm, vapor pressure 20 kPa, friction and suction drop formulas, flow 40 kg/s at 100%. Open points: inlet pressure slider read as ullage; inducer not a control (comes via M11 picker later); step 3 inlet formula wraps onto a second line in its narrow box; DIALOGUE FIX (Gerry, Dec 20, 7:06 PM ET): Avi's opening line says the big piston is "ten times wider" but "lifts ten times the force". Marked as a dialogue fix; the toy keeps the physics. Standing rule from Gerry: always stick with the physics; when a handwave is needed for complexity, abstract or simplify, never misstate. Proposed fix, awaiting Gerry's approval: "big piston A₂ with ten times the area", which keeps "lifts ten times the force" true. Existing suites m1 to m27: 1,748 PASS, 0 FAIL.
- [x] Block 3 · Story screens and dialogue: route `#/b11/1..7`. Step 1 opening (formula `P = F/A` on its own line); step 2 Toy 11A; step 3 jack STATUS GREEN + Avi "spin it faster" + Yo 110% + cavitation ALARM + Avi + KAY; step 4 M11 picker (3 right parts scrambled to 2, 4, 6, plus 3 decoys), then the pump toy; step 5 Avi suction gauge line + STATUS GREEN + bypass valve beat; step 6 series chain with Musk Step 4 and series reliability dialogue after the bypass is deleted (left panel, ▼ MORE); step 7 blackout ALARM + KAY + Avi. Inlet formula on the pump toy broken intentionally at the minus sign. DIALOGUE FIX approved by Gerry (7:30 PM ET) and applied: "big piston A₂ with ten times the area". Suites m1 to m27: 1,748 PASS, 0 FAIL. Snapshot: `assembly/b11/block3-story/`.
- [x] Block 4 · Blackout risk escalation per ledger on `#/b11/7` (OPEN R-02/R-03/R-06 → WORSE, REDUCED stay REDUCED, R-08 unchanged, OPEN R-09 → REDUCED if feed ends cavitation-free else WORSE; RISK LOG panel under the art) and trade-off A/B/C on new `#/b11/8` (A logs OPEN R-10 Complex pump series chain; B logs REDUCED Feed risk; C discussed, no card). Suites m1 to m27: 1,748 PASS, 0 FAIL. Snapshot: `assembly/b11/block4-blackout-tradeoff/`.
- [x] Block 5 · Quizzes, Code Laws #20–#22, voices and SFX, plus the Code Law unlock fix for #17/#19 (Gerry approved 7:58 PM ET). m28 Build 11 suite added: 68 PASS, 0 FAIL. Snapshot: `assembly/b11/block5-quiz-laws-audio/`.
- [x] Block 6 · Deck unlock after Build 10, Demo Mode, BUILD 0.16.0 · v16.0, nominal −4 parts once, m28 extended. Suites m1 to m28: 1,850 PASS, 0 FAIL. Snapshot: `assembly/b11/block6-deck-release/`. Not published (publish waits for the parent check).
- Gerry (8:10 PM ET): "Complete the Build 11, code, test and publish".

- Paused after Block 2: weekly usage reached 95.7% (Dec 20, 7:01 PM ET).
- Gerry (7:25 PM ET): after Block 3 is tested and snapshotted, continue and finish Build 11 (Blocks 4 to 6) on staging.
- Gerry approved the Pascal dialogue fix (7:30 PM ET): "big piston A₂ with ten times the area". Applied.
