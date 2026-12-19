/* M20 test: Get Home Leg 2 Recap (BUILD 0.13.5 · v13.5)
   Covers the Main Deck Leg 2 silo button LEG 2 RECAP, #/recap/power (pinned Leg 2 notes, Avi's recap, two scrambled quick checks),
   Demo Mode SHOW ANSWER, Leg 2 COMPLETED, the Leg 3 NEXT hand-off, and the notes board recap link.
   Run: cd tests && node m20_leg2recap.spec.js */
const { chromium } = require("playwright-core");
const path = require("node:path");
const fs = require("node:fs");

const ROOT = path.resolve(__dirname, "..");
const URL0 = "file://" + ROOT + "/index.html";
const OUT = path.join(ROOT, "shots", "m20");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
const browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", e => errs.push("PAGEERROR " + e.message));
p.on("console", m => { if (m.type() === "error") errs.push("console " + m.text()); });
const R = []; let fails = 0;
const ok = (name, cond, info) => { R.push((cond ? "PASS " : "FAIL ") + name + (info !== undefined ? "  " + (typeof info === "string" ? info : JSON.stringify(info)) : "")); if (!cond) fails++; };
const wait = ms => p.waitForTimeout(ms);
const go = async (h, ms = 700) => { await p.evaluate(h => { location.hash = h; }, h); await wait(ms); };
const shot = n => p.screenshot({ path: path.join(OUT, n) });
async function layout(tag) {
  const r = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
  ok("layout[" + tag + "] 1180x820 zero page scroll", r.w <= 1181 && r.h <= 821, r);
}
const deckState = () => p.evaluate(() => {
  const s = document.querySelector('.silo[data-leg=power]');
  const a = s && s.querySelector('[data-recap=power]');
  const foot = s && s.querySelector('.silo-foot');
  const l3 = document.querySelector('.silo[data-leg=fuel]');
  return { btn: a ? a.textContent.trim() : null, pri: a ? a.classList.contains('pri') : false, foot: foot ? foot.textContent.trim() : null,
    l2done: !!(s && s.querySelector('[data-legdone=power]')), l3next: !!(l3 && l3.classList.contains('next')), l2next: !!(s && s.classList.contains('next')),
    legDone: GH.legDone('power') };
});
const leg1 = () => p.evaluate(() => { localStorage.setItem('gh.introDone', '1'); localStorage.setItem('gh.rmyi', JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } })); localStorage.setItem('gh.hab', JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } })); localStorage.setItem('gh.legs', JSON.stringify({ hab: 1 })); });

await p.goto(URL0 + "#/deck"); await wait(900);
ok("version is BUILD 0.13.5 · v13.5", await p.evaluate(() => GH.VERSION === "BUILD 0.13.5 · v13.5"));

/* data checks */
const D = await p.evaluate(() => { const c = GH_DECK.chapters.find(x => x.id === 'power'); return c.recap; });
ok("Leg 2 recap data exists with label LEG 2 RECAP", D && D.label === "LEG 2 RECAP");
ok("Leg 2 recap has two quick checks", D && D.checks.length === 2);
ok("correct answer is never in position 1", D.checks.every(q => q.a !== 0), D.checks.map(q => q.a));
const txt = JSON.stringify(D) + fs.readFileSync(path.join(ROOT, 'data/deck.js'), 'utf8');
ok("no 'Yohan' in recap/deck words (Yo only)", !/Yohan/.test(txt));
ok("no banned words in Leg 2 recap", !/\b(lesson|lecture|module|class|homework)\b/i.test(JSON.stringify(D)));

