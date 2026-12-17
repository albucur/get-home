# Get Home: distilled working context (from the assistant's conversation memory, Dec 16 2026)
Owner: Gerry (pilot; dictates, so expect mis-transcriptions: "Danny"=Then, "Abraham/Abram"=Avram/Avi, "Honda"=On the, "crimes"=primes, "Whaley"=Watney, "cash"=cache). Studied engineering under theory-heavy Eastern Bloc schooling; the game teaches problem-first. Do NOT put his surname in public files.

## How Gerry wants a bot to work
- Ask before ANY rebuild, rename or code change: show samples or a proposal first and wait for "go" (he bundles more changes in).
- Brainstorm riffs are direction, not literal specs: keep what's strong, fill gaps, drop tangents, flag missing threads.
- Samples first (voices, art) before anything goes into the game.
- Summaries in chat, full versions in files. Review files and briefs are Word .docx (python-docx; no pandoc); add .md only when it's meant for pasting into bots.
- Times in Eastern Time. If something's ambiguous, ask.
- Long jobs: status update every 10–20 min at most. View screenshots and logs once. After a crash, resume from the last saved milestone.
- Developer platforms (GitHub, Vercel, xAI API): dummy-level steps with exact clicks, links and field values.
- Standing role: walk every branch for lockouts, teaching goals, engagement, feasibility.
- Don't polish art that's good enough; only targeted cheap fixes, edits over regeneration.

