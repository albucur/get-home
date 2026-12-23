# HANDOVER · GET HOME · zero-start guide for the next bot

## START HERE · for a New Bot (BUILD 0.19.0 · v19.0 · Wed Dec 23, 2026, ET)

Welcome. You are taking over Get Home with nothing but this repo. Read in this exact order:

1. **`HANDOVER.md`** (this file): START HERE, then the project background, rules and publish procedure below.
2. **`STATUS.md`**: what is live in v19.0, the handover summary, the two Mars opening-card notes, teaser/trailer status, the box-to-GitHub file map, and what waits on Gerry.
3. **`handover/WORKFLOW-RULES.md`**: all standing Get Home rules through Dec 23, 2026 (reports, PDF delivery, art, UI, writing, science, staging, security). Where older text below disagrees, the workflow rules win (for example, review documents are now **PDF**, not Word).
4. **`handover/CODE-ART-TOYS-MAP.md`**: every build, interlude, interactive toy, art folder, canonical ship/character reference and Main Deck drawer, mapped to its files and routes, with a quick fix index.
5. **`handover/teaser/README.md`**: the trailer asset and re-render map (v1 complete; v2 paused at Milestone v2-B).

Then, as needed: `docs/MASTER-FILE.md` (master content), `LAYOUT-SPEC.md`, `PLANTS.md`, `PATCH-LIST.md`, `AUTHORING/`, `handover/reports/` (morning reports v17.0 to v19.0).

### Live state
- Live: https://albucur.github.io/get-home/ · Version **BUILD 0.19.0 · v19.0** (published Wed Dec 23, 2026).
- 16 Builds, 5 Legs, 4 Interludes, 37 Code Laws, 20 Live Blueprints, 23 Origin Stories / 80 panels, 32 Evening Streams, 102 Kay's Lost Memories, 37 Units Glossary, 54 Avi's Notes. 1,021/1,021 Playwright checks passing.

### Repo access and pushing
- Repo: https://github.com/albucur/get-home (public), served by GitHub Pages from `main`.
- Push with the token stored in the environment variable **`GH_GETHOME_TOKEN`** (never print it, never write its value into a file, remote URL or git config):
  ```bash
  git -c credential.helper= -c credential.helper='!f(){ echo username=x-access-token; echo "password=$GH_GETHOME_TOKEN"; }; f' push origin main staging
  ```
- If the variable is missing, make a fine-grained token as described in section 4 ("Making your own GitHub token").
- Stage explicit named paths only; **never `git add -A`**.

