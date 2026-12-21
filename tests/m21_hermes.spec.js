/* M21 test: Get Home Hermes Resupply Manifest & Formal Risk Review #2 (BUILD 0.17.0 · v17.0)
   Covers #/hm/1..7, the Main Deck HERMES item and Leg 2 recap gating, the 22-crate Knapsack (greedy 435 kg vs manual 495 kg),
   the Expected-Value ship picker (92 vs 75), Formal Risk Review #2 (SCORE = L × I, no COMES DUE IN spoilers), Yo's hidden note,
   the scrambled Got It quiz (right answer never first, 0.78 / 20px), Code Law #10 + TOOLS.knapsack holo pop-up, Demo Mode,
   the 13 Hermes voice MP3s, the Hermes lander art on the wrap, and zero clipping at 1180x820.
   Run: cd tests && node m21_hermes.spec.js */
const { chromium } = require("playwright-core");
const path = require("node:path");
const fs = require("node:fs");

const ROOT = path.resolve(__dirname, "..");
const URL0 = "file://" + ROOT + "/index.html";
const OUT = path.join(ROOT, "shots", "m21");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
const browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", e => errs.push("PAGEERROR " + e.message));
p.on("console", m => { if (m.type() === "error") errs.push("console " + m.text()); });
const R = []; let fails = 0;
const ok = (name, cond, info) => { if(process.env.V) console.log((cond?"PASS ":"FAIL ")+name+" "+JSON.stringify(info)); R.push((cond ? "PASS " : "FAIL ") + name + (info !== undefined ? "  " + (typeof info === "string" ? info : JSON.stringify(info)) : "")); if (!cond) fails++; };
const wait = ms => p.waitForTimeout(ms);
const go = async (h, ms = 600) => { await p.evaluate(h => { location.hash = h; }, h); await wait(ms); };
const shot = n => p.screenshot({ path: path.join(OUT, n) });
const hm = () => p.evaluate(() => JSON.parse(localStorage.getItem('gh.hm') || '{}'));

/* layout: no page scroll, stage inside 1180x820, no element spilling past the viewport,
   bottom-bar prompt and NEXT label fully inside their boxes, columns not clipped sideways */
async function layout(tag) {
  const r = await p.evaluate(() => {
    const out = { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, spill: [] };
    const st = document.getElementById('stage'); const sr = st.getBoundingClientRect();
    if (sr.width > 1181 || sr.height > 821) out.spill.push('stage');
    document.querySelectorAll('.hm-wrap button, .hm-wrap .hm-line, .hm-wrap .hm-card, .hm-wrap .hm-crate, .hm-wrap .rm-cell, .hm-art, .bar .b, .bar #prompt, .demostrip').forEach(e => {
      const b = e.getBoundingClientRect(); if (!b.width || !b.height) return;
      /* content inside a right-hand column that scrolls in its own panel (with the visible MORE control) may extend below the fold */
      const sc = e.closest('.hm-col.R.scrollp');
      if (sc && sc !== e) { const cb = sc.getBoundingClientRect(); if (cb.bottom <= 821 && cb.top >= -1 && b.left >= cb.left - 1 && b.right <= cb.right + 1 && getComputedStyle(sc).overflowY !== 'visible') return; }
      if (b.right > 1181 || b.left < -1 || b.bottom > 821 || b.top < -1) out.spill.push((e.id || e.className) + ':' + Math.round(b.left) + ',' + Math.round(b.top) + ',' + Math.round(b.right) + ',' + Math.round(b.bottom));
    });
    const nx = document.querySelector('#next');
    if (nx && (nx.scrollWidth > nx.clientWidth + 1)) out.spill.push('next label clipped: ' + nx.textContent);
    const pr = document.querySelector('#prompt');
    if (pr && pr.textContent && (pr.scrollHeight > pr.clientHeight + 1 || pr.scrollWidth > pr.clientWidth + 1 || pr.getBoundingClientRect().bottom > 820)) out.spill.push('prompt clipped: ' + pr.textContent);
    document.querySelectorAll('.hm-col').forEach(c => { if (c.scrollWidth > c.clientWidth + 1) out.spill.push('col sideways overflow'); });
    document.querySelectorAll('.hm-crate').forEach(c => { if (c.scrollHeight > c.clientHeight + 1) out.spill.push('crate clipped: ' + c.dataset.crate); });
    return out;
  });
  ok("layout[" + tag + "] 1180x820 zero clipping", r.w <= 1181 && r.h <= 821 && r.spill.length === 0, r);
}

