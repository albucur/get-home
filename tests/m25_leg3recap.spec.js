/* M25 test: Get Home Leg 3 Recap + Risk Card pop-up normalization (BUILD 0.17.0 · v17.0)
   Covers #/recap/fuel (pinned Leg 3 notes, Avi's recap, two scrambled quick checks), Demo Mode SHOW ANSWER,
   the Main Deck Leg 3 RECAP button, Leg 3 COMPLETED and the Leg 4 NEXT hand-off, and the Build 6/7/8 Risk Card
   pop-ups (RISK CARD header, badge, risk ID, full explanation, zero COMES DUE IN spoilers).
   Run: cd tests && node m25_leg3recap.spec.js */
const { chromium } = require("playwright-core");
const path = require("node:path");
const fs = require("node:fs");

const ROOT = path.resolve(__dirname, "..");
const URL0 = "file://" + ROOT + "/index.html";
const OUT = path.join(ROOT, "shots", "m25");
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
  const s = document.querySelector('.silo[data-leg=fuel]');
  const a = s && s.querySelector('[data-recap=fuel]');
  const foot = s && s.querySelector('.silo-foot');
  const l4 = document.querySelector('.silo[data-leg=ascent]');
  return { btn: a ? a.textContent.trim() : null, pri: a ? a.classList.contains('pri') : false, foot: foot ? foot.textContent.trim() : null,
    l3done: !!(s && s.querySelector('[data-legdone=fuel]')), l4next: !!(l4 && l4.classList.contains('next')), l3next: !!(s && s.classList.contains('next')),
    legDone: GH.legDone('fuel') };
});
const popup = () => p.evaluate(() => {
  const d = document.querySelector('#gh-dlg[data-id=risk-popup]');
  if (!d) return { open: false };
  const rc = d.querySelector('.rcard');
  const idEl = rc && rc.querySelector('.rcard-id');
  const para = rc && rc.querySelector('p');
  return { open: true, header: rc ? rc.querySelector('.rcard-lbl').textContent.trim() : '',
    badge: rc ? rc.querySelector('.rstate').textContent.trim() : '', id: idEl ? idEl.textContent.replace(/^\s*·\s*/, '').trim() : '',
    title: rc ? rc.querySelector('h4').textContent.trim() : '', detail: para ? para.textContent.trim() : '',
    spoiler: /COMES DUE IN/i.test(d.innerText) || !!(rc && /Reducible|closed with/i.test((rc.querySelector('.rmeta') || {}).textContent || '')) };
});
const closeDlg = async () => { await p.evaluate(() => { if (GH.closeDialog) GH.closeDialog(); }); await wait(150); };

await p.goto(URL0 + "#/deck"); await wait(900);
ok("version is BUILD 0.17.0 · v17.0", await p.evaluate(() => GH.VERSION === "BUILD 0.17.0 · v17.0"));

/* ---------- Risk Card pop-ups on Builds 6, 7, 8 ---------- */
await p.evaluate(() => { localStorage.clear(); });
await p.reload(); await wait(800);

await go('#/b6/5', 900);
await p.click('[data-plan="A"]'); await wait(400);
let rp = await popup();
ok("Build 6 Option A: Risk Card pop-up with RISK CARD header", rp.open && /^RISK CARD/.test(rp.header), rp);
ok("Build 6 Option A: badge OPEN", rp.badge === 'OPEN', rp);
ok("Build 6 Option A: risk ID R-05 shown", rp.id === 'R-05', rp);
ok("Build 6 Option A: full explanation text (why) shown", /wears steel strands on the hoist cable/.test(rp.detail), rp);
ok("Build 6 Option A: zero COMES DUE IN / future mitigation spoiler on OPEN card", !rp.spoiler, rp);
await shot('01-b6-risk-popup.png');
await closeDlg();

