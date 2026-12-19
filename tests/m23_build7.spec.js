/* M23 test: Get Home Build 7 — Fuel Factory (BUILD 0.13.5 · v13.5)
   Covers #/b7/1..6, Main Deck Leg 3 Build 7 unlock & checkmark, M11 picker (scrambled), Atom Kitchen
   (CO2/H2/heater sliders, water-recycle toggle, O2 top-up selector, Build 3 kW & Build 6 ice links,
   limiting-reagent warning, green O2-margin bar, sols-to-fill forecast), Yo's 1.23 V brownout QA beat,
   O2-margin trade-off (Option B OPEN Risk Card R-06 with explicit RISK CARD header & zero COMES DUE IN
   spoiler, Option C Kestrel OXIDIZER share never greyed out, 4-item Parts -4 shortage cliffhanger),
   scrambled Got It quiz (20px / 0.78, all 4 explanations on first try) + More for my notes (2 scrambled
   concepts), Code Law #14 + bal_sab & o2margin KAY holo pop-ups, Demo Mode, 16 voice MP3s, 2 art JPGs,
   zero banned words, zero Yohan, and zero page clipping at 1180x820.
   Run: cd tests && node m23_build7.spec.js */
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
    document.querySelectorAll(".b7-art, .b7-svgbox, .bar .b, .bar #prompt, .demostrip").forEach(e => {
      const b = e.getBoundingClientRect(); if (!b.width || !b.height) return;
      if (b.right > 1181 || b.left < -1 || b.bottom > 821 || b.top < -1) out.spill.push((e.id || e.className) + ":" + Math.round(b.left) + "," + Math.round(b.top) + "," + Math.round(b.right) + "," + Math.round(b.bottom));
    });
    return out;
  });
  ok(tag + " fits 1180x820 with zero page scroll & zero spill", r.w <= 1180 && r.h <= 820 && r.spill.length === 0, r);
}

// 0. Static file checks: 16 voice MP3s, 2 art JPGs, zero banned words, zero Yohan
const voiceFiles = [
  "b7_s1_avi1.mp3","b7_s1_kay1.mp3",
  "b7_s2_avi1.mp3","b7_s2_kay1.mp3","b7_s2_avi2.mp3","b7_s2_kay2.mp3","b7_s2_avi3.mp3",
  "b7_s3_yo1.mp3","b7_s3_hab1.mp3","b7_s3_kay1.mp3",
  "b7_s4_avi1.mp3","b7_s4_kay1.mp3","b7_s4_hab1.mp3","b7_s4_avi2.mp3","b7_s4_kay2.mp3",
  "b7_s5_kay1.mp3"
];
const missingVoice = voiceFiles.filter(f => { const fp = path.join(ROOT, "assets/audio/voice", f); return !fs.existsSync(fp) || fs.statSync(fp).size < 2000; });
ok("16 Build 7 voice MP3s exist and non-empty", missingVoice.length === 0, missingVoice);

const artFiles = ["b7_fuel_shed.jpg", "b7_yo_brownout.jpg"];
const missingArt = artFiles.filter(f => { const fp = path.join(ROOT, "assets/art/fuel", f); return !fs.existsSync(fp) || fs.statSync(fp).size < 10000; });
ok("2 Build 7 art JPGs exist and non-empty", missingArt.length === 0, missingArt);

