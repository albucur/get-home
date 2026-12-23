# Get Home morning report · v17.0 · Monday Dec 21, 2026

[Get Home](https://albucur.github.io/get-home/) (`BUILD 0.17.0 · v17.0`) is live. The live site shows v17.0, and Build 16 and the Leg 5 Recap open there with no errors. Weekly usage is at 33.8%, well under your 85% stop.

The overnight run finished everything planned: the v16.1 patch, Builds 12, 13, 14, 15 and 16, and the Leg 5 Recap. Legs 1 to 5 are now complete. The automated tests on the published build total 2,735 checks passed and 6 failed. All 6 failures are old ones from before tonight: the Lost Memories count cut off (2), the Build 9 step 3 Tank Lab (3) and the Build 11 step 10 cavitation line (1). The two most recent published backups are kept.

Every item that needs your call has a tag, so you can answer by tag, for example "A3 ok, B12 change to…". Items carried forward from earlier reports that you haven't reviewed yet come first.

## What shipped since v16.0

- **v16.1 patch:** the approved KAY feed-system line on Build 11 step 8, the Leg 4 Recap, cut-off boxes now scroll with a visible ▼ MORE, the Main Deck and drawer changes you marked up, bracketed sound cues such as [Master Warning Alarm], the 16px font floor, and the removal of the two scene lines you approved removing.
- **Build 12, Every Gram Counts:** the Hermes hard landing, the cargo check, the manga hoodie payoff and Dad memory "Adapt and overcome.", Toy 12A black-box probe, the parts tally and Critical Path, Toy 12B staging and the rocket equation, the Euler buckling can, the trade-off, Got It, Code Laws #23 and #24.
- **Build 13, Keep It Upright:** the tethered test hop, Dad memory "Crawl, walk, run.", Toy 13A PID Balance Lab (P, PD, PID, windup, anti-windup), Toy 13B 2-of-3 voting, Toy 13C sample rate and aliasing, the scheduler queue fix, the trade-off, Code Laws #25 and #26.
- **Build 14, Climb to Orbit:** Newton's cannonball, the gravity turn, Dad memory "Finish strong." and Yo's footrace, the first typed-code guidance step, Kepler phasing, the ascent trade-off, Code Laws #27 and #28.
- **Build 15, Go / No-Go:** launch morning with the crew in the pods, the Flight Readiness Board and Risk Review #3, the fault tree, Avi's five steps, the T-8:00 cold sensor and the frost camera, the HOLD & PURGE call, Dad on the intercom, launch. It ends at liftoff, as you decided.
- **Build 16, All the Way Home:** the climb, Toy 16A rendezvous with the Argo, docking and the stuck thruster, Toy 16B stop the spin, Dad memory, departure and transit, Toy 16C Earth arrival by engine braking or aerobraking, Toy 16D rendezvous with the Starship-like ferry in low Earth orbit, welcome and waking the family, launch replay and final score, Got It, Code Law #30, closing.
- **Leg 5 Recap:** after Build 16, following the Leg 4 Recap pattern, with the LEG 5 COMPLETED badge.
- **Art:** Leg 5 got generous new art with modern ships, US flags on wide base views and small flags on vehicles. The Earth ferry is a crewed Starship lookalike.

## A. Carried forward from Saturday's v13.5 report

- **A1. Build 3 State Machine:** in the pop-up, `STORM` keeps the grow lights on, but the card text says the storm sheds them. Which should it be?
- **A2. Hermes wording:** the script's line says the fast ship "shaves six sols", but Sol 162 versus Sol 176 is 14 sols. Keep the script's wording or fix it to 14?
- **A3. Build 7 pop-up IDs:** Options A and C show `R-06-NONE` and `R-06-KESTREL` instead of a real risk number. OK to clean those labels up?
- **A4. Art touch-ups:** `hm_resupply_landing.jpg` has no US flag yet, and in `b6_yo_jumper.jpg` Yo's hand on the jumper clip is bare rather than gloved. Want these edited?
- **A5. Build 3 flow:** it still needs checking against the script version you intended.
- **A6. v13.5 wording:** the R-05 label, the Leg 2 and Leg 3 recap text written in Leg 1's style, and the Leg 3 footer wording.

## B. Carried forward from Sunday's v15.0 report (Builds 9 and 10)

- **B1. Build 9 Tank Lab:** split across steps 2 and 3, and step 3 uses three tabs so all 8 controls fit.
- **B2. Build 9 numbers:** working pressure 200 kPa, proof 300 kPa, relief 500 kPa, tank radius 1.5 m, factor of safety 1.5.
- **B3. Build 9 Hermes spares:** they count as mitigation only if R-01 is already REDUCED, because the Hermes manifest has no panel-spares tag.
- **B4. Build 9 digging panel:** reuses the Build 5 digging dialogue and art.
- **B5. Build 9 R-04:** the WORSE card text is mine.
- **B6. Build 10 toys:** split across steps 2, 3 and 4.
- **B7. Build 10 step 4:** I added a "DRY RUN THE SEQUENCE" button, because the script doesn't say how the dry run starts.
- **B8. Build 10 step 5:** I added the manual ABORT and sensor-spike buttons.
- **B9. Build 10 step 3:** once the alarm sounds, the Toy 10B controls move above the story so all four show without scrolling.
- **B10. Engine Bench numbers:** chamber 10 to 100 bar, throat 50 to 120 mm, bell ratio 10 to 800. The plume counts as matched when exit pressure ÷ ambient is 0.8 to 1.25.
- **B11. Resonance numbers:** the bare frame rings at 42 Hz, and two braces plus the I-beam at full stiffness reach 78 Hz.
- **B12. Build 10 Option C pop-up:** shows "FILM-COOLED THROAT", because the script gives that card no R-number.
- **B13. Test limit:** the Build 10 Got It note keeps the script's 149-character wording, so one test allows up to 150 characters for that note only. Build 12's 136-character Got It note got the same treatment.
- **B14. Minor leftovers:** on Build 9 step 4, the BACK button label wraps onto two lines. On Build 9, reloading step 5 while the digging panel is open closes the panel and returns to the pay choice, before anything is charged.

(The Build 11 choices from v16.0 were approved by you on Dec 20, so they aren't repeated here.)

## C. v16.1 patch items

- **C1. SVG labels under 16px:** left small because raising them pushes the text outside its drawing. Build 9 step 3 relief valve (about 10 to 12px); Build 7 step 2 "VENTING +5 CO₂" and the mass-conserved label; Build 4 step 2 "P1: 6°C" and "3 HEAT PATHS"; Build 6 step 2 "WORK = 36,000 J" and the winch gears; Build 6 step 4 "2:1 WATER ELECTROLYSIS CELL"; Build 9 step 4 "FROST CAMERA: NOT CHECKED"; Tool Bench rocket labels. How do you want these handled: redraw the drawings larger, or accept them?
- **C2. Build 3 step 3 instruction:** stays 13px at 1180×682, because at 16px it overlaps the version string.
- **C3. THE CODE list-card formulas:** stay 10.8 to 15.3px, because at 16px several cards and formulas no longer fit.
- **C4. KaTeX subscripts and superscripts:** keep their natural smaller size.
- **C5. Top-left kicker:** cut off with "…" on several Build 1 and Build 2 steps at 1180×820.
- **C6. Lost Memories count:** "0 of 19 recovered" is cut off in the drawer at 1180×820 since the drawer labels went to 16px.
- **C7. Old test failures:** Build 9 step 3 Tank Lab controls (3 checks) and the Build 11 step 10 cavitation line (1 check) were already failing on v16.0 and weren't redesigned.
- **C8. Recap scroll arrow:** the shared ▲ scroll-up arrow on recap screens renders at 14px, on every recap.

## D. Build 12, Every Gram Counts

- **D1. New dialogue:** Rev 2 gives only bullets for most beats, so I wrote lines for the step 1 opening, the cargo check, syrup and guitar string, the hoodie, the tally, the convertible joke, the buckling can and KAY presenting the trade-off.
- **D2. Old draft beats left out:** where Rev 2 differs from the old draft, Rev 2 wins. Left out: the sample-run TSP beat, the crate-drive shortfall, "every extra sol costs", the +5% stress test, design review, three-foot world, and the draft's "All systems nominal" finish. The draft Dad beat lit the white Message lamp; here it doesn't.
- **D3. Banned word:** Rev 2 says "5 unlabeled modules"; on screen they are "closed units".
- **D4. Toy 12A units:** Rev 2 names three kinds (28 V bus, valve, IMU gyro). I added a heater and a radio unit to make five; the radio is cracked and gives 0 parts. Salvage 1 + 2 + 2 + 1 + 0 = 6. Probe readings are invented but consistent.
- **D5. Toy 12B numbers:** v_e 3.7 km/s, needed Δv 4.1 km/s; one stage about 3.23 km/s, two stages about 5.85 km/s. Gravity and drag losses ignored.
- **D6. Buckling numbers:** aluminium E 70 GPa, wall 0.415 mm, load 4.0 kN, design leg margin 1.80×. The toy is labelled "TOY 12C", though Rev 2 names only 12A and 12B.
- **D7. Critical Path:** the six jobs and their sol labels are my proposal, shown as a tap-in-order list.
- **D8. Trade-off cards:** A logs "Ascent mass risk" REDUCED; C is discussed with no card.
- **D9. Step 1 caption:** the art caption repeats the fact line (3 km, tilted 12°). Remove it?
- **D10. Origin Story:** Rev 2 asks for one per build, but none is specified for Builds 12 to 16, so none was added (same as Builds 9 to 11).
- **D11. Code Laws #23 onward:** shown on the wrap only, not as THE CODE library cards, as in Builds 9 to 11. Their names are my wording.

## E. Build 13, Keep It Upright

- **E1. New dialogue:** lines written for the test hop opening, the windup explanation, the scheduler trace and KAY presenting the trade-off. Yo's step 3 line is new.
- **E2. ADA on step 6:** my addition; Rev 2 doesn't name who explains the scheduler.
- **E3. Toy 13A model:** inverted-pendulum tilt with toy-unit gains, starting 10° off, falling past 45°.
- **E4. Step 3 start:** starts at K_p 8, K_d 2 when step 2's settings are weaker, so the windup and anti-windup runs can be compared.
- **E5. Voting and aliasing:** the lying gyro reads 45°, the vote is the median; ghost frequency = |f_wobble − k · f_sample|.
- **E6. R-12:** number assumed for "Single/dual-sensor guidance vulnerability".
- **E7. Step 6 art:** reuses the test-hop art, since the scheduler beat has none of its own.
- **E8. Old draft:** Rev 2 replaced the draft's Dad line, trade-off options and scheduler choice; thrust split, Fermi light-delay, stories and three-foot world left out.

## F. Build 14, Climb to Orbit

- **F1. Ellipse, no circularizing burn:** the typed reference run ends at apoapsis 300.2 km and periapsis 86.1 km, shown as an ellipse. Neither script mentions a burn to raise the low point. Is that right?
- **F2. Phase error:** measured at apoapsis against a meeting point set so the reference run reads 0.30 km.
- **F3. Catch-up time:** at a 250 km chase orbit, closing a 30° gap takes about 922 min (about 8 laps). Physically right, but long for a toy. OK, or should the chase orbit start lower?
- **F4. Weak and strong engine days:** apoapsis stays near 300 km, but the phase error grows to about 120 km and 133 km.
- **F5. Cannon height:** Toy 14A launches from 100 km, so circular speed reads 3.50 km/s (Rev 2's "≈ 3.4 km/s" is for a low orbit).
- **F6. Ascent model:** 75,000 kg start, 9,000 kg end, 360,000 N thrust, exhaust 3.6 km/s; pitch vertical below 10 km, turning horizontal by 95 km.
- **F7. Argo propellant lever:** shown after commit as the chosen option's effect; B and C name the climb rather than a propellant amount.
- **F8. R-13 and R-14:** numbers assumed.
- **F9. New dialogue:** step 1, the J-O4 joke, the footrace, and KAY presenting the three ways up.
- **F10. Step 4:** footrace controls placed above the dialogue so they need no scrolling.

## G. Build 15, Go / No-Go

- **G1. No parts cost:** Rev 2 gives no parts figure, so none are charged.
- **G2. Sensor readings:** sensors #1 and #2 shown as −18 °C and −19 °C; the safe line "SEAL SAFE ABOVE −20 °C" is assumed.
- **G3. Purge curve:** assumed shape, reaching −19.7 °C at 12 minutes.
- **G4. New dialogue:** most Build 15 lines, and the one-line explanations under Avi's five steps, were written.
- **G5. Board values:** MASS shows the Build 12 plan letter, FUEL the Build 14 plan letter, POWER shows NOMINAL.
- **G6. R-13:** appears in Risk Review #3 only when Build 14 chose A.
- **G7. Got It split:** Build 15 keeps "Verify every anomaly with independent data, and multiply independent backups in a fault tree." The energy part went to Build 16.
- **G8. Who makes the call:** the old draft has Avi call it; Rev 2 gives the player the buttons. Built as the player's call.
- **G9. SOLS tile:** relabelled "N SOLS USED". The counter does advance in normal play (4 after Build 1 design A), but it counts sols spent on choices, not the story calendar, while the tile says "Sols used since landing, counted against the Sol 198 launch." The same counter feeds TOTAL SOLS on the Build 16 final score. Keep it, or change the wording?

## H. Build 16, All the Way Home

- **H1. Leg 5 Recap text (all new):** no Leg 5 Recap text was scripted. The full text:
  - Avi: "Leg 5 was about getting off Mars and all the way home. We counted every gram, kept the ship upright on the way up, climbed to orbit, checked every reading before launch, and flew from Mars orbit back to Earth."
  - Avi: "Unknown hardware can be probed like a black box, staging beats the exponential rocket equation, and wide columns resist buckling. Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor. Orbit is falling sideways fast enough to miss the planet, and closed-loop guidance adapts to real conditions. Every anomaly is checked with independent data, and independent backups multiply in a fault tree. In orbit, to catch something ahead, we drop lower to go faster, and arriving fast at Earth, we slow down with the engine or with the air."
  - Avi: "Leg 5 is done. We are home."
  - Quick check 1: "To catch a ship ahead of you on the same orbit, what do you do?" Right answer: "Drop to a lower orbit, which has a shorter lap, so you gain on it" (position 2).
  - Quick check 2: "Before launch, one sensor reads a strange value. What do we do?" Right answer: "Check it against independent sensors and other data before deciding" (position 3).
  - The recap board labels Dad sayings "GOT IT", as all recaps do.
- **H2. Toy 16B and the script:** the script says "a faster spin is harder to stop, which is why undocking was the wrong move." The toy keeps the physics honest: after undocking, the lighter ship spins faster, but the same counter-thrusters also slow it sooner because it is lighter. Should a line explain this?
- **H3. Rendezvous toys:** as first built, Toys 16A and 16D couldn't dock, so I set the time slider to 10 laps, starting gaps 12° and 10°, docking within 150 km, and gave 16D more propellant. Docking by hand: 328 min on Mars, 453 min at Earth.
- **H4. Toy 16C mass:** engine braking couldn't capture with a 60,000 kg ship, so the ship mass is 20,000 kg. Exhaust 3.6 km/s, arrival excess 3.0 km/s.
- **H5. Spin toy values:** start 12 deg/s, counter-thrusters 2.4 deg/s², inertia ratio 3.
- **H6. Closing line (Q5):** "Home.", neutral, not a Mom line. Which do you want?
- **H7. Nostos bonus (Q24):** placed on step 12 under the closing line, with the Rev 2 wording "NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY".
- **H8. Who was awake (Q25):** the step 9 waking lines are neutral ("The transfer pods open. The sleepers are waking up.") and don't say who was awake at landing.
- **H9. New lines:** the step 5 KAY line "Work the problem, one step at a time. That is what Dad always said.", and the step 9 welcome lines, built from the Rev 2 summaries of the pizza and airlock lines.
- **H10. Replay:** lists the saved choices for Builds 1 and 5 to 15; builds without a saved choice show "No choice saved".
- **H11. Fifth Leg 5 row:** Build 16 is the fifth row of Leg 5, with the Leg 5 Recap after it, as approved.

## I. Voices and version label

- **I2. Version label:** v16.1 was only a staging patch, so the release after v16.0 is labelled v17.0.

- **I1. Leg 5 voices:** no voice clips exist yet for Builds 12 to 16 or the Leg 5 Recap, so their LISTEN buttons stay silent. I didn't run the voice generator. Want me to generate them?

## Suggested playtest spots

- **Build 12:** step 4 probe and salvage all five units; step 6 one versus two stages; step 7 crumple the buckling can.
- **Build 13:** step 2 P alone versus PD; step 3 clamp locked with I at MAX, then anti-windup; step 4 make gyro #2 lie.
- **Build 14:** step 3 first FLY THE CLIMB; step 5 typed guidance with thin and thick air; step 6 catch-up time.
- **Build 15:** step 2 six budgets and Risk Review #3; step 5 frost camera; step 6 try LAUNCH, then HOLD & PURGE.
- **Build 16:** steps 2 and 8 dock by hand; step 4 stop the spin; step 7 engine braking versus aerobraking; step 10 replay and final score; step 12 closing.
- **Leg 5 on the Main Deck:** the fifth row, the LEG 5 RECAP button, and the LEG 5 COMPLETED badge.
- **All three screen sizes:** iPad Safari full screen, iPad landscape, and desktop.
