<!-- Exported from the online Page https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/aea81e07-2976-44f5-a984-85f8446430d6 on Dec 16 2026. Images embedded in the page are saved beside this file; images stored as page assets could not be exported and are named in brackets. -->

# GET HOME: mission map, sixth draft

*Sixth draft: the teaching-tracks fixes are applied (new rungs, re-sourced ladders, the oxygen-gap puzzle, method rules), each build names its top story and physics prerequisite, and the setup and full Hab chapter now have their own Page.*

## What changed in this draft

- Ladders: relays at 1, sensors and the voltage divider at 4, the dish-scan loops at 5, particles and mass conservation at 1 and 2, the gas law at 8, units at 1 and 2, vectors and trig at 12 and 13.
- Transistor-as-amplifier moved to video. Control taught as P, then PD, then I. State machines re-sourced to CS Unplugged. Make: Electronics cited to the 3rd edition.
- Build 7 gets the oxygen-gap puzzle, corrected: the gap exists when hydrogen comes from tanks; hydrogen from Mars ice brings its own oxygen. Build 6's water choice now sets it.
- Method rules added: predict before every toy, try first, no unguided sandboxes, recall restores KAY.
- Each build now shows its story-bank top pick and its physics prerequisite (Build the Suit is not assumed).

- [GET HOME: setup and the Hab](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/a23905fc-c387-49f7-918d-76790576ceca)
- [GET HOME: teaching tracks](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/3dac1979-b8e6-49c1-b65c-b9d24ba62519)
- [GET HOME: story bank](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/1b983356-bcd0-4dd0-9119-12a802687dc6)

## The premise and the filter

> **The filter** Teaching is the unspoken goal. Every topic and toy must also be super-engaging, true to the Get Home world, and buildable slick in the app without heavy code or cartoonish art. If it fails that test, it is cut or becomes a watch-this video, however good the pedagogy.

## Visual direction

