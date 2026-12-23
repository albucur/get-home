/* GET HOME · Build 15: Go / No-Go (Leg 5). Route #/b15/1 .. #/b15/9. Ends at the launch; what follows is Build 16.
   Canon: Full Game Script Rev 2 (digest "BUILD 15 · Go / No-Go & LEO Arrival closing beat"), pre-launch part. Template: Build 14.
   Step 1 launch morning, pods and Yo's flight seat · 2 Flight Readiness Board + Risk Review #3 · 3 fault tree ·
   4 Avi runs the five Musk steps · 5 anomaly at T-8:00, frost plug · 6 HOLD & PURGE / LAUNCH / SCRUB, 12 min purge ·
   7 KAY "Do not write noted" + Dad on the intercom · 8 Got It + More notes · 9 launch + Code Law #29. */
(function () {
  const D = window.GH_B15;
  if (!D || !window.GH) return;
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b15';
  const TOTAL = 9;
  const V = 'assets/audio/voice/';
  const fmt = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const f1 = x => fmt(x, 1), f2 = x => fmt(x, 2), f0 = x => fmt(x, 0);

  const DEF = () => ({
    budgetsSeen: {}, budSel: null, reviewSeen: false,
    pA: 5, pB: 5, backup: true, ftTried: {},
    muskSeen: {}, muskSel: null,
    anomSeen: false, chk1: false, chk2: false, cam: false,
    call: null, purgeMin: 0, purged: false, wrongCall: false,
    gotIt: null, mn: {}, done: false
  });
  const loadSt = () => { try { const s = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); s.budgetsSeen = s.budgetsSeen || {}; s.ftTried = s.ftTried || {}; s.muskSeen = s.muskSeen || {}; s.mn = s.mn || {}; return s; } catch (e) { return DEF(); } };
  const saveSt = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio && GH.audio.sfx) GH.audio.sfx(n, o); };
  const voice = src => { if (src && GH.audio && GH.audio.voice) GH.audio.voice(V + src); };
  const sayBtn = v => v ? '<button type="button" class="b8-say b15-say" data-say="' + E(v) + '">▶ LISTEN</button>' : '';
  function wireSpeech(root) { root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => voice(b.dataset.say); }); }

  function bindScroll(el) {
    if (!el) return;
    const host = el.parentElement;
    let btn = el._b15more || (host && host.querySelector(':scope > .b15-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b15-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b15more = btn;
    const upd = () => {
      const need = el.scrollHeight - el.clientHeight > 14;
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      btn.classList.toggle('hide', !need || atEnd);
    };
    el.addEventListener('scroll', upd, { passive: true });
    requestAnimationFrame(upd); setTimeout(upd, 150);
  }
  function leftScroll(body) {
    const L = body.querySelector('.b8-grid > .b8-col');
    const chk = () => { if (!L || !L.isConnected || L.classList.contains('b15-lscroll')) return;
      if (L.scrollHeight > L.clientHeight + 2) {
        L.classList.add('b15-lscroll');
        const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'b15-more b15-lmore'; mb.textContent = '\u25bc MORE';
        mb.onclick = () => L.scrollBy({ top: 180, behavior: 'smooth' });
        L.appendChild(mb);
        const upd = () => mb.classList.toggle('hide', L.scrollTop + L.clientHeight >= L.scrollHeight - 10);
        L.addEventListener('scroll', upd, { passive: true }); requestAnimationFrame(upd); setTimeout(upd, 200);
      } };
    chk(); requestAnimationFrame(chk); [120, 400, 1000].forEach(t => setTimeout(chk, t));
    if (L) L.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', chk); });
  }
  function lineHTML(l) {
    return '<div class="b8-line b15-line ' + E(l.cls || '') + '"><div class="b15-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + U(l.text) + '</p></div>';
  }
  const artHTML = (key, top, sub) => { const a = D.art[key]; return '<div class="b8-art b10-fit b15-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>'; };

  /* keep SVG text inside the 640-wide drawing: squeeze only text that would run past the edges (never below the 16px floor) */
  function fitSvgText(svg) {
    if (!svg) return;
    svg.querySelectorAll('text').forEach(t => {
      t.removeAttribute('textLength');
      let len; try { len = t.getComputedTextLength(); } catch (e) { return; }
      const x = +t.getAttribute('x') || 0, a = t.getAttribute('text-anchor') || 'start';
      const left = a === 'middle' ? x - len / 2 : a === 'end' ? x - len : x;
      const right = left + len;
      const room = a === 'middle' ? 2 * Math.min(x - 8, 632 - x) : a === 'end' ? x - 8 : 632 - x;
      if ((left < 6 || right > 634) && len > 0 && room > 0) { t.setAttribute('textLength', Math.max(room, len * 0.8).toFixed(1)); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
    });
  }
  const fitAll = root => requestAnimationFrame(() => root.querySelectorAll('svg.b15-svg').forEach(fitSvgText));

  const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const PLANS = {
    b12: { A: 'Two-stage with stripped fairing', B: 'Single-stage stretched tank', C: 'Two-stage with heavy salvaged legs' },
    b14: { A: 'Aggressive low-drag gravity turn', B: 'Lofted high-clearance ascent', C: 'Two-burn Hohmann phasing ascent' }
  };
  function planOf(b) { const s = lsGet('gh.' + b); const k = b === 'b14' ? (localStorage.getItem('gh.b14.ascent') || (s && s.plan)) : (s && s.plan); return k && PLANS[b][k] ? k + ' · ' + PLANS[b][k] : null; }
  const svgOpen = (title) => '<svg class="b15-svg" viewBox="0 0 640 540" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + E(title) + '"><rect x="0" y="0" width="640" height="540" fill="#050f20"/>' +
    '<text x="320" y="36" text-anchor="middle" fill="#9ed8ff" font-size="19" font-weight="900" font-family="monospace">' + E(title) + '</text>';
  const T = (x, y, s, o) => { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'start') + '" fill="' + (o.c || '#e6f2ff') + '" font-size="' + (o.s || 17) + '" font-weight="' + (o.w || 800) + '" font-family="monospace">' + s + '</text>'; };

  function riskCards() {
    const risks = GH.risks ? GH.risks() : [];
    const ascent = localStorage.getItem('gh.b14.ascent') || ((lsGet('gh.b14') || {}).plan);
    const r13 = ascent === 'A';
    const cards = risks.slice();
    if (r13 && !cards.some(r => r.id === 'b14_pitch' || r.code === 'R-13')) cards.push({ id: 'b14_pitch', code: 'R-13', title: 'Tight ascent pitch margin', state: 'OPEN', detail: 'The aggressive low-drag gravity turn saves about 45 m/s, but leaves little room if the pitch goes wrong. Reviewed at Go/No-Go.' });
    return { cards, r13 };
  }
  /* ===== STEP 2 drawing: Flight Readiness Board ===== */
  function boardSvg(st) {
    const b = GH.state();
    let s = svgOpen('FLIGHT READINESS BOARD · SOL 198');
    const val = {
      sols: f0(b.time) + (Math.round(b.time) === 1 ? ' SOL USED' : ' SOLS USED'),
      parts: f0(b.mat) + ' PARTS LEFT',
      mass: planOf('b12') ? 'BUILD 12 · ' + planOf('b12').split(' · ')[0] : 'BUILD 12 PLAN',
      power: 'NOMINAL',
      fuel: planOf('b14') ? 'BUILD 14 · ' + planOf('b14').split(' · ')[0] : 'BUILD 14 PLAN',
      risk: riskCards().cards.length + (riskCards().cards.length === 1 ? ' CARD' : ' CARDS')
    };
    D.stage2.budgets.forEach((g, i) => {
      const x = 20 + (i % 3) * 202, y = 58 + Math.floor(i / 3) * 118;
      const on = st.budgetsSeen[g.id];
      s += '<g class="b15-bud" data-bud="' + g.id + '" style="cursor:pointer"><rect x="' + x + '" y="' + y + '" width="194" height="106" rx="12" fill="' + (st.budSel === g.id ? '#123a5c' : '#061224') + '" stroke="' + (on ? '#48e09b' : '#2c537a') + '" stroke-width="3"/>' +
        T(x + 97, y + 34, (on ? '✓ ' : '') + g.name, { a: 'middle', c: '#9ed8ff', s: 18, w: 900 }) +
        T(x + 97, y + 74, E(val[g.id]), { a: 'middle', c: '#ffe09c', s: 17, w: 900 }) + '</g>';
    });
    const sel = D.stage2.budgets.find(g => g.id === st.budSel);
    s += '<rect x="20" y="300" width="600" height="100" rx="12" fill="#061224" stroke="#2c537a" stroke-width="2"/>';
    if (sel) {
      let txt = sel.text;
      if (sel.build && planOf(sel.build)) txt += ' Chosen: ' + planOf(sel.build) + '.';
      s += T(36, 330, sel.name, { c: '#9ed8ff', s: 17, w: 900 });
      s += wrap(txt, 60).map((ln, i) => T(36, 358 + i * 24, E(ln), { s: 17 })).join('');
    } else s += T(320, 356, 'TAP A BUDGET TO READ IT', { a: 'middle', c: '#cfe6ff', s: 18 });
    const all = D.stage2.budgets.every(g => st.budgetsSeen[g.id]);
    s += '<rect x="20" y="414" width="600" height="108" rx="12" fill="#061224" stroke="' + (st.reviewSeen ? '#48e09b' : '#2c537a') + '" stroke-width="3"/>';
    s += T(36, 444, (st.reviewSeen ? '✓ ' : '') + 'RISK REVIEW #3', { c: '#9ed8ff', s: 18, w: 900 });
    const rk = riskCards().cards;
    const open = rk.filter(r => /OPEN|WORSE/.test(String(r.state || r.status || '').toUpperCase())).length;
    s += T(36, 476, rk.length + (rk.length === 1 ? ' RISK CARD · ' : ' RISK CARDS · ') + open + ' OPEN', { c: '#ffe09c', s: 17, w: 900 });
    s += T(36, 506, st.reviewSeen ? 'REVIEWED' : (all ? 'OPEN THE REVIEW ON THE RIGHT' : 'READ ALL SIX BUDGETS FIRST'), { c: st.reviewSeen ? '#7bffbe' : '#cfe6ff', s: 17 });
    return s + '</svg>';
  }
  function wrap(t, n) { const w = String(t).split(/\s+/); const out = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n) { out.push(cur.trim()); cur = x; } else cur += ' ' + x; }); if (cur.trim()) out.push(cur.trim()); return out.slice(0, 2); }

  /* ===== STEP 3 drawing: fault tree ===== */
  function faultSvg(st) {
    const pa = st.pA / 100, pb = st.pB / 100;
    const both = st.backup ? pa * pb : pa;
    let s = svgOpen('FAULT TREE · SEAL TEMPERATURE');
    s += '<rect x="170" y="56" width="300" height="58" rx="10" fill="#123a5c" stroke="#9ed8ff" stroke-width="2"/>' +
      T(320, 80, 'COLD SEAL MISSED', { a: 'middle', s: 17, w: 900 }) + T(320, 104, 'BY EVERY SENSOR', { a: 'middle', s: 17, w: 900 });
    s += '<line x1="320" y1="114" x2="320" y2="134" stroke="#9ed8ff" stroke-width="2"/><rect x="282" y="134" width="76" height="30" rx="6" fill="#061224" stroke="#ffe09c" stroke-width="2"/>' +
      T(320, 156, st.backup ? 'AND' : 'ONE', { a: 'middle', c: '#ffe09c', s: 17, w: 900 });
    const leaf = (x, name, p, on) => '<line x1="320" y1="164" x2="' + x + '" y2="196" stroke="#9ed8ff" stroke-width="2"/>' +
      '<rect x="' + (x - 110) + '" y="196" width="220" height="70" rx="10" fill="#061224" stroke="' + (on ? '#7fb3ff' : '#34506e') + '" stroke-width="2" opacity="' + (on ? 1 : 0.45) + '"/>' +
      T(x, 224, name, { a: 'middle', s: 17, w: 900 }) + T(x, 252, on ? 'FAILS ' + (p * 100).toFixed(0) + ' IN 100' : 'SWITCHED OFF', { a: 'middle', c: '#ffe09c', s: 17 });
    s += leaf(170, 'SENSOR A', pa, true) + leaf(470, 'SENSOR B (BACKUP)', pb, st.backup);
    s += '<rect x="20" y="290" width="600" height="232" rx="12" fill="#061224" stroke="#2c537a" stroke-width="3"/>';
    if (st.backup) {
      s += T(320, 326, 'P(BOTH FAIL) = P(A FAILS) × P(B FAILS)', { a: 'middle', c: '#9ed8ff', s: 18, w: 900 });
      s += T(320, 364, '= ' + pa.toFixed(2) + ' × ' + pb.toFixed(2) + ' = ' + both.toFixed(4), { a: 'middle', c: '#ffe09c', s: 22, w: 900 });
      s += T(320, 402, 'BOTH FAIL ABOUT ' + (both * 10000).toFixed(both * 10000 < 10 ? 1 : 0) + ' TIMES IN 10,000', { a: 'middle', c: '#7bffbe', s: 18, w: 900 });
    } else {
      s += T(320, 326, 'P(MISSED) = P(A FAILS)', { a: 'middle', c: '#9ed8ff', s: 18, w: 900 });
      s += T(320, 364, '= ' + pa.toFixed(2), { a: 'middle', c: '#ffe09c', s: 22, w: 900 });
      s += T(320, 402, 'MISSED ABOUT ' + (pa * 100).toFixed(0) + ' TIMES IN 100', { a: 'middle', c: '#ffb0aa', s: 18, w: 900 });
    }
    s += T(320, 446, st.backup ? 'INDEPENDENT BACKUPS MULTIPLY' : 'ONE SENSOR ALONE · NO BACKUP', { a: 'middle', s: 17, w: 900 });
    s += T(320, 486, (st.ftTried.single ? '✓ ' : '○ ') + 'ONE SENSOR TRIED · ' + (st.ftTried.both ? '✓ ' : '○ ') + 'BACKUP TRIED', { a: 'middle', c: '#cfe6ff', s: 17 });
    return s + '</svg>';
  }

  /* ===== STEP 4 drawing: five Musk steps ===== */
  function muskSvg(st) {
    let s = svgOpen('THE FIVE STEPS · RUN BY AVI, UNPROMPTED');
    D.stage4.steps.forEach((m, i) => {
      const y = 56 + i * 78, on = st.muskSeen[m.n];
      s += '<g class="b15-musk" data-musk="' + m.n + '" style="cursor:pointer"><rect x="20" y="' + y + '" width="600" height="68" rx="10" fill="' + (st.muskSel === m.n ? '#123a5c' : '#061224') + '" stroke="' + (on ? '#48e09b' : '#2c537a') + '" stroke-width="2"/>' +
        '<circle cx="54" cy="' + (y + 34) + '" r="20" fill="#0b2444" stroke="#9ed8ff" stroke-width="2"/>' + T(54, y + 41, String(m.n), { a: 'middle', c: '#ffe09c', s: 20, w: 900 }) +
        T(88, y + 28, m.name, { c: '#9ed8ff', s: 17, w: 900 }) + T(88, y + 54, (on ? '✓ ' : '') + E(m.item), { s: 17 }) + '</g>';
    });
    s += T(320, 470, Object.keys(st.muskSeen).length + ' OF 5 STEPS READ', { a: 'middle', c: '#cfe6ff', s: 18, w: 900 });
    s += T(320, 506, 'IN THIS ORDER · AUTOMATE LAST', { a: 'middle', c: '#ffe09c', s: 17, w: 900 });
    return s + '</svg>';
  }

  /* ===== STEP 5 drawing: sensors and frost camera ===== */
  function sensorSvg(st) {
    let s = svgOpen('SEAL TEMPERATURE · T−8:00');
    const card = (x, name, v, on, bad) => '<rect x="' + x + '" y="60" width="190" height="120" rx="12" fill="#061224" stroke="' + (bad ? '#ffb45c' : on ? '#48e09b' : '#2c537a') + '" stroke-width="3"/>' +
      T(x + 95, 92, name, { a: 'middle', c: '#9ed8ff', s: 17, w: 900 }) + T(x + 95, 140, on || bad ? v : '—', { a: 'middle', c: bad ? '#ffb45c' : '#e6f2ff', s: 30, w: 900 }) +
      T(x + 95, 168, bad ? 'TOO COLD' : on ? 'NORMAL' : 'NOT CHECKED', { a: 'middle', c: bad ? '#ffb45c' : '#cfe6ff', s: 17, w: 900 });
    s += card(20, 'SENSOR #1', '−18 °C', st.chk1, false) + card(225, 'SENSOR #2', '−19 °C', st.chk2, false) + card(430, 'SENSOR #3', '−42 °C', true, true);
    s += '<rect x="20" y="200" width="600" height="220" rx="12" fill="#020810" stroke="#2c537a" stroke-width="3"/>';
    s += T(320, 228, 'FROST CAMERA · VALVE #3', { a: 'middle', c: '#9ed8ff', s: 17, w: 900 });
    if (st.cam) {
      s += '<rect x="250" y="250" width="140" height="120" rx="14" fill="#5b6b7a" stroke="#cfe6ff" stroke-width="3"/><rect x="300" y="236" width="40" height="20" fill="#7a8a99"/>';
      for (let i = 0; i < 26; i++) { const x = 262 + (i * 37) % 116, y = 262 + (i * 53) % 96; s += '<circle cx="' + x + '" cy="' + y + '" r="' + (5 + i % 4) + '" fill="#dff3ff" opacity="0.9"/>'; }
      s += T(320, 404, 'FROST PLUG ON VALVE #3 · REAL', { a: 'middle', c: '#ffb45c', s: 18, w: 900 });
    } else s += T(320, 320, st.chk1 && st.chk2 ? 'CAMERA READY · LOOK ON THE RIGHT' : 'CHECK SENSORS #1 AND #2 FIRST', { a: 'middle', c: '#cfe6ff', s: 18 });
    s += '<rect x="20" y="436" width="600" height="86" rx="12" fill="#061224" stroke="' + (st.cam ? '#ffb45c' : '#2c537a') + '" stroke-width="2"/>';
    s += T(320, 470, st.cam ? 'SENSORS #1 AND #2 ARE NORMAL, YET #3 IS COLD' : 'IS SENSOR #3 LYING, OR IS THE SEAL REALLY COLD?', { a: 'middle', s: 17, w: 900 });
    s += T(320, 502, st.cam ? 'THE CAMERA SHOWS WHY: A FROST PLUG ON VALVE #3' : 'INDEPENDENT DATA DECIDES', { a: 'middle', c: '#ffe09c', s: 17, w: 900 });
    return s + '</svg>';
  }

  /* ===== STEP 6 drawing: the call and the purge ===== */
  function purgeTemp(m) { return -42 + 24 * (1 - Math.exp(-m / 4.5)); }
  function callSvg(st) {
    let s = svgOpen('THE CALL · WARM-GAS PURGE');
    const m = st.purgeMin || 0;
    const X0 = 60, Y0 = 330, W = 540, H = 230;
    s += '<line x1="' + X0 + '" y1="' + (Y0 - H) + '" x2="' + X0 + '" y2="' + Y0 + '" stroke="#9ed8ff" stroke-width="2"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#9ed8ff" stroke-width="2"/>';
    const ty = t => Y0 - (t + 50) / 40 * H;
    [-40, -30, -20, -10].forEach(t => { s += T(X0 - 8, ty(t) + 6, String(t), { a: 'end', c: '#cfe6ff', s: 17 }) + '<line x1="' + X0 + '" y1="' + ty(t) + '" x2="' + (X0 + W) + '" y2="' + ty(t) + '" stroke="#1d3a5c" stroke-width="1"/>'; });
    [0, 3, 6, 9, 12].forEach(t => { s += T(X0 + t / 12 * W, Y0 + 24, String(t), { a: 'middle', c: '#cfe6ff', s: 17 }); });
    s += T(X0 + W / 2, Y0 + 48, 'PURGE TIME (MIN)', { a: 'middle', c: '#cfe6ff', s: 17, w: 900 }) + T(22, 84, '°C', { c: '#cfe6ff', s: 17 });
    s += '<line x1="' + X0 + '" y1="' + ty(-20) + '" x2="' + (X0 + W) + '" y2="' + ty(-20) + '" stroke="#48e09b" stroke-width="2" stroke-dasharray="8 6"/>' + T(X0 + W - 4, ty(-20) - 8, 'SEAL SAFE ABOVE −20 °C', { a: 'end', c: '#7bffbe', s: 17, w: 900 });
    if (st.call === 'hold') {
      let d = '';
      for (let k = 0; k <= 60; k++) { const mm = m * k / 60; d += (k ? 'L' : 'M') + (X0 + mm / 12 * W).toFixed(1) + ' ' + ty(purgeTemp(mm)).toFixed(1) + ' '; }
      s += '<path d="' + d + '" fill="none" stroke="#ffb45c" stroke-width="4"/>';
    }
    s += '<rect x="20" y="392" width="600" height="132" rx="12" fill="#061224" stroke="' + (st.purged ? '#48e09b' : '#2c537a') + '" stroke-width="3"/>';
    const row = (y, a, b, c) => T(36, y, a, { c: '#cfe6ff', s: 17, w: 900 }) + T(604, y, b, { a: 'end', c: c || '#ffe09c', s: 17, w: 900 });
    s += row(422, 'CALL', st.call ? ({ hold: 'HOLD & PURGE', launch: 'LAUNCH', scrub: 'SCRUB' })[st.call] : '—');
    s += row(454, 'PURGE TIME', m.toFixed(0) + ' OF 12 MIN');
    s += row(486, 'SEAL TEMPERATURE', (st.call === 'hold' ? purgeTemp(m) : -42).toFixed(1) + ' °C');
    s += T(320, 514, st.purged ? '✓ FROST PLUG CLEARED · COUNT RESUMES' : st.call === 'hold' ? 'WARM-GAS PURGE RUNNING' : 'MAKE THE CALL ON THE RIGHT', { a: 'middle', c: st.purged ? '#7bffbe' : '#cfe6ff', s: 17, w: 900 });
    return s + '</svg>';
  }


  /* ===== SCREEN ===== */
  GH.screen('b15', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'b15-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b15/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b15/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b15', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      /* ===== STEP 1 ===== */
      if (n === 1) {
        const S = D.stage1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('cabin', S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b15s1r">' + S.lines.map(lineHTML).join('') + '</div></div></div>';
        setNext(true, 'Launch morning — open the Flight Readiness Board.');
        bindScroll($('#b15s1r')); wireSpeech(F.body); fitAll(F.body); leftScroll(F.body);
        sfx('hum', { vol: 0.3 });
        return;
      }

      /* ===== STEP 2: FLIGHT READINESS BOARD + RISK REVIEW #3 ===== */
      if (n === 2) {
        const S = D.stage2;
        function draw() {
          const rc = riskCards(); const risks = GH.risks ? GH.risks() : []; const r13 = rc.r13; const cards = rc.cards;
          const all = S.budgets.every(g => st.budgetsSeen[g.id]);
          F.body.innerHTML = '<div class="b8-grid wide b15-toy"><div class="b8-col"><div class="b15-svgwrap" id="b15board">' + boardSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b15sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box"><div class="b8-hd"><span>RISK REVIEW #3</span><span>' + (r13 ? 'INCLUDES R-13' : 'RISK LOG') + '</span></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b15review"' + (all ? '' : ' disabled') + '>' + (st.reviewSeen ? '✓ RISK REVIEW #3 DONE' : '▶ OPEN RISK REVIEW #3') + '</button></div>' +
            (st.reviewSeen ? (cards.length ? cards.map(r => { const stt = String(r.state || r.status || 'OPEN').toUpperCase(); return '<div class="b15-risk ' + (/(OPEN|WORSE)/.test(stt) ? 'open' : 'ok') + '"><div class="b15-riskhd"><span>' + E(GH.riskLabel ? GH.riskLabel(r) : (r.code || r.id)) + '</span><b>' + E(stt) + '</b></div><div class="b15-riskt">' + E(r.title || '') + '</div><div class="b15-riskd">' + E(r.detail || r.body || '') + '</div></div>'; }).join('')
              : '<p class="b8-sub">No Risk cards are logged.</p>') + (r13 ? '<p class="b8-sub" id="b15r13">R-13 “Tight ascent pitch margin” is OPEN and reviewed here at Go/No-Go, because the climb chosen in Build 14 was the aggressive low-drag gravity turn.</p>' : '') : '') +
            '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          $$('[data-bud]').forEach(g => { g.onclick = () => { st.budSel = g.dataset.bud; st.budgetsSeen[g.dataset.bud] = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $('#b15review').onclick = () => { if (!S.budgets.every(g => st.budgetsSeen[g.id])) return; st.reviewSeen = true; saveSt(st); sfx('ok', { vol: 0.4 }); draw(); };
          const ok = all && st.reviewSeen;
          setNext(ok, ok ? 'Board reviewed — now the fault tree.' : (!all ? 'Tap all six budgets on the Flight Readiness Board.' : 'Open Risk Review #3.'));
          bindScroll($('#b15sr')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { S.budgets.forEach(g => { st.budgetsSeen[g.id] = true; }); st.budSel = 'risk'; st.reviewSeen = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 3: FAULT TREE ===== */
      if (n === 3) {
        const S = D.stage3;
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b15-toy"><div class="b8-col"><div class="b15-svgwrap" id="b15fault">' + faultSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b15sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box" id="b15ftctl"><div class="b8-hd"><span>FAULT TREE</span><span>INDEPENDENT BACKUPS</span></div>' +
            '<div class="b15-ctl"><label class="b15-sl" for="b15pa"><span>SENSOR A FAILS (1 TO 20 IN 100)</span><b>' + st.pA + ' in 100</b></label><input type="range" id="b15pa" min="1" max="20" step="1" value="' + st.pA + '" aria-label="Sensor A fails, 1 to 20 in 100"></div>' +
            '<div class="b15-ctl"><label class="b15-sl" for="b15pb"><span>SENSOR B FAILS (1 TO 20 IN 100)</span><b>' + st.pB + ' in 100</b></label><input type="range" id="b15pb" min="1" max="20" step="1" value="' + st.pB + '"' + (st.backup ? '' : ' disabled') + ' aria-label="Sensor B fails, 1 to 20 in 100"></div>' +
            '<div class="b8-row b15-togs"><button type="button" class="b8-btn' + (!st.backup ? ' on' : '') + '" id="b15single">ONE SENSOR ONLY</button><button type="button" class="b8-btn' + (st.backup ? ' on' : '') + '" id="b15backup">ADD BACKUP SENSOR B</button></div>' +
            '<div class="b15-eq"><span class="b15-eql">P(both fail) = P(A fails) × P(B fails)</span><span class="b15-eqs">Two independent backups: the chances multiply.</span></div>' +
            '<div class="b15-tried" id="b15ftstat">' + (st.ftTried.single ? '✓ ' : '○ ') + 'one sensor tried · ' + (st.ftTried.both ? '✓ ' : '○ ') + 'backup tried</div>' +
            '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          [['#b15pa', 'pA'], ['#b15pb', 'pB']].forEach(([s, k]) => { const el = $(s); el.oninput = () => { st[k] = +el.value; saveSt(st); draw(); }; });
          $('#b15single').onclick = () => { st.backup = false; st.ftTried.single = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); };
          $('#b15backup').onclick = () => { st.backup = true; st.ftTried.both = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); };
          const ok = !!(st.ftTried.single && st.ftTried.both);
          setNext(ok, ok ? 'Backups multiply — now the five steps Avi ran.' : 'Try the fault tree with one sensor only, and with the backup sensor.');
          bindScroll($('#b15sr')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { st.ftTried = { single: true, both: true }; st.backup = true; st.pA = 5; st.pB = 5; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 4: FIVE MUSK STEPS ===== */
      if (n === 4) {
        const S = D.stage4;
        function draw() {
          const sel = S.steps.find(m => m.n === st.muskSel);
          F.body.innerHTML = '<div class="b8-grid wide b15-toy"><div class="b8-col"><div class="b15-svgwrap" id="b15musk">' + muskSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b15sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box"><div class="b8-hd"><span>' + (sel ? 'STEP ' + sel.n + ' · ' + E(sel.name) : 'THE FIVE STEPS') + '</span><span>' + Object.keys(st.muskSeen).length + ' OF 5</span></div>' +
            '<p class="b8-sub" style="color:#fff;font-weight:700">' + (sel ? E(sel.item) + '. ' + E(sel.text) : 'Tap a step on the left.') + '</p></div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          $$('[data-musk]').forEach(g => { g.onclick = () => { st.muskSel = +g.dataset.musk; st.muskSeen[g.dataset.musk] = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          const ok = S.steps.every(m => st.muskSeen[m.n]);
          setNext(ok, ok ? 'All five steps read — now the countdown.' : 'Tap all five steps to see what Avi did.');
          bindScroll($('#b15sr')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { S.steps.forEach(m => { st.muskSel = 5; st.muskSeen[m.n] = true; }); saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 5: ANOMALY ===== */
      if (n === 5) {
        const S = D.stage5;
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b15-toy"><div class="b8-col"><div class="b15-svgwrap" id="b15sens">' + sensorSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b15sr"><div class="b8-sfx">' + E(S.sfxCue) + '</div>' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box"><div class="b8-hd"><span>INDEPENDENT CHECK</span><span>T−8:00</span></div>' +
            '<div class="b8-row b15-togs"><button type="button" class="b8-btn' + (st.chk1 ? ' on' : '') + '" id="b15chk1">' + (st.chk1 ? '✓ ' : '') + 'CHECK SENSOR #1</button><button type="button" class="b8-btn' + (st.chk2 ? ' on' : '') + '" id="b15chk2">' + (st.chk2 ? '✓ ' : '') + 'CHECK SENSOR #2</button></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b15cam"' + (st.chk1 && st.chk2 ? '' : ' disabled') + '>' + (st.cam ? '✓ FROST CAMERA VIEWED' : '▶ LOOK AT FROST CAMERA') + '</button></div>' +
            (st.cam ? '<div class="b15-amber" id="b15found">Sensor #3 is not lying. Sensors #1 and #2 read normal, and the camera shows a real frost plug on Valve #3.</div>' : '') +
            '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          $('#b15chk1').onclick = () => { st.chk1 = true; saveSt(st); sfx('beep', { vol: 0.4 }); draw(); };
          $('#b15chk2').onclick = () => { st.chk2 = true; saveSt(st); sfx('beep', { vol: 0.4 }); draw(); };
          $('#b15cam').onclick = () => { if (!(st.chk1 && st.chk2)) return; st.cam = true; saveSt(st); sfx('frost', { vol: 0.4 }); draw(); };
          setNext(!!st.cam, st.cam ? 'A real frost plug — now make the call.' : 'Check sensors #1 and #2, then look at the frost camera.');
          bindScroll($('#b15sr')); wireSpeech(F.body); fitAll(F.body);
        }
        if (!st.anomSeen) { st.anomSeen = true; saveSt(st); sfx('alarm', { vol: 0.4 }); }
        hook.A.plug = () => { st.chk1 = st.chk2 = st.cam = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 6: THE CALL ===== */
      if (n === 6) {
        const S = D.stage6;
        let timer = null;
        function draw() {
          const res = st.call ? S.calls.find(c => c.k === st.call) : null;
          F.body.innerHTML = '<div class="b8-grid wide b15-toy"><div class="b8-col"><div class="b15-svgwrap" id="b15call">' + callSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b15sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box"><div class="b8-hd"><span>GO / NO-GO CALL</span><span>T−8:00</span></div>' +
            '<div class="b8-row b15-togs">' + S.calls.map(c => '<button type="button" class="b8-btn' + (st.call === c.k ? ' on' : '') + (c.k === 'hold' ? ' pri' : '') + '" data-call="' + c.k + '"' + (st.purged ? ' disabled' : '') + '>' + c.name + '</button>').join('') + '</div>' +
            (res ? '<div class="' + (res.right ? 'b8-green' : 'b15-amber') + '" id="b15callres">' + (res.right ? '✓ ' : '✗ ') + E(res.name) + ': ' + E(res.text) + '</div>' : '') +
            (st.call === 'hold' ? '<div class="b8-row"><button type="button" class="b8-btn pri" id="b15purge"' + (st.purged ? ' disabled' : '') + '>' + (st.purged ? '✓ PURGE COMPLETE' : '▶ RUN 12 MINUTE PURGE') + '</button></div>' : '') +
            '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          $$('[data-call]').forEach(b => { b.onclick = () => { if (st.purged) return; st.call = b.dataset.call; if (st.call !== 'hold') { st.purgeMin = 0; st.wrongCall = true; } saveSt(st); sfx(st.call === 'hold' ? 'ok' : 'beep', { vol: 0.4 }); draw(); }; });
          if ($('#b15purge')) $('#b15purge').onclick = () => {
            if (st.purged || timer) return;
            sfx('hiss', { vol: 0.4 });
            st.purgeMin = 0;
            timer = setInterval(() => {
              st.purgeMin = Math.min(12, st.purgeMin + 0.5);
              if (st.purgeMin >= 12) { clearInterval(timer); timer = null; st.purged = true; sfx('ok', { vol: 0.4 }); }
              saveSt(st);
              const w = $('#b15call'); if (!w) { clearInterval(timer); return; }
              w.innerHTML = callSvg(st);
              if (st.purged) draw();
            }, 160);
            draw();
          };
          setNext(!!st.purged, st.purged ? 'Frost plug cleared — Dad is on the intercom.' : 'Choose HOLD & PURGE, then run the 12 minute warm-gas purge.');
          bindScroll($('#b15sr')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { st.call = 'hold'; st.purgeMin = 12; st.purged = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 7: NOTED + DAD INTERCOM ===== */
      if (n === 7) {
        const S = D.stage7;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('cabin', 'HOLD CLEARED', 'T−0 · READY FOR LAUNCH') +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b15s7r">' + lineHTML(S.kay) + lineHTML(S.dad1) + lineHTML(S.avi) + lineHTML(S.dad2) + lineHTML(S.yo) + '</div></div></div>';
        setNext(true, 'Go fly it home — file your Got It notes.');
        bindScroll($('#b15s7r')); wireSpeech(F.body); fitAll(F.body); leftScroll(F.body);
        sfx('radio', { vol: 0.3 });
        return;
      }

      /* ===== STEP 8: GOT IT + MORE ===== */
      if (n === 8) {
        const S = D.stage8;
        let showMore = false;
        const card = (q, picked, prefix) => '<div class="b8-qlist" data-q="' + E(prefix) + '">' + q.opts.map((o, idx) =>
          '<button type="button" class="b8-qopt ' + (picked ? 'revealed ' + (o.right ? 'right' : (o.id === picked ? 'wrong' : '')) : '') + '" data-oid="' + E(o.id) + '" data-idx="' + idx + '">' + U(o.text) +
          (picked ? '<div class="b8-qwhy"><span class="b8-qtag">' + E(o.tag) + '</span>' + U(o.why) + '</div>' : '') + '</button>').join('') + '</div>';
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b15s8l">' +
            '<div class="b8-line kay b15-line"><div class="b15-who"><span>GOT IT · BUILD 15</span>' + sayBtn(S.introVoice) + '</div><p class="b8-txt">' + E(S.gotIt.prompt) + '</p></div>' +
            card(S.gotIt, st.gotIt, 'gotit') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b15mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (1 CONCEPT)') + '</button></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b15s8r">' + (showMore ? S.moreNotes.map(mn => '<div class="b8-box"><div class="b8-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div><p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' + card(mn, st.mn[mn.id] || null, mn.id) + '</div>').join('')
              : '<div class="b8-box"><div class="b8-hd"><span>OPTIONAL DEEP-DIVE</span><span>1 EXTRA CONCEPT</span></div><p class="b8-sub">Click <b>MORE FOR MY NOTES</b> for fault trees. Not required to finish Build 15 — every choice shows its explanation, even on a first-try right answer.</p></div>') + '</div></div></div>';
          $$('[data-q="gotit"] .b8-qopt').forEach(b => { b.onclick = () => { st.gotIt = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; });
          S.moreNotes.forEach(mn => { $$('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => { b.onclick = () => { st.mn[mn.id] = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; }); });
          $('#b15mnbtn').onclick = () => { showMore = !showMore; sfx('tap', { vol: 0.5 }); draw(); };
          if (st.gotIt === 'right') { setNext(true, 'Got It filed — continue to the launch.'); if (GH.fileNotes) GH.fileNotes(['b15_gotit'], true); }
          else setNext(false, st.gotIt ? 'Read all four explanations, then tap the Right Principle.' : 'Pick the Right Principle for your Got It notes.');
          wireSpeech(F.body); fitAll(F.body); bindScroll($('#b15s8l')); bindScroll($('#b15s8r'));
        }
        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 9: LAUNCH + WRAP ===== */
      if (n === 9) {
        const S = D.stage9;
        st.done = true; saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(15);
        sfx('roar', { vol: 0.5 });
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('launch', S.badgeTop, S.badgeSub) + '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b15s9r">' + S.lines.map(lineHTML).join('') + '<div class="b8-green" id="b15done">✓ BOARD AND RISK REVIEW #3 DONE · FAULT TREE READ · FIVE STEPS CHECKED · FROST PLUG FOUND · HOLD AND PURGE · LAUNCH</div>' +
          '<div class="b8-box"><div class="b8-hd"><span>DECRYPTED IN THE CODE</span><span>CODE LAW #29</span></div><div class="b8-laws">' +
          S.laws.map(L => '<div class="b8-law"><div class="lmeta"><span class="lnum">' + E(L.num) + '</span><span class="lname">' + E(L.name) + '</span>' + L.eqs.map(q => '<span class="leq b15-leql">' + E(q) + '</span>').join('') + '</div></div>').join('') +
          '</div></div>' + (GH.eveningStreamHtml ? GH.eveningStreamHtml(15) : '') + '<p class="b8-sub b15-bridge">' + E(S.bridge) + '</p></div></div></div>';
        setNext(true, 'Build 15 complete! Return to Main Deck.');
        bindScroll($('#b15s9r')); wireSpeech(F.body); leftScroll(F.body);
      }
    }
  });
})();

