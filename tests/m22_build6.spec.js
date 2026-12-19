/* M22 test: Get Home Build 6 — Find Water (BUILD 0.13.0 · v13.0)
   Covers #/b6/1..7, Main Deck Leg 3 Build 6 unlock & checkmark, Toy 6A (A-frame trig & meshing winch gears),
   Yo's backwards jumper-cable QA beat, Toy 6B (polarity diode & 2:1 water electrolysis), Water-Source EV trade-off
   & Split Lander Tanks + OPEN Risk Card popup (zero COMES DUE IN spoiler), scrambled Got It quiz (20px / 0.78,
   all 4 explanations on first try) + More for my notes (3 scrambled concepts), Code Laws #11-#13 + KAY holo pop-ups
   (aframe, winch, electrolysis), Demo Mode, 14 voice MP3s + 4 SFX MP3s, 3 art files, zero banned words, zero Yohan,
   and zero page clipping at 1180x820.
   Run: cd tests && node m22_build6.spec.js */
const { chromium } = require("playwright-core");
const path = require("node:path");
const fs = require("node:fs");

const ROOT = path.resolve(__dirname, "..");
const URL0 = "file://" + ROOT + "/index.html";

(async () => {
const browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", e => errs.push("PAGEERROR " + e.message));
p.on("console", m => { if (m.type() === "error") errs.push("console " + m.text()); });

const R = []; let fails = 0;
const ok = (name, cond, info) => {
  R.push((cond ? "PASS " : "FAIL ") + name + (info !== undefined ? "  " + (typeof info === "string" ? info : JSON.stringify(info)) : ""));
  if (!cond) fails++;
};
const wait = ms => p.waitForTimeout(ms);
const go = async (h, ms = 450) => { await p.evaluate(h => { location.hash = h; }, h); await wait(ms); };

async function layout(tag) {
  const r = await p.evaluate(() => {
    const out = { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, spill: [] };
    const st = document.getElementById("stage");
    const sr = st.getBoundingClientRect();
    if (sr.width > 1181 || sr.height > 821) out.spill.push("stage");
    document.querySelectorAll(".b6-art, .b6-svgbox, .bar .b, .bar #prompt, .demostrip").forEach(e => {
      const b = e.getBoundingClientRect(); if (!b.width || !b.height) return;
      if (b.right > 1181 || b.left < -1 || b.bottom > 821 || b.top < -1) out.spill.push((e.id || e.className) + ":" + Math.round(b.left) + "," + Math.round(b.top) + "," + Math.round(b.right) + "," + Math.round(b.bottom));
    });
    return out;
  });
  ok(tag + " fits 1180x820 with zero page scroll & zero spill", r.w <= 1180 && r.h <= 820 && r.spill.length === 0, r);
}

// 0. Static file checks: 14 voice MP3s, 4 SFX MP3s, 3 art JPGs, zero banned words, zero Yohan
const voiceFiles = [
  "b6_s1_avi1.mp3","b6_s1_kay1.mp3","b6_s1_avi2.mp3","b6_s1_kay2.mp3","b6_s1_avi3.mp3","b6_s1_dad1.mp3",
  "b6_s2_avi1.mp3","b6_s3_yo1.mp3","b6_s3_hab1.mp3","b6_s3_avi1.mp3",
  "b6_s4_avi1.mp3","b6_s5_kay1.mp3","b6_s5_avi1.mp3","b6_s6_kay1.mp3"
];
const missingVoices = voiceFiles.filter(f => !fs.existsSync(path.join(ROOT, "assets/audio/voice", f)) || fs.statSync(path.join(ROOT, "assets/audio/voice", f)).size < 1000);
ok("all 14 Build 6 voice MP3s exist and are non-empty", missingVoices.length === 0, missingVoices);

const sfxFiles = ["snap.mp3","gear.mp3","spark.mp3","bubble.mp3"];
const missingSfx = sfxFiles.filter(f => !fs.existsSync(path.join(ROOT, "assets/audio/sfx", f)) || fs.statSync(path.join(ROOT, "assets/audio/sfx", f)).size < 500);
ok("all 4 Build 6 SFX MP3s exist and are non-empty", missingSfx.length === 0, missingSfx);

const artFiles = ["b6_crater_drill.jpg","b6_yo_jumper.jpg","b6_aframe_hoist.jpg"];
const missingArt = artFiles.filter(f => !fs.existsSync(path.join(ROOT, "assets/art/fuel", f)));
ok("all 3 Build 6 art JPGs exist in assets/art/fuel/", missingArt.length === 0, missingArt);

const b6DataSrc = fs.readFileSync(path.join(ROOT, "chapters/fuel/b6-data.js"), "utf8");
const b6JsSrc = fs.readFileSync(path.join(ROOT, "chapters/fuel/b6.js"), "utf8");
ok("zero banned words (lesson/lecture/module/homework) in Build 6 data/js", !/\b(lesson|lecture|module|homework)\b/i.test(b6DataSrc + b6JsSrc));
ok("zero 'Yohan' in player-facing Build 6 data strings", !/Yohan/.test(b6DataSrc.replace(/\/\*[\s\S]*?\*\//g, "")));

// 1. Open app, check version & Main Deck Leg 3 Build 6 gating
await p.goto(URL0, { waitUntil: "load" });
await wait(450);
ok("version is BUILD 0.13.0 · v13.0", await p.evaluate(() => GH.VERSION === "BUILD 0.13.0 · v13.0"));

await p.evaluate(() => { localStorage.clear(); localStorage.setItem("gh.introDone", "1"); localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } })); });
await go("#/deck");
const lockedBeforeL2 = await p.evaluate(() => {
  const fuel = document.querySelector('.silo[data-leg="fuel"]');
  return fuel && !fuel.querySelector('a[data-item="b6"]');
});
ok("Main Deck: Build 6 locked before Leg 2 completes", lockedBeforeL2);

// Complete Leg 2 -> Build 6 unlocks as NEXT
await p.evaluate(() => {
  localStorage.setItem("gh.b3", JSON.stringify({ done: 1 }));
  localStorage.setItem("gh.b4", JSON.stringify({ done: 1 }));
  localStorage.setItem("gh.med", JSON.stringify({ done: 1 }));
  localStorage.setItem("gh.b5", JSON.stringify({ done: 1 }));
  localStorage.setItem("gh.hm", JSON.stringify({ done: 1 }));
  localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1 }));
});
await go("#/title", 200);
await go("#/deck");
const unlockedAfterL2 = await p.evaluate(() => {
  const a = document.querySelector('.silo[data-leg="fuel"] a[data-item="b6"]');
  return !!(a && a.getAttribute("href") === "#/b6/1" && a.classList.contains("next"));
});
ok("Main Deck: Build 6 unlocks as NEXT in Leg 3 after Leg 2 completes", unlockedAfterL2);

