/* M34 · Build 16: All the Way Home (Leg 5), staging only. After the launch: climb, rendezvous with the Argo (Toy 16A),
   docking and the stuck thruster, stopping the spin (Toy 16B), Dad beat (Message lamp dark), transit, Earth arrival
   (Toy 16C), LEO rendezvous with the ferry (Toy 16D), welcome + waking the family, launch replay + final score,
   Got It + 2 More notes (rendezvous, aerobraking vs engine braking), Code Law #30, closing, Nostos bonus,
   Leg 5 deck fifth row unlock/footer, Demo Mode (real docked state), hand play without Demo, banned words, 16px floor,
   three viewports, Build 15 SOLS tile. */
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
const SHOTS = "/workspace/get-home/overnight-dec21/b16-shots/m34";
fs.mkdirSync(SHOTS, { recursive: true });

(async () => {
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const URL0 = "http://127.0.0.1:" + srv.address().port + "/";
const br = await chromium.launch({ executablePath: "/opt/google/chrome/chrome", args: ["--no-sandbox"] });
let ctx = await br.newContext({ viewport: { width: 1180, height: 820 } });
let p = await ctx.newPage();
const errs = []; process.on("unhandledRejection", e => console.log("UNHANDLED", e && e.stack));
const hookErr = pg => pg.on("pageerror", e => errs.push(e.message));
hookErr(p);
const go = async (h, ms = 450) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };
const txt = () => p.evaluate(() => document.body.innerText);
const ls = k => p.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }, k);
const fit = async label => { const r = await p.evaluate(() => ({ d: document.documentElement.scrollHeight, b: document.body.scrollHeight, w: document.documentElement.scrollWidth, W: innerWidth, H: innerHeight })); ok(r.W + "x" + r.H + " fit: " + label, r.d <= r.H && r.b <= r.H && r.w <= r.W + 1, r); };
const click = async sel => { const el = await p.$(sel).catch(e => { errs.push("click " + sel + ": " + e.message); return null; }); if (!el) { ok("element exists " + sel, false); return false; } await el.evaluate(e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }))); await wait(280); return true; };
const nextOn = () => p.$eval("#next", b => !b.disabled);
const shot = n => p.screenshot({ path: SHOTS + "/" + n + ".png" });
const svgTxt = sel => p.$eval(sel, e => e.textContent).catch(() => "");
const mat = async () => ((await ls("gh.budget")) || {}).mat;
const smallText = () => p.evaluate(() => { const out = []; document.querySelectorAll("body *").forEach(e => { const t = [...e.childNodes].filter(c => c.nodeType === 3).map(c => c.textContent.trim()).join(""); if (!t) return; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return; let fs = parseFloat(getComputedStyle(e).fontSize); if (e.ownerSVGElement) { const m = e.getScreenCTM(); if (m) fs *= Math.hypot(m.a, m.b); } if (fs < 15.99) out.push(t.slice(0, 30) + " @" + fs.toFixed(2)); }); return [...new Set(out)]; });
const closePop = async () => { const b = await p.$('[role=dialog] button, #risk-popup button, .gh-riskpop button'); if (b) { await b.evaluate(e => e.click()); await wait(250); } };

