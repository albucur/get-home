# Build 15 · Go / No-Go (Leg 5) · result

Written Mon Dec 21, 2026, about 5:10 AM ET. Staging only, not published. Build 16 not started. Version string left as is (BUILD 0.16.0 · v16.0).

## Commits on staging (pushed, origin/staging = 86125af)
- 1908570 Build 15 Go/No-Go: data, screens, toys and art (ends at launch).
- 84967ce Build 15: wire into index.html, Main Deck, Demo Mode and notes.
- b6954f2 Build 14: raise 16px SVG labels on steps 5 and 6 to 17 so they render at least 16px at 1180×682.
- f7c146b Build 15: m33 test suite (184 checks).
- 86125af Build 15: changelog and STATUS.

## Scope
Gerry split the old Build 15. Build 15 ends at the launch. Build 16 ("All the Way Home", approved draft overnight-dec21/build16-script.md) starts at beat 20, "the ascent climbs toward Mars orbit", and holds the rendezvous with Argo, the spin, transit, LEO insertion, the Earth rendezvous, the welcome, the replay and the final score. None of that is in Build 15. The Leg 5 fifth row and the Leg 5 Recap are not added.

## What was built, step by step (#/b15/1..9)
1. **Launch morning, Sol 198.** KAY: Mom, Dad and the Surgeon are back in their transfer pods and will sleep through the climb. Yo: "I'm not sleeping! I'm in my flight seat, strapped in and ready." KAY: before anyone says go, we check every budget, every risk. Cue [cabin hum]. Art b15_cabin_pods.jpg (three sleepers in pods, Yo in his flight seat, small US flag). No parts charged.
2. **Flight Readiness Board.** Six tappable budget tiles: SOLS (shows the sol reached), PARTS (parts left), MASS (Build 12 plan letter), POWER (NOMINAL), FUEL (Build 14 plan letter), RISK LOG (card count). Detail box for the tapped budget. RISK REVIEW #3 panel on the board; OPEN RISK REVIEW #3 on the right unlocks after all six budgets are read and lists the Risk cards from the Risk Log. If Build 14 chose A (aggressive low-drag gravity turn), R-13 "Tight ascent pitch margin" is shown OPEN with "Reviewed at Go/No-Go", and the count includes it. NEXT needs all six budgets and the review.
3. **Fault tree.** Top event "COLD SEAL MISSED BY EVERY SENSOR", AND gate, SENSOR A FAILS and SENSOR B (BACKUP). Sliders SENSOR A FAILS and SENSOR B FAILS, 1 to 20 in 100 (start 5). ONE SENSOR ONLY / ADD BACKUP SENSOR B. Formula on its own line: P(BOTH FAIL) = P(A FAILS) × P(B FAILS). Backup at 5 in 100: = 0.05 × 0.05 = 0.0025, "BOTH FAIL ABOUT 25 TIMES IN 10,000". One sensor: = 0.05, "MISSED ABOUT 5 TIMES IN 100". NEXT needs both modes tried.
4. **The five steps, run by Avi, unprompted.** Five tappable rows: 1 MAKE THE REQUIREMENTS LESS WRONG (ownerless pre-chill hold), 2 DELETE THE PART OR PROCESS (leftover ground-calibration heater plug), 3 SIMPLIFY OR OPTIMIZE (purge sequence), 4 ACCELERATE CYCLE TIME (test timing), 5 AUTOMATE (closed-loop guidance). Detail on the right. "IN THIS ORDER · AUTOMATE LAST". NEXT needs all five read.
5. **Anomaly at T-8:00.** Cue [Master Caution]. Sensor #3 reads −42 °C, TOO COLD. CHECK SENSOR #1 (−18 °C) and CHECK SENSOR #2 (−19 °C), both NORMAL; then LOOK AT FROST CAMERA, which shows the frost plug on Valve #3, REAL. NEXT needs the camera.
6. **The call.** Buttons HOLD & PURGE / LAUNCH / SCRUB. LAUNCH and SCRUB explain why they are wrong and keep NEXT locked. HOLD & PURGE shows RUN 12 MINUTE PURGE, which animates the 12 minutes. Chart: seal temperature against purge time, dashed "SEAL SAFE ABOVE −20 °C" line; readouts CALL, PURGE TIME (12 OF 12 MIN), SEAL TEMPERATURE (−42.0 °C to −19.7 °C), "FROST PLUG CLEARED · COUNT RESUMES". NEXT needs the purge complete.
7. **Noted, and Dad on the intercom.** KAY: "On landing day, the Flight Director wrote "Noted" on an old message, and it played back as if it were live. Do not write "noted", Avi." DAD · INTERCOM: "Are those… methane turbopumps I hear…?" AVI: "Don't worry, Dad. We worked the problem." DAD · INTERCOM: "That's my kid. Go fly it home." YO: "HOO-YAH!" Cue [intercom click]. Cabin art again. Dad is awake on the intercom here, not a memory beat; the white Message lamp stays dark.
8. **Got It + More notes.** Right Principle: "Verify every anomaly with independent data, and multiply independent backups in a fault tree." (position 3). One More note, CONCEPT · FAULT TREES (right answer at position 2). All explanations shown. Filed to Avi's notes as b15_gotit.
9. **Launch.** Art b15_liftoff.jpg (modern white rocket, large US flag, habitat domes). KAY: "All checks done. The frost plug is cleared. Go for launch." AVI: "Go." Cues [engine roar] [liftoff]. Checklist of the build. Code Law #29 Fault Trees: P(both fail) = P(A fails) × P(B fails); 0.05 × 0.05 = 0.0025. Bridge "Next: Build 16, All the Way Home. The climb to orbit begins." Marks gh.b15 done; MAIN DECK returns to the deck.

