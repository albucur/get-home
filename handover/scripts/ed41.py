
p='/workspace/get-home/app/PLANTS.md';s=open(p).read()
old='| 10 | The Odysseus / Nostos gag | Mission name NOSTOS (title card, top bars) | Build 5 | Planned, not built |'
assert old in s
s=s.replace(old,'| 10 | The Odysseus / Nostos gag | Mission name NOSTOS (title card, top bars), and the Argo pun (plant 16) | Build 5 | Planned, not built; linked to plant 16 |')
i=s.index('| 14 |');j=s.index('\n',i)+1
rows='''| 15 | KAY's quiet stake (Draft 6): before landing she flagged the dust risk and was logged as "noted" | Early, placement not fixed | Go/No-Go, where she watches Avi face the same kind of call | Proposal from Draft 6; ties to the descent-log trail |
| 16 | The Argo / Odyssey pun: "We signed up for that story. Turns out we're in the Odyssey." | Intro beat 6 (KAY names the Argo, the one ship) | Build 5's Odysseus and Nostos gag | Live in the intro (v05); payoff planned, not built |
| 17 | Kestrel name beat: the falcon that hangs still in the wind; "the hanging-still part needed better radar" | Window beat or first walk to the lander (to confirm) | The descent-log mystery (degraded radar) | Proposed draft, not built |
'''
s=s[:j]+rows+s[j:]
open(p,'w').write(s);print('ok')