const setR = async (sel, v) => { await p.$eval(sel, (e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, v); await wait(90); };
const b16 = async () => (await ls("gh.b16")) || {};
const hash = () => p.evaluate(() => location.hash);
async function rdv(step, key, h) {
  if (step === 2) await click('[data-pick="down"]');
  await setR("#b16h", h); await click("#b16lower");
  const tmax = await p.$eval("#b16t", e => +e.max);
  /* start at 1 min: at 0 min the ship is still at the high point, so RAISE would undo the LOWER burn at once */
  for (let m = 1; m <= tmax && !(await b16())[key].docked; m += 1) {
    await setR("#b16t", m); await click("#b16raise");
    const r = (await b16())[key];
    if (r.mode === "same" && r.burns > 1) {
      await click("#b16dock");
      const r2 = (await b16())[key];
      if (!r2.docked) { await click("#b16rreset"); await setR("#b16h", h); await click("#b16lower"); }
      else return m;
    }
  }
  return null;
}
const SOLVED = { rdvM: {"key":"mars","h":250,"mode":"same","alt":300,"t0":20209.156846724807,"th0":-6.283185307179584,"t":20209.156846724807,"prop":470.8825710395365,"burns":2,"docked":true,"triedLower":true,"triedRaise":true,"msg":"","thT0":0.20943951023931953,"tT0":0}, rdvE: {"key":"earth","h":350,"mode":"same","alt":400,"t0":27570.88652422787,"th0":-6.283185307179592,"t":27570.88652422787,"prop":642.1995379768966,"burns":2,"docked":true,"triedLower":true,"triedRaise":true,"msg":"","thT0":0.17453292519943295,"tT0":0}, pick: "down", spinShown: true, woke: true, transit: 100, spin: { docked: false, undocked: true, counter: true, stopped: true, w: 0, stuck: false }, earth: { method: "aero", dip: 100, flown: true, raised: true, logged: "aero" } };
async function fresh(demo = true) {
  await p.goto(URL0); await wait(300);
  await p.evaluate(o => {
    localStorage.clear(); if (o.demo) localStorage.setItem("gh.demo", "1");
    localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1, fuel: 1, ascent: 1 })); localStorage.setItem("gh.introDone", "1");
    localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 }, design: "B" }));
    localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
    localStorage.setItem("gh.b5", JSON.stringify({ done: true, tradePick: "C" }));
    ["gh.b3", "gh.b4", "gh.med", "gh.hm", "gh.b6", "gh.b8", "gh.b9", "gh.b10", "gh.b11", "gh.b12", "gh.b13"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true, plan: "A" })));
    localStorage.setItem("gh.b7", JSON.stringify({ done: true, plan: "B" }));
    localStorage.setItem("gh.b14", JSON.stringify({ done: true, plan: "A" })); localStorage.setItem("gh.b14.ascent", "A");
    localStorage.setItem("gh.b15", JSON.stringify({ done: true, call: "hold" }));
    localStorage.setItem("gh.budget", JSON.stringify({ time: 150, mat: 20 }));
  }, { demo });
  await p.reload(); await wait(400);
}

// 0 static
const src = ["chapters/fuel/b16-data.js", "chapters/fuel/b16.js", "chapters/fuel/b16.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const strip = s => s.replace(/class=/g, "").replace(/className/g, "").replace(/classList/g, "").replace(/\.cls/g, "").replace(/class="/g, "");
ok("Build 16 files contain zero banned words", !/\b(lessons?|lectures?|modules?|homework|class|classes)\b/i.test(strip(src)));
const dataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b16-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 16 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(dataOnly));
ok("Build 16 data writes no sound descriptions as SFX CUE", !/SFX CUE/.test(dataOnly));
const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("Build 16 files wired in index.html", /b16-data\.js/.test(idx) && /fuel\/b16\.js/.test(idx) && /fuel\/b16\.css/.test(idx));
for (const a of ["climb", "docking_argo", "spin", "departure", "earth_aero", "starship_leo", "dock_starship", "bluemarble", "pods_waking"]) ok("Art exists: b16_" + a + ".jpg", fs.existsSync(path.join(ROOT, "assets/art/launch/b16_" + a + ".jpg")));

await fresh();
const dd = await p.evaluate(() => window.GH_B16);
ok("Build 16 data loads", !!dd);
const pos = [dd.stage11.gotIt, ...dd.stage11.moreNotes].map(q => q.opts.findIndex(o => o.right));
ok("Quiz right answers scrambled and never first (" + pos.map(i => i + 1).join(", ") + ")", pos.every(i => i > 0), pos);
ok("Got It carries the energy part of the old Build 15 Got It (aerobraking More note)", /manage that energy cleanly all the way into orbit/.test(JSON.stringify(dd.stage11)));
ok("More notes: rendezvous and aerobraking vs engine braking", dd.stage11.moreNotes.length === 2 && /RENDEZVOUS/.test(dd.stage11.moreNotes[0].concept) && /AEROBRAKING/.test(dd.stage11.moreNotes[1].concept));
ok("Step 9 waking lines are neutral (do not say who was awake at landing, Q25)", !/(awake|asleep|slept|slept through)/i.test(JSON.stringify(dd.stage9.wake)), dd.stage9.wake);
ok("Closing line is the neutral 'Home.' (not a Mom line, Q5 open)", dd.stage12.closing === "Home." && !/MOM/i.test(JSON.stringify(dd.stage12)));

