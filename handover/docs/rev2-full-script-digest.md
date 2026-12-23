# GET HOME — Full Game Script (Full Update · Rev 2) · Reference Digest

Source: 94-page PDF "GET HOME — Full Game Script (Full Update · Rev 2)", Complete Design Script, "Full Update for Alex", Fri Dec 18, 2026 (ET). Header says decisions through 5:30 PM ET applied; page footers say through 5:58 PM ET.
Read in full, pages 5–94. The Changelog (p. 2 to top of p. 5) was skipped per Gerry. Nothing was edited or pushed.
Doc's own framing: "Pure Game Design (No Code or Build Prompts)". Every post-overnight decision through 5:30 PM ET is integrated: Ada, Hermes, the Surgeon, the Medical Interlude, Build 8, the unknown-unknowns beat, the manga hoodie arc, green UI/risk colors, mandatory Origin Stories, early-correct quiz explanations, and the optional "More for my notes" per-concept questions.

---

## 1. Global cast, names, and world

| Who | Details in Rev 2 |
|---|---|
| **Avi (14–15)** | Player POV. **Commander's son** (bio logged in Build 1: "Avi, age 14, Commander's son, junior passenger"). Sharp, dry, hates lectures. Quotes Dad's frogman and pilot sayings when stakes spike. Discovers principles through toys, line checks and five marquee Socratic eurekas. Wears the manga-print hoodie from Build 12 on (seen at the Build 13 flight desk). |
| **KAY (Teen AI)** | Hab assistant hologram. Peer-age interface "by crew-morale spec" ("Feel free to file a complaint with Houston"). Witty, warm, dry; very light fourth-wall breaks; refuses to lecture. Prompts with Socratic questions, stops bogus modeling on incomplete data, logs Got It notes. Cyan hologram. |
| **Yohan (9)** | Avi's younger brother, **the fifth survivor, found living in the rover**. Phenomenal memory, fearless, goofy, never a brat. Chaos-monkey QA tester in every build ("Chief Break-It Officer"). Inside: oversized navy-and-rust thermal hoodie. Outside: youth EVA suit. Adds **+30 kg** to Build 12 ascent mass. |
| **Ada (Rover AI)** | **Archived adult KAY** on the rover's backup core, named by Mom after **Ada Lovelace** (1843 algorithm origin told in Build 8). Yohan's "Martian friend." Calm, formal; indigo waveform. Holds an **uncorrupted copy of the descent relay buffer**, which bridges Build 8 coding to Build 9's Mystery Step 3. |
| **Dad (Pilot)** | Mission **Pilot**, former **frogman**. Sedated in a medical pod after the EDL safe-hold. Appears in **[DAD MEMORY]** beats that **never light the white Message lamp**. Wakes briefly on the intercom before liftoff in Build 15 ("Work the problem" callback). His pre-mission Christmas reminder ("Get Avi a manga hoodie") pays off in Build 12. |
| **Mom (Commander)** | Mission **Commander**, sedated after the EDL safe-hold. Warm teen-mom scheduler reminders (laundry, hydration, dentist, **no broccoli**), played out of order by the broken scheduler until Build 13. Her recorded messages light the white Message lamp. |
| **Surgeon** | **Third sedated sleeper** (matches the live pod label SURGEON; replaces the earlier "older sister/crewmate" draft error). Stays asleep through the Medical Interlude. Stable until Earth/Argo recovery. |
| Crew count | Intro: KAY says "all four of you" (Mom, Dad, Surgeon, Avi). From Yohan's Interlude on: five heartbeats. Houston in Build 5: "five life signs confirmed". |
| **Kestrel** | Crew lander/hab. **Split lander tanks**: a dedicated **WATER share** (Build 6 Option C) and a dedicated **OXIDIZER share** (Build 7 Option C). Build 6 C never locks out Build 7 C, and Build 7 C is "never greyed out". |
| **EDL safe-hold bridge** | Two lines in the Intro: the Commander and Pilot were woken for entry, descent and landing. When Kestrel hit harder than spec, the pods pulled them back into safe-hold, while Avi's pod latch popped early. |
| **Hermes** | The **Earth resupply ship / cargo lander** (500 kg payload), catching "the tail of a fast transfer window". Lands Sol 176, mid-blackout. All "Ares-4" references are removed. |
| **The Hermes drop** | The **pre-positioned surface cache**, 18 km north, in four crates (A, B, C, D) in a boulder field. Worth +6 parts by rover. Name approved 5:20 PM ET. |
| Nearby survey storage | Hab-perimeter storage "twenty paces from the airlock", used only by the conditional Nearby-Cache Digging Panel. NOT the Hermes drop. |
| Argo / Nostos | Argo = the ride home waiting in Mars orbit (300 km). Mission patch says Nostos. Houston joke: get Odysseus home "without a ten-year detour". End card "MISSION COMPLETE · NOSTOS HOME". **Nostoi bonus** parked as a post-launch Origin Stories library unlock. |
| Pressure canon | **88 kPa** cabin is canon. KAY's telemetry says 98 kPa because the landing surge tripped the primary transducer offset (the 98-vs-88 gauge habit, plant P-13). |

**Timeline (sols):** Overnight sol scale is kept, plus the ~480-sol Earth departure window. Adjusted only to slot the Medical Interlude at Sol 17 and Build 8 at Sol 72.
- Intro Sol 1 morning · Build 1 Sol 1 midday → Sol 2 morning · Road Mapping Sol 2 morning · Yohan's Interlude Sol 2 late morning · Build 2 Sol 2 afternoon
- Build 3 Sol 5 dusk → Sol 15 storm · Build 4 Sol 16 night · **Medical Interlude Sol 17 morning** · Build 5 Sol 20 afternoon · Hermes Manifest Sol 22 evening
- Build 6 Sol 40 · Build 7 Sol 65 · **Build 8 Sol 72** · Build 9 Sol 110 · Build 10 Sol 140
- Build 11 Sol 168 dusk → **blackout Sol 170–186 (14 sols)** · **Hermes touchdown Sol 176 (mid-blackout)** · Build 13 Sol 186 (blackout ending) · Build 14 Sol 194 (Earth comms restored) · **Launch Sol 198** → LEO arrival "months later"

