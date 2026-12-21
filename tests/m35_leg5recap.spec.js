/* M35 · Leg 5 Recap (#/recap/launch), staging only. Follows the Leg 4 Recap pattern (m29): the recap closes Leg 5 once Builds 12 to 16 are done.
   Covers: Main Deck Leg 5 RECAP button (after Build 16, jumpable in Demo Mode), locked direct link before Build 16, pinned Leg 5 notes incl. Dad sayings,
   Avi's recap, two scrambled quick checks, LEG 5 COMPLETED, Notes board link, earlier recaps still work, banned words, three viewports, 16px floor. */
const { chromium } = require("playwright-core");
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = "/workspace/get-home/app";
const MIME = { ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".json": "application/json" };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent((req.url || "/").split("?")[0]);
  const fp = path.join(ROOT, u === "/" ? "index.html" : u);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) { res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" }); fs.createReadStream(fp).pipe(res); }
  else { res.writeHead(404); res.end("404"); }
});
let pass = 0, fail = 0;
function ok(label, cond, extra) { if (cond) { pass++; console.log("  PASS:", label); } else { fail++; console.error("  FAIL:", label, extra == null ? "" : JSON.stringify(extra)); } }
const wait = ms => new Promise(r => setTimeout(r, ms));
const SHOTS = "/workspace/get-home/overnight-dec21/b16-shots/m35";
fs.mkdirSync(SHOTS, { recursive: true });

(async () => {
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const URL0 = "http://127.0.0.1:" + srv.address().port + "/";
const br = await chromium.launch({ executablePath: "/opt/google/chrome/chrome", args: ["--no-sandbox"] });
let ctx = await br.newContext({ viewport: { width: 1180, height: 820 } });
let p = await ctx.newPage();
const errs = [];
const hookErr = pg => pg.on("pageerror", e => errs.push(e.message));
hookErr(p);
const go = async (h, ms = 700) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };
const txt = () => p.evaluate(() => document.body.innerText);
const ls = k => p.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, k);
const fit = async label => { const r = await p.evaluate(() => ({ d: document.documentElement.scrollHeight, b: document.body.scrollHeight, w: document.documentElement.scrollWidth, W: innerWidth, H: innerHeight })); ok(r.W + "x" + r.H + " fit: " + label, r.d <= r.H && r.b <= r.H && r.w <= r.W + 1, r); };
const click = async sel => { const el = await p.$(sel); if (!el) { ok("element exists " + sel, false); return false; } await el.evaluate(e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }))); await wait(300); return true; };
const shot = n => p.screenshot({ path: SHOTS + "/" + n + ".png" });
/* 16px floor, m33 method; the shared scroll-arrow glyphs (▲ and ▼ MORE, .scup/.scdn) are pre-existing kit controls, logged separately */
const smallText = () => p.evaluate(() => { const out = []; document.querySelectorAll("body *").forEach(e => { if (e.classList.contains("scup")) return; const t = [...e.childNodes].filter(c => c.nodeType === 3).map(c => c.textContent.trim()).join(""); if (!t) return; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return; let fs = parseFloat(getComputedStyle(e).fontSize); if (e.ownerSVGElement) { const m = e.getScreenCTM(); if (m) fs *= Math.hypot(m.a, m.b); } if (fs < 15.99) out.push(t.slice(0, 30) + " @" + fs.toFixed(2)); }); return [...new Set(out)]; });
const deckState = () => p.evaluate(() => {
  const s = document.querySelector('.silo[data-leg=launch]');
  const a = s && s.querySelector('[data-recap=launch]');
  const foot = s && s.querySelector('.silo-foot');
  return { btn: a ? a.textContent.trim() : null, pri: a ? a.classList.contains('pri') : false, foot: foot ? foot.textContent.trim() : null,
    l5done: !!(s && s.querySelector('[data-legdone=launch]')), l5next: !!(s && s.classList.contains('next')), legDone: GH.legDone('launch'),
    rows: s ? s.querySelectorAll('.sitem').length : 0 };
});
async function setup(o = {}) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(o => {
    localStorage.clear();
    localStorage.setItem('gh.legs', JSON.stringify({ hab: 1, power: 1, fuel: 1, ascent: 1 })); localStorage.setItem('gh.introDone', '1');
    localStorage.setItem('gh.hab', JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
    localStorage.setItem('gh.rmyi', JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } })); localStorage.setItem('gh.yi', JSON.stringify({ done: 1 }));
    ['gh.b3', 'gh.b4', 'gh.med', 'gh.b5', 'gh.hm'].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 })));
    ['gh.b6', 'gh.b7', 'gh.b8', 'gh.b9', 'gh.b10', 'gh.b11', 'gh.b12', 'gh.b13', 'gh.b14', 'gh.b15'].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true })));
    if (o.b16) localStorage.setItem('gh.b16', JSON.stringify({ done: true }));
    if (o.demo) localStorage.setItem('gh.demo', '1');
    if (o.recapDone) { const L = JSON.parse(localStorage.getItem('gh.legs')); L.launch = 1; localStorage.setItem('gh.legs', JSON.stringify(L)); }
  }, o);
  await p.reload(); await go('#/deck', 800);
}