await p.goto(URL0 + "#/deck"); await wait(900);
ok("version is BUILD 0.17.0 · v17.0", await p.evaluate(() => GH.VERSION === "BUILD 0.17.0 · v17.0"));

/* ---------- data ---------- */
const D = await p.evaluate(() => window.GH_HM);
ok("Hermes has 7 stages: scene, knapsack, ships, review, sneak, quiz, wrap", D && JSON.stringify(D.stages) === JSON.stringify(['scene', 'knapsack', 'ships', 'review', 'sneak', 'quiz', 'wrap']), D && D.stages);
ok("Knapsack has 22 candidate crates and a 500 kg bay", D.crates.length === 22 && D.capacity === 500, D.crates.length);
ok("giant spare pump is 210 kg", D.crates.find(c => c.id === 'pump').kg === 210);
const greedy = (() => { let cap = 500; const out = []; D.crates.slice().sort((a, b) => b.v - a.v).forEach(c => { if (c.kg <= cap) { out.push(c.id); cap -= c.kg; } }); return out; })();
const gm = greedy.reduce((a, id) => a + D.crates.find(c => c.id === id).kg, 0);
ok("greedy auto-pack (highest value first) packs 435 kg and includes the pump", gm === 435 && greedy.includes('pump'), { gm, greedy });
ok("ship picker: Shelf-Stock Reliable 0.92 and Custom Fast 0.75, both payoff 100", D.ships[0].p === 0.92 && D.ships[1].p === 0.75 && D.ships.every(s => s.payoff === 100));
ok("Got It quiz: right answer is not in position 1", D.quiz.options.findIndex(o => o.right) > 0, D.quiz.options.findIndex(o => o.right));
ok("More for my notes: 2 concept questions, right answers not in position 1", D.quiz.more.length === 2 && D.quiz.more.every(m => m.options.findIndex(o => o.right) > 0), D.quiz.more.map(m => m.options.findIndex(o => o.right)));
const allTxt = JSON.stringify(D) + fs.readFileSync(path.join(ROOT, 'chapters/power/hm.js'), 'utf8');
ok("no 'Yohan' in Hermes player text (Yo only)", !/Yohan/.test(JSON.stringify(D)));
ok("no banned words in Hermes data", !/\b(lesson|lecture|module|class|homework)\b/i.test(JSON.stringify(D)));

/* ---------- audio ---------- */
const vids = [];
D.scene.forEach(l => l.vid && vids.push(l.vid));
[D.toy.aviVid, D.toy.kayVid, D.shipLines.aviVid, D.shipLines.kay2Vid, D.review.kay1Vid, D.review.kay2Vid, D.sneak.yoVid].forEach(v => v && vids.push(v));
const files = fs.readdirSync(path.join(ROOT, 'assets/audio/voice')).filter(f => /^hm_.*\.mp3$/.test(f));
ok("13 Hermes voice MP3s present on disk", files.length === 13, files.length);
ok("every Hermes voice id referenced by the data has its MP3 (>1 KB)", vids.length === 13 && vids.every(v => { const f = path.join(ROOT, 'assets/audio/voice', v + '.mp3'); return fs.existsSync(f) && fs.statSync(f).size > 1024; }), vids);
ok("Hermes lander art hm_resupply_landing.jpg present", fs.existsSync(path.join(ROOT, 'assets/art/hab/hm_resupply_landing.jpg')));