**Legs:** Leg 1 Stay Alive · The Hab (Intro, B1, RM, YI, B2). Leg 2 Hold the Base · Power, Heat, Health & Comms (B3, B4, MED, B5, Hermes). Leg 3 Make the Propellant · Water, Fuel, Rover Brain & Cryo (B6–B9). Leg 4 Build the Rocket · Engine, Pumps & Mass (B10–B12). Leg 5 Get Home · Guidance, Liftoff & LEO Arrival (B13–B15).

---

## 2. UI and game behavior rules (Rev 2)

1. **Green UI rule lifted.** Green is allowed wherever it helps inside a build (status lights, dialogue accents, risk visuals), not only for Completed. Dialogue often says "into the green".
2. **Risk Log colors:** **REDUCED and CLOSED = Green; OPEN = Amber; WORSE = Deeper Amber.** Always shown as color + state word. Tracked cards exist **only** for risks a later build can change. Non-tracked trade-offs are still debated in full dialogue.
3. **Formal Risk Reviews #1 (Road Mapping), #2 (Hermes Manifest), #3 (Go/No-Go):** an optional **1–9 likelihood×impact badge appears ONLY inside the three formal review boards**, never on individual cards.
4. **Three axes, one shared path:** Timeline (sols; earlier trade-offs cost sols directly or via parts), Parts Counter, Risk Log. There is one shared story path, so no player misses a build.
5. **White Message lamp** lights **ONLY for recorded playback** (Mom/Dad recordings and Earth relays). Dad's memory beats use a separate **[DAD MEMORY]** tag and never light the lamp.
6. **Origin Stories mandatory:** one required marquee 3-panel Origin Story inside each build. The companion in the library is optional. Evening Stream videos stay optional. **The Hermes interlude has no Origin Story.**
7. **Stories:** per Gerry's recap, story viewing becomes mandatory. The doc's wording is the Origin Stories rule above.
8. **Got It quiz:** keep the one Got It question per build. **If the player answers correctly first, still show the explanations for all the other answers.** Every quiz has four choices: Right Principle, True but Irrelevant, Close but No Cigar, Dry Goofy, each with KAY's explanation.
9. **Optional "More for my notes" button:** one extra question per core concept covered in the build. Not required to complete the build. All four choice explanations display even on a first-try correct pick.
10. **Seven Steps Tool:** available on demand as a pop-up. Shown end-to-end as diagnosis in the Medical Interlude.
11. **M11 Visual Part & Tool Picker:** the reusable "Pick your tool or part" pop-up (first used in Intro Beat 10) wherever Avi selects parts or tools. It shows a clear drawing of each part or tool. Wrong picks get KAY's dry reason and the picker stays open.
12. **Parts Counter:** created at Road Mapping and replaces the Intro's temporary panels bar, so there is a single materials readout. **Tension:** calm while there is margin → amber when only a few parts remain → deeper warning color at zero, with **one short KAY line** ("Rack's empty, Chief. Either we dig up a nearby survey crate and pay the sols, or we wait for the rover and Hermes."). Never an alarm speech.
13. **Heavier parts choices payable in sols (approved 5:20 PM ET).** Five optional heavier choices:
    - Build 1 Option A: 3 structural panels, **or +3 sols** (assumed)
    - Build 2 parallel backup scrubber + second sensor: −2 parts, **or +2 sols** (assumed)
    - Build 3 bracing the Build 1 B storm shelter: −2 parts, **or +2 sols** (assumed)
    - Build 5 Option C: −2 extra parts **or +3 sols** (existing)
    - Build 9, when Build 1 A comes due: +4 sols **or −2 extra parts** (existing)
14. **Conditional Nearby-Cache Digging Panel + Yohan shovel gag:** opens **only after Road Mapping**, and only when a high-parts player runs out of parts (counter hits zero or goes short) at a heavier choice (Builds 2, 3, 5, 9, or a Build 1 A shortfall later). Never a fixed scene in Build 1 or Build 2. Because stock is 20 (+2 salvage = 22), the first possible shortage is always after Yohan's Interlude, so Yohan can join the gag. It yields **only the exact extra parts that one choice needed**. It is never a general parts source and never removes the need for the rover run and Hermes. Dialogue: CLANG; "BURIED TREASURE!"; "Every explorer has a shovel. Mine is smaller because I'm nine."; KAY: "Pre-landing survey storage… not a spare-parts shop"; "Grab a part, pirate."
15. **Parts Counter arithmetic (exact):**
    - Nominal gross draws: **35**.
    - Starting Hab Stock: **20**, +2 in-hab salvage (YI +1 rover telemetry cable; B3 +1 relay from the deleted weather mast) = **22** (−13 short).
    - Build 8 rover run to the Hermes drop: **+6** (4 specialized Fuel Factory parts + 2 universal spares) → **28** (−7 short).
    - Build 12 Hermes landing + black-box cannibalization: **+11** (+5 surviving cargo spares + +6 cannibalized) → **39**, **+4 margin**.
    - Hab alone 22, Hab + Rover 28, Hab + Hermes 33: all short. **Both the rover run and the Hermes resupply are strictly required.**
    - If all five heavier choices are paid in parts: 35 + 11 = **46**. Paid in sols, parts stay at 35.
16. **Nominal draws by build:** B1 0 · YI −1 clamp · B2 −2 · B3 −3 · B4 −3 · MED 0 · B5 −3 · B6 −3 · B7 −4 · B8 0 · B9 −3 · B10 −4 · B11 −4 · B12 0 · B13 −3 · B14 −2 · B15 0.
17. **Unknown-unknowns beat (Build 9, new):** after Earth's radiation-storm alert on Hermes, KAY stops Avi from building a precise crate-by-crate damage spreadsheet. "Respect uncertainty; don't fake precision." Zero foreshadowing of the Build 12 landing damage.
18. **Manga hoodie arc:** Hermes packing: Avi checks the cost per gram (500 g hoodie ≈ $21,000 at ~$42,000/kg) and leaves his hoodie off the manifest (maturity beat). Build 12 payoff: a manga-print hoodie packed by Earth from Dad's pre-mission Christmas reminder.
19. **Seasoning:** about one light joke per build (decided). Pools hold the rest in reserve.
20. **Musk's 5 engineering steps:** Step 1 Question (B1, REQ-HAB-004 owner blank) · Step 2 Delete (B3, dead weather mast, +1 relay) · Step 3 Simplify & Optimize (B9, shared bulkhead) · Step 4 Accelerate cycle time (B11, unneeded bypass valve) · Step 5 Automate LAST (B14). Build 15: Avi runs all five unprompted.
21. **Renumbering (applied 5:20 PM ET):** old Build 7B → **Build 8 (Code the Rover Brain)**; old Builds 8–14 → **Builds 9–15**.
22. KAY's voice stays engaging, dry and witty.

