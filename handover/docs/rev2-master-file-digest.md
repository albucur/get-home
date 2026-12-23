# Get Home: Rev 5 Master File (File 3), reference digest

Source: Gerry's updated Master File PDF, 69 pages, received Dec 18, 2026. Title page says "Revision 5 · Complete Design Bible". The running header and footer on pages 2–69 say "Revision 4" / "Rev 4".
Status: this is the new reference source doc. It supersedes the old Master File (rev 3), which was NOT used for comparison. Per Gerry (pt196u), it is the reference for checking later script changes against the Academic/Teaching Ladders and the Branch Walk. The Rev 2 Full Game Script (File 1) is the fleshed-out version.
No repo files were edited and nothing was pushed.

## 1. Table of contents (as printed, p1–2)
- Front: Changes in Revision 5 (Dec 18, changelog, pp2–5; "Changes in revision 5", pp5–7); Archive of Rev 3 & Rev 2 changes (p7)
- 1–2. What changed since Draft 7 / since Draft 6 (historical record) (pp7–9)
- 3. Premise and the filter (pp9–10) · 4. Characters (pp10–11) · 5. World, mission name and look (pp11–12)
- 6. How a build plays (pp12–13) · 7. The intro (approved and live) (pp13–14)
- 8. The 15 builds (Builds 1–15), outline (pp14–18) · 9. The Socratic brainstorm (p18) · 10. Build 2: how much garden? (pp18–19)
- 11. Yohan (moved after Road Mapping + beat in every build) (pp19–21)
- 12. Branch walk: one shared path, sol conversion & every build's options (pp21–22)
- 13. Problems found (updated statuses) (pp22–23) · 14. Fact checks (pp23–25) · 15. Fermi and orbit map (pp25–26)
- 16. The builds in detail (Intro, Builds 1–15, RM, YI, MED, Hermes, LEO beat) (pp26–42)
- 17. Teaching ladders (updated cuts & placements) (pp42–44) · 18. Game systems (Three Axes & Risk Thread) + 18B Master Parts Counter Ledger (pp44–48) · 19. Libraries, Main Deck & navigation (pp48–50)
- 20. The descent-log mystery (scheduler closure) (pp50–51) · 21. Plants and Payoffs (pp51–52)
- 22. Stories and Evening Stream (pp52–55) · 23. Teaser vs trailer (p55)
- 24. Current live state (pp55–56) · 25. Production and workflow (p56) · 26. What Draft 7 had, and where it is now (pp56–57)
- 27. Open questions & areas for review (with recommendations) (pp57–60) · 28. Open art items & proposed art briefs (pp60–65)
- 29. Sources (p65) · 30. Assumptions, workarounds & design proposals log (pp65–69)

