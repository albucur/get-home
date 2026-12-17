# Build 3 (Keep the Lights On): script (draft for Gerry)

Get Home, Thursday Dec 17, 2026 (ET). Script only: no art, no code, no app changes. Build 3 opens Leg 2.

**Where it starts.** It picks up from Build 2 beat 24: sol 3, morning, the lights dimming, the batteries fading.

**Sources.** The Master File, section 16, "Build 3", and the branch walk (section 12). Build 3 is not live yet, so there is no app text to reuse. Stories for build 3 are not written yet in the Master File.

## The script

1. **Crisis: the lights dim.** Screen: hab, lights dim, frost-blue dawn outside. Effect: the lights flicker and dip (crisis effect). UI: amber Master Caution lights. Hab system, text: "Battery low. Night load above charge." Avi: "The lights just dimmed. Again." KAY: "Night here is long, and the batteries are fading. Everything we fixed runs on power." B or C in Build 2 only: KAY: "And the air system you picked draws power every sol. It's on this bill too."
2. **Power is not energy.** KAY: "Two words get mixed up. Power is how fast energy comes in or goes out. Energy is how much you have stored. A big battery is no use if nothing fills it." Avi: "So the batteries aren't the whole problem." KAY: "Right. Ask where the energy comes from first."
3. **Sunlight on Mars (Fermi-style ballpark).** KAY: "Mars is about one and a half times as far from the Sun as Earth. Sunlight falls off with distance squared. Ballpark it." UI: choices about a half, about the same, about twice. Answer: about 43% of Earth's sunlight (1 divided by 1.52 squared). KAY: "Less than half the sunlight, and dust takes more of it."
4. **The storm.** Effect: the view outside turns brown; the solar output line drops (crisis effect). UI: red Master Warning flashes. Hab system: "Dust storm. Solar output falling. Power manager not responding." KAY: "The power manager crashed. We run the loads by hand until it's fixed."
5. **Build 1 Risk card comes due, B only.** UI: the amber Risk card from Build 1, "Weaker storm shelter", lights up in the Risk Log (plant 22). KAY: "You used the refuge liner to seal the seam. It was also our storm shelter. This storm hits harder than it should."
6. **Dad beat.** UI: white Message lamp lights with a small "Dad says" tag. Dad (memory): "Red flares? Step back, breathe, and do what you know." UI: card "DETACH" saved (plant 23). Avi: "Step back. What do we know? We know what each load needs."
7. **Code: the state machine.** KAY: "The power manager thinks in states: day, night, storm. In each state, some loads can wait." UI: state cards DAY, NIGHT, STORM; Avi picks which loads to shed in each. Pass: the pods and life support never drop; the lights hold through the storm.
8. **Electrical: series, parallel, and the long cable.** UI: String Builder toy. KAY: "Wire the panels in series or in parallel, and watch the voltage and the current." KAY: "The cable to the solar field is long. It loses power as heat. Double the voltage, and the loss drops." UI: battery card (watt-hours, depth of discharge, cold derating).
9. **Pick a power source: option A, shown alone.** KAY: "First way: a big solar array." TRADE-OFF: "Lots of power on clear days. It costs materials, and someone has to clean the dust off." KAY: "And what happens to every panel when one storm rolls in?"
10. **Option B, shown alone.** KAY: "Second way: the salvaged RTG. It makes power from heat, day and night." TRADE-OFF: "Small, but steady. Its waste heat can help keep us warm in the next build." KAY: "It turns only a small part of its heat into electricity. Where does the rest go?"
11. **Option C, shown alone.** KAY: "Third way: oversized batteries. Store more of the day's power for the night." TRADE-OFF: "Heavy, and weak in the cold." KAY: "Batteries store energy. What fills them during a ten-sol storm?"
12. **Compare.** All three side by side, with their TRADE-OFF lines.
13. **Commit.** UI: "Commit to A?" (or B, or C). KAY: A: "Big and bright. Keep the brushes handy." B: "Steady. And warm, later." C: "Big reserve. Mind the cold."
14. **Risk Log.** UI: an amber Risk card (plant 22). A: "One storm hits every panel at once." B: "Small output; the fuel factory runs slower later." C: "Cold cuts what the batteries can give."
15. **Stress test.** UI: Sol Simulator. A ten-sol dust storm and the coldest night. KAY: "Which load browns out first? Find it before the storm does." Pass: pods and life support stay up.
16. **Stories.** Opportunity: 90 sols planned, 5,352 lived. Top pick: "My battery is low and it's getting dark" (Opportunity never said it). Forward: Kilopower. (Story texts not written yet.)
17. **Design review: step 2, delete.** UI: Musk step 2 unlocks. KAY: "Step two. Delete any part or step you can. If you don't end up adding some back, you didn't delete enough."
18. **Finish.** Effect: the lights come back up and hold steady. UI: Master Warning and Master Caution clear. Hab system, spoken and as text: "All systems nominal." Effect: short exit effect (follows motion-off).
19. **Got It quiz.** KAY: "So, what goes in your Got It notes?" Right: "Power is how fast energy arrives. Energy is how much you have stored." True but irrelevant: "Mars gets about 43% of Earth's sunlight." KAY: "True, and useful. But it doesn't tell power from energy." Close but no cigar: "A bigger battery always means more power." KAY: "A bigger battery stores more energy. It doesn't make energy arrive faster." Goofy: "Turn the lights off and hope the storm gets bored." KAY: "Storms don't get bored. Plan for the long one." UI: the right answer is filed as the Got It note (plant 29).
20. **Three-foot world.** KAY: "Look closer to home." Narrator: "A battery stores energy and gives it back later. It makes none of its own." (Everyday example; flagged for a check before use.)
21. **Bridge to Build 4 (Don't Freeze).** Night. Screen: hab, breath showing in the cold air. Avi: "It's getting cold in here." KAY: "The night is dropping, and the thermostat is stuck on." B only: KAY: "The RTG's waste heat is sitting right there. We may be able to use it." UI: amber Master Caution lights. Next: Build 4.

## Notes

- **Proposed new plant:** P-D, the RTG's waste heat (beat 10), paid off in Build 4 option C.
- **Conflict 1, Yohan.** Leg 2 starts at build 3, but which build opens Yohan's airlock reveal is not fixed. This script leaves Yohan out.
- **Conflict 2, power chain.** The Master File lists the power chain (power, fuel, time) as still open: pods plus life support must be covered on every path. No numbers are set here.
- **Conflict 3, Build 1 B card.** The Master File says the Build 1 B Risk card comes due in the build 3 dust storm. Beat 5 does that only for players who picked B.
- **Needs a check:** the three-foot-world example in beat 20; the RTG heat fraction (the Master File marks it "to verify").
