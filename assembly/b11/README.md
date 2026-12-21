# Build 11 · Feed the Beast — assembly workspace

Holding area for Build 11 blocks while it is built piece by piece (Gerry, Dec 20, 2026, 7:08 PM ET).
Each block is saved here as a snapshot, with a log of what it contains and where it goes in the build.
The live source of truth is the app itself (`chapters/fuel/b11*`, route `#/b11/...`) on GitHub `staging`.
Build 11 is not on the Main Deck yet and is not published.

Script: Full Game Script Rev 2, Build 11, pp. 60–63 (`/tmp/script_rev2.txt` lines 3339–3545).
Target version: `BUILD 0.16.0 · v16.0`.

## Block log

| Block | Status | Commit on staging | Snapshot here | Goes where |
|---|---|---|---|---|
| 1 · Art | Done | `3bbdcae` | `block1-art/b11_feed_bench.jpg` | `assets/art/ascent/b11_feed_bench.jpg`; shown on `#/b11/1` (opening scene), uncropped. Kept as is per Gerry (6:45 PM ET). |
| 2 · Toys | Done | `5d0a0a9`, cleanup `6d4e741` | `block2-toys/` (b11-data.js, b11.js, b11.css, shots) | `chapters/fuel/b11-data.js`, `b11.js`, `b11.css`, wired in `index.html`. `#/b11/2` Toy 11A Pascal jack; `#/b11/3` Toy 11B pump loop and cavitation; `#/b11/4` Toy 11B series chain. |
| 3 · Story screens and dialogue | Done | `156c44a` | `block3-story/` (b11-data.js, b11.js, b11.css, shots/block3_*.png) | `chapters/fuel/b11-data.js`, `b11.js`, `b11.css`. Route now `#/b11/1..7`. `#/b11/1` opening: scene, Yo fourth-wall line (J-4W2), KAY, Avi Pascal line with `P = F/A` on its own line (approved dialogue fix: "with ten times the area"). `#/b11/2` Toy 11A. `#/b11/3` jack STATUS GREEN (after lift), Avi "just spin it faster", Yo 110% with `*CRACKLE-PING-PING!*`, cavitation ALARM, Avi "FREEZING COLD liquid?!", KAY explanation. `#/b11/4` M11 picker (Pascal jack seals, wide suction pipe, inducer + 3 decoys; Toy Play line), then Toy 11B pump loop. `#/b11/5` cleared pump drawing, Avi suction gauge line, STATUS GREEN cavitation eliminated, bypass valve beat (Avi six hours, KAY Step four). `#/b11/6` Toy 11B series chain; after deleting the bypass valve: MUSK STEP 4 UNLOCKED and series reliability dialogue (left panel, ▼ MORE). `#/b11/7` blackout ALARM (SOL 170), KAY blackout line ("throat thermal margin"), Avi "Two weeks completely on our own". Pump inlet formula broken intentionally at the minus sign. |
| 4 · Blackout risk escalation and trade-off | Done | `39c30c2` | `block4-blackout-tradeoff/` (b11-data.js, b11.js, b11.css, shots/block4_*.png) | `chapters/fuel/b11-data.js`, `b11.js`, `b11.css`. `#/b11/7` blackout: on entry, OPEN R-02 (b2_single_string), R-03 (r_b3a/r_b3c) and R-06 become WORSE, REDUCED stay REDUCED; R-08 unchanged; OPEN R-09 (b10_throat) becomes REDUCED if the feed ends cavitation-free (`clearAfterCav` and pump not cavitating), else WORSE. RISK LOG panel under the art lists the results. New `#/b11/8` trade-off: Avi's feed-system line; A gas-generator turbopump logs OPEN R-10 Complex pump series chain; B electric-battery pump logs REDUCED Feed risk; C high-pressure blowdown tank discussed, no card. |
| 5 · Quizzes, Code Laws #20–#22, voices, SFX | Done | Block 5 commit on `staging` (the commit that adds `block5-quiz-laws-audio/`) | `block5-quiz-laws-audio/` (b11-data.js, b11.js, b11.css, core/ = sourcecode.js, code-cards.js, tools-extra.js, m28_b11.spec.js, voice/ 23 MP3s + lines, sfx/ 3 new, shots/block5_*.png) | `chapters/fuel/b11-data.js`, `b11.js`, `b11.css`: route now `#/b11/1..10`. `#/b11/9` Got It quiz + optional MORE FOR MY NOTES (Cavitation Physics; Pipe Friction & Suction Head), all four explanations shown even on a first-try right pick; right answers at positions 3, 4 and 2. `#/b11/10` wrap with DECRYPTED IN THE CODE panel, Code Laws #20 Pascal's Law, #21 Pressure Head & Bernoulli, #22 Series Reliability, each with a holo sim button. ▶ LISTEN buttons on every spoken line, STATUS GREEN, ALARM and MUSK STEP 4 banner. SFX: crackle-ping + cavitation alarm on `#/b11/3`, crackle when the pump toy cavitates, STATUS GREEN chimes, Musk Step 4 chime, fading radio static + conjunction alarm on `#/b11/7`, quiz ok/beep. `assets/audio/voice/b11_*.mp3` (23 clips); `assets/audio/sfx/crackle.mp3`, `fade.mp3`, `conjalarm.mp3`. `data/code-cards.js`: cards c20_pascal, c21_bernoulli, c22_series under key `B11`. `assets/js/kit/tools-extra.js`: TOOLS.pascal, bernoulli, series. `assets/js/core/sourcecode.js`: unlock fix. `tests/m28_b11.spec.js`. |
| 6 · Deck unlock, Demo Mode, version bump, full suites, changelog | Done (not published) | Block 6 commit on `staging` (the commit that adds `block6-deck-release/`) | `block6-deck-release/` (b11.js, app.js, deck.js, demo.js, m28_b11.spec.js, shots/block6_*.png) | `assets/js/kit/deck.js`: Build 11 item opens after Build 10 (Demo Mode jumpable), DONE state, Leg 4 footer text; `GH.buildDone(11)` reads `gh.b11.done`. `assets/js/kit/demo.js`: `b11` in ACTIVE, SHOW ANSWER and PLUG THEM IN for Build 11. `assets/js/core/app.js`: BUILD 0.16.0 · v16.0. `chapters/fuel/b11.js`: nominal −4 parts once per playthrough. `tests/m28_b11.spec.js`: Block 6 checks. Older suites' version checks updated. |

