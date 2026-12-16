# GET HOME · Review pack v0.4 (BUILD 0.4.0 · M7)

Your iPad playtest notes, done as four milestones (M4 to M7). Play it at **https://albucur.github.io/get-home/** on the iPad in landscape. Turn the sound on: the intro now has sound effects and voices.

## What to try first
1. Title, then TAP TO START. On the first card, wipe the frost off the pod glass (a hand shows you where).
2. Let the intro play itself. Tap the text to skip ahead; PAUSE in the bottom bar stops auto-play.
3. Tap MAIN DECK (top right, always there). Pick a leg, open THE CODE, BLUEPRINTS, ORIGIN STORIES and LOST MEMORIES from the tabs or the drawers at the bottom.
4. In build 1, open SEE IT WORK at the airlock, then use the big ◀ BACK TO BUILD. Every Close and Back now returns exactly where you came from.

## M4 · Layout and readability
- The stage fills the iPad width: no more black side stripes. Art keeps its size; text panels stretch.
- Every font +2 pt (title lettering unchanged). Tool and part icons about 2.2x bigger (171 px tiles, four across). Sols and Aluminum bars: big numbers, new layout.
- Intro scenes and the Evening Stream art are much larger (about half the screen). Story art unchanged.
- Build screens with art and a question (for example build 2's "The Fan That Can't Decide"): art large on the left, the question and answers under it, dialogue full height on the right.
- Pick a design: the hab interior is 640x480 on screen, regenerated once at 1280x960 from the old picture (the original is kept as a backup).
- The text panel on the right scrolls inside itself, with a fade and a ▼ MORE button.
- "Demo" is gone everywhere (the title button says MAIN DECK); "Beat" is gone from the intro header (it shows 2/10); "Watch before tomorrow" is now **Evening Stream**.
- Intro gauge swapped for the picture that really reads about 88 kPa.
- Layout spec for future art: layout-spec.docx (art slot sizes and the pixel size to generate at).

![Intro, first card](/workspace/get-home/app/shots/m4/02-intro-card1.png)
![Build screen: art and question on the left](/workspace/get-home/app/shots/m4/04-build-art-question.png)
![Intro inventory: big icons and bars](/workspace/get-home/app/shots/m4/03-intro-inventory.png)
![Evening Stream](/workspace/get-home/app/shots/m4/07-evening-stream.png)

## M5 · Navigation
- **Main Deck** is the home page. Tabs: LEGS, THE CODE, BLUEPRINTS, ORIGIN STORIES, LOST MEMORIES. "Chapter" is now **Leg** everywhere you can see.
- Pick a leg and the deck shows only that leg's laws, blueprints, stories and KAY's lost memories. A bottom row of wide **drawers** opens the full libraries (room for a fifth drawer later).
- **Control strip**, top right on every screen and over every pop-up: ◀ BACK TO <where you were> when there is somewhere to go back to, MAIN DECK always, sound on/off. It has room for two more buttons.
- Every pop-up and card has a big ✕ CLOSE. Back from a drawing opened on a card brings the card back.
- The last panel of a story offers what comes next (back to the build you came from, or the next story); the last stage of each build offers the next build or LEG DONE.
- THE CODE is one scrolling list (no pages). Drawings live in BLUEPRINTS.
- LOST MEMORIES: the sources behind every story and the Evening Stream videos come back as you play; two corrupted descent-log fragments sit there, unreadable, for later.
- The player's name is one setting (default Avram) used by all 11 lines that said it. No name prompt yet.
- Mission name NOSTOS shows on the deck (patch), in headers and on the comms panel ("Nostos Base").

![Main Deck, Leg 1](/workspace/get-home/app/shots/m5/01-main-deck-hab.png)
![BACK TO BUILD from a drawing](/workspace/get-home/app/shots/m5/04-drawing-back-to-build.png)
![Lost Memories](/workspace/get-home/app/shots/m5/03-lost-memories.png)

## M6 · Intro feel
- First card: a hand sweeps across the frosted glass with WIPE THE GLASS until you start rubbing (same on the dusty window).
- KAY's boot glitch is much bigger: colour-split ghosts, slicing, scanlines and a flickering holo panel.
- Lines that don't need you play on their own. Tap to skip ahead; PAUSE / AUTO-PLAY in the bottom bar (remembered).
- Sound effects: muffled alarm and thud, a swish while wiping, pod beeps, breaker clunk and power hum, KAY boot and glitch, the dial, message chirps, the leak hiss, the tape. All made from scratch for Get Home (no samples), public domain (CC0).
- The sound button in the control strip silences everything. On the iPad, sound starts after your first tap (Apple's rule).

![Wipe the glass](/workspace/get-home/app/shots/m6/01-wipe-nudge.png)
![KAY's glitch](/workspace/get-home/app/shots/m6/03-kay-glitch.png)

## M7 · Intro voices
- All 51 spoken intro lines are voiced, in sync with auto-play: the next line comes half a second after a voice ends; a tap cuts it short.
- Cast (Microsoft Edge neural voices): **KAY** Ava (pitch -2 Hz), **Avram** Andrew (+4% speed, +2 Hz), narrator captions Brian, Mom's recorded reminder Emma, hab system lines William.
- Every clip was checked with speech recognition for wrong words, odd pauses and late starts. Two short lines were re-said ("Eighty-eight", "Then what?"). Screen text in capitals is spoken in normal case, so nothing gets read as French.
- Muted, the text still plays at reading speed. If the player picks another name, the lines that say "Avram" go silent instead of saying the wrong name.
- Clips rebuild from the beat text with one command, and only lines that changed are re-rendered.

**Worth a listen:** KAY's "…Kay. KAY online. Mostly." (beat 5) and the hab system lines (beat 4). If any voice sounds off, tell me the line and I'll redo just that one.

## Plants and payoffs
Also in PLANTS.md in the repo. Nothing here is built in the game yet unless the status says so.

| # | Plant (setup) | Where it is planted | Where it pays off | Status |
|---|---|---|---|---|
| 1 | Descent-log clue trail, step 1: the log is corrupted | Early build 2 (first fragment found) | Leads to steps 2 to 5 | Planned. Placeholder "corrupted" entries exist in Lost Memories (M5); no story text yet |
| 2 | Descent-log clue trail, step 2: Earth's copy of the log carries impossible timestamps | Build 5 | Proves the on-board log was altered or replayed | Planned, not built |
| 3 | Descent-log clue trail, step 3 | About build 8 | Narrows down when the override was entered | Planned, not built |
| 4 | Descent-log clue trail, step 4: a checksum build | Build not chosen yet | Shows which copy of the log is genuine | Planned, build not placed yet |
| 5 | Descent-log clue trail, finale | The final Go/No-Go | The trail resolves before launch | Planned, not built |
| 6 | Who signed the override: "Noted. Proceed with landing." | The line itself is found later, never in the intro | Not placed yet | **Open question** |
| 7 | Yohan's reveal: KAY's heartbeat count goes from four to five; he has been living in the rover | Chapter 2, at the airlock | The fifth survivor joins the story | Planned (first-pass script drafted in chat), not built |
| 8 | Yohan's "Martian friend" is the archived adult KAY on the rover's backup system; she rationed the scrubber and the power | Chapter 2, with Yohan | Her memory may hold what teen KAY lost | Planted idea; payoff not placed yet |
| 9 | The scheduler bug: Mom's nag lines and Dad's misattributed quotes | Intro (Mom's recorded stretch reminder) and later scheduler lines | Build 12: Avram finds the bug | Plant live in the intro (beat 2); payoff planned, not built |
| 10 | The Odysseus / Nostos gag | Mission name NOSTOS (title card, top bars) | Build 5 | Planned, not built |
| 11 | Resupply ordered | After build 5 | Lands about build 11 | Planned, not built |
| 12 | Musk's engineering steps unlock one at a time | Build 1 (step 1: question every requirement, live in the design review) | Further steps at builds 3, 8, 10, 13 and 14 | Step 1 live (build 1); the rest planned |
| 13 | The deliberate 98 kPa line | Teaser and intro beat 5: KAY says ninety-eight kilopascals | The hatch gauge reads 88 kPa; the player learns to check KAY | Live in the intro (beat 5, gauge t_gauge.jpg reads about 88) |

## Open items
- **Player's log drawer**: a fifth drawer on Main Deck for the end-of-leg take-aways. Room is left; not built, no placeholder.
- **Save/Restore button** in the control strip (upcoming).
- **Demo Mode button** in the control strip (upcoming): unlock everything, Show Answer and "Plug Them In" on every challenge, behind a password or magic link.
- Player name prompt (the name setting exists; nobody asks for it yet).
- Who signed the override ("Noted. Proceed with landing.") is still open.
- Voices and sound for the builds (only the intro has them for now).
