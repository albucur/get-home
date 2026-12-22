# STATUS · GET HOME app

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

## Published v0.7 (BUILD 0.7.0 · v07), Sat Dec 19 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.7.0 · v07.
- **What's live now:**
  - **v07a polish:** hidden-when-inactive WARNING / CAUTION / MSG lamps in the top bar; thin orange active contours (.nextact) on next actions; bumped 19–21 px secondary text for iPad readability; 6th Main Deck drawer (RISK CARDS) alongside THE CODE, LOST MEMORIES, PLAYGROUND, TOOLS, and AVI'S NOTES; Time bar counting up from Day 1 plus 20 starting parts; Math Tool side-view dashed cut line plus unit chips and Law Card button; new b1_bootprint panel before the Build 1 Got It Quiz; clean t_kay_meet_v3 sleeve patch; and 27 regenerated Intro voice clips with stage-direction and SFX cues stripped from TTS speech while staying visible on screen.
  - **v07b new content:** Road Mapping (#/rm/1..4) with the interactive Parts Counter ledger (20 + 2 salvage = 22 vs 35 nominal draws, +6 rover = 28, +11 Hermes = 39), 5-Leg / 15-build Nostos roadmap and storm contingency fork, Formal Risk Review #1 3x3 grid, Got It Quiz, and 4 -> 5 heartbeat monitor; Yohan's Interlude (#/yi/1..3) with yi_yohan_reveal, yi_sideways_plug, Yohan's three portraits, Ada's archived frames in indigo hologram tint, Clue Note c_ada, and the 3-step interactive Poka-Yoke fix; and revised Build 2 — Breathe (#/hab/2/1..11) aligned with Rev 2 ("ALGAE TANK · TEST CULTURE", Apollo 13 / BIOS-3 / Biosphere 2 stories, structured Risk Cards with COMES DUE IN / MITIGATION / COST and green REDUCED parallel backup + second sensor, Mystery Step 1 REPLAY_FLAG_TRUE, and Got It Quiz).
- **Test results:** all 16 suites pass from a clean clone (m1 169, m2 75, m3 325, m4 88, m5 69, m6 22, m7 15, m8 22, m9 27, m10 19, m11 14, m12 19, m13 42, m14 39, m15 22, m16 46): 1,013 checks, 0 failures, 0 console or page errors.
- Archive: archives/site-v07.tar.gz (+ .sha256, verified), also in the bot store. site-v05 dropped, so v06 and v07 remain. Backup of the previous live version kept on a backup/main branch.

## Please test v07 on the iPad (landscape)
1. Play through Intro -> Build 1 -> b1_bootprint -> Got It Quiz -> Road Mapping (#/rm/1..4) -> Yohan's Interlude (#/yi/1..3) -> Build 2 Breathe (#/hab/2/1..11).
2. Top bar and Main Deck: confirm WARNING / CAUTION / MSG lamps stay hidden until active, and all 6 Main Deck drawers (including RISK CARDS) fit cleanly with readable subtitles.
3. Listen to the regenerated Intro voice clips to verify stage-direction / SFX cues are visible on screen but not spoken aloud.
4. Road Mapping: try the Parts Counter supply ledger, Formal Risk Review #1 3x3 grid, and the 4 -> 5 heartbeat reveal.
5. Yohan's Interlude: check Yohan's reveal and portraits, Ada's indigo hologram frames, and the 3-step Poka-Yoke fix on the jammed plug.
6. Build 2 Breathe: check "ALGAE TANK · TEST CULTURE", the structured Risk Cards with parallel backup + second sensor (green REDUCED), and Mystery Step 1.

## Waits on Gerry (v07)
- Playtest of v07 (please-test list above) and any tweaks before the next milestone.

## Published v0.6 (BUILD 0.6.0 · v06), Fri Dec 18 2026 (ET)
- Live: https://albucur.github.io/get-home/ . Version string: BUILD 0.6.0 · v06.
- **What's live now:** all 7 v06 UI/visual patches (title art shifted up; green Completed labels; tappable and hoverable units everywhere; new top bar with mission patch, WARN / CAUT / MSG lamps and bigger Earth with live light delay; tabbed Notes drawer with RISK LOG; mandatory Origin Stories; KAY chest patch and flag), the Rev 2 Intro and Build 1 content (Mom's reminder on the Message lamp, seam alarm with Dad's "Work the problem", new airlock relay panel, one-at-a-time Trade-off with amber Risk Log card, Stress Test finish, mandatory Comet viewing, REQ-HAB-004 and the Rev 2 Got It Quiz), the approved KAY v2 portraits (smaller Nostos chest patch, small horizontal US flag on the opposite side of her chest, no flag on the thinking pose where her forearm covers it), and the new art assets/art/hab/b1_airlock_relay.jpg.
- **Test results:** all 14 suites pass (m1 169, m2 75, m3 325, m4 88, m5 69, m6 22, m7 15, m8 22, m9 27, m10 19, m11 14, m12 19, m13 42, m14 39): 945 checks, 0 failures, 0 console or page errors. Secret scan clean.
- Archive: archives/site-v06.tar.gz (+ .sha256, verified), also in the bot store. site-v04 dropped, so v05 and v06 remain. Backup of the previous live version kept on a backup/main branch.
- Known small trade-off: the longest top-bar titles are trimmed with an ellipsis to stay on one line.

## Please test v06 on the iPad (landscape)
1. Title page: art shifted up, buttons on the black strip, BUILD 0.6.0 · v06 at the bottom.
2. Top bar: mission patch top-left, the three lamps, bigger Earth with light delay; tap a lamp to mute the alarm.
3. Main Deck: Completed labels in green. Tap or hover a unit such as kPa in running text.
4. Play the Intro: Mom's reminder on the white Message lamp; Origin Stories should be mandatory.
5. Build 1: seam alarm and Dad's "Work the problem"; the airlock relay panel with green INTERLOCK VERIFIED; Trade-off one option at a time, then Compare All Three, then the amber Risk Log card.
6. Finish Build 1: Stress Test and "All systems nominal."; Comet viewing; REQ-HAB-004 and the Got It Quiz.
7. Open Notes: tabs ALL, GOT IT, DOESN'T ADD UP, RISK LOG.
8. KAY: the smaller chest patch and the small US flag on the other side of her chest.

## Waits on Gerry (v06)
- Playtest of v06 (please-test list above).
- Go-ahead for the next milestone: Road Mapping / Yohan's Interlude / Build 2 (Build 2 brought up to the Master File is item 8 of the v06 list below). Show a proposal first.

## Earlier: docs updated, Thu Dec 17 2026 (ET): no app change
, Thu Dec 17 2026 (ET): no app change
- Live is unchanged: BUILD 0.5.0 · M13. No app code, data or art changed; nothing rebuilt or published.
- **Content Review is now the Master File:** docs/MASTER-FILE.docx (for Gerry) and docs/MASTER-FILE.md (for bots), revision 3. It folds in the old pending list (retired) and Gerry's decisions of Dec 16–17, with the review loops rerun for each change and the results recorded. New plants 20–30 are in both the Master File and PLANTS.md.
- v06 patch list set (16 items, below), approved and waiting on Gerry's go.
- ART-MAP gaps filled; the teaser re-cut kit in handover/teaser/ made self-contained; trailer script v5 with an art inventory (handover/teaser/teaser-script-v5.docx).

## Published v0.5 (BUILD 0.5.0 · M13), Wed Dec 16 2026, 12:40 AM ET
- Live: https://albucur.github.io/get-home/ . Live version string checked: BUILD 0.5.0 · M13.
- Fresh clean clone of staging, with screenshots: all suites pass (m1 169, m2 75, m3 325, m4 88, m5 69, m6 22, m7 15, m8 22, m9 27, m10 19, m11 14, m12 19, m13 42). Secret scan clean.
- Live checks: every suite m1 to m13 run against the live site over https, all pass.
- Archive: archives/site-v05.tar.gz (+ .sha256, verified), also in the bot store. site-v03 dropped, so v04 and v05 remain. Backups of the previous live versions: two kept.

## What changed in v0.5 (M8 to M13)
- **M8 text and instructions:** bigger body text as one standard; the bottom bar is the instructions board with an orange Go ring and pulse; tap targets on the art are orange and pulse; interlock prompt after the five-step order; NEXT instead of NEXT BEAT; ◂ on every back button.
- **M9 pop-ups, navigation, progress:** one pop-up style with an orange ✕ CLOSE; a law closes back to where it was opened; ADD TO THE CODE with the card flying into the drawer; COMPLETED checks, orange on the next step only; the scrubber field test ends with KAY's result pop-up.
- **M10 teaching fixes:** Units section in THE CODE and tap-to-explain units; formulas on their own line; sigma with subscript h; scrubber chart labels fixed; hysteresis card offered in the fan fix; Lost Memories show only what you have reached.
- **M11 picker:** reusable tool and parts picker; first use: what to seal the tear with (intro beat 10).
- **M12 story and voices:** Avi rename; final voice cast (narrator and Dad on Kokoro, Mom Michelle, hab system Aria); the Argo pun in intro beat 6 (KAY names the one ship first); a new game starts with nothing decrypted; Back and Close follow the real path after in-app links.
- **M13 Avi's Notes:** fifth Main Deck drawer "AVI'S NOTES"; notes file themselves at key moments with a quiet "Avi filed a note"; the Leg 1 recap pins the notes, asks two quick checks, then marks Leg 1 COMPLETED. Drawer subtitles shortened so none are cut off.

## Please test on the iPad (landscape)
1. Start a new game: THE CODE and the drawers should show nothing decrypted.
2. Play the intro. Watch for "Avi filed a note" in the bottom bar after beats 2, 5 and 6. Beat 6: KAY names the Argo, then the Jason and Odyssey lines. Beat 10: pick what to seal the tear with.
3. Listen to the new voices: narrator, Mom's reminder and the hab system.
4. Bottom bar: is the instruction clear, with the orange Go ring? Any "tap" on the art should be orange.
5. Pop-ups: every one should have an orange ✕ CLOSE, and Close should take you back to where you came from.
6. Open AVI'S NOTES (fifth drawer). Are the notes easy to read, and is every drawer subtitle fully visible?
7. Finish builds 1 and 2, then open LEG 1 RECAP from the Leg 1 tile. Answer the two checks (try a wrong one first). Leg 1 should then show COMPLETED.
8. Tap a unit such as kPa or ppm in running text: a short explanation should pop up.
9. Open Lost Memories before doing anything: later files should look dimmed and corrupted.
10. Anything cut off, too small, or scrolling when it shouldn't.
11. Wording check (on Gerry's list): is axial vs longitudinal clear, in the text and in the Pressure Balloon toy? Same check for the fan wording in build 2.

## Waits on Gerry
- Feedback on the please-test list.
- The Kestrel name beat (falcon draft in the Master File) is proposed, not built.
- "Yo" for Yohan in Avi's lines: no natural place in Leg 1; applies from Leg 2.
- Open questions are in the Master File, section 27. New from revision 3: who was awake for the landing; a launch window for the slow resupply ship; parts counter vs the materials bar; whether the Message lamp lights for Dad's memories; pilot sayings to come.

## Queued for v06 (built and published in v06; item 8, Build 2, moves to the next milestone)
The list as of Thu Dec 17 2026 (ET). Nothing is built yet. Show a proposal or samples first and wait for his go, since he may bundle more in. The earlier "answers already given from the airlock on" report was an old v04 save in the browser, not a bug.
1. **Main Deck: "Completed" and its checkmark in green.** The one approved exception to the no-green rule, only for this label and checkmark.
2. **Every unit tappable or hoverable wherever it appears.** The unit cards already exist (data/units.js).
3. **Title page:** no redraw. Slide the art up 10–15% so the horizon sits at about mid-page, and fill the bottom strip with black so the buttons sit on dark ground.
4. **Seal the Seam: TRADE-OFF wording.** The "LATER:" label becomes "TRADE-OFF", and each option is reworded in-world. A: "Uses 3 panels. Those are the same panels the fuel tanks are built from." B: "The liner is also our storm shelter. Use it here and the dust storm hits harder." C: "Cheapest now. The oxygen-rich air raises the fire risk all the way to launch." (chapters/hab/builds.js around lines 56–60, data/kit.js lines 10–12.)
5. **Seal the Seam pacing:** KAY walks through the options one at a time, each with a Socratic question, then a side-by-side compare, then "Commit to A?" with KAY reacting. No new art.
6. **Dad beat in build 1:** "Work the problem" as Avi's memory in Dad's voice (Kokoro am_santa 0.88), kept as a card.
7. **Risk Log**, first used at the Seal the Seam commit: the chosen option's downside becomes an amber Risk card that carries forward.
8. **Build 2 brought up to the Master File:** Avi's garden eureka plus the plant-area Fermi (830 g O2 a day, 12–94 m² per person, BIOS-3 8 m², Biosphere 2 at 14.5%; a garden helps but can't replace the scrubbers). Fix the sleepers line: torpor cuts only 20–30%, so three sleepers are about two resting adults, and the current "Slowly. Mostly it's you." is wrong. Give the scrubber pick the same TRADE-OFF wording, pacing and Risk Log. Replace the generic breathe ending.
9. **The teaser's leak alarm** sound plus the hab line "Pressure loss alert. Two kilopascals per minute." in build 1.
10. **Top bar lamps:** Master Warning (red), Master Caution (amber) and Message (white). No steady nominal light; an "All systems nominal" line after fixes.
11. **Mission patch top-left and a bigger Earth** showing the light delay.
12. **Notes drawer tabs** (Got It, Doesn't Add Up, Clues and so on), with notes reworded as fundamentals, including the airlock note.
13. **Got It quiz for builds 1 and 2.**
14. **Remove the "optional" note** in Origin Stories.
15. **Finish effect** when a build completes.
16. **KAY's US flag arm patch**, and edit the boot-sequence poses that show the old patch. All six kt poses and kay_neutral.jpg show a plain crescent-moon chest patch: edit them, don't regenerate.

---

# STATUS · GET HOME app

## Published v0.4 (BUILD 0.4.0 · M7), Tue Dec 15 2026, 8:25 PM ET
- Live: https://albucur.github.io/get-home/ (main = staging = 059a44a before this note).
- Clean clone of staging: all suites pass (m1 169, m2 75, m3 325, m4 88, m5 69, m6 22, m7 15). Secret scan clean.
- Archive: archives/site-v04.tar.gz (+ .sha256, verified), also in the bot store; site-v02 dropped (keep last 2). Backup branch: backup/main-7927b46.
- Live checks: version string, voice and sound files, new gauge (old t_gauge_v2 gone, 404), and the m4 to m7 suites run against the live site over https: all pass.


Updated Tue Dec 15 2026, Eastern Time. Version on screen: BUILD 0.4.0 · M7 (M4 to M7 batch finished and published).

## Batch done: Gerry's iPad playtest fixes (M4 to M7)
Progress notes (for a bot taking over after a crash): work is on `staging`; each finished milestone is committed and pushed there. Resume from the last "M<n>:" commit.
- **M4 layout and readability: done.** The stage fills the screen width (no black side stripes; 820 logical px tall, wider when Safari's toolbars show). All fonts +2 px. Intro and build art about half the width (640 px column). Inventory icons about 2.3x (4 across). Big budget bars. Text panels scroll inside with a fade and ▼ MORE. Build screens with art and a question put the question under the art; dialogue gets the full right height. Evening Stream (was "Watch before tomorrow") shows its picture large. "Demo" and "Beat" removed. Permanent control strip top right on every screen and over every overlay: ◀ BACK TO <where you came from>, MAIN DECK, sound. Every pop-up has one big ✕ CLOSE. New art: `assets/art/hab/art_hab_deck.jpg` regenerated once at 1280x960 for the 640x480 slot on Pick a design (original kept in the store, `get-home/art-backup/`). Intro gauge swapped to `assets/art/intro/t_gauge.jpg` (reads about 88 kPa). Layout rules for future art: LAYOUT-SPEC.md.
- **M5 navigation: done.** MAIN DECK is the home page with tabs LEGS, THE CODE, BLUEPRINTS, ORIGIN STORIES, LOST MEMORIES and a bottom row of wide drawers to the libraries (room for a fifth: the planned player's log). Picking a leg shows only that leg's laws, blueprints, stories and memories. Every Back/Close returns exactly where the player came from (navigation trail; a card that was open reopens). The old demo index is now the TOOL BENCH inside the deck. THE CODE is one scrolling list of law cards; drawings live in BLUEPRINTS. Story slider: NEXT on the last panel goes back to the build it was opened from, else the next story. Build 2 ends with LEG DONE · MAIN DECK. Player name is one variable (`GH.NAME`, `{P}` in data, default Avi; set localStorage `gh.name` to change; no prompt yet). "Leg" is now "Leg" everywhere the player looks; NOSTOS shows on the deck (patch), headers and the comms panel.
- **M6 intro feel: done.** First card shows a sweeping hand and WIPE THE GLASS until the player rubs (same nudge on the dusty window). KAY's boot glitch is much bigger: colour-split ghost layers, slice jitter, scanlines and a flickering holo panel. Lines that need no input play on their own (voice length, or reading time when muted), a tap on the lines or NEXT skips ahead, and a PAUSE / AUTO-PLAY button in the bottom bar (remembered). Sound effects per beat (alarm and thud, swish while wiping, pod beeps, breaker clunk and hum, KAY boot and glitch, dial, message chirps, leak hiss, tape), synthesized from scratch by `tools/sfx/make_sfx.py` (CC0, no samples). One Web Audio graph (`assets/js/core/audio.js`), unlocked by the first tap for iOS; the mute toggle in the control strip silences everything. Test `tests/m6.test.mjs`.
- **M7 intro voices: done.** All 51 spoken intro lines are pre-rendered MP3s (Edge neural TTS): KAY Ava Multilingual (+0%, -2Hz), Avi Andrew Multilingual (+4%, +2Hz), narrator captions Brian Multilingual, Mom's recorded reminder Emma Multilingual, hab system lines William Multilingual (all +0%). Auto-play moves on half a second after a clip ends; a tap skips the clip; muting stops the voice and the text runs on reading time. Clips that say "Avi" are skipped if the player picks another name. Every clip was checked with speech recognition (word match, pauses, lead-in); two short lines were re-said ("Eighty eight", "Then… what?"); all-caps screen text is spoken in normal case. Regenerate: `node tools/voice/make_voices.mjs` (only changed lines; `--only id,id` or `--force`). Test `tests/m7.test.mjs`. On-screen version BUILD 0.4.0 · M7.

## What's live
M1 (foundation), M2 (intro) and M3 (Leg 1 (the hab), builds 1 and 2) are finished and verified on the box, archived as site-v02 and site-v03 (box and bot store, SHA-256 verified) and pushed to GitHub albucur/get-home.
**Published once for the batch:** main on GitHub = the staging commit that carries this file, built and re-tested from a clean clone first. Backup branch: `backup/main-<first 7 characters of that commit>` (there was no main on GitHub before, so the backup points at the published commit).
**Live site: https://albucur.github.io/get-home/** (GitHub Pages from main, root). v03 (BUILD 0.3.0 · M3) published Tue 2026-12-15, 4:30 PM ET. Live checks against the live URL: m1 169, m2 75, m3 325, all PASS.

## M3: Leg 1, the hab, `#/hab/1/1` to `#/hab/2/11`
Intro beat 10 now hands off straight into build 1. Every choice is logged, costs carry forward on the time and materials bars, and every branch comes back together. Nothing locks the player out.
**Build 1 · Hull Breach (10 stages)**
1. Two problems: the crisis lines, then KAY asks what happened to the wall (3 answers, all logged).
2. Why it split along its length: KAY's fixed line "The wall split along its length, not around it. Tell me why.", a 3-way Socratic choice, then The Cut (cut the hab along and around, by button or knife drag): p r / t vs p r / 2t. Hoop stress pop-up.
3. Ballpark: force on a 1 m hatch at 88 kPa (about 69,000 N, 7 tonnes on Earth).
4. The airlock, first code: put five program steps in order and run them (each wrong order fails for its own reason), then fix the interlock: OR or AND. SEE IT WORK opens the AND drawing card.
5. What do we design to: the hint ladder with light-delay cost, then pick 276 or 310 MPa for the sheet.
6. Seal the seam: three designs (doubler at full cabin pressure, spherical liner, exploration atmosphere at 56.5 kPa), each costing sols and panels. Change your mind any time; the cost is refunded.
7. Stress test: corner shape (round, rounded, sharp), pressure ramp and 1,000 cycles on the design you chose. Sharp bursts, rounded fails the safety factor, round passes. The liner gets a proof test. A 310 MPa sheet gets caught here.
8. Stories: The Comet and the tea-leaf leak hunt on the story slider.
9. Design review (step 1: question every requirement), with lines for each design, KAY recalls your first guess, then LAW DECRYPTED files build 1's six cards in THE CODE.
10. Watch before tomorrow: two videos, then build 2.
**Build 2 · Breathe (11 stages)**
1. The fan that can't decide: 3-way Socratic choice.
2. Ballpark: lithium hydroxide for 30 sols (about 33 kg), with the balance-the-atoms pop-up.
3. Code, one number: IF co2 > FAN_AT. It always chatters.
4. How wide a gap: build 2's hint ladder (optional).
5. Code, two numbers: IF / ELSE IF / ELSE with FAN_ON_AT and FAN_OFF_AT. Small gaps chatter, a wrong order or a too-high line is caught, and after three misses KAY offers her numbers.
6. Pick a scrubber: canisters, regenerable bed or algae (costs are DEMO tuning).
7. Field test: switch on the faults (scrubber fails, sensor stuck at zero, a sleeper wakes early), find the hour it tips over, and fix it with a second sensor and a second scrubber.
8. Stories: Apollo 13, BIOS-3, Biosphere 2.
9. Drawing card: the new hysteresis card (live JSXGraph drawing).
10. The laws of air: branch lines, then LAW DECRYPTED files build 2's cards, including the new hysteresis card.
11. Watch before tomorrow: two videos, then THE CODE.
All five hab stories are in the app with their panels. Videos: four YouTube links from the approved plan; title and channel checked on YouTube 15 Dec 2026. No new art: every image is existing art.

## M2: the intro (ten beats, about 4 minutes), `#/intro/1` to `#/intro/10`
Title, wake alone, pods, breaker puzzle, KAY boots, pods with KAY, window and Kestrel, calling Earth with the light delay, inventory with KAY's sol holo panel, hull breach and the hand-off into build 1. Pressure is 88 kPa throughout; no descent log in the intro.

## M1: what is built
Title card, demo deck, THE CODE (now 15 cards: 10 law cards and 5 drawing cards), drawing cards (beam, hydraulic, circuit, AND gate, hysteresis), 13 math pop-ups, story slider, trade-off, hint ladder, KAY holo panel, code blocks, typed code, ROCKET EQ calculator.

## Test results (1180x820, 2x)
- `tests/m3.test.mjs` (both builds, every branch, real taps and drags where it matters): **325 PASS, 0 FAIL**. Screenshots: `shots/m3/` (one per screen type).
- `tests/m2.test.mjs` (the whole intro): **75 PASS, 0 FAIL**.
- `tests/m1.test.mjs` (every kit screen, card and pop-up): **169 PASS, 0 FAIL**.
- All three suites re-run against a clean clone of staging before publishing.

## Waiting on Gerry
- Build 2's scrubber costs (sols and panels) are DEMO numbers. Keep or give real ones.
- The typed-code KAY hints still need a server function holding an API key. Not built; the hint button is a labelled stub.

## Please test (on the iPad)
1. Play the intro to the end and tap START BUILD 1.
2. Build 1, stage 2: drag a knife line along the hab, then around it, with a finger.
3. Stage 4: put the airlock steps in order with the arrows, run a wrong order first, then tap SEE IT WORK and come back with the BUILD button.
4. Stage 5: ask Earth and watch the sols drop; pick 310 MPa once, then see the stress test catch it.
5. Stage 6 and 7: try each design and each corner shape. Drag the pressure slider.
6. Stage 8: open both stories, swipe the panels, and tap BACK TO BUILD.
7. Build 2, stages 3 and 5: drag the threshold sliders and run. Find a quiet gap yourself before KAY offers hers.
8. Stage 7: switch faults and fixes on and off; read the tip-over hour.
9. Stage 9: open the drawing card and drag the two lines.
10. Tap each video link (opens YouTube in a new tab).
11. Earlier milestones: the intro (visor, breaker, tape), the deck, THE CODE, pop-up knobs, the circuit and gate drawings, code blocks and typed code.

## Content Review: THE master file (Tue Dec 15 2026, late evening ET)
- (Renamed the Master File on Dec 17 2026: docs/MASTER-FILE.docx and .md.)
- **docs/content-review.docx is THE master file** (content-review.md is the same text for bots). Gerry asked for one master file after Draft 8 turned out to have a different structure and to have dropped Draft 7 content, the branch walk above all. Content Review is built on the Draft 7 structure, keeps the full branch walk, and merges in every Draft 8 decision. 51 pages, with a contents list.
- Draft 8 is superseded: a note at the top of docs/outline-draft-8.md says so. The file is kept.
- Planning only; no app change, nothing published.

## Outline Draft 8 (Tue Dec 15 2026, evening ET)
- Master project outline Draft 8 written for Gerry's review: docs/outline-draft-8.docx (and .md for bots). Planning only; no app change, nothing published.
- PLANTS.md: Leg 2 wording, new plant 14 ("Then we get all four of you home.").
