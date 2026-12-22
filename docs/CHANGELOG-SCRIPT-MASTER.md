## Build 16 · All the Way Home (Leg 5) and Leg 5 Recap (Dec 21, 2026, staging only, not published)
- **New build (2b6cae8, 67de566, a14037c, ff5ccf8, 5ba3b87, c9a7bda, c90135a):** #/b16/1..12, built on the Build 15 pattern from the approved draft overnight-dec21/build16-script.md. Picks up after the Build 15 launch.
  - Step 1: up first, then sideways. Climb art b16_climb.jpg, cue [engine roar]; shows whether Build 12 staged the stack.
  - Step 2: the Argo is ahead. Picks SPEED UP TOWARD IT / DROP LOWER, then Toy 16A rendezvous (orbit height, lower/raise burns, time slider, dock when matched). Docks by hand at 328 min.
  - Step 3: docking with the Argo ([docking clunk]), then the stuck thruster and the spin ([thruster firing] [Master Warning Alarm]).
  - Step 4: Toy 16B stop the spin (UNDOCK, FIRE OTHER THRUSTERS, RESET); Gemini 8 line after the spin stops.
  - Step 5: Dad memory "Stay calm. Break it into steps. Do the next one."; white Message lamp stays dark.
  - Step 6: departure burn ([engine burn]) and the transit slider counting the days.
  - Step 7: Earth arrival, Toy 16C engine braking or aerobraking, trade-off logged.
  - Step 8: low Earth orbit, Starship-like ferry, Toy 16D rendezvous. Docks by hand at 453 min.
  - Step 9: welcome (pizza and airlock lines), then waking the family in the transfer pods (b16_pods_waking.jpg).
  - Step 10: launch replay of Avi's choices and final score (total sols, parts left, Risk Log summary, Got It notes archive).
  - Step 11: Got It plus 2 More notes (rendezvous; aerobraking vs engine braking, with the energy part of the old Build 15 Got It).
  - Step 12: Code Law #30 Kinetic Energy and Heat, closing "Home.", Nostos bonus, bridge to the Leg 5 Recap.
- **Fixes:** step 7 "TOP OF THE AIR" label moved clear of the arrival path; Demo Mode PLUG THEM IN on steps 2 and 8 now sets a real docked rendezvous state.
- **Build 15:** Flight Readiness Board SOLS tile now reads "N SOL USED" / "N SOLS USED".
- **Main Deck:** fifth Leg 5 row BUILD 16 All the Way Home, unlocks after Build 15 (jumpable in Demo Mode). Demo Mode and notes include b16.
- **Leg 5 Recap (6db270f):** #/recap/launch, Leg 4 Recap pattern. LEG 5 RECAP button in the Leg 5 footer once Builds 12 to 16 are done; LEG 5 COMPLETED after the recap; Notes board link. Recap text is new and awaits Gerry's review.
- **Tests:** new suites m34 (Build 16, 209 checks) and m35 (Leg 5 Recap, 56 checks); m33 and m34 deck checks updated for the recap.
- **Voice:** no Build 16 voice clips yet (voice generation not run); LISTEN buttons are wired and missing clips are silent.

## Build 15 · Go / No-Go (Leg 5) (Dec 21, 2026, staging only, not published)
- **New build (1908570, 84967ce):** #/b15/1..9, built on the Build 14 pattern from the Full Game Script Rev 2 digest "BUILD 15 · Go / No-Go & LEO Arrival closing beat", pre-launch part only. Gerry split the old Build 15: Build 15 now ends at the launch; everything after launch (climb, rendezvous with Argo, spin, transit, LEO insertion, Earth rendezvous, welcome, replay, final score) is Build 16. No Leg 5 fifth row or Leg 5 Recap yet.
  - Step 1: launch morning, Sol 198. Mom, Dad and the Surgeon in the transfer pods; Yo in his flight seat. Cue [cabin hum]. New art b15_cabin_pods.jpg. No parts charged.
  - Step 2: Flight Readiness Board with six budgets (Sols, Parts, Mass, Power, Fuel, Risk Log), each tapped to read, and Risk Review #3 listing the Risk cards. If Build 14 chose A, R-13 "Tight ascent pitch margin" shows OPEN, reviewed at Go/No-Go. NEXT needs all six budgets and the review.
  - Step 3: fault tree. Sliders for SENSOR A FAILS and SENSOR B FAILS (1 to 20 in 100), ONE SENSOR ONLY / ADD BACKUP SENSOR B. Backup: 0.05 × 0.05 = 0.0025. NEXT needs both modes.
  - Step 4: Avi runs all five Musk steps unprompted: ownerless pre-chill hold, leftover ground-calibration heater plug, purge sequence, test timing, closed-loop guidance. NEXT needs all five read.
  - Step 5: anomaly at T-8:00, cue [Master Caution]; sensor #3 reads −42 °C. CHECK SENSOR #1 / #2 (−18 °C, −19 °C), then the frost camera shows a real frost plug on Valve #3.
  - Step 6: the call, HOLD & PURGE / LAUNCH / SCRUB. LAUNCH and SCRUB explain why they are wrong. HOLD & PURGE runs the 12 minute warm-gas purge on a temperature chart; the seal warms from −42 °C to −19.7 °C.
  - Step 7: KAY "…The Flight Director wrote 'Noted'… Do not write 'noted', Avi." Dad on the intercom "Are those… methane turbopumps I hear…?", Avi "Don't worry, Dad. We worked the problem.", Dad "That's my kid. Go fly it home.", Yo "HOO-YAH!". Cue [intercom click]. Dad is awake on the intercom, not a memory beat; the white Message lamp stays dark.
  - Step 8: Got It, split from the old Build 15 Got It: "Verify every anomaly with independent data, and multiply independent backups in a fault tree." The energy part ("manage energy cleanly all the way into orbit") belongs to Build 16. One More note: fault trees. Right answers at positions 3 and 2.
  - Step 9: launch, cues [engine roar] [liftoff]; Code Law #29 Fault Trees; bridge "Next: Build 16, All the Way Home. The climb to orbit begins." New art b15_liftoff.jpg.