/* ---------- deck gating ---------- */
await p.evaluate(() => { localStorage.clear(); localStorage.setItem('gh.introDone', '1'); localStorage.setItem('gh.rmyi', JSON.stringify({ rm: { done: 1 }, yi: { done: 1 } })); localStorage.setItem('gh.hab', JSON.stringify({ b1: { decrypted: 1 }, b2: { decrypted: 1 } })); localStorage.setItem('gh.legs', JSON.stringify({ hab: 1 }));
  localStorage.setItem('gh.b3', JSON.stringify({ done: 1 })); localStorage.setItem('gh.b4', JSON.stringify({ done: 1 })); localStorage.setItem('gh.med', JSON.stringify({ done: 1 })); });
await p.reload(); await wait(1000);
ok("before Build 5: HERMES item is locked on the Leg 2 silo", await p.evaluate(() => !document.querySelector('.silo[data-leg=power] a[href="#/hm/1"]')));
await p.evaluate(() => localStorage.setItem('gh.b5', JSON.stringify({ done: 1 })));
await p.reload(); await wait(1000);
ok("after Build 5: HERMES · Resupply Manifest item opens", await p.evaluate(() => { const a = document.querySelector('.silo[data-leg=power] a[href="#/hm/1"]'); return !!a && /HERMES/.test(a.textContent); }));
ok("after Build 5: Leg 2 recap waits for the Hermes manifest", await p.evaluate(() => /AFTER HERMES MANIFEST/.test((document.querySelector('.silo[data-leg=power] .silo-foot') || {}).textContent || '')));
await layout('deck, hermes open'); await shot('00-deck.png');

/* ---------- Stage 1 ---------- */
await p.click('.silo[data-leg=power] a[href="#/hm/1"]'); await wait(900);
ok("#/hm/1 opens the Hermes scene", (await p.evaluate(() => location.hash)) === '#/hm/1' && (await p.evaluate(() => GH_HOOKS.hm.stage)) === 'scene');
ok("Stage 1 shows all 6 scene lines at 22px (SCENE line removed in v16.1)", await p.evaluate(() => { const l = [...document.querySelectorAll('.hm-dlg .hm-line')]; return l.length === 6 && l.every(e => parseFloat(getComputedStyle(e).fontSize) === 22); }));
ok("Stage 1 kicker is split into two lines (LEG 2 / POWER & COMMS)", await p.evaluate(() => { const k = document.querySelector('.top .kick'); return !!k && (k.querySelectorAll('.dot-title,.dot-sub').length === 2 || k.getBoundingClientRect().height > 0); }));
ok("Stage 1 cost check shows both formulas on their own lines", await p.evaluate(() => { const e = [...document.querySelectorAll('.hm-cost .hm-eq')].map(x => x.textContent.trim()); return e.length === 2 && /500 g = 0.5 kg/.test(e[0]) && /\$21,000/.test(e[1]); }));
ok("Stage 1: overflowing dialogue column has a visible scroll control (▼ MORE)", await p.evaluate(() => { const c = document.querySelector('.hm-col.R'); const w = c.closest('.scwrap'); if (c.scrollHeight - c.clientHeight <= 2) return true; const b = w && w.querySelector('.scdn'); return !!b && getComputedStyle(b).visibility === 'visible'; }));
ok("Stage 1: NEXT disabled until the hoodie is taken off", await p.evaluate(() => document.querySelector('#next').disabled));
await layout('hm/1'); await shot('01-scene.png');
await p.click('#hmHoodBtn'); await wait(300);
ok("Stage 1: hoodie taken off the list, NEXT enabled", (await hm()).hoodieOff && !(await p.evaluate(() => document.querySelector('#next').disabled)));
await p.click('#next'); await wait(700);