---

## 3. Structure and build-by-build map

### INTRO · Wake-up (Sol 1 morning)
- Panels bar is temporary. Live canon: KAY reports 98 kPa, mechanical gauge reads 88 kPa, "shrinking slowly". A main breaker tripped on impact.
- EDL safe-hold bridge, Surgeon pod, landing-surge breaker. Argo: "Like Jason and the Golden Fleece?" KAY: "We signed up for that story. Turns out we are in the Odyssey."
- White Message lamp: Mom recorded, "Time to stretch your legs and drink a full glass of water! Do not slouch over your drum pad!" The scheduler scrambled its clock during landing.
- Toy: main breaker switches, landing-surge breaker toggle, 88 vs 98 dial, Earth radio ping (light delay), Beat 10 M11 picker.
- No risk cards. Yohan foreshadowed by "all four of you".

### BUILD 1 · Hull Breach (Sol 1 midday → Sol 2 morning) · Eureka #1
- Concept: hoop stress = 2× axial; rounded corners; relay and Boolean interlock so both airlock doors can't open at once.
- Leak: 88 → 84 kPa. "As thin as Everest base camp." Avi's bio; KAY's teen-interface line. Hot-dog-in-microwave analogy. **Hatch Fermi: ~1 m hatch at 88 kPa ≈ nine tonnes.**
- Toys 1A/1B: pressure 0–150 kPa, radius, wall thickness, **shape toggle cylinder vs sphere**, corner-radius slider, patch orientation, strap thickness; 24 V battery, limit switches, relay coils, AND/OR/NOT/NAND, truth table; strain heat-map, creak, current paths, compounding failure-odds counter.
- Code Laws #1 (sigma_hoop = P·r/t = 2× axial) and #2 (OUTER_UNLOCK = INNER_CLOSED AND VESTIBULE_VENTED).
- [DAD MEMORY] "Work the problem".
- Trade-offs (stress test: twice cabin pressure, a thousand cycles):
  - **A:** 3 aluminum panels (or +3 sols). OPEN "Fewer panels left for fuel tanks".
  - **B:** spare spherical **refuge liner** (the storm shelter). OPEN "Weaker storm shelter", due in Build 3.
  - **C:** 56.5 kPa rich O₂. OPEN "Fire risk until launch", due in Build 10.
- Finish: "All systems nominal." "Sealed. Nothing gets out now." Musk Step 1 unlocked. Small bootprint inside the rover-tunnel hatch (Yohan foreshadowing).
- Narrator: frozen pipes, Comet windows, chair brace.
- Got It: "A pressurized cylinder pulls twice as hard around its hoop as along its length, and a hardware interlock blocks unsafe states before software can fail."
- More notes: Hoop vs Axial (doubling radius doubles hoop stress); Boolean interlock (AND gate).

### RM · Road Mapping (Sol 2 morning) · Parts Counter + Risk Review #1
- Creates the single Parts Counter. Avi does the arithmetic aloud: 35 needed, 20 + 2 = 22, 13 short; Hermes drop +6 → 28, 7 short; "we strictly need BOTH".
- J-O1 Odysseus pantry joke. [DAD MEMORY] "What's next after next."
- Toy: tappable inventory bins, five Leg tracks with draggable Leg job cards, dependency links, **decision tree fork** (storm contingency), Parts Counter ledger, Risk Review #1 3×3 grid.
- ~480 sols before the departure window closes. Ends on the heartbeat monitor going 4 → 5 and a thump in the rover tunnel.
- Got It: "Break a huge crisis into ordered steps and see what's next after next before spending scarce parts." Also files the four tool notes: **Work Breakdown, Critical Path, Decision Tree, Risk Grid**.
- More notes: Critical Path & Dependencies.

### YI · Yohan's Interlude (Sol 2 late morning) · Meet Yohan & Ada
- Parts: −1 spare clamp, +1 rover telemetry cable (net 0). Unlocks Ada's backup log icon.
- Yohan in a foil-blanket fort, oversized navy-and-rust hoodie. His pod slid into the rover bay. He has been raiding snacks for 26 hours.
- Ada introduced; Mom named the core after Ada Lovelace. Poka-yoke: snap the D-shaped key collar on the symmetrical plug.
- Clue Note: "Ada on the rover saved an uncorrupted landing backup log. Timestamps look odd."
- No risk card. Establishes Yohan's +30 kg and Ada's buffer.

