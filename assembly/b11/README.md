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
| 5 · Quizzes, Code Laws #20–#22, voices, SFX | Not started | | | |
| 6 · Deck unlock, Demo Mode, version bump, full suites, changelog | Not started | | | |

## Decisions
- Blackout escalation (Gerry, 6:17 PM ET): follow the ledger. Swap "boil-off drift" for "throat thermal margin" in KAY's blackout list. OPEN R-02, R-03, R-06 become WORSE; REDUCED stay REDUCED; R-08 unchanged until Build 15; OPEN R-09 becomes REDUCED if the feed ends cavitation-free, else WORSE.
- Dialogue fix (Gerry, 7:06 PM ET): Avi's "big piston A₂ ten times wider … lifts ten times the force" is marked as a dialogue fix. Always stick with the physics; simplify, never misstate. Approved by Gerry (7:30 PM ET): "big piston A₂ with ten times the area". Applied in `chapters/fuel/b11-data.js`.

## Open points
- Inlet pressure slider read as tank ullage pressure.
- Inducer arrives through the M11 part picker (later block), not as a toy slider.
- Step 3 inlet formula wraps onto a second line in its narrow box.
