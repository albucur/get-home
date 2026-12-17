# Get Home: teaser script v5 (checked against Master File revision 3)

Thursday, Dec 17, 2026 (ET). The teaser as cut in teaser-v4.mp4 (105.1 s). Times are from the v4 render. Re-cut kit: handover/teaser/cut-v4/ (see the teaser README).

## What changed from v4
- **No line or picture changes were needed.** Every beat was checked against the Master File's revision 3 decisions (table below). The teaser stays spoiler-free and uses no banned words.
- **New: an art inventory** mapping each beat to its frame file and source art, so another bot can rebuild or change any shot.
- **New: two optional art briefs** (an edit for KAY's US flag patch, and a Kestrel redraw if the lander design changes). Nothing is missing; nothing needs generating for the teaser as it stands.

## Decision check (Master File revision 3)

| Decision | Where it touches the teaser | Result |
|---|---|---|
| Earth light delay varies (about 3–22 min) | Beat 10: "Earth is eleven light-minutes away... twenty-two minutes out." | Fits: it is one moment in the orbit. No change |
| The leak alarm goes into the game | Beat 9: alert sound, then "Pressure loss alert. Two kilopascals per minute." | Matches v06 patch 9 (same sound and line in build 1). No change |
| Trade-offs over time, the Risk Log | Beat 12: "Each one costs something you'll need later... Everything is a trade-off." | Matches. No change |
| Override reveal (Flight Director, sent earlier, played as if live) | Not in the teaser | Spoiler-free. Keep it out |
| Dad beats ("Work the problem") | Not in the teaser | Could be a trailer moment later; not added, to keep the teaser tight |
| Three sleepers breathe like two resting adults | Beat 7: "They're alive. Asleep, and holding." | No conflict |
| KAY's US flag on her arm | Beat 5 frame shows a chevron patch on her sleeve | Optional edit A below, after v06 patch 16 is approved, so game and teaser match |
| Top bar lamps, notes, quiz | The teaser uses story frames, not interface | No change |
| Mission patch with no lettering | Title card | No change |

## Script

| Beat | Time | Frame file (cut-v4/frames/) | Visual / edit note | Speaker | Line (caption in brackets where it differs) |
|---|---|---|---|---|---|
| 0 | 0:00.0–0:00.1 | beat00_title.png | Frame zero: title card, 3 frames, for the thumbnail. Hard cut to black. | (none) | |
| 2 | 0:00.1–0:02.6 | beat02-03_black.png | Black. Layered crash-boom-bang, then the tail. | (sound only) | Crash, boom, metal groan, debris. |
| 3 | 0:02.6–0:08.2 | beat02-03_black.png | Black. Alarms through a wall. | Hab system | Crew revival overdue. Please respond. (No answer.) |
| 1 | 0:08.2–0:13.8 | beat02-03_black.png | Black, after the hab callout. Glow-line wipe into beat 4. | Narrator | Mars. Nostos Base. You're fourteen, and you're about to wake up alone. |
| 4 | 0:13.8–0:17.1 | beat04_pod.jpg | Avi inside the frosted pod. Slow push-in. | Avi (breathing hard) | Okay. That's not the welcome party. |
| 5 | 0:17.1–0:32.9 | beat05_kay_teen.jpg | Teen KAY, cyan hologram, Nostos chevrons. | KAY | Pod four. Heart rate one-forty. Hello, Avi. [Pod 4. Heart rate 140 bpm. Hello, Avi.] |
| 5 | | | | KAY | I'm KAY, flight engineering. Currently about forty percent of me. [40%] |
| 5 | | | | KAY | Cabin pressure: ninety-eight kilopascals. Don't believe me. There's a dial by the hatch. [98 kPa] |
| 6 | 0:32.9–0:36.8 | beat06_gauge.jpg | The 88 kPa dial (t_gauge.jpg). | Avi | Eighty-eight. [88.] |
| 6 | | | | KAY | Good. You'll be doing that a lot. |
| 7 | 0:36.8–0:43.6 | beat07_pods.jpg | Three amber pods and the open, empty fourth. | Avi | Rest of the crew? |
| 7 | | | | KAY | They're alive. Asleep, and holding. |
| 7 | | | | KAY | The revival gear is wrecked. |
| 8 | 0:43.6–0:50.0 | beat08_kestrel.jpg | Kestrel through the porthole at dawn. Half hold. | KAY | That's Kestrel, our ride back to orbit. It's had a bad day. |
| 8 | | | | Avi | Join the club. |
| 9 | 0:50.0–1:01.6 | beat09_seam.jpg | Alert sound first, then the seam with frost. Hiss. | Hab system | Pressure loss alert. Two kilopascals per minute. [2 kPa/min.] |
| 9 | | | | KAY | In about twenty minutes the air in here is as thin as Everest base camp. [20 min] |
| 10 | 1:01.6–1:11.7 | beat10_comms.jpg | Earth comms screen, letterboxed. Half hold. | Avi | Can we call Earth? |
| 10 | | | | KAY | Earth is eleven light-minutes away. Ask them anything, the answer is twenty-two minutes out. [11 light-minutes, 22 min] |
| 10 | | | | Avi | So... no, then. [So… no, then.] (0.6 s pause after "So") |
| 11 | 1:11.7–1:19.0 | beat11_tape.jpg | Avi tapes the seam; the hiss drops. | KAY | Tape. Humanity's oldest aerospace technology. It buys us hours, not sols. |
| 12 | 1:19.0–1:28.8 | beat12_tradeoff.jpg | Three patch cards, letterboxed. | KAY | Three ways to fix a wall. Each one costs something you'll need later. |
| 12 | | | | Avi | Pick the one that doesn't. |
| 12 | | | | KAY | There isn't one. |
| 12 | | | | KAY | Everything is a trade-off. |
| 13 | 1:28.8–1:39.3 | beat13_window.jpg | Avi at the porthole, looking at Kestrel. | KAY | Before you touch anything. The wall split along its length, not around it. Tell me why. |
| 13 | | | | Avi (quiet) | And if I'm wrong? |
| 13 | | | | KAY | Then we test it before the air does. |
| 14 | 1:39.3–1:45.1 | beat14_title.png | Title card. Narrator line, then about 3 s hold. One low note. No caption. | Narrator | The only way home is the one you build. |

## Art inventory

All frames are 1280×720 and sit in handover/teaser/cut-v4/frames/. "Made from" means the frame is a brightened or re-encoded copy of that art; nothing was cropped and nothing new was generated for the teaser.

| Beat | Frame file | What it shows | Made from (repo path) | Status |
|---|---|---|---|---|
| 0, 14 | beat00_title.png, beat14_title.png | Title card: the Nostos base at night on the horizon, the title | art-src/title/title_B_night_horizon_v2.png (1920×1080, scaled to 1280×720) | Exists |
| 1, 2, 3 | beat02-03_black.png | Plain black | Made in code | Exists |
| 4 | beat04_pod.jpg | Avi inside the frosted pod | assets/art/intro/t_pod_pov_v2.jpg | Exists |
| 5 | beat05_kay_teen.jpg | Teen KAY as a cyan hologram, arms crossed, Avi from behind | assets/art/intro/t_kay_meet_v3.jpg | Exists; optional edit A |
| 6 | beat06_gauge.jpg | The hatch dial reading about 88 kPa | assets/art/intro/t_gauge.jpg (same file) | Exists |
| 7 | beat07_pods.jpg | Three amber-lit pods and the empty fourth | assets/art/intro/t_pods_v2.jpg | Exists |
| 8 | beat08_kestrel.jpg | Kestrel tilted on the plain, through the porthole at dawn | art-src/teaser-frames/t_kestrel.jpg | Exists; optional brief B |
| 9 | beat09_seam.jpg | The split seam with frost | assets/art/intro/t_seam_v2.jpg | Exists |
| 10 | beat10_comms.jpg | The Earth comms screen, letterboxed from 4:3 | r2_comms (the 4:3 original is not in the repo or on this box; this frame is the master copy) | Exists |
| 11 | beat11_tape.jpg | Avi taping the seam | assets/art/hab/t_tape_v2.jpg | Exists |
| 12 | beat12_tradeoff.jpg | Three patch option cards, letterboxed from 4:3 | r2_tradeoff (as beat 10: this frame is the master copy) | Exists |
| 13 | beat13_window.jpg | Avi at the porthole looking out at Kestrel | assets/art/intro/t_window_avram_v2.jpg | Exists |

## Optional art briefs (nothing is required)

Art rules for both: never crop, never make a multi-panel sheet, make each image once at exactly 1280×720, interiors moody but bright enough to see the detail, night exteriors day-for-night (cool blue fill, terrain readable), navy and rust palette, KAY always a teen, no lettering on any patch. Any Avi image uses both references, avram-arena-drums.png and avram-bunk-stretch.png (AUTHORING/character-kit/).

**A. Beat 5, KAY's US flag (an edit, not a new image).** Do it only after Gerry approves v06 patch 16, so the game and the teaser match. Edit beat05_kay_teen.jpg and the same picture in the game, assets/art/intro/t_kay_meet_v3.jpg, at their existing 1280×720 size. Replace the chevron patch on KAY's upper sleeve (her left arm, on the right of the frame) with a small, discreet US flag patch, the same size as the current patch and rendered in the same cyan hologram tones as the rest of her, not in saturated red, white and blue. Keep the Nostos chevron patch on her chest, her face, pose and expression, the hab and Avi exactly as they are. No lettering.

**B. Beat 8, Kestrel as found (only if the lander design changes).** The Master File lists "Lander as found: redraw so the teaser and trailer frames match" as an open art item. If Gerry wants it, generate once at exactly 1280×720: the inside of the Nostos hab at dawn, looking out through a round porthole that fills the middle of the frame. Outside, the Kestrel lander, a boxy ascent vehicle on landing legs, tilted on one crushed leg on a rust-colored plain, dust still settling, a low sun on the horizon. Inside, moody but bright enough to see the porthole ring, its bolts and the bench below it. Navy and rust palette. Match the lander to beat13_window.jpg and to the game's lander art. No people, no lettering.

## Voices (final cast)
KAY: Edge en-US-AvaMultilingualNeural, rate +0%, pitch -2Hz. Avi: Edge en-US-AndrewMultilingualNeural, rate +4%, pitch +2Hz. Narrator: Kokoro-82M am_michael, speed 1.0. Hab system: Edge en-US-AriaNeural, rate -6%, pitch -2Hz. Mom (Edge en-US-MichelleNeural, -3%, -2Hz) and Dad (Kokoro-82M am_santa, 0.88) are not in the teaser.

## The trailer
The trailer still waits on a settled interface: it needs short gameplay screen recordings after the v06 patches, plus these story frames. No new generated art is planned for it beyond the optional briefs above.
