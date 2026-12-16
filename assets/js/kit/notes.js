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
 function note(n,i,pinned){return '<div class="anote '+(n.kind==='clue'?'clue':'take')+(pinned?' pinned':'')+'" data-note="'+n.id+'" style="transform:rotate('+tilt(i)+'deg)"><span class="pin" aria-hidden="true"></span><span class="nk">'+(n.kind==='clue'?'DOESN\u2019T ADD UP':'GOT IT')+'</span><p>'+E(n.text)+'</p></div>'}
 GH.noteHTML=note;
 const legName=id=>{const c=GH_DECK.chapters.find(x=>x.id===id);return c?c.kicker:id};
 /* the board */
 GH.screen('notes',{render(stage){
  const F=GH.frame({id:'notes',kicker:'NOSTOS \u00b7 MAIN DECK',title:GH.NAME.toUpperCase()+'\u2019S NOTES',home:false,bar:'<a class="b" href="#/deck">\u25c2 LEGS</a><span class="mono" id="cnt"></span><div class="grow"></div>'});
  const filed=GH.notesFiled(),legs=[...new Set(GH_NOTES.map(n=>n.leg))];
  let h='<p class="lead libintro">'+E(GH.nm(GH_DECK.intro.notes))+'</p>';
  legs.forEach(l=>{const L=filed.filter(n=>n.leg===l);if(!L.length)return;const c=GH_DECK.chapters.find(x=>x.id===l);
   h+='<div class="eyebrow sec">'+E(legName(l))+(c&&c.recap&&GH.legDone(c)?' \u00b7 <a class="nrecap" href="#/recap/'+l+'">RECAP \u2713</a>':'')+'</div><div class="nboard">'+L.map((n,i)=>note(n,i)).join('')+'</div>'});
  if(!filed.length)h+='<div class="nempty">Nothing filed yet. '+E(GH.NAME)+' writes things down as they happen.</div>';
  F.body.classList.add('deckbody');F.body.innerHTML=GH.tabs('notes')+'<div class="libpage nlib" id="lp">'+h+'</div>';stage.appendChild(F.root);GH.scroller(F.root.querySelector('#lp'));
  F.root.querySelector('#cnt').textContent=filed.length+' NOTE'+(filed.length===1?'':'S')+' FILED';
  GH.hook('board',{n:filed.length,ids:filed.map(n=>n.id)})}});
 /* the recap */
 GH.screen('recap',{render(stage,args){
  const id=(args&&args[0])||'hab',c=GH_DECK.chapters.find(x=>x.id===id);
  if(!c||!c.recap){location.hash='#/deck';return}
  const R=c.recap,from=R.from||[id],ready=c.builds.every(GH.buildDone);
  if(ready)GH.fileNotes(GH_NOTES.filter(n=>from.includes(n.leg)&&(!n.at.build||GH.buildDone(n.at.build))).map(n=>n.id),true);
  const pins=GH.notesFiled().filter(n=>from.includes(n.leg));
  const F=GH.frame({id:'recap',kicker:'NOSTOS \u00b7 '+c.kicker,title:R.title,home:false,bar:'<a class="b" href="#/deck/'+id+'">\u25c2 '+E(c.kicker.split(' \u00b7 ')[0])+'</a><span id="prompt"></span><div class="grow"></div><span id="rcgo"></span>'});
  F.body.innerHTML='<div class="rcwrap"><div class="rcboard scrollp" id="rcb">'+pins.map((n,i)=>note(n,i,1)).join('')+'</div><div class="rcpanel scrollp" id="rcp"></div></div>';
  stage.appendChild(F.root);['#rcb','#rcp'].forEach(q=>GH.scroller(F.root.querySelector(q)));
  const P=F.root.querySelector('#rcp'),pr=F.root.querySelector('#prompt'),go=F.root.querySelector('#rcgo');
  let step=0;
  function done(){GH.setLegDone(id);const nx=GH.nextLeg();
   P.querySelector('.rcend').innerHTML='<div class="bdone rcdone" data-legdone="'+id+'"><span class="bigchk">\u2713</span>'+E(c.kicker)+' COMPLETED</div>';
   GH.instr(pr,c.kicker.split(' \u00b7 ')[0]+' COMPLETED.',false);
   const en=P.querySelector('.rcend');if(en&&en.scrollIntoView)en.scrollIntoView({block:'end'});go.innerHTML='<a class="b pri" href="#/deck'+(nx&&!nx.soon?'/'+nx.id:'')+'">MAIN DECK \u25b8</a>';GH.hook('recap',{leg:id,step,done:true,pins:pins.length})}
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
})();
