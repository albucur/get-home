# Build 2 (Breathe): script (draft for Gerry)

Get Home, Thursday Dec 17, 2026 (ET). Script only: no art, no code, no app changes. Milestone 3 of 3.

**Where it starts.** It picks up from Road Mapping beat 11: the CO₂ alarm, and the scrubber fan clicking on, off, on, off.

**Sources.** The Master File, section 16, "Build 2", and section 10 (garden figures); the live `chapters/hab/builds.js`, Build 2. Stages not listed below stay as they are live.

## The script

1. **The fan that can't decide.** Screen: scrubber, fan chattering. UI: white Message lamp lights. Hab system: "CO₂ alarm. The scrubber fan clicks on. Off. On. Off. Every few seconds." UI: amber Master Caution lights. KAY: "That fan will wear itself out by tomorrow. And CO₂ is the one leak you make yourself." Avi: "The sleepers breathe too?" KAY: "More than you'd think. Sleep slows them down only a little, about a fifth to a third less than resting. Three sleepers still breathe about as much as two people resting." (Replaces the wrong "Slowly. Mostly it's you.")
2. **If Avi picked option C in Build 1 (56.5 kPa, oxygen-rich), one extra line.** KAY: "One more thing. You lowered the cabin to 56.5 kilopascals. CO₂ limits are partial pressures, so the same limit is a higher ppm in thinner air. And richer oxygen means every spark is more dangerous." (Master File: a lower cabin pressure shifts build 2's CO₂ numbers, because CO₂ limits are partial pressures.)
3. **Why is the fan flicking?** (Live guess, unchanged.) KAY: "Why is the fan flicking on and off?" Options: the motor is dying; the sensor is broken; it switches at one number, and the reading keeps crossing it.
4. **The LiOH Fermi (kept, about 33 kg).** KAY: "You breathe out about 1 kg of CO₂ a day. The canisters soak it up with lithium hydroxide. Ballpark it before we count." Question: "Roughly how much lithium hydroxide keeps just you breathing for 30 sols?" Choices: 3, 30, 300, 3,000 kg. Answer: about 33 kg. Work shown: 30 sols times about 1 kg is about 30 kg of CO₂; 44 g of CO₂ takes 48 g of LiOH, so about 1.1 kg of LiOH per kg of CO₂; about 33 kg. KAY: "Right ballpark. And the used canister gets heavier: the CO₂ doesn't vanish, it moves in."
5. **Code: one number** (live, unchanged). One switch point; the fan chatters. "One number can't fix this."
6. **How wide a gap?** (Live hint ladder, unchanged.)
7. **Code: two numbers** (live, unchanged). Two switch points with a gap; the fan goes quiet. "That gap is called hysteresis."
8. **The garden eureka (Socratic brainstorm).** Avi: "Plants take in CO₂ and give off oxygen. What if we grow a garden and let it do the scrubbing?" KAY: "Good idea. Check it before you trust it. How much garden does one person need?"
9. **The plant Fermi (the first real Fermi in the game).** KAY: "A person needs about 830 grams of oxygen a day. Crops need about 12 to 94 square metres per person, depending on the light." KAY: "And we're not just one person breathing. Count the sleepers too." UI: Avi picks a ballpark for the planted area the crew needs; then the comparison cards appear: BIOS-3 (1972–73) used 8 square metres of exposed Chlorella per person under strong lamps; Biosphere 2 had 8,370 square metres planted, and its oxygen still fell to 14.5%. KAY: "A garden helps, and it gives food. It can't replace the scrubbers." Note: the crew total is left as a ballpark; the Master File gives "on the order of 100 m² of crops" for four with three sleepers, and says exact numbers are not decided.
10. **Pick a scrubber: option A, shown alone.** KAY: "First way: lithium hydroxide canisters. Swap in a fresh one when the old one is full." TRADE-OFF: "Simple. Every canister used is one we can't make again." KAY: "Every canister you use is gone for good. How many do we have?"
11. **Option B, shown alone.** KAY: "Second way: a regenerable bed. It soaks up CO₂, then bakes it out and starts again." TRADE-OFF: "Reusable. It needs power the long night will want." KAY: "It runs on power. What else needs that power when the sun goes down?"
12. **Option C, shown alone.** KAY: "Third way: a living loop, the algae tank, or the garden you thought of." TRADE-OFF: "Slow and fragile. It also makes food, if it lives." KAY: "It makes food, if it lives. What happens to our air if it dies?"
13. **Compare.** All three side by side, with their TRADE-OFF lines.
14. **Commit.** UI: "Commit to A?" (or B, or C). KAY's reaction, as live: A: "Simple, and it works. Count the canisters every morning." B: "Reusable. The power budget just got tighter." C: "Brave. Keep a canister in the drawer anyway."
15. **Risk Log.** UI: an amber Risk card slides into the Risk Log (plant 22). A: "The canisters run out, and we can't make more." B: "Needs power every sol, and fails if the power fails." C: "Slow and fragile; a crashed culture takes days to regrow."
16. **Field test: make it tip over** (live, unchanged). Faults: one scrubber fails, the CO₂ sensor stuck at zero, a sleeper wakes early. Fixes: a second sensor (trust the higher reading), a second scrubber in parallel. Pass: "All three faults on, and the air holds for 48 hours. Two scrubbers fail together with odds p², not p."
17. **Stories** (live, unchanged): Apollo 13's mailbox, BIOS-3, Biosphere 2.
18. **Drawing card: the gap** (live, unchanged).
19. **Finish.** Screen: scrubber quiet. Effect: the fan goes quiet and the CO₂ line falls. UI: amber Master Caution clears. Hab system, spoken and as text: "All systems nominal." Effect: short exit effect (follows motion-off). The live "The laws of air" lines stay for the guess-back and the decrypt; the generic closing ("Breathing slowly. Safely. Two builds, two laws of air.") is dropped.
20. **Got It quiz.** KAY: "So, what goes in your Got It notes?" Four choices: Right: "A switch needs a gap wider than the wobble, or it chatters." True but beside the point: "A used lithium hydroxide canister gets heavier." Close but no cigar: "A garden can replace the scrubbers if it's big enough." Goofy: "Ask the fan nicely to make up its mind." A wrong pick gets KAY's reason and another try. UI: the right one is filed as the Got It note (plant 29).
21. **Dad saying.** UI: white Message lamp lights with a small "Dad says" tag. Dad (memory): "Two is one, and one is none." UI: card saved (plant 23). KAY: "A second sensor. A second scrubber. That's what he meant."
22. **Three-foot world.** KAY: "Backups covered. Now look closer to home." Narrator: "A home thermostat waits for a gap before it switches the heat, for the same reason as the fan."
23. **Evening Stream** (live videos, unchanged). KAY: "Two videos before you sleep."
24. **Bridge to Build 3 (Keep the Lights On).** Sol 3, morning. Screen: hab, lights dimming. Avi: "The lights just dimmed." KAY: "The batteries are fading. Night here is long, and everything we just fixed runs on power." B only: KAY: "And the bed you picked bakes out its CO₂ with power, every sol." UI: amber Master Caution lights. Next: Build 3.

## Notes

- **Second CO₂ sensor and other extra scrubber parts, not counted yet.** The field test adds a second sensor and a second scrubber in parallel, but neither is counted against parts today. Proposal: each backup part costs 1 part from the parts counter (everything costs parts, Q27 decided). If the counter would go below zero, the shortfall shows (for example -1) and costs sols through a rover drive to the crates, never a game over. The scrubber option costs stay DEMO tuning (open question 2 in the Master File).
- **Proposed new plants (not logged yet):** P-B, the garden helps but can't replace the scrubbers (beat 9), paid off if a living loop is chosen or in later food builds; P-C, Build 1 option C's lower pressure shifts the CO₂ ppm (beat 2), paid off in the Build 2 numbers.
- **Conflict 1, Got It quiz focus.** The Master File's build 2 ending names hysteresis for the three-foot world, so the quiz's right answer is about hysteresis. The Dad beat "Two is one and one is none" covers the backup idea (p²). If Gerry wants the quiz on backups instead, swap them.
- **Conflict 2, CO₂ limits in ppm or partial pressure.** Open question 13 asks whether to teach partial pressure. Beat 2 mentions it in one line only for option C.
- **Conflict 3, garden numbers.** The crew-wide plant area is not decided in the Master File, so beat 9 uses a ballpark and the given figures only.
- **Conflict 4, Master File not yet updated.** Q27 and Q28 are decided but still listed as open in the Master File; the "Dad says" lamp is applied in beats 21 and 22.
- **Fact check.** Sleepers: torpor cuts oxygen use about 20–30%. Garden figures as given in the request and the Master File. The thermostat example is the Master File's. Headache as a high-CO₂ symptom is in the Master File's fact checks.
