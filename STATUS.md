# STATUS · GET HOME app

## Published v19.0 (BUILD 0.19.0 · v19.0) · Main Deck Drawers Complete Backfill (Phases 1 to 4) · Wed Dec 23 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.19.0 · v19.0.
- **What's new in v19.0 (All 6 Main Deck Drawers + Units + Evening Streams 100% Complete):**
  - **THE CODE (37/37 Laws):** Wired Leg 5 Code Laws #23 to #30 plus 3 Interlude Laws (Medical, Human Factors, KAY Hatch); fixed all 9 Phase 1 drawer/filter/unlock bugs (`rocket`, `ellipse`, topic filters, Build 4 filter order, Build 5 badge labels, `d_beam` Build 10 tag, `b8_dad_ahead` note trigger).
  - **BLUEPRINTS (20/20 Split Live Drawings):** Added 15 new interactive split-view Blueprints across Legs 2 to 5 plus Human Factors and KAY Hatch, pairing each actual hardware cutaway alongside its live schematic, plus Prev/Next bottom navigation.
  - **ORIGIN STORIES (23/23 Illustrated True Stories):** Added 18 new multi-panel Origin Stories covering Builds 3 to 16, Medical, Human Factors, KAY Hatch, and the Build 16 Nostos Bonus (63 new/updated art panels, including historical fixes for the 1935 Boeing Model 299 taildragger and Skylab's flat-draped gold parasol).
  - **EVENING STREAMS (32/32 Verified YouTube Links):** Added 28 oEmbed-verified YouTube videos across Builds 3 to 16 wrap screens (2 per Build, Option A reusing each Build's exit art).
  - **KAY'S LOST MEMORIES (102/102 Entries):** 67 historical story sources + 32 Evening Stream videos + 3 Descent Log fragments with a live 5-beat progressive decryption arc across Legs 1 to 5 (including KAY Hatch's 10x scale fault).
  - **UNITS GLOSSARY (37/37 Visible Units):** Exposed all previously hidden units and added 9 Leg 3 to 5 physics units.

## Zero-start handover pack · v19.0 · Wed Dec 23 2026 (ET)
- **START HERE for a new bot:** `HANDOVER.md` (the START HERE block at the very top). Read in this order: `HANDOVER.md` → `STATUS.md` → `handover/WORKFLOW-RULES.md` → `handover/CODE-ART-TOYS-MAP.md` → `handover/teaser/README.md`.
- **Live v19.0 counts:** 16 Builds · 5 Legs · 4 Interludes · 37 Code Laws · 20 Live Blueprints · 23 Origin Stories / 80 panels · 32 Evening Streams · 102 Kay's Lost Memories · 37 Units Glossary · 54 Avi's Notes. 1,021/1,021 Playwright checks passing across `1180×682`, `1180×820` and `1611×962`.
- **Handover contents:** the code/art/toys map (every build, interlude, toy, art folder, canonical reference and Main Deck drawer), the standing workflow rules through Dec 23 2026, the morning-report skill and character kit, reports (morning reports v17.0 to v19.0, Origin Stories art contact sheet, overnight results), and the full teaser/trailer kit with re-render map.

### Queued / Pending App Updates
- **Note 1 · Mars opening card replacement:** replace `assets/art/title/bg_night.jpg` (the title card background, set at `assets/css/kit.css` line 4) with the approved 2560×1440 clean plate `handover/teaser/frames/mars_base_with_flag_clean.png`. It adds the US flag on a mast at Mars Nostos Base, with no flag on the rover. When rolling it into the app, scale/export it cleanly to match `bg_night.jpg` (1280×720 source, shown with `center 62%/cover`). Not built; waits on Gerry's go-ahead.

### Teaser / Trailer Status

- **Dec 23, 2:05 PM ET — Get Home v2 trailer rendered, approved & pushed:** `handover/teaser/trailer-v2/builds/get-home-trailer-v2.mp4` (`39.80 MB`, `2560x1440`, `30 fps`, `3:08.9`, `-14.0 LUFS`, `moov` before `mdat`) and `render_v2.py` are now pushed to GitHub alongside all v2 building blocks.

- **Dec 23, 1:34 PM ET — v2 trailer building blocks complete & pushed:** All 3 new 1440p animated MP4 captures (`toy_b7_chem_balance.mp4`, `toy_b11_parts_picker.mp4`, `drawer_origin_stories.mp4`), all 31 final `-16 LUFS` voice WAVs (`3:08.9` timeline, STT-verified), upgraded rocket launch SFX (`sfx_rocket_launch_v2.wav`), and clean `-14.0 LUFS` stems/master are now pushed in `handover/teaser/trailer-v2/`. Only the final composite/encode + 6-point QA waits on Gerry's go-ahead.
- Full map: `handover/teaser/README.md`.
- **Trailer v1:** complete, 2560×1440, 2:51.4, 33.37 MB, all 6 QA checks passed (`handover/teaser/trailer-v1/builds/get-home-trailer-v1.mp4`).
- **Trailer v2:** Gerry's 17 notes plus the parts-picker and human/life beats are in the v2 script; the visual proposals were approved ("Good, go"). The v2 render was paused at 12:51 PM ET on Dec 23 2026 to finish this zero-start handover before usage runs out. Milestone v2-B (captures, final voices, launch SFX, render, QA) has not started; the updated v2 MP4 and QA artifacts will be added under `handover/teaser/trailer-v2/` after the render.
- **Note 2 · Teaser / Trailer Cross-Rollout:** the exact same `handover/teaser/frames/mars_base_with_flag_clean.png` plate drives both Frame 0 and the brighter Closing End Card of the Get Home v2 trailer, so rolling it into the app gives a 1:1 visual match between the app title screen and the trailer.

### Box-to-GitHub File Map
| Box location | In the repo |
|---|---|
| `/workspace/get-home/app/` (working repo) | repo root |
| `/workspace/get-home/trailer-v1/` (art frames, 27 voices, 10 captures, music, stems, scripts, QA, final MP4) | `handover/teaser/trailer-v1/` |
| `/workspace/get-home/trailer-v2/` (v2 script, proposals, frames, draft voices, stills) | `handover/teaser/trailer-v2/` |
| v2 Mars base plates | `handover/teaser/frames/` |
| Morning reports, overnight results, completion plan | `handover/reports/` |
| Gerry's annotated v18 review | `handover/docs/` |
| Morning-report skill, kids character kit | `handover/skills/` |
| Left on the box only (too large or intermediate): v1 near-lossless `get-home-trailer-v1-crf12.mkv` (215 MB), v1 MP4 backup, raw screen recordings, v1 draft/alternate voice takes, v2 scout screenshots | rebuilt from the scripts in `handover/teaser/README.md` |

### What Waits on Gerry
- Review of the v19.0 morning report tags `A1` to `I2`, `J1` to `N3` and `O1` to `S2` (`handover/reports/morning-report-v19.0.pdf`).
- Thin-art backfill across Builds 3 to 16 (at least 3 art panels per build).
- Go-ahead to roll the Mars opening card (`mars_base_with_flag_clean.png`) into the app.
- Go-ahead to resume the paused v2 trailer render (Milestone v2-B).

## Published v18.2 (BUILD 0.18.2 · v18.2) · Keplerian Transit Physics, Guided Earth Arrival & Blue Marble Finale · Tue Dec 22 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.18.2 · v18.2.
- **What's new in v18.2 (all 5 review patch items):**
  - Leg 3 (`hf/5`): Added varied small/medium/large circular Swiss Cheese holes across all 4 slices while preserving solid-cheese blocking of the animated red hazard beam.
  - Leg 4 (`kh/7`): Split the on-screen analysis panel header cleanly onto two lines: `Automation and AI` / `Root causes of uncommanded behavior`.
  - Build 16 Step 6 (`b16/6`): Remodeled Mars-to-Earth transit with exact prograde CCW Keplerian Hohmann mechanics (Newton-Raphson Kepler solver, `rM = 1.524 AU`, `rE = 1.000 AU`, 259-day inward transfer). Verified visually & geometrically at Day 0 (ARGO departs Mars), Day 130 (inward prograde coast), and Day 259 (ARGO intercepts Earth).
  - Build 16 Steps 7–8 (`b16/7`, `b16/8`): Replaced passive view tabs on Earth arrival with guided flight-control commands (`COMMAND: SEPARATE CREW CONE` → `COMMAND: FLY THE ARRIVAL` → `COMMAND: VIEW AEROBRAKING` → `COMMAND: INITIATE LEO RENDEZVOUS` → `COMMAND: DOCK WITH ASTRA X`) with SFX and Demo Mode parity.
  - Final Ending Order (`#/recap/launch` & `b16/10`): Removed premature Blue Marble cards; Leg 5 Recap now ends with **Launch Replay first**, followed by the **full-screen Blue Marble last shot** with an understated **SOLs-only** mission scoreboard.
- **Verification:** 111/111 Playwright checks passed across `1180×682`, `1180×820`, and `1611×962` (0 page/console errors, 0 broken images/audio, 0 banned words, 0 clipped controls).

## Published v18.1 (BUILD 0.18.1 · v18.1) · Canonical Avi Art Pass & v18.0 Review Polish · Tue Dec 22 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.18.1 · v18.1.
- **What's new in v18.1 (all 13 review fixes):**
  - Replaced Ada with true canonical Avi (14-year-old boy with cobalt-blue hair) across all 7 panels: `hf_opening.jpg` (natural tired Avi rubbing eye, no zombie rings), `hf_nearmiss.jpg`, `hf_checklist.jpg` (blue challenge / green response checklist card + `KAY ALL SYSTEMS NOMINAL`), `kh_lockout.jpg`, `kh_open_reset.jpg` (pressurized interior corridor hatch), `b16_starship_interior_reentry.jpg` (seamless tighter crop matching Seat 3 layout), and `b16_starship_interior_kay.jpg` (Yo left, canonical Avi center, KAY Seat 3 right).
  - Leg 3 Interlude (`#/hf/1..7`): flipping yellow Post-it notes stack for Avi's Builds 3/5/7 logs (`hf/4`), animated red hazard pulses & blocked sparks on the 4-slice Swiss Cheese stack (`hf/5`), un-scrolled checklist fit across `1180×682` / `1180×820` / `1611×962` (`hf/6`), on-screen analysis panel header renamed to `HUMAN FACTORS · AFFECTING DECISION-MAKING` (`hf/7`).
  - Leg 4 Interlude (`#/kh/1..7`): `♪ PLAY DAISY BELL` / `■ STOP DAISY BELL` (removed `(homage)`) with full looping *2001* HAL 9000 tempo/pitch slowdown synthesis (`kh/2`); on-screen analysis panel header renamed to `AUTOMATION & AI · SOURCES OF ERROR & UNCOMMANDED BEHAVIOR` (`kh/7`).
  - Full Demo Mode parity wired into `hf` and `kh` (`demo.js` strip + `SHOW ANSWER` + `PLUG THEM IN` + unlocked `NEXT ▸`).
  - Build 16: interactive flight-control `COMMAND: STAGE SEPARATION` on Step 1; auto-running `TRANS-EARTH INSERTION BURN` with live manual days override slider on Step 6; 5-beat guided re-entry progression sequence with left-edge badge protection on Step 9; Blue Marble panel restored on Final Score (Step 10) and Leg 5 Recap (`#/recap/launch`); Avi's Seat 3 `b16_fin_4` comedy line updated to *"next level with the pandering to the user"* and re-rendered with canonical Avi voice (`en-US-AndrewMultilingualNeural`).
- **Verification:** 228/228 Playwright checks passed across `1180×682`, `1180×820`, and `1611×962` (0 page/console errors, 0 broken images/audio, 0 banned words, 0 clipped controls).

## Published v18.0 (BUILD 0.18.0 · v18.0) · Leg 5 Canonical Art, Toy 16C & Viewport Fixes, Leg 3 & 4 Interludes, Starship KAY Finale · Tue Dec 22 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.18.0 · v18.0.
- **What's new in v18.0:**
  - **Leg 5 Canonical Hero Art & Companion Panels (Builds 13–16):** Integrated all 10 locked hero spacecraft panels (finless two-stage MAV, four-engine ARGO with compact windowed crew cone, gleaming stainless ASTRA X Starship) plus 6 companion/polished panels (`b13_test_hop.jpg`, `b15_cabin_pods.jpg`, `b16_climb.jpg`, `b16_spin.jpg`, `b16_spin_recovery.jpg`, `b16_starship_interior_reentry.jpg`) and Gerry's new Starship Cabin Seat-3 KAY Comedy Finale (`b16_starship_interior_kay.jpg` + 457-day passenger line + meta-joke + unnamed final-boss dig).
  - **Toy 16C (*Arriving at Earth*) & All-Builds Toy-Controls Viewport Audit:** Renamed `TOP OF THE AIR` → `TOP OF ATMOSPHERE`, added soft radial gradient atmosphere ring with visible dip depth, fixed captured orbit to a real closed ellipse with Earth at focus, fixed `NOT ENOUGH PROPELLANT` to draw a coral flyby/escape trajectory, and fixed all 4 clipped toy-control screens (`b16/6`, `b16/8`, `b13/2`, `b9/3`) across `1180×682`, `1180×820`, and `1611×962` (433/433 checks, 0 failures).
  - **Leg 3 Interlude — "The Human Factor" (`#/hf/1..7`):** 7 steps between Build 7 and Build 8, 3 generated art panels, Cockpit Crunch tunnel-vision console, interactive 4-slice Swiss Cheese stack, CRM ("Use all available resources"), Human Factors Risk Card (`R-HF`), Builds 3/5/7 journal plants, and 17 incremental TTS clips.
  - **Leg 4 Interlude — "KAY, Open the Hatch" (`#/kh/1..7`):** 7 steps between Build 10 and Build 11, 4 generated art panels (including Yo's Manga-style analog gauge taped on the bulkhead), synthesized Web Audio "Daisy Bell" homage, Inside KAY's Black Box probe (non-determinism, Manga hallucination, `10.1325000000 kPa` gross error, physical brass cross-check + soft reset), Automation & AI Risks Card (`R-AI`), Build 10 plant, and 17 incremental TTS clips (+ 5 Starship finale TTS clips).
  - **Consistent Main Deck Interlude Naming (Legs 1–4):** `INTERLUDE · The Stowaway`, `INTERLUDE · The Fever`, `INTERLUDE · The Human Factor`, `INTERLUDE · KAY, Open the Hatch`.
- Backups kept on origin: exactly the 2 most recent (`backup/main-f529b85` and `backup/main-3c08547`).

## Published v17.0 (BUILD 0.17.0 · v17.0) · v16.1 patches, Builds 12 to 16 and the Leg 5 Recap, Mon Dec 21 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.17.0 · v17.0.
- Version label: v16.1 was a patch milestone on staging and was never published, so the next published release after v16.0 is numbered v17.0 (assumption; the pattern was not fixed).
- **What's live now (v17.0): everything in v16.0 plus the v16.1 patch milestone, Builds 12 to 15, Build 16 and the Leg 5 Recap.**
  - v16.1 patches: Leg 4 Recap and the approved patch items.
  - **Build 12 · Every Gram Counts**, **Build 13 · Keep It Upright**, **Build 14 · Climb to Orbit**, **Build 15 · Go / No-Go** (ends at the launch).
  - **Build 16 · All the Way Home** (`#/b16/1..12`): climb, Toy 16A rendezvous with the Argo, docking and the stuck thruster, Toy 16B stop the spin, Dad memory beat, departure and transit, Toy 16C Earth arrival, Toy 16D LEO rendezvous with the Starship-like ferry, welcome and waking the family, launch replay and final score, Got It + 2 More notes, Code Law #30, closing "Home.", Nostos bonus.
  - **Leg 5 Recap** (`#/recap/launch`) after Build 16, Leg 4 Recap pattern. Recap text is new and awaits review.
  - Build 15 Flight Readiness Board SOLS tile reads "N SOL USED" / "N SOLS USED".
- **Test results:** clean clone of staging before publishing, suites m1 to m35 at 1180×820: 2,735 PASS, 6 FAIL, all known pre-existing (m13 and m15 drawer subtitles, m26 Build 9 step 3 Tank Lab ×3, m28 Build 11 step 10). Published copy (identical to live, checked by file hash): m1 to m35: 2,735 PASS, 6 FAIL, the same known failures.
- Live checks: version string BUILD 0.17.0 · v17.0; `#/b16/1`, `#/b16/12` and `#/recap/launch` open with no page errors.
- Archive: site-v17.0.tar.gz (+ .sha256, verified) in release-archives. Backup of the previous live version (v16.0) kept as backup/main-f529b85; backup/main-d9dade9 (v13.5) removed, so the 2 newest backups remain: backup/main-550a327 (v15.0) and backup/main-f529b85 (v16.0).

### Waits on review (v17.0)
- New Leg 5 Recap text; Toy 16B tension with "a faster spin is harder to stop"; SOLS tile counts sols spent on choices, not the story calendar; new lines in Build 16; open questions Q5, Q24, Q25. Details in /workspace/get-home/overnight-dec21/B16-RESULT.md.
- No Build 16 voice clips yet.

## Staging · Build 16 All the Way Home (Leg 5) and Leg 5 Recap added · Mon Dec 21 2026 (ET), not published
- Staging: Build 16 and the Leg 5 Recap on top of Build 15 (86125af). Live stays v16.0 on main. Version string unchanged (changes only at publish).
- Build 16 #/b16/1..12: climb, Toy 16A rendezvous with the Argo, docking and the stuck thruster, Toy 16B stop the spin, Dad memory beat, departure and transit, Toy 16C Earth arrival (engine braking or aerobraking), Toy 16D LEO rendezvous with the Starship-like ferry, welcome and waking the family, launch replay and final score, Got It + 2 More notes, Code Law #30, closing "Home.", Nostos bonus.
- Leg 5 Recap #/recap/launch after Build 16 (Leg 4 Recap pattern). Recap text is new and awaits Gerry's review.
- Build 15 SOLS tile relabelled "N SOL USED" / "N SOLS USED".
- Details, decisions and playtest spots: /workspace/get-home/overnight-dec21/B16-RESULT.md.
- Next: publish.

## Staging · Build 15 Go / No-Go (Leg 5) added · Mon Dec 21 2026 (ET), not published
- Staging: Build 15 on top of Build 14 (7c9eb17). Live stays v16.0 on main. Version string unchanged (changes only at publish).
- Build 15 #/b15/1..9, ends at the launch: launch morning with the crew in the transfer pods and Yo in his flight seat, Flight Readiness Board (six budgets) and Risk Review #3 (R-13 OPEN if Build 14 chose A), fault tree 0.05 × 0.05 = 0.0025, Avi's five Musk steps unprompted, T-8:00 sensor #3 at −42 °C and the frost plug on Valve #3, HOLD & PURGE with the 12 minute purge, KAY "Do not write 'noted'" and Dad on the intercom, Got It (split; energy part left for Build 16) + 1 More note, launch with Code Law #29. No parts charged. Leg 5 deck unlock after Build 14; Demo Mode.
- Build 14 steps 5 and 6: SVG labels raised from 16 to 17 so they render at least 16px at 1180×682 (b6954f2).
- Details, decisions and playtest spots: /workspace/get-home/overnight-dec21/B15-RESULT.md.
- Next: Build 16 All the Way Home (not started).

## Staging · Build 14 Climb to Orbit (Leg 5) added · Mon Dec 21 2026 (ET), not published
- Staging: Build 14 on top of Build 13 (02e4e3c). Live stays v16.0 on main. Version string unchanged (changes only at publish).
- Build 14 #/b14/1..9: Earth relay and orbit slipped, Newton's cannonball + J-O4, gravity turn, Dad memory "Finish strong." + Yo's footrace, first typed-code step (closed-loop guidance, apoapsis 300.2 km, periapsis 86.1 km, phase error 0.30 km, shown as an ellipse), Kepler phasing, ascent trade-off A/B/C (R-13 OPEN, R-14 REDUCED), Got It + More notes, wrap with Code Laws #27 and #28. Parts −2. Leg 5 deck unlock after Build 13; Demo Mode.
- Build 13 step 3: Toy 13A instruction line moved above the controls (bff9281).
- Details, decisions and playtest spots: /workspace/get-home/overnight-dec21/B14-RESULT.md.
- Next: Build 15 Go / No-Go (not started).

## Staging · Build 13 Keep It Upright (Leg 5) added · Mon Dec 21 2026 (ET), not published
- Staging: Build 13 on top of Build 12 (7444342). Live stays v16.0 on main. Version string unchanged (changes only at publish).
- Build 13 #/b13/1..9: 20 m tethered test hop, Dad memory "Crawl, walk, run" + Toy 13A P and PD, Toy 13A I and windup, Toy 13B 2-of-3 voting, Toy 13C sample rate and aliasing, J-MOM3 reminder and scheduler flush, gyro trade-off (R-12), Got It + More notes, wrap with Code Laws #25 and #26. Parts −3. Leg 5 deck unlock after Build 12; Demo Mode.
- Build 12 step 6 axis label now "Δv / v_e".
- Details, decisions and playtest spots: /workspace/get-home/overnight-dec21/B13-RESULT.md.
- Next: Build 14 Climb to Orbit (not started).

## Staging · Build 12 Every Gram Counts (Leg 5) added · Mon Dec 21 2026 (ET), not published
- Staging: Build 12 on top of v16.1 (100b447). Live stays v16.0 on main. Version string unchanged (changes only at publish).
- Build 12 #/b12/1..10: hard landing, cargo (5 spares, guitar-string wire-lock), manga hoodie + Dad memory, Toy 12A black-box probe, parts 39 (+4) + Critical Path re-run, J-M4 + Toy 12B staging and rocket equation, buckling can, trade-off A/B/C, Got It + More notes, wrap with Code Laws #23 and #24. Leg 5 deck unlock after the Leg 4 Recap; Demo Mode.
- Details, decisions and playtest spots: /workspace/get-home/overnight-dec21/B12-RESULT.md.


## Staging v16.1 (not published) · patch milestone: Leg 4 Recap and patch items, Mon Dec 21 2026 (ET)
- Staging: f4d8a7f plus the docs commit that carries this note. Live stays v16.0 (BUILD 0.16.0 · v16.0) on main. Nothing published.
- Items on staging: 1 KAY feed-system line on Build 11 step 8 (508c0f8); 5 Leg 4 Recap `#/recap/ascent` (cb62f32); 4 cut-off boxes scroll with ▼ MORE (92e2d20); 6 Main Deck and drawers (752ee39, tests 304d514); 3 bracketed sound cues (0523a36); Hermes step 1 SCENE line and Yo's Interlude step 1 caption removed (fc989a6); 2 font floor 16px (f1f90f2, fixes e46a518, f4d8a7f).
- Tests: suites m1 to m29 at 1180×820: 1,888 PASS, 6 FAIL, all predating item 2 (m13, m15 Lost Memories count; m26 ×3 Build 9 step 3 Tank Lab; m28 Build 11 step 10 cavitation line).
- Waits on Gerry: the text left under 16px (SVG labels in drawings, Build 3 step 3 instruction at 1180×682, THE CODE list-card formulas, KaTeX subscripts and superscripts), the top-left kicker cut off at 1180×820, and the Lost Memories drawer count. Details in assembly/patch-v16.1/README.md.
- Next: overnight Leg 5 builds (not started here).


## Published v16.0 (BUILD 0.16.0 · v16.0) · Build 11 Feed the Beast, Sun Dec 20 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.16.0 · v16.0.
- **What's live now (v16.0): everything in v15.0 plus Build 11.**
  - **Build 11 · Feed the Beast** (`#/b11/1..10`): feed bench opening; Toy 11A Pascal jack; Yo's 110% cavitation beat; M11 picker and Toy 11B pump loop; cavitation cleared, bypass valve beat and Musk Step 4; series chain; Sol 170 blackout with Risk Log; trade-off A/B/C; Got It and 2 More notes; wrap with Code Laws #20 to #22 holos. 23 voice clips and new SFX (crackle, fade, conjalarm). Build 11 unlocks on the Main Deck after Build 10; Demo Mode; nominal −4 parts once.
  - Pascal dialogue fix (approved 7:30 PM ET): Avi says "big piston A₂ with ten times the area".
  - Code Law unlock fix (approved 7:58 PM ET): a completed build unlocks all its Code Laws, so #17 and #19 now unlock after Builds 9 and 10. Build 11 laws use key `B11`, so the old rocket equation card (ch 11) stays locked.
  - Pre-publish fixes: Bernoulli holo vapor pressure 20 kPa, matching the pump toy; Build 11 Got It Right Principle filed to Avi's notes as `b11_gotit`.
  - Assembly workspace: `assembly/b11/` (blocks 1 to 6, pre-publish fixes, block log).
- **Test results:** fresh clean clone; all 28 Playwright suites (m1 to m28) run one at a time at 1180×820: 1,850 PASS, 0 FAIL (m28 Build 11: 85 PASS).
- Archive: site-v16.0.tar.gz (+ .sha256, verified) in release-archives and in the bot store. site-v13.5 dropped, so v15.0 and v16.0 remain. Backup of the previous live version (v15.0) kept on a backup/main branch; only the 2 newest backups kept.

### Please test v16.0 on the iPad (landscape)
1. Main Deck: Build 11 locked before Build 10 is done, open after; in Demo Mode jumpable.
2. Build 11 steps 1 to 10: LISTEN buttons, SFX (crackle-ping, alarms, static fading), ▼ MORE where panels scroll.
3. Build 11 step 2: Pascal jack, and Avi's "ten times the area" line.
4. Step 9: pick the Right Principle first and check all four explanations show and the note lands in Avi's notes; open MORE FOR MY NOTES.
5. Step 10: Code Law holos open (Bernoulli holo shows vapor pressure 20 kPa); THE CODE shows #20 to #22 unlocked, rocket equation still locked.
6. THE CODE after Builds 9 and 10: #16, #17, #18 and #19 all unlocked.

### Waits on Gerry (v16.0)
- iPad playtest of v16.0 (please-test list above).
- Departures to review: three decoy parts in the M11 picker, bypass valve beat moved onto step 5, Option B card labelled "Feed risk", RISK LOG panel added to the blackout screen.
- Trade-off screen: the script says "KAY lays out the feed-system choice", but KAY has no spoken words there; step 8 shows the cards and Avi's line.
- Next patch round is queued in PATCH-LIST.md (items 17 to 20: font-size floor, drop sound descriptions, bracketed SFX labels, script direction vs literal text). Not built; proposal first.

## Published v15.0 (BUILD 0.15.0 · v15.0), Sun Dec 20 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.15.0 · v15.0.
- **What's live now (v15.0): everything in v13.5 (Legs 1, 2 and 3) plus the first two Leg 4 builds.**
  - **Build 9 · Cold Storage** (`#/b9/1..8`, v14.0): cryo yard opening and Yo's gasket beat; Tank Lab stress–strain tester (step 2) and boil-off / Shared Bulkhead / 1.5× proof-test tabs (step 3, all 8 Tank Lab controls); sensor cross-check with Sensor A vs Sensor B and the frost-plume camera, plus Dad Memory (step 4); R-01 payoff (step 5): if Build 1 Option A was mitigated (Shared Bulkhead, or R-01 already REDUCED) there is no extra cost and R-01 closes, otherwise Avi chooses −2 extra parts or +4 sols, with the Nearby-Cache Digging Panel for 2 tank plates; Hermes radiation alert and unknown unknowns; Ada Mystery Step 3; trade-off A/B/C with R-08; scrambled Got It quiz; Code Laws #16 and #17 holos. R-04 "Single thermal sensor" is handled on the RISK CARDS board only: if OPEN it becomes WORSE when Build 9 ends, if REDUCED it stays REDUCED.
  - **Build 10 · Light the Fire** (`#/b10/1..8`, v15.0): test stand opening, Eureka #4 and M11 picker; Toy 10A Engine Bench (4 sliders; changing mixture ratio or chamber pressure changes the flame; green once all four sliders are moved and the shock diamonds lock); Yo's wrench tap and Toy 10B truss / I-beam / resonance lab (all 4 controls visible without scrolling); Dad Memory and the Build 3 ignition state-machine board with DRY RUN THE SEQUENCE and SIMULATE SENSOR SPIKE → ABORT; R-01C spark-alarm payoff, only if Build 1 Option C was chosen: Avi picks the inert purge and wiring check (+1 sol) or skips it (+4 sols), R-01C closes either way; 3.0 s static fire with manual ABORT and sensor-spike auto-abort; Mom laundry message; trade-off A/B/C with R-09; scrambled quizzes; Code Laws #18 and #19 holos.
  - Both builds: Main Deck Leg 4 unlocks in order, Demo Mode, new voice MP3s and sound effects, one new art panel each (`b9_cryo_yard.jpg`, `b10_test_stand.jpg`).
  - **Docs:** decisions and assumptions for Builds 9 and 10 are in docs/OVERNIGHT-LOG.md (Run 2); the script and Master File changelog is docs/CHANGELOG-SCRIPT-MASTER.md.
- **Test results:** fresh clean clone of staging; all 27 Playwright suites (m1 to m27) run one at a time at 1180×820: 1,748 PASS, 0 FAIL (m26 Build 9: 123 PASS; m27 Build 10: 87 PASS).
- Archive: site-v15.0.tar.gz (+ .sha256, verified) in release-archives and in the bot store (split into parts under 100 MiB). site-v07.1 dropped, so v13.5 and v15.0 remain. Backup of the previous live version (v13.5) kept on a backup/main branch; only the 2 newest backups kept.

## Please test v15.0 on the iPad (landscape)
1. Build 9, Tank Lab: on step 2 move the stress–strain tester controls; on step 3 open all three tabs (boil-off, Shared Bulkhead, proof test) and check every control and button is visible.
2. Build 9, step 4: run the sensor cross-check (Sensor A vs Sensor B and the frost-plume camera).
3. Build 9, R-01 payoff (step 5): with Build 1 Option A taken and not mitigated, try −2 extra parts and, on a fresh run, +4 sols with the digging panel (grab the 2 tank plates and check the panel closes); with Shared Bulkhead on, check there is no extra cost.
4. Build 9, R-04: finish Build 9 and open the RISK CARDS board; R-04 should read WORSE if it was OPEN, and stay REDUCED if it was reduced.
5. Build 10, step 2 Engine Bench: move all four sliders, watch the flame change with mixture ratio and chamber pressure, and tune the nozzle until the shock diamonds lock.
6. Build 10, step 3: Yo's wrench tap, then the truss / I-beam / resonance lab; check all four controls are visible without scrolling and watch the resonance peak move.
7. Build 10, step 4: wire the ignition states, press DRY RUN THE SEQUENCE, and try SIMULATE SENSOR SPIKE → ABORT.
8. Build 10, step 5: run the 3.0 s static fire; try the manual ABORT and the sensor-spike auto-abort, then FIRE again.
9. Build 10, R-01C spark alarm: only if Build 1 Option C was chosen, the spark alarm should appear; try the purge and wiring check (+1 sol) and, on a fresh run, skipping it (+4 sols). Without Build 1 Option C the beat should not appear.
10. Build 10, step 6 trade-off: commit each option on separate runs and check the pop-ups and the RISK CARDS board.
11. THE CODE: check Code Laws #16, #17, #18 and #19 are listed and their holo cards open.
12. Main Deck: check the Leg 4 silo unlocks Build 9 after Leg 3 Recap, then Build 10 after Build 9.

## Waits on Gerry (v15.0)
- iPad playtest of v15.0 (please-test list above).
- Review of the decisions and assumptions in docs/OVERNIGHT-LOG.md, Run 2 (Builds 9 and 10).
- Next: Build 11, Feed the Beast (blackout risk escalation follows the Risk Card ledger, as Gerry decided Dec 20).

## Published v13.5 (BUILD 0.13.5 · v13.5), Sat Dec 19 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.13.5 · v13.5.
- **What's live now (v13.5): Legs 1, 2 and 3 complete.**
  - **Leg 1 · The Hab:** Intro, Build 1, Road Mapping, Yo's Interlude, Build 2, Leg 1 Recap.
  - **Leg 2 · Power & Comms:** Build 3 Keep the Lights On, Build 4 Don't Freeze, Medical Interlude, Build 5 Phone Home, Hermes Resupply Manifest & Formal Risk Review #2, Leg 2 Recap.
  - **Leg 3 · Fuel:** Build 6 Find Water, Build 7 Fuel Factory, Build 8 Code the Rover Brain, Leg 3 Recap.
  - **Polish since v07.1 (v07.2):** two-line split of " · " art badges and Leg kickers, unselected quiz choices at 20px / 0.78 opacity, varied answer order, KAY Nostos chest patch in the Apollo 13 and Biosphere 2 hab panels.
  - **Leg 3 Recap & Risk Cards (v13.5):** Leg 3 Recap with 5 pinned notes, Avi's recap and two scrambled quick checks; Main Deck LEG 3 RECAP button; Leg 3 COMPLETED and Leg 4 NEXT. Risk Card pop-ups read every stored field shape, show the R-xx number in the header, and R-06 and R-07 now reach the RISK CARDS board.
  - **Docs:** overnight decisions and flagged items are in docs/OVERNIGHT-LOG.md; the script and Master File changelog is docs/CHANGELOG-SCRIPT-MASTER.md.
- **Test results:** all 25 Playwright suites pass (m1 to m25) at 1180×820: 1,516 PASS, 0 FAIL.
- Archive: site-v13.5.tar.gz (+ .sha256, verified) in the bot store. site-v07 dropped, so v07.1 and v13.5 remain. Backup of the previous live version kept on a backup/main branch.

## Please test v13.5 on the iPad (landscape)
1. Play from the Intro through Leg 1 (Build 1, Road Mapping, Yo's Interlude, Build 2, Leg 1 Recap) and check the Main Deck silos unlock in order.
2. Leg 2: Build 3 toys (series/parallel cable heat, state machine storm run), Build 4 heat simulator, Medical Interlude diagnosis board, Build 5 transistor and dish-scan toys, Hermes knapsack and ship choice.
3. Leg 2 Recap: pass both checks and check LEG 2 COMPLETED.
4. Leg 3: Build 6 A-frame, winch gears and electrolysis; Build 7 Atom Kitchen and Yo's brownout; Build 8 pathfinding, crate route untangle and checksum.
5. Leg 3 Recap: finish Build 8, open LEG 3 RECAP, try a wrong then the right answer on both checks, and confirm Leg 3 COMPLETED and Leg 4 NEXT.
6. Risk Cards: commit Build 6 Option A, Build 7 Option B and Build 8, and check each pop-up (header, badge, number, explanation, no spoiler) and the RISK CARDS board.
7. Readability: two-line badges, quiz choice size, dialogue size and helper text brightness.

## Waits on Gerry (v13.5)
- iPad playtest of v13.5 (please-test list above).
- Review of the overnight decisions and flagged art in docs/OVERNIGHT-LOG.md before Leg 4.

## Published v0.7.1 (BUILD 0.7.1 · v07.1), Sat Dec 19 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.7.1 · v07.1.
- **What's live now (v07.1):**
  - **Main Deck:** decluttered LEGS tab with 5 vertical Leg silos holding each Leg's builds (two-line build buttons, e.g. BUILD 8 / Code the Rover Brain) and the Leg Recap; before Road Mapping is finished, LEGS shows only the Prologue, Build 1 and Road Mapping (Demo Mode shows everything); the 6 drawers stay pinned as a footer.
  - **Road Mapping:** full interactive Critical-Path Board (#/rm/2) with tappable inventory bins, tap-or-drag dependency links and the storm contingency fork; Formal Risk Review #1 (#/rm/3) with the two-line header FORMAL RISK REVIEW #1 / Mission Baseline · First Risk Audit and a brighter 3x3 grid.
  - **Demo Mode:** toggle in Tool Bench beside RESET (TEST), plus a DEMO strip in builds with SHOW ANSWER, PLUG THEM IN and RESET.
  - **Yohan renamed to Yo** across all player-facing text, speaker tags and deck buttons (internal art paths unchanged).
  - **Readability:** regular dialogue at 22px, brighter secondary/helper text, clickable units in the surrounding text colour with a thin underline; math and chemical formulas on their own dedicated lines.
  - **Risk Cards:** pop up after a choice is committed, with an explicit RISK CARD header; open cards no longer show COMES DUE IN or future mitigation spoilers.
  - **Screen fixes:** Build 1 airlock relay panel art moved to the top of the right column; dashed cut line removed from END VIEW on the hoop tool; DESIGN REVIEW icon and headline; Fermi pressure-guess screen with bigger art and compact bright buttons; Build 2 Optional Parallel Backup Scrubber buttons no longer clipped; "algae tank" lowercase in prose.
  - **Saves:** old v06 countdown budget saves are migrated automatically to the 1 sol / 20 parts budget.
  - **Docs:** first changelog for the Full Game Script and Master File at docs/CHANGELOG-SCRIPT-MASTER.md.
- **Test results:** all 16 suites pass (m1 to m16): 1,014 checks, 0 failures, 0 console or page errors.
- Archive: archives/site-v07.1.tar.gz (+ .sha256, verified), also in the bot store. site-v06 dropped, so v07 and v07.1 remain. Backup of the previous live version kept on a backup/main branch.

## Please test v07.1 on the iPad (landscape)
1. Main Deck: start fresh and check that LEGS shows only the Prologue, Build 1 and Road Mapping until Road Mapping is done, then the 5 Leg silos with two-line build buttons.
2. Road Mapping: tap the inventory bins and link the Critical-Path Board (try a wrong order too); check the Formal Risk Review #1 grid.
3. Tool Bench: switch DEMO MODE on, try SHOW ANSWER and PLUG THEM IN inside a build, and RESET.
4. Yo's Interlude: check that Yo is used everywhere instead of Yohan.
5. Build 1: Fermi pressure guess (bigger art), airlock screen, hoop tool END VIEW.
6. Build 2: commit a Trade-off choice and check the Risk Card pop-up; check the Optional Parallel Backup Scrubber buttons.
7. Readability: dialogue size, brightness of small helper text, underlined units, formulas on their own lines.
8. If you have an older save from v06, check that the parts budget still reads correctly.

## Waits on Gerry (v07.1)
- Playtest of v07.1 (please-test list above).
- Next build (queued, not in v07.1): split two-line badges with a "·" separator (e.g. LEG 2 · POWER & COMMS, ALGAE TANK · TEST CULTURE) onto separate title/subtitle lines; targeted Origin Story chest-patch art edits (KAY's old crescent patch to the Nostos patch on Apollo 13 Panel 4, Biosphere 2 Panel 3 and other Origin Story hab panels showing KAY), previews first.
