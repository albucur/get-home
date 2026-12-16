
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('assets/js/core/app.js',[
(" /* KAY's line, cyan only for her */",
 """ /* units in running text: a number followed by a unit becomes tap-to-explain (M10). Input is already-escaped HTML. */
 const UNITRE=/(\\d[\\d,.]*)(\\s|&nbsp;|\u00a0)?(MPa|kPa|Pa|ppm|kg|N|J|W|mm)(?![A-Za-z0-9\u2082])/g;
 function units(h){return String(h).replace(UNITRE,(m,n,sp,u)=>n+(sp||'')+'<button type="button" class="unit" data-unit="'+u+'" aria-label="'+u+': what is it?">'+u+'</button>')}
 /* KAY's line, cyan only for her */"""),
("<div class=\"t\"><b>KAY</b>'+esc(nm(text))+'</div></div>'}","<div class=\"t\"><b>KAY</b>'+units(esc(nm(text)))+'</div></div>'}"),
("'</b>':'')+esc(nm(b.x))+'</p>'}","'</b>':'')+units(esc(nm(b.x)))+'</p>'}"),
("return {instr,GORING,","return {units,instr,GORING,"),
("  document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');",
 "  document.addEventListener('click',e=>{const u=e.target.closest&&e.target.closest('button.unit');if(u&&GH.unitPop){e.stopPropagation();e.preventDefault();GH.unitPop(u.dataset.unit)}},true);\n  document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');"),
])
ed('assets/js/kit/ui.js',[
(" /* passive toast in the bottom bar */",
 """ /* units: the tap-to-explain pop-up (data/units.js), also opened from THE CODE's Units section */
 GH.unitPop=function(k){const U=(window.GH_UNITS||{u:{}}).u[k];if(!U)return;
  const D=GH.dialog({id:'unit',kicker:'THE CODE \u00b7 UNITS',title:U.sym+' \u00b7 '+U.name,
   html:'<div class="reads"><span>measures</span><b class="un">'+E(U.what)+'</b></div><p class="lead" style="margin-top:10px">'+E(U.def)+'</p><div class="ueq"></div><p class="lead" style="margin-top:6px;color:var(--gh-dim)">'+E(U.feel)+'</p>'});
  if(U.eq&&window.katex)katex.render(U.eq,D.root.querySelector('.ueq'),{displayMode:true,throwOnError:false});GH.hook('unit',{k,open:true});return D};
 GH.unitsSection=function(){const G=window.GH_UNITS;if(!G)return '';return '<div class="unitsec"><div class="eyebrow sec">UNITS \u00b7 TAP ONE</div><div class="unitgrid">'+G.order.map(k=>{const U=G.u[k];return '<button type="button" class="utile" data-utile="'+k+'"><b>'+E(U.sym)+'</b><span>'+E(U.name)+'</span><small>'+E(U.what)+'</small></button>'}).join('')+'</div></div>'};
 /* passive toast in the bottom bar */"""),
])
ed('assets/js/kit/screens-a.js',[
("   $('#count').textContent=open+' OF '+list.length+' DECRYPTED';",
 "   if(topic==='All'||topic==='Units'){if(topic==='Units')el.innerHTML='';el.insertAdjacentHTML('beforeend',GH.unitsSection());el.querySelectorAll('[data-utile]').forEach(b=>b.onclick=()=>GH.unitPop(b.dataset.utile))}\n   $('#count').textContent=open+' OF '+list.length+' DECRYPTED';"),
("  ['All'].concat(PW_SC_TOPICS).forEach(t=>","  ['All'].concat(PW_SC_TOPICS,['Units']).forEach(t=>"),
("const list=PW_SC.filter(c=>c.kind!=='draw'&&(topic==='All'||c.topic===topic))","const list=PW_SC.filter(c=>c.kind!=='draw'&&topic!=='Units'&&(topic==='All'||c.topic===topic))"),
])
# lost memories: only what the player has reached
ed('assets/js/kit/deck.js',[
("const s=GH_STORIES[k],b=storyBuild(s),rec=GH.isSeen('story:'+k)||PW_STORE.isDone(b);","const s=GH_STORIES[k],b=storyBuild(s),rec=GH.isSeen('story:'+k)||GH.buildDone(b);"),
("rec:GH.isSeen('watch:'+(bi+1))||PW_STORE.isDone(bi+1)}))}));","rec:GH.isSeen('watch:'+(bi+1))||GH.buildDone(bi+1)}))}));"),
("  if(!m.rec)return '<div class=\"mem locked\"><span class=\"stamp\">MISSING</span><div><b>Memory sector unreadable</b><small>'+(m.build?'Comes back during build '+m.build:'Not recovered yet')+'</small></div></div>';",
 "  if(!m.rec)return '<div class=\"mem locked dimcorrupt\"><span class=\"stamp\">CORRUPTED</span><div><b class=\"scr2\" aria-hidden=\"true\">'+E(PW_SCX.scramble((m.title||'').length*131+7,Math.min(26,Math.max(10,(m.title||'').length))))+'</b><small>'+(m.build?'Recovers when you reach build '+m.build+'\\u2019s stories':'Not recovered yet')+'</small></div></div>';"),
])
# graph labels in a left gutter, clear of the chart
s=open(R+'chapters/hab/hab.js',encoding='utf8').read()
a="const L=(v,c,t)=>'<line class=\"'+c+'\" x1=\"40\" x2=\"590\" y1=\"'+y(v)+'\" y2=\"'+y(v)+'\"/><text class=\"'+c+'\" x=\"2\" y=\"'+(+y(v)+4)+'\">'+t+'</text>';"
assert a in s
s=s.replace(a,"const L=(v,c,t)=>'<line class=\"'+c+'\" x1=\"'+GX+'\" x2=\"590\" y1=\"'+y(v)+'\" y2=\"'+y(v)+'\"/><text class=\"'+c+' glab\" x=\"'+(GX-6)+'\" text-anchor=\"end\" y=\"'+(+y(v)+4)+'\">'+t+'</text>';")
s=s.replace("h+='<polyline class=\"rd\" points=\"'+r.t.map((t,i)=>(40+t/FN.secs*550)","h+='<polyline class=\"rd\" points=\"'+r.t.map((t,i)=>(GX+t/FN.secs*(590-GX))")
s=s.replace("const x=40+r.t[i]/FN.secs*550;","const x=GX+r.t[i]/FN.secs*(590-GX);")
s=s.replace("g.innerHTML=h+'<text class=\"lb\" x=\"40\" y=\"199\">FAN ON</text>'}","g.innerHTML=h+'<text class=\"lb glab\" x=\"'+(GX-6)+'\" text-anchor=\"end\" y=\"195\">FAN ON</text>'}")
s=s.replace("   const y=v=>(180-(v-3000)/2700*170).toFixed(1);","   const y=v=>(180-(v-3000)/2700*170).toFixed(1),GX=100; /* labels sit in a left gutter, clear of the chart (M10) */",1)
# field graph
a2="$('#gr').innerHTML='<line class=\"al\" x1=\"40\" x2=\"590\" y1=\"'+y(X.alarm)+'\" y2=\"'+y(X.alarm)+'\"/><text class=\"al\" x=\"2\" y=\"'+(+y(X.alarm)+4)+'\">ALARM</text>"
assert a2 in s
s=s.replace(a2,"$('#gr').innerHTML='<line class=\"al\" x1=\"100\" x2=\"590\" y1=\"'+y(X.alarm)+'\" y2=\"'+y(X.alarm)+'\"/><text class=\"al glab\" x=\"94\" text-anchor=\"end\" y=\"'+(+y(X.alarm)+4)+'\">ALARM</text>")
a3="x=h=>(40+h/X.hours*550).toFixed(1)"
assert a3 in s
s=s.replace(a3,"x=h=>(100+h/X.hours*490).toFixed(1)")
open(R+'chapters/hab/hab.js','w',encoding='utf8').write(s)
open(R+'assets/css/v05.css','a').write('''/* M10 units */
button.unit{all:unset;cursor:pointer;border-bottom:2px dotted currentColor;padding:0 1px}
button.unit:focus-visible{outline:2px solid var(--gh-orange)}
.unitsec{grid-column:1/-1}.unitgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:8px}
.utile{display:flex;flex-direction:column;gap:3px;text-align:left;padding:10px 12px;border:1.5px solid var(--gh-line);border-radius:10px;background:var(--gh-panel);color:var(--gh-text);cursor:pointer;font-family:var(--gh-sans)}
.utile b{font:700 22px var(--gh-mono)}.utile span{font-size:18px}.utile small{font:500 13px var(--gh-mono);color:var(--gh-dim);letter-spacing:.08em;text-transform:uppercase}
.reads b.un{text-transform:none}
.mem.dimcorrupt{opacity:.55}.mem.dimcorrupt .scr2{font-size:18px;letter-spacing:.1em}
.fansv text.glab{font-size:13px}
''')
