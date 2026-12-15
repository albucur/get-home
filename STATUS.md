# STATUS · GET HOME app

Updated Tue Dec 15 2026 3:10 PM ET. Version on screen: BUILD 0.1.0 · M1.

## What's live
Nothing is published. M1 (foundation) is finished and verified on the box at /workspace/get-home/app, archived as site-v01 (box and bot store, SHA-256 verified), and pushed to GitHub albucur/get-home on the staging branch only. main is not pushed.

## M1: what is built
- Title card B v2 (live HTML, night horizon, patch, version bottom right). Tap to start.
- Demo deck: one tile per card or tool type, chips for every math pop-up, slots for the intro (M2) and the hab chapter (M3).
- THE CODE: 14 cards (10 law cards + 4 drawing cards), LITE / DEEP CODE switch, tap-a-symbol legend, KaTeX with chemistry, paged grid, card detail in two columns, LAW DECRYPTED hologram with a demo "finish next build" button.
- Drawing cards (law + live diagram): beam (JSXGraph), hydraulic line (JSXGraph), circuit (netlistsvg + elkjs, saved tuned layout), AND/NAND airlock gate (logidrom, patched copy).
- Math pop-ups: 13 in total. New: hoop stress (with the two cuts), hole shape, partial pressure, and balance-the-atoms for LiOH, garden and Sabatier. Every law card now has at least one.
- Story slider (The Comet, 4 panels), trade-off choice with time and materials bars, light-delay hint ladder, KAY holo panel with the boot and prime self-check, code blocks (drag or tap), typed code (hidden checks in the browser), ROCKET EQ calculator.

## Test results
`tests/m1.test.mjs` at 1180x820, 2x: **164 PASS, 0 FAIL**. Covers: every screen has no scroll, nothing off screen, no clipped text, no green, no banned words, no console errors; every card detail fits; every pop-up opens, fits and responds; every diagram renders and responds; the numbers in the beam, hydraulic, circuit, gate, light delay, trade-off, blocks, typed code and calculator.

## Waiting on Gerry
- Say "publish" when you want a live site (not needed for M1).
- Which drawing-card topics to add next, and whether the beam belongs in build 9.
- The typed-code KAY hints need a server function holding an API key. Not built; the hint button is a labelled stub.

## Please test (on the iPad)
1. Title: tap anywhere. Deck: open each tile.
2. THE CODE: switch LITE / DEEP, open a card, tap symbols, open a pop-up, press FINISH NEXT BUILD.
3. Drag the knobs in the hoop and partial pressure pop-ups with a finger.
4. Circuit: tap the switch in the drawing. Gate: tap A and B in the drawing.
5. Story slider: swipe and tap the art edges.
6. Code blocks: drag a block into a slot with a finger.
7. Typed code: type with the iPad keyboard and run the checks.