await go('#/b7/4', 900);
await p.click('.b7-opt[data-plan="B"]'); await wait(150);
await p.click('#b7commit'); await wait(400);
rp = await popup();
ok("Build 7 Option B: Risk Card pop-up with RISK CARD header", rp.open && /^RISK CARD/.test(rp.header), rp);
ok("Build 7 Option B: badge OPEN", rp.badge === 'OPEN', rp);
ok("Build 7 Option B: risk ID R-06 shown", rp.id === 'R-06', rp);
ok("Build 7 Option B: full explanation text shown", /Thermal cycling gradually wears the ceramic solid-oxide cells/.test(rp.detail), rp);
ok("Build 7 Option B: zero COMES DUE IN spoiler", !rp.spoiler, rp);
await shot('02-b7-risk-popup.png');
await closeDlg();
await p.click('.b7-opt[data-plan="A"]'); await wait(150);
await p.click('#b7commit'); await wait(400);
rp = await popup();
ok("Build 7 Option A: badge CLOSED (status field normalized) with explanation", rp.open && rp.badge === 'CLOSED' && rp.detail.length > 20, rp);
await closeDlg();

await go('#/b8/5', 900);
await p.click('.b8-opt[data-plan="B"]'); await wait(150);
await p.click('#b8commit'); await wait(400);
rp = await popup();
ok("Build 8 Option B: Risk Card pop-up with RISK CARD header", rp.open && /^RISK CARD/.test(rp.header), rp);
ok("Build 8 Option B: badge OPEN", rp.badge === 'OPEN', rp);
ok("Build 8 Option B: risk ID R-07 shown (code field normalized)", rp.id === 'R-07', rp);
ok("Build 8 Option B: full explanation text (body field) shown", /without checksum verification/.test(rp.detail), rp);
ok("Build 8 Option B: zero COMES DUE IN spoiler", !rp.spoiler, rp);
await shot('03-b8-risk-popup-open.png');
await closeDlg();
await p.click('.b8-opt[data-plan="A"]'); await wait(150);
await p.click('#b8commit'); await wait(400);
rp = await popup();
ok("Build 8 Option A: badge CLOSED, ID R-07, full explanation", rp.open && rp.badge === 'CLOSED' && rp.id === 'R-07' && /caught the static-flipped X = 98/.test(rp.detail), rp);
await closeDlg();
const logged = await p.evaluate(() => GH.risks().map(r => r.id));
ok("Build 8 R-07 is logged to the Risk Cards board (code normalized to id)", logged.includes('R-07'), logged);
await go('#/risks', 900);
ok("Risk Cards board shows R-07 explanation text", await p.evaluate(() => /Corrupted rover waypoint risk/.test(document.body.innerText) && /checksum/i.test(document.querySelector('.rcard[data-risk="R-07"] p').textContent)));
await shot('04-risks-board.png');

/* ---------- Leg 3 Recap data ---------- */
const D = await p.evaluate(() => GH_DECK.chapters.find(x => x.id === 'fuel').recap);
ok("Leg 3 recap data exists with label LEG 3 RECAP", D && D.label === "LEG 3 RECAP");
ok("Leg 3 recap has Avi's 3-paragraph recap", D && D.avi.length === 3);
ok("Leg 3 recap has two quick checks", D && D.checks.length === 2);
ok("correct answer is never in position 1 (positions 2 and 3)", D.checks.every(q => q.a !== 0) && D.checks[0].a === 1 && D.checks[1].a === 2, D.checks.map(q => q.a));
const src = JSON.stringify(D) + fs.readFileSync(path.join(ROOT, 'data/deck.js'), 'utf8');
ok("no 'Yohan' in recap/deck words (Yo only)", !/Yohan/.test(src));
ok("no banned words in Leg 3 recap", !/\b(lesson|lecture|module|class|homework)\b/i.test(JSON.stringify(D)));

