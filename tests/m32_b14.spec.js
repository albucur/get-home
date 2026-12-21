/* M32 · Build 14: Climb to Orbit (Leg 5), staging only.
   Covers: #/b14/1..9, Earth relay, cannonball + J-O4, gravity turn, Dad Memory "Finish strong." (no Message lamp),
   Yo's footrace (lane buttons reachable), typed-code closed-loop guidance (editor, RUN, days, readouts,
   ellipse apoapsis 300.2 km with periapsis shown, phase error under 0.8 km, open-loop plan misses, never "circular"),
   phasing (lower orbit catches up), trade-off A/B/C with R-13 OPEN / R-14 REDUCED, Got It + 2 More notes (scrambled),
   wrap Code Laws #27/#28, parts -2 once, Leg 5 deck unlock, Demo Mode, banned words, three viewports. */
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
const SHOTS = "/workspace/get-home/overnight-dec21/b14-shots/m32";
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
const setR = async (sel, v) => { await p.$eval(sel, (e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, v); await wait(200); };
const nextOn = () => p.$eval("#next", b => !b.disabled);
const shot = n => p.screenshot({ path: SHOTS + "/" + n + ".png" });
const svgTxt = sel => p.$eval(sel, e => e.textContent).catch(() => "");
const mat = async () => ((await ls("gh.budget")) || {}).mat;
const closePop = async () => { const b = await p.$('[role=dialog] button, #risk-popup button, .gh-riskpop button'); if (b) { await b.evaluate(e => e.click()); await wait(250); } };
async function fresh(store, demo = true) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(o => { localStorage.clear(); if (o.demo) localStorage.setItem("gh.demo", "1"); localStorage.setItem("gh.budget", JSON.stringify({ time: 1, mat: 20 })); if (o.s) localStorage.setItem("gh.b14", JSON.stringify(o.s)); }, { s: store || null, demo });
  await p.reload(); await wait(400);
}