- **Build 14 font fix (b6954f2):** SVG labels on Build 14 steps 5 and 6 were 16px and rendered at 15.88px at 1180×682; raised to 17.
- **Main Deck:** BUILD 15 Go / No-Go unlocks after Build 14 (jumpable in Demo Mode); footer BUILD 14 COMPLETE · BUILD 15 NEXT, then BUILD 15 COMPLETE · BUILD 16 NEXT. GH.buildDone(15) reads gh.b15.
- **Demo Mode:** b15 added; SHOW ANSWER and PLUG THEM IN work on Build 15 steps.
- **Tests:** new suite m33 (Build 15, 184 checks, three viewports, 16px floor, hand play-through without Demo).
- **Voice:** no Build 15 voice clips yet (voice generation not run overnight); LISTEN buttons are wired and missing clips are silent.

## Build 14 · Climb to Orbit (Leg 5) (Dec 21, 2026, staging only, not published)
- **New build (f7657e6, 2013700, fixes 357de33):** #/b14/1..9, built on the Build 13 pattern from the Full Game Script Rev 2 digest "BUILD 14 · Climb to Orbit".
  - Step 1: Earth relay "Nostos Base, this is Earth. We read you."; cue [radio carrier tone]; the ride home's orbit slipped. New art b14_orbit_argo.jpg. Parts budget −2 once.
  - Step 2: Newton's cannonball, Toy 14A: sideways launch speed 0 to 5.5 km/s, FIRE THE CANNON; falls to the ground, circles Mars at circular speed, or escapes. The cannon is 100 km up, so circular speed there is 3.50 km/s. J-O4 twelve axe heads (Yo and KAY).
  - Step 3: gravity turn, Toy 14B: tip-over height 2 to 40 km, tip angle 0° to 85°, FLY THE CLIMB; straight up builds no sideways speed, a gravity turn builds it, tipping too far low crashes. First-flight crash fixed (357de33).
  - Step 4: [DAD MEMORY] "Finish strong." (never lights the white Message lamp); saying saved to Avi's notes (b14_dad_finish). Yo's footrace: lane for each runner, RUN ONE LAP; inside lane finishes sooner; low orbit 300 km vs high orbit 1,000 km laps. Footrace controls moved to the top of the right panel so they are reachable without scrolling (357de33).
  - Step 5: first typed-code step. Editor with starter blanks, RUN GUIDANCE, RESET CODE, LOAD OPEN-LOOP PLAN, flight days (calm, thin air, thick air, weak engine, strong engine). Readouts: apoapsis, periapsis, phase error at apoapsis, max-Q and max G, verdict. Reference closed loop on a calm day: apoapsis 300.2 km, periapsis 86.1 km, phase error 0.30 km. Shown as an ellipse, never called circular; no circularizing burn added (neither draft nor Rev 2 asks for one). Verdict text shortened to fit its box (357de33).
  - Step 6: Toy 14D phasing: speed up toward it, or drop to a lower orbit (150 to 280 km); lower orbit, shorter lap, catches up. Gemini 4 and 480 sols lines.
  - Step 7: trade-off A/B/C: A aggressive low-drag gravity turn (saves ~45 m/s, R-13 "Tight ascent pitch margin" OPEN, reviewed at Go/No-Go); B lofted high-clearance ascent (no tracked card); C two-burn Hohmann phasing ascent (R-14 "Orbit insertion and phasing risk" REDUCED). After commit the screen shows the Rev 2 design note "The ascent choice sets the Argo propellant lever for LEO" with the chosen option's effect; the choice is saved as gh.b14.ascent. New art b14_ascent_liftoff.jpg.
  - Step 8: Got It (Rev 2 Right Principle) and 2 optional More notes (gravity turn, closed vs open loop); answers scrambled, right answers at positions 2, 3, 4.
  - Step 9: wrap with Code Laws #27 Orbit & the Gravity Turn and #28 Kepler Phasing & Closed-Loop Guidance; bridge "Next: Build 15, Go / No-Go. Launch morning is close."
- **Build 13 fix (bff9281):** step 3 Toy 13A instruction line moved above the controls so it is not cut off at 1180×820.
- **Main Deck:** BUILD 14 Climb to Orbit unlocks after Build 13 (jumpable in Demo Mode); footer BUILD 13 COMPLETE · BUILD 14 NEXT, then BUILD 14 COMPLETE · BUILD 15 NEXT. Build 15 stays locked. GH.buildDone(14) reads gh.b14.
- **Demo Mode:** b14 added; SHOW ANSWER and PLUG THEM IN work on Build 14 steps.
- **Tests:** new suite m32 (Build 14, 157 checks, three viewports, hand play-through without Demo). m13 note-length check exempts b14_gotit, the Rev 2 Right Principle (cfdd3be), as done for b10 and b12.
- **Voice:** no Build 14 voice clips yet (voice generation not run overnight); LISTEN buttons are wired and missing clips are silent.

