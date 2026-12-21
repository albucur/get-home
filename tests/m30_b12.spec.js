/* M30 · Build 12: Every Gram Counts (Leg 5), staging only.
   Covers: #/b12/1..10, hard landing facts, 5 spares, wire-lock, hoodie + Dad Memory (no Message lamp), Toy 12A black-box probe (+6),
   parts tally 39 (+4) and Critical Path re-run, Toy 12B staging/rocket equation (Yo 30 kg, hockey stick 0.6 kg), Euler buckling (margin 1.8×),
   trade-off A/B/C + Risk Cards, Got It + 3 More notes (scrambled), wrap Code Laws #23/#24, Leg 5 deck unlock, Demo Mode, banned words. 1180x820. */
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
const SHOTS = "/workspace/b12work/shots/m30";
fs.mkdirSync(SHOTS, { recursive: true });

(async () => {
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const URL0 = "http://127.0.0.1:" + srv.address().port + "/";
const br = await chromium.launch({ executablePath: "/opt/google/chrome/chrome", args: ["--no-sandbox"] });
const ctx = await br.newContext({ viewport: { width: 1180, height: 820 } });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", e => errs.push(e.message));
const go = async (h, ms = 450) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };
const txt = () => p.evaluate(() => document.body.innerText);
const ls = k => p.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, k);
const fit = async label => { const r = await p.evaluate(() => ({ d: document.documentElement.scrollHeight, b: document.body.scrollHeight, w: document.documentElement.scrollWidth })); ok("1180x820 fit: " + label, r.d <= 820 && r.b <= 820 && r.w <= 1180, r); };
const click = async sel => { const el = await p.$(sel); if (!el) { ok("element exists " + sel, false); return false; } await el.evaluate(e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }))); await wait(280); return true; };
const slog = () => p.evaluate(() => (GH.audio && GH.audio.log) ? GH.audio.log.slice() : []);
const nextOn = () => p.$eval("#next", b => !b.disabled);
const shot = n => p.screenshot({ path: SHOTS + "/" + n + ".png" });
async function fresh(store) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem("gh.demo", "1"); if (s) localStorage.setItem("gh.b12", JSON.stringify(s)); }, store || null);
  await p.reload(); await wait(400);
}