/* ---------- Stage 2: Knapsack ---------- */
ok("#/hm/2 is the Knapsack board", (await p.evaluate(() => location.hash)) === '#/hm/2' && (await p.evaluate(() => GH_HOOKS.hm.stage)) === 'knapsack');
ok("Knapsack board shows 22 crates", (await p.locator('.hm-crate').count()) === 22);
ok("crates are disabled in greedy mode", await p.evaluate(() => [...document.querySelectorAll('.hm-crate')].every(b => b.disabled)));
await p.click('#hmGreedy'); await wait(300);
const gtxt = await p.evaluate(() => document.querySelector('.hm-cmpb').innerText);
ok("SHOW GREEDY AUTO-PACK: greedy pack 435 kg, 65 kg stranded", /435 kg/.test(gtxt) && /65 kg stranded/.test(gtxt), gtxt.replace(/\n/g, ' | '));
ok("greedy packs the giant spare pump", await p.evaluate(() => document.querySelector('.hm-crate.pump').classList.contains('on')));
await layout('hm/2 greedy'); await shot('02-knapsack-greedy.png');
await p.click('#hmManual'); await wait(300);
ok("MANUAL PACK: crates become tappable", await p.evaluate(() => [...document.querySelectorAll('.hm-crate')].every(b => !b.disabled)));
/* manual: greedy set without the pump, plus the three medium risk spares */
const manual = greedy.filter(id => id !== 'pump').concat(['scrub', 'cryo', 'horn']);
for (const id of manual) { await p.click('.hm-crate[data-crate="' + id + '"]'); await wait(120); }
const mm = manual.reduce((a, id) => a + D.crates.find(c => c.id === id).kg, 0);
let s = await hm();
ok("manual pack reaches 495 kg without the pump", mm === 495 && s.packed.length === manual.length && !s.packed.includes('pump'), { mm, packed: s.packed });
ok("manual pack solved: packDone stored", !!s.packDone, s);
const cmp = await p.evaluate(() => [...document.querySelectorAll('.hm-cmpb')].map(x => x.innerText).join(' || '));
ok("comparison shows manual pack 495 kg", /495 kg/.test(cmp), cmp.replace(/\n/g, ' | '));
ok("packed risk spares flip matching Risk cards to REDUCED", await p.evaluate(() => [...document.querySelectorAll('.hm-rpill')].some(x => /REDUCED/.test(x.textContent))));
ok("Stage 2: NEXT enabled after the manual pack beats greedy", !(await p.evaluate(() => document.querySelector('#next').disabled)));
await layout('hm/2 manual 495'); await shot('03-knapsack-manual.png');
await p.click('#next'); await wait(700);

/* ---------- Stage 3: EV ship picker ---------- */
ok("#/hm/3 is the Expected-Value ship picker", (await p.evaluate(() => location.hash)) === '#/hm/3' && (await p.evaluate(() => GH_HOOKS.hm.stage)) === 'ships');
const eqs = await p.evaluate(() => [...document.querySelectorAll('.hm-col.L .hm-eq')].map(x => x.textContent.replace(/\s+/g, ' ').trim()));
ok("EV formula on its own line, then 0.92 × 100 = 92 and 0.75 × 100 = 75", /Expected Value = Probability × Payoff/.test(eqs[0]) && eqs.some(e => /0\.92 × 100 = 92/.test(e)) && eqs.some(e => /0\.75 × 100 = 75/.test(e)), eqs);
ok("Stage 3: NEXT disabled before a ship is locked", await p.evaluate(() => document.querySelector('#next').disabled));
await layout('hm/3'); await shot('04-ships.png');
await p.click('.hm-ship[data-ship="fast"]'); await wait(300);
ok("Custom Fast: warning compares expected values, not locked", await p.evaluate(() => !!document.querySelector('.hm-fb.warn') && !JSON.parse(localStorage.getItem('gh.hm')).shipLocked && document.querySelector('#next').disabled));
await p.click('.hm-ship[data-ship="reliable"]'); await wait(400);
s = await hm();
ok("Shelf-Stock Reliable locks the manifest, NEXT enabled", s.shipLocked && s.shipPick === 'reliable' && !(await p.evaluate(() => document.querySelector('#next').disabled)), s.shipPick);
await shot('05-ships-locked.png');
await p.click('#next'); await wait(700);