**Deck / Demo:** BUILD 15 unlocks after Build 14 (jumpable in Demo Mode); footer "BUILD 14 COMPLETE · BUILD 15 NEXT", then "BUILD 15 COMPLETE · BUILD 16 NEXT". Demo Mode includes b15; PLUG THEM IN unlocks gated steps; SHOW ANSWER marks the Right Principle.

## Deck check (item 1)
With the full Leg 5 progress setup from m32, at 1180×820, 1180×682 and 1611×962, no page scroll, no errors:
- Build 13 done, Build 14 not: Build 15 locked; footer "BUILD 13 COMPLETE · BUILD 14 NEXT".
- Build 14 done: Build 15 open and marked NEXT, links to #/b15/1; footer "BUILD 14 COMPLETE · BUILD 15 NEXT".
- Build 15 done: Build 15 marked DONE; footer "BUILD 15 COMPLETE · BUILD 16 NEXT".
- Demo Mode with nothing done: Build 15 jumpable.
Screenshots deck_b15open_<viewport>.png and deck_b15done_<viewport>.png.

## Hand play-through without Demo (steps 1 to 9, 1180×820)
Demo strip absent. Step 2: six budgets, review opened, R-13 shown. Step 3: one sensor, then backup. Step 4: five steps. Step 5: sensors #1 and #2, camera. Step 6: LAUNCH and SCRUB tried (both explained, NEXT stayed locked), then HOLD & PURGE and the 12 minute purge. Step 7: Message lamp dark. Step 8: a wrong answer, then the Right Principle; b15_gotit filed. Step 9 reached, gh.b15 done, MAIN DECK returned to the deck. Every NEXT opened only after the required actions. No page errors. Screenshots hand_*.png.

## Suites at 1180×820 (m1 to m33): 2,470 PASS, 6 FAIL
m33 Build 15: 184 PASS, 0 FAIL. m32 Build 14: 157 PASS, 0 FAIL. m31 Build 13: 113 PASS, 0 FAIL. m30 Build 12: 128 PASS, 0 FAIL.
The 6 failures are the known pre-existing ones: m13 and m15 drawer subtitles (Lost Memories count, 1 each), m26 Build 9 step 3 Tank Lab (3), m28 Build 11 step 10 (1).
m33 test corrections (tests only, game unchanged): three checks compared SVG text without spaces or used a minus sign where the readout uses a hyphen, and one expected a lowercase "we".

