# WORKFLOW RULES · GET HOME · standing rules through Wed Dec 23, 2026 (ET)

All standing rules for the Get Home project in one place, for a brand-new bot. Where an older doc (for example the Dec 16 HANDOVER.md body or handover/context-distilled.md) disagrees with this file, **this file wins**. Owner: Gerry (Eastern Time).

Companion files: `HANDOVER.md` (START HERE at the top), `STATUS.md`, `handover/CODE-ART-TOYS-MAP.md`, `handover/teaser/README.md`.

## 1. Reports and delivery

- **Morning-report workflow rule (approved by Gerry, Dec 22, 2026):** after an overnight run, multi-build batch or release publish, write **one consolidated tagged review report**. Every item that needs Gerry's call gets its own tag (`A1` to `I2`, `J1` to `N3`, `O1` to `S2`, and so on), and **all unreviewed tags from earlier reports are carried forward first**. Deliver it in chat **and as a PDF attachment**. The approved example is `handover/reports/morning-report-v17.0.pdf` (+ `.md`); the skill is copied at `handover/skills/release-and-batch-morning-report/SKILL.md`. Include this rule whenever a handover pack is rebuilt.
- **PDF delivery rule (from Dec 21, 2026):** every document made for Gerry (review files, briefs, reports) is delivered as a **PDF**. Add the `.md` only when it is meant for pasting into bots. This replaces the earlier Word (.docx) rule.
- **Status cadence:** on long jobs, send a status update every 10 to 20 minutes at most (about every 15 minutes during trailer renders). View screenshots and logs once. After a crash, resume from the last saved milestone.
- Summaries in chat, full versions in files. If something is ambiguous, ask.

## 2. Working with Gerry

- **Ask before any code change outside an approved run:** show samples or a proposal first and wait for his "go" (he usually bundles more changes in). Samples first (voices, art) before anything goes into the game.
- When a review asks for regenerated panels to be shown before coding, **show them first**.
- **Follow the Full Game Script strictly** (no legacy builds since Dec 19, 2026). Any deviation in dialogue, toys or UI needs a good reason and must be highlighted to Gerry for approval. Always hunt for script holes (for example a character told to present something with no lines written) and raise them.
- Gerry dictates, so expect mis-transcriptions ("Abraham/Abram" = Avram/Avi, "Whaley" = Watney, "Danny" = Then).
- Times in Eastern Time.
- Changelog entries record game behaviour and interface changes as they happen; the Full Game Script and Master File are updated from the changelog only once enough changes accumulate.

## 3. Staging, publish and security

- Build, test and screenshot on the bot's own computer from a working repo copy. Each release is built from a clean clone.
- Every milestone and every generated art file lives in two places: the bot's persistent storage and GitHub.
- **Staging** happens on a non-main branch (`origin/staging`). Keep only the **last two backups** (`backup/main-*`) and the last two release archives.
- Publish once per finished, verified batch, never partial work. Follow the archive, SHA-256, backup and live-check steps in HANDOVER.md section 4. **After a clean publish, omit commit SHAs and branch names** when reporting to Gerry.
- Push with the token in the environment variable `GH_GETHOME_TOKEN` through the inline credential helper (HANDOVER.md section 4). Never print it.
- **Never `git add -A` or `git add .`**: stage explicit named paths only (old screenshots in `shots/` stay untracked).
- **Zero secrets** in chat, files or the repo: no tokens, no Demo Mode password or hash, and **never Gerry's surname** in public files. Run a secret scan before every push.

## 4. Art rules

- **At least 3 art panels per build and interlude:** opening art, action art in the middle of the build, and exit art; more where the story calls for it. Art must not thin out in later builds; keep Origin Story art generous and never thin (multi-panel).
- **Blueprints (Live Drawings):** always show the actual part or device alongside the live blueprint schematic (the `.bp-split` layout), so it is concrete, never abstract lines alone.
- **Characters:** check every panel shows the character the scene calls for. **Avi** is 14, with cobalt-blue hair and a dark hoodie (on Dec 22 the bot wrongly drew Ada in place of Avi). **Yo** is 9, with dark curls. **KAY** keeps her canonical look. Character kit: `handover/skills/kids-character-kit/SKILL.md` and `AUTHORING/`.
- **Canonical ships**, generated from a locked reference image so each design stays consistent panel to panel:
  - **Nostos** Mars ascent vehicle: finless, 2-stage MAV.
  - **Argo**: 4-engine, white, with a shorter rounded windowed crew cone.
  - **Astra X**: stainless-steel Starship lookalike with 2 aft + 2 forward flaps, a dark heat-shield belly and vertical windows (the Earth "shuttle" is this crewed Starship, not an old NASA Space Shuttle).
  - Small artistic licenses are fine, but nothing cartoonish, laughable or physically silly (for example big tail fins or a 45° pitch just off a Mars pad). New art gives ships a modern look.