/* locked before Build 5 */
await leg1();
await p.evaluate(() => { localStorage.setItem('gh.b3', JSON.stringify({ done: 1 })); localStorage.setItem('gh.b4', JSON.stringify({ done: 1 })); localStorage.setItem('gh.med', JSON.stringify({ done: 1 })); });
await p.reload(); await wait(1000);
let d = await deckState();
ok("before Build 5: no LEG 2 RECAP button, footer says AFTER BUILD 5", d.btn === null && /AFTER BUILD 5/.test(d.foot || ''), d);
await go('#/recap/power', 900);
ok("direct #/recap/power before Build 5 is locked", await p.evaluate(() => /Finish every build/.test(document.querySelector('#rcp').innerText) && !document.querySelector('.rcopt')));

/* Demo Mode shows the recap any time */
await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await go('#/deck', 300); await p.reload(); await wait(1000);
d = await deckState();
ok("Demo Mode: LEG 2 RECAP button is jumpable before Build 5", d.btn && /LEG 2 RECAP/.test(d.btn), d);
await p.evaluate(() => localStorage.removeItem('gh.demo'));

/* Build 5 done: v10.8 puts the Hermes Resupply Manifest (#/hm) before the recap, so the recap still waits */
await p.evaluate(() => { localStorage.setItem('gh.b5', JSON.stringify({ done: 1 })); });
await go('#/deck', 300); await p.reload(); await wait(1000);
d = await deckState();
ok("after Build 5, before Hermes: no LEG 2 RECAP button, footer says AFTER HERMES MANIFEST", d.btn === null && /AFTER HERMES MANIFEST/.test(d.foot || ''), d);
ok("after Build 5: HERMES item is open on the Leg 2 silo", await p.evaluate(() => { const a = document.querySelector('.silo[data-leg=power] a[href="#/hm/1"]'); return !!a; }));
await go('#/recap/power', 900);
ok("direct #/recap/power after Build 5 but before Hermes is locked", await p.evaluate(() => /Finish every build/.test(document.querySelector('#rcp').innerText) && !document.querySelector('.rcopt')));

/* Hermes done: recap is the orange next step */
await p.evaluate(() => { localStorage.setItem('gh.hm', JSON.stringify({ done: 1 })); });
await go('#/deck', 300); await p.reload(); await wait(1000);
d = await deckState();
ok("after Hermes: LEG 2 RECAP ▸ button at the bottom of the Leg 2 silo", d.btn === 'LEG 2 RECAP ▸', d);
ok("LEG 2 RECAP is the orange next step", d.pri && d.l2next, d);
ok("Leg 2 not completed until the recap checks", !d.legDone && !d.l2done, d);
await layout('deck, recap ready'); await shot('01-deck-leg2-recap.png');

await p.click('.silo[data-leg=power] [data-recap=power]'); await wait(1000);
let h = await p.evaluate(() => GH_HOOKS.recap);
ok("#/recap/power opens on check 1", (await p.evaluate(() => location.hash)) === '#/recap/power' && h && h.leg === 'power' && h.step === 0 && !h.done, h);
const pins = await p.evaluate(() => [...document.querySelectorAll('#rcb .anote')].map(n => n.dataset.note));
ok("recap pins all 8 Leg 2 notes (incl. the Hermes Got It note t_hm_quiz)", pins.length === 8 && ['d_threefoot', 't_b3_delete', 't_b3_quiz', 't_b4_quiz', 't_med_quiz', 'c_b5_clue2', 't_b5_quiz', 't_hm_quiz'].every(id => pins.includes(id)), pins);
ok("player name replaces {P} on pinned notes", !(await p.evaluate(() => document.querySelector('#rcb').innerText.includes('{P}'))));
ok("Avi's recap has 3 short lines", await p.evaluate(() => document.querySelectorAll('#rcp .rcavi').length === 3));
const q1 = await p.evaluate(() => [...document.querySelectorAll('.rcq .rcopt')].map(b => +b.dataset.j));
ok("check 1 shows 4 options", q1.length === 4, q1);
const fs1 = await p.evaluate(() => { const b = document.querySelector('.rcq .rcopt'); return { fs: parseFloat(getComputedStyle(b).fontSize), op: parseFloat(getComputedStyle(b).opacity) }; });
ok("unselected check options 20px / 0.78 opacity", fs1.fs === 20 && Math.abs(fs1.op - 0.78) < 0.01, fs1);
const dlg = await p.evaluate(() => { const e = document.querySelector('#rcp .rcavi'); return parseFloat(getComputedStyle(e).fontSize); });
ok("recap text 22px", dlg === 22, dlg);
await layout('recap check 1'); await shot('02-recap-check1.png');