## Decisions
- Blackout escalation (Gerry, 6:17 PM ET): follow the ledger. Swap "boil-off drift" for "throat thermal margin" in KAY's blackout list. OPEN R-02, R-03, R-06 become WORSE; REDUCED stay REDUCED; R-08 unchanged until Build 15; OPEN R-09 becomes REDUCED if the feed ends cavitation-free, else WORSE.
- Dialogue fix (Gerry, 7:06 PM ET): Avi's "big piston A₂ ten times wider … lifts ten times the force" is marked as a dialogue fix. Always stick with the physics; simplify, never misstate. Approved by Gerry (7:30 PM ET): "big piston A₂ with ten times the area". Applied in `chapters/fuel/b11-data.js`.

## Code Law unlock
- Build 11 wrap (`#/b11/10`) marks `PW_STORE` key `B11` done (`PW_STORE.done('B11')`), not `done(11)`, because the old vault card `rocket` ("The rocket equation", BUILD 11 · MASS) sits at ch 11 sub 1. Cards #20, #21 and #22 all use `ch: 'B11', sub: 1`, so all three unlock together and the rocket card stays locked.
- Bug confirmed (Builds 9 and 10): `PW_STORE.done(n)` marks only `subs:{1:true}` and `buildDone()` checked `subs[k]`, so #17 (ch 9 sub 2) and #19 (ch 10 sub 2) stayed locked after the build was done.
- Fix (Gerry approved, 7:58 PM ET): in `assets/js/core/sourcecode.js`, a completed build (`ch[n].built`) now unlocks every card of chapter n; Build 1 keeps its old rule. Saved progress that already has the build done is fixed too. Tested in m28: #16 to #19 locked before, unlocked after.

## Open points
- Inlet pressure slider read as tank ullage pressure.
- Inducer arrives through the M11 part picker (later block), not as a toy slider.
- Step 3 inlet formula wraps onto a second line in its narrow box.
