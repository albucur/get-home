/* M33 · Build 15: Go / No-Go (Leg 5), staging only. Build 15 ends at the launch; everything after launch is Build 16.
   Covers: #/b15/1..9, cabin pods, Flight Readiness Board (six budgets) + Risk Review #3 (R-13 when Build 14 chose A),
   fault tree 0.05 x 0.05 = 0.0025, five Musk steps, T-8:00 anomaly and independent check, HOLD & PURGE / LAUNCH / SCRUB
   and the 12 minute purge, KAY "noted" and Dad on the intercom (Message lamp dark), Got It (split) + 1 More note,
   launch + Code Law #29, no parts cost, Leg 5 deck unlock/footer, Demo Mode, hand play, banned words, 16px floor,
   three viewports. */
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
const SHOTS = "/workspace/get-home/overnight-dec21/b15-shots/m33";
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
const go = async (h, ms = 450) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };
const txt = () => p.evaluate(() => document.body.innerText);
const ls = k => p.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, k);
const fit = async label => { const r = await p.evaluate(() => ({ d: document.documentElement.scrollHeight, b: document.body.scrollHeight, w: document.documentElement.scrollWidth, W: innerWidth, H: innerHeight })); ok(r.W + "x" + r.H + " fit: " + label, r.d <= r.H && r.b <= r.H && r.w <= r.W + 1, r); };
const click = async sel => { const el = await p.$(sel); if (!el) { ok("element exists " + sel, false); return false; } await el.evaluate(e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }))); await wait(280); return true; };
const nextOn = () => p.$eval("#next", b => !b.disabled);
const shot = n => p.screenshot({ path: SHOTS + "/" + n + ".png" });
const svgTxt = sel => p.$eval(sel, e => e.textContent).catch(() => "");
const mat = async () => ((await ls("gh.budget")) || {}).mat;
const closePop = async () => { const b = await p.$('[role=dialog] button, #risk-popup button, .gh-riskpop button'); if (b) { await b.evaluate(e => e.click()); await wait(250); } };
const smallText = () => p.evaluate(() => { const out = []; document.querySelectorAll("body *").forEach(e => { const t = [...e.childNodes].filter(c => c.nodeType === 3).map(c => c.textContent.trim()).join(""); if (!t) return; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return; let fs = parseFloat(getComputedStyle(e).fontSize); if (e.ownerSVGElement) { const m = e.getScreenCTM(); if (m) fs *= Math.hypot(m.a, m.b); } if (fs < 15.99) out.push(t.slice(0, 30) + " @" + fs.toFixed(2)); }); return [...new Set(out)]; });
async function fresh(demo = true, ascent = "A") {
  await p.goto(URL0); await wait(300);
  await p.evaluate(o => { localStorage.clear(); if (o.demo) localStorage.setItem("gh.demo", "1"); localStorage.setItem("gh.budget", JSON.stringify({ time: 150, mat: 20 })); if (o.ascent) { localStorage.setItem("gh.b14.ascent", o.ascent); localStorage.setItem("gh.b14", JSON.stringify({ done: true, plan: o.ascent })); } }, { demo, ascent });
  await p.reload(); await wait(400);
}

