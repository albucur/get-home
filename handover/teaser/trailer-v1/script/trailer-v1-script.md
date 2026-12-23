# Get Home · Trailer v1 · Script & Beat Sheet (Milestone 1)

For Gerry's review · Wednesday Dec 23, 2026 (ET) · Draft for discussion, nothing built or rendered yet beyond the 4 fresh frames.

**Target:** about 2:53 (173 s), strictly under 3:00 · 2560×1440 · 30 fps · under 50 MB · Frame 0 = title card · −14 LUFS.
**Structure:** the 6-act flow of the Build the Suit v4 trailer, in Get Home's own visual and audio print.
**Spoken lines:** 27 (Narrator 13 · KAY 7 · Engineer 7). Total speech about 84.5 s, measured from draft takes in the locked voices; the rest is picture, toys, teases, SFX and holds.
**Music:** the Build the Suit approved loop for now, kept as a separate swappable stem (`audio/music_stem_bts_loop.mp3`), to be replaced if you supply a track.

## Get Home print used

| Item | Choice |
|---|---|
| Fonts | Barlow Semi Condensed (captions, titles), IBM Plex Mono (HUD pills, chips, telemetry, stat numbers), Allerta Stencil (accents only) |
| Colours | void `#060A14`, navy `#0B1426`, panel `#121D33`, steel-white `#BCD0EE`, orange `#FF6A1A` action, amber `#F2A93B` warning, red `#F0525A` critical, cyan `#4FD8EB` for KAY only. No green. |
| Speaker chips | **KAY** cyan with glowing dot · **ENGINEER** steel-white on raised navy · **NARRATOR** muted grey `#B0B0CC` |
| Voices | KAY: Edge Ava Multilingual (+0%, −2 Hz) · ENGINEER: Edge Andrew Multilingual (+4%, +2 Hz) · NARRATOR: Kokoro-82M am_michael (speed 1.0) |
| Captions | Bottom-centre, digits and short units (40%, 200 million km, 88 kPa). Spoken text spells numbers out. |
| Captures | Live Playwright toy and drawer recordings at 2× device scale, eased glowing cursor, Get Home SFX on every click and slider |

## Act timing

| Act | Time | Length | What happens |
|---|---|---|---|
| 1 · The Hook | 0:00 – 0:21 | 21 s | Frame 0 title card, crash bang, pod POV, KAY at 40%, sleeping crew, 200 million km, no rescue ship |
| 2 · True History + First Mystery Teases | 0:21 – 0:48 | 27 s | Origin Stories montage, crash-telemetry glitch, dry banter, stowaway tease |
| 3 · Rapid-Fire Live Toys | 0:48 – 1:34 | 46 s | 2× toy captures across Builds 3 to 13 + Swiss Cheese, then the "Trust the AI?" tease |
| 4 · Slowdown: "What if the math is too hard?" | 1:34 – 1:52 | 18 s | Split Live Blueprints, The Code, Origin Stories, Evening Streams |
| 5 · Escalation: Leg 5 to Earth | 1:52 – 2:26 | 34 s | Test hop, ascent, ARGO docking, aerobraking, ASTRA X re-entry, Blue Marble |
| 6 · Finale, Stat Count & Closer | 2:26 – 2:53 | 27 s | Hero backdrop, 6 stat cards on telemetry pings, synth hit, 3-line closer |

Act 1 runs about 5 s longer than the outline's 0:16 because the measured opening lines need about 16.4 s of speech after the title and bang.

## Full beat sheet

Times are approximate. Each line's measured draft-take length is recorded as `dur_s` in `lines.json`.

### Act 1 · The Hook (0:00 to 0:21)

