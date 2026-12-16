
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('assets/js/kit/deck.js',[
(" const unlocked=c=>PW_SCX.unlocked(c,PW_STORE.get());",
 """ const unlocked=c=>PW_SCX.unlocked(c,PW_STORE.get());
 /* progress (M9): a build is done when its laws are decrypted in play; the prologue when the intro hands off; a leg when all its builds are done
    and, if the leg has a recap (data/deck.js recap), when its recap checks are answered. Orange marks the next step: the first leg or build not done. */
 const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
 GH.buildDone=n=>PW_STORE.isDone(n);
 GH.legDone=c=>{if(typeof c==='string')c=GH_DECK.chapters.find(x=>x.id===c);if(!c||c.soon)return false;if(c.id==='intro')return !!LS('gh.introDone',0);
  return c.builds.every(n=>PW_STORE.isDone(n))&&(!c.recap||!!LS('gh.legs',{})[c.id])};
 GH.setLegDone=id=>{const L=LS('gh.legs',{});L[id]=1;try{localStorage.setItem('gh.legs',JSON.stringify(L))}catch(e){}};
 GH.nextLeg=()=>GH_DECK.chapters.find(c=>!GH.legDone(c));
 const chk='<span class="donechk"><i>\u2713</i>COMPLETED</span>';"""),
("  const list='<div class=\"chlist\">'+C.map(c=>c.soon?'<div class=\"chtile soon\"><span class=\"eyebrow\">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b><small>'+E(c.sub)+'</small></div>':\n   '<a class=\"chtile'+(c.id===cur?' on':'')+'\" href=\"#/deck/'+c.id+'\"><span class=\"eyebrow\">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b><small>'+E(c.sub)+'</small></a>').join('')+",
 "  const nx=GH.nextLeg();\n  const list='<div class=\"chlist\">'+C.map(c=>{const dn=GH.legDone(c),isN=nx&&nx.id===c.id,ex=(isN?'<span class=\"nextchip\">NEXT</span>':'')+(dn?chk:'');return c.soon?'<div class=\"chtile soon'+(isN?' next':'')+'\"><span class=\"eyebrow\">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b><small>'+E(c.sub)+'</small>'+ex+'</div>':\n   '<a class=\"chtile'+(c.id===cur?' on':'')+(dn?' done':'')+(isN?' next':'')+'\" href=\"#/deck/'+c.id+'\" data-leg=\"'+c.id+'\"><span class=\"eyebrow\">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b><small>'+E(c.sub)+'</small>'+ex+'</a>'}).join('')+"),
("<div class=\"chplay\">'+c.play.map((p,j)=>'<a class=\"b'+(j===0?' pri':'')+'\" href=\"'+p.href+'\">'+E(p.label)+' \\u25b8</a>').join('')+'</div></div>'+",
 "<div class=\"chplay\">'+(function(){const dn=p=>p.build?GH.buildDone(p.build):p.intro?GH.legDone('intro'):p.recap?GH.legDone(c):false;const items=c.play.concat(c.recap&&c.builds.every(n=>PW_STORE.isDone(n))?[{label:c.recap.label,href:'#/recap/'+c.id,recap:1}]:[]);const fi=items.findIndex(p=>!dn(p)&&!p.alt);\n    return (GH.legDone(c)?'<div class=\"bdone\" data-legdone=\"'+c.id+'\"><span class=\"bigchk\">\\u2713</span>'+E(c.kicker)+' COMPLETED</div>':'')+items.map((p,j)=>'<a class=\"b'+(j===fi?' pri':'')+(dn(p)?' donebtn':'')+'\" href=\"'+p.href+'\" data-build=\"'+(p.build||'')+'\">'+(dn(p)?'\\u2713 ':'')+E(p.label)+(dn(p)?' \\u00b7 COMPLETED':' \\u25b8')+'</a>').join('')})()+'</div></div>'+"),
])
ed('data/deck.js',[
("play:[{label:'PLAY THE INTRO',href:'#/intro/2'},{label:'TITLE CARD',href:'#/intro/1'}]},","play:[{label:'PLAY THE INTRO',href:'#/intro/2',intro:1},{label:'TITLE CARD',href:'#/intro/1',alt:1}]},"),
("play:[{label:'BUILD 1 \\u00b7 HULL BREACH',href:'#/hab/1/1'},{label:'BUILD 2 \\u00b7 BREATHE',href:'#/hab/2/1'}]},","play:[{label:'BUILD 1 \\u00b7 HULL BREACH',href:'#/hab/1/1',build:1},{label:'BUILD 2 \\u00b7 BREATHE',href:'#/hab/2/1',build:2}]},"),
])
ed('chapters/intro/intro.js',[("W.handoff=()=>{","W.handoff=()=>{try{localStorage.setItem('gh.introDone','1')}catch(e){}")])
