# Build 14 · Climb to Orbit (Leg 5) · result

Written Mon Dec 21, 2026, about 4:40 AM ET. Staging only, not published. Build 15 not started. Version string left as is (BUILD 0.16.0 · v16.0).

## Commits on staging (pushed, origin/staging = 7c9eb17)
- bff9281 Build 13 step 3: move the Toy 13A instruction line above the controls so it is not cut off at 1180×820.
- f7657e6 Build 14 WIP: data file and two art panels.
- 2013700 Build 14: screens 1 to 9, toys, typed-code guidance step, deck unlock, Demo Mode, notes, art.
- 357de33 Build 14: fix step 3 crash on first FLY THE CLIMB; step 4 footrace controls moved to top of panel; step 5 verdict fits its box.
- 85666f6 Build 14: m32 test suite (157 checks).
- cfdd3be m13: note-length exemption for b14_gotit (Rev 2 Right Principle, as done for b10 and b12).
- 7c9eb17 Build 14: changelog and STATUS.

## What was built, step by step (#/b14/1..9)
1. **Earth relay.** "Nostos Base, this is Earth. We read you." Cue [radio carrier tone]. KAY: Mars out from behind the Sun, the ride home's orbit slipped. New Avi line. Art b14_orbit_argo.jpg (two modern white ships above Mars, small US flags). Parts −2 on entry, once.
2. **Newton's cannonball, Toy 14A.** Sideways launch speed 0 to 5.5 km/s, FIRE THE CANNON. Slow shots fall to the ground, circular speed circles Mars, faster shots make ellipses, escape speed leaves. Readout SPEED · CIRCULAR · ESCAPE. The cannon is 100 km up, so circular speed there is 3.50 km/s; the script's "≈ 3.4 km/s" is the low-orbit sideways speed. J-O4: Yo compares orbit with Odysseus and the twelve axe heads. NEXT needs one fall and one orbit.
3. **Gravity turn, Toy 14B.** Tip-over height 2 to 40 km, tip angle 0° to 85°, FLY THE CLIMB. Straight up: sideways 0.00 km/s. Tip at 10 km, 60°: sideways 1.61 km/s, peak 120 km. NEXT needs a straight-up flight and a gravity turn. **Bug fixed (357de33):** the first FLY THE CLIMB press crashed ("Cannot read properties of null (reading 'crashed')") because the flight result was only computed after a flight; Demo PLUG THEM IN hid it.
4. **[DAD MEMORY] "Finish strong."** Never lights the white Message lamp. Card "DAD'S SAYING SAVED · FINISH STRONG", filed to Avi's notes (b14_dad_finish). Yo: "The smaller circle is faster?!" **Yo's footrace:** lane buttons for runner 1 and runner 2, RUN ONE LAP. Inside lane 398 m, 79.6 s; outside lane 421 m, 84.2 s; inside finishes 4.6 s sooner. Below: orbits around Mars, low orbit 300 km (3.41 km/s, lap 113.4 min) vs high orbit 1,000 km (3.12 km/s, lap 147.2 min). **Layout:** the footrace controls now sit at the top of the right panel, above the dialogue, so they are reachable without scrolling at all three viewports; art and text sizes unchanged. The dialogue continues below, behind ▼ MORE.
5. **First typed-code step.** Editor (textarea) with starter code and blanks ___, RUN GUIDANCE, RESET CODE, LOAD OPEN-LOOP PLAN, flight day buttons (calm, thin air, thick air, weak engine, strong engine), command help line. Left: ascent trajectory, Mars with the resulting orbit, APOAPSIS and PERIAPSIS labels, result box: apoapsis (high point), periapsis (low point), phase error at apoapsis, max-Q and max G, verdict. Typed reference code on a calm day: apoapsis 300.2 km, periapsis 86.1 km ("skims the upper air"), phase error 0.30 km (under 0.8 km), max-Q 0.14 kPa, max G 1.78 g, verdict "✓ ELLIPSE · APOAPSIS NEAR 300 KM · PHASE UNDER 0.8 KM". Thin air: 300.2 km, phase 0.29 km. Thick air: 300.2 km, phase 0.31 km. Open-loop timed plan (while time < 544) on a calm day: apoapsis 327.8 km, misses. Running with blanks asks to fill them. NEXT needs an on-target run.
6. **Kepler phasing, Toy 14D.** Chase plan: SPEED UP TOWARD IT or DROP TO A LOWER ORBIT (150 to 280 km), RUN THE ORBITS. Mars with chaser and ride home, gap chart, lap times. Lower orbit 250 km: chaser lap 112.3 min, ride home lap 113.4 min, catches up in 922.2 min, then rises. Gemini 4 (1965) and 480 sols lines. NEXT needs both chases.
7. **Trade-off A/B/C.** A aggressive low-drag gravity turn: saves ~45 m/s, R-13 "Tight ascent pitch margin" OPEN, reviewed at Go/No-Go. B lofted high-clearance ascent: no tracked card. C two-burn Hohmann phasing ascent: R-14 "Orbit insertion and phasing risk" REDUCED. Risk pop-up on commit for A and C. After commit the screen shows "THE ASCENT CHOICE SETS THE ARGO PROPELLANT LEVER FOR LEO" with the option's effect; the choice is saved as gh.b14.ascent. Art b14_ascent_liftoff.jpg (modern rocket, base, US flag).
8. **Got It + More notes.** Rev 2 Right Principle; More notes: gravity turn, closed vs open loop. Right answers at positions 2, 3, 4. All explanations shown.
9. **Wrap.** Code Laws #27 Orbit & the Gravity Turn and #28 Kepler Phasing & Closed-Loop Guidance; bridge "Next: Build 15, Go / No-Go. Launch morning is close." Marks gh.b14 done.

