
import re
p='/workspace/get-home/content-review.md';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)>=1, a[:60]
    s=s.replace(a,b) if cnt==0 else s.replace(a,b,cnt)
rep("| **Avram** | 14,","| **Avi (Avram)** | 14,")
s=s.replace("Avram","Avi")
s=s.replace("Avi (Avi)","Avi (Avram)")
rep("For Gerry's review. Tuesday, Dec 15, 2026 (ET).","For Gerry's review. Revision 2, Tuesday, Dec 15, 2026 (ET).")
rep("Live site: https://albucur.github.io/get-home/ (BUILD 0.4.0 · M7).","Live site: https://albucur.github.io/get-home/ (BUILD 0.5.0 · M13).")
rep("docking in Mars orbit with the return ship (","docking in Mars orbit with the Argo, the one ship that brought them out (")
rep("Get everyone up to the return ship in orbit:","Get everyone up to the Argo in orbit:")
rep("docks with the return ship.","docks with the Argo.")
rep("Solar wings and radiators on the return ship","Solar wings and radiators on the Argo")
rep("all 51 spoken lines voiced with edge-tts. It auto-plays.","all its spoken lines voiced (56 since v05) with the final cast: KAY and Avi on Edge voices, the narrator and Dad on Kokoro, Mom and the hab system on Edge. It auto-plays.")
new = '''## What's new in revision 2 (v05)

Revision 2 folds in the changes Gerry approved on Dec 15 (the pending list) and the v05 patch list (items 1 to 22, plus M13, Avi's Notes). Everything below is **Live** in BUILD 0.5.0 unless marked.

**Approved story and voice changes**
- **The Argo is the one ship.** It carried the family from Earth to Mars, waits in Mars orbit, and is the ship they dock with to go home. The placeholder "Homeward" and "the return ship" are gone. **Kestrel** stays the name of the lander (their ride from the surface up to the Argo).
- **The Argo pun, intro beat 6.** KAY names the ship first, right after "Then we get all four of you home":
  - KAY: "The Argo is still up in orbit, waiting for us. The ride up to it is outside."
  - AVI: "Argo. Like Jason and the Argonauts?"
  - KAY: "Same name. Jason sailed out, grabbed his prize, and sailed home."
  - KAY: "We signed up for that story. Turns out we're in the Odyssey."
  - AVI: "The one where it takes ten years to get home."
  - KAY: "Let's beat that."
  It plants the Odyssey thread that pays off in build 5's Odysseus and Nostos gag (plant 16).
- **Avi.** The hero is Avi in dialogue and as the default player name; "Avi (Avram)" appears once, in Characters. "Yo" for Yohan in Avi's lines where natural: Leg 1 has no lines about Yohan yet, so there was no natural place; it applies from Leg 2.
- **Final voice cast, wired in.** Narrator Kokoro am_michael (speed 1.0); Mom Edge Michelle (-3%, -2 Hz); hab system Edge Aria (-6%, -2 Hz); Dad Kokoro am_santa (speed 0.88, ready, no Dad lines yet); KAY and Avi unchanged. All 56 intro clips regenerated.
- **Kestrel name beat (Proposed, not built).** Gerry kept Kestrel and asked for a beat explaining it. A kestrel is a small falcon that hangs dead still facing into the wind, then drops onto its target, which is a lander's job. Draft, for the window beat or the first walk out to the lander:
  - AVI: "Why Kestrel?"
  - KAY: "Small falcon. It hangs dead still in the wind, then drops right on target."
  - AVI: "Well, it dropped."
  - KAY: "The hanging-still part needed better radar."
  The radar line nods to the descent-log mystery (plant 17).

**v05 patch list (Live)**
- **Text and instructions (M8).** Body text one point larger; the Stories panel size is the standard for every right-hand box, pop-up and law card. The bottom bar is the instructions board: the current step shows there with an orange Go ring and a gentle pulse (still for players who turn motion off). Any tap target on the art is orange and pulses, and the bar repeats it. After the five-step order, the next prompt asks for the interlock logic (AND or OR). The leftover "Next Beat" label is now NEXT. Every back button carries ◂ (◂ MAIN DECK, ◂ BACK TO BUILD).
- **Pop-ups, navigation and progress (M9).** One pop-up standard with an orange ✕ CLOSE (and Escape), including the logic-gate card. A law opened from anywhere closes back to where it was opened. "File It" became **ADD TO THE CODE**, and the card flies into the drawer. Orange marks the next step only: finished Legs and builds show COMPLETED with a big check, and the orange moves on. The scrubber field test ends with KAY's result and a validation pop-up before Stories.
- **Teaching fixes (M10).** A **Units** section in THE CODE (Pa, kPa, MPa, N, kg, J, W, ppm, mm, sol), and every unit in running text is tappable for a short explanation. Formulas always sit on their own line. Hoop stress uses σ<sub>h</sub> consistently. The scrubber chart labels no longer overlap. The hysteresis card is offered during the fan fix, where the word first appears. Lost Memories show only what the player has reached; later files appear dimmed and marked CORRUPTED.
- **Tool and parts picker (M11).** A reusable "pick your tool or part" pop-up, filled from what each build has. First use: what to seal the tear with, in intro beat 10. Wrong picks get KAY's reason and the picker stays open.
- **Fixes (M12).** A new game starts with nothing decrypted. Back and Close now follow the actual path after in-app links (going back to a build from a blueprint no longer skips a step).
- **Avi's Notes (M13).** See section 19 and plants 18 and 19.

'''
rep("## 1. What changed since Draft 7", new+"## 1. What changed since Draft 7")
rep("| 15 | KAY's quiet stake", "| 15 | KAY's quiet stake")
rows='''| 16 | The Argo / Odyssey pun: "We signed up for that story. Turns out we're in the Odyssey." | Intro beat 6 (KAY names the Argo, the one ship) | Build 5's Odysseus and Nostos gag ("Nostos" means homecoming) | **Live** in the intro (v05); payoff planned, not built |
| 17 | Kestrel name beat: the falcon that hangs still in the wind; "the hanging-still part needed better radar" | Window beat or the first walk to the lander (to confirm) | The descent-log mystery (the degraded radar) | Proposed draft, not built |
'''
i=s.index("| 15 | KAY's quiet stake");j=s.index("\n",i)+1
s=s[:j]+rows+s[j:]
rep("| 10 | The Odysseus / Nostos gag | Mission name NOSTOS (title card with the patch, top bars) | Build 5 | Planned, not built |","| 10 | The Odysseus / Nostos gag | Mission name NOSTOS (title card with the patch, top bars), and the Argo pun (plant 16) | Build 5 | Planned, not built; linked to plant 16 |")
open(p,'w').write(s)
for w in ['lesson','lecture','module','homework','Chapter','Homeward','return ship']:
    for m in re.finditer(r'\b'+w+r'\b',s): print('WORD',w,s[max(0,m.start()-50):m.end()+30].replace('\n',' '))
print('ok', s.count('Avram'))