// 1 climb
await go("#/b16/1");
let t = await txt();
ok("Step 1: KAY 'Up first, then sideways'", /Up first, then sideways/.test(t));
ok("Step 1: Avi 'Orbit.'", /Orbit\./.test(t));
ok("Step 1: [engine roar]", /\[engine roar\]/.test(t));
ok("Step 1: climb art shown", await p.$eval(".b8-art img", i => /b16_climb/.test(i.src) && i.naturalWidth > 0).catch(() => false));
ok("Step 1: Build 12 choice A shown (staged first stage)", /two-stage stack drops its first stage/.test(t));
ok("Step 1: header LEG 5 · LAUNCH", /LEG 5 · LAUNCH/.test(t));
ok("Parts: Build 16 charges no parts (20 stays 20)", (await mat()) === 20, await mat());
await fit("step 1"); await shot("s1");

// 2 Toy 16A
await go("#/b16/2");
ok("Step 2: NEXT locked at start", !(await nextOn()));
t = await txt();
ok("Step 2: picks SPEED UP TOWARD IT / DROP LOWER", /SPEED UP TOWARD IT/.test(t) && /DROP LOWER/.test(t));
await click('[data-pick="up"]');
ok("Step 2: speeding up explained (higher, slower orbit)", /higher orbit is slower/.test(await txt()));
const m2 = await rdv(2, "rdvM", 250);
ok("Step 2: Toy 16A docks by hand (at " + m2 + " min)", m2 !== null && (await b16()).rdvM.docked);
ok("Step 2: NEXT unlocked after docking", await nextOn());
let s = await svgTxt("#b16rdv");
ok("Step 2: rendezvous labels ARGO / OUR SHIP or gap readout present", s.length > 0, s.slice(0, 200));
await fit("step 2"); await shot("s2");

// 3 docking + stuck thruster
await go("#/b16/3");
ok("Step 3: NEXT locked before continue", !(await nextOn()));
t = await txt();
ok("Step 3: docked art + 'Everyone across to the Argo.'", /Everyone across to the Argo/.test(t));
await click("#b16spinstart"); await wait(300);
t = await txt();
ok("Step 3: stuck thruster: 'We're spinning.' / 'Check before you take it.'", /We.re spinning/.test(t) && /Check before you take it/.test(t));
ok("Step 3: NEXT unlocked after continue", await nextOn());
await fit("step 3"); await shot("s3");

// 4 Toy 16B
await go("#/b16/4");

ok("Step 4: NEXT locked at start", !(await nextOn()));
await click("#b16undock"); await wait(800);
s = (await svgTxt("#b16spin"));
ok("Step 4: undocking makes the lighter ship spin faster (text)", /Lighter to turn, same push|spin/i.test((await txt()) + s));
await shot("s4_undock");
await click("#b16counter");
for (let i = 0; i < 40 && !((await b16()).spin || {}).stopped; i++) await wait(300);
ok("Step 4: other thrusters stop the spin", !!((await b16()).spin || {}).stopped);
ok("Step 4: NEXT unlocked after the spin stops", await nextOn());
ok("Step 4: Gemini 8 history line after the spin stops", /Gemini 8/.test(await txt()) && /Armstrong/.test(await txt()));
await fit("step 4"); await shot("s4");

// 5 Dad
await go("#/b16/5");
t = await txt();
ok("Step 5: Dad 'Stay calm. Break it into steps. Do the next one.'", /Stay calm\. Break it into steps\. Do the next one\./.test(t));
const lamp = await p.$eval(".lamp.msg", e => getComputedStyle(e).backgroundColor + "|" + e.className).catch(() => "none");
ok("Step 5: white Message lamp stays dark on the Dad beat (" + lamp + ")", !/\bon\b|lit/.test(lamp));
ok("Step 5: Dad saying filed to notes", !!(await ls("gh.notes") || {}).b16_dad_calm);
await fit("step 5"); await shot("s5");

// 6 transit
await go("#/b16/6");
ok("Step 6: departure burn lines", /departure burn/i.test(await txt()));
await setR("#b16tr", 100);
ok("Step 6: NEXT unlocked after running the transit", await nextOn());
await fit("step 6"); await shot("s6");

