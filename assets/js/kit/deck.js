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
 GH.medDone=()=>!!LS('gh.med',{}).done;
 GH.hfDone=()=>!!LS('gh.hf',{}).done;
 GH.khDone=()=>!!LS('gh.kh',{}).done;
 GH.hmDone=GH.hmDone||(()=>!!LS('gh.hm',{}).done);
 GH.buildDone=n=>n===16?!!LS('gh.b16',{}).done:(n===15?!!LS('gh.b15',{}).done:(n===14?!!LS('gh.b14',{}).done:(n===13?!!LS('gh.b13',{}).done:(n===12?!!LS('gh.b12',{}).done:(n===11?!!LS('gh.b11',{}).done:(n===10?!!LS('gh.b10',{}).done:(n===9?!!LS('gh.b9',{}).done:(n===3?!!LS('gh.b3',{}).done:(n===4?!!LS('gh.b4',{}).done:(n===5?!!LS('gh.b5',{}).done:(n===6?!!LS('gh.b6',{}).done:(n===7?!!LS('gh.b7',{}).done:(n===8?!!LS('gh.b8',{}).done:!!(LS('gh.hab',{})['b'+n]||{}).decrypted))))))))))))); /* played through, not the vault's demo defaults */
 GH.legDone=c=>{if(typeof c==='string')c=GH_DECK.chapters.find(x=>x.id===c);if(!c)return false;if(c.id==='fuel')return GH.buildDone(6)&&GH.buildDone(7)&&GH.buildDone(8)&&!!LS('gh.legs',{}).fuel; /* v13.5: Leg 3 closes with its recap */if(c.id==='ascent')return GH.buildDone(9)&&GH.buildDone(10)&&GH.buildDone(11)&&!!LS('gh.legs',{}).ascent; /* v16.1: Leg 4 closes with its recap (Build 11 completes Leg 4) */if(c.id==='launch')return GH.buildDone(12)&&GH.buildDone(13)&&GH.buildDone(14)&&GH.buildDone(15)&&GH.buildDone(16)&&!!LS('gh.legs',{}).launch; /* Build 16: Leg 5 closes with its recap (Build 16 completes Leg 5) */if(c.id==='power')return GH.buildDone(3)&&GH.buildDone(4)&&GH.medDone()&&GH.buildDone(5)&&GH.hmDone()&&!!LS('gh.legs',{}).power;if(c.soon)return false;if(c.id==='intro')return !!LS('gh.introDone',0);
  return c.builds.every(GH.buildDone)&&(!c.recap||!!LS('gh.legs',{})[c.id])};
 GH.setLegDone=id=>{const L=LS('gh.legs',{});L[id]=1;try{localStorage.setItem('gh.legs',JSON.stringify(L))}catch(e){}};
 GH.nextLeg=()=>GH_DECK.chapters.find(c=>!GH.legDone(c));
 const chk='<span class="donechk"><i>✓</i>COMPLETED</span>';
 const storyBuild=s=>parseInt((s.build.match(/BUILD 0?(\d+)/)||[])[1]||0);
 const storyUnlockLabel=s=>s.unlock==='med'?'Medical Interlude':s.unlock==='hf'?'Human Factors Interlude':s.unlock==='kh'?'KAY Hatch Interlude':(storyBuild(s)?'build '+storyBuild(s):'');
 const storyRec=(s,k,demo)=>{if(demo||GH.isSeen('story:'+k))return true;if(s.unlock==='med')return GH.medDone();if(s.unlock==='hf')return GH.hfDone();if(s.unlock==='kh')return GH.khDone();const b=storyBuild(s);return b?GH.buildDone(b):false};
 /* memories: sources from the stories, Evening Stream videos, and the corrupted descent-log clues */
 function memFlag(when){
  if(GH.demoOn&&GH.demoOn())return true;
  if(when==='kh')return GH.khDone();
  if(when==='hf')return GH.hfDone();
  if(when==='med')return GH.medDone();
  if(/^b\d+$/.test(when))return GH.buildDone(parseInt(when.slice(1),10));
  return false;
 }
 GH.memories=function(){const out=[],M=window.GH_MEMORIES||{};const demo=GH.demoOn&&GH.demoOn();
  Object.keys(GH_STORIES).forEach(k=>{const s=GH_STORIES[k],b=storyBuild(s),lbl=storyUnlockLabel(s),rec=storyRec(s,k,demo);
   (s.sources||[]).forEach(src=>out.push({kind:'source',build:b,unlockLabel:lbl,title:src.t,href:src.u,from:s.title,rec}))});
  (GH_HAB.builds||[]).forEach((B,bi)=>B.stages.forEach(S=>{if(S.kind==='watch')(S.videos||[]).forEach(v=>out.push({kind:'video',build:bi+1,title:v.title,href:v.href,from:v.site+' \u00b7 YouTube',rec:demo||GH.isSeen('watch:'+(bi+1))||GH.buildDone(bi+1)}))}));
  (window.GH_STREAMS||[]).forEach(S=>(S.videos||[]).forEach(v=>out.push({kind:'video',build:S.build,title:v.title,href:v.href,from:v.site+' \u00b7 YouTube',rec:demo||GH.isSeen('watch:'+S.build)||GH.buildDone(S.build)})));
  (M.corrupted||[]).forEach(c=>{
   let state='corrupt',note=c.note,garble=c.garble,text='';
   (c.stages||[]).forEach(st=>{if(memFlag(st.when)){state=st.state;note=st.note||note;if(st.excerpt)garble=st.excerpt;if(st.text)text=st.text;}});
   out.push({kind:'log',id:c.id,title:c.title,state,note,garble,text,rec:state==='recovered'});
  });return out};
 function memRow(m){
  if(m.kind==='log'){
   if(m.state==='recovered')return '<div class="mem logrec" data-log="'+E(m.id||'')+'"><span class="stamp rec">RECOVERED</span><div><b>'+E(m.title)+'</b><small>'+E(m.note)+'</small><div class="logtxt">'+E(m.text)+'</div></div></div>';
   if(m.state==='partial')return '<div class="mem partial" data-log="'+E(m.id||'')+'"><span class="stamp part">PARTIAL</span><div><b>'+E(m.title)+'</b><small>'+E(m.note)+'</small><div class="scr2">'+E(m.garble)+'</div></div></div>';
   return '<div class="mem corrupt" data-log="'+E(m.id||'')+'"><span class="stamp amb">CORRUPTED</span><div><b>'+E(m.title)+'</b><small>'+E(m.note)+'</small><div class="scr2" aria-hidden="true">'+E(m.garble)+'</div></div></div>';
  }
  if(!m.rec)return '<div class="mem locked dimcorrupt"><span class="stamp">CORRUPTED</span><div><b class="scr2" aria-hidden="true">'+E(PW_SCX.scramble((m.title||'').length*131+7,Math.min(26,Math.max(10,(m.title||'').length))))+'</b><small>'+(m.kind==='video'&&m.build?'Recovers when you finish build '+m.build:(m.unlockLabel?'Recovers when you reach '+E(m.unlockLabel)+'\u2019s stories':(m.build?'Recovers when you reach build '+m.build+'\u2019s stories':'Not recovered yet')))+'</small></div></div>';
  return '<a class="mem" href="'+E(m.href)+'" target="_blank" rel="noopener"><span class="stamp rec">RECOVERED</span><div><b>'+E(m.title)+'</b><small>'+(m.kind==='video'?'VIDEO \u00b7 ':'SOURCE \u00b7 ')+E(m.from)+'</small></div><span class="open">OPEN \u2197</span></a>'}
 function cardTile(c){const u=unlocked(c);return u?'<button class="mini" type="button" data-card="'+c.id+'"><span class="kind k-'+c.kind+'">'+(c.kind==='draw'?'BLUEPRINT':'LAW')+'</span><b>'+E(c.title)+'</b></button>':'<div class="mini locked"><span class="kind">ENCRYPTED</span><b>'+(c.ch==='hf'?'Finish Human Factors Interlude to decrypt':c.ch==='kh'?'Finish KAY Hatch Interlude to decrypt':c.ch==='med'?'Finish Medical Interlude to decrypt':c.ch==='B11'?'Finish build 11 to decrypt':'Finish build '+E(c.ch)+' to decrypt')+'</b></div>'}
 function storyTile(k){const s=GH_STORIES[k];return '<a class="stile2" href="#/story/'+k+'"><img src="'+s.panels[0].img+'" alt=""><span><b>'+E(s.title)+'</b><small>'+E(s.era)+(GH.isSeen('story:'+k)?' \u00b7 READ':'')+'</small></span></a>'}
 function wire(root){root.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{const c=PW_SC.find(x=>x.id===b.dataset.card);if(c&&c.kind==='draw')location.hash='#/draw/'+c.draw;else GH.openCard(b.dataset.card)})}

 /* v07.1 Stage 1: completion of Road Mapping and Yo's Interlude (stored in gh.rmyi), Demo Mode (gh.demo) */
 GH.rmDone=()=>{const r=LS('gh.rmyi',{}).rm||{};return !!(r.done||r.hb5)};
 GH.yiDone=()=>{const y=LS('gh.rmyi',{}).yi||{};return !!(y.done||(y.pokaStep||0)>=3)};
 GH.demoOn=()=>{try{return localStorage.getItem('gh.demo')==='1'}catch(e){return false}};
 GH.setDemo=on=>{try{if(on)localStorage.setItem('gh.demo','1');else localStorage.removeItem('gh.demo')}catch(e){}};
 GH.mapOpen=()=>GH.demoOn()||GH.rmDone();
 /* LEGS tab (v07.1): vertical Leg silos with each Leg's builds inside. Before Road Mapping is finished (Demo Mode off) only the Prologue,
    Build 1 and, once Build 1 is done, Road Mapping show, so the 5-Leg plan is not spoiled early. */
 function legsHTML(){
  const demo=GH.demoOn(),open=GH.mapOpen(),intro=GH.legDone('intro'),b1=GH.buildDone(1),b2=GH.buildDone(2),rm=GH.rmDone(),yi=GH.yiDone();
  const hab=GH_DECK.chapters.find(c=>c.id==='hab'),legDone=GH.legDone(hab);
  const items=[
   {k:'intro',kick:'PROLOGUE',title:'Wake, Alone',href:'#/intro/2',done:intro,show:true},
   {k:'b1',kick:'BUILD 1',title:'Hull Breach',href:'#/hab/1/1',build:1,done:b1,show:true},
   {k:'rm',kick:'MISSION PLAN',title:'Road Mapping',href:'#/rm/1',done:rm,show:b1||rm||demo},
   {k:'yi',kick:'INTERLUDE',title:'The Stowaway',href:'#/yi/1',done:yi,show:open},
   {k:'b2',kick:'BUILD 2',title:'Breathe',href:'#/hab/2/1',build:2,done:b2,show:open}
  ].filter(x=>x.show);
  const ni=items.findIndex(x=>!x.done);
  const row=x=>{const badge=x.done?'<span class="si-done">DONE</span>':(ni>=0&&items[ni]===x?'<span class="si-next">NEXT</span>':'');
   return '<a class="sitem'+(x.done?' done':'')+(ni>=0&&items[ni]===x?' next':'')+'" href="'+x.href+'" data-item="'+x.k+'"'+(x.build?' data-build="'+x.build+'"':'')+'>'+
   '<span class="si-chk" aria-hidden="true">'+(x.done?'\u2713':'')+'</span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(x.kick)+'</span>'+badge+'</span><span class="si-t">'+E(x.title)+'</span></span></a>'};
  const recapReady=b1&&b2;
  const recapShow=open&&(recapReady||demo);
  const recapNext=recapReady&&!legDone&&ni<0;
  const recap=recapShow?'<a class="b silo-recap'+(legDone?' donebtn':recapNext?' pri':'')+'" href="#/recap/hab" data-recap="hab">'+(legDone?'\u2713 ':'')+E(hab.recap.label)+(legDone?' \u00b7 COMPLETED':' \u25b8')+'</a>'
   :(open?'<span class="silo-recap wait">LEG 1 RECAP \u00b7 AFTER BUILD 2</span>':'');
  const leg1='<section class="silo'+(legDone?' done':'')+(ni>=0||recapNext?' next':'')+'" data-leg="hab"><header class="silo-hd"><span class="eyebrow">'+E(hab.kicker)+'</span><b>'+E(hab.title).replace(', ',',<br>')+'</b>'+
   (legDone?'<span class="bdone" data-legdone="hab"><span class="bigchk">\u2713</span>LEG 1 COMPLETED</span>':'')+'</header>'+
   '<div class="silo-items chplay">'+items.map(row).join('')+'</div>'+(recap?'<div class="silo-foot">'+recap+'</div>':'')+'</section>';
  if(!open){
   return '<div class="silos pre" id="silos"><div class="silo-side"><div class="eyebrow">MISSION NOSTOS</div><p class="side-t">One wall sealed. The road home is not mapped yet.</p>'+
    '<p class="side-n">Finish Build 1, then Road Mapping lays out the whole mission.</p></div>'+leg1+
    '<div class="silo-side note"><div class="lockmark" aria-hidden="true">\u25c8</div><p class="side-t">The full mission roadmap unlocks in Road Mapping.</p><p class="side-n">You will lay the whole road home out yourself.</p></div></div>';
  }
  const b3=GH.buildDone(3),b4=GH.buildDone(4),med=GH.medDone(),b5=GH.buildDone(5);
  const b3Open=demo||legDone||b2;
  const b4Open=demo||b3;
  const medOpen=demo||b4;
  const b5Open=demo||med;
  const hmOpen=demo||b5;
  /* v10.5: Leg 2 Recap (#/recap/power) closes Leg 2 once Build 3, Build 4, MED and Build 5 are done (Demo Mode shows it any time) */
  const hm=GH.hmDone();
  /* v10.8: Hermes Resupply Manifest (#/hm) sits after Build 5; the Leg 2 Recap opens only after Hermes (Demo Mode shows both any time) */
  const l2ready=b3&&b4&&med&&b5&&hm,l2done=GH.legDone('power'),l2show=l2ready||demo,l2recapNext=l2ready&&!l2done;
  const l2foot=l2show?'<a class="b silo-recap'+(l2done?' donebtn':l2recapNext?' pri':'')+'" href="#/recap/power" data-recap="power">'+(l2done?'\u2713 ':'')+'LEG 2 RECAP'+(l2done?' \u00b7 COMPLETED':' \u25b8')+'</a>'
   :'<span class="silo-recap wait">LEG 2 RECAP \u00b7 '+(b5?'AFTER HERMES MANIFEST':'AFTER BUILD 5')+'</span>';
  const others=GH_DECK.chapters.filter(c=>c.soon).map((c,i)=>{
   if(c.id==='power'){
    const isN3=legDone&&!b3,isN4=b3&&!b4,isNM=b4&&!med,isN5=med&&!b5,isNH=b5&&!hm,isN=isN3||isN4||isNM||isN5||isNH;
    const pItems=(c.items||[]).map(it=>{
     const mk=(done,open,isNext,href,itemId,buildAttr,kLbl)=>{
      if(open){
       const badge=done?'<span class="si-done">DONE</span>':(isNext?'<span class="si-next">NEXT</span>':'');
       return '<a class="sitem'+(done?' done':'')+(isNext?' next':'')+'" href="'+href+'" data-item="'+itemId+'"'+(buildAttr?' data-build="'+buildAttr+'"':'')+'>'+
        '<span class="si-chk" aria-hidden="true">'+(done?'\u2713':'')+'</span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(kLbl)+'</span>'+badge+'</span><span class="si-t">'+E(it.t)+'</span></span></a>';
      }
      return '<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(kLbl)+'</span></span><span class="si-t">'+E(it.t)+'</span></span></div>';
     };
     if(it.k==='BUILD 3')return mk(b3,b3Open,isN3,'#/b3/1','b3','3','BUILD 3');
     if(it.k==='BUILD 4')return mk(b4,b4Open,isN4,'#/b4/1','b4','4','BUILD 4');
     if(it.k==='MED'||it.t==='The Fever')return mk(med,medOpen,isNM,'#/med/1','med','','INTERLUDE');
     if(it.k==='BUILD 5')return mk(b5,b5Open,isN5,'#/b5/1','b5','5','BUILD 5');
     if(it.k==='HERMES')return mk(hm,hmOpen,isNH,'#/hm/1','hm','','HERMES');
     return '<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k||'')+'</span></span><span class="si-t">'+E(it.t||it.label)+'</span></span></div>';
    }).join('');
    return '<section class="silo'+(b3Open?'':' soon')+(l2done?' done':'')+(isN||l2recapNext?' next':'')+'" data-leg="'+c.id+'"><header class="silo-hd"><span class="eyebrow">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b>'+(l2done?'<span class="bdone" data-legdone="power"><span class="bigchk">\u2713</span>LEG 2 COMPLETED</span>':(isN||l2recapNext?'<span class="nextchip">NEXT</span>':''))+'</header>'+
     '<div class="silo-items chplay">'+pItems+'</div>'+
     '<div class="silo-foot">'+l2foot+'</div></section>';
   }
   if(c.id==='fuel'){
    const b6=GH.buildDone(6),b7=GH.buildDone(7),hf=GH.hfDone(),b8=GH.buildDone(8);
    const b6Open=l2done||demo,b7Open=b6||demo,hfOpen=b7||demo,b8Open=b7||demo;
    const isN6=b6Open&&!b6,isN7=b6&&!b7,isNHF=b7&&!hf,isN8=b7&&hf&&!b8,isNF=isN6||isN7||isNHF||isN8;
    const fItems=(c.items||[]).map(it=>{
     const mkF=(done,open,nxt,href,item,bld,k)=>{
      if(open){
       const badge=done?'<span class="si-done">DONE</span>':(nxt?'<span class="si-next">NEXT</span>':'');
       return '<a class="sitem'+(done?' done':'')+(nxt?' next':'')+'" href="'+href+'" data-item="'+item+'" data-build="'+bld+'"><span class="si-chk" aria-hidden="true">'+(done?'\u2713':'')+'</span><span class="si-lbl"><span class="si-top"><span class="si-k">'+k+'</span>'+badge+'</span><span class="si-t">'+E(it.t)+'</span></span></a>';
      }
      return '<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+k+'</span></span><span class="si-t">'+E(it.t)+'</span></span></div>';
     };
     if(it.k==='BUILD 6')return mkF(b6,b6Open,isN6,'#/b6/1','b6','6','BUILD 6');
     if(it.k==='BUILD 7')return mkF(b7,b7Open,isN7,'#/b7/1','b7','7','BUILD 7');
     if(it.t==='The Human Factor')return mkF(hf,hfOpen,isNHF,'#/hf/1','hf','','INTERLUDE');
     if(it.k==='BUILD 8')return mkF(b8,b8Open,isN8,'#/b8/1','b8','8','BUILD 8');
     return '<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k||'')+'</span></span><span class="si-t">'+E(it.t||it.label)+'</span></span></div>';
    }).join('');
    /* v13.5: Leg 3 Recap (#/recap/fuel) closes Leg 3 once Builds 6, 7 and 8 are done (Demo Mode shows it any time) */
    const l3ready=b6&&b7&&b8,l3done=GH.legDone('fuel'),l3show=l3ready||demo,l3recapNext=l3ready&&!l3done;
    const l3foot=l3show?'<a class="b silo-recap'+(l3done?' donebtn':l3recapNext?' pri':'')+'" href="#/recap/fuel" data-recap="fuel">'+(l3done?'\u2713 ':'')+'LEG 3 RECAP'+(l3done?' \u00b7 COMPLETED':' \u25b8')+'</a>'
     :'<span class="silo-recap wait">'+(b7?'LEG 3 RECAP \u00b7 AFTER BUILD 8':(b6?'BUILD 7 READY \u00b7 FUEL FACTORY':'LEG 3 \u00b7 IN PROGRESS'))+'</span>';
    return '<section class="silo'+(b6Open?'':' soon')+(l3done?' done':'')+(isNF||l3recapNext?' next':'')+'" data-leg="'+c.id+'"><header class="silo-hd"><span class="eyebrow">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b>'+(l3done?'<span class="bdone" data-legdone="fuel"><span class="bigchk">\u2713</span>LEG 3 COMPLETED</span>':(isNF||l3recapNext?'<span class="nextchip">NEXT</span>':''))+'</header>'+
     '<div class="silo-items chplay">'+fItems+'</div>'+
     '<div class="silo-foot">'+l3foot+'</div></section>';
     '<div class="silo-items chplay">'+fItems+'</div>'+
     '<div class="silo-foot"><span class="silo-recap wait">'+(b8?'LEG 3 BUILDS COMPLETE · LEG 4 NEXT':(b7?'BUILD 8 READY · CODE THE ROVER BRAIN':(b6?'BUILD 7 READY · FUEL FACTORY':'LEG 3 · IN PROGRESS')))+'</span></div></section>';
   }
   if(c.id==='ascent'){ /* v15.0: Leg 4 Build 9 unlocks after the Leg 3 Recap; Build 10 unlocks after Build 9 (both jumpable in Demo Mode). v16.0: Build 11 unlocks after Build 10 */
    const b9=GH.buildDone(9),b9Open=GH.legDone('fuel')||demo,isN9=b9Open&&!b9;
    const b10=GH.buildDone(10),b10Open=b9||demo,isN10=b10Open&&!b10&&!isN9;
    const kh=GH.khDone(),khOpen=b10||demo,isNKH=khOpen&&!kh&&!isN9&&!isN10;
    const b11=GH.buildDone(11),b11Open=b10||demo,isN11=b11Open&&!b11&&!isN9&&!isN10&&!isNKH; /* v16.0: Build 11 unlocks after Build 10 (jumpable in Demo Mode) */
    const item=(it,id,href,done,open,isN)=>{
     if(open){const badge=done?'<span class="si-done">DONE</span>':(isN?'<span class="si-next">NEXT</span>':'');
      return '<a class="sitem'+(done?' done':'')+(isN?' next':'')+'" href="'+href+'" data-item="'+id+'" data-build="'+id.slice(1)+'"><span class="si-chk" aria-hidden="true">'+(done?'\u2713':'')+'</span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k)+'</span>'+badge+'</span><span class="si-t">'+E(it.t)+'</span></span></a>';}
     return '<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k||'')+'</span></span><span class="si-t">'+E(it.t||it.label)+'</span></span></div>';
    };
    const aItems=(c.items||[]).map(it=>{
     if(it.k==='BUILD 9')return item(it,'b9','#/b9/1',b9,b9Open,isN9);
     if(it.k==='BUILD 10')return item(it,'b10','#/b10/1',b10,b10Open,isN10);
     if(it.t==='KAY, Open the Hatch')return item(it,'kh','#/kh/1',kh,khOpen,isNKH);
     if(it.k==='BUILD 11')return item(it,'b11','#/b11/1',b11,b11Open,isN11);
     return '<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k||'')+'</span></span><span class="si-t">'+E(it.t||it.label)+'</span></span></div>';
    }).join('');
    /* v16.1: Leg 4 Recap (#/recap/ascent) closes Leg 4 once Builds 9, 10 and 11 are done (Demo Mode shows it any time) */
    const l4ready=b9&&b10&&b11,l4done=GH.legDone('ascent'),l4show=l4ready||demo,l4recapNext=l4ready&&!l4done;
    const l4foot=l4show?'<a class="b silo-recap'+(l4done?' donebtn':l4recapNext?' pri':'')+'" href="#/recap/ascent" data-recap="ascent">'+(l4done?'\u2713 ':'')+'LEG 4 RECAP'+(l4done?' \u00b7 COMPLETED':' \u25b8')+'</a>'
     :'<span class="silo-recap wait">'+(b10?'BUILD 10 COMPLETE \u00b7 BUILD 11 NEXT':(b9?'BUILD 9 COMPLETE \u00b7 BUILD 10 NEXT':(b9Open?'BUILD 9 READY \u00b7 COLD STORAGE':'NOT BUILT YET')))+'</span>';
    const legN=isN9||isN10||isN11||l4recapNext;
    return '<section class="silo'+(b9Open?'':' soon')+(l4done?' done':'')+(legN?' next':'')+'" data-leg="'+c.id+'"><header class="silo-hd"><span class="eyebrow">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b>'+(l4done?'<span class="bdone" data-legdone="ascent"><span class="bigchk">\u2713</span>LEG 4 COMPLETED</span>':(legN?'<span class="nextchip">NEXT</span>':''))+'</header>'+
     '<div class="silo-items chplay">'+aItems+'</div>'+
     '<div class="silo-foot">'+l4foot+'</div></section>';
   }
   if(c.id==='launch'){ /* Build 12: Leg 5 Build 12 unlocks after the Leg 4 Recap (jumpable in Demo Mode); Builds 13 to 15 stay locked until built */
    const l4=GH.legDone('ascent');
    const b12=GH.buildDone(12),b12Open=l4||demo,isN12=b12Open&&!b12;
    const b13=GH.buildDone(13),b13Open=b12||demo,isN13=b13Open&&!b13&&!isN12;
    const b14=GH.buildDone(14),b14Open=b13||demo,isN14=b14Open&&!b14&&!isN13&&!isN12;
    const b15=GH.buildDone(15),b15Open=b14||demo,isN15=b15Open&&!b15&&!isN14&&!isN13&&!isN12;
    const b16=GH.buildDone(16),b16Open=b15||demo,isN16=b16Open&&!b16&&!isN15&&!isN14&&!isN13&&!isN12; /* Build 16 unlocks after Build 15 (jumpable in Demo Mode) */ /* Build 15 unlocks after Build 14 (jumpable in Demo Mode) */ /* Build 14 unlocks after Build 13 (jumpable in Demo Mode) */ /* Build 13 unlocks after Build 12 (jumpable in Demo Mode) */
    const item5=(it,id,href,done,open,isN)=>{
     if(open){const badge=done?'<span class="si-done">DONE</span>':(isN?'<span class="si-next">NEXT</span>':'');
      return '<a class="sitem'+(done?' done':'')+(isN?' next':'')+'" href="'+href+'" data-item="'+id+'" data-build="'+id.slice(1)+'"><span class="si-chk" aria-hidden="true">'+(done?'\u2713':'')+'</span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k)+'</span>'+badge+'</span><span class="si-t">'+E(it.t)+'</span></span></a>';}
     return '<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k||'')+'</span></span><span class="si-t">'+E(it.t||it.label)+'</span></span></div>';
    };
    const l5Items=(c.items||[]).map(it=>it.k==='BUILD 12'?item5(it,'b12','#/b12/1',b12,b12Open,isN12):it.k==='BUILD 13'?item5(it,'b13','#/b13/1',b13,b13Open,isN13):it.k==='BUILD 14'?item5(it,'b14','#/b14/1',b14,b14Open,isN14):it.k==='BUILD 15'?item5(it,'b15','#/b15/1',b15,b15Open,isN15):it.k==='BUILD 16'?item5(it,'b16','#/b16/1',b16,b16Open,isN16):'<div class="sitem locked"><span class="si-chk" aria-hidden="true"></span><span class="si-lbl"><span class="si-top"><span class="si-k">'+E(it.k||'')+'</span></span><span class="si-t">'+E(it.t||it.label)+'</span></span></div>').join('');
    const isN5=isN12||isN13||isN14||isN15||isN16;
    /* Build 16: Leg 5 Recap (#/recap/launch) closes Leg 5 once Builds 12 to 16 are done (Demo Mode shows it any time) */
    const l5ready=b12&&b13&&b14&&b15&&b16,l5done=GH.legDone('launch'),l5show=l5ready||demo,l5recapNext=l5ready&&!l5done;
    const l5foot=l5show?'<a class="b silo-recap'+(l5done?' donebtn':l5recapNext?' pri':'')+'" href="#/recap/launch" data-recap="launch">'+(l5done?'✓ ':'')+'LEG 5 RECAP'+(l5done?' · COMPLETED':' ▸')+'</a>'
     :'<span class="silo-recap wait">'+(b16?'BUILD 16 COMPLETE \u00b7 LEG 5 RECAP NEXT':(b15?'BUILD 15 COMPLETE \u00b7 BUILD 16 NEXT':(b14?'BUILD 14 COMPLETE \u00b7 BUILD 15 NEXT':(b13?'BUILD 13 COMPLETE \u00b7 BUILD 14 NEXT':(b12?'BUILD 12 COMPLETE \u00b7 BUILD 13 NEXT':(b12Open?'BUILD 12 READY \u00b7 EVERY GRAM COUNTS':'NOT BUILT YET'))))))+'</span>';
    return '<section class="silo'+(b12Open?'':' soon')+(l5done?' done':'')+(isN5||l5recapNext?' next':'')+'" data-leg="'+c.id+'"><header class="silo-hd"><span class="eyebrow">'+E(c.kicker)+'</span><b>'+E(c.title)+'</b>'+(l5done?'<span class="bdone" data-legdone="launch"><span class="bigchk">✓</span>LEG 5 COMPLETED</span>':(isN5||l5recapNext?'<span class="nextchip">NEXT</span>':''))+'</header>'+
     '<div class="silo-items chplay">'+l5Items+'</div>'+
     '<div class="silo-foot">'+l5foot+'</div></section>';
   }
   return '';}).join('');
  return '<div class="silos" id="silos">'+leg1+others+'</div>';
 }
 function benchHTML(){
  return '<div class="benchwrap"><aside class="benchside"><a class="b" href="#/deck">\u25c2 LEGS</a><div class="eyebrow">TOOL BENCH</div><b>Every tool type</b><small>For testing: each screen and pop-up once</small></aside><div class="chpage" id="chpage">'+GH.benchHTML()+'</div></div>';
 }

 GH.screen('deck',{render(stage,args){
  const cur=args[0]==='bench'?'bench':'';
  const F=GH.frame({id:'deck',kicker:'NOSTOS \u00b7 HOME',title:'MAIN DECK',home:false,bar:'<a class="b" href="#/title">\u25c2 TITLE</a><span class="mono">'+(cur==='bench'?'TOOL BENCH \u00b7 FOR TESTING':'PICK A BUILD ON THE LEGS ROADMAP')+'</span><div class="grow"></div><a class="b benchlink'+(cur==='bench'?' on':'')+'" href="#/deck/bench" data-bench="1">TOOL BENCH</a><span style="width:76px"></span>'});
  F.body.classList.add('deckbody');
  const page=cur==='bench'?benchHTML():legsHTML();
  F.body.innerHTML='<div class="deckrow legsrow">'+page+'</div>'+GH.libButtons(); /* v16.1 item 6: top menu removed (Gerry, 11:00 PM ET) */
  stage.appendChild(F.root);if(F.root.querySelector('#chpage'))GH.scroller(F.root.querySelector('#chpage'));wire(F.root);
  if(cur==='bench')GH.wireBench(F.root);
  GH.hook('deck',{chapter:cur||'legs',tabs:TABS.length,mapOpen:GH.mapOpen(),demo:GH.demoOn(),silos:F.root.querySelectorAll('.silo').length,tiles:F.root.querySelectorAll('.chpage .mini,.chpage .stile2,.chpage .tile').length});
 }});

 /* library screens share the tab strip and scroll inside */
 function lib(id,title,inner,after){GH.screen(id,{render(stage){
  const F=GH.frame({id:id,kicker:'NOSTOS \u00b7 MAIN DECK',title:title,home:false,bar:'<a class="b legsbtn" href="#/deck">\u25c2 LEGS</a><span class="mono" id="cnt"></span><div class="grow"></div>'});
  F.body.classList.add('deckbody');F.body.innerHTML='<div class="libpage" id="lp">'+inner()+'</div>'; /* v16.1 item 6: top menu removed */stage.appendChild(F.root);GH.scroller(F.root.querySelector('#lp'));wire(F.root);if(after)after(F.root)}})}
 lib('blueprints','BLUEPRINTS VAULT',()=>{const L=PW_SC.filter(c=>c.kind==='draw');return '<p class="lead libintro">'+E(GH_DECK.intro.blueprints)+'</p><div class="minis big">'+L.map(c=>{const u=unlocked(c);return u?'<div class="bp"><b>'+E(c.title)+'</b><small>'+E(c.b)+'</small><div class="row"><a class="b pri" href="#/draw/'+c.draw+'">OPEN THE BLUEPRINT \u25b8</a><button class="b" type="button" data-cardonly="'+c.id+'">THE CARD</button></div></div>':'<div class="bp locked"><span class="kind">ENCRYPTED</span><b>'+(c.ch==='hf'?'Finish Human Factors Interlude to decrypt':c.ch==='kh'?'Finish KAY Hatch Interlude to decrypt':c.ch==='med'?'Finish Medical Interlude to decrypt':c.ch==='B11'?'Finish build 11 to decrypt':'Finish build '+E(c.ch)+' to decrypt')+'</b></div>'}).join('')+'</div>'},
  r=>{r.querySelectorAll('[data-cardonly]').forEach(b=>b.onclick=()=>GH.openCard(b.dataset.cardonly));GH.hook('blueprints',{n:r.querySelectorAll('.bp').length})});
 lib('stories','ORIGIN STORIES',()=>{const by={};Object.keys(GH_STORIES).forEach(k=>{const b=GH_STORIES[k].build;(by[b]=by[b]||[]).push(k)});
  return '<p class="lead libintro">'+E(GH_DECK.intro.stories)+'</p>'+Object.keys(by).map(b=>'<div class="eyebrow sec">'+E(b)+'</div><div class="stiles2">'+by[b].map(storyTile).join('')+'</div>').join('')},r=>GH.hook('stories',{n:r.querySelectorAll('.stile2').length}));
 lib('memories','KAY\u2019S LOST MEMORIES',()=>{const M=GH.memories();return '<p class="lead libintro">'+E(GH_DECK.intro.memories)+'</p><div class="mems">'+M.map(memRow).join('')+'</div>'},
  r=>GH.hook('memories',{n:r.querySelectorAll('.mem').length,rec:r.querySelectorAll('.mem .stamp.rec').length,corrupt:r.querySelectorAll('.mem.corrupt').length}));
 /* v16.1 item 6: silo headers share one height, so every silo's first build row starts on the same line (logical px, offsetHeight) */
 (function(){let q=false;function align(){q=false;const silos=document.querySelectorAll('#silos:not(.pre) > .silo');if(silos.length<2)return;
   const hds=[...silos].map(s=>s.querySelector('.silo-hd')).filter(Boolean);hds.forEach(h=>{h.style.minHeight=''});
   const m=Math.max(...hds.map(h=>h.offsetHeight));hds.forEach(h=>{h.style.minHeight=m+'px'})}
  const sched=()=>{if(!q){q=true;requestAnimationFrame(align)}};
  new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener('resize',sched);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(sched)})();
})();
