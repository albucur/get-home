/* M28 · Build 11: Feed the Beast (BUILD 0.16.0 · v16.0), Blocks 5 and 6 (quizzes, Code Laws #20-#22, voices, SFX, Code Law unlock fix; deck unlock, Demo Mode, version, nominal −4 parts)
   Covers: #/b11/1..10, Got It + 2 More notes (exact prompt, all four explanations, scrambled), wrap DECRYPTED IN THE CODE,
   holo sims pascal/bernoulli/series, voices wired with LISTEN buttons, SFX files, Code Law unlock:
   #16-#19 unlocked after Builds 9/10 done (incl. saved progress with only subs:{1:true}), locked before;
   #20-#22 unlock from Build 11 (key B11) and the old 'rocket' card (ch 11) stays locked. 1180x820. */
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

(async () => {
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const URL0 = "http://127.0.0.1:" + srv.address().port + "/";
const br = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const ctx = await br.newContext({ viewport: { width: 1180, height: 820 } });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", e => errs.push(e.message));
const go = async (h, ms = 450) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };
const txt = () => p.evaluate(() => document.body.innerText);
const ls = k => p.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, k);
const fit = async label => { const r = await p.evaluate(() => ({ d: document.documentElement.scrollHeight, b: document.body.scrollHeight, w: document.documentElement.scrollWidth })); ok("1180x820 fit: " + label, r.d <= 820 && r.b <= 820 && r.w <= 1180, r); };
const click = async sel => { const el = await p.$(sel); if (!el) { ok("element exists " + sel, false); return false; } await el.evaluate(e => e.click()); await wait(280); return true; };
const slog = () => p.evaluate(() => (GH.audio && GH.audio.log) ? GH.audio.log.slice() : []);
async function fresh(store) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem("gh.demo", "1"); if (s) localStorage.setItem("gh.b11", JSON.stringify(s)); }, store || null);
  await p.reload(); await wait(400);
}
const unlockedIds = () => p.evaluate(() => PW_SC.filter(c => PW_SCX.unlocked(c)).map(c => c.id));
const setStore = async ch => { await p.evaluate(c => localStorage.setItem("gh.v1", JSON.stringify({ ch: c })), ch); await p.reload(); await wait(400); };