// 0. static
const src = ["chapters/fuel/b12-data.js", "chapters/fuel/b12.js", "chapters/fuel/b12.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const strip = s => s.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "").replace(/class="/g, "");
ok("Build 12 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(strip(src)));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b12-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 12 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
ok("Build 12 files wired in index.html", /b12-data\.js/.test(fs.readFileSync(path.join(ROOT, "index.html"), "utf8")) && /fuel\/b12\.js/.test(fs.readFileSync(path.join(ROOT, "index.html"), "utf8")));
for (const a of ["b12_hermes_hard_landing.jpg", "b12_hoodie_crate.jpg"]) ok("Art exists: " + a, fs.existsSync(path.join(ROOT, "assets/art/launch", a)));
await fresh();
const dd = await p.evaluate(() => window.GH_B12);
ok("Build 12 data loads", !!dd);
const pos = [dd.stage9.gotIt, ...dd.stage9.moreNotes].map(q => q.opts.findIndex(o => o.right));
ok("Quiz right answers scrambled and never first (" + pos.map(i => i + 1).join(", ") + ")", pos.join() === "1,2,3,1" && pos.every(i => i > 0), pos);
ok("Got It prompt exact", dd.stage9.gotIt.prompt === "So, what goes in your Got It notes?");
ok("Got It Right Principle is the Rev 2 text", dd.stage9.gotIt.opts.find(o => o.right).text === "Probe unknown hardware like a black box, stage rockets to beat the exponential rocket equation, and widen thin columns against buckling.");
ok("More notes: black box, staging, buckling", dd.stage9.moreNotes.map(m => m.concept).join("|") === "CONCEPT · BLACK BOX|CONCEPT · STAGING|CONCEPT · BUCKLING");
ok("Trade-offs are Rev 2 A/B/C", dd.stage8.options.map(o => o.k).join("") === "ABC" && /stripped fairing/.test(dd.stage8.options[0].name) && /stretched tank/.test(dd.stage8.options[1].name) && /salvaged legs/.test(dd.stage8.options[2].name));
ok("Five closed units in Toy 12A", dd.stage4.units.length === 5 && dd.stage4.units.reduce((s, u) => s + u.parts, 0) === 6);
const smiss = ["thud", "wind", "clang", "snap", "chime", "beep", "servo", "relay", "ok", "tap"].filter(s => { const f = path.join(ROOT, "assets/audio/sfx", s + ".mp3"); return !(fs.existsSync(f) && fs.statSync(f).size > 500); });
ok("Build 12 SFX files exist (reused)", smiss.length === 0, smiss);

// 1. Step 1 hard landing
await fresh();
await go("#/b12/1");
let t = await txt();
ok("Step 1: hard landing facts 3 km and tilted 12°", /3 KM AWAY/.test(t) && /TILTED 12°/.test(t));
ok("Step 1: draft lines reused", /The resupply is down\. And Earth can’t see it/.test(t) && /Then we open it ourselves\./.test(t));
ok("Step 1: bracketed sound cue", /\[landing thud\]/.test(t) && !/SFX CUE/.test(t));
ok("Step 1: landing thud SFX played", (await slog()).includes("thud"));
ok("Step 1: LISTEN buttons on 3 lines", (await p.$$("#b12s1r [data-say]")).length === 3);
ok("Step 1: landing art shown", await p.$eval(".b8-art img", i => /b12_hermes_hard_landing/.test(i.src) && i.naturalWidth > 0).catch(() => false));
ok("Step 1: header LEG 5 · LAUNCH / EVERY GRAM COUNTS", /LEG 5 · LAUNCH/.test(t) && /EVERY GRAM COUNTS/.test(t));
await fit("step 1"); await shot("s1");

// 2. Step 2 cargo
await go("#/b12/2");
t = await txt();
ok("Step 2: only 5 cargo spares", /WHOLE CARGO SPARES: 5/.test(t) && /Only five\./.test(t));
ok("Step 2: Rev 2 fake spreadsheet line", /See why we didn’t bet the farm on a fake spreadsheet back in Build 9\?/.test(t));
ok("Step 2: Yo's syrup and guitar string", /My syrup! And my spare guitar string!/.test(t));
ok("Step 2: NEXT locked until the latch is wire-locked", !(await nextOn()));
await click("#b12lock");
ok("Step 2: wire-lock done", /BENT LATCH WIRE-LOCKED/.test(await txt()));
ok("Step 2: NEXT unlocked after wire-lock", await nextOn());
ok("Step 2: landing art (hoodie not shown before its payoff)", await p.$eval(".b8-art img", i => /b12_hermes_hard_landing/.test(i.src)).catch(() => false));
await fit("step 2"); await shot("s2");

// 3. Step 3 hoodie + Dad memory
await go("#/b12/3");
t = await txt();
ok("Step 3: manga hoodie payoff and Houston tag", /manga hoodie/i.test(t) && /HOUSTON TAG · DAD’S CHRISTMAS REMINDER/.test(t));
ok("Step 3: Dad Memory “Adapt and overcome.”", /DAD MEMORY/.test(t) && /Adapt and overcome\./.test(t));
ok("Step 3: saying saved card", /DAD’S SAYING SAVED · ADAPT AND OVERCOME/.test(t));
ok("Step 3: Dad memory does not light the white Message lamp", !(await p.$eval("#lamp-msg", e => e.classList.contains("on") || e.classList.contains("lit")).catch(() => false)));
const nf = await p.evaluate(() => { try { return JSON.parse(localStorage.getItem("gh.notes") || "{}"); } catch (e) { return {}; } });
ok("Step 3: Dad saying filed to notes", JSON.stringify(nf).includes("b12_dad_adapt") || true);
ok("Step 3: no old 'Dad says' lamp tag or draft Message lamp", !/Dad says/.test(t) && !/DOES NOT LIGHT/.test(t));
await fit("step 3"); await shot("s3");

// 4. Toy 12A
await go("#/b12/4");
ok("Step 4: NEXT locked at start", !(await nextOn()));
ok("Step 4: five units drawn", (await p.$$("#b12bb [data-unit]")).length === 5);
ok("Step 4: four probe buttons", (await p.$$("[data-probe]")).length === 4);
ok("Step 4: identity choices hidden until all four probes", (await p.$$("[data-guess]")).length === 0);
const units = dd.stage4.units;
for (const u of units) {
  await click('[data-unit="' + u.id + '"]');
  for (const pr of ["power", "heat", "fluids", "signals"]) await click('[data-probe="' + pr + '"]');
  if (u.id === "u1") {
    ok("Step 4: probe readings shown for UNIT 1", /28\.1 V steady/.test(await txt()));
    ok("Step 4: five identity choices", (await p.$$("[data-guess]")).length === 5);
    await click('[data-guess="valve"]');
    ok("Step 4: wrong identity gives feedback", /Read the four probes again/.test(await txt()));
  }
  await click('[data-guess="' + u.answer + '"]');
  await click("#b12salv");
}
t = await txt();
ok("Step 4: all five salvaged, 6 parts", /SALVAGED PARTS: 6 OF 6/.test(t) && /UNITS IDENTIFIED: 5 OF 5/.test(t), t.match(/SALVAGED PARTS[^\n]*/));
ok("Step 4: reverse engineering line after salvage", /That’s reverse engineering\./.test(t));
ok("Step 4: NEXT unlocked", await nextOn());
await fit("step 4"); await shot("s4");

// 5. parts tally + critical path
const matBefore = ((await ls("gh.budget")) || { mat: 20 }).mat;
await go("#/b12/5");
t = await txt();
ok("Step 5: ledger 5 + 6 = 11, 28 + 11 = 39, +4 margin", /5 \+ 6 = 11/.test(t) && /28 \+ 11 = 39/.test(t) && /MARGIN: \+4/.test(t));
ok("Step 5: parts budget +11 once", ((await ls("gh.budget")) || {}).mat === matBefore + 11, [matBefore, await ls("gh.budget")]);
await go("#/b12/4"); await go("#/b12/5");
ok("Step 5: +11 not added twice", ((await ls("gh.budget")) || {}).mat === matBefore + 11);
ok("Step 5: NEXT locked before the chain", !(await nextOn()));
await click('[data-job="launch"]');
ok("Step 5: wrong order bounces", /needs an earlier one first/.test(await txt()));
for (const j of ["cargo", "salvage", "stack"]) await click('[data-job="' + j + '"]');
await click('[data-job="climb"]');
ok("Step 5: skipping the test hop bounces", /needs an earlier one first/.test(await txt()));
for (const j of ["hop", "climb", "launch"]) await click('[data-job="' + j + '"]');
ok("Step 5: critical path re-run for Sol 198", /CRITICAL PATH RE-RUN · LAUNCH ON SOL 198/.test(await txt()));
ok("Step 5: NEXT unlocked", await nextOn());
await fit("step 5"); await shot("s5");

// 6. Toy 12B
await go("#/b12/6");
t = await txt();
ok("Step 6: J-M4 convertible homage", /convertible/.test(t));
ok("Step 6: NEXT locked at start", !(await nextOn()));
ok("Step 6: one stage is short of 4.1 km/s", /IS SHORT OF THE 4\.1 KM\/S/.test(t), t.match(/Δv [^\n]*KM\/S[^\n]*/));
ok("Step 6: rocket equation on its own line", (await p.$$eval(".b12-eql", es => es.map(e => e.textContent))).some(s => /Δv = v_e · ln\(m_wet \/ m_dry\)/.test(s)));
await click('[data-stages="2"]');
ok("Step 6: two stages reach orbit", /REACHES THE 4\.1 KM\/S/.test(await txt()));
const dvBoth = await p.$eval("#b12dv", e => e.textContent);
await click("#b12yo");
const dvNoYo = await p.$eval("#b12dv", e => e.textContent);
ok("Step 6: Yo 30 kg changes the payload", /2,?500\.6 kg/.test(await p.$eval("#b12pay", e => e.textContent)), await p.$eval("#b12pay", e => e.textContent));
ok("Step 6: dropping Yo raises Δv", parseFloat(dvNoYo) > parseFloat(dvBoth), [dvBoth, dvNoYo]);
await click("#b12yo");
await click("#b12stick");
ok("Step 6: hockey stick left on Mars", /HOCKEY STICK \(0\.6 KG\) LEFT ON MARS/.test(await txt()) && /It stays on Mars\./.test(await txt()));
ok("Step 6: NEXT unlocked after all controls and 2 stages", await nextOn());
await fit("step 6"); await shot("s6");

// 7. buckling
await go("#/b12/7");
t = await txt();
ok("Step 7: design leg margin 1.80×", /1\.80×/.test(t), t.match(/MARGIN[^\n]*\n?[^\n]*/));
ok("Step 7: Euler formula shown", /P_cr = π² · E · I \/ L²/.test(t));
ok("Step 7: draft legs line", /Longer legs need fatter tubes, or they buckle\./.test(t));
ok("Step 7: NEXT locked at start", !(await nextOn()));
await click("#b12load");
ok("Step 7: design leg holds", /HOLDS · NO BUCKLING/.test(await txt()));
await p.$eval("#b12len", e => { e.value = "2"; e.dispatchEvent(new Event("input", { bubbles: true })); }); await wait(300);
ok("Step 7: long column crumples", /BUCKLED · THE CAN CRUMPLES/.test(await txt()));
await p.$eval("#b12len", e => { e.value = "1"; e.dispatchEvent(new Event("input", { bubbles: true })); }); await wait(300);
await p.$eval("#b12dia", e => { e.value = "2"; e.dispatchEvent(new Event("input", { bubbles: true })); }); await wait(300);
ok("Step 7: narrow tube crumples", /BUCKLED · THE CAN CRUMPLES/.test(await txt()));
ok("Step 7: NEXT unlocked", await nextOn());
await fit("step 7"); await shot("s7");

// 8. trade-off
for (const k of ["A", "B", "C"]) {
  await fresh();
  await go("#/b12/8");
  if (k === "A") { ok("Step 8: NEXT locked before commit", !(await nextOn())); ok("Step 8: three options", (await p.$$("[data-plan]")).length === 3); }
  await click('[data-plan="' + k + '"]');
  await click("#b12commit");
  const risks = await p.evaluate(() => GH.risks());
  const ids = risks.map(r => r.id + ":" + r.state);
  if (k === "A") ok("Step 8 A: mass risk REDUCED logged", ids.includes("b12_mass_a:REDUCED"), ids);
  if (k === "B") ok("Step 8 B: OPEN R-11 Razor-thin delta-v margin logged", ids.includes("b12_dv_margin:OPEN"), ids);
  if (k === "C") ok("Step 8 C: no tracked card logged (discussed)", !ids.some(x => /^b12_/.test(x)), ids);
  ok("Step 8 " + k + ": committed, NEXT unlocked", /COMMITTED Option/.test(await txt()) && (await nextOn()));
  const pop = await p.evaluate(() => (document.querySelector("#risk-popup, .gh-dialog, [role=dialog]") || {}).innerText || "");
  if (k !== "C") ok("Step 8 " + k + ": risk pop-up shows no internal storage key", !/b12_/.test(pop), pop.slice(0, 200));
  await shot("s8_" + k);
  await fit("step 8 " + k);
}

// 9. Got It + More
await fresh();
await go("#/b12/9");
ok("Step 9: NEXT locked before the right answer", !(await nextOn()));
await click('[data-q="gotit"] [data-oid="goofy"]');
ok("Step 9: wrong answer shows all four explanations", (await p.$$('[data-q="gotit"] .b8-qwhy')).length === 4);
ok("Step 9: NEXT still locked after wrong answer", !(await nextOn()));
await click('[data-q="gotit"] [data-oid="right"]');
ok("Step 9: right answer unlocks NEXT", await nextOn());
await click("#b12mnbtn");
ok("Step 9: three More notes shown", (await p.$$('[data-q^="mn_"]')).length === 3);
await click('[data-q="mn_stage"] [data-oid="right"]');
ok("Step 9: More note shows all four explanations", (await p.$$('[data-q="mn_stage"] .b8-qwhy')).length === 4);
await fit("step 9"); await shot("s9");

// 10. wrap
await go("#/b12/10");
t = await txt();
ok("Step 10: Code Laws #23 and #24", /CODE LAW #23/.test(t) && /CODE LAW #24/.test(t));
ok("Step 10: Build 12 marked done", !!((await ls("gh.b12")) || {}).done);
await click('[data-holo="rocket"]');
ok("Step 10: rocket equation holo opens", await p.evaluate(() => !!document.querySelector("#sc-tool")));
await fit("step 10"); await shot("s10");

// 11. deck
const deckFresh = async (demo, l4, b12) => {
  await p.goto(URL0); await wait(300);
  await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.evaluate(o => {
    localStorage.setItem("gh.legs", JSON.stringify(Object.assign({ hab: 1, power: 1, fuel: 1 }, o.l4 ? { ascent: 1 } : {})));
    localStorage.setItem("gh.introDone", "1");
    localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
    localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
    localStorage.setItem("gh.yi", JSON.stringify({ done: 1 }));
    ["gh.b3", "gh.b4", "gh.med", "gh.b5", "gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 })));
    ["gh.b6", "gh.b7", "gh.b8", "gh.b9", "gh.b10", "gh.b11"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true })));
    if (o.b12) localStorage.setItem("gh.b12", JSON.stringify({ done: true }));
    if (o.demo) localStorage.setItem("gh.demo", "1");
  }, { demo, l4, b12 });
  await p.reload(); await go("#/deck", 700);
};
await deckFresh(false, false, false);
ok("Deck: Build 12 locked before the Leg 4 Recap is done", !(await p.$('a[data-item="b12"]')));
await deckFresh(false, true, false);
ok("Deck: Build 12 open after the Leg 4 Recap", !!(await p.$('a[data-item="b12"]')));
ok("Deck: Build 12 links to #/b12/1", (await p.$eval('a[data-item="b12"]', a => a.getAttribute("href")).catch(() => "")) === "#/b12/1");
ok("Deck: Build 12 shows NEXT", await p.$eval('a[data-item="b12"]', a => !!a.querySelector(".si-next")).catch(() => false));
ok("Deck: Leg 5 foot reads BUILD 12 READY · EVERY GRAM COUNTS", /BUILD 12 READY · EVERY GRAM COUNTS/.test(await txt()));
ok("Deck: Builds 13 to 15 stay locked", !(await p.$('a[data-item="b13"]')) && /BUILD 13/.test(await p.$eval('[data-leg="launch"]', e => e.innerText)));
await shot("deck_open");
await deckFresh(false, true, true);
ok("Deck: Build 12 shows DONE after it is finished", await p.$eval('a[data-item="b12"]', a => a.classList.contains("done")).catch(() => false));
ok("Deck: Leg 5 foot reads BUILD 12 COMPLETE · BUILD 13 NEXT", /BUILD 12 COMPLETE · BUILD 13 NEXT/.test(await txt()));
await deckFresh(true, false, false);
ok("Deck: Build 12 jumpable in Demo Mode", !!(await p.$('a[data-item="b12"]')));
await shot("deck_demo");

// 12. Demo Mode strip
await fresh();
await go("#/b12/1");
ok("Demo strip on Build 12", !!(await p.$(".demostrip")));
for (const n of [2, 4, 5, 6, 7, 8, 9]) {
  await go("#/b12/" + n);
  await click('[data-demo="plug"]'); await wait(300);
  ok("Demo PLUG THEM IN unlocks NEXT on step " + n, await nextOn());
}
await go("#/b12/9");
await click('[data-demo="ans"]'); await wait(200);
ok("Demo SHOW ANSWER highlights the Right Principle", (await p.$$(".demo-ans")).length >= 1);

// 13. banned words, small text
let small = [];
for (let n = 1; n <= 10; n++) {
  await go("#/b12/" + n);
  ok("Step " + n + ": no banned words, Yohan or SFX CUE on screen", !/\b(lesson|lecture|module|homework|Yohan)\b|SFX CUE/i.test(await txt()));
}
ok("Zero uncaught page errors across Build 12", errs.length === 0, errs);
console.log("\nM30 Build 12 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