## Hard workflow rules
- Code, test, build, screenshot on the bot's own computer from a working copy. Each release comes from a clean clone. Cloud agents never write features.
- Conservative milestones; propose a short milestone plan before big builds.
- Every milestone and art file lives in two places (bot's persistent storage + GitHub). Staging on a non-main branch. Keep only the last 1–2 backups.
- Publish only finished, verified batches and only when Gerry says publish/go. Steps: archive site-vNN.tar.gz + SHA-256, create backup/main-<sha>, verify hash, fast-forward main, push, update STATUS, run live checks. Never publish partial work. After a clean publish don't report SHAs or branch names to Gerry.
- Docs: STATUS (what's live, test results, waiting on Gerry, please-test list) gets a short update each publish. The full zero-start HANDOVER pack is rebuilt ONLY when Gerry asks.
- Secrets: never in chat, files or repo. Use a GitHub token via env var through an inline credential helper only; never print it or put it in a remote URL. Demo Mode password is NEVER written anywhere; only its hash lives in code.
- Push pattern: git -c credential.helper= -c credential.helper='!f(){ echo username=x-access-token; echo "password=$TOKEN_ENV"; }; f' push origin <branch>

## Writing rules
- Banned words anywhere (docs too): Gerry's five course words (see the banned regex in tests/m1.test.mjs). Say "build". Never "Chapter": use "Leg" (Leg 1 · The Hab).
- Dialogue punchy but plainly readable; never cryptic or cute. Tell stories fully without dense screens. Never open a line with a name; no words in all caps.
- Teaching is the unspoken objective: super-engaging, true to the world, slick, light on coding, nothing cartoonish. Can't be done well = cut or make it a video.
- Math tops out at logs; harder math visual or given as a value; flag heavy math.
- Videos: only verified real YouTube URLs. Never invent facts, sources or videos.
- Story bank test: shows an important principle AND is memorable.
- Methods: Fermi ballparks, Socratic brainstorm, orbital mechanics woven in, Avi–KAY banter.
- Every clue/plant/setup logged in the Master File's Plants and Payoffs AND PLANTS.md.
- Cultivate the mission name Nostos throughout. Physics reach-backs: flag and point to Build the Suit (sister app) or a refresher.

## Art and screens
- iPad landscape ~2360×1640 (~1180×820 CSS px), no 4K. Page fills width; art blocks fixed size; text panels stretch. Page never scrolls (scrolling inside the right text panel OK).
- NEVER crop generated art, NEVER generate sheets to crop. Generate each image ONCE at exact display size per LAYOUT-SPEC (~half landscape width for story panels). Token-conscious.
- Interiors moody but bright enough to see detail; night exteriors Hollywood day-for-night (cool blue fill, readable). Navy and rust palette.
- Avi images: always pass both avram-arena-drums.png and avram-bunk-stretch.png as references; teen-appropriate.
- Yohan images: face lock yohan-ski-fav.png (character kit); NEVER the ski jacket or goggles; dress for the scene.
- Mission patch has no lettering.
- UI colors: orange = active/next step, primary actions, action prompts, Close buttons. Amber warnings, red critical, cyan only for KAY. No green EXCEPT (approved Dec 16) Main Deck "Completed" label + checkmark.
- Instructions board (bottom bar): when action is required shows the Go ring (orange #ff7a1a circle, navy play triangle, faint outer ring), orange pulsing text. Passive hints plain. On-art TAP prompts orange, pulsing, duplicated in the bar. Text standard = Stories panel size (21px).

## Story and decisions
- Premise: Mars "GET HOME", built from local resources; launch and alloys contracted out. Europa and planetary defense rejected.
- Currencies: time and materials; hints cost light-delay time. One resupply, ordered after build 5, lands ~build 11; arrival is fixed and speed moves the departure date (Master File rev 3). 2–3 designs per build; branches reconverge.
- Ending: Mars-orbit docking (Gemini 4 and 8 stories), then the LEO shuttle. No Earth reentry. Landing legs at build 11.
- Ships: Argo = the ONE orbital ship (Earth→Mars, waits in Mars orbit, flies them home). Kestrel = the Mars lander (kept). Argo pun at intro beat 6 (Jason/Argonauts → "we're in the Odyssey"). Kestrel falcon beat drafted, NOT built (awaiting Gerry).
- Hero Avi (Avram), 14, awake alone at start; interests ice hockey, drums, volleyball, manga. KAY: teen cyan hologram ~15, Socratic, scrambled memory; Musk's steps unlock at builds 1, 3, 8, 10, 13 (+14). Adult KAY archived on the rover backup system = Yohan's "Martian friend".
- Crew: Mom (Commander), Dad (pilot), surgeon. Scheduler gag: Mom's lines are nags, Dad's are misattributed quotes; Avi finds the scheduler bug in build 12.
- Yohan ~9, "Yo" in Avi's speech where natural (from Leg 2). Leg 2 reveal: heartbeat count four becomes five; he'd been living in the rover. Interests ice hockey, guitar, ping pong, accents, phenomenal memory.
- Nostos = mission and base name (callsign "Nostos Base"); Odysseus gag in build 5, patch on title card.
- Libraries via Main Deck drawers: THE CODE (laws + Units), Blueprints, Origin Stories, KAY's Lost Memories (unlock by progress), Avi's Log/recaps, Avi's Notes.
- Coming soon: Save/Restore as copy/paste string; Demo Mode (password gate, unlocks all, Show Answer + "Plug Them In").
- "Evening Stream" replaces "Watch before tomorrow". Drawing engines: JSXGraph, netlistsvg + elkjs, logidrom. Reuse Build the Suit code re-skinned; prefer diagram plug-ins.
- Hosting: GitHub Pages, not Vercel.
- Intro: breaker brings KAY back, 91 = 7×13 check, Martian nod, "Noted. Proceed with landing." Descent log out of the opening.
- Fixed lines: "In about twenty minutes the air in here is as thin as Everest base camp." / "The wall split along its length, not around it. Tell me why." Cabin 88 kPa. Facts: Comet 3,057 cycles; Biosphere 2 8,370 m², O₂ fell to 14.5%; BIOS-3 1972–73.

## Teaching threads
- Mechanical: hoop stress (1) → A-frame (6) → winch (6) → safety factor (8) → truss & beam (9) → buckling (11 or 13, open). Fluids: build 10. Thermal: builds 4, 3, 8.
- Code: airlock (1) → IF/ELSE (2) → state machine (3) → loops (5) → BFS/Dijkstra/A* (7) → knapsack → TSP & P vs NP (11). Typed code only at 2–3 peaks, build 13 first. Cut: buoyancy, corrosion, AC/DC.

## Voices (FINAL CAST)
- KAY: Edge en-US-AvaMultilingualNeural, rate +0%, pitch -2Hz
- Avi: Edge en-US-AndrewMultilingualNeural, rate +4%, pitch +2Hz
- Narrator: Kokoro-82M am_michael, speed 1.0
- Mom: Edge en-US-MichelleNeural, rate -3%, pitch -2Hz
- Hab system: Edge en-US-AriaNeural, rate -6%, pitch -2Hz
- Dad: Kokoro-82M am_santa, speed 0.88, dialect spelling (Chuck Yeager West Virginia drawl feel)
- Rejected: Brian, Emma, William, paid TTS.

## Open questions / waiting on Gerry
- Teaser vs trailer call (recommend both, teaser first). Teaser fixes: beats 2 & 14 spoilers; beat 7 → "The revival gear is wrecked."; beat 5 teen KAY; MERIDIAN → Nostos; patch overlay; brighter frames.
- Kestrel falcon beat approval. Who signed the override. Leg grouping builds 4–14 and which build has Yohan's reveal. Build 2 scrubber numbers. Doubler at 88 kPa vs Earth pressure. Logotype; closing Mom line; Nostoi bonus placement. Buckling 11 or 13. Gemini 8 art. Plant 3 wording; plant 15 proposal.
- iPad playtest feedback on v0.5.0.

## Queued v06 patches (not started; build only on Gerry's go)
1. Main Deck: "Completed" label + checkmark in GREEN (explicit exception).
2. Units: tap-to-explain for every unit except kg, m, s (N, Pa/kPa/MPa, J, W, K, etc.).
3. Title page: no redraw; slide art up ~10–15% so the horizon is ~mid-page, fill the bottom strip black (already near-black) so buttons sit clear of the rover.
More patches may follow.
Note: "answers prefilled" report was an old v04 save in the browser, not a bug (clearing site data fixed it).

## Online pages (Gerry's Library, viewable by link)
https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/<id>: Hub 1c1a091d-4a08-4ff6-983f-c43313352915; Draft 7 da89adb3-dfad-4e35-b349-81d0cc84088c; Story bank 1b983356-bcd0-4dd0-9119-12a802687dc6; Reminder bank 3e00a2de-c75e-431a-87f7-ae4f8be7cace; Interface kit 484f93ee-9ea1-4026-8acc-5b6144471923; Teaser 8afd0f9c-e293-4de0-9cfb-184ddf65a933; Hab story panels 0479090e-1750-4437-84cd-a01a2be4b72b; Bolt-ins 31d254c2-debf-4b58-b272-9011f129baf6; Tracks 3dac1979-b8e6-49c1-b65c-b9d24ba62519; Inventory/trailer e5865c70-c61d-42c5-93f9-73528116c167; Setup a23905fc-c387-49f7-918d-76790576ceca; Draft 6 aea81e07-2976-44f5-a984-85f8446430d6.
Sister app: Build the Suit (separate repo/bot).

## Master File revision 3 (Dec 17 2026)
- "Content Review" is renamed **Master File**: docs/MASTER-FILE.docx (Gerry) and docs/MASTER-FILE.md (bots). It is an evolving record; when a build departs from it, rerun its review loops (content vs teaching objectives, constraints, plants and payoffs, coherence and branch walk) and update it.
- Decided Dec 16–17: light delay varies about 3–22 min; a two-week conjunction blackout around builds 10–11; resupply arrival fixed, speed moves the departure date; the resupply lander is a black box; cargo damage; the override was a real Flight Director clearance sent earlier and played as if live; Road Mapping interlude after build 1 with the parts counter; score = sols to home (shortfalls cost sols, crate drives); Risk Log; disguised Got It quiz, notes as fundamentals, drawer tabs; three-foot world; Dad's sayings as Avi's memories (AUTHORING/dad-sayings-v1.docx); eye candy; top bar lamps (dark panel, "All systems nominal" line); KAY's US flag; first full Fermi in build 2.
- v06 (approved, not built, waits on Gerry's go): 16 patches, listed in STATUS.md and PATCH-LIST.md.
