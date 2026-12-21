/* M29 test: Get Home Leg 4 Recap (v16.1 staging)
   Covers #/recap/ascent (six pinned Leg 4 notes incl. the manual clue/dad notes, Avi's approved recap, two scrambled quick checks),
   Demo Mode SHOW ANSWER, the Main Deck Leg 4 RECAP button, Leg 4 COMPLETED and the Leg 5 NEXT hand-off.
   Run: cd tests && node m29_leg4recap.spec.js */
const { chromium } = require("playwright-core");
const path = require("node:path");
const fs = require("node:fs");

const ROOT = path.resolve(__dirname, "..");
const URL0 = "file://" + ROOT + "/index.html";
const OUT = path.join(ROOT, "shots", "m29");
const SHOTS = "/workspace/patch161-shots";
fs.mkdirSync(OUT, { recursive: true });

(async () => {
const browser = await chromium.launch({ executablePath: process.env.CHROME || "/opt/google/chrome/chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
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
  const s = document.querySelector('.silo[data-leg=ascent]');
  const a = s && s.querySelector('[data-recap=ascent]');
  const foot = s && s.querySelector('.silo-foot');
  const l5 = document.querySelector('.silo[data-leg=launch]');
  return { btn: a ? a.textContent.trim() : null, pri: a ? a.classList.contains('pri') : false, foot: foot ? foot.textContent.trim() : null,
    l4done: !!(s && s.querySelector('[data-legdone=ascent]')), l5next: !!(l5 && l5.classList.contains('next')), l4next: !!(s && s.classList.contains('next')),
    legDone: GH.legDone('ascent') };
});
const throughL3 = () => p.evaluate(() => {
  localStorage.clear();
  localStorage.setItem('gh.introDone', '1');
  localStorage.setItem('gh.hab', JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
  localStorage.setItem('gh.rmyi', JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
  localStorage.setItem('gh.yi', JSON.stringify({ done: 1 }));
  localStorage.setItem('gh.legs', JSON.stringify({ hab: 1, power: 1, fuel: 1 }));
  ['gh.b3', 'gh.b4', 'gh.med', 'gh.b5', 'gh.hm'].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 })));
  ['gh.b6', 'gh.b7', 'gh.b8', 'gh.b9', 'gh.b10'].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true })));
  localStorage.setItem('gh.name', 'Avi');
});