### Run and verify locally
```bash
cd /workspace/get-home/app            # or your clone
python3 -m http.server 8891 --bind 127.0.0.1 &
# open http://127.0.0.1:8891/index.html
cd tests && npm install               # once
node m1.test.mjs                      # then the other suites (see README.md "Run the tests")
```
- Check layouts on the **3 target viewports** with Playwright: `1180×682` (Gerry's iPad Safari full screen), `1180×820` (iPad landscape), `1611×962` (desktop).
- After publishing, confirm the version string on the live site and re-run the suites against the live URL.

### Overnight staging and backups
- Build and verify overnight work on `staging` (`origin/staging`), never directly on `main`.
- Before publishing, back up the live `main` to `backup/main-<short id>`; **keep only the 2 most recent backups** and the 2 most recent archives.
- Publish once per finished, verified batch. After a clean publish, don't report SHAs or branch names to Gerry.
- After an overnight run or release, deliver the consolidated tagged morning report in chat + PDF (`handover/skills/release-and-batch-morning-report/SKILL.md`).

### Resume the paused v2 trailer render (Milestone v2-B)
The v2 render was paused at 12:51 PM ET on Dec 23, 2026 so this handover could be finished first. Resume only on Gerry's go-ahead.
1. Read `handover/teaser/README.md` (v2 files, Gerry's approved notes, full v2-B steps) and `handover/teaser/trailer-v2/script/trailer-v2-script.md`.
2. Recreate the working paths: `ln -sfn "$PWD/handover/teaser/trailer-v1" /workspace/get-home/trailer-v1` and `ln -sfn "$PWD/handover/teaser/trailer-v2" /workspace/get-home/trailer-v2`, and serve the app on port 8891.
3. Make final v2 voices for the new/changed lines (31 lines total, locked voices), record the new live captures (Build 7 chemistry atom balance, Build 11 parts picker, Origin Stories grid), build the upgraded rocket launch SFX, mix to −14 LUFS.
4. Render from the v1 compositor with the v2 Frame 0 and end card (Mars base + US flag), encode under 50 MB, run the 6-point QA, add the v2 MP4 and QA files under `handover/teaser/trailer-v2/`, and update STATUS.md.

### Pending app change
- Mars opening card: replace `assets/art/title/bg_night.jpg` with `handover/teaser/frames/mars_base_with_flag_clean.png` (see the two notes in STATUS.md). Waits on Gerry's go-ahead.

---

*The rest of this file is the earlier zero-start guide (written Dec 16, 2026, after v0.5). It is kept for background; `handover/WORKFLOW-RULES.md` and `STATUS.md` carry the current rules and state.*


Written Wed Dec 16 2026, after v0.5 (BUILD 0.5.0 · M13) went live; refreshed for BUILD 0.19.0 · v19.0 on Wed Dec 23 2026. This file plus the repo is everything a bot in another account needs: it has no access to the previous bot's computer or storage.
**Refresh rule:** this full handover pack (HANDOVER, README-first, distilled context, all supporting files) is rebuilt **only when Gerry asks**, not on every build. STATUS.md still gets a short update on each publish.

## 1. What the project is
GET HOME is a Mars engineering learning game for a 14-year-old player, a static web app on GitHub Pages (not Vercel). Repo: https://github.com/albucur/get-home . Live: https://albucur.github.io/get-home/ . Sister app: **Build the Suit** (separate repo and bot); Get Home reuses its THE CODE engine and some pop-ups, re-skinned.
Teaching is the unspoken objective: super-engaging, true to the world, slick, light on coding, nothing cartoonish.

## 2. The owner and how he likes to work
- Gerry is a pilot. He dictates, so expect mis-transcriptions: "Danny" = Then, "Abraham/Abram" = Avram/Avi, "Honda" = On the, "crimes" = primes, "Whaley" = Watney, "cash" = cache.
- He studied engineering long ago under theory-heavy Eastern Bloc schooling; the game teaches problem-first, hands-on.
- **Do not put his surname in public files.**
- **Ask before ANY rebuild, rename or code change:** show samples or a proposal first and wait for "go" (he usually bundles more changes in).
- Brainstorm riffs are direction, not literal specs: keep what's strong, fill gaps, drop tangents, flag missing threads.
- Samples first (voices, art) before anything goes into the game.
- Approves plans before content gets built; one milestone at a time, with his playtest feedback.
- Summaries in chat, full versions in files. Review files and briefs are Word .docx (python-docx; no pandoc on the box); add .md only when meant for pasting into bots.
- Times in Eastern Time. If something is ambiguous, ask.
- Long jobs: status update every 10–20 min at most. View screenshots and logs once. After a crash, resume from the last saved milestone.
- Developer platforms (GitHub, Vercel, xAI API): dummy-level step-by-step instructions with exact clicks, direct links and field values.
- Standing review role: walk every branch for lockouts, teaching goals, engagement and feasibility.
- Don't polish art that's already good enough; only targeted cheap fixes Gerry flags, edits over regeneration.
- Token-conscious about art: never crop, never sheets to crop, generate once at display size.

## 3. Hard workflow rules
- Code, test, build and screenshot on the bot's own computer from a working repo copy. Each release is built from a clean clone. Cloud agents never write features; at most a tiny exact publish job on verified work.
- Conservative milestones; propose a short milestone plan before big builds.
- Every milestone and every generated art file lives in two places: the bot's persistent storage and GitHub. Staging happens on a non-main branch (`staging`). Keep only the last one or two backups.
- Publish only finished, verified milestones, and only when Gerry says "publish". Never publish partial work. After a clean publish, don't report SHAs or branch names to Gerry.
- Secrets: never in chat, files or the repo. The Demo Mode password is NEVER written anywhere; only its hash lives in code.

- The Master File is an evolving record, not a binding spec. Whenever a build departs from it, rerun its review loops for that change (content vs teaching objectives, constraints, plants and payoffs, coherence and branch walk) and update the file to match.

## 4. Publish procedure (step by step)
1. Gerry says "publish". Work must be finished and verified.
2. Fresh clone of `staging` into a temp folder; `cd tests && npm install`; run all suites m1 to m13 (see README). All must pass. Run a secret scan (`git grep -n -i -E "password|token|secret"` and review hits; the Demo password must not appear).
3. Make the numbered archive of the site: `tar --exclude=.git --exclude=tests/node_modules -czf site-vNN.tar.gz -C <clone> .` and `sha256sum site-vNN.tar.gz > site-vNN.tar.gz.sha256`. Keep the archive outside git (it is large); commit only the .sha256 into `archives/`.
4. Create the backup branch of the current live main: `git branch backup/main-$(git rev-parse --short origin/main) origin/main` and push it.
5. Verify the hash: `sha256sum -c site-vNN.tar.gz.sha256`.
6. Fast-forward `main` to `staging`: `git checkout main && git merge --ff-only staging`.
7. Push with the token through the inline credential helper (never print the token, never put it in a remote URL or git config). If the token is in env var GH_GETHOME_TOKEN:
   `git -c credential.helper= -c credential.helper='!f(){ echo username=x-access-token; echo "password=$GH_GETHOME_TOKEN"; }; f' push origin main`
   then the same for `staging` and the backup branch.
8. Update STATUS.md (short update: live build, tests, waiting on Gerry, please-test list), commit to staging and main, push both.
9. Live checks: wait a minute for GitHub Pages, confirm the version string on https://albucur.github.io/get-home/ and run the suites with URL0 set to the live URL.
10. Keep only the last two archives and the last two backup branches (see section 12).

### Making your own GitHub token (fine-grained)
1. Sign in to GitHub as an account with write access to albucur/get-home. Open https://github.com/settings/personal-access-tokens/new
2. Token name: e.g. "get-home-publish". Expiration: pick a date (e.g. 90 days).
3. Repository access: "Only select repositories", choose **albucur/get-home**.
4. Permissions → Repository permissions → **Contents: Read and write**. Leave the rest as is.
5. Click "Generate token", copy it once, and store it as an environment secret (e.g. GH_GETHOME_TOKEN) in your own environment. Never paste it into chat, files or the repo.

## 5. Writing rules
- Banned words anywhere, docs included: Gerry's five course words (the exact list is the banned regex in tests/m1.test.mjs; it covers the words for a taught session, a talk, a course unit, a taught group and set work, and their plurals). Say "build". Never "Chapter": use "Leg" (Leg 1 · The Hab). (Code identifiers such as CSS class names or JS module paths are not player text.)
- Dialogue punchy but plainly readable; never cryptic or cute. Tell stories fully without dense screens.
- Voice lines: never open a line with a name; no words in all caps.
- Math tops out at logs; harder math is shown visually or given as a value; flag heavy math.
- Videos: only verified real YouTube URLs. Never invent facts, sources or videos.
- Fundamentals fold into the big story problems; apply the feasibility test. Anything that can't be done well is cut or becomes a video.
- Story bank test: a story must show an important principle AND be memorable.
- Methods: pepper in Fermi ballparks, use the Socratic brainstorm, weave in orbital mechanics, pepper in Avi–KAY banter.
- Every clue, plant and setup MUST be logged in the Master File's Plants and Payoffs section AND in PLANTS.md.
- Cultivate the mission name **Nostos** throughout.
- Physics reach-backs: flag them and point to Build the Suit or a refresher.

## 6. Art and screens
- iPad landscape about 2360×1640 (about 1180×820 CSS px), no 4K. Page fills the full width; art blocks fixed size; text panels stretch.
- The page never scrolls. Scrolling inside the right text panel is OK. Storyboard panels and their dialogue fit one iPad landscape screen.
- NEVER crop generated art, NEVER generate sheets to crop. Generate each image ONCE at its exact display size per LAYOUT-SPEC.md (story panels about half the landscape width, minus menus and buttons).
- Interiors moody but bright enough that a human eye sees the prompted detail; night exteriors use a Hollywood day-for-night look (cool blue fill, terrain and structures readable), never pitch-dark. Navy and rust palette.
- **Avi** images: always pass BOTH reference images avram-arena-drums.png and avram-bunk-stretch.png. Keep him teen-appropriate.
- **Yohan** images: face lock yohan-ski-fav.png (character kit); NEVER draw him in the ski jacket or goggles; dress him for the scene.
- Mission patch: no lettering.

## 7. UI standard (v0.5)
- Orange (#ff7a1a) = the active/next step, primary actions, action prompts and Close buttons. Amber for warnings, red for critical, cyan only for KAY.
- No green, EXCEPT (approved Dec 16, queued for v06): the Main Deck "Completed" label and its checkmark.
- Instructions board (bottom bar): when an action is required it shows the **Go ring** (orange #ff7a1a circle, navy play triangle, faint outer ring) and orange pulsing text. Passive hints are plain. Passive notes ("Avi filed a note") use GH.toast: no orange, no pulse.
- On-art TAP prompts are orange, pulsing, and duplicated in the bar.
- Text standard = the Stories panel size, 21 px, for right-hand text boxes, pop-ups and law cards.
- Every pop-up uses GH.dialog with an orange ✕ CLOSE and closes back to where it was opened. Back buttons carry ◂.
- Drawer subtitles must fit whole. Formulas sit on their own line.
- Top bar (decided, v06 patch 10): dark panel, nothing broken means no lights. Red Master Warning flashes when an alarm starts, shows "muted" once muted, stays lit until the build clears it. Amber Master Caution for things that can wait a little. White Message lamp when the hab system, Mom or Dad speaks. No steady nominal light; "All systems nominal" is spoken and shown as a text line after each fix. Mission patch top-left, a bigger Earth beside the Sol and parts counters showing today's light delay.

## 8. Story and decisions
- Premise: Mars "GET HOME", built from local resources; launch and alloys contracted out. Europa and planetary defense were rejected.
- Currencies: time and materials; hints cost light-delay time. One resupply, ordered after build 5, lands around build 11, inside the conjunction blackout. Arrival is fixed by the landing site's light and dust season; speed moves the departure date (rev 3, replaces "speed changes cargo mass only"). The score is sols to home: a parts shortfall costs sols (rover drives to crates), never the game. 2–3 designs per build; branches reconverge.
- Ending: Mars-orbit docking (Gemini 4 and 8 stories), then the LEO shuttle. No Earth reentry. Landing legs at build 11.
- Ships: **Argo** = the ONE orbital ship (Earth→Mars, waits in Mars orbit, flies them home). **Kestrel** = the Mars lander (kept). Argo pun at intro beat 6 (Jason/Argonauts → "we're in the Odyssey"). Kestrel falcon beat drafted, NOT built (awaiting Gerry).
- Hero **Avi (Avram)**, 14, awake alone at start; interests ice hockey, drums, volleyball, manga.
- **KAY**: teen cyan hologram, about 15, Socratic, scrambled memory; Musk's steps unlock at builds 1, 3, 8, 10, 13 (+14). Adult KAY, archived on the rover backup system, is Yohan's "Martian friend".
- Crew: Mom (Commander), Dad (pilot), surgeon. Scheduler gag: Mom's lines are nags, Dad's are misattributed quotes; Avi finds the scheduler bug in build 12.
- **Yohan**, about 9, "Yo" in Avi's speech where natural (from Leg 2). Leg 2 reveal: the heartbeat count goes from four to five; he had been living in the rover. Interests: ice hockey, guitar, ping pong, accents, phenomenal memory.
- **Nostos** = mission and base name (callsign "Nostos Base"); Odysseus gag in build 5; patch on the title card.
- Libraries via Main Deck drawers: THE CODE (laws + Units), Blueprints, Origin Stories, KAY's Lost Memories (unlock by progress), Avi's Log/recaps, Avi's Notes (fifth drawer, v0.5, with end-of-Leg recap).
- Coming soon: Save/Restore as a copy/paste string; Demo Mode (password gate, unlocks all, Show Answer + "Plug Them In").
- "Evening Stream" replaces "Watch before tomorrow". Drawing engines: JSXGraph, netlistsvg + elkjs, logidrom. Prefer diagram plug-ins.
- Intro: the breaker brings KAY back, 91 = 7×13 check, Martian nod, "Noted. Proceed with landing." The descent log is out of the opening.
- Fixed lines: "In about twenty minutes the air in here is as thin as Everest base camp." / "The wall split along its length, not around it. Tell me why." Cabin 88 kPa. Facts: Comet 3,057 cycles; Biosphere 2 8,370 m², O₂ fell to 14.5%; BIOS-3 1972–73.
- **Master File revision 3 decisions (Dec 16–17 2026)**, all in docs/MASTER-FILE.md, "Changes in revision 3": Earth light delay varies about 3–22 min; a two-week conjunction blackout around builds 10–11; the resupply lander as a black box; cargo damage; the override reveal (a real Flight Director clearance, sent around deorbit or entry interface and played by the computer as if live; teaches checking where data comes from, and command authority); the Road Mapping interlude after build 1 (inventory, parts counter, work breakdown, critical path, decision tree, risk grid); the Risk Log; the disguised Got It quiz and notes as fundamentals with drawer tabs; the three-foot world; Dad's sayings as Avi's memories (pool: AUTHORING/dad-sayings-v1.docx; pilot sayings to come); eye candy for crises and finishes; top bar lamps; KAY's US flag; the first full Fermi in build 2.
- A new game starts with nothing decrypted (v0.5). A report that "answers are already given from the airlock on" turned out to be an old v04 save in the browser, not a bug.

## 9. Teaching threads
- Mechanical: hoop stress (1) → A-frame (6) → winch (6) → safety factor (8) → truss & beam (9) → buckling (11 or 13, open). Fluids: build 10. Thermal: builds 4, 3, 8.
- Code: airlock (1) → IF/ELSE (2) → state machine (3) → loops (5) → BFS/Dijkstra/A* (7) → knapsack → TSP & P vs NP (11). Typed code only at 2–3 peaks, build 13 first. Cut: buoyancy, corrosion, AC/DC.

## 10. Voices (FINAL CAST) and the voice pipeline
| Role | Engine and voice | Settings |
|---|---|---|
| KAY | Edge en-US-AvaMultilingualNeural | rate +0%, pitch -2Hz |
| Avi | Edge en-US-AndrewMultilingualNeural | rate +4%, pitch +2Hz |
| Narrator | Kokoro-82M am_michael | speed 1.0 |
| Mom | Edge en-US-MichelleNeural | rate -3%, pitch -2Hz |
| Hab system | Edge en-US-AriaNeural | rate -6%, pitch -2Hz |
| Dad | Kokoro-82M am_santa | speed 0.88, dialect spelling (Chuck Yeager West Virginia drawl feel) |
Rejected: Brian, Emma, William, paid TTS.

Regenerating the intro voices (from the repo root):
```
python3 -m venv ~/.venv-tts && ~/.venv-tts/bin/pip install edge-tts          # Edge neural voices (needs internet)
python3 -m venv ~/.venv-kokoro && ~/.venv-kokoro/bin/pip install kokoro-onnx soundfile   # Kokoro-82M, Apache-2.0, runs locally
mkdir -p ~/tts-models && cd ~/tts-models
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
cd - ; sudo apt-get install -y ffmpeg      # if ffmpeg is missing
EDGE_TTS=~/.venv-tts/bin/edge-tts KOKORO_PY=~/.venv-kokoro/bin/python \
  KOKORO_MODEL=~/tts-models/kokoro-v1.0.onnx KOKORO_VOICES=~/tts-models/voices-v1.0.bin \
  node tools/voice/make_voices.mjs
```
The script reads chapters/intro/beats.js, writes tools/voice/lines.json, assets/audio/voice/b<beat>_<step>.mp3 and chapters/intro/voice.js. It re-renders only changed lines and deletes orphans; `--force` re-renders all, `--only b5_08,b6_02` re-renders some. Clip ids follow the step index in beats.js, so re-run after editing a beat. Spoken-only rewording goes in its SAY table. Defaults in the script point at the previous bot's paths; the env vars above override them. Check new clips by ear. Then run tests/m7.test.mjs.
Sound effects: `python3 tools/sfx/make_sfx.py` rebuilds assets/audio/sfx/.

## 11. Open questions / waiting on Gerry
- iPad playtest feedback on v0.5.0 (please-test list in STATUS.md).
- Queued v06 patches (section 13): build only on Gerry's go.
- Teaser vs trailer call (recommend both, teaser first). Teaser fixes: beats 2 and 14 spoilers; beat 7 → "The revival gear is wrecked."; beat 5 teen KAY; MERIDIAN → Nostos; patch overlay; brighter frames.
- Kestrel falcon beat approval.
- Settled Dec 17: who signed the override (Master File section 20). New, from the revision 3 review loops: who was awake for the landing; a launch window for the slow resupply ship; parts counter vs the materials bar; whether the Message lamp lights for Dad's memories; pilot sayings to come (Master File section 27, questions 25–29).
- Leg grouping for builds 4–14, and which build has Yohan's reveal.
- Build 2 scrubber numbers. Doubler at 88 kPa vs Earth pressure.
- Logotype; closing Mom line; Nostoi bonus placement.
- Buckling in build 11 or 13. Gemini 8 art.
- Plant 3 wording; plant 15 proposal.
- "Yo" for Yohan: no natural place in Leg 1; applies from Leg 2.

## 12. Branches, archives, backups
- `main` = live site (GitHub Pages). `staging` = working branch; keep it identical to main between builds (fast-forward).
- `backup/main-<sha>` branches: snapshots of previous live versions. Keep only the last two.
- Release archives site-v04.tar.gz and site-v05.tar.gz (about 77 MB and 97 MB) are too big for git. Their .sha256 files are committed in archives/. The archives live on the previous bot's computer and store, which another account cannot reach; everything needed to rebuild the site is in git history (each release is a commit on main), so a missing archive can be rebuilt from the release commit with `git archive`.

## 13. Queued for v06 (approved, not built; build only on Gerry's go)
The list as of Dec 17 2026. Show a proposal or samples first and wait for his go, since he may bundle more in. Details: STATUS.md and docs/MASTER-FILE.md ("Changes in revision 3").
1. **Main Deck: "Completed" and its checkmark in green.** The one approved exception to the no-green rule, only for this label and checkmark.
2. **Every unit tappable or hoverable wherever it appears.** The unit cards already exist (data/units.js).
3. **Title page:** no redraw. Slide the art up 10–15% so the horizon sits at about mid-page, and fill the bottom strip with black so the buttons sit on dark ground.
4. **Seal the Seam: TRADE-OFF wording.** The "LATER:" label becomes "TRADE-OFF", and each option is reworded in-world. A: "Uses 3 panels. Those are the same panels the fuel tanks are built from." B: "The liner is also our storm shelter. Use it here and the dust storm hits harder." C: "Cheapest now. The oxygen-rich air raises the fire risk all the way to launch." (chapters/hab/builds.js around lines 56–60, data/kit.js lines 10–12.)
5. **Seal the Seam pacing:** KAY walks through the options one at a time, each with a Socratic question, then a side-by-side compare, then "Commit to A?" with KAY reacting. No new art.
6. **Dad beat in build 1:** "Work the problem" as Avi's memory in Dad's voice (Kokoro am_santa 0.88), kept as a card.
7. **Risk Log**, first used at the Seal the Seam commit: the chosen option's downside becomes an amber Risk card that carries forward.
8. **Build 2 brought up to the Master File:** Avi's garden eureka plus the plant-area Fermi (830 g O2 a day, 12–94 m² per person, BIOS-3 8 m², Biosphere 2 at 14.5%; a garden helps but can't replace the scrubbers). Fix the sleepers line: torpor cuts only 20–30%, so three sleepers are about two resting adults, and the current "Slowly. Mostly it's you." is wrong. Give the scrubber pick the same TRADE-OFF wording, pacing and Risk Log. Replace the generic breathe ending.
9. **The teaser's leak alarm** sound plus the hab line "Pressure loss alert. Two kilopascals per minute." in build 1.
10. **Top bar lamps:** Master Warning (red), Master Caution (amber) and Message (white). No steady nominal light; an "All systems nominal" line after fixes.
11. **Mission patch top-left and a bigger Earth** showing the light delay.
12. **Notes drawer tabs** (Got It, Doesn't Add Up, Clues and so on), with notes reworded as fundamentals, including the airlock note.
13. **Got It quiz for builds 1 and 2.**
14. **Remove the "optional" note** in Origin Stories.
15. **Finish effect** when a build completes.
16. **KAY's US flag arm patch**, and edit the boot-sequence poses that show the old patch. All six kt poses and kay_neutral.jpg show a plain crescent-moon chest patch: edit them, don't regenerate.

## 14. Docs map
| File | What |
|---|---|
| README.md | Read me first: run, test, folder map, reading order |
| HANDOVER.md | This guide |
| STATUS.md | Live build, tests, waiting on Gerry, please-test, queued patches |
| docs/MASTER-FILE.docx / .md | THE master content file (formerly Content Review; Draft 7 structure, branch walk, fact checks, Plants and Payoffs, open questions, revision 3 review loops) |
| docs/outline-draft-8.docx / .md | Superseded outline, kept for the record |
| LAYOUT-SPEC.md | Layout, art slot sizes, render sizes, v0.5 UI standards |
| PLANTS.md | Plants and payoffs |
| AUTHORING/ | Authoring guides, character kit with reference images, exported Pages |
| handover/ | Supporting files: plans, review packs, voice samples and picks, milestone notes, scripts, test logs, UI kit |
| art-src/ | All generated art, used and unused, with ART-MAP.md |
| PATCH-LIST.md | Patches to reused/vendored code; planned items |

## 15. Earlier online Pages (Gerry's Library)
These Pages live in the previous account and may not open from another account. Their content is exported as markdown in AUTHORING/pages/. Pictures stored inside those Pages could not be exported; they appear as (image: name), and most of those images are in art-src/ or assets/. Pages: Hub (morning review), Draft 7 content review, Draft 6 mission map, Story bank, Parent reminder bank, Interface kit, Teaser, Hab story panels, Bolt-ins, Teaching tracks, Asset inventory and trailer plan, Setup and the Hab, Visual swatches rounds 1–2.

---

Paths under /workspace/... in this appendix were on the previous bot's computer; copies of most of them are in handover/ and art-src/.

# Appendix A · Code notes from earlier milestones (kept from the previous HANDOVER)

## v0.5 (M8 to M13), published Wed Dec 16 2026 as BUILD 0.5.0 · M13
- **M8:** text-size standard, instructions board (GH.instr, Go ring, orange active state), orange on-art taps. Styles in assets/css/v05.css (loaded last).
- **M9:** pop-up standard GH.dialog and GH.toast in assets/js/kit/ui.js; progress helpers GH.buildDone(n), GH.legDone(c), GH.setLegDone(id) (localStorage gh.legs), GH.nextLeg() in deck.js.
- **M10:** GH_UNITS (data/units.js), GH.units / GH.unitPop, formula lines (GH_EQLINES).
- **M11:** GH.picker (ui.js), items in data/parts.js.
- **M12:** tools/voice/make_voices.mjs renders the narrator and Dad with Kokoro (tools/voice/kokoro_render.py). Fresh save: PW_STORE starts with an empty ch. Trail: in-app link clicks set linkNav, so forward moves are never read as Back.
- **M13 Avi's Notes:** data data/notes.js (GH_NOTES: kind clue|take, leg, at = leave a route | enter a route | build n done). Logic assets/js/kit/notes.js: watches hashchange, files into localStorage gh.notes, shows the passive toast "Avi filed a note". Board route #/notes (fifth drawer in GH.libButtons). Recap route #/recap/<leg>, words in data/deck.js chapters[].recap {label,title,from,avi,checks:[{q,o,a,why,hint}]}. A Leg with a recap is done only when its builds are done and gh.legs[id] is set by the recap. Styles assets/css/notes.css. Test tests/m13.test.mjs. Give each new Leg its own notes and a recap field.

## Milestones
- **M1 foundation: done** (Tue Dec 15 2026 3:10 PM ET). Shell, interface kit, THE CODE, drawing cards, pop-ups, every tool type once.
- **M2 intro: done** (Tue Dec 15 2026 3:40 PM ET). Engine `chapters/intro/intro.js`, words `chapters/intro/beats.js`, styles `chapters/intro/intro.css`, art `assets/art/intro/` (all reused frames). The breaker is a drawn SVG in intro.js, not the UI kit's `.gh-breaker`. Hook `GH_HOOKS.intro` (`next()`, `act()` does the pending hands-on step, `flip(k)`, `brk`, `pressure`). Test `tests/m2.test.mjs`.
- **M2 brief (for reference).** Ten beats in `handover/plans/intro-beats.docx` (approved: KAY starts offline, Avi resets a tripped breaker, glitchy boot with the prime check and a nameless Martian nod; the descent-log line is "Noted. Proceed with landing." and is found later, never in the intro). Slot: `chapters/intro/beats.js`. Reuse: KAY panel, story slider layout, bars, breaker from the UI kit (`.gh-breaker` in components.css).
- **M3 Leg 1, the hab: done** (Tue Dec 15 2026 4:05 PM ET). Player `chapters/hab/hab.js` (one renderer per stage kind: talk, cut, fermi, sequence, hints, trade, stress, stories, drawing, decrypt, watch, ifelse, field), words and numbers `chapters/hab/builds.js`, styles `chapters/hab/hab.css`, art `assets/art/hab/` and `assets/art/story/<slug>/` (all reused). Route `#/hab/<build>/<stage>`. Choices live in localStorage `gh.hab` (per build: guess, why, cuts, fermi, order, lock, yield, design, corner, scrub, vars1/vars2, f...). Budget bars use `gh.budget` as before. Hook `GH_HOOKS.hab` (`do` holds each stage's actions). Screens opened from a build (story, drawing, THE CODE) show a BUILD button back (sessionStorage `gh.ret`, PATCH-LIST P6/P7). Test `tests/m3.test.mjs`.
- **Numbers.** Cabin 88 kPa, r 2.0 m, 6061-T6 yield 276 MPa, SF 2. Peak = K p r / t (K: round 2.5, rounded 4, sharp 10). Design A joint 4 mm (SF 2.51, yields at 221 kPa); design C bare 3 mm at 56.5 kPa (SF 2.93, 166 kPa). The fan sim (`GH_FANSIM`) and the field-test rates are DEMO tuning, marked in builds.js.
- **Published** once after M3 (see STATUS). Next publish only when Gerry asks, same steps: clean clone, all suites, secret scan, backup branch, fast-forward main.
- **Next: build 3** (Keep the Lights On). Add it as a third entry in `GH_HAB.builds`; the player needs no changes for the existing stage kinds.

- **M4 layout: done** (Tue Dec 15 2026). Full-width stage, +2 px fonts, 640 px art column, scrolling text panels, control strip (top right on every screen and overlay), big bars and icons, Evening Stream. Art slot sizes and render sizes: **LAYOUT-SPEC.md** (all future art is generated once at those sizes). Test `tests/m4.test.mjs`.

- **Story bookkeeping:** every planted clue and its payoff is tracked in **PLANTS.md** (update it whenever a plant or payoff moves).

- **M5 navigation: done.** Main Deck (`assets/js/kit/deck.js`, words in `data/deck.js`); the navigation trail and control strip live in `assets/js/core/app.js` (`GH.back()`, `backInfo()`, `strip()`). Add a new leg as an entry in `GH_DECK.chapters` with its build numbers. Player-facing word is **Leg**; code identifiers keep their old names (`GH_DECK.chapters`, `chapters/`). Player name: `GH.NAME`, write `{P}` in data. Test `tests/m5.test.mjs`.

- **M6 intro feel: done.** Auto-play, skip, PAUSE and per-beat sounds live in `chapters/intro/intro.js` (`onLine`, `schedule`, the beat-id sound table); glitch and wipe-nudge styles at the end of `intro.css`. Sounds: `python3 tools/sfx/make_sfx.py` rebuilds `assets/audio/sfx/`. Play one with `GH.audio.sfx(name)`. Test `tests/m6.test.mjs`.

- **M7 intro voices: done.** Script `tools/voice/make_voices.mjs` reads `chapters/intro/beats.js`, writes `tools/voice/lines.json`, `assets/audio/voice/b<beat>_<step>.mp3` and `chapters/intro/voice.js`. Clip ids follow the step index in beats.js, so after editing a beat re-run the script (it re-renders only changed lines and deletes orphans). Spoken-only rewording goes in its `SAY` table. Voice rules: never open a line with the name, no all-caps words, casual wording, check by ear. edge-tts lives at `/workspace/.venv-tts/bin/edge-tts`. Test `tests/m7.test.mjs`.

## How the pieces fit
- `GH.screen(id,{render(stage,args)})` registers a screen; `GH.frame({...})` gives the standard chrome. Return `{leave}` to clean up.
- THE CODE engine is Build the Suit's `sourcecode.js`, patched (PATCH-LIST P1). Cards are data in `sourcecode-data.js` plus `data/code-cards.js`. A card's `tools:[...]` adds pop-ups; `kind:'draw'` + `draw:'<id>'` makes a drawing card with a SEE IT WORK button.
- New pop-ups: add `PW_SCX.TOOLS.<name>={title,label,def,cue,line,build(T,d,h)}` in `tools-extra.js`. The layout hook puts drawings left and words right.
- Circuits: write the netlist in `drawings.js`, run `node ../tools/dump_layout.mjs` from `tests/`, tune in its TUNE table, re-run tests.
- Unlock state: localStorage `gh.v1` (builds done), budget bars: `gh.budget`.

## Known limits
- Circuit layout tuning is a top pad only so far; per-part nudges are supported in `tools/dump_layout.mjs` but not yet needed.
- Typed code has no KAY hints (needs a server key, not in M1). The checker runs in a Web Worker with a 1.5 s limit.
- All five hab stories are in the app. Stories for builds 3 onward are not written yet.

## Master file
- **docs/MASTER-FILE.docx is THE master file** ("GET HOME: Master File", called Content Review until revision 3 on Dec 17 2026; MASTER-FILE.md is the same text for bots). It follows the Draft 7 structure and includes the full branch walk, problems found, fact checks, garden check, Fermi and orbit map, per-build detail, and all decisions since Draft 7. Open questions and open art items are near the end. Copies are in the store get-home/.
- docs/outline-draft-8.docx (Draft 8) is superseded and kept for the record. Do not edit content there; update the Master File.

## Earlier outline (superseded)
- docs/outline-draft-8.docx is the master project outline (Draft 8): premise, cast, intro, Legs and builds 1-14, ladders, libraries, clue trail, Plants and Payoffs, open questions. docs/outline-draft-8.md is the same text for bots.