/* Demo Mode SHOW ANSWER on check 1 */
await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await p.reload(); await wait(1100);
ok("Demo strip present on the Leg 2 recap", await p.evaluate(() => !!document.querySelector('.demostrip [data-demo=ans]')));
await p.click('.demostrip [data-demo=ans]'); await wait(200);
const dem = await p.evaluate(() => [...document.querySelectorAll('.rcq .rcopt.demo-ans')].map(b => +b.dataset.j));
ok("SHOW ANSWER highlights the right option of check 1 (position 3)", dem.length === 1 && dem[0] === D.checks[0].a, dem);
await shot('03-recap-demo-answer.png');
await p.evaluate(() => localStorage.removeItem('gh.demo'));
await p.reload(); await wait(1100);

/* wrong then right */
await p.click('.rcq .rcopt[data-j="0"]'); await wait(300);
ok("wrong tap: amber hint, stays on check 1", await p.evaluate(() => document.querySelector('.rcq .rcfb').classList.contains('warn') && GH_HOOKS.recap.step === 0 && !GH.legDone('power')));
await p.click('.rcq .rcopt[data-j="' + D.checks[0].a + '"]'); await wait(1300);
h = await p.evaluate(() => GH_HOOKS.recap);
ok("right answer moves to check 2", h.step === 1 && !h.done, h);
await layout('recap check 2'); await shot('04-recap-check2.png');
await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
/* demo strip only appears if demo was on at load; turn on via reload keeping progress */
await p.evaluate(() => localStorage.removeItem('gh.demo'));
await p.click('.rcq .rcopt[data-j="0"]'); await wait(300);
ok("check 2 wrong tap stays on check 2", await p.evaluate(() => GH_HOOKS.recap.step === 1 && document.querySelector('.rcq .rcfb').classList.contains('warn')));
await p.click('.rcq .rcopt[data-j="' + D.checks[1].a + '"]'); await wait(1400);
h = await p.evaluate(() => GH_HOOKS.recap);
ok("both checks passed: recap shows LEG 2 COMPLETED", h.done && !!(await p.$('#rcp [data-legdone=power] .bigchk')), h);
ok("GH.setLegDone stored Leg 2", await p.evaluate(() => GH.legDone('power') && JSON.parse(localStorage.getItem('gh.legs')).power === 1));
await layout('recap complete'); await shot('05-recap-complete.png');

await go('#/deck', 1000);
d = await deckState();
ok("Main Deck: Leg 2 COMPLETED badge", d.l2done, d);
ok("Main Deck: recap button shows ✓ LEG 2 RECAP · COMPLETED", /LEG 2 RECAP · COMPLETED/.test(d.btn || ''), d);
ok("Main Deck: orange moves on to Leg 3 (Build 6 ready next)", d.l3next && !d.l2next, d);
await layout('deck after recap'); await shot('06-deck-leg2-completed.png');

await go('#/recap/power', 900);
ok("reopening the recap shows it complete, no checks again", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=power]') && !document.querySelector('.rcq')));
await go('#/notes', 900);
ok("Avi's Notes board links the finished Leg 2 recap", await p.evaluate(() => !!document.querySelector('.nrecap[href="#/recap/power"]')));
await go('#/recap/hab', 900);
ok("Leg 1 recap still works", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=hab]')));

ok("zero pageerror / console errors", errs.length === 0, errs);
await browser.close();
console.log(R.join("\n"));
console.log("\nSUMMARY: " + (R.length - fails) + " PASS, " + fails + " FAIL");
process.exit(fails ? 1 : 0);
})();
