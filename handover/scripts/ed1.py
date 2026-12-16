
import re,io
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:60])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
# app.js: instructions board + strip arrows
ed('assets/js/core/app.js',[
(" /* KAY's line, cyan only for her */",
 """ /* ---------- the instructions board (bottom bar #prompt): GH.instr(node, text, act). act=true: the player must do something (Go ring, orange, pulse);
   act=false: a passive hint (dim, no colour, no pulse). The same text also goes to GH_HOOKS.instr for tests. ---------- */
 const GORING='<svg class="gor" viewBox="0 0 48 48" aria-hidden="true"><circle class="ring" cx="24" cy="24" r="21" fill="none" stroke="#ff7a1a" stroke-width="2" opacity=".45"/><circle cx="24" cy="24" r="15" fill="#ff7a1a"/><path d="M20 15 L32 24 L20 33 Z" fill="#0b1424"/></svg>';
 function instr(node,text,act){if(!node)return;text=text||'';node.classList.add('instr');const a=!!(act&&text);node.classList.toggle('act',a);
  node.setAttribute('role','status');node.setAttribute('aria-live','polite');node.innerHTML=(a?GORING:'')+'<span class="it">'+(a?'<span class="sr">ACTION REQUIRED: </span>':'')+esc(text)+'</span>';
  hooks.instr={text,act:a}}
 /* KAY's line, cyan only for her */"""),
("const BACKLABEL={hab:'BACK TO BUILD'","const BACKLABEL={hab:'BACK TO BUILD'"),
("data-act=\"back\">\\u25c0 '","data-act=\"back\">\\u25c2 '"),
("'<a class=\"b navb deckb'+(here==='home'&&/deck/.test(location.hash)?' here':'')+'\" href=\"#/deck\" data-act=\"deck\">MAIN DECK</a>'",
 "(here==='home'&&/deck/.test(location.hash)?'<a class=\"b navb deckb here\" href=\"#/deck\" data-act=\"deck\">MAIN DECK</a>':'<a class=\"b navb deckb\" href=\"#/deck\" data-act=\"deck\">\\u25c2 MAIN DECK</a>')"),
("return {VERSION,NAME,","return {instr,GORING,VERSION,NAME,"),
])