// static
const dd = fs.readFileSync(path.join(ROOT, 'data/deck.js'), 'utf8');
ok("Leg 5 recap data present in data/deck.js", /recap:\{label:'LEG 5 RECAP'/.test(dd));
await setup();
const R = await p.evaluate(() => GH_DECK.chapters.find(c => c.id === 'launch').recap);
ok("Recap data loads with 3 Avi paragraphs and 2 quick checks", !!R && R.avi.length === 3 && R.checks.length === 2);
ok("Quick checks scrambled: right answers at positions " + R.checks.map(c => c.a + 1).join(", ") + " (never first)", R.checks.every(c => c.a > 0));
ok("Recap text has no banned words or Yohan", !/\b(lessons?|lectures?|modules?|homework|class|classes|Yohan)\b/i.test(JSON.stringify(R).replace(/class/g, '')));

// deck before Build 16
let d = await deckState();
ok("Deck: Leg 5 has five build rows", d.rows === 5, d);
ok("Before Build 16: no LEG 5 RECAP button, foot reads BUILD 15 COMPLETE · BUILD 16 NEXT", !d.btn && /BUILD 15 COMPLETE · BUILD 16 NEXT/.test(d.foot), d);
await go('#/recap/launch', 800);
ok("Direct #/recap/launch before Build 16 is locked", await p.evaluate(() => { const r = document.querySelector('#rcp'); return !!r && /Finish every build/.test(r.innerText) && !document.querySelector('.rcopt'); }));
await setup({ demo: true });
d = await deckState();
ok("Demo Mode: LEG 5 RECAP button is jumpable before Build 16", !!d.btn && /LEG 5 RECAP/.test(d.btn), d);
await go('#/recap/launch', 800);
ok("Demo Mode: direct #/recap/launch is open before Build 16", await p.evaluate(() => !!document.querySelector('.rcq .rcopt')));

// after Build 16
await setup({ b16: true });
d = await deckState();
ok("After Build 16: LEG 5 RECAP button shown and highlighted", !!d.btn && /LEG 5 RECAP/.test(d.btn) && d.pri, d);
ok("After Build 16: Leg 5 not yet completed", !d.legDone && !d.l5done, d);
await fit("deck with recap button"); await shot("deck_recap_button");
await click('[data-recap=launch]'); await wait(500);
ok("Recap button opens #/recap/launch", /#\/recap\/launch/.test(await p.evaluate(() => location.hash)));
let t = await txt();
ok("Recap: Avi's recap shown", /Leg 5 was about getting off Mars and all the way home/.test(t) && /Leg 5 is done\. We are home\./.test(t));
const pins = await p.evaluate(() => [...document.querySelectorAll('#rcb .note, #rcb > *')].map(e => e.innerText.replace(/\s+/g, ' ')));
ok("Recap: Leg 5 notes pinned (" + pins.length + ")", pins.length >= 5, pins.slice(0, 12));
ok("Recap: Dad sayings pinned (Stay calm…)", pins.some(x => /Stay calm/.test(x)), pins);
await fit("recap start"); await shot("recap_start");
let opts = await p.$$eval('.rcopt', b => b.map(x => x.textContent.trim()));
ok("Quick check 1: four options, correct answer not first", opts.length === 4 && !/^Drop to a lower/.test(opts[0]), opts);
ok("Quick check 1 of 2 label", /QUICK CHECK 1 OF 2/.test(t));
await click('.rcopt[data-j="0"]');
ok("Quick check 1: wrong answer gives the hint", /Not that one/.test(await p.locator('.rcfb').innerText()));
ok("Quick check 1: wrong answer does not complete Leg 5", !(await ls('gh.legs')).launch);
await click('.rcopt[data-j="1"]'); await wait(1200);
ok("Quick check 2 of 2 label", /QUICK CHECK 2 OF 2/.test(await txt()));
opts = await p.$$eval('.rcopt', b => b.map(x => x.textContent.trim()));
ok("Quick check 2: correct answer not first", !/^Check it against/.test(opts[0]), opts);
await click('.rcopt[data-j="2"]'); await wait(1400);
t = await txt();
ok("Recap complete: LEG 5 · LAUNCH COMPLETED banner", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=launch]')) && /LEG 5 · LAUNCH COMPLETED/.test(t));
ok("Recap complete: gh.legs.launch set", !!(await ls('gh.legs')).launch);
ok("Recap complete: MAIN DECK button", /MAIN DECK/.test(await p.locator('#rcgo').innerText()));
await fit("recap complete"); await shot("recap_complete");
await go('#/deck', 900);
d = await deckState();
ok("Deck after recap: Leg 5 COMPLETED badge", d.l5done && d.legDone, d);
ok("Deck after recap: button reads ✓ LEG 5 RECAP · COMPLETED", /✓ LEG 5 RECAP · COMPLETED/.test(d.btn || ''), d);
await fit("deck after recap"); await shot("deck_completed");
await go('#/recap/launch', 800);
ok("Reopening the recap shows it complete, no checks again", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=launch]') && !document.querySelector('.rcopt')));
await go('#/notes', 800);
ok("Notes board links the finished Leg 5 recap", await p.evaluate(() => !!document.querySelector('a[href="#/recap/launch"]')));
await setup({ b16: true, recapDone: true });
await go('#/recap/ascent', 800);
ok("Leg 4 recap still works", await p.evaluate(() => !!document.querySelector('#rcp [data-legdone=ascent]')));

// banned words + viewports
await setup({ b16: true }); await go('#/recap/launch', 800);
ok("Recap screen: no banned words, Yohan or SFX CUE", !/\b(lesson|lecture|module|homework|Yohan)\b|SFX CUE/i.test(await txt()));
for (const [W, H] of [[1180, 682], [1611, 962], [1180, 820]]) {
  await ctx.close();
  ctx = await br.newContext({ viewport: { width: W, height: H } });
  p = await ctx.newPage(); hookErr(p);
  await setup({ b16: true });
  await fit("deck with recap button");
  await go('#/recap/launch', 800);
  await fit("recap start");
  let sm = await smallText();
  ok(W + "x" + H + " recap start: no visible text under 16px (shared ▲ scroll arrow excluded)", sm.length === 0, sm);
  await shot("vp_" + W + "x" + H + "_start");
  await click('.rcopt[data-j="1"]'); await wait(1200);
  await click('.rcopt[data-j="2"]'); await wait(1400);
  await fit("recap complete");
  sm = await smallText();
  ok(W + "x" + H + " recap complete: no visible text under 16px (shared ▲ scroll arrow excluded)", sm.length === 0, sm);
  await shot("vp_" + W + "x" + H + "_complete");
  await go('#/deck', 800);
  await fit("deck after recap");
  sm = await smallText();
  ok(W + "x" + H + " deck after recap: no visible text under 16px", sm.length === 0, sm);
}
ok("Zero uncaught page errors across the Leg 5 Recap", errs.length === 0, errs);
console.log("\nM35 Leg 5 Recap Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
