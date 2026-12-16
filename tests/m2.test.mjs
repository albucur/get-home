/* M2 test: plays the whole intro end to end at 1180x820 (2x) the way a player would where it matters
   (real taps on the breakers, a real finger wipe on the visor, a real drag of the tape), checks every beat for scroll, spill, clipping, green, banned words and console errors.
   Run: cd tests && node m2.test.mjs [--shots]   (one screenshot per beat into shots/m2/) */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0='file://'+ROOT+'/index.html',SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m2/';
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);const hook=()=>p.evaluate(()=>{const h=GH_HOOKS.intro;return h?JSON.parse(JSON.stringify(h)):null});
async function layout(tag){const r=await p.evaluate(()=>{const out={doc:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],scrollers:[],spill:[],clip:[]};
  const vis=e=>{const cs=getComputedStyle(e);return cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0};
  [document.getElementById('stage'),document.getElementById('sc-tool')].filter(Boolean).forEach(root=>root.querySelectorAll('*').forEach(e=>{if(!vis(e)||e.closest('.katex,svg'))return;const cs=getComputedStyle(e),r=e.getBoundingClientRect();if(!r.width&&!r.height)return;
   if(/(auto|scroll)/.test(cs.overflowY+cs.overflowX)&&!e.classList.contains('scrollp')&&(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2))out.scrollers.push(e.id||e.className+'');
   if(!e.closest(".scrollp")&&(r.bottom>822||r.right>1182||r.top<-2||r.left<-2))out.spill.push((e.id||e.className)+':'+Math.round(r.bottom)+'/'+Math.round(r.right));
   if(cs.overflowY==='hidden'&&e.scrollHeight>e.clientHeight+3&&e.children.length&&!/\b(art|scr|holo-p|i-art|tile)\b/.test(e.className+'')&&e.id!=='stage')out.clip.push((e.id||e.className)+':'+(e.scrollHeight-e.clientHeight))}));
  ['scrollers','spill','clip'].forEach(k=>out[k]=out[k].slice(0,4));return out});
 ok(tag+': no scroll',r.doc[0]<=1180&&r.doc[1]<=820&&!r.scrollers.length,r.scrollers.length?r.scrollers:undefined);
 ok(tag+': fits the screen',!r.spill.length,r.spill.length?r.spill:undefined);ok(tag+': no clipped text',!r.clip.length,r.clip.length?r.clip:undefined)}
async function green(tag){const g=await p.evaluate(()=>{const bad=[];const rgb=s=>{const m=s&&s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);return m?[+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]:null};
  const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(!d)return[0,0,l];const s=d/(1-Math.abs(2*l-1));let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;return[h,s,l]};
  document.querySelectorAll('#stage *,#sc-tool *').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none')return;['color','backgroundColor','borderTopColor','fill','stroke'].forEach(k=>{const c=rgb(cs[k]);if(!c||c[3]<0.05)return;const [h,s,l]=hsl(c);if(h>=80&&h<=165&&s>0.25&&l>0.15&&l<0.92)bad.push(k+':'+cs[k])})});return bad.slice(0,4)});
 ok(tag+': no green',!g.length,g.length?g:undefined)}
const texts=[];
async function drag(sel,pts){const b=await (await p.$(sel)).boundingBox();await p.mouse.move(b.x+b.width*pts[0][0],b.y+b.height*pts[0][1]);await p.mouse.down();
 for(const [x,y] of pts.slice(1)){await p.mouse.move(b.x+b.width*x,b.y+b.height*y,{steps:6})}await p.mouse.up()}

await p.goto(URL0);await p.evaluate(()=>localStorage.clear());await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await wait(500);
/* beat 1: title, tap to start */
if(SHOTS)await p.screenshot({path:OUT+'beat01-title.png'});await layout('beat 1');
await p.click('.ttlcard h1');await wait(500);ok('beat 1: tap starts beat 2',(await hook()).beat===2);
const t0=Date.now();let lastBeat=2,guard=0,maxOver=0;const seen=new Set([1,2]);
async function closeBeat(b){const h=await hook();maxOver=Math.max(maxOver,h.overflow);ok('beat '+b+': lines fit',h.overflow<=1,{overflow:h.overflow});
 await layout('beat '+b);await green('beat '+b);texts.push(await p.evaluate(()=>document.body.innerText));
 if(SHOTS)await p.screenshot({path:OUT+'beat'+String(b).padStart(2,'0')+'-'+(await p.evaluate(()=>GH_INTRO.beats[GH_HOOKS.intro.beat-1].id))+'.png'})}
