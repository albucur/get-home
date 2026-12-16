/* GET HOME v05 shared UI standards (M9, M11, M13).
   GH.dialog(o)  : the one pop-up standard. Big orange ✕ CLOSE top right, Escape closes, optional buttons (orange = the next step).
                   o = {id, kicker, title, html, kay, buttons:[{label, pri, onClick}], onClose, wide}. Returns {root, close()}.
   GH.picker(o)  : "Pick your tool / part". Items come from GH_PARTS for the current build (data/parts.js).
                   o = {title, ask, set:'<build key>', onPick(k) -> {ok:boolean, line:'KAY reply'}}. Wrong picks get KAY's reply and stay open.
   GH.toast(text): a passive note in the bottom bar (no orange, no pulse), gone after 3.5 s.
   Test hooks: GH_HOOKS.dialog = {id, open}, GH_HOOKS.picker = {open, items, pick(k)}. */
(function(){
 const E=GH.esc;
 let cur=null;
 GH.dialog=function(o){if(cur)cur.close(true);
  const d=document.createElement('div');d.id='gh-dlg';d.className='gh gh-dlg'+(o.wide?' wide':'');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',o.title||'Pop-up');d.dataset.id=o.id||'';
  d.innerHTML='<div class="dlg"><div class="dhd"><div><div class="eyebrow">'+E(o.kicker||'')+'</div><div class="dtt">'+E(o.title||'')+'</div></div><button class="btn xbig" type="button" data-x>\u2715 CLOSE</button></div>'+
   (o.kay?GH.kay(o.kay,'kay_smirk.jpg'):'')+'<div class="dbd">'+(o.html||'')+'</div>'+
   (o.buttons&&o.buttons.length?'<div class="row dft">'+o.buttons.map((b,i)=>'<button class="b'+(b.pri?' pri':'')+'" type="button" data-b="'+i+'">'+E(b.label)+'</button>').join('')+'</div>':'')+'</div>';
  document.body.appendChild(d);
  const close=(silent)=>{if(!d.parentNode)return;d.remove();document.removeEventListener('keydown',key);cur=null;GH.hook('dialog',{id:o.id,open:false});if(!silent&&o.onClose)o.onClose()};
  const key=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',key);
  d.querySelector('[data-x]').onclick=()=>close();d.addEventListener('click',e=>{if(e.target===d)close()});
  (o.buttons||[]).forEach((b,i)=>{d.querySelector('[data-b="'+i+'"]').onclick=()=>{if(b.keep){b.onClick&&b.onClick();return}close(true);b.onClick&&b.onClick()}});
  cur={root:d,close};GH.hook('dialog',{id:o.id,open:true,close:()=>close()});return cur};
 GH.closeDialog=()=>{if(cur)cur.close()};
 window.addEventListener('hashchange',()=>{if(cur)cur.close(true)});

 /* the tool and parts picker */
 GH.picker=function(o){const P=window.GH_PARTS,keys=(P.sets[o.set]||[]),said={};
  const tile=k=>{const it=P.items[k];return '<button class="pk-it" type="button" data-k="'+k+'">'+(it.img?'<img src="'+it.img+'" alt="">':'<span class="pk-ico" aria-hidden="true">'+E(it.icon||'?')+'</span>')+'<b>'+E(it.name)+'</b><small>'+E(it.qty||'')+'</small></button>'};
  const D=GH.dialog({id:'picker',kicker:'PICK YOUR TOOL OR PART',title:o.title||'What do you use?',wide:true,
   html:'<p class="lead pk-ask">'+E(o.ask||'')+'</p><div class="pk-grid">'+keys.map(tile).join('')+'</div><div id="pk-say"></div>',onClose:o.onClose});
  const pick=k=>{const r=o.onPick(k)||{};const b=D.root.querySelector('[data-k="'+k+'"]');
   D.root.querySelector('#pk-say').innerHTML=r.line?GH.kay(r.line,r.ok?'kay_smirk.jpg':'kay_neutral.jpg'):'';
   if(r.ok){b.classList.add('right');setTimeout(()=>D.close(true),r.delay==null?900:r.delay)}else{b.classList.add('wrong');b.disabled=true;said[k]=1}
   GH.hook('picker',{open:!r.ok,items:keys,pick,wrong:Object.keys(said)});return r};
  D.root.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>pick(b.dataset.k));
  GH.hook('picker',{open:true,items:keys,pick,wrong:[]});return D};

 /* units: the tap-to-explain pop-up (data/units.js), also opened from THE CODE's Units section */
 GH.unitPop=function(k){const U=(window.GH_UNITS||{u:{}}).u[k];if(!U)return;
  const D=GH.dialog({id:'unit',kicker:'THE CODE · UNITS',title:U.sym+' · '+U.name,
   html:'<div class="reads"><span>measures</span><b class="un">'+E(U.what)+'</b></div><p class="lead" style="margin-top:10px">'+E(U.def)+'</p><div class="ueq"></div><p class="lead" style="margin-top:6px;color:var(--gh-dim)">'+E(U.feel)+'</p>'});
  if(U.eq&&window.katex)katex.render(U.eq,D.root.querySelector('.ueq'),{displayMode:true,throwOnError:false});GH.hook('unit',{k,open:true});return D};
 GH.unitsSection=function(){const G=window.GH_UNITS;if(!G)return '';return '<div class="unitsec"><div class="eyebrow sec">UNITS · TAP ONE</div><div class="unitgrid">'+G.order.map(k=>{const U=G.u[k];return '<button type="button" class="utile" data-utile="'+k+'"><b>'+E(U.sym)+'</b><span>'+E(U.name)+'</span><small>'+E(U.what)+'</small></button>'}).join('')+'</div></div>'};
 /* passive toast in the bottom bar */
 GH.toast=function(text){const bar=document.querySelector('#stage .scr>.bar');if(!bar)return;let t=bar.querySelector('.ghtoast');
  if(!t){t=document.createElement('span');t.className='ghtoast mono';bar.appendChild(t)}t.textContent=text;t.classList.remove('gone');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.add('gone'),3500);GH.hook('toast',{text})};
})();