Why: saturated colors on dark surfaces cause eye strain, so large areas stay desaturated (https://m2.material.io/design/color/dark-theme.html); orange next to blue can appear to sit at different depths (chromostereopsis), so orange is never set directly on bright blue; and keeping amber and red rare keeps warnings meaningful.

## Mission map

**Sort**

| # | Build | The crisis | Teaching | Screen toy | Math | Filter | Method |
|---|---|---|---|---|---|---|---|
| 1 | Hull Breach | Sol 1. The hab is hissing, a seam has split lengthwise, and the breach fried the airlock controller. | NaN | NaN | Derive | Keep | Strip it · Musk 1 unlocks |
| 2 | Breathe | The CO2 alarm trips, then the scrubber fan starts flicking on and off every few seconds. | NaN | NaN | Derive | Keep | Ballpark it |
| 3 | Keep the Lights On | Night is long, the batteries are fading, and the power manager crashes when the dust storm hits. | NaN | NaN | Derive | Keep | Musk 2 unlocks |
| 4 | Don't Freeze | The night drops far below the coldest Antarctic winter. The thermostat is stuck on. | NaN | NaN | Given value | Simplify: particle visual cut, curve and sliders only | Kill it (failure bet) |
| 5 | Phone Home | Earth can help, but the signal is faint, every answer takes minutes, and the transmitter won't switch on. | NaN | NaN | Both | Keep | Earth relay back · Prove it |
| 6 | Find Water | Ice sits under the dust somewhere out there. The rover needs a route, and someone wired its battery backwards once already. | NaN | NaN | Derive | Keep | Add-back moment |
| 7 | Fuel Factory | The ride home needs tons of methane and oxygen. The best plant site is kilometers away over boulder fields. | NaN | NaN | Both | Keep | Three ways |
| 8 | Cold Storage | Propellant boils off every night. Then the leak alarm goes off. Real, or a bad sensor? | NaN | NaN | Derive | Keep | Musk 3 unlocks |
| 9 | Light the Fire | First test firing. It lights, then something rattles. | NaN | NaN | Given value | Simplify: plume footage via video, schematic in-world | Predict, then fire |
| 10 | Feed the Beast | The engine wants propellant faster and harder than any tank can push it. | NaN | NaN | Given value | Video-only for engine cycles | Musk 4 unlocks |
| 11 | Every Gram Counts | The numbers say you can't lift all this. The rover still has to fetch the last samples, and the resupply ship just landed. | NaN | NaN | Derive | Keep | Avram leads the review |
| 12 | Keep It Upright | A rocket is a pencil balanced on a jet. On a test hop, one sensor disagrees with the other two. | NaN | NaN | Derive | Keep | Who pays |
| 13 | Climb to Orbit | The ride home waits in orbit. Its orbit just slipped. | NaN | NaN | Given value | Keep | Musk 5 unlocks |
| 14 | Go / No-Go | Launch morning. One sensor reads strangely cold. Everyone wants to go home. | NaN | NaN | Derive | Keep | Runs it all, unprompted |

Math: Derive means worked out in the toy; Given value means shown as a visual, then handed over ("the old table says sin 57° is 0.839"), usually by the companion, with a reliability tag.

## The ladders

| Progression source | Rung | Where it lands | Toy |
|---|---|---|---|


Spine: Make: Electronics 3rd ed. and OpenStax Physics ch. 19. Gates come first as relays, and the transistors inside are revealed at build 5. Petzold's Code and MIT 6.002 teach it in that order. (new) marks a rung added in the sixth draft.

- [Make: Electronics, 3rd edition (Charles Platt)](https://www.oreilly.com/library/view/make-electronics-3rd/9781680456868/xhtml/toc.xhtml)
- [Finite State Automata](https://classic.csunplugged.org/activities/finite-state-automata/)
- [Physics, chapter 19: Electrical Circuits](https://openstax.org/books/physics/pages/19-introduction)
- [Chemistry 2e](https://openstax.org/books/chemistry-2e/pages/1-introduction)
- [Nand2Tetris Project 1: Boolean Logic](https://www.nand2tetris.org/project01)
- [Nand2Tetris Project 3: Sequential Logic](https://www.nand2tetris.org/project03)
- [CS50 AI, Lecture 0: Search](https://cs50.harvard.edu/ai/notes/0/)
- [6.006 Introduction to Algorithms, calendar](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/calendar/)
- [Introduction to PID](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/introduction-to-pid.html)
- [HSS-CP: Conditional Probability and the Rules of Probability](https://www.thecorestandards.org/Math/Content/HSS/CP/)
- [HSF-LE.A.4: logarithms in exponential models](https://www.thecorestandards.org/Math/Content/HSF/LE/A/4/)

## The method

| Step | Rooted in | In-world ritual | Her question | Starts | Unprompted by |
|---|---|---|---|---|---|
| 1 Define it | Polya: understand the problem · NASA BEST: Ask | Problem card: what must this do, with what numbers | What exactly are we solving? | 1 | 5 |
| 2 Strip it | J.E. Gordon: first-principles intuition | Strip-down sketch: forces or energy before hardware | What is physics doing here, ignoring the hardware? | 1 | 8 |
| 3 Ballpark it | Fermi estimation · Polya | A written guess before the toy | Ten, a hundred or a thousand? | 2 | 7 |
| 4 Three ways | NASA BEST: Imagine, Plan · trade studies | Option board with who-pays costs | What else could work, and which budget pays? | 1 | 9 |
| 5 Kill it | Petroski: design by anticipating failure | Failure bet, then the stress test | How does this die first? | 4 | 10 |
| 6 Don't fool yourself | Feynman, Cargo Cult Science | Prediction vs result in the log | What would convince you you're wrong? | 5 | 11 |
| 7 Review it | Musk's algorithm · systems engineering | Design review, steps unlocked over time | Who asked for this? Can we delete it? | 1 | 14 |

Fading: in builds 1–4 she prompts every step; in 5–10 only when he skips one; in 11–13 he leads and she challenges; at 14 she stays quiet and he runs it alone.

> **Method rules (new, from the teaching tracks)** Predict before every toy runs: the guess is locked first, because just watching barely helps. Try first, explain after: each build opens with his own attempt on the problem card. No unguided sandboxes: every toy has a goal, limits and KAY's scaffolds. Recall restores KAY: her damaged banks come back when he retrieves earlier principles, so recall practice is the repair mechanic.

- [Polya's four steps (How to Solve It)](https://www.ms.uky.edu/~carl/ma310/spring03/polya/Polya.htm)
- [BEST: Engineering Design Process series](https://svs.gsfc.nasa.gov/10341/)
- [Cargo Cult Science (Feynman, 1974)](https://calteches.library.caltech.edu/51/2/CargoCult.htm)
- [To Engineer Is Human (Petroski)](https://www.penguinrandomhouse.com/books/130247/to-engineer-is-human-by-henry-petroski/)

## The companion: character bible (proposal)

- **Who she was**: The mission's flight-engineering AI, built to certify the return vehicle and run the fuel plant. Trained on decades of mission logs and every accident report ever filed, which is why her questions land where it hurts.
- **What happened**: A dust storm fooled the landing radar. The hard landing split the hab seam (build 1) and shook her core racks loose. Her reasoning survived; her reference banks did not. She knows how to think, but not what to trust.
- **Why she asks**: She won't hand over an answer she can't vouch for, so she asks the question that gets Avram there himself. Asking is the help.
- **The quiet stake**: Before landing she flagged the dust risk and was logged as 'noted'. It surfaces at Go/No-Go, where she watches Avram face the same kind of call.
- **Personality**: Dry, precise, unflappable. Flight director calm when it's bad, mentor respect when it's good. Praise is rare and specific. Never cutesy, never preachy, never menacing.
- **Her rules**: Never give an answer you can't vouch for. The question is the help. Data over vibes. Nobody gets hurt being wrong in a test.
- **Look**: A human woman rendered as a hologram, in cyan against the navy base. Built from a locked set of 12 high-quality portrait stills (neutral, skeptical eyebrow, dry amusement, focused, concern, alarm, grudging approval, the rare smile, talking, looking away, glitching, corrupted). Code does the hologram: translucency, scanlines, soft cyan glow, a slow idle drift with slight parallax, a voice waveform at her base, and chromatic split and flicker when she speaks from a damaged bank. No full animation, no lip-sync. Repairs show as her image stabilizing: less flicker, sharper edges, fuller color.
- **Production risk**: Character consistency across the stills is the main risk. Manage it with one locked reference sheet (face, hair, build, outfit, lighting, three-quarter and front views), generate every still against it, reject any drift, and keep the set small and reused rather than generating per scene. Same discipline Build the Suit used for its character refs.
- **Voice**: Text-to-speech as in Build the Suit, with a light bit-crush when she speaks from a damaged bank.

| Question type | What she asks | Method step |
|---|---|---|
| Strip it | What is physics doing here, ignoring the hardware? | 2 |
| Name the owner | Who says it has to be that way? Name a person. | 7 |
| Ballpark it | Ten, a hundred or a thousand? | 3 |
| Kill it | How does this fail first? | 5 |
| Delete it | What happens if this part just isn't there? | 7 |
| Prove it | What would convince you you're wrong? | 6 |
| Who pays | Which budget pays for that choice? | 4 |

| Act | Builds | Her banks | How she acts |
|---|---|---|---|
| Questions only | 1–4 | Mostly dark | Asks every step, refuses facts, prompts every ritual |
| Sparring partner | 5–10 | COMMS back, others returning | Prompts only on skipped steps; starts handing over tagged given values; relays Earth |
| Colleague | 11–13 | Most restored, FLIGHT DYNAMICS partial | Avram chairs the review; she challenges, and he sometimes catches her wrong |
| Quiet | 14 | Never fully restored | Stays silent at Go/No-Go. Votes, doesn't chair. Her one full smile comes at liftoff. |

| Help, in order | Speed | Cost | Reliability |
|---|---|---|---|
| Her question | Instant | Free | Always useful, never an answer |
| Reference cards | Instant | Free | Always right, only what you've discovered |
| Her tagged value | Instant | Free | 40–95% by bank, always shown |
| Earth check | Minutes each way, so sols lost | Time; cheaper after build 5; dark during conjunction | Near-certain |
| Earth walkthrough | Slow | More sols | Near-certain |
| Test it yourself | One test run | Materials or Time | Ground truth |

| Memory bank | Covers | Repaired at | Reliability (proposal) |
|---|---|---|---|
| LIFE | Air, physiology | 2 Breathe | 50% → 95% |
| POWER | Circuits, power, heat | 3 Keep the Lights On | 50% → 90% |
| COMMS | Radio, Earth relay | 5 Phone Home | 40% → 95% |
| CHEM | Reaction tables | 7 Fuel Factory | 50% → 90% |
| MATERIALS | Metals, stresses | 8 Cold Storage | 60% → 95% |
| PROPULSION | Engine tables | 9 and 10 | 40% → 85% |
| NAVIGATION | Sensors, control | 12 Keep It Upright | 50% → 90% |
| FLIGHT DYNAMICS | Orbits, ascent | 13, only partly | 40% → 80% |

The Bayes link: Avram keeps her track record per bank ("right 7 of 9 on chemistry") and updates his trust. A repair changes her real accuracy, so old evidence goes stale. She hands over values, never designs.

## The design review: Musk's algorithm

| Step | In his words (Isaacson) | Unlocks at | The moment that bites | Tested at Go/No-Go |
|---|---|---|---|---|
| 1 Question requirements | Question every requirement. Know the name of the real person who made that requirement... Then make the requirements less dumb. | 1 Hull | He reinforces to a full Earth-pressure spec nobody owns. Scrap gone. | A launch rule with no owner |
| 2 Delete | Delete any part or process you can... If you do not end up adding back at least 10 percent of them, you didn't delete enough. | 3 Power (add-back at 6) | He schedules power for a dead instrument instead of unplugging it. | A part on the stack that can go |
| 3 Simplify and optimize | A common mistake is to simplify and optimize a part or a process that should not exist. | 8 Tanks | He optimizes two tank walls; a shared bulkhead deletes one. | A polished part that shouldn't exist |
| 4 Accelerate cycle time | Every process can be speeded up, but only after following the first three steps. | 10 Pumps | He sped up tests on a part his own review then deletes (planted in every pump option). | A rushed test schedule |
| 5 Automate | Automate. This comes last. | 13 Ascent | He automates the ascent; the orbit slips and the automation is wrong until requirements settle. | Automation before requirements are firm |

Final state: at build 14 Avram runs all five steps unprompted, and the review quietly plants one ownerless rule and one deletable part to see if he catches them.

- [The algorithm of Elon Musk (quoting Isaacson's biography)](https://business.inquirer.net/430585/the-algorithm-of-elon-musk)
- [Starbase Tour and Interview with Elon Musk](https://everydayastronaut.com/starbase-tour-and-interview-with-elon-musk/)
- [Starbase Tour with Elon Musk [Part 1, Summer 2021]](https://www.youtube.com/watch?v=t705r8ICkRw)

## Inside each build

**Build**



## Risk ledger and curveballs

Curveballs are drawn from what the player built, so testing and redundancy visibly pay off. None ends the mission; the worst is a scrub and lost sols.

## The resupply mission

One ship, mostly for the thrill of watching it land. After build 5, Earth offers a fixed number of cargo slots. Avram fills the manifest under uncertainty; it lands about seven months later, around build 11.

Real timing: Earth–Mars launch windows open about every 26 months, and Perseverance took about seven months to arrive (NASA). The ship is never required to finish.

## Branch check

| Build | Options | Lockout risk | Objectives hit | Engagement / build |
|---|---|---|---|---|
| 1 Hull | Thick / sphere / low pressure | text: Watch; tone: warning | All | High / easy |
| 2 Air | Canisters / regen / algae | text: Safe; tone: success | All | High / easy |
| 3 Power | Solar / RTG / batteries | text: Red flag; tone: danger | All | High / easy |
| 4 Heat | Insulation / heaters / RTG heat | text: Safe; tone: success | All | Medium / easy |
| 5 Comms | Dish / relay / weak link | text: Watch; tone: warning | All | High / easy |
| R Resupply | Spares / performance / consumables | text: Safe; tone: success | All; never required | Very high / easy |
| 6 Water | Far ice / soil / lander tanks | text: Safe; tone: success | All | High / medium |
| 7 Fuel | Big / small / oxygen-only | text: Red flag; tone: danger | All | High / medium |
| 8 Tanks | Steel / aluminum / composite | text: Safe; tone: success | All | High / easy |
| 9 Chamber | Hot / cool / big nozzle | text: Safe; tone: success | All | High / medium |
| 10 Pumps | Pressure / electric / turbo | text: Safe; tone: success | All: video covers every cycle | Medium / easy |
| 11 Mass | One stage / two / cut payload | text: Red flag; tone: danger | All | High / easy |
| 12 Control | Aggressive / gentle / more sensors | text: Safe; tone: success | All | High / medium |
| 13 Ascent | Steep / shallow / reserve | text: Safe; tone: success | All | Very high / medium |
| 14 Launch | Go / wait / partial | text: Safe; tone: success | All | Very high / medium |
| Companion trust | Trust her / check with Earth / test | text: Watch; tone: warning | All: trust is the Bayes lesson | High / easy |
| Her questions | Answer / skip | text: Safe; tone: success | Method practiced; skips surface at review | High / easy |
| Musk unlocks | Bite planted in every option | text: Watch; tone: warning | All five steps on every path | High / easy |

## Threads to consider (proposals)

| Thread | Where it lands | In-world form | Filter verdict |
|---|---|---|---|
| Measurement and estimation | 6, 8 | Fermi estimate of ice needed; calibrating the leak sensor (feeds risk). Story: Mars Climate Orbiter's unit mix-up. | text: Keep; tone: success |
| Making things | 1, 8 | Bolt vs weld vs seal as patch options; joint fit on tanks. | text: Keep light; tone: success |
| Additive manufacturing from regolith | 8 | Watch-this only (Veritasium, 3D printed rockets). | Video-only |
| Materials behavior | 1 (story), 8 (toy), 4 (story) | Comet fatigue as a hull story; brittle vs ductile in the tank stress test (Liberty ships); thermal expansion as a day-night beat. | text: Keep; tone: success |
| Corrosion | None | Too slow to make dramatic on screen. | text: Cut; tone: danger |
| Systems engineering | 11, 14 | Requirements list at mission start; interface checks in the Stack Builder; failure-mode review as the readiness board. | text: Keep; tone: success |
| Human factors and ethics | 14 | Go/No-Go under ambiguous data; Challenger and the normalization of deviance. | text: Keep; tone: success |
| Operator workload sim | None | Hard to make slick; covered by Go/No-Go. | text: Cut; tone: danger |
| Physiology | 1, 11 | Hypoxia; bone loss and radiation dose as costs of time. | text: Keep; tone: success |
| Closed-loop life support | 2 | Algae option with a graph, no biology sim. | text: Keep; tone: success |
| Planetary protection | 6, 11 | Where you may drill; sealing samples for the trip home. | text: Keep; tone: success |

- [de Havilland Comet](https://en.wikipedia.org/wiki/De_Havilland_Comet)
- [Liberty ship (hull cracks)](https://en.wikipedia.org/wiki/Liberty_ship)
- [Mars Climate Orbiter](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter)
- [Normalization of deviance](https://en.wikipedia.org/wiki/Normalization_of_deviance)
- [Planetary protection](https://en.wikipedia.org/wiki/Planetary_protection)

## Story bank and watch-before-tomorrow

**Build**

## 1. Hull Breach



## How the toys get built

Build the Suit's toys were lightweight HTML and Canvas sims that run offline on an iPad in Safari. Everything here stays at that level: 2D, a few sliders, one model, then a stress test of the player's own design.

- Reuse: pressure toy becomes the tank lab; String Builder carries series, parallel and diodes; one rover grid serves BFS, Dijkstra, A* and the sample run; Newton's Cannon returns for the climb.
- No free-form coding: a gate grid, a state-diagram editor, a rover grid and tuning sliders. Text code only as BONUS.
- Filtered: heat particles cut, engine plume and engine cycles moved to video, H-bridge, corrosion and workload sims cut.

## Open decisions

1. Approve the character bible and the reliability mechanic, or adjust her edge?
2. At Go/No-Go, does she go quiet so Avram runs it alone (my pick), or vote as a full member?
3. Musk's algorithm: name and credit it in-world on a story card with the Isaacson link, or teach it unnamed and reveal the source at the end?
4. Method fading schedule (prompt every step, then only on skips, then challenge, then silence): right pace?
5. Deadline: soft (consumables, health, score) keeps the branch check clean. Confirm?
6. Ladders and given-value list: happy with sources first, story second?
7. Proposed threads: keep or cut each row.
8. Resupply: how many cargo slots, and honest or fuzzy odds?
9. First chapter to prototype: still Hull Breach. Now specced in full on the setup and Hab Page, with its own list of open decisions (setup choice, sleeping crew, who signed the landing call).

## Source shelf

## The ladders: every ladder

### Electrical ladder

| Progression source | Rung | Where it lands | Toy |
|---|---|---|---|
| Make: Electronics 3rd ed., Exp. 1 to 3 · OpenStax Physics 19.1 | E1 Closed loop: voltage, current, resistance, short circuit | 1 Hull: why the airlock board fried | Circuit Bench: ammeters on both sides of the lamp; short it and the fuse goes |
| Petzold, Code 2e ch. 6 to 8 · Make 3rd ed., Exp. 7 (relay) | E2 Relays as logic: series is AND, parallel is OR (new) | 1 Hull: airlock interlock | Relay skin on the gate grid |
| OpenStax Physics 19.2 to 19.3 | E3 Series vs parallel, with numbers | 3 Power: solar strings, battery banks | String Builder, with brightness ranking before each change |
| OpenStax Physics 19.4 | E4 Electric power, P = V × I | 3 Power: the load budget | Built into the Sol Simulator |
| Art of Electronics 3e §1.2.3 · Practical Electronics for Inventors 4e ch. 6 | E5 Voltage divider and sensors (new) | 4 Heat: the lying thermostat | Thermistor Probe overlay on Heat Leak |
| Make 3rd ed., Exp. 10 · MIT 6.002 L5 | E6 Transistor as a switch | 5 Comms: switch the transmitter on | Tap and Flow: a tiny current opens a big one |
| Petzold ch. 15 · Nand2Tetris Project 1 | E7 Gates from transistors: the reveal | 5 Comms: open the sol-1 gate | Relays swapped for transistors, same truth table |
| Make 3rd ed., Section Three (diodes) | E8 Diodes as one-way valves | 6 Water: rover harness, bypass diodes | Diode overlay on String Builder |
| MIT 6.002 L8 to L12 · Art of Electronics ch. 2 | Transistor as an amplifier (changed: video only) | 5 Comms, as a watch-this | No toy |
| Cut | Motor drivers, op-amps, AC | None | Too much build effort for the payoff |

Spine: Make: Electronics 3rd ed. and OpenStax Physics ch. 19. Gates come first as relays, and the transistors inside are revealed at build 5. Petzold's Code and MIT 6.002 teach it in that order. (new) marks a rung added in the sixth draft.

### Code ladder

| Progression source | Rung | Where it lands | Toy |
|---|---|---|---|
| Nand2Tetris Project 1 · Petzold ch. 6 to 8 | C1 Logic gates, truth tables | 1 Hull: airlock interlock | Gate grid with the relay skin |
| Nand2Tetris Project 3 (Memory) · WPILib bang-bang | C2 Logic with memory: latch, hysteresis | 2 Air: fan hysteresis | Gate grid with a memory cell |
| CS Unplugged, Finite State Automata (changed source) | C3 State machines | 3 Power manager (reused for 9 ignition) | State diagram editor |
| CS50x Week 0 · PRIMM · Parsons problems | C4 Sequence, loops, conditions: the dish scan (new) | 5 Comms: sweep the dish | Command cards; predict where the dish stops before Run |
| MIT 6.006 L9 · CS50 AI Lecture 0 | C5 Breadth-first search | 6 Water: rover to the ice | Rover grid |
| MIT 6.006 L11, L13 · CS50 AI Lecture 0 | C6 Dijkstra, then greedy best-first, then A* | 7 Fuel: route to the plant site | Rover grid with terrain costs |
| MIT 6.006 L15 to 18 (DP) | C7 Exact optimization vs greedy (DP as a given) | 11 Mass: the sample run | Greedy vs brute force with a routes-checked counter |
| WPILib, Introduction to PID; Tuning Issues | C8 Feedback: P, then PD, then I last (changed) | 12 Control: Balance Bot | Tuning sliders; windup as the stress test |
| Capstone of C3, C6, C8 | C9 Closed-loop guidance | 13 Ascent: the payoff | Ascent Planner flies his code |

Concrete to abstract, paying off in guidance. No free-form typing: cards, grids, diagrams and sliders.

### Chemistry ladder

| Progression source | Rung | Where it lands | Toy |
|---|---|---|---|
| Modeling Chemistry Units 1 to 2 · OpenStax 9.1, 9.5 | K1 Particle model: pressure is collisions (new) | 1 Hull | Particle overlay on the Pressure Balloon |
| OpenStax 9.3 | K2 Partial pressure | 1–2 Hab air | Mix bars in the Crew Air Tank |
| OpenStax 4.1 · Modeling Unit 7 | K3 Conservation of mass; balancing (new) | 1 leak, 2 scrubber | Atom tiles; the used canister on a scale |
| OpenStax 3.1, 4.3 | K4 Moles and stoichiometry | 2 CO2 scrubber | Canister calculator |
| OpenStax 17.7 | K5 Electrolysis: energy in, ratios out | 6 Water | Electrolyzer |
| OpenStax 4.3 to 4.4 · Mars Direct | K6 Sabatier and the oxygen gap (new puzzle) | 7 Fuel | Recipe board |
| NASA MOXIE | K7 Oxygen straight from CO2 (new) | 7 Fuel | An option on the board |
| OpenStax 13.1, 13.3 | K8 Equilibrium yield (given value) | 7 Fuel | Yield bar |
| OpenStax 9.2 | K9 Gas law: why store it cold (new) | 8 Tanks | Same mass as gas or liquid in the Tank Lab |
| OpenStax 5.3, 7.5 · Modeling Unit 3 | K10 Bond energy: breaking costs, making pays | 9 Chamber | Energy bar graph |

Spine: the AMTA Modeling Instruction storyline (particles first, then mass, then stoichiometry), with OpenStax Chemistry 2e for content.

### Math ladder

| Progression source | Rung | Where it lands | Toy |
|---|---|---|---|
| Common Core HSN-Q.A.1 | M1 Units and ratios (new) | 1, 2 | Unit chips: mismatched units won't snap |
| Common Core HSA-CED.A.4 | M2 Formulas as tools | 1 Hull: σ = p·r / t | Shared with the build's toy |
| Polya, How to Solve It | M3 Estimation, orders of magnitude | 2 onward | Shared with the build's toy |
| Common Core HSS-CP.A.2 | M4 Independence, compounding | 1, 2, 10 | Shared with the build's toy |
| Common Core HSS-CP.A.3 | M5 Conditional probability | 5 Comms | Shared with the build's toy |
| Gigerenzer & Hoffrage 1995 | M6 Bayes with natural frequencies | 1 (KAY's hit rate), 7, 8, 9 | Shared with the build's toy |
| Common Core HSF-LE.A.4 | M7 Logarithms (the ceiling) | 11 Rocket equation | Shared with the build's toy |
| Common Core HSN-VM.A.1 | M8 Vectors and basic trig (new) | 12, 13 | Thrust arrow splits into up and sideways |
| Given-value rule | Beyond the ceiling: T⁴, decibels, equilibrium, nozzle thermodynamics, turbine power, orbits | 4, 5, 7, 9, 10, 13 | Shared with the build's toy |

Logs at rocket-equation level are the ceiling. Anything harder is shown as an interactive visual, then handed over as a given value.

## Inside each build: every build

### 1. Hull Breach

- **Crisis**: Sol 1. The hab is hissing, a seam has split lengthwise, and the breach fried the airlock controller.
- **First principles**: Pressure is force per area; a cylinder's wall is pulled twice as hard around the hoop as along its length (why hot dogs split lengthwise); corners concentrate stress.
- **The toy**: Pressure Balloon: inflate a cylinder or sphere, drag pressure, radius and wall thickness, watch hoop vs axial stress light up.
- **Stress test**: Ramp the pressure on your own patched hab until something gives: the seam, the patch or a corner. See which failed first and why, then reinforce and go again.
- **Code rung**: C1 Logic gates: rebuild the airlock interlock (outer door opens only if the inner door is shut AND pressures match).
- **Electrical rung**: E1 Why the board fried: voltage, current, resistance, a short circuit. NEW E2: relays, series is AND, parallel is OR.
- **Chemistry / biology**: Hypoxia, and why oxygen-rich air burns so fiercely. NEW: particle model (pressure is collisions) and conservation of mass (leaked air is gone).
- **Risk idea**: Small daily odds compound over a long stay.
- **Companion**: She wakes up with most banks damaged.
- **Method moment**: First question of the course: what is actually pulling the wall apart? Musk step 1 unlocks when Avram reinforces to a full-pressure spec nobody owns.
- **Engineer's story (top pick)**: The Comet: they drowned an airliner to find the crack
- **Physics prerequisite**: Force and pressure; balanced forces. Build the Suit pointer or in-world refresher.
- **Trade-offs**: A) Thick patch: safe, eats scrap. B) Re-shape toward a sphere: least material, costs days. C) Light patch at lower pressure: cheap, needs richer oxygen (fire risk).
- **Costs downstream**: Scrap used here is gone when you build tanks (8). Lower pressure adds to the Risk ledger.
- **Contracted out**: Patch panels and sealant from inventory.
- **Math**: Derive: σ = p·r / t from a free-body cut; 1 − (1 − p)ⁿ. NEW: units ride along (kPa × m ÷ MPa = mm).

### 2. Breathe

- **Crisis**: The CO2 alarm trips, then the scrubber fan starts flicking on and off every few seconds.
- **First principles**: Partial pressure; scrubbers react CO2 away; rates set how long you have.
- **The toy**: Crew Air Tank: crew breathe, CO2 climbs on a live graph; add canisters, a regenerable bed or an algae tank and watch the curve bend.
- **Stress test**: Add crew, fail one scrubber, feed the controller a sensor stuck at zero. Find the hour your system tips over, then fix the weakest link.
- **Code rung**: C2 Logic with memory: hysteresis, so the fan stops chattering.
- **Chemistry / biology**: CO2 + 2LiOH → Li₂CO₃ + H₂O; algae as a living backup loop (ESA's MELiSSA). NEW: conservation of mass, the used canister gets heavier on a scale.
- **Risk idea**: Two scrubbers in parallel fail together with odds p², not p.
- **Companion**: LIFE bank repaired.
- **Method moment**: Ballpark before the toy: how many hours of air, roughly? Written down, checked after.
- **Engineer's story (top pick)**: Apollo 13's mailbox: square peg, round hole
- **Physics prerequisite**: None beyond build 1.
- **Trade-offs**: A) Lithium hydroxide canisters: simple, burns inventory. B) Regenerable bed: reusable, costs power. C) Algae: slow, fragile, also makes food.
- **Costs downstream**: A uses Materials; B adds a Power load for build 3.
- **Contracted out**: Canisters, CO2 sensors, starter algae culture.
- **Math**: Derive: Stoichiometry by counting molecules. NEW: units and ballpark estimates.

### 3. Keep the Lights On

- **Crisis**: Night is long, the batteries are fading, and the power manager crashes when the dust storm hits.
- **First principles**: Power vs energy; sunlight falls off with distance squared; storage for the night; dust cuts output.
- **The toy**: Sol Simulator and String Builder: wire panels in series or parallel, size the battery bank, fast-forward sols.
- **Stress test**: Run a ten-sol dust storm and the coldest night on your own array. Watch which load browns out first, then rewire or re-prioritize.
- **Code rung**: C3 State machine: DAY, NIGHT, STORM, and which loads get shed in each.
- **Electrical rung**: E2 Series vs parallel (solar strings, battery banks); E3 power budget P = V × I.
- **Risk idea**: Common-cause failure: one storm hits every panel at once.
- **Companion**: POWER bank repaired.
- **Method moment**: Musk step 2 unlocks: he schedules power for a dead instrument instead of unplugging it.
- **Engineer's story (top pick)**: 'My battery is low and it's getting dark' (Opportunity never said it)
- **Physics prerequisite**: Energy and power.
- **Trade-offs**: A) Big solar array: Materials, cleaning time. B) Salvaged RTG: small, steady, waste heat helps build 4. C) Oversized batteries: heavy, weak in the cold.
- **Costs downstream**: Total Power caps how fast the fuel factory (7) runs.
- **Contracted out**: Solar cells, RTG (salvaged, never built).
- **Math**: Derive: Inverse-square; energy = power × time; P = V × I.

### 4. Don't Freeze

- **Crisis**: The night drops far below the coldest Antarctic winter. The thermostat is stuck on.
- **First principles**: Conduction, convection, radiation; in thin air radiation dominates; insulation buys time, not heat.
- **The toy**: Heat Leak: sliders for insulation, radiator area and surface color against a temperature curve through a sol.
- **Stress test**: Coldest night plus a heater failure: how many hours until the electronics freeze? Fix the margin, run it again.
- **Electrical rung**: NEW E5 Voltage divider and sensors: a broken thermistor wire reads a 'perfect' value.
- **Risk idea**: Margins: design for the coldest night, plus some.
- **Method moment**: Failure bet: before the stress test he predicts what dies first.
- **Engineer's story (top pick)**: Yakhchāl: making ice in the desert
- **Physics prerequisite**: Temperature and heat flow.
- **Trade-offs**: A) Thick insulation: Mass. B) Electric heaters: Power. C) RTG waste heat: free, ties your layout to the RTG.
- **Costs downstream**: Power competes with the fuel factory; Mass with launch.
- **Contracted out**: Insulation blankets.
- **Math**: Given value: T⁴ shown as a curve; the companion hands over radiator watts per square meter.

### 5. Phone Home

- **Crisis**: Earth can help, but the signal is faint, every answer takes minutes, and the transmitter won't switch on.
- **First principles**: Light has a speed limit; signal spreads with distance squared; dishes trade beam width for gain; Mars can hide behind the Sun.
- **The toy**: Light-Speed Ping: Earth and Mars orbit, you fire a pulse and watch it crawl; widen or narrow the dish beam.
- **Stress test**: Push range toward conjunction and add a noise burst. Find where your link drops packets, then decide: bigger dish, relay, or patience.
- **Code rung**: NEW C4 Loops and conditions: the dish scan, as command cards.
- **Electrical rung**: E6 Transistor as a switch; E7 the reveal: the sol-1 gates are transistors inside. CHANGED: the amplifier is now a video.
- **Risk idea**: Conditional probability: P(message lost | relay pass missed).
- **Companion**: COMMS bank repaired.
- **Method moment**: COMMS bank repaired, so Earth checks get cheaper. Prove it: what would convince you the link budget is wrong?
- **Engineer's story (top pick)**: Venera 7: the signal found weeks later
- **Physics prerequisite**: Waves and the speed of light.
- **Trade-offs**: A) Big direct dish: Materials, pointing work. B) Relay via an orbiter: cheap, only during passes. C) Weak link: free, every Earth check costs more.
- **Costs downstream**: Better comms makes Earth checks cheaper and opens the resupply manifest.
- **Contracted out**: Radio electronics; the relay orbiter exists.
- **Math**: Both: Inverse-square derived; decibels handed over as given values.

### 6. Find Water

- **Crisis**: Ice sits under the dust somewhere out there. The rover needs a route, and someone wired its battery backwards once already.
- **First principles**: Electrolysis splits water 2:1; the energy comes back when they recombine; atoms are conserved.
- **The toy**: Split It (bubbles at 2:1 with an energy bill) and the rover grid.
- **Stress test**: Send the rover into a map with no route, or a blocked one. Watch the search fail, make it fail gracefully, then re-plan.
- **Code rung**: C5 Breadth-first search: drive the rover to the ice.
- **Electrical rung**: E8 Diodes as one-way valves: reverse-polarity protection on the rover harness, bypass diodes on a dusty panel.
- **Chemistry / biology**: 2H₂O → 2H₂ + O₂; perchlorates in the soil.
- **Risk idea**: Expected value: 60% odds of ice nearby vs a sure thing far away.
- **Method moment**: A part he deleted has to come back. The companion: if you never add anything back, you didn't delete enough.
- **Engineer's story (top pick)**: Lavoisier: water isn't an element
- **Physics prerequisite**: Energy (build 3).
- **Trade-offs**: A) Dig ice far away: Time and Power. B) Bake water from nearby soil: more Power. C) Drain the lander's tanks: quick, finite. NEW: this choice sets the size of build 7's oxygen gap.
- **Costs downstream**: Hydrogen made here feeds methane in build 7.
- **Contracted out**: Electrolyzer stack.
- **Math**: Derive: Moles and ratios; a Fermi estimate of ice needed.

### 7. Fuel Factory

- **Crisis**: The ride home needs tons of methane and oxygen. The best plant site is kilometers away over boulder fields.
- **First principles**: Sabatier: CO2 + 4H2 → CH4 + 2H2O; balance atoms; every kilogram costs energy. NEW puzzle, the oxygen gap: recycling the Sabatier water through electrolysis gives 2 kg of O2 per kg of CH4, and burning it needs about 4 (3.6 in real engines). With hydrogen from tanks, as in Mars Direct, he's 2 kg short per kg. With hydrogen from Mars ice, its electrolysis brings the missing oxygen: overall CO2 + 2H2O → CH4 + 2O2, combustion run backwards.
- **The toy**: Atom Kitchen: balance the recipe, then run the reactor against your power budget.
- **Stress test**: Run the plant at 120% and let the catalyst overheat; feed A* a misleading guess. See what breaks first and how output and routes degrade.
- **Code rung**: C6 Shortest paths: Dijkstra with terrain costs, then greedy best-first, then A*.
- **Chemistry / biology**: Sabatier stoichiometry; catalysts.
- **Risk idea**: Bayes from test runs: each run updates the reactor's failure odds.
- **Companion**: CHEM bank repaired.
- **Method moment**: Three ways on the board, each with the budget that pays for it.
- **Engineer's story (top pick)**: Dijkstra's twenty-minute coffee algorithm
- **Physics prerequisite**: Energy; mass conservation (build 2).
- **Trade-offs**: CHANGED to close the oxygen gap: A) Electrolyze more Mars water: exact, costs ice and power. B) MOXIE-style unit, oxygen straight from CO2: no extra water, power-hungry, slow. C) Drain the lander's oxidizer and order oxygen gear on the resupply: quick, finite. Plant size stays a slider in the toy.
- **Costs downstream**: Sets Propellant and Time. The biggest lever on launch day.
- **Contracted out**: Catalyst, compressor, reactor parts.
- **Math**: Both: Stoichiometry derived; equilibrium yield handed over as a given value.

### 8. Cold Storage

- **Crisis**: Propellant boils off every night. Then the leak alarm goes off. Real, or a bad sensor?
- **First principles**: Hoop stress returns; some metals go brittle in deep cold; insulation vs boil-off.
- **The toy**: Tank Lab: pick stainless, aluminum or composite, set wall and insulation, fill with cryogenic propellant.
- **Stress test**: Overfill, cold-soak and spike the pressure on your tank. Does it bulge and stretch, or crack like glass? Then flood the leak sensor with noise.
- **Chemistry / biology**: NEW K9 Gas law: the same propellant as gas would need a far bigger tank, so store it cold.
- **Risk idea**: Base rates: a 95%-accurate sensor fires, but if leaks are rare it's probably false.
- **Companion**: MATERIALS bank repaired.
- **Method moment**: Musk step 3 unlocks: he optimized two tank walls that a shared bulkhead would have deleted.
- **Engineer's story (top pick)**: Constance Tipper and the ship that snapped at the dock
- **Physics prerequisite**: Pressure (1) and temperature (4).
- **Trade-offs**: A) Stainless: heavy, tough when cold. B) Aluminum: lighter, fussier. C) Composite: lightest, microcrack risk.
- **Costs downstream**: Tank mass flows into the rocket equation (11).
- **Contracted out**: Sheet metal and welding consumables.
- **Math**: Derive: Reuses σ = p·r / t; Bayes with a tree of counts.