/* ---------- Main Deck gating ---------- */
await p.evaluate(() => {
  localStorage.clear();
  localStorage.setItem('gh.introDone', '1');
  localStorage.setItem('gh.hab', JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
  localStorage.setItem('gh.rmyi', JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
  localStorage.setItem('gh.yi', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.legs', JSON.stringify({ hab: 1, power: 1 }));
  localStorage.setItem('gh.b3', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.b4', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.med', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.b5', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.hm', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.b6', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.b7', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.name', 'Avi');
});
await go('#/deck', 300); await p.reload(); await wait(1000);
let d = await deckState();
ok("before Build 8: no LEG 3 RECAP button, footer says AFTER BUILD 8", d.btn === null && /AFTER BUILD 8/.test(d.foot || ''), d);
await go('#/recap/fuel', 900);
ok("direct #/recap/fuel before Build 8 is locked", await p.evaluate(() => /Finish every build/.test(document.querySelector('#rcp').innerText) && !document.querySelector('.rcopt')));

await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await go('#/deck', 300); await p.reload(); await wait(1000);
d = await deckState();
ok("Demo Mode: LEG 3 RECAP button is jumpable before Build 8", d.btn && /LEG 3 RECAP/.test(d.btn), d);
await go('#/recap/fuel', 900);
ok("Demo Mode: direct #/recap/fuel is open before Build 8", await p.evaluate(() => !!document.querySelector('.rcq .rcopt')));
await p.evaluate(() => localStorage.removeItem('gh.demo'));

await p.evaluate(() => { localStorage.setItem('gh.b8', JSON.stringify({ done: 1 })); });
await go('#/deck', 300); await p.reload(); await wait(1000);
d = await deckState();
ok("after Build 8: LEG 3 RECAP ▸ button at the bottom of the Leg 3 silo", d.btn === 'LEG 3 RECAP ▸', d);
ok("LEG 3 RECAP is the orange next step", d.pri && d.l3next, d);
ok("Leg 3 not completed until the recap checks", !d.legDone && !d.l3done, d);
ok("Leg 4 not NEXT before the Leg 3 recap", !d.l4next, d);
await layout('deck, Leg 3 recap ready'); await shot('05-deck-leg3-recap.png');

/* ---------- Recap screen ---------- */
await p.click('.silo[data-leg=fuel] [data-recap=fuel]'); await wait(1000);
let h = await p.evaluate(() => GH_HOOKS.recap);
ok("#/recap/fuel opens on check 1", (await p.evaluate(() => location.hash)) === '#/recap/fuel' && h && h.leg === 'fuel' && h.step === 0 && !h.done, h);
const pins = await p.evaluate(() => [...document.querySelectorAll('#rcb .anote')].map(n => n.dataset.note));
const leg3 = await p.evaluate(() => GH_NOTES.filter(n => n.leg === 'fuel').map(n => n.id));
ok("recap pins all Leg 3 notes (Builds 6, 7, 8)", leg3.length >= 5 && leg3.every(id => pins.includes(id)) && pins.length === leg3.length, { pins, leg3 });
ok("player name replaces {P} on pinned notes", !(await p.evaluate(() => document.querySelector('#rcb').innerText.includes('{P}'))));
ok("Avi's recap has 3 paragraphs", await p.evaluate(() => document.querySelectorAll('#rcp .rcavi').length === 3));
const q1 = await p.evaluate(() => [...document.querySelectorAll('.rcq .rcopt')].map(b => +b.dataset.j));
ok("check 1 shows 4 options", q1.length === 4, q1);
const fs1 = await p.evaluate(() => { const b = document.querySelector('.rcq .rcopt'); return { fs: parseFloat(getComputedStyle(b).fontSize), op: parseFloat(getComputedStyle(b).opacity) }; });
ok("unselected check options 20px / 0.78 opacity", fs1.fs === 20 && Math.abs(fs1.op - 0.78) < 0.01, fs1);
const dlg = await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('#rcp .rcavi')).fontSize));
ok("recap text 22px", dlg === 22, dlg);
ok("recap screen has no banned words or Yohan", await p.evaluate(() => !/\b(lesson|lecture|module|class|homework)\b/i.test(document.body.innerText) && !/Yohan/.test(document.body.innerText)));
await layout('recap check 1'); await shot('06-recap-check1.png');

await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await p.reload(); await wait(1100);
ok("Demo strip present on the Leg 3 recap", await p.evaluate(() => !!document.querySelector('.demostrip [data-demo=ans]')));
await p.click('.demostrip [data-demo=ans]'); await wait(200);
let dem = await p.evaluate(() => [...document.querySelectorAll('.rcq .rcopt.demo-ans')].map(b => +b.dataset.j));
ok("SHOW ANSWER highlights the right option of check 1 (position 2)", dem.length === 1 && dem[0] === D.checks[0].a, dem);
await shot('07-recap-demo-answer.png');
await p.evaluate(() => localStorage.removeItem('gh.demo'));
await p.reload(); await wait(1100);

await p.click('.rcq .rcopt[data-j="0"]'); await wait(300);
ok("wrong tap: amber hint, stays on check 1", await p.evaluate(() => document.querySelector('.rcq .rcfb').classList.contains('warn') && GH_HOOKS.recap.step === 0 && !GH.legDone('fuel')));
await p.click('.rcq .rcopt[data-j="' + D.checks[0].a + '"]'); await wait(1300);
h = await p.evaluate(() => GH_HOOKS.recap);
ok("right answer moves to check 2", h.step === 1 && !h.done, h);
await layout('recap check 2'); await shot('08-recap-check2.png');

await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await p.reload(); await wait(1100);
/* reload restarts at check 1; answer it, then SHOW ANSWER on check 2 */
await p.click('.rcq .rcopt[data-j="' + D.checks[0].a + '"]'); await wait(1300);
await p.click('.demostrip [data-demo=ans]'); await wait(200);
dem = await p.evaluate(() => ({ step: GH_HOOKS.recap.step, j: [...document.querySelectorAll('.rcq .rcopt.demo-ans')].map(b => +b.dataset.j) }));
ok("SHOW ANSWER highlights the right option of check 2 (position 3)", dem.step === 1 && dem.j.length === 1 && dem.j[0] === D.checks[1].a, dem);
await p.evaluate(() => localStorage.removeItem('gh.demo'));

await p.click('.rcq .rcopt[data-j="0"]'); await wait(300);
ok("check 2 wrong tap stays on check 2", await p.evaluate(() => GH_HOOKS.recap.step === 1 && document.querySelector('.rcq .rcfb').classList.contains('warn')));
await p.click('.rcq .rcopt[data-j="' + D.checks[1].a + '"]'); await wait(1600);
h = await p.evaluate(() => GH_HOOKS.recap);
ok("both checks passed: recap shows LEG 3 COMPLETED", h.done && !!(await p.$('#rcp [data-legdone=fuel] .bigchk')), h);
ok("GH.setLegDone stored Leg 3", await p.evaluate(() => GH.legDone('fuel') && JSON.parse(localStorage.getItem('gh.legs')).fuel === 1));
const banner = await p.evaluate(() => {
  const b = document.querySelector('#rcp [data-legdone=fuel]'); const panel = document.querySelector('#rcp');
  const more = panel.parentNode.querySelector('.scdn');
  const br = b.getBoundingClientRect(), mr = more ? more.getBoundingClientRect() : null;
  const vis = more && getComputedStyle(more).visibility !== 'hidden' && more.offsetParent !== null && parseFloat(getComputedStyle(more).opacity) > 0.05;
  return { bannerBottom: br.bottom, moreTop: mr ? mr.top : null, moreVisible: !!vis, inView: br.top >= panel.getBoundingClientRect().top && br.bottom <= panel.getBoundingClientRect().bottom + 1 };
});
ok("COMPLETED banner sits in view, unobstructed above ▼ MORE", banner.inView && (!banner.moreVisible || banner.bannerBottom <= banner.moreTop + 1), banner);
await layout('recap complete'); await shot('09-recap-complete.png');

await go('#/deck', 1000);
d = await deckState();
ok("Main Deck: Leg 3 COMPLETED badge", d.l3done, d);
ok("Main Deck: recap button shows ✓ LEG 3 RECAP · COMPLETED", d.btn === '✓ LEG 3 RECAP · COMPLETED', d);
ok("Main Deck: NEXT highlights Leg 4", d.l4next && !d.l3next, d);
await layout('deck after recap'); await shot('10-deck-leg3-completed.png');

await go('#/recap/fuel', 900);
ok("reopening the recap shows it complete, no checks again", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=fuel]') && !document.querySelector('.rcq')));
await go('#/notes', 900);
ok("Notes board links the finished Leg 3 recap", await p.evaluate(() => !!document.querySelector('.nrecap[href="#/recap/fuel"]')));
await go('#/recap/power', 900);
ok("Leg 2 recap still works", await p.evaluate(() => !!document.querySelector('#rcp') ));
await go('#/recap/hab', 900);
ok("Leg 1 recap still works", await p.evaluate(() => !!document.querySelector('#rcp')));

ok("zero pageerror / console errors", errs.length === 0, errs);
await browser.close();
console.log(R.join("\n"));
console.log("\nSUMMARY: " + (R.length - fails) + " PASS, " + fails + " FAIL");
process.exit(fails ? 1 : 0);
})();
