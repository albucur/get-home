/* MAIN DECK (M5): the home page. Tabs: LEGS (shown to the player as Legs; code calls them chapters), THE CODE, BLUEPRINTS, ORIGIN STORIES, LOST MEMORIES.
   Inside a chapter the deck shows only that chapter's laws, blueprints, stories and memories, with wide buttons to the full libraries.
   Routes: #/deck (last chapter), #/deck/<intro|hab|bench>, #/code, #/blueprints, #/stories, #/memories. Words live in data/deck.js. */
(function(){
 const E=GH.esc;
 const seen=()=>{try{return JSON.parse(localStorage.getItem('gh.seen'))||{}}catch(e){return {}}};
 GH.markSeen=k=>{const s=seen();s[k]=1;try{localStorage.setItem('gh.seen',JSON.stringify(s))}catch(e){}};
 GH.isSeen=k=>!!seen()[k];
 const TABS=[['deck','LEGS'],['code','THE CODE'],['blueprints','BLUEPRINTS'],['stories','ORIGIN STORIES'],['memories','LOST MEMORIES'],['risks','RISK CARDS']];
 GH.tabs=function(cur){return '<nav class="dtabs" role="tablist">'+TABS.map(t=>'<a class="dtab'+(t[0]===cur?' on':'')+'" role="tab" aria-selected="'+(t[0]===cur)+'" href="#/'+t[0]+'" data-tab="'+t[0]+'">'+t[1]+'</a>').join('')+'<span class="grow"></span><span class="dmission"><img src="assets/art/title/patch.png" alt="Nostos mission patch"><span>MISSION NOSTOS</span></span></nav>'};
 /* the drawers: a bottom row of wide library entry points. The fifth is AVI'S NOTES (M13, notes.js), named after the player. */
 GH.libButtons=function(){const st=PW_STORE.get(),laws=PW_SC.filter(c=>c.kind!=='draw'),bps=PW_SC.filter(c=>c.kind==='draw'),M=GH.memories();
  const n=(L)=>L.filter(c=>PW_SCX.unlocked(c,st)).length+' of '+L.length+' decrypted';
  const RK=GH.risks?GH.risks():[],rkOpen=RK.filter(r=>String(r.state||'OPEN').toUpperCase()==='OPEN').length;
  const D=[['code','THE CODE','Laws \u00b7 '+n(laws).replace(' decrypted','')],['blueprints','BLUEPRINTS',n(bps).replace(' decrypted','')],['stories','ORIGIN STORIES',Object.keys(GH_STORIES).length+' true stories'],['memories','LOST MEMORIES',M.filter(m=>m.rec).length+' of '+M.length+' recovered'],['notes',GH.NAME.toUpperCase()+'\u2019S NOTES',(GH.notesFiled?GH.notesFiled().length:0)+' filed'],['risks','RISK CARDS',rkOpen?rkOpen+' open \u00b7 '+RK.length+' logged':RK.length+' logged']];
  return '<div class="libbar" role="navigation" aria-label="Libraries">'+D.map(t=>'<a class="drawer" href="#/'+t[0]+'" data-drawer="'+t[0]+'"><span class="dh"></span><b>'+t[1]+'</b><small>'+E(t[2])+'</small></a>').join('')+'</div>'};
 const unlocked=c=>PW_SCX.unlocked(c,PW_STORE.get());
 /* progress (M9): a build is done when its laws are decrypted in play; the prologue when the intro hands off; a leg when all its builds are done
    and, if the leg has a recap (data/deck.js recap), when its recap checks are answered. Orange marks the next step: the first leg or build not done. */
 const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
 GH.buildDone=n=>!!(LS('gh.hab',{})['b'+n]||{}).decrypted; /* played through, not the vault's demo defaults */
 GH.legDone=c=>{if(typeof c==='string')c=GH_DECK.chapters.find(x=>x.id===c);if(!c||c.soon)return false;if(c.id==='intro')return !!LS('gh.introDone',0);
  return c.builds.every(GH.buildDone)&&(!c.recap||!!LS('gh.legs',{})[c.id])};
 GH.setLegDone=id=>{const L=LS('gh.legs',{});L[id]=1;try{localStorage.setItem('gh.legs',JSON.stringify(L))}catch(e){}};
 GH.nextLeg=()=>GH_DECK.chapters.find(c=>!GH.legDone(c));
 const chk='<span class="donechk"><i>✓</i>COMPLETED</span>';
 const storyBuild=s=>parseInt((s.build.match(/BUILD 0?(\d+)/)||[])[1]||0);
 /* memories: sources from the stories, Evening Stream videos, and the corrupted descent-log clues */
 GH.memories=function(){const out=[],M=window.GH_MEMORIES||{};
  Object.keys(GH_STORIES).forEach(k=>{const s=GH_STORIES[k],b=storyBuild(s),rec=GH.isSeen('story:'+k)||GH.buildDone(b);
   (s.sources||[]).forEach(src=>out.push({kind:'source',build:b,title:src.t,href:src.u,from:s.title,rec}))});
  (GH_HAB.builds||[]).forEach((B,bi)=>B.stages.forEach(S=>{if(S.kind==='watch')(S.videos||[]).forEach(v=>out.push({kind:'video',build:bi+1,title:v.title,href:v.href,from:v.site+' \u00b7 YouTube',rec:GH.isSeen('watch:'+(bi+1))||GH.buildDone(bi+1)}))}));
  (M.corrupted||[]).forEach(c=>out.push(Object.assign({kind:'corrupt',rec:false},c)));return out};
 function memRow(m){if(m.kind==='corrupt')return '<div class="mem corrupt"><span class="stamp amb">CORRUPTED</span><div><b>'+E(m.title)+'</b><small>'+E(m.note)+'</small><div class="scr2" aria-hidden="true">'+E(m.garble)+'</div></div></div>';
  if(!m.rec)return '<div class="mem locked dimcorrupt"><span class="stamp">CORRUPTED</span><div><b class="scr2" aria-hidden="true">'+E(PW_SCX.scramble((m.title||'').length*131+7,Math.min(26,Math.max(10,(m.title||'').length))))+'</b><small>'+(m.build?'Recovers when you reach build '+m.build+'\u2019s stories':'Not recovered yet')+'</small></div></div>';
  return '<a class="mem" href="'+E(m.href)+'" target="_blank" rel="noopener"><span class="stamp rec">RECOVERED</span><div><b>'+E(m.title)+'</b><small>'+(m.kind==='video'?'VIDEO \u00b7 ':'SOURCE \u00b7 ')+E(m.from)+'</small></div><span class="open">OPEN \u2197</span></a>'}
 function cardTile(c){const u=unlocked(c);return u?'<button class="mini" type="button" data-card="'+c.id+'"><span class="kind k-'+c.kind+'">'+(c.kind==='draw'?'BLUEPRINT':'LAW')+'</span><b>'+E(c.title)+'</b></button>':'<div class="mini locked"><span class="kind">ENCRYPTED</span><b>Finish build '+E(c.ch)+' to decrypt</b></div>'}
 function storyTile(k){const s=GH_STORIES[k];return '<a class="stile2" href="#/story/'+k+'"><img src="'+s.panels[0].img+'" alt=""><span><b>'+E(s.title)+'</b><small>'+E(s.era)+(GH.isSeen('story:'+k)?' \u00b7 READ':'')+'</small></span></a>'}
 function wire(root){root.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{const c=PW_SC.find(x=>x.id===b.dataset.card);if(c&&c.kind==='draw')location.hash='#/draw/'+c.draw;else GH.openCard(b.dataset.card)})}

 GH.screen('deck',{render(stage,args){
  const C=GH_DECK.chapters;let cur=args[0]||(function(){try{return localStorage.getItem('gh.chapter')}catch(e){return null}})()||'intro';if(cur!=='bench'&&!C.find(c=>c.id===cur))cur='intro';
  const F=GH.frame({id:'deck',kicker:'NOSTOS \u00b7 HOME',title:'MAIN DECK',home:false,bar:'<a class="b" href="#/title">\u25c2 TITLE</a><span class="mono">PICK A LEG OF THE MISSION. ITS LAWS, BLUEPRINTS AND STORIES SHOW HERE</span><div class="grow"></div>'});
  F.body.classList.add('deckbody');
  const nx=GH.nextLeg();
  const list='<div class="chlist">'+C.map(c=>{const dn=GH.legDone(c),isN=nx&&nx.id===c.id,ex=(isN?'<span class="nextchip">NEXT</span>':'')+(dn?chk:'');return c.soon?'<div class="chtile soon'+(isN?' next':'')+'"><span class="eyebrow">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b><small>'+E(c.sub)+'</small>'+ex+'</div>':
   '<a class="chtile'+(c.id===cur?' on':'')+(dn?' done':'')+(isN?' next':'')+'" href="#/deck/'+c.id+'" data-leg="'+c.id+'"><span class="eyebrow">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b><small>'+E(c.sub)+'</small>'+ex+'</a>'}).join('')+
   '<a class="chtile bench'+(cur==='bench'?' on':'')+'" href="#/deck/bench"><span class="eyebrow">TOOL BENCH</span><b>Every tool type</b><small>For testing: each screen and pop-up once</small></a></div>';
  let page='';
  if(cur==='bench')page=GH.benchHTML();
  else{const c=C.find(x=>x.id===cur),cards=PW_SC.filter(x=>c.builds.indexOf(x.ch)>=0),laws=cards.filter(x=>x.kind!=='draw'),bps=cards.filter(x=>x.kind==='draw');
   const stories=Object.keys(GH_STORIES).filter(k=>c.builds.indexOf(storyBuild(GH_STORIES[k]))>=0),mems=GH.memories().filter(m=>c.builds.indexOf(m.build)>=0||(m.kind==='corrupt'&&c.id==='intro'));
   page='<div class="chhead"><div><div class="eyebrow">'+E(c.kicker)+'</div><div class="h1">'+E(c.title)+'</div><p class="lead">'+E(c.blurb)+'</p></div><div class="chplay">'+(function(){const dn=p=>p.build?GH.buildDone(p.build):p.intro?GH.legDone('intro'):p.recap?GH.legDone(c):false;const items=c.play.concat(c.recap&&c.builds.every(GH.buildDone)?[{label:c.recap.label,href:'#/recap/'+c.id,recap:1}]:[]);const fi=items.findIndex(p=>!dn(p)&&!p.alt);
    return (GH.legDone(c)?'<div class="bdone" data-legdone="'+c.id+'"><span class="bigchk">\u2713</span>'+E(c.kicker)+' COMPLETED</div>':'')+items.map((p,j)=>'<a class="b'+(j===fi?' pri':'')+(dn(p)?' donebtn':'')+'" href="'+p.href+'" data-build="'+(p.build||'')+'">'+(dn(p)?'\u2713 ':'')+E(p.label)+(dn(p)?' \u00b7 COMPLETED':' \u25b8')+'</a>').join('')})()+'</div></div>'+
    (laws.length?'<div class="eyebrow sec">THE CODE \u00b7 THIS LEG</div><div class="minis">'+laws.map(cardTile).join('')+'</div>':'')+
    (bps.length?'<div class="eyebrow sec">BLUEPRINTS \u00b7 THIS LEG</div><div class="minis">'+bps.map(cardTile).join('')+'</div>':'')+
    (stories.length?'<div class="eyebrow sec">ORIGIN STORIES \u00b7 THIS LEG</div><div class="stiles2">'+stories.map(storyTile).join('')+'</div>':'')+
    (mems.length?'<div class="eyebrow sec">KAY\u2019S LOST MEMORIES \u00b7 THIS LEG</div><div class="mems">'+mems.map(memRow).join('')+'</div>':'')}
  F.body.innerHTML=GH.tabs('deck')+'<div class="deckrow">'+list+'<div class="chpage" id="chpage">'+page+'</div></div>'+GH.libButtons();
  stage.appendChild(F.root);GH.scroller(F.root.querySelector('#chpage'));wire(F.root);
  if(cur==='bench')GH.wireBench(F.root);
  GH.hook('deck',{chapter:cur,tabs:TABS.length,tiles:F.root.querySelectorAll('.chpage .mini,.chpage .stile2,.chpage .tile').length});
 }});

 /* library screens share the tab strip and scroll inside */
 function lib(id,title,inner,after){GH.screen(id,{render(stage){
  const F=GH.frame({id:id,kicker:'NOSTOS \u00b7 MAIN DECK',title:title,home:false,bar:'<a class="b" href="#/deck">\u25c2 LEGS</a><span class="mono" id="cnt"></span><div class="grow"></div>'});
  F.body.classList.add('deckbody');F.body.innerHTML=GH.tabs(id)+'<div class="libpage" id="lp">'+inner()+'</div>';stage.appendChild(F.root);GH.scroller(F.root.querySelector('#lp'));wire(F.root);if(after)after(F.root)}})}
 lib('blueprints','BLUEPRINTS VAULT',()=>{const L=PW_SC.filter(c=>c.kind==='draw');return '<p class="lead libintro">'+E(GH_DECK.intro.blueprints)+'</p><div class="minis big">'+L.map(c=>{const u=unlocked(c);return u?'<div class="bp"><b>'+E(c.title)+'</b><small>'+E(c.b)+'</small><div class="row"><a class="b pri" href="#/draw/'+c.draw+'">OPEN THE BLUEPRINT \u25b8</a><button class="b" type="button" data-cardonly="'+c.id+'">THE CARD</button></div></div>':'<div class="bp locked"><span class="kind">ENCRYPTED</span><b>Finish build '+E(c.ch)+' to decrypt</b></div>'}).join('')+'</div>'},
  r=>{r.querySelectorAll('[data-cardonly]').forEach(b=>b.onclick=()=>GH.openCard(b.dataset.cardonly));GH.hook('blueprints',{n:r.querySelectorAll('.bp').length})});
 lib('stories','ORIGIN STORIES',()=>{const by={};Object.keys(GH_STORIES).forEach(k=>{const b=GH_STORIES[k].build;(by[b]=by[b]||[]).push(k)});
  return '<p class="lead libintro">'+E(GH_DECK.intro.stories)+'</p>'+Object.keys(by).map(b=>'<div class="eyebrow sec">'+E(b)+'</div><div class="stiles2">'+by[b].map(storyTile).join('')+'</div>').join('')},r=>GH.hook('stories',{n:r.querySelectorAll('.stile2').length}));
 lib('memories','KAY\u2019S LOST MEMORIES',()=>{const M=GH.memories();return '<p class="lead libintro">'+E(GH_DECK.intro.memories)+'</p><div class="mems">'+M.map(memRow).join('')+'</div>'},
  r=>GH.hook('memories',{n:r.querySelectorAll('.mem').length,rec:r.querySelectorAll('.mem .stamp.rec').length,corrupt:r.querySelectorAll('.mem.corrupt').length}));
})();
