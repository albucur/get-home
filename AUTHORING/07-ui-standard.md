# UI standard (v0.5, and the standard for new screens)

## Colours
- Navy to near-black backgrounds; rust for Mars.
- **Orange (#ff7a1a)** = the active/next step, primary actions, action prompts and Close buttons.
- Amber = warnings. Red = critical. Cyan = KAY only.
- **No green**, with one approved exception (queued for v06, not built): the Main Deck "Completed" label and its checkmark.

## Instructions board (bottom bar)
- When an action is required: the **Go ring** (orange #ff7a1a circle, navy play triangle, faint outer ring) and orange pulsing text.
- Passive hints are plain. Passive notes ("Avi filed a note") use GH.toast: no orange, no pulse.
- On-art TAP prompts are orange, pulsing, and duplicated in the bar.

## Top bar lamps (decided, v06, not built)
- Dark panel: nothing broken, no lights. No steady nominal light.
- Red Master Warning flashes when an alarm starts, shows "muted" once muted, and stays lit until the build clears it.
- Amber Master Caution: needs attention, not right away.
- White Message lamp: the hab system, Mom or Dad is speaking.
- After each fix, "All systems nominal" is spoken and shown as a text line.
- Mission patch top-left (no lettering); a bigger Earth beside the Sol and parts counters shows today's light delay in minutes.

## Text
- Text standard = the Stories panel size, **21 px**, for right-hand text boxes, pop-ups and law cards. Nothing smaller than 12 px.
- Formulas sit on their own line.

## Pop-ups and navigation
- Every pop-up uses GH.dialog with an orange ✕ CLOSE, and closes back to where it was opened.
- Back buttons carry ◂ and name where they go.
- The control strip (top right) is on every screen and overlay: BACK, MAIN DECK, sound.
- Drawer subtitles must fit whole; keep them short. Five drawers fit the bottom row.
- Avi's notes drawer gets tabs like THE CODE (Got It, Doesn't Add Up, Clues) in v06.
- Avi's notes: paper notes, muted amber (take-aways) and rust (clues) on navy, slightly rotated, handwritten-style text at 20 px (18 px on the recap).

## Layout
The page never scrolls; text panels scroll inside themselves. Full sizes: [LAYOUT-SPEC.md](LAYOUT-SPEC.md).
Interface kit sources: handover/ui-kit/. Kit Page export: [pages/page-kit.md](pages/page-kit.md).
