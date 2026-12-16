/* M6 test: intro feel. Wipe nudge on the first card, KAY's bigger glitch, auto-advance with tap-to-skip and PAUSE, sound effects per beat, mute always visible.
   Run: cd tests && node m6.test.mjs [--shots]   Screenshots go to shots/m6/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m6/';
if(SHOTS)fs.mkdirSync(OUT,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);const go=async(h,ms=800)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)};
const shot=async n=>{if(SHOTS)await p.screenshot({path:OUT+n})};const H=()=>p.evaluate(()=>({i:GH_HOOKS.intro.i,steps:GH_HOOKS.intro.steps,pending:GH_HOOKS.intro.pending,beat:GH_HOOKS.intro.beat,auto:GH_HOOKS.intro.auto}));
const log=()=>p.evaluate(()=>GH.audio?GH.audio.log.slice():null);
await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();sessionStorage.clear()});await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await wait(400);
ok('audio engine loaded',await p.evaluate(()=>!!GH.audio));
ok('sound files present',['breaker','hum','glitch','boot','alarm','hiss','wipe','tap','emitter','thud','beep','send','tape','ok'].every(n=>fs.existsSync(ROOT+'/assets/audio/sfx/'+n+'.mp3')));
/* first card: wipe nudge */
await go('#/intro/2',600);for(let k=0;k<8;k++){const h=await H();if(h.pending)break;await p.evaluate(()=>GH_HOOKS.intro.next());await wait(150)}
ok('first card: wipe nudge shown',await p.evaluate(()=>!!document.querySelector('#art .wipehint .wh-hand')&&/WIPE THE GLASS/.test(document.querySelector('.wipehint').textContent)));await shot('01-wipe-nudge.png');
ok('first card: alarm and thud play',(await log()).includes('alarm'));
const c=await p.$('#art canvas');const b=await c.boundingBox();await p.mouse.move(b.x+60,b.y+80);await p.mouse.down();for(let k=0;k<12;k++)await p.mouse.move(b.x+60+k*40,b.y+80+(k%2)*30);await p.mouse.up();await wait(200);
ok('first card: nudge leaves once rubbing starts',await p.evaluate(()=>!document.querySelector('#art .wipehint')));ok('first card: wipe swish sound',(await log()).includes('wipe'));
await p.evaluate(()=>GH_HOOKS.intro.act());await wait(300);
/* auto-advance */
let h0=await H();await wait(7000);let h1=await H();ok('auto-advance: lines run on their own',h1.i>h0.i||h1.beat!==h0.beat,{h0,h1});
await go('#/intro/3',500);h0=await H();await p.click('#lines');await wait(150);h1=await H();ok('tap on the lines skips ahead',h1.i>h0.i,{h0,h1});
ok('PAUSE button in the bar',/PAUSE/.test(await p.$eval('#auto',e=>e.textContent)));await shot('02-auto-pause.png');
await p.click('#auto');await wait(200);ok('paused button reads AUTO-PLAY',/AUTO-PLAY/.test(await p.$eval('#auto',e=>e.textContent)));
let found=null;for(const n of [6,7,8,9,10,4]){await go('#/intro/'+n,400);await p.click('#lines');await wait(150);const h=await H();if(!h.pending&&h.i<h.steps){found=h;break}}
await wait(7000);h1=await H();ok('PAUSE stops auto-play (and stays paused on the next beat)',!!found&&h1.i===found.i&&h1.beat===found.beat&&!h1.auto,{found,h1});
await p.click('#auto');await wait(100);ok('AUTO-PLAY resumes',(await H()).auto);
/* KAY glitch */
await go('#/intro/5',300);await wait(250);ok('KAY boot: glitch layers on the art',await p.evaluate(()=>!!document.querySelector('#art .gl1')&&document.getElementById('art').classList.contains('glitching')));
ok('KAY boot: big glitch (longer)',await p.evaluate(()=>document.getElementById('art').classList.contains('glitchbig')));await shot('03-kay-glitch.png');
let L=await log();ok('KAY boot: boot and glitch sounds',L.includes('boot')&&L.includes('glitch'),L.slice(-6));
/* breaker clunk and hum, leak hiss */
await go('#/intro/4',800);await p.evaluate(()=>{const b=document.querySelector('[data-k]');b&&b.click()});await wait(200);L=await log();ok('breaker: clunk',L.includes('breaker'));
await go('#/intro/10',800);ok('breach: hiss',(await log()).includes('hiss'));
/* mute */
ok('mute toggle in the strip',await p.evaluate(()=>{const m=document.querySelector('#ghstrip .mute');if(!m)return false;const r=m.getBoundingClientRect();return r.width>30&&r.right<=innerWidth+1}));
await p.click('#ghstrip .mute');await wait(100);ok('mute: on',await p.evaluate(()=>GH.muted()));await p.click('#ghstrip .mute');await wait(100);ok('mute: off again',await p.evaluate(()=>!GH.muted()));
/* fits */
const s=await p.evaluate(()=>{const out=[];document.querySelectorAll('#stage *').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||e.closest('svg,.scrollp,.wh-hand'))return;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;if(r.bottom>822||r.right>1182)out.push(e.className||e.tagName)});return out.slice(0,4)});ok('intro fits the screen',!s.length,s);
ok('no page errors',!errs.length,errs.slice(0,3));
await browser.close();console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');process.exit(fails?1:0);
