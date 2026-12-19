/* M19 test: Get Home Medical Interlude (MED) + Build 5: Phone Home (BUILD 0.10.0 · v10.0)
   Run: cd tests && node m19_build5.spec.js */
const { chromium } = require("playwright-core");
const path = require("node:path");
const fs = require("node:fs");

const ROOT = path.resolve(__dirname, "..");
const URL0 = "file://" + ROOT + "/index.html";

(async () => {
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--allow-file-access-from-files"]
});
const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", e => errs.push("PAGEERROR " + e.message));
p.on("console", m => { if (m.type() === "error") errs.push("console " + m.text()); });

const R = [];
let fails = 0;
const ok = (name, cond, info) => {
  R.push((cond ? "PASS " : "FAIL ") + name + (info !== undefined ? "  " + (typeof info === "string" ? info : JSON.stringify(info)) : ""));
  if (!cond) fails++;
};
const wait = ms => p.waitForTimeout(ms);
const go = async (h, ms = 350) => { await p.evaluate(h => { location.hash = h; }, h); await wait(ms); };

async function layout(tag) {
  const r = await p.evaluate(() => {
    const out = { docW: document.documentElement.scrollWidth, docH: document.documentElement.scrollHeight, spill: [] };
    const st = document.getElementById("stage");
    if (st) {
      const sr = st.getBoundingClientRect();
      if (sr.width > 1181 || sr.height > 821) out.spill.push("stage:" + Math.round(sr.width) + "x" + Math.round(sr.height));
    }
    return out;
  });
  ok("layout[" + tag + "] 1180x820 zero page scroll", r.docW <= 1181 && r.docH <= 821 && r.spill.length === 0, r);
}

/* 1. Static asset & banned-word checks */
const artReq = ["med_yo_galley.jpg", "b5_comms_dish.jpg", "b5_transistor_bench.jpg", "b5_yo_mic.jpg", "b5_dish_lock.jpg"];
ok("all 5 new art files exist", artReq.every(f => fs.existsSync(path.join(ROOT, "assets/art/power", f))));
const sfxReq = ["medbeep.mp3", "static.mp3", "servo.mp3", "carrier.mp3", "clang.mp3"];
ok("all 5 new SFX files exist", sfxReq.every(f => fs.existsSync(path.join(ROOT, "assets/audio/sfx", f))));
const voiceFiles = fs.readdirSync(path.join(ROOT, "assets/audio/voice")).filter(f => f.startsWith("med_") || f.startsWith("b5_s") || f.startsWith("b5_dig_"));
ok("29 new MED & Build 5 TTS voice MP3s exist", voiceFiles.length >= 29, voiceFiles.length);

const newSrc = ["chapters/power/med-data.js", "chapters/power/med.js", "chapters/power/b5-data.js", "chapters/power/b5.js"]
  .map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const banned = /\b(lesson|lecture|module|homework)\b/i.test(newSrc);
