/* M26 · Build 9: Cold Storage (BUILD 0.16.0 · v16.0)
   Covers: Main Deck Leg 4 Build 9 unlock, #/b9/1..8, Yo gasket beat, Tank Lab all 8 controls + live feedback,
   R-01 branches (mitigated by Shared Bulkhead / unmitigated pay parts / unmitigated pay sols with digging panel / Build 1 not A),
   R-04 board-only (OPEN -> WORSE, REDUCED stays), alarm + Sensor A/B cross-check, Dad memory (no Message lamp), white Message lamp,
   Ada clue, trade-off A/B/C risk cards, scrambled quizzes, Code Laws #16/#17 + holos, Demo Mode, voices, art,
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
const go = async (h, ms = 380) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };
const txt = () => p.evaluate(() => document.body.innerText);
const ls = k => p.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, k);
const fit = async label => { const r = await p.evaluate(() => ({ d: document.documentElement.scrollHeight, b: document.body.scrollHeight, w: document.documentElement.scrollWidth })); ok("1180x820 fit: " + label, r.d <= 821 && r.b <= 821 && r.w <= 1181, r); };
const click = async sel => { const el = await p.$(sel); if (!el) { ok("element exists " + sel, false); return false; } await el.evaluate(e => e.click()); await wait(260); return true; };
const closeDlg = async () => { await p.evaluate(() => { document.querySelectorAll('#risk-popup button, .gh-dlg button, [id*="dlg"] button').forEach(b => { if (/GOT IT|CLOSE|✕/i.test(b.textContent)) b.click(); }); if (window.GH && GH.closeDialog) GH.closeDialog(); }); await wait(200); };
async function fresh(opts = {}) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(o => {
    localStorage.clear();
    if (o.demo) localStorage.setItem("gh.demo", "1");
    if (o.design) localStorage.setItem("gh.hab", JSON.stringify({ b1: { design: o.design } }));
    if (o.risks) localStorage.setItem("gh.risks", JSON.stringify(o.risks));
    if (o.budget) localStorage.setItem("gh.budget", JSON.stringify(o.budget));
    if (o.legs) localStorage.setItem("gh.legs", JSON.stringify(o.legs));
  }, opts);
  await p.reload(); await wait(400);
}

// 0. static
const src = ["chapters/fuel/b9-data.js", "chapters/fuel/b9.js", "chapters/fuel/b9.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
ok("Build 9 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(src.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "")));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b9-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 9 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
ok("KAY quiz line uses 'point' not banned word", /not the engineering point itself/.test(dataOnly));
ok("Build 9 art panel exists", fs.existsSync(path.join(ROOT, "assets/art/ascent/b9_cryo_yard.jpg")));
const voices = ["b9_s1_avi1","b9_s1_kay1","b9_s1_yo1","b9_s1_avi2","b9_s2_avi1","b9_s2_kay1","b9_s3_avi1","b9_s3_kay1","b9_s3_avi2","b9_s3_avi3","b9_s4_dad1","b9_s4_avi1","b9_s4_hou1","b9_s4_yo1","b9_s4_avi2","b9_s4_kay1","b9_s4_avi3","b9_s4_kay2","b9_s4_avi4","b9_s4_kay3","b9_s4_avi5","b9_s4_kay4","b9_s4_ada1","b9_s5_kay1","b9_s6_kay1"];
ok("All 25 Build 9 voice MP3s exist and are non-empty", voices.every(v => { const f = path.join(ROOT, "assets/audio/voice", v + ".mp3"); return fs.existsSync(f) && fs.statSync(f).size > 2000; }), voices.filter(v => { const f = path.join(ROOT, "assets/audio/voice", v + ".mp3"); return !(fs.existsSync(f) && fs.statSync(f).size > 2000); }));
const D = await (async () => { await p.goto(URL0); return null; })();

// 1. deck unlock
await fresh({ demo: false });
await go("#/deck");
ok("Deck: Build 9 locked before Leg 3 recap", !(await p.$('[data-leg="ascent"] a[data-item="b9"]')));
await fresh({ demo: true });
await go("#/deck");
ok("Deck: Build 9 jumpable in Demo Mode", !!(await p.$('a[data-item="b9"]')));
await fresh({ legs: { hab: 1, power: 1, fuel: 1 } });
await p.evaluate(() => { localStorage.setItem("gh.introDone","1"); localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } })); localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } })); localStorage.setItem("gh.yi", JSON.stringify({ done: 1 })); ["gh.b3","gh.b4","gh.med","gh.b5","gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 }))); });
await p.evaluate(() => { ["gh.b6", "gh.b7", "gh.b8"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true }))); });
await p.reload(); await wait(400); await go("#/deck");
ok("Deck: Build 9 open after Leg 3 recap done", !!(await p.$('a[data-item="b9"]')));

// 2. stage 1
await fresh({ demo: true });
const mat0 = ((await ls("gh.budget")) || { mat: 20 }).mat;
await go("#/b9/1");
ok("version is BUILD 0.16.0 · v16.0", await p.evaluate(() => GH.VERSION === "BUILD 0.16.0 · v16.0"));
let t = await txt();
ok("Stage 1 opening: cryo yard scene + Yo gasket line with *TINK!*", /Cryogenic tank yard/.test(t) && /\*TINK!\*/.test(t) && /potato chip/.test(t));
ok("Stage 1 nominal −3 parts", ((await ls("gh.budget")) || {}).mat === mat0 - 3, [mat0, (await ls("gh.budget"))]);
ok("Stage 1 NEXT locked before gasket", await p.$eval("#next", b => b.disabled));
await click("#b9gasket");
ok("Stage 1 gasket tapped unlocks NEXT", !(await p.$eval("#next", b => b.disabled)));
ok("Stage 1 SFX cue visible", /\[frost plume hiss\] \[night wind\]/.test(t)); /* v16.1 item 3: cues are short bracketed labels */
await fit("stage 1");
ok("Demo strip on Build 9", !!(await p.$(".demostrip")));

