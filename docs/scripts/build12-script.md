# Build 12 (Keep It Upright): script (draft for Gerry)

Get Home, Thursday Dec 17, 2026 (ET). Script only: no art, no code, no app changes.

**Where it starts.** It picks up from Build 11 beat 25: the test hop pad. The blackout may still be running; no Earth check is placed here.

**Sources.** The Master File, section 16, "Build 12"; the branch walk (section 12); plant 9 (scheduler bug). Build 12 is not live yet.

## The script

1. **Crisis: the test hop.** Screen: test hop pad, small test vehicle. Effect: the vehicle lifts, wobbles and tips in the sim (crisis effect). UI: amber Master Caution lights. KAY: "A rocket is a pencil balanced on a jet. On the test hop, one sensor disagrees with the other two."
2. **Feedback.** UI: Balance Bot. KAY: "Feedback means: measure, compare with where you want to be, correct, and measure again." KAY: "Start with P: correct in proportion to the error." UI: P slider; overshoot shows.
3. **PD, then I.** KAY: "Add D: react to how fast the error is changing. It damps the wobble." KAY: "Add I last: it adds up the error over time, and fixes a steady lean." UI: windup stress test. KAY: "If the sum grows too big, it overshoots. That's windup."
4. **Two-of-three voting.** UI: three sensor readings, one disagrees. KAY: "Three sensors vote. If one disagrees with the other two, trust the two."
5. **Sensors are late and stepped.** UI: ADC card, sample-rate slider. KAY: "A sensor reports in steps, and takes time. Sample too slowly, and the controller chases ghosts."
6. **Thrust split.** UI: thrust arrow split into up and sideways. KAY: "Tilt the engine, and part of the thrust pushes sideways. That's how it steers." (Vectors shown as a picture.)
7. **Why Earth can't fly it (Fermi).** KAY: "Could Earth steer this for us? Compare a reaction time with the light delay." UI: Avi ballparks. KAY: "By the time Earth sees a wobble and answers, it's long over. It has to fly itself."
8. **Dad beat.** UI: white Message lamp lights with a small "Dad says" tag. Dad (memory): "The last part counts the most. Don't coast." UI: card "FINISH STRONG" saved (plant 23).
9. **Pick a controller: option A, shown alone.** KAY: "First way: aggressive." TRADE-OFF: "Fast to correct. Twitchy." KAY: "Fast corrections can overshoot. What does that do to the propellant?"
10. **Option B, shown alone.** KAY: "Second way: gentle." TRADE-OFF: "Smooth. Slow to correct." KAY: "Slow to correct. What if a gust hits hard?"
11. **Option C, shown alone.** KAY: "Third way: extra sensors." TRADE-OFF: "Safer. More mass and power." KAY: "More mass again. Where does that show up?"
12. **Compare.** All three side by side, with their TRADE-OFF lines.
13. **Commit.** UI: "Commit to A?" (or B, or C). KAY: A: "Quick and twitchy." B: "Smooth and slow." C: "Safer and heavier."
14. **Risk Log.** UI: an amber Risk card (plant 22). A: "Overshoot wastes propellant." B: "Slow to recover from a hard push." C: "Extra mass and power."
15. **The scheduler bug.** UI: a reminder plays at the wrong moment. Avi: "That reminder played at the wrong time. Again." KAY: "The scheduler has been broken since sol 1. You can find the bug." UI: Avi traces it (plant 9 pays off). UI: choice: fix it, or leave it. Proposal: fixing it makes the reminders play on time, so the ending's lines survive (open question 14).
16. **Stories.** Minorsky learns PID by watching helmsmen. Back: Apollo 11's 1202 alarms. Forward: Ingenuity, 5 flights planned, 72 flown. (Story texts not written yet.)
17. **Finish.** Effect: the test hop lifts, holds steady and lands upright. UI: amber Master Caution clears. Hab system, spoken and as text: "All systems nominal." Effect: short exit effect (follows motion-off).
18. **Got It quiz.** KAY: "So, what goes in your Got It notes?" Right: "Measure, compare, correct, and measure again." True but irrelevant: "A tilted engine pushes partly sideways." KAY: "True, and it's how it steers. It isn't the idea of feedback." Close but no cigar: "A faster correction is always better." KAY: "Too fast, and it overshoots and wobbles." Goofy: "Tell the rocket to stand up straight." KAY: "It can't hear you. It needs a sensor and a rule." UI: the right answer is filed as the Got It note (plant 29).
19. **Three-foot world.** KAY: "Look closer to home." Narrator: "A shower that runs too hot gets a small turn toward cold, then another, until it's right." Narrator: "Riding a bicycle, you steer a little each way to stay upright." (Everyday examples; flagged for a check before use.)
20. **Bridge to Build 13 (Climb to Orbit).** Screen: night sky, a moving point of light. KAY: "The ride home is waiting in orbit. Its orbit just slipped." Next: Build 13.

## Notes

- **Proposed new plant:** none new; plant 9 pays off in beat 15.
- **Conflict 1, scheduler fix.** Open question 14: does fixing the bug keep the ending's lines? Beat 15 uses "plays on time" as a proposal.
- **Conflict 2, Yohan.** His toy-radio interference tie is proposed; left out.
- **Needs a check:** the three-foot-world examples (beat 19).
