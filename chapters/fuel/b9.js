/* GET HOME · Build 9: Cold Storage (Leg 4 · Sol 110 Night)
   Canon: Full Game Script Rev 2 (pp. 52-55). Route: #/b9/1 .. #/b9/8.
   Tank Lab (stages 2-3) is the upgraded Build 1 pressure toy + cryo stress-strain tester; Build 1's own toy is untouched. */
(function () {
  const D = window.GH_B9;
  if (!D || !window.GH) return;

  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b9';
  const V = D.V;
  const TOTAL = 8;

  const DEF = () => ({
    gasket: false,
    mat: 'cs', temp: 20, thick: 4,
    pulled: {},            /* 'cs@20' etc */
    tab: 'stress',
    sun: false, mli: 5, cooler: 0, bulk: false,
    proof: null,           /* null | 'pass' | 'fail' */
    sA: false, sB: false, cam: false, sealed: false,
    alarmSeen: false, msgSeen: false,
    r01: null,             /* null | 'mitigated' | 'parts' | 'sols' | 'na' */
    plan: null, committed: false, partsPaid: false,
    gotIt: null, mn: {}, done: false
  });
  const loadSt = () => { try { return Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return DEF(); } };
  const saveSt = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio && GH.audio.sfx) GH.audio.sfx(n, o); };
  const voice = src => { if (src && GH.audio && GH.audio.voice) GH.audio.voice(V + src); };

  function bindScroll(el) {
    if (!el) return;
    /* ▼ MORE sits in its own row under the scroll area (never over text or controls) */
    const host = el.parentElement;
    let btn = el._b9more || (host && host.querySelector(':scope > .b9-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b9-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b9more = btn;
    const upd = () => {
      const need = el.scrollHeight - el.clientHeight > 14;
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      btn.classList.toggle('hide', !need || atEnd);
    };
    el.addEventListener('scroll', upd, { passive: true });
    requestAnimationFrame(upd); setTimeout(upd, 150);
  }
  const sayBtn = v => v ? '<button type="button" class="b8-say" data-say="' + E(v) + '">▶ LISTEN</button>' : '';
  function wireSpeech(root) { root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => voice(b.dataset.say); }); }
  function lineHTML(l, extra) {
    const ava = l.avatar ? '<img class="b8-ava" src="' + E(l.avatar) + '" alt="' + E(l.who) + '">' : '';
    return '<div class="b8-line b9-line ' + E(l.cls || '') + '">' +
      '<div class="b9-who"><span class="b9-who-l">' + ava + '<span>' + E(l.who) + '</span></span>' + sayBtn(l.voice) + '</div>' +
      '<p class="b8-txt">' + U(l.text) + (extra || '') + '</p></div>';
  }
  const artHTML = (a) => '<div class="b8-art b9-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(a.badgeTop) + '</b><span>' + E(a.badgeSub) + '</span></div></div>';

  /* ===== Build 1 A risk helpers ===== */
  function b1Design() { try { return ((JSON.parse(localStorage.getItem('gh.hab') || '{}').b1) || {}).design || null; } catch (e) { return null; } }
  function r01Card() { return (GH.risks ? GH.risks() : []).find(r => r.id === 'R-01A' || /fewer panels/i.test(r.title || '')) || null; }
  function b1ChoseA() { const c = r01Card(); if (c) return true; return b1Design() === 'A'; }
  function r01ReducedAlready() { const c = r01Card(); return !!c && /REDUCED|CLOSED/i.test(String(c.state || '')); }

  /* ===== MATERIALS & STRESS–STRAIN MODEL ===== */
  const MATS = D.stage2.materials;
  function brittleFrac(k, T) { /* 0 = fully ductile, 1 = fully brittle */
    if (!MATS[k].dbtt) return 0;
    return Math.max(0, Math.min(1, (-20 - T) / 80)); /* ductile above −20 °C, fully brittle at −100 °C and below */
  }
  function curve(k, T) {
    const M = MATS[k], bf = brittleFrac(k, T);
    const cold = Math.max(0, (20 - T) / 210);
    let uts = M.uts * (1 + 0.25 * cold), ef, ey = 0.002;
    if (k === 'cs') ef = 0.24 * (1 - bf) + 0.012 * bf;
    else if (k === 'ss') { ef = 0.45 - 0.08 * cold; uts = M.uts * (1 + 0.55 * cold); }
    else if (k === 'alli') ef = 0.12 - 0.01 * cold;
    else ef = 0.017;
    const pts = [];
    const N = 60;
    for (let i = 0; i <= N; i++) {
      const e = ef * i / N;
      let s;
      if (e <= ey) s = uts * 0.62 * (e / ey);
      else {
        const x = (e - ey) / Math.max(1e-6, ef - ey);
        if (k === 'comp') s = uts * (0.62 + 0.38 * x);
        else if (bf > 0.6) s = uts * (0.62 + 0.38 * x);
        else s = uts * (0.62 + 0.38 * Math.pow(x, 0.55)) * (1 - 0.08 * Math.max(0, x - 0.8) / 0.2);
      }
      pts.push([e, s]);
    }
    const brittle = bf > 0.6 || k === 'comp';
    return { pts, ef, uts, brittle, bf };
  }
  function stressSvg(st, prog) {
    const W = 560, H = 300, L = 62, B = 250, R = 540, T0 = 22;
    const emax = 0.5, smax = 1200;
    const X = e => L + (e / emax) * (R - L), Y = s => B - (s / smax) * (B - T0);
    let o = '<svg class="b9-svg" id="b9ss" viewBox="0 0 ' + W + ' ' + H + '" aria-label="Live stress–strain curve">';
    o += '<text x="' + W / 2 + '" y="15" text-anchor="middle" fill="#9ed8ff" font-size="13" font-weight="800" font-family="monospace">STRESS–STRAIN CURVE · ' + E(MATS[st.mat].name.toUpperCase()) + ' AT ' + st.temp + ' °C</text>';
    for (let s = 0; s <= smax; s += 300) o += '<line x1="' + L + '" y1="' + Y(s) + '" x2="' + R + '" y2="' + Y(s) + '" stroke="#1d3a5c"/><text x="' + (L - 6) + '" y="' + (Y(s) + 4) + '" text-anchor="end" fill="#bcd6f2" font-size="11" font-family="monospace">' + s + '</text>';
    for (let e = 0; e <= emax + 1e-9; e += 0.1) o += '<line x1="' + X(e) + '" y1="' + T0 + '" x2="' + X(e) + '" y2="' + B + '" stroke="#1d3a5c"/><text x="' + X(e) + '" y="' + (B + 16) + '" text-anchor="middle" fill="#bcd6f2" font-size="11" font-family="monospace">' + (e * 100).toFixed(0) + '%</text>';
    o += '<line x1="' + L + '" y1="' + T0 + '" x2="' + L + '" y2="' + B + '" stroke="#8fb8de" stroke-width="2"/><line x1="' + L + '" y1="' + B + '" x2="' + R + '" y2="' + B + '" stroke="#8fb8de" stroke-width="2"/>';
    o += '<text x="16" y="' + (B / 2) + '" transform="rotate(-90 16 ' + (B / 2) + ')" text-anchor="middle" fill="#dbeafe" font-size="12" font-family="monospace">stress (MPa)</text>';
    o += '<text x="' + ((L + R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle" fill="#dbeafe" font-size="12" font-family="monospace">strain (stretch, %)</text>';
    const cols = { cs: '#ffb454', ss: '#7ee8ff', alli: '#c7b8ff', comp: '#9dffb0' };
    /* ghost curves of earlier pulls for comparison */
    Object.keys(st.pulled || {}).forEach(key => {
      const [k, t] = key.split('@');
      if (k === st.mat && +t === st.temp) return;
      const c = curve(k, +t);
      o += '<polyline fill="none" stroke="' + cols[k] + '" stroke-width="2" opacity=".38" stroke-dasharray="5 4" points="' + c.pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ') + '"/>';
      const last = c.pts[c.pts.length - 1];
      o += '<text x="' + (X(last[0]) + 4) + '" y="' + (Y(last[1]) + 12) + '" fill="' + cols[k] + '" opacity=".8" font-size="10" font-family="monospace">' + E(MATS[k].name) + ' ' + t + '°</text>';
    });
    const c = curve(st.mat, st.temp);
    const n = Math.max(1, Math.round(c.pts.length * prog));
    const seg = c.pts.slice(0, n);
    o += '<polyline id="b9curve" fill="none" stroke="' + (c.brittle ? '#ff7e75' : '#48e09b') + '" stroke-width="4" points="' + seg.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ') + '"/>';
    if (prog >= 1) {
      const last = c.pts[c.pts.length - 1];
      o += '<g id="b9snap"><circle cx="' + X(last[0]) + '" cy="' + Y(last[1]) + '" r="8" fill="' + (c.brittle ? '#ff7e75' : '#48e09b') + '"/><text x="' + (X(last[0]) + 12) + '" y="' + (Y(last[1]) - 8) + '" fill="#fff" font-size="13" font-weight="900" font-family="monospace">' + (c.brittle ? 'SNAP! BRITTLE' : 'STRETCHED · TOUGH') + '</text></g>';
    }
    /* specimen bar */
    const e = c.ef * prog;
    const sw = 60 + 120 * e * (c.brittle ? 1 : 1);
    o += '<rect x="380" y="30" width="' + sw.toFixed(1) + '" height="12" rx="3" fill="' + cols[st.mat] + '" opacity=".9"/>';
    if (prog >= 1) o += '<path d="M' + (380 + sw / 2) + ' 26 l-5 20 M' + (380 + sw / 2 + 4) + ' 26 l-5 20" stroke="#050f20" stroke-width="3"/>';
    o += '</svg>';
    return o;
  }

  /* ===== TANK MODEL (boil-off, ideal gas, proof) ===== */
  const TANK = { p0: 200, relief: 500, r: 1.5 };
  function heatIn(st) { return 120 / (1 + 0.45 * st.mli); }           /* W leaking in through MLI */
  function boilKgDay(st) { return Math.max(0, heatIn(st) - st.cooler) * 86400 / 213000; } /* L_vap O2 ≈ 213 kJ/kg */
  function tankPressure(st) {
    if (!st.sun) return TANK.p0;
    const net = Math.max(0, heatIn(st) - st.cooler);
    return Math.min(640, TANK.p0 + net * 3.6);
  }
  function hoop(pKPa, tmm) { return (pKPa / 1000) * TANK.r / (tmm / 1000); } /* MPa */
  function proofResult(st) {
    const pp = 1.5 * TANK.p0, s = hoop(pp, st.thick);
    const M = MATS[st.mat], c = curve(st.mat, -183);
    const allow = M.uts / 1.5;
    if (st.mat === 'cs') return { pass: false, s, pp, why: 'Carbon steel is brittle at −183 °C: it can crack instead of stretching. Pick 304L stainless.' };
    if (s > allow) return { pass: false, s, pp, why: 'Wall stress at 1.5× pressure is above the design stress. Make the wall thicker.' };
    return { pass: true, s, pp, allow, why: '' };
  }

  function gaugeSvg(st) {
    const p = tankPressure(st), boil = boilKgDay(st);
    const cx = 120, cy = 128, R = 92;
    const ang = v => Math.PI * (1 - Math.min(1, v / 640));
    const pt = (v, rr) => [cx + rr * Math.cos(ang(v)), cy - rr * Math.sin(ang(v))];
    const arc = (a, b, col, w) => { const A = pt(a, R), Bp = pt(b, R); return '<path d="M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + Bp[0].toFixed(1) + ' ' + Bp[1].toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"/>'; };
    const n = pt(p, R - 16);
    let o = '<svg class="b9-svg" id="b9gauge" viewBox="0 0 560 250" aria-label="Closed LOX tank pressure gauge and boil-off bar">';
    o += '<path d="M' + (cx - R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy + '" fill="none" stroke="#1d3a5c" stroke-width="14"/>';
    o += arc(TANK.relief - 60, TANK.relief, '#ffb454', 14) + arc(TANK.relief, 640, '#ff4d44', 14);
    [0, 200, 500, 640].forEach(v => { const q = pt(v, R + 16); o += '<text x="' + q[0].toFixed(1) + '" y="' + (q[1] + 4).toFixed(1) + '" text-anchor="middle" fill="#bcd6f2" font-size="11" font-family="monospace">' + v + '</text>'; });
    o += '<line id="b9needle" x1="' + cx + '" y1="' + cy + '" x2="' + n[0].toFixed(1) + '" y2="' + n[1].toFixed(1) + '" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#fff"/>';
    o += '<text x="' + cx + '" y="' + (cy + 26) + '" text-anchor="middle" fill="' + (p >= TANK.relief ? '#ff7e75' : '#fff') + '" font-size="20" font-weight="900" font-family="monospace" id="b9pval">' + Math.round(p) + ' kPa</text>';
    o += '<text x="' + cx + '" y="' + (cy + 44) + '" text-anchor="middle" fill="#ff9e98" font-size="11" font-weight="800" font-family="monospace">RED RELIEF VALVE AT 500 kPa</text>';
    /* closed LOX tank sketch */
    o += '<rect x="262" y="34" width="70" height="150" rx="30" fill="#12304f" stroke="#9ed8ff" stroke-width="2.5"/>';
    o += '<rect x="266" y="104" width="62" height="76" rx="26" fill="#6fc3ff" opacity=".75"/>';
    o += '<text x="297" y="150" text-anchor="middle" fill="#06203a" font-size="12" font-weight="900" font-family="monospace">LOX</text>';
    if (st.mli > 0) o += '<rect x="' + (258 - Math.min(10, st.mli)) + '" y="' + (30 - Math.min(6, st.mli)) + '" width="' + (78 + 2 * Math.min(10, st.mli)) + '" height="' + (158 + 2 * Math.min(6, st.mli)) + '" rx="34" fill="none" stroke="#ffd166" stroke-width="' + Math.min(8, 1 + st.mli * 0.5) + '" opacity=".8"/>';
    if (st.sun) o += '<circle cx="262" cy="20" r="9" fill="#ffe082"/><path d="M246 44 l10 8 M262 48 v12 M280 44 l-10 8" stroke="#ffe082" stroke-width="2.5"/>';
    if (st.sun && boil > 0.5) { for (let i = 0; i < 5; i++) o += '<circle cx="' + (280 + i * 8) + '" cy="' + (100 - (i % 3) * 12) + '" r="3" fill="#dff3ff" opacity=".9"/>'; }
    if (p >= TANK.relief) o += '<path d="M297 34 v-16 M290 22 l7 -8 l7 8" stroke="#ff4d44" stroke-width="3" fill="none"/><text x="318" y="24" fill="#ff7e75" font-size="12" font-weight="900" font-family="monospace">RELIEF VALVE OPEN!</text>';
    if (st.cooler > 0) o += '<rect x="262" y="190" width="70" height="16" rx="4" fill="#1f5f8f" stroke="#7ee8ff"/><text x="297" y="202" text-anchor="middle" fill="#dff3ff" font-size="10" font-weight="800" font-family="monospace">COOLER ' + st.cooler + ' W</text>';
    /* boil-off bar */
    const bx = 380, bw = 150, bh = Math.min(170, boil / 50 * 170);
    o += '<text x="' + (bx + bw / 2) + '" y="24" text-anchor="middle" fill="#9ed8ff" font-size="12" font-weight="800" font-family="monospace">BOIL-OFF RATE</text>';
    o += '<rect x="' + bx + '" y="34" width="' + bw + '" height="170" rx="6" fill="#0a182d" stroke="#2c537a"/>';
    o += '<rect id="b9boil" x="' + (bx + 6) + '" y="' + (204 - bh).toFixed(1) + '" width="' + (bw - 12) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + (boil > 25 ? '#ff7e75' : boil > 10 ? '#ffb454' : '#48e09b') + '"/>';
    o += '<text x="' + (bx + bw / 2) + '" y="226" text-anchor="middle" fill="#fff" font-size="15" font-weight="900" font-family="monospace">' + boil.toFixed(1) + ' kg/day</text>';
    o += '</svg>';
    return o;
  }

  function bulkSvg(st) {
    let o = '<svg class="b9-svg" id="b9bulk" viewBox="0 0 560 190" aria-label="Methane and oxygen tanks with separate domes or one shared bulkhead">';
    if (!st.bulk) {
      o += '<rect x="40" y="30" width="200" height="120" rx="50" fill="#12304f" stroke="#9ed8ff" stroke-width="3"/><rect x="320" y="30" width="200" height="120" rx="50" fill="#12304f" stroke="#9ed8ff" stroke-width="3"/>';
      o += '<text x="140" y="96" text-anchor="middle" fill="#fff" font-size="16" font-weight="900" font-family="monospace">LIQUID METHANE</text><text x="420" y="96" text-anchor="middle" fill="#bfe6ff" font-size="16" font-weight="900" font-family="monospace">LIQUID OXYGEN</text>';
      o += '<text x="280" y="176" text-anchor="middle" fill="#ffd08a" font-size="13" font-weight="800" font-family="monospace">TWO END-DOMES + A GAP = EXTRA PANELS</text>';
      o += '<path d="M240 20 v140 M320 20 v140" stroke="#ffb454" stroke-width="2" stroke-dasharray="4 4"/>';
    } else {
      o += '<rect x="40" y="30" width="480" height="120" rx="50" fill="#12304f" stroke="#48e09b" stroke-width="3"/>';
      o += '<rect x="272" y="32" width="16" height="116" fill="#ffd166" stroke="#fff" stroke-width="1.5"/>';
      o += '<text x="160" y="96" text-anchor="middle" fill="#fff" font-size="16" font-weight="900" font-family="monospace">LIQUID METHANE</text><text x="400" y="96" text-anchor="middle" fill="#bfe6ff" font-size="16" font-weight="900" font-family="monospace">LIQUID OXYGEN</text>';
      o += '<text x="280" y="176" text-anchor="middle" fill="#9dffd0" font-size="13" font-weight="800" font-family="monospace">ONE INSULATED SHARED BULKHEAD · 2 STRUCTURAL PANELS SAVED</text>';
    }
    o += '</svg>';
    return o;
  }

  function sensorSvg(st) {
    const pa = st.sealed ? 200 : (st.sA ? 176 : 200), pb = st.sealed ? 200 : (st.sA ? 177 : 200);
    let o = '<svg class="b9-svg" id="b9sens" viewBox="0 0 560 212" aria-label="LOX tank with Sensor A, Sensor B and frost-plume camera">';
    o += '<rect x="60" y="22" width="250" height="120" rx="55" fill="#12304f" stroke="#9ed8ff" stroke-width="3"/><text x="180" y="90" text-anchor="middle" fill="#bfe6ff" font-size="18" font-weight="900" font-family="monospace">LOX TANK</text>';
    o += '<rect x="310" y="72" width="60" height="22" fill="#2c537a" stroke="#9ed8ff"/><circle cx="370" cy="83" r="16" fill="' + (st.sealed ? '#1f8f62' : '#8a3a2a') + '" stroke="#fff" stroke-width="2"/><text x="370" y="124" text-anchor="middle" fill="#dbeafe" font-size="12" font-weight="800" font-family="monospace">VALVE 3</text>';
    if (st.sA && !st.sealed) o += '<g id="b9frost"><path d="M386 83 L520 46 L520 120 Z" fill="#e8f6ff" opacity=".55"/><text x="455" y="146" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="monospace">' + (st.cam ? 'FROST JET ON VALVE 3' : 'FROST CAMERA: NOT CHECKED') + '</text></g>';
    if (st.sealed) o += '<text x="455" y="88" text-anchor="middle" fill="#9dffd0" font-size="13" font-weight="900" font-family="monospace">SEAL TIGHT · NO FROST</text>';
    const box = (x, lab, val, on, col) => '<rect x="' + x + '" y="160" width="150" height="44" rx="8" fill="#061224" stroke="' + (on ? col : '#2c537a') + '" stroke-width="2"/><text x="' + (x + 75) + '" y="178" text-anchor="middle" fill="#bcd6f2" font-size="11" font-weight="800" font-family="monospace">' + lab + '</text><text x="' + (x + 75) + '" y="197" text-anchor="middle" fill="' + (on ? col : '#fff') + '" font-size="16" font-weight="900" font-family="monospace">' + val + '</text>';
    o += box(110, 'SENSOR A', st.sA ? pa + ' kPa' + (st.sealed ? '' : ' \u2193') : '200 kPa', st.sA && !st.sealed, '#ff7e75');
    o += box(300, 'SENSOR B', st.sB ? pb + ' kPa' + (st.sealed ? '' : ' \u2193') : (st.sA ? '?' : '200 kPa'), st.sB && !st.sealed, '#ffb454');
    o += '</svg>';
    return o;
  }

  /* Step 5 digging panel is attached to <body> (above the fixed MAIN DECK strip), so it must be removed
     explicitly on redraws and whenever the player leaves the step. */
  const dropDig = () => document.querySelectorAll('#b9DigModal').forEach(m => m.remove());
  window.addEventListener('hashchange', () => { if (!/^#\/?b9\/5\b/.test(location.hash || '')) dropDig(); });

  /* ===== SCREEN ===== */
  GH.screen('b9', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      dropDig(); /* the step 5 digging panel lives on <body>: clear any leftover before drawing a Build 9 step */
      const st = loadSt();
      const F = GH.frame({
        id: 'b9-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b9/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b9/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b9', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      /* nominal −3 parts (tank plates / cryocooler valves), once per playthrough */
      if (!st.partsPaid) { const b = GH.state(); GH.saveState({ time: b.time, mat: Math.max(0, b.mat - 3) }); st.partsPaid = true; saveSt(st); }

      /* ===== STAGE 1: CRYO YARD OPENING + YO GASKET ===== */
      if (n === 1) {
        const S = D.stage1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.art) +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b9s1r">' + S.lines.map(l => lineHTML(l)).join('') +
          '<div class="b8-box"><div class="b8-hd"><span>YO’S TESTING BEAT</span><span>DUCTILE → BRITTLE</span></div>' +
          '<div class="b8-row"><button type="button" class="b8-btn pri" id="b9gasket">' + E(S.gasketBtn) + '</button></div>' +
          '<div class="b8-pfb" id="b9gfb" style="display:none"></div></div></div></div></div>';
        const show = () => { const fb = $('#b9gfb'); fb.style.display = 'block'; fb.className = 'b8-pfb ok'; fb.textContent = S.gasketDone; $('#b9gasket').textContent = 'TAP YO’S FROZEN GASKET AGAIN'; setNext(true, 'Gasket shattered — open Tank Lab.'); };
        $('#b9gasket').onclick = () => { st.gasket = true; saveSt(st); sfx('snap', { vol: 0.9 }); setTimeout(() => sfx('frost', { vol: 0.35 }), 200); show(); };
        if (st.gasket) show(); else setNext(false, 'Listen to Yo, then tap Yo’s frozen gasket.');
        hook.A.plug = () => { if (!st.gasket) $('#b9gasket').click(); };
        sfx('hiss', { vol: 0.35 });
        wireSpeech(F.body); bindScroll($('#b9s1r'));
        return;
      }

      /* ===== STAGES 2 & 3: TANK LAB ===== */
      if (n === 2 || n === 3) {
        const isS3 = n === 3;
        if (!isS3 && st.tab !== 'stress') { st.tab = 'stress'; }
        if (isS3 && st.tab === 'stress') { st.tab = 'tank'; }
        let prog = 1, anim = null, sunAnim = null;
        const tabs = isS3
          ? [['tank', 'TANK: BOIL-OFF & PRESSURE'], ['bulk', 'SHARED BULKHEAD · MUSK STEP 3'], ['proof', '1.5× PROOF TEST']]
          : [['stress', 'STRESS–STRAIN TESTER']];

        function pulled(k, t) { return Object.keys(st.pulled || {}).some(key => { const [kk, tt] = key.split('@'); return kk === k && (t === 20 ? +tt >= 10 : +tt <= -170); }); }
        function stressDone() { return pulled('cs', 20) && pulled('cs', -183) && pulled('ss', -183); }
        function tankDone() { return !!st.sun; }
        function bulkDone() { return !!st.bulk; }
        function proofDone() { return st.proof === 'pass'; }

        function leftHTML() {
          if (!isS3) return '<div id="b9svgwrap">' + stressSvg(st, prog) + '</div>' +
            '<div class="b9-read" id="b9ssread"></div>' +
            '<div class="b8-sfx">' + E(D.stage2.sfxCue) + '</div>';
          if (st.tab === 'bulk') return '<div id="b9svgwrap">' + bulkSvg(st) + '</div><div id="b9bulkstat"></div>';
          return '<div id="b9svgwrap">' + gaugeSvg(st) + '</div><div class="b9-read" id="b9tankread"></div>' +
            '<div class="b8-sfx">' + E(D.stage3.sfxCue) + '</div>';
        }

        function controlsHTML() {
          const matBtns = Object.keys(MATS).map(k => '<button type="button" class="b9-mat' + (st.mat === k ? ' on' : '') + '" data-mat="' + k + '">' + E(MATS[k].name) + '</button>').join('');
          const mliBtns = [0, 5, 10, 20, 30].map(v => '<button type="button" class="b9-tg' + (st.mli === v ? ' on' : '') + '" data-mli="' + v + '">' + v + '</button>').join('');
          let h = '<div class="b9-tabs">' + tabs.map(t => '<button type="button" class="b9-tab' + (st.tab === t[0] ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
          h += '<div class="b8-box"><div class="b9-ctl">';
          h += '<div class="b9-lab full">MATERIAL<div class="b9-mats">' + matBtns + '</div></div>';
          const fc = isS3 ? '' : ' full';
          h += '<div class="b9-lab' + fc + '">TEMPERATURE: <span id="b9tval">' + st.temp + ' °C</span><input type="range" id="b9temp" min="-190" max="20" step="1" value="' + st.temp + '" aria-label="Specimen temperature −190 °C to +20 °C">' +
            '<div class="b9-togs"><button type="button" class="b9-tg" data-settemp="20">ROOM +20 °C</button><button type="button" class="b9-tg" data-settemp="-183">LOX −183 °C</button></div></div>';
          h += '<div class="b9-lab' + fc + '">WALL THICKNESS: <span id="b9wval">' + st.thick + ' mm</span> (2 to 12 mm)<input type="range" id="b9thick" min="2" max="12" step="0.5" value="' + st.thick + '" aria-label="Tank wall thickness 2 mm to 12 mm"></div>';
          if (!isS3) h += '<div class="full b8-row"><button type="button" class="b8-btn pri" id="b9pull">PULL SPECIMEN ▸</button></div>';
          if (isS3) {
            h += '<div class="b9-lab">MLI FOIL LAYERS<div class="b9-togs">' + mliBtns + '</div></div>';
            h += '<div class="b9-lab">CRYOCOOLER: <span id="b9cval">' + st.cooler + ' W</span> (0 to 150 W)<input type="range" id="b9cool" min="0" max="150" step="5" value="' + st.cooler + '" aria-label="Cryocooler watts 0 W to 150 W"></div>';
            h += '<div class="b9-lab">SHARED BULKHEAD<button type="button" class="b9-tg' + (st.bulk ? ' on' : '') + '" id="b9bulktog">' + (st.bulk ? 'SHARED BULKHEAD: ON' : 'SHARED BULKHEAD: OFF') + '</button></div>';
            h += '<div class="b9-lab">SUNLIGHT<button type="button" class="b8-btn' + (st.sun ? '' : ' warn') + '" id="b9sun">' + (st.sun ? 'SUNLIGHT ON THE CLOSED TANK ✓' : 'LET SUNLIGHT WARM THE CLOSED TANK') + '</button></div>';
            h += '<div class="full b8-row"><button type="button" class="b8-btn pri" id="b9proof">RUN 1.5× PROOF TEST</button><span id="b9proofbadge"></span></div>';
          }
          h += '</div></div>';
          return h;
        }

        function storyHTML() {
          if (!isS3) {
            return '<div class="b8-pfb">' + E(D.stage2.toyPlay) + '</div>' + (stressDone() ? D.stage2.lines.map(l => lineHTML(l)).join('') : '<div class="b8-pfb">Pull carbon steel at +20 °C, then at −183 °C, then pull 304L stainless at −183 °C. Earlier pulls stay as dashed curves so you can compare.</div>');
          }
          const S = D.stage3;
          let h = '';
          if (st.sun) {
            h += lineHTML(S.lines[0]);
            h += lineHTML(S.lines[1], '<span class="b9-formula">P · V = n · R · T</span>' + U(S.kayGas));
            h += lineHTML(S.lines[2]) + lineHTML(S.lines[3]);
          } else h += '<div class="b8-pfb">Set the tank up, then press LET SUNLIGHT WARM THE CLOSED TANK and watch the pressure gauge.</div>';
          if (st.bulk) h += '<div class="b8-green" id="b9musk"><b>' + E(S.musk) + '</b><br>' + E(S.muskSub) + '</div>';
          return h;
        }

        function r01HTML() {
          if (!isS3) return '';
          if (!b1ChoseA()) return '<div class="b9-r01 none" id="b9r01" data-r01="na">BUILD 1 PANEL RISK · NOT IN PLAY: Build 1 Option A was not chosen, so no “fewer panels” card is on the board.</div>';
          const c = r01Card();
          const closed = c && /CLOSED/i.test(String(c.state || ''));
          if (closed || st.r01) return '<div class="b9-r01 green" id="b9r01" data-r01="closed">RISK CARD · R-01 · FEWER PANELS LEFT FOR FUEL TANKS · CLOSED (GREEN)</div>';
          if (st.bulk || r01ReducedAlready()) return '<div class="b9-r01 green" id="b9r01" data-r01="mitigated">RISK CARD · R-01 · FEWER PANELS LEFT FOR FUEL TANKS · MITIGATED (' + (st.bulk ? 'SHARED BULKHEAD SAVES 2 PANELS' : 'HERMES SPARES') + ') · NO EXTRA COST</div>';
          return '<div class="b9-r01" id="b9r01" data-r01="open">RISK CARD · R-01 · FEWER PANELS LEFT FOR FUEL TANKS · OPEN (AMBER). The Shared Bulkhead softens it — switch it on.</div>';
        }

        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide"><div class="b8-col">' + leftHTML() + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b9labr">' + controlsHTML() + storyHTML() + r01HTML() + '</div></div></div>';
          refreshReads();
          wire();
          wireSpeech(F.body); bindScroll($('#b9labr'));
          checkNext();
        }

        function refreshReads() {
          if (!isS3) {
            const c = curve(st.mat, st.temp);
            const r = $('#b9ssread');
            if (r) r.innerHTML = '<div class="b9-pill"><small>SPECIMEN</small><b>' + E(MATS[st.mat].name) + '</b></div>' +
              '<div class="b9-pill ' + (c.brittle ? 'bad' : 'ok') + '"><small>BEHAVIOUR</small><b>' + (c.brittle ? 'BRITTLE' : 'DUCTILE · TOUGH') + '</b></div>' +
              '<div class="b9-pill"><small>STRETCH AT BREAK</small><b>' + (c.ef * 100).toFixed(1) + '%</b></div>';
          } else {
            const r = $('#b9tankread');
            if (r) { const pr = proofResult(st); r.innerHTML = '<div class="b9-pill"><small>HEAT LEAK IN</small><b>' + heatIn(st).toFixed(0) + ' W</b></div>' +
              '<div class="b9-pill"><small>WALL HOOP STRESS</small><b>' + hoop(tankPressure(st), st.thick).toFixed(0) + ' MPa</b></div>' +
              '<div class="b9-pill"><small>TANK PRESSURE</small><b>' + Math.round(tankPressure(st)) + ' kPa</b></div>'; }
            const pb = $('#b9proofbadge');
            if (pb) pb.innerHTML = st.proof === 'pass' ? '<span class="b9-badge ok" id="b9proofok">✓ 1.5× PROOF TEST PASSED</span>' : (st.proof === 'fail' ? '<span class="b9-badge bad" id="b9prooffail">✗ PROOF TEST FAILED</span>' : '<span class="b9-badge">PROOF TEST: NOT RUN</span>');
            const bs = $('#b9bulkstat');
            if (bs) bs.innerHTML = st.bulk ? '<div class="b8-green">SHARED BULKHEAD ON · ONE DOME DELETED · 2 STRUCTURAL PANELS SAVED</div>' : '<div class="b9-amber">Two separate end-domes face each other across a gap. Switch SHARED BULKHEAD on to delete one dome.</div>';
          }
        }

        function checkNext() {
          if (!isS3) {
            if (stressDone()) setNext(true, 'Carbon steel vs 304L compared — now warm the closed LOX tank.');
            else setNext(false, 'Pull: carbon steel at +20 °C, carbon steel at −183 °C, and 304L stainless at −183 °C.');
            return;
          }
          const miss = [];
          if (!tankDone()) miss.push('warm the closed tank with sunlight');
          if (!bulkDone()) miss.push('switch on the Shared Bulkhead');
          if (!proofDone()) miss.push('pass the 1.5× proof test with 304L stainless');
          if (!miss.length) setNext(true, 'Tank Lab done — check the LOX tank alarm.');
          else setNext(false, 'Still to do: ' + miss.join(', ') + '.');
        }

        function redrawCurve() { const w = $('#b9svgwrap'); if (w && !isS3) w.innerHTML = stressSvg(st, prog); refreshReads(); }
        function redrawGauge() { const w = $('#b9svgwrap'); if (w && isS3 && st.tab !== 'bulk') w.innerHTML = gaugeSvg(st); refreshReads(); }

        function pull() {
          if (anim) clearInterval(anim);
          prog = 0; sfx('servo', { vol: 0.4 });
          anim = setInterval(() => {
            prog = Math.min(1, prog + 0.05);
            redrawCurve();
            if (prog >= 1) {
              clearInterval(anim); anim = null;
              const c = curve(st.mat, st.temp);
              sfx(c.brittle ? 'snap' : 'thud', { vol: 0.8 });
              if (st.temp >= 10 || st.temp <= -170) st.pulled[st.mat + '@' + st.temp] = true; saveSt(st);
              if (stressDone()) draw(); else checkNext();
            }
          }, 45);
        }

        function wire() {
          $$('[data-tab]').forEach(b => { b.onclick = () => { st.tab = b.dataset.tab; saveSt(st); draw(); }; });
          $$('[data-mat]').forEach(b => { b.onclick = () => { st.mat = b.dataset.mat; prog = 1; saveSt(st); sfx('tap', { vol: 0.4 }); if (!isS3) draw(); else { draw(); } }; });
          $$('[data-settemp]').forEach(b => { b.onclick = () => { st.temp = +b.dataset.settemp; prog = 1; saveSt(st); draw(); }; });
          const t = $('#b9temp'); if (t) t.oninput = () => { st.temp = +t.value; prog = 1; saveSt(st); $('#b9tval').textContent = st.temp + ' °C'; if (!isS3) redrawCurve(); else redrawGauge(); };
          const w = $('#b9thick'); if (w) w.oninput = () => { st.thick = +w.value; st.proof = st.proof === 'pass' && !proofResult(st).pass ? null : st.proof; saveSt(st); $('#b9wval').textContent = st.thick + ' mm'; if (isS3) { redrawGauge(); checkNext(); } };
          const p = $('#b9pull'); if (p) p.onclick = pull;
          $$('[data-mli]').forEach(b => { b.onclick = () => { st.mli = +b.dataset.mli; saveSt(st); sfx('tape', { vol: 0.4 }); draw(); }; });
          const c = $('#b9cool'); if (c) c.oninput = () => { st.cooler = +c.value; saveSt(st); $('#b9cval').textContent = st.cooler + ' W'; redrawGauge(); };
          const bt = $('#b9bulktog'); if (bt) bt.onclick = () => { st.bulk = !st.bulk; saveSt(st); sfx(st.bulk ? 'ok' : 'tap', { vol: 0.6 }); draw(); };
          const su = $('#b9sun'); if (su) su.onclick = () => {
            if (st.sun) return;
            st.sun = true; saveSt(st); sfx('hiss', { vol: 0.6 });
            const target = tankPressure(st); let cur = TANK.p0;
            const save = st.cooler; /* animate needle by temporarily drawing */ 
            sunAnim = setInterval(() => {
              cur += (target - cur) * 0.25 + 1;
              if (cur >= target) { cur = target; clearInterval(sunAnim); sunAnim = null; if (target >= TANK.relief) sfx('alarm', { vol: 0.5 }); draw(); return; }
              const w2 = $('#b9svgwrap'); if (w2 && st.tab !== 'bulk') { const keep = st.sun; w2.innerHTML = gaugeSvg(st).replace('>' + Math.round(target) + ' kPa<', '>' + Math.round(cur) + ' kPa<'); }
            }, 60);
          };
          const pf = $('#b9proof'); if (pf) pf.onclick = () => {
            const r = proofResult(st);
            st.proof = r.pass ? 'pass' : 'fail'; saveSt(st);
            sfx(r.pass ? 'ok' : 'alarm', { vol: 0.6 });
            draw();
            if (!r.pass) { const fb = document.createElement('div'); fb.className = 'b8-pfb bad'; fb.id = 'b9prooffb'; fb.textContent = r.why; const box = $('#b9labr'); if (box) box.insertBefore(fb, box.children[2] || null); }
            else { const fb = document.createElement('div'); fb.className = 'b8-pfb ok'; fb.id = 'b9prooffb'; fb.innerHTML = 'Proof pressure = 1.5 × working pressure<div class="b8-eq-line">p_proof = 1.5 × p_work</div><div class="b8-eq-sub">1.5 × 200 kPa = 300 kPa · wall hoop stress ' + r.s.toFixed(0) + ' MPa, below the design stress ' + r.allow.toFixed(0) + ' MPa (ultimate ÷ 1.5).</div>'; const box = $('#b9labr'); if (box) box.insertBefore(fb, box.children[2] || null); bindScroll(box); }
          };
        }

        hook.A.plug = () => {
          if (!isS3) { ['cs@20', 'cs@-183', 'ss@-183'].forEach(k => st.pulled[k] = true); st.pulled['ss@20'] = true; }
          else { st.sun = true; st.bulk = true; st.mat = 'ss'; if (st.thick < 3) st.thick = 4; st.proof = 'pass'; }
          saveSt(st); draw();
        };
        hook.A.setTemp = v => { st.temp = +v; saveSt(st); draw(); };
        hook.A.setMat = k => { st.mat = k; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STAGE 4: ALARM, DAD MEMORY, MESSAGE LAMP, UNKNOWN UNKNOWNS, ADA CLUE ===== */
      if (n === 4) {
        const S = D.stage4;
        function draw() {
          const crossOk = st.sB && st.cam;
          let right = '';
          right += '<div class="b8-line alarm b9-line"><div class="b9-who"><span>ALARM</span></div><p class="b8-txt">' + E(S.alarm) + '</p></div>';
          right += lineHTML(S.dad);
          right += '<div class="b8-box"><div class="b8-hd"><span>SENSOR A vs SENSOR B LEAK CROSS-CHECK</span><span>' + (st.sealed ? 'SEALED · GREEN' : 'CROSS-CHECK') + '</span></div>' +