## 2. Canonical build map (new numbering, Builds 1–15, Sections 11, 16, 18B)
| # | Build | Leg | Sol | Main teaching |
|---|---|---|---|---|
| Intro | Wake-up | 1 | 1 AM | breaker, 98 vs 88 kPa gauge habit |
| 1 | Hull Breach | 1 | 1 midday → 2 AM | hoop vs axial, corners, relay/Boolean interlock, compounding odds |
| RM | Road Mapping | 1 | 2 AM | Parts Counter created, critical path, Risk Review #1 |
| YI | Yohan's Interlude | 1 | 2 late AM | meet Yohan & Ada, poka-yoke |
| 2 | Breathe | 1 | 2 PM | partial pressure (all players), IF/ELSE hysteresis, parallel p², Fermi |
| 3 | Keep the Lights On | 2 | 5 dusk → 15 | Ohm, series/parallel, I²R, state machine |
| 4 | Don't Freeze | 2 | 16 night | three heat paths, lying sensor, heat storage on every path |
| MED | Medical Interlude | 2 | 17 AM | 7-step diagnosis out of field |
| 5 | Phone Home | 2 | 20 PM | transistor switch, inverse square, WHILE loop, Kepler refresher, Clue Step 2 |
| R | Hermes Resupply Manifest | 2 | 22 PM | knapsack, expected value, Risk Review #2 |
| 6 | Find Water | 3 | 40 | A-frame trig, gears, work, diodes, electrolysis |
| 7 | Fuel Factory | 3 | 65 | Sabatier mass balance, limiting reagent, O₂ margin |
| 8 | Code the Rover Brain (new) | 3 | 72 | Ada, Queue/Stack, BFS/DFS/A*, qualitative TSP, mod-10 checksum; +6 parts |
| 9 | Cold Storage | 3 | 110 | gas law, latent heat, stress–strain, brittleness, Clue Step 3 (Ada clock) |
| 10 | Light the Fire | 4 | 140 | combustion, nozzle, truss/beam, resonance, state-machine callback |
| 11 | Feed the Beast | 4 | 168 → blackout from 170 | Pascal, head, pipe drop, cavitation, series reliability |
| 12 | Every Gram Counts (+ Hermes landing) | 4 | 176 | black-box salvage, staging, rocket equation, buckling; +11 parts |
| 13 | Keep It Upright | 5 | 186 | PID, 2-of-3 voting, sampling; scheduler flush resolves mystery |
| 14 | Climb to Orbit | 5 | 194 | orbit, phasing, typed closed-loop ascent guidance |
| 15 | Go / No-Go + LEO Arrival closing beat | 5 | 198 → LEO | budgets, fault tree, frost plug, Dad on intercom, Risk Review #3 |
Blackout Sols 170–186. About 480 sols to the departure window. Old numbering: old 7B → 8; old 8–14 → 9–15.

## 3. Academic / Teaching Ladders (Section 17, pp42–44)
- Mechanical: pressure, hoop vs axial, corners (1) → weight vs mass, cable tension, vectors, torque, gears, work, trig (6) → stress–strain, brittleness, FoS (9) → truss, beam section, resonance (10) → column buckling [placed in 12], staging/inertia (12) → rotation/thrust vectors (13).
- Fluids: gas pressure (1–2) → gas law, phase change (9) → nozzle continuity (10) → Pascal, pressure head, pipe drop, pumps, cavitation (11).
- Thermal: conduction/convection/radiation, heat capacity, lying sensor (4) → RTG efficiency look-back (3) → latent heat, boil-off, expansion (9) → combustion (10) → dip/skip heat (15 LEO).
- Electrical: closed loop, relays as logic (1) → Ohm, series/parallel, power, I²R, batteries (3) → sensors (4) → transistor switch (5) → polarity, diodes, fuses (6) → sampling/ADC (13).
- Chemistry: particles (1) → partial pressure [all players in 2], mass balance, rates (2) → electrolysis, stoichiometry (6) → Sabatier, O₂ margin, MOXIE (7) → gas law, latent heat (9) → combustion (10).
- Math & Risk: units/ratios (1–2) → Fermi (1 ballpark; 2 onward full) → compounding odds (1) → parallel redundancy p² (2) → expected value (R, 6) → series reliability (11) → logs as ceiling / rocket equation (12) → vectors (13–14) → fault tree (15).
- Physics prerequisites: don't assume Build the Suit is finished. Newton's laws, weight vs mass, vectors, energy, momentum (10, 12), kinematics (13–14), Kepler (5, 14), torque & trig (6).
- Code ladder: C0–C1 sequence & Boolean logic (1) · C2 variables, conditionals, hysteresis (2) · C3 state machines (3, reused at 10) · C4 loops & lists (5) · C5–C6 functions & route search BFS/Dijkstra/A* (8) · C7a knapsack & greedy vs best (R) · C8 feedback P/PD/I & 2-of-3 voting (13) · C9 closed-loop ascent guidance, typed (14).
- Approved cut list: CAD, 4-bar linkages, Mohr's circle, corrosion, AC impedance, op-amps, regression/confidence intervals, neural nets; chemical equilibrium/psychrometrics/entropy calcs; capacitors/RC; signal delay, bandwidth, and checksums as teaching topics (see discrepancy D4). Bayes dropped. Sorting deleted. Traveling Salesman "stays off the kept ladder" (but Build 8 has a visual, no-code TSP sim).
- Section 15 Fermi/orbit map: see D2 (it uses old numbering).

