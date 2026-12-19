/* M4 test: layout and readability. iPad landscape 1180x820 at 2x, plus 1180x740 (Safari with its toolbars showing).
   Checks: full-width stage (no side stripes), bigger fonts, 3x-ish inventory icons, big bars, big art, scrolling text panels with a MORE cue,
   no "Demo"/"Beat" words, Evening Stream, and the permanent control strip (MAIN DECK) on every screen and overlay.
   Run: cd tests && node m4.test.mjs [--shots]   Screenshots go to shots/m4/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m4/';
if(SHOTS)fs.mkdirSync(OUT,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
async function page(w,h){const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));p.errs=errs;
 await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);return p}
const go=async(p,h,ms=600)=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(ms)};
const shot=async(p,n)=>{if(SHOTS)await p.screenshot({path:OUT+n})};
/* the strip: MAIN DECK visible, on top (hit-testable), inside the viewport */
async function strip(p,tag){const r=await p.evaluate(()=>{const d=document.querySelector('#ghstrip .deckb');if(!d)return {ok:false};const b=d.getBoundingClientRect();const top=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);
  return {ok:b.width>40&&b.right<=innerWidth+1&&b.top>=0&&!!top&&!!top.closest('#ghstrip'),text:d.textContent}});
 ok(tag+': MAIN DECK visible on top',r.ok&&/MAIN DECK/.test(r.text||''),r)}
async function fills(p,tag,W,H){const r=await p.evaluate(()=>{const s=document.getElementById('stage').getBoundingClientRect();return {l:s.left,r:s.right,t:s.top,b:s.bottom,dw:document.documentElement.scrollWidth,dh:document.documentElement.scrollHeight}});
 ok(tag+': stage fills the width',r.l<=0.5&&r.r>=W-0.5,r);ok(tag+': page does not scroll',r.dw<=W&&r.dh<=H,r)}
async function spill(p,tag,W,H){const s=await p.evaluate(([W,H])=>{const out=[];document.querySelectorAll('#stage *').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||e.closest('svg,.katex,.scrollp'))return;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;if(r.bottom>H+2||r.right>W+2)out.push((e.id||e.className||e.tagName)+':'+Math.round(r.bottom)+'/'+Math.round(r.right))});return out.slice(0,4)},[W,H]);
 ok(tag+': nothing spills off screen',!s.length,s.length?s:undefined)}
const fsz=(p,sel)=>p.evaluate(sel=>{const e=document.querySelector(sel);return e?parseFloat(getComputedStyle(e).fontSize):0},sel);
const box=(p,sel)=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return null;return {w:e.offsetWidth,h:e.offsetHeight}},sel); /* layout px, before the stage scale */
const words=p=>p.evaluate(()=>document.body.innerText);

