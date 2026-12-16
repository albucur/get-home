
import re
def ed(p,pairs):
    s=open(p).read()
    for a,b in pairs:
        assert a in s,(p,a[:70]); s=s.replace(a,b,1)
    open(p,'w').write(s)
A='/workspace/get-home/app/'
ed(A+'index.html',[('<script src="data/parts.js"></script>','<script src="data/parts.js"></script>\n<script src="data/notes.js"></script>'),
 ('<script src="assets/js/kit/ui.js"></script>','<script src="assets/js/kit/ui.js"></script>\n<script src="assets/js/kit/notes.js"></script>'),
 ('<link rel="stylesheet" href="assets/css/v05.css">','<link rel="stylesheet" href="assets/css/v05.css">\n<link rel="stylesheet" href="assets/css/notes.css">')])
ed(A+'assets/js/kit/deck.js',[("['memories','LOST MEMORIES',M.filter(m=>m.rec).length+' of '+M.length+' recovered']];","['memories','LOST MEMORIES',M.filter(m=>m.rec).length+' of '+M.length+' recovered'],['notes',GH.NAME.toUpperCase()+'\\u2019S NOTES',(GH.notesFiled?GH.notesFiled().length:0)+' notes filed']];"),
 ("Built for five: a player's log of end-of-leg take-aways is planned as the fifth (not built).","The fifth is AVI'S NOTES (M13, notes.js), named after the player.")])
ed(A+'data/deck.js',[("play:[{label:'BUILD 1 \\u00b7 HULL BREACH',href:'#/hab/1/1',build:1},{label:'BUILD 2 \\u00b7 BREATHE',href:'#/hab/2/1',build:2}]},",
 "play:[{label:'BUILD 1 \\u00b7 HULL BREACH',href:'#/hab/1/1',build:1},{label:'BUILD 2 \\u00b7 BREATHE',href:'#/hab/2/1',build:2}],\n   recap:{label:'LEG 1 RECAP',title:'Leg 1, pinned',from:['intro','hab'],\n    avi:['Two sols. One wall that wanted to split end to end, and one fan that couldn\\u2019t make up its mind.','The wall splits along its length, so the patch fights hoop stress. Round corners. AND on the airlock. The fan needed a gap wider than the wobble.','And a few things that don\\u2019t add up yet. They\\u2019re pinned.'],\n    checks:[{q:'A pressure tank gives way. Which way does the split run?',o:['Around the tank, like a ring','Along its length','No telling, it depends on the weld'],a:1,hint:'Not that one. Check the hoop stress note.',why:'Along its length. Hoop stress is twice the axial stress.'},\n     {q:'The CO\\u2082 reading wobbles about 300 ppm. How wide should the fan\\u2019s gap be?',o:['About 50 ppm','About 300 ppm','Wider than 300 ppm'],a:2,hint:'Not that one. The fan would still chatter.',why:'Wider than the wobble, or the fan keeps flipping.'}]}},"),
 ("memories:'Pieces of KAY","notes:'Things {P} wrote down as they happened: what doesn\\u2019t add up yet, and what finally clicked.',\n  memories:'Pieces of KAY")])
ed(A+'assets/js/core/app.js',[("const LIBS={code:'THE CODE',blueprints:'BLUEPRINTS',stories:'ORIGIN STORIES',memories:'LOST MEMORIES'};","const LIBS={code:'THE CODE',blueprints:'BLUEPRINTS',stories:'ORIGIN STORIES',memories:'LOST MEMORIES',notes:'NOTES'};"),
 ("const BACKLABEL={hab:'BACK TO BUILD',","const BACKLABEL={recap:'BACK TO RECAP',hab:'BACK TO BUILD',")])
print('ok')