await p.goto(URL0 + "#/deck"); await wait(900);
const D = await p.evaluate(() => GH_DECK.chapters.find(c => c.id === 'ascent').recap);
ok("Leg 4 recap data: title 'Leg 4, pinned'", D && D.title === 'Leg 4, pinned' && D.label === 'LEG 4 RECAP', D && D.title);
ok("Leg 4 recap: approved Avi text (3 paragraphs)", D.avi.length === 3 && D.avi[0].startsWith('Leg 4 was about getting the ship ready to fly.') && D.avi[2] === 'Leg 4 is done. Next we count every gram.', D.avi);
ok("check 1 correct answer at position 2", D.checks[0].a === 1 && D.checks[0].o[1] === 'Cold can turn a material that normally bends brittle' && D.checks[0].o.length === 4, D.checks[0]);
ok("check 2 correct answer at position 3", D.checks[1].a === 2 && /inlet drops to the liquid's vapor pressure/.test(D.checks[1].o[2]) && D.checks[1].o.length === 4, D.checks[1]);

/* ---------- Main Deck before Build 11 ---------- */
await throughL3(); await p.reload(); await wait(1000); await go('#/deck', 900);
let d = await deckState();
ok("before Build 11: no LEG 4 RECAP button, foot reads BUILD 10 COMPLETE · BUILD 11 NEXT", !d.btn && /BUILD 10 COMPLETE · BUILD 11 NEXT/.test(d.foot), d);
ok("before Build 11: Leg 4 not completed", !d.legDone && !d.l4done, d);
await go('#/recap/ascent', 900);
ok("direct #/recap/ascent before Build 11 is locked", await p.evaluate(() => { const r = document.querySelector('#rcp'); return !!r && /Finish every build/.test(r.innerText) && !document.querySelector('.rcopt'); }));

await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await p.reload(); await wait(1000); await go('#/deck', 900);
d = await deckState();
ok("Demo Mode: LEG 4 RECAP button is jumpable before Build 11", d.btn && /LEG 4 RECAP/.test(d.btn), d);
await go('#/recap/ascent', 900);
ok("Demo Mode: direct #/recap/ascent is open before Build 11", await p.evaluate(() => !!document.querySelector('.rcq .rcopt')));
await p.evaluate(() => localStorage.removeItem('gh.demo'));

/* ---------- after Build 11 ---------- */
await p.evaluate(() => localStorage.setItem('gh.b11', JSON.stringify({ done: true })));
await p.reload(); await wait(1000); await go('#/deck', 900);
d = await deckState();
ok("after Build 11: LEG 4 RECAP ▸ button replaces BUILD 11 COMPLETE · BUILD 12 NEXT", d.btn === 'LEG 4 RECAP ▸' && !/BUILD 12 NEXT/.test(d.foot), d);
ok("LEG 4 RECAP is the orange next step", d.pri && d.l4next, d);
ok("Leg 4 not completed until the recap checks", !d.legDone && !d.l4done, d);
ok("Leg 5 not NEXT before the Leg 4 recap", !d.l5next, d);
await layout('deck, Leg 4 recap ready'); await shot('01-deck-leg4-recap.png'); await p.screenshot({ path: path.join(SHOTS, 'l4_deck_recap_ready.png') });

/* ---------- Recap screen ---------- */
await p.click('.silo[data-leg=ascent] [data-recap=ascent]'); await wait(1000);
let h = await p.evaluate(() => GH_HOOKS.recap);
ok("#/recap/ascent opens on check 1", (await p.evaluate(() => location.hash)) === '#/recap/ascent' && h && h.leg === 'ascent' && h.step === 0 && !h.done, h);
ok("screen title 'Leg 4, pinned'", await p.evaluate(() => /Leg 4, pinned/.test(document.body.innerText)));
const pins = await p.evaluate(() => [...document.querySelectorAll('#rcb .anote')].map(n => n.dataset.note));
const leg4 = await p.evaluate(() => GH_NOTES.filter(n => n.leg === 'ascent').map(n => n.id));
ok("recap pins all six Leg 4 notes (Builds 9, 10, 11)", leg4.length === 6 && leg4.every(id => pins.includes(id)) && pins.length === leg4.length, { pins, leg4 });
ok("manual clue/dad notes filed and shown (c_b9_clue3, b9_dad_right, b10_dad_brief)", ['c_b9_clue3', 'b9_dad_right', 'b10_dad_brief'].every(id => pins.includes(id)), pins);
ok("player name replaces {P} on pinned notes", !(await p.evaluate(() => document.querySelector('#rcb').innerText.includes('{P}'))));
ok("Avi's recap has 3 paragraphs", await p.evaluate(() => document.querySelectorAll('#rcp .rcavi').length === 3));
const q1 = await p.evaluate(() => [...document.querySelectorAll('.rcq .rcopt')].map(b => b.textContent.trim()));
ok("check 1 shows the 4 approved options in order", JSON.stringify(q1) === JSON.stringify(D.checks[0].o), q1);
const dlg = await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('#rcp .rcavi')).fontSize));
ok("recap text 22px", dlg === 22, dlg);
ok("recap screen has no banned words or Yohan", await p.evaluate(() => !/\b(lesson|lecture|module|class|homework)\b/i.test(document.body.innerText) && !/Yohan/.test(document.body.innerText)));
await layout('recap check 1'); await shot('02-recap-check1.png'); await p.screenshot({ path: path.join(SHOTS, 'l4_recap_check1.png') });

await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await p.reload(); await wait(1100);
ok("Demo strip present on the Leg 4 recap", await p.evaluate(() => !!document.querySelector('.demostrip [data-demo=ans]')));
await p.click('.demostrip [data-demo=ans]'); await wait(200);
let dem = await p.evaluate(() => [...document.querySelectorAll('.rcq .rcopt.demo-ans')].map(b => +b.dataset.j));
ok("SHOW ANSWER highlights the right option of check 1 (position 2)", dem.length === 1 && dem[0] === D.checks[0].a, dem);
await shot('03-recap-demo-answer.png');
await p.evaluate(() => localStorage.removeItem('gh.demo'));
await p.reload(); await wait(1100);