### BUILD 2 · Breathe (Sol 2 afternoon) · Eureka #2
- Concept: partial pressure (Dalton's law); IF/ELSE with hysteresis deadband.
- Realistic specs: **~1.0 kg CO₂ and ~0.84 kg O₂ per person per day** (five people ≈ 5 kg CO₂, 4.2 kg O₂); **CDRA 2.5 kW**; **nominal 0.5 kPa, alarm 4.0 kPa**. CO₂ at 1.8 kPa. Deadband ON 0.8 / OFF 0.4 kPa.
- Yohan blows into the CO₂ sensor (spike to 3.1 kPa, recovers).
- **First full Fermi:** garden area. 40–60 m² of intense crops per person, over 200 m² for five; hab floor 30 m². Check Biosphere 2 and BIOS-3 in the stories.
- J-M1 Martian potatoes homage.
- Trade-offs: **A** chemical scrubber cartridges (Hermes must bring more); **B** hydroponic garden living loop (+1.5 sols, grow-light power; **algae mentioned once**).
- Parallel redundancy: p = 0.10 → p² = 0.01. Optional parallel backup scrubber + second sensor: −2 parts or +2 sols.
  - Buying it: card REDUCED "Parallel scrubber backup active".
  - Skipping it: OPEN "Single-string scrubber", escalates to WORSE in the Build 11 blackout unless mitigated at Hermes.
- Toy: noise amplitude slider, Parallel Backup Scrubber toggle, p → p² calculator. Code Laws #3 and #4.
- White Message lamp, J-MOM1: "did you actually drink water today… wet socks on the heater vent."
- **Mystery Step 1:** corrupted descent-log fragment REPLAY_FLAG_TRUE, "…Noted. Proceed with—".
- Got It: "Each gas contributes its own partial pressure, and a two-threshold deadband stops an IF/ELSE controller from chattering."
- More notes: Dalton's law (4.5% of 88 kPa ≈ 4.0 kPa); hysteresis.

### BUILD 3 · Keep the Lights On (Sol 5 dusk → Sol 15 storm)
- Concept: V = IR, P = VI, I²R loss; series vs parallel; state machine.
- Storm cuts solar 8.4 → 2.1 kW. J-O2. [DAD MEMORY] "Focus on your three-foot world."
- Toy 3A: 6 solar tiles, Series/Parallel/2×3 switches, cable gauge and length, live load. Toy 3B: **DAY / NIGHT / STORM** state cards; triggers Solar < 200 W → NIGHT, Dust > 70% → STORM; "Run 10-Sol Storm". Battery floor 34%.
- **Musk Step 2 Delete:** dead weather mast drawing 40 W, +1 relay. Power (watts) vs energy (watt-hours) line.
- Conditional: Build 1 B "Weaker storm shelter" comes due. Brace with 2 struts (−2 parts or +2 sols).
- Yohan overloads the workshop strip: 18 A > 15 A, life support unaffected.
- Trade-offs:
  - **A** extra solar + battery bank: OPEN "Dust-dependent power".
  - **B** spare RTG: +1.5 sols + cable reel, waste-heat bonus in Build 4.
  - **C** hybrid (solar + RTG base load): keeps power risk REDUCED.
- Mom sunscreen reminder (lamp). Parts −3.
- Code Laws #5 and #6 (state machine, reused in Build 10).
- Got It: "Higher voltage moves power with less current heat loss, and a state machine keeps critical loads alive when conditions change."
- More notes: I²R; state machines.

### BUILD 4 · Don't Freeze (Sol 16 night)
- Concept: conduction, convection, radiation; sensor placement; redundancy.
- Outside −90 °C. Heater bay at 40 °C while the cabin sensor reads 6 °C, because the probe is bolted to a cold hull rib. Toy: three colored arrows, insulation slider 0–15 cm, finish toggle (matte black / painted / Mylar), **exterior radiator flap slider**, Heat Storage bucket, draggable probe, dual-probe toggle, thermal camera overlay. "Insulation doesn't make heat; it buys time."
- Yohan tapes a cold gel pack on the thermostat. [DAD MEMORY] "Two is one and one is none."
- Heat Storage is available on every path. RTG waste heat cuts the night load 20% (bonus line).
- Choices: second probe (1 spare sensor, no card) or single probe (OPEN "Single thermal sensor"; reducible at Hermes, escalates in Build 9). Discussed: aerogel + regolith berm; active heater loop with dual sensors.
- Parts −3 (−2 insulation/paste, −1 thermistor). Code Law #7.
- Got It: "Block all three heat paths—conduction, convection, radiation—and place redundant sensors where they measure the truth."
- More notes: heat paths; sensor placement.

### MED · Medical Interlude (new · Sol 17 morning)
- Yohan has a mild fever, **38.3 °C**, and a grumbly stomach after licking frost off an outside sample bag. Vitals 99%. The Surgeon stays asleep. No parts spent.
- **Seven steps:** 1 Define · 2 Gather facts · 3 Hypotheses (A bad air, B hypothermia, C dusty sample-bag frost, D viral bug) · 4 Test and eliminate · 5 Safe intervention (electrolytes, cool cloth, rest, weight-based fever reducer: "Never guess a dose") · 6 Verify after 2 h (37.2 °C) · 7 Debrief (sample bags on the top shelf, poka-yoke).
- KAY: "Engineering isn't about metal. It's about how you think when you don't know the answer yet."
- Got It: "Structured thinking—gather facts, test hypotheses, eliminate causes, verify the fix—works on any problem, not just machines."
- More notes: Structured elimination.

### BUILD 5 · Phone Home (Sol 20 afternoon)
- Concept: transistor as a switch; Kepler orbits; light delay 4–22 min; inverse square; FOR/WHILE scan loop.
- Toy 5A Transistor Switch Board: base 0–5 V, collector supply, load meter. **Visual Kepler refresher** (calendar slider; Earth laps Mars every 26 months; ~12 light-minutes out). J-M2 alphabet-signs homage.
- Toy 5B: nested FOR sky-scan; "WHILE signal < threshold: step dish"; beam width 30° vs 2°; step 1°/2°/5°; lock at (48°, 22°); round trip 24 min 10 s.
- Yohan: "HELLO EARTH!… WE HAVE PEANUT BUTTER!"
- Trade-offs:
  - **A** narrow-beam high-gain lock: OPEN "Hair-trigger dish pointing".
  - **B** medium-gain compromise dish.
  - **C** dual-dish backup + ground relay mast: −2 parts or +3 sols now; keeps comms REDUCED.
- Parts −3.
- White Message lamp, Houston: "Nostos hab… Tell Avi we will get Odysseus home without a ten-year detour. We're prepping the Hermes resupply ship right now…"
- **Mystery Step 2:** Earth received the acknowledgement at **14:02**; the hab log says **14:19** (17 minutes backwards).
- Code Laws #8 and #9.
- Got It: "Signal strength falls with distance squared, light delay is real physics, and a loop automates a systematic search."
- More notes: inverse square; FOR-loop step size.

### HERMES · Hermes Resupply Manifest (Sol 22 evening) · Knapsack + Risk Review #2
- 500 kg cargo budget. Toy: 22 candidate crates, greedy vs optimal, Expected-Value ship picker, Review #2 3×3.
- **No Origin Story.**
- Hoodie and baby back ribs beat (Yohan wants ribs, maple syrup, a guitar string). KAY: "Quietly logged as peak fourteen-year-old maturity".
- Greedy grabs the 210 kg pump and strands 65 kg. Manual pack hits 495 kg and flips three amber cards to REDUCED.
- Ship choice: Shelf-Stock Reliable **92% arrival, lands Sol 176** vs Custom Fast **75%, lands Sol 162**. Expected value favors 92%.
- Yohan sneaks **50 g maple syrup + a spare guitar string** into the sensor foam.
- Sorting stays deleted. Code Law #10.
- Got It: "Grabbing the biggest prize first can waste space; check the whole combination and weigh odds against payoff."
- More notes: knapsack; expected value.

### BUILD 6 · Find Water (Sol 40) · Eureka #3
- Eye-candy opening: the automated ice drill stalls 30 m down in the crater. J-4W1 fourth-wall slip.
- Concepts: cable tension vs angle T = W/(2·sin θ) ("ten times harder"); winch gears 1:1 → 12:1 and work conservation; polarity, fuses, diodes; 2:1 electrolysis.
- [DAD MEMORY] "Slow is smooth, and smooth is fast."
- Yohan wires the jumper cables backwards; the 20 A fuse blows.
- Trade-offs (expected value):
  - **A** haul crater ice with the winch: OPEN "Winch cable fatigue".
  - **B** bake hydrated regolith: +3 sols and power.
  - **C** Kestrel's dedicated **WATER** share only.
- Parts −3. Code Laws #11–#13.
- Got It: "Shallow cables multiply tension, gears trade speed for force at the same work, and a diode lets current go one way."
- More notes: tension; fuse vs diode; 2:1 electrolysis.

### BUILD 7 · Fuel Factory (Sol 65)
- Atom Kitchen: Sabatier CO₂ + 4H₂ → CH₄ + 2H₂O; **H₂ is the limiting reagent**; rocket O/F ≈ 3.5 kg O₂ per kg CH₄, so there is an O₂ deficit; energy per kg coupled to Build 3 power and Build 6 ice.
- O₂-margin top-up selector. Yohan browns out the electrolyzer below the **1.23 V** threshold.
- Trade-offs:
  - **A** extra electrolysis: +2 sols and power.
  - **B** MOXIE: OPEN "Hot catalyst wear".
  - **C** Kestrel's dedicated **OXIDIZER** share (never greyed out).
- Ends on the **4-item shortage**: catalyst cartridge, cryo valve seals, high-current relay board, thermal sensor module, all at the Hermes drop. Parts −4. Code Law #14.
- Got It: "Fuel-making is strict atom bookkeeping—watch your limiting reagent, pay the energy per kilogram, and close the oxygen margin."
- More notes: limiting reagent; oxygen margin.

### BUILD 8 · Code the Rover Brain (new · Sol 72)
- Mostly code. Recovers **+6** parts; 22 → 28.
- Ada Lovelace origin. J-M3 disco / track four. [DAD MEMORY] "Stay ahead of the airplane."
- Stage 1: 16×12 grid (dust 1, gravel 3, sand 8, boulders wall). find_path(start, goal) with a swappable strategy: **LIFO Stack/DFS, FIFO Queue/BFS** (one-click toggle), Dijkstra, A*. A* cuts checked squares by 70%.
- Yohan erases a boulder with a marker. A bad heuristic wanders into sand.
- Stage 2: **qualitative TSP**, 4 crates. Greedy nearest-neighbor draws an orange crossing X, battery 4%. Avi drags to swap, gets a green loop, battery 28%. Optional 1-click order preview. **Avi writes no TSP algorithm.**
- Stage 3: **mod-10 checksum**. X=48 is received as X=98. 4+8+1+2 = 15 → 5; 9+8+1+2 = 20 → 0, rejected and resent.
- Trade-off: checksums enabled → CLOSED "Corrupted rover waypoint risk". Skipping them → OPEN (costs +1 sol rover recovery). Card R-07.
- Code Law #15. Checksums are **not** the mystery clue.
- Got It: "Good search heuristics save steps, untangling multi-stop loops saves energy, and checksums catch corrupted data before hardware obeys a lie."
- More notes: queue vs stack; TSP; checksums.

### BUILD 9 · Cold Storage (Sol 110 night)
- Concepts: boil-off; ductile-to-brittle; ideal gas law; dual-sensor check; unknown unknowns.
- Yohan shatters a LOX-frozen gasket. Tank Lab compares carbon steel vs **304L stainless** at −183 °C (materials also Al-Li, composite). P·V = n·R·T. 1.5× proof test.
- **Musk Step 3** Shared Bulkhead saves 2 panels and softens Build 1 A.
- LOX leak alarm: Sensor B and the frost camera confirm a real frost jet on Valve 3. [DAD MEMORY] "If it doesn't look right, it isn't right."
- Earth alert: radiation storm swept Hermes; telemetry noisy for 6 hours. J-O3 Circe's pigs / bacon.
- **Unknown-unknowns beat.**
- **Mystery Step 3** via Ada's backup clock: the 14:19 timestamp matches the millisecond the hab scheduler queue froze during entry. (Ada's backup clock replaces checksums here.)
- Trade-offs:
  - **A** passive thick MLI + sunshade: OPEN "Daily boil-off drift".
  - **B** active zero-boil-off cryocooler.
  - **C** sub-cooled stainless shared-bulkhead tank + modest cooler: keeps tank risk REDUCED.