- **Deep space:** backgrounds much brighter and richer than a realistic dark starfield, because the human eye can't see what a dark rendering shows. A bright, luminous Milky Way sky was "perfect" for Argo.
- **US flags:**
  - Every wide exterior view of the Mars base includes a US flag.
  - Vehicles (rover, ascent ship, Argo, Hermes lander and similar) carry a small, understated, tasteful US flag, "more as a suggestion".
  - When a large US flag is already visible in the frame (such as at the Mars base), omit the flag on the vehicle so flags aren't duplicated.
  - Hull flags always have the stars (canton) facing forward, toward the nose / direction of travel.
- Keep the same location's layout consistent between consecutive panels (crop or reframe rather than changing what is beside a character).
- Never crop multi-panel sheets; generate once at display size. Interiors a little brighter, not washed out, keeping the dark navy palette. Don't polish art that is already good enough; prefer edits over regeneration.
- Art thinned out in Builds 3 to 16 compared with Builds 1 and 2; backfilling that is queued for a later revision.

## 5. UI and layout rules

- **Target viewports:** test on the real ones, `1180×682` (Gerry's iPad Safari full screen), `1180×820` (iPad landscape) and `1611×962` (desktop). Wide, short windows make art taller and can cut off content below it.
- **Text sizes:** no text anywhere at 13px or smaller. Dialogue 22px; repeated recognizable buttons and labels (speaker names, LISTEN, ▼ MORE) may be 16px. Where raising sizes would break a layout, bring that screen to Gerry first; trimming verbosity is allowed to make room.
- **Toys:** every control and visual readout in the script's toy spec exists so the player manipulates the science hands-on, so none may be dropped. Toy controls must never be clipped, off-screen, or placed inside a scrollable overflow below ▼ MORE. Never shrink the toy panel to squeeze controls in; if controls don't fit in the same un-scrolled viewport alongside the toy, give the toy its own dedicated step. If a toy doesn't work or isn't feasible, flag it rather than shipping it half-baked.
- Badges and kickers that use a `·` separator and would wrap mid-phrase are split intentionally onto separate title and subtitle lines.
- Palette: navy, rust for Mars; orange for active steps and primary actions; amber warnings; red critical; cyan only for KAY. No green HUD in the trailer.

## 6. Writing, science and audio rules

- **Formulas:** every math or chemical formula goes on its own dedicated line; number substitutions and prose go on lines below, never inline.
- **Numeric ranges** use the word "to" (for example "1 to 3"), never a dash.
- **Quizzes, Fermi ballparks and puzzle choices:** always vary or scramble the option order so the correct answer is never predictably first.
- **Banned player-facing words:** lesson, lecture, module, class, homework. Say "build". Never "Chapter" for players: say "Leg".
- **Player-facing name:** the younger brother is **Yo** (never Yohan). Trailer rule (Dec 23, 2026): keep Yo off the trailer.
- **Script vs screen:** separate direction instructions (scene, SFX and stage directions, design notes) from literal on-screen text. Show audible SFX cues only as short bracketed labels like `[Master Warning Alarm]`. SCENE lines that only describe what the illustrations already show are removed; a SCENE line stays when it tells something the picture can't show (a hidden action, temperatures, distances).
- **Science:** always stick with the physics and science; when a handwave is needed for complexity, abstract or simplify, never misstate. Misstatements in script dialogue are marked as dialogue fixes. Trailer wording (Dec 23, 2026): say "the science" rather than "physics" or "math", because chemistry is included too.
- **Sound:** include sound effects wherever scenes call for them, even if the script doesn't spell them out. Bracketed SFX cues are stripped before text-to-speech.
- **Voices:** never run `tools/voice/make_voices.mjs`. The FINAL CAST is in HANDOVER.md section 10 and handover/voice/picks.md.
