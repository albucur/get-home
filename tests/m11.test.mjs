/* M11 test: the reusable tool and parts picker. First use: the tape at the tear (intro beat 10). Wrong picks get KAY's reason and stay open; the right pick moves on to the tape.
   Run: cd tests && node m11.test.mjs [--shots]   Screenshots go to shots/m11/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m11/';
if(SHOTS)fs.mkdirSync(OUT,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);const go=async(h,ms=700)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)};
const shot=async n=>{if(SHOTS)await p.screenshot({path:OUT+n})};
const noScroll=async tag=>{const r=await p.evaluate(()=>({dw:document.documentElement.scrollWidth,dh:document.documentElement.scrollHeight}));ok(tag+': page does not scroll',r.dw<=1180&&r.dh<=820,r)};
const instr=()=>p.evaluate(()=>{const e=document.querySelector('#stage .bar .instr');return e?{text:e.textContent,act:e.classList.contains('act'),icon:!!e.querySelector('svg.gor'),color:getComputedStyle(e).color}:null});
const fsz=sel=>p.evaluate(sel=>{const e=document.querySelector(sel);return e?parseFloat(getComputedStyle(e).fontSize):0},sel);
const reset=async()=>{await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await wait(300)};
const END=async()=>{ok('no page errors',!errs.length,errs.slice(0,3));await browser.close();console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');process.exit(fails?1:0)};

await reset();
ok('parts data: every item in every set exists, art files exist',await p.evaluate(()=>Object.values(GH_PARTS.sets).every(s=>s.every(k=>GH_PARTS.items[k])))&&Object.values(JSON.parse(JSON.stringify(await p.evaluate(()=>GH_PARTS.items)))).every(it=>!it.img||fs.existsSync(ROOT+'/'+it.img)));
await go('#/intro/10',800);let h;for(let k=0;k<30;k++){h=await p.evaluate(()=>GH_HOOKS.intro);if(h.pending==='pick')break;if(h.pending)await p.evaluate(()=>GH_HOOKS.intro.act());else await p.evaluate(()=>GH_HOOKS.intro.next());await wait(80)}
ok('beat 10: the picker comes before the tape',h.pending==='pick',h.pending);await wait(300);
ok('picker is open with the intro parts',await p.evaluate(()=>!!document.querySelector('#gh-dlg[data-id=picker]')&&document.querySelectorAll('.pk-it').length===GH_PARTS.sets.intro.length));
const ib=await p.evaluate(()=>{const e=document.querySelector('#stage .bar .instr');return {t:e.textContent,a:e.classList.contains('act')}});ok('bottom bar: the pick is an action',ib.a&&/PICK/.test(ib.t),ib);
await p.click('.pk-it[data-k=plate]');await wait(300);ok('wrong pick: KAY says why, picker stays open',await p.evaluate(()=>/hours/.test(document.querySelector('#pk-say').innerText)&&!!document.querySelector('#gh-dlg')));
ok('wrong pick is dimmed and disabled',await p.evaluate(()=>document.querySelector('.pk-it[data-k=plate]').disabled));await shot('01-picker-wrong.png');await noScroll('picker');
ok('picker CLOSE is the orange standard',await p.evaluate(()=>/255, 106, 26/.test(getComputedStyle(document.querySelector('#gh-dlg .xbig')).backgroundColor)));
await p.click('#gh-dlg .xbig');await wait(200);ok('closing the picker keeps the step waiting (no lockout)',(await p.evaluate(()=>GH_HOOKS.intro.pending))==='pick');
ok('a button re-opens the picker',!!(await p.$('#pkopen')));await p.click('#pkopen');await wait(300);
await p.click('.pk-it[data-k=sealant]');await wait(1300);h=await p.evaluate(()=>GH_HOOKS.intro);ok('right pick: the tape step starts',h.pending==='tape'&&h.done.includes('pick'),h);
ok('the picks show in the dialogue',await p.evaluate(()=>/Sealant tape\./.test(document.querySelector('#lines').innerText)&&/won|hours/.test(document.querySelector('#lines').innerText)));await shot('02-after-pick.png');
await p.evaluate(()=>GH_HOOKS.intro.act());await wait(400);ok('tape still seals after the pick',(await p.evaluate(()=>GH_HOOKS.intro)).done.includes('tape'));
await END();