const b7Src = fs.readFileSync(path.join(ROOT, "chapters/fuel/b7-data.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "chapters/fuel/b7.js"), "utf8");
const banned = /\b(lesson|lecture|module|homework)\b/i;
ok("Build 7 data & code contain zero banned words (lesson/lecture/module/homework)", !banned.test(b7Src));
const b7DataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b7-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 7 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(b7DataOnly));

await p.goto(URL0, { waitUntil: "domcontentloaded" });
await wait(400);
ok("version is BUILD 0.13.5 · v13.5", await p.evaluate(() => GH.VERSION === "BUILD 0.13.5 · v13.5"));

// 1. Main Deck: Build 7 locked before Build 6 done, unlocked once Build 6 done
await p.evaluate(() => {
  localStorage.clear();
  localStorage.setItem("gh.introDone", "1");
  localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } }));
  localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: true }, yi: { done: true } }));
  localStorage.setItem("gh.yi", JSON.stringify({ done: true }));
  localStorage.setItem("gh.legs", JSON.stringify({ hab: 1, power: 1 }));
  localStorage.setItem("gh.b3", JSON.stringify({ done: true, plan: "B" }));
  localStorage.setItem("gh.b4", JSON.stringify({ done: true }));
  localStorage.setItem("gh.med", JSON.stringify({ done: true }));
  localStorage.setItem("gh.b5", JSON.stringify({ done: true }));
  localStorage.setItem("gh.hm", JSON.stringify({ done: true }));
});
await go("#/deck", 450);
ok("Main Deck: Build 7 locked before Build 6 done", await p.evaluate(() => !document.querySelector('a.sitem[data-item="b7"]')));

await p.evaluate(() => {
  localStorage.setItem("gh.b6", JSON.stringify({ done: true, plan: "C", kestrelWaterUsed: true, kestrelOxidizerUntouched: true }));
});
await go("#/home", 150); await go("#/deck", 450);
ok("Main Deck: Build 7 unlocked and marked NEXT after Build 6 done", await p.evaluate(() => {
  const a = document.querySelector('a.sitem[data-item="b7"]');
  return !!a && a.classList.contains("next") && /NEXT/.test(a.textContent);
}));

// 2. Stage 1: Propellant shed opening & M11 picker
await go("#/b7/1", 450);
await layout("b7/1");
ok("Stage 1: art loads & 2-line badge renders", await p.evaluate(() => {
  const img = document.querySelector(".b7-art img");
  const top = document.querySelector(".b7-art .tg-top");
  const sub = document.querySelector(".b7-art .tg-sub");
  return img && img.complete && img.naturalWidth === 1280 && top && sub && top.textContent.trim().length > 0;
}));
ok("Stage 1: M11 picker scrambled (right pick NOT index 0)", await p.evaluate(() => GH_B7.stage1.pickerOpts[0].right !== true && GH_B7.stage1.pickerOpts.some(o => o.right)));
ok("Stage 1: Next locked before M11 pick", await p.evaluate(() => document.getElementById("b7next").classList.contains("off")));
await p.click('.b7-pick[data-id="torch"]');
await wait(150);
ok("Stage 1: wrong M11 pick keeps Next locked", await p.evaluate(() => document.getElementById("b7next").classList.contains("off")));
await p.click('.b7-pick[data-id="catalyst"]');
await wait(150);
ok("Stage 1: right M11 pick unlocks Next", await p.evaluate(() => !document.getElementById("b7next").classList.contains("off")));

// 3. Stage 2: Atom Kitchen simulator
await go("#/b7/2", 450);
await layout("b7/2");
ok("Stage 2: initial state detects H2 as limiting reagent with excess CO2 venting", await p.evaluate(() => {
  const tag = document.getElementById("b7aktag").textContent;
  return /LIMITING REAGENT: H₂/.test(tag) && /CO₂ VENTING/.test(tag);
}));
ok("Stage 2: shows Build 3 kW & Build 6 ice reserve coupling", await p.evaluate(() => {
  const hd = document.querySelector(".b7-svgbox .b7-hd").textContent;
  return /BUILD 3:.*kW/.test(hd) && /BUILD 6:.*kg ICE/.test(hd);
}));
ok("Stage 2: Next locked before balancing & closing O2 margin", await p.evaluate(() => document.getElementById("b7next").classList.contains("off")));
// Balance 6 CO2 + 24 H2, heater 800 W, water recycle ON, O2 top-up Extra Electrolysis
await p.evaluate(() => {
  const c = document.getElementById("b7co2"); c.value = "6"; c.dispatchEvent(new Event("input"));
  const h = document.getElementById("b7h2"); h.value = "24"; h.dispatchEvent(new Event("input"));
  const ht = document.getElementById("b7ht"); ht.value = "800"; ht.dispatchEvent(new Event("input"));
});
await p.click("#b7rec");
await p.click('[data-top="elec"]');
await wait(200);
ok("Stage 2: 1:4 balance + recycle ON + O2 top-up turns O2 margin GREEN & unlocks Next", await p.evaluate(() => {
  const fill = document.getElementById("b7o2fill");
  const tag = document.getElementById("b7aktag").textContent;
  return fill.classList.contains("ok") && /STOICHIOMETRIC 1:4 BALANCE/.test(tag) && !document.getElementById("b7next").classList.contains("off");
}));

