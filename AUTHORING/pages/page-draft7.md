<!-- Exported from the online Page https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/da89adb3-dfad-4e35-b349-81d0cc84088c on Dec 16 2026. Images embedded in the page are saved beside this file; images stored as page assets could not be exported and are named in brackets. -->

# GET HOME: content review (draft 7)

*Outline only, for a content review before anything is built in detail: all 14 builds with today's decisions, a walk through every branch, three fact checks, where Fermi estimates and orbit math sit, and the questions only you can answer. Nothing here is a final detail.*

## What changed since draft 6

- Setup: both parents are in pods. Mom is the Commander, Dad the pilot, plus the surgeon. Crew of four, Avram (14) awake alone.
- text: Running gag: a broken scheduler plays the parents' pre-recorded reminders. Mom nags with care; Dad's SEAL, pilot and Aristotle lines turn out motivating, and KAY corrects the misattributions. In build 12 Avram finds the bug and chooses whether to fix it. [Reminder bank](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/3e00a2de-c75e-431a-87f7-ae4f8be7cace)
- text: KAY is now a teen hologram, about 15: still Socratic, dry and scrambled. Adult KAY is archived for another role. [Round 3 swatches](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/09643eeb-56b1-405b-abb4-e36f6af445d7)
- text: Nostos is the mission and the base. Avram asks, KAY tells him about Odysseus, and he jokes they'd better beat ten years or it's 'Nostos Two'. The patch is a chevron over the Mars limb, Earth above, no lettering. [Emblems](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/4e495c48-0d66-4e7c-9224-2f37185f63b7)
- Fermi estimation runs through the course: KAY asks for an order-of-magnitude guess before the real value, about one or two per build, not every build.
- Orbit math as applied math: Kepler places Earth for the dish in build 5 and gives the light delay, then returns for the departure window and the climb in 13. Kepler is a physics prerequisite.
- Resupply: Avram also sets the cargo ship's speed. Faster arrives sooner but costs fuel, so less cargo fits. Shown as a slider and a curve.
- Build 2: a Socratic brainstorm leads to Avram's eureka that a garden is a machine that removes CO2, then a Fermi check on plant area. It helps but can't replace the scrubbers, so it's a trade-off option.
- The Socratic brainstorm becomes a named, recurring way solutions are reached (pattern below).
- Art: interiors a little brighter, not washed out.
- Carried from overnight: build 7's oxygen-gap correction, and the intro's Everest line (now about twenty minutes).

## The 14 builds, outline