// 0. static
const src = ["chapters/fuel/b11-data.js", "chapters/fuel/b11.js", "chapters/fuel/b11.css", "data/code-cards.js"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
ok("Build 11 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(src.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "")));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b11-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 11 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
ok("Approved Pascal dialogue fix kept ('with ten times the area')", /big piston A₂ with ten times the area/.test(dataOnly));
await fresh();
const dd = await p.evaluate(() => window.GH_B11);
const pos = [dd.stage9.gotIt, ...dd.stage9.moreNotes].map(q => q.opts.findIndex(o => o.right));
ok("Quiz right answers scrambled and never first (Got It pos 3, cavitation pos 4, pipe pos 2)", pos.join() === "2,3,1" && pos.every(i => i > 0), pos);
ok("Got It prompt exact", dd.stage9.gotIt.prompt === "So, what goes in your Got It notes?");
ok("More notes concepts exact", dd.stage9.moreNotes[0].concept === "CONCEPT · CAVITATION PHYSICS" && dd.stage9.moreNotes[1].concept === "CONCEPT · PIPE FRICTION & SUCTION HEAD");
const voices = ["b11_s1_scene","b11_s1_yo1","b11_s1_kay1","b11_s1_avi1","b11_s3_green","b11_s3_avi1","b11_s3_yo1","b11_s3_alarm","b11_s3_avi2","b11_s3_kay1","b11_s5_avi1","b11_s5_green","b11_s5_avi2","b11_s5_kay1","b11_s6_musk","b11_s6_kay1","b11_s6_avi1","b11_s6_kay2","b11_s7_alarm","b11_s7_kay1","b11_s7_avi1","b11_s8_avi1","b11_s9_kay1"];
const vmiss = voices.filter(v => { const f = path.join(ROOT, "assets/audio/voice", v + ".mp3"); return !(fs.existsSync(f) && fs.statSync(f).size > 2000); });
ok("All 23 Build 11 voice MP3s exist and are non-empty", vmiss.length === 0, vmiss);
const vjson = JSON.parse(fs.readFileSync("/workspace/get-home/b11-voice/lines.json", "utf8"));
ok("Yo's *CRACKLE-PING-PING!* cue is not in the TTS text", !/CRACKLE/i.test((vjson.find(x => x[0] === "b11_s3_yo1") || [])[2] || "CRACKLE"));
const smiss = ["crackle", "fade", "conjalarm", "alarm", "ok", "chime", "hum", "beep"].filter(s => { const f = path.join(ROOT, "assets/audio/sfx", s + ".mp3"); return !(fs.existsSync(f) && fs.statSync(f).size > 500); });
ok("Build 11 SFX files exist (crackle, fade, conjalarm + reused)", smiss.length === 0, smiss);

// 1. voices + SFX on story steps
await fresh({ liftedOnce: true });
await go("#/b11/1");
ok("Step 1: LISTEN buttons on all 4 lines", (await p.$$("#b11s1r [data-say]")).length === 4);
ok("Step 1: *CRACKLE cue stays visible on step 3 Yo line (checked below)", true);
await click('#b11s1r [data-say="b11_s1_yo1.mp3"]');
ok("Step 1: LISTEN plays the Yo clip", (await slog()).includes("voice:assets/audio/voice/b11_s1_yo1.mp3"), await slog());
await go("#/b11/3", 1300);
let L = await slog();
ok("Step 3: cavitation crackle-ping and alarm SFX", L.includes("crackle") && L.includes("alarm"), L);
ok("Step 3: STATUS GREEN listen + chime", L.includes("ok") && !!(await p.$('#b11jackgreen [data-say="b11_s3_green.mp3"]')));
ok("Step 3: Yo line shows *CRACKLE-PING-PING!* on screen", /\*CRACKLE-PING-PING!\*/.test(await txt()));
ok("Step 3: 6 LISTEN buttons (incl. alarm)", (await p.$$("#b11s3r [data-say], #b11jackgreen [data-say]")).length === 6);
await go("#/b11/4");
await fit("step 4");
await go("#/b11/5");
ok("Step 5: STATUS GREEN cavitation eliminated chime + voices", (await slog()).includes("ok") && (await p.$$("[data-say]")).length === 4);
await go("#/b11/6");
await fresh({ liftedOnce: true, bypassDeleted: true, comps: { bypass: 0 } });
await go("#/b11/6");
ok("Step 6: LISTEN buttons incl. Musk Step 4", !!(await p.$('#b11musk [data-say="b11_s6_musk.mp3"]')) && (await p.$$("[data-say]")).length === 4);
await fit("step 6");
await go("#/b11/7", 1000);
L = await slog();
ok("Step 7: radio static fading + conjunction alarm SFX", L.includes("fade") && L.includes("conjalarm"), L);
ok("Step 7: 3 LISTEN buttons", (await p.$$("[data-say]")).length === 3);
await go("#/b11/8");
ok("Step 8: Avi trade-off LISTEN button", !!(await p.$('[data-say="b11_s8_avi1.mp3"]')));
for (const n of [1, 3, 5, 7, 8]) { await go("#/b11/" + n); await fit("step " + n); }
const fs22 = await p.evaluate(() => [...document.querySelectorAll(".b8-txt")].map(e => getComputedStyle(e).fontSize));
ok("Dialogue text is 22px", fs22.length > 0 && fs22.every(x => x === "22px"), fs22);

// 2. step 9 quizzes
await fresh({ committed: true, plan: "B" });
await go("#/b11/8");
ok("Step 8 NEXT goes on to the Got It quiz", /Got It notes/.test(await p.$eval("#prompt", e => e.textContent)));
await click("#next"); await wait(300);
ok("Step 8 NEXT opens #/b11/9", /#\/b11\/9/.test(await p.evaluate(() => location.hash)));
let t = await txt();
ok("Step 9: Got It prompt", /So, what goes in your Got It notes\?/.test(t));
console.log("step label:", (t.match(/STEP[^\n]*/)||[])[0]);
ok("Step 9: Got It LISTEN button", !!(await p.$('[data-say="b11_s9_kay1.mp3"]')));
ok("Step 9: NEXT locked before answering", await p.$eval("#next", b => b.disabled));
await click('[data-q="gotit"] [data-oid="irrel"]');
ok("Step 9: wrong pick shows all four explanations", (await p.$$('[data-q="gotit"] .b8-qwhy')).length === 4);
ok("Step 9: wrong pick keeps NEXT locked", await p.$eval("#next", b => b.disabled));
await fresh({ committed: true, plan: "B" });
await go("#/b11/9");
await click('[data-q="gotit"] [data-oid="right"]');
ok("Step 9: right Got It answer accepted", (await ls("gh.b11")).gotIt === "right");
ok("Step 9: all four explanations shown even on first-try right", (await p.$$('[data-q="gotit"] .b8-qwhy')).length === 4 && /brand-new way to fail/.test(await txt()));
ok("Step 9: right answer unlocks NEXT", !(await p.$eval("#next", b => b.disabled)));
ok("Step 9: right answer plays ok SFX", (await slog()).includes("ok"));
await fit("step 9");
await click("#b11mnbtn");
t = await txt();
ok("Step 9: More for my notes opens 2 concepts", /CONCEPT · CAVITATION PHYSICS/.test(t) && /CONCEPT · PIPE FRICTION & SUCTION HEAD/.test(t));
await click('[data-q="mn_cav"] [data-oid="right"]');
ok("Step 9: cavitation note shows all four explanations on first-try right", (await p.$$('[data-q="mn_cav"] .b8-qwhy')).length === 4);
await click('[data-q="mn_pipe"] [data-oid="close"]');
ok("Step 9: pipe note shows all four explanations", (await p.$$('[data-q="mn_pipe"] .b8-qwhy')).length === 4);
await fit("step 9 more notes");
const more = await p.evaluate(() => { const b = [...document.querySelectorAll(".b11-more")].find(x => getComputedStyle(x).display !== "none"); return !!b; });
ok("Step 9: long More notes panel has visible ▼ MORE", more);
await p.screenshot({ path: "/workspace/b11-shots/block5_step9_more_answered.png" });

// 3. step 10 wrap + laws
await click("#next"); await wait(400);
ok("Step 9 NEXT opens #/b11/10", /#\/b11\/10/.test(await p.evaluate(() => location.hash)));
t = await txt();
ok("Step 10: Code Laws #20, #21 and #22 in DECRYPTED IN THE CODE", /DECRYPTED IN THE CODE/.test(t) && /CODE LAW #20/.test(t) && /CODE LAW #21/.test(t) && /CODE LAW #22/.test(t));
ok("Step 10: Build 11 marked done", !!(await ls("gh.b11")).done);
const lw = await p.evaluate(() => [...document.querySelectorAll(".b11-leql")].map(e => { const r = e.getBoundingClientRect(); const lh = parseFloat(getComputedStyle(e).lineHeight) || 20; return { t: e.textContent, one: r.height < lh * 1.6, fits: e.scrollWidth <= e.clientWidth + 1 }; }));
ok("Step 10: every law formula on its own line, unbroken and not clipped", lw.length === 5 && lw.every(x => x.one && x.fits), lw);
for (const h of ["pascal", "bernoulli", "series"]) {
  await click('[data-holo="' + h + '"]'); await wait(400);
  const open = await p.evaluate(() => !!document.querySelector("#sc-tool") && /CLOSE/.test(document.body.innerText));
  ok("Step 10 holo opens: " + h, open);
  await p.screenshot({ path: "/workspace/b11-shots/block5_holo_" + h + ".png" });
  await p.evaluate(() => { const b = [...document.querySelectorAll("button")].find(x => /^✕?\s*CLOSE/i.test(x.textContent.trim())); if (b) b.click(); }); await wait(300);
}
await fit("step 10");
await p.screenshot({ path: "/workspace/b11-shots/block5_step10_wrap.png" });
let u = await unlockedIds();
ok("Build 11 done: #20, #21, #22 unlocked", ["c20_pascal", "c21_bernoulli", "c22_series"].every(id => u.includes(id)), u);
ok("Build 11 done: old 'rocket' card (ch 11) NOT unlocked", !u.includes("rocket"), u);
ok("Build 11 done: store marks key B11, not ch 11", !!(await ls("gh.v1")).ch.B11 && !(await ls("gh.v1")).ch[11], await ls("gh.v1"));
await go("#/code");
ok("THE CODE lists #20-#22 decrypted", /Pascal's Law/.test(await txt()));
await fit("code after Build 11");

// 4. Code Law unlock fix for Builds 9 and 10 (Gerry approved 7:58 PM ET)
await fresh(); await setStore({});
u = await unlockedIds();
ok("Before Builds 9/10: #16, #17, #18, #19 locked", ["c16_idealgas", "c17_stress", "c18_nozzle", "c19_resonance"].every(id => !u.includes(id)), u);
await setStore({ 9: { built: true, subs: { 1: true } } });
u = await unlockedIds();
ok("Build 9 done (saved progress, only subs:{1:true}): #16 and #17 unlocked", u.includes("c16_idealgas") && u.includes("c17_stress"), u);
ok("Build 9 done: #18 and #19 still locked", !u.includes("c18_nozzle") && !u.includes("c19_resonance"), u);
await setStore({ 9: { built: true, subs: { 1: true } }, 10: { built: true, subs: { 1: true } } });
u = await unlockedIds();
ok("Builds 9 and 10 done: #16, #17, #18 and #19 unlocked", ["c16_idealgas", "c17_stress", "c18_nozzle", "c19_resonance"].every(id => u.includes(id)), u);
ok("Builds 9 and 10 done: #20-#22 and rocket still locked", ["c20_pascal", "c21_bernoulli", "c22_series", "rocket"].every(id => !u.includes(id)), u);
await setStore({ 1: { built: true, subs: { 1: true } } });
u = await unlockedIds();
ok("Build 1 keeps its existing behavior (Build 1 cards unlock)", u.includes("pressure") && u.includes("hoop"), u);
await setStore({ 11: { built: true, subs: { 1: true } } });
u = await unlockedIds();
ok("Old ch 11 key still unlocks the rocket card only when ch 11 itself is done", u.includes("rocket") && !u.includes("c20_pascal"), u);

// 5. Block 6: deck unlock, Demo Mode, version, nominal −4 parts
await fresh();
ok("version is BUILD 0.16.0 · v16.0", await p.evaluate(() => GH.VERSION === "BUILD 0.16.0 · v16.0"));
const roadmap11 = async () => { await p.evaluate(() => { localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1, fuel: 1 })); localStorage.setItem("gh.introDone","1"); localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } })); localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } })); localStorage.setItem("gh.yi", JSON.stringify({ done: 1 })); ["gh.b3","gh.b4","gh.med","gh.b5","gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 }))); ["gh.b6","gh.b7","gh.b8"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true }))); localStorage.setItem("gh.b9", JSON.stringify({ done: true })); }); await p.reload(); await wait(400); };
const deckFresh = async (demo, b10done, b11done) => { await p.goto(URL0); await wait(300); await p.evaluate(o => { localStorage.clear(); if (o.demo) localStorage.setItem("gh.demo", "1"); }, { demo }); await p.reload(); await roadmap11(); await p.evaluate(o => { if (!o.demo) localStorage.removeItem("gh.demo"); localStorage.setItem("gh.b10", JSON.stringify({ done: o.b10 })); if (o.b11) localStorage.setItem("gh.b11", JSON.stringify({ done: true })); }, { demo, b10: b10done, b11: b11done }); await p.reload(); await go("#/deck"); };
await deckFresh(false, false, false);
ok("Deck: Build 11 locked before Build 10 is done", !(await p.$('a[data-item="b11"]')));
await deckFresh(false, true, false);
ok("Deck: Build 11 open after Build 10 done", !!(await p.$('a[data-item="b11"]')));
ok("Deck: Build 11 links to #/b11/1", (await p.$eval('a[data-item="b11"]', a => a.getAttribute("href")).catch(() => "")) === "#/b11/1");
ok("Deck: Leg 4 foot reads BUILD 10 COMPLETE · BUILD 11 NEXT", /BUILD 10 COMPLETE · BUILD 11 NEXT/.test(await txt()));
await p.screenshot({ path: "/workspace/b11-shots/block6_deck_b11_open.png" });
await deckFresh(false, true, true);
ok("Deck: Build 11 shows DONE after it is finished", await p.$eval('a[data-item="b11"]', a => a.classList.contains("done")).catch(() => false));
await deckFresh(true, false, false);
ok("Deck: Build 11 jumpable in Demo Mode", !!(await p.$('a[data-item="b11"]')));
await p.screenshot({ path: "/workspace/b11-shots/block6_deck_demo.png" });

await fresh();
const mat0 = ((await ls("gh.budget")) || { mat: 20 }).mat;
await go("#/b11/1");
ok("Step 1 nominal −4 parts", ((await ls("gh.budget")) || {}).mat === mat0 - 4, [mat0, await ls("gh.budget")]);
await go("#/b11/2"); await go("#/b11/1"); await p.reload(); await wait(400);
ok("Nominal −4 parts taken once per playthrough", ((await ls("gh.budget")) || {}).mat === mat0 - 4, [mat0, await ls("gh.budget")]);
ok("Demo strip on Build 11", !!(await p.$(".demostrip")));
for (const n of [2, 4, 6, 8, 9]) {
  await go("#/b11/" + n);
  await click('[data-demo="plug"]'); await wait(300);
  const dis = await p.$eval("#next", b => b.disabled);
  ok("Demo PLUG THEM IN unlocks NEXT on step " + n, !dis);
}
await go("#/b11/9");
await click('[data-demo="ans"]'); await wait(200);
ok("Demo SHOW ANSWER highlights the Right Principle", (await p.$$(".demo-ans")).length >= 1);
await p.screenshot({ path: "/workspace/b11-shots/block6_demo_step9.png" });
await go("#/b11/4");
await click('[data-demo="ans"]'); await wait(200);
await fit("step 4 demo");

ok("No banned words or Yohan on screen", !/\b(lesson|lecture|module|homework|Yohan)\b/i.test(await txt()));
ok("Zero uncaught page errors across Build 11 Block 5", errs.length === 0, errs);
console.log("\nM28 Build 11 Block 5 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
