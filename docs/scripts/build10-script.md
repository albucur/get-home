# Build 10 (Feed the Beast, the fluids build): script (draft for Gerry)

Get Home, Thursday Dec 17, 2026 (ET). Script only: no art, no code, no app changes.

**Where it starts.** It picks up from Build 9 beat 22: propellant lines and pump skid; Mars moving toward conjunction.

**Sources.** The Master File, section 16, "Build 10" and "The blackout (around builds 10–11)"; the branch walk (section 12); "Resupply (R)" (cargo damage plant 28). Build 10 is not live yet.

## The script

1. **Crisis: the engine starves.** Screen: propellant lines, pump skid under the tanks. KAY: "The engine wants propellant faster and harder than any tank can push it." UI: amber Master Caution lights.
2. **Lead-up: the sky.** UI: bigger Earth in the top bar; the light delay is growing. KAY: "Earth's answers are taking longer. Mars is moving toward the far side of the Sun." (Pays off plant 20, Build 5.)
3. **Pascal: the jack.** UI: the pump skid has to be jacked up and mated under the tanks. KAY: "In a closed fluid, pressure pushes the same in every direction. A small piston can lift a big load, but it moves a shorter stroke." UI: Avi sizes the hydraulic cylinder ratio.
4. **Pressure head.** KAY: "The pressure at the inlet is the tank pressure plus the weight of the propellant above it. A fuller, taller tank pushes harder." (Shown as values.)
5. **Pressure drop.** UI: choose line diameter; given curve. KAY: "Thin lines are light, but they starve the engine. Wide lines feed it, and weigh more."
6. **Bernoulli and cavitation.** UI: short Bernoulli card. KAY: "When a fluid speeds up, its pressure drops. If the pressure at the pump inlet drops too far, bubbles form and collapse. That's cavitation, and it eats pumps."
7. **Dad beat.** UI: white Message lamp lights with a small "Dad says" tag. Dad (memory): "Do the hard stuff now, and you get more choices later." UI: card "DISCIPLINE EQUALS FREEDOM" saved (plant 23). Avi: "Size the lines properly now."
8. **Pick a feed: option A, shown alone.** KAY: "First way: pressure-fed. Pressurize the tanks and let them push." TRADE-OFF: "Simplest. The tanks must be strong, so they're heavy." KAY: "Heavy tanks. Where does that mass show up?"
9. **Option B, shown alone.** KAY: "Second way: an electric pump." TRADE-OFF: "Reuses the power system. It draws power the rest of the ship needs." KAY: "What else is using that power on launch day?"
10. **Option C, shown alone.** KAY: "Third way: a turbopump. A turbine drives the pump." TRADE-OFF: "Best performance. The most parts." KAY: "More parts in a chain. What happens to reliability?"
11. **Compare.** All three side by side, with their TRADE-OFF lines.
12. **Commit.** UI: "Commit to A?" (or B, or C). KAY: A: "Simple and heavy." B: "Shared power. Watch the budget." C: "Strong and complex."
13. **Risk Log.** UI: an amber Risk card (plant 22). A: "Heavy tanks." B: "Power shared with the ship." C: "Many parts; one failure stops the chain."
14. **Risk idea: a chain.** KAY: "A chain of 40 parts, each 99.9% reliable, is only about 96% reliable. Every part has to work."
15. **Stress test.** UI: drop inlet pressure until the pump cavitates; fail one part in the chain. Effect: cavitation rattle in the sim (crisis effect). KAY: "Find where it breaks, and add margin there."
16. **Design review: step 4.** UI: Musk step 4 unlocks.
17. **Stories.** Turbinia: the fastest ship, beaten by bubbles. Back: the V-2's steam-powered pump. Forward: full-flow vs battery pumps. (Story texts not written yet.)
18. **Finish.** Effect: propellant flows steadily to the engine. UI: amber Master Caution clears. Hab system, spoken and as text: "All systems nominal." Effect: short exit effect (follows motion-off).
19. **Got It quiz.** KAY: "So, what goes in your Got It notes?" Right: "A chain is only as reliable as all its parts working together." True but irrelevant: "Pressure in a closed fluid pushes the same in every direction." KAY: "True, and it's how the jack works. It isn't about reliability." Close but no cigar: "More parts always make a system stronger." KAY: "More parts can add backups, but in a chain, each part is one more thing that can fail." Goofy: "Feed it slowly and let it chew." KAY: "An engine can't wait. It needs flow now." UI: the right answer is filed as the Got It note (plant 29).
20. **Three-foot world.** KAY: "Look closer to home." Narrator: "Water runs harder from a tap in the basement than from one upstairs, because of the height of water above it." Narrator: "A string of holiday lights wired in one chain goes dark if one bulb fails." (Everyday examples; flagged for a check before use.)
21. **The blackout begins (its own small crisis).** Effect: the Earth icon on the top bar goes dark, with a countdown to contact (proposed eye candy). UI: white Message lamp lights for the last message. Earth, text: "Conjunction ahead. No contact for about two weeks." KAY: "Mars is behind the Sun, seen from Earth. No messages, no Earth checks. We're on our own." Avi: "Two weeks." UI: white Message lamp lights with a small "Mom says" tag (recorded scheduler line, if used; optional). KAY: "The resupply is due to land in the middle of this."
22. **Cargo damage plant, last word before silence.** UI: if a space-weather alert arrived before contact was lost, it is shown in Lost Messages (plant 28). KAY: "That alert came in before the silence. We'll see what it means when the crates are opened."
23. **Bridge to Build 11 (Every Gram Counts).** Screen: the landing site, sky empty. KAY: "Next: can we lift it all? Every choice so far adds up here." Next: Build 11.

## Notes

- **Proposed new plant:** none new. Plant 20 pays off in beats 2 and 21; plant 28 is shown in beat 22.
- **Conflict 1, blackout placement.** The Master File says "around builds 10–11". This script starts the blackout at the end of Build 10, so Build 11 happens inside it. Gerry to confirm.
- **Conflict 2, no Earth checks.** No must-verify step is placed inside the blackout; Build 10's own steps finish before it starts.
- **Conflict 3, Mom line.** Beat 21 marks an optional scheduler line; no recorded line is written here, to avoid inventing one.
- **Needs a check:** the three-foot-world examples (beat 20).