// 2. Stage 1 (#/b6/1): Opening, Eureka #3, Dad Memory, M11 Picker
await go("#/b6/1");
await layout("Stage 1");
const s1Info = await p.evaluate(() => {
  const txt = document.querySelector(".b6-txt");
  const tg = document.querySelector(".b6-art .tg");
  const opts = [...document.querySelectorAll("[data-pick]")].map(b => b.dataset.pick);
  const nextOff = document.querySelector("#next").classList.contains("off");
  const dad = !!document.querySelector(".b6-line.dad");
  return { txtPx: parseFloat(getComputedStyle(txt).fontSize), tgPx: parseFloat(getComputedStyle(tg).fontSize), opts, nextOff, dad };
});
ok("Stage 1: dialogue is 22px, .art .tg is 15px, Dad Memory present, NEXT locked", s1Info.txtPx === 22 && s1Info.tgPx === 15 && s1Info.dad && s1Info.nextOff, s1Info);
ok("Stage 1: M11 picker scrambled (winchkit NOT at index 0)", s1Info.opts.indexOf("winchkit") > 0, s1Info.opts);

await p.click('[data-pick="winchkit"]');
await wait(200);
ok("Stage 1: picking winchkit unlocks NEXT", await p.evaluate(() => !document.querySelector("#next").classList.contains("off")));

// 3. Stage 2 (#/b6/2): Toy 6A — Crater A-Frame & Turning Winch Gears
await go("#/b6/2");
await layout("Stage 2");
const s2Init = await p.evaluate(() => GH_HOOKS.b6.calc);
ok("Stage 2: starts at shallow 12 deg with cable SNAP overload", s2Init.snapped === true && s2Init.tensionN > 2000, s2Init);

// Test load toggle (drill rig 2000 N -> higher work)
await p.click('[data-load="rig"]');
await wait(150);
const s2Rig = await p.evaluate(() => GH_HOOKS.b6.calc);
ok("Stage 2: load toggle switches to 2000 N drill rig & updates Work to 60000 J", s2Rig.load.weightN === 2000 && s2Rig.workJ === 60000, s2Rig);

// Switch back to ice, raise angle to 65 deg, select 6:1 gear ratio -> solved!
await p.click('[data-load="ice"]');
await wait(100);
await p.evaluate(() => { GH_HOOKS.b6.A.setAngle(65); GH_HOOKS.b6.A.setRatio(6); });
await wait(200);
const s2Solved = await p.evaluate(() => ({ solved: GH_HOOKS.b6.solved, calc: GH_HOOKS.b6.calc, nextOff: document.querySelector("#next").classList.contains("off") }));
ok("Stage 2: angle 65 deg + 6:1 ratio -> tension green, 600 N·m torque, Work 36000 J constant, NEXT unlocked", s2Solved.solved && !s2Solved.calc.snapped && s2Solved.calc.outTorqueNm === 600 && s2Solved.calc.workJ === 36000 && !s2Solved.nextOff, s2Solved);