## 4. Branch Walk (Section 12, pp21–22)
- [DECIDED / WORKING RULE] One Shared Path replaces the rev 3 multi-branch tree. Don't add branch complexity without a very good reason. Choices stay real trade-offs, and consequences convert into sols (directly, or through detours for parts, a battery, another RTG, extra fuel) plus tracked Risk Cards.
- Resolutions: B1→B2 partial pressure taught to everyone in B2 · B4 Option C heat storage available on every path (RTG waste heat is only a bonus line) · B5 Option C pays parts or sols up front · lander reserve tanks split into a water share (B6) and an oxidizer share (B7) · B7 posed the same for everyone (close the oxygen margin) · B11 sample-run TSP branch superseded, TSP off the kept ladder · B13 scheduler fixed in a short prompt for everyone, no branch · launch mass = only mass that leaves on the ascent vehicle.
- No-lockout check: (1) every build always completable; (2) greedy or under-tested designs cost sols and move cards OPEN → WORSE, never game-over; (3) crate drives costing sols are the guaranteed parts/mass fallback at Build 12; (4) leaving past ~480 sols is allowed at a propellant penalty, which narrows the LEO lever in Build 15.

## 5. Key constraints and rules
- Cast lock: Surgeon (third sleeper), Mom = Commander, Dad = Pilot / former frogman, Ada = archived adult KAY on the rover backup, Hermes = resupply ship, "the Hermes drop" = pre-positioned cache, Kestrel = crew lander, Argo = ride home. No Ares-4.
- Three axes: TIME (sols), MATERIALS (parts), RISK (Risk Log).
- Parts (18B): 35 nominal draws. Start 20 + 2 salvage = 22 → B8 rover +6 = 28 → B12 Hermes +11 (+5 crates + 6 lander) = 39, +4 margin. Both inflows are strictly required. Five optional heavier choices (B1 A 3, B2 backup 2, B3 bracing 2, B5 C 2, B9 due-cost 2 = 11) may be paid in sols instead (+3/+2/+2 assumed, +3/+3... see OQ-6: +3 and +4 existing). If all are paid in parts: 46.
- Risk cards: color + word, no numeric score except an optional 1–9 inside the three formal reviews (RM, Resupply, Go/No-Go). Colors conflict internally (see D5).
- Seven-Step Method: on-demand pop-up. Full 5-step Socratic eureka only on marquee moments (B1, 2, 6, 10, 14).
- Got It quiz: one question per core concept worth a note; short; never a gate.
- Yohan: revealed right after Road Mapping; a testing/breaking beat in every build; +30 kg ascent mass (B12).
- Mystery: Step 1 B2 fragment → Step 2 B5 (14:02 vs 14:19) → Step 3 B9 Ada backup clock → Step 4 B13 scheduler flush (COMM_RELAY_SLOT_09) → Step 5 B15 "Don't write noted".
- Origin Stories mandatory (1 marquee per build; companions optional); Evening Stream optional; Hermes interlude has no Origin Story.
- White Message lamp: recorded playback only; Dad memories tagged [DAD MEMORY] (Q28 recommendation).
- Design-only stage: no code, implementation prompts, or art-generator prompts until Alex approves. Keep existing art. Art at exact display size, never cropped.
- Voice rules: never open a line with a name; no all-caps words.

## 6. Internal discrepancies and contradictions (within File 3)

### A. Build numbering not updated to 1–15
- D1. Section 8 outline (pp14–18) is titled "The 15 builds (Builds 1–15)" but lists only 14 builds: after 7 Fuel Factory comes 8 Cold Storage, 9 Light the Fire, 10 Feed the Beast, 11 Every Gram Counts, 12 Keep It Upright, 13 Climb to Orbit, 14 Go / No-Go. There is no Code the Rover Brain row, and Build 7's row still says "Rover route on the map grid".
- D2. Section 15 Fermi and orbit map (pp25–26) uses old numbering from row 8 on: 8 "Gas vs liquid tank size" (Cold Storage = new 9), 11 "Propellant fraction… buckling" (new 12), 12 "Human reaction time vs light delay" (new 13), 14 + LEO fault tree (new 15). No rover-brain row. Yet the same table's R row says "arrival fixed ~Build 12", which is new numbering.
- D3. Section 4 KAY arc table (p11): "Quiet · 14 · Stays silent at Go/No-Go", but Go/No-Go is Build 15.
- D4-adjacent. Section 17 cut list (p44) and Section 12 (p21): "Traveling Salesman (Build 11 sample run, old C7b)", while "Changes in revision 5" (p5) says "Traveling Salesman (Build 12 sample run)". TSP now lives as a visual sim in Build 8 (pp35–36).
- D9. Section 9 (p18) candidate eurekas "2, 7, 8 (store it cold…), 11 (staging), 12 (two-of-three voting)" match old numbering. Q15 (p59) lists the five as Builds 1, 2, 6, 10, 14.
- D10. Section 14 (p25): blackout "around builds 10–11" (new 11–12). Section 13 (p22): "Resupply arrival… around Build 11" (new 12); "Mass closure at 11" (new 12); "Code load > 8 of 14". Sections 1–2 archive keeps old numbers (labeled historical).
- D11. Section 6 (p6), Section 6 build loop (p12) and Section 11 heading (p19): Yohan beat "every build (Builds 2–14)". Section 4 (p10) and Section 11 beat list (pp19–21) say 2–15 and include a Build 15 beat.
- D12. Minor label drift: headers/footers "Revision 4" (pp2–69) vs title "Revision 5"; Section 13 status column headed "Status (Rev 4)"; Section 30 calls the file "Master File Rev 4" while describing Revision 5.

### B. Curriculum / ladder
- D4. Checksums are cut and taught. The cut list (p5 "signal delay/bandwidth/checksums as teaching topics"; p44 Section 17 "checksums as teaching topics"; archive p7 "drops … checksums") conflicts with Build 8, which teaches mod-10 checksums (pp35–36: "checksums are taught cleanly here"), with Risk card R-07 (p45), with the changelog (p3 "mod-10 checksums as teachable item"), and with P-01/P-21 (p51 "Checksums are taught cleanly in Build 8"). Sections 20 (p50) and Q19 (p60) justify the Ada replacement with "because checksums were cut". The intent seems to be "checksums are not the mystery clue", but the wording says they are cut as a teaching topic.

### C. Colors / UI
- D5. Risk card colors conflict three ways. p3 changelog: Green = REDUCED/CLOSED, Amber = OPEN, Deeper Amber = WORSE. p6: "Green REDUCED, Grey CLOSED". Section 18 (p44): "Green = REDUCED (mitigated—blue rather than green because green marks completed builds); Green = CLOSED". The RM legend (p28) and every ledger row use Green for REDUCED and CLOSED.
- D6. Green UI: Section 5 (p11) "No green, except the Main Deck's Completed label and its checkmark (approved Dec 16)" vs changelog p3 "Green unlocked beyond Completed" and the green stress/uptime gauges in Section 16.
- D7. Message lamp: Section 19 (p49) "Message (white). Lights when the hab system, Mom or Dad speaks" vs p3 "white Message lamp strictly for recorded playback ([DAD MEMORY] tag separate)". (Q28, p60, recommends recorded-only.)

