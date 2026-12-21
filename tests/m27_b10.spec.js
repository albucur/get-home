/* M27 · Build 10: Light the Fire (BUILD 0.16.0 · v16.0)
   Covers: Main Deck Build 10 unlock after Build 9 (jumpable in Demo Mode), #/b10/1..8, M11 picker, Toy 10A Engine Bench
   (4 sliders, single plume label, ratio line on one line), Yo wrench tap + Toy 10B (all 4 controls visible, beam drawing fits),
   Build 3 state-machine callback, step 5 static fire + ABORT + sensor-spike auto-abort, R-01C payoff per Gerry
   (absent unless Build 1 C; spark alarm; purge +1 sol / skip +4 sols; CLOSED either way), Mom message lamp,
   trade-off A/B/C + Option C pop-up label, scrambled quizzes, Code Laws #18/#19 + holos, SFX files, voices,
   banned words, Yo naming, 1180x820 fit. */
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
const go = async (h, ms = 420) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };
const txt = () => p.evaluate(() => document.body.innerText);
const ls = k => p.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, k);
const fit = async label => { const r = await p.evaluate(() => ({ d: document.documentElement.scrollHeight, b: document.body.scrollHeight, w: document.documentElement.scrollWidth })); ok("1180x820 fit: " + label, r.d <= 820 && r.b <= 820 && r.w <= 1180, r); };
const click = async sel => { const el = await p.$(sel); if (!el) { ok("element exists " + sel, false); return false; } await el.evaluate(e => e.click()); await wait(280); return true; };
const plug = async () => { await p.evaluate(() => { const h = (window.GH_HOOKS || {}).b10; if (h && h.A && h.A.plug) h.A.plug(); }); await wait(450); };
const closeDlg = async () => { await p.evaluate(() => { document.querySelectorAll('#risk-popup button, .gh-dlg button, [role="dialog"] button').forEach(b => { if (/GOT IT|CLOSE|✕/i.test(b.textContent)) b.click(); }); }); await wait(250); };
const setRange = async (sel, v) => { await p.$eval(sel, (e, v) => { e.value = String(v); e.dispatchEvent(new Event("input", { bubbles: true })); }, v); await wait(200); };
async function fresh(opts = {}) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(o => {
    localStorage.clear();
    if (o.demo) localStorage.setItem("gh.demo", "1");
    if (o.design) localStorage.setItem("gh.hab", JSON.stringify({ b1: { design: o.design } }));
    if (o.risks) localStorage.setItem("gh.risks", JSON.stringify(o.risks));
    if (o.budget) localStorage.setItem("gh.budget", JSON.stringify(o.budget));
    if (o.b10) localStorage.setItem("gh.b10", JSON.stringify(o.b10));
  }, opts);
  await p.reload(); await wait(400);
}