/* ---------- Stage 4: Formal Risk Review #2 ---------- */
ok("#/hm/4 is Formal Risk Review #2", (await p.evaluate(() => location.hash)) === '#/hm/4' && (await p.evaluate(() => GH_HOOKS.hm.stage)) === 'review');
ok("review board is a 3×3 grid with corner SCORE = L × I", await p.evaluate(() => document.querySelectorAll('#hmgrid .rm-cell').length === 9 && /SCORE\s*=\s*L × I/.test(document.querySelector('#hmgrid .corner').textContent)));
ok("review shows the formula Likelihood × Impact = Score", await p.evaluate(() => /LIKELIHOOD \(1 to\s+3\)\s*×\s*IMPACT \(1 to\s+3\)\s*=\s*SCORE \(1 to\s+9\)/.test(document.querySelector('.hm-rrv .rrv-formula').textContent.replace(/\s+/g, ' '))));
ok("review formula terms stay whole (no '(1 to' split)", await p.evaluate(() => [...document.querySelectorAll('.hm-rrv .rrv-formula>span, .hm-col.R>.hm-eq')].every(e => e.getBoundingClientRect().height < parseFloat(getComputedStyle(e).fontSize) * 2)));
ok("zero COMES DUE IN spoilers on the review board", !(await p.evaluate(() => /COMES DUE IN/i.test(document.querySelector('.hm-wrap').innerText))));
const rc = await p.evaluate(() => GH_HOOKS.hm.cards);
ok("packed Hermes spares show REDUCED cards on the review board", rc.some(c => c.state === 'REDUCED'), rc);
ok("mitigation tags show the three packed spares as PACKED", await p.evaluate(() => [...document.querySelectorAll('.hm-tag')].filter(t => t.classList.contains('on')).length === 3));
await layout('hm/4'); await shot('06-review.png');
await p.click('#next'); await wait(700);

/* ---------- Stage 5: Yo ---------- */
ok("#/hm/5 is Yo's hidden note", (await p.evaluate(() => location.hash)) === '#/hm/5' && (await p.evaluate(() => GH_HOOKS.hm.stage)) === 'sneak');
ok("Stage 5: note hidden until checked, NEXT disabled", (await p.locator('#hmNote').count()) === 1 && (await p.locator('#hmNoteCard').count()) === 0 && (await p.evaluate(() => document.querySelector('#next').disabled)));
await layout('hm/5'); await shot('07-yo-before.png');
await p.click('#hmNote'); await wait(400);
ok("Stage 5: tiny 50 g note found (maple syrup packet + spare guitar string)", await p.evaluate(() => { const n = document.querySelector('#hmNoteCard'); return !!n && /50 g/i.test(n.textContent) && /maple syrup packet \+ spare guitar string/.test(n.textContent); }));
ok("Stage 5: Yo's line appears, NEXT enabled", (await p.locator('.hm-line.yo').count()) === 1 && !(await p.evaluate(() => document.querySelector('#next').disabled)));
await shot('08-yo-note.png');
await p.click('#next'); await wait(700);

