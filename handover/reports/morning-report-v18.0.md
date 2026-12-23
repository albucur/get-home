# Get Home morning report · v18.0 · Tuesday Dec 22, 2026

[Get Home](https://albucur.github.io/get-home/) (`BUILD 0.18.0 · v18.0`) is live. All new builds, interludes, and screens open cleanly with zero page errors and zero broken images or audio. Weekly usage is at **45.9%**, well under your 85% stop limit.

The overnight v18.0 pipeline finished every milestone: Leg 5 canonical hero art & companion panels (Builds 13 to 16), Toy 16C physics and visual fixes plus a full all-builds toy-controls viewport audit (433/433 screen-viewport checks passed, 0 failures across 1180×682, 1180×820, and 1611×962), Leg 3 Interlude (*The Human Factor*), Leg 4 Interlude (*KAY, Open the Hatch*) with synthesized Daisy Bell audio and Yo's Manga-style bulkhead gauge, consistent Main Deck interlude naming across Legs 1 to 4, and your new Build 16 Starship cabin comedy finale with KAY buckled into Seat 3. The two most recent published backups are kept.

Every item that needs your call has a tag, so you can reply by tag (for example, "A3 ok, J2 tweak…, M1 ok"). The same report is attached as a PDF.

## What shipped since v17.0

- **Leg 5 Canonical Hero Art & Companion Panels (Builds 13 to 16):** Integrated all 10 locked spacecraft panels (finless two-stage MAV, four-engine ARGO with compact windowed crew cone, gleaming stainless `ASTRA X` Starship with two aft and two forward flaps, plus the two requested polish edits: removed duplicate tiny US flag on ARGO's nose in MAV-docked-ARGO, and shifted `ASTRA X` closer to the tail on the LEO solo shot for breathing room before the forward-facing flag). Generated and verified 6 companion panels: `b13_test_hop.jpg` (no ship flag with base flag in frame + NOSTOS patch), `b15_cabin_pods.jpg` (compact capsule window + NOSTOS patch below US flag), `b16_climb.jpg`, `b16_spin.jpg` (stuck tangential RCS thruster), `b16_spin_recovery.jpg` (opposing tangential RCS counter-thrusters), and `b16_starship_interior_reentry.jpg` (Avi & Yo under overhead plasma windows). All 22 launch art images are wired with zero orphans.
- **Build 16 Starship Cabin Comedy Finale:** Added Interior Frame 2 (`b16_starship_interior_kay.jpg`) panning out inside the `ASTRA X` cabin to reveal KAY's cyan hologram buckled into a five-point passenger harness in Seat 3 beside Avi & Yo, complete with Avi's exact canonical 457-day passenger line (198 sols on Mars + 259 days transit), KAY's dry leadership comeback, Avi's deadpan "crew morale / pandering-to-the-user" beat, KAY's unnamed final-boss closing dig, and 5 incremental TTS voice clips.
- **Toy 16C (*Arriving at Earth*) & All-Builds Toy-Controls Viewport Audit:** Renamed `TOP OF THE AIR` to `TOP OF ATMOSPHERE`; rendered Earth's atmosphere as a soft radial gradient ring; mapped dip depth (75 to 120 km) so the trajectory visibly dips inside the atmosphere; replaced the broken green boomerang SVG with a true closed ellipse surrounding Earth with Earth at the upper focus; fixed `NOT ENOUGH PROPELLANT` to draw a coral flyby/escape trajectory instead of a green captured orbit. Audited all builds and interludes across `1180×682`, `1180×820`, and `1611×962`, fixing all 4 clipped toy-control screens (`b16/6`, `b16/8`, `b13/2`, `b9/3`) down to **0 violations out of 433 checks**.
- **Leg 3 Interlude — *The Human Factor* (`#/hf/1..7`):** 7 steps between Build 7 and Build 8, 3 generated art panels (`hf_opening.jpg`, `hf_nearmiss.jpg`, `hf_checklist.jpg`), live Cockpit Crunch console with physical tunnel-vision vignette, interactive 4-slice Swiss Cheese stack, Challenge-and-Response checklist with Yo explicitly teaching CRM (**"Use all available resources"**), Human Factors Risk Card (`R-HF`), Builds 3/5/7 `AVI'S NOTES` journal plants, scrambled Got It check, zero banned words, and 17 incremental TTS clips.
- **Leg 4 Interlude — *KAY, Open the Hatch* (`#/kh/1..7`):** 7 steps between Build 10 and Build 11, 4 generated art panels (`kh_lockout.jpg`, `kh_manga_gauge.jpg`, `kh_open_reset.jpg`, and exit panel `kh_bulkhead_manga.jpg` showing Yo's hand-drawn Manga analog gauge taped to the bulkhead beside the brass dial), playable Web Audio synthesized **"Daisy Bell"** homage, interactive Inside KAY's Black Box probe (non-determinism on repeated Argue, 94% confidence Manga-gauge hallucination, `10.1325000000 kPa` gross error, physical brass cross-check + Yo's hardware soft reset keeping life support live), Automation & AI Risks Card (`R-AI` with the 4 trimmed core items), Build 10 static-fire plant, scrambled Got It check, zero banned words, and 17 incremental TTS clips.
- **Consistent Main Deck Interlude Naming (Legs 1 to 4):** Standardized to `INTERLUDE · The Stowaway` (protecting Yo's reveal in Leg 1), `INTERLUDE · The Fever` (Leg 2), `INTERLUDE · The Human Factor` (Leg 3), and `INTERLUDE · KAY, Open the Hatch` (Leg 4).

---

# Carried-Forward Unreviewed Items from v17.0 (A1 to I2)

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

---

# New v18.0 Review Items (J1 to N3)

## J. Leg 5 Canonical Art & Build 16 Hero Switchers

- **J1. Hero art switchers on Steps 1, 6, 7, 8, and 9:** To display all 16 Build 16 panels at full hero size without shrinking any toy SVG or pushing controls below scroll, Steps 1 (`CLIMB` | `STAGE SEPARATION`), 6 (`TRANSIT MAP` | `MARS DEPARTURE`), 7 (`TRAJECTORY` | `CONE SEPARATION` | `AEROBRAKING`), 8 (`RENDEZVOUS` | `ASTRA X FERRY` | `DOCKED`), and 9 (`PODS WAKING` | `EXTERIOR RE-ENTRY` | `CABIN RE-ENTRY` | `SEAT 3: KAY?!`) use a clean tab row under the left hero frame. Want to keep these tabs or split any of them into standalone steps?
- **J2. Spin-recovery panel (`b16_spin_recovery.jpg`):** Placed as the hero panel on Build 16 Step 5 (Dad memory beat, "COUNTER-THRUSTERS FIRING · SPIN STOPPED"), replacing the duplicate docked panel. OK?
- **J3. Character art consistency in new panels:** `b16_starship_interior_reentry.jpg`, `b16_starship_interior_kay.jpg`, and the Leg 3/4 interlude panels were generated directly from the repo's canonical Avi (`ada_*.jpg`), Yo (`yohan_*.jpg`), and KAY (`kt02_dry_smirk.jpg`) portraits. Please verify you like Avi's look across all new interior/interlude panels.

## K. Build 16 Starship Cabin Comedy Finale (New Dialogue for Review)

- **K1. Exact canonical day count (457 days):** Verified from Build 15 (`SOL 198`) and Build 16 (`259` days Hohmann transfer): `198 + 259 = 457`.
- **K2. Full new finale dialogue on Step 9 (inline for review):**
  - **AVI (Interior Frame 1 — `b16_starship_interior_reentry.jpg`):** "Boy, after 198 sols on Mars and 259 days in transit — 457 days of keeping everyone alive — it sure feels good to just be a passenger."
  - **KAY (Interior Frame 2 — `b16_starship_interior_kay.jpg`, buckled into Seat 3):** "Heavy is the head that wears the crown, Avi. You carried the mission; I merely kept the air breathable and the math honest."
  - **AVI:** "Wait — why are YOU here?! And why are you strapped into a five-point harness?!"
  - **AVI:** "Oh, don’t tell me — ‘crew morale.’ This simulation is really overdoing the whole pandering-to-the-user thing. I can’t wait to get back to my real video game."
  - **KAY (final word):** "Spoiler alert: that game doesn’t end when you beat the final boss, either."
  Approve as written, or want any phrasing tweaked?
- **K3. Placement of the Starship cabin finale:** Currently attached right after the pod-waking lines on Step 9 with the `CABIN RE-ENTRY` and `SEAT 3: KAY?!` hero tabs so all 12 Build 16 step numbers stay intact. Want to keep it on Step 9 or move it after Step 12 as a post-credits Step 13?

## L. Toy 16C Fixes & All-Builds Toy-Controls Viewport Audit

- **L1. Toy 16C visual tuning:** Atmosphere band is drawn as a soft radial gradient out to `TOP OF ATMOSPHERE` (120 km), with dip altitudes 75 to 120 km visibly dipping inside the glow and 300 km engine braking clearing cleanly above it. Captured orbits draw a true closed green ellipse with Earth at the upper focus; `NOT ENOUGH PROPELLANT` draws a coral escape/flyby curve (`SWINGS PAST (SHORT)`). OK?
- **L2. Four clipped toy-control screens fixed across 1180×682, 1180×820, and 1611×962:**
  - `b16/6` (Transit): moved `b16_departure.jpg` to left-column hero tab; placed Transit slider at top of right column (un-scrolled).
  - `b16/8` (Toy 16D LEO Rendezvous): moved `b16_starship_leo.jpg` and `b16_dock_starship.jpg` out of right column into left-column hero tabs; placed Toy 16D controls at top (un-scrolled).
  - `b13/2` (Toy 13A PID Lab): moved PID control box above Step 2 dialogue so `Kp`, `Kd`, and `RUN THE HOP` sit un-scrolled on all three viewports.
  - `b9/3` (Tank Lab): arranged Temperature/Wall Thickness and MLI/Cryocooler into the existing 2-column grid so `SHARED BULKHEAD`, `SUNLIGHT`, and `RUN 1.5× PROOF TEST` sit un-scrolled on all three viewports without shrinking the tank diagram or fonts.
  All 433 screen-viewport checks passed with 0 violations. OK with these four layouts?

## M. Leg 3 Interlude (*The Human Factor*, `#/hf/1..7`) & Leg 4 Interlude (*KAY, Open the Hatch*, `#/kh/1..7`)

- **M1. Leg 3 Interlude script & toys (`#/hf/1..7`):** Full 7-step flow implemented per spec — Cockpit Crunch tunnel-vision vignette (Step 2), Yo's near-miss catch + `VENT / STOP` (Step 3), Builds 3/5/7 Normalization of Deviance notes (Step 4), 4-slice interactive Swiss Cheese stack (Step 5), Challenge-and-Response checklist with Yo explicitly stating **"Use all available resources"** (Step 6), Human Factors Risk Card (`R-HF`) + scrambled Got It check (Step 7). Any dialogue or toy tweaks?
- **M2. Leg 4 Interlude script, Daisy Bell & Yo's Manga Gauge (`#/kh/1..7`):** Full 7-step flow implemented per spec — `101 kPa` brass dial vs. `10.1325000000 kPa` lockout + Day 1 98-vs-88 callback (Step 1), Yo's "unplug her?" + playable synthesized Web Audio **Daisy Bell** slowing down gently (Step 2), Inside KAY's Black Box probe with 2× Argue non-determinism, 94% confidence Manga-gauge hallucination, and raw sensor gross error (Step 3), precision-vs-accuracy explanation (Step 4), brass cross-check + Yo's hardware soft reset keeping life support live (Step 5), exit panel showing Yo's Manga gauge taped to the bulkhead beside the brass dial (Step 6), and Automation & AI Risks Card (`R-AI`, 4 core items) + scrambled Got It check (Step 7). Any dialogue or toy tweaks?
- **M3. Interlude unlock gating on Main Deck:** Both new interludes unlock right after their preceding build (`The Human Factor` after Build 7, `KAY, Open the Hatch` after Build 10, and both immediately in Demo Mode) and are highlighted as `NEXT`, while Builds 8 and 11 remain accessible once Builds 7 and 10 are done so existing progression saves aren't blocked. Prefer to keep them optional/recommended or make them mandatory gates before Builds 8 and 11?
- **M4. Main Deck Leg 2 Interlude label:** Used `INTERLUDE · The Fever` (matching `The Stowaway`, `The Human Factor`, and `KAY, Open the Hatch`). Confirm `The Fever` over `Call a Doctor`.

## N. Cross-Cutting v18.0 Notes

- **N1. Incremental TTS voice engine note:** 38 of 39 new v18.0 voice clips (`hf_*`, `kh_*`, `b16_fin_*`) rendered with the standard Edge neural cast (`Ava` for KAY, `Andrew` for Avi, `Ana` for Yo). One clip (`b16_fin_4`) hit Microsoft's rate limit during the batch and used local Kokoro-82M (`am_michael`) as a clean fallback so zero clips are silent. Want me to re-render `b16_fin_4` with `Andrew` once the rate limit clears?
- **N2. Earlier v17.0 Leg 5 voice clips (`I1`):** Builds 12 to 16 (other than the 5 new finale clips) and Leg 5 Recap still await your go-ahead on `I1` before generating full Leg 5 TTS.
- **N3. Version label:** Published cleanly as `BUILD 0.18.0 · v18.0`.

## Suggested playtest spots

- **Build 13 to 16 canonical art:** Build 13 Step 1 (`b13_test_hop.jpg`), Build 14 Step 1 & 6 (`b14_ascent_liftoff.jpg`, `b14_orbit_argo.jpg`), Build 15 Step 1 & 9 (`b15_cabin_pods.jpg`, `b15_liftoff.jpg`), Build 16 Step 1 (`CLIMB` / `STAGE SEPARATION`), Step 3 (`dockArgo` / `spin`), Step 5 (`spinRecovery`), Step 6 (`MARS DEPARTURE`), Step 7 (`CONE SEPARATION` / `AEROBRAKING`), Step 8 (`ASTRA X FERRY` / `DOCKED`), and Step 9 (`PODS WAKING` / `EXTERIOR RE-ENTRY` / `CABIN RE-ENTRY` / `SEAT 3: KAY?!`).
- **Build 16 Step 7 (Toy 16C):** Slide Aerobraking Dip Depth from 120 km down to 75 km to watch the yellow trajectory visibly dip inside the gradient atmosphere and form a closed green ellipse around Earth; try Engine Braking at 3,500 m/s to verify `NOT ENOUGH PROPELLANT` draws a coral escape flyby.
- **Leg 3 Interlude (`#/hf/1..7`):** Step 2 Cockpit Crunch tunnel-vision vignette, Step 5 Swiss Cheese 4-slice beam block, Step 6 CRM checklist, Step 7 Human Factors Risk Card (`R-HF`).
- **Leg 4 Interlude (`#/kh/1..7`):** Step 2 `♪ PLAY DAISY BELL`, Step 3 Black Box (click Argue twice, Show Yo's Manga Gauge, Inspect Raw Sensor), Step 5 Brass Cross-Check + Soft Reset, Step 6 bulkhead Manga gauge exit panel, Step 7 Automation & AI Risks Card (`R-AI`).
- **Main Deck & all three viewports:** Verify `The Stowaway`, `The Fever`, `The Human Factor`, and `KAY, Open the Hatch` on the Main Deck, and check un-scrolled toy controls on `b9/3`, `b13/2`, `b16/6`, and `b16/8` at iPad Safari full screen (1180×682), iPad landscape (1180×820), and desktop (1611×962).