await p.click('.rcq .rcopt[data-j="0"]'); await wait(300);
ok("wrong tap: amber hint, stays on check 1", await p.evaluate(() => document.querySelector('.rcq .rcfb').classList.contains('warn') && GH_HOOKS.recap.step === 0 && !GH.legDone('ascent')));
await p.click('.rcq .rcopt[data-j="' + D.checks[0].a + '"]'); await wait(1300);
h = await p.evaluate(() => GH_HOOKS.recap);
ok("right answer moves to check 2", h.step === 1 && !h.done, h);
const q2 = await p.evaluate(() => [...document.querySelectorAll('.rcq .rcopt')].map(b => b.textContent.trim()));
ok("check 2 shows the 4 approved options in order", JSON.stringify(q2) === JSON.stringify(D.checks[1].o), q2);
await layout('recap check 2'); await shot('04-recap-check2.png');

await p.evaluate(() => localStorage.setItem('gh.demo', '1'));
await p.reload(); await wait(1100);
await p.click('.rcq .rcopt[data-j="' + D.checks[0].a + '"]'); await wait(1300);
await p.click('.demostrip [data-demo=ans]'); await wait(200);
dem = await p.evaluate(() => ({ step: GH_HOOKS.recap.step, j: [...document.querySelectorAll('.rcq .rcopt.demo-ans')].map(b => +b.dataset.j) }));
ok("SHOW ANSWER highlights the right option of check 2 (position 3)", dem.step === 1 && dem.j.length === 1 && dem.j[0] === D.checks[1].a, dem);
await p.evaluate(() => localStorage.removeItem('gh.demo'));

await p.click('.rcq .rcopt[data-j="0"]'); await wait(300);
ok("check 2 wrong tap stays on check 2", await p.evaluate(() => GH_HOOKS.recap.step === 1 && document.querySelector('.rcq .rcfb').classList.contains('warn')));
await p.click('.rcq .rcopt[data-j="' + D.checks[1].a + '"]'); await wait(1600);
h = await p.evaluate(() => GH_HOOKS.recap);
ok("both checks passed: recap shows LEG 4 COMPLETED", h.done && !!(await p.$('#rcp [data-legdone=ascent] .bigchk')), h);
ok("GH.setLegDone stored Leg 4", await p.evaluate(() => GH.legDone('ascent') && JSON.parse(localStorage.getItem('gh.legs')).ascent === 1));
const banner = await p.evaluate(() => {
  const b = document.querySelector('#rcp [data-legdone=ascent]'); const panel = document.querySelector('#rcp');
  const more = panel.parentNode.querySelector('.scdn');
  const br = b.getBoundingClientRect(), mr = more ? more.getBoundingClientRect() : null;
  const vis = more && getComputedStyle(more).visibility !== 'hidden' && more.offsetParent !== null && parseFloat(getComputedStyle(more).opacity) > 0.05;
  return { bannerBottom: br.bottom, moreTop: mr ? mr.top : null, moreVisible: !!vis, inView: br.top >= panel.getBoundingClientRect().top && br.bottom <= panel.getBoundingClientRect().bottom + 1 };
});
ok("COMPLETED banner sits in view, unobstructed above ▼ MORE", banner.inView && (!banner.moreVisible || banner.bannerBottom <= banner.moreTop + 1), banner);
await layout('recap complete'); await shot('05-recap-complete.png'); await p.screenshot({ path: path.join(SHOTS, 'l4_recap_complete.png') });

await go('#/deck', 1000);
d = await deckState();
ok("Main Deck: Leg 4 COMPLETED badge", d.l4done, d);
ok("Main Deck: recap button shows ✓ LEG 4 RECAP · COMPLETED", d.btn === '✓ LEG 4 RECAP · COMPLETED', d);
ok("Main Deck: NEXT highlights Leg 5", d.l5next && !d.l4next, d);
await layout('deck after recap'); await shot('06-deck-leg4-completed.png'); await p.screenshot({ path: path.join(SHOTS, 'l4_deck_completed.png') });

await go('#/recap/ascent', 900);
ok("reopening the recap shows it complete, no checks again", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=ascent]') && !document.querySelector('.rcq')));
await go('#/notes', 900);
ok("Notes board links the finished Leg 4 recap", await p.evaluate(() => !!document.querySelector('.nrecap[href="#/recap/ascent"]')));
await go('#/recap/fuel', 900);
ok("Leg 3 recap still works", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=fuel]')));

ok("zero pageerror / console errors", errs.length === 0, errs);
await browser.close();
console.log(R.join("\n"));
console.log("\nSUMMARY: " + (R.length - fails) + " PASS, " + fails + " FAIL");
process.exit(fails ? 1 : 0);
})();