## Build 13 · Keep It Upright (Leg 5) (Dec 21, 2026, staging only, not published)
- **New build (0c6e8eb, fixes 9cd1cea, 008b841):** #/b13/1..9, built on the Build 12 pattern from the Full Game Script Rev 2 digest "BUILD 13 · Keep It Upright".
  - Step 1: 20 m tethered test hop (new art b13_test_hop.jpg: modern white test vehicle on its tether, base and US flags). Cues [engine roar] [alarm chirp]. Parts budget −3 once.
  - Step 2: [DAD MEMORY] "Crawl, walk, run." (never lights the white Message lamp); saying saved to Avi's notes (b13_dad_crawl). Toy 13A PID Balance Lab, P then PD: K_p 0 to 10, K_d 0 to 5, RUN THE HOP, tilt trace and readout.
  - Step 3: Yo maxes the Integral. Toy 13A continues: K_i 0 to 5 (MAX = 5), STEADY LEAN, CLAMP LOCKED (0 TO 3 S), ANTI-WINDUP. Windup: clamp locked and I at MAX, the rocket is thrown past upright and falls. Anti-windup recovers.
  - Step 4: Toy 13B 2-of-3 voting: TRUE TILT −10° to 10°, MAKE A GYRO LIE (NONE, #1, #2, #3); gyro #2 reads 45° while #1 and #3 read 0.2°; compare trusting one gyro with the middle-value vote.
  - Step 5: Toy 13C sample rate and aliasing: wobble frequency 0.5 to 4 Hz, sample rate 1 to 20 Hz, sampled points and ghost trace; ghost frequency = |f_wobble − k · f_sample| on its own line.
  - Step 6: J-MOM3 reminder (dentist, Yo's haircut), cue [reminder chime]; scheduler queue board: COMM_RELAY_SLOT_09 jammed behind the landing-impact freeze, thawed 17 minutes later at 14:19, dumping the 14:02 clearance and Mom's reminders; FLUSH & RESET QUEUE; mystery resolved mechanically; scheduler patch 0 parts.
  - Step 7: trade-off, two Rev 2 options: A wire the 3rd gyro (−1 board, R-12 "Single/dual-sensor guidance vulnerability" OPEN → REDUCED); B keep the 2-sensor manual cross-check (R-12 stays OPEN).
  - Step 8: Got It (Rev 2 Right Principle) and 2 optional More notes (PID roles, voting); answers scrambled, right answers at positions 3, 2, 4.
  - Step 9: wrap with Code Laws #25 PID Feedback Control and #26 2-of-3 Voting & Sample Rate; bridge line to Build 14.
- **Toy 13A model (9cd1cea):** the control sign was reversed (every run fell over) and is fixed; the clamp now holds the rocket at its 10° start until 3 s. Step 3 starts from K_p 8, K_d 2 when the step 2 settings are weaker.
- **Toy 13A readout (008b841):** shows END TILT; "STILL WOBBLING ±x°" only when the swing over the last 2 s is above 3°. The anti-windup run now reads END TILT −1.0°.
- **Layout (9cd1cea):** step 5 readout box split onto lines so it fits; step 5 legend spaced; step 6 art shrinks in proportion on short or wide viewports so the queue board stays visible; step 9 Code Law lines wrap; SVG labels raised to 18px so they stay at or above 16px at 1180×682; clamp label no longer clipped.
- **Build 12 fix (c0718bd):** step 6 curve y-axis label "Δv ÷ v_e" now "Δv / v_e" (the division sign looked like a plus).
- **Main Deck:** BUILD 13 Keep It Upright unlocks after Build 12 (jumpable in Demo Mode); footer BUILD 12 COMPLETE · BUILD 13 NEXT, then BUILD 13 COMPLETE · BUILD 14 NEXT. Builds 14 and 15 stay locked. GH.buildDone(13) reads gh.b13.
- **Demo Mode:** b13 added; SHOW ANSWER and PLUG THEM IN work on Build 13 steps.
- **Tests:** new suite m31 (Build 13, 113 checks). m30 unchanged (Build 13 stays locked before Build 12 is done, which m30 checks).
- **Voice:** no Build 13 voice clips yet (voice generation not run overnight); LISTEN buttons are wired and missing clips are silent.

## Build 12 · Every Gram Counts (Leg 5) (Dec 21, 2026, staging only, not published)
- **New build (6321caa):** #/b12/1..10, built on the Build 11 pattern from the Full Game Script Rev 2 digest "BUILD 12 · Every Gram Counts".
  - Step 1: Hermes hard landing, 3 km away, tilted 12° (new art b12_hermes_hard_landing.jpg, with the base and US flags).
  - Step 2: cargo opened; only 5 cargo spares survive; KAY's "fake spreadsheet" line from Build 9; Yo's syrup and guitar string survive; the string wire-locks the bent latch (player button).
  - Step 3: manga hoodie payoff with the Houston tag (Dad's Christmas reminder); [DAD MEMORY] "Adapt and overcome", which never lights the white Message lamp; the saying is saved to Avi's notes (b12_dad_adapt).
  - Step 4: Toy 12A black-box probe of 5 unlabeled closed units (called "units" on screen, since "module" is banned): probe power, heat, fluids and signals, name the unit, salvage it; +6 parts.
  - Step 5: parts tally 5 + 6 = 11, 28 + 11 = 39, +4 margin (parts budget +11 once); Critical Path re-run for the Sol 198 launch (tap the jobs in order).
  - Step 6: J-M4 convertible homage; Toy 12B staging (1 vs 2 stages) and the rocket equation, with Yo 30 kg and the hockey stick 0.6 kg that stays on Mars.
  - Step 7: Euler buckling can: column length and tube width, load the can, buckling load and margin; design leg margin 1.8×.
  - Step 8: trade-off A/B/C as Rev 2: A two-stage with stripped fairing (mass risk REDUCED), B single-stage stretched tank (OPEN R-11 "Razor-thin delta-v margin"), C two-stage with heavy salvaged legs (eats 15 kg of Argo fuel margin, discussed, no tracked card).
  - Step 9: Got It (Rev 2 Right Principle) and 3 optional More notes (black box, staging, buckling); answers scrambled, right answer never first.
  - Step 10: wrap with Code Laws #23 Rocket Equation & Staging (rocket equation holo) and #24 Euler Buckling; bridge line to Build 13.
- **Main Deck:** Leg 5 silo: BUILD 12 Every Gram Counts unlocks after the Leg 4 Recap (jumpable in Demo Mode), shows NEXT, then DONE; footer BUILD 12 READY · EVERY GRAM COUNTS, then BUILD 12 COMPLETE · BUILD 13 NEXT. Builds 13 to 15 stay locked. GH.buildDone(12) reads gh.b12.
- **Demo Mode:** b12 added; SHOW ANSWER and PLUG THEM IN work on Build 12 steps.
- **Art:** two new panels, assets/art/launch/b12_hermes_hard_landing.jpg and b12_hoodie_crate.jpg (1280×720).
- **Tests:** new suite m30 (Build 12). m13 note-length check exempts b12_gotit (Rev 2 Right Principle, 136 characters), as it already exempts b10_gotit.
- **Voice:** no Build 12 voice clips yet (voice generation not run overnight); LISTEN buttons are wired and missing clips are silent.

## v16.1 · Patch milestone: Leg 4 Recap and patch items (Dec 20–21, 2026, staging only, not published)
- **Item 1, KAY feed-system line (508c0f8):** on Build 11 step 8 KAY presents the feed-system choice with the approved line; LISTEN plays the new KAY clip `b11_s8_kay1.mp3`.
- **Item 5, Leg 4 Recap (cb62f32):** new `#/recap/ascent` on the Leg 3 recap pattern with the approved text. The Leg 4 silo footer shows LEG 4 RECAP ▸ once Build 11 is done (or in Demo Mode), then ✓ LEG 4 RECAP · COMPLETED, and Leg 5 gets NEXT. New suite m29.
- **Item 4, cut-off boxes (92e2d20):** Build 5 step 5, Build 6 step 6, Build 11 step 3 and Build 8 step 2 columns that cut content off now scroll with a visible ▼ MORE. Checked at 1180×820, 1180×682 and 1611×962.
- **Item 6, Main Deck and drawers (752ee39):** top menu removed from the Main Deck and drawer pages, silo subtitles removed, Leg 1 title break, aligned silo headers, larger deck fonts, orange LEGS buttons, THE CODE LEGS button bottom left. Tests m5 and m9 updated to expect this (304d514).
- **Item 3, sound cues (0523a36):** cue lines show short bracketed labels such as `[frost plume hiss] [night wind]`; the "SFX CUE (MUTED PLAY)" prefixes and written-out sound descriptions are removed, and the Build 3 scene descriptions are removed.
- **Scene descriptions (fc989a6, approved by Gerry 11:55 PM ET):** the Hermes step 1 SCENE line and the Yo's Interlude step 1 caption, which only described the art, are removed.
- **Item 2, font floor (f1f90f2, fixes e46a518 and f4d8a7f):** no text anywhere at 13px or smaller. CSS overrides in `assets/css/v161-fonts.css` plus a post-render pass `assets/js/kit/fontfloor.js` that raises inline styles and SVG text to 16px. The pass skips KaTeX math and any element whose raise would clip it or push it out of its drawing (marked `data-ff-skip`). Cue lines are 16px and brighter. The top-left kicker and the version string are 16px.
  - Layout fixes so the larger text fits: THE CODE filter bar (tighter letter spacing and padding), locked THE CODE card labels "FINISH BUILD … TO DECRYPT" (line-height 1.1, letter spacing 0; all now 16px), log pop-ups ln and log (KEY PROPERTIES bottom margin 6px to 2px, removing a 3px scroll), Hermes step 2 risk-spare crates (line-height 1.1 on the two lower lines).
  - Left under 16px and listed for Gerry: SVG labels inside drawings (Build 4 step 2, Build 6 steps 2 and 4, Build 7 step 2, Build 9 steps 3 and 4, Tool Bench rocket), the Build 3 step 3 instruction text at 1180×682, THE CODE list-card formulas, and KaTeX subscripts and superscripts.
  - Tests: m21 expects 6 scene lines on Hermes step 1 (SCENE line removed in fc989a6); m26 and m27 look for the bracketed cue labels from item 3.
- **Tests:** suites m1 to m29 at 1180×820: 1,888 PASS, 6 FAIL. The 6 failures predate item 2: m13 and m15 (Lost Memories drawer count "0 of 19 recovered" cut by 2px at 1180×820, from item 6; Gerry decides), m26 ×3 (Build 9 step 3 Tank Lab controls past the bottom, already failing on v16.0), m28 (Build 11 step 10 cavitation law line flagged clipped, already failing on v16.0).

## v16.0 · Build 11: Feed the Beast — pre-publish fixes (Dec 20, 2026, 9:30 PM ET)
- **Code Law #21 holo:** the Pressure Head & Cavitation holo used a vapor pressure of 45 kPa; it now uses 20 kPa, the same as the Build 11 pump toy, so the two agree.
- **Got It notes:** the Build 11 Got It screen said "Got It filed" but filed nothing. The Right Principle is now filed to Avi's notes as `b11_gotit` ("Keep inlet pressure above vapor pressure with wide low-friction pipes and positive tank head so pumps never cavitate."), the same way Builds 9 and 10 file theirs.
- Tests after the fixes: suites m1 to m28 at 1180×820, 1,850 PASS, 0 FAIL.

## v16.0 · Build 11: Feed the Beast (Leg 4) — Block 6: deck unlock, Demo Mode, version, nominal −4 parts (Dec 20, 2026, staging only, not published)
- **Main Deck**: Build 11 · Feed the Beast in the Leg 4 silo unlocks after Build 10 is done and links to `#/b11/1`; it shows NEXT when it is the next build and DONE once finished. The Leg 4 footer reads BUILD 10 COMPLETE · BUILD 11 NEXT, then BUILD 11 COMPLETE · BUILD 12 NEXT. `GH.buildDone(11)` reads `gh.b11.done`, which the wrap (`#/b11/10`) sets.
- **Demo Mode**: Build 11 is jumpable from the deck in Demo Mode, and Build 11 screens get the DEMO strip. SHOW ANSWER highlights the Right Principle in the quizzes and the three right picker parts. PLUG THEM IN runs each step's plug (jack, picker + pump, series chain, trade-off commit, Got It).
- **Version**: BUILD 0.16.0 · v16.0. The version checks in the older suites were updated to match.
- **Nominal −4 parts** (turbopump impeller, check valves, hydraulic jack seals), taken once per playthrough on entering Build 11, as Build 10 does.
- **Tests**: m28 Build 11 suite extended to 85 PASS, 0 FAIL (deck locked/open/DONE, Demo Mode, version, parts once, demo helpers). All suites m1 to m28 at 1180×820: 1,850 PASS, 0 FAIL.

## v16.0 WIP · Build 11: Feed the Beast (Leg 4) — Block 5: quizzes, Code Laws #20–#22, voices, SFX (Dec 20, 2026, staging only)
- **Route extended to `#/b11/1..10`** (still not on the Main Deck; Block 6 adds the deck unlock).
- **Step 9, Got It + More for my notes (`#/b11/9`)**: KAY "So, what goes in your Got It notes?" with the four scripted choices and explanations, exact script text. All four explanations show even when the Right Principle is picked first. Optional MORE FOR MY NOTES (2 CONCEPTS) opens Concept · Cavitation Physics and Concept · Pipe Friction & Suction Head on the right. Right answers are scrambled to positions 3, 4 and 2. NEXT unlocks once the Right Principle is picked.
- **Step 10, wrap (`#/b11/10`)**: DECRYPTED IN THE CODE panel like Build 10, with Code Law #20 Pascal's Law, #21 Pressure Head & Bernoulli and #22 Series Reliability, each formula on its own line, and an interactive holo sim per law (PASCAL JACK HOLO, PRESSURE HEAD & CAVITATION HOLO, SERIES RELIABILITY HOLO) in the existing TOOLS style. The wrap panel is wider than the art column so the long #21 line fits on one line at 14px.
- **Code cards**: #20, #21 and #22 added to `data/code-cards.js` under their own key `B11` (BUILD 11 · FEED THE BEAST). The wrap marks `B11` done instead of `done(11)`, so the old vault card "The rocket equation" (ch 11 sub 1, BUILD 11 · MASS) does not unlock from Build 11.
- **Code Law unlock fix (Gerry approved, 7:58 PM ET)**: `PW_STORE.done(n)` marks only `subs:{1:true}`, so in Builds 9 and 10 the second laws (#17 ch 9 sub 2, #19 ch 10 sub 2) stayed locked after the build was done. Now a completed build (`ch[n].built`) unlocks every Code Law of that build, including for saved progress that already has the build done. Build 1 keeps its existing behavior.
- **Voices**: 23 clips (`assets/audio/voice/b11_*.mp3`) wired with ▶ LISTEN buttons on every spoken line, the SCENE line, both STATUS GREEN banners, both ALARMs, the MUSK STEP 4 banner and the Got It prompt, as in Builds 9 and 10. Narrator clips (scene, status, alarms, Musk) use the narrator voice. Yo's `*CRACKLE-PING-PING!*` stays on screen but is not in the TTS text.
- **SFX**: new `crackle.mp3` (*CRACKLE-PING-PING!*), `fade.mp3` (radio static fading to silence) and `conjalarm.mp3` (conjunction alarm tone). Step 1 hum; step 3 STATUS GREEN chime, crackle then cavitation alarm; crackle when the pump toy starts cavitating (was a beep); step 5 STATUS GREEN chime; Musk Step 4 unlock chime when the bypass valve is deleted; step 7 fading static then conjunction alarm; quiz right = ok, wrong = beep.
- **Tests**: new `tests/m28_b11.spec.js` (68 PASS, 0 FAIL), including the unlock checks for #16 to #19.

## v16.0 WIP · Build 11: Feed the Beast (Leg 4) — Block 4: blackout risk escalation and trade-off (Dec 20, 2026, staging only)
- **Blackout escalation on `#/b11/7`**, following the Risk Card ledger (Gerry, Dec 20, 6:17 PM ET): OPEN R-02 Single-string scrubber, R-03 Dust-dependent power and R-06 Hot catalyst wear become WORSE; REDUCED ones stay REDUCED. R-08 Daily boil-off drift is unchanged until Build 15. OPEN R-09 Throat thermal margin becomes REDUCED if the feed ends cavitation-free, else WORSE. A RISK LOG panel under the art on the left lists each card's state after the blackout.
- **Step 8, trade-off (`#/b11/8`)**: Avi's line "The gas-generator turbopump is powerful, but every extra link in its series chain steals reliability…", options in script order. Option A Gas-generator turbopump logs OPEN R-10 "Complex pump series chain" (R-10 per the script's Risk Card ledger). Option B Simpler electric-battery pump logs a REDUCED "Feed risk" card. Option C High-pressure blowdown tank is a discussed static trade-off and logs no card, as in Builds 9 and 10. The Risk Card pop-up opens on commit for A and B.
- **Tests:** suites m1 to m27: 1,748 PASS, 0 FAIL.

## v16.0 WIP · Build 11: Feed the Beast (Leg 4) — Block 3: story screens and dialogue (Dec 20, 2026, staging only)
- **Route extended to `#/b11/1..7`** (still a shell, not on the Main Deck). Script beats from Full Game Script Rev 2 pp. 60–61, in the script's wording:
  - **Step 1, opening:** scene line, Yo's fourth-wall line (J-4W2), KAY, Avi's Pascal line. The formula `P = F/A` is set on its own line inside Avi's line.
  - **Step 2, Toy 11A Pascal jack:** unchanged toy.
  - **Step 3, spin it faster:** the jack STATUS GREEN "PASCAL HYDRAULIC JACK LOCKED · ENGINE MOUNTED ON FLIGHT FRAME · MOVING TO PROPELLANT FEED." (shown once the engine has been lifted; split onto one line per phrase), Avi "just spin it faster", Yo "Crank it to 110%" with `*CRACKLE-PING-PING!*`, the ALARM "CAVITATION DETECTED ON PUMP IMPELLER!…", Avi "boiling bubbles… FREEZING COLD liquid?!", KAY's explanation. SFX cue on screen.
  - **Step 4, M11 Visual Part & Tool Picker, then Toy 11B pump loop:** six drawn parts; the three right ones are the Pascal jack seals, wide suction pipe and slow-entry inducer (scrambled to positions 2, 4 and 6), with three decoys (narrow suction pipe, pressure-regulator bypass valve, open-flame hand torch) and KAY feedback. After the three are picked, the TOY PLAY line and an OPEN THE PROPELLANT FEED & CAVITATION FLOW TOY button appear; the picker then gives way to the pump toy so all four controls stay visible. The pump toy itself is unchanged.
  - **Step 5, cavitation eliminated:** the cleared pump drawing stays on the left; Avi's "Look at that suction gauge climb!…" line, STATUS GREEN "CAVITATION ELIMINATED · SUCTION HEAD GREEN · FULL 40 KG/S PROPELLANT FLOW ACHIEVED.", then the bypass valve beat (Avi "six hours… we do not even need the bypass valve!", KAY "Step four of design review…").
  - **Step 6, Toy 11B series chain:** all controls stay visible on the right. After the unneeded bypass valve is deleted, "MUSK STEP 4 UNLOCKED / ACCELERATE CYCLE TIME." and the series reliability dialogue (KAY six parts, Avi "Point nine five to the sixth…", with `0.95⁶ ≈ 73%` on its own line, KAY parallel vs series) appear under the chain on the left, with ▼ MORE.
  - **Step 7, blackout:** ALARM "SOLAR CONJUNCTION ENTERED (SOL 170)…", KAY's blackout line, Avi "Two weeks completely on our own…". KAY's list uses "throat thermal margin" in place of the script's "boil-off drift" (Gerry, 6:17 PM ET).
- **DIALOGUE FIX (approved by Gerry, Dec 20, 7:30 PM ET):** Avi's Pascal line on step 1. The script said "big piston A₂ ten times wider … lifts ten times the force", which misstates the physics (ten times the diameter would be 100 times the area). It now reads "big piston A₂ with ten times the area—pressure … lifts ten times the force".
- **Layout fix:** on the pump toy the inlet formula now breaks intentionally at the minus sign: `P_inlet = P_ullage + ρ·g·h` / `− ΔP_friction − ΔP_suction`.
- **Not in this block:** blackout risk escalation, trade-off, quizzes, Code Laws, voices, deck unlock.
- **Tests:** suites m1 to m27: 1,748 PASS, 0 FAIL. Headless Playwright at 1180×820: no page scroll on any Build 11 step; ▼ MORE shows where a panel scrolls.

## v16.0 WIP · Build 11: Feed the Beast (Leg 4) — Block 2: the toys (Dec 20, 2026, staging only)
- **Build 11 art (Block 1):** new 1280×720 panel `assets/art/ascent/b11_feed_bench.jpg`.
- **Minimal Build 11 shell, route `#/b11/1..4`** in `chapters/fuel/b11-data.js`, `b11.js`, `b11.css`. Not on the Main Deck yet; open the route directly. Full dialogue, voices, SFX, trade-offs, blackout risk escalation, quizzes and Code Laws #20 to #22 come in later blocks.
  - **Step 1:** the art panel shown whole (uncropped) with the script's scene line, its SFX cue on screen, and Yo's, KAY's and Avi's opening lines.
  - **Step 2, Toy 11A Pascal Hydraulic Jack:** input force slider (10 to 200 N), small piston diameter D₁ (1 to 5 cm), large piston diameter D₂ (5 to 20 cm), and a PUSH THE SMALL PISTON button. Live outputs: output force (N), stroke ratio s₁ ÷ s₂, fluid pressure (bar), output stroke s₂. Two pressure gauges on the fluid line always read the same P. The moving pistons show the small piston travelling 30 cm and the large piston rising by the shorter output stroke; the 300 kg engine block (1,113 N on Mars) rises only when F₂ reaches its weight. Formulas `P = F₁/A₁ = F₂/A₂`, `F₂ = F₁ × (D₂ ÷ D₁)²` and `s₂ = s₁ ÷ (D₂ ÷ D₁)²` each on their own line, substitutions below.
  - **Step 3, Toy 11B Pipe Drop & Cavitation Pump:** tank height slider (head, 0.5 to 8 m), suction pipe diameter (friction drop, 2 to 12 cm), pump RPM (0 to 110%), inlet pressure (tank ullage, 20 to 160 kPa). Spinning impeller cutaway; on cavitation, bubbles form and collapse with flashes, the impeller ring turns red and the `*CRACKLE-PING-PING!*` cue appears on screen. Live impeller inlet pressure against the vapor pressure, head, friction drop, suction drop and flow readouts. Formula `P_inlet = P_ullage + ρ·g·h − ΔP_friction − ΔP_suction` on its own line (it wraps only inside the formula box), substitution below.
  - **Step 4, Toy 11B Series Chain builder (Toy 11B split onto its own step so every control fits):** toggle 3 to 8 series components (valve, filter, inducer, pump, seal, injector, the unneeded bypass valve, regulator), each with a reliability slider 0.90 to 0.99. Live multiplication bar showing Reliability (R) and Failure Chance (1 − R), the product line, and the formulas `R_total = R₁ × R₂ × ... × Rₙ` and `Fail = 1 − R_total` on their own lines. Starts with 7 links at 0.95 (69.8%); deleting the bypass valve leaves the script's six at 0.95 (73.5%, failure chance 26.5%).
- **Tuned numbers (not in the script):** hand-pump input stroke 30 cm; Mars g = 3.71 m/s²; test fluid ρ = 1,000 kg/m³; vapor pressure 20 kPa; pipe friction drop = 40 kPa × (RPM/100)² × (4 cm ÷ D)²; impeller suction = 12 kPa × (RPM/100)²; flow = 40 kg/s × RPM/100, 30% lower while cavitating.
- **Tests:** existing suites m1 to m27 pass, 1,748 PASS, 0 FAIL. Toy checks in headless Playwright at 1180×820: Pascal math at five settings, equal gauge readings, cavitation at 110% RPM and at low inlet pressure, clearing by wider pipe or higher head, series math.

## v15.0 · BUILD 0.15.0 — Build 10: Light the Fire (Leg 4, second build) (Dec 20, 2026, staging only)
- **Added Build 10: Light the Fire (`#/b10/1..8`)**, faithful to Full Game Script Rev 2 pp. 56–59, in `chapters/fuel/b10-data.js`, `b10.js`, `b10.css`:
  - **Step 1:** Sol 140 afternoon static-fire test stand (new 1280×720 panel `assets/art/ascent/b10_test_stand.jpg`, shown whole and prominent). Scene line with its SFX cue on screen, Avi's nozzle question, Eureka #4 (De Laval nozzle and thrust, `F = ṁ · v_e` on its own line), and the M11 part and tool picker (three right parts, scrambled to positions 2, 4 and 6). Nominal −4 parts (nozzle throat rings, igniter coils, test-stand struts), charged once.
  - **Step 2:** Toy 10A Engine Bench. Four sliders: mixture ratio O/F 2.5 to 4.0, chamber pressure 10 to 100 bar, throat diameter 50 to 120 mm, bell expansion ratio 10 to 800 (log slider). Live Mach-number color map through the nozzle, exhaust plume and shock diamonds, and readouts under the drawing with every formula on its own line. Changing the mixture ratio or chamber pressure visibly changes the flame (O/F tints it, chamber pressure sets its brightness and length). The step turns green only once all four sliders have been moved and the shock diamonds lock.
  - **Step 3:** Yo taps the strut with a wrench (`*BONG-G-G!*` on screen, bong SFX), then the 42 Hz resonance alarm. Toy 10B: truss builder with two diagonal braces (tension steel-blue, compression rust-orange), beam-section toggle (flat plate, round tube, I-beam of identical mass) with its deflection drawing, stand stiffness slider vs the 42 Hz engine vibration, and SHAKE THE STAND resonance shaker with the FFT plot. The bare frame rings at 42 Hz; two braces + I-beam + 100% stiffness reach 78 Hz and STATUS GREEN.
  - **Step 4:** Dad Memory "Brief it before you fly it" (does not light the white Message lamp; filed to Avi's Notes) and KAY's Build 3 callback. State-machine board: Avi wires SAFE → PURGE → ARMED → IGNITE → FIRING → SHUTDOWN from a scrambled palette, then presses **DRY RUN THE SEQUENCE** to step through it; SIMULATE SENSOR SPIKE → ABORT shows the abort path.
  - **Step 5:** Ignition telemetry prep with the Build 1 Option C payoff (R-01C), per Gerry's decision: the static spark trips the hab wiring alarm, and Avi runs the inert purge and wiring check (+1 sol) or skips it (+4 sols); R-01C closes either way. If Build 1 Option C was not chosen, the beat is absent. Then READY… 3, 2, 1— FIRE! runs the 3.0 s static fire (roar SFX) with a manual ABORT button and SIMULATE SENSOR SPIKE → AUTO-ABORT; both drop any active state to ABORT, then SAFE, and FIRE can be pressed again. STATUS GREEN, then Mom's laundry message on the white Message lamp (chime SFX) and Yo's counter line.
  - **Step 6:** Trade-off A/B/C: A logs OPEN R-09 "Throat thermal margin"; B is a discussed static trade-off; C (film-cooled injector ring) keeps engine risk REDUCED, and its Risk Card pop-up shows the label "FILM-COOLED THROAT" instead of the internal id. Risk Card pop-up only after commit. Each option title puts "Option A/B/C" on the first line and the rest of the title on a second full-width line, and the cost tag splits its "·" phrase onto separate lines.
  - **Step 7:** Got It (right answer position 2) + MORE FOR MY NOTES with the resonance concept (right answer position 4) and the state-machine concept (right answer position 3); all four explanations shown even on a first-try right pick. The resonance concept's irrelevant explanation uses the script's wording "Aesthetics don’t damp 42 Hz vibrations."
  - **Step 8:** Wrap, Code Laws #18 (Continuity in a Nozzle · Structural Truss & Beam Section) and #19 (Resonance + reused Build 3 Finite State Machine), each formula on its own line, with KAY holo pop-ups (`nozzle`, `trussbeam`, `resonance`, `fsm`).
- **Main Deck:** Leg 4 `BUILD 10 · Light the Fire` unlocks after Build 9 is done (jumpable in Demo Mode). **Demo Mode:** strip, SHOW ANSWER, PLUG THEM IN on `#/b10`.
- **Notes:** `b10_dad_brief`, `b10_gotit` (the script's 149-character Right Principle, kept word for word). **Audio:** 20 voice MP3s plus new SFX `bong`, `chime` and `roar` (existing `spark`, `alarm`, `hiss`, `relay` reused); SFX cues stay on screen for muted play and are stripped from TTS.
- **Layout and fixes (Dec 20 finish pass):**
  - Toys split across steps: Toy 10A on step 2; Toy 10B truss, beam and resonance on step 3; the Build 3 state-machine board on step 4.
  - Step 3: once the alarm sounds, the Toy 10B controls move above the story, so all four controls are visible without scrolling.
  - Step 2: the plume label appears once (readout panel only), and "Exit pressure ÷ ambient = …" stays on one line. Step 3: the beam-section drawing fits its box and its captions are not cut.
  - `b10.css` slider rule scoped to Build 10 screens (`[data-screen^="b10"] .b8-box input[type=range]`); the bare `.b8-box` rule had leaked into the Build 9 Tank Lab sliders.
  - R-01C closed status text lives in the card's `detail` only, so the risk pop-up shows it once.
- **Tests:** new `tests/m27_b10.spec.js` (87 checks); older version checks updated to 0.15.0; m13 now allows up to 150 characters for `b10_gotit` only (test-only change). All 27 suites pass: 1,748 PASS, 0 FAIL. Staging only, not published.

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

- v16.1 (staging, Dec 20, 2026, 11:55 PM ET): Gerry approved removing two on-screen lines that only described the illustration. Hermes step 1 no longer shows the SCENE line "Hab workbench. Houston’s manifest tablet glows with the mission patch: HERMES CARGO LANDER · 500 KG PAYLOAD CAP." Yo's Interlude step 1 no longer shows the caption "The rover bay hatch slides open. A gleaming foil-blanket fort fills the corner beside the rover wheel. A nine-year-old in an oversized navy-and-rust hoodie peeks out, holding a half-eaten ration bar." SCENE lines that carry facts the art cannot show stay: Hermes step 5 (Yo's secret 50-gram note), Build 9 step 1 (temperatures), the Build 5 digging scene (distances), Build 10 step 1 (200 meters from the hab), and Build 11 step 1 (bench test).

## v18.0 · Tue Dec 22, 2026 (ET)
- **Leg 5 Art Canon:** Replaced Builds 13–16 ship art with locked finless 2-stage MAV, 4-engine ARGO with compact windowed crew cone, and gleaming stainless ASTRA X Starship (2 aft + 2 forward flaps, breathing room between logo and forward-facing flag). Added 6 new panels: `b16_staging.jpg`, `b16_spin_recovery.jpg`, `b16_cone_sep.jpg`, `b16_starship_interior_reentry.jpg`, `b16_starship_interior_kay.jpg`, `b16_starship_reentry.jpg`.
- **Build 16 Starship Cabin Finale:** Added Avi's 457-day passenger line (198 sols on Mars + 259 days transit), panned-out Seat 3 KAY hologram buckled into a five-point harness, deadpan meta-joke, and KAY's unnamed final-boss closing line.
- **Toy 16C & Viewport Audit:** `TOP OF ATMOSPHERE`, radial gradient atmosphere with visible dip, closed elliptical captured orbit around Earth focus, escape flyby on `NOT ENOUGH PROPELLANT`, and 0-violation un-scrolled toy controls across all 433 screen×viewport combinations (`b16/6`, `b16/8`, `b13/2`, `b9/3` fixed).
- **Leg 3 Interlude (`#/hf/1..7` — "The Human Factor"):** Added 7-step interlude with 3 panels, Cockpit Crunch tunnel-vision toy, 4-slice Swiss Cheese stack, CRM ("Use all available resources"), Human Factors Risk Card (`R-HF`), Builds 3/5/7 `AVI'S NOTES` plants, and incremental TTS.
- **Leg 4 Interlude (`#/kh/1..7` — "KAY, Open the Hatch"):** Added 7-step interlude with 4 panels (including Yo's Manga gauge taped on bulkhead), Web Audio "Daisy Bell" homage, Black Box probe (non-determinism, hallucination, `10.1325000000 kPa` gross error, physical brass cross-check + soft reset), Automation & AI Risks Card (`R-AI`), Build 10 plant, and incremental TTS.
- **Main Deck Interlude Naming:** Standardized Legs 1–4 to `INTERLUDE · The Stowaway`, `INTERLUDE · The Fever`, `INTERLUDE · The Human Factor`, `INTERLUDE · KAY, Open the Hatch`.

## v18.1 · Tue Dec 22, 2026 (ET)
- **Canonical Avi Art Pass (7 panels):** Redrew `hf_opening.jpg`, `hf_nearmiss.jpg`, `hf_checklist.jpg` (blue challenge / green response card, `KAY ALL SYSTEMS NOMINAL`), `kh_lockout.jpg`, `kh_open_reset.jpg` (pressurized corridor), `b16_starship_interior_reentry.jpg` (seamless 2-seat crop), and `b16_starship_interior_kay.jpg` (Yo + Avi + KAY Seat 3).
- **Leg 3 Interlude (`hf`):** Flipping Post-it notes stack for Avi's logs (`hf/4`), animated Swiss Cheese hazard beam & blocked sparks (`hf/5`), un-scrolled checklist fit (`hf/6`), header renamed to `HUMAN FACTORS · AFFECTING DECISION-MAKING` (`hf/7`).
- **Leg 4 Interlude (`kh`):** `♪ PLAY DAISY BELL` / `■ STOP DAISY BELL` full looping *2001* HAL slowdown synthesis (`kh/2`); header renamed to `AUTOMATION & AI · SOURCES OF ERROR & UNCOMMANDED BEHAVIOR` (`kh/7`).
- **Demo Mode:** Added `hf` and `kh` full Demo Mode parity in `demo.js`, `hf.js`, and `kh.js`.
- **Build 16 & Leg 5 Recap:** Step 1 `COMMAND: STAGE SEPARATION`; Step 6 auto-running `TRANS-EARTH INSERTION BURN` + live manual days slider; Step 9 guided 5-beat re-entry sequence; Blue Marble panel restored on Step 10 Final Score and `#/recap/launch`; `b16_fin_4` updated to *"next level with the pandering to the user"* and re-rendered with `en-US-AndrewMultilingualNeural`.

## v18.2 · Tue Dec 22, 2026 (ET)
- **Leg 3 (`hf/5`):** Added varied multi-size Swiss Cheese holes across all 4 slices while preserving solid-cheese hazard blocking.
- **Leg 4 (`kh/7`):** Updated on-screen AI panel header to two explicit lines: `Automation and AI` / `Root causes of uncommanded behavior`.
- **Build 16 Step 6 (`b16/6`):** Fixed Mars-to-Earth transit with exact prograde CCW Keplerian Hohmann transfer (Newton-Raphson solver; ARGO departs Mars on Day 0 and intercepts Earth on Day 259).
- **Build 16 Steps 7–8 (`b16/7`, `b16/8`):** Guided flight-control command sequence for Crew Cone Separation, Aerobraking, LEO Rendezvous, and ASTRA X Docking.
- **Leg 5 Recap Finale (`#/recap/launch`):** Ordered ending as Got-It Notes & Quick Checks → **Launch Replay** → **Full-Screen Blue Marble Last Shot** with understated **SOLs-only** scoreboard.