### 9. Light the Fire

- **Crisis**: First test firing. It lights, then something rattles.
- **First principles**: Combustion; exhaust speed is what matters; a nozzle turns heat into directed speed.
- **The toy**: Engine Bench: a clean side-view schematic with chamber pressure, mixture and nozzle gauges.
- **Stress test**: Hot start, mixture off by ten percent, chamber pressure ramp. Which limit trips first: temperature, pressure or stability?
- **Chemistry / biology**: CH₄ + 2O₂ → CO₂ + 2H₂O.
- **Risk idea**: How many clean firings before you trust it?
- **Companion**: PROPULSION bank partly repaired.
- **Method moment**: Predict, then fire. The prediction goes in the log before the test, so he can't fool himself after.
- **Engineer's story (top pick)**: Goddard, and the newspaper that apologised 49 years later
- **Physics prerequisite**: Newton's third law and momentum. Key reach-back.
- **Trade-offs**: A) Hot and lean: performance, shorter life. B) Cooler: reliable, more propellant. C) Big nozzle: efficient up high, heavy.
- **Costs downstream**: Exhaust speed sets how much propellant the launch needs.
- **Contracted out**: Machined chamber and injector.
- **Math**: Given value: Exhaust speed from the old table after the visual.

### 10. Feed the Beast