## Viewports and font floor
All 9 steps at 1180×820, 1180×682 and 1611×962: no page scroll, no page errors (m33 checks fit and the 16px floor at all three).
Font heads-up: the Build 14 and Build 15 stylesheets carry small font-size values (11 to 15px) copied from earlier builds. A rendered-size scan of Build 14 and Build 15 steps at 1180×682 (and the other two viewports) showed that those CSS values do not reach visible text: HTML text renders at 16px or more. But Build 14 steps 5 and 6 had SVG labels set to 16px that the drawing scales down to 15.88px at 1180×682. Fixed by raising them to 17 (b6954f2). Build 15 SVG text that rendered at 15.9px was raised earlier. After the fix, nothing visible on Build 14 or Build 15 renders under 16px at any of the three viewports.
Screenshots: /workspace/get-home/overnight-dec21/b15-shots/ (b15_<step>_<viewport>.png, unsolved state without Demo, all 9 steps at the three viewports; deck_*.png; hand_*.png; m33/*.png including solved viewport shots).

## Got It split
Rev 2 Got It for the old Build 15: "Verify every anomaly with independent data, multiply independent backups in a fault tree, and manage energy cleanly all the way into orbit." Build 15 keeps the first two parts: "Verify every anomaly with independent data, and multiply independent backups in a fault tree." The energy part ("manage energy cleanly all the way into orbit") belongs to Build 16, per PLAN.md "Build 16 decision". Of the old Build 15 More notes, "fault trees" is in Build 15; "aerobraking vs engine braking" is left for Build 16.

## Differences from the old draft docs/scripts/build14-script.md (game's Build 15; Rev 2 wins)
1. Draft beats 2 and 3 resolve the clue trail and the override reveal (the old clearance replayed as live) before launch. Rev 2 does not replay that story here; only KAY's "The Flight Director wrote 'Noted'… Do not write 'noted', Avi." recalls it. Built as KAY's line on step 7.
2. Draft beat 4 Got It notes about where data comes from. Rev 2 Got It is about anomalies, fault trees and energy (split, above).
3. Draft beat 5 "Trust the machine, or check it yourself?" Avi: "Check it." Kept in spirit: step 5 Avi checks sensor #3 against sensors #1 and #2 and the frost camera.
4. Draft beat 6 board lists power, propellant, mass, risk, sols. Rev 2 lists Sols, Parts, Mass, Power, Fuel, Risk Log; the Rev 2 six are used, plus Risk Review #3.
5. Draft beat 8 Dad beat: white Message lamp, "Don't quit, even when it's really hard.", card "NEVER RING THE BELL". Not in Rev 2 Build 15; left out. Rev 2 has Dad awake on the intercom instead (step 7), no lamp.
6. Draft beats 9 to 14 trade-off A/B/C (go now / wait and fix / partial fix) with commit and Risk Log. Rev 2 gives the call as HOLD & PURGE / LAUNCH / SCRUB with a 12 minute hold; built as Rev 2.
7. Draft beat 15 Challenger stories and final parent reminders; beat 17 "All systems nominal." Not in Rev 2 Build 15; left out.
8. Draft beat 18 Got It about message provenance. Replaced by the split Rev 2 Got It.
9. Draft beat 19 three-foot world (forwarded message, pilot in the cockpit). Not in Rev 2; left out.
10. Draft beat 1 opens with the cold sensor on launch morning. Rev 2 opens with the crew in the pods and the board; the anomaly comes at T-8:00 after the five steps. Rev 2 order used.
11. Added from Rev 2, not in the draft: transfer pods and Yo's flight seat, Risk Review #3, 0.05 × 0.05 = 0.0025, the five Musk steps unprompted, sensor #3 at −42 °C, frost plug on Valve #3, 12 minute warm-gas purge, Dad's intercom lines and Yo's "HOO-YAH!", Code Law #29.

## Assumptions and decisions for Gerry
1. **No parts cost.** Rev 2 gives no parts figure for Build 15, so no parts are charged.
2. **Sensor #1 and #2 readings.** Rev 2 says Avi checks them and finds them normal; it gives no values. Shown as −18 °C and −19 °C.
3. **Safe seal temperature.** The chart line "SEAL SAFE ABOVE −20 °C" is assumed; Rev 2 gives −42 °C and the 12 minutes only.
4. **Purge curve.** Seal temperature follows −42 + 24 × (1 − e^(−t/4.5)), reaching −19.7 °C at 12 minutes, just above the −20 °C line. Shape assumed.
5. **New dialogue.** Rev 2 gives beats, not lines, for most of Build 15. Lines marked NEW LINE in b15-data.js were written: step 1 (three lines), step 2 (KAY "Everything we chose adds up here. Look at the margins." reused from the draft; Avi line new), step 3 (KAY lines, the second reused from the draft), step 4 (KAY), step 5 (KAY and Avi), step 6 (KAY and the three call explanations), step 9 (KAY and Avi "Go."). Rev 2 lines kept as written: KAY's "noted" line and the Dad, Avi and Yo intercom lines.
6. **Five Musk step descriptions.** The one-line explanation under each step is written for the build.
7. **Board values.** MASS shows the Build 12 plan letter and FUEL the Build 14 plan letter, since those builds set the mass and propellant plans. POWER shows NOMINAL.
8. **R-13.** Shown in Risk Review #3 only when Build 14 chose A, as the Build 14 result said ("reviewed at Go/No-Go"). If R-13 is already in the Risk Log it is not added twice.
9. **Code Law #29** name "Fault Trees" and formula wording are mine; shown on the launch step.
10. **Launch step** shows liftoff only, not the climb, which opens Build 16.
11. **Got It position.** Placed after the intercom beat and before the launch, following the template order (Got It before the wrap/launch step).

## Script holes
- Rev 2 gives no dialogue for the cabin opening, the board, the five steps, the anomaly lines or the launch itself; lines were written (assumption 5).
- Rev 2 says the launch replay shows Avi's choices across all 15 builds; that replay is after launch and belongs to Build 16. Not built.
- Rev 2 gives no readings for sensors #1 and #2 and no safe seal temperature (assumptions 2 and 3).
- The old draft has Avi call it ("The call. UI: Avi calls it"); Rev 2 says "He chooses HOLD & PURGE" but gives the player the buttons. Built as the player's call, as the buttons imply.

## Art
- New: assets/art/launch/b15_cabin_pods.jpg and b15_liftoff.jpg, 1280×720, modern ship, US flags. Toy drawings are SVG.

## Voice
No Build 15 voice clips exist (make_voices.mjs not run). LISTEN buttons point to b15_*.mp3 names and stay silent until generated.

## Backups
Remote backup branches: backup/main-550a327 and backup/main-d9dade9 (2, both published-release backups, left alone). No new backups were made.

## Suggested playtest spots
- Step 2: tap all six budgets, open Risk Review #3; with Build 14 choice A, check R-13.
- Step 3: move both sliders; compare one sensor with the backup.
- Step 5: camera stays locked until both sensors are checked.
- Step 6: try LAUNCH and SCRUB, then HOLD & PURGE and the purge.
- Step 7: Dad on the intercom; Message lamp stays dark.