| Time | Visual | HUD pill | Speaker | Line | SFX |
|---|---|---|---|---|---|
| 0:00.0 | **Frame 0: `frames/frame0_title_card.png`**, native 2560×1440 night Mars base + NOSTOS patch + GET HOME · NOSTOS · MISSION 01 · MARS. Held about 1.5 s so the Messages thumbnail is the title. | | | | silence, faint hum |
| 0:01.5 | Hard cut to black | | | | **layered crash bang**, metal groan, debris tail |
| 0:02.8 | Pod POV, frost on the glass (`intro/t_pod_pov_v2.jpg`), slow push-in | NOSTOS BASE · SOL 1 | NARRATOR | Mars. Nostos Base. One teenager wakes up alone. | hum |
| 0:06.6 | KAY's cyan emitter flickers on (`intro/t_kay_meet_v3.jpg`) | KAY · CORE 40% | KAY | I'm KAY, flight engineering. Running at about 40%. | boot chime, soft glitch |
| 0:10.9 | Back to pod POV | POD 4 · HEART RATE 140 | ENGINEER | Okay. That's not the welcome party. | medbeep |
| 0:13.0 | Sleeping crew pods and the open, empty Pod 4 (`intro/t_pods_v2.jpg`). No 5th pod. | EARTH LINK · 22 MIN ROUND TRIP | KAY | The crew is asleep. Earth is 200 million km away, and no rescue ship is coming. | carrier pulse |
| 0:19.3 | The boy at the hab window (`intro/t_window_avram_v2.jpg`) | | ENGINEER | So we build our way home. | cyan glow-line wipe |

### Act 2 · True History & Stakes + First Mystery Teases (0:21 to 0:48)

| Time | Visual | HUD pill | Speaker | Line | SFX |
|---|---|---|---|---|---|
| 0:21.2 | Ken Burns montage, cyan glow-line wipes: dust-storm rover (`power/b3_dust_storm.jpg`) → Skylab with flat parasol (`story/skylab-parasol/p1_skylab.jpg`) → Mars Direct fuel plant (`story/sabatier-mars-direct/p2_mars_direct.jpg`) → Boeing 299 (`story/b17-checklist/p1_model299.jpg`) | FEED 02 · TRUE HISTORY | NARRATOR (0:22.2) | Every crisis on Mars has already been solved once, by engineers who refused to guess. | wind under the dust storm |
| 0:28.4 | Goddard 1926 → Apollo 11 Eagle descent → MRO aerobraking | FEED 02 · TRUE HISTORY | NARRATOR | Now it's your turn to work out how. | wipe |
| 0:30.5 | **Crash-telemetry glitch, 0.6 s:** KAY's cyan HUD tears sideways, one corrupted readout flashes | **DESCENT LOG · −17m OFFSET** | | (no line) | glitch + static burst, cut |
| 0:31.3 | Back to montage tail | | | | |
| 0:32.2 | KAY listening (`kay/kt01_neutral_listening.jpg`) | | ENGINEER | Great. No pressure. | |
| 0:34.0 | The 88 kPa dial (`intro/t_gauge.jpg`), then KAY's dry smirk (`kay/kt02_dry_smirk.jpg`) | CABIN · 88 kPa | KAY | Actually, about 88 kPa. And I'd check that dial myself. | tap, then a beat of silence (comic pause) |
| 0:40.0 | **Stowaway tease, about 1.2 s:** `frames/tease_stowaway.jpg`, slow push toward the small bootprint and the ajar storage hatch | **LIFE SUPPORT LOAD: +1 UNACCOUNTED** flashes amber for 0.8 s | | (no line) | one muffled thump from behind the hatch, hard cut |
| 0:41.2 | Quiet corridor hold, then wipe into Act 3 | | | | wipe |

The glitch and the stowaway beat carry no dialogue and no explanation. Nothing names or shows who is behind the hatch.

### Act 3 · Rapid-Fire Live Toys (0:48 to 1:34)

All toy shots are live Playwright captures at 2× scale, eased glowing cursor, Get Home SFX locked to clicks and sliders.