- Build 1 A due: −2 extra parts or +4 sols. Risk log R-01 closes at **+5 sols (+2 if reduced)**. Parts −3. Code Laws #16, #17.
- Got It: "Test materials at their real operating temperature, verify alarms with a second sensor, and don't force precise models onto incomplete data."
- More notes: ductile-brittle; unknown unknowns.

### BUILD 10 · Light the Fire (Sol 140) · Eureka #4
- Concepts: thrust F = ṁ·v_e; De Laval nozzle (Mach 1 at the throat); resonance at 42 Hz (shifted to 78 Hz); truss; I-beam.
- Toy 10A: O/F 2.5–4.0, chamber pressure, throat and expansion ratio, state machine. Toy 10B: triangulated truss (tension steel-blue, compression rust-orange), flat plate vs tube vs I-beam of identical mass, stiffness slider vs 42 Hz.
- [DAD MEMORY] "Brief it before you fly it."
- **State-machine callback:** SAFE → PURGE → ARMED → IGNITE → FIRING → SHUTDOWN, with ABORT from any state. 3.0 s full-combustion burn.
- J-MOM2 laundry nag; Yohan: "She's right about the counter, though."
- Build 1 C fire risk comes due: a static spark trips the wiring alarm. +4 sols, or +1 sol if mitigated by inert purge and wiring check.
- Trade-offs:
  - **A** higher chamber pressure and aggressive bell: OPEN "Throat thermal margin".
  - **B** conservative medium-pressure chamber.
  - **C** film-cooled injector ring: keeps engine risk REDUCED.
