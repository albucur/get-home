
A='/workspace/get-home/app/'
def rd(f): return open(A+f).read()
def wr(f,s): open(A+f,'w').write(s)
status="""# STATUS · GET HOME app

## Published v0.5 (BUILD 0.5.0 · M13), Wed Dec 16 2026, 12:40 AM ET
- Live: https://albucur.github.io/get-home/ . Live version string checked: BUILD 0.5.0 · M13.
- Fresh clean clone of staging, with screenshots: all suites pass (m1 169, m2 75, m3 325, m4 88, m5 69, m6 22, m7 15, m8 22, m9 27, m10 19, m11 14, m12 19, m13 42). Secret scan clean.
- Live checks: every suite m1 to m13 run against the live site over https, all pass.
- Archive: archives/site-v05.tar.gz (+ .sha256, verified), also in the bot store. site-v03 dropped, so v04 and v05 remain. Backups of the previous live versions: two kept.

## What changed in v0.5 (M8 to M13)
- **M8 text and instructions:** bigger body text as one standard; the bottom bar is the instructions board with an orange Go ring and pulse; tap targets on the art are orange and pulse; interlock prompt after the five-step order; NEXT instead of NEXT BEAT; ◂ on every back button.
- **M9 pop-ups, navigation, progress:** one pop-up style with an orange ✕ CLOSE; a law closes back to where it was opened; ADD TO THE CODE with the card flying into the drawer; COMPLETED checks, orange on the next step only; the scrubber field test ends with KAY's result pop-up.
- **M10 teaching fixes:** Units section in THE CODE and tap-to-explain units; formulas on their own line; sigma with subscript h; scrubber chart labels fixed; hysteresis card offered in the fan fix; Lost Memories show only what you have reached.
- **M11 picker:** reusable tool and parts picker; first use: what to seal the tear with (intro beat 10).
- **M12 story and voices:** Avi rename; final voice cast (narrator and Dad on Kokoro, Mom Michelle, hab system Aria); the Argo pun in intro beat 6 (KAY names the one ship first); a new game starts with nothing decrypted; Back and Close follow the real path after in-app links.
- **M13 Avi's Notes:** fifth Main Deck drawer "AVI'S NOTES"; notes file themselves at key moments with a quiet "Avi filed a note"; the Leg 1 recap pins the notes, asks two quick checks, then marks Leg 1 COMPLETED. Drawer subtitles shortened so none are cut off.

## Please test on the iPad (landscape)
1. Start a new game: THE CODE and the drawers should show nothing decrypted.
2. Play the intro. Watch for "Avi filed a note" in the bottom bar after beats 2, 5 and 6. Beat 6: KAY names the Argo, then the Jason and Odyssey lines. Beat 10: pick what to seal the tear with.
3. Listen to the new voices: narrator, Mom's reminder and the hab system.
4. Bottom bar: is the instruction clear, with the orange Go ring? Any "tap" on the art should be orange.
5. Pop-ups: every one should have an orange ✕ CLOSE, and Close should take you back to where you came from.
6. Open AVI'S NOTES (fifth drawer). Are the notes easy to read, and is every drawer subtitle fully visible?
7. Finish builds 1 and 2, then open LEG 1 RECAP from the Leg 1 tile. Answer the two checks (try a wrong one first). Leg 1 should then show COMPLETED.
8. Tap a unit such as kPa or ppm in running text: a short explanation should pop up.
9. Open Lost Memories before doing anything: later files should look dimmed and corrupted.
10. Anything cut off, too small, or scrolling when it shouldn't.

## Waits on Gerry
- Feedback on the please-test list.
- The Kestrel name beat (falcon draft in the Content Review) is proposed, not built.
- "Yo" for Yohan in Avi's lines: no natural place in Leg 1; applies from Leg 2.
- Earlier open questions are in the Content Review, section 27.

---

"""
wr('STATUS.md', status+rd('STATUS.md'))
h=rd('HANDOVER.md')
add="""## v0.5 (M8 to M13), published Wed Dec 16 2026 as BUILD 0.5.0 · M13
- **M8:** text-size standard, instructions board (GH.instr, Go ring, orange active state), orange on-art taps. Styles in assets/css/v05.css (loaded last).
- **M9:** pop-up standard GH.dialog and GH.toast in assets/js/kit/ui.js; progress helpers GH.buildDone(n), GH.legDone(c), GH.setLegDone(id) (localStorage gh.legs), GH.nextLeg() in deck.js.
- **M10:** GH_UNITS (data/units.js), GH.units / GH.unitPop, formula lines (GH_EQLINES).
- **M11:** GH.picker (ui.js), items in data/parts.js.
- **M12:** tools/voice/make_voices.mjs renders the narrator and Dad with Kokoro (tools/voice/kokoro_render.py). Fresh save: PW_STORE starts with an empty ch. Trail: in-app link clicks set linkNav, so forward moves are never read as Back.
- **M13 Avi's Notes:** data data/notes.js (GH_NOTES: kind clue|take, leg, at = leave a route | enter a route | build n done). Logic assets/js/kit/notes.js: watches hashchange, files into localStorage gh.notes, shows the passive toast "Avi filed a note". Board route #/notes (fifth drawer in GH.libButtons). Recap route #/recap/<leg>, words in data/deck.js chapters[].recap {label,title,from,avi,checks:[{q,o,a,why,hint}]}. A Leg with a recap is done only when its builds are done and gh.legs[id] is set by the recap. Styles assets/css/notes.css. Test tests/m13.test.mjs. Give each new Leg its own notes and a recap field.

"""
i=h.index('## Milestones'); wr('HANDOVER.md', h[:i]+add+h[i:])
r=rd('README.md')
rows="""| data/notes.js, assets/js/kit/notes.js, assets/css/notes.css | M13 Avi's Notes: note data, the board (#/notes) and the end-of-Leg recap (#/recap/<leg>) |
| tests/m13.test.mjs | M13 Avi's Notes: filing, toast, board, recap checks, Leg completed |
| assets/js/kit/ui.js | M9 to M11: pop-up standard (GH.dialog), GH.toast, GH.picker, unit pop-ups |
| data/units.js, data/parts.js | Units section and tap-to-explain units (M10); picker items (M11) |
| tests/m8.test.mjs to tests/m12.test.mjs | v0.5 checks per milestone |
"""
i=r.index('| '+chr(96)+'tests/m7.test.mjs'); r=r[:i]+rows+r[i:]
r=r.replace('Published from main with GitHub Pages (pending enablement): https://albucur.github.io/get-home/','Published from main with GitHub Pages: https://albucur.github.io/get-home/ (BUILD 0.5.0 · M13). Run tests with: cd tests && node mN.test.mjs; set URL0 to test the live site.')
wr('README.md',r)
pl=rd('PATCH-LIST.md')
rows="""| P19 | assets/js/core/app.js | v0.5: instructions board, units in running text, formula lines, trail fix for in-app links, back labels, notes library back label | Gerry's v05 patch list |
| P20 | assets/js/core/store.js | Fresh save starts with nothing decrypted | Gerry: fresh saves, yes |
| P21 | tools/voice/make_voices.mjs, tools/voice/kokoro_render.py (new) | Final cast; Kokoro for the narrator and Dad | Gerry's voice picks |
| P22 | chapters/intro/beats.js | Argo pun at beat 6; picker step at beat 10 | Argo is the one ship |
"""
i=pl.index('\n## Planned'); pl=pl[:i].rstrip('\n')+'\n'+rows+pl[i:]
j=pl.find("- **Player's log drawer.**")
if j>=0:
    k=pl.index('\n',j); pl=pl[:j]+"- **Fifth drawer: built in v0.5 as AVI'S NOTES** (M13), with end-of-leg recaps."+pl[k:]
wr('PATCH-LIST.md',pl)
ls=rd('LAYOUT-SPEC.md')
ls+="""
## v0.5 standards (BUILD 0.5.0)
- Body text standard 21 px for right-hand text boxes, pop-ups and law cards.
- Bottom bar = instructions board: the current step with an orange Go ring (#ff7a1a) and pulse when it needs the player; plain when passive. Passive notes ("Avi filed a note") use GH.toast: no orange, no pulse.
- Orange means the next or active action, and CLOSE. Every pop-up has an orange CLOSE.
- Back buttons carry the left triangle symbol.
- Drawer subtitles must fit whole: keep them short ("Laws · 0 of 10"). Five drawers fit in the bottom row.
- Avi's notes: paper notes, muted amber (take-aways) and rust (clues) on navy, slightly rotated, handwritten-style text at 20 px (18 px on the recap). No green.
- Formulas sit on their own line.
"""
wr('LAYOUT-SPEC.md',ls)
print('ok')