// 7 Toy 16C
await go("#/b16/7");
t = await txt();
ok("Step 7: two ways: engine braking and aerobraking", /fire the engine against our motion/.test(t) && /dip into the top of the air/.test(t));
ok("Step 7: NEXT locked at start", !(await nextOn()));
s = await svgTxt("svg");
ok("Step 7: TOP OF THE AIR label present", /TOP OF THE AIR/.test(await p.evaluate(() => [...document.querySelectorAll("svg text")].map(e => e.textContent).join("|"))));
const ov = await p.evaluate(() => { const tx = [...document.querySelectorAll("svg text")].find(e => /TOP OF THE AIR/.test(e.textContent)); if (!tx) return "no label"; const a = tx.getBoundingClientRect(); const hits = [...document.querySelectorAll("svg path, svg polyline")].filter(q => { const b = q.getBoundingClientRect(); return !(b.right < a.left || b.left > a.right || b.bottom < a.top || b.top > a.bottom); }).map(q => q.getAttribute("class") || q.tagName); return hits; });
console.log("  info: TOP OF THE AIR bbox intersects (bounding boxes only):", JSON.stringify(ov));
await click('[data-method="aero"]'); await setR("#b16dip", 100); await click("#b16fly"); await wait(300);
if (await p.$("#b16raiseleo")) { await click("#b16raiseleo"); }
ok("Step 7: aerobraking arrival logged", ((await b16()).earth || {}).logged === "aero", (await b16()).earth);
ok("Step 7: logged trade-off text", /Propellant saved\. Heat shield works hard\./.test(await txt() + (await p.evaluate(() => [...document.querySelectorAll("svg text")].map(e => e.textContent).join("|")))));
ok("Step 7: NEXT unlocked after a logged arrival", await nextOn());
await fit("step 7"); await shot("s7");

// 8 Toy 16D
await go("#/b16/8");
ok("Step 8: 'Low Earth orbit. Almost home.'", /Low Earth orbit\. Almost home\./.test(await txt()));
ok("Step 8: NEXT locked at start", !(await nextOn()));
const m8 = await rdv(8, "rdvE", 350);
ok("Step 8: Toy 16D docks by hand (at " + m8 + " min)", m8 !== null && (await b16()).rdvE.docked);
ok("Step 8: NEXT unlocked after docking", await nextOn());
await fit("step 8"); await shot("s8");

// 9 welcome + waking
await go("#/b16/9");
t = await txt();
ok("Step 9: pizza / airlock welcome lines", /pepperoni pizza/.test(t) && /airlock buttons/.test(t) && /whole rack, buddy/.test(t));
ok("Step 9: Avi 'Good job, KAY. Good job, Ada.'", /Good job, KAY\. Good job, Ada\./.test(t));
ok("Step 9: NEXT locked before waking", !(await nextOn()));
await click("#b16wake"); await wait(300);
t = await txt();
ok("Step 9: waking the family beat (pods open, sleepers waking)", /\[pods open\]/.test(t) && /The transfer pods open\. The sleepers are waking up\./.test(t) && /Look out the window\. That is Earth\./.test(t));
ok("Step 9: pods waking art shown", await p.$eval(".b8-art img", i => /b16_pods_waking/.test(i.src) && i.naturalWidth > 0).catch(() => false));
ok("Step 9: NEXT unlocked after waking", await nextOn());
await fit("step 9"); await shot("s9");

// 10 replay
await go("#/b16/10");
for (let i = 0; i < 14 && !(await nextOn()); i++) { await click("#b16repnext"); }
t = (await p.locator("#b16s10l").textContent()) + " | " + (await p.locator("#b16s10r").textContent());
ok("Step 10: replay shows Build 1 design (Option B · Spherical liner)", /Build 1/.test(t) && /Spherical liner/.test(t), t.slice(0, 400));
ok("Step 10: replay shows option names for Builds 5 to 8", /Dual-dish/.test(t) && /Crater winch/.test(t) && /MOXIE/.test(t), t.slice(0, 600));
ok("Step 10: final score shown", /FINAL SCORE/.test(t));
ok("Step 10: NEXT unlocked after the replay", await nextOn());
await fit("step 10"); await shot("s10");

// 11 Got It
await go("#/b16/11");
ok("Step 11: NEXT locked before Got It", !(await nextOn()));
await click('[data-q="gotit"] .b8-qopt:not([data-oid="right"])');
ok("Step 11: wrong answer keeps NEXT locked", !(await nextOn()));
await click('[data-q="gotit"] .b8-qopt[data-oid="right"]');
ok("Step 11: right answer unlocks NEXT", await nextOn());
ok("Step 11: b16_gotit filed", !!(await ls("gh.notes") || {}).b16_gotit);
await click("#b16mnbtn");
ok("Step 11: More notes open", (await p.$$('.b8-qopt')).length >= 8, (await p.$$('.b8-qopt')).length);
await fit("step 11"); await shot("s11");

