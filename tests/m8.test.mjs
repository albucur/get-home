/* M8 test: text size standard, the instructions board (Go ring, orange pulse only when the player must act), on-art TAP, interlock prompt, no "Next Beat", back arrows.
   Run: cd tests && node m8.test.mjs [--shots]   Screenshots go to shots/m8/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m8/';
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
/* 1. text size: Stories is the standard (21 px); right-hand boxes match */
await go('#/story/comet');const st=await fsz('.ln');ok('story text is 22 px',st===22,st);
await go('#/hab/1/6',800);ok('trade-off: KAY box text matches the story size',await fsz('.kayline .t')===st);ok('trade-off option text at least 18 px',await fsz('.h-opts .opt p')>=18,await fsz('.h-opts .opt p'));
await go('#/hab/1/2',800);await p.evaluate(()=>PW_SCX.mathTool('hoop'));await wait(500);ok('hoop pop-up body text >= 19 px',await fsz('#sc-tool p.int')>=19,await fsz('#sc-tool p.int'));
ok('hoop pop-up: sigma keeps its lower case (no Σ shown)',await p.evaluate(()=>!/Σ/.test(document.querySelector('#sc-tool').innerText)),await p.evaluate(()=>document.querySelector('#sc-tool .cutline')&&document.querySelector('#sc-tool .cutline').innerText));
await shot('01-hoop-popup.png');await p.evaluate(()=>PW_SCX.closeTool());
await go('#/draw/gate',1200);ok('drawing card lead text 22 px',await fsz('.dc-left .lead')===22,await fsz('.dc-left .lead'));
/* 2. instructions board */
await go('#/hab/1/1',800);let I=await instr();ok('hab: action prompt is orange with the Go ring',I&&I.act&&I.icon&&/255, 122, 26/.test(I.color),I);await noScroll('hab 1/1');await shot('02-action-required.png');
await p.evaluate(()=>GH_HOOKS.hab.do.pick('seam'));await wait(300);I=await instr();ok('hab: after answering, no action flag',I&&!I.act,I);
await go('#/story/comet');I=await p.evaluate(()=>{const e=document.querySelector('#stage .bar .mono');return {t:e.textContent,c:e.classList.contains('act'),icon:!!document.querySelector('#stage .bar svg.gor')}});ok('story: swipe hint stays passive (no orange, no icon)',!I.c&&!I.icon&&/SWIPE/.test(I.t),I);await shot('03-passive-hint.png');
await p.emulateMedia({reducedMotion:'reduce'});await go('#/hab/1/3',700);ok('reduced motion: no pulse',await p.evaluate(()=>getComputedStyle(document.querySelector('.instr.act .ins-t')).animationName)==='none');await p.emulateMedia({reducedMotion:'no-preference'});
ok('normal motion: the prompt pulses',await p.evaluate(()=>getComputedStyle(document.querySelector('.instr.act .ins-t')).animationName)==='ghPulse');
/* 3. on-art TAP is orange and repeated in the bottom bar */
await go('#/intro/5',700);for(let k=0;k<40;k++){const h=await p.evaluate(()=>GH_HOOKS.intro);if(h.pending==='gauge')break;await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(80)}
ok('gauge: TAP button is orange',await p.evaluate(()=>/255, 122, 26/.test(getComputedStyle(document.querySelector('#dial')).color)));I=await instr();ok('gauge: the same instruction is in the bottom bar, flagged',I&&I.act&&/DIAL/.test(I.text),I);await shot('04-tap-on-art.png');
/* 4. interlock prompt */
await go('#/hab/1/4',800);await p.evaluate(()=>GH_HOOKS.hab.do.setOrder(['seal','pump','check','open','out']));await p.evaluate(()=>GH_HOOKS.hab.do.run());await wait(2200);I=await instr();ok('airlock: after the steps run, the board asks for AND or OR',I&&I.act&&/INTERLOCK/.test(I.text),I);await shot('05-interlock-prompt.png');
await p.evaluate(()=>GH_HOOKS.hab.do.lock('AND'));await wait(200);I=await instr();ok('airlock: after AND, no action flag',I&&!I.act,I);
/* 5. no "Next Beat" */
ok('no NEXT BEAT label in the intro engine',!fs.readFileSync(ROOT+'/chapters/intro/intro.js','utf8').includes('NEXT BEAT'));
await go('#/intro/6',600);for(let k=0;k<30;k++){const h=await p.evaluate(()=>GH_HOOKS.intro);if(h.i>=h.steps)break;await p.evaluate(()=>GH_HOOKS.intro.next());await wait(60)}ok('last line of a beat: button reads NEXT',/^NEXT/.test(await p.$eval('#next',e=>e.textContent))&&!/BEAT/.test(await p.$eval('#next',e=>e.textContent)));
/* 6. back arrows */
await go('#/hab/1/2',700);ok('strip: MAIN DECK has the back arrow when you are elsewhere',/^\u25c2 MAIN DECK/.test(await p.$eval('#ghstrip .deckb',e=>e.textContent.trim())));
await go('#/deck',600);ok('strip: MAIN DECK has no arrow on the deck itself',(await p.$eval('#ghstrip .deckb',e=>e.textContent.trim()))==='MAIN DECK');
await go('#/hab/1/4',600);await go('#/draw/gate',1000);ok('strip: back button uses the back arrow',/^\u25c2 BACK TO BUILD/.test(await p.$eval('#ghstrip .backb',e=>e.textContent.trim())));
await END();