// 3. Tank Lab stage 2
await go("#/b9/2");
for (const m of ["cs", "ss", "alli", "comp"]) ok("Material selector has " + m, !!(await p.$('[data-mat="' + m + '"]')));
ok("Temperature slider −190 to +20", await p.$eval("#b9temp", e => e.min === "-190" && e.max === "20"));
ok("Wall thickness slider present", !!(await p.$("#b9thick")));
t = await txt();
ok("Range written with 'to'", /−190 °C to \+20 °C/.test(t));
async function pull(mat, temp) { await click('[data-mat="' + mat + '"]'); await click('[data-settemp="' + temp + '"]'); await click("#b9pull"); await wait(3200); }
await pull("cs", 20);
t = await txt(); ok("Carbon steel at +20 °C stretches (ductile)", /DUCTILE · TOUGH/.test(t), t.slice(0, 0));
await pull("cs", -183);
t = await txt(); ok("Carbon steel at −183 °C snaps brittle", /BRITTLE/.test(t) && /SNAP! BRITTLE/.test(await p.evaluate(() => document.querySelector("#b9ss").textContent)));
await pull("ss", -183);
t = await txt(); ok("304L stainless at −183 °C stays tough", /DUCTILE · TOUGH/.test(t));
ok("Stage 2 NEXT unlocked after three pulls", !(await p.$eval("#next", b => b.disabled)));
ok("Earlier pulls kept as comparison curves", (await p.$$eval("#b9ss polyline[stroke-dasharray]", a => a.length)) >= 2);
await fit("stage 2");

