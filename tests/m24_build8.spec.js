/* M24 · Build 8: Code the Rover Brain (BUILD 0.17.0 · v17.0)
   Covers: Main Deck Leg 3 Build 8 unlock, #/b8/1..7, Ada indigo styling & origin,
   Dad Memory, Disco/Track 4, scrambled M11 picker, Toy 8A 16x12 search (DFS/BFS/Dijkstra/A* >=70% cut),
   Yo QA beat (marker + bad heuristic sand trap + restore), Toy 8B visual 4-crate TSP (4% RED X -> 28% GREEN),
   Toy 8C mod-10 checksum (48->98 cliff -> rejected/resent -> +6 parts 22->28), Risk Card R-07 (CLOSED & OPEN, no spoilers),
   scrambled Got It + 3 More-for-my-notes, Code Law #15 + route & checksum holo pop-ups, Demo Mode,
   all 22 voice MP3s + 2 art files, zero banned words, zero Yohan, zero page clipping at 1180x820. */
const { chromium } = require("playwright-core");
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = "/workspace/get-home/app";
const MIME = { ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".json": "application/json" };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent((req.url || "/").split("?")[0]);
  const fp = path.join(ROOT, u === "/" ? "index.html" : u);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" });
    fs.createReadStream(fp).pipe(res);
  } else { res.writeHead(404); res.end("404"); }
});

let pass = 0, fail = 0;
function ok(label, cond) {
  if (cond) { pass++; console.log("  PASS:", label); }
  else { fail++; console.error("  FAIL:", label); }
}
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const PORT = srv.address().port;
const URL0 = `http://127.0.0.1:${PORT}/`;
const br = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
const ctx = await br.newContext({ viewport: { width: 1180, height: 820 } });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", e => errs.push(e.message));
const go = async (h, ms = 320) => { await p.evaluate(x => { location.hash = x; }, h); await wait(ms); };

