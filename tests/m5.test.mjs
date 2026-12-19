/* M5 test: Main Deck and tabs, chapter filtering, libraries, the navigation trail (every Close/Back returns where you came from),
   Next on last screens, MAIN DECK on every screen and overlay, long lists scroll, player name variable (ELB-24).
   Run: cd tests && node m5.test.mjs [--shots]   Screenshots go to shots/m5/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m5/';
if(SHOTS)fs.mkdirSync(OUT,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);
const go=async(h,ms=600)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)};
const shot=async n=>{if(SHOTS)await p.screenshot({path:OUT+n})};
const where=()=>p.evaluate(()=>location.hash);
const backLabel=()=>p.evaluate(()=>{const b=document.querySelector('#ghstrip [data-act=back]');return b?b.textContent:''});
const back=async(ms=700)=>{await p.click('#ghstrip [data-act=back]');await wait(ms)};
async function deckOnTop(tag){const r=await p.evaluate(()=>{const d=document.querySelector('#ghstrip .deckb');if(!d)return false;const b=d.getBoundingClientRect();const t=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return b.width>40&&b.right<=innerWidth+1&&!!t&&!!t.closest('#ghstrip')&&/MAIN DECK/.test(d.textContent)});ok(tag+': MAIN DECK visible',r)}
async function spill(tag){const s=await p.evaluate(()=>{const out=[];document.querySelectorAll('#stage *').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||e.closest('svg,.katex,.scrollp'))return;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;if(r.bottom>822||r.right>1182)out.push((e.id||e.className||e.tagName)+':'+Math.round(r.bottom))});return out.slice(0,4)});ok(tag+': fits the screen',!s.length,s.length?s:undefined)}
await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await wait(500);

/* 1 Main Deck */
await go('#/deck');let d=await p.evaluate(()=>GH_HOOKS.deck);ok('deck: six tabs',d&&d.tabs===6&&(await p.$$('.dtab')).length===6);
const tabs=await p.$$eval('.dtab',a=>a.map(x=>x.textContent));ok('deck: tab names',JSON.stringify(tabs)===JSON.stringify(['LEGS','THE CODE','BLUEPRINTS','ORIGIN STORIES','LOST MEMORIES','RISK CARDS']),tabs);
ok('deck: no Demo anywhere',!/demo/i.test(await p.evaluate(()=>document.body.innerText)));await deckOnTop('deck');await spill('deck');
await go('#/deck/hab');d=await p.evaluate(()=>GH_HOOKS.deck);
const hab=await p.evaluate(()=>({mini:document.querySelectorAll('.chpage .mini').length,stories:[...document.querySelectorAll('.chpage .stile2')].map(a=>a.getAttribute('href')),lib:document.querySelectorAll('.libbar .drawer').length,builds:[...document.querySelectorAll('.chpage .mini.locked b')].map(b=>b.textContent)}));
ok('chapter hab: only its stories (5)',hab.stories.length===5,hab.stories);ok('chapter hab: laws and blueprints of builds 1-2 only',hab.mini>=8&&hab.builds.every(t=>/build (1|2) /.test(t)),hab);
ok('chapter hab: six wide library buttons',hab.lib===6);await spill('chapter hab');await shot('01-main-deck-hab.png');
await go('#/deck/intro');ok('chapter intro: no stories listed',await p.evaluate(()=>!document.querySelector('.chpage .stile2')));
/* 2 libraries */
await go('#/code',800);let c=await p.evaluate(()=>GH_HOOKS.code);ok('THE CODE: law cards only, one scrolling list',c&&c.pages===1&&c.shown===c.total&&await p.evaluate(()=>![...document.querySelectorAll('#cards .sc-card')].some(e=>e.classList.contains('k-draw'))),c);
ok('THE CODE: grid scrolls inside its panel (no pages)',await p.evaluate(()=>{const g=document.getElementById('cards');return g.classList.contains('scrollp')&&!document.getElementById('pn')}));await deckOnTop('code');await spill('code');await shot('02-the-code.png');
await go('#/blueprints');ok('BLUEPRINTS: lists the drawing cards',(await p.evaluate(()=>GH_HOOKS.blueprints.n))>=5);await spill('blueprints');
await go('#/stories');ok('ORIGIN STORIES: all five',(await p.evaluate(()=>GH_HOOKS.stories.n))===5);await spill('stories');
await p.evaluate(()=>localStorage.setItem('gh.v1','{"ch":{}}'));await go('#/deck');await go('#/memories');let m=await p.evaluate(()=>GH_HOOKS.memories);ok('LOST MEMORIES: entries, two corrupted, none recovered yet',m.n>=10&&m.corrupt===2&&m.rec===0,m);
await p.evaluate(()=>{PW_SC_ORDER.forEach(n=>PW_STORE.done(n));localStorage.setItem('gh.hab',JSON.stringify({b1:{decrypted:1},b2:{decrypted:1}}))});await go('#/deck');await go('#/memories');m=await p.evaluate(()=>GH_HOOKS.memories);ok('LOST MEMORIES: recovered after builds',m.rec>=10,m);
ok('LOST MEMORIES: stamps RECOVERED and CORRUPTED',await p.evaluate(()=>/RECOVERED/.test(document.body.innerText)&&/CORRUPTED/.test(document.body.innerText)));await spill('memories');await shot('03-lost-memories.png');
/* 3 trail: SEE IT WORK from the airlock */
await go('#/deck');await go('#/hab/1/4',800);await go('#/draw/gate',1500);ok('airlock SEE IT WORK: big BACK TO BUILD',/BACK TO BUILD/.test(await backLabel()),await backLabel());await deckOnTop('draw gate');await shot('04-drawing-back-to-build.png');
await back();ok('airlock SEE IT WORK: back returns to stage 4',(await where())==='#/hab/1/4');
/* drawing card from build 2 stage 9, and its card */
await go('#/hab/2/9',800);await p.click('#od');await wait(1500);ok('hysteresis drawing: BACK TO BUILD',/BACK TO BUILD/.test(await backLabel()));await back();ok('hysteresis drawing: returns to stage 9',(await where())==='#/hab/2/9');
await p.click('a[href="#/code/d_hyst"]');await wait(900);ok('THE CODE CARD from a build: card open',await p.evaluate(()=>!!document.querySelector('#sc-detail.on')));await deckOnTop('card overlay');
await p.click('#sc-x');await wait(300);ok('card CLOSE: card closes',await p.evaluate(()=>!document.querySelector('#sc-detail.on')));await back();ok('card from a build: back returns to stage 9',(await where())==='#/hab/2/9');
/* card -> SEE IT WORK -> back reopens the card */
await go('#/deck');await go('#/code',700);await p.evaluate(()=>GH_HOOKS.code.show('d_gate'));await wait(400);await p.click('#sc-body .seeit');await wait(1500);
ok('card SEE IT WORK: on the drawing',(await where())==='#/draw/gate');ok('card SEE IT WORK: BACK TO THE CODE',/BACK TO THE CODE/.test(await backLabel()),await backLabel());
await back(900);ok('card SEE IT WORK: back returns to THE CODE with the card open again',(await where())==='#/code'&&await p.evaluate(()=>!!document.querySelector('#sc-detail.on')&&document.getElementById('sc-body')._card.id==='d_gate'));await p.click('#sc-x');await wait(300);
/* pop-up inside a build */
await go('#/hab/2/2',800);await p.evaluate(()=>GH_HOOKS.hab.do.guess&&GH_HOOKS.hab.do.guess(30));await wait(300);
if(await p.$('#tool')){await p.click('#tool');await wait(500);await deckOnTop('build pop-up');ok('build pop-up: big CLOSE',!!(await p.$('#sc-tool .xbig')));await shot('05-popup-close.png');await p.click('#sc-tool .xbig');await wait(300);ok('build pop-up: CLOSE returns to the stage',(await where())==='#/hab/2/2'&&!(await p.$('#sc-tool')))}else ok('build pop-up: tool button',false);
/* story from a build: last panel offers BACK TO BUILD */
await go('#/hab/1/8',800);await go('#/story/comet',700);const st=await p.evaluate(()=>GH_HOOKS.story);await p.evaluate(n=>GH_HOOKS.story.go(n-1),st.N);await wait(300);
ok('story last panel: NEXT goes back to the build',/BACK TO BUILD/.test(await p.$eval('#fin',e=>e.textContent)),await p.$eval('#fin',e=>e.textContent));await shot('06-story-last-panel.png');
await p.click('#fin');await wait(700);ok('story last panel: returns to stage 8',(await where())==='#/hab/1/8');
await go('#/deck');await go('#/story/comet',700);await p.evaluate(n=>GH_HOOKS.story.go(n-1),st.N);await wait(300);ok('story from the deck: last panel offers NEXT STORY',/NEXT STORY/.test(await p.$eval('#fin',e=>e.textContent)));
/* last screens */
await go('#/hab/1/11',800);ok('build 1 last screen: NEXT is Road Mapping',/ROAD MAPPING/.test(await p.$eval('#next',e=>e.textContent)));
await go('#/hab/2/11',800);ok('build 2 last screen: NEXT is MAIN DECK',/MAIN DECK/.test(await p.$eval('#next',e=>e.textContent)));
await go('#/intro/10',800);for(let k=0;k<12;k++){await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(200)}
ok('intro last screen: START BUILD 1 and MAIN DECK',await p.evaluate(()=>!!document.querySelector('a[href="#/hab/1/1"]')&&/MAIN DECK/.test(document.querySelector('.i-hand').innerText)));
/* MAIN DECK on every screen */
for(const h of ['#/title','#/intro/1','#/intro/2','#/intro/4','#/intro/9','#/hab/1/1','#/hab/1/6','#/hab/2/5','#/deck','#/code','#/blueprints','#/stories','#/memories','#/story/apollo13','#/draw/beam','#/tradeoff','#/hint','#/kay','#/blocks','#/typed','#/calc']){await go(h,900);await deckOnTop('screen '+h)}
await go('#/intro/9',900);await p.click('#kayb');await wait(500);await deckOnTop('intro holo pop-up');await p.click('#sc-tool .xbig');await wait(300);
/* player name variable */
await p.evaluate(()=>localStorage.setItem('gh.name','Zed'));await p.goto(URL0+'#/intro/5');await p.reload();await wait(700);for(let k=0;k<20;k++){const b=await p.evaluate(()=>GH_HOOKS.intro.beat);if(b!==5)break;const left=await p.evaluate(()=>GH_HOOKS.intro.i<GH_HOOKS.intro.steps);if(!left)break;await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(80)}
const t5=await p.evaluate(()=>document.getElementById('lines').innerText);ok('player name: lines use the name variable',/Zed/.test(t5)&&!/Avi/.test(t5)&&/ZED/.test(t5),t5.slice(0,120));
await p.evaluate(()=>localStorage.removeItem('gh.name'));await p.goto(URL0+'#/intro/5');await p.reload();await wait(700);for(let k=0;k<20;k++){const b=await p.evaluate(()=>GH_HOOKS.intro.beat);if(b!==5)break;const left=await p.evaluate(()=>GH_HOOKS.intro.i<GH_HOOKS.intro.steps);if(!left)break;await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(80)}
ok('player name: default is Avi',/Avi/.test(await p.evaluate(()=>document.getElementById('lines').innerText)));
ok('no "chapter" shown to the player on the deck',await (async()=>{await go('#/deck/hab');return !/chapter/i.test(await p.evaluate(()=>document.body.innerText))})());
ok('no page errors',!errs.length,errs.slice(0,3));
await browser.close();
console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');process.exit(fails?1:0);