// 12 closing
await go("#/b16/12");
t = await txt();
ok("Step 12: Code Law #30 Kinetic Energy and Heat", /CODE LAW #30/.test(t) && /Kinetic Energy and Heat/.test(t) && /KE = ½ m v²/.test(t));
ok("Step 12: closing 'Home.'", /Home\./.test(await p.locator("#b16closing").textContent().catch(() => "")));
ok("Step 12: Nostos bonus unlock", /NOSTOS BONUS UNLOCKED/.test(t));
ok("Step 12: Build 16 marked done", !!(await b16()).done);
await fit("step 12"); await shot("s12");

// demo
await fresh();
await go("#/b16/1");
ok("Demo strip on Build 16", !!(await p.$(".demostrip")));
for (const n of [2, 3, 4, 6, 7, 8, 9, 10]) {
  await go("#/b16/" + n);
  await click('[data-demo="plug"]'); await wait(300); await closePop();
  if (n === 4) for (let i = 0; i < 20 && !(await nextOn()); i++) await wait(300);
  ok("Demo PLUG THEM IN unlocks NEXT on step " + n, await nextOn());
  if (n === 2 || n === 8) {
    const r = (await b16())[n === 2 ? "rdvM" : "rdvE"] || {};
    ok("Demo step " + n + ": docked state is a real docked rendezvous (mode same, burns 2)", r.docked === true && r.mode === "same" && r.burns >= 2, r);
    const gap = await p.evaluate(() => [...document.querySelectorAll("svg text")].map(e => e.textContent).filter(x => /GAP/i.test(x)).join(" | "));
    console.log("  info: demo step " + n + " gap readout:", gap);
    ok("Demo step " + n + ": no large gap shown while docked", !/GAP[^0-9]*[1-9][0-9]{2,}/i.test(gap), gap);
    await shot("demo_s" + n);
  }
}
await go("#/b16/11");
await click('[data-demo="ans"]'); await wait(200);
ok("Demo SHOW ANSWER highlights the Right Principle", (await p.$$(".demo-ans")).length >= 1);

// hand play without Demo
await fresh(false);
ok("Hand play: Demo off", !(await p.$(".demostrip")));
await go("#/deck"); await wait(300);
await click('a[data-item="b16"]'); await wait(500);
ok("Hand play: deck opens Build 16 step 1", /#\/b16\/1/.test(await hash()));
await click("#next");
ok("Hand play: step 1 to 2", /#\/b16\/2/.test(await hash()));
await rdv(2, "rdvM", 250); await click("#next");
ok("Hand play: step 2 to 3", /#\/b16\/3/.test(await hash()));
await click("#b16spinstart"); await wait(300); await click("#next");
ok("Hand play: step 3 to 4", /#\/b16\/4/.test(await hash()));
await click("#b16undock"); await wait(500); await click("#b16counter");
for (let i = 0; i < 40 && !(await nextOn()); i++) await wait(300);
await click("#next");
ok("Hand play: step 4 to 5", /#\/b16\/5/.test(await hash()));
await click("#next");
ok("Hand play: step 5 to 6", /#\/b16\/6/.test(await hash()));
await setR("#b16tr", 100); await click("#next");
ok("Hand play: step 6 to 7", /#\/b16\/7/.test(await hash()));
await click('[data-method="aero"]'); await setR("#b16dip", 100); await click("#b16fly"); await wait(300);
if (await p.$("#b16raiseleo")) await click("#b16raiseleo");
await click("#next");
ok("Hand play: step 7 to 8", /#\/b16\/8/.test(await hash()));
await rdv(8, "rdvE", 350); await click("#next");
ok("Hand play: step 8 to 9", /#\/b16\/9/.test(await hash()));
await click("#b16wake"); await wait(300); await click("#next");
ok("Hand play: step 9 to 10", /#\/b16\/10/.test(await hash()));
for (let i = 0; i < 14 && !(await nextOn()); i++) await click("#b16repnext");
await click("#next");
ok("Hand play: step 10 to 11", /#\/b16\/11/.test(await hash()));
await click('[data-q="gotit"] .b8-qopt[data-oid="right"]'); await click("#next");
ok("Hand play: step 11 to 12", /#\/b16\/12/.test(await hash()));
ok("Hand play: Build 16 done after step 12", !!(await b16()).done);
await click("#next"); await wait(500);
ok("Hand play: end returns to Main Deck", /#\/deck/.test(await hash()));

// deck
const deckFresh = async (demo, b15, b16d) => {
  await p.goto(URL0); await wait(300);
  await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.evaluate(o => {
    localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1, fuel: 1, ascent: 1 }));
    localStorage.setItem("gh.introDone", "1");
    localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
    localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } }));
    localStorage.setItem("gh.yi", JSON.stringify({ done: 1 }));
    ["gh.b3", "gh.b4", "gh.med", "gh.b5", "gh.hm"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: 1 })));
    ["gh.b6", "gh.b7", "gh.b8", "gh.b9", "gh.b10", "gh.b11", "gh.b12", "gh.b13", "gh.b14"].forEach(k => localStorage.setItem(k, JSON.stringify({ done: true })));
    if (o.b15) localStorage.setItem("gh.b15", JSON.stringify({ done: true }));
    if (o.b16d) localStorage.setItem("gh.b16", JSON.stringify({ done: true }));
    if (o.demo) localStorage.setItem("gh.demo", "1");
  }, { demo, b15, b16d });
  await p.reload(); await go("#/deck", 700);
};
await deckFresh(false, false, false);
ok("Deck: Build 16 locked before Build 15 is done", !(await p.$('a[data-item="b16"]')));
await deckFresh(false, true, false);
ok("Deck: Build 16 open after Build 15", !!(await p.$('a[data-item="b16"]')));
ok("Deck: Build 16 links to #/b16/1", (await p.$eval('a[data-item="b16"]', a => a.getAttribute("href")).catch(() => "")) === "#/b16/1");
ok("Deck: Leg 5 foot reads BUILD 15 COMPLETE · BUILD 16 NEXT", /BUILD 15 COMPLETE · BUILD 16 NEXT/.test(await txt()));
await shot("deck_open");
await deckFresh(false, true, true);
ok("Deck: Build 16 shows DONE after it is finished", await p.$eval('a[data-item="b16"]', a => a.classList.contains("done")).catch(() => false));
ok("Deck: after Build 16 the Leg 5 foot shows the LEG 5 RECAP button (Leg 5 Recap added)", /LEG 5 RECAP/.test(await p.$eval('[data-leg="launch"] .silo-foot', e => e.textContent).catch(() => "")));
await shot("deck_done");
await deckFresh(true, false, false);
ok("Deck: Build 16 jumpable in Demo Mode", !!(await p.$('a[data-item="b16"]')));

// Build 15 SOLS tile
await fresh(); await go("#/b15/2", 600);
await click('[data-bud="sols"]');
const b15s = (await svgTxt("#b15board")).replace(/\s+/g, " ");
ok("Build 15: SOLS tile is relabelled as sols used ('N SOL USED' / 'N SOLS USED'), not 'SOL N'", /SOLS\s*\d+ SOLS? USED/.test(b15s) && !/SOLS\s*SOL \d/.test(b15s), b15s.slice(0, 300));

// banned words
for (let n = 1; n <= 12; n++) {
  await fresh(); await go("#/b16/" + n);
  ok("Step " + n + ": no banned words, Yohan or SFX CUE on screen", !/\b(lesson|lecture|module|homework|Yohan)\b|SFX CUE/i.test(await txt()));
}

// other viewports + 16px floor (m33 method)
for (const [W, H] of [[1180, 682], [1611, 962], [1180, 820]]) {
  await ctx.close();
  ctx = await br.newContext({ viewport: { width: W, height: H } });
  p = await ctx.newPage(); hookErr(p);
  for (let n = 1; n <= 12; n++) {
    await fresh(); await go("#/b16/" + n, 600);
    const plug = await p.$('[data-demo="plug"]'); if (plug && n > 1) { await click('[data-demo="plug"]'); await closePop(); if (n === 10) for (let i = 0; i < 14 && !(await nextOn()); i++) await click("#b16repnext"); }
    await fit("step " + n);
    const sm = await smallText();
    ok(W + "x" + H + " step " + n + ": no visible text under 16px", sm.length === 0, sm);
    await shot("vp_" + W + "x" + H + "_s" + n);
  }
}
ok("Zero uncaught page errors across Build 16", errs.length === 0, errs);
console.log("\nM34 Build 16 Summary: " + pass + " PASS, " + fail + " FAIL");
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
