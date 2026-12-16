# Get Home v05: patch plan (proposed, awaiting Gerry's go)

Source: Gerry's iPad playtest notes, 2026-12-15 10:57 PM ET, plus the approved Avi / Argo / voice-cast changes.

## M8. Text size and the instructions board
1. Body text +1 pt. The Stories panel text size becomes THE standard: audit every right-hand text box, pop-up and law card to match it. Buttons and the boxes under the art stay as they are unless they're inconsistent.
2. The bottom bar becomes the instructions board.
   - Action needed (sort, select, drag, tap, answer): orange text with a gentle pulse and an "ACTION REQUIRED" icon.
   - Passive hints (swipe, tap the art edges): unchanged, with no colour and no pulse.
3. Any "Tap here" on the art (e.g. the gauge) turns orange and pulses, and the same instruction is always repeated in the bottom bar.
4. After "Put the five steps in order", the next prompt asks for the AND/OR choice ("Now check the interlock logic: AND or OR?").
5. Remove the leftover "Next Beat" button label in the intro.
6. Every back or return button gets the ◂ symbol (◂ Main Deck, ◂ Build), so it never reads as "you are here".

## M9. Pop-ups, navigation and progress
7. Every pop-up has a Close button (the logic-gate explanation has none today), all in one standard style: orange.
8. After opening a law, the bottom button reads "Close" and returns you to where you came from. It no longer reads "Finish Next Build" or cycles to the next law.
9. "File It" (the button on the "LAW DECRYPTED" card after a build) only closes the card. Rename it to "Add to THE CODE" and show the card flying into the drawer.
10. UI rule: orange = the active / next step. Leg 1 and Build 1 show "Completed" with a big check, and the orange highlight moves on to Leg 2.
11. The scrubber field test gets a closing beat: a KAY result and validation dialog before you move on to Stories.

## M10. Content and teaching fixes
12. New "Units" section in THE CODE (alongside beams, hydraulics, circuits...): Pa (pascal: pressure, 1 newton per square metre), kPa, MPa, N, J, W and so on. Every unit in inline text and calculations gets the usual tap-to-explain pop-up, starting with MPa.
13. Formulas always sit on their own line, never inside running text.
14. Hoop stress explanation: fix the mixed upper- and lower-case sigma (σ vs Σ) so the buttons and text match.
15. Scrubber simulation: the ALARM and FAN_AT labels no longer overlap the chart.
16. Hysteresis: offer its law card during the fan fix, where the word is first used, not after Stories.
17. Lost Memories show only what the player has reached so far. Later files (e.g. the Apollo filters before the scrubber is built) appear dimmed and corrupted until then.

## M11. Tool and parts picker (reusable for the whole game)
18. A "Pick your tool / part" selector, filled from what's available for the current build. The first use is the tape hint at the tear.

## M12. Approved story and voice changes
19. Avi rename (already staged locally), with Yohan as "Yo" in Avi's lines where natural.
20. Final voice cast wired in (needs Kokoro added to the voice tool): narrator am_michael, Dad am_santa 0.88, Mom Michelle, hab Aria. Regenerate all affected lines.
21. Argo: the one ship (it brought them, waits in orbit and takes them home). Apply it wherever the app names the ship.
22. Content Review revision 2: fold in content-review-pending.md (Argo and its pun, Avi, the cast) plus this patch list. Update PLANTS.md.

## Release
Tests extended for each item, then screenshots, a clean-clone build, a single publish of the whole v05 batch, the review pack and STATUS.