// 0 static
const src = ["chapters/fuel/b15-data.js", "chapters/fuel/b15.js", "chapters/fuel/b15.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const strip = s => s.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "").replace(/class="/g, "");
ok("Build 15 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(strip(src)));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b15-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 15 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
ok("Build 15 data writes no sound descriptions as SFX CUE", !/SFX CUE/.test(dataOnly));
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("Build 15 files wired in index.html", /b15-data\.js/.test(idx) && /fuel\/b15\.js/.test(idx) && /fuel\/b15\.css/.test(idx));
ok("Art exists: b15_cabin_pods.jpg and b15_liftoff.jpg", fs.existsSync(path.join(ROOT, "assets/art/launch/b15_cabin_pods.jpg")) && fs.existsSync(path.join(ROOT, "assets/art/launch/b15_liftoff.jpg")));
ok("Build 15 has no route past step 9 (ends at launch)", !/#\/b15\/10|b15\/1[0-9]/.test(src));

await fresh();
const dd = await p.evaluate(() => window.GH_B15);
ok("Build 15 data loads", !!dd);
const pos = [dd.stage8.gotIt, ...dd.stage8.moreNotes].map(q => q.opts.findIndex(o => o.right));
ok("Quiz right answers scrambled and never first (" + pos.map(i => i + 1).join(", ") + ")", pos.every(i => i > 0), pos);
ok("Got It Right Principle is the split Build 15 text", dd.stage8.gotIt.opts.find(o => o.right).text === "Verify every anomaly with independent data, and multiply independent backups in a fault tree.");
ok("Got It leaves the energy part to Build 16", !/energy/i.test(JSON.stringify(dd.stage8.gotIt)));
ok("More notes: one concept, fault trees", dd.stage8.moreNotes.length === 1 && dd.stage8.moreNotes[0].concept === "CONCEPT · FAULT TREES");

// 1 cabin
await go("#/b15/1");
let t = await txt();
ok("Step 1: Mom, Dad and the Surgeon in transfer pods", /transfer pods/.test(t) && /Mom, Dad and the Surgeon/.test(t));
ok("Step 1: Yo in his flight seat", /\bYO\b/.test(t) && /flight seat/.test(t));
ok("Step 1: bracketed sound cue [cabin hum]", /\[cabin hum\]/.test(t));
ok("Step 1: header LEG 5 · LAUNCH / GO / NO-GO", /LEG 5 · LAUNCH/.test(t) && /GO \/ NO-GO/.test(t));
ok("Step 1: cabin art shown", await p.$eval(".b8-art img", i => /b15_cabin_pods/.test(i.src) && i.naturalWidth > 0).catch(() => false));
ok("Parts: Build 15 charges no parts (20 stays 20)", (await mat()) === 20, await mat());
await fit("step 1"); await shot("s1");

// 2 board
await go("#/b15/2");
ok("Step 2: NEXT locked at start", !(await nextOn()));
let s = await svgTxt("#b15board");
for (const b of ["SOLS", "PARTS", "MASS", "POWER", "FUEL", "RISK LOG"]) ok("Step 2: board shows " + b, s.includes(b));
ok("Step 2: RISK REVIEW #3 on the board", /RISK REVIEW #3/.test(s));
ok("Step 2: review button disabled before budgets", await p.$eval("#b15review", b => b.disabled).catch(() => true));
for (const b of ["sols", "parts", "mass"]) await click('[data-bud="' + b + '"]');
ok("Step 2: NEXT locked after three budgets", !(await nextOn()));
for (const b of ["power", "fuel", "risk"]) await click('[data-bud="' + b + '"]');
ok("Step 2: review button enabled after all six budgets", !(await p.$eval("#b15review", b => b.disabled).catch(() => true)));
ok("Step 2: NEXT still locked before Risk Review #3", !(await nextOn()));
await click("#b15review");
t = await txt();
ok("Step 2: R-13 Tight ascent pitch margin OPEN when Build 14 chose A", !!(await p.$("#b15r13")) && /Tight ascent pitch margin/.test(t) && /OPEN/.test(t));
s = await svgTxt("#b15board");
ok("Step 2: Risk Log tile counts R-13", /1 CARD/.test(s), s.slice(0, 200));
ok("Step 2: NEXT unlocked after budgets and review", await nextOn());
await fit("step 2"); await shot("s2");
await fresh(true, "B"); await go("#/b15/2");
for (const b of ["sols", "parts", "mass", "power", "fuel", "risk"]) await click('[data-bud="' + b + '"]');
await click("#b15review");
ok("Step 2: no R-13 when Build 14 chose B", !(await p.$("#b15r13")));

// 3 fault tree
await fresh(); await go("#/b15/3");
ok("Step 3: NEXT locked at start", !(await nextOn()));
await click("#b15single");
s = (await svgTxt("#b15fault")).replace(/\s+/g, " ");
ok("Step 3: one sensor only gives 0.05", /= 0\.05/.test(s) && /5 TIMES IN 100/.test(s), s.slice(-200));
ok("Step 3: NEXT locked after one mode", !(await nextOn()));
await click("#b15backup");
s = (await svgTxt("#b15fault")).replace(/\s+/g, " ");
ok("Step 3: backup gives 0.05 × 0.05 = 0.0025", /0\.05 × 0\.05 = 0\.0025/.test(s), s.slice(-200));
ok("Step 3: formula on the fault tree", /P\(BOTH FAIL\) = P\(A FAILS\) × P\(B FAILS\)/.test(s));
ok("Step 3: NEXT unlocked after both modes", await nextOn());
await fit("step 3"); await shot("s3");

// 4 five steps
await go("#/b15/4");
ok("Step 4: NEXT locked at start", !(await nextOn()));
s = await svgTxt("#b15musk");
for (const it of ["Ownerless pre-chill hold", "calibration heater plug", "Purge sequence", "Test timing", "Closed-loop guidance"]) ok("Step 4: five steps item “" + it + "”", s.toLowerCase().includes(it.toLowerCase()), s.slice(0, 300));
ok("Step 4: Avi runs them unprompted", /UNPROMPTED/.test(s) || /unprompted|Nobody asked/i.test(await txt()));
const mk = await p.$$("[data-musk]");
ok("Step 4: five tappable steps", mk.length === 5, mk.length);
for (let i = 0; i < 4; i++) { await mk[i].evaluate(e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }))); await wait(200); }
ok("Step 4: NEXT locked after four steps", !(await nextOn()));
await mk[4].evaluate(e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }))); await wait(200);
ok("Step 4: NEXT unlocked after all five", await nextOn());
await fit("step 4"); await shot("s4");

