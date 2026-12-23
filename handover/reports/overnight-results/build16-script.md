# Build 16 ("All the Way Home"): script (approved by Gerry, Dec 21, 12:10 AM ET)

Get Home, Monday Dec 21, 2026 (ET). Script only: no art, no code, no app changes.

**Why Build 16.** Gerry decided on Dec 21, 12:07 AM ET, to split the after-launch story out of Build 15 into a new Build 16, "the space stuff": rendezvous with the Argo, transit to Earth, insertion into low Earth orbit, and the rendezvous there. Build 15 stays Go / No-Go and ends with the launch.

**Where it starts.** It picks up from Build 15 (Go / No-Go) beat 20: the ascent climbs toward Mars orbit.

**Sources.** The ending script (draft, Dec 17); the Full Game Script Rev 2 digest, "BUILD 15 · Go / No-Go & LEO Arrival closing beat"; the Master File, section 16, "The ending"; Gerry's Leg 5 art direction (Dec 20, 11:58 PM ET).

**Numbering note.** The script files are numbered one lower than the game builds from Build 11 on. `build14-script.md` is the game's Build 15, Go / No-Go. This file uses the game's numbering.

## The script

1. **Up first, then sideways.** Screen: the ascent climbs above Mars, the curve of the planet below, the stack dropping its first stage if Build 12 staged it. Art: wide exterior, generous size, modern ship, small US flag. KAY: "Up first, then sideways. We're falling toward Mars and missing it." Avi: "Orbit."
2. **The Argo is ahead.** Screen: Mars orbit, the Argo far ahead on the same track, a modern return ship with a small US flag. KAY: "There's the Argo, ahead of us on the same orbit." KAY: "To catch something ahead, what would you do?" UI: player picks "Speed up toward it" or "Drop lower". "Speed up toward it" raises the orbit and the gap grows. "Drop lower": KAY: "Lower means faster. Gemini 4 learned that the hard way in 1965." (Callback to Build 14, Climb to Orbit, beat 6.)
3. **Toy 16A: the rendezvous.** UI: top-down view of Mars with two orbit tracks, the Argo's and ours. Controls, all kept from the script's idea of flying the rehearsed rendezvous:
   - **Orbit height** slider: lower speeds us up relative to the Argo, higher slows us down.
   - **Burn** buttons: lower the orbit, raise the orbit.
   - **Time** slider: run the orbits forward and watch the gap close.
   - Readouts: our height, our speed relative to the Argo, the gap to the Argo, and propellant left.
   Goal: close the gap, then raise the orbit to match the Argo's height and speed as we arrive. KAY hints if the player speeds up toward the Argo.
4. **Docking.** Effect: docking at the nose port, a soft clunk. [docking clunk] Art: the two ships nose to nose. KAY: "Docked. Everyone across to the Argo."
5. **The Gemini 8 moment.** Effect: a thruster sticks open; the docked pair begins to spin (crisis effect). [thruster firing] [Master Warning Alarm] Art: the spinning pair, big. Avi: "We're spinning." KAY: "Undocking is the obvious fix. Check before you take it."
6. **Toy 16B: stop the spin.** UI: the docked pair seen from outside, turning. Controls:
   - **Undock** button.
   - **Other thrusters** buttons: fire the thrusters that push against the spin.
   - **Stuck thruster** indicator: shows it is still firing.
   - Readouts: spin rate in degrees per second, and the ships' angle.
   Undock first: the stuck thruster is on our ship, and without the Argo's mass our ship is lighter to turn, so the spin gets faster. KAY: "Lighter to turn, same push. It spins faster." Other thrusters: the spin slows and stops. The spin rate matters: a faster spin is harder to stop, which is why undocking was the wrong move.
7. **The lesson.** KAY: "In 1966, a thruster stuck open while Gemini 8 was docked to an Agena. Undocking made the spin worse. Armstrong stopped it with the reentry thrusters."
8. **Dad beat.** UI: a "Dad says" memory card. Rev 2 says Dad's memory beats never light the white Message lamp, so this beat does not light it. Dad (memory): "Stay calm. Break it into steps. Do the next one." UI: card saved (plant 23), the callback to "Work the problem".
9. **Leaving Mars.** Screen: the Argo fires its engine and climbs away from Mars, Mars shrinking behind. [engine burn] Art: wide view. KAY: "The departure burn. We climb out of Mars's pull and onto the long road to Earth."
10. **The long transit.** Screen: the Sun in the middle, the orbits of Mars and Earth, the Argo on a curved path between them. UI: a time slider runs the months forward; a readout counts the days. KAY: "Home is a long way. We coast most of it, and nudge the path a few times on the way." UI: final sols-to-home score shown.
11. **Earth grows.** Screen: Earth ahead, growing. KAY: "We're coming in fast, faster than Earth orbit speed. To stay at Earth, we have to lose that extra speed."
12. **Two ways to slow down.** KAY: "First way: fire the engine against our motion. It works, and it costs propellant." KAY: "Second way: dip into the top of the air and let drag slow us. It costs heat instead." UI: the propellant reserve from the Build 14 climb choice is shown.
13. **Toy 16C: arriving at Earth.** UI: Earth with its upper atmosphere drawn as a band, and our approach path. Controls:
    - **Arrival method** selector: engine braking, or aerobraking.
    - **Engine burn** slider (engine braking): how much speed the burn removes; propellant used shown.
    - **Dip depth** slider (aerobraking): how deep into the atmosphere the path goes, 75 to 120 km.
    - Readouts: speed after slowing, the resulting orbit, propellant left, peak heating, and the lowest height reached.
    Too shallow a dip: not enough drag, and we swing past Earth. Too deep: too much heating. A good dip slows us into an orbit around Earth; then a small burn raises the low point so we don't dip again. Engine braking: a large burn captures us, and the propellant left depends on the Build 14 choice.
