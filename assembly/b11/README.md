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
| 3 · Story screens and dialogue | In progress | | `block3-story/` | To be filled in when the block is saved. |
| 4 · Blackout risk escalation and trade-off | Not started | | | |
| 5 · Quizzes, Code Laws #20–#22, voices, SFX | Not started | | | |
| 6 · Deck unlock, Demo Mode, version bump, full suites, changelog | Not started | | | |

## Decisions
- Blackout escalation (Gerry, 6:17 PM ET): follow the ledger. Swap "boil-off drift" for "throat thermal margin" in KAY's blackout list. OPEN R-02, R-03, R-06 become WORSE; REDUCED stay REDUCED; R-08 unchanged until Build 15; OPEN R-09 becomes REDUCED if the feed ends cavitation-free, else WORSE.
- Dialogue fix (Gerry, 7:06 PM ET): Avi's "big piston A₂ ten times wider … lifts ten times the force" is marked as a dialogue fix. Always stick with the physics; simplify, never misstate. Proposed: "big piston A₂ with ten times the area". Awaiting approval.

## Open points
- Inlet pressure slider read as tank ullage pressure.
- Inducer arrives through the M11 part picker (later block), not as a toy slider.
- Step 3 inlet formula wraps onto a second line in its narrow box.