// 5 anomaly
await go("#/b15/5");
t = await txt();
ok("Step 5: [Master Caution] bracketed cue", /\[Master Caution\]/.test(t));
ok("Step 5: sensor #3 reads −42 °C", /−42 °C/.test(t));
ok("Step 5: NEXT locked at start", !(await nextOn()));
ok("Step 5: frost camera disabled before checks", await p.$eval("#b15cam", b => b.disabled));
await click("#b15chk1"); await click("#b15chk2");
s = await svgTxt("#b15sens");
ok("Step 5: sensors #1 and #2 read normal (−18, −19 °C)", /−18/.test(s) && /−19/.test(s));
ok("Step 5: frost camera enabled after both checks", !(await p.$eval("#b15cam", b => b.disabled)));
ok("Step 5: NEXT locked before camera", !(await nextOn()));
await click("#b15cam");
s = await svgTxt("#b15sens");
ok("Step 5: camera shows real frost plug on Valve #3", /FROST PLUG ON VALVE #3/.test(s) && /REAL/.test(s));
ok("Step 5: NEXT unlocked after camera", await nextOn());
await fit("step 5"); await shot("s5");

// 6 call
await go("#/b15/6");
const calls = await p.$$eval("[data-call]", bs => bs.map(b => b.textContent.trim()));
ok("Step 6: buttons HOLD & PURGE / LAUNCH / SCRUB", calls.join("|") === "HOLD & PURGE|LAUNCH|SCRUB", calls);
await click('[data-call="launch"]');
ok("Step 6: LAUNCH explained as wrong, NEXT locked", /real fault/.test(await txt()) && !(await nextOn()));
await click('[data-call="scrub"]');
ok("Step 6: SCRUB explained as wrong, NEXT locked", /scrub gives up the window/.test(await txt()) && !(await nextOn()));
await click('[data-call="hold"]');
s = await svgTxt("#b15call");
ok("Step 6: chart has SEAL SAFE ABOVE −20 °C line", /SEAL SAFE ABOVE −20 °C/.test(s));
ok("Step 6: NEXT locked before purge", !(await nextOn()));
await click("#b15purge"); await wait(5200);
s = (await svgTxt("#b15call")).replace(/\s+/g, " ");
ok("Step 6: 12 minute purge completes", /12 OF 12 MIN/.test(s) && /FROST PLUG CLEARED/.test(s), s.slice(-200));
ok("Step 6: seal warms above −20 °C after purge", /[-−]19\.\d °C/.test(s), s.slice(-200));
ok("Step 6: NEXT unlocked after purge", await nextOn());
await fit("step 6"); await shot("s6");

// 7 noted + Dad intercom
await go("#/b15/7");
t = await txt();
ok("Step 7: KAY “Do not write “noted”, Avi.”", /Do not write .noted., Avi\./.test(t) && /Flight Director wrote .Noted./.test(t));
ok("Step 7: Dad intercom “are those… methane turbopumps I hear…?”", /DAD · INTERCOM/.test(t) && /methane turbopumps I hear/.test(t));
ok("Step 7: Avi “we worked the problem.”", /We worked the problem\./.test(t));
ok("Step 7: Dad “That’s my kid. Go fly it home.”", /That’s my kid\. Go fly it home\./.test(t));
ok("Step 7: Yo “HOO-YAH!”", /HOO-YAH!/.test(t));
ok("Step 7: [intercom click] cue", /\[intercom click\]/.test(t));
const lamp = await p.$eval(".lamp.msg", e => getComputedStyle(e).backgroundColor + "|" + e.className).catch(() => "none");
ok("Step 7: white Message lamp stays dark (" + lamp + ")", !/\bon\b|lit/.test(lamp));
await fit("step 7"); await shot("s7");

// 8 Got It
await go("#/b15/8");
ok("Step 8: NEXT locked before Got It", !(await nextOn()));
await click('[data-q="gotit"] .b8-qopt:not([data-oid="right"])');
ok("Step 8: wrong answer keeps NEXT locked", !(await nextOn()));
await click('[data-q="gotit"] .b8-qopt[data-oid="right"]');
ok("Step 8: right answer unlocks NEXT", await nextOn());
ok("Step 8: b15_gotit filed", !!(await ls("gh.notes") || {}).b15_gotit);
await click("#b15mnbtn");
ok("Step 8: More note opens", (await p.$$('[data-q="mn_ft"] .b8-qopt')).length === 4);
await fit("step 8"); await shot("s8");

// 9 launch
await go("#/b15/9");
t = await txt();
ok("Step 9: launch art shown", await p.$eval(".b8-art img", i => /b15_liftoff/.test(i.src) && i.naturalWidth > 0).catch(() => false));
ok("Step 9: [engine roar] [liftoff] cues", /\[engine roar\]/.test(t) && /\[liftoff\]/.test(t));
ok("Step 9: Code Law #29 Fault Trees", /CODE LAW #29/.test(t) && /Fault Trees/.test(t) && /0\.05 × 0\.05 = 0\.0025/.test(t));
ok("Step 9: bridge to Build 16", /Next: Build 16/.test(t));
ok("Step 9: no climb, rendezvous, spin or LEO content (Build 16)", !/rendezvous|spin up|LEO insertion|aerobrak/i.test(t));
ok("Step 9: Build 15 marked done", !!((await ls("gh.b15")) || {}).done);
ok("Parts: still no parts charged", (await mat()) === 20, await mat());
await fit("step 9"); await shot("s9");

// demo
await fresh();
await go("#/b15/1");
ok("Demo strip on Build 15", !!(await p.$(".demostrip")));
for (const n of [2, 3, 4, 5, 6]) {
  await go("#/b15/" + n);
  await click('[data-demo="plug"]'); await wait(300); await closePop();
  ok("Demo PLUG THEM IN unlocks NEXT on step " + n, await nextOn());
}
await go("#/b15/8");
await click('[data-demo="ans"]'); await wait(200);
ok("Demo SHOW ANSWER highlights the Right Principle", (await p.$$(".demo-ans")).length >= 1);

// hand play without Demo
await fresh(false);
ok("Hand play: Demo off", !(await p.$(".demostrip")));
await go("#/b15/1"); await click("#next");
ok("Hand play: step 1 to 2", /#\/b15\/2/.test(await p.evaluate(() => location.hash)));
for (const b of ["sols", "parts", "mass", "power", "fuel", "risk"]) await click('[data-bud="' + b + '"]');
await click("#b15review"); await click("#next");
ok("Hand play: step 2 to 3", /#\/b15\/3/.test(await p.evaluate(() => location.hash)));
await click("#b15single"); await click("#b15backup"); await click("#next");
ok("Hand play: step 3 to 4", /#\/b15\/4/.test(await p.evaluate(() => location.hash)));
const mk2 = await p.$$("[data-musk]"); for (const m of mk2) { await m.evaluate(e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }))); await wait(150); }
await click("#next");
ok("Hand play: step 4 to 5", /#\/b15\/5/.test(await p.evaluate(() => location.hash)));
await click("#b15chk1"); await click("#b15chk2"); await click("#b15cam"); await click("#next");
ok("Hand play: step 5 to 6", /#\/b15\/6/.test(await p.evaluate(() => location.hash)));
await click('[data-call="hold"]'); await click("#b15purge"); await wait(5200); await click("#next");
ok("Hand play: step 6 to 7", /#\/b15\/7/.test(await p.evaluate(() => location.hash)));
await click("#next");
ok("Hand play: step 7 to 8", /#\/b15\/8/.test(await p.evaluate(() => location.hash)));
await click('[data-q="gotit"] .b8-qopt[data-oid="right"]'); await click("#next");
ok("Hand play: step 8 to 9", /#\/b15\/9/.test(await p.evaluate(() => location.hash)));
ok("Hand play: Build 15 done after step 9", !!((await ls("gh.b15")) || {}).done);
await click("#next"); await wait(500);
ok("Hand play: end returns to Main Deck", /#\/deck/.test(await p.evaluate(() => location.hash)));

// deck
const deckFresh = async (demo, b14, b15) => {
  await p.goto(URL0); await wait(300);
  await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.evaluate(o => {
    localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1, fuel: 1, ascent: 1 }));
    localStorage.setItem("gh.introDone", "1");
    localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
    localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
    localStorage.setItem("gh.yi", JSON.stringify({ done: 1 }));
    ["gh.b3", "gh.b4", "gh.med", "gh.b5", "gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 })));
    ["gh.b6", "gh.b7", "gh.b8", "gh.b9", "gh.b10", "gh.b11", "gh.b12", "gh.b13"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true })));
    if (o.b14) localStorage.setItem("gh.b14", JSON.stringify({ done: true }));
    if (o.b15) localStorage.setItem("gh.b15", JSON.stringify({ done: true }));
    if (o.demo) localStorage.setItem("gh.demo", "1");
  }, { demo, b14, b15 });
  await p.reload(); await go("#/deck", 700);
};
await deckFresh(false, false, false);
ok("Deck: Build 15 locked before Build 14 is done", !(await p.$('a[data-item="b15"]')));
await deckFresh(false, true, false);
ok("Deck: Build 15 open after Build 14", !!(await p.$('a[data-item="b15"]')));
ok("Deck: Build 15 links to #/b15/1", (await p.$eval('a[data-item="b15"]', a => a.getAttribute("href")).catch(() => "")) === "#/b15/1");
ok("Deck: Leg 5 foot reads BUILD 14 COMPLETE · BUILD 15 NEXT", /BUILD 14 COMPLETE · BUILD 15 NEXT/.test(await txt()));
await shot("deck_open");
await deckFresh(false, true, true);
ok("Deck: Build 15 shows DONE after it is finished", await p.$eval('a[data-item="b15"]', a => a.classList.contains("done")).catch(() => false));
ok("Deck: Leg 5 foot reads BUILD 15 COMPLETE · BUILD 16 NEXT", /BUILD 15 COMPLETE · BUILD 16 NEXT/.test(await txt()));
await deckFresh(true, false, false);
ok("Deck: Build 15 jumpable in Demo Mode", !!(await p.$('a[data-item="b15"]')));
ok("Deck: Leg 5 Recap button is jumpable in Demo Mode (Leg 5 Recap added with Build 16; was: no Leg 5 Recap yet)", !!(await p.$('[data-recap="launch"]')));

// banned words
for (let n = 1; n <= 9; n++) {
  await fresh(); await go("#/b15/" + n);
  ok("Step " + n + ": no banned words, Yohan or SFX CUE on screen", !/\b(lesson|lecture|module|homework|Yohan)\b|SFX CUE/i.test(await txt()));
}

// other viewports + 16px floor
for (const [W, H] of [[1180, 682], [1611, 962], [1180, 820]]) {
  await ctx.close();
  ctx = await br.newContext({ viewport: { width: W, height: H } });
  p = await ctx.newPage(); hookErr(p);
  for (let n = 1; n <= 9; n++) {
    await fresh(); await go("#/b15/" + n, 600);
    const plug = await p.$('[data-demo="plug"]'); if (plug && n > 1) { await click('[data-demo="plug"]'); await closePop(); }
    await fit("step " + n);
    const sm = await smallText();
    ok(W + "x" + H + " step " + n + ": no visible text under 16px", sm.length === 0, sm);
    await shot("vp_" + W + "x" + H + "_s" + n);
  }
}
ok("Zero uncaught page errors across Build 15", errs.length === 0, errs);
console.log("\nM33 Build 15 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
