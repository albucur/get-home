# HANDOVER · GET HOME app (for a bot with zero context)

Owner: Gerry Hendley (Eastern Time). The player is a 14-year-old. Teaching is the unspoken goal; it must stay engaging, true to the Get Home world, nothing cartoonish.

## Milestones
- **M1 foundation: done** (Tue Dec 15 2026 3:10 PM ET). Shell, interface kit, THE CODE, drawing cards, pop-ups, every tool type once.
- **M2 intro: done** (Tue Dec 15 2026 3:40 PM ET). Engine `chapters/intro/intro.js`, words `chapters/intro/beats.js`, styles `chapters/intro/intro.css`, art `assets/art/intro/` (all reused frames). The breaker is a drawn SVG in intro.js, not the UI kit's `.gh-breaker`. Hook `GH_HOOKS.intro` (`next()`, `act()` does the pending hands-on step, `flip(k)`, `brk`, `pressure`). Test `tests/m2.test.mjs`.
- **M2 brief (for reference).** Ten beats in `/workspace/get-home/intro-beats.docx` (approved: KAY starts offline, Avram resets a tripped breaker, glitchy boot with the prime check and a nameless Martian nod; the descent-log line is "Noted. Proceed with landing." and is found later, never in the intro). Slot: `chapters/intro/beats.js`. Reuse: KAY panel, story slider layout, bars, breaker from the UI kit (`.gh-breaker` in components.css).
- **M3 hab chapter, builds 1 and 2: next.** The intro's last beat hands off with a placeholder card (opens the hoop stress card); point it at build 1 in `chapters/intro/beats.js` (beat 10) when M3 lands. Then publish once, when Gerry says so.
- **M3 detail.** Slot: `chapters/hab/builds.js`. Plan source: `/workspace/get-home/overnight-review/src/setup.tsx` (build 1 tables DESIGNS, BUDGET, HINTS). Story scripts: `/workspace/get-home/story-panels/stories_v2.json` and `hab-story-scripts.docx`.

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
- Only the Comet story has art in the app; the other four stories come with M3.
