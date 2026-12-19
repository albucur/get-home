/* M18 test: Get Home Build 4 — Don't Freeze (BUILD 0.10.0 · v10.0)
   Covers all 6 stages (#/b4/1..6), every control/readout of the Heat Leak & Lying Thermostat Simulator,
   Yo's gel-pack QA beat + Dad Memory (no white Message lamp), Build 3 RTG bonus, Risk Card popup (zero spoiler),
   scrambled Got It + More for my notes, Code Law #7 + KAY holo pop-up (heat3), Main Deck progression,
   TTS/SFX asset presence, banned words, and zero scroll/clip at 1180x820. */
const { chromium } = require("playwright-core");
const fs = require("node:fs");
const path = require("node:path");

const here = __dirname;
const ROOT = path.resolve(here, '..');
const URL0 = 'file://' + ROOT + '/index.html';
const SHOTS = process.argv.includes('--shots');
const OUT = ROOT + '/shots/m18/';
if (SHOTS) fs.mkdirSync(OUT, { recursive: true });

(async () => {
const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--allow-file-access-from-files']
});
const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });

const R = [];
let fails = 0;
const ok = (name, cond, info) => {
  R.push((cond ? 'PASS ' : 'FAIL ') + name + (info !== undefined ? '  ' + (typeof info === 'string' ? info : JSON.stringify(info)) : ''));
  if (!cond) fails++;
};
const wait = ms => p.waitForTimeout(ms);
const go = async (h, ms = 400) => { await p.evaluate(h => { location.hash = h; }, h); await wait(ms); };
const shot = async n => { if (SHOTS) await p.screenshot({ path: OUT + n }); };

const allVisibleText = [];
async function noScroll(tag) {
  const r = await p.evaluate(() => {
    const out = { sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, spill: [], clip: [] };
    const vis = e => { const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0; };
    const root = document.getElementById('stage');
    if (root) {
      root.querySelectorAll('*').forEach(e => {
        if (!vis(e) || e.closest('.katex,svg,.jxgbox')) return;
        const cs = getComputedStyle(e), rect = e.getBoundingClientRect();
        if (!rect.width && !rect.height) return;
        if (!e.closest('.scrollp') && (rect.bottom > 822 || rect.right > 1182 || rect.top < -2 || rect.left < -2)) {
          out.spill.push((e.id || e.className || e.tagName) + ':' + Math.round(rect.bottom));
        }
        if (cs.overflowY === 'hidden' && e.scrollHeight > e.clientHeight + 4 && e.children.length && !/art|stage|scr|b4-viz|b4-art/.test(e.className + ' ' + e.id)) {
          out.clip.push((e.id || e.className) + ':' + (e.scrollHeight - e.clientHeight));
        }
      });
    }
    return { sw: out.sw, sh: out.sh, spill: out.spill.slice(0, 4), clip: out.clip.slice(0, 4), txt: document.getElementById('stage')?.innerText || '' };
  });
  allVisibleText.push([tag, r.txt]);
  ok(tag + ': no scroll & fits 1180x820', r.sw <= 1180 && r.sh <= 820 && !r.spill.length, r.spill.length ? r.spill : undefined);
  ok(tag + ': no clipped containers', !r.clip.length, r.clip.length ? r.clip : undefined);
}