- **Crisis**: The engine wants propellant faster and harder than any tank can push it.
- **First principles**: Pressure-fed vs pumped; a turbine steals energy to drive a pump.
- **The toy**: Three cycle cards with gauges; the full cycle tour is a watch-this video.
- **Stress test**: Drop inlet pressure until the pump cavitates; fail one part in the chain. See how each cycle degrades.
- **Risk idea**: A chain of 40 parts at 99.9% each is about 96% reliable.
- **Companion**: PROPULSION bank repaired.
- **Method moment**: Musk step 4 unlocks: he sped up tests on a part his own review then deletes.
- **Engineer's story (top pick)**: Turbinia: the fastest ship, beaten by bubbles
- **Physics prerequisite**: Pressure; energy.
- **Trade-offs**: A) Pressure-fed: simplest, heavy tanks. B) Electric pump: reuses the power system. C) Turbopump: best performance, most parts.
- **Costs downstream**: Changes tank mass and engine reliability.
- **Contracted out**: Turbomachinery and bearings.
- **Math**: Given value: Turbine power figures handed over.

### 11. Every Gram Counts

- **Crisis**: The numbers say you can't lift all this. The rover still has to fetch the last samples, and the resupply ship just landed.
- **First principles**: The rocket equation: propellant grows exponentially with the speed change; staging; margin.
- **The toy**: Stack Builder, plus the sample-run map.
- **Stress test**: Add five percent mass growth, as real projects do. Does the speed change still close? Then add sample sites until the exact solver slows to a crawl.
- **Code rung**: C7 Exact optimization: the sample run, brute force with a routes-checked counter raced against greedy nearest-neighbor; dynamic programming named by KAY as a given.
- **Chemistry / biology**: Bone loss and radiation dose as a cost of every extra sol.
- **Risk idea**: Margin vs redundancy: every spare costs mass.
- **Method moment**: Avram chairs the design review for the first time; she only challenges.
- **Engineer's story (top pick)**: Moon landers had no seats
- **Physics prerequisite**: Momentum and Newton's third law.
- **Trade-offs**: A) One stage: simple, more propellant. B) Two stages: lighter, more parts. C) Cut payload: leave samples behind.
- **Costs downstream**: Sums every earlier choice.
- **Contracted out**: Nothing new.
- **Math**: Derive: Logs at the rocket-equation level: the ceiling.

