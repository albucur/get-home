## v14.0 · BUILD 0.14.0 — Build 9: Cold Storage (Leg 4, first build) (Dec 20, 2026, staging only)
- **Added Build 9: Cold Storage (`#/b9/1..8`)**, faithful to Full Game Script Rev 2 pp. 52–55, in `chapters/fuel/b9-data.js`, `b9.js`, `b9.css`:
  - **Step 1:** Sol 110 night cryo tank yard (new 1280×720 panel `assets/art/ascent/b9_cryo_yard.jpg`: twin frosted tanks, frost plumes, small US flag). Scene line, Avi, KAY, Yo's cryo-glove gasket beat with on-screen `*TINK!*` (stripped from TTS) and a TAP YO'S FROZEN GASKET button. Nominal −3 parts charged once.
  - **Step 2:** Tank Lab stress–strain tester (upgrade of the Build 1 pressure toy; Build 1's toy unchanged). Material selector (Carbon Steel / 304L Stainless / Al-Li / Composite), temperature slider −190 °C to +20 °C with ROOM +20 °C and LOX −183 °C presets, wall thickness 2 mm to 12 mm, PULL SPECIMEN. The live curve ends in SNAP! BRITTLE or STRETCHED · TOUGH; earlier pulls stay as dashed comparison curves. Needs carbon steel at +20 °C, carbon steel at −183 °C and 304L at −183 °C.
  - **Step 3:** Tank Lab with three tabs (boil-off & pressure / Shared Bulkhead · Musk Step 3 / 1.5× proof test). MLI foil layers, cryocooler 0 W to 150 W, Shared Bulkhead toggle, sunlight warming of the closed LOX tank, 1.5× Proof Test. Live pressure gauge with red relief valve at 500 kPa, boil-off bar, heat leak, wall hoop stress. Ideal Gas Law on its own line. Shared Bulkhead deletes a dome, saves 2 structural panels and unlocks MUSK STEP 3. Proof test fails for brittle carbon steel, passes (green badge) with 304L. R-01 card shown, green when mitigated.
  - **Step 4:** LOX alarm on Sensor A, Dad Memory (never lights the white Message lamp), Sensor A vs Sensor B cross-check plus frost-plume camera (frost jet on Valve 3), seal tightened. White Message lamp with Houston's Hermes radiation-storm alert, J-O3 Circe's pigs / bacon joke, unknown-unknowns beat (no Build 12 foreshadowing), Ada's indigo Mystery Step 3 clue filed to Avi's Notes.
  - **Step 5:** Build 1 A panel risk (R-01) payoff per Gerry's decision, including the conditional Nearby-Cache Digging Panel (exactly 2 tank plates).
  - **Step 6:** Trade-off A/B/C: A logs OPEN R-08 "Daily boil-off drift"; B discussed static trade-off; C keeps tank risk REDUCED. Risk Card pop-up only after commit.
  - **Step 7:** Got It (right answer position 3) + MORE FOR MY NOTES (right answers positions 2 and 4); all four explanations shown even on a first-try right pick; "point" replaces the banned word.
  - **Step 8:** Wrap, Code Laws #16 and #17 with KAY holo pop-ups (`idealgas`, `stressstrain`); R-04 board-only handling.
- **Main Deck:** Leg 4 `BUILD 9 · Cold Storage` unlocks after the Leg 3 Recap (jumpable in Demo Mode). **Demo Mode:** strip, SHOW ANSWER, PLUG THEM IN on `#/b9`.
- **Notes:** `c_b9_clue3`, `b9_dad_right`, `b9_gotit`. **Audio:** 25 voice MP3s plus SFX.
- **Tests:** new `tests/m26_b9.spec.js`; older version checks updated to 0.14.0. Staging only, not published.
- **Layout fixes (Dec 20 finish pass):**
  - Digging panel (attached to `<body>`): any existing `#b9DigModal` is removed before step 5 redraws and whenever the player leaves step 5; it disappears after GRAB THE 2 TANK PLATES. m26 gained cleanup checks.
  - Generated art is no longer cropped: steps 1, 5, 6 and 8 show the whole 16:9 `b9_cryo_yard.jpg` (frame matches the image, `object-fit: contain`, wider art column). The digging panel art is also shown whole (16:9 on top, dialogue in two columns below, grab button visible).
  - Step 3 Tank Lab: controls column widened and spacing tightened (text sizes unchanged) so the Shared Bulkhead, sunlight and proof-test buttons show in full on all three tabs; all controls kept.
  - ▼ MORE cue moved into its own row under each scrolling panel so it never covers text or controls; step 5 payoff header split onto intentional lines.

## v13.5 · BUILD 0.13.5 — Leg 3 Recap + Risk Card Pop-up Field Normalization (Dec 19, 2026)
- **Leg 3 Recap (`#/recap/fuel`)** built to match the Leg 1 and Leg 2 Recaps, in `data/deck.js`, `assets/js/kit/notes.js`, `assets/js/kit/deck.js`:
  - Pins all 5 Leg 3 notes from Builds 6, 7 and 8 (`b6_dad_smooth`, `b6_gotit`, `b7_gotit`, `b8_dad_ahead`, `b8_gotit`), with `{P}` replaced by the player name. The recap now files the manual Leg 3 notes the same way the Leg 2 Recap does.
  - Avi's 3-paragraph Leg 3 recap: Find Water, Fuel Factory, Code the Rover Brain, the +6 parts recovery (22 → 28), and ready for Leg 4.
  - Two quick tap checks (20px, 0.78 unselected opacity), scrambled so the right answers sit in positions 2 and 3, never position 1. Demo Mode `SHOW ANSWER` highlights the right option.
  - Main Deck: `LEG 3 RECAP ▸` at the bottom of the Leg 3 silo unlocks after Build 8 (always jumpable in Demo Mode; before Build 8 the footer reads `LEG 3 RECAP · AFTER BUILD 8`). Once done, Leg 3 shows `LEG 3 COMPLETED`, the button reads `✓ LEG 3 RECAP · COMPLETED`, and `NEXT` moves to Leg 4. `GH.legDone('fuel')` now closes Leg 3 when Builds 6–8 and the recap are done. The finished recap is linked from the Notes board.
- **Risk Card pop-up normalization (`GH.openRiskPopup` / `riskCardHTML`, `assets/js/core/app.js`):** badge reads `r.state || r.status || 'OPEN'`, ID reads `r.id || r.code`, explanation reads `r.detail || r.body || r.why`. The pop-up header now shows the card number (`RISK CARD · R-05`, `R-06`, `R-07`). OPEN cards still never show `COMES DUE IN` or future mitigation. `GH.addRisk` accepts `code` as the id and `status` as the state.
  - Build 6 Option A risk gets `code: 'R-05'` as its visible label; its storage key stays `r05b_winch_cable`.
  - Build 8 R-07 pop-up now shows its explanation (stored as `body`) and ID (stored as `code`), which were blank before.
  - Build 7 Option B: removed the future-mitigation sentence “Reducible with Hermes ceramic cell spares if available.” from the OPEN R-06 explanation.
  - Build 7 now logs OPEN R-06 to the Risk Cards board when Option B is committed (Options A/C log no risk and clear an earlier R-06). Build 8 now logs R-07 (CLOSED or OPEN) to the board when the radio protocol is committed.
- **Tests:** new `tests/m25_leg3recap.spec.js`; version checks in m4 and m14–m24 updated to 0.13.5. All 25 suites (`m1`–`m25`): **1,516 PASS, 0 FAIL**. Staging only, not published.

## v13.0 · BUILD 0.13.0 — Build 8: Code the Rover Brain (Dec 19, 2026)
- **Canon Alignment (Full Game Script Rev 2, pp. 48–51):** Implemented Build 8 (`#/b8/1`..`#/b8/7`, Sol 72 Morning, Leg 3 third build):
  - **Stage 1 (`#/b8/1`):** Rover docking bay opening with Ada’s indigo waveform & reused archived adult KAY portraits (`assets/art/ada/`, indigo `#818cf8` accent), Ada Lovelace 1843 origin beat, disco / “Yo Hockey Warmup” track four joke, `[DAD MEMORY]` (“Stay ahead of the airplane, Avi”), and scrambled M11 gear picker.
  - **Stage 2 (`#/b8/2`):** Ada’s Rover Brain Lab — live 16×12 Mars terrain grid (`dust=1`, `gravel=3`, `sand=8`, `boulders=wall`), modular `find_path(start, goal)` code block with 1-click swappable **LIFO Stack (DFS)**, **FIFO Queue (BFS)**, **Dijkstra**, and **A*** + heuristic weight slider (`w = 0.0 to 5.0`). Real A* (`w = 1.0`) cuts checked squares by 76% vs BFS (28 vs 118) with 0 sand pits.
  - **Stage 3 (`#/b8/3`):** Yo’s QA stress test — dry-erase marker boulder swipe (3-ton rock stays solid) + bad overestimating heuristic (`w = 5.0`) panicking straight into soft sand + restore admissible A* (`w = 1.0`).
  - **Stage 4 (`#/b8/4`):** Visual 4-crate Hermes-drop Traveling Salesman sim (NO algorithm coding) — Greedy Nearest-Neighbor draws orange crossing X and drops battery to `4% RED`; swapping Crates B and C (tap map nodes, order chips, or `SWAP B ↔ C`) untangles to `28% GREEN` with 0 crossings; `PREVIEW OTHER ORDERS` cycles alternative orders alongside factorial growth readout.
  - **Stage 5 (`#/b8/5`):** Noisy Ridge Radio & Mod-10 Checksum lab (`X=48, Y=12 → 15 → 5`; static flip `98, 12 → 20 → 0 ≠ 5` rejected & resent), code-design trade-off + Risk Card **R-07** (`CLOSED` with checksum enabled; `OPEN` if skipped, zero spoilers), recovering **+6 parts** (4 Fuel Factory + 2 universal spares → 28 total).
  - **Stage 6 (`#/b8/6`):** Scrambled Got It quiz (all 4 explanations shown even on first-try right) + optional `MORE FOR MY NOTES` (3 scrambled concepts: FIFO Queue vs LIFO Stack, Qualitative TSP, Mod-10 Checksums).
  - **Stage 7 (`#/b8/7`):** Build 8 wrap, **Code Law #15** (`c15_route`) + interactive `route` and `checksum` holo pop-ups, Main Deck Leg 3 Build 8 unlock & completion checkmark, Demo Mode, 22 TTS voice MP3s, and 2 new 1280×720 art panels (`b8_rover_console.jpg`, `b8_yo_marker.jpg`).
- **Final fixes & regression (Dec 19, 2026):** Stage 5 Risk Card R-07 data key renamed `status` → `state` so `GH.openRiskPopup` shows `CLOSED` / `OPEN`; Stage 7 `[data-holo]` buttons now open the KAY holo pop-ups via `PW_SCX.mathTool` (checked against `#sc-tool .box` in m24). Fixed the m4/m15 version checks that still matched `0.12.0`; m1's tool sweep now clicks a visible `.kbtn` (checksum holo has only toggle buttons) instead of the hidden CLOSE button. Avi's Notes take-away `b8_gotit` shortened to one line (≤130 chars) to meet the notes rule: “Good heuristics save steps, untangling loops saves energy, and checksums catch bad data before hardware obeys a lie.” The Got It answer text is unchanged. All 24 suites (`m1`–`m24`) pass: **1,452 PASS, 0 FAIL**.

# GET HOME — Full Game Script & Master File Changelog

This log records every game behavior, story, naming, and interface update made in the live build so the Full Game Script, Master File, and Art Authoring Guide always stay in sync.

---

## v12.0 (BUILD 0.12.0 · v12.0) — Dec 19, 2026 (Staging) — Build 7: Fuel Factory (Leg 3, Second Build)
- **Added Build 7: Fuel Factory (`#/b7/1..6`)** faithful to Full Game Script Rev 2 pp. 45–47, in `chapters/fuel/b7-data.js`, `b7.js`, `b7.css`:
  - **Stage 1 (`#/b7/1`):** Sol 65 midday propellant shed opening (`assets/art/fuel/b7_fuel_shed.jpg`) with 2-line badge, on-screen SFX cue (stripped from TTS), Avi & KAY dialogue, dedicated-line Sabatier formula (`CO₂ + 4H₂ → CH₄ + 2H₂O`), and scrambled M11 Part & Tool Picker (right answer at index 2: `Nickel Catalyst Bed & Mass-Flow Manifold`).
  - **Stage 2 (`#/b7/2`):** **Atom Kitchen — Sabatier Stoichiometry, Limiting Reagent & Energy-per-kg Coupling** with all 6 scripted inputs/links: `CO₂ Intake` slider (`1` to `12` mol/hr), `H₂ Intake` slider (`4` to `32` mol/hr), `Reactor Heater` slider (`0` to `1200` W, optimal `600` to `1000` W), `Water-Recycle Loop` toggle (`OFF`/`ON`), `O₂-Margin Top-Up` selector (`NONE` / `EXTRA ELECTROLYSIS` / `MOXIE`), and live coupling to Build 3 power kW (`gh.b3`) and Build 6 crater ice reserve (`gh.b6`). Live animated SVG with exhaust vent stack puffs, atom bookkeeping counters, limiting-reagent warning tag, O₂-margin bar turning red → green at `O/F ≥ 3.5:1`, `kWh/kg` readout, and live sols-to-fill forecast.
  - **Stage 3 (`#/b7/3`):** **Yo's Chaos-Monkey QA Beat** (`assets/art/fuel/b7_yo_brownout.jpg`): Yo cranks water-electrolysis demand to MAX while starving power input, dropping cell voltage to `0.85 V < 1.23 V` splitting threshold and tripping `ELECTROLYZER BROWNOUT`, followed by recovery above `1.23 V`. Uses **Yo** (never "Yohan") across all player-facing text.
  - **Stage 4 (`#/b7/4`):** **O₂-Margin Trade-Off & 4-Item Parts Shortage Cliffhanger**: Option A (Extra Crater-Ice Electrolysis: +2 sols & power, no tracked risk), Option B (MOXIE solid-oxide CO₂ splitter: logs `OPEN` Risk Card `R-06` "Hot catalyst wear" via `GH.openRiskPopup` with explicit `RISK CARD` header, `OPEN` badge, zero `COMES DUE IN` spoiler, and `VIEW RISK CARD` re-open button), Option C (Kestrel dedicated `OXIDIZER` share — untouched by Build 6's `WATER` share thanks to split lander tanks, never greyed out). Committing reveals the 4-item `PARTS −4` continuous-run shortage leading directly into Build 8 (Hermes drop & Ada).
  - **Stage 5 (`#/b7/5`):** Scrambled Got It quiz (right answer at index 2, unselected options 20px / 0.78 opacity, all 4 explanations shown even on first-try correct pick) + optional `MORE FOR MY NOTES` with 2 scrambled concept questions (Limiting Reagent at index 1, Closing the Oxygen Margin at index 3), filing Build 7 Got It note to Avi's Notes.
  - **Stage 6 (`#/b7/6`):** Wrap marking `gh.b7.done` and `PW_STORE.done(7)`, decrypting **Code Law #14** with both interactive KAY holo pop-ups (`bal_sab` & `o2margin`).
- **THE CODE & KAY Holo Pop-ups:** Updated `PW_SC_BUILDS[7]` to `BUILD 7 · FUEL FACTORY` and attached `o2margin` alongside `bal_sab` on the `sabatier` card in `data/code-cards.js`; added `TOOLS.o2margin` interactive KAY holo pop-up in `assets/js/kit/tools-extra.js`.
- **Main Deck & Demo Mode:** Unlocked `BUILD 7 · Fuel Factory` in the Leg 3 (`fuel`) silo once Build 6 completes (or in Demo Mode) with `DONE` / `NEXT` badges and checkmark; wired Demo Mode `SHOW ANSWER` and `PLUG THEM IN` on `#/b7`.
- **Audio & Art:** Generated 16 Build 7 voice MP3s via `edge-tts` (all SFX cues stripped from TTS), reusing existing WebAudio SFX (`hum`, `hiss`, `bubble`, `relay`, `sag`, `alarm`, `ok`, `beep`, `tap`). Generated 2 new 16:9 `1280×720` art panels (`b7_fuel_shed.jpg`, `b7_yo_brownout.jpg`, backed up to persistent store `v12-art/`).
- **Version & Tests:** Bumped to `BUILD 0.12.0 · v12.0`; updated version checks in `m4`, `m14`–`m22`; added `tests/m23_build7.spec.js`. All 23 suites pass (**1,396 PASS, 0 FAIL**).

## v11.0 (BUILD 0.11.0 · v11.0) — Dec 19, 2026 (Staging) — Build 6: Find Water (Leg 3, First Build)
- **Added Build 6: Find Water (`#/b6/1..7`)** faithful to Full Game Script Rev 2 pp. 40–44, in `chapters/fuel/b6-data.js`, `b6.js`, `b6.css`:
  - **Stage 1 (`#/b6/1`):** Sol 40 morning crater-rim opening with eye-candy stalled ice drill (`assets/art/fuel/b6_crater_drill.jpg`), Fourth-Wall Slip `J-4W1`, Marquee Socratic Eureka #3 (`T = W / (2 · sin θ)` on dedicated formula lines), Dad Memory (`Slow is smooth, and smooth is fast` — does not light white Message lamp), and scrambled M11 Part & Tool Picker (`−3 parts`: hoist cable, winch gears, 20 A fuse & one-way diode; right answer at index 2).
  - **Stage 2 (`#/b6/2`):** **Toy 6A — Crater A-Frame & Turning Winch Gears** with all 4 scripted controls: cable angle slider (`10°–85°`, starts at `12°` shallow snap overload), winch gear-ratio selector (`1:1, 3:1, 6:1, 12:1`) with animated smoothly meshed turning gears, motor torque limit slider (`60–140 N·m`), and lift load toggle (`Ice Block · 1,200 N` vs `Stalled Drill Rig · 2,000 N`). Live force-vector triangle SVG, cable snap feedback, `Torque_out = Torque_in × Ratio`, and constant `Work = Force × Distance` Joules bar.
  - **Stage 3 (`#/b6/3`):** **Yo's Chaos-Monkey QA Beat** (`assets/art/fuel/b6_yo_jumper.jpg`): Yo clips rover jumper cables backwards, popping the 20 A glass fuse (`*SNAP-SPARK!*` on-screen cue stripped from TTS), HAB ALARM, and Avi's one-way diode + keyed plug recovery. Uses **Yo** (never "Yohan") across all player-facing text.
  - **Stage 4 (`#/b6/4`):** **Toy 6B — Polarity Diode & 2:1 Electrolysis Cell** with battery polarity flip switch (`Forward` / `Yo-Backwards`), Fuse & One-Way Diode slots (spark-and-pop blown fuse without diode vs silent 0 A block with diode), electrolysis current slider (`0–20 A`), and live bubbling graduated tubes filling H₂ and O₂ at an exact `2:1` ratio (`2H₂O → 2H₂ + O₂`).
  - **Stage 5 (`#/b6/5`):** **Water-Source Expected Value Comparator & Split Lander Tanks Trade-Off** (`EV = P × Yield`): Option A (Crater Winch, EV 3,400 kg, logs `OPEN` Risk Card `Winch cable fatigue` via `GH.openRiskPopup` with explicit `RISK CARD` header, `OPEN` badge, zero `COMES DUE IN` spoiler, and `VIEW RISK CARD` re-open button), Option B (Bake Hydrated Regolith near hab, +3 sols & power), Option C (Kestrel's dedicated `WATER` tank share ONLY — leaves Kestrel's `OXIDIZER` share 100% untouched for Build 7).
  - **Stage 6 (`#/b6/6`):** Scrambled Got It quiz (right answer at index 2, unselected options 20px / 0.78 opacity, all 4 explanations shown even on first-try correct pick) + optional `MORE FOR MY NOTES` with 3 scrambled concept questions (Trig, Fuses/Diodes, 2:1 Electrolysis), filing Build 6 notes + Dad Memory to Avi's Notes.
  - **Stage 7 (`#/b6/7`):** Wrap with `assets/art/fuel/b6_aframe_hoist.jpg`, marking `gh.b6.done` and `PW_STORE.done(6)`, decrypting **Code Laws #11, #12 & #13**.
- **THE CODE & KAY Holo Pop-ups:** Added Code Law #11 (`c11_trig`), Code Law #12 (`c12_gear`), and Code Law #13 (`c13_elec`) in `data/code-cards.js` (with `6` added to `PW_SC_ORDER`), plus 3 interactive KAY holo pop-ups in `assets/js/kit/tools-extra.js` (`TOOLS.aframe`, `TOOLS.winch`, `TOOLS.electrolysis`).
- **Main Deck, Units & Demo Mode:** Unlocked `BUILD 6 · Find Water` in the Leg 3 (`fuel`) silo once Leg 2 completes (or in Demo Mode), with `DONE` / `NEXT` badges; added `N·m`, `J`, `mL` clickable units in `data/units.js`; wired Demo Mode `SHOW ANSWER` and `PLUG THEM IN` on `#/b6`.
- **Audio & Art:** Generated 14 Build 6 voice MP3s (13 `edge-tts` + 1 Kokoro `am_santa` Dad Memory, all SFX cues stripped from TTS) + 4 synthesized WebAudio SFX MP3s (`snap.mp3`, `gear.mp3`, `spark.mp3`, `bubble.mp3`). Generated 3 new 16:9 `1280×720` art panels (`b6_crater_drill.jpg`, `b6_yo_jumper.jpg`, `b6_aframe_hoist.jpg`, backed up to persistent store `v11-art/`).
- **Version & Tests:** Bumped to `BUILD 0.11.0 · v11.0`; updated version checks in `m4`, `m14`–`m21`; added `tests/m22_build6.spec.js`. All 22 suites pass (**1,355 PASS, 0 FAIL**).

## v10.8 (BUILD 0.10.8 · v10.8) — Dec 19, 2026 (Staging) — Hermes Resupply Manifest & Formal Risk Review #2
- **Added Hermes Resupply Manifest & Formal Risk Review #2 (`#/hm/1..7`)** faithful to Full Game Script Rev 2 pp. 38–40, in `chapters/power/hm-data.js`, `hm.js`, `hm.css`:
  - **Stage 1 (`#/hm/1`):** Sol 22 evening scene, 7 dialogue lines at 22px; the hoodie's cost check shows both formulas on their own lines (500 g = 0.5 kg; $21,000 launch cost); Avi takes the hoodie off the list. The right-hand dialogue column scrolls inside its panel with the `▼ MORE` control.
  - **Stage 2 (`#/hm/2`):** **22-crate Knapsack board**, 500 kg bay. `GREEDY` (highest value first) packs 435 kg and strands 65 kg; manual packing that swaps the giant spare pump for three medium crates reaches 495 kg and locks.
  - **Stage 3 (`#/hm/3`):** **Expected-Value ship picker**: Shelf-Stock Reliable (0.92 × 100 = 92, lands Sol 176) vs Custom Fast (0.75 × 100 = 75, lands Sol 162).
  - **Stage 4 (`#/hm/4`):** **Formal Risk Review #2** (SCORE = L × I, no COMES DUE IN spoilers); logged risk cards whose Hermes spares were packed flip to `REDUCED`.
  - **Stage 5 (`#/hm/5`):** Yo's hidden note in the sensor foam (maple syrup packet + spare guitar string).
  - **Stage 6 (`#/hm/6`):** scrambled Got It quiz (right answer never first, unselected options 20px / 0.78 opacity, all 4 explanations shown once solved) + `MORE FOR MY NOTES` with 2 concept questions; files the Hermes Got It note to Avi's Notes.
  - **Stage 7 (`#/hm/7`):** wrap with the reused Hermes lander art `assets/art/hab/hm_resupply_landing.jpg`, Code Law #10 decrypted.
- **THE CODE:** new **Code Law #10 · Knapsack Packing & Expected Value** (group `HERMES MANIFEST`) with the `TOOLS.knapsack` KAY holo pop-up (GREEDY vs WHOLE COMBINATION, bay capacity slider).
- **Main Deck:** new Leg 2 item `HERMES · Resupply Manifest` after Build 5. The Leg 2 Recap now opens only after the Hermes manifest (footer `AFTER HERMES MANIFEST` until then; Demo Mode shows both any time), and Leg 2 counts as complete only once Hermes is done too.
- **Demo Mode:** active on `#/hm`; `PLUG THEM IN` and `SHOW ANSWER` work per Hermes stage.
- **Fixes in wrap-up:** `MORE FOR MY NOTES` crashed with `ReferenceError: mo is not defined` (a misplaced `)` closed the option loop early); unselected quiz options were overridden to 17px by `.gh button { font: inherit }` and now render at 20px; crate names `Sensor module spares` / `Battery module` renamed to `Sensor pack spares` / `Battery pack` (banned word).
- **Audio / art:** 13 new Hermes voice MP3s (`hm_s1_*` … `hm_s5_*`); existing tap / ok / tape / send SFX reused. No new art: the wrap reuses `resupply_landing.jpg` as `hm_resupply_landing.jpg` (backed up in the persistent store `v108-art/`).
- **Version:** `BUILD 0.10.8 · v10.8`; version checks in m4, m14–m20 updated; m20 deck checks updated for the Hermes gate. New suite `tests/m21_hermes.spec.js`.

## v10.5 — Leg 2 Recap (`BUILD 0.10.5 · v10.5`, Dec 19, 2026, staging)
- **Added Leg 2 Recap (`#/recap/power`)** on the same recap screen as the Leg 1 recap (`assets/js/kit/notes.js`, data in `data/deck.js`):
  - Left: the pinned Leg 2 notes board (Build 3, Build 4, MED and Build 5 Got It notes, the Dad three-foot-world note, and Mystery Clue Step 2).
  - Right: Avi's three-paragraph recap (storm, cold night, Yo's fever, the dish finding Earth; the Leg 2 takeaways; Houston's answer and the 17-minute Clue Step 2), then two scrambled quick checks: higher voltage and cable heat (right answer in position 3) and the inverse-square signal drop (right answer in position 2). Wrong taps show a hint; right taps show the explanation.
  - After both checks: `✓ LEG 2 · POWER & COMMS COMPLETED`, and Leg 2 is stored as done.
- **Main Deck:** the Leg 2 silo footer is now the `LEG 2 RECAP ▸` button once Build 3, Build 4, MED and Build 5 are done (orange NEXT step). Before that it reads `LEG 2 RECAP · AFTER BUILD 5`. Demo Mode shows the button any time. After the recap the button reads `✓ LEG 2 RECAP · COMPLETED`, the silo shows `LEG 2 COMPLETED`, and NEXT moves on to Leg 3.
- **Leg 2 completion rule:** Leg 2 counts as done only when Build 3, Build 4, MED, Build 5 and the Leg 2 recap are all done. The recap itself opens only when MED is done too (or in Demo Mode).
- **Notes board:** Avi's Notes links the finished Leg 2 recap. Pinned note text now runs through the player-name helper, so the `{P}` placeholder shows the player's name instead of the literal `{P}`.
- **Demo Mode:** `SHOW ANSWER` on a recap now reads the checks of the recap that is open (Leg 1 or Leg 2).
- **Completed banner fix:** the recap's right-hand panel now keeps 60 px of space below the COMPLETED banner, so the `▼ MORE` scroll cue and the bottom fade never cover it (Leg 1 and Leg 2).
- **Version:** `BUILD 0.10.5 · v10.5`; version checks in m4, m14, m15, m16, m17, m18, m19 updated. m18's Main Deck footer check now expects the Demo Mode `LEG 2 RECAP` footer. New suite `tests/m20_leg2recap.spec.js`.
- **Art / audio:** no new art or audio; the recap reuses the notes board and recap screen.

## v10.0 — Medical Interlude (MED) & Build 5: Phone Home (`BUILD 0.10.0 · v10.0`, Dec 19, 2026)
- **Added Medical Interlude (`#/med/1..4`)** faithful to Full Game Script Rev 2 (pp. 31–33), in `chapters/power/med-data.js`, `med.js`, `med.css`:
  - **Stage 1 (`#/med/1`):** Sol 17 Morning, hab galley: Yo's fever (38.3 °C, vitals 99% green), KAY steers Avi to "think structurally" and open the Seven Steps; new art `med_yo_galley.jpg` with a two-line badge.
  - **Stage 2 (`#/med/2`):** **7-Step Structured Diagnosis Board**: 7-step tracker, 4 evidence pins (drag or tap to pin onto hypotheses A–D), 4 hypothesis cards (A bad cabin air, B hypothermia eliminated; C dusty frost tummy bug confirmed; D ordinary viral bug monitored), Yo's sample-bag confession, the Surgeon's weight-based pediatric dose card (20 kg → 200 mg / 28 kg → 280 mg / 45 kg → 450 mg), care protocol, 2-hour recovery verify, and Step 7 debrief (top-shelf sample bags, poka-yoke). No parts spent, no Risk Card logged.
  - **Stage 3 (`#/med/3`):** Scrambled Got It quiz (right answer in position 3, all 4 explanations shown) + `MORE FOR MY NOTES` concept question (right answer in position 2); files `t_med_quiz` to Avi's Notes.
  - **Stage 4 (`#/med/4`):** Wrap (reused `yohan_grin.jpg`), status green, `START BUILD 5 · PHONE HOME ▸`.
- **Added Build 5 (`#/b5/1..7`)** faithful to Full Game Script Rev 2 (pp. 34–37 + p. 8 conditional Nearby-Cache Digging Panel), in `chapters/power/b5-data.js`, `b5.js`, `b5.css`:
  - **Stage 1 (`#/b5/1`):** Sol 20 Afternoon dead carrier crisis (blown transmitter driver chip) + scrambled M11 Part & Tool Picker (relay / jumper / transistor driver / paint; transistor right, in position 3, −3 parts). New art `b5_comms_dish.jpg`.
  - **Stage 2 (`#/b5/2`):** **Toy 5A Transistor Switch Board**: base toggle + 0–5 V base slider (switches above 0.7 V), collector bus selector, live SVG current flow and load meter. New art `b5_transistor_bench.jpg`.
  - **Stage 3 (`#/b5/3`):** **Toy 5B Kepler Refresher & Dish-Scan Loop**: 0–26 month calendar slider with Earth/Mars ellipses, distance, 4–22 min light delay and 1/d² signal bar; dish-scan loop (WHILE signal below threshold, nested FOR azimuth/elevation), beam width 30° / 10° / 2°, step 1° / 2° / 5°, live sky heatmap and SNR; locks at (48°, 22°), round-trip delay 24 min 10 s.
  - **Stage 4 (`#/b5/4`):** Yo's light-delay mic test ("Space needs faster Wi-Fi"). New art `b5_yo_mic.jpg`.
  - **Stage 5 (`#/b5/5`):** Dish plan trade-off A narrow-beam high-gain (OPEN Risk Card "Hair-trigger dish pointing", post-commit pop-up, no spoiler) / B medium-gain compromise / C dual-dish backup + ground relay mast (−2 parts or +3 sols, Risk REDUCED), with the conditional Nearby-Cache Digging Panel (reused `b1_bootprint.jpg`, clang SFX); Houston relay on the white Message lamp; Mystery **Clue Step 2** (14:02 vs 14:19, seventeen minutes backwards), filed as `c_b5_clue2`. New art `b5_dish_lock.jpg`.
  - **Stage 6 (`#/b5/6`):** Scrambled Got It quiz (right answer in position 3) + `MORE FOR MY NOTES` (two concept questions, right answers in positions 4 and 2); files `t_b5_quiz`.
  - **Stage 7 (`#/b5/7`):** Wrap: decrypts **Code Law #8** (Inverse-Square Signal Drop & Light Delay, KAY holo pop-up `invsq` with distance slider and beam buttons) and **Code Law #9** (Loop with Condition / Sky-Scan Search, KAY holo pop-up `scanloop` with 1° / 2° / 5° step buttons).
- **Main Deck:** Leg 2 silo gains a `MED` item; progression Build 4 → MED → Build 5 (Demo Mode opens all), NEXT / DONE badges, footer steps through `LEG 2 · MED INTERLUDE LIVE` → `LEG 2 · BUILD 5 LIVE` → `LEG 2 · ALL BUILDS COMPLETE`.
- **Units:** tappable mA, dB, dBm, AU added.
- **Audio:** 29 new TTS voice MP3s (11 MED, 18 Build 5 incl. Houston and the digging beat; SFX/stage-direction cues stripped from TTS); 5 new SFX (`medbeep`, `carrier`, `static`, `servo`, `clang`), plus existing tap, ok, relay, send.
- **Art:** 5 new `1280×720` images (`med_yo_galley`, `b5_comms_dish`, `b5_transistor_bench`, `b5_yo_mic`, `b5_dish_lock`), backed up to persistent store `v10-art/`; reused `yohan_grin.jpg` and `b1_bootprint.jpg`.
- **Version:** `BUILD 0.10.0 · v10.0`; version checks in m4, m14, m15, m16, m17, m18 updated. m1's pop-up check now also clicks an unselected button in a pop-up that has no slider (needed for `scanloop`).
- **Verification:** All 19 Playwright suites (`m1`–`m19`) passed at `1180×820`: **1,156 PASS, 0 FAIL**.

## v09.0 — Build 4: Don't Freeze (`BUILD 0.9.0 · v09.0`, Dec 19, 2026)
- **Added Build 4 (`#/b4/1..6`)** faithful to Full Game Script Rev 2 (pp. 28–30):
  - **Stage 1 (`#/b4/1`):** Sol 16 Night crisis (outside −90 °C, heater bay 40 °C, cabin sensor reading 6 °C bolted to cold aluminum hull rib) + scrambled M11 Visual Part & Tool Picker (Mylar roll + second thermistor; ground insulation stays on Mars, zero launch mass).
  - **Stage 2 (`#/b4/2`):** Full **Heat Leak & Lying Thermostat Simulator** with all 7 scripted controls (insulation thickness slider 0–15 cm, surface finish Matte Black / Painted / Shiny Mylar, exterior radiator flap slider 0–100%, Heat Storage thermal-mass bucket on every path, draggable Thermostat Probe pin + accessible buttons for Hull Cold Bridge / Cabin Center / Beside Heater, Dual-Probe sanity-check toggle, Heater AUTO/OFF switch) and all 5 live visual readouts (3 color-coded heat-loss arrows in orange/cyan/purple, 24.6-hour cabin temp curve turning steady green, heater duty-cycle gauge dropping from 100% red to green, thermal camera false-color overlay showing the airlock cold bridge, and dedicated formula lines). Includes conditional 20% night-load bonus if Build 3 chose Option B (spare RTG).
  - **Stage 3 (`#/b4/3`):** Yo's "sauna mode" QA beat (taping a blue medical cold gel pack onto the relocated thermostat, dropping reading 21 °C → 4 °C, heater ramping to 100%), using **Yo** across all player-facing text, plus `[DAD MEMORY]` ("Two is one and one is none") without lighting the white Message lamp, and interactive Dual-Probe mismatch check (`|T₁ − T₂| = 17 °C > 4 °C`).
  - **Stage 4 (`#/b4/4`):** Thermal Storage & Sensor Trade-Off (Heat Storage packed on every path + conditional Build 3 RTG bonus line; Dual Probes −3 parts / zero Risk Card vs. Single Probe −2 parts / `OPEN` Risk Card "Single thermal sensor" popped via `GH.openRiskPopup` with zero `COMES DUE IN` spoiler + `VIEW RISK CARD` button; plus discussed aerogel+regolith berm and active heater loop trade-offs).
  - **Stage 5 (`#/b4/5`):** Scrambled Got It Quiz (all 4 choice explanations displayed even on first-try correct pick; files `t_b4_quiz` to Avi's Notes) + optional `MORE FOR MY NOTES` modal with both Rev 2 questions scrambled.
  - **Stage 6 (`#/b4/6`):** Wrap marking Build 4 complete (`GH.buildDone(4)` + `PW_STORE.done(4)`), decrypting **Code Law #7** (`heat_paths`: Three Heat Paths & Sensor Redundancy) with its interactive KAY holo pop-up (`heat3`), and setting up the Medical Interlude next in Leg 2.
- **Main Deck & Demo Mode:** Unlocked Build 4 (`#/b4/1`) in the Leg 2 silo once Build 3 is done (or always jumpable in Demo Mode), with completion checkmark and `MED INTERLUDE · COMING NEXT` footer; wired `b4` into `demo.js` (`SHOW ANSWER` + `PLUG THEM IN`).
- **Audio & Art:** Added 16 Build 4 TTS voice MP3s (15 Edge + 1 Kokoro Dad, SFX cues stripped from TTS), 2 new WebAudio SFX (`relay.mp3`, `frost.mp3`), and 3 new `1280×720` art assets (`b4_frost_hull.jpg`, `b4_yo_gelpack.jpg`, `b4_mylar_hab.jpg`, backed up to persistent store `v09-art/`), reusing existing M11 inventory tiles and KAY portraits.
- **Verification:** All 18 Playwright suites (`m1`–`m18`) passed at `1180×820`: **1,102 PASS, 0 FAIL**.

## v08.0 (BUILD 0.8.0 · v08.0) — Dec 19, 2026 (Staging) — Build 3: Keep the Lights On

- **Build 3 playable (`#/b3/1..7`):** Leg 2 opens with the dust-storm power crisis and bus-hardware picker; Toy 3A String Builder (series / hybrid / parallel, cable I²R heat); Toy 3B State Machine with DAY / NIGHT / STORM load masks, trigger rules, Musk Step 2 delete of the dead weather mast, and a 10-sol storm run; Yo's branch-breaker overload beat with the conditional Build 1 B storm-shelter Risk Card callback; Long-Term Power Plan trade-off (A big solar, B RTG, C hybrid) with post-commit Risk Card pop-up; Got It quiz + More for My Notes; Grid Nominal wrap that decrypts the Build 3 laws.
- **Main Deck:** Leg 2 silo links BUILD 3 after Build 2 (or in Demo Mode) and shows DONE when finished.
- **THE CODE:** new Build 3 law cards — Ohm's Law & Wire Heat (I²R), Finite State Machine (Storm Power Control), Sun Angle — with new KAY holo pop-up tools **OHM & I²R** (bus voltage 24 / 72 / 144 V vs cable heat) and **STATE MACHINE** (triggers and loads per state).
- **Units:** tappable A, Ω, Wh, kWh and Ah with explanations.
- **Audio:** 17 Build 3 voice lines; storm wind and power-sag sound effects.
- **Art:** reused earlier dust storm, Kestrel lander/RTG, night brownout, night lit and panel-pose art; new power-bench and Yo-breaker art.
- **Quiz order:** Build 3 picker and quiz answers stay scrambled so the right answer is never first.

---

## v07.2 (BUILD 0.7.2 · v07.2) — Dec 19, 2026 (Staging)

### Interface polish
- **Two-line `·` badges and kickers:** Art badges (`.art .tg`) and Leg silo kickers joined by ` · ` are now split on purpose into separate lines, one part per line (for example `LEG 2` / `POWER & COMMS`, `ALGAE TANK` / `TEST CULTURE`, `CO₂ SCRUBBER` / `1.8 kPa` / `FAN CHATTERING`), so they never wrap mid-phrase. The parts stay separated by a space in the underlying text.
- **Art badge size:** Raised the art badge font from `13px` to `15px`, in bright `#EAF2FF`.
- **Unselected quiz choices:** Raised unselected/disabled choices (Got It quiz options, question chips, Fermi ballpark buttons, trade-off cards, Leg Recap quick-check options, wrong parts-picker tiles) from `0.4` to `0.78` opacity; quiz options and chips are now `20px` (Fermi buttons `21px`).

### Answer order
- **Correct answer never predictably first:** Reordered the Got It quizzes and their follow-up questions (Build 1, Build 2, Road Mapping) so the correct choice sits in position 2, 3 or 4, varying between questions. The intro parts picker (`What do you grab?`) now lists sealant tape third instead of first. Fermi ballpark buttons keep their ascending numeric order; their closest answers are already in positions 3 (Build 1, ~90,000 kg) and 2 (Build 2, ~30 kg). Leg 1 Recap quick checks already had the correct answer in positions 2 and 3. Demo Mode `SHOW ANSWER` matches choices by key, so it stays accurate after reordering.

### Origin Story art
- **KAY chest patch:** In the Apollo 13 (`p4_hab_manual`) and Biosphere 2 (`p3_hab_sink`) hab panels, KAY's crescent-moon chest patch was replaced with the Nostos mission patch. The rest of each frame is unchanged. The other Origin Story hab panels with KAY (Bios-3 `p3_hab_lamps`, Comet `p2_hab_ballpark`, tea leaves `p3_hab_tea`) show no visible crescent patch, so they were left as they were.

---

## v07.1 (BUILD 0.7.1 · v07.1) — Dec 19, 2026 (Staging)

### Character & Naming
- **Yohan → Yo:** Renamed the 9-year-old younger brother / Chief Break-It Officer from **Yohan** to **Yo** across all player-facing text, dialogue, speaker tags (`YOHAN` → `YO`), Main Deck buttons (`Yo’s Interlude`), and interlude kickers/cards (`YO · AGE 9`, `YO · QA TESTER`). Internal art asset paths (`assets/art/yohan/`) remain unchanged so existing portraits load without file churn. *(Update Full Game Script, Master File, and Art Authoring Guide references from Yohan to Yo.)*
- **Algae tank casing:** Lowercased `"algae tank"` in all Build 2 dialogue, trade-off prose, and Risk Card text; kept uppercase `"ALGAE TANK · TEST CULTURE"` only on the art badge.

### Main Deck & Progression Gating
- **Decluttered `LEGS` tab:** Removed inline `THE CODE · THIS LEG` law cards and story tiles from `LEGS`; moved each Leg's builds (with completion checkmarks and `NEXT` indicator) and `LEG N RECAP ▸` directly inside the 5 vertical Leg silos. Kept top nav tabs and the 6 bottom library drawers pinned as a footer.
- **Two-line Build buttons:** Formatted every build button across all 5 vertical Leg silos as a stacked two-line button (line 1: uppercase kicker such as `BUILD 8` / `BUILD 12` with `DONE`/`NEXT` badge; line 2: readable title-case label such as `Code the Rover Brain` / `Every Gram Counts`).
- **Pre-Road-Mapping gating:** Before Road Mapping is finished (with Demo Mode OFF), `LEGS` shows only Leg 1 (`Prologue`, `Build 1`, and `Road Mapping` once unlocked) so the 5-Leg mission plan is not spoiled ahead of time. Finishing Road Mapping (or enabling Demo Mode) unlocks all 5 Legs.

### Road Mapping & Formal Risk Review #1 (`#/rm/1..4`)
- **Interactive Critical-Path Board (`#/rm/2`):** Full-width 5-Leg board (ex-ante builds only, no future surprise spoilers) with tappable inventory bins locking the Parts Counter into the top HUD, tap-or-drag dependency arrows (`Water Ice → Fuel Factory → Cryo Tanks → Engine Test → Ascent`) that bounce invalid orders with a physics/dependency explanation and light up the orange critical path on completion, plus the 2-branch storm contingency decision-tree fork.
- **Formal Risk Review #1 (`#/rm/3`):** Two-line header (`FORMAL RISK REVIEW #1` / `Mission Baseline · First Risk Audit`), brighter 3×3 grid with `SCORE = L × I` corner label and `/9` badges, `1 to 3` / `1 to 9` wording (replacing `1–3` / `1–9` so dashes never read like minus signs next to `×` and `=`), and the scoring formula on its own dedicated line in both the board header and dialogue.

### Risk Cards & Build 2 Refactor
- **Post-commit Risk Card pop-up:** Removed the left-column Risk Card slot from Build 1 and Build 2 Trade-off screens so left-side art (`HAB A · WORKBENCH`, `ALGAE TANK · TEST CULTURE`) stays prominent and KAY's box + `COMMIT DESIGN` never clip. Committing a design or toggling Build 2's backup scrubber now opens a unified Risk Card pop-up (with a `VIEW RISK CARD` button kept beside `COMMIT DESIGN` for re-inspection).
- **Unified Risk Card blueprint:** Every Risk Card (pop-up, `RISK CARDS` tab, and `NOTES` risk log) displays an explicit `RISK CARD` header label beside its status badge (`OPEN`, `REDUCED`, `CLOSED`, `WORSE`).
- **No future spoilers on open Risk Cards:** Hidden `COMES DUE IN` and future mitigation spoilers on `OPEN` Risk Cards (due timing remains strictly internal in game data for future-build callback pop-ups). Removed future Build 11 blackout spoiler text from Build 2's single-string backup scrubber UI.
- **Build 2 Optional Parallel Backup Scrubber:** Restructured header, dedicated `p = 0.10 → p² = 0.01` formula tag, and 3-button row (`BUY (−2 PARTS)`, `BUY (+2 SOLS)`, `SKIP (SINGLE-STRING)`) so all controls fit cleanly with zero clipping at `1180×820`.
- **Budget save auto-migration:** `GH.state()` now detects stale v06 countdown `gh.budget` saves (e.g. `473.9 sols`) and auto-migrates them to `1 sol / 20 parts` (counting up from Sol 1).

### Typography, Formulas, Units & Screen Fixes
- **Typography & contrast:** Bumped regular dialogue from `21px` to `22px`; raised brightness and size floor across all secondary, helper, subtitle, mono, `THE QUESTION`, `THE CHECK`, Trade-off, code-step, and `FILED IN THE CODE` text.
- **Clickable units:** Styled clickable units (`kPa`, `MPa`, `kg`, `sols`, etc.) in surrounding text color with only a thin underline (no colored pill/box highlight).
- **Dedicated-line formulas:** Placed math and chemical formulas on dedicated lines with substitutions and prose explanations on lines below across Build 1 (`Why it split`, `Ballpark: the hatch`, `TOOLS.hoop`, `TOOLS.kt`), Road Mapping (`Risk Review #1`), and Build 2 (`Ballpark: a month of air`, `Field test`, `TOOLS.dalton`).
- **Fermi screens (Build 1 & Build 2):** Full-width `BALLPARK · NO CALCULATOR` panel at top, enlarged prominent art on the left, compact bright numeric choice buttons on the right, and full-width `THE CHECK` below.
- **Build 1 Airlock (`THE AIRLOCK: YOUR FIRST CODE`):** Moved `AIRLOCK INTERLOCK · RELAY PANEL` art to the top of the right column above the airlock diagram and KAY's dialogue box so nothing clips at `1180×820`.
- **`TOOLS.hoop` (`CUT ALONG`):** Removed the horizontal dashed cut line from `END VIEW` so the dashed cut line shows only on `SIDE VIEW` (matching `CUT ACROSS`).
- **`DESIGN REVIEW` headline:** Added an inline SVG icon and dedicated `DESIGN REVIEW` headline line above the step text on Design Review screens.
- **Demo Mode:** Added `DEMO MODE` toggle beside `RESET (TEST)` in Tool Bench, unlocking all Legs/Builds/Recap immediately and docking a non-truncating `DEMO` toolbar (`SHOW ANSWER`, `PLUG THEM IN`, `RESET`) on active build, interlude, and recap screens.

---

## v07 (BUILD 0.7.0 · v07a & v07b) — Dec 18–19, 2026 (Live on `main`)

- **Top bar & lamps:** Added Nostos mission patch top-left, 3 dark-panel annunciator lamps (`WARNING`, `CAUTION`, `MSG`), and larger Earth icon with live light delay.
- **Six library drawers:** Added `RISK CARDS` as the 6th drawer and top nav tab.
- **Time & Parts model:** Switched time counter to count up (`SOLS ELAPSED`, starting at Sol 1) and Parts counter to 20 parts starting inventory.
- **Intro Rev 2 & TTS voice:** Updated Intro to Rev 2 script and regenerated 27 voice clips with sound-effect / stage-direction cues visible on screen for muted play but stripped from TTS speech.
- **Road Mapping & Interlude:** Added Road Mapping (`#/rm/1..4`) and the younger-brother interlude (`#/yi/1..3`, featuring Ada indigo hologram and Poka-Yoke sideways-plug fix).
- **Build 1 & Build 2 Rev 2 updates:** Added `b1_bootprint` teaser beat before Build 1 Got It Quiz; revised Build 2 (`Breathe`) with Rev 2 CO₂ specs, algae tank option, parallel backup scrubber, and Mystery Step 1 (`REPLAY_FLAG_TRUE`) on decrypt.