// 4. Stage 3 (#/b6/3): Yo's Backwards Jumper-Cable QA Beat
await go("#/b6/3");
await layout("Stage 3");
const s3HasYo = await p.evaluate(() => document.body.innerText.includes("YO") && document.body.innerText.includes("SNAP-SPARK") && !document.body.innerText.includes("Yohan"));
ok("Stage 3: Yo's chaos-monkey QA beat rendered with YO tag and zero 'Yohan'", s3HasYo);
await p.click("#btnYoQa");
await wait(200);
ok("Stage 3: inspecting blown fuse & keying plug unlocks NEXT", await p.evaluate(() => !document.querySelector("#next").classList.contains("off")));

// 5. Stage 4 (#/b6/4): Toy 6B — Polarity Diode & 2:1 Electrolysis Cell
await go("#/b6/4");
await layout("Stage 4");
// Test reverse polarity WITHOUT diode -> fuse blows!
await p.click('[data-pol="rev"]');
await wait(150);
ok("Stage 4: Yo-Backwards without diode blows 20 A fuse", await p.evaluate(() => GH_HOOKS.b6.st.fuse === "blown"));
// Replace fuse, snap in diode, test Yo-Backwards -> silent block!
await p.click("#btnFuse");
await wait(100);
await p.click("#btnDiode");
await wait(100);
await p.click('[data-pol="rev"]');
await wait(150);
ok("Stage 4: Yo-Backwards with diode blocks safely (0 blown fuse, diodeVerified=true)", await p.evaluate(() => GH_HOOKS.b6.st.fuse === "in" && GH_HOOKS.b6.st.diodeVerified === true));
// Flip forward, set 16 A, run electrolysis twice -> 60 mL H2 : 30 mL O2 (exact 2:1!)
await p.click('[data-pol="fwd"]');
await p.evaluate(() => { const sl = document.querySelector("#slAmp"); sl.value = "16"; sl.dispatchEvent(new Event("input", { bubbles: true })); });
await p.click("#btnRunElec");
await p.click("#btnRunElec");
await wait(200);
const s4Solved = await p.evaluate(() => ({ solved: GH_HOOKS.b6.solved, o2: GH_HOOKS.b6.st.o2ml, h2: GH_HOOKS.b6.state6b.h2ml, green: !!document.querySelector(".b6-green") }));
ok("Stage 4: forward electrolysis fills exact 2:1 ratio (60 mL H2 : 30 mL O2) & shows STATUS GREEN", s4Solved.solved && s4Solved.h2 === 60 && s4Solved.o2 === 30 && s4Solved.green, s4Solved);

// 6. Stage 5 (#/b6/5): Water-Source EV Trade-Off, Risk Card Popup & Split Lander Tanks
await go("#/b6/5");
await layout("Stage 5");
// Pick Option A -> logs OPEN Risk Card via GH.openRiskPopup with explicit RISK CARD header and ZERO COMES DUE IN spoiler
await p.click('[data-plan="A"]');
await wait(250);
const riskPop = await p.evaluate(() => {
  const dlg = document.querySelector("#gh-dlg");
  const txt = dlg ? dlg.innerText : "";
  return { open: !!dlg, hasHeader: /RISK CARD/i.test(txt), hasOpen: /OPEN/i.test(txt), hasTitle: /Winch cable fatigue/i.test(txt), hasSpoiler: /COMES DUE IN/i.test(txt) };
});
ok("Stage 5: Option A opens Risk Card popup with RISK CARD header, OPEN badge, and ZERO COMES DUE IN spoiler", riskPop.open && riskPop.hasHeader && riskPop.hasOpen && riskPop.hasTitle && !riskPop.hasSpoiler, riskPop);
// Close popup and verify VIEW RISK CARD button reopens it
await p.evaluate(() => { const b = document.querySelector("#gh-dlg button"); if (b) b.click(); });
await wait(150);
ok("Stage 5: VIEW RISK CARD re-open button present for Option A", await p.evaluate(() => !!document.querySelector("#btnRisk")));

// Test Option C Split Lander Tanks
await p.click('[data-plan="C"]');
await wait(200);
const optC = await p.evaluate(() => ({ water: GH_HOOKS.b6.st.kestrelWaterUsed, oxUntouched: GH_HOOKS.b6.st.kestrelOxidizerUntouched, banner: !!document.querySelector(".b6-green") }));
ok("Stage 5: Option C uses Kestrel WATER share only and leaves OXIDIZER untouched for Build 7", optC.water && optC.oxUntouched && optC.banner, optC);