### 12. Keep It Upright

- **Crisis**: A rocket is a pencil balanced on a jet. On a test hop, one sensor disagrees with the other two.
- **First principles**: Feedback control; sensors are noisy and late; gimbal the engine; autonomy because of delay.
- **The toy**: Balance Bot: tune the controller with sliders and watch overshoot and wobble.
- **Stress test**: Gusts, sensor noise, a dead sensor, a delay. Find the gust that tips your tuning, then retune.
- **Code rung**: C8 Feedback: CHANGED to P, then PD, then I last (the WPILib order), with windup as the stress test; plus two-of-three voting.
- **Risk idea**: Majority voting turns three so-so sensors into one good one.
- **Companion**: NAVIGATION bank repaired.
- **Method moment**: Who pays: every extra sensor is mass and power.
- **Engineer's story (top pick)**: Minorsky learns PID by watching helmsmen
- **Physics prerequisite**: Forces and torque.
- **Trade-offs**: A) Aggressive: fast, twitchy. B) Gentle: smooth, slow. C) Extra sensors: safer, more Mass and Power.
- **Costs downstream**: Controller quality cuts Risk and wasted propellant.
- **Contracted out**: Flight computer and sensors.
- **Math**: Derive: Discovered by tuning, then named. NEW: vectors and basic trig, thrust split into up and sideways, sin and cos from KAY's table.