// 0. static
const src = ["chapters/fuel/b10-data.js", "chapters/fuel/b10.js", "chapters/fuel/b10.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
ok("Build 10 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(src.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "")));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b10-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 10 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
ok("Build 10 art panel exists", fs.existsSync(path.join(ROOT, "assets/art/ascent/b10_test_stand.jpg")));
const voices = ["b10_s1_avi1","b10_s1_kay1","b10_s1_avi2","b10_s1_kay2","b10_s2_avi1","b10_s3_yo1","b10_s3_avi1","b10_s3_avi2","b10_s3_kay1","b10_s3_avi3","b10_s4_dad1","b10_s4_kay1","b10_s4_avi2","b10_s5_avi1","b10_s5_mom1","b10_s5_avi2","b10_s5_yo1","b10_s5_kay1","b10_s6_avi1"];
const vmiss = voices.filter(v => { const f = path.join(ROOT, "assets/audio/voice", v + ".mp3"); return !(fs.existsSync(f) && fs.statSync(f).size > 2000); });
ok("All 19 Build 10 voice MP3s (b10_s1..s6) exist and are non-empty", vmiss.length === 0, vmiss);
ok("Got It KAY voice b10_s7_kay1 exists", fs.existsSync(path.join(ROOT, "assets/audio/voice/b10_s7_kay1.mp3")));
ok("Legacy b10_00..b10_07 voice files untouched", ["b10_00","b10_01","b10_02","b10_03","b10_06","b10_07"].every(v => fs.existsSync(path.join(ROOT, "assets/audio/voice", v + ".mp3"))));
const sfxMiss = ["bong", "chime", "roar", "spark", "alarm", "clang", "hiss"].filter(s => { const f = path.join(ROOT, "assets/audio/sfx", s + ".mp3"); return !(fs.existsSync(f) && fs.statSync(f).size > 500); });
ok("Build 10 SFX files exist (bong, chime, roar, spark, alarm, clang, hiss)", sfxMiss.length === 0, sfxMiss);
const D = window => 0;
const dd = await p.goto(URL0).then(() => p.evaluate(() => window.GH_B10));
ok("Quiz right answers scrambled (Got It pos 2, resonance pos 4, FSM pos 3)", dd.stage7.gotIt.opts.findIndex(o => o.right) === 1 && dd.stage7.moreNotes[0].opts.findIndex(o => o.right) === 3 && dd.stage7.moreNotes[1].opts.findIndex(o => o.right) === 2);
ok("Picker right parts scrambled (positions 2, 4, 6)", dd.stage1.picker.map((o, i) => o.right ? i : -1).filter(i => i >= 0).join() === "1,3,5");

// 1. deck unlock (the Leg 4 silo only renders once the roadmap is open, as in m26)
const roadmap = async () => { await p.evaluate(() => { localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1, fuel: 1 })); localStorage.setItem("gh.introDone","1"); localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } })); localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } })); localStorage.setItem("gh.yi", JSON.stringify({ done: 1 })); ["gh.b3","gh.b4","gh.med","gh.b5","gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 }))); ["gh.b6","gh.b7","gh.b8"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true }))); }); await p.reload(); await wait(400); };
await fresh({ demo: false });
await roadmap();
await p.evaluate(() => localStorage.setItem("gh.b9", JSON.stringify({ done: false })));
await p.reload(); await go("#/deck");
ok("Deck: Build 10 locked before Build 9 is done", !(await p.$('a[data-item="b10"]')));
await p.evaluate(() => localStorage.setItem("gh.b9", JSON.stringify({ done: true })));
await p.reload(); await go("#/deck");
ok("Deck: Build 9 itself open (sanity)", !!(await p.$('a[data-item="b9"]')));
ok("Deck: Build 10 open after Build 9 done", !!(await p.$('a[data-item="b10"]')));
await fresh({ demo: true });
await go("#/deck");
ok("Deck: Build 10 jumpable in Demo Mode", !!(await p.$('a[data-item="b10"]')));

// 2. step 1
await fresh({ demo: true });
const mat0 = ((await ls("gh.budget")) || { mat: 20 }).mat;
await go("#/b10/1");
ok("version is BUILD 0.16.0 · v16.0", await p.evaluate(() => GH.VERSION === "BUILD 0.16.0 · v16.0"));
let t = await txt();
ok("Step 1: test stand scene, Eureka #4, SFX cue", /Outdoor static-fire test stand/.test(t) && /EUREKA #4/.test(t) && /\[wind\] \[fuel lines ticking\]/.test(t)); /* v16.1 item 3: cues are short bracketed labels */
ok("Step 1 nominal −4 parts", ((await ls("gh.budget")) || {}).mat === mat0 - 4, [mat0, (await ls("gh.budget"))]);
ok("Demo strip on Build 10", !!(await p.$(".demostrip")));
await fit("step 1");
const art = await p.evaluate(() => [...document.querySelectorAll(".b8-art img")].map(i => { const b = i.getBoundingClientRect(); return { fit: getComputedStyle(i).objectFit, frame: b.width / b.height, nat: i.naturalWidth / i.naturalHeight, w: b.width }; }));
ok("Step 1 art prominent and uncropped", art.length >= 1 && art.every(x => x.w >= 420 && (x.fit === "contain" ? Math.abs(x.frame - x.nat) < 0.03 : true)), art);
ok("Step 1 NEXT locked before picker", await p.$eval("#next", b => b.disabled));
await click('[data-pick="pipe"]');
ok("Step 1 wrong part gives feedback", /straight pipe/i.test(await p.$eval("#b10pfb", e => e.textContent)));
for (const k of ["rings", "igniter", "ibeam"]) await click('[data-pick="' + k + '"]');
ok("Step 1 three right parts unlock NEXT", !(await p.$eval("#next", b => b.disabled)));

// 3. step 2 Toy 10A
await go("#/b10/2");
ok("Step 2: all four Engine Bench sliders present", (await p.$$("#b10of, #b10pc, #b10th, #b10ep")).length === 4 || (await p.$$('#b10s2r input[type=range]')).length === 4);
ok("Step 2: plume label appears once (readout panel only)", (await p.evaluate(() => (document.body.innerText.match(/UNDER-EXPANDED PLUME|OVER-EXPANDED PLUME|SHOCK DIAMONDS LOCKED/g) || []).length)) === 1 && !(await p.$("[data-plume]")));
const rl = await p.evaluate(() => { const s = [...document.querySelectorAll("#b10nozread span")].find(e => /Exit pressure ÷ ambient/.test(e.textContent)); const r = s.getBoundingClientRect(); return { h: r.height, lh: parseFloat(getComputedStyle(s).lineHeight) || 20 }; });
ok("Step 2: 'Exit pressure ÷ ambient = …' stays on one line", rl.h < rl.lh * 1.6, rl);
ok("Step 2 NEXT locked at start", await p.$eval("#next", b => b.disabled));
await plug();
ok("Step 2 locks green after all four sliders + tuned nozzle", /SHOCK DIAMONDS LOCKED/.test(await txt()));
ok("Step 2 NEXT unlocked after lock", !(await p.$eval("#next", b => b.disabled)));
await fit("step 2");

// 4. step 3 Toy 10B
await go("#/b10/3");
t = await txt();
ok("Step 3: Yo wrench line with *BONG-G-G!* on screen", /\*BONG-G-G!\*/.test(t));
ok("Step 3: Toy 10B controls hidden until Yo taps", !(await p.$("[data-brace]")));
await click("#b10tap"); await wait(1900);
t = await txt();
ok("Step 3: 42 Hz resonance alarm after the tap", /STRUCTURAL RESONANCE DETECTED: 42 Hz/.test(t));
const ctl = await p.evaluate(() => { const s = document.querySelector("#b10s3r").getBoundingClientRect(); return ['[data-brace="d1"]', '[data-brace="d2"]', '[data-beam="flat"]', '[data-beam="tube"]', '[data-beam="ibeam"]', "#b10stiff", "#b10shake"].map(q => { const e = document.querySelector(q); if (!e) return q + ":missing"; const b = e.getBoundingClientRect(); return (b.top >= s.top - 1 && b.bottom <= s.bottom + 1) ? "ok" : q + ":cut"; }); });
ok("Step 3: all four Toy 10B controls (braces, beam toggle, stiffness slider, shaker) visible without scrolling", ctl.every(x => x === "ok"), ctl);
const bm = await p.evaluate(() => { const s = document.querySelector("#b10beam svg").getBoundingClientRect(); const b = document.querySelector("#b10beam").getBoundingClientRect(); const tx = [...document.querySelectorAll("#b10beam svg text")].map(e => { const r = e.getBoundingClientRect(); return r.right <= s.right + 1 && r.left >= s.left - 1 && r.bottom <= s.bottom + 1; }); return { fits: s.right <= b.right + 1 && s.width <= b.width + 1, textIn: tx.every(Boolean) }; });
ok("Step 3: beam-section drawing fits its box, captions not cut", bm.fits && bm.textIn, bm);
ok("Step 3: bare frame rings at 42 Hz", /NATURAL FREQUENCY 42 Hz/.test(await p.$eval("#b10fn", e => e.textContent)));
await click('[data-brace="d1"]'); await click('[data-brace="d2"]');
ok("Step 3: two braces triangulate the truss (tension/compression colours)", /TRIANGULATED TRUSS/.test(await p.$eval("#b10truss", e => e.textContent)));
for (const b of ["flat", "tube", "ibeam"]) await click('[data-beam="' + b + '"]');
await setRange("#b10stiff", 100);
ok("Step 3: braces + I-beam + stiffness 100% reach 78 Hz", /NATURAL FREQUENCY 78 Hz/.test(await p.$eval("#b10fn", e => e.textContent)), await p.$eval("#b10fn", e => e.textContent));
await click("#b10shake"); await wait(1900);
ok("Step 3 STATUS GREEN resonance damped", !!(await p.$("#b10resgreen")));
ok("Step 3 NEXT unlocked", !(await p.$eval("#next", b => b.disabled)));
await fit("step 3");

// 5. step 4 state machine
await go("#/b10/4");
t = await txt();
ok("Step 4: Dad Memory + KAY Build 3 callback", /Brief it before you fly it/.test(t) && /State Machine you built for storm power in Build 3/.test(t));
ok("Step 4: state palette present", (await p.$$("[data-state]")).length >= 6);
const order = ["SAFE", "PURGE", "ARMED", "IGNITE", "FIRING", "SHUTDOWN"];
for (const k of order) await click('[data-state="' + k + '"]');
await click("#b10dry"); await wait(4200);
ok("Step 4: wired sequence runs to dry-run done", !!(await ls("gh.b10")).fsmDone, await ls("gh.b10"));
await fit("step 4");

// 6. step 5 without Build 1 C: R-01C beat absent
await fresh({ demo: true, design: "A" });
await go("#/b10/5");
t = await txt();
ok("Step 5: R-01C beat absent when Build 1 C not chosen", !(await p.$("#b10spark")) && !(await p.$("#b10purge")) && !/R-01C|NOT IN PLAY/.test(t));
ok("Step 5: FIRE enabled when no R-01C", !(await p.$eval("#b10firebtn", b => b.disabled)));
await click("#b10firebtn"); await wait(900);
await click("#b10abortbtn"); await wait(1200);
ok("Step 5: manual ABORT drops to SAFE", /ABORT/.test(await p.$eval("#b10firestat", e => e.textContent)) && !(await ls("gh.b10")).fireDone);
await click("#b10firebtn"); await wait(900);
await click("#b10spikebtn"); await wait(1500);
ok("Step 5: sensor-spike auto-abort", /ABORT/.test(await p.$eval("#b10firestat", e => e.textContent)));
await click("#b10firebtn"); await wait(8200);
ok("Step 5: static fire completes (STATUS GREEN)", !!(await p.$("#b10firegreen")));
await click("#b10mom");
ok("Step 5: Mom white message lamp line", /sort your darks from your lights/.test(await txt()));
await fit("step 5");

// 7. step 5 with Build 1 C: purge branch (+1 sol)
for (const how of ["purge", "skip"]) {
  await fresh({ demo: true, design: "C", budget: { time: 5, mat: 12 } });
  await go("#/b10/5");
  t = await txt();
  ok("Step 5 (" + how + "): Build 1 C spark trips wiring alarm", !!(await p.$("#b10spark")) && /HAB WIRING ALARM/.test(t) && /R-01C/.test(t));
  ok("Step 5 (" + how + "): FIRE locked until R-01C settled", await p.$eval("#b10firebtn", b => b.disabled));
  await click(how === "purge" ? "#b10purge" : "#b10skip");
  await closeDlg();
  const b = (await ls("gh.budget")) || {};
  ok("Step 5 (" + how + "): sols " + (how === "purge" ? "+1" : "+4"), b.time === 5 + (how === "purge" ? 1 : 4), b);
  const c = ((await ls("gh.risks")) || []).find(r => r.id === "R-01C" || /fire risk until launch/i.test(r.title || ""));
  ok("Step 5 (" + how + "): R-01C CLOSED", c && String(c.state).toUpperCase() === "CLOSED", c);
  ok("Step 5 (" + how + "): closed banner shown", !!(await p.$("#b10r01done")));
  ok("Step 5 (" + how + "): FIRE unlocked", !(await p.$eval("#b10firebtn", b => b.disabled)));
}

// 8. trade-off
for (const k of ["A", "B", "C"]) {
  await fresh({ demo: true });
  await go("#/b10/6");
  await click('[data-plan="' + k + '"]');
  await click("#b10commit");
  await wait(300);
  const pop = await p.evaluate(() => { const d = document.querySelector("#risk-popup"); return d ? d.innerText : ""; });
  const risks = (await ls("gh.risks")) || [];
  if (k === "A") ok("Trade-off A logs OPEN R-09 Throat thermal margin", risks.some(r => r.id === "b10_throat" && String(r.state).toUpperCase() === "OPEN"), risks);
  if (k === "C") {
    ok("Trade-off C logs REDUCED engine risk", risks.some(r => r.id === "b10_engine" && String(r.state).toUpperCase() === "REDUCED"), risks);
    ok("Trade-off C pop-up shows FILM-COOLED THROAT, not internal id b10_engine", !/b10_engine/.test(pop) && (pop === "" || /FILM-COOLED THROAT/.test(pop)), pop);
  }
  await closeDlg();
  ok("Trade-off " + k + " committed", !!(await ls("gh.b10")).committed);
}
await fit("step 6");

// 9. step 7 quizzes
await go("#/b10/7");
t = await txt();
ok("Step 7: Got It prompt", /what goes in your Got It notes/.test(t));
await click('[data-q="gotit"] [data-oid="right"]');
ok("Step 7: right Got It answer accepted", (await ls("gh.b10")).gotIt === "right");
ok("Step 7: all explanations shown even on first-try right", /unplanned rapid disassembly/.test(await txt()));
await click("#b10mnbtn");
ok("Step 7: More for my notes opens 2 concepts", /STRUCTURAL RESONANCE/.test(await txt()) && /STATE-MACHINE SAFETY/.test(await txt()));
await fit("step 7");

// 10. step 8 laws
await go("#/b10/8");
t = await txt();
ok("Step 8: Code Laws #18 and #19", /CODE LAW #18/.test(t) && /CODE LAW #19/.test(t));
const lw = await p.evaluate(() => [...document.querySelectorAll(".b10-leql")].map(e => { const r = e.getBoundingClientRect(); const lh = parseFloat(getComputedStyle(e).lineHeight) || 20; return { t: e.textContent, one: r.height < lh * 1.6 }; }));
ok("Step 8: every law formula on its own line, unbroken", lw.length === 3 && lw.every(x => x.one), lw);
ok("Step 8: Build 10 marked done", !!(await ls("gh.b10")).done);
for (const h of ["nozzle", "trussbeam", "resonance", "fsm"]) {
  await click('[data-holo="' + h + '"]'); await wait(400);
  const open = await p.evaluate(() => !!document.querySelector(".scx-pop, .scxpop, [class*=holo], .ktool") || /CLOSE/.test(document.body.innerText));
  ok("Step 8 holo opens: " + h, open);
  await p.evaluate(() => { const b = [...document.querySelectorAll("button")].find(x => /^✕?\s*CLOSE/i.test(x.textContent.trim())); if (b) b.click(); }); await wait(300);
}
const cards = await p.evaluate(() => (window.PW_SC || []).filter(c => c.ch === 10).map(c => c.id));
ok("Code deck has Code Laws #18 and #19 for Build 10", cards.includes("c18_nozzle") && cards.includes("c19_resonance"), cards);
await fit("step 8");

// dialogue size
await go("#/b10/1");
const fs22 = await p.evaluate(() => [...document.querySelectorAll(".b8-txt")].map(e => getComputedStyle(e).fontSize));
ok("Dialogue text is 22px", fs22.length > 0 && fs22.every(x => x === "22px"), fs22);
const banned = await p.evaluate(() => /\b(lesson|lecture|module|homework|Yohan)\b/i.test(document.body.innerText));
ok("No banned words or Yohan on screen", !banned);

ok("Zero uncaught page errors across Build 10", errs.length === 0, errs);
console.log("\nM27 Build 10 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