// 7. Stage 6 (#/b6/6): Scrambled Got It Quiz + More for my notes
await go("#/b6/6");
await layout("Stage 6");
const qPre = await p.evaluate(() => {
  const opts = [...document.querySelectorAll("[data-q]")];
  const st0 = getComputedStyle(opts[0]);
  return { ids: opts.map(b => b.dataset.q), fs: parseFloat(st0.fontSize), op: parseFloat(st0.opacity) };
});
ok("Stage 6: Got It quiz scrambled (right NOT index 0), unselected options 20px and 0.78 opacity", qPre.ids.indexOf("right") > 0 && qPre.fs === 20 && Math.abs(qPre.op - 0.78) < 0.03, qPre);

// First-try correct pick still displays ALL 4 explanations!
await p.click('[data-q="right"]');
await wait(200);
const qPost = await p.evaluate(() => ({ whys: document.querySelectorAll("[data-q] .owhy").length, nextOff: document.querySelector("#next").classList.contains("off") }));
ok("Stage 6: first-try right answer displays all 4 explanations & unlocks NEXT", qPost.whys === 4 && !qPost.nextOff, qPost);

// Open More for my notes -> 3 scrambled concept questions, all 4 explanations on first try
await p.click("#btnMore");
await wait(200);
const mnCheck = await p.evaluate(() => {
  const qs = ["mn_trig", "mn_diode", "mn_elec"].map(id => [...document.querySelectorAll('[data-mn="' + id + '"]')].map(b => b.dataset.opt));
  return qs.every(arr => arr.length === 4 && arr.indexOf("right") > 0);
});
ok("Stage 6: More for my notes has 3 scrambled concept questions (right never index 0)", mnCheck);
await p.click('[data-mn="mn_trig"][data-opt="right"]');
await wait(150);
ok("Stage 6: More for my notes shows all 4 explanations on first-try correct pick", await p.evaluate(() => document.querySelectorAll('[data-mn="mn_trig"] .owhy').length === 4));

// 8. Stage 7 (#/b6/7): Wrap, Code Laws #11-#13, KAY holo pop-ups, Main Deck checkmark
await go("#/b6/7");
await layout("Stage 7");
ok("Stage 7: marks gh.b6.done=true and PW_STORE.isDone(6)=true", await p.evaluate(() => !!JSON.parse(localStorage.getItem("gh.b6") || "{}").done && PW_STORE.isDone(6)));

// Test all 3 Build 6 KAY holo pop-ups (aframe, winch, electrolysis)
for (const tool of ["aframe", "winch", "electrolysis"]) {
  await p.click('[data-holo="' + tool + '"]');
  await wait(200);
  const holo = await p.evaluate(() => {
    const dlg = document.querySelector("#sc-tool");
    const m = document.querySelector(".mt-val, .val");
    const close = document.querySelector(".mt-x, button[aria-label='Close'], .mt-close");
    return { open: !!(dlg || m), text: m ? m.innerText : "" };
  });
  ok("Stage 7: KAY holo pop-up '" + tool + "' opens with live readout", holo.open && holo.text.length > 5, holo);
  await p.evaluate(() => { const x = document.querySelector('#sc-tool .xbig') || document.querySelector('#sc-tool [data-x="1"]'); if (x) x.click(); });
  await wait(120);
}

// Verify Main Deck shows Build 6 DONE checkmark
await go("#/deck");
const b6DoneDeck = await p.evaluate(() => {
  const a = document.querySelector('.silo[data-leg="fuel"] a[data-item="b6"]');
  return !!(a && a.classList.contains("done") && a.innerText.includes("DONE"));
});
ok("Main Deck: Build 6 shows DONE checkmark after completion", b6DoneDeck);

// 9. Demo Mode on Build 6
await p.evaluate(() => { localStorage.setItem("gh.demo", "1"); localStorage.removeItem("gh.b6"); });
await go("#/b6/1");
await wait(200);
const demoStrip = await p.evaluate(() => !!document.querySelector(".demostrip"));
ok("Demo Mode: strip active on #/b6/1", demoStrip);
await p.click('[data-demo="ans"]');
await wait(100);
ok("Demo Mode: SHOW ANSWER highlights winchkit on Stage 1", await p.evaluate(() => document.querySelector('[data-pick="winchkit"]').classList.contains("demo-ans")));
await p.click('[data-demo="plug"]');
await wait(150);
ok("Demo Mode: PLUG THEM IN solves Stage 1", await p.evaluate(() => !document.querySelector("#next").classList.contains("off")));

ok("zero page/console errors across entire Build 6 suite", errs.length === 0, errs);

console.log(R.join("\n"));
console.log("SUMMARY: " + (R.length - fails) + " PASS, " + fails + " FAIL");
await browser.close();
process.exit(fails ? 1 : 0);
})();