### 13. Climb to Orbit

- **Crisis**: The ride home waits in orbit. Its orbit just slipped.
- **First principles**: Newton's cannon again: orbit is falling and missing; gravity turn; rendezvous timing.
- **The toy**: Ascent Planner: your guidance code flies the climb.
- **Stress test**: Engine at 95% thrust, a late launch, the orbit slip. Find the smallest reserve that still makes rendezvous.
- **Code rung**: C9 Payoff: closed-loop guidance that combines the state machine, the planner and PID, and re-plans after the slip.
- **Risk idea**: Reserve propellant as a risk purchase.
- **Companion**: FLIGHT DYNAMICS bank only partly restored.
- **Method moment**: Musk step 5 unlocks: he automates the ascent, the orbit slips, and the automation is wrong until the requirements settle.
- **Engineer's story (top pick)**: Gemini 4: chasing a rocket stage and losing
- **Physics prerequisite**: Gravity and orbits (Newton's cannon).
- **Trade-offs**: A) Steep: less drag, more gravity loss. B) Shallow: efficient, longer exposure. C) Big reserve: safer, heavier.
- **Costs downstream**: Reserve comes from the build 11 budget.
- **Contracted out**: The Earth-return vehicle in orbit.
- **Math**: Given value: Orbital numbers come from the sim and the companion. NEW: vectors and trig for the gravity turn.

### 14. Go / No-Go

- **Crisis**: Launch morning. One sensor reads strangely cold. Everyone wants to go home.
- **First principles**: Everything adds up; margin; deciding under pressure.
- **The toy**: Flight Readiness Review: every budget on one board, anomalies arrive, you call it, the launch replays your choices.
- **Stress test**: The whole system at once: the launch-day curveballs, drawn from what you built.
- **Risk idea**: The full ledger, then the curveballs.
- **Method moment**: Final review: Avram runs the method and all five steps without prompting. Planted: a rule with no owner and a part that can go.
- **Engineer's story (top pick)**: Challenger: the cold everyone knew about
- **Physics prerequisite**: None new.
- **Trade-offs**: A) Go now: carry the risk. B) Wait and fix: costs Time. C) Partial fix.
- **Costs downstream**: Ending. Replay with a different philosophy.
- **Contracted out**: None.
- **Math**: Derive: Products of probabilities, a fault tree.