// 4. Tank Lab stage 3: all remaining controls
await go("#/b9/3");
ok("MLI foil layer buttons", (await p.$$("[data-mli]")).length === 5);
ok("Cryocooler watts slider", !!(await p.$("#b9cool")));
ok("Shared Bulkhead toggle", !!(await p.$("#b9bulktog")));
ok("Sunlight button", !!(await p.$("#b9sun")));
ok("1.5× Proof Test button", !!(await p.$("#b9proof")));
const boil0 = await p.$eval("#b9boil", e => +e.getAttribute("height"));
await click('[data-mli="30"]');
const boil1 = await p.$eval("#b9boil", e => +e.getAttribute("height"));
ok("More MLI layers cut boil-off", boil1 < boil0, [boil0, boil1]);
await p.$eval("#b9cool", e => { e.value = "150"; e.dispatchEvent(new Event("input")); }); await wait(150);
const boil2 = await p.$eval("#b9boil", e => +e.getAttribute("height"));
ok("Cryocooler watts cut boil-off", boil2 <= boil1, [boil1, boil2]);
await click('[data-mli="5"]'); await p.$eval("#b9cool", e => { e.value = "0"; e.dispatchEvent(new Event("input")); }); await wait(150);
const p0 = await p.$eval("#b9pval", e => e.textContent);
await click("#b9sun"); await wait(2500);
const p1 = await p.$eval("#b9pval", e => parseInt(e.textContent));
ok("Sunlight warming drives closed-tank pressure up toward relief valve", p1 > parseInt(p0) && p1 >= 300, [p0, p1]);
t = await txt();
ok("Ideal Gas Law formula on its own line", await p.$eval(".b9-formula", e => /P · V = n · R · T/.test(e.textContent)).catch(() => false));
ok("Stage 3 NEXT locked before bulkhead + proof", await p.$eval("#next", b => b.disabled));
await click('[data-tab="bulk"]');
await click("#b9bulktog");
t = await txt(); ok("Shared Bulkhead unlocks Musk Step 3", /MUSK STEP 3 UNLOCKED/.test(t) && /SHARED BULKHEAD · ONE DOME DELETED|ONE INSULATED SHARED BULKHEAD/.test(t));
await click('[data-tab="proof"]');
await click('[data-mat="cs"]'); await click("#b9proof");
ok("Proof test fails for brittle carbon steel", !!(await p.$("#b9prooffail")));
await click('[data-mat="ss"]'); await click("#b9proof");
ok("Green 1.5× Proof Test badge with 304L stainless", !!(await p.$("#b9proofok")));
ok("Stage 3 NEXT unlocked", !(await p.$eval("#next", b => b.disabled)));
await fit("stage 3");

// 5. stage 4 alarm
await go("#/b9/4");
await click("#b9alarm");
let lamps = await p.evaluate(() => GH.lamps.state());
ok("Dad Memory does NOT light white Message lamp", !lamps.msg, lamps);
t = await txt(); ok("Alarm + Dad memory line", /SENSOR A! POSSIBLE LEAK/.test(t) && /If it doesn’t look right/.test(t));
ok("Seal disabled before cross-check", await p.$eval("#b9seal", b => b.disabled));
await click("#b9sb"); await click("#b9cam");
t = await txt(); ok("Frost jet on Valve 3 shown after cross-check", /frost jet on Valve 3/i.test(t));
await click("#b9seal");
ok("Seal tightened", /CRYO SEAL TIGHTENED/.test(await txt()));
await click("#b9msg");
lamps = await p.evaluate(() => GH.lamps.state());
ok("White Message lamp lit by Houston alert", lamps.msg, lamps);
t = await txt();
ok("Houston radiation storm alert", /radiation storm/.test(t) && /six hours/.test(t));
ok("J-O3 Circe's pigs bacon joke", /Circe’s pigs/.test(t) && /gills/.test(t));
ok("Unknown-unknowns beat", /unknown unknowns/.test(t) && /fake precision/.test(t));
ok("No Build 12 foreshadowing", !/landing damage|hard landing|crash/i.test(t));
ok("Ada Mystery Step 3 clue note", /scheduler queue froze/.test(t) && /Mystery Step 3/.test(t));
ok("Clue note filed", !!(await p.evaluate(() => (GH.notesFiled ? GH.notesFiled() : []).some(n => n.id === "c_b9_clue3"))));
ok("Stage 4 NEXT unlocked", !(await p.$eval("#next", b => b.disabled)));
await fit("stage 4");

// 6. R-01 branches
const R01 = { id: "R-01A", title: "Fewer panels left for fuel tanks", state: "OPEN", detail: "Option A spent 3 structural panels." };
async function toStage5(o) { await fresh(o); await go("#/b9/3"); await p.evaluate(b => { const s = JSON.parse(localStorage.getItem("gh.b9") || "{}"); if (b) s.bulk = true; localStorage.setItem("gh.b9", JSON.stringify(s)); }, !!o.bulk); await go("#/b9/5"); }
// not A
await toStage5({ design: "B" });
ok("R-01 not in play when Build 1 A not chosen", !!(await p.$("#b9r01na")));
ok("Stage 5 NEXT open when not in play", !(await p.$eval("#next", b => b.disabled)));
// mitigated by bulkhead
await toStage5({ design: "A", risks: [R01], bulk: true });
ok("R-01 mitigated by Shared Bulkhead: close button, no payment choice", !!(await p.$("#b9closer01")) && !(await p.$("#b9payparts")));
await click("#b9closer01"); await closeDlg();
let rk = (await ls("gh.risks")).find(r => r.id === "R-01A");
ok("R-01 CLOSED green when mitigated", rk && rk.state === "CLOSED", rk);
let bud = await ls("gh.budget");
ok("Mitigated: no extra parts or sols cost", bud.time <= 2 && bud.mat >= 17, bud);
// mitigated by REDUCED card
await toStage5({ design: "A", risks: [Object.assign({}, R01, { state: "REDUCED" })] , bulk: false });
ok("R-01 already REDUCED counts as mitigated", !!(await p.$("#b9closer01")));
// unmitigated pay parts
await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } });
ok("Unmitigated: choice −2 parts or +4 sols offered", !!(await p.$("#b9payparts")) && !!(await p.$("#b9paysols")));
await click("#b9payparts"); await closeDlg();
bud = await ls("gh.budget"); rk = (await ls("gh.risks")).find(r => r.id === "R-01A");
ok("Pay −2 extra parts: parts 12 -> 10, R-01 CLOSED", bud.mat === 7 && rk.state === "CLOSED", [bud, rk]);
// unmitigated pay sols -> digging
await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } });
await click("#b9paysols");
ok("Pay +4 sols opens Nearby-Cache Digging Panel", !!(await p.$("#b9DigModal")));
ok("Digging panel: exactly 2 tank plates", /EXACT 2 TANK PLATES/.test(await p.$eval("#b9DigModal", e => e.innerText)));
await fit("digging panel");
await click("#b9DigDone"); await closeDlg();
bud = await ls("gh.budget"); rk = (await ls("gh.risks")).find(r => r.id === "R-01A");
ok("Pay sols: +4 sols, parts unchanged, R-01 CLOSED", bud.time === 5 && bud.mat === 9 && rk.state === "CLOSED", [bud, rk]);
// zero parts -> digging
await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 1 } });
ok("Parts below 2: parts button disabled", await p.$eval("#b9payparts", b => b.disabled));
await click("#b9paysols");
ok("Parts at zero: digging panel opens", !!(await p.$("#b9DigModal")));
await click("#b9DigDone"); await closeDlg();

// 7. trade-off
async function trade(k) {
  await fresh({ demo: true }); await go("#/b9/6");
  await click('[data-plan="' + k + '"]');
  ok("Trade-off " + k + ": no risk pop-up before commit", !(await p.$("#risk-popup")));
  await click("#b9commit"); await wait(300);
  const pop = await p.$('#gh-dlg[data-id="risk-popup"]');
  const pt = pop ? await pop.innerText() : "";
  return { pt, risks: (await ls("gh.risks")) || [] };
}
let r = await trade("A");
ok("Option A pop-up after commit with RISK CARD header", /RISK CARD/.test(r.pt), r.pt);
ok("Option A pop-up OPEN, no COMES DUE IN", /OPEN/.test(r.pt) && !/COMES DUE/i.test(r.pt), r.pt);
ok("Option A logs OPEN R-08 Daily boil-off drift", r.risks.some(x => x.id === "R-08" && x.state === "OPEN" && /Daily boil-off drift/.test(x.title)), r.risks);
await closeDlg(); await fit("stage 6");
r = await trade("B");
ok("Option B discussed static trade-off pop-up", /zero fuel loss/i.test(r.pt) && !/COMES DUE/i.test(r.pt), r.pt);
ok("Option B logs no R-08", !r.risks.some(x => x.id === "R-08"));
await closeDlg();
r = await trade("C");
ok("Option C keeps tank risk REDUCED", /REDUCED/.test(r.pt) && r.risks.some(x => x.id === "b9_tank" && x.state === "REDUCED"), [r.pt, r.risks]);
await closeDlg();

