/* M17 test: Get Home Build 3 — Keep the Lights On (BUILD 0.10.0 · v10.0) */
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const { chromium } = await import('playwright-core');
  const ROOT = path.resolve(__dirname, '..');
  const URL0 = 'file://' + ROOT + '/index.html';
  const OUT = '/workspace/get-home/v08-verify/';
  fs.mkdirSync(OUT, { recursive: true });

  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--allow-file-access-from-files']
  });
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, hasTouch: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });

  const R = [];
  let fails = 0;
  const ok = (name, cond, info) => {
    R.push((cond ? 'PASS ' : 'FAIL ') + name + (info !== undefined ? '  ' + (typeof info === 'string' ? info : JSON.stringify(info)) : ''));
    if (!cond) fails++;
  };
  const wait = ms => p.waitForTimeout(ms);
  async function go(h, ms = 350) {
    await p.evaluate(h => { if (location.hash === h) GH.route(); else location.hash = h; }, h);
    await wait(ms);
  }
  async function noScroll(tag) {
    const r = await p.evaluate(() => {
      const out = { doc: [document.documentElement.scrollWidth, document.documentElement.scrollHeight], spill: [] };
      document.querySelectorAll('#stage *').forEach(e => {
        const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 || e.closest('.katex,svg,.scrollp,.b3-scroll,.b3-opts')) return;
        const b = e.getBoundingClientRect();
        if (!b.width && !b.height) return;
        if (b.bottom > 822 || b.right > 1182 || b.top < -2 || b.left < -2) {
          out.spill.push((e.id || e.className || e.tagName) + ':' + Math.round(b.bottom) + '/' + Math.round(b.right));
        }
      });
      return { ok: out.doc[0] <= 1180 && out.doc[1] <= 820 && !out.spill.length, doc: out.doc, spill: out.spill.slice(0, 5) };
    });
    ok(tag + ' no scroll/clip at 1180x820', r.ok, r.ok ? undefined : r);
  }

  await p.goto(URL0, { waitUntil: 'load' });
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('gh.demo', '1'); });
  await go('#/deck', 450);

  /* 1. Version & Main Deck Leg 2 Silo */
  const ver = await p.evaluate(() => GH.VERSION);
  ok('version is BUILD 0.15.0 · v15.0', ver === 'BUILD 0.15.0 · v15.0', ver);
  const b3Link = await p.evaluate(() => {
    const a = document.querySelector('[data-leg="power"] a[data-item="b3"]');
    return a ? a.getAttribute('href') : null;
  });
  ok('Main Deck Leg 2 silo links Build 3 to #/b3/1', b3Link === '#/b3/1', b3Link);
  await noScroll('Main Deck');

  /* 2. Stage 1: Dust Storm + Dad Memory (no white lamp!) + M11 Picker */
  await go('#/b3/1', 450);
  await noScroll('b3/1 storm');
  const s1 = await p.evaluate(() => {
    const txt = document.getElementById('stage').innerText;
    const msgLit = !!document.querySelector('.lamp-msg.on, .lamp.msg.on');
    const picks = [...document.querySelectorAll('[data-pid]')].map(b => b.dataset.pid);
    const tgTop = document.querySelector('.b3-art .tg-top')?.textContent || '';
    const tgSub = document.querySelector('.b3-art .tg-sub')?.textContent || '';
    return {
      hasDad: /three-foot world/i.test(txt),
      msgLit,
      picks,
      rightIdx: picks.indexOf('relays_cable'),
      noYohan: !/\bYohan\b/i.test(txt),
      noBanned: !/\b(lesson|lecture|module|class|homework)\b/i.test(txt),
      twoLineTag: !!tgTop && !!tgSub
    };
  });
  ok('b3/1 Dad Memory present & no white Message lamp', s1.hasDad && !s1.msgLit, s1);
  ok('b3/1 M11 picker right answer scrambled (not index 0)', s1.rightIdx > 0, s1.picks);
  ok('b3/1 two-line split art tag', s1.twoLineTag);
  ok('b3/1 zero Yohan / zero banned words', s1.noYohan && s1.noBanned);

  // Test Demo Mode SHOW ANSWER on Stage 1
  await p.click('[data-demo="ans"]');
  const ansMarked = await p.evaluate(() => !!document.querySelector('[data-pid="relays_cable"].demo-ans'));
  ok('b3/1 Demo SHOW ANSWER highlights relays_cable', ansMarked);
  const partsBefore = await p.evaluate(() => GH.state().mat);
  await p.click('[data-pid="relays_cable"]');
  await wait(200);
  const partsAfter = await p.evaluate(() => GH.state().mat);
  ok('b3/1 picking bus hardware deducts 3 parts and enables NEXT', partsAfter === partsBefore - 3 && !(await p.isDisabled('#next')), { partsBefore, partsAfter });
  await p.screenshot({ path: OUT + 'b3_s1_storm.png' });

  /* 3. Stage 2: Toy 3A · String Builder */
  await go('#/b3/2', 400);
  await noScroll('b3/2 toy3a');
  const lossPar = await p.evaluate(() => parseInt(document.querySelectorAll('.b3-m b')[4].textContent, 10));
  await p.click('[data-topo="series"]');
  await wait(200);
  const lossSer = await p.evaluate(() => parseInt(document.querySelectorAll('.b3-m b')[4].textContent, 10));
  ok('b3/2 Toy 3A Series slashes I²R cable heat vs Parallel', lossSer < lossPar / 10, { lossPar, lossSer });
  ok('b3/2 Toy 3A unlocks NEXT after comparing Parallel & Series', !(await p.isDisabled('#next')));
  await p.screenshot({ path: OUT + 'b3_s2_toy3a.png' });

  /* 4. Stage 3: Toy 3B · State Machine & 10-Sol Storm + Musk Step 2 Delete */
  await go('#/b3/3', 400);
  await noScroll('b3/3 toy3b');
  const partsPreDel = await p.evaluate(() => GH.state().mat);
  await p.click('#b3delbtn');
  await wait(200);
  const partsPostDel = await p.evaluate(() => GH.state().mat);
  ok('b3/3 Musk Step 2 Delete dead mast recovers +1 relay part', partsPostDel === partsPreDel + 1, { partsPreDel, partsPostDel });
  await p.click('[data-demo="plug"]');
  await wait(650);
  const s3Status = await p.evaluate(() => document.getElementById('b3simstat').textContent);
  ok('b3/3 Run 10-Sol Storm achieves STATUS GREEN 34% battery floor', /STATUS GREEN.*BATTERY FLOOR 34 PERCENT/i.test(s3Status), s3Status);
  ok('b3/3 unlocks NEXT', !(await p.isDisabled('#next')));
  await p.screenshot({ path: OUT + 'b3_s3_toy3b.png' });

  /* 5. Stage 4: Conditional B1 B Callback (with B1 B active) + Yo Breaker Beat */
  await p.evaluate(() => {
    localStorage.setItem('gh.hab', JSON.stringify({ b1: { design: 'B' } }));
  });
  await go('#/b3/4', 400);
  await noScroll('b3/4 yo_qa');
  const hasB1B = await p.evaluate(() => !!document.getElementById('b3braceP'));
  ok('b3/4 conditional Build 1 B storm-shelter callback appears', hasB1B);
  await p.click('#b3braceP');
  await wait(250);
  const b1bPop = await p.evaluate(() => {
    const dlg = document.getElementById('gh-dlg');
    return dlg ? dlg.innerText : '';
  });
  ok('b3/4 bracing B1 B opens Risk Card popup (REDUCED)', /RISK CARD/i.test(b1bPop) && /REDUCED/i.test(b1bPop));
  await p.evaluate(() => GH.closeDialog && GH.closeDialog());
  await wait(150);
  await p.click('#b3trip');
  await wait(300);
  const s4Txt = await p.evaluate(() => document.getElementById('stage').innerText);
  ok('b3/4 Yo breaker beat shows 18 A > 15 A and uses Yo (never Yohan)', /18 A > 15 A/i.test(s4Txt) && /\bYO\b/.test(s4Txt) && !/\bYohan\b/i.test(s4Txt));
  ok('b3/4 unlocks NEXT', !(await p.isDisabled('#next')));
  await p.screenshot({ path: OUT + 'b3_s4_yo_breaker.png' });

  /* 6. Stage 5: Long-Term Power Plan Trade-Off + Post-Commit Risk Card + Mom Sunscreen */
  await go('#/b3/5', 400);
  await noScroll('b3/5 trade');
  await p.click('[data-tk="A"]');
  await p.click('#b3cm');
  await wait(250);
  const rkA = await p.evaluate(() => {
    const dlg = document.getElementById('gh-dlg');
    return dlg ? dlg.innerText : '';
  });
  ok('b3/5 Option A pops RISK CARD (OPEN) with zero COMES DUE IN spoiler',
    /RISK CARD/i.test(rkA) && /OPEN/i.test(rkA) && /Dust-dependent power/i.test(rkA) && !/COMES DUE IN/i.test(rkA),
    rkA.slice(0, 140));
  await p.evaluate(() => GH.closeDialog && GH.closeDialog());
  await wait(150);
  const momTxt = await p.evaluate(() => document.getElementById('b3momSlot').innerText);
  ok('b3/5 Mom sunscreen recorded message appears after commit', /sunscreen/i.test(momTxt) && /SPF fifty/i.test(momTxt));
  await p.screenshot({ path: OUT + 'b3_s5_trade.png' });

  /* 7. Stage 6: Got It Quiz (scrambled, all 4 explanations shown) + More for My Notes */
  await go('#/b3/6', 400);
  await noScroll('b3/6 quiz');
  const qInfo = await p.evaluate(() => {
    const bs = [...document.querySelectorAll('.b3-qopt')];
    const cs = getComputedStyle(bs[0]);
    return {
      keys: bs.map(b => b.dataset.qk),
      rightIdx: bs.findIndex(b => b.dataset.qk === 'right'),
      unselectedOpacity: parseFloat(cs.opacity),
      fontSize: parseFloat(cs.fontSize)
    };
  });
  ok('b3/6 Got It answer scrambled (not index 0)', qInfo.rightIdx > 0, qInfo.keys);
  ok('b3/6 unselected quiz option is 0.78 opacity / 20px', Math.abs(qInfo.unselectedOpacity - 0.78) < 0.03 && Math.abs(qInfo.fontSize - 20) < 1, qInfo);
  await p.click('.b3-qopt[data-qk="right"]');
  await wait(200);
  const whyCount = await p.evaluate(() => document.querySelectorAll('.b3-qwhy').length);
  ok('b3/6 first-try right pick displays ALL 4 explanations', whyCount === 4, whyCount);

  await p.click('#b3more');
  await wait(250);
  const mnInfo = await p.evaluate(() => {
    const qs = [...document.querySelectorAll('#b3mnwrap > div > div')];
    return qs.map(q => [...q.querySelectorAll('[data-mk]')].map(b => b.dataset.mk).indexOf('right'));
  });
  ok('b3/6 More for My Notes has 2 scrambled concept questions (neither index 0)', mnInfo.length === 2 && mnInfo.every(i => i > 0), mnInfo);
  await p.evaluate(() => GH.closeDialog && GH.closeDialog());
  await wait(150);
  await p.screenshot({ path: OUT + 'b3_s6_quiz.png' });

  /* 8. Stage 7: Wrap + Code Laws #5 & #6 + Main Deck DONE badge */
  await go('#/b3/7', 400);
  await noScroll('b3/7 wrap');
  const b3Done = await p.evaluate(() => PW_STORE.isDone(3));
  ok('b3/7 PW_STORE.isDone(3) is true', b3Done);
  const lawsCount = await p.evaluate(() => document.querySelectorAll('.b3-law').length);
  ok('b3/7 displays decrypted Build 3 laws (Ohm I²R, FSM, Sun Angle)', lawsCount === 3, lawsCount);
  await go('#/deck', 400);
  const deckDone = await p.evaluate(() => !!document.querySelector('[data-leg="power"] a[data-item="b3"].done .si-done'));
  ok('Main Deck Leg 2 Build 3 shows DONE checkmark after completion', deckDone);

  /* 9. Audio & SFX assets check */
  const voiceIds = Object.keys(await p.evaluate(() => window.GH_B3.voices));
  const missingAudio = [];
  for (const id of voiceIds) {
    const fp = path.join(ROOT, 'assets/audio/voice', id + '.mp3');
    if (!fs.existsSync(fp) || fs.statSync(fp).size < 500) missingAudio.push('voice/' + id);
  }
  for (const s of ['wind', 'sag', 'breaker', 'alarm', 'ok']) {
    const fp = path.join(ROOT, 'assets/audio/sfx', s + '.mp3');
    if (!fs.existsSync(fp) || fs.statSync(fp).size < 500) missingAudio.push('sfx/' + s);
  }
  ok('All 17 Build 3 voice MP3s + 5 SFX files present', missingAudio.length === 0, missingAudio);
  ok('zero console/page errors', errs.length === 0, errs);

  await browser.close();
  console.log(R.join('\n'));
  console.log('\nSUMMARY:', R.length - fails, 'PASS,', fails, 'FAIL');
  process.exit(fails ? 1 : 0);
})();
