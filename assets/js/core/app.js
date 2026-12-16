/* GET HOME app core: a stage that fills the whole screen (820 logical px tall, as wide as the screen allows), hash router,
   navigation trail (every Back/Close returns exactly where the player came from), screen frame, scrolling text panels, player name, test hooks.
   Plain JS, no build step. Screens register with GH.screen(id, {render(stage, args)}); content lives in /data. */
window.GH=(function(){
 const VERSION='BUILD 0.5.0 · M13';
 const screens={},hooks={};window.GH_HOOKS=hooks;
 const stage=()=>document.getElementById('stage');
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function el(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild}
 const loaded={};
 function load(src){return loaded[src]||(loaded[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=()=>res();s.onerror=()=>rej(new Error('could not load '+src));document.head.appendChild(s)}))}
 function loadAll(list){return list.reduce((p,s)=>p.then(()=>load(s)),Promise.resolve())}
 const ENGINES={jsx:['assets/vendor/diagrams/jsxgraphcore.js'],circuit:['assets/vendor/diagrams/elk.bundled.js','assets/vendor/diagrams/netlistsvg.bundle.js','assets/vendor/diagrams/skin.js'],logic:['assets/vendor/diagrams/logidrom.js']};
 function engine(name){return loadAll(ENGINES[name])}
 function hook(name,obj){hooks[name]=obj;return obj}
 function screen(id,def){screens[id]=def}
 /* ---------- player name: one variable. Data text writes {P}; the default is Avi (ELB-24) ---------- */
 const DEFAULT_NAME='Avi';
 function playerName(){try{return localStorage.getItem('gh.name')||DEFAULT_NAME}catch(e){return DEFAULT_NAME}}
 const NAME=playerName();
 const nm=s=>typeof s==='string'?s.split('{P}').join(NAME):s;
 function applyName(o,seen){if(!o||typeof o!=='object')return;seen=seen||new Set();if(seen.has(o))return;seen.add(o);
  for(const k of Object.keys(o)){const v=o[k];if(typeof v==='string'){if(v.indexOf('{P}')>=0)o[k]=nm(v)}else if(v&&typeof v==='object')applyName(v,seen)}}
 /* ---------- the instructions board (bottom bar #prompt): GH.instr(node, text, act). act=true: the player must do something (Go ring, orange, pulse);
   act=false: a passive hint (dim, no colour, no pulse). The same text also goes to GH_HOOKS.instr for tests. ---------- */
 const GORING='<svg class="gor" viewBox="0 0 48 48" aria-hidden="true"><circle class="ring" cx="24" cy="24" r="21" fill="none" stroke="#ff7a1a" stroke-width="2" opacity=".45"/><circle cx="24" cy="24" r="15" fill="#ff7a1a"/><path d="M20 15 L32 24 L20 33 Z" fill="#0b1424"/></svg>';
 function instr(node,text,act){if(!node)return;text=text||'';node.classList.add('instr');const a=!!(act&&text);node.classList.toggle('act',a);
  node.setAttribute('role','status');node.setAttribute('aria-live','polite');node.innerHTML=(a?GORING:'')+'<span class="ins-t">'+(a?'<span class="sr">ACTION REQUIRED: </span>':'')+esc(text)+'</span>';
  hooks.instr={text,act:a}}
 /* units in running text: a number followed by a unit becomes tap-to-explain (M10). Input is already-escaped HTML. */
 const UNITRE=/(\d[\d,.]*)(\s|&nbsp;| )?(MPa|kPa|Pa|ppm|kg|N|J|W|mm)(?![A-Za-z0-9₂])/g;
 function units(h){return String(h).replace(UNITRE,(m,n,sp,u)=>n+(sp||'')+'<button type="button" class="unit" data-unit="'+u+'" aria-label="'+u+': what is it?">'+u+'</button>')}
 /* KAY's line, cyan only for her */
 function kay(text,img){return '<div class="kayline"><img src="assets/art/kay/'+(img||'kay_neutral.jpg')+'" alt="KAY"><div class="t"><b>KAY</b>'+units(esc(nm(text)))+'</div></div>'}
 function line(b){const W={a:['av',NAME.toUpperCase()],k:['ky','KAY'],c:['cap',''],s:['sys','']}[b.t]||['cap',''];
  return '<p class="ln '+W[0]+'"'+(b.vid?' data-vid="'+esc(b.vid)+'"':'')+'>'+(W[1]?'<b class="who">'+(b.t==='k'?'<i></i>':'')+esc(W[1])+'</b>':'')+units(esc(nm(b.x)))+'</p>'}

 /* ---------- navigation trail (sessionStorage gh.trail) ----------
   Every route is remembered. Going somewhere new pushes it; steps inside one place (intro beats, build stages, library tabs) replace it;
   the Deck and the title start a fresh trail. GH.back() pops back exactly where the player came from, reopening a card that was open. */
 const TK='gh.trail';let navBack=false;
 function trail(){try{return JSON.parse(sessionStorage.getItem(TK))||[]}catch(e){return []}}
 function setTrail(t){try{sessionStorage.setItem(TK,JSON.stringify(t.slice(-40)))}catch(e){}}
 const LIBS={code:'THE CODE',blueprints:'BLUEPRINTS',stories:'ORIGIN STORIES',memories:'LOST MEMORIES',notes:'NOTES'};
 function fam(h){const id=(h||'').replace(/^#\/?/,'').split('/')[0]||'title';
  if(id==='title'||id==='deck')return 'home';if(LIBS[id])return 'lib';return id}
 const BACKLABEL={recap:'BACK TO RECAP',hab:'BACK TO BUILD',intro:'BACK TO INTRO',story:'BACK TO STORY',draw:'BACK TO BLUEPRINT',lib:'BACK TO LIBRARY',home:'BACK TO DECK'};
 function prevEntry(){const t=trail();return t.length>=2?t[t.length-2]:null}
 function backInfo(){const p=prevEntry();if(!p)return null;const f=fam(p.h);let label=BACKLABEL[f]||'BACK';
  if(f==='lib'){const id=p.h.replace(/^#\/?/,'').split('/')[0];label='BACK TO '+LIBS[id]}return {h:p.h,label}}
 function back(){const t=trail();if(t.length<2){location.hash='#/deck';return}t.pop();setTrail(t);navBack=true;const h=t[t.length-1].h;if(location.hash===h){navBack=false;route()}else location.hash=h}
 /* where a story/drawing was opened from, if that was a build (kept for older screens) */
 function ret(){const p=prevEntry();return p&&fam(p.h)==='hab'?p.h:null}
 /* linkNav: the change came from an in-app link or button (forward), so never read it as the browser's Back (v05 fix) */
 let linkNav=false;document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(a){linkNav=true;setTimeout(()=>{linkNav=false},400)}},true);
 function track(h){let t=trail();const f=fam(h);let reopened=null;const ln=linkNav;linkNav=false;
  if(navBack){navBack=false;if(!t.length||t[t.length-1].h!==h)t.push({h});reopened=t[t.length-1].card||null;if(reopened)delete t[t.length-1].card;setTrail(t);return reopened}
  if(f==='home')t=[{h}];
  else if(!ln&&t.length>=2&&t[t.length-2].h===h){t.pop();reopened=t[t.length-1].card||null;if(reopened)delete t[t.length-1].card}
  else if(t.length&&fam(t[t.length-1].h)===f&&f!=='home')t[t.length-1]={h};
  else t.push({h});
  setTrail(t);return reopened}
 /* the open card goes with the screen it was opened on, so Back reopens it */
 function rememberOverlay(){const dl=document.getElementById('sc-detail'),b=document.getElementById('sc-body');if(!dl||!dl.classList.contains('on')||!b||!b._card)return;
  const t=trail();if(t.length){t[t.length-1].card=b._card.id;setTrail(t)}}
 /* cards (laws and blueprints) open in one overlay everywhere, with one big CLOSE */
 function openCard(id){const c=(window.PW_SC||[]).find(x=>x.id===id);if(!c)return false;const b=document.getElementById('sc-body');PW_SCX.detail(c,b);document.getElementById('sc-detail').classList.add('on');return true}
 function closeCard(){const b=document.getElementById('sc-body');if(window.PW_SCX&&PW_SCX.unpeek(b))return;document.getElementById('sc-detail').classList.remove('on');if(window.PW_SCX)PW_SCX.closeTool()}

 /* ---------- sound toggle (the engine lives in audio.js; this keeps the state) ---------- */
 function muted(){try{return localStorage.getItem('gh.mute')==='1'}catch(e){return false}}
 const SPK='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path class="w1" d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2"/><path class="w2" d="M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/><path class="xx" d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2"/></svg>';
 function muteBtn(){return '<button class="b q mute'+(muted()?' off':'')+'" type="button" data-act="mute" aria-label="Sound on or off" aria-pressed="'+(muted()?'true':'false')+'">'+SPK+'</button>'}
 function setMuted(v){try{localStorage.setItem('gh.mute',v?'1':'0')}catch(e){}document.querySelectorAll('[data-act=mute]').forEach(b=>{b.classList.toggle('off',v);b.setAttribute('aria-pressed',v?'true':'false')});window.dispatchEvent(new CustomEvent('gh-mute',{detail:v}))}

 /* ---------- the standard screen: top bar (title, Back, Deck, sound), body, bottom bar with the version bottom right ---------- */
 function frame(o){
  const f=el('<div class="scr gh" data-screen="'+esc(o.id||'')+'">'+
   '<div class="top"><span class="gh-led gh-led--nominal"></span><div class="tblk"><div class="gh-stencil kick">'+esc(o.kicker||'NOSTOS HAB CONTROL')+'</div><div class="ttl">'+esc(o.title||'')+'</div></div><div class="grow"></div>'+
   (o.right||'')+(o.kayLinked===false?'':'<span class="kl"><span class="gh-led gh-led--cyan"></span><span class="mono" style="color:var(--gh-cyan)">KAY</span></span>')+'<span class="stripgap"></span></div>'+
   '<div class="body"></div><div class="bar">'+(o.bar||'')+'<span class="ver">'+VERSION+'</span></div></div>');
  return {root:f,body:f.querySelector('.body'),bar:f.querySelector('.bar')};
 }
 /* ---------- the permanent control strip, top right on every screen and above every overlay ----------
   Back to wherever you came from (when there is somewhere), MAIN DECK (always), sound. Room is left for more permanent controls. */
 function strip(){let s=document.getElementById('ghstrip');if(!s){s=el('<div id="ghstrip" class="gh" role="toolbar" aria-label="Always here"></div>');document.body.appendChild(s)}
  const bi=backInfo(),here=fam(location.hash),showBack=bi&&here!=='intro'&&here!=='hab'&&here!=='home'&&fam(bi.h)!==here&&fam(bi.h)!=='home';
  s.innerHTML=(showBack?'<button class="b navb backb" type="button" data-act="back">\u25c2 '+esc(bi.label)+'</button>':'')+
   (here==='home'&&/deck/.test(location.hash)?'<a class="b navb deckb here" href="#/deck" data-act="deck">MAIN DECK</a>':'<a class="b navb deckb" href="#/deck" data-act="deck">\u25c2 MAIN DECK</a>')+muteBtn();
  document.documentElement.style.setProperty('--stripw',Math.ceil(s.getBoundingClientRect().width/(+s.dataset.k||1))+'px')}
 /* a text panel that scrolls inside itself: fade and MORE cue at the bottom, arrow controls, sticks to the newest line */
 function scroller(node){if(!node)return ()=>{};if(node._scu)return node._scu;
  const wrap=document.createElement('div');wrap.className='scwrap';node.parentNode.insertBefore(wrap,node);wrap.appendChild(node);node.classList.add('scrollp');
  const ctl=el('<div class="scctl"><button class="scup" type="button" aria-label="Scroll up">\u25b2</button><button class="scdn" type="button" aria-label="More below">\u25bc MORE</button></div>');wrap.appendChild(ctl);
  const upd=()=>{const over=node.scrollHeight-node.clientHeight>2;wrap.classList.toggle('more',over&&node.scrollTop<node.scrollHeight-node.clientHeight-4);wrap.classList.toggle('up',over&&node.scrollTop>4)};
  ctl.querySelector('.scup').onclick=e=>{e.stopPropagation();node.scrollBy({top:-node.clientHeight*.7,behavior:'smooth'})};
  ctl.querySelector('.scdn').onclick=e=>{e.stopPropagation();node.scrollBy({top:node.clientHeight*.7,behavior:'smooth'})};
  node.addEventListener('scroll',upd,{passive:true});
  const toEnd=()=>{node.scrollTop=node.scrollHeight;upd()};
  node._scu={update:upd,toEnd};setTimeout(upd,50);return node._scu}
 let leave=null;
 function route(){
  const hash=location.hash||'#/title';
  const h=decodeURIComponent(hash.replace(/^#\/?/,''))||'title';const [id,...args]=h.split('/');
  const def=screens[id]||screens.title;
  rememberOverlay();
  const reopen=track(hash);
  try{if(leave)leave()}catch(e){console.error(e)}leave=null;
  document.querySelectorAll('#sc-tool,#sc-holo').forEach(x=>x.remove());const dl=document.getElementById('sc-detail');if(dl)dl.classList.remove('on');
  try{const f=fam(hash);if(f==='intro'||f==='hab')localStorage.setItem('gh.chapter',f==='intro'?'intro':'hab')}catch(e){}
  const s=stage();s.innerHTML='';document.body.dataset.screen=screens[id]?id:'title';
  const r=def.render(s,args)||{};leave=r.leave||null;
  strip();if(reopen)setTimeout(()=>openCard(reopen),60);
  window.dispatchEvent(new CustomEvent('gh-screen',{detail:id}));
 }
 /* the stage is 820 logical px tall and as wide as the screen: no black side stripes; scale keeps everything on one screen */
 function fit(){const s=stage(),k=Math.min(innerWidth/1180,innerHeight/820),W=Math.ceil(innerWidth/k),H=Math.ceil(innerHeight/k);
  s.style.width=W+'px';s.style.height=H+'px';s.style.transform='scale('+k+')';s.style.left='0px';s.style.top='0px';
  document.documentElement.style.setProperty('--sw',W+'px');document.documentElement.style.setProperty('--sh',H+'px');
  const st=document.getElementById('ghstrip');if(st){st.dataset.k=k;st.style.transform='scale('+k+')'}}
 /* swipe helper for touch screens; arrows stay as the main control */
 function swipe(node,onLeft,onRight){let x0=null,y0=0;node.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
  node.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){dx<0?onLeft():onRight()}})}
 function start(){
  ['GH_INTRO','GH_HAB','GH_STORIES','GH_TRADEOFF','GH_HINTS','GH_KAYKIT','GH_MEMORIES'].forEach(k=>applyName(window[k]));
  document.addEventListener('click',e=>{const u=e.target.closest&&e.target.closest('button.unit');if(u&&GH.unitPop){e.stopPropagation();e.preventDefault();GH.unitPop(u.dataset.unit)}},true);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
   if(a==='back'){e.preventDefault();back()}else if(a==='mute'){e.preventDefault();setMuted(!muted())}});
  const x=document.getElementById('sc-x');if(x){x.innerHTML='\u2715 CLOSE';x.classList.add('xbig');x.onclick=closeCard}
  const dl=document.getElementById('sc-detail');if(dl)dl.addEventListener('click',e=>{if(e.target===dl)closeCard()});
  strip();addEventListener('resize',fit);fit();addEventListener('hashchange',route);route()}
 return {units,instr,GORING,VERSION,NAME,DEFAULT_NAME,nm,ret,back,backInfo,trail,openCard,closeCard,strip,muted,setMuted,scroller,esc,el,load,engine,hook,screen,frame,kay,line,route,fit,swipe,start,screens};
})();