let stuck=0,lastKey="";
while(guard++<400){const h=await hook();{const key=h.beat+":"+h.i+":"+h.pending;stuck=key===lastKey?stuck+1:0;lastKey=key;if(stuck>3){ok("walk stuck at "+key,false);break}}
 if(h.beat!==lastBeat){seen.add(h.beat);lastBeat=h.beat}
 if(h.end||(h.beat===10&&h.done.includes('handoff')))break;
 if(h.pending){
  if(h.pending==='visor'){await drag('canvas.erase',[[.05,.1],[.95,.1],[.05,.3],[.95,.3],[.05,.5],[.95,.5],[.05,.7],[.95,.7],[.05,.9],[.95,.9]]);await wait(500);ok('beat 2: finger wipe clears the visor',(await hook()).done.includes('visor'))}
  else if(h.pending==='breaker'){
   await p.click('.brk[data-k="k1"]');await wait(150);ok('beat 4: wrong breaker turns the lights off, KAY stays dark',(await hook()).brk.k1==='off'&&(await hook()).pending==='breaker');
   await p.click('.brk[data-k="k1"]');await wait(100);
   await p.click('.brk[data-k="k2"]');await wait(150);const m=await hook();ok('beat 4: tripped breaker goes to OFF first, not solved yet',m.brk.k2==='off'&&m.pending==='breaker');
   await p.click('.brk[data-k="k2"]');await wait(300);const e=await hook();ok('beat 4: OFF then ON restores KAY',e.brk.k2==='on'&&e.done.includes('breaker'));
   ok('beat 4: KAY core lit',await p.evaluate(()=>!!document.querySelector('.bksv .br.live .load.kay')))}
  else if(h.pending==='tape'){const p0=h.pressure;await wait(1300);const p1=(await hook()).pressure;ok('beat 10: pressure starts at 88 and falls',p0<=88&&p1<p0,[p0,p1]);
   await drag('svg.tape',[[.01,.52],[.3,.53],[.6,.52],[.99,.52]]);await wait(300);const a=await hook();ok('beat 10: dragging the tape along the seam seals it',a.done.includes('tape'));
   const pa=a.pressure;await wait(1300);ok('beat 10: sealed, pressure holds',(await hook()).pressure===pa)}
  else if(h.pending==='holo'){await p.click('#kayb');await wait(400);ok('beat 9: KAY holo panel opens',!!(await p.$('#sc-tool svg.solsv')));await layout('beat 9 holo');
   if(SHOTS)await p.screenshot({path:OUT+'beat09b-holo.png'});const v0=await p.$eval('#sc-tool .val',e=>e.innerText);
   await drag('#sc-tool svg.solsv',[[.5,.06],[.85,.3],[.85,.7]]);ok('beat 9: holo dial drags',v0!==await p.$eval('#sc-tool .val',e=>e.innerText));await p.click('#sc-tool .xbig');await wait(400)}
  else if(h.pending==='setaside'){const r=await p.$('#aside');await r.evaluate(e=>{e.value=3;e.dispatchEvent(new Event('input'))});await wait(150);ok('beat 9: slider previews 3 panels on the materials bar',!!(await p.$('#ibars .bar1[data-bar="mat"] .pv')))}
  else if(h.pending==='gauge'){await p.click('#dial');await wait(200);ok('beat 5: dial reads 88 kPa',(await p.$eval('.i-readout',e=>e.textContent)).startsWith('88'))}
  else if(h.pending==='call'){await p.click('#msg');await p.click('#callb');await wait(200);ok('beat 8: light delay 11:24 there, 22:48 back',(await p.$eval('#arr',e=>e.textContent))==='11:24'&&(await p.$eval('#rep',e=>e.textContent))==='22:48')}
  else {await p.evaluate(()=>GH_HOOKS.intro.act())}
  await wait(250);continue}
 const nb=await p.$eval('#next',e=>e.textContent);
 if(h.i>=h.steps&&nb.includes('NEXT BEAT')){await closeBeat(h.beat)}
 await p.click('#next');await wait(h.i>=h.steps?500:120)}
await closeBeat(10);
ok('whole intro walked, beats 1-10',seen.size===10,[...seen]);ok('ends at the build 1 hand-off',(await hook()).done.includes('handoff')&&!!(await p.$('a[href="#/hab/1/1"]')));
const all=texts.join('\n');
ok('beat 5: Avram is fourteen and the Commander\u2019s son, the line right after the Martian joke',await p.evaluate(()=>{const S=GH_INTRO.beats[4].steps.map(x=>x.x||'');const j=S.findIndex(t=>t.includes('credit back'));return j>=0&&/fourteen/.test(S[j+1])&&/Commander/.test(S[j+1])}));
ok('beat 5: prime self-check catches 91 = 7 x 13',all.includes('91 is 7 times 13'));
ok('beat 6: ends with all four of you home',all.includes('Then we get all four of you home.'));
ok('no descent log in the intro',!/descent log|proceed with landing|wave-off/i.test(all));
ok('pressure is 88 everywhere in the intro',!/\b(97|98) kPa/.test(all)&&all.includes('88'));
const banned=/\b(lessons?|lectures?|modules?|class(es)?|homework)\b/i;ok('no banned words in the intro',!banned.test(all));
ok('no console errors',!errs.length,errs.slice(0,5));
ok('walk time (test speed, not play time)',true,Math.round((Date.now()-t0)/1000)+' s');
console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');await browser.close();process.exit(fails?1:0);
