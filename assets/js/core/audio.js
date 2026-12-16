/* GET HOME sound: effects and voice lines through one Web Audio graph, with the mute toggle (GH.muted / gh-mute event).
   iOS only allows sound after a tap, so the first tap anywhere unlocks it. On file:// (no fetch) it falls back to <audio> elements.
   GH.audio.sfx(name,{loop,vol}) plays assets/audio/sfx/<name>.mp3; GH.audio.voice(src) resolves {ok} when the clip ends (at once if muted or missing). */
(function(){
 const AC=window.AudioContext||window.webkitAudioContext;let ctx=null,master=null,unlocked=false;const bufs={},loops={};let cur=null;
 function init(){if(ctx||!AC)return;try{ctx=new AC();master=ctx.createGain();master.gain.value=GH.muted()?0:1;master.connect(ctx.destination)}catch(e){ctx=null}}
 function unlock(){init();if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});if(ctx&&!unlocked){try{const b=ctx.createBuffer(1,1,22050),s=ctx.createBufferSource();s.buffer=b;s.connect(master);s.start(0)}catch(e){}}unlocked=true}
 ['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
 const canFetch=location.protocol!=='file:';
 function load(src){if(!canFetch||!ctx)return Promise.reject(new Error('no fetch'));return bufs[src]||(bufs[src]=fetch(src).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(a=>new Promise((res,rej)=>ctx.decodeAudioData(a,res,rej))))}
 function playBuf(src,o){o=o||{};return load(src).then(b=>{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.loop=!!o.loop;g.gain.value=o.vol==null?1:o.vol;s.connect(g);g.connect(master);s.start(0);return {node:s,gain:g,done:new Promise(r=>{s.onended=()=>r()})}})}
 function playEl(src,o){o=o||{};const a=new Audio(src);a.loop=!!o.loop;a.volume=o.vol==null?1:Math.min(1,o.vol);const p=a.play();return (p&&p.then?p:Promise.resolve()).then(()=>({el:a,done:new Promise(r=>{a.onended=()=>r()})}))}
 function play(src,o){init();return (ctx&&canFetch?playBuf(src,o).catch(()=>playEl(src,o)):playEl(src,o))}
 function stopH(h){if(!h)return;try{h.node&&h.node.stop()}catch(e){}try{h.el&&(h.el.pause(),h.el.currentTime=0)}catch(e){}}
 const A={log:[],
  sfx(name,o){o=o||{};A.log.push(name);if(GH.muted())return Promise.resolve(null);const src='assets/audio/sfx/'+name+'.mp3';
   return play(src,o).then(h=>{if(o.loop){stopH(loops[name]);loops[name]=h}return h}).catch(()=>null)},
  stopLoop(name){stopH(loops[name]);delete loops[name]},
  stopLoops(){Object.keys(loops).forEach(A.stopLoop)},
  voice(src){A.stopVoice();A.log.push('voice:'+src);if(GH.muted()||!src)return Promise.resolve({ok:false,muted:GH.muted()});
   const tok={};cur=tok;const stopped=new Promise(r=>{tok.stop=()=>r({ok:false,stopped:true})});
       return Promise.race([stopped,play(src,{vol:1}).then(h=>{if(cur!==tok){stopH(h);return {ok:false}}tok.h=h;return h.done.then(()=>({ok:cur===tok}))})]).catch(()=>({ok:false}))},
  stopVoice(){if(cur){if(cur.h)stopH(cur.h);cur.stop&&cur.stop()}cur=null},
  get unlocked(){return unlocked},get state(){return ctx?ctx.state:'none'}};
 window.addEventListener('gh-mute',e=>{init();if(master)master.gain.value=e.detail?0:1;if(e.detail){A.stopVoice();A.stopLoops()}});
 window.addEventListener('hashchange',()=>{A.stopVoice();A.stopLoops()}); /* registered before the router, so it runs before the next screen starts its sounds */
 /* a soft click on buttons */
 document.addEventListener('click',e=>{if(e.target.closest('button,.b,.chipbtn,.dtab,.drawer,.mini,.stile2'))A.sfx('tap',{vol:.5})},true);
 /* muting stops the voice (its line then runs on reading time) and the loops; the master gain handles anything else */
 window.addEventListener('gh-mute',()=>{const m=GH.muted();if(master)master.gain.value=m?0:1;if(m){A.stopVoice();A.stopLoops()}});
 GH.audio=A;
})();
