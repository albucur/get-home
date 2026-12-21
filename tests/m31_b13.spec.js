/* M31 · Build 13: Keep It Upright (Leg 5), staging only.
   Covers: #/b13/1..9, 20 m tethered test hop, Dad Memory "Crawl, walk, run" (no Message lamp), Toy 13A PID Balance Lab
   (P wobbles, PD settles, I trims the lean, windup with clamp locked and I at MAX, anti-windup, END TILT readout),
   Toy 13B 2-of-3 voting (gyro #2 45 deg, #1 and #3 0.2 deg), Toy 13C sample rate and aliasing, J-MOM3 reminder and scheduler
   flush, parts -3 once, trade-off A/B on R-12 (-1 board for A), Got It + 2 More notes (scrambled), wrap Code Laws #25/#26,
   Leg 5 deck unlock, Demo Mode, Build 12 step 6 axis label and step 4 unsolved units, banned words. 1180x820. */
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
const SHOTS = "/workspace/get-home/overnight-dec21/b13-shots/m31";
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
const setR = async (sel, v) => { await p.$eval(sel, (e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, v); await wait(200); };
const slog = () => p.evaluate(() => (GH.audio && GH.audio.log) ? GH.audio.log.slice() : []);
const nextOn = () => p.$eval("#next", b => !b.disabled);
const shot = n => p.screenshot({ path: SHOTS + "/" + n + ".png" });
const svgTxt = sel => p.$eval(sel, e => e.textContent).catch(() => "");
const mat = async () => ((await ls("gh.budget")) || {}).mat;
const closePop = async () => { const b = await p.$('[role=dialog] button, #risk-popup button, .gh-riskpop button'); if (b) { await b.evaluate(e => e.click()); await wait(250); } };
async function fresh(store) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem("gh.demo", "1"); localStorage.setItem("gh.budget", JSON.stringify({ time: 1, mat: 20 })); if (s) localStorage.setItem("gh.b13", JSON.stringify(s)); }, store || null);
  await p.reload(); await wait(400);
}

// 0. static
const src = ["chapters/fuel/b13-data.js", "chapters/fuel/b13.js", "chapters/fuel/b13.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const strip = s => s.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "").replace(/class="/g, "");
ok("Build 13 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(strip(src)));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b13-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 13 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("Build 13 files wired in index.html", /b13-data\.js/.test(idx) && /fuel\/b13\.js/.test(idx) && /fuel\/b13\.css/.test(idx));
ok("Art exists: b13_test_hop.jpg", fs.existsSync(path.join(ROOT, "assets/art/launch/b13_test_hop.jpg")));
await fresh();
const dd = await p.evaluate(() => window.GH_B13);
ok("Build 13 data loads", !!dd);
const pos = [dd.stage8.gotIt, ...dd.stage8.moreNotes].map(q => q.opts.findIndex(o => o.right));
ok("Quiz right answers scrambled and never first (" + pos.map(i => i + 1).join(", ") + ")", pos.every(i => i > 0) && new Set(pos).size > 1, pos);
ok("Got It Right Principle is the Rev 2 text", dd.stage8.gotIt.opts.find(o => o.right).text === "Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor.");
ok("More notes: PID roles, voting", dd.stage8.moreNotes.map(m => m.concept).join("|") === "CONCEPT · PID ROLES|CONCEPT · 2-OF-3 VOTING");
ok("Trade-off has the two Rev 2 options", dd.stage7.options.map(o => o.k).join("") === "AB" && /3rd gyro/.test(dd.stage7.options[0].name) && /manual cross-check/.test(dd.stage7.options[1].name));
ok("Dad memory is Rev 2 “Crawl, walk, run.”", /Crawl, walk, run\./.test(dd.stage2.dad.text));

// 1. Step 1 test hop
await go("#/b13/1");
let t = await txt();
ok("Step 1: 20 m tethered test hop", /20 M TETHERED TEST HOP/.test(t) && /TETHERED TEST HOP · 20 M CEILING/.test(t));
ok("Step 1: draft pencil line adapted", /A rocket is a pencil balanced on a jet\./.test(t));
ok("Step 1: bracketed sound cues", /\[engine roar\] \[alarm chirp\]/.test(t) && !/SFX CUE/.test(t));
ok("Step 1: test hop art shown", await p.$eval(".b8-art img", i => /b13_test_hop/.test(i.src) && i.naturalWidth > 0).catch(() => false));
ok("Step 1: header LEG 5 · LAUNCH / KEEP IT UPRIGHT", /LEG 5 · LAUNCH/.test(t) && /KEEP IT UPRIGHT/.test(t));
ok("Parts: Build 13 costs 3 parts on entry (20 → 17)", (await mat()) === 17, await mat());
await go("#/b12/1"); await go("#/b13/1");
ok("Parts: −3 not charged twice", (await mat()) === 17, await mat());
await fit("step 1"); await shot("s1");

// 2. Dad memory + P / PD
await go("#/b13/2");
t = await txt();
ok("Step 2: Dad Memory “Crawl, walk, run.”", /DAD MEMORY/.test(t) && /Crawl, walk, run\./.test(t));
ok("Step 2: saying saved card", /DAD’S SAYING SAVED · CRAWL, WALK, RUN/.test(t));
ok("Step 2: Dad memory does not light the white Message lamp", !(await p.$eval("#lamp-msg", e => e.classList.contains("on") || e.classList.contains("lit")).catch(() => false)));
ok("Step 2: KAY P, D, I lines", /Start with P: correct in proportion to the error\./.test(t) && /It damps the wobble\./.test(t) && /fixes a steady lean\./.test(t));
ok("Step 2: NEXT locked at start", !(await nextOn()));
await setR("#b13kp", 6); await click("#b13run");
t = await svgTxt("#b13pid");
ok("Step 2: P alone keeps wobbling", /STILL WOBBLING/.test(t), t.slice(-80));
ok("Step 2: NEXT still locked after P only", !(await nextOn()));
await setR("#b13kd", 2); await click("#b13run");
t = await svgTxt("#b13pid");
ok("Step 2: PD settles upright (END TILT 0.0°)", /END TILT 0\.0°/.test(t) && !/STILL WOBBLING|FELL/.test(t), t.slice(-80));
ok("Step 2: NEXT unlocked after P and PD runs", await nextOn());
await fit("step 2"); await shot("s2");

// 3. I and windup
await go("#/b13/3");
t = await txt();
ok("Step 3: Yo maxes the Integral", /The Integral knob goes all the way up!/.test(t));
ok("Step 3: PID formula on its own line", (await p.$$eval(".b13-eql", es => es.map(e => e.textContent))).some(s => /u = K_p · e \+ K_i · ∫e dt \+ K_d · de\/dt/.test(s)));
ok("Step 3: NEXT locked at start", !(await nextOn()));
ok("Step 3: starts from tuned P and D (8 / 2)", (await p.$eval("#b13kp", e => e.value)) === "8" && (await p.$eval("#b13kd", e => e.value)) === "2");
await click("#b13lean"); await setR("#b13ki", 1); await click("#b13run");
t = await svgTxt("#b13pid");
ok("Step 3: PID with I trims the steady lean (END TILT 0.0°)", /END TILT 0\.0°/.test(t), t.slice(-80));
await click("#b13clamp"); await setR("#b13ki", 5); await click("#b13run");
t = await svgTxt("#b13pid");
ok("Step 3: clamp locked, I at MAX → windup, falls over", /FELL OVER/.test(t) && /CLAMP: LOCKED 0 TO 3 S/.test(t), t.slice(-90));
ok("Step 3: windup explanation appears", /That’s windup\./.test(await txt()));
await click("#b13anti"); await click("#b13run");
t = await svgTxt("#b13pid");
ok("Step 3: anti-windup recovers and readout shows END TILT −1.0°", /END TILT -1\.0°|END TILT −1\.0°/.test(t) && !/STILL WOBBLING/.test(t), t.slice(-90));
ok("Step 3: NEXT unlocked after PID, windup and anti-windup", await nextOn());
await fit("step 3"); await shot("s3");

// 4. voting
await go("#/b13/4");
ok("Step 4: NEXT locked at start", !(await nextOn()));
await click('[data-lie="2"]');
t = await svgTxt("#b13vote");
ok("Step 4: gyro #2 reads 45.0°, #1 and #3 read 0.2°", /GYRO #245\.0°/.test(t) && /GYRO #10\.2°/.test(t) && /GYRO #30\.2°/.test(t), t);
ok("Step 4: 2-of-3 vote gives 0.2° and outvotes the lying sensor", /MIDDLE VALUE\)0\.2°✓ OUTVOTES/.test(t), t);
ok("Step 4: trusting gyro #2 alone steers on a lie", /45\.0°✗ STEERS ON A LIE/.test(t));
await setR("#b13truth", 4);
ok("Step 4: NEXT unlocked after a lie and a tilt change", await nextOn());
await fit("step 4"); await shot("s4");

// 5. aliasing
await go("#/b13/5");
t = await txt();
ok("Step 5: draft sampling line", /Sample too slowly, and the controller chases ghosts\./.test(t));
ok("Step 5: NEXT locked at start", !(await nextOn()));
ok("Step 5: 20 Hz sampling shows no ghost", /NO GHOST WOBBLE/.test(await svgTxt("#b13alias")));
await setR("#b13fs", 3);
t = await svgTxt("#b13alias");
ok("Step 5: 3 Hz sampling of a 2 Hz wobble aliases to a 1.0 Hz ghost", /ALIASING · SAMPLES TRACE A GHOST WOBBLE AT 1\.0 HZ/.test(t), t.slice(-90));
ok("Step 5: NEXT unlocked", await nextOn());
await fit("step 5"); await shot("s5");

// 6. scheduler
await go("#/b13/6");
t = await txt();
ok("Step 6: Mom recording dentist and Yo’s haircut", /Reminder: dentist appointment, and don’t forget Yo’s haircut!/.test(t));
ok("Step 6: Avi reminder line", /That reminder played at the wrong time\. Again\./.test(t));
ok("Step 6: scheduler fix facts (COMM_RELAY_SLOT_09, 17 minutes, 14:19, 14:02)", /COMM_RELAY_SLOT_09 jammed behind the landing-impact freeze/.test(t) && /seventeen minutes later, at 14:19/.test(t) && /14:02 clearance/.test(t));
ok("Step 6: bracketed cue [reminder chime]", /\[reminder chime\]/.test(t));
ok("Step 6: queue shows held and queued items before flush", /HELD BEHIND COMM_RELAY_SLOT_09/.test(await p.$eval("#b13queue", e => e.innerText)));
ok("Step 6: NEXT locked before flush", !(await nextOn()));
await shot("s6_before");
await click("#b13flush");
t = await txt();
ok("Step 6: FLUSH & RESET QUEUE resolves the mystery, 0 parts", /QUEUE FLUSHED & RESET · MYSTERY RESOLVED MECHANICALLY · SCHEDULER PATCH: 0 PARTS/.test(t));
ok("Step 6: queue cleared", /CLEARED/.test(await p.$eval("#b13queue", e => e.innerText)));
ok("Step 6: scheduler patch costs 0 parts (still 17)", (await mat()) === 17, await mat());
ok("Step 6: NEXT unlocked", await nextOn());
await fit("step 6"); await shot("s6_after");

// 7. trade-off
for (const k of ["A", "B"]) {
  await fresh(); await go("#/b13/1");
  await go("#/b13/7");
  if (k === "A") { ok("Step 7: NEXT locked before commit", !(await nextOn())); ok("Step 7: two options", (await p.$$("[data-plan]")).length === 2); }
  await click('[data-plan="' + k + '"]'); await click("#b13commit"); await wait(300);
  const risks = (await p.evaluate(() => GH.risks())).filter(r => r.id === "b13_gyro");
  if (k === "A") {
    ok("Step 7 A: R-12 OPEN → REDUCED", risks.length === 1 && risks[0].state === "REDUCED" && risks[0].code === "R-12", risks);
    ok("Step 7 A: wiring the 3rd gyro costs 1 board (17 → 16)", (await mat()) === 16, await mat());
  } else {
    ok("Step 7 B: R-12 stays OPEN", risks.length === 1 && risks[0].state === "OPEN", risks);
    ok("Step 7 B: no board spent (17)", (await mat()) === 17, await mat());
  }
  const pop = await p.evaluate(() => [...document.querySelectorAll("body *")].filter(e => /RISK CARD · R-12/.test(e.textContent) && e.children.length < 12).map(e => e.textContent).join(" "));
  ok("Step 7 " + k + ": risk pop-up shows R-12, no internal key", /R-12/.test(pop) && !/b13_gyro/.test(pop), pop.slice(0, 160));
  await shot("s7_" + k);
  await closePop();
  ok("Step 7 " + k + ": committed, NEXT unlocked", /COMMITTED Option/.test(await txt()) && (await nextOn()));
  await fit("step 7 " + k);
}

// 8. Got It
await go("#/b13/8");
ok("Step 8: NEXT locked before the right answer", !(await nextOn()));
await click('[data-q="gotit"] [data-oid="goofy"]');
ok("Step 8: wrong answer shows all four explanations", (await p.$$('[data-q="gotit"] .b8-qwhy')).length === 4);
ok("Step 8: NEXT still locked after wrong answer", !(await nextOn()));
await click('[data-q="gotit"] [data-oid="right"]');
ok("Step 8: right answer unlocks NEXT", await nextOn());
await click("#b13mnbtn");
ok("Step 8: two More notes shown", (await p.$$('[data-q^="mn_"]')).length === 2);
await click('[data-q="mn_pid"] [data-oid="right"]');
ok("Step 8: More note shows all four explanations", (await p.$$('[data-q="mn_pid"] .b8-qwhy')).length === 4);
await fit("step 8"); await shot("s8");

// 9. wrap
await go("#/b13/9");
t = await txt();
ok("Step 9: Code Laws #25 and #26", /CODE LAW #25/.test(t) && /PID Feedback Control/.test(t) && /CODE LAW #26/.test(t) && /2-of-3 Voting & Sample Rate/.test(t));
ok("Step 9: bridge to Build 14", /Next: Build 14, Climb to Orbit\./.test(t));
ok("Step 9: Build 13 marked done", !!((await ls("gh.b13")) || {}).done);
await fit("step 9"); await shot("s9");

// 10. deck
const deckFresh = async (demo, b12, b13) => {
  await p.goto(URL0); await wait(300);
  await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.evaluate(o => {
    localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1, fuel: 1, ascent: 1 }));
    localStorage.setItem("gh.introDone", "1");
    localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
    localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
    localStorage.setItem("gh.yi", JSON.stringify({ done: 1 }));
    ["gh.b3", "gh.b4", "gh.med", "gh.b5", "gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 })));
    ["gh.b6", "gh.b7", "gh.b8", "gh.b9", "gh.b10", "gh.b11"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true })));
    if (o.b12) localStorage.setItem("gh.b12", JSON.stringify({ done: true }));
    if (o.b13) localStorage.setItem("gh.b13", JSON.stringify({ done: true }));
    if (o.demo) localStorage.setItem("gh.demo", "1");
  }, { demo, b12, b13 });
  await p.reload(); await go("#/deck", 700);
};
await deckFresh(false, false, false);
ok("Deck: Build 13 locked before Build 12 is done", !(await p.$('a[data-item="b13"]')));
await deckFresh(false, true, false);
ok("Deck: Build 13 open after Build 12", !!(await p.$('a[data-item="b13"]')));
ok("Deck: Build 13 links to #/b13/1", (await p.$eval('a[data-item="b13"]', a => a.getAttribute("href")).catch(() => "")) === "#/b13/1");
ok("Deck: Leg 5 foot reads BUILD 12 COMPLETE · BUILD 13 NEXT", /BUILD 12 COMPLETE · BUILD 13 NEXT/.test(await txt()));
ok("Deck: Builds 14 and 15 stay locked", !(await p.$('a[data-item="b14"]')) && !(await p.$('a[data-item="b15"]')));
await shot("deck_open");
await deckFresh(false, true, true);
ok("Deck: Build 13 shows DONE after it is finished", await p.$eval('a[data-item="b13"]', a => a.classList.contains("done")).catch(() => false));
ok("Deck: Leg 5 foot reads BUILD 13 COMPLETE · BUILD 14 NEXT", /BUILD 13 COMPLETE · BUILD 14 NEXT/.test(await txt()));
await deckFresh(true, false, false);
ok("Deck: Build 13 jumpable in Demo Mode", !!(await p.$('a[data-item="b13"]')));