### D. Numbers and story facts
- D8. Build 15 frost-plug hold: changelog p4 (5:30 PM) "+20 min hold" vs p4 (5:36 PM) and Section 16 (pp41–42) "twelve-minute warm-gas purge hold".
- D13. Build 1 Option A payoff cost: Build 9 (p36) and ledger R-01 (p44) say CLOSED "at +5 sols (or +2 if reduced)"; the parts ledger (p47), changelog (p3) and Section 30 say "+4 sols or −2 extra parts". Also Build 9's parts line says "−2 extra parts", while R-01's reduced cost is "+2 sols".
- D14. Build 1 Option B (refuge liner) payoff: ledger R-01B (p45) says CLOSED in Build 3 at "+6 sols repair if unbraced, or +2 sols if braced". The Build 1 and Build 3 texts (pp27, 30) give only the bracing cost (−2 parts or +2 sols) and never mention +6 sols.
- D15. Mom's reminder placements: P-MOM (p52) says "Builds 2, 9, and 12", but the build texts put them in Build 2 (hydration/socks), Build 10 (laundry, pp37–38) and Build 13 (dentist, p40).
- D16. Radiation storm placement: p6 "radiation storm on the way (Build 9/10)" vs curveballs p46 "(9/11)". The build texts put the alert in Build 9.
- D17. Light delay: Build 5 (p32) "4–22 min light delay" vs Section 14 (p25) and the Earth icon "3–22 minutes one way". Also a round trip: p32 "24-minute round-trip" (= 2 × 12), a single example value rather than the range.
- D18. Laser-cat distance: Section 14 (p23) "about 19 million miles" vs Section 22 story title (p53) "A Cat Video by Laser from 31 Million Kilometers" (≈19.3 million miles, so consistent in value, but the figures differ in unit and number).
- D19. Build 9 tank materials: Section 8 outline (p16) "pick stainless, aluminum or composite" vs Section 16 (p36) "Carbon Steel / 304L Stainless / Al-Li / Composite".
- D20. Build 2 options: Section 8 outline (p15) "add canisters, a regenerable bed or a living loop" vs Section 16 (p29) Option A chemical scrubber cartridges, Option B hydroponic garden, algae mentioned once.
- D21. Section 10 (p19): "With Yohan found in Leg 2 … (Leg 2 starts at build 3)" is stale next to the rev 5 move of Yohan to right after Road Mapping (Leg 1).
- D22. Leg grouping (Section 19, p50, proposal): "Leg 2 · Hold the Base (B3, B4, B5, R)" leaves out the Medical Interlude, which Section 16 puts in Leg 2.
- D23. Section 13 (p22): "All 23 problems from rev 3 carried forward … plus one new item", but the table lists 23 rows in total including the new launch-mass item.

### E. Open vs closed questions
- D24. Q28 (Message lamp for Dad memories) is listed as "Still open (see Q28)" in Section 13 (p23), and as an open question with a recommendation in Section 27 (p60). The changelog (p3) states the rule as decided. Q27 is likewise open in Section 13, but Road Mapping (p28) already applies the replacement. Q2 scrubber numbers: still open in Section 27, but the changelog and Build 2 say realistic NASA specs were applied. These are statuses out of sync rather than true contradictions.
- No question is explicitly marked both SETTLED and open in the same list.

### F. Parts and timeline arithmetic
- No arithmetic error found. Nominal draws sum to 35; inflows 20 + 2 + 6 + 11 = 39; margin +4; heavier choices 3+2+2+2+2 = 11; 46 if all paid in parts. The timeline is consistent (B6 Sol 40, MED Sol 17, B8 Sol 72, blackout 170–186, Hermes 176, launch 198).
- Minor wording: Section 30 (p67) says "20 Hab + 2 Salvage + 6 Rover + 11 Hermes/Black-Box = 39", which adds up, but the salvage +2 is itemized as YI +1 cable and B3 +1 relay.

### G. Branch walk lockouts / dead-ends
- No lockout or dead-end found. The split lander shares, B4 C on every path, and the crate-drive fallback are consistent across Sections 12, 16 and 18.

### H. Cast / names
- No cast contradiction. Surgeon, Ada, Hermes, the Hermes drop and Kestrel are used consistently; Ares-4 appears only as removed. Minor: Dad's sayings are called "SEAL sayings" (pp8, 10, 46) while the changelog calls him a "former frogman"; the build texts say "Frogman saying".

## 7. Hard-fact mismatches vs File 1 (Rev 2 Full Game Script), brief
- None on hard facts. Build numbering 1–15, parts arithmetic (35 / 22 / 28 / 39, +4), the sol timeline, the cast (Surgeon, Ada, Hermes, the Hermes drop, Kestrel), the mystery steps, and the 12-minute frost-plug purge all match File 1.
- Shared wording issues, not conflicts between the two: File 1 also teaches checksums in Build 8.
- Minor: File 1 puts the Medical Interlude in Leg 2 explicitly; Master File Section 19's proposed grouping omits it (D22). File 1 uses 3–22 min light delay; Master File Build 5 says 4–22 (D17).