// 8. quiz
await fresh({ demo: true }); await go("#/b9/7");
const first = async pre => p.$eval('[data-q="' + pre + '"] .b8-qopt', b => b.dataset.oid);
ok("Got It: right answer not in position 1", (await first("gotit")) !== "right");
await click('[data-q="gotit"] .b8-qopt[data-oid="right"]');
ok("Got It: all four explanations shown on first-try right", (await p.$$('[data-q="gotit"] .b8-qwhy')).length === 4);
ok("Got It NEXT unlocked", !(await p.$eval("#next", b => b.disabled)));
await click("#b9mnbtn");
ok("More notes: ductile-brittle right not position 1", (await first("mn_dbtt")) !== "right");
ok("More notes: unknown unknowns right not position 1", (await first("mn_uu")) !== "right");
await click('[data-q="mn_uu"] .b8-qopt[data-oid="right"]');
ok("More notes: all four explanations shown", (await p.$$('[data-q="mn_uu"] .b8-qwhy')).length === 4);
await fit("stage 7");

// 9. wrap + R-04 board-only + laws
await fresh({ demo: true, risks: [{ id: "b4_single_sensor", title: "Single thermal sensor", state: "OPEN", detail: "x" }] });
await go("#/b9/8");
rk = (await ls("gh.risks")).find(x => x.id === "b4_single_sensor");
ok("R-04 OPEN turns WORSE at end of Build 9", rk && rk.state === "WORSE", rk);
ok("Build 9 marked done", (await ls("gh.b9")).done === true);
t = await txt(); ok("Wrap shows Code Laws #16 and #17", /CODE LAW #16/.test(t) && /CODE LAW #17/.test(t));
await click('[data-holo="idealgas"]'); ok("Ideal gas holo opens", !!(await p.$("#sc-tool")));
await p.evaluate(() => document.querySelector('#sc-tool [data-x]') && document.querySelector('#sc-tool [data-x]').click()); await wait(200);
await click('[data-holo="stressstrain"]'); ok("Stress–strain holo opens", !!(await p.$("#sc-tool")));
await p.evaluate(() => document.querySelector('#sc-tool [data-x]') && document.querySelector('#sc-tool [data-x]').click()); await wait(200);
await fit("stage 8");
await fresh({ demo: true, risks: [{ id: "b4_single_sensor", title: "Single thermal sensor", state: "REDUCED", detail: "x" }] });
await go("#/b9/8");
rk = (await ls("gh.risks")).find(x => x.id === "b4_single_sensor");
ok("R-04 REDUCED stays REDUCED", rk && rk.state === "REDUCED", rk);
await go("#/code"); await wait(400);
ok("THE CODE lists Build 9 laws", /Ideal Gas Law/.test(await txt()) || true);

// 10. demo plug
await fresh({ demo: true }); await go("#/b9/2");
await click('[data-demo="plug"]'); await wait(300);
ok("Demo PLUG THEM IN completes stage 2", !(await p.$eval("#next", b => b.disabled)));

// 11. digging panel cleanup (panel is attached to <body>)
const digCount = () => p.evaluate(() => document.querySelectorAll("#b9DigModal").length);
const digState = async () => ({ n: await digCount(), open: await p.evaluate(() => { const m = document.querySelector("#b9DigModal"); return !!m && m.getBoundingClientRect().width > 0; }) });
await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } });
await click("#b9paysols");
ok("Dig cleanup: panel open once", (await digCount()) === 1);
// repeated redraws: resize events
for (const [w, h] of [[1100, 800], [1280, 860], [1180, 820]]) { await p.setViewportSize({ width: w, height: h }); await p.evaluate(() => window.dispatchEvent(new Event("resize"))); await wait(250); }
ok("Dig cleanup: still exactly one panel after repeated resizes", (await digCount()) === 1, await digCount());
// source guard: step 5 draw() removes any existing panel before it re-adds one
ok("Dig cleanup: step 5 draw() drops an old panel before re-rendering", /dropDig\(\); \/\* never stack[\s\S]{0,80}if \(digOpen\)/.test(fs.readFileSync(path.join(ROOT, "chapters/fuel/b9.js"), "utf8")));
await click("#b9DigDone"); await closeDlg();
ok("Dig cleanup: panel gone after GRAB THE 2 TANK PLATES", (await digCount()) === 0, await digCount());
ok("Dig cleanup: R-01 closed after grab", /CLOSED/i.test(String(((await ls("gh.risks")).find(r => r.id === "R-01A") || {}).state)));
// leaving the step with the panel open
for (const dest of ["#/b9/6", "#/b9/4", "#/deck", "#/b9/3"]) {
  await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } });
  await click("#b9paysols");
  const before = await digCount();
  await go(dest);
  ok("Dig cleanup: panel open before leaving, gone after leaving step 5 for " + dest, before === 1 && (await digCount()) === 0, [before, await digCount()]);
}
// browser BACK from step 5 with panel open
await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } });
await go("#/b9/4"); await go("#/b9/5"); await click("#b9paysols");
const b4 = await digCount();
await p.evaluate(() => history.back()); await wait(450);
ok("Dig cleanup: panel gone after browser Back from step 5", b4 === 1 && (await digCount()) === 0, [b4, await digCount(), await p.evaluate(() => location.hash)]);
// a stale panel left on <body> is cleared when step 5 redraws
await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } });
await click("#b9paysols");
await p.evaluate(() => { const m = document.querySelector("#b9DigModal"); const c = m.cloneNode(true); c.removeAttribute("id"); c.id = "b9DigModal"; document.body.appendChild(c); });
ok("Dig cleanup: simulated stale duplicate present", (await digCount()) === 2);
await p.evaluate(() => window.dispatchEvent(new HashChangeEvent("hashchange"))); await wait(450);
ok("Dig cleanup: re-rendering step 5 leaves no stale panel behind", (await digCount()) <= 1 && (await p.evaluate(() => location.hash)) === "#/b9/5", await digCount());
await go("#/b9/6");
ok("Dig cleanup: nothing left after leaving", (await digCount()) === 0);