/* Math pop-ups: two columns (picture and live numbers left, words right) so nothing scrolls */
window.PW_TOOL_LAYOUT=function(d){const box=d.querySelector('.box');if(!box||box.classList.contains('two'))return;
 const A=document.createElement('div'),B=document.createElement('div');A.className='colA';B.className='colB';
 [...box.children].forEach(ch=>{if(ch.classList.contains('hd2'))return;const vis=!ch.classList.contains('eqd')&&(ch.tagName.toLowerCase()==='svg'||ch.querySelector&&ch.querySelector('svg')||ch.classList.contains('val')||ch.classList.contains('sl')||ch.classList.contains('props')||ch.classList.contains('cue'));(vis?A:B).appendChild(ch)});
 box.appendChild(A);box.appendChild(B);box.classList.add('two');
 const hd=box.querySelector('.hd2');if(hd&&!box.querySelector('.xbig')){const x=document.createElement('button');x.type='button';x.className='btn xbig';x.textContent='\u2715 CLOSE';x.onclick=()=>PW_SCX.closeTool();hd.appendChild(x)}
 box.querySelectorAll('button').forEach(b=>{if(!b.classList.contains('xbig')&&/^\s*CLOSE\s*$/i.test(b.textContent))b.style.display='none'});GH_EQLINES(box)};
/* formulas always sit on their own line: an inline formula with an equals sign inside running text becomes a block */
window.GH_EQLINES=function(root){if(!root)return;root.querySelectorAll('p .katex, li .katex').forEach(k=>{if(k.closest('.katex-display')||k.classList.contains('eqline'))return;if(/=|\u2248/.test(k.textContent))k.classList.add('eqline')})};
/* Card detail: two columns (law left, example and history right); drawing cards get a SEE IT WORK button */
window.PW_DETAIL_LAYOUT=function(box,c){const pnl=box.closest('.pnl');if(pnl)pnl.classList.add('two');const b=box.querySelector('.dbody');if(!b)return;
 const kids=[...b.children],i=kids.findIndex(k=>k.tagName==='H3');const A=document.createElement('div'),B=document.createElement('div');A.className='colA';B.className='colB';
 kids.forEach((k,j)=>(i<0||j<i?A:B).appendChild(k));b.appendChild(A);b.appendChild(B);
 if(c.draw){const a=document.createElement('a');a.className='b pri seeit';a.href='#/draw/'+c.draw;a.textContent='SEE IT WORK \u203a';A.appendChild(a)}GH_EQLINES(box)};