// 11. Demo Mode
await fresh();
await go("#/b13/1");
ok("Demo strip on Build 13", !!(await p.$(".demostrip")));
for (const n of [2, 3, 4, 5, 6, 7, 8]) {
  await go("#/b13/" + n);
  await click('[data-demo="plug"]'); await wait(300); await closePop();
  ok("Demo PLUG THEM IN unlocks NEXT on step " + n, await nextOn());
}
await go("#/b13/8");
await click('[data-demo="ans"]'); await wait(200);
ok("Demo SHOW ANSWER highlights the Right Principle", (await p.$$(".demo-ans")).length >= 1);

// 12. Build 12 notes
await fresh(); await go("#/b12/6");
ok("Build 12 step 6: y-axis label reads Δv / v_e", /Δv \/ v_e/.test(await txt()) || /Δv \/ v_e/.test(await p.evaluate(() => [...document.querySelectorAll("svg text")].map(e => e.textContent).join("|"))));
await p.goto(URL0); await wait(300); await p.evaluate(() => localStorage.clear()); await p.reload(); await go("#/b12/4", 700);
t = await p.$eval("#b12bb", e => e.textContent).catch(() => "");
const u12 = t.replace(/\s/g, ""); const cards = u12.slice(0, u12.indexOf("PROBE"));
ok("Build 12 step 4: unsolved units show ? and no unit names", /\?UNIT1\?UNIT2\?UNIT3\?UNIT4\?UNIT5/.test(cards) && !/BUS|VALVE|GYRO|RADIO|HEATER/i.test(cards), cards);

// 13. banned words on screen
for (let n = 1; n <= 9; n++) {
  await fresh(); await go("#/b13/" + n);
  ok("Step " + n + ": no banned words, Yohan or SFX CUE on screen", !/\b(lesson|lecture|module|homework|Yohan)\b|SFX CUE/i.test(await txt()));
}
ok("Zero uncaught page errors across Build 13", errs.length === 0, errs);
console.log("\nM31 Build 13 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