| # | Build | Crisis | Core ideas | Options | New in draft 7 |
|---|---|---|---|---|---|
| Intro | Wake-up | Hard landing; Avram wakes early. Mom (Commander), Dad (pilot) and the surgeon stay in safe-hold. | Check the AI; the light delay; the stakes. | Reply chips only; everything converges. | Both parents in pods. Teen KAY. The scheduler's first reminder ('Remember to stretch'). Nostos named; the Odysseus gag can sit here or in build 5. |
| 1 | Hull Breach | The seam splits lengthwise; the airlock controller is fried. | Pressure, hoop vs axial stress, corners; AND/OR gates; compounding odds. | Thick patch / reshape toward a sphere / light patch at lower pressure. | One Fermi: the force on a hatch, in tonnes, before the real number. |
| 2 | Breathe | CO2 alarm; the scrubber fan chatters. | Partial pressure, scrubber chemistry, rates, hysteresis, p² redundancy. | LiOH canisters / regenerable bed / living loop (algae or a garden). | Socratic brainstorm: Avram's eureka that a garden is a machine that removes CO2, then a Fermi on plant area per person. Fermi on the safe CO2 limit. Sleeper numbers come from the torpor check below. |
| 3 | Keep the Lights On | Long night, fading batteries, the power manager crashes in a storm. | Power vs energy, inverse square, storage, state machines. | Big solar / salvaged RTG / oversized batteries. | Mars gets about 43% of Earth's sunlight (1/1.52²): the first taste of orbit numbers. The three pods are a fixed load. |
| 4 | Don't Freeze | Night far below Antarctic cold; the thermostat sticks on. | Conduction, convection, radiation; insulation buys time; sensors lie. | Thick insulation / electric heaters / RTG waste heat. | Brighter interiors land here first (art). |
| 5 | Phone Home | The transmitter won't switch on; Earth is minutes away. | Speed of light, inverse square, beam width vs gain; transistor as switch. | Big dish / relay orbiter / weak link. | Orbit math: Kepler places Earth to aim the dish and gives today's light delay. Physics prerequisite: Kepler (Build the Suit pointer). |
| R | Resupply | Earth offers one cargo ship, outside the normal window. | Deciding under uncertainty. | Spares / performance / consumables, plus NEW: the ship's speed. | Speed slider with a curve: faster arrives sooner but burns more fuel, so less cargo fits (transfer orbit plus the rocket equation, as a given-value curve). |
| 6 | Find Water | Ice under the dust; a route; a backwards-wired battery. | Electrolysis, moles, BFS, diodes, expected value. | Far ice / bake soil / drain lander tanks. | Fermi on ice needed already lives here. The water choice still sets build 7's oxygen gap. |
| 7 | Fuel Factory | Tons of methane and oxygen; the plant site is far. | Sabatier, the oxygen gap, shortest paths, Bayes from runs. | More electrolysis / MOXIE-style unit / lander oxidizer plus resupply gear. | Fermi: how many tonnes of propellant, before the Atom Kitchen. |
| 8 | Cold Storage | Boil-off every night; a leak alarm, real or false? | Hoop stress again, brittleness, gas law, base rates. | Stainless / aluminum / composite. | Fermi: tank size as gas vs liquid. |
| 9 | Light the Fire | First firing lights, then rattles. | Combustion, exhaust speed, nozzles. | Hot and lean / cooler / big nozzle. | No change. |
| 10 | Feed the Beast | The engine wants propellant faster than tanks can push. | Pressure-fed vs pumped; chains of reliability. | Pressure-fed / electric pump / turbopump. | No change. Kept light on purpose. |
| 11 | Every Gram Counts | Can't lift it all; the resupply has landed. | The rocket equation (logs: the math ceiling), staging, exact vs greedy. | One stage / two stages / cut payload. | Reuses the resupply curve's rocket equation. Fermi: a propellant-fraction ballpark. |
| 12 | Keep It Upright | A test hop; one sensor disagrees. | Feedback (P, PD, then I), vectors and trig, two-of-three voting. | Aggressive / gentle / extra sensors. | Avram finds the scheduler bug and chooses whether to fix it. Fermi: why Earth can't fly it (reaction time vs light delay). |
| 13 | Climb to Orbit | The ride home is in orbit, and its orbit slipped. | Orbit as falling and missing, gravity turn, rendezvous. | Steep / shallow / big reserve. | Orbit math reused: phasing for the rendezvous, and the roughly 480-sol departure window from the same Kepler model. |
| 14 | Go / No-Go | Launch morning; one sensor reads cold. | Margins, fault trees, deciding under pressure. | Go / wait / partial fix. | The window again: what leaving late costs. Final parent reminders land here. |

Sources: [Plan, sixth draft](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/aea81e07-2976-44f5-a984-85f8446430d6) and [Setup and the Hab](https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/a23905fc-c387-49f7-918d-76790576ceca).

## The Socratic brainstorm, as a recurring pattern

Candidate marquee eurekas, to pick from rather than use all: 2 (garden as a machine), 7 (fuel making is combustion run backwards), 8 (store it cold instead of building a bigger tank), 11 (throw away empty tanks: staging), 12 (two-of-three voting). Cap it so it stays a reward, and keep the 'I've got it' skip.

## Build 2: how much garden does one person need?

Likely outcome for a crew of four with three sleepers: on the order of 100 m² of crops and many kilowatts of light. The hab can't spare that, and Mars sunlight is under half of Earth's. So a garden helps, gives food and a backup, but can't replace the scrubbers. A trade-off option, as you guessed. Exact numbers are left as a given-value curve, not decided here.

