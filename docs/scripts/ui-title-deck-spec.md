# UI block: title page and Main Deck (draft for Gerry)

Get Home, Thursday Dec 17, 2026 (ET). Plain spec, no code, no art generation. v06 patches 1 and 3.

**Layout rules for every UI block.** iPad landscape, about 2360×1640 (about 1180×820 CSS px). The page never scrolls; a text panel may scroll inside with a visible control. Body text 21 px. The bottom bar is the instructions board with the orange Go ring and pulse. Colors: orange = active or next step and primary actions; amber = warnings and cautions; red = critical; cyan only for KAY; green only for the Completed label and its check.

## Main Deck: Completed in green (v06 patch 1)

1. **Where.** Main Deck, Leg tiles and build rows, and the end-of-Leg recap.
2. **What changes.** A finished Leg or build shows the label COMPLETED with its big check, both in green. This is the only approved use of green anywhere in the game.
3. **Next step stays orange.** The orange marks only the next step. When a build is completed, its green COMPLETED appears and the orange moves on to the next build or the recap.
4. **Not green.** Nothing else turns green: no nominal light, no "all good" marks, no buttons.
5. **States.** Not started: plain. Next: orange. Completed: green label and check. Locked: dimmed, as live.

## Title page (v06 patch 3)

1. **No redraw.** The existing title art is kept. No new art is generated.
2. **Move.** Slide the art up 10–15% so the horizon sits at about mid-page.
3. **Bottom strip.** Fill the bottom strip with black, so the buttons sit on dark ground.
4. **Buttons.** The title buttons keep their live look; the next action stays orange with the Go ring where it applies.
5. **Check.** On the iPad landscape screen, the horizon is near mid-page, no art is cropped in a way that loses the patch or Earth, and the buttons are readable on black.

## Notes

- **Conflict:** none found. Sliding art is a layout move, not a crop of generated art; confirm with Gerry that moving the existing image counts as allowed.