- Parts −4. Code Laws #18, #19.
- Got It: "Nozzles accelerate exhaust past Mach 1 for maximum thrust, stiffening shifts resonance out of danger, and a state machine guards every ignition step."
- More notes: resonance; state-machine safety.

### BUILD 11 · Feed the Beast (Sol 168 dusk → Sol 170 blackout begins)
- Concepts: Pascal jack (F₁/A₁ = F₂/A₂, 10× area); head pressure; pipe friction; cavitation; series reliability.
- J-4W2. Engine needs 40 kg/s; the 300 kg engine is lifted by the jack.
- Yohan cranks the pump to 110% and causes cavitation.
- **Musk Step 4** Accelerate, after an unneeded bypass valve.
- Series chain: **0.95⁶ ≈ 73%**.
- Blackout Sol 170: unmitigated OPEN cards (single-string scrubber, dust-dependent power, hot catalyst wear, boil-off drift) escalate to WORSE.
- Trade-offs:
  - **A** gas-generator turbopump: OPEN "Complex pump series chain".
  - **B** electric-battery pump: keeps feed risk REDUCED.
  - **C** high-pressure blowdown tank.
- Toy controls restored: input force 10–200 N, pistons; tank height, pipe diameter, RPM, inlet pressure; series chain 3–8 components at 0.90–0.99. Parts −4. Code Laws #20–#22.
- Got It: "Keep inlet pressure above vapor pressure with wide low-friction pipes and positive tank head so pumps never cavitate."
- More notes: cavitation; pipe friction.