[Wheeler, NASA (2015)](https://ntrs.nasa.gov/api/citations/20150022488/downloads/20150022488.pdf) · [BIOS-3](https://en.wikipedia.org/wiki/BIOS-3) · [BBC Science Focus on BIOS-3 and Biosphere 2](https://www.sciencefocus.com/science/how-many-plants-would-i-need-in-an-airtight-room-to-be-able-to-breathe)

## Branch walk: every build, every option

| Build | Options | Lockout | Teaching goals | Engagement / effort | Carries forward |
|---|---|---|---|---|---|
| 1 | Thick / sphere / low p | text: Watch; tone: warning | Met on all three | High / small | Scrap to 8; low pressure to risk and to the build-2 CO2 numbers |
| 2 | LiOH / regen / living loop | text: Watch; tone: warning | Met; garden eureka on every path | High / small-medium | LiOH eats inventory; regen and garden add power load to 3 |
| 3 | Solar / RTG / batteries | text: Red flag; tone: danger | Met | High / small | Power caps 7; pods and garden are fixed loads |
| 4 | Insulation / heaters / RTG heat | text: Safe; tone: success | Met | Medium / small | Option C only exists if 3 took the RTG |
| 5 | Dish / relay / weak link | text: Watch; tone: warning | Met if Kepler is a given-value visual | High / medium | Sets Earth-check cost; opens the manifest |
| R | Cargo mix + speed | text: Watch; tone: warning | Met | Very high / medium | Speed changes cargo mass and possibly arrival time |
| 6 | Far ice / soil / lander tanks | text: Watch; tone: warning | Met | High / medium | Sets the oxygen gap; lander tanks are also 7C's source |
| 7 | Electrolysis / MOXIE / lander + resupply | text: Red flag; tone: danger | Met | High / medium | Propellant and time: the biggest lever |
| 8 | Steel / Al / composite | text: Safe; tone: success | Met | High / small | Tank mass to 11 |
| 9 | Hot / cool / big nozzle | text: Safe; tone: success | Met | High / medium | Exhaust speed to 11 |
| 10 | Pressure / electric / turbo | text: Safe; tone: success | Met (video covers every cycle) | Medium / small | Tank mass, reliability |
| 11 | One / two stages / cut payload | text: Red flag; tone: danger | Met | High / small | Sums everything; needs a guaranteed closer |
| 12 | Aggressive / gentle / sensors; fix bug or not | text: Safe; tone: success | Met | High / medium | Risk, wasted propellant; scheduler state to 13-14 |
| 13 | Steep / shallow / reserve | text: Safe; tone: success | Met if orbit numbers stay given values | Very high / medium-large | Reserve from 11 |
| 14 | Go / wait / partial | text: Safe; tone: success | Met | Very high / medium | Ending; replays choices |

No option skips a teaching goal ('learn all, choose one' holds), and every path still reconverges. The open risks are budget-closure and story-timing issues below, not teaching gaps.

## Problems found

| Severity | Problem | Why it matters | Where |
|---|---|---|---|
| High | Mass closure at 11 is still unproven | The 'guaranteed closer' rests on a budget sim that doesn't exist yet. The new resupply speed slider adds a way to arrive with less cargo, so the worst combination got worse. | R, 3, 7, 11 |
| High | Resupply arrival vs speed choice | Build 11's hook says the ship 'just landed'. If speed changes arrival time, a slow choice lands after 11, or 11's content moves. Arrival needs a fixed story band, or 11 has to handle 'not yet'. | R, 11 |
| High | Power chain got heavier | Power → fuel → time was already red. Now three pods are a permanent load, and a garden or regenerable bed in build 2 adds more. The RTG power floor must cover pods plus life support on every path. | 2, 3, 7 |
| High | Code load is over the agreed 8 of 14 | Code rungs sit in builds 1, 2, 3, 5, 6, 7, 11, 12 and 13: that's 9. Build 12 now adds debugging the scheduler as well. Breaks 'don't overdo coding'. | Code ladder |
| Medium | Lander reserves counted twice | Build 6 option C drains the lander's tanks and build 7 option C drains its oxidizer. Without one shared lander-reserve budget, a player can spend the same tanks twice, or find them empty. | 6, 7 |
| Medium | Sleepers' breathing is modest, not huge | Real data supports roughly 20-30% less oxygen at hypothermia temperatures, not a near-zero load. Build 2 has to scrub for about three adults' worth, not one. | 2 |
| Medium | CO2 limits are partial pressures | NASA's limit is 3 mmHg, not a ppm. If build 1 lowered cabin pressure, the same partial pressure is a higher ppm. Great teaching beat, but build 2's numbers become branch-dependent. | 1, 2 |
| Medium | Kepler is heavy math | Kepler's equation can't be solved with logs. It must arrive as a visual model and given values, and Build the Suit may not cover Kepler at all. | 5, 13, 14 |
| Medium | Fixing the scheduler can delete the ending's lines | Several bank lines are placed in 13 and 14 ('Love you. See you in the morning'). Fixing the bug has to keep them, for example by playing them on time, or the ending loses its warmest beat on one branch. | 12-14 |
| Medium | Pilot Dad asleep for the landing | Torpor-through-landing was the setup's assumption. With a pilot parent in a pod, and a pilot designing the game, the 'why wasn't he awake?' question gets louder. | Setup |
| Medium | Teen KAY needs an in-world reason | A flight-engineering AI rendered as a 15-year-old needs a one-line why. Plan and setup lines were written for an adult mentor and need a tone pass. | All |
| Medium | Build 1 is crowded | Eight rungs plus the intro, KAY, the light delay, the scheduler and the Nostos gag. Engagement risk in the first hour. | Intro, 1 |
| Medium | Socratic fatigue | The brainstorm pattern is now a recurring feature. Over-used, it becomes a gate. It needs a cap and the 'I've got it' skip. | All |
| Low | RTG-dependent option in 4 | Build 4's option C only exists if build 3 took the RTG. Still two good options, but that path has one fewer choice. | 3, 4 |
| Low | Broccoli line still in the reminder bank | Mom's 'Something green' line has Avram answer about broccoli, which today's decision rules out. | Bank |
| Low | Fixed light delay in bank lines | 'Grandma is 22 light-minutes away' and Dad's 22-minute line fix a delay that the Kepler model will make vary (4-24 min). | Bank, 5 |
| Low | Interiors brighter: old frames | Teaser and round 1-2 interiors predate the brighter look. | Art |

## Fact checks

| Question | Verdict | What the sources say | What it means for us |
|---|---|---|---|
| (a) Does torpor cut O2 use and CO2 output? | text: Yes, modestly; tone: success | The NASA-funded SpaceWorks torpor study uses therapeutic hypothermia at 32-34 °C. Oxygen use falls about 7% per °C of core cooling (351 cardiac-surgery patients). Sleep alone runs about 5-12% below basal rate (overnight 0.95, lowest 0.88 of BMR). | Roughly 20-30% less than a resting adult, before any sleep effect. Three sleepers are still about two resting adults' worth of CO2, plus Avram working. Flag: whether CO2 falls by exactly the same share depends on their nutrition. |
| (b) The laser-cat video | text: Verified; tone: success | Dec 11, 2023: a 15-second ultra-HD video of Taters, an orange tabby and the pet of a JPL employee, chasing a laser pointer. Sent by laser from Psyche to the 5 m Hale telescope at Palomar. It took 101 seconds to cross about 19 million miles. A nod to the 1928 Felix the Cat TV test. | Safe to use. JPL doesn't name the owner, so neither should we. Note the distance: JPL's education page says about 19 million miles. |
| (b) The Atlas pad collapse | text: Verified, with a correction; tone: warning | May 11, 1963, Vandenberg: an Atlas-Agena D. A gas bubble during fueling caused a hydraulic ram that broke a LOX connection. The LOX tank was drained, and with the Agena's weight on top it buckled. Kerosene flooded the pad but didn't ignite. The video's own description cites the same account. | It wasn't a simple leak. The tank emptied and buckled under the upper stage. Great for build 8, as long as the narration says so. One online answer says 1962, which is wrong. |
| (b) Bellman naming dynamic programming | text: Disputed; tone: warning | The story comes from Bellman's 1984 autobiography. But he used the term in a 1952 paper title, and Wilson only became Secretary of Defense in 1953; Russell and Norvig say it 'cannot be strictly true'. | Tell it as 'as Bellman told it', or as a myth to bust. The story bank already notes the date problem. |
| (c) CO2 limits for the Fermi example | text: Verified; tone: success | NASA-STD-3001 limits the 1-hour average to 3 mmHg (about 4,000 ppm at sea-level pressure), down from 3.8-7.5 mmHg. Crews report headaches from 2.8-4.5 mmHg. OSHA and NIOSH workplace limit: 5,000 ppm over 8 hours; NIOSH short-term: 30,000 ppm; immediately dangerous: 40,000 ppm. Intoxication at 50,000 ppm in 30 minutes; unconsciousness within minutes at 70,000-100,000. Wisconsin's health department advises more ventilation above 1,000-2,000 ppm. | A clean Fermi ladder: outdoor air (a few hundred ppm), a stuffy room (1,000-2,000), NASA's line (about 4,000), the workplace limit (5,000), danger (40,000). It's partial pressure that matters, so a lower-pressure hab shifts the ppm. |

Sources: [SpaceWorks torpor paper (IAC 2016)](https://sei.aero/archive/IAC-16-B3.7.10-Human-Stasis-vFinal.pdf) · [7% per degree study](https://researchers.mq.edu.au/en/publications/ba9db01c-edcd-456b-a715-db201614caeb) · [Overnight vs basal metabolic rate](https://pubmed.ncbi.nlm.nih.gov/3378547/) · [JPL: the cat video explained](https://www.jpl.nasa.gov/edu/resources/teachable-moment/the-nasa-cat-video-explained/) · [NASA SVS](https://svs.gsfc.nasa.gov/31275/) · [The Space Review on the Atlas collapse](https://www.thespacereview.com/article/1326/1) · [The clip](https://www.youtube.com/watch?v=imkdz63agHY) · [Bellman naming history](https://www.geschichte-der-informatik.de/articles/richard_bellman_and_dynamic_programming/) · [NASA CO2 brief](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-004-carbon-dioxide.pdf) · [NIOSH CO2 IDLH](https://www.cdc.gov/niosh/idlh/124389.html) · [Wisconsin DHS](https://www.dhs.wisconsin.gov/chemical/carbondioxide.htm)

## Fermi and orbit map

| Build | Fermi estimate (guess first, then the real value) | Orbit math |
|---|---|---|
| Intro | None | Nostos named; light delay felt, not computed |
| 1 | Force on a 1 m hatch: kilograms, tonnes or hundreds of tonnes? | None |
| 2 | Safe CO2 level; plant area to scrub one person | None |
| 3 | Panel area for one night | Mars sunlight from distance (inverse square) |
| 4 | None | None |
| 5 | None | Kepler: where Earth is today, the aim, the light delay |
| R | None | Transfer speed vs cargo (curve) |
| 6 | Ice needed for the propellant | None |
| 7 | Tonnes of propellant for the ride home | None |
| 8 | Gas vs liquid tank size | None |
| 9 | None | None |
| 10 | None | None |
| 11 | Propellant fraction of the rocket | Speed change to orbit (given value) |
| 12 | Human reaction time vs light delay | None |
| 13 | None | Rendezvous phasing; the departure window |
| 14 | Product of many 99% parts | Cost of leaving late |

Heavy math flags: Kepler's equation, the transfer-orbit curve and rendezvous phasing all go beyond logs. Each should arrive as a visual model with given values. Kepler needs a Build the Suit pointer, or an in-world refresher if Build the Suit doesn't cover it.

## Open questions for Gerry

1. Sleepers: use the real range (about 20-30% less than resting) as a given value, or round it to one number?
2. As a pilot: is Dad asleep through the landing believable, or does the setup need a reason the pilot wasn't awake?
3. Why is KAY a teen? An avatar chosen for Avram, a training persona, or simply never explained?
4. Resupply: does the ship always land around build 11 whatever speed he picks, or can speed move the arrival, with build 11 adapting?
5. Code is in 9 builds against the agreed 8. Which one gives way: build 6's route search, or folding build 7's into build 11?
6. Build 2: should the garden replace the algae option, or sit beside it as the brainstorm's idea?
7. Should CO2 limits teach partial pressure (tied to build 1's low-pressure option), or stay in ppm for simplicity?
8. Scheduler fix in build 12: does fixing it make the reminders play on time, so the ending's lines survive, or go silent?
9. Socratic brainstorms: about five marquee eurekas, or a small one in most builds?
10. Lander reserves: one shared tank budget across builds 6 and 7, or should one of the two options draw on something else?
11. Does Build the Suit cover Kepler? If not, a short in-world refresher in build 5?
12. Where does the Nostoi bonus land, and does the Odysseus story go in the intro or in build 5 (Phone Home)?
13. Mom's broccoli line: replace it with another caring nag?
14. Brighter interiors: regenerate the teaser frames now, or wait for the prototype?
15. Adult KAY: which role, if any (a Mission Control engineer, the Commander in old logs, KAY's designer)?
