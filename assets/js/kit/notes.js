/* AVI'S NOTES (M13): the sticky-note board (#/notes, the fifth Main Deck drawer) and the end-of-Leg recap (#/recap/<leg>).
   Notes file themselves at the moments in data/notes.js and are kept in localStorage gh.notes (part of the save state).
   Filing shows a passive toast in the bottom bar (GH.toast: no orange, no pulse).
   The recap is data-driven: GH_DECK.chapters[].recap {label,title,from:[legs],avi:[lines],checks:[{q,o,a,why,hint}]}.
   Two quick tap checks, then GH.setLegDone(leg) and the Leg shows COMPLETED. */
(function(){
 const E=GH.esc,K='gh.notes';
 const get=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}};
 const put=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
 GH.notesFiled=()=>{const f=get();return GH_NOTES.filter(n=>f[n.id])};
 GH.fileNotes=function(ids,quiet){const f=get();const nw=ids.filter(id=>!f[id]&&GH_NOTES.some(n=>n.id===id));if(!nw.length)return 0;let t=Date.now();nw.forEach(id=>f[id]=t++);put(f);
  GH.hook('notes',{filed:Object.keys(f),last:nw});
  if(!quiet)setTimeout(()=>GH.toast(GH.NAME+' filed '+(nw.length===1?'a note':nw.length+' notes')),450);return nw.length};
 /* watch the screens: file what the player has just seen */
 const pathOf=u=>{const i=(u||'').indexOf('#');return i<0?'':u.slice(i)};
 function check(prev,cur){const ids=GH_NOTES.filter(n=>{const a=n.at||{};
   if(a.leave&&prev===a.leave&&cur!==a.leave)return true;
   if(a.enter&&cur===a.enter)return true;
   if(a.build&&GH.buildDone&&GH.buildDone(a.build))return true;return false}).map(n=>n.id);
  GH.fileNotes(ids)}
 window.addEventListener('hashchange',e=>check(pathOf(e.oldURL),pathOf(e.newURL)));
 window.addEventListener('load',()=>setTimeout(()=>check('',location.hash),600));
 const tilt=i=>[-2.2,1.6,-1,2.4,-1.8,1.1,-2.6,0.8][i%8];
 function note(n,i,pinned){return '<div class="anote '+(n.kind==='clue'?'clue':'take')+(pinned?' pinned':'')+'" data-note="'+n.id+'" style="transform:rotate('+tilt(i)+'deg)"><span class="pin" aria-hidden="true"></span><span class="nk">'+(n.kind==='clue'?'DOESN\u2019T ADD UP':'GOT IT')+'</span><p>'+E(GH.nm(n.text))+'</p></div>'}
 GH.noteHTML=note;
 const legName=id=>{const c=GH_DECK.chapters.find(x=>x.id===id);return c?c.kicker:id};
 /* the board (fifth drawer on the Main Deck, v06 tabbed: ALL / GOT IT / DOESN'T ADD UP / RISK LOG) */
 function riskCardHTML(r){return GH.riskCardHTML?GH.riskCardHTML(r):''}
 GH.screen('notes',{render(stage){
  const F=GH.frame({id:'notes',kicker:'NOSTOS \u00b7 MAIN DECK',title:GH.NAME.toUpperCase()+'\u2019S NOTES',home:false,bar:'<a class="b legsbtn" href="#/deck">\u25c2 LEGS</a><span class="mono" id="cnt"></span><div class="grow"></div>'});
  const filed=GH.notesFiled(),clues=filed.filter(n=>n.kind==='clue'),takes=filed.filter(n=>n.kind==='take'),dads=filed.filter(n=>n.kind==='dad'),risks=GH.risks?GH.risks():[];
  let tab='all';
  F.body.classList.add('deckbody');
  F.body.innerHTML='<div class="libpage nlib" id="lp"></div>';
  stage.appendChild(F.root);const lp=F.root.querySelector('#lp');const sc=GH.scroller(lp);
  function draw(){
   const tabs=[['all','ALL',filed.length+risks.length],['take','GOT IT',takes.length+dads.length],['clue','DOESN\u2019T ADD UP',clues.length],['risk','RISK LOG',risks.length]];
   let h='<p class="lead libintro">'+E(GH.nm(GH_DECK.intro.notes))+'</p>';
   h+='<div class="ntabs" role="tablist">'+tabs.map(t=>'<button type="button" class="ntab'+(tab===t[0]?' on':'')+'" data-nt="'+t[0]+'" role="tab" aria-selected="'+(tab===t[0]?'true':'false')+'">'+t[1]+' <b>'+t[2]+'</b></button>').join('')+'</div>';
   if((tab==='all'||tab==='risk')&&risks.length)h+='<div class="eyebrow sec">RISK LOG</div><div class="nboard">'+risks.map(riskCardHTML).join('')+'</div>';
   if((tab==='all'||tab==='clue')&&clues.length)h+='<div class="eyebrow sec">THINGS THAT DON\u2019T ADD UP</div><div class="nboard">'+clues.map((n,i)=>note(n,i)).join('')+'</div>';
   if((tab==='all'||tab==='take')&&(takes.length||dads.length))h+='<div class="eyebrow sec">GOT IT &amp; FIELD CARDS</div><div class="nboard">'+takes.concat(dads).map((n,i)=>note(n,i+clues.length)).join('')+'</div>';
   const doneR=GH_DECK.chapters.filter(c=>c.recap&&GH.legDone(c));if(tab==='all'&&doneR.length)h+='<div class="eyebrow sec">RECAPS</div><p class="lead">'+doneR.map(c=>'<a class="nrecap" href="#/recap/'+c.id+'">'+E(c.kicker+' \u00b7 '+c.recap.title)+'</a>').join(' \u00b7 ')+'</p>';
   const empty=(tab==='all'&&!filed.length&&!risks.length)||(tab==='take'&&!takes.length&&!dads.length)||(tab==='clue'&&!clues.length)||(tab==='risk'&&!risks.length);
   if(empty)h+='<div class="nempty">Nothing filed here yet. '+E(GH.NAME)+' writes things down as they happen.</div>';
   lp.innerHTML=h;lp.scrollTop=0;sc.update();
   lp.querySelectorAll('.ntab').forEach(b=>b.onclick=()=>{tab=b.dataset.nt;draw()});
   GH.hook('board',{n:filed.length,ids:filed.map(n=>n.id),risks:risks.length,tab,setTab:t=>{tab=t;draw()}});
  }
  F.root.querySelector('#cnt').textContent=filed.length+' NOTE'+(filed.length===1?'':'S')+(risks.length?' · '+risks.length+' RISK'+(risks.length===1?'':'S'):'')+' FILED';
  draw();
 }});
 /* the recap */
 GH.screen('recap',{render(stage,args){
  const id=(args&&args[0])||'hab',c=GH_DECK.chapters.find(x=>x.id===id);
  if(!c||!c.recap){location.hash='#/deck';return}
  const R=c.recap,from=R.from||[id],ready=(c.builds.every(GH.buildDone)&&(id!=='power'||!GH.medDone||GH.medDone())&&(id!=='power'||!GH.hmDone||GH.hmDone()))||(GH.demoOn&&GH.demoOn());
  if(ready)GH.fileNotes(GH_NOTES.filter(n=>from.includes(n.leg)&&(id==='power'||id==='fuel'||id==='ascent'||id==='launch'||!n.at.manual)&&(!n.at.build||GH.buildDone(n.at.build)||(GH.demoOn&&GH.demoOn()))).map(n=>n.id),true);
  const pins=GH.notesFiled().filter(n=>from.includes(n.leg));
  const F=GH.frame({id:'recap',kicker:'NOSTOS \u00b7 '+c.kicker,title:R.title,home:false,bar:'<a class="b" href="#/deck/'+id+'">\u25c2 '+E(c.kicker.split(' \u00b7 ')[0])+'</a><span id="prompt"></span><div class="grow"></div><span id="rcgo"></span>'});
  F.body.innerHTML='<div class="rcwrap"><div class="rcboard scrollp" id="rcb">'+pins.map((n,i)=>note(n,i,1)).join('')+'</div><div class="rcpanel scrollp" id="rcp"></div></div>';
  stage.appendChild(F.root);['#rcb','#rcp'].forEach(q=>GH.scroller(F.root.querySelector(q)));
  const P=F.root.querySelector('#rcp'),pr=F.root.querySelector('#prompt'),go=F.root.querySelector('#rcgo');
  let step=0;
  function launchReplayRows(){
   const ls=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
   const choices=[
    ['Build 1 · Seal the seam','gh.hab',s=>s&&s.b1&&s.b1.design],
    ['Build 5 · Dish trade-off','gh.b5',s=>s&&s.plan],
    ['Build 6 · Find water','gh.b6',s=>s&&s.plan],
    ['Build 7 · Fuel factory','gh.b7',s=>s&&s.plan],
    ['Build 8 · Radio protocol','gh.b8',s=>s&&s.plan],
    ['Build 9 · Cold storage','gh.b9',s=>s&&s.plan],
    ['Build 10 · Engine','gh.b10',s=>s&&s.plan],
    ['Build 11 · Feed system','gh.b11',s=>s&&s.plan],
    ['Build 12 · Staging','gh.b12',s=>s&&s.plan],
    ['Build 13 · Gyros','gh.b13',s=>s&&s.plan],
    ['Build 14 · Climb to orbit','gh.b14',s=>localStorage.getItem('gh.b14.ascent')||(s&&s.plan)],
    ['Build 15 · Go / No-Go','gh.b15',s=>s&&s.go?'GO FOR LAUNCH':null]
   ];
   return choices.map(([lbl,key,fn])=>{const v=fn(ls(key));return {lbl,txt:v?(/^[ABC]$/.test(v)?'Option '+v:String(v)):'Completed'}});
  }
  function showBlueMarbleFinale(){
   const sols=(GH.state&&GH.state().time)||457;
   F.body.innerHTML='<div class="rc-marble-full" id="rcmarble">'+
    '<img src="assets/art/launch/b16_bluemarble.jpg" alt="Earth seen from space, the blue marble: blue oceans, white clouds and continents against black space.">'+
    '<div class="rc-sols-chip"><small>GET HOME · MISSION COMPLETE</small><b>'+E(String(sols))+' SOLS</b></div>'+
    '</div>';
   GH.instr(pr,'ALL THE WAY HOME.',false);
   go.innerHTML='<button type="button" class="b" id="rcbackrep">◂ LAUNCH REPLAY</button><a class="b pri" href="#/deck">MAIN DECK ▸</a>';
   const backBtn=F.root.querySelector('#rcbackrep');
   if(backBtn)backBtn.onclick=()=>showLaunchReplay();
   GH.hook('recap',{leg:id,step,done:true,phase:'bluemarble',pins:pins.length});
  }
  function showLaunchReplay(){
   const rows=launchReplayRows();
   F.body.innerHTML='<div class="rc-replay-wrap" id="rcreplay">'+
    '<div class="rc-replay-card"><div class="b8-hd"><span>LAUNCH REPLAY · AVI’S MISSION CHOICES</span><span>'+rows.length+' BUILDS</span></div>'+
    '<div class="rc-replay-grid">'+rows.map(r=>'<div class="b16-rrow"><b>'+E(r.lbl)+'</b><span>'+E(r.txt)+'</span></div>').join('')+'</div>'+
    '</div></div>';
   GH.instr(pr,'REVIEW YOUR MISSION CHOICES, THEN CONTINUE TO EARTH.',false);
   go.innerHTML='<button type="button" class="b pri" id="rc2marble">FINAL SHOT: BLUE MARBLE ▸</button>';
   const mBtn=F.root.querySelector('#rc2marble');
   if(mBtn)mBtn.onclick=()=>showBlueMarbleFinale();
   GH.hook('recap',{leg:id,step,done:true,phase:'replay',pins:pins.length});
  }
  function done(){GH.setLegDone(id);const nx=GH.nextLeg();
   P.querySelector('.rcend').innerHTML='<div class="bdone rcdone" data-legdone="'+id+'"><span class="bigchk">✓</span>'+E(c.kicker)+' COMPLETED</div>'+
    (id==='launch'?'<div class="b8-row" style="margin-top:10px"><button type="button" class="b8-btn pri" id="rcopenrep">LAUNCH REPLAY ▸</button></div>':'');
   GH.instr(pr,id==='launch'?'LEG 5 COMPLETE — OPEN LAUNCH REPLAY.':c.kicker.split(' · ')[0]+' COMPLETED.',false);
   const en=P.querySelector('.rcend');if(en&&en.scrollIntoView)en.scrollIntoView({block:'end'});
   if(id==='launch'){
    go.innerHTML='<button type="button" class="b pri" id="rcbarrep">LAUNCH REPLAY ▸</button>';
    const o1=P.querySelector('#rcopenrep'),o2=F.root.querySelector('#rcbarrep');
    if(o1)o1.onclick=()=>showLaunchReplay();
    if(o2)o2.onclick=()=>showLaunchReplay();
   }else{
    go.innerHTML='<a class="b pri" href="#/deck'+(nx&&!nx.soon?'/'+nx.id:'')+'">MAIN DECK ▸</a>';
   }
   GH.hook('recap',{leg:id,step,done:true,pins:pins.length})}
  function ask(){const q=R.checks[step];const box=P.querySelector('.rcq');
   if(!q){box.remove();done();return}
   box.innerHTML='<div class="eyebrow">QUICK CHECK '+(step+1)+' OF '+R.checks.length+'</div><p class="rcqq">'+E(q.q)+'</p><div class="rcopts">'+q.o.map((o,j)=>'<button class="b rcopt" type="button" data-j="'+j+'">'+E(o)+'</button>').join('')+'</div><p class="rcfb" aria-live="polite"></p>';
   GH.instr(pr,'QUICK CHECK '+(step+1)+': TAP AN ANSWER.',true);GH.hook('recap',{leg:id,step,done:false,pins:pins.length});
   box.querySelectorAll('.rcopt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,fb=box.querySelector('.rcfb');
    if(j!==q.a){b.classList.add('no');b.disabled=true;fb.className='rcfb warn';fb.textContent=q.hint||'Not that one. Look at the notes.';return}
    b.classList.add('yes');box.querySelectorAll('.rcopt').forEach(x=>x.disabled=true);fb.className='rcfb good';fb.textContent=q.why;
    step++;setTimeout(()=>{const old=document.createElement('div');old.className='rcpast';old.innerHTML='<p class="rcqq">'+E(q.q)+'</p><p class="rcfb good">\u2713 '+E(q.why)+'</p>';box.before(old);ask()},900)})}
  P.innerHTML='<div class="eyebrow">'+E(GH.NAME.toUpperCase())+'\u2019S RECAP</div>'+R.avi.map(x=>'<p class="rcavi">'+E(GH.nm(x))+'</p>').join('')+'<div class="rcq"></div><div class="rcend"></div>';
  if(!ready){P.querySelector('.rcq').innerHTML='<p class="rcqq">Finish every build in this Leg first.</p>';GH.instr(pr,'FINISH THE BUILDS FIRST.',false);return}
  if(GH.legDone(c)){step=R.checks.length;P.querySelector('.rcq').remove();done();return}
  ask()}});

 /* Main Deck RISK CARDS drawer (#/risks) */
 GH.screen('risks',{render(stage){
  const all=GH.risks?GH.risks():[];
  const F=GH.frame({id:'risks',kicker:'NOSTOS \u00b7 MAIN DECK',title:'RISK CARDS',home:false,bar:'<a class="b legsbtn" href="#/deck">\u25c2 LEGS</a><span class="mono" id="cnt"></span><div class="grow"></div>'});
  F.body.classList.add('deckbody');F.body.innerHTML='<div class="libpage nlib" id="lp"></div>';
  stage.appendChild(F.root);const lp=F.root.querySelector('#lp');const sc=GH.scroller(lp);
  let tab='all';
  const countOf=st=>all.filter(r=>String(r.state||'OPEN').toUpperCase()===st).length;
  function draw(){
   const list=tab==='all'?all:all.filter(r=>String(r.state||'OPEN').toUpperCase()===tab);
   const tabBtn=(k,lbl,n)=>'<button type="button" class="ntab'+(tab===k?' on':'')+'" data-rt="'+k+'">'+lbl+' <b>'+n+'</b></button>';
   let h='<p class="lead libintro">Every engineering trade-off leaves a risk on the board. Track each risk as it moves from OPEN to REDUCED, CLOSED, or WORSE.</p>';
   h+='<div class="ntabs" role="tablist">'+
    tabBtn('all','ALL',all.length)+
    tabBtn('OPEN','OPEN',countOf('OPEN'))+
    tabBtn('REDUCED','REDUCED',countOf('REDUCED'))+
    tabBtn('CLOSED','CLOSED',countOf('CLOSED'))+
    tabBtn('WORSE','WORSE',countOf('WORSE'))+'</div>';
   if(list.length){h+='<div class="notesgrid">'+list.map(riskCardHTML).join('')+'</div>'}
   else{h+='<div class="nempty">'+(all.length?'No risk cards in this state.':'No risk cards logged yet. Commit a design trade-off in a build to log your first risk card.')+'</div>'}
   lp.innerHTML=h;lp.scrollTop=0;sc.update();
   lp.querySelectorAll('.ntab').forEach(b=>b.onclick=()=>{tab=b.dataset.rt;draw()});
   GH.hook('risksScreen',{total:all.length,shown:list.length,tab,setTab:t=>{tab=t;draw()}});
  }
  const openN=countOf('OPEN');
  F.root.querySelector('#cnt').textContent=all.length+' RISK CARD'+(all.length===1?'':'S')+(openN?' \u00b7 '+openN+' OPEN':'');
  draw();
 }});
})();
