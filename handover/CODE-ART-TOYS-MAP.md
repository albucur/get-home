# CODE · ART · TOYS MAP · GET HOME (BUILD 0.19.0 · v19.0)

Written Wed Dec 23, 2026 (ET) for a brand-new bot that has to find and fix anything in the game. It maps every build, interlude, interactive toy, art folder, canonical reference and Main Deck drawer to its source files and routes. Paths are relative to the repo root. Built from a Playwright crawl of every step at 1180×820 in Demo Mode plus a dump of the app's data objects (the crawl records what each step actually shows; the source scan catches art that only appears after an interaction).

Companion files: `HANDOVER.md` (START HERE), `STATUS.md`, `handover/WORKFLOW-RULES.md`, `handover/teaser/README.md` (trailer), `art-src/ART-MAP.md` (every generated image, used and spare), `LAYOUT-SPEC.md` (layout and art sizes), `PLANTS.md` (clues and payoffs).

## 1. Architecture and entry points

| Piece | Where | Notes |
|---|---|---|
| Page shell | `index.html` | Loads CSS, vendor libs (KaTeX + mhchem, JSXGraph), data, engines and chapter scripts in order, then calls `GH.start()`. No build step. |
| Router, stage, frame | `assets/js/core/app.js` | Hash router (`route()`), screen registry (`GH.screen(id, {...})`), back trail, stage scaling. `VERSION` (line 5) holds `BUILD 0.19.0 · v19.0`. The stage is 820 logical px tall and as wide as the window allows (`fit()`: scale = min(width/1180, height/820)), so wide windows make art taller and can push content below the fold. |
| Save state | `assets/js/core/store.js` | localStorage save (progress, choices, parts, sols, notes). Demo Mode flag `gh.demo`. |
| Audio | `assets/js/core/audio.js`, `assets/audio/voice/` (voice clips), `assets/audio/sfx/` | Voice lines play from LISTEN / ▶ buttons; SFX are synthesized or file-based. |
| THE CODE engine | `assets/js/core/sourcecode*.js`, `data/code-cards.js` | Re-skinned Build the Suit SOURCE CODE vault. Cards live in `PW_SC` (`kind: 'law'` = 37 Code Laws, `kind: 'draw'` = 20 Blueprints). |
| Blueprints (Live Drawings) | `data/drawings.js`, `assets/js/engines/drawings.js` | Route `#/draw/<id>`. The 15 newer Blueprints use the `.bp-split` layout (actual hardware cutaway beside the live schematic), defined in `assets/js/engines/drawings.js` and styled in `assets/css/app.css`. |
| Main Deck + drawers | `assets/js/kit/deck.js`, `data/deck.js` | `#/deck`, `#/deck/<intro\|hab\|bench>`, tabs `#/code`, `#/blueprints`, `#/stories`, `#/memories`, `#/risks`; drawers `#/notes`, Units glossary. |
| Notes, recaps, risks | `assets/js/kit/notes.js`, `data/notes.js` | `#/notes` (Avi's Notes), `#/recap/hab`, `#/recap/power`, `#/recap/fuel`, `#/recap/ascent`, `#/recap/launch`, `#/risks`. |
| Demo Mode | `assets/js/kit/demo.js` | Demo strip with SHOW ANSWER, PLUG THEM IN, RESET; unlocks NEXT. The Demo password is never written in files. |
| Font floor | `assets/js/kit/fontfloor.js` | Enforces the 16 px minimum text size. |
| Shared tools and pop-ups | `assets/js/kit/tools-extra.js`, `screens-a.js`, `screens-b.js`, `ui.js` | Trade-off, hints, KAY panel, blocks, typed code, calculator, unit pop-ups. |
| Styles | `assets/css/*.css`, `chapters/*/*.css` | **Title card background: `assets/css/kit.css` line 4** = `url(../art/title/bg_night.jpg)` (`.ttlcard .bg`). This is the Mars opening card queued for replacement (see `STATUS.md`). |
| Content data | `data/*.js` | `stories.js` (Origin Stories), `streams.js` (Evening Streams), `units.js` (37 units), `parts.js`, `notes.js`, `kit.js`, `deck.js`, `drawings.js`, `code-cards.js`. |
| Chapters | `chapters/intro/`, `chapters/hab/`, `chapters/power/`, `chapters/fuel/` | One `*-data.js` (words, numbers, art paths) + one `*.js` (renderers, toys) + one `*.css` per build from Build 3 on. |
| Tests | `tests/m1.test.mjs` … `tests/m35_leg5recap.spec.js` | Playwright + Google Chrome. `cd tests && npm install`, then `node mN...`. `URL0=https://albucur.github.io/get-home/` runs against the live site. |

**Routes**

- `#/title` → `#/intro/1..10` (Prologue).
- Leg 1: `#/hab/1/<step>` (Build 1, 11 steps) → `#/rm/1..4` (Road Mapping) → `#/yi/1..3` (Yo's Interlude, The Stowaway) → `#/hab/2/<step>` (Build 2, 11 steps).
- Builds 3 to 16: `#/bN/<step>`, e.g. `#/b3/1`, `#/b16/12`.
- Interludes and Hermes: `#/med` = `#/med/1..4` (The Fever), `#/hm` = `#/hm/1..7` (Hermes Manifest), `#/hf` = `#/hf/1..7` (The Human Factor), `#/kh` = `#/kh/1..7` (KAY, Open the Hatch).
- Libraries: `#/deck`, `#/code`, `#/code/<card id>`, `#/blueprints`, `#/draw/<id>`, `#/stories`, `#/story/<slug>`, `#/memories`, `#/notes`, `#/risks`, `#/recap/hab`, `#/recap/power`, `#/recap/fuel`, `#/recap/ascent`, `#/recap/launch`.
- Unknown hashes fall back to `#/title`; a step past the end shows the last step.

**Verification on the 3 target viewports (always):** serve with `python3 -m http.server 8000`, then run the suites in Playwright at `1180×682` (Gerry's iPad Safari full screen), `1180×820` (iPad landscape) and `1611×962` (desktop). Check: no page/console errors, no broken images or audio, no banned words, no text under 16 px, no clipped toy controls, no page scroll. Demo Mode (`localStorage gh.demo = 1`) lets you jump straight to any route.

## 2. Every build and interlude

"Steps" is the number of distinct steps the crawl reached. "Art seen per step" lists the images on screen when the step first opens (KAY/Ada/Yo portraits included); "All art referenced in source" adds images that appear after an interaction or on later beats of the same step. Steps showing `-` are toy/board screens drawn in SVG/canvas/HTML.

| Leg | Build / Interlude | Route | Steps | Source files | Interactive toys / tools | Art seen per step |
|---|---|---|---|---|---|---|
| Prologue | Wake, alone (Intro, 10 beats) | `#/intro/1..10` | 10 | `chapters/intro/beats.js`, `chapters/intro/intro.js`, `chapters/intro/voice.js` | Visor frost wipe (canvas, beats 2 and 7), pod crew cards, breaker panel K-1/K-2/K-3, window frost wipe, parts-aside slider | 1: title/bg_night.jpg · 2: intro/t_pod_pov_v2.jpg · 3: intro/t_pods_v2.jpg · 4: intro/pose_panel.jpg · 5: intro/t_kay_meet_v3.jpg, kay/kt06_glitch_confused.jpg · 6: intro/t_pods_v2.jpg · 7: intro/t_window_avram_v2.jpg · 8: - · 9: intro/tile_sealant.jpg, intro/tile_plate.jpg, intro/tile_clamps.jpg, intro/tile_kevlar.jpg, intro/tile_cartridge.jpg, intro/tile_tool.jpg, kay/kay_neutral.jpg · 10: intro/t_seam_v2.jpg |
| Leg 1 · The Hab | Build 1 · Hull Breach | `#/hab/1/1..11` | 11 | `chapters/hab/builds.js`, `chapters/hab/hab.js` | Hoop-stress cut test (CUT ALONG / CUT AROUND), Fermi force guess, airlock interlock block order, trade-off (doubler), stress-concentration test (hole shapes + pressure slider) | 1: hab/seam_leak_b.jpg · 2: hab/seam_leak_b.jpg · 3: hab/pose_gauge_v2.jpg · 4: hab/b1_airlock_relay.jpg · 5: - · 6: hab/hab_bench.jpg, kay/kay_neutral.jpg · 7: - · 8: story/comet/p1_flight.jpg, story/tea-leaves/p1_station.jpg · 9: hab/seam_good_b.jpg · 10: hab/b1_bootprint.jpg · 11: hab/pose_win.jpg |
| Leg 1 · The Hab | Road Mapping (Mission Plan) | `#/rm/1..4` | 4 | `chapters/hab/rm_yi.js` | Inventory bins, Critical-Path Board ordering, Formal Risk Review #1 grid | 1: hab/hab_bench.jpg · 2: - · 3: - · 4: hab/hab_bench.jpg |
| Leg 1 · The Hab | Interlude · The Stowaway (Yo's Interlude) | `#/yi/1..3` | 3 | `chapters/hab/rm_yi.js` | Dialogue choices, Ada inspection, sideways telemetry plug (PULL PLUG / SNAP COLLAR / TEST FIT) | 1: hab/yi_yohan_reveal.jpg, yohan/yohan_neutral.jpg · 2: ada/ada_neutral.jpg, yohan/yohan_grin.jpg · 3: hab/yi_sideways_plug.jpg, yohan/yohan_focused.jpg |
| Leg 1 · The Hab | Build 2 · Breathe | `#/hab/2/1..11` | 11 | `chapters/hab/builds.js`, `chapters/hab/hab.js` | Fermi CO₂ guess, single-threshold fan loop, hysteresis two-threshold loop (FAN_ON_AT / FAN_OFF_AT), scrubber trade-off + optional parallel backup, failure-mode checks | 1: hab/scrub_working_b.jpg · 2: hab/scrub_open_b.jpg · 3: - · 4: - · 5: - · 6: hab/garden_2.jpg, kay/kay_neutral.jpg · 7: - · 8: story/apollo13/p1_lifeboat.jpg, story/bios3/p1_tanks.jpg, story/biosphere2/p1_desert.jpg · 9: - · 10: hab/scrub_working_b.jpg · 11: hab/pose_wall_v3.jpg |
| Leg 2 · Power & Comms | Build 3 · Keep the Lights On | `#/b3/1..7` | 7 | `chapters/power/b3-data.js`, `chapters/power/b3.js`, `chapters/power/b3.css` | Parts picker; Toy 3A String Builder; Toy 3B State Machine & 10-Sol Storm | 1: power/b3_dust_storm.jpg, intro/tile_sealant.jpg, intro/tile_cartridge.jpg, power/b3_power_bench.jpg, intro/tile_plate.jpg · 2: - · 3: - · 4: power/b3_yo_breaker.jpg · 5: power/b3_kestrel_rtg.jpg, kay/kay_neutral.jpg · 6: power/b3_night_lit.jpg, kay/kt11_thinking.jpg · 7: power/b3_pose_panel.jpg, kay/kt04_grudging_approval.jpg, power/b3_night_lit.jpg |
| Leg 2 · Power & Comms | Build 4 · Don't Freeze | `#/b4/1..6` | 6 | `chapters/power/b4-data.js`, `chapters/power/b4.js`, `chapters/power/b4.css` | Parts picker; Toy 4A Heat Leak & Lying Thermostat sim | 1: power/b4_frost_hull.jpg, intro/tile_tool.jpg, intro/tile_cartridge.jpg, intro/tile_kevlar.jpg, intro/tile_clamps.jpg · 2: - · 3: power/b4_yo_gelpack.jpg · 4: power/b4_mylar_hab.jpg · 5: kay/kt01_neutral_listening.jpg · 6: power/b4_mylar_hab.jpg, kay/kt04_grudging_approval.jpg |
| Leg 2 · Power & Comms | Interlude · The Fever (Medical) | `#/med/1..4` | 4 | `chapters/power/med-data.js`, `chapters/power/med.js`, `chapters/power/med.css` | 7-step structured diagnosis board (drag/tap evidence pins onto hypotheses), dose choice | 1: power/med_yo_galley.jpg · 2: - · 3: kay/kt11_thinking.jpg · 4: yohan/yohan_grin.jpg, kay/kt04_grudging_approval.jpg |
| Leg 2 · Power & Comms | Build 5 · Phone Home | `#/b5/1..7` | 7 | `chapters/power/b5-data.js`, `chapters/power/b5.js`, `chapters/power/b5.css` | M11 Part & Tool Picker; Toy 5A Transistor Switch Board; Toy 5B Kepler Orbits & Dish-Scan Loop | 1: power/b5_comms_dish.jpg · 2: power/b5_transistor_bench.jpg · 3: - · 4: power/b5_yo_mic.jpg · 5: power/b5_dish_lock.jpg · 6: kay/kt11_thinking.jpg · 7: power/b5_dish_lock.jpg, kay/kt04_grudging_approval.jpg |
| Leg 2 · Power & Comms | Hermes Manifest | `#/hm/1..7` | 7 | `chapters/power/hm-data.js`, `chapters/power/hm.js`, `chapters/power/hm.css` | Manifest Knapsack Board (greedy vs manual pack), Expected-Value Ship Picker | 1: hab/hab_bench.jpg · 2: - · 3: power/b3_power_bench.jpg · 4: - · 5: power/b4_yo_gelpack.jpg · 6: hab/hab_bench.jpg · 7: hab/hm_resupply_landing.jpg, kay/kt04_grudging_approval.jpg |
| Leg 3 · Make the Propellant | Build 6 · Find Water | `#/b6/1..7` | 7 | `chapters/fuel/b6-data.js`, `chapters/fuel/b6.js`, `chapters/fuel/b6.css` | Parts picker; Toy 6A A-Frame Trig & Winch Gears; Toy 6B Polarity Diode & 2:1 Electrolysis Cell | 1: fuel/b6_crater_drill.jpg · 2: - · 3: fuel/b6_yo_jumper.jpg · 4: - · 5: fuel/b6_aframe_hoist.jpg · 6: - · 7: fuel/b6_aframe_hoist.jpg |
| Leg 3 · Make the Propellant | Build 7 · Fuel Factory | `#/b7/1..6` | 6 | `chapters/fuel/b7-data.js`, `chapters/fuel/b7.js`, `chapters/fuel/b7.css` | Parts picker; Toy 7A Atom Kitchen (Sabatier, limiting reagent, atom-balance bars) | 1: fuel/b7_fuel_shed.jpg · 2: - · 3: fuel/b7_yo_brownout.jpg · 4: - · 5: - · 6: fuel/b7_fuel_shed.jpg |
| Leg 3 · Make the Propellant | Interlude · The Human Factor | `#/hf/1..7` | 7 | `chapters/fuel/hf-data.js`, `chapters/fuel/hf.js`, `chapters/fuel/hf.css` | Cockpit Crunch tunnel-vision console, Post-it notes stack (Builds 3/5/7 logs), 4-slice Swiss Cheese stack | 1: fuel/hf_opening.jpg · 2: - · 3: fuel/hf_nearmiss.jpg · 4: fuel/hf_opening.jpg · 5: - · 6: fuel/hf_checklist.jpg · 7: - |
| Leg 3 · Make the Propellant | Build 8 · Code the Rover Brain | `#/b8/1..7` | 7 | `chapters/fuel/b8-data.js`, `chapters/fuel/b8.js`, `chapters/fuel/b8.css` | Parts picker; Toy 8A Route Search (DFS/BFS/Dijkstra/A*); Toy 8B crate tour (greedy vs swap); Toy 8C Mod-10 checksum | 1: fuel/b8_rover_console.jpg, ada/ada_neutral.jpg, ada/ada_warm.jpg, ada/ada_skeptical.jpg · 2: ada/ada_neutral.jpg · 3: fuel/b8_yo_marker.jpg · 4: ada/ada_warm.jpg · 5: ada/ada_concerned.jpg · 6: - · 7: fuel/b8_rover_console.jpg, fuel/b8_yo_marker.jpg |
| Leg 4 · Ascent Prep | Build 9 · Cold Storage | `#/b9/1..8` | 8 | `chapters/fuel/b9-data.js`, `chapters/fuel/b9.js`, `chapters/fuel/b9.css` | Toy 9A Tank Lab (stress–strain, boil-off & pressure, shared bulkhead, 1.5× proof test; split over steps 2 and 3); LOX alarm cross-check | 1: ascent/b9_cryo_yard.jpg · 2: - · 3: - · 4: - · 5: ascent/b9_cryo_yard.jpg · 6: ascent/b9_cryo_yard.jpg · 7: - · 8: ascent/b9_cryo_yard.jpg |
| Leg 4 · Ascent Prep | Build 10 · Light the Fire | `#/b10/1..8` | 8 | `chapters/fuel/b10-data.js`, `chapters/fuel/b10.js`, `chapters/fuel/b10.css` | Parts picker; Toy 10A Engine Bench; Toy 10B Truss, I-Beam & Resonance Lab; Toy 10C firing State Machine + hot fire | 1: ascent/b10_test_stand.jpg · 2: - · 3: - · 4: - · 5: - · 6: ascent/b10_test_stand.jpg · 7: - · 8: ascent/b10_test_stand.jpg |
| Leg 4 · Ascent Prep | Interlude · KAY, Open the Hatch | `#/kh/1..7` | 7 | `chapters/fuel/kh-data.js`, `chapters/fuel/kh.js`, `chapters/fuel/kh.css` | Daisy Bell playback, Inside KAY's Black Box probe (decision trace, manga camera), brass gauge cross-check + soft reset | 1: ascent/kh_lockout.jpg · 2: ascent/kh_lockout.jpg · 3: - · 4: ascent/kh_manga_gauge.jpg · 5: - · 6: ascent/kh_bulkhead_manga.jpg · 7: - |
| Leg 4 · Ascent Prep | Build 11 · Feed the Beast | `#/b11/1..10` | 10 | `chapters/fuel/b11-data.js`, `chapters/fuel/b11.js`, `chapters/fuel/b11.css` | Toy 11A Pascal Hydraulic Jack; Toy 11B Pipe Drop & Cavitation Pump; M11 parts picker (step 4); Toy 11B/11C Series Chain reliability builder | 1: ascent/b11_feed_bench.jpg · 2: - · 3: ascent/b11_feed_bench.jpg · 4: ascent/b11_feed_bench.jpg · 5: - · 6: - · 7: ascent/b11_feed_bench.jpg · 8: ascent/b11_feed_bench.jpg · 9: - · 10: ascent/b11_feed_bench.jpg |
| Leg 5 · Launch | Build 12 · Every Gram Counts | `#/b12/1..10` | 10 | `chapters/fuel/b12-data.js`, `chapters/fuel/b12.js`, `chapters/fuel/b12.css` | Toy 12A black-box probe of 5 unlabeled units; critical-path job ordering; Toy 12B staging & rocket equation; Euler buckling column test | 1: launch/b12_hermes_hard_landing.jpg · 2: launch/b12_hermes_hard_landing.jpg · 3: launch/b12_hoodie_crate.jpg · 4: - · 5: - · 6: - · 7: - · 8: launch/b12_hermes_hard_landing.jpg · 9: - · 10: launch/b12_hermes_hard_landing.jpg, launch/b12_hoodie_crate.jpg |
| Leg 5 · Launch | Build 13 · Keep It Upright | `#/b13/1..9` | 9 | `chapters/fuel/b13-data.js`, `chapters/fuel/b13.js`, `chapters/fuel/b13.css` | Toy 13A PID Balance Lab (P → PD → PID, windup, anti-windup); Toy 13B 2-of-3 gyro voting; Toy 13C sample rate & aliasing; queue flush | 1: launch/b13_test_hop.jpg · 2: - · 3: - · 4: - · 5: - · 6: launch/b13_test_hop.jpg · 7: launch/b13_test_hop.jpg · 8: - · 9: launch/b13_test_hop.jpg |
| Leg 5 · Launch | Build 14 · Climb to Orbit | `#/b14/1..9` | 9 | `chapters/fuel/b14-data.js`, `chapters/fuel/b14.js`, `chapters/fuel/b14.css` | Newton's cannonball; gravity-turn climb; inside/outside lap race; closed-loop guidance (typed code) run; Kepler phasing | 1: launch/b14_orbit_argo.jpg · 2: - · 3: - · 4: - · 5: - · 6: - · 7: launch/b14_ascent_liftoff.jpg · 8: - · 9: launch/b14_orbit_argo.jpg |
| Leg 5 · Launch | Build 15 · Go / No-Go | `#/b15/1..9` | 9 | `chapters/fuel/b15-data.js`, `chapters/fuel/b15.js`, `chapters/fuel/b15.css` | Flight Readiness Board + Risk Review #3; fault-tree probability toy; sensor cross-check + frost camera; HOLD & PURGE / LAUNCH / SCRUB | 1: launch/b15_cabin_pods.jpg · 2: - · 3: - · 4: - · 5: - · 6: - · 7: launch/b15_cabin_pods.jpg · 8: - · 9: launch/b15_liftoff.jpg |
| Leg 5 · Launch | Build 16 · All the Way Home (+ Leg 5 Recap #/recap/launch) | `#/b16/1..12` | 12 | `chapters/fuel/b16-data.js`, `chapters/fuel/b16.js`, `chapters/fuel/b16.css` | Stage separation command; Toy 16A rendezvous with Argo; Toy 16B stop the spin; transit map (Keplerian Hohmann); Toy 16C arriving at Earth (engine braking / aerobraking); Toy 16D LEO rendezvous with the ferry; 5-beat re-entry; launch replay | 1: launch/b16_climb.jpg · 2: - · 3: launch/b16_docking_argo.jpg · 4: - · 5: launch/b16_spin_recovery.jpg · 6: - · 7: launch/b16_cone_sep.jpg · 8: launch/b16_starship_leo.jpg · 9: launch/b16_dock_starship.jpg · 10: - · 11: - · 12: launch/b16_bluemarble.jpg |

All art referenced in the source files of each build (for art fixes):

- **Wake, alone (Intro, 10 beats)**: `assets/art/intro/pose_panel.jpg`, `assets/art/intro/t_gauge.jpg`, `assets/art/intro/t_kay_meet_v3.jpg`, `assets/art/intro/t_pod_pov_v2.jpg`, `assets/art/intro/t_pods_v2.jpg`, `assets/art/intro/t_seam_v2.jpg`, `assets/art/intro/t_window_avram_v2.jpg`, `assets/art/intro/tile_cartridge.jpg`, `assets/art/intro/tile_clamps.jpg`, `assets/art/intro/tile_kevlar.jpg`, `assets/art/intro/tile_plate.jpg`, `assets/art/intro/tile_sealant.jpg`, `assets/art/intro/tile_tool.jpg`, `assets/art/kay/kay_neutral.jpg`, `assets/art/kay/kt06_glitch_confused.jpg`, `assets/art/title/bg_night.jpg`
- **Build 1 · Hull Breach**: `assets/art/hab/b1_airlock_relay.jpg`, `assets/art/hab/b1_bootprint.jpg`, `assets/art/hab/garden_2.jpg`, `assets/art/hab/hab_bench.jpg`, `assets/art/hab/pose_gauge_v2.jpg`, `assets/art/hab/pose_wall_v3.jpg`, `assets/art/hab/pose_win.jpg`, `assets/art/hab/scrub_open_b.jpg`, `assets/art/hab/scrub_working_b.jpg`, `assets/art/hab/seam_good_b.jpg`, `assets/art/hab/seam_leak_b.jpg`, `assets/art/kay/kay_neutral.jpg`, `assets/art/story/comet/p1_flight.jpg`, `assets/art/story/tea-leaves/p1_station.jpg`
- **Road Mapping (Mission Plan)**: `assets/art/ada/ada_neutral.jpg`, `assets/art/ada/ada_warm.jpg`, `assets/art/hab/hab_bench.jpg`, `assets/art/hab/yi_sideways_plug.jpg`, `assets/art/hab/yi_yohan_reveal.jpg`, `assets/art/yohan/yohan_focused.jpg`, `assets/art/yohan/yohan_grin.jpg`, `assets/art/yohan/yohan_neutral.jpg`
- **Interlude · The Stowaway (Yo's Interlude)**: `assets/art/ada/ada_neutral.jpg`, `assets/art/ada/ada_warm.jpg`, `assets/art/hab/hab_bench.jpg`, `assets/art/hab/yi_sideways_plug.jpg`, `assets/art/hab/yi_yohan_reveal.jpg`, `assets/art/yohan/yohan_focused.jpg`, `assets/art/yohan/yohan_grin.jpg`, `assets/art/yohan/yohan_neutral.jpg`
- **Build 2 · Breathe**: `assets/art/hab/b1_airlock_relay.jpg`, `assets/art/hab/b1_bootprint.jpg`, `assets/art/hab/garden_2.jpg`, `assets/art/hab/hab_bench.jpg`, `assets/art/hab/pose_gauge_v2.jpg`, `assets/art/hab/pose_wall_v3.jpg`, `assets/art/hab/pose_win.jpg`, `assets/art/hab/scrub_open_b.jpg`, `assets/art/hab/scrub_working_b.jpg`, `assets/art/hab/seam_good_b.jpg`, `assets/art/hab/seam_leak_b.jpg`, `assets/art/kay/kay_neutral.jpg`, `assets/art/story/apollo13/p1_lifeboat.jpg`, `assets/art/story/bios3/p1_tanks.jpg`, `assets/art/story/biosphere2/p1_desert.jpg`
- **Build 3 · Keep the Lights On**: `assets/art/intro/tile_cartridge.jpg`, `assets/art/intro/tile_plate.jpg`, `assets/art/intro/tile_sealant.jpg`, `assets/art/kay/kay_neutral.jpg`, `assets/art/kay/kt04_grudging_approval.jpg`, `assets/art/kay/kt11_thinking.jpg`, `assets/art/power/b3_dust_storm.jpg`, `assets/art/power/b3_kestrel_rtg.jpg`, `assets/art/power/b3_night_lit.jpg`, `assets/art/power/b3_pose_panel.jpg`, `assets/art/power/b3_power_bench.jpg`, `assets/art/power/b3_yo_breaker.jpg`
- **Build 4 · Don't Freeze**: `assets/art/intro/tile_cartridge.jpg`, `assets/art/intro/tile_clamps.jpg`, `assets/art/intro/tile_kevlar.jpg`, `assets/art/intro/tile_tool.jpg`, `assets/art/kay/kt01_neutral_listening.jpg`, `assets/art/kay/kt04_grudging_approval.jpg`, `assets/art/power/b4_frost_hull.jpg`, `assets/art/power/b4_mylar_hab.jpg`, `assets/art/power/b4_yo_gelpack.jpg`
- **Interlude · The Fever (Medical)**: `assets/art/kay/kt04_grudging_approval.jpg`, `assets/art/kay/kt11_thinking.jpg`, `assets/art/power/med_yo_galley.jpg`, `assets/art/yohan/yohan_grin.jpg`
- **Build 5 · Phone Home**: `assets/art/hab/b1_bootprint.jpg`, `assets/art/kay/kt04_grudging_approval.jpg`, `assets/art/kay/kt11_thinking.jpg`, `assets/art/power/b5_comms_dish.jpg`, `assets/art/power/b5_dish_lock.jpg`, `assets/art/power/b5_transistor_bench.jpg`, `assets/art/power/b5_yo_mic.jpg`
- **Hermes Manifest**: `assets/art/hab/hab_bench.jpg`, `assets/art/hab/hm_resupply_landing.jpg`, `assets/art/kay/kt04_grudging_approval.jpg`, `assets/art/power/b3_power_bench.jpg`, `assets/art/power/b4_yo_gelpack.jpg`
- **Build 6 · Find Water**: `assets/art/fuel/b6_aframe_hoist.jpg`, `assets/art/fuel/b6_crater_drill.jpg`, `assets/art/fuel/b6_yo_jumper.jpg`
- **Build 7 · Fuel Factory**: `assets/art/fuel/b7_fuel_shed.jpg`, `assets/art/fuel/b7_yo_brownout.jpg`
- **Interlude · The Human Factor**: `assets/art/fuel/hf_checklist.jpg`, `assets/art/fuel/hf_nearmiss.jpg`, `assets/art/fuel/hf_opening.jpg`
- **Build 8 · Code the Rover Brain**: `assets/art/ada/ada_concerned.jpg`, `assets/art/ada/ada_neutral.jpg`, `assets/art/ada/ada_skeptical.jpg`, `assets/art/ada/ada_warm.jpg`, `assets/art/fuel/b8_rover_console.jpg`, `assets/art/fuel/b8_yo_marker.jpg`
- **Build 9 · Cold Storage**: `assets/art/ada/ada_neutral.jpg`, `assets/art/ascent/b9_cryo_yard.jpg`, `assets/art/hab/b1_bootprint.jpg`
- **Build 10 · Light the Fire**: `assets/art/ascent/b10_test_stand.jpg`
- **Interlude · KAY, Open the Hatch**: `assets/art/ascent/kh_bulkhead_manga.jpg`, `assets/art/ascent/kh_lockout.jpg`, `assets/art/ascent/kh_manga_gauge.jpg`, `assets/art/ascent/kh_open_reset.jpg`
- **Build 11 · Feed the Beast**: `assets/art/ascent/b11_feed_bench.jpg`
- **Build 12 · Every Gram Counts**: `assets/art/launch/b12_hermes_hard_landing.jpg`, `assets/art/launch/b12_hoodie_crate.jpg`
- **Build 13 · Keep It Upright**: `assets/art/launch/b13_test_hop.jpg`
- **Build 14 · Climb to Orbit**: `assets/art/launch/b14_ascent_liftoff.jpg`, `assets/art/launch/b14_orbit_argo.jpg`
- **Build 15 · Go / No-Go**: `assets/art/launch/b15_cabin_pods.jpg`, `assets/art/launch/b15_liftoff.jpg`
- **Build 16 · All the Way Home (+ Leg 5 Recap #/recap/launch)**: `assets/art/launch/b14_orbit_argo.jpg`, `assets/art/launch/b16_bluemarble.jpg`, `assets/art/launch/b16_climb.jpg`, `assets/art/launch/b16_cone_sep.jpg`, `assets/art/launch/b16_departure.jpg`, `assets/art/launch/b16_dock_starship.jpg`, `assets/art/launch/b16_docking_argo.jpg`, `assets/art/launch/b16_earth_aero.jpg`, `assets/art/launch/b16_pods_waking.jpg`, `assets/art/launch/b16_spin.jpg`, `assets/art/launch/b16_spin_recovery.jpg`, `assets/art/launch/b16_staging.jpg`, `assets/art/launch/b16_starship_interior_kay.jpg`, `assets/art/launch/b16_starship_interior_reentry.jpg`, `assets/art/launch/b16_starship_leo.jpg`, `assets/art/launch/b16_starship_reentry.jpg`

Art-count note: the standing rule is at least 3 art panels per build and interlude (opening, mid-build action, exit). Several builds from Build 3 on show fewer distinct panels (for example Builds 7, 9, 10, 11, 12, 13). The **Builds 3 to 16 thin-art backfill** is queued (morning report tag S2) and waits on Gerry's go.

## 3. Interactive toys catalog

Every control and readout in the script's toy spec exists so the player manipulates the science hands-on; none may be dropped. Toy controls must never be clipped, off-screen, or below ▼ MORE; if they do not fit, the toy gets its own step.

| Toy | Build / step | JS file / renderer | Controls | Science model | Debug / fix notes |
|---|---|---|---|---|---|
| Intro visor / window wipe | Prologue beats 2, 7 | chapters/intro/intro.js | Drag a finger across the frosted visor / window (canvas `canvas.erase`) | Frost clears where the finger passes | If the wipe does not clear, check pointer events on the canvas and the auto-play fallback. |
| Airlock interlock | Build 1 step 4 | chapters/hab/hab.js, chapters/hab/builds.js | Move up / Move down to order the blocks, RUN IT | Ordered AND-style interlock: both conditions must be true in order | Compare with Blueprint `d_gate` (AND gate). |
| Stress concentration test | Build 1 step 7 | chapters/hab/hab.js | Hole shape chips (Round K 2.5, Rounded square K 4, Sharp square K 10), pressure slider, RUN STRESS TEST | Peak stress = K × hoop stress; sharp corners fail first | Check the formula lines are on their own lines. |
| Fan loop / hysteresis | Build 2 steps 3 and 5 | chapters/hab/hab.js | FAN_AT slider (step 3); FAN_ON_AT and FAN_OFF_AT sliders (step 5); RUN 20 MINUTES | Single threshold chatters around the set point; two thresholds (hysteresis) stop the chatter | Blueprint `d_hyst` shows the same 20-minute trace. |
| Road Mapping Critical Path | Road Mapping steps 1–2 | chapters/hab/rm_yi.js | Tap inventory bins, order the critical-path board, storm/clear branch | Parts budget (1 sol / 20 parts) and critical path ordering | Saves from v06 migrate to the 1 sol / 20 parts budget. |
| Sideways telemetry plug | Yo's Interlude step 3 | chapters/hab/rm_yi.js | PULL PLUG, SNAP COLLAR, TEST FIT | Connector keying: the plug only seats the right way | - |
| Toy 3A String Builder | Build 3 step 2 | chapters/power/b3.js | PARALLEL (1×6) / 2×3 HYBRID / SERIES (6×1), cable length slider, 14/10/6 AWG gauge, load slider | Series/parallel voltage and current, wire resistance and I²R loss | Code Law `ohm_loss`; Blueprint `d_wire_loss`. |
| Toy 3B State Machine & 10-Sol Storm | Build 3 step 3 | chapters/power/b3.js | DELETE DEAD MAST, rule checkboxes (DAY/STORM conditions), RUN 10-SOL STORM | Finite state machine DAY / NIGHT / STORM over a 10-sol storm; battery state of charge | Open review tag A1: STORM grow-light behaviour vs card text. |
| Toy 4A Heat Leak & Lying Thermostat | Build 4 step 2 | chapters/power/b4.js | THERMAL CAM, HEATER AUTO, insulation thickness slider, surface finish (Matte Black / Painted / Shiny Mylar), radiator flap slider | Three heat paths (conduction, convection, radiation), insulation and emissivity, thermal mass | Blueprint `d_heat_paths`. |
| Medical diagnosis board | Medical Interlude step 2 | chapters/power/med.js | Drag or tap evidence pins (CO₂, cabin temperature, sample-bag smudge, vitals) onto hypotheses; dose choice | 7-step structured elimination | Code Law `c_med_7step`. |
| Toy 5A Transistor Switch Board | Build 5 step 2 | chapters/power/b5.js | BASE LOW / BASE HIGH, base voltage slider 0 to 5 V, bus 12 / 24 / 28 V | Transistor as a switch: small base current controls the collector load | - |
| Toy 5B Kepler Orbits & Dish-Scan Loop | Build 5 step 3 | chapters/power/b5.js | Kepler calendar slider, beam width Wide 30° / Med 10° / Narrow 2°, step 1° / 2° / 5°, RUN SKY-SCAN LOOP | Earth–Mars geometry and light delay; while-loop sky scan; inverse-square signal drop | Blueprint `d_invsq`; Code Laws `b5_invsq`, `b5_loop`. |
| Hermes Knapsack + Expected Value | Hermes Manifest steps 2–3 | chapters/power/hm.js | SHOW GREEDY AUTO-PACK / MANUAL PACK, crate cards; ship picker | 0/1 knapsack (value within mass limit); expected value = probability × payoff | Open review tag A2 (six vs 14 sols). |
| Toy 6A A-Frame & Winch Gears | Build 6 step 2 | chapters/fuel/b6.js | Cable angle slider 10 to 85°, gear ratio 1:1 / 3:1 / 6:1 / 12:1, motor torque slider, load choice | Cable tension rises as the angle gets shallower (T = W / (2 sin θ)); gear ratio trades speed for torque | Blueprint `d_aframe`. |
| Toy 6B Polarity Diode & Electrolysis | Build 6 step 4 | chapters/fuel/b6.js | FORWARD / YO-BACKWARDS polarity, 20 A fuse, one-way diode, current slider, RUN ELECTROLYSIS | Diode passes current one way; water electrolysis gives H₂ : O₂ = 2 : 1 by volume | - |
| Toy 7A Atom Kitchen (chemistry balance) | Build 7 step 2 (balance holo on step 6) | chapters/fuel/b7.js | CO₂ intake slider, H₂ intake slider, reactor heater slider, water-recycle loop, O₂ source NONE / EXTRA ELECTROLYSIS / MOXIE | Sabatier reaction CO₂ + 4 H₂ → CH₄ + 2 H₂O; limiting reagent; atom balance bars; oxygen margin | The trailer v2 chemistry beat captures Build 7 step 6 → BALANCE HOLO. Blueprint `d_sabatier`. |
| Human Factors console + Swiss Cheese | Human Factor Interlude steps 2–5 | chapters/fuel/hf.js | Silence yellow light / ack ping, VENT / STOP TRANSFER, flip Post-it notes, toggle 4 cheese slices | Tunnel vision under alarm load; Swiss Cheese model of layered defences; CRM | Blueprint `d_swiss_cheese`. |
| Toy 8 Route Search, crate tour, checksum | Build 8 steps 2, 4, 5 | chapters/fuel/b8.js | LIFO STACK (DFS) / FIFO QUEUE (BFS) / DIJKSTRA / A*, heuristic weight slider; crate chips, GREEDY, SWAP B ↔ C; CHECKSUM toggle, INJECT RIDGE STATIC | Search strategies and admissible heuristics; greedy nearest-neighbour trap; parity checksum detects corruption | Blueprint `d_bfs_grid`. |
| Toy 9A Tank Lab | Build 9 steps 2–3 | chapters/fuel/b9.js | Tabs STRESS–STRAIN TESTER / TANK: BOIL-OFF & PRESSURE / SHARED BULKHEAD / 1.5× PROOF TEST; material buttons (Carbon Steel, 304L Stainless, Al-Li, Composite); specimen temperature slider | Brittle transition at cryo temperatures; ideal gas law and boil-off; hoop stress; proof test and factor of safety | Split across two steps so all 8 controls fit (review tag B1). Old known test failures in m26 relate to step 3. |
| Toy 10A Engine Bench | Build 10 step 2 | chapters/fuel/b10.js | Mixture ratio O/F slider, chamber pressure slider, throat diameter slider, bell expansion ratio slider | Nozzle continuity and expansion; plume matched when exit pressure ≈ ambient | Review tag B10 for the numeric ranges. |
| Toy 10B Truss, I-Beam & Resonance | Build 10 step 3 | chapters/fuel/b10.js | Tap strut with wrench (Yo), bracing choices | Beam stiffness (I-beam section), natural frequency and resonance | - |
| Toy 10C Firing State Machine + hot fire | Build 10 steps 4–5 | chapters/fuel/b10.js | IGNITE / SAFE / SHUTDOWN / PURGE / FIRING / ARMED, dry run, FIRE, ABORT, sensor spike | State machine reused from Build 3; purge and abort logic | Review tags B7, B8. |
| KAY black box probe | KAY Hatch Interlude steps 3–5 | chapters/fuel/kh.js | DECISION TRACE / YO'S MANGA CAMERA tabs, ARGUE WITH KAY, SHOW YO'S MANGA GAUGE, INSPECT RAW SENSOR, VERIFY BRASS GAUGE | 10× sensor scale fault; automation error; physical ground truth cross-check | Blueprint `d_sensor_vote`. |
| Toy 11A Pascal Hydraulic Jack | Build 11 step 2 | chapters/fuel/b11.js | Input force slider, small and large piston diameter sliders, PUSH | Pascal's law: pressure is equal through the fluid, force scales with piston area | Blueprint area in `d_hydraulic` (Build 1 card). |
| Toy 11B Pipe Drop & Cavitation / Series Chain | Build 11 steps 5–6 | chapters/fuel/b11.js | M11 parts picker (step 4: suction pipe, seals, bypass valve, inducer…); IN CHAIN toggles and reliability sliders per component | Pressure head and cavitation at low inlet pressure; series reliability = product of component reliabilities | Old known test failure in m28 relates to step 10. |
| Toy 12A Black-box probe | Build 12 step 4 | chapters/fuel/b12.js | UNIT 1..5 buttons, PROBE POWER and other probe actions | Probe unknown hardware safely before trusting it | - |
| Toy 12B Staging & rocket equation + buckling | Build 12 steps 6–7 | chapters/fuel/b12.js | 1 STAGE / 2 STAGES, YO ABOARD 30 kg, HOCKEY STICK 0.6 kg; column length and tube diameter sliders, LOAD THE CAN 4.0 kN | Tsiolkovsky rocket equation and staging; Euler buckling of slender columns | Blueprint `d_rocket_eq`. |
| Toy 13A PID Balance Lab | Build 13 steps 2–3 | chapters/fuel/b13.js | P, D (step 2) and I (step 3) gain sliders, RUN THE HOP, STEADY LEAN, ANTI-WINDUP | Proportional pushes back, derivative damps, integral removes steady error but winds up | Blueprint `d_pid`. |
| Toy 13B / 13C Voting, sample rate | Build 13 steps 4–5 | chapters/fuel/b13.js | True tilt slider, NONE / GYRO #1..#3; wobble frequency slider, sample rate slider | 2-of-3 voting outvotes one bad gyro; sampling too slowly aliases the wobble | - |
| Build 14 orbit toys | Build 14 steps 2–6 | chapters/fuel/b14.js | Cannon speed slider + FIRE; tip-over height/angle + FLY THE CLIMB; inside/outside lane race; closed-loop guidance run; phasing lane choice + lower orbit slider | Newton's cannonball and orbital speed; gravity turn; lower orbit = faster = catches up (Kepler phasing) | Blueprint `d_orbit_phase`. |
| Build 15 fault tree + launch hold | Build 15 steps 3, 5, 6 | chapters/fuel/b15.js | Sensor A/B failure-rate sliders, ONE SENSOR ONLY / ADD BACKUP; CHECK SENSOR #1/#2, frost camera; HOLD & PURGE / LAUNCH / SCRUB | Independent failures multiply (0.05 × 0.05 = 0.0025); redundancy; verify anomalies independently | Blueprint `d_fault_tree`. |
| Toy 16A / 16D rendezvous | Build 16 steps 2 and 8 | chapters/fuel/b16.js | SPEED UP TOWARD IT / DROP LOWER, orbit height slider, BURN: LOWER / RAISE THE ORBIT, guided COMMAND buttons | Orbital mechanics: to catch up, drop to a lower, faster orbit; burns change the orbit | Guided commands added in v18.2. |
| Toy 16B Stop the spin | Build 16 step 4 | chapters/fuel/b16.js | UNDOCK, FIRE OTHER THRUSTERS | Angular momentum: counter-thrust cancels the stuck thruster's spin | - |
| Transit map (Hohmann) | Build 16 step 6 | chapters/fuel/b16.js | TRANSIT MAP / MARS DEPARTURE tabs, TRANS-EARTH INSERTION BURN, transit time slider | Keplerian Hohmann transfer, rM = 1.524 AU, rE = 1.000 AU, about 259 days | Blueprint `d_hohmann`. |
| Toy 16C Arriving at Earth | Build 16 step 7 | chapters/fuel/b16.js | COMMAND: SEPARATE CREW CONE, ENGINE BRAKING / AEROBRAKING, burn or dip-depth control | Aerobraking trades heat-shield load for propellant; capture needs the dip inside the atmosphere ring | Label is TOP OF ATMOSPHERE (v18.0 fix). |

**How to debug any toy**

1. Open the route in Demo Mode (`localStorage.setItem('gh.demo','1')`) and read the browser console for errors.
2. Find the step renderer: builds 3 to 16 dispatch on `if (n === <step>)` inside `chapters/<power|fuel>/<build>.js`; the words and numbers live in `<build>-data.js`.
3. Check the toy at all 3 viewports (1180×682, 1180×820, 1611×962). Wide windows scale art up, which is where controls get pushed off.
4. Check Demo Mode parity: SHOW ANSWER, PLUG THEM IN and RESET must work on the toy step.
5. Run the build's suite (see `tests/`, e.g. `m31_b13.spec.js` for Build 13) and the neighbouring suites.
6. Any change to toy behaviour, controls or numbers is a departure to raise with Gerry before coding.

## 4. Art directory and canonical reference map

| Folder | Files | Used for |
|---|---|---|
| `assets/art/ada/` | 4 | Ada (archived adult KAY on the rover backup core) portraits |
| `assets/art/ascent/` | 7 | Leg 4 panels (Builds 9–11, KAY Hatch) |
| `assets/art/fuel/` | 10 | Leg 3 panels (Builds 6–8, Human Factor) |
| `assets/art/hab/` | 18 | Leg 1 panels (Intro end, Builds 1–2, Road Mapping, Yo's Interlude, Hermes exit) |
| `assets/art/intro/` | 13 | Prologue panels and part tiles |
| `assets/art/kay/` | 9 | KAY portraits (teen KAY `kt*` set + `kay_*`) |
| `assets/art/launch/` | 22 | Leg 5 panels (Builds 12–16) |
| `assets/art/power/` | 15 | Leg 2 panels (Builds 3–5, Medical, Hermes) |
| `assets/art/story/` | 80 | Origin Stories panels (23 stories) |
| `assets/art/title/` | 2 | Title card background + Nostos mission patch |
| `assets/art/yohan/` | 3 | Yo portraits |

Files per folder:

- `assets/art/ada/`: `ada_concerned.jpg`, `ada_neutral.jpg`, `ada_skeptical.jpg`, `ada_warm.jpg`
- `assets/art/ascent/`: `b10_test_stand.jpg`, `b11_feed_bench.jpg`, `b9_cryo_yard.jpg`, `kh_bulkhead_manga.jpg`, `kh_lockout.jpg`, `kh_manga_gauge.jpg`, `kh_open_reset.jpg`
- `assets/art/fuel/`: `b6_aframe_hoist.jpg`, `b6_crater_drill.jpg`, `b6_yo_jumper.jpg`, `b7_fuel_shed.jpg`, `b7_yo_brownout.jpg`, `b8_rover_console.jpg`, `b8_yo_marker.jpg`, `hf_checklist.jpg`, `hf_nearmiss.jpg`, `hf_opening.jpg`
- `assets/art/hab/`: `art_hab_deck.jpg`, `b1_airlock_relay.jpg`, `b1_bootprint.jpg`, `garden_2.jpg`, `hab_bench.jpg`, `hm_resupply_landing.jpg`, `pose_gauge_v2.jpg`, `pose_wall_v3.jpg`, `pose_win.jpg`, `scrub_open_b.jpg`, `scrub_saturated_b.jpg`, `scrub_working_b.jpg`, `seam_bad_b.jpg`, `seam_good_b.jpg`, `seam_leak_b.jpg`, `t_tape_v2.jpg`, `yi_sideways_plug.jpg`, `yi_yohan_reveal.jpg`
- `assets/art/intro/`: `pose_panel.jpg`, `t_gauge.jpg`, `t_kay_meet_v3.jpg`, `t_pod_pov_v2.jpg`, `t_pods_v2.jpg`, `t_seam_v2.jpg`, `t_window_avram_v2.jpg`, `tile_cartridge.jpg`, `tile_clamps.jpg`, `tile_kevlar.jpg`, `tile_plate.jpg`, `tile_sealant.jpg`, `tile_tool.jpg`
- `assets/art/kay/`: `kay_glitch.jpg`, `kay_neutral.jpg`, `kay_smirk.jpg`, `kt01_neutral_listening.jpg`, `kt02_dry_smirk.jpg`, `kt04_grudging_approval.jpg`, `kt05_alarmed.jpg`, `kt06_glitch_confused.jpg`, `kt11_thinking.jpg`
- `assets/art/launch/`: `b12_hermes_hard_landing.jpg`, `b12_hoodie_crate.jpg`, `b13_test_hop.jpg`, `b14_ascent_liftoff.jpg`, `b14_orbit_argo.jpg`, `b15_cabin_pods.jpg`, `b15_liftoff.jpg`, `b16_bluemarble.jpg`, `b16_climb.jpg`, `b16_cone_sep.jpg`, `b16_departure.jpg`, `b16_dock_starship.jpg`, `b16_docking_argo.jpg`, `b16_earth_aero.jpg`, `b16_pods_waking.jpg`, `b16_spin.jpg`, `b16_spin_recovery.jpg`, `b16_staging.jpg`, `b16_starship_interior_kay.jpg`, `b16_starship_interior_reentry.jpg`, `b16_starship_leo.jpg`, `b16_starship_reentry.jpg`
- `assets/art/power/`: `b3_dust_storm.jpg`, `b3_kestrel_rtg.jpg`, `b3_night_brownout.jpg`, `b3_night_lit.jpg`, `b3_pose_panel.jpg`, `b3_power_bench.jpg`, `b3_yo_breaker.jpg`, `b4_frost_hull.jpg`, `b4_mylar_hab.jpg`, `b4_yo_gelpack.jpg`, `b5_comms_dish.jpg`, `b5_dish_lock.jpg`, `b5_transistor_bench.jpg`, `b5_yo_mic.jpg`, `med_yo_galley.jpg`
- `assets/art/story/apollo13/`: `p1_lifeboat.jpg`, `p2_round_square.jpg`, `p3_mailbox.jpg`, `p4_hab_manual.jpg`
- `assets/art/story/b17-checklist/`: `p1_model299.jpg`, `p2_checklist_cockpit.jpg`, `p3_tenerife_fog.jpg`, `p4_hab_hf.jpg`
- `assets/art/story/bios3/`: `p1_tanks.jpg`, `p2_sealed.jpg`, `p3_hab_lamps.jpg`
- `assets/art/story/biosphere2/`: `p1_desert.jpg`, `p2_rainforest.jpg`, `p3_hab_sink.jpg`
- `assets/art/story/challenger-cold-launch/`: `p1_thiokol_telecon.jpg`, `p2_pad39b_icicles.jpg`, `p3_feynman_icewater.jpg`, `p4_hab_gonogo.jpg`
- `assets/art/story/comet/`: `p1_flight.jpg`, `p2_hab_ballpark.jpg`, `p3_tank.jpg`, `p4_crack.jpg`
- `assets/art/story/daisy-bell-af447/`: `p1_ibm7094_bell_labs.jpg`, `p2_mco_units.jpg`, `p3_af447_cockpit.jpg`, `p4_hab_kh.jpg`
- `assets/art/story/dijkstra-voyager/`: `p1_amsterdam_cafe.jpg`, `p2_voyager_checksum.jpg`, `p3_hab_rover.jpg`
- `assets/art/story/gemini4-rendezvous/`: `p1_gemini4_chase.jpg`, `p2_gemini6a_7.jpg`, `p3_hab_orbit.jpg`
- `assets/art/story/goddard-apology/`: `p1_goddard_1926.jpg`, `p2_nyt_retraction.jpg`, `p3_f1_injector.jpg`, `p4_hab_fire.jpg`
- `assets/art/story/hohmann-aerobraking/`: `p1_hohmann_desk.jpg`, `p2_allen_blunt_body.jpg`, `p3_mro_aerobraking.jpg`, `p4_hab_transfer.jpg`
- `assets/art/story/lavoisier-moxie/`: `p1_lavoisier.jpg`, `p2_moxie_mars.jpg`, `p3_hab_water.jpg`
- `assets/art/story/minorsky-apollo11/`: `p1_uss_new_mexico.jpg`, `p2_hamilton_agc.jpg`, `p3_eagle_descent.jpg`, `p4_hab_pid.jpg`
- `assets/art/story/moon-landers-no-seats/`: `p1_grumman_lm.jpg`, `p2_shuttle_tank.jpg`, `p3_hab_mass.jpg`
- `assets/art/story/nostos-bonus/`: `p1_odysseus_stars.jpg`, `p2_earthrise_bluedot.jpg`, `p3_nostos_homecoming.jpg`
- `assets/art/story/opportunity/`: `p1_meridiani.jpg`, `p2_dust_storm.jpg`, `p3_dsn_call.jpg`, `p4_hab_power.jpg`
- `assets/art/story/rogozov/`: `p1_novolazarevskaya.jpg`, `p2_rogozov_exam.jpg`, `p3_hab_med.jpg`
- `assets/art/story/sabatier-mars-direct/`: `p1_sabatier_lab.jpg`, `p2_mars_direct.jpg`, `p3_hab_sabatier.jpg`
- `assets/art/story/skylab-parasol/`: `p1_skylab.jpg`, `p2_yakhchal.jpg`, `p3_hab_thermal.jpg`
- `assets/art/story/tea-leaves/`: `p1_station.jpg`, `p2_leaves.jpg`, `p3_hab_tea.jpg`
- `assets/art/story/tipper-liberty/`: `p1_schenectady_dock.jpg`, `p2_tipper_lab.jpg`, `p3_notch_fracture.jpg`, `p4_hab_cryo.jpg`
- `assets/art/story/turbinia-cavitation/`: `p1_spithead_turbinia.jpg`, `p2_cavitation_prop.jpg`, `p3_hab_pump.jpg`
- `assets/art/story/venera7/`: `p1_venera7.jpg`, `p2_crimea_tape.jpg`, `p3_psyche_laser.jpg`, `p4_hab_comms.jpg`
- `assets/art/title/`: `bg_night.jpg`, `patch.png`
- `assets/art/yohan/`: `yohan_focused.jpg`, `yohan_grin.jpg`, `yohan_neutral.jpg`

**Title / opening card:** `assets/art/title/bg_night.jpg`, set in `assets/css/kit.css` line 4. Queued replacement: `handover/teaser/frames/mars_base_with_flag_clean.png` (2560×1440 Mars Nostos Base at dusk with the US flag on a mast right of the habs, no flag on the rover, no text). Only on Gerry's go; see the two notes in `STATUS.md`.

**Canonical references (always pass these when generating or fixing art):**

| Subject | Canonical reference | Notes |
|---|---|---|
| Avi (Avram, 14, cobalt-blue hair, drums) | `AUTHORING/character-kit/avram/canonical/avram-arena-drums.png`, `avram-bunk-stretch.png`, `avram-ref-earlier-supporting.png`; with Yo: `AUTHORING/character-kit/both/avram-yohan-canonical-bunkbed.jpg` | Pass both main Avi refs. On Dec 22, 2026 Ada was drawn in place of Avi in new panels, so check every panel shows the character the scene calls for. Copies also in `art-src/refs-character-kit/`. Skill: `handover/skills/kids-character-kit/SKILL.md`. |
| Yo (Yohan, 9, dark curls, guitar/hockey) | `AUTHORING/character-kit/yohan/canonical/yohan-hockey.png`, `yohan-laughing.png`, `yohan-ski-fav.png` | In-game portraits `assets/art/yohan/`. Yo is kept out of the trailer. |
| KAY (teen KAY hologram) | `assets/art/kay/kt01_neutral_listening.jpg`, `kt02_dry_smirk.jpg`, `kt04_grudging_approval.jpg`, `kt05_alarmed.jpg`, `kt06_glitch_confused.jpg`, `kt11_thinking.jpg`, `kay_neutral.jpg`, `kay_smirk.jpg`, `kay_glitch.jpg` | Adult KAY frames are Ada (archived). |
| Ada | `assets/art/ada/ada_neutral.jpg`, `ada_warm.jpg`, `ada_skeptical.jpg`, `ada_concerned.jpg` | The 10 existing adult KAY frames on disk ARE Ada. |
| Mars Ascent Vehicle (MAV), two-stage, finless, `NOSTOS` patch | Upper crew stage: `assets/art/launch/b13_test_hop.jpg`; stacked two-stage liftoff: `assets/art/launch/b14_ascent_liftoff.jpg`, `b15_liftoff.jpg`; climb after separation: `assets/art/launch/b16_climb.jpg`, `b16_staging.jpg` | Compact conical-ogive crew stage, no big tail fins; matching finless booster underneath for liftoff; solo upper stage for the hop and for rendezvous with Argo. |
| ARGO, four-engine white cruiser, `ARGO` lettering | `assets/art/launch/b14_orbit_argo.jpg`, `b16_docking_argo.jpg`, `b16_spin.jpg`, `b16_spin_recovery.jpg`, `b16_departure.jpg`, `b16_cone_sep.jpg` | Compact windowed crew cone at the front, roughly MAV-sized; huge compared with the MAV. Deep-space backgrounds bright and luminous (Gerry called a bright Milky Way sky perfect). |
| ASTRA X, crewed Starship lookalike ferry | `assets/art/launch/b16_starship_leo.jpg`, `b16_dock_starship.jpg`, `b16_starship_reentry.jpg`, `b16_starship_interior_reentry.jpg`, `b16_starship_interior_kay.jpg` | Tall slender stainless hull, dark heat-shield belly, two aft + two forward flaps, vertical stripe crew windows. The Earth-rendezvous "shuttle" is a Starship-like ferry, never the old NASA Space Shuttle. Gerry's original Starship render lived only on the previous bot's computer; use the approved in-game panels above as the reference. |
| Kestrel | `assets/art/power/b3_kestrel_rtg.jpg` | Keep one consistent Kestrel design. |
| Mars base + US flag (trailer v2 / queued app opening) | `handover/teaser/frames/mars_base_with_flag_clean.png` | Wide base views include a US flag. |

Vehicle consistency: generate with a locked canonical reference image; small artistic licenses are fine, nothing cartoonish or physically silly. US flags: wide Mars base views include a US flag; vehicles carry small, understated flags, omitted when a large base flag is already in frame; hull flags always have the stars (canton) facing forward toward the nose.

Spare and unused art: `art-src/` (with `art-src/ART-MAP.md`). Pull from existing inventory before generating new art.

## 5. Main Deck drawers

| Drawer | Route | Count | Data / code | Notes |
|---|---|---|---|---|
| THE CODE (Code Laws) | `#/code`, `#/code/<id>` | 37 | `data/code-cards.js` (`PW_SC`, `kind: 'law'`), `assets/js/core/sourcecode.js` | Topic filters: Structures, Mechanics, Fluids, Chemistry, Thermal, Power, Propulsion, Orbits, Control, Reliability. |
| BLUEPRINTS (Live Drawings) | `#/blueprints`, `#/draw/<id>` | 20 | `data/code-cards.js` (`PW_SC`, `kind: 'draw'`), `data/drawings.js`, `assets/js/engines/drawings.js` | Split view `.bp-split`: actual part/device beside the live schematic. Prev/Next bottom navigation. |
| ORIGIN STORIES | `#/stories`, `#/story/<slug>` | 23 stories · 80 panels · 67 sources | `data/stories.js`, `assets/art/story/<slug>/` | Keep art generous, never thin. |
| EVENING STREAMS | Build wrap screens; listed in LOST MEMORIES | 32 verified YouTube videos | `data/streams.js` (Builds 3–16, 2 per build), `chapters/hab/builds.js` (Builds 1–2) | Option A reuses each build's exit art. |
| KAY'S LOST MEMORIES | `#/memories` | 102 entries (67 story sources + 32 Evening Streams + 3 Descent Log fragments) | `assets/js/kit/deck.js` (`GH.memories`), `data/stories.js`, `data/streams.js` | 5-beat progressive Descent Log decryption across Legs 1 to 5. Left out of the trailer v2 inventory. |
| UNITS GLOSSARY | Units section in THE CODE; tap any underlined unit | 37 | `data/units.js`, `assets/js/kit/ui.js` | kPa, MPa, Pa, bar, m, cm, mm, AU, m/s, km/s, m/s², g, kg, tonnes, tonne, N, J, W, kW, Wh, kWh, °C, K, min, sols, sol, Hz, ppm, mol, L/min, V, A, mA, Ω, Ah, dB, dBm |
| AVI'S NOTES | `#/notes` | 54 notes | `data/notes.js`, `assets/js/kit/notes.js` | Sticky-note board; feeds the Leg recaps. |
| RISK CARDS | `#/risks` | per build choices | `assets/js/kit/notes.js`, `app.js` (`risks`) | Trade-off outcomes. |

### Code Laws (37)

| # | Card id | Build | Topic | Title |
|---|---|---|---|---|
| 1 | `pressure` | BUILD 1 · HULL | Structures | Pressure is force spread over area |
| 2 | `hoop` | BUILD 1 · HULL | Structures | Hoop stress: why a cylinder splits lengthwise |
| 3 | `kt` | BUILD 1 · HULL | Structures | Corners concentrate stress |
| 4 | `dalton` | BUILD 2 · AIR | Fluids | Partial pressure: each gas pushes for itself |
| 5 | `lioh` | BUILD 2 · AIR | Chemistry | Lithium hydroxide eats CO₂ |
| 6 | `photo` | BUILD 2 · AIR | Chemistry | A garden is a scrubber that runs on light |
| 7 | `ohm_loss` | BUILD 3 · POWER | Power | Ohm’s Law & Wire Heat (I²R) |
| 8 | `fsm_power` | BUILD 3 · POWER | Control | Finite State Machine (Storm Power Control) |
| 9 | `sunangle` | BUILD 3 · POWER | Power | Panel power follows the sun’s height |
| 10 | `heat_paths` | BUILD 4 · THERMAL | Thermal | Three Heat Paths & Sensor Redundancy |
| 11 | `c_med_7step` | INTERLUDE · THE FEVER | Reliability | Structured 7-Step Elimination |
| 12 | `b5_invsq` | BUILD 5 · PHONE HOME | Power | Inverse-Square Signal Drop & Light Delay |
| 13 | `b5_loop` | BUILD 5 · PHONE HOME | Control | Loop with Condition (Sky-Scan Search) |
| 14 | `hm_knapsack` | HERMES MANIFEST | Control | Knapsack Packing & Expected Value |
| 15 | `c11_trig` | BUILD 6 · FIND WATER | Mechanics | Cable Tension vs. Angle (A-Frame Trig) |
| 16 | `c12_gear` | BUILD 6 · FIND WATER | Mechanics | Gear Ratio, Torque & Conservation of Work |
| 17 | `c13_elec` | BUILD 6 · FIND WATER | Chemistry | One-Way Diodes & 2:1 Water Electrolysis |
| 18 | `sabatier` | BUILD 7 · FUEL | Chemistry | Sabatier: methane from Mars air |
| 19 | `c_hf_crm` | INTERLUDE · HUMAN FACTORS | Reliability | Swiss Cheese Model & Crew Resource Management |
| 20 | `c15_route` | BUILD 8 · CODE THE ROVER BRAIN | Control | Route Search Function & Checksum Integrity |
| 21 | `c16_idealgas` | BUILD 9 · COLD STORAGE | Thermal | Ideal Gas Law & Latent Heat of Vaporization |
| 22 | `c17_stress` | BUILD 9 · COLD STORAGE | Structures | Stress–Strain & Factor of Safety |
| 23 | `c18_nozzle` | BUILD 10 · LIGHT THE FIRE | Propulsion | Continuity in a Nozzle · Structural Truss & Beam Section |
| 24 | `c19_resonance` | BUILD 10 · LIGHT THE FIRE | Mechanics | Resonance + Reused Build 3 Finite State Machine |
| 25 | `c_kh_auto` | INTERLUDE · KAY, OPEN THE HATCH | Reliability | Automation Error Amplification & Physical Ground Truth |
| 26 | `c20_pascal` | BUILD 11 · FEED THE BEAST | Fluids | Pascal's Law |
| 27 | `c21_bernoulli` | BUILD 11 · FEED THE BEAST | Fluids | Pressure Head & Bernoulli |
| 28 | `c22_series` | BUILD 11 · FEED THE BEAST | Reliability | Series Reliability |
| 29 | `rocket` | BUILD 12 · EVERY GRAM COUNTS | Propulsion | The Rocket Equation & Staging |
| 30 | `c24_buckling` | BUILD 12 · EVERY GRAM COUNTS | Structures | Euler Buckling |
| 31 | `c25_pid` | BUILD 13 · KEEP IT UPRIGHT | Control | PID Feedback Control |
| 32 | `c26_voting` | BUILD 13 · KEEP IT UPRIGHT | Control | 2-of-3 Sensor Voting & Sample Rate |
| 33 | `c27_orbit` | BUILD 14 · CLIMB TO ORBIT | Orbits | Circular Orbit & Gravity Turn |
| 34 | `c28_phasing` | BUILD 14 · CLIMB TO ORBIT | Orbits | Kepler Phasing & Closed-Loop Guidance |
| 35 | `c29_faulttree` | BUILD 15 · GO / NO-GO | Reliability | Independent Fault Trees |
| 36 | `ellipse` | BUILD 16 · ALL THE WAY HOME | Orbits | Orbits are ellipses |
| 37 | `c30_ke_heat` | BUILD 16 · ALL THE WAY HOME | Mechanics | Kinetic Energy & Re-entry Heat |

### Blueprints (20)

| # | Card id | Drawing route | Build | Engine | Title |
|---|---|---|---|---|---|
| 1 | `d_hydraulic` | `#/draw/hydraulic` | BUILD 1 · HULL | jsx | Pascal: push a little, lift a lot |
| 2 | `d_circuit` | `#/draw/circuit` | BUILD 1 · HULL | circuit | Ohm: the resistor decides the current |
| 3 | `d_gate` | `#/draw/gate` | BUILD 1 · HULL | logic | AND: the airlock interlock |
| 4 | `d_hyst` | `#/draw/hyst` | BUILD 2 · AIR | jsx | Hysteresis: two numbers stop the chatter |
| 5 | `d_wire_loss` | `#/draw/wire_loss` | BUILD 3 · KEEP THE LIGHTS ON | jsx | High-voltage power line: P_loss = I²R |
| 6 | `d_heat_paths` | `#/draw/heat_paths` | BUILD 4 · DON’T FREEZE | jsx | Three heat paths & thermal mass |
| 7 | `d_invsq` | `#/draw/invsq` | BUILD 5 · PHONE HOME | jsx | Inverse-square dish beam (1/r²) |
| 8 | `d_aframe` | `#/draw/aframe` | BUILD 6 · FIND WATER | jsx | A-frame cable tension & gear ratio |
| 9 | `d_sabatier` | `#/draw/sabatier` | BUILD 7 · FUEL FACTORY | svg | Sabatier reactor & limiting reagent |
| 10 | `d_swiss_cheese` | `#/draw/swiss_cheese` | INTERLUDE · HUMAN FACTORS | svg | Swiss cheese defense layers |
| 11 | `d_bfs_grid` | `#/draw/bfs_grid` | BUILD 8 · CODE THE ROVER BRAIN | svg | Shortest-path frontier vs. greedy trap |
| 12 | `d_cryo_tank` | `#/draw/cryo_tank` | BUILD 9 · COLD STORAGE | jsx | Cryo tank pressure & hoop stress |
| 13 | `d_beam` | `#/draw/beam` | BUILD 10 · LIGHT THE FIRE | jsx | A beam under a spread load |
| 14 | `d_sensor_vote` | `#/draw/sensor_vote` | INTERLUDE · KAY, OPEN THE HATCH | svg | Black-box scale fault vs. physical gauge |
| 15 | `d_bernoulli` | `#/draw/bernoulli` | BUILD 11 · FEED THE BEAST | jsx | Venturi pressure head & series reliability |
| 16 | `d_rocket_eq` | `#/draw/rocket_eq` | BUILD 12 · EVERY GRAM COUNTS | jsx | Tsiolkovsky staging & Euler buckling |
| 17 | `d_pid` | `#/draw/pid` | BUILD 13 · KEEP IT UPRIGHT | jsx | PID rocket balance scope |
| 18 | `d_orbit_phase` | `#/draw/orbit_phase` | BUILD 14 · CLIMB TO ORBIT | jsx | Newton’s cannonball & lower-faster phasing |
| 19 | `d_fault_tree` | `#/draw/fault_tree` | BUILD 15 · GO / NO-GO | svg | Fault-tree probability multiplier |
| 20 | `d_hohmann` | `#/draw/hohmann` | BUILD 16 · ALL THE WAY HOME | jsx | Mars-to-Earth Hohmann ellipse & re-entry heat |

### Origin Stories (23)

| # | Slug | Build | Title | Panels | Sources | Folder |
|---|---|---|---|---|---|---|
| 1 | `comet` | BUILD 01 · HULL BREACH | The Comet: they drowned an airliner to find the crack | 4 | 3 | `assets/art/story/comet/` |
| 2 | `tea-leaves` | BUILD 01 · HULL BREACH | Finding a space station leak with tea leaves | 3 | 2 | `assets/art/story/tea-leaves/` |
| 3 | `apollo13` | BUILD 02 · BREATHE | Apollo 13's mailbox: square peg, round hole | 4 | 3 | `assets/art/story/apollo13/` |
| 4 | `bios3` | BUILD 02 · BREATHE | BIOS-3: six months breathing Siberian algae | 3 | 2 | `assets/art/story/bios3/` |
| 5 | `biosphere2` | BUILD 02 · BREATHE | Biosphere 2: plants everywhere, and the oxygen still fell | 3 | 3 | `assets/art/story/biosphere2/` |
| 6 | `opportunity` | BUILD 03 · LIGHTS ON | Opportunity: "My battery is low and it's getting dark" | 4 | 3 | `assets/art/story/opportunity/` |
| 7 | `skylab-parasol` | BUILD 04 · DON'T FREEZE | Skylab's emergency parasol (and desert ice) | 3 | 3 | `assets/art/story/skylab-parasol/` |
| 8 | `venera7` | BUILD 05 · PHONE HOME | Venera 7: the whisper found on tape weeks later | 4 | 3 | `assets/art/story/venera7/` |
| 9 | `lavoisier-moxie` | BUILD 06 · FIND WATER | Lavoisier and MOXIE: splitting molecules on two worlds | 3 | 3 | `assets/art/story/lavoisier-moxie/` |
| 10 | `sabatier-mars-direct` | BUILD 07 · FUEL FACTORY | Paul Sabatier's nickel tube and living off the Martian sky | 3 | 3 | `assets/art/story/sabatier-mars-direct/` |
| 11 | `rogozov` | INTERLUDE · MEDICAL | Dr. Leonid Rogozov: diagnosing yourself at the end of the world | 3 | 3 | `assets/art/story/rogozov/` |
| 12 | `b17-checklist` | INTERLUDE · HUMAN FACTORS | The bomber crash that invented the checklist | 4 | 3 | `assets/art/story/b17-checklist/` |
| 13 | `dijkstra-voyager` | BUILD 08 · ROVER BRAIN | Dijkstra's twenty-minute coffee-shop algorithm | 3 | 3 | `assets/art/story/dijkstra-voyager/` |
| 14 | `tipper-liberty` | BUILD 09 · COLD STORAGE | Constance Tipper and the ships that snapped at the dock | 4 | 3 | `assets/art/story/tipper-liberty/` |
| 15 | `goddard-apology` | BUILD 10 · LIGHT THE FIRE | Robert Goddard and the 49-year apology | 4 | 3 | `assets/art/story/goddard-apology/` |
| 16 | `daisy-bell-af447` | INTERLUDE · KAY HATCH | IBM 7094's 'Daisy Bell' and the danger of trusting one sensor | 4 | 3 | `assets/art/story/daisy-bell-af447/` |
| 17 | `turbinia-cavitation` | BUILD 11 · FEED THE BEAST | Turbinia: the fastest ship, beaten by bubbles | 3 | 3 | `assets/art/story/turbinia-cavitation/` |
| 18 | `moon-landers-no-seats` | BUILD 12 · EVERY GRAM COUNTS | Moon Landers Had No Seats | 3 | 3 | `assets/art/story/moon-landers-no-seats/` |
| 19 | `minorsky-apollo11` | BUILD 13 · KEEP IT UPRIGHT | Minorsky's Helmsmen & Apollo 11's 1202 Alarm | 4 | 3 | `assets/art/story/minorsky-apollo11/` |
| 20 | `gemini4-rendezvous` | BUILD 14 · CLIMB TO ORBIT | Gemini 4: Chasing a Rocket Stage and Losing | 3 | 3 | `assets/art/story/gemini4-rendezvous/` |
| 21 | `challenger-cold-launch` | BUILD 15 · GO / NO-GO | Challenger: The Cold Everyone Knew About | 4 | 3 | `assets/art/story/challenger-cold-launch/` |
| 22 | `hohmann-aerobraking` | BUILD 16 · ALL THE WAY HOME | Walter Hohmann's 1925 Orbit & Mars Aerobraking | 4 | 3 | `assets/art/story/hohmann-aerobraking/` |
| 23 | `nostos-bonus` | BUILD 16 · NOSTOS BONUS | Nostos: Why We Named the Mission After a Homecoming | 3 | 3 | `assets/art/story/nostos-bonus/` |

### Evening Streams

| Build | Wrap art | Videos |
|---|---|---|
| Build 1 | `assets/art/hab/pose_win.jpg` | Why are plane windows round? (Real Engineering); The Physics of the Boston Molasses Flood (FYFD (fyfluiddynamics)) |
| Build 2 | `assets/art/hab/pose_wall_v3.jpg` | How Duct Tape Saved the Lives of the Apollo 13 Crew (Smithsonian Channel); Building a Marsbase is a Horrible Idea: Let’s do it! (Kurzgesagt – In a Nutshell) |
| Build 3 | `assets/art/power/b3_night_lit.jpg` | How Does a Radioisotope Thermoelectric Generator Work? The Seebeck Effect (JPLraw); Spacecraft Power (NASA Jet Propulsion Laboratory) |
| Build 4 | `assets/art/power/b4_mylar_hab.jpg` | Spaceships Are Not Covered In Gold Foil — Multi-Layer Insulation (Scott Manley); STEMonstrations: Thermal Energy Transfer (Learn With NASA) |
| Build 5 | `assets/art/power/b5_dish_lock.jpg` | How Do We Communicate with Faraway Spacecraft? (NASA Video); Where in the World is the DSN? NASA’s Deep Space Network (NASA Video) |
| Build 6 | `assets/art/fuel/b6_aframe_hoist.jpg` | The Drill We Sent to Mars — Smarter Every Day 143 (SmarterEveryDay); Why Snatch Blocks Are Awesome (How Pulleys Work) (SmarterEveryDay) |
| Build 7 | `assets/art/fuel/b7_fuel_shed.jpg` | This Reaction Could Let Us Live on Mars (SciShow Space); Why SpaceX Is Using a New Fuel (Real Engineering) |
| Build 8 | `assets/art/fuel/b8_yo_marker.jpg` | How Perseverance Learned to ‘Self-Locate’ on Mars (NASA Jet Propulsion Laboratory); Visualizing Perseverance’s AI-Planned Drive on Mars (JPLraw) |
| Build 9 | `assets/art/ascent/b9_cryo_yard.jpg` | Keeping Fuel Cryogenic for a Mission to Mars (Roadster Tracker · Ben Pearson); Why Is It So Difficult to Store Rocket Fuel in Space? (Space Beetle) |
| Build 10 | `assets/art/ascent/b10_test_stand.jpg` | Space — You Know Rocket Nozzles (Eager Space); Rocket Engine Cycles: How Do You Power a Rocket Engine? (Everyday Astronaut) |
| Build 11 | `assets/art/ascent/b11_feed_bench.jpg` | How NASA Reinvented the Rocket Engine (Real Engineering); What Is Cavitation? (Practical Engineering) |
| Build 12 | `assets/art/launch/b12_hoodie_crate.jpg` | The Tyranny of the Rocket Equation (Don Pettit) (TEDx Talks); The Care and Feeding of the Rocket Equation (Eager Space) |
| Build 13 | `assets/art/launch/b13_test_hop.jpg` | How to Thrust Vector Control & How a PID Controller Works (Orion Aerospace); Thrust Vector Control — Series E Hold Down (BPS.space) |
| Build 14 | `assets/art/launch/b14_orbit_argo.jpg` | Why Do Rockets Fly Sideways to Reach Space? (Visual Why); Gravity Turn Rocket Trajectories Explained (Alfonso Gonzalez · Astrodynamics) |
| Build 15 | `assets/art/launch/b15_liftoff.jpg` | SpaceX Pad Abort Go/No-Go Poll (NASA Kennedy Space Center); Apollo 11 Landing — Go/No-Go, 1201 Alarm (Apollo Flight Journal) |
| Build 16 | `assets/art/launch/b16_bluemarble.jpg` | Determination of Space Flight Trajectory — Hohmann Transfer (iMooX); SpaceX Starship Re-Enters Earth’s Atmosphere (Flight 4) (VideoFromSpace) |

### Descent Log fragments (Lost Memories)

- `dl_frag1`: Descent log · fragment 1 · Wave-Off Telemetry
- `dl_frag2`: Descent log · fragment 2 · Voice Line
- `dl_frag3`: Descent log · fragment 3 · Scale-Fault Core Dump

## 6. Quick fix index

| Problem | Look at |
|---|---|
| Title / opening card image | `assets/css/kit.css` line 4 → `assets/art/title/bg_night.jpg` |
| Version label | `assets/js/core/app.js` line 5 (`VERSION`) |
| A build step's text, numbers or art | `chapters/<power\|fuel>/<build>-data.js` (Leg 1: `chapters/hab/builds.js`; Prologue: `chapters/intro/beats.js`) |
| A build step's layout or toy behaviour | `chapters/<power\|fuel>/<build>.js` + `<build>.css` |
| Main Deck unlocks / leg grouping | `assets/js/kit/deck.js`, `data/deck.js` |
| Code Law or Blueprint card text / unlock | `data/code-cards.js`; Blueprint drawing: `data/drawings.js`, `assets/js/engines/drawings.js` |
| Origin Story text / panels | `data/stories.js`, `assets/art/story/<slug>/` |
| Evening Stream links | `data/streams.js` |
| Text smaller than 16 px | `assets/js/kit/fontfloor.js` |
| Demo Mode strip | `assets/js/kit/demo.js` |