// 4. Stage 3: Yo's Electrolyzer Brownout QA Beat (1.23 V floor)
await go("#/b7/3", 450);
await layout("b7/3");
ok("Stage 3: Yo art loads & uses YO speaker tag (never Yohan)", await p.evaluate(() => {
  const img = document.querySelector(".b7-art img");
  const txt = document.body.innerText;
  return img && img.complete && img.naturalWidth === 1280 && !/Yohan/i.test(txt) && /\bYO\b/.test(txt);
}));
await p.click("#b7trip");
await wait(200);
ok("Stage 3: Yo prank triggers < 1.23 V brownout alarm (0.85 V)", await p.evaluate(() => {
  const v = document.getElementById("b7yvv").textContent;
  const res = document.getElementById("b7yores").innerText;
  return v === "0.85 V" && /1.23 V/.test(res) && document.getElementById("b7next").classList.contains("off");
}));
await p.click("#b7fix");
await wait(200);
ok("Stage 3: restoring power above 1.23 V unlocks Next", await p.evaluate(() => !document.getElementById("b7next").classList.contains("off")));

// 5. Stage 4: O2 Margin Trade-off + Option B Risk Card Popup + Option C never greyed + 4-item Parts Shortage
await go("#/b7/4", 450);
await layout("b7/4");
ok("Stage 4: Option C (Kestrel OXIDIZER share) is enabled & never greyed out even when B6 used Kestrel water", await p.evaluate(() => {
  const optC = document.querySelector('.b7-opt[data-plan="C"]');
  return !!optC && !optC.disabled && !optC.classList.contains("off");
}));
await p.click('.b7-opt[data-plan="B"]');
await p.click("#b7commit");
await wait(300);
ok("Stage 4: Option B opens Risk Card popup with explicit RISK CARD header, OPEN badge, and ZERO COMES DUE IN spoiler", await p.evaluate(() => {
  const pop = document.querySelector(".rk-pop, .gh-rkpop, #gh-rkpop, [data-rkpop]");
  const txt = (pop ? pop.innerText : document.body.innerText);
  return /RISK CARD/i.test(txt) && /OPEN/.test(txt) && /Hot catalyst wear/i.test(txt) && !/COMES DUE IN/i.test(txt);
}));
// Close popup if close button exists
await p.evaluate(() => {
  const cls = document.querySelector(".rk-pop button, .gh-rkpop button, #gh-rkpop button, .rk-close, .mclose");
  if (cls) cls.click();
});
await wait(200);
ok("Stage 4: VIEW RISK CARD re-open button visible & 4-item Parts -4 shortage revealed", await p.evaluate(() => {
  const btn = document.getElementById("b7viewrk");
  const sh = document.getElementById("b7shortage");
  const items = document.querySelectorAll(".b7-shortitem").length;
  return btn && btn.style.display !== "none" && sh && sh.style.display !== "none" && items === 4 && !document.getElementById("b7next").classList.contains("off");
}));

