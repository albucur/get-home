# Build 16 · All the Way Home (Leg 5) · result

Written Mon Dec 21, 2026 (ET). Published Mon Dec 21, 2026 (ET) as v17.0 (BUILD 0.17.0 · v17.0). Published commit 090702b; published record 3c08547 on staging and main.

## Commits
- 2b6cae8 Build 16 (WIP, stage 1 partial): data, screens, toys, art.
- 67de566 Build 16 (WIP, stage 1): rendezvous dockable, reset fix, step 3 rerender, spin art fix, Earth toy readouts; Build 15 SOLS tile relabelled.
- a14037c Build 16 stage 1: docking verified in 16A/16D, replay choices fixed, step 9 waking the family, rendezvous labels.
- ff5ccf8 Build 16 stage 2: fifth Leg 5 deck row, Demo Mode, notes.
- 5ba3b87 Build 16: step 7 TOP OF THE AIR label moved clear of the path; Demo plug on steps 2 and 8 sets a real docked rendezvous state.
- c9a7bda Build 16: hand play-through without Demo passes all 12 steps (replay row styles committed).
- c90135a Build 16: m34 test suite (209 checks); b16-data comment wording.
- 6db270f Leg 5 Recap (#/recap/launch) after Build 16, Leg 4 Recap pattern; m35 suite; m33/m34 deck checks updated.
- b7c5d78 Build 16 and Leg 5 Recap: changelog and STATUS.
- 090702b v17.0: version string BUILD 0.17.0 · v17.0 and suite version checks (publish).
- 3c08547 STATUS: v17.0 published record.

Pushed to origin/staging: c90135a (Build 16), 6db270f (Leg 5 Recap), b7c5d78 (changelog and STATUS).

## Scope
Build 16 picks up after the Build 15 launch: climb, rendezvous with the Argo, docking and the stuck thruster, stopping the spin, Dad beat, departure and transit, Earth arrival, LEO rendezvous with the ferry, welcome, waking the family, launch replay and final score, Got It and More notes, Code Law #30, closing, Nostos bonus. Then the Leg 5 Recap.

## What was built, step by step (#/b16/1..12)
1. **Up first, then sideways.** Climb art (b16_climb.jpg). KAY "Up first, then sideways. We're falling toward Mars and missing it." Avi "Orbit." Cue [engine roar]. Shows whether Build 12 staged the stack.
2. **The Argo is ahead + Toy 16A.** Picks SPEED UP TOWARD IT / DROP LOWER. Toy 16A: orbit height slider, BURN: LOWER / RAISE THE ORBIT, RESET, time slider (up to 10 laps), DOCK WHEN MATCHED; readouts for heights, relative speed, gap and propellant. Docks by hand at 328 min.
3. **Docking + the stuck thruster.** Docked art, [docking clunk], "Docked. Everyone across to the Argo." CONTINUE shows the spin: [thruster firing] [Master Warning Alarm], "We're spinning." "Undocking is the obvious fix. Check before you take it."
4. **Toy 16B stop the spin.** UNDOCK, FIRE OTHER THRUSTERS, RESET; spin rate and angle readouts. After the spin stops, the Gemini 8 line.
5. **Dad beat.** "Stay calm. Break it into steps. Do the next one." Card saved (b16_dad_calm). White Message lamp stays dark. New KAY line: "Work the problem, one step at a time. That is what Dad always said."
6. **Leaving Mars + transit.** Departure art, [engine burn], time slider runs the months forward and counts the days (259 days, Hohmann).
7. **Earth arrival + Toy 16C.** Two ways to slow down; ENGINE BRAKING / AEROBRAKING, burn or dip depth (75 to 120 km), FLY THE ARRIVAL, raise the low point after aerobraking; readouts speed after slowing, lowest height, resulting orbit, propellant left, peak heating. Trade-off logged.
8. **Low Earth orbit + Toy 16D.** Starship-like ferry art. Same rendezvous toy around Earth. Docks by hand at 453 min.
9. **Welcome + waking the family.** Pizza and airlock lines, then CONTINUE shows the pods waking (new art b16_pods_waking.jpg, [pods open]).
10. **Launch replay + final score.** Avi's choices for Builds 1, 5 to 15 with option names; FINAL SCORE: TOTAL SOLS, PARTS LEFT, RISK LOG SUMMARY, GOT IT NOTES ARCHIVE.
11. **Got It + 2 More notes** (rendezvous; aerobraking vs engine braking, carrying the energy part of the old Build 15 Got It). Right answers at positions 2, 3 and 4.
12. **Code Law #30 Kinetic Energy and Heat**, closing "Home.", "NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY", bridge "Next: the Leg 5 Recap."

## Fixes in this round
- Step 7: "TOP OF THE AIR" label moved below Earth with a short pointer line, clear of the arrival path (checked in screenshots at all three viewports).
- Demo Mode steps 2 and 8: PLUG THEM IN used to mark the toy docked while the ships were far apart. It now sets a real docked rendezvous state (same orbit, two burns, ships together). m34 checks it.
- m34 docking helper started the time slider at 0 min, where RAISE cancels LOWER at once; it now starts at 1 min. Test-only bug.

## Hand play-through without Demo (1180×820)
Deck → Build 16 → all 12 steps by hand: Toy 16A docks at 328 min, spin stopped with the other thrusters, transit run, aerobraking logged, Toy 16D docks at 453 min, waking beat, replay and score, Got It, Code Law. Back on the deck Build 16 shows DONE. No page errors.

## Leg 5 Recap (#/recap/launch)
- Follows the Leg 4 Recap pattern: data in data/deck.js (chapters[launch].recap), same recap screen (assets/js/kit/notes.js), LEG 5 RECAP button in the Leg 5 footer once Builds 12 to 16 are done (jumpable in Demo Mode), LEG 5 COMPLETED badge after the recap, link on the Notes board.
- Leg 5 is marked done only after the recap, like Legs 3 and 4. The Leg 5 Dad sayings are pinned on the board with the Got It notes.
- Nine pins show on the board.
- Suite m35: 56 PASS, 0 FAIL.
- Browser checks at 1180×820, 1180×682 and 1611×962: no page scroll, no page errors, quick checks scrambled (right answers at positions 2 and 3), no banned words.
- **Needs Gerry's review: all Leg 5 Recap text is new** (assumption), written in the Leg 4 style from the Leg 5 Got It notes. No Leg 5 Recap text was scripted.
  - "Leg 5 was about getting off Mars and all the way home. We counted every gram, kept the ship upright on the way up, climbed to orbit, checked every reading before launch, and flew from Mars orbit back to Earth."
  - "Leg 5 is done. We are home."
  - Quick check 1: "To catch a ship ahead of you on the same orbit, what do you do?" Right: "Drop to a lower orbit, which has a shorter lap, so you gain on it".
  - Quick check 2: "Before launch, one sensor reads a strange value. What do we do?" Right: "Check it against independent sensors and other data before deciding".
- The recap board labels Dad sayings "GOT IT" (existing note rendering shared by all recaps, not changed).

### Full new Leg 5 Recap text (needs Gerry's review)
Avi's recap:
1. Leg 5 was about getting off Mars and all the way home. We counted every gram, kept the ship upright on the way up, climbed to orbit, checked every reading before launch, and flew from Mars orbit back to Earth.
2. Unknown hardware can be probed like a black box, staging beats the exponential rocket equation, and wide columns resist buckling. Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor. Orbit is falling sideways fast enough to miss the planet, and closed-loop guidance adapts to real conditions. Every anomaly is checked with independent data, and independent backups multiply in a fault tree. In orbit, to catch something ahead, we drop lower to go faster, and arriving fast at Earth, we slow down with the engine or with the air.
3. Leg 5 is done. We are home.

Quick check 1: To catch a ship ahead of you on the same orbit, what do you do?
- Speed up toward it
- Drop to a lower orbit, which has a shorter lap, so you gain on it (right, position 2)
- Wait for it to slow down
- Fire sideways to slide over to it
- Why: Drop to a lower orbit, which has a shorter lap, so you gain on it. Then raise back to match its orbit as you arrive.

Quick check 2: Before launch, one sensor reads a strange value. What do we do?
- Trust it and scrub the launch
- Ignore it, because one sensor is often wrong
- Check it against independent sensors and other data before deciding (right, position 3)
- Ask the crew to vote on it
- Why: Check it against independent sensors and other data before deciding. That is how Avi found the real frost plug on Valve #3.

## Build 15 SOLS tile
- The tile reads the saved budget counter gh.budget.time ("SOLS ELAPSED", starts at 1). It now reads "N SOL USED" / "N SOLS USED".
- **The counter does advance in normal play.** Fresh start: gh.budget empty, tile "1 SOL USED". After committing Build 1 design A (3 sols): gh.budget {time: 4}, and the Build 15 board shows "4 SOLS USED". Later builds add more: hint costs, Build 3 callbacks, Build 9 and Build 10 time costs.
- The earlier "1 SOL USED" in test screenshots came from the test setup, which seeded time 150. GH.state() rejects any saved time above 100 and resets it to 1.
- Caveat for Gerry: the counter counts sols spent on choices, not the story calendar. The tile text says "Sols used since landing, counted against the Sol 198 launch.", so a player may expect a number near 197. The game does not store the story sol as a running counter (sol numbers appear only as fixed labels such as SOL 186, SOL 198), so no calendar value was put in. Same counter feeds TOTAL SOLS on the Build 16 final score.

## Logged decisions and assumptions
1. **Step 9, waking the family** (draft beat 19, approved): new art of the pods with the sleepers waking. New neutral lines: KAY "The transfer pods open. The sleepers are waking up." and KAY "Look out the window. That is Earth." Cue [pods open]. They do not say or imply who was awake at landing (Q25 open).
2. **Closing line** "Home." Neutral, not a Mom line (Q5 open). New line.
3. **Nostos bonus placement** (Q24 open): on step 12, under the closing line and above the bridge to the Leg 5 Recap. Wording "NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY" matches Rev 2 and is kept.
4. **Toy 16B tension, for Gerry.** The physics is kept honest: after undocking the lighter ship spins faster (same stuck-thruster torque, less inertia), and the same counter-thrusters also slow it sooner because it is lighter. The script says "The spin rate matters: a faster spin is harder to stop, which is why undocking was the wrong move." With a fixed counter-torque, a faster spin does take longer to stop; but undocking also makes the ship lighter, which makes the same counter-torque more effective. Undocking was still wrong in the story because the spin got faster and used up the reentry thruster propellant margin. The toy shows the faster spin after undocking and the stop with the other thrusters; it does not claim undocking makes stopping slower. Please decide whether any line should explain this.
5. **Toy 16C mass:** ship mass 20,000 kg (assumption), so engine braking can capture with the assumed propellant reserve. Exhaust speed 3.6 km/s, arrival excess speed 3.0 km/s, reserves by Build 14 climb A 5,200 / B 4,400 / C 4,700 kg (assumptions).
6. **SOLS relabel:** see the SOLS section above.
7. **Rendezvous toys:** docking allowed within 150 km once back on the target orbit; starting gaps 12° (Mars) and 10° (Earth); time slider up to 10 laps; propellant 600 kg (Mars) and 800 kg (Earth). All assumptions to make the toys flyable.
8. **Spin toy:** start 12 deg/s, 0.6 deg/s² docked, inertia ratio 3, counter-thrusters 2.4 deg/s² (assumptions).
9. **Step 5 new KAY line** and **step 9 welcome lines** built from the Rev 2 digest summaries (pizza and airlock lines are summaries, not full script).
10. **Replay** lists Builds 1, 5 to 15 (builds with a saved choice); builds without a saved choice show "No choice saved".
11. **Dad beat** does not light the white Message lamp (approved).
12. **Art:** 9 new images in assets/art/launch (climb, docking with Argo, spin, departure, Earth aerobraking, Starship-like ferry in LEO, docked with ferry, blue marble, pods waking), modern ships, small US flags, Starship lookalike ferry.

## Voice
No Build 16 voice clips exist (make_voices.mjs not run). LISTEN buttons point to b16_*.mp3 names and stay silent until generated.

## Backups
After publishing: backup/main-550a327 (v15.0) and backup/main-f529b85 (v16.0, the previous live). backup/main-d9dade9 (v13.5) removed so only the 2 newest remain.

## Suites at 1180×820
- Before the recap, m1 to m34: 2,679 PASS, 6 FAIL. m34 Build 16: 209 PASS, 0 FAIL.
- After the recap, m1 to m35: 2,735 PASS, 6 FAIL. m34: 209 PASS, 0 FAIL. m35 Leg 5 Recap: 56 PASS, 0 FAIL. m33: 184 PASS, 0 FAIL.
- The 6 failures are the known pre-existing ones: m13 and m15 drawer subtitles (1 each), m26 Build 9 step 3 Tank Lab (3), m28 Build 11 step 10 (1).

## Screenshots
b16-shots/: hand_*.png (hand play-through), vp_*.png (all 12 steps at 1180×820, 1180×682, 1611×962, from m34), m34/, m35/ and recap/ (Leg 5 Recap and deck at the three viewports).

## Needs Gerry's review
- The full new Leg 5 Recap text (above).
- Toy 16B tension with the script's "a faster spin is harder to stop" (assumption 4).
- SOLS tile counts sols spent on choices, not the story calendar (SOLS section).
- New lines: step 5 KAY line, step 9 welcome lines and waking lines, closing "Home.".
- Nostos bonus placement on step 12 (Q24 open); closing Mom line (Q5 open); who was awake at landing (Q25 open).
- Toy assumptions: 20,000 kg ship mass in Toy 16C, docking within 150 km, spin rates.
- The shared scroll-up arrow ▲ renders at 14px on recap screens (pre-existing, same on Leg 4 Recap).
- No Build 16 voice clips yet.

## Publish
- Clean clone of staging at 090702b before publishing: m1 to m35, 2,735 PASS, 6 FAIL (the known pre-existing failures).
- Published copy identical to live (index.html, b16.js, deck.js hashes match): m1 to m35, 2,735 PASS, 6 FAIL, same known failures.
- Live site serves BUILD 0.17.0 · v17.0; Build 16 and the Leg 5 Recap open with no page errors.
- Version label v17.0 chosen because v16.1 was an unpublished staging patch.