| Time | Visual | HUD pill | Speaker | Line | SFX |
|---|---|---|---|---|---|
| 0:48.0 | Toy 3B 10-Sol Dust Storm / solar string balance → Toy 5B dish scan and Mars–Earth link | BUILD 3 · POWER → BUILD 5 · COMMS | NARRATOR (0:49.0) | Here, you don't just read the physics. You run it. | relay, servo, carrier |
| 0:55.0 | Toy 6A A-frame winch → Toy 8 rover brain pathfinding | BUILD 6 · STRUCTURES → BUILD 8 · ROVER | ENGINEER (0:58.5) | If I change this, what breaks? | gear, servo, tap |
| 1:00.3 | Toy 10A Engine Bench plume matching → Toy 11B pump cavitation | BUILD 10 · ENGINE → BUILD 11 · PUMPS | KAY | That's the right question. Try it and watch. | roar, bubble |
| 1:06.0 | Toy 13A PID Balance Lab, live test hop → Swiss Cheese 4-slice hazard alignment | BUILD 13 · FLIGHT CONTROL → HUMAN FACTORS | NARRATOR (1:10.0) | Every build is a hands-on toy. Every toy earns a law. | servo; alarm sting as the holes line up |
| 1:16.0 to 1:29.5 | Fast toy cuts continue (quick re-hits of the best toy moments, about 1.5 to 2 s each) | per build | | | clicks, sliders |
| 1:29.5 | **Trust the AI? tease, 1.5 s hold + line:** `frames/tease_kay_bulkhead.jpg`, crimson bulkhead, slow push-in | **BULKHEAD · SEALED** (red) | KAY (1:30.6) | And when I sound sure of myself… check me anyway. | low alarm pulse, glitch, hard cut |

### Act 4 · Slowdown Beat (1:34 to 1:52)

| Time | Visual | HUD pill | Speaker | Line | SFX |
|---|---|---|---|---|---|
| 1:34.0 | Main Deck, BLUEPRINTS drawer opens; pace deliberately slows | MAIN DECK · BLUEPRINTS | ENGINEER (1:35.4) | What if the math is too hard? | music drops back, soft chime |
| 1:37.2 | Split Live Blueprint (`.bp-split`): physical hardware cutaway beside the live schematic, slider dragged, schematic responds | LIVE BLUEPRINT · SPLIT VIEW | KAY | Then don't memorize it. Drag the hardware and watch the physics move. | slider ticks |
| 1:42.2 | Second split Blueprint → THE CODE drawer (37 laws) → ORIGIN STORIES → Evening Stream card on a wrap screen | THE CODE · 37 LAWS | NARRATOR | Live blueprints, 37 code laws, origin stories, and evening streams. | drawer ticks |

### Act 5 · Escalation: Leg 5 to Earth (1:52 to 2:26)

| Time | Visual | HUD pill | Speaker | Line | SFX |
|---|---|---|---|---|---|
| 1:52.0 | MAV test hop (`launch/b13_test_hop.jpg`) | LEG 5 · ASCENT | NARRATOR (1:53.6) | Then comes the long way home. | roar builds |
| 1:55.7 | Two-stage ascent liftoff (`launch/b14_ascent_liftoff.jpg`) | ASCENT · LIFTOFF | ENGINEER | Engines up. Let's go. | roar swell |
| 2:00.2 | Orbit and ARGO rendezvous (`launch/b14_orbit_argo.jpg`) → docking (`launch/b16_docking_argo.jpg`) | RENDEZVOUS · ARGO | KAY | Match orbit. Easy on the thrusters. | docking clang, hiss |
| 2:04.0 | Departure from Mars (`launch/b16_departure.jpg`) → live Toy 16C Aerobraking capture, dip into Earth's atmosphere glow → gleaming ASTRA X re-entry (`launch/b16_starship_reentry.jpg`) → `launch/b16_earth_aero.jpg` | EARTH ARRIVAL · AEROBRAKING | NARRATOR (2:07.0) | Across deep space, then a dive into Earth's atmosphere, riding the air itself to slow down. | deep-space hum, plasma roar |
| 2:18.0 | Blue Marble (`launch/b16_bluemarble.jpg`), slow push-in | | ENGINEER (2:19.5) | Home. | music swells |