// 0. static
const src = ["chapters/fuel/b14-data.js", "chapters/fuel/b14.js", "chapters/fuel/b14.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const strip = s => s.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "").replace(/class="/g, "");
ok("Build 14 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(strip(src)));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b14-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 14 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("Build 14 files wired in index.html", /b14-data\.js/.test(idx) && /fuel\/b14\.js/.test(idx) && /fuel\/b14\.css/.test(idx));
ok("Art exists: b14_ascent_liftoff.jpg and b14_orbit_argo.jpg", fs.existsSync(path.join(ROOT, "assets/art/launch/b14_ascent_liftoff.jpg")) && fs.existsSync(path.join(ROOT, "assets/art/launch/b14_orbit_argo.jpg")));
await fresh();
const dd = await p.evaluate(() => window.GH_B14);
ok("Build 14 data loads", !!dd);
const pos = [dd.stage8.gotIt, ...dd.stage8.moreNotes].map(q => q.opts.findIndex(o => o.right));
ok("Quiz right answers scrambled and never first (" + pos.map(i => i + 1).join(", ") + ")", pos.every(i => i > 0) && new Set(pos).size > 1, pos);
ok("Got It Right Principle is the Rev 2 text", dd.stage8.gotIt.opts.find(o => o.right).text === "Orbit is falling sideways fast enough to miss the planet, and closed-loop guidance adapts to real conditions instead of flying blind.");
ok("More notes: gravity turn, closed vs open loop", dd.stage8.moreNotes.map(m => m.concept).join("|") === "CONCEPT · GRAVITY TURN|CONCEPT · CLOSED VS OPEN LOOP");
ok("Trade-off has the three Rev 2 options A/B/C", dd.stage7.options.map(o => o.k).join("") === "ABC");
ok("Dad memory is Rev 2 “Finish strong.”", /Finish strong\./.test(dd.stage4.dad.text));

// 1
await go("#/b14/1");
let t = await txt();
ok("Step 1: Earth relay line", /Nostos Base, this is Earth\. We read you\./.test(t));
ok("Step 1: orbit slipped lines", /Mars is out from behind the Sun\. Earth is back\./.test(t) && /The ride home waits in orbit\. Its orbit just slipped\./.test(t));
ok("Step 1: bracketed sound cue, no SFX CUE", /\[radio carrier tone\]/.test(t) && !/SFX CUE/.test(t));
ok("Step 1: header LEG 5 · LAUNCH / CLIMB TO ORBIT", /LEG 5 · LAUNCH/.test(t) && /CLIMB TO ORBIT/.test(t));
ok("Step 1: art shown", await p.$eval(".b8-art img", i => /b14_/.test(i.src) && i.naturalWidth > 0).catch(() => false));
ok("Parts: Build 14 costs 2 parts on entry (20 → 18)", (await mat()) === 18, await mat());
await go("#/b14/2"); await go("#/b14/1");
ok("Parts: −2 not charged twice", (await mat()) === 18, await mat());
await fit("step 1"); await shot("s1");

// 2 cannonball
await go("#/b14/2");
t = await txt();
ok("Step 2: cannonball line", /Throw something sideways fast enough/.test(t));
ok("Step 2: J-O4 twelve axe heads", /twelve axe heads/.test(t));
ok("Step 2: NEXT locked at start", !(await nextOn()));
await setR("#b14cv", 1); await click("#b14fire");
let s = await svgTxt("#b14cannon");
ok("Step 2: slow shot falls to the ground", /FELL|GROUND|LAND/i.test(s), s.slice(-160));
ok("Step 2: NEXT still locked after one outcome", !(await nextOn()));
await setR("#b14cv", 3.5); await click("#b14fire");
s = await svgTxt("#b14cannon");
ok("Step 2: circular speed at the cannon height (3.5 km/s) circles Mars", /ORBIT|CIRCL/i.test(s), s.slice(-160));
ok("Step 2: readout shows circular speed near 3.4 km/s", /CIRCULAR 3\.\d\d/.test(s), s.slice(-160));
ok("Step 2: NEXT unlocked after fall and orbit", await nextOn());
await setR("#b14cv", 5.2); await click("#b14fire");
s = await svgTxt("#b14cannon");
ok("Step 2: fast shot escapes", /ESCAPE/i.test(s), s.slice(-160));
await fit("step 2"); await shot("s2");

// 3 gravity turn
await go("#/b14/3");
t = await txt();
ok("Step 3: gravity turn line", /then tip over and build sideways speed\. That’s the gravity turn\./.test(t));
ok("Step 3: NEXT locked at start", !(await nextOn()));
await setR("#b14tipd", 0); await click("#b14fly");
s = await svgTxt("#b14gt");
ok("Step 3: straight up builds no sideways speed", /SIDEWAYS 0\.00 KM\/S/.test(s), s.slice(-160));
ok("Step 3: NEXT still locked after straight up only", !(await nextOn()));
await setR("#b14tiph", 10); await setR("#b14tipd", 60); await click("#b14fly");
s = await svgTxt("#b14gt");
ok("Step 3: gravity turn builds sideways speed (~1.6 km/s)", /SIDEWAYS 1\.\d\d KM\/S/.test(s), s.slice(-160));
ok("Step 3: NEXT unlocked after straight up and gravity turn", await nextOn());
await fit("step 3"); await shot("s3");

// 4 dad + footrace
await go("#/b14/4");
t = await txt();
ok("Step 4: Dad Memory “Finish strong.”", /DAD MEMORY/.test(t) && /Finish strong\./.test(t));
ok("Step 4: saying saved card", /DAD’S SAYING SAVED · FINISH STRONG/.test(t));
ok("Step 4: Dad memory does not light the white Message lamp", !(await p.$eval("#lamp-msg", e => e.classList.contains("on") || e.classList.contains("lit")).catch(() => false)));
ok("Step 4: Yo “The smaller circle is faster?!”", /The smaller circle is faster\?!/.test(t));
ok("Step 4: NEXT locked at start", !(await nextOn()));
const lanesIn = await p.evaluate(() => { const sc = document.querySelector("#b14sr"); const r = sc.getBoundingClientRect(); return [...document.querySelectorAll("[data-l1],[data-l2],#b14racebtn")].every(b => { const q = b.getBoundingClientRect(); return q.top >= r.top && q.bottom <= r.bottom + 1; }); });
ok("Step 4: lane buttons and RUN ONE LAP reachable without scrolling at 1180x820", lanesIn);
await click("#b14racebtn");
s = await svgTxt("#b14race");
ok("Step 4: inside lane finishes sooner (smaller circle)", /INSIDE FINISHES [\d.]+ S SOONER/.test(s), s.slice(-200));
ok("Step 4: orbit laps, low orbit faster", /LOW ORBIT · 300 KM/.test(s) && /LOW ORBIT LAPS SOONER/.test(s));
ok("Step 4: NEXT unlocked after the race", await nextOn());
await fit("step 4"); await shot("s4");

// 5 typed code
await fresh(); await go("#/b14/5");
t = await txt();
ok("Step 5: “This time you type the guidance yourself.”", /This time you type the guidance yourself\./.test(t));
ok("Step 5: Automate last line", /Automate last\./.test(t));
ok("Step 5: editor present and editable", await p.$eval("#b14src", e => e.tagName === "TEXTAREA" && !e.readOnly && !e.disabled).catch(() => false));
ok("Step 5: starter code has blanks", /___/.test(await p.$eval("#b14src", e => e.value)));
ok("Step 5: NEXT locked at start", !(await nextOn()));
for (const d of ["calm", "thin", "thick", "weak", "strong"]) ok("Step 5: flight day button " + d, !!(await p.$('[data-day="' + d + '"]')));
ok("Step 5: RUN, RESET CODE, LOAD OPEN-LOOP PLAN present", !!(await p.$("#b14run")) && !!(await p.$("#b14reset")) && !!(await p.$("#b14open")));
await click("#b14run");
ok("Step 5: running with blanks asks to fill them", /Fill in the blanks/.test(await txt()));
// type the guidance by hand
await p.click("#b14src");
await p.$eval("#b14src", e => { e.value = ""; e.dispatchEvent(new Event("input", { bubbles: true })); });
await p.keyboard.type("while apoapsis < 300:\n  if altitude < 10:\n    hold vertical\n  else:\n    steer(target_pitch)\n  end if\n  throttle for max-Q and G under 4 g\nend\ncutoff", { delay: 2 });
ok("Step 5: typed code is in the editor", /while apoapsis < 300:/.test(await p.$eval("#b14src", e => e.value)) && /cutoff/.test(await p.$eval("#b14src", e => e.value)));
await click("#b14run"); await wait(300);
s = (await svgTxt("#b14code")).replace(/\s+/g, "");
ok("Step 5: apoapsis 300.2 km", /APOAPSIS\(HIGHPOINT\)300\.2KM/.test(s.replace(/\s+/g, "")), s.slice(-300));
ok("Step 5: periapsis shown (86.1 km)", /PERIAPSIS\(LOWPOINT\)86\.1KM/.test(s.replace(/\s+/g, "")), s.slice(-300));
ok("Step 5: phase error under 0.8 km", /PHASEERRORATAPOAPSIS0\.\d\dKM·UNDER0\.8KM/.test(s.replace(/\s+/g, "")), s.slice(-300));
ok("Step 5: max-Q and max G readouts", /MAX-Q·MAXG/.test(s) && /KPA/.test(s));
ok("Step 5: result called an ellipse, never circular", /ELLIPSE/.test(s) && !/CIRCULAR/i.test(s), s.slice(-200));
ok("Step 5: trajectory drawn with apoapsis and periapsis labels", /APOAPSIS/.test(s) && /PERIAPSIS/.test(s) && /DOWNRANGE/.test(s));
ok("Step 5: NEXT unlocked after an on-target run", await nextOn());
await fit("step 5"); await shot("s5_typed");
for (const d of ["thin", "thick"]) {
  await click('[data-day="' + d + '"]'); await click("#b14run"); await wait(200);
  s = (await svgTxt("#b14code")).replace(/\s+/g, "");
  ok("Step 5: closed loop holds apoapsis near 300 km and phase under 0.8 km on " + d + " air", /APOAPSIS\(HIGHPOINT\)300\.\dKM/.test(s) && /UNDER0\.8KM/.test(s), s.slice(-260));
}
await click('[data-day="calm"]'); await click("#b14open"); await click("#b14run"); await wait(200);
s = (await svgTxt("#b14code")).replace(/\s+/g, "");
ok("Step 5: open-loop timed plan misses on the same day", /MISSESTHETARGET|NOTINORBIT/.test(s) && /APOAPSIS\(HIGHPOINT\)327\.\dKM/.test(s), s.slice(-260));
await click("#b14reset");
ok("Step 5: RESET CODE restores the starter with blanks", /___/.test(await p.$eval("#b14src", e => e.value)));

// 6 phasing
await fresh(); await go("#/b14/6");
t = await txt();
ok("Step 6: Gemini 4 line", /Gemini 4 learned that the hard way in 1965\./.test(t));
ok("Step 6: 480 sols line", /roughly 480 sols/.test(t));
ok("Step 6: NEXT locked at start", !(await nextOn()));
await click('[data-chase="up"]'); await click("#b14phrun");
s = await svgTxt("#b14phase");
ok("Step 6: speeding up toward it does not catch up", !/CATCHES UP/.test(s) || /FALLS BEHIND|FURTHER|FARTHER|AHEAD GROWS/i.test(s), s.slice(-200));
ok("Step 6: NEXT still locked after one chase", !(await nextOn()));
await click('[data-chase="lower"]'); await click("#b14phrun");
s = await svgTxt("#b14phase");
ok("Step 6: lower orbit has a shorter lap and catches up", /LOWER · SHORTER LAP · CATCHES UP IN [\d.]+ MIN/.test(s), s.slice(-200));
ok("Step 6: NEXT unlocked after both chases", await nextOn());
await fit("step 6"); await shot("s6");

// 7 trade-off
await fresh(); await go("#/b14/7");
t = await txt();
ok("Step 7: options A, B, C", (await p.$$("[data-plan]")).length === 3);
ok("Step 7: NEXT locked before commit", !(await nextOn()));
await click('[data-plan="A"]'); await click("#b14commit"); await wait(300);
t = await txt();
ok("Step 7: A logs R-13 Tight ascent pitch margin OPEN", /R-13/.test(t) && /Tight ascent pitch margin/.test(t) && /OPEN/.test(t));
await closePop();
ok("Step 7: NEXT unlocked after commit", await nextOn());
ok("Step 7: committed option A shows its effect on the Argo propellant lever", /ARGO PROPELLANT LEVER FOR LEO/.test(await txt()));
ok("Step 7: ascent choice saved for Argo lever", (await p.evaluate(() => localStorage.getItem("gh.b14.ascent"))) === "A");
await fit("step 7"); await shot("s7_A");
await fresh(); await go("#/b14/7");
await click('[data-plan="C"]'); await click("#b14commit"); await wait(300);
t = await txt();
ok("Step 7: C logs R-14 Orbit insertion and phasing risk REDUCED", /R-14/.test(t) && /Orbit insertion and phasing risk/.test(t) && /REDUCED/.test(t));
await closePop();
await fresh(); await go("#/b14/7");
await click('[data-plan="B"]'); await click("#b14commit"); await wait(300);
ok("Step 7: B commits with no tracked card", /COMMITTED/.test(await txt()) && await nextOn());

// 8 got it
await fresh(); await go("#/b14/8");
ok("Step 8: NEXT locked before Got It", !(await nextOn()));
await click('[data-q="gotit"] .b8-qopt[data-oid="irrel"]');
ok("Step 8: wrong answer keeps NEXT locked", !(await nextOn()));
ok("Step 8: all four explanations shown", (await p.$$('[data-q="gotit"] .b8-qwhy')).length === 4);
await click('[data-q="gotit"] .b8-qopt[data-oid="right"]');
ok("Step 8: right answer unlocks NEXT", await nextOn());
await click("#b14mnbtn");
ok("Step 8: More notes open (2 concepts)", (await p.$$('[data-q="mn_gt"]')).length === 1 && (await p.$$('[data-q="mn_loop"]')).length === 1);
await click('[data-q="mn_gt"] .b8-qopt[data-oid="right"]');
ok("Step 8: More note shows all four explanations", (await p.$$('[data-q="mn_gt"] .b8-qwhy')).length === 4);
await fit("step 8"); await shot("s8");

// 9 wrap
await go("#/b14/9");
t = await txt();
ok("Step 9: Code Laws #27 and #28", /CODE LAW #27/.test(t) && /Orbit & the Gravity Turn/.test(t) && /CODE LAW #28/.test(t) && /Kepler Phasing & Closed-Loop Guidance/.test(t));
ok("Step 9: bridge to Build 15", /Next: Build 15, Go \/ No-Go\./.test(t));
ok("Step 9: Build 14 marked done", !!((await ls("gh.b14")) || {}).done);
ok("Step 9: art shown", await p.$eval("img", i => i.naturalWidth > 0).catch(() => false));
await fit("step 9"); await shot("s9");

// 10 deck
const deckFresh = async (demo, b13, b14) => {
  await p.goto(URL0); await wait(300);
  await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.evaluate(o => {
    localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1, fuel: 1, ascent: 1 }));
    localStorage.setItem("gh.introDone", "1");
    localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
    localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
    localStorage.setItem("gh.yi", JSON.stringify({ done: 1 }));
    ["gh.b3", "gh.b4", "gh.med", "gh.b5", "gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 })));
    ["gh.b6", "gh.b7", "gh.b8", "gh.b9", "gh.b10", "gh.b11", "gh.b12"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true })));
    if (o.b13) localStorage.setItem("gh.b13", JSON.stringify({ done: true }));
    if (o.b14) localStorage.setItem("gh.b14", JSON.stringify({ done: true }));
    if (o.demo) localStorage.setItem("gh.demo", "1");
  }, { demo, b13, b14 });
  await p.reload(); await go("#/deck", 700);
};
await deckFresh(false, false, false);
ok("Deck: Build 14 locked before Build 13 is done", !(await p.$('a[data-item="b14"]')));
await deckFresh(false, true, false);
ok("Deck: Build 14 open after Build 13", !!(await p.$('a[data-item="b14"]')));
ok("Deck: Build 14 links to #/b14/1", (await p.$eval('a[data-item="b14"]', a => a.getAttribute("href")).catch(() => "")) === "#/b14/1");
ok("Deck: Leg 5 foot reads BUILD 13 COMPLETE · BUILD 14 NEXT", /BUILD 13 COMPLETE · BUILD 14 NEXT/.test(await txt()));
ok("Deck: Build 15 stays locked", !(await p.$('a[data-item="b15"]')));
await shot("deck_open");
await deckFresh(false, true, true);
ok("Deck: Build 14 shows DONE after it is finished", await p.$eval('a[data-item="b14"]', a => a.classList.contains("done")).catch(() => false));
ok("Deck: Leg 5 foot reads BUILD 14 COMPLETE · BUILD 15 NEXT", /BUILD 14 COMPLETE · BUILD 15 NEXT/.test(await txt()));
await deckFresh(true, false, false);
ok("Deck: Build 14 jumpable in Demo Mode", !!(await p.$('a[data-item="b14"]')));