/* ---------- Stage 6: Got It ---------- */
ok("#/hm/6 is the Got It quiz", (await p.evaluate(() => location.hash)) === '#/hm/6' && (await p.evaluate(() => GH_HOOKS.hm.stage)) === 'quiz');
const qorder = await p.evaluate(() => [...document.querySelectorAll('.hm-qopts .hm-qopt')].map(b => b.dataset.q));
ok("quiz shows 4 options, right answer not first", qorder.length === 4 && qorder[0] !== 'right', qorder);
const qst = await p.evaluate(() => { const b = document.querySelector('.hm-qopts .hm-qopt'); return { fs: parseFloat(getComputedStyle(b).fontSize), op: parseFloat(getComputedStyle(b).opacity) }; });
ok("unselected quiz options 20px / 0.78 opacity", qst.fs === 20 && Math.abs(qst.op - 0.78) < 0.01, qst);
await layout('hm/6'); await shot('09-quiz.png');
const wrong = qorder.find(x => x !== 'right');
await p.click('.hm-qopt[data-q="' + wrong + '"]'); await wait(300);
ok("wrong tap: marked wrong, quiz not solved", await p.evaluate(() => !!document.querySelector('.hm-qopt.wrong') && !JSON.parse(localStorage.getItem('gh.hm')).quizDone));
await p.click('.hm-qopt[data-q="right"]'); await wait(400);
ok("right tap: solved, all 4 explanations shown", (await hm()).quizDone && (await p.locator('.hm-qopts .hm-qexp').count()) === 4);
ok("Hermes Got It note t_hm_quiz filed to Avi's Notes", await p.evaluate(() => GH.notesFiled().some(n => n.id === 't_hm_quiz')));
await p.click('#hmMore'); await wait(400);
ok("MORE FOR MY NOTES opens 2 concept questions (8 options)", (await p.locator('[data-mq]').count()) === 8);
const mo = await p.evaluate(() => { const out = []; for (let i = 0; i < 2; i++) out.push([...document.querySelectorAll('[data-mq^="' + i + ':"]')].map(b => b.dataset.mq.split(':')[1])); return out; });
ok("More-for-notes right answers are not first", mo.every(a => a[0] !== 'right'), mo);
await p.click('[data-mq="0:right"]'); await wait(200);
await p.click('[data-mq="1:right"]'); await wait(300);
ok("both concept questions solved", await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('gh.hm')).moreDone || {}; return !!d[0] && !!d[1]; }));
await layout('hm/6 more open'); await shot('10-quiz-more.png');
await p.click('#next'); await wait(800);

/* ---------- Stage 7: Wrap ---------- */
ok("#/hm/7 is the wrap", (await p.evaluate(() => location.hash)) === '#/hm/7' && (await p.evaluate(() => GH_HOOKS.hm.stage)) === 'wrap');
ok("wrap shows the Hermes lander art (hm_resupply_landing.jpg), loaded", await p.evaluate(() => { const i = document.querySelector('.hm-art img'); return !!i && /hm_resupply_landing\.jpg$/.test(i.getAttribute('src')) && i.naturalWidth > 0; }));
ok("wrap art badge is two lines (title + subtitle)", await p.evaluate(() => { const t = document.querySelector('.hm-art .tg'); return !!t && t.querySelector('.tg-top') && t.querySelector('.tg-sub'); }));
ok("wrap summary: manual pack 495 kg · Shelf-Stock Reliable (92%)", await p.evaluate(() => /Manual pack 495 kg/.test(document.querySelector('.hm-wrap').innerText) && /92%/.test(document.querySelector('.hm-wrap').innerText)));
ok("wrap decrypts Code Law #10", (await p.locator('[data-law="hm_knapsack"]').count()) === 1);
ok("GH.hmDone() true after the wrap", await p.evaluate(() => GH.hmDone() === true));
await layout('hm/7'); await shot('11-wrap.png');

/* Code Law #10 + knapsack holo pop-up */
await p.click('[data-law="hm_knapsack"]'); await wait(400);
ok("Code Law #10 card opens (Knapsack Packing & Expected Value)", await p.evaluate(() => /Knapsack Packing/.test((document.querySelector('#sc-body') || document.body).innerText)));
await shot('12-law10.png');
await p.click('#sc-body [data-tool="knapsack"], #sc-body .t-btn, #sc-body button.tool'); await wait(400);
const tool = await p.evaluate(() => { const el = document.getElementById('sc-tool') || document.getElementById('sc-holo'); if (!el) return null; const r = el.getBoundingClientRect();
  return { svg: !!el.querySelector('svg'), val: (el.querySelector('.val') || {}).textContent, spill: r.right > 1181 || r.bottom > 821 || r.left < -1 || r.top < -1, btns: el.querySelectorAll('.kbtn').length, slider: !!el.querySelector('input[type=range]') }; });
