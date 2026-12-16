
import re
p='/workspace/get-home/content-review.md';s=open(p).read()
def rep(a,b):
    global s
    assert a in s,a[:70]; s=s.replace(a,b,1)
i=s.index("| **Avi's Log** (follows the player-name variable)");j=s.index("\n",i)
s=s[:i]+"| **AVI'S NOTES** (fifth drawer; follows the player-name variable) | A sticky-note board of slightly rotated paper notes (muted amber and rust on navy, handwritten style) in Avi's voice. Two kinds: **clue notes** (\"DOESN'T ADD UP\": only plants the player has actually seen) and **take-away notes** (\"GOT IT\": one plain line per key idea). Notes file themselves at key moments with a quiet bottom-bar note, \"Avi filed a note\" (no orange, no pulse), and are kept in the save. | **Live** (v05, M13) |"+s[j:]
rep("| **THE CODE** | Law cards tagged","| **THE CODE** | A Units section (Pa, kPa, MPa, N, kg, J, W, ppm, mm, sol; every unit in running text is tappable, v05). Law cards tagged")
rep("**Sticky-note clue board (idea, not decided).** A board in Avi's bunk where clues are pinned as they are found, so players can piece the mystery together. The interface kit has a paper reminder-note style that could serve.",
'''**Avi's Notes: what gets filed, and when (Live, M13).** Leg 1 and the prologue file eleven notes:
- Clue notes: Mom's stretch reminder playing mid-alarm (leaving intro beat 2); KAY's scrambled memory, and 98 kPa said vs 88 on the dial (leaving beat 5); "all four of you home" (leaving beat 6); the design review's "question every requirement", REQ-HAB-004 with a blank owner (leaving build 1's review); the two corrupted descent-log fragments (opening Lost Memories). The heartbeat count is not shown in Leg 1, so it is not a note.
- Take-away notes (filed when the build is done): hoop stress is twice axial, so walls split along their length; sharp corners multiply stress; the airlock interlock is AND, not OR; hysteresis, a gap wider than the sensor's wobble; partial pressure, each gas pushes for itself.

**End-of-Leg recap (Live, M13).** When a Leg's builds are done, its tile offers LEG 1 RECAP as the orange next step. The recap pins that Leg's notes (Leg 1 also pins the prologue's), gives Avi's short recap in his own words, then two quick tap checks (which way a pressure tank splits; how wide the fan's gap should be). A wrong tap gets an amber hint and stays; when both are right the Leg shows COMPLETED with the big check, and the Main Deck moves the orange on. The recap is data-driven (a recap field on each Leg), so every later Leg gets one by adding its words.''')
rep("6) **Sticky-note clue board.** Build it, or keep clues only in Lost Memories?","6) **Sticky-note clue board.** Settled: built as AVI'S NOTES (v05). Should later Legs also pin KAY's quiz questions on old notes, as once planned for the Log?")
i=s.index("| 17 | Kestrel name beat");j=s.index("\n",i)+1
s=s[:j]+'''| 18 | AVI'S NOTES clue notes: the prologue and Leg 1 plants (scheduler, scrambled memory, 98 vs 88, "all four", REQ-HAB-004 owner blank, the corrupted descent log) are filed as "DOESN'T ADD UP" notes | Intro beats 2, 5 and 6; build 1's design review; Lost Memories | Each note's own payoff (plants 1, 9, 12, 13, 14); the board lets the player piece the mystery together | **Live** (v05, M13) |
| 19 | End-of-Leg recaps: the notes are pinned and two quick checks close the Leg | Leg 1 recap | Every later Leg gets its own recap; old notes can come back when a new build needs them | **Live** for Leg 1 (v05, M13) |
'''+s[j:]
open(p,'w').write(s)
q='/workspace/get-home/app/PLANTS.md';t=open(q).read()
i=t.index('| 17 |');j=t.index('\n',i)+1
t=t[:j]+'''| 18 | AVI'S NOTES clue notes: scheduler, scrambled memory, 98 vs 88, "all four", REQ-HAB-004 owner blank, corrupted descent log (data/notes.js) | Intro beats 2, 5, 6; build 1 design review; Lost Memories | Each note's own payoff (plants 1, 9, 12, 13, 14) | Live (v05, M13) |
| 19 | End-of-Leg recap pins the Leg's notes; two quick checks close the Leg | Leg 1 recap (#/recap/hab) | Later Legs add a recap field in data/deck.js | Live for Leg 1 (v05, M13) |
'''+t[j:]
open(q,'w').write(t)
for w in ['lesson','lecture','module','class','homework','Chapter']:
    for m in re.finditer(r'\b'+w+r'\b',s): print('WORD',w,s[max(0,m.start()-60):m.end()+20].replace('\n',' '))
print('ok')