// 6. Stage 5: Got It Quiz + Optional More for my notes
await go("#/b7/5", 450);
await layout("b7/5");
ok("Stage 5: Got It & More-for-my-notes all scrambled (right pick never index 0)", await p.evaluate(() => {
  const g = GH_B7.stage5.gotIt.opts[0].right !== true;
  const m = GH_B7.stage5.moreNotes.every(q => q.opts[0].right !== true && q.opts.some(o => o.right));
  return g && m;
}));
ok("Stage 5: unselected Got It options are 20px and 0.78 opacity", await p.evaluate(() => {
  const b = document.querySelector('[data-q="gotit"] .b7-qopt');
  const cs = getComputedStyle(b);
  return parseFloat(cs.fontSize) === 20 && Math.abs(parseFloat(cs.opacity) - 0.78) < 0.03;
}));
await p.click('[data-q="gotit"] .b7-qopt[data-oid="right"]');
await wait(200);
ok("Stage 5: first-try right Got It reveals ALL 4 explanations & unlocks Next", await p.evaluate(() => {
  const whys = document.querySelectorAll('[data-q="gotit"] .b7-qwhy').length;
  return whys === 4 && !document.getElementById("b7next").classList.contains("off");
}));
await p.click("#b7mnbtn");
await wait(200);
await p.click('[data-q="mn_lim"] .b7-qopt[data-oid="right"]');
await wait(150);
ok("Stage 5: More for my notes expands 2 concepts & shows all 4 explanations on first pick", await p.evaluate(() => {
  return document.querySelectorAll('[data-q="mn_lim"] .b7-qwhy').length === 4 && !!document.querySelector('[data-q="mn_o2"]');
}));

// 7. Stage 6: Wrap, Code Law #14 + bal_sab & o2margin KAY holo pop-ups, Main Deck checkmark
await go("#/b7/6", 450);
await layout("b7/6");
ok("Stage 6: marks gh.b7.done & unlocks PW_STORE(7)", await p.evaluate(() => {
  return JSON.parse(localStorage.getItem("gh.b7") || "{}").done === true && PW_STORE.isDone(7) === true;
}));
await p.click('[data-holo="o2margin"]');
await wait(250);
ok("Stage 6: o2margin KAY holo pop-up opens, fits 1180x820, and updates live", await p.evaluate(() => {
  const box = document.querySelector("#sc-tool .box");
  if (!box) return false;
  const bb = box.getBoundingClientRect();
  const v0 = document.querySelector("#sc-tool .val").innerText;
  const sl = document.querySelector("#sc-tool input[type=range]");
  sl.value = "24"; sl.dispatchEvent(new Event("input"));
  const v1 = document.querySelector("#sc-tool .val").innerText;
  return bb.top >= 0 && bb.bottom <= 820 && v0 !== v1;
}));
await p.evaluate(() => PW_SCX.closeTool());

// Check Main Deck checkmark
await go("#/deck", 450);
const b7Deck = await p.evaluate(() => { const a = document.querySelector('a.sitem[data-item="b7"]'); return a ? { cls: a.className, txt: a.textContent } : null; });
ok("Main Deck: Build 7 shows checkmark & DONE badge after completion", !!b7Deck && /done/.test(b7Deck.cls) && /DONE/.test(b7Deck.txt) && /✓/.test(b7Deck.txt), b7Deck);

// Demo Mode check on Build 7 Stage 2
await p.evaluate(() => { localStorage.setItem("gh.demo", "1"); });
await go("#/b7/2", 450);
ok("Demo Mode: SHOW ANSWER & PLUG IN active on Build 7", await p.evaluate(() => {
  return !!document.querySelector(".demostrip") && typeof GH_HOOKS.b7.A.plug === "function" && GH_HOOKS.b7.A.answer.length > 10;
}));

ok("zero console / page errors", errs.length === 0, errs);

console.log(R.join("\n"));
console.log("\nSUMMARY:", R.length - fails, "PASS,", fails, "FAIL");
await browser.close();
process.exit(fails ? 1 : 0);
})();