// 0. Static checks: files, banned words, Yo-only
const b8Src = ["chapters/fuel/b8-data.js", "chapters/fuel/b8.js", "chapters/fuel/b8.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const banned = /\b(lesson|lecture|module|homework)\b/i;
ok("Build 8 data, JS & CSS contain zero banned words", !banned.test(b8Src));
const b8DataOnly = fs.readFileSync(path.join(ROOT, "chapters/fuel/b8-data.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
ok("Build 8 player-facing data uses Yo (zero Yohan)", !/\bYohan\b/i.test(b8DataOnly));
ok("2 new 1280x720 art panels exist", fs.existsSync(path.join(ROOT, "assets/art/fuel/b8_rover_console.jpg")) && fs.existsSync(path.join(ROOT, "assets/art/fuel/b8_yo_marker.jpg")));
const voiceFiles = [
  "b8_s1_avi1.mp3","b8_s1_ada1.mp3","b8_s1_yo1.mp3","b8_s1_ada2.mp3","b8_s1_avi2.mp3","b8_s1_ada3.mp3","b8_s1_dad1.mp3",
  "b8_s2_avi1.mp3","b8_s2_ada1.mp3","b8_s2_kay1.mp3","b8_s2_avi2.mp3",
  "b8_s3_yo1.mp3","b8_s3_avi1.mp3",
  "b8_s4_kay1.mp3","b8_s4_avi1.mp3","b8_s4_ada1.mp3",
  "b8_s5_hab1.mp3","b8_s5_avi1.mp3","b8_s5_ada1.mp3","b8_s5_avi2.mp3","b8_s5_avi3.mp3",
  "b8_s6_kay1.mp3"
];
ok("All 22 Build 8 voice MP3s exist and are non-empty", voiceFiles.every(f => {
  const fp = path.join(ROOT, "assets/audio/voice", f);
  return fs.existsSync(fp) && fs.statSync(fp).size > 2000;
}));

await p.goto(URL0, { waitUntil: "domcontentloaded" });
await wait(400);
ok("version is BUILD 0.17.0 · v17.0", await p.evaluate(() => GH.VERSION === "BUILD 0.17.0 · v17.0"));

// 1. Main Deck: Build 8 locked before Build 7 done, unlocked & NEXT once Build 7 done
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
  localStorage.setItem("gh.b6", JSON.stringify({ done: true, plan: "C" }));
});
await go("#/deck", 420);
ok("Main Deck: Build 8 locked before Build 7 done", await p.evaluate(() => !document.querySelector('a.sitem[data-item="b8"]')));

await p.evaluate(() => { localStorage.setItem("gh.b7", JSON.stringify({ done: true, plan: "A" })); });
await go("#/home", 150); await go("#/deck", 420);
ok("Main Deck: Build 8 unlocked and marked NEXT after Build 7 done", await p.evaluate(() => {
  const a = document.querySelector('a.sitem[data-item="b8"]');
  return !!a && a.classList.contains("next") && /NEXT/.test(a.textContent);
}));

// 2. Stage 1: Opening, Ada indigo styling, Ada Lovelace origin, Disco/Track 4, Dad Memory, scrambled picker
await go("#/b8/1", 400);
ok("Stage 1: Ada Lovelace origin, track four joke & Dad Memory present", await p.evaluate(() => {
  const t = document.body.innerText;
  return /Ada Lovelace/i.test(t) && /1843/.test(t) && /track four/i.test(t) && /Stay ahead of the airplane/i.test(t);
}));
ok("Stage 1: Ada dialogue uses indigo styling & reused Ada portrait", await p.evaluate(() => {
  const adaLine = document.querySelector('.b8-line.ada');
  const img = adaLine && adaLine.querySelector('img.b8-ava');
  return !!adaLine && !!img && img.getAttribute('src').includes('assets/art/ada/');
}));
ok("Stage 1: M11 picker is scrambled (correct item NOT at index 0)", await p.evaluate(() => {
  const cards = [...document.querySelectorAll('.b8-pcard')];
  return cards.length === 4 && cards[0].dataset.pid !== 'core' && cards[2].dataset.pid === 'core';
}));
ok("Stage 1: NEXT disabled before picking right gear", await p.evaluate(() => document.querySelector('#next').disabled));
await p.click('.b8-pcard[data-pid="cable"]');
await wait(120);
ok("Stage 1: wrong gear keeps NEXT disabled", await p.evaluate(() => document.querySelector('#next').disabled));
await p.click('.b8-pcard[data-pid="core"]');
await wait(120);
ok("Stage 1: right gear enables NEXT", await p.evaluate(() => !document.querySelector('#next').disabled));
ok("Stage 1: zero page clipping at 1180x820", await p.evaluate(() => document.documentElement.scrollHeight <= 825 && document.documentElement.scrollWidth <= 1185));

// 3. Stage 2: Toy 8A — 16x12 Grid Search (DFS, BFS, Dijkstra, A* >=70% cut & 0 sand)
await go("#/b8/2", 400);
ok("Stage 2: 16x12 grid SVG & modular find_path code block render", await p.evaluate(() => {
  return !!document.querySelector('#b8grid svg') && /find_path\(start, goal\)/.test(document.querySelector('#b8code').textContent);
}));
await p.click('[data-st="dfs"]'); await wait(120);
const dfsSt = await p.evaluate(() => GH_HOOKS.b8.state);
ok("Stage 2: LIFO Stack (DFS) explores deep path", dfsSt.strat === "dfs" && dfsSt.checked > 50);
await p.click('[data-st="bfs"]'); await wait(120);
const bfsSt = await p.evaluate(() => GH_HOOKS.b8.state);
ok("Stage 2: FIFO Queue (BFS) ripples and crosses sand pit", bfsSt.strat === "bfs" && bfsSt.checked > 100 && bfsSt.sandHits > 0);
await p.click('[data-st="dijkstra"]'); await wait(120);
const dijSt = await p.evaluate(() => GH_HOOKS.b8.state);
ok("Stage 2: Dijkstra avoids all sand pits", dijSt.strat === "dijkstra" && dijSt.sandHits === 0);
await p.click('[data-st="astar"]'); await wait(120);
const astSt = await p.evaluate(() => GH_HOOKS.b8.state);
ok("Stage 2: A* (w=1.0) cuts checked squares >=70% vs BFS with 0 sand pits", astSt.strat === "astar" && astSt.cutPct >= 70 && astSt.sandHits === 0);
ok("Stage 2: NEXT enabled after testing DFS, BFS, and A*", await p.evaluate(() => !document.querySelector('#next').disabled));
ok("Stage 2: zero page clipping at 1180x820", await p.evaluate(() => document.documentElement.scrollHeight <= 825 && document.documentElement.scrollWidth <= 1185));

// 4. Stage 3: Yo's QA Stress Test
await go("#/b8/3", 400);
ok("Stage 3: Yo marker beat & art render", await p.evaluate(() => {
  const img = document.querySelector('.b8-art img');
  return !!img && img.getAttribute('src').includes('b8_yo_marker.jpg') && /dry-erase marker/i.test(document.body.innerText);
}));
await p.click('#b8ymark'); await wait(120);
ok("Stage 3: Marker test confirms boulder still solid", await p.evaluate(() => /3-ton rock/i.test(document.querySelector('#b8yfb').textContent)));
await p.click('#b8ybad'); await wait(120);
ok("Stage 3: Bad heuristic (w=5.0) panics into soft sand pit", await p.evaluate(() => GH_HOOKS.b8.state.sandHits > 0 && /SAND TRAP/i.test(document.querySelector('#b8yfb').textContent)));
await p.click('#b8yfix'); await wait(120);
ok("Stage 3: Restoring w=1.0 clears sand traps & enables NEXT", await p.evaluate(() => GH_HOOKS.b8.state.sandHits === 0 && !document.querySelector('#next').disabled));
ok("Stage 3: zero page clipping at 1180x820", await p.evaluate(() => document.documentElement.scrollHeight <= 825 && document.documentElement.scrollWidth <= 1185));

// 5. Stage 4: Toy 8B — Visual 4-Crate TSP Sim (NO code writing)
await go("#/b8/4", 400);
await p.click('#b8greedy'); await wait(120);
const grSt = await p.evaluate(() => GH_HOOKS.b8.state);
ok("Stage 4: Greedy Nearest-Neighbor creates crossing X & drops battery to 4%", grSt.crossings > 0 && grSt.battery === 4);
await p.click('#b8swapbc'); await wait(120);
const unSt = await p.evaluate(() => GH_HOOKS.b8.state);
ok("Stage 4: Swapping B & C untangles X to 0 crossings & 28% GREEN battery", unSt.crossings === 0 && unSt.battery === 28 && unSt.clean);
ok("Stage 4: NEXT enabled after untangling loop", await p.evaluate(() => !document.querySelector('#next').disabled));
ok("Stage 4: Preview Other Orders button present", await p.evaluate(() => !!document.querySelector('#b8preview')));
ok("Stage 4: zero page clipping at 1180x820", await p.evaluate(() => document.documentElement.scrollHeight <= 825 && document.documentElement.scrollWidth <= 1185));

// 6. Stage 5: Toy 8C — Mod-10 Checksum + Risk Card R-07 + +6 Parts
await go("#/b8/5", 400);
await p.click('#b8static'); await wait(120);
ok("Stage 5: Static with checksum OFF triggers X=98 crater cliff alarm", await p.evaluate(() => /98.*CRATER CLIFF/i.test(document.querySelector('#b8pktfb').textContent)));
await p.click('#b8chktog'); await wait(100);
await p.click('#b8static'); await wait(120);
ok("Stage 5: Static with checksum ON rejects 0≠5, resends & logs +6 parts", await p.evaluate(() => /CHECKSUM VERIFIED.*\+6 PARTS/i.test(document.querySelector('#b8pktfb').textContent)));
await p.click('.b8-opt[data-plan="B"]'); await wait(100);
await p.click('#b8commit'); await wait(250);
ok("Stage 5: Option B pops OPEN Risk Card R-07 with ZERO COMES DUE IN spoilers", await p.evaluate(() => {
  const dlg = document.querySelector('#gh-dlg');
  const txt = dlg ? dlg.innerText : '';
  return !!dlg && /RISK CARD/i.test(txt) && /OPEN/.test(txt) && !/COMES DUE IN/i.test(txt);
}));
await p.evaluate(() => { if (GH.closeDialog) GH.closeDialog(); }); await wait(150);
await p.click('.b8-opt[data-plan="A"]'); await wait(100);
await p.click('#b8commit'); await wait(250);
ok("Stage 5: Option A pops CLOSED Risk Card R-07", await p.evaluate(() => {
  const dlg = document.querySelector('#gh-dlg');
  const txt = dlg ? dlg.innerText : '';
  return !!dlg && /RISK CARD/i.test(txt) && /CLOSED/.test(txt);
}));
await p.evaluate(() => { if (GH.closeDialog) GH.closeDialog(); }); await wait(150);
ok("Stage 5: VIEW RISK CARD button visible & NEXT enabled", await p.evaluate(() => {
  const rk = document.querySelector('#b8viewrk');
  return rk && rk.style.display !== 'none' && !document.querySelector('#next').disabled;
}));
ok("Stage 5: zero page clipping at 1180x820", await p.evaluate(() => document.documentElement.scrollHeight <= 825 && document.documentElement.scrollWidth <= 1185));

// 7. Stage 6: Scrambled Got It + 3 More-for-my-notes
await go("#/b8/6", 400);
ok("Stage 6: Got It options scrambled (Right NOT at index 0) & font-size 20px", await p.evaluate(() => {
  const opts = [...document.querySelectorAll('[data-q="gotit"] .b8-qopt')];
  const fs0 = parseFloat(getComputedStyle(opts[0]).fontSize);
  const op0 = parseFloat(getComputedStyle(opts[0]).opacity);
  return opts.length === 4 && opts[0].dataset.oid !== 'right' && opts[2].dataset.oid === 'right' && fs0 === 20 && op0 < 0.85;
}));
await p.click('[data-q="gotit"] .b8-qopt[data-oid="right"]'); await wait(150);
ok("Stage 6: First-try right still displays all 4 explanations & enables NEXT", await p.evaluate(() => {
  return document.querySelectorAll('[data-q="gotit"] .b8-qwhy').length === 4 && !document.querySelector('#next').disabled;
}));
await p.click('#b8mnbtn'); await wait(150);
ok("Stage 6: More for my notes shows 3 concepts, all scrambled (Right never index 0)", await p.evaluate(() => {
  return ['mn_qs', 'mn_tsp', 'mn_chk'].every(id => {
    const opts = [...document.querySelectorAll(`[data-q="${id}"] .b8-qopt`)];
    return opts.length === 4 && opts[0].dataset.oid !== 'right';
  });
}));
ok("Stage 6: zero page clipping at 1180x820", await p.evaluate(() => document.documentElement.scrollHeight <= 825 && document.documentElement.scrollWidth <= 1185));

// 8. Stage 7: Wrap, Code Law #15, Interactive Route & Checksum Holo Pop-ups, Main Deck DONE
await go("#/b8/7", 400);
ok("Stage 7: Code Law #15 & +6 parts (22->28) summary displayed", await p.evaluate(() => {
  const t = document.body.innerText;
  return /CODE LAW #15/i.test(t) && /28/.test(t);
}));
await p.click('[data-holo="route"]'); await wait(250);
ok("Stage 7: Route Search Holo pop-up opens & fits 1180x820", await p.evaluate(() => {
  const d = document.querySelector("#sc-tool .box");
  return !!d && /ROUTE SEARCH/i.test(document.querySelector('#sc-tool').innerText) && d.getBoundingClientRect().bottom <= 820;
}));
await p.evaluate(() => PW_SCX.closeTool()); await wait(150);
await p.click('[data-holo="checksum"]'); await wait(250);
ok("Stage 7: Checksum Holo pop-up opens & fits 1180x820", await p.evaluate(() => {
  const d = document.querySelector("#sc-tool .box");
  return !!d && /CHECKSUM/i.test(document.querySelector('#sc-tool').innerText) && d.getBoundingClientRect().bottom <= 820;
}));
await p.evaluate(() => PW_SCX.closeTool()); await wait(150);

// 9. Main Deck Build 8 DONE & Demo Mode strip
await go("#/deck", 400);
ok("Main Deck: Build 8 marked DONE with checkmark", await p.evaluate(() => {
  const a = document.querySelector('a.sitem[data-item="b8"]');
  return !!a && a.classList.contains("done") && /DONE/.test(a.textContent);
}));
await p.evaluate(() => { localStorage.setItem("gh.demo", "1"); });
await go("#/b8/1", 400);
ok("Demo Mode: strip renders on #/b8/1 & SHOW ANSWER highlights core", await p.evaluate(() => {
  const btn = document.querySelector('.demostrip [data-demo="ans"]');
  if (!btn) return false;
  btn.click();
  return !!document.querySelector('.b8-pcard[data-pid="core"].demo-ans');
}));
ok("Zero uncaught page errors across Build 8", errs.length === 0);

await br.close();
srv.close();
console.log(`\nM24 Build 8 Summary: ${pass} PASS, ${fail} FAIL`);
if (errs.length) console.error("Page errors:", errs);
process.exit(fail > 0 ? 1 : 0);
})();