**Deck / Demo:** BUILD 14 unlocks after Build 13 (jumpable in Demo Mode); footer "BUILD 13 COMPLETE · BUILD 14 NEXT", then "BUILD 14 COMPLETE · BUILD 15 NEXT". Build 15 stays locked. Demo Mode includes b14; PLUG THEM IN unlocks gated steps; SHOW ANSWER marks the Right Principle.

## Hand play-through without Demo (steps 1 to 9, 1180×820)
Demo strip absent. Step 2: 0.8 km/s falls, 3.5 km/s circles. Step 3: straight up, then tip at 10 km, 60°; NEXT opened. Step 4: RUN ONE LAP. Step 5: typed the reference guidance by keyboard, RUN: apoapsis 300.2 km, periapsis 86.1 km, phase error 0.30 km. Step 6: both chases. Step 7: option C, R-14 pop-up closed. Step 8: Right Principle. Step 9 reached, gh.b14 done. Every NEXT opened only after the required actions. No page errors. Screenshots hand_s1..hand_s9, hand_s7_popup.

## Suites at 1180×820 (m1 to m32): 2,286 PASS, 6 FAIL
m32 Build 14: 157 PASS, 0 FAIL. m31 Build 13: 113 PASS, 0 FAIL. m30 Build 12: 128 PASS, 0 FAIL.
The 6 failures are the known pre-existing ones: m13 and m15 drawer subtitles (Lost Memories count, 1 each), m26 Build 9 step 3 Tank Lab (3), m28 Build 11 step 10 (1).
m13 had gained a second failure because the Build 14 Got It note (the Rev 2 Right Principle, over 130 characters) broke the note-length check; fixed by exempting b14_gotit as was done for b10_gotit and b12_gotit (cfdd3be).
m32 test corrections (tests only, game unchanged): step 2 fires at 3.5 km/s, the circular speed at the cannon's 100 km height; parts check no longer passes through Build 13; step 5 comparisons ignore spacing; step 7 lever check reads the line shown after commit.

