/* M10 test: Units in THE CODE and tap-to-explain units in running text, formulas on their own line, sigma case, chart labels clear of the chart,
   hysteresis offered during the fan fix, Lost Memories recovered only as far as the player has reached.
   Run: cd tests && node m10.test.mjs [--shots]   Screenshots go to shots/m10/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m10/';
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
/* 12. Units */
await go('#/code',800);ok('THE CODE: a Units section',await p.evaluate(()=>!!document.querySelector('.unitsec')&&document.querySelectorAll('.utile').length>=8));
ok('THE CODE: a UNITS filter',await p.evaluate(()=>!![...document.querySelectorAll('#filters button')].find(b=>b.textContent==='UNITS')));
await p.evaluate(()=>[...document.querySelectorAll('#filters button')].find(b=>b.textContent==='UNITS').click());await wait(300);ok('UNITS filter shows only units',await p.evaluate(()=>document.querySelectorAll('#cards .sc-card').length===0&&document.querySelectorAll('.utile').length>=8));
await p.click('.utile[data-utile=MPa]');await wait(400);ok('MPa pop-up: name and definition',await p.evaluate(()=>{const t=document.querySelector('#gh-dlg').innerText;return /megapascal/.test(t)&&/1,000,000 pascals/.test(t)}));await shot('01-unit-mpa.png');await noScroll('unit pop-up');
await p.click('#gh-dlg .xbig');await wait(200);
await go('#/hab/1/5',800);await p.evaluate(()=>GH_HOOKS.hab.do.pick(276));await wait(300);
ok('running text: MPa is tap-to-explain',await p.evaluate(()=>!!document.querySelector('#hl button.unit[data-unit=MPa]')));
await p.click('#hl button.unit[data-unit=MPa]');await wait(300);ok('tapping MPa in a line opens its pop-up',await p.evaluate(()=>/megapascal/.test((document.querySelector('#gh-dlg')||{}).innerText||'')));await shot('02-inline-unit.png');await p.keyboard.press('Escape');
await go('#/intro/5',700);for(let k=0;k<40;k++){const h=await p.evaluate(()=>GH_HOOKS.intro);if(h.pending==='gauge')break;await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(60)}
await p.evaluate(()=>GH_HOOKS.intro.act());await wait(200);for(let k=0;k<4;k++){await p.evaluate(()=>GH_HOOKS.intro.next());await wait(60)}
const i0=await p.evaluate(()=>GH_HOOKS.intro.i);const u=await p.$('#lines button.unit');if(u){await u.click();await wait(300)}
ok('intro: tapping a unit opens it and does not skip the line',!u||(await p.evaluate(()=>!!document.querySelector('#gh-dlg[data-id=unit]'))&&(await p.evaluate(()=>GH_HOOKS.intro.i))===i0),{found:!!u});await p.keyboard.press('Escape');
/* 13. formulas on their own line */
await p.evaluate(()=>{localStorage.setItem('gh.v1',JSON.stringify({ch:{1:{built:true,subs:{1:true}}}}))});await go('#/code',600);await p.evaluate(()=>GH.openCard('hoop'));await wait(700);
const eq=await p.evaluate(()=>{const ks=[...document.querySelectorAll('#sc-detail p .katex')].filter(k=>/=/.test(k.textContent));return {n:ks.length,block:ks.every(k=>getComputedStyle(k).display==='block')}});
ok('law card: formulas with = sit on their own line',eq.block,eq);await shot('03-card-formula.png');await p.evaluate(()=>GH.closeCard());
/* 14. sigma */
await go('#/hab/1/2',700);await p.evaluate(()=>{const d=GH_HOOKS.hab.do;d.pick('around');d.cut('along')});await wait(200);ok('cut readout: no capital sigma, sigma carries h',await p.evaluate(()=>{const t=document.querySelector('#cr').innerText;return !/Σ/.test(t)&&/σh/.test(t.replace(/\s/g,''))}));
ok('cut readout: kPa keeps its case',await p.evaluate(()=>/88 kPa/.test(document.querySelector('#cr').innerText)));
/* 15. labels clear of the chart */
await go('#/hab/2/3',800);await p.evaluate(()=>GH_HOOKS.hab.do.run());await wait(300);
const lab=await p.evaluate(()=>{const g=document.querySelector('#gr');const L=[...g.querySelectorAll('text.glab')].map(t=>t.getBBox());const lines=[...g.querySelectorAll('line,polyline')].map(l=>l.getBBox());const minX=Math.min(...lines.map(b=>b.x));return {maxLabelRight:Math.max(...L.map(b=>b.x+b.width)),chartLeft:minX}});
ok('scrubber sim: labels end left of the chart',lab.maxLabelRight<=lab.chartLeft,lab);await shot('04-sim-labels.png');
/* 16. hysteresis offered in the fan fix */
await go('#/hab/2/5',800);await p.evaluate(()=>{const d=GH_HOOKS.hab.do;d.set('FAN_ON_AT',4600);d.set('FAN_OFF_AT',4000);d.run()});await wait(300);
ok('fan fix: the word hysteresis is in the pass line',await p.evaluate(()=>/hysteresis/.test(document.querySelector('#hl').innerText)));ok('fan fix: its card is offered right there',!!(await p.$('#hy')));await shot('05-hysteresis-offer.png');
await p.click('#hy');await wait(1200);ok('the card opens the hysteresis drawing',await p.evaluate(()=>location.hash)==='#/draw/hyst');
/* 17. Lost Memories */
await p.evaluate(()=>{localStorage.removeItem('gh.hab');localStorage.removeItem('gh.seen')});await go('#/memories',800);
const m0=await p.evaluate(()=>GH_HOOKS.memories);ok('fresh player: nothing recovered yet',m0.rec===0,m0);ok('fresh player: unreached memories show dimmed and corrupted',await p.evaluate(()=>document.querySelectorAll('.mem.dimcorrupt').length>0&&!document.querySelector('.mem.locked:not(.dimcorrupt)')));await shot('06-memories-fresh.png');
await p.evaluate(()=>{localStorage.setItem('gh.hab',JSON.stringify({b1:{decrypted:1}}))});await go('#/deck',300);await go('#/memories',700);
ok('after build 1: build 1 sources recovered, Apollo 13 (build 2) still corrupted',await p.evaluate(()=>{const M=GH.memories();const ap=M.filter(m=>/Apollo 13/.test(m.from||''));return M.some(m=>m.build===1&&m.rec)&&ap.length>0&&ap.every(m=>!m.rec)}));
await END();