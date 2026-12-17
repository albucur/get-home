# Build 7 (Fuel Factory): script (draft for Gerry)

Get Home, Thursday Dec 17, 2026 (ET). Script only: no art, no code, no app changes.

**Where it starts.** It picks up from Build 6 beat 22: the fuel plant map, boulder fields beyond.

**Sources.** The Master File, section 16, "Build 7", the branch walk (section 12), and section 13 (lander reserves counted twice). Build 7 is not live yet.

## The script

1. **Crisis: fuel for the ride home.** Screen: fuel plant map, boulder fields. KAY: "The ride home needs tons of methane and oxygen. The best plant site is kilometres away, over boulder fields." Avi: "So first we need a route."
2. **The route: search as a swappable function.** UI: map grid; one fixed search loop with a swappable "pick next square" block. KAY: "The loop stays the same. You swap one part: pick the oldest square, pick the cheapest so far, or pick the cheapest plus a guess at what's left." UI: oldest first, cheapest so far, cheapest plus guess. KAY: "A function is a swappable part." Pass: a route to the plant site.
3. **The recipe: Sabatier.** UI: Atom Kitchen. KAY: "Mars air is mostly CO₂. Add hydrogen, and the reactor makes methane and water." Formula on its own line: CO₂ + 4H₂ → CH₄ + 2H₂O. KAY: "Balance the recipe, then run the reactor against the power budget." Note: power from Build 3 caps how fast it runs.
4. **Where the hydrogen comes from.** A or B in Build 6: KAY: "Our hydrogen comes from Mars ice. Split that water, and the oxygen comes with it. Overall: CO₂ + 2H₂O → CH₄ + 2O₂. That's combustion run backwards." C in Build 6: KAY: "Our hydrogen came from the lander's tanks, from Earth. Recycling the reactor's water gives 2 kg of oxygen per kg of methane. Burning it needs about 4. That's the oxygen gap."
5. **Eureka (Socratic brainstorm).** Avi: "If we burn methane with oxygen, running it backwards should give both back." KAY: "It does, if the hydrogen brings its own water. Check where our hydrogen comes from."
6. **Pick a way to close the oxygen gap: option A, shown alone.** KAY: "First way: electrolyze more Mars water." TRADE-OFF: "Exact. It costs ice and power." KAY: "How much ice and power can we spare?" If Build 6 used Mars ice, KAY adds: "Our ice already brings oxygen. This adds more, at a cost."
7. **Option B, shown alone.** KAY: "Second way: a MOXIE-style unit, oxygen straight from CO₂." TRADE-OFF: "No extra water. It is power-hungry and slow." KAY: "Slow means more sols. What does the sols score do with that?"
8. **Option C, shown alone, or greyed out.** KAY: "Third way: drain the lander's oxidizer, and order oxygen gear on the resupply." TRADE-OFF: "Quick. The oxidizer is finite." KAY: "Quick now. What if the resupply gear is damaged on the way?" **If Build 6 picked C:** UI: option C is greyed out. KAY: "The lander's tanks were drained for water in the last build. There's nothing left in them to drain. We have two good ways left." (Resolves the double spend: the lander tanks can be spent once.)
9. **Compare.** The available options side by side, with their TRADE-OFF lines.
10. **Commit.** UI: "Commit to A?" (or B, or C). KAY: A: "Exact. Watch the ice and the power." B: "No water needed. It will take time." C: "Quick. Hope the resupply gear arrives whole."
11. **Risk Log.** UI: an amber Risk card (plant 22). A: "Uses ice and power." B: "Slow; costs sols." C: "Finite; depends on the resupply." If Build 6 picked C, UI: the Build 6 C Risk card, "Uses lander reserves that Build 7 may also want", lights up as paid off (P-F).
12. **Risk idea: test runs.** KAY: "Each test run tells us something. Update how much you trust the reactor after each one." (Bayes, in words.)
13. **Stories.** Dijkstra's twenty-minute coffee algorithm. Back: Sabatier's Nobel reaction, then Mars Direct. Forward: Raptor runs on methane. (Story texts not written yet.)
14. **Finish.** Effect: the reactor runs; the methane and oxygen tanks fill. UI: amber Master Caution clears. Hab system, spoken and as text: "All systems nominal." Effect: short exit effect (follows motion-off).
15. **Got It quiz.** KAY: "So, what goes in your Got It notes?" Right: "Count what goes in, because nothing is lost, only changed." True but irrelevant: "A catalyst speeds a reaction without being used up." KAY: "True, and useful. It isn't about counting what goes in." Close but no cigar: "Making methane gives us all the oxygen we need." KAY: "Only if the hydrogen brings its own water. From Earth tanks, there's an oxygen gap." Goofy: "Order fuel from Earth and take a nap." KAY: "Fuel is heavy. That's why we make it here." UI: the right answer is filed as the Got It note (plant 29).
16. **Dad beat.** UI: white Message lamp lights with a small "Dad says" tag. Dad (memory): "Break it into parts. Get each part right, then put them together and go faster." UI: card "CRAWL, WALK, RUN" saved (plant 23).
17. **Three-foot world.** KAY: "Look closer to home." Narrator: "A recipe needs the right amounts of each ingredient. Too little of one, and the rest is left over." Narrator: "A phone map tries routes and picks the cheapest one, the same idea as the search." (Everyday examples; flagged for a check before use.)
18. **Bridge to Build 8 (Cold Storage).** Night. Screen: propellant tanks, a thin wisp of vapour. Avi: "Is that vapour coming off the tank?" KAY: "Propellant boils off every night. We need somewhere cold to keep it." A in Build 1 only: KAY: "And the panels you spent on the seam were the panels the tanks were going to use." Next: Build 8.

## Notes

- **Lander-tank double spend (resolved here, proposed):** if Build 6 picked C, Build 7 option C is greyed out with KAY's line in beat 8, and the Build 6 C Risk card pays off (P-F). If Build 6 picked A or B, all three options are open. Gerry to confirm.
- **Proposed new plant:** none new; P-F pays off in beat 11.
- **Conflict 1, oxygen gap on Mars-ice paths.** The Master File says the gap applies only if hydrogen comes from Earth. On A or B paths the three options are still offered, framed as adding oxygen or margin. Worth Gerry's check.
- **Conflict 2, power cap.** Build 3 power caps how fast the fuel factory runs; no numbers are set.
- **Needs a check:** the three-foot-world examples (beat 17).