## Viewports
All 9 steps at 1180×820, 1180×682 and 1611×962: no page scroll, no page errors. Right panels that overflow scroll inside themselves with ▼ MORE visible. Step 4 lane buttons reachable without scrolling at all three.
Font sizes: a text-size scan of all 9 steps at the three viewports found nothing under 16px, apart from a few SVG labels measured at 15.9px (rounding).
Screenshots: /workspace/get-home/overnight-dec21/b14-shots/ (b14_<step>_<viewport>.png, unsolved state without Demo; deck_<viewport>.png in Demo Mode; hand_*.png; m32/*.png including viewport shots after Demo plug).

## Differences from the old draft docs/scripts/build13-script.md (game's Build 14; Rev 2 wins)
1. Draft beat 1 lights the white Message lamp when contact returns. Rev 2 does not ask for it; no lamp is lit (the Dad memory also never lights it).
2. Draft beat 8 Dad beat: white Message lamp, "Dad says", "After every mission: what went right, what went wrong, how do we get better?", card "DEBRIEF". Replaced by Rev 2 [DAD MEMORY] "Finish strong.", no lamp.
3. Draft beats 9 to 14 trade-off: steep / shallow / big reserve, with risk cards "Gravity loss", "Longer exposure", "Heavier". Replaced by Rev 2 A aggressive low-drag gravity turn (R-13 OPEN), B lofted high-clearance ascent, C two-burn Hohmann phasing ascent (R-14 REDUCED).
4. Draft beat 19 Got It right answer "An orbit is falling toward the ground and always missing it." Replaced by the Rev 2 Right Principle, which adds closed-loop guidance.
5. Draft beat 5 says "Avi types" the guidance. Rev 2 says the player types it ("first typed-code peak"); the player types.
6. Draft beat 20 three-foot world (ball thrown sideways; runners on the inside lane). Rev 2 has Yohan's footrace, outside lane vs inside lane, "the smaller circle is faster?!"; built as the footrace with the orbit comparison.
7. Draft beats 2 (amber Master Caution), 15 (landing legs), 17 (stories: Gemini 4 chase, engine that had to work, seven minutes of terror) and 18 ("All systems nominal" finish) are not in Rev 2 Build 14 and were left out. Gemini 4 survives as the step 6 line.
8. Added from Rev 2, not in the draft: J-O4 twelve axe heads, Musk Step 5 Automate LAST, result apoapsis 300.2 km and phase error under 0.8 km, Argo propellant lever, parts −2, Code Laws #27 and #28, More notes.
9. Draft bridge names Build 14 as Go / No-Go (old numbering). The game's bridge reads "Next: Build 15, Go / No-Go. Launch morning is close."

## Assumptions and decisions for Gerry
1. **Ellipse with periapsis 86.1 km, no circularizing burn.** Neither the draft nor Rev 2 mentions a circularization or insertion burn, so none was added. The result is shown as the ellipse it is: apoapsis 300.2 km, periapsis 86.1 km in the readout, labelled ELLIPSE, never circular. The low point skims the upper air.
2. **Phase error reference.** Phase error is the along-track distance at apoapsis between the flown ship and a planned meeting point on the 300 km ride-home orbit. The meeting point is set so the reference run reads 0.30 km (offset 0.01°).
3. **922 min catch-up time.** At a 250 km chase orbit the lap is only 1.1 min shorter than the 113.4 min ride-home lap, so closing a 30° gap takes about 922 min (about 8 laps). Physically right, but long for a toy; a lower chase orbit catches up sooner.
4. **Weak and strong engine days.** The closed-loop code still ends near apoapsis 300 km (301.8 and 302.0 km) but the periapsis moves (54.0 and 109.1 km) and the phase error grows to about 120 km and 133 km, so those runs miss the phase target. The closed loop controls apoapsis, not phase.
5. **Dialogue written for gaps:** step 1 Avi line; step 2 J-O4 lines (the joke read as lining up a shot); step 4 footrace lines; step 7 KAY presenting the three ways up.
6. **Cannon height:** Toy 14A launches from 100 km, so its circular speed reads 3.50 km/s. Rev 2's "≈ 3.4 km/s" is the sideways speed for a low orbit.
7. **Ascent model:** 2D climb with thin Mars air and drag; vehicle tuned (75,000 kg start, 9,000 kg end, 360,000 N, exhaust 3.6 km/s); pitch schedule vertical below 10 km, then turning to horizontal by 95 km. Guidance reads the typed WHILE/IF/ELSE blocks.
8. **Argo propellant lever (design note):** the Rev 2 line "The ascent choice sets the Argo propellant lever for LEO" is a design note. The screen shows it after commit with the chosen option's effect (A: MORE PROPELLANT LEFT; B: LOFTED CLIMB; C: TWO-BURN PHASING) and saves the choice for later. B and C labels name the climb rather than a propellant amount. Nothing added.
9. **Risk card numbers** R-13 and R-14 assumed; Rev 2 gives titles and states only.
10. **Code Laws #27 and #28** names and formulas are my wording, on the wrap only.
11. **Step 4 order:** footrace controls placed above the dialogue so they need no scrolling.
12. **Parts:** −2 charged once on entering step 1.

## Script holes
- Rev 2 gives no dialogue for the J-O4 joke, Yo's footrace or KAY presenting the trade-off; lines were written (assumption 5).
- Rev 2 does not say what happens to the 86.1 km low point (no burn mentioned); treated as the ellipse (assumption 1).
- Rev 2 does not give the R-13 / R-14 numbers or the Code Law names.
- Rev 2 gives no target numbers for the weak and strong engine days.

## Art
- New: assets/art/launch/b14_ascent_liftoff.jpg and b14_orbit_argo.jpg, 1280×720, modern ships, US flags. Toy drawings are SVG.

## Voice
No Build 14 voice clips exist (make_voices.mjs not run). LISTEN buttons point to b14_*.mp3 names and stay silent until generated.

## Backups
Remote backup branches: backup/main-550a327 and backup/main-d9dade9 (2, both published-release backups, left alone). No new backups were made.

## Suggested playtest spots
- Step 3: first FLY THE CLIMB, straight up then a gravity turn.
- Step 4: footrace controls at the top; dialogue below ▼ MORE.
- Step 5: type the guidance, try LOAD OPEN-LOOP PLAN, try thin and thick air, weak and strong engine.
- Step 6: 922 min catch-up at 250 km; lower the chase orbit.
- Step 7: commit each option; lever line and committed status are below ▼ MORE at 1180×820.