### BUILD 12 · Every Gram Counts (Sol 176, mid-blackout, Hermes touchdown)
- Eye-candy hard landing 3 km away, tilted 12°. Half the custom crates are radiation-fried or impact-crushed; **only 5 cargo spares survive**. KAY: "See why we didn't bet the farm on a fake spreadsheet back in Build 9?"
- Yohan's syrup and guitar string survive; the string wire-locks the bent latch.
- **Manga hoodie payoff** (Houston tag: Dad's Christmas reminder). [DAD MEMORY] "Adapt and overcome."
- Toy 12A: black-box probe of 5 unlabeled modules (28 V bus, valve, IMU gyro) → **+6** parts; 5 + 6 = 11 → **39**, +4 margin. Critical Path re-run for the Sol 198 launch.
- J-M4 convertible homage. Toy 12B: staging (1 vs 2 stages), rocket equation Δv = v_e·ln(m_wet/m_dry); Yohan 30 kg; hockey stick 0.6 kg stays on Mars. Euler buckling: the can crumples; margin **1.8×**.
- Trade-offs:
  - **A** two-stage with stripped fairing: mass risk REDUCED, extra propellant for the Argo.
  - **B** single-stage stretched tank: OPEN "Razor-thin delta-v margin".
  - **C** two-stage with heavy salvaged legs: eats 15 kg of Argo fuel margin.
- Code Laws #23, #24.
- Got It: "Probe unknown hardware like a black box, stage rockets to beat the exponential rocket equation, and widen thin columns against buckling."
- More notes: black box; staging; buckling.

### BUILD 13 · Keep It Upright (Sol 186, blackout ending)
- Concepts: PID; integrator windup; 2-of-3 voting; sample rate and aliasing.
- 20 m tethered test hop. [DAD MEMORY] "Crawl, walk, run" (P → PD → PID).
- Yohan maxes I while the clamp is locked (windup). Gyro #2 reads 45° while #1 and #3 read 0.2°.
- J-MOM3 dentist / haircut reminder → **scheduler fix**: COMM_RELAY_SLOT_09 jammed behind the landing-impact freeze; thawed 17 minutes later at 14:19 and dumped the 14:02 clearance plus Mom's reminders. "Flush & Reset Queue". **Mystery resolved mechanically.**
- Trade-off: wire the 3rd gyro (−1 board), which flips "Single/dual-sensor guidance vulnerability" OPEN → REDUCED; or keep the 2-sensor manual cross-check (card stays OPEN).
- Parts −3; scheduler patch 0 parts. Code Laws #25, #26.
- Got It: "Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor."
- More notes: PID roles; voting.

### BUILD 14 · Climb to Orbit (Sol 194, Earth comms restored) · Eureka #5
- Concepts: Newton's cannonball; orbit ≈ 3.4 km/s sideways; gravity turn; Kepler phasing.
- J-O4 twelve axe heads. [DAD MEMORY] "Finish strong."
- Yohan's footrace: outside lane vs inside lane, "the smaller circle is faster?!"
- **First typed-code peak:** WHILE apoapsis < 300 km; IF altitude < 10 km hold vertical; steer(target_pitch); throttle for max-Q and G under 4 g; cutoff. **Musk Step 5 Automate LAST**. Result: apoapsis 300.2 km, phase error < 0.8 km. Lower, faster orbit to catch up (Gemini 4 paradox).
- Trade-offs:
  - **A** aggressive low-drag gravity turn: saves ~45 m/s; OPEN "Tight ascent pitch margin", reviewed at Go/No-Go.
  - **B** lofted high-clearance ascent.
  - **C** two-burn Hohmann phasing ascent: keeps orbit risk REDUCED.
- The ascent choice sets the Argo propellant lever for LEO. Parts −2. Code Laws #27, #28.
- Got It: "Orbit is falling sideways fast enough to miss the planet, and closed-loop guidance adapts to real conditions instead of flying blind."
- More notes: gravity turn; closed vs open loop.

### BUILD 15 · Go / No-Go & LEO Arrival closing beat (Sol 198 → LEO)
- Mom, Dad and the Surgeon are in the transfer pods; Yohan is in his flight seat. The Flight Readiness Board shows budgets (Sols, Parts, Mass, Power, Fuel, Risk Log) and **Risk Review #3**. Fault tree: 0.05 × 0.05 = 0.0025.
- **Avi runs all five Musk steps unprompted:** ownerless pre-chill hold, leftover ground-calibration heater plug, purge sequence, test timing, closed-loop guidance.
- Anomaly at T-8:00: **seal temperature sensor #3 reads −42 °C**. Avi checks sensors #1 and #2 and finds a **real frost plug on Valve #3**. He chooses **HOLD & PURGE** (buttons HOLD & PURGE / LAUNCH / SCRUB) and holds **12 minutes** for the warm-gas purge.
- KAY: "…The Flight Director wrote 'Noted'… Do not write 'noted', Avi."
- **Dad wakes on the intercom:** "are those… methane turbopumps I hear…?" Avi: "…Don't worry—we worked the problem." Dad: "…That's my kid. Go fly it home." Yohan: "HOO-YAH!"
- Launch replay shows Avi's choices across all 15 builds.
- **LEO Arrival** (part of Build 15, not a separate build): engine braking vs aerobraking / skip entry (dip 75–120 km). Propellant reserve lever from Build 14. "NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY."
- CAPCOM: shuttle ferry; pepperoni pizza. Yohan asks to test the ferry airlock buttons; Avi & KAY: "No." "You earned a whole rack, buddy." "Good job, KAY. Good job, Ada."
- End card: FINAL SCORE: TOTAL SOLS · PARTS EFFICIENCY · RISK LOG SUMMARY · GOT IT NOTES ARCHIVE.
- Code Laws #29 (fault tree), #30 (kinetic energy and heat).
- Got It: "Verify every anomaly with independent data, multiply independent backups in a fault tree, and manage energy cleanly all the way into orbit."
- More notes: fault trees; aerobraking vs engine braking.

---

## 4. Pools and appendices

**Pool 1 · Seasoning Joke Pool** (four families; each item marked USED or RESERVE)
- Martian homage:
  - Used: J-M1 B2 potatoes · J-M2 B5 alphabet signs · J-M3 B8 disco / track four · J-M4 B12 convertible.
  - Reserve: J-M5 Kapton tape rules · J-M6 "science the—".
- Odysseus / Odyssey:
  - Used: J-O1 RM pantry · J-O2 B3 sea gods · J-O3 B9 Circe's pigs / bacon · J-O4 B14 twelve axe heads.
  - Reserve: J-O5 "my name is Nobody" · J-O6 tie me to the workbench.
- Fourth-wall slips:
  - Used: J-4W1 B6 "next expansion pack" · J-4W2 B11 "uninstall me".
  - Reserve: J-4W3 bonus points · J-4W4 "whoever is grading this".
- Mom nags:
  - Used: J-MOM1 B2 hydration / socks · J-MOM2 B10 laundry / counter · J-MOM3 B13 dentist / haircut.
  - Reserve: J-MOM4 sunscreen · J-MOM5 zip Yohan's jacket.
  - Note: Build 3 uses a sunscreen reminder in the script, while J-MOM4 is marked RESERVE. The Intro also has Mom's stretch reminder.

**Pool 2 · Dad's Sayings** ([DAD MEMORY] tag; 7 frogman + 5 pilot = 12 light touches)
- Frogman used: Work the problem (B1, B15 intercom callback) · Three-foot world (B3) · Two is one and one is none (B4) · Slow is smooth (B6) · Adapt and overcome (B12) · Crawl, walk, run (B13) · Finish strong (B14).
- Frogman reserve: Good · It pays to be a winner · Only easy day was yesterday · Never ring the bell · Discipline equals freedom · Always improve your fighting position · Misery loves company · **Prioritize and execute** · Take care of your gear · **Win or learn** · Detach · Get comfortable being uncomfortable · Pain is weakness leaving the body · Stay with me · Never out of the fight · Debrief · Conditions are never perfect · Where there's a will · All-in · **Hoo-yah** (optional B15 cheer; Yohan shouts "HOO-YAH" at liftoff in the script).
- Pilot used: What's next after next (RM) · Stay ahead of the airplane (B8) · If it doesn't look right, it isn't right (B9) · Brief it before you fly it (B10) · Fly the airplane all the way into the crash (B15, per the design note).
- Pilot reserve: Aviate, navigate, communicate · Airspeed is life · Altitude is your friend · Three most useless things · Don't let the airplane fly you · When in doubt, check it again · Trust your instruments · Plan the go-around · Takeoffs optional, landings mandatory · A good decision is made on the ground · **Checklists are written in lessons** · Slow down to go fast · Know your exits · Fuel is time · The engine is there to get you home · Look out the window · One hand on the problem · Debrief while it's fresh · Old pilots and bold pilots · Don't chase the needle.

**Appendix A · Master Risk Log** (palette as above)
- R-01 B1 A: Fewer panels left for fuel tanks. OPEN → REDUCED by Hermes or Shared Bulkhead → CLOSED in B9 at +5 sols (+2 if reduced).
- R-01C B1 C: Fire risk until launch. Due in B10: +4 sols, or +1 if reduced.
- R-01B B1 B: Weaker storm shelter. Due in B3: +6 sols if unbraced, +2 if braced.
- R-02 B2 (backup skipped): Single-string scrubber. OPEN → WORSE in B11, or REDUCED by the B2 backup or Hermes. Reviewed at B15.
- R-03 B3 A: Dust-dependent power. → WORSE in B11 if unmitigated.
- R-04 B4 single probe: Single thermal sensor. Escalates in B9 if unmitigated.
- R-05 B5 A: Hair-trigger dish pointing.
- R-05B B6 A: Winch cable fatigue. Closed at +3 sols repair.
- R-06 B7 B: Hot catalyst wear. → WORSE in B11.
- R-07 B8 no checksum: Corrupted rover waypoint risk. Closed immediately by the checksum.
- R-08 B9 A: Daily boil-off drift. → WORSE at B15 if launch slips.
- R-09 B10 A: Throat thermal margin.
- R-10 B11 A: Complex pump series chain.
- R-11 B12 B: Razor-thin delta-v margin.
- R-12 B13: Single/dual-sensor guidance vulnerability. OPEN → REDUCED when the 3rd gyro is wired.
- R-13 B14 A: Tight ascent pitch margin.

**Appendix A2 · Master Parts Counter Ledger:** per-build nominal draws, heavier choices and inflows, as in section 2 items 15–16. The total line reads "−35 nominal gross draws", "Optional heavier choices 3+2+2+2+2 = −11", "+19 inflows (+20 Hab start = 39)", "Hab(22)<35 | Hab+Rover(28)<35 | Hab+Hermes(33)<35 | All=39 (+4 margin)".

**Appendix B · Master Plants & Payoffs Ledger**
- P-01/P-21 Descent-log / scheduler mystery: B2 fragment → B5 14:02 vs 14:19 → B9 Ada's clock → B13 flush. Recalled at B15 ("Don't write noted").
- P-07/P-08/P-14 Yohan (4 → 5) and Ada: Intro "all four" + B1 bootprint → Yohan's Interlude. Yohan adds 30 kg in B12.
- P-MED Medical Interlude: Surgeon pod → B4 gel pack → MED.
- P-HOODIE Manga hoodie and ribs: Hermes packing → B12.
- P-YOHAN-PACK Yohan's 50 g stash: Hermes packing → B12 (guitar string as tie-wire).
- P-28 Hermes radiation storm and landing damage: B9 heads-up + unknown unknowns → B12 surprise damage.
- P-12 Musk's five steps: B1, B3, B9, B11, B14 → B15 unprompted.
- P-DAD Dad's sayings: 12 touches → B15 intercom.
- P-10/P-16 Nostos / Argo / Odyssey gag: Intro → B5 Houston detour line.
- P-13 98 vs 88 kPa gauge habit: Intro → B4, B9, B13, B15.
- P-MOM Mom's mistimed reminders: ledger says "Builds 2, 9, and 12"; the script actually has them in the Intro, B2, B3, B10 and B13. Cleared by the B13 scheduler fix.

**Appendix C · Assumptions, Plot Proposals & Workarounds**
- "The Hermes drop" name: approved.
- Renumbering: applied.
- Build 7 freed room deepens limiting reagent and energy-per-kg.
- Build 8 scope: Queue/Stack toggle, qualitative TSP, mod-10 checksums; sorting cut. Approved.
- Seasoning about one per build.
- Mandatory Origin Stories scope: the marquee story is required to advance; the companion is optional; Hermes has none.
- Parts arithmetic, and the sols payment with the digging panel. Assumed sol costs: B1 A +3, B2 +2, B3 +2 (1 sol per part).

**Appendix D · Decided Items & Open Questions**
- Decided 5:20 PM ET: OQ-1 keep "the Hermes drop" · OQ-2 renumber 1–15 · OQ-3 keep the one-click Queue/Stack toggle · OQ-4 about one seasoning joke per build · heavier choices payable in sols · OQ-5 digging panel with Yohan shovel gag · M11 picker with drawn hardware.
- **Open: OQ-6.** Keep the three assumed sol costs (+3, +2, +2)? Recommendation: keep them, since 1 sol per part is intuitive and doesn't threaten the ~480-sol window.

---

## 5. Notable deltas and conflicts (for awareness only; not raised with Gerry)

1. **Green:** Rev 2 unlocks green beyond Completed, and risk REDUCED/CLOSED is green. This conflicts with the earlier "green only for Completed" UI rule (v06 item 1 made Completed green).
2. **Message lamp / Q28:** In t185u Gerry said Mom and Dad speak through the hab, so their lamp lights, including Dad's sayings tagged "Dad says". Rev 2 instead says the white lamp lights **only for recorded playback**, and **[DAD MEMORY] never lights it**. Dad's intercom in B15 is live, not recorded. This needs reconciling with Q28.
3. **Banned words:**
   - "lesson" appears in KAY's quiz explanations (B2, MED, B5, B9, B11, B15), in the cast table ("general lessons only") and in Pool 2 notes. The reserve pilot saying is "CHECKLISTS ARE WRITTEN IN LESSONS".
   - "lecture" appears in the cast table ("hates lectures", "Refuses to lecture").
   - "module" is used only for hardware (Build 12 lander modules, thermal sensor module), not for teaching.
   - "homework", "class" and "chapter" are not used.
4. **All caps in dialogue** (standing rule: none):
   - Yohan: "BURIED TREASURE!", "HELLO EARTH! IT'S YOHAN! WE HAVE PEANUT BUTTER!", "FIVE HUNDRED KILOS?!", "HEY! MY SENSOR-FOAM PACKAGE SURVIVED!!", "YEEEEAH!! HOO-YAH!!"
   - Avi: "WOOHOO!!", "WHOA!"
   - Emphasis caps: "BOTH", "NOT", "EXACTLY", "ONLY", "STAGING!!", "LOWER, FASTER", "LAST", "FASTER—supersonic", "FREEZING COLD", "OPEN / AND".
5. **Lines opening with a name** (standing rule: never):
   - Avi: "Yohan, why do you have a shovel?", "Yohan! Stop breathing…", "Yohan! Give me that gel pack!", "Yohan, do you have any idea…", "Yohan, you actually snuck…"
   - Yohan: "Avi… my forehead…", "KAY made me wear cryo gloves…"
   - Dad: "Avi...? Hey, kid…"
6. **Earlier scripts vs Rev 2:**
   - Our draft Build 1 ending quiz ("Find the direction that's pulled hardest…") and bridge (CO₂ trending up overnight) are replaced. Road Mapping is now Sol 2 morning, before Yohan's reveal, and the Got It right answers differ throughout.
   - The Build 2 options are now chemical cartridges vs garden (plus the backup-scrubber choice), not LiOH / regenerable bed / living loop.
   - The Build 1 alarm "Two kilopascals per minute" isn't in Rev 2. Build 1's alarm reads "PRESSURE DROP: 88 kPa → 84 kPa".
   - Yohan is revealed right after Road Mapping, which settles our earlier open question on where his reveal starts.
   - The lander-tank conflict is resolved by the split tanks.
7. **Numbering:** 15 builds. Our earlier scripts called old Builds 8–14 by the old numbers; map them as old n → new n+1 from Build 8 on.
8. **Internal inconsistencies in the doc:**
   - P-MOM lists "Builds 2, 9, and 12", which doesn't match where the reminders actually play.
   - J-MOM4 sunscreen is RESERVE, but Build 3 uses a sunscreen reminder.
   - The header says decisions through 5:30 PM ET; the footers say 5:58 PM ET.
   - Build 9 R-01 closure cost "+5 sols" vs the heavier-choice line "+4 sols or −2 extra parts".
   - Build 1's parts line says "if short after inventory", while the panel rules say the panel opens only after Road Mapping and after Yohan's Interlude.
9. **Origin Stories and Evening Stream:** mandatory vs optional is set, but the script doesn't include Origin Story text.
10. **Yohan's Interlude** is titled "Yohan's Interlude (Meet Yohan & Ada)" in the doc. Gerry's note called it "Yohan's Comic Interlude".