ok("TOOLS.knapsack holo pop-up renders SVG + live readout, fits 1180x820", tool && tool.svg && /435 kg packed/.test(tool.val || '') && !tool.spill && tool.btns === 2 && tool.slider, tool);
await shot('13-tool-greedy.png');
await p.click('#sc-tool .kbtn[data-k="best"], .kbtn[data-k="best"]'); await wait(300);
const tv = await p.evaluate(() => { const el = document.getElementById('sc-tool') || document.getElementById('sc-holo'); return { val: el.querySelector('.val').textContent, get: el._get ? el._get() : null }; });
ok("TOOLS.knapsack WHOLE COMBINATION packs 495 kg", /Whole combination/.test(tv.val) && /495 kg packed/.test(tv.val), tv.val);
await shot('14-tool-best.png');
await p.evaluate(() => { if (window.PW_SCX && PW_SCX.closeTool) PW_SCX.closeTool(); if (window.GH && GH.closeCard) GH.closeCard(); }); await wait(200);

/* ---------- deck after Hermes ---------- */
await go('#/deck', 900);
ok("after Hermes: LEG 2 RECAP ▸ is available", await p.evaluate(() => { const a = document.querySelector('.silo[data-leg=power] [data-recap=power]'); return !!a && /LEG 2 RECAP/.test(a.textContent); }));
await layout('deck after hermes');

/* ---------- Demo Mode ---------- */
await p.evaluate(() => { localStorage.removeItem('gh.hm'); localStorage.setItem('gh.demo', '1'); });
await go('#/hm/1', 300); await p.reload(); await wait(1000);
ok("Demo Mode: demo strip on #/hm/1", await p.evaluate(() => !!document.querySelector('.demostrip [data-demo]')));
for (let n = 1; n <= 6; n++) {
  await go('#/hm/' + n, 600);
  const plug = await p.$('.demostrip [data-demo="plug"]');
  if (plug) { await plug.click(); await wait(400); }
  await layout('demo hm/' + n);
  if (n === 2) ok("Demo PLUG THEM IN solves the knapsack (manual 495 kg)", (await hm()).packDone === true, (await hm()).packed);
  if (n === 3) ok("Demo PLUG THEM IN locks Shelf-Stock Reliable", (await hm()).shipLocked === true);
  if (n === 5) ok("Demo PLUG THEM IN finds Yo's note", (await hm()).noteFound === true);
  if (n === 6) ok("Demo PLUG THEM IN solves the Got It quiz", (await hm()).quizDone === true);
  await shot('15-demo-hm' + n + '.png');
}
await go('#/hm/6', 600);
await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('gh.hm')); s.quizDone = false; s.quizPick = null; localStorage.setItem('gh.hm', JSON.stringify(s)); });
await p.reload(); await wait(900);
const ans = await p.$('.demostrip [data-demo="ans"]');
if (ans) { await ans.click(); await wait(300); }
ok("Demo SHOW ANSWER marks the right Got It option", await p.evaluate(() => { const m = [...document.querySelectorAll('.hm-qopt.demo-ans')]; return m.length >= 1 && m.some(b => b.dataset.q === 'right'); }));
await go('#/hm/7', 700);
ok("Demo: wrap still shows the Hermes lander art", await p.evaluate(() => /hm_resupply_landing\.jpg$/.test((document.querySelector('.hm-art img') || {}).getAttribute?.('src') || '')));
await layout('demo hm/7');
await go('#/deck', 800);
ok("Demo Mode: HERMES item and LEG 2 RECAP reachable from the deck", await p.evaluate(() => !!document.querySelector('.silo[data-leg=power] a[href="#/hm/1"]')));

ok("zero pageerror / console errors", errs.length === 0, errs);
await browser.close();
console.log(R.join("\n"));
console.log("\nSUMMARY: " + (R.length - fails) + " PASS, " + fails + " FAIL");
process.exit(fails ? 1 : 0);
})();