### Act 6 · Finale, Stat Count & Closer (2:26 to 2:53)

| Time | Visual | Speaker | Line / on-screen | SFX |
|---|---|---|---|---|
| 2:26.0 | `frames/finale_mars_to_earth.jpg` hero backdrop (Mars limb lower left, cruiser arcing toward the bright Milky Way and blue Earth) | NARRATOR (2:26.8) | 16 builds across 5 legs, plus 4 interludes. | |
| 2:27.0 / 2:29.0 | Stat cards slam in top right | | **16 BUILDS · 5 LEGS** · **4 INTERLUDES** | heavy telemetry ping each |
| 2:30.8 | | NARRATOR | 20 live blueprints. 37 code laws. | |
| 2:31.0 / 2:33.0 | | | **20 LIVE BLUEPRINTS** · **37 CODE LAWS** | ping each |
| 2:34.4 | | NARRATOR | 23 origin stories. 102 lost memories, including 32 evening streams, every one earned. | |
| 2:35.0 / 2:38.5 | | | **23 ORIGIN STORIES** · **102 LOST MEMORIES** | ping each |
| 2:42.6 | Music cuts; end card: night Mars base + NOSTOS patch | | | **deep resonant synth hit** |
| 2:43.4 | Closer lines fade in one by one | NARRATOR | Mars broke the ship. Engineering brings them home. | |
| 2:47.0 | | NARRATOR | Get Home. | final low hit |
| 2:47.7 to 2:53.0 | **GET HOME.** holds, slow fade | | *Mars broke the ship.* / *Engineering brings them home.* / *GET HOME.* | tail |

Stat counts are the verified v19.0 Main Deck totals.

## Spoiler checklist

| Rule | Status |
|---|---|
| Never show or name Yo / Yohan | Pass. No line or planned shot names him; no `*_yo_*`, `yohan/*` or `yi_yohan_reveal` art is referenced. Stowaway tease shows only a bootprint, a wrapper and an ajar hatch. |
| Never show a 5th pod | Pass. Only `intro/t_pods_v2.jpg` (sleeping pods + open empty Pod 4) is planned. `launch/b15_cabin_pods.jpg` and `b16_pods_waking.jpg` are left out until checked. |
| Never spoil the Descent Log truth, override or scheduler bug | Pass. One 0.6 s glitch reading `DESCENT LOG · −17m OFFSET`, no explanation, no dialogue. |
| KAY Hatch reveal (Daisy Bell, 10× fault) | Pass. The bulkhead tease only has KAY say "check me anyway". |
| Name-free and shareable | Pass. No personal names; the learner is labelled ENGINEER. |
| Banned words (lesson, lecture, module, class, homework) | Pass. None in any line. |
| No all-caps words in TTS text; ranges with "to" | Pass. "KAY" is spoken as "Kay". |
| No line opens with a personal name | Pass. |

## Script holes and calls for Gerry

1. **Learner label:** the outline offered "the Fixer" or "the Engineer". This draft uses **ENGINEER**, as in the locked brief. Say if you prefer **FIXER**.
2. **−17m OFFSET:** this draft keeps the figure from the outline. If that offset is itself part of the Descent Log reveal in the game, I can swap it for a neutral `DESCENT LOG · CORRUPTED`.
3. **Act 1 length:** about 21 s instead of 16 s (see timing note). Lines can be trimmed if you want the hook tighter.
4. **Bootprint size:** the stowaway frame shows one bootprint that reads closer to a teen boot than a small child's. It still works as "someone else was here"; I can regenerate it smaller if you want the hint to point more clearly at a younger stowaway.
5. **Music:** Build the Suit loop for now, on its own stem, as you asked.
6. **Engineer "Home."** (2:19.5) is a new quiet payoff line over the Blue Marble, not in the outline. Easy to drop.
