# HANDOVER · GET HOME app (for a bot with zero context)

Owner: Gerry (Eastern Time). The player is a 14-year-old. Teaching is the unspoken goal; it must stay engaging, true to the Get Home world, nothing cartoonish.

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
- **M2 brief (for reference).** Ten beats in `/workspace/get-home/intro-beats.docx` (approved: KAY starts offline, Avi resets a tripped breaker, glitchy boot with the prime check and a nameless Martian nod; the descent-log line is "Noted. Proceed with landing." and is found later, never in the intro). Slot: `chapters/intro/beats.js`. Reuse: KAY panel, story slider layout, bars, breaker from the UI kit (`.gh-breaker` in components.css).
- **M3 Leg 1, the hab: done** (Tue Dec 15 2026 4:05 PM ET). Player `chapters/hab/hab.js` (one renderer per stage kind: talk, cut, fermi, sequence, hints, trade, stress, stories, drawing, decrypt, watch, ifelse, field), words and numbers `chapters/hab/builds.js`, styles `chapters/hab/hab.css`, art `assets/art/hab/` and `assets/art/story/<slug>/` (all reused). Route `#/hab/<build>/<stage>`. Choices live in localStorage `gh.hab` (per build: guess, why, cuts, fermi, order, lock, yield, design, corner, scrub, vars1/vars2, f...). Budget bars use `gh.budget` as before. Hook `GH_HOOKS.hab` (`do` holds each stage's actions). Screens opened from a build (story, drawing, THE CODE) show a BUILD button back (sessionStorage `gh.ret`, PATCH-LIST P6/P7). Test `tests/m3.test.mjs`.
- **Numbers.** Cabin 88 kPa, r 2.0 m, 6061-T6 yield 276 MPa, SF 2. Peak = K p r / t (K: round 2.5, rounded 4, sharp 10). Design A joint 4 mm (SF 2.51, yields at 221 kPa); design C bare 3 mm at 56.5 kPa (SF 2.93, 166 kPa). The fan sim (`GH_FANSIM`) and the field-test rates are DEMO tuning, marked in builds.js.
- **Published** once after M3 (see STATUS). Next publish only when Gerry asks, same steps: clean clone, all suites, secret scan, backup branch, fast-forward main.
- **Next: build 3** (Keep the Lights On). Add it as a third entry in `GH_HAB.builds`; the player needs no changes for the existing stage kinds.

- **M4 layout: done** (Tue Dec 15 2026). Full-width stage, +2 px fonts, 640 px art column, scrolling text panels, control strip (top right on every screen and overlay), big bars and icons, Evening Stream. Art slot sizes and render sizes: **LAYOUT-SPEC.md** (all future art is generated once at those sizes). Test `tests/m4.test.mjs`.

- **Story bookkeeping:** every planted clue and its payoff is tracked in **PLANTS.md** (update it whenever a plant or payoff moves).

- **M5 navigation: done.** Main Deck (`assets/js/kit/deck.js`, words in `data/deck.js`); the navigation trail and control strip live in `assets/js/core/app.js` (`GH.back()`, `backInfo()`, `strip()`). Add a new leg as an entry in `GH_DECK.chapters` with its build numbers. Player-facing word is **Leg**; code identifiers keep their old names (`GH_DECK.chapters`, `chapters/`). Player name: `GH.NAME`, write `{P}` in data. Test `tests/m5.test.mjs`.

- **M6 intro feel: done.** Auto-play, skip, PAUSE and per-beat sounds live in `chapters/intro/intro.js` (`onLine`, `schedule`, the beat-id sound table); glitch and wipe-nudge styles at the end of `intro.css`. Sounds: `python3 tools/sfx/make_sfx.py` rebuilds `assets/audio/sfx/`. Play one with `GH.audio.sfx(name)`. Test `tests/m6.test.mjs`.

- **M7 intro voices: done.** Script `tools/voice/make_voices.mjs` reads `chapters/intro/beats.js`, writes `tools/voice/lines.json`, `assets/audio/voice/b<beat>_<step>.mp3` and `chapters/intro/voice.js`. Clip ids follow the step index in beats.js, so after editing a beat re-run the script (it re-renders only changed lines and deletes orphans). Spoken-only rewording goes in its `SAY` table. Voice rules: never open a line with the name, no all-caps words, casual wording, check by ear. edge-tts lives at `/workspace/.venv-tts/bin/edge-tts`. Test `tests/m7.test.mjs`.

## How to work (Gerry's hard rules)
- Propose a short milestone plan before big builds; one milestone at a time.
- Code, test, build and screenshot on the box from this working copy; release from a clean clone. Cloud agents never write features.
- Commit on `staging`. Never push main. Publish only when Gerry says "publish": numbered archive with SHA-256, backup/main-<sha> branch, verify, push, update STATUS.md, live checks.
- Each milestone archive lives in two places: `/workspace/get-home/archives/` and the bot store `get-home/archives/`. Keep only the last 2.
- Art: never generate in a milestone unless agreed; never crop generated art; generate once at display size. Avram images always pass both reference images in `/workspace/shared/avram-character/`.
- Writing: dialogue punchy but plainly readable; tell stories fully but keep screens light. Never use Gerry's five banned course words anywhere, docs included (the exact list is the banned regex in tests/m1.test.mjs; say 'build' instead). HTML attributes and one netlistsvg JSON key spell one of them in code; players never see those.
- Maths tops out at logs; harder values are handed over as given values. Never invent facts or videos.
- Look at screenshots and logs once; status every 10-20 minutes on long jobs; after a crash resume from the last commit.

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
- **docs/content-review.docx is THE master file** ("GET HOME: Content Review"; content-review.md is the same text for bots). It follows the Draft 7 structure and includes the full branch walk, problems found, fact checks, garden check, Fermi and orbit map, per-build detail, and all decisions since Draft 7. Open questions and open art items are near the end. Copies are in the store get-home/.
- docs/outline-draft-8.docx (Draft 8) is superseded and kept for the record. Do not edit content there; update Content Review.

## Earlier outline (superseded)
- docs/outline-draft-8.docx is the master project outline (Draft 8): premise, cast, intro, Legs and builds 1-14, ladders, libraries, clue trail, Plants and Payoffs, open questions. docs/outline-draft-8.md is the same text for bots.