14. **Trade-off, logged.** UI: the choice is logged. Engine braking: "Propellant spent. No heating." Aerobraking: "Propellant saved. Heat shield works hard." KAY, if propellant is short: "The climb we chose back on Mars decided how much we have left."
15. **Low Earth orbit.** Screen: Earth below, blue and white. KAY: "Low Earth orbit. Almost home."
16. **The ride down is waiting.** Screen: a crewed vehicle that looks like a SpaceX Starship waiting ahead in low Earth orbit, modern, with a small US flag. Not an old NASA Space Shuttle. KAY: "They'll take us down from here."
17. **Toy 16D: the second rendezvous.** UI: the same rendezvous view as Toy 16A, now around Earth, with the Starship-like vehicle ahead. Same controls and readouts. Avi flies it again, faster this time. Effect: docking. [docking clunk]
18. **The welcome.** CAPCOM: the ferry has come up to meet them. Rev 2 line: pepperoni pizza. Yo asks to test the ferry airlock buttons. Avi and KAY: "No." "You earned a whole rack, buddy." "Good job, KAY. Good job, Ada." (Wording from the Rev 2 digest; to be checked against the source.)
19. **Waking the family.** Screen: the pods. Proposal only: the sleepers wake here. Who was awake at landing stays open (Q25), and this beat does not settle it.
20. **Launch replay and final score.** UI: the launch replays Avi's choices across all the builds. End card: FINAL SCORE: TOTAL SOLS · PARTS EFFICIENCY · RISK LOG SUMMARY · GOT IT NOTES ARCHIVE.
21. **Got It quiz.** KAY: "So, what goes in your Got It notes?" Right: "In orbit, to catch something ahead, drop lower to go faster; arriving fast, slow down with the engine or with the air." True but irrelevant: "A trip from Mars to Earth takes months." KAY: "True, and we counted the sols. It isn't how we got there." Close but no cigar: "To catch a ship ahead, speed up toward it." KAY: "Speeding up lifts you into a higher, slower orbit. Drop lower instead." Goofy: "Wave and hope they turn around." KAY: "Orbits don't turn around for waving." UI: the right answer is filed as the Got It note. Answer order is scrambled.
22. **More for my notes.** Two concepts, scrambled: rendezvous; aerobraking and engine braking.
23. **Code Laws.** #30, kinetic energy and heat (from Rev 2). Law card text to be written.
24. **Closing.** Screen: the blue-marble shot, Earth filling the view. Closing line: left open. The closing Mom line is open question 5; no line is written here.
25. **Nostoi bonus.** Rev 2: "NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY." Placement left open (question 24).

## Art (Gerry, Dec 20)

Generous, prominent art: the launch climb, the two rendezvous, the spinning pair, and the Earth arrival. Ships look modern. The Earth-rendezvous vehicle is a crewed Starship lookalike. Wide exterior views include a US flag; ships carry small, understated US flags.

## Decisions (Gerry approved the draft and its proposals, Dec 21, 12:10 AM ET)

1. **Title.** "All the Way Home" is a proposal. Other ideas welcome.
2. **Physics wording.** Rev 2 says "aerobraking / skip entry". For a crew that does not land in its own ship, the arrival slows into Earth orbit, so this script uses aerobraking to capture into orbit, not a skip entry, which is a landing path. Please confirm.
3. **Build 15 ending.** Build 15 now ends at the launch (beat 20). Its Got It note stays about the call. Please confirm.
4. **Deck.** Leg 5 gets a fifth row, Build 16. The Leg 5 Recap would come after Build 16. Please confirm.
5. **Spin physics.** Beat 6 explains why undocking made it worse: the stuck thruster was on Gemini, and the lighter ship spun faster. This matches the history and is added so the toy isn't a guess.
6. **Open items kept open.** Closing Mom line (Q5), Nostoi bonus (Q24), who was awake (Q25).
7. **Rev 2 lines.** The pizza and airlock lines come from the digest summary, not a full script. Please check the wording.