for(const [W,H,tag] of [[1180,820,'ipad'],[1180,740,'safari']]){
 const p=await page(W,H);
 /* title */
 await fills(p,tag+' title',W,H);await strip(p,tag+' title');ok(tag+' title: no Demo',!/demo/i.test(await words(p)));ok(tag+' title: Main Deck button',/MAIN DECK/.test(await words(p)));
 ok(tag+' title: version 0.10.5',await p.evaluate(()=>/BUILD 0\.10\.5/.test(document.querySelector('.ver').textContent)));
 if(tag==='ipad')await shot(p,'01-title.png');if(tag==='safari')await shot(p,'01b-title-safari-toolbar.png');
 /* intro beat 2: big art, scroller, header count */
 await go(p,'#/intro/2',900);await fills(p,tag+' intro2',W,H);await strip(p,tag+' intro2');
 const ia=await box(p,'#art');ok(tag+' intro2: art about half the width',ia&&ia.w>=630&&ia.h>=350,ia);
 const iw=await words(p);ok(tag+' intro2: no BEAT word, shows 2/10',!/\bBEAT\b/.test(iw)&&/2\/10/.test(iw));
 ok(tag+' intro2: lines panel scrolls inside',await p.evaluate(()=>!!document.querySelector('#lines.scrollp')&&!!document.querySelector('.scwrap .scdn')));
 if(tag==='ipad')await shot(p,'02-intro-card1.png');
 await p.evaluate(()=>GH_HOOKS.intro.act());await p.waitForTimeout(500);
 for(let k=0;k<6;k++){await p.evaluate(()=>GH_HOOKS.intro.next&&GH_HOOKS.intro.next());await p.waitForTimeout(120)}
 ok(tag+' intro2: dialogue font +2 (21px)',(await fsz(p,'#lines .ln'))>=20.5,await fsz(p,'#lines .ln'));
 await spill(p,tag+' intro2',W,H);
 /* intro beat 9: inventory icons */
 await go(p,'#/intro/9',900);const ic=await box(p,'.inv .it img');ok(tag+' inventory: icons >= 150 px (about 2x-3x the old 78 px)',ic&&ic.w>=150,ic);
 const bn=await fsz(p,'#ibars .bar1 .hd b');ok(tag+' inventory: bar numbers big',bn>=20,bn);await spill(p,tag+' inventory',W,H);await strip(p,tag+' inventory');
 if(tag==='ipad')await shot(p,'03-intro-inventory.png');
 /* build 2 stage 1: art + question on the left, dialogue full height on the right */
 await go(p,'#/hab/2/1',900);const ha=await box(p,'.h-left .h-art');ok(tag+' fan: art big on the left',ha&&ha.w>=500,ha);
 ok(tag+' fan: question under the art',await p.evaluate(()=>{const a=document.querySelector('.h-left .h-art'),q=document.querySelector('.h-left #qa');return !!(a&&q&&q.getBoundingClientRect().top>=a.getBoundingClientRect().bottom-1)}));
 ok(tag+' fan: dialogue panel full height',await p.evaluate(()=>{const w=document.querySelector('.h-right .scwrap');return w&&w.getBoundingClientRect().height>480}));
 await spill(p,tag+' fan',W,H);await strip(p,tag+' fan');if(tag==='ipad')await shot(p,'04-build-art-question.png');
 /* build 1 stage 6: trade with bars */
 await go(p,'#/hab/1/6',900);const hb=await fsz(p,'#hbars .bar1 .hd b');ok(tag+' trade: bar numbers big',hb>=20,hb);await spill(p,tag+' trade',W,H);if(tag==='ipad')await shot(p,'05-build-bars.png');
 /* kit pick-a-design */
 await go(p,'#/tradeoff',800);const ta=await box(p,'[data-screen=tradeoff] .art');ok(tag+' pick a design: art 640x480',ta&&ta.w===640&&ta.h===480,ta);await spill(p,tag+' pick a design',W,H);if(tag==='ipad')await shot(p,'06-pick-a-design.png');
 /* Evening Stream */
 await go(p,'#/hab/1/11',900);const ew=await words(p);ok(tag+' evening stream: renamed',/EVENING STREAM/i.test(ew)&&!/watch before tomorrow/i.test(ew));
 const ea=await box(p,'.h-left .h-art');ok(tag+' evening stream: art large',ea&&ea.h>=500,ea);await spill(p,tag+' evening',W,H);if(tag==='ipad')await shot(p,'07-evening-stream.png');
 /* overlays: card and pop-up keep MAIN DECK on top, and have the big CLOSE */
 await p.evaluate(()=>PW_SC_ORDER.forEach(n=>PW_STORE.done(n)));await go(p,'#/code',700);
 await p.evaluate(()=>GH_HOOKS.code.show(PW_SC.find(c=>c.kind!=='draw'&&PW_SCX.unlocked(c,PW_STORE.get())).id));await p.waitForTimeout(400);
 await strip(p,tag+' card overlay');ok(tag+' card overlay: big CLOSE visible',await p.evaluate(()=>{const x=document.getElementById('sc-x').getBoundingClientRect();const t=document.elementFromPoint(x.left+x.width/2,x.top+x.height/2);return x.height>=48&&t&&t.closest('#sc-x')}));
 if(tag==='ipad')await shot(p,'08-card-overlay.png');
 await p.click('#sc-x');await p.waitForTimeout(300);ok(tag+' card overlay: CLOSE closes',await p.evaluate(()=>!document.querySelector('#sc-detail.on')));
 await p.evaluate(()=>PW_SCX.mathTool('hoop'));await p.waitForTimeout(500);await strip(p,tag+' pop-up');
 ok(tag+' pop-up: big CLOSE',await p.evaluate(()=>{const x=document.querySelector('#sc-tool .xbig');if(!x)return false;const r=x.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.height>=48&&t&&!!t.closest('.xbig')}));
 if(tag==='ipad')await shot(p,'09-popup.png');
 await p.click('#sc-tool .xbig');await p.waitForTimeout(300);ok(tag+' pop-up: CLOSE closes',await p.evaluate(()=>!document.getElementById('sc-tool')));
 /* deck and story */
 await go(p,'#/deck',600);await strip(p,tag+' deck');ok(tag+' deck: no Demo',!/demo/i.test(await words(p)));await fills(p,tag+' deck',W,H);
 await go(p,'#/story/comet',700);await strip(p,tag+' story');await fills(p,tag+' story',W,H);
 ok(tag+' no page errors',!p.errs.length,p.errs.slice(0,3));
 await p.context().close();
}
await browser.close();
console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');process.exit(fails?1:0);