ok("zero banned words (lesson/lecture/module/homework) in MED & B5", !banned);
const yohanInData = /\bYohan\b/.test(
  fs.readFileSync(path.join(ROOT, "chapters/power/med-data.js"), "utf8") +
  fs.readFileSync(path.join(ROOT, "chapters/power/b5-data.js"), "utf8")
);
/* Note: comment mentions 'never Yohan', check only quoted player strings */
const playerStrings = (fs.readFileSync(path.join(ROOT, "chapters/power/med-data.js"), "utf8") +
  fs.readFileSync(path.join(ROOT, "chapters/power/b5-data.js"), "utf8"))
  .replace(/\/\*[\s\S]*?\*\//g, "");
ok("uses Yo (never Yohan) in player-facing MED & B5 data", !/\bYohan\b/.test(playerStrings));

/* 2. Boot app & check version */
await p.goto(URL0, { waitUntil: "load" });
await wait(450);
const ver = await p.evaluate(() => (window.GH && GH.VERSION) || "");
ok("version is BUILD 0.13.5 · v13.5", ver === "BUILD 0.13.5 · v13.5", ver);

/* Enable Demo Mode and unlock up through Build 4 to test Main Deck Leg 2 progression */
await p.evaluate(() => {
  localStorage.clear();
  localStorage.setItem("gh.introDone", "1");
  localStorage.setItem("gh.rm", JSON.stringify({ done: true }));
  localStorage.setItem("gh.rmyi", JSON.stringify({ rm: { done: true }, yi: { done: true } }));
  if (window.GH && GH.setRmDone) GH.setRmDone();
  localStorage.setItem("gh.hab", JSON.stringify({ b1: { decrypted: true }, b2: { decrypted: true } }));
  localStorage.setItem("gh.legs", JSON.stringify({ hab: 1 }));
  localStorage.setItem("gh.b3", JSON.stringify({ done: true }));
  localStorage.setItem("gh.b4", JSON.stringify({ done: true }));
  localStorage.setItem("gh.state", JSON.stringify({ parts: 12, sols: 17, mass: 0 }));
});
await go("#/deck", 400);
const medUnlocked = await p.evaluate(() => !!document.querySelector('a[data-item="med"]'));
const b5LockedPreMed = await p.evaluate(() => !document.querySelector('a[data-item="b5"]'));
ok("Main Deck unlocks MED after Build 4", medUnlocked);
ok("Main Deck keeps Build 5 locked until MED completes", b5LockedPreMed);
await layout("deck-pre-med");

/* 3. Play Medical Interlude (#/med/1..4) */
await go("#/med/1", 400);
await layout("med-1");
const med1Txt = await p.textContent("#medBody");
ok("MED Stage 1 shows 38.3 °C fever & 99% SpO2", med1Txt.includes("38.3 °C") && med1Txt.includes("99% GREEN"));

await go("#/med/2", 400);
await layout("med-2");
/* Pin all 4 evidence pins to their matching hypotheses */
for (const [pin, hyp] of [["co2", "A"], ["temp", "B"], ["bag", "C"], ["vitals", "D"]]) {
  await p.click('[data-pin="' + pin + '"]');
  await p.click('[data-hyp="' + hyp + '"]');
}
await p.click('[data-wt="28"]');
await p.click("#medCare");
await p.click("#medVerify");
await p.click("#medDebrief");
await wait(200);
const med2Txt = await p.textContent("#medBody");
ok("MED Stage 2 eliminates A & B, verifies 37.2 °C normal, locks top-shelf rule",
  med2Txt.includes("37.2 °C") && med2Txt.includes("WHALE NOISES RESOLVED") && med2Txt.includes("TOP SHELF"));

await go("#/med/3", 400);
await layout("med-3");
const medRightIdx = await p.evaluate(() => window.GH_MED.stage3.options.findIndex(o => o.right));
ok("MED Got It quiz scrambled (right answer NOT at index 0)", medRightIdx > 0, medRightIdx);
await p.click('[data-q="right"]');
await wait(150);
const medExps = await p.locator(".med-qexp").count();
ok("MED Got It shows all 4 explanations on first-try right pick", medExps === 4, medExps);
await p.click("#medMoreBtn");
await wait(150);
ok("MED More for My Notes expands concept question", (await p.locator("[data-mq]").count()) === 4);

await go("#/med/4", 400);
await layout("med-4");
ok("MED Wrap sets gh.med.done = true", await p.evaluate(() => JSON.parse(localStorage.getItem("gh.med") || "{}").done === true));

/* Verify Build 5 unlocks on Main Deck after MED */
await go("#/deck", 400);
ok("Main Deck unlocks Build 5 after MED completes", await p.evaluate(() => !!document.querySelector('a[data-item="b5"]')));

/* 4. Play Build 5: Phone Home (#/b5/1..7) */
await go("#/b5/1", 400);
await layout("b5-1");
const pkRightIdx = await p.evaluate(() => window.GH_B5.stage1.pickerOpts.findIndex(o => o.right));
ok("Build 5 M11 picker scrambled (right answer NOT at index 0)", pkRightIdx > 0, pkRightIdx);
await p.click('[data-pk="transistor"]');
await wait(150);
ok("Build 5 M11 picker unlocks Toy 5A", await p.evaluate(() => JSON.parse(localStorage.getItem("gh.b5") || "{}").pickedRight === true));

await go("#/b5/2", 400);
await layout("b5-2");
await p.click("#t5aHigh");
await wait(150);
const b5s2Txt = await p.textContent("#b5Body");
ok("Toy 5A Transistor Switch snaps carrier into green online", b5s2Txt.includes("TRANSMITTER CARRIER ONLINE"));

await go("#/b5/3", 400);
await layout("b5-3");
/* First test coarse 5° step with 2° narrow beam -> misses Earth */
await p.click('[data-beam="2"]');
await p.click('[data-step="5"]');
await p.click("#b5RunScan");
await wait(150);
const missTxt = await p.textContent("#b5Body");
ok("Toy 5B coarse 5° step skips 2° narrow beam", missTxt.includes("jumped right over Earth"));
/* Now switch to 2° step -> acquires carrier lock */
await p.click('[data-step="2"]');
await p.click("#b5RunScan");
await wait(150);
const lockTxt = await p.textContent("#b5Body");
ok("Toy 5B 2° step + 2° beam acquires Earth carrier lock at (48°, 22°)", lockTxt.includes("CARRIER LOCK ACQUIRED") && lockTxt.includes("48°, 22°"));

await go("#/b5/4", 400);
await layout("b5-4");
await p.click("#b5YoTx");
await wait(150);
const yoTxt = await p.textContent("#b5Body");
ok("Build 5 Stage 4 plays Yo's peanut-butter light-delay beat", yoTxt.includes("PEANUT BUTTER") && yoTxt.includes("faster Wi-Fi"));

/* Stage 5: test Option C (+3 sols Nearby-Cache Digging Panel) first */
await go("#/b5/5", 400);
await layout("b5-5");
await p.click('[data-tk="C"]');
await p.click("#b5PaySols");
await p.click("#b5Commit");
await wait(200);
const digVisible = await p.locator("#b5DigModal").isVisible();
ok("Option C (+3 sols) opens Conditional Nearby-Cache Digging Panel with Yo shovel gag",
  digVisible && (await p.textContent("#b5DigModal")).includes("precision treasure"));
await p.click("#b5DigDone");
await wait(250);
const riskPop = await p.evaluate(() => (document.getElementById("gh-dlg") || {}).innerText || "");
ok("Post-commit Risk Card pop-up opens with RISK CARD header & REDUCED status & no COMES DUE IN spoiler",
  riskPop.includes("RISK CARD") && riskPop.includes("REDUCED") && !/COMES DUE IN/i.test(riskPop), riskPop.slice(0, 120));
/* Close risk popup if open */
await p.evaluate(() => { if (window.GH && GH.closeDialog) GH.closeDialog(); });
await wait(150);
const s5Txt = await p.textContent("#b5Body");
ok("White Message Lamp shows Houston relay + five life signs + Mystery Clue Step 2 (14:02 vs 14:19)",
  s5Txt.includes("WHITE MESSAGE LAMP") && s5Txt.includes("five life signs confirmed") && s5Txt.includes("14:02") && s5Txt.includes("14:19"));
ok("VIEW RISK CARD re-open button is present", await p.locator("#b5ViewRisk").isVisible());

/* Stage 6: Got It + More for My Notes */
await go("#/b5/6", 400);
await layout("b5-6");
const b5RightIdx = await p.evaluate(() => window.GH_B5.stage6.options.findIndex(o => o.right));
ok("Build 5 Got It quiz scrambled (right answer NOT at index 0)", b5RightIdx > 0, b5RightIdx);
await p.click('[data-q="right"]');
await wait(150);
ok("Build 5 Got It shows all 4 explanations on first-try right pick", (await p.locator(".b5-qexp").count()) === 4);
await p.click("#b5MoreBtn");
await wait(150);
ok("Build 5 More for My Notes expands 2 concept questions", (await p.locator("[data-mq]").count()) === 8);

/* Stage 7: Wrap + Code Laws #8 & #9 + KAY holo pop-ups */
await go("#/b5/7", 400);
await layout("b5-7");
const b5Laws = await p.locator("[data-law]").count();
ok("Build 5 Wrap decrypts 2 Code Laws (b5_invsq & b5_loop)", b5Laws === 2, b5Laws);

/* Open both new KAY holo pop-ups via their Law cards */
for (const [lawId, tid] of [["b5_invsq", "invsq"], ["b5_loop", "scanloop"]]) {
  await p.click('[data-law="' + lawId + '"]');
  await wait(200);
  await p.click('#sc-body [data-tool="' + tid + '"], #sc-body .t-btn, #sc-body button.tool');
  await wait(200);
  const okTool = await p.evaluate(() => {
    const el = document.getElementById("sc-tool") || document.getElementById("sc-holo");
    return !!(el && el.querySelector("svg") && el.querySelector(".val"));
  });
  ok("KAY holo pop-up '" + tid + "' renders SVG + live readout", okTool);
  await p.evaluate(() => {
    if (window.PW_SCX && PW_SCX.closeTool) PW_SCX.closeTool();
    if (window.GH && GH.closeCard) GH.closeCard();
  });
  await wait(120);
}

ok("zero pageerror / console errors", errs.length === 0, errs);

await browser.close();
console.log(R.join("\n"));
console.log("\nSUMMARY: " + (R.length - fails) + " PASS, " + fails + " FAIL");
process.exit(fails ? 1 : 0);

})();
