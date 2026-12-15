/* GET HOME app core: fixed 1180x820 stage scaled to fit, hash router, screen frame, small helpers, test hooks.
   Plain JS, no build step. Screens register with GH.screen(id, {render(stage, args)}); content lives in /data. */
window.GH=(function(){
 const VERSION='BUILD 0.3.0 · M3';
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
 /* KAY's line, cyan only for her */
 function kay(text,img){return '<div class="kayline"><img src="assets/art/kay/'+(img||'kay_neutral.jpg')+'" alt="KAY"><div class="t"><b>KAY</b>'+esc(text)+'</div></div>'}
 function line(b){const W={a:['av','AVRAM'],k:['ky','KAY'],c:['cap',''],s:['sys','']}[b.t]||['cap',''];
  return '<p class="ln '+W[0]+'">'+(W[1]?'<b class="who">'+(b.t==='k'?'<i></i>':'')+W[1]+'</b>':'')+esc(b.x)+'</p>'}
 /* the standard screen: top bar, body, bottom bar with the version bottom right */
 function frame(o){
  const f=el('<div class="scr gh" data-screen="'+esc(o.id||'')+'">'+
   '<div class="top"><span class="gh-led gh-led--nominal"></span><div><div class="gh-stencil" style="font-size:12px;line-height:1">'+esc(o.kicker||'NOSTOS HAB CONTROL')+'</div><div class="ttl">'+esc(o.title||'')+'</div></div><div class="grow"></div>'+
   (o.right||'')+(o.kayLinked===false?'':'<span class="gh-led gh-led--cyan"></span><span class="mono" style="color:var(--gh-cyan)">KAY LINKED</span>')+
   (o.home===false?'':(ret()&&o.id!=='hab'?'<a class="b q" href="'+esc(ret())+'" data-act="ret" style="height:38px;padding:0 14px">\u25c2 BUILD</a>':'<a class="b q" href="#/deck" data-act="deck" style="height:38px;padding:0 14px">DECK</a>'))+'</div>'+
   '<div class="body"></div><div class="bar">'+(o.bar||'')+'<span class="ver">'+VERSION+'</span></div></div>');
  return {root:f,body:f.querySelector('.body'),bar:f.querySelector('.bar')};
 }
 let leave=null;
 /* return-to-build: a screen opened from a hab build (story, drawing, THE CODE) shows a BUILD button that goes back to it */
 function ret(){try{return sessionStorage.getItem('gh.ret')}catch(e){return null}}
 function route(){
  const h=decodeURIComponent(location.hash.replace(/^#\/?/,''))||'title';const [id,...args]=h.split('/');
  const def=screens[id]||screens.title;
  try{if(leave)leave()}catch(e){console.error(e)}leave=null;
  document.querySelectorAll('#sc-tool,#sc-holo').forEach(x=>x.remove());const dl=document.getElementById('sc-detail');if(dl)dl.classList.remove('on');
  try{if(id==='hab')sessionStorage.setItem('gh.ret',location.hash);else if(id==='deck'||id==='title'||id==='intro'||!screens[id])sessionStorage.removeItem('gh.ret')}catch(e){}
  const s=stage();s.innerHTML='';document.body.dataset.screen=screens[id]?id:'title';
  const r=def.render(s,args)||{};leave=r.leave||null;
  window.dispatchEvent(new CustomEvent('gh-screen',{detail:id}));
 }
 function fit(){const s=stage(),k=Math.min(innerWidth/1180,innerHeight/820);s.style.transform='scale('+k+')';s.style.left=((innerWidth-1180*k)/2)+'px';s.style.top=((innerHeight-820*k)/2)+'px'}
 /* swipe helper for touch screens; arrows stay as the main control */
 function swipe(node,onLeft,onRight){let x0=null,y0=0;node.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
  node.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){dx<0?onLeft():onRight()}})}
 function start(){addEventListener('resize',fit);fit();addEventListener('hashchange',route);route()}
 return {VERSION,ret,esc,el,load,engine,hook,screen,frame,kay,line,route,fit,swipe,start,screens};
})();

/* Math pop-ups: two columns (picture and live numbers left, words right) so nothing scrolls */
window.PW_TOOL_LAYOUT=function(d){const box=d.querySelector('.box');if(!box||box.classList.contains('two'))return;
 const A=document.createElement('div'),B=document.createElement('div');A.className='colA';B.className='colB';
 [...box.children].forEach(ch=>{if(ch.classList.contains('hd2'))return;const vis=!ch.classList.contains('eqd')&&(ch.tagName.toLowerCase()==='svg'||ch.querySelector&&ch.querySelector('svg')||ch.classList.contains('val')||ch.classList.contains('sl')||ch.classList.contains('props')||ch.classList.contains('cue'));(vis?A:B).appendChild(ch)});
 box.appendChild(A);box.appendChild(B);box.classList.add('two')};
/* Card detail: two columns (law left, example and history right); drawing cards get a SEE IT WORK button */
window.PW_DETAIL_LAYOUT=function(box,c){const pnl=box.closest('.pnl');if(pnl)pnl.classList.add('two');const b=box.querySelector('.dbody');if(!b)return;
 const kids=[...b.children],i=kids.findIndex(k=>k.tagName==='H3');const A=document.createElement('div'),B=document.createElement('div');A.className='colA';B.className='colB';
 kids.forEach((k,j)=>(i<0||j<i?A:B).appendChild(k));b.appendChild(A);b.appendChild(B);
 if(c.draw){const a=document.createElement('a');a.className='b pri seeit';a.href='#/draw/'+c.draw;a.textContent='SEE IT WORK \u203a';A.appendChild(a)}};