try {
  await p.goto(URL0, { waitUntil: 'load' });
  await wait(350);

  /* 0. Version badge */
  const ver = await p.evaluate(() => (document.querySelector('.ver') || {}).textContent?.trim() || '');
  ok('version is BUILD 0.10.8 · v10.8', ver === 'BUILD 0.10.8 · v10.8', ver);

  /* 1. Main Deck unlocks Build 4 when Build 3 is done (and in Demo Mode) */
  await p.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('gh.b3', JSON.stringify({ done: true, tradePick: 'B' }));
    localStorage.setItem('gh.demo', '1');
  });
  await go('#/deck', 350);
  const hasB4Link = await p.evaluate(() => !!document.querySelector('a[href="#/b4/1"][data-item="b4"]'));
  ok('Main Deck Leg 2 unlocks Build 4 link (#/b4/1)', hasB4Link);

  /* 2. Stage 1: Crisis + Scrambled M11 Picker + Demo Mode SHOW ANSWER */
  await go('#/b4/1', 400);
  await noScroll('b4/1 crisis');
  const pickerOrder = await p.evaluate(() => [...document.querySelectorAll('.b4-pt')].map(b => b.dataset.pid));
  ok('b4/1 picker is scrambled (mylar_probe NOT first)', pickerOrder.length === 4 && pickerOrder[0] !== 'mylar_probe' && pickerOrder.includes('mylar_probe'), pickerOrder);
  await p.click('[data-demo="ans"]');
  await wait(120);
  const ansMarked = await p.evaluate(() => !!document.querySelector('[data-pid="mylar_probe"].demo-ans'));
  ok('b4/1 Demo SHOW ANSWER highlights mylar_probe', ansMarked);
  await p.click('[data-pid="mylar_probe"]');
  await wait(200);
  ok('b4/1 picking mylar_probe unlocks NEXT', !(await p.isDisabled('#next')));
  await shot('b4_s1_crisis.png');

  /* 3. Stage 2: Heat Leak & Lying Thermostat Simulator (ALL 7 controls + ALL 5 readouts + RTG bonus) */
  await go('#/b4/2', 450);
  await noScroll('b4/2 sim');
  const simInit = await p.evaluate(() => {
    const txt = document.getElementById('stage').innerText;
    return {
      hasIns: !!document.getElementById('b4ins'),
      hasFin: document.querySelectorAll('[data-fin]').length === 3,
      hasFlap: !!document.getElementById('b4flap'),
      hasStore: !!document.getElementById('b4store'),
      hasPin: !!document.getElementById('b4pin'),
      hasDual: !!document.getElementById('b4dual'),
      hasHeat: !!document.getElementById('b4heat'),
      hasTcam: !!document.getElementById('b4tcam'),
      hasRTG: /RTG.*20%/i.test(txt),
      hasArrows: /Conduction:/.test(txt) && /Convection:/.test(txt) && /Radiation:/.test(txt),
      has100: /100%/.test(txt),
      hasFormula: /Q_cond ~/.test(txt) && /Q_rad ~/.test(txt)
    };
  });
  ok('b4/2 simulator has all 7 controls + thermal cam + 3 arrows + formula + RTG bonus', Object.values(simInit).every(Boolean), simInit);

  /* Test Heater OFF buys-time experiment + Thermal Camera overlay + Dual-probe mismatch */
  await p.click('#b4tcam');
  await wait(120);
  const tcamOn = await p.evaluate(() => /IR CAM/i.test(document.getElementById('b4viz').innerHTML));
  ok('b4/2 thermal camera false-color overlay toggles ON', tcamOn);
  await p.click('#b4heat');
  await wait(120);
  const offMsg = await p.evaluate(() => /INSULATION BUYS TIME/i.test(document.getElementById('b4sfb').innerText));
  ok('b4/2 Heater OFF shows "insulation buys time" feedback', offMsg);
  await p.click('#b4heat'); /* back to AUTO */
  await p.click('#b4dual'); /* dual-probe mismatch while probe still on rib */
  await wait(120);
  const mismatchMsg = await p.evaluate(() => /MISMATCH FLAGGED/i.test(document.getElementById('b4sfb').innerText));
  ok('b4/2 Dual-Probe flags mismatch when probe is on cold rib', mismatchMsg);

  /* Now damp all 3 paths + move probe to cabin center */
  await p.evaluate(() => {
    const ins = document.getElementById('b4ins'); ins.value = '14'; ins.dispatchEvent(new Event('input'));
    const flap = document.getElementById('b4flap'); flap.value = '10'; flap.dispatchEvent(new Event('input'));
  });
  await p.click('[data-fin="mylar"]');
  await p.click('#b4store');
  await p.click('[data-probe="center"]');
  await wait(250);
  const simGreen = await p.evaluate(() => ({
    green: /STATUS GREEN/i.test(document.getElementById('b4sfb').innerText),
    nextEnabled: !document.getElementById('next').disabled
  }));
  ok('b4/2 damping all 3 paths + moving probe turns STATUS GREEN and unlocks NEXT', simGreen.green && simGreen.nextEnabled, simGreen);
  await shot('b4_s2_sim.png');

  /* 4. Stage 3: Yo's "Sauna Mode" QA Test + Dad Memory (no white Message lamp) */
  await go('#/b4/3', 400);
  await noScroll('b4/3 yo_qa');
  await p.click('#b4yoGo');
  await wait(250);
  const yoState = await p.evaluate(() => {
    const txt = document.getElementById('stage').innerText;
    const msgLamp = document.querySelector('.lamp.msg.on, [data-lamp="msg"].on');
    return {
      hasYo: /\bYO\b/.test(txt),
      noYohan: !/\bYohan\b/i.test(txt),
      hasDrop: /21 °C → 4 °C/.test(txt),
      hasDad: /Two is one and one is none/i.test(txt),
      noWhiteLamp: !msgLamp
    };
  });
  ok('b4/3 Yo gel-pack beat uses Yo (never Yohan), shows 21->4 C, Dad Memory without white lamp', Object.values(yoState).every(Boolean), yoState);
  await p.click('#b4yoDual');
  await wait(200);
  ok('b4/3 enabling Dual-Probe sanity check unlocks NEXT', !(await p.isDisabled('#next')));
  await shot('b4_s3_yo_qa.png');

  /* 5. Stage 4: Trade-Off + Single Probe Risk Card Popup (OPEN, zero spoiler) */
  await go('#/b4/4', 400);
  await noScroll('b4/4 trade');
  const tradeRTG = await p.evaluate(() => /RTG.*20%/i.test(document.getElementById('stage').innerText));
  ok('b4/4 shows Build 3 RTG waste-heat bonus line', tradeRTG);
  await p.click('[data-tk="single"]');
  await p.click('#b4cm');
  await wait(250);
  const rkPop = await p.evaluate(() => (document.getElementById('gh-dlg') || {}).innerText || '');
  ok('b4/4 Single Probe pops RISK CARD (OPEN, Single thermal sensor, zero COMES DUE IN spoiler)',
    /RISK CARD/i.test(rkPop) && /OPEN/i.test(rkPop) && /Single thermal sensor/i.test(rkPop) && !/COMES DUE IN/i.test(rkPop),
    rkPop.slice(0, 140));
  await p.evaluate(() => GH.closeDialog && GH.closeDialog());
  await wait(120);
  const hasViewRk = await p.evaluate(() => !!document.getElementById('b4viewRk'));
  ok('b4/4 shows VIEW RISK CARD re-open button', hasViewRk);
  ok('b4/4 unlocks NEXT after commit', !(await p.isDisabled('#next')));
  await shot('b4_s4_trade.png');

  /* 6. Stage 5: Scrambled Got It Quiz + All 4 Explanations + More for my notes */
  await go('#/b4/5', 400);
  await noScroll('b4/5 quiz');
  const qOrder = await p.evaluate(() => [...document.querySelectorAll('.b4-qopt')].map(b => b.dataset.qk));
  ok('b4/5 Got It quiz is scrambled (right NOT first)', qOrder.length === 4 && qOrder[0] !== 'right', qOrder);
  await p.click('.b4-qopt[data-qk="right"]');
  await wait(200);
  const qRevealed = await p.evaluate(() => ({
    whys: document.querySelectorAll('.b4-qopt .why').length,
    nextEnabled: !document.getElementById('next').disabled
  }));
  ok('b4/5 first-try right pick still reveals all 4 explanations & unlocks NEXT', qRevealed.whys === 4 && qRevealed.nextEnabled, qRevealed);
  await p.click('#b4more');
  await wait(200);
  const mOrder = await p.evaluate(() => [...document.querySelectorAll('#gh-dlg [data-mk]')].map(b => b.dataset.mk));
  ok('b4/5 More for my notes opens with scrambled options (right NOT first)', mOrder.length === 4 && mOrder[0] !== 'right', mOrder);
  await p.evaluate(() => GH.closeDialog && GH.closeDialog());
  await wait(120);
  await shot('b4_s5_quiz.png');

  /* 7. Stage 6: Wrap + Code Law #7 + KAY Holo Pop-up (heat3) + Main Deck Checkmark */
  await go('#/b4/6', 400);
  await noScroll('b4/6 wrap');
  const b4Done = await p.evaluate(() => GH.buildDone(4) && PW_STORE.isDone(4));
  ok('b4/6 marks Build 4 done in GH.buildDone(4) and PW_STORE', b4Done);
  await p.click('[data-law="heat_paths"]');
  await wait(250);
  const lawOpen = await p.evaluate(() => /Three Heat Paths/i.test((document.getElementById('sc-body') || {}).innerText || ''));
  ok('b4/6 opens Code Law #7 (Three Heat Paths & Sensor Redundancy)', lawOpen);
  await p.click('#sc-body .t-btn, #sc-body [data-tool="heat3"], #sc-body button.tool');
  await wait(250);
  const holoOk = await p.evaluate(() => {
    const h = document.getElementById('sc-tool') || document.getElementById('sc-holo');
    return !!(h && /CONDUCTION|Mylar/i.test(h.innerText));
  });
  ok('b4/6 opens interactive KAY holo pop-up (heat3)', holoOk);
  await shot('b4_s6_wrap.png');

  /* 8. Main Deck shows Build 4 DONE and MED INTERLUDE COMING NEXT */
  await go('#/deck', 350);
  const deckDone = await p.evaluate(() => {
    const a = document.querySelector('a[data-item="b4"]');
    const foot = document.querySelector('[data-leg="power"] .silo-foot');
    return { done: !!(a && a.classList.contains('done')), foot: foot ? foot.innerText : '' };
  });
  ok('Main Deck marks Build 4 DONE and (v10.5, Demo Mode) shows the jumpable LEG 2 RECAP footer', deckDone.done && /LEG 2 RECAP/.test(deckDone.foot), deckDone);

  /* 9. Zero banned words across all Build 4 screens */
  const bannedRe = /\b(lesson|lecture|module|class|homework)s?\b/i;
  const badWords = allVisibleText.filter(([, t]) => bannedRe.test(t)).map(([tag]) => tag);
  ok('zero banned words across all Build 4 screens', badWords.length === 0, badWords);

  /* 10. All 16 Build 4 TTS voice MP3s + 2 new SFX exist and are > 1 KB */
  const voiceIds = [
    'b4_s1_alarm','b4_s1_avi1','b4_s1_kay1','b4_s1_avi2',
    'b4_s2_avi1','b4_s2_kay1','b4_s2_avi2','b4_s2_kay2',
    'b4_s3_yo1','b4_s3_alarm','b4_s3_avi1','b4_s3_dad','b4_s3_avi2',
    'b4_s4_kay','b4_s4_rtg','b4_s4_avi'
  ];
  const missingVoice = voiceIds.filter(id => {
    const fp = path.join(ROOT, 'assets/audio/voice', id + '.mp3');
    return !fs.existsSync(fp) || fs.statSync(fp).size < 1024;
  });
  const missingSfx = ['relay', 'frost'].filter(id => {
    const fp = path.join(ROOT, 'assets/audio/sfx', id + '.mp3');
    return !fs.existsSync(fp) || fs.statSync(fp).size < 1024;
  });
  ok('all 16 Build 4 voice MP3s + relay/frost SFX exist (>1 KB)', !missingVoice.length && !missingSfx.length, { missingVoice, missingSfx });

  ok('zero page/console errors', errs.length === 0, errs);
} finally {
  await browser.close();
}

console.log(R.join('\n'));
console.log('\nM18 BUILD 4: ' + (R.length - fails) + ' PASS, ' + fails + ' FAIL');
process.exit(fails ? 1 : 0);
})();
