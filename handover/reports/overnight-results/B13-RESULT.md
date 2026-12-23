# Build 13 · Keep It Upright (Leg 5) · result

Written Mon Dec 21, 2026, about 3:50 AM ET. Staging only, not published. Build 14 not started. Version string left as is (BUILD 0.16.0 · v16.0).

## Commits on staging (pushed, origin/staging = 02e4e3c)
- 0c6e8eb Build 13 skeleton: data, screens, toys, deck unlock, demo, notes, test-hop art.
- 9cd1cea Build 13: fix PID control sign and clamp hold, layout fixes on steps 5, 6 and 9, SVG text sizes.
- c0718bd Build 12 step 6: y-axis label uses a slash so the division reads clearly (was a division sign that looked like a plus).
- 008b841 Build 13 Toy 13A: readout shows END TILT; STILL WOBBLING only for swings above 3 degrees.
- 58c42c5 Build 13: m31 suite.
- 02e4e3c Build 13: changelog and STATUS.

## What was built, step by step (#/b13/1..9)
1. **20 m tethered test hop.** New art b13_test_hop.jpg (modern white test vehicle hovering on its tether, habitat domes, large US flag, small US flag on the vehicle). Cues [engine roar] [alarm chirp]. Fact line "TETHERED TEST HOP · 20 M CEILING". Draft line adapted: "A rocket is a pencil balanced on a jet. Watch the test hop: it climbs to twenty meters on its tether, wobbles, and tips." New Avi and KAY lines; KAY's feedback definition from the draft. Parts budget −3 on entry, once.
2. **[DAD MEMORY] "Crawl, walk, run."** Never lights the white Message lamp. Card "DAD'S SAYING SAVED · CRAWL, WALK, RUN", filed to Avi's notes (b13_dad_crawl). Draft KAY lines on P, D and I. **Toy 13A PID Balance Lab · P → PD**: K_p 0 to 10, K_d 0 to 5, RUN THE HOP, rocket drawing, tilt trace, readout. NEXT locked until one P run and one PD run. P at 6 alone keeps wobbling (STILL WOBBLING ±4.9°); PD at 6 / 2 ends at 0.0°.
3. **Integral and windup.** Yo: "The Integral knob goes all the way up! Let's see what MAX does!" Toy 13A continues: K_i 0 to 5 (MAX = 5), STEADY LEAN, CLAMP LOCKED (0 TO 3 S), ANTI-WINDUP. PID formula on its own line, definition of e below. With the lean on, PID trims it to 0.0°. Clamp locked with I at MAX: on release the stored integral throws the rocket past upright and it falls; KAY's windup line (with the draft's "If the sum grows too big, it overshoots. That's windup.") appears. Anti-windup recovers: END TILT −1.0°. NEXT needs a PID run with I, the windup, and the anti-windup run.
4. **Toy 13B 2-of-3 voting.** Three gyro dials; TRUE TILT −10° to 10°; MAKE A GYRO LIE (NONE, GYRO #1, #2, #3). Gyro #2 lies at 45.0° while #1 and #3 read 0.2° (or near the true tilt when tilted). Readouts: TRUST GYRO #2 ALONE (✗ STEERS ON A LIE) and 2-OF-3 VOTE (MIDDLE VALUE) (✓ OUTVOTES ONE LYING SENSOR). Draft lines "On the test hop, one sensor disagrees with the other two." and "Three sensors vote…"
5. **Toy 13C sample rate and aliasing.** WOBBLE FREQUENCY 0.5 to 4 Hz, SAMPLE RATE 1 to 20 Hz; true wobble, sampled points and ghost trace. "ghost frequency = |f_wobble − k · f_sample|" on its own line, with the rule below. At 2 Hz wobble and 3 Hz sampling the ghost is 1.0 Hz. Draft line "A sensor reports in steps…"
6. **J-MOM3 reminder and scheduler fix.** MOM RECORDING: "Reminder: dentist appointment, and don't forget Yo's haircut!" Cue [reminder chime]. Draft Avi line "That reminder played at the wrong time. Again." New KAY line: COMM_RELAY_SLOT_09 jammed behind the landing-impact freeze, thawed seventeen minutes later at 14:19, dumped the 14:02 clearance with Mom's reminders. ADA line (assumption). Queue board with the four entries. FLUSH & RESET QUEUE → "✓ QUEUE FLUSHED & RESET · MYSTERY RESOLVED MECHANICALLY · SCHEDULER PATCH: 0 PARTS".
7. **Trade-off, two Rev 2 options.** A · Wire the 3rd gyro: −1 board, R-12 "Single/dual-sensor guidance vulnerability" OPEN → REDUCED. B · Keep the 2-sensor manual cross-check: card stays OPEN. Risk pop-up on commit shows R-12.
8. **Got It + More notes.** Rev 2 Right Principle "Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor."; the three draft distractors reused with KAY's replies. MORE FOR MY NOTES (2 CONCEPTS): PID roles, voting. All four explanations shown even on a first-try right answer. Right answers at positions 3, 2, 4.
9. **Wrap.** Summary line, Code Law #25 PID Feedback Control and #26 2-of-3 Voting & Sample Rate, bridge "Next: Build 14, Climb to Orbit. The ride home is waiting in orbit." Marks gh.b13 done.

**Deck / Demo:** Leg 5 silo: BUILD 13 unlocks after Build 12 (jumpable in Demo Mode), NEXT then DONE; footer "BUILD 12 COMPLETE · BUILD 13 NEXT", then "BUILD 13 COMPLETE · BUILD 14 NEXT". Builds 14 and 15 stay locked. Demo Mode includes b13; PLUG THEM IN unlocks every gated step; SHOW ANSWER marks the Right Principle.

## Build 12 notes checked
1. **Step 6 axis label, real, fixed (c0718bd).** The label was "Δv ÷ v_e", and the ÷ glyph rendered looking like a plus. It now reads "Δv / v_e". Screenshot: b13-shots/b12_step6_axis_fixed.png.
2. **Step 4 unit names, not real.** In a fresh unsolved state (no Demo plug) all five closed units show "?" over "UNIT 1" to "UNIT 5"; names appear only after identification. The earlier screenshot was taken after PLUG THEM IN. No change. Screenshot: b13-shots/b12_step4_unsolved.png. m31 checks this.
3. **Step 1 art, noted, not changed.** The caption on the art and the fact line under it both say the lander is 3 km away and tilted 12°.

## Hand play-through without Demo (steps 1 to 9)
Budget set to 20 parts: step 1 entry → 17 (−3), re-entering step 1 stays 17, scheduler flush stays 17 (0 parts). Option A → 16 (−1 board), R-12 REDUCED. Option B → 17, R-12 OPEN. Steps 2 to 6 and 8 solved by hand; every NEXT gate opened only after the required actions. Step 4: #2 at 45.0°, vote 0.2° (4.1° at true tilt 4°). Step 5: alias at 3 Hz. No page errors. Build 13 marked done on the wrap.

## Suites at 1180×820 (m1 to m31): 2,129 PASS, 6 FAIL
m31 Build 13: 113 PASS, 0 FAIL. m30 Build 12: 128 PASS, 0 FAIL (unchanged; Build 13 stays locked before Build 12 is done). The 6 failures are the known pre-existing ones: m13 and m15 Lost Memories count (1 each), m26 Build 9 step 3 Tank Lab (3), m28 Build 11 step 10 (1).

## Viewports
All 9 steps plus the deck at 1180×820, 1180×682 and 1611×962: no page scroll, no page errors. Right panels that overflow scroll inside themselves with ▼ MORE (steps 2, 3, 6). Step 6 queue board stays visible on the short and wide viewports.
Font sizes: a text-size scan of all 9 steps at the three viewports found nothing under 16px.
Screenshots: /workspace/get-home/overnight-dec21/b13-shots/ (b13_<step>_<viewport>.png, unsolved state without Demo plug; deck_<viewport>.png in Demo Mode; play_*.png Toy 13A runs; hand_*.png hand play-through; m31/*.png).

## Differences from the old draft docs/scripts/build12-script.md (Rev 2 wins)
1. Draft beat 8 Dad beat: white Message lamp with "Dad says", words "The last part counts the most. Don't coast.", card "FINISH STRONG". Replaced by Rev 2 [DAD MEMORY] "Crawl, walk, run." (P → PD → PID), no lamp.
2. Draft beats 9 to 14 trade-off: aggressive / gentle / extra sensors. Replaced by Rev 2's two options: wire the 3rd gyro (−1 board, R-12 OPEN → REDUCED) or keep the 2-sensor manual cross-check (OPEN).
3. Draft beat 15 scheduler: "fix it, or leave it" choice. Replaced by Rev 2's scheduler fix: the queue jam, the thaw at 14:19, FLUSH & RESET QUEUE, mystery resolved mechanically, 0 parts.
4. Draft beat 18 Got It right answer "Measure, compare, correct, and measure again." Replaced by the Rev 2 Right Principle.
5. Draft beat 1 puts the gyro disagreement in the opening line; moved to step 4 where Rev 2 places the voting beat.
6. Left out because Rev 2 Build 13 does not list them: thrust split vectors (beat 6), Fermi light-delay (beat 7), stories (beat 16), "All systems nominal" finish (beat 17), three-foot-world (beat 19). The tilted-engine idea survives only as the Got It distractor "A tilted engine pushes partly sideways."

## Assumptions and departures (for Gerry)
1. **Dialogue written for gaps:** step 1 Avi and KAY lines; step 3 KAY windup explanation and Avi anti-windup line; step 6 KAY scheduler line, ADA line, Avi "So the mystery was a stuck queue, not a ghost. Flush it and reset."; step 7 KAY presenting the choice. Yo's line on step 3 is new, since Rev 2 only says Yo maxes I.
2. **ADA on step 6** is my addition (her backup clock from the Build 9 clue); Rev 2 does not name a speaker.
3. **Toy 13A model:** inverted-pendulum tilt, tilt acceleration = 4 · tilt − control + lean; starts 10° off; steady lean adds 6; the clamp holds the rocket at 10° and blocks the engine until 3 s while the integral keeps adding (unless anti-windup); integral capped ±60; control limited ±80; falls past 45°; 12 s runs. The gains are toy units, not physical units.
4. **Step 3 start settings:** step 3 starts at K_p 8, K_d 2 when the step 2 settings are weaker, so the windup and anti-windup runs can be compared.
5. **Toy 13A readout:** END TILT, with STILL WOBBLING ±x° only when the swing over the last 2 s is above 3°.
6. **Voting:** honest gyros read the true tilt ±0.1°; the lying gyro reads 45°; the vote is the median.
7. **Aliasing:** ghost at |f − k · f_sample|; alias when the sample rate is below twice the wobble frequency.
8. **Parts:** −3 charged once on entering step 1; option A subtracts 1 board once.
9. **Risk card R-12** number assumed for "Single/dual-sensor guidance vulnerability"; Rev 2 gives the title only.
10. **Code Laws #25 and #26** appear on the wrap only, not as THE CODE library cards (as in Builds 9 to 12). Names and formulas are my wording.
11. **Origin Story:** none specified for Build 13, so none added (as in Builds 9 to 12).
12. Step 6 reuses the test-hop art (scheduler beat has no art of its own).

## Script holes
- Rev 2 gives no dialogue for the test hop opening, the windup explanation, the scheduler trace or the trade-off; lines were written (item 1 above).
- Rev 2 does not say who speaks the scheduler explanation.
- Rev 2 does not give the R-12 number or the Code Law names.
- No Origin Story is specified for Build 13.
- Draft open question 14 (does fixing the scheduler keep the ending's lines?) is settled by Rev 2: the mystery is resolved mechanically by the flush.

## Art
- New: assets/art/launch/b13_test_hop.jpg, generated once at 16:9 and resized to 1280×720, not cropped. Toy drawings are SVG.

## Voice
No Build 13 voice clips exist (make_voices.mjs not run). LISTEN buttons point to b13_*.mp3 names and stay silent until generated.

## Backups
Remote backup branches: backup/main-550a327 and backup/main-d9dade9 (2, both published-release backups, left alone). No new backups were made.

## Suggested playtest spots
- Step 2: P alone wobbles, PD settles; D slider is below ▼ MORE at 1180×682.
- Step 3: clamp locked + I at MAX falls; anti-windup reads END TILT −1.0°.
- Step 4: make gyro #2 lie, tilt the rocket.
- Step 6: queue board at 1180×682; last Avi line behind ▼ MORE at 1180×820.
- Step 7: both options and the R-12 pop-up.