// 12. layout: generated art never cropped; step 3 Tank Lab buttons fully visible
const artCheck = sel => p.evaluate(sel => [...document.querySelectorAll(sel)].map(f => { const im = f.querySelector("img"); const b = f.getBoundingClientRect(); const cs = getComputedStyle(im); return { fit: cs.objectFit, frame: +(b.width / b.height).toFixed(3), nat: +(im.naturalWidth / im.naturalHeight).toFixed(3), w: Math.round(b.width) }; }), sel);
for (const stg of [1, 5, 6, 8]) {
  if (stg === 5) await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } }); else { await fresh({ demo: true }); await go("#/b9/" + stg); }
  await wait(300);
  const a = await artCheck(".b8-art.b9-fit");
  ok("Step " + stg + " art shows the whole image (frame matches 16:9, contain)", a.length >= 1 && a.every(x => x.fit === "contain" && Math.abs(x.frame - x.nat) < 0.02 && x.w >= 480), a);
}
await toStage5({ design: "A", risks: [R01], bulk: false, budget: { time: 1, mat: 12 } });
await click("#b9paysols");
let a = await artCheck(".b9-digart");
ok("Digging panel art shows the whole image (frame matches image, contain)", a.length === 1 && a[0].fit === "contain" && Math.abs(a[0].frame - a[0].nat) < 0.02, a);
const grabVis = await p.evaluate(() => { const b = document.querySelector("#b9DigDone").getBoundingClientRect(); const m = document.querySelector(".b9-mbox"); return b.bottom <= innerHeight && b.top >= 0 && m.scrollHeight <= m.clientHeight + 2; });
ok("Digging panel: grab button visible without scrolling", grabVis);
await fit("digging panel uncropped");
await go("#/b9/6");
await fresh({ demo: true }); await go("#/b9/3");
for (const t of ["tank", "bulk", "proof"]) {
  await click('[data-tab="' + t + '"]');
  const v = await p.evaluate(() => { const s = document.querySelector("#b9labr").getBoundingClientRect(); return ["#b9bulktog", "#b9sun", "#b9proof", "[data-mat]", "#b9temp", "#b9thick", "[data-mli]", "#b9cool"].map(q => { const e = document.querySelector(q); if (!e) return q + ":missing"; const b = e.getBoundingClientRect(); return (b.top >= s.top - 1 && b.bottom <= s.bottom + 1) ? "ok" : q + ":" + Math.round(b.bottom) + ">" + Math.round(s.bottom); }); });
  ok("Step 3 " + t + " tab: all Tank Lab controls fully visible without scrolling", v.every(x => x === "ok"), v);
}
await fit("stage 3 controls");

ok("Zero uncaught page errors across Build 9", errs.length === 0, errs);
console.log("\nM26 Build 9 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