// 11 demo
await fresh();
await go("#/b14/1");
ok("Demo strip on Build 14", !!(await p.$(".demostrip")));
for (const n of [2, 3, 4, 5, 6, 7, 8]) {
  await go("#/b14/" + n);
  await click('[data-demo="plug"]'); await wait(300); await closePop();
  ok("Demo PLUG THEM IN unlocks NEXT on step " + n, await nextOn());
}
await go("#/b14/8");
await click('[data-demo="ans"]'); await wait(200);
ok("Demo SHOW ANSWER highlights the Right Principle", (await p.$$(".demo-ans")).length >= 1);

// 12 hand play without Demo, steps 1 to 9
await fresh(null, false);
ok("Hand play: Demo off", !(await p.$(".demostrip")));
await go("#/b14/1");
await fit("hand step 1");
await click("#next");
ok("Hand play: step 1 NEXT goes to step 2", /#\/b14\/2/.test(await p.evaluate(() => location.hash)));
await setR("#b14cv", 0.8); await click("#b14fire"); await setR("#b14cv", 3.5); await click("#b14fire");
await click("#next");
ok("Hand play: step 2 to step 3", /#\/b14\/3/.test(await p.evaluate(() => location.hash)));
await setR("#b14tipd", 0); await click("#b14fly"); await setR("#b14tiph", 10); await setR("#b14tipd", 60); await click("#b14fly");
await click("#next");
ok("Hand play: step 3 to step 4", /#\/b14\/4/.test(await p.evaluate(() => location.hash)));
await click('[data-l1="out"]'); await click("#b14racebtn");
await click("#next");
ok("Hand play: step 4 to step 5", /#\/b14\/5/.test(await p.evaluate(() => location.hash)));
await p.click("#b14src");
await p.$eval("#b14src", e => { e.value = ""; e.dispatchEvent(new Event("input", { bubbles: true })); });
await p.keyboard.type("while apoapsis < 300:\n  if altitude < 10:\n    hold vertical\n  else:\n    steer(target_pitch)\n  end if\n  throttle for max-Q and G under 4 g\nend\ncutoff", { delay: 2 });
await click("#b14run"); await wait(300);
s = (await svgTxt("#b14code")).replace(/\s+/g, "");
ok("Hand play: typed guidance reaches apoapsis 300.2 km, periapsis shown, phase under 0.8 km", /300\.2KM/.test(s) && /86\.1KM/.test(s) && /UNDER0\.8KM/.test(s), s.slice(-260));
await shot("hand_s5");
await click("#next");
ok("Hand play: step 5 to step 6", /#\/b14\/6/.test(await p.evaluate(() => location.hash)));
await click('[data-chase="up"]'); await click("#b14phrun"); await click('[data-chase="lower"]'); await click("#b14phrun");
await click("#next");
ok("Hand play: step 6 to step 7", /#\/b14\/7/.test(await p.evaluate(() => location.hash)));
await click('[data-plan="C"]'); await click("#b14commit"); await wait(300); await closePop();
await click("#next");
ok("Hand play: step 7 to step 8", /#\/b14\/8/.test(await p.evaluate(() => location.hash)));
await click('[data-q="gotit"] .b8-qopt[data-oid="right"]');
await click("#next");
ok("Hand play: step 8 to step 9", /#\/b14\/9/.test(await p.evaluate(() => location.hash)));
ok("Hand play: Build 14 done after step 9", !!((await ls("gh.b14")) || {}).done);

// 13 banned words on screen
for (let n = 1; n <= 9; n++) {
  await fresh(); await go("#/b14/" + n);
  ok("Step " + n + ": no banned words, Yohan or SFX CUE on screen", !/\b(lesson|lecture|module|homework|Yohan)\b|SFX CUE/i.test(await txt()));
}

// 14 other viewports
for (const [W, H] of [[1180, 682], [1611, 962]]) {
  await ctx.close();
  ctx = await br.newContext({ viewport: { width: W, height: H } });
  p = await ctx.newPage(); hookErr(p);
  for (let n = 1; n <= 9; n++) {
    await fresh(); await go("#/b14/" + n, 600);
    const plug = await p.$('[data-demo="plug"]'); if (plug && n > 1) { await click('[data-demo="plug"]'); await closePop(); }
    await fit("step " + n);
    await shot("vp_" + W + "x" + H + "_s" + n);
  }
  if (W === 1180) {
    await fresh(); await go("#/b14/4");
    const li = await p.evaluate(() => { const sc = document.querySelector("#b14sr"); const r = sc.getBoundingClientRect(); return [...document.querySelectorAll("[data-l1],[data-l2],#b14racebtn")].every(b => { const q = b.getBoundingClientRect(); return q.top >= r.top && q.bottom <= r.bottom + 1; }); });
    ok("Step 4: lane buttons reachable without scrolling at 1180x682", li);
  }
}
ok("Zero uncaught page errors across Build 14", errs.length === 0, errs);
console.log("\nM32 Build 14 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
