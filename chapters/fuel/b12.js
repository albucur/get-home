/* GET HOME · Build 12: Every Gram Counts (Leg 5). Route #/b12/1 .. #/b12/10.
   Canon: Full Game Script Rev 2 (digest "BUILD 12 · Every Gram Counts"). Template: Build 11 (screens, trade-off, Got It, wrap).
   Step 1 hard landing · 2 cargo: 5 spares, Yo's syrup and guitar string wire-lock · 3 manga hoodie + [DAD MEMORY] ·
   4 Toy 12A black-box probe (5 unlabeled units, +6 parts) · 5 parts tally 39 (+4 margin) + Critical Path re-run for Sol 198 ·
   6 J-M4 convertible + Toy 12B staging & rocket equation (Yo 30 kg, hockey stick 0.6 kg) · 7 Euler buckling can (margin 1.8×) ·
   8 trade-off A/B/C · 9 Got It + More notes · 10 wrap + Code Laws #23, #24. */
(function () {
  const D = window.GH_B12;
  if (!D || !window.GH) return;

  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b12';
  const TOTAL = 10;
  const V = 'assets/audio/voice/';
  const fmt = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const f1 = x => fmt(x, 1), f2 = x => fmt(x, 2), f0 = x => fmt(Math.round(x), 0);

  const DEF = () => ({
    locked: false, dadSeen: false,
    sel: 'u1', probe: {}, guess: {}, wrongGuess: {}, salvaged: {}, probeTried: {},
    cp: [], cpBad: false,
    stages: 1, yo: true, stick: true, stTried: {},
    len: 1.0, dia: 4, load: 0, loaded: false, crumpleSeen: false, bkTried: {},
    plan: null, committed: false, gotIt: null, mn: {}, done: false, partsAdded: false, sparesAdded: false
  });
  const loadSt = () => { try { const s = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); ['probe', 'guess', 'wrongGuess', 'salvaged', 'probeTried', 'stTried', 'bkTried', 'mn'].forEach(k => { s[k] = s[k] || {}; }); s.cp = s.cp || []; return s; } catch (e) { return DEF(); } };
  const saveSt = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio && GH.audio.sfx) GH.audio.sfx(n, o); };
  const voice = src => { if (src && GH.audio && GH.audio.voice) GH.audio.voice(V + src); };
  const sayBtn = v => v ? '<button type="button" class="b8-say b12-say" data-say="' + E(v) + '">▶ LISTEN</button>' : '';
  function wireSpeech(root) { root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => voice(b.dataset.say); }); }

  function bindScroll(el) {
    if (!el) return;
    const host = el.parentElement;
    let btn = el._b12more || (host && host.querySelector(':scope > .b12-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b12-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b12more = btn;
    const upd = () => {
      const need = el.scrollHeight - el.clientHeight > 14;
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      btn.classList.toggle('hide', !need || atEnd);
    };
    el.addEventListener('scroll', upd, { passive: true });
    requestAnimationFrame(upd); setTimeout(upd, 150);
  }
  /* left column scrolls with a visible ▼ MORE when wide viewports push content past its bottom (as Build 11 step 3, v16.1) */
  function leftScroll(body) {
    const L = body.querySelector('.b8-grid > .b8-col');
    const chk = () => { if (!L || !L.isConnected || L.classList.contains('b12-lscroll')) return;
      if (L.scrollHeight > L.clientHeight + 2) {
        L.classList.add('b12-lscroll');
        const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'b12-more b12-lmore'; mb.textContent = '\u25bc MORE';
        mb.onclick = () => L.scrollBy({ top: 180, behavior: 'smooth' });
        L.appendChild(mb);
        const upd = () => mb.classList.toggle('hide', L.scrollTop + L.clientHeight >= L.scrollHeight - 10);
        L.addEventListener('scroll', upd, { passive: true }); requestAnimationFrame(upd); setTimeout(upd, 200);
      } };
    chk(); requestAnimationFrame(chk); [120, 400, 1000].forEach(t => setTimeout(chk, t));
    if (L) L.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', chk); });
  }
  function lineHTML(l) {
    let body = U(l.text);
    if (l.formula) body += '<span class="b12-formula" data-formula>' + E(l.formula) + '</span>' + (l.after ? '<span class="b12-after">' + U(l.after) + '</span>' : '');
    return '<div class="b8-line b12-line ' + E(l.cls || '') + '"><div class="b12-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + body + '</p></div>';
  }
  const artHTML = (which, top, sub) => { const a = D.art[which]; return '<div class="b8-art b10-fit b12-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>'; };

  /* ===== TOY 12A: black-box probe ===== */
  const PROBES = [['power', 'POWER'], ['heat', 'HEAT'], ['fluids', 'FLUIDS'], ['signals', 'SIGNALS']];
  const salvagedParts = st => D.stage4.units.reduce((s, u) => s + (st.salvaged[u.id] ? u.parts : 0), 0);
  const allSalvaged = st => D.stage4.units.every(u => st.salvaged[u.id]);

  /* black-box drawing: 5 closed units, the selected one wired to the four probes */
  function bbSvg(st) {
    const units = D.stage4.units;
    let s = '<svg viewBox="0 0 640 540" class="b12-svg" role="img" aria-label="Five unlabeled closed units from the Hermes lander, with power, heat, fluids and signals probes">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="36" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">HERMES LANDER · CLOSED UNITS, NO PLANS</text>';
    units.forEach((u, i) => {
      const x = 30 + i * 120, on = st.sel === u.id, done = !!st.salvaged[u.id];
      s += '<g data-unit="' + u.id + '" class="b12-unit' + (on ? ' on' : '') + '" style="cursor:pointer">';
      s += '<rect x="' + x + '" y="64" width="100" height="120" rx="10" fill="' + (done ? '#0f3b2a' : '#123a5c') + '" stroke="' + (on ? '#ffe09c' : (done ? '#48e09b' : '#9ed8ff')) + '" stroke-width="' + (on ? 5 : 3) + '"/>';
      s += '<circle cx="' + (x + 14) + '" cy="78" r="4" fill="#9ed8ff"/><circle cx="' + (x + 86) + '" cy="78" r="4" fill="#9ed8ff"/><circle cx="' + (x + 14) + '" cy="170" r="4" fill="#9ed8ff"/><circle cx="' + (x + 86) + '" cy="170" r="4" fill="#9ed8ff"/>';
      const known = st.guess[u.id] === u.answer;
      s += '<text x="' + (x + 50) + '" y="' + (known ? 118 : 132) + '" text-anchor="middle" fill="#fff" font-size="30" font-weight="900" font-family="monospace">' + (known ? '' : '?') + '</text>';
      if (known) s += '<text x="' + (x + 50) + '" y="130" text-anchor="middle" fill="#7bffbe" font-size="17" font-weight="900" font-family="monospace">' + E(D.stage4.ids.find(k => k.id === u.answer).name.toUpperCase().replace(' POWER BUS', ' BUS')) + '</text>';
      s += '<text x="' + (x + 50) + '" y="210" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="900" font-family="monospace">' + u.label + '</text>';
      s += '</g>';
    });
    const su = units.find(u => u.id === st.sel) || units[0];
    const pr = st.probe[su.id] || {};
    s += '<rect x="30" y="236" width="580" height="280" rx="12" fill="#061224" stroke="#2c537a" stroke-width="2"/>';
    s += '<text x="320" y="266" text-anchor="middle" fill="#ffe09c" font-size="19" font-weight="900" font-family="monospace">PROBE READINGS · ' + su.label + '</text>';
    PROBES.forEach((p, i) => {
      const y = 286 + i * 54, got = !!pr[p[0]];
      s += '<rect x="50" y="' + y + '" width="130" height="42" rx="8" fill="' + (got ? '#1f4f7a' : '#0a1c33') + '" stroke="#7fb3ff" stroke-width="2"/>';
      s += '<text x="115" y="' + (y + 28) + '" text-anchor="middle" fill="#eaf5ff" font-size="18" font-weight="900" font-family="monospace">' + p[1] + '</text>';
      s += '<line x1="180" y1="' + (y + 21) + '" x2="210" y2="' + (y + 21) + '" stroke="#7fb3ff" stroke-width="3"/>';
      s += '<text x="222" y="' + (y + 28) + '" fill="' + (got ? '#ffffff' : '#8fb0d6') + '" font-size="18" font-weight="700" font-family="monospace">' + (got ? E(su[p[0]]) : '— not probed yet —') + '</text>';
    });
    s += '</svg>';
    return s;
  }

  /* ===== TOY 12B: staging & rocket equation =====
     Δv = v_e · ln(m_wet / m_dry). Two stages: Δv = v_e·ln(m0/m1) + v_e·ln(m2/m3), dropping the empty first stage.
     Tuned numbers (assumption, logged): v_e = 3.7 km/s; needed Δv Mars surface to low orbit ≈ 4.1 km/s (as THE CODE rocket card).
     One stage: dry structure 7,500 kg + 14,000 kg propellant. Two stages: stage 1 1,200 kg + 9,000 kg; stage 2 800 kg + 5,000 kg.
     Payload 2,500 kg, + Yo 30 kg, + hockey stick 0.6 kg. */
  const VE = 3.7, NEED = 4.1, YO_KG = 30, STICK_KG = 0.6;
  function rocket(st) {
    const pay = 2500 + (st.yo ? YO_KG : 0) + (st.stick ? STICK_KG : 0);
    if (st.stages === 1) {
      const dry = 7500 + pay, wet = dry + 14000;
      return { pay, wet, dry, ratio: wet / dry, dv: VE * Math.log(wet / dry), two: false };
    }
    const m0 = 1200 + 9000 + 800 + 5000 + pay, m1 = 1200 + 800 + 5000 + pay;
    const m2 = 800 + 5000 + pay, m3 = 800 + pay;
    const dv1 = VE * Math.log(m0 / m1), dv2 = VE * Math.log(m2 / m3);
    return { pay, m0, m1, m2, m3, dv1, dv2, dv: dv1 + dv2, two: true };
  }
  function rocketSvg(st) {
    const m = rocket(st);
    const ok = m.dv >= NEED;
    let s = '<svg viewBox="0 0 640 548" class="b12-svg" role="img" aria-label="Ascent vehicle drawn as one stage or two stages, with the rocket equation curve">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="150" y="34" text-anchor="middle" fill="#9ed8ff" font-size="21" font-weight="900" font-family="monospace">' + (m.two ? 'TWO STAGES' : 'ONE STAGE') + '</text>';
    /* rocket drawing */
    const cx = 150;
    s += '<polygon points="' + cx + ',56 ' + (cx - 34) + ',112 ' + (cx + 34) + ',112" fill="#d7e6f5" stroke="#9ed8ff" stroke-width="2"/>';
    s += '<rect x="' + (cx - 18) + '" y="80" width="36" height="20" rx="4" fill="#3fb6e8"/>';
    if (!m.two) {
      s += '<rect x="' + (cx - 40) + '" y="112" width="80" height="330" rx="6" fill="#1d4f7a" stroke="#9ed8ff" stroke-width="3"/>';
      s += '<rect x="' + (cx - 34) + '" y="150" width="68" height="250" fill="#2f7fb8" opacity=".8"/>';
      s += '<text x="' + cx + '" y="280" text-anchor="middle" fill="#fff" font-size="19" font-weight="900" font-family="monospace">PROPELLANT</text>';
      s += '<text x="' + cx + '" y="425" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">14,000 KG</text>';
    } else {
      s += '<rect x="' + (cx - 58) + '" y="112" width="116" height="140" rx="6" fill="#1d4f7a" stroke="#9ed8ff" stroke-width="3"/>';
      s += '<text x="' + cx + '" y="180" text-anchor="middle" fill="#fff" font-size="19" font-weight="900" font-family="monospace">STAGE 2</text>';
      s += '<text x="' + cx + '" y="206" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">5,000 KG</text>';
      s += '<rect x="' + (cx - 62) + '" y="262" width="124" height="180" rx="6" fill="#173e63" stroke="#ffb45c" stroke-width="3" stroke-dasharray="8 5"/>';
      s += '<text x="' + cx + '" y="345" text-anchor="middle" fill="#fff" font-size="19" font-weight="900" font-family="monospace">STAGE 1</text>';
      s += '<text x="' + cx + '" y="371" text-anchor="middle" fill="#ffd9a8" font-size="18" font-weight="800" font-family="monospace">9,000 KG</text>';
      s += '<text x="' + cx + '" y="512" text-anchor="middle" fill="#ffd9a8" font-size="18" font-weight="800" font-family="monospace">STAGE 1 DROPPED WHEN EMPTY</text>';
    }
    s += '<polygon points="' + (cx - 40) + ',' + (m.two ? 442 : 442) + ' ' + (cx - 56) + ',486 ' + (cx - 24) + ',486" fill="#8b95ab"/>';
    s += '<polygon points="' + (cx + 40) + ',442 ' + (cx + 56) + ',486 ' + (cx + 24) + ',486" fill="#8b95ab"/>';
    s += '<text x="' + cx + '" y="' + (m.two ? 536 : 520) + '" text-anchor="middle" fill="#ffe09c" font-size="18" font-weight="900" font-family="monospace">PAYLOAD ' + f1(m.pay) + ' KG</text>';
    /* curve: Δv/v_e = ln(ratio) */
    const X0 = 330, Y0 = 440, W = 280, H = 360, RMAX = 8, VMAX = Math.log(RMAX);
    const px = r => X0 + (r - 1) / (RMAX - 1) * W, py = v => Y0 - v / VMAX * H;
    s += '<text x="' + (X0 + W / 2) + '" y="34" text-anchor="middle" fill="#9ed8ff" font-size="21" font-weight="900" font-family="monospace">ROCKET EQUATION CURVE</text>';
    s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#9ed8ff" stroke-width="2"/>';
    s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + (Y0 - H) + '" stroke="#9ed8ff" stroke-width="2"/>';
    let path = '';
    for (let r = 1; r <= RMAX; r += 0.1) path += (path ? 'L' : 'M') + px(r).toFixed(1) + ',' + py(Math.log(r)).toFixed(1) + ' ';
    s += '<path d="' + path + '" fill="none" stroke="#ffe09c" stroke-width="4"/>';
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(r => { s += '<text x="' + px(r) + '" y="' + (Y0 + 22) + '" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">' + r + '</text>'; });
    s += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + 46) + '" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">MASS RATIO m_wet ÷ m_dry</text>';
    [0, 1, 2].forEach(v => { s += '<text x="' + (X0 - 8) + '" y="' + (py(v) + 5) + '" text-anchor="end" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">' + v + '</text>'; });
    s += '<text x="' + (X0 + 6) + '" y="' + (Y0 - H - 10) + '" text-anchor="start" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">Δv / v_e</text>';
    const yn = py(NEED / VE);
    s += '<line x1="' + X0 + '" y1="' + yn + '" x2="' + (X0 + W) + '" y2="' + yn + '" stroke="#7bffbe" stroke-width="2" stroke-dasharray="6 5"/>';
    s += '<text x="' + (X0 + W - 4) + '" y="' + (yn - 8) + '" text-anchor="end" fill="#7bffbe" font-size="17" font-weight="900" font-family="monospace">NEEDED ' + NEED + ' KM/S</text>';
    if (!m.two) {
      s += '<circle cx="' + px(m.ratio) + '" cy="' + py(Math.log(m.ratio)) + '" r="10" fill="' + (ok ? '#48e09b' : '#ff7e75') + '" stroke="#fff" stroke-width="2"/>';
    } else {
      const r1 = m.m0 / m.m1, r2 = m.m2 / m.m3;
      s += '<circle cx="' + px(r1) + '" cy="' + py(Math.log(r1)) + '" r="9" fill="#ffb45c" stroke="#fff" stroke-width="2"/>';
      s += '<circle cx="' + px(r2) + '" cy="' + py(Math.log(r2)) + '" r="9" fill="#ffb45c" stroke="#fff" stroke-width="2"/>';
      s += '<circle cx="' + px(Math.exp(m.dv / VE)) + '" cy="' + py(m.dv / VE) + '" r="11" fill="#48e09b" stroke="#fff" stroke-width="2"/>';
      s += '<text x="' + (px(Math.exp(m.dv / VE)) + 14) + '" y="' + (py(m.dv / VE) + 6) + '" fill="#7bffbe" font-size="17" font-weight="900" font-family="monospace">BOTH STAGES</text>';
    }
    s += '</svg>';
    return s;
  }

  /* ===== STEP 7: Euler buckling =====
     P_cr = π² · E · I / L². Thin-walled tube I ≈ π · r³ · t (t = 0.415 mm, thin can wall). Tuned numbers (assumption, logged):
     design leg L = 1.0 m, tube outer diameter 4 cm → P_cr ≈ 7.2 kN; design load 4.0 kN → margin 1.8×. E = 70 GPa (aluminium). */
  const E_AL = 70e9, T_WALL = 0.000415, DESIGN_LOAD = 4000;
  function buck(st) {
    const r = st.dia / 200, I = Math.PI * Math.pow(r, 3) * T_WALL;
    const pcr = Math.PI * Math.PI * E_AL * I / (st.len * st.len);
    return { I, pcr, margin: pcr / DESIGN_LOAD, crumples: st.loaded && DESIGN_LOAD >= pcr };
  }
  function buckSvg(st) {
    const m = buck(st);
    let s = '<svg viewBox="0 0 640 540" class="b12-svg" role="img" aria-label="A thin column test: an empty can or tube under a load, showing whether it holds or crumples">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="36" text-anchor="middle" fill="#9ed8ff" font-size="22" font-weight="900" font-family="monospace">COLUMN BUCKLING TEST · THIN TUBE LEG</text>';
    const base = 470, hpx = 120 + (st.len - 0.5) / 1.5 * 220, top = base - hpx, wpx = 26 + (st.dia - 2) / 6 * 60, cx = 200;
    const col = m.crumples ? '#ff7e75' : (st.loaded ? '#48e09b' : '#d7e6f5');
    if (!m.crumples) {
      s += '<rect x="' + (cx - wpx / 2) + '" y="' + top + '" width="' + wpx + '" height="' + hpx + '" fill="#9fb3c8" stroke="' + col + '" stroke-width="4"/>';
      s += '<ellipse cx="' + cx + '" cy="' + top + '" rx="' + (wpx / 2) + '" ry="8" fill="#c9d6e3" stroke="' + col + '" stroke-width="3"/>';
    } else {
      const mid = (top + base) / 2;
      s += '<path d="M' + (cx - wpx / 2) + ',' + top + ' L' + (cx + wpx / 2 + 8) + ',' + (top + 10) + ' L' + (cx - wpx / 2 - 26) + ',' + (mid - 20) + ' L' + (cx + wpx / 2 + 30) + ',' + mid + ' L' + (cx - wpx / 2 - 10) + ',' + (mid + 30) + ' L' + (cx + wpx / 2) + ',' + base + ' L' + (cx - wpx / 2) + ',' + base + ' Z" fill="#9fb3c8" stroke="#ff7e75" stroke-width="4"/>';
    }
    /* load block */
    const ly = m.crumples ? top + 40 : top - 46;
    s += '<rect x="' + (cx - 70) + '" y="' + (st.loaded ? ly : ly - 40) + '" width="140" height="40" rx="6" fill="#3a4d66" stroke="#ffe09c" stroke-width="3"/>';
    s += '<text x="' + cx + '" y="' + ((st.loaded ? ly : ly - 40) + 27) + '" text-anchor="middle" fill="#ffe09c" font-size="20" font-weight="900" font-family="monospace">LOAD ' + f1(DESIGN_LOAD / 1000) + ' KN</text>';
    s += '<rect x="60" y="' + base + '" width="280" height="16" fill="#2c537a"/>';
    s += '<text x="' + cx + '" y="515" text-anchor="middle" fill="#cfe6ff" font-size="19" font-weight="900" font-family="monospace">L = ' + f2(st.len) + ' M · TUBE Ø ' + f1(st.dia) + ' CM</text>';
    /* readouts */
    s += '<rect x="370" y="70" width="250" height="400" rx="12" fill="#061224" stroke="#2c537a" stroke-width="2"/>';
    const rows = [
      ['BUCKLING LOAD P_cr', f2(m.pcr / 1000) + ' kN', '#ffe09c'],
      ['DESIGN LOAD', f1(DESIGN_LOAD / 1000) + ' kN', '#eaf5ff'],
      ['MARGIN P_cr ÷ LOAD', f2(m.margin) + '×', m.margin >= 1 ? '#7bffbe' : '#ff7e75']
    ];
    rows.forEach((r, i) => {
      const y = 110 + i * 90;
      s += '<text x="495" y="' + y + '" text-anchor="middle" fill="#cfe6ff" font-size="19" font-weight="900" font-family="monospace">' + r[0] + '</text>';
      s += '<text x="495" y="' + (y + 40) + '" text-anchor="middle" fill="' + r[2] + '" font-size="34" font-weight="900" font-family="monospace">' + r[1] + '</text>';
    });
    s += '<text x="495" y="425" text-anchor="middle" fill="' + (m.crumples ? '#ff7e75' : (st.loaded ? '#7bffbe' : '#cfe6ff')) + '" font-size="20" font-weight="900" font-family="monospace">' + (m.crumples ? '✗ BUCKLED · THE CAN CRUMPLES' : (st.loaded ? '✓ HOLDS · NO BUCKLING' : 'PRESS LOAD THE CAN')) + '</text>';
    s += '</svg>';
    return s;
  }

  /* ===== SCREEN ===== */
  GH.screen('b12', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'b12-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b12/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b12/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b12', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      /* ===== STEP 1: HERMES HARD LANDING ===== */
      if (n === 1) {
        const S = D.stage1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('landing', S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div><div class="b12-fact" id="b12fact">' + E(S.fact) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b12s1r">' + S.lines.map(lineHTML).join('') + '</div></div></div>';
        setNext(true, 'Drive out to Hermes and open the crates.');
        bindScroll($('#b12s1r')); wireSpeech(F.body); leftScroll(F.body);
        sfx('thud', { vol: 0.8 }); setTimeout(() => sfx('wind', { vol: 0.35 }), 700);
        return;
      }

      /* ===== STEP 2: CARGO DAMAGE · 5 SPARES · SYRUP & GUITAR STRING WIRE-LOCK ===== */
      if (n === 2) {
        const S = D.stage2;
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('landing', S.badgeTop, S.badgeSub) +
            '<div class="b8-sfx">' + E(S.sfxCue) + '</div>' +
            '<div class="b12-board" id="b12tally"><div class="b12-boardhd">CARGO CHECK · HERMES</div>' + S.tally.map(x => '<div class="b12-boardrow"><span>' + E(x) + '</span></div>').join('') + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b12s2r">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-row"><button type="button" class="b8-btn' + (st.locked ? '' : ' pri') + '" id="b12lock"' + (st.locked ? ' disabled' : '') + '>' + E(S.lockBtn) + '</button></div>' +
            (st.locked ? '<div class="b12-lock ok" id="b12lockdone">' + E(S.lockDone) + '</div>' : '') + '</div></div></div>';
          $('#b12lock').onclick = () => { st.locked = true; saveSt(st); sfx('snap', { vol: 0.6 }); draw(); };
          setNext(st.locked, st.locked ? 'Latch secured — check the last crate.' : 'Wire-lock the bent latch with Yo’s guitar string.');
          bindScroll($('#b12s2r')); wireSpeech(F.body); leftScroll(F.body);
        }
        hook.A.plug = () => { st.locked = true; saveSt(st); draw(); };
        draw();
        sfx('clang', { vol: 0.4 });
        return;
      }

      /* ===== STEP 3: MANGA HOODIE PAYOFF + [DAD MEMORY] ADAPT AND OVERCOME ===== */
      if (n === 3) {
        const S = D.stage3;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('hoodie', S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div><div class="b12-tag" id="b12tag">' + E(S.tag) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b12s3r">' + S.lines.map(lineHTML).join('') +
          '<div class="b12-dadcard" id="b12dadcard">★ ' + E(S.card) + '</div></div></div></div>';
        if (!st.dadSeen) { st.dadSeen = true; saveSt(st); if (GH.fileNotes) GH.fileNotes(['b12_dad_adapt'], true); }
        setNext(true, 'Open Toy 12A, the black-box probe.');
        bindScroll($('#b12s3r')); wireSpeech(F.body); leftScroll(F.body);
        sfx('chime', { vol: 0.5 });
        return;
      }

      /* ===== STEP 4: TOY 12A BLACK-BOX PROBE ===== */
      if (n === 4) {
        const S = D.stage4;
        const unit = () => S.units.find(u => u.id === st.sel) || S.units[0];
        const probedAll = u => PROBES.every(p => (st.probe[u.id] || {})[p[0]]);
        function panel() {
          const u = unit(), known = st.guess[u.id] === u.answer, done = !!st.salvaged[u.id];
          let h = '<div class="b8-hd"><span>TOY 12A · BLACK-BOX PROBE</span><span>' + u.label + '</span></div>';
          h += '<div class="b12-units">' + S.units.map(x => '<button type="button" class="b8-btn b12-ubtn' + (st.sel === x.id ? ' on' : '') + (st.salvaged[x.id] ? ' ok' : '') + '" data-unit="' + x.id + '">' + (st.salvaged[x.id] ? '✓ ' : '') + x.label + '</button>').join('') + '</div>';
          h += '<div class="b12-probes">' + PROBES.map(p => '<button type="button" class="b8-btn' + ((st.probe[u.id] || {})[p[0]] ? ' on' : '') + '" data-probe="' + p[0] + '">PROBE ' + p[1] + '</button>').join('') + '</div>';
          if (probedAll(u)) {
            h += '<div class="b12-ask">What does ' + u.label + ' do?</div><div class="b12-ids">' + S.ids.map(k => '<button type="button" class="b8-btn b12-id' + (known && k.id === u.answer ? ' ok' : '') + (st.wrongGuess[u.id] === k.id ? ' bad' : '') + '" data-guess="' + k.id + '"' + (known ? ' disabled' : '') + '>' + E(k.name) + '</button>').join('') + '</div>';
          } else h += '<div class="b12-ask">Probe all four: power, heat, fluids and signals.</div>';
          if (known) h += '<div class="b12-lock ok" id="b12why">✓ ' + E(u.why) + '</div>';
          if (st.wrongGuess[u.id] && !known) { const g = S.ids.find(k => k.id === st.wrongGuess[u.id]); h += '<div class="b12-lock bad" id="b12wrong">✗ Not ' + E(g ? g.name.toLowerCase() : '') + '. Read the four probes again.</div>'; }
          if (known && !done) h += '<div class="b8-row"><button type="button" class="b8-btn pri" id="b12salv">SALVAGE ' + u.label + '</button></div>';
          if (done) h += '<div class="b12-lock ok" id="b12salvdone">✓ ' + u.label + ' SALVAGED · +' + u.parts + ' PART' + (u.parts === 1 ? '' : 'S') + '</div>';
          h += '<div class="b12-tried" id="b12salvsum">SALVAGED PARTS: ' + salvagedParts(st) + ' OF 6 · UNITS IDENTIFIED: ' + S.units.filter(x => st.salvaged[x.id]).length + ' OF 5</div>';
          return h;
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b12-toy"><div class="b8-col"><div class="b12-svgwrap" id="b12bb">' + bbSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b12s4r">' + S.intro.map(lineHTML).join('') +
            '<div class="b8-box" id="b12bbctl">' + panel() + '</div><p class="b8-sub">' + E(S.toyPlay) + '</p>' +
            (allSalvaged(st) ? lineHTML(S.after) : '') + '</div></div></div>';
          wire(); check(); bindScroll($('#b12s4r')); wireSpeech(F.body);
        }
        function refresh() { $('#b12bb').innerHTML = bbSvg(st); $('#b12bbctl').innerHTML = panel(); wire(); check(); bindScroll($('#b12s4r')); }
        function check() {
          const ok = allSalvaged(st);
          setNext(ok, ok ? 'Six parts salvaged — count the parts and re-run the critical path.' : 'Probe, identify and salvage all five closed units.');
        }
        function wire() {
          $$('[data-unit]').forEach(b => { b.onclick = () => { st.sel = b.dataset.unit; saveSt(st); sfx('tap', { vol: 0.5 }); refresh(); }; });
          $$('[data-probe]').forEach(b => { b.onclick = () => { const u = unit(); st.probe[u.id] = st.probe[u.id] || {}; st.probe[u.id][b.dataset.probe] = true; saveSt(st); sfx('beep', { vol: 0.4 }); refresh(); }; });
          $$('[data-guess]').forEach(b => { b.onclick = () => { const u = unit(); if (b.dataset.guess === u.answer) { st.guess[u.id] = u.answer; st.wrongGuess[u.id] = null; sfx('ok', { vol: 0.6 }); } else { st.wrongGuess[u.id] = b.dataset.guess; sfx('beep'); } saveSt(st); refresh(); }; });
          const sv = $('#b12salv'); if (sv) sv.onclick = () => { const u = unit(); st.salvaged[u.id] = true; saveSt(st); sfx('servo', { vol: 0.6 }); const nx = S.units.find(x => !st.salvaged[x.id]); if (nx) st.sel = nx.id; saveSt(st); draw(); };
        }
        hook.A.plug = () => { S.units.forEach(u => { st.probe[u.id] = { power: true, heat: true, fluids: true, signals: true }; st.guess[u.id] = u.answer; st.salvaged[u.id] = true; }); saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 5: PARTS TALLY + CRITICAL PATH RE-RUN ===== */
      if (n === 5) {
        const S = D.stage5;
        if (!st.partsAdded) { const b = GH.state(); GH.saveState({ time: b.time, mat: b.mat + 11 }); st.partsAdded = true; saveSt(st); }
        const jobs = S.jobs;
        /* scrambled display order (fixed), so the chain is not already in order */
        const ORDER = ['hop', 'cargo', 'launch', 'stack', 'climb', 'salvage'];
        const cpDone = () => st.cp.length === jobs.length;
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b12-board b12-ledger" id="b12ledger"><div class="b12-boardhd">' + E(S.badgeTop) + '</div>' + S.ledger.map(x => '<div class="b12-boardrow big"><span>' + E(x) + '</span></div>').join('') + '</div>' +
            '<div class="b8-scroll b12-l5" id="b12s5l">' + S.lines.map(lineHTML).join('') + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b12s5r"><div class="b8-hd b12-hd2"><span>' + E(S.cpTitle) + '</span><span>' + E(S.cpHint) + '</span></div>' +
            '<div class="b12-cp" id="b12cp">' + ORDER.map(id => { const j = jobs.find(x => x.id === id); const i = st.cp.indexOf(id); return '<button type="button" class="b12-job' + (i >= 0 ? ' on' : '') + '" data-job="' + id + '"' + (i >= 0 || cpDone() ? ' disabled' : '') + '><span class="b12-jn">' + (i >= 0 ? (i + 1) + '. ' : '') + E(j.label) + '</span><small>' + E(j.sol) + '</small></button>'; }).join('') + '</div>' +
            '<div class="b12-chainline" id="b12cpline">' + (st.cp.length ? st.cp.map(id => E(jobs.find(x => x.id === id).label)).join(' → ') : 'No jobs linked yet.') + '</div>' +
            (st.cpBad ? '<div class="b12-lock bad" id="b12cpbad">✗ Not yet. That job needs an earlier one first.</div>' : '') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b12cpreset">↺ START THE CHAIN AGAIN</button></div>' +
            (cpDone() ? '<div class="b12-lock ok" id="b12cpdone">' + E(S.cpDone) + '</div>' : '') + '</div></div></div>';
          $$('[data-job]').forEach(b => { b.onclick = () => { const id = b.dataset.job; if (jobs[st.cp.length].id === id) { st.cp.push(id); st.cpBad = false; sfx(cpDone() ? 'ok' : 'relay', { vol: 0.5 }); } else { st.cpBad = true; sfx('beep'); } saveSt(st); draw(); }; });
          $('#b12cpreset').onclick = () => { st.cp = []; st.cpBad = false; saveSt(st); draw(); };
          setNext(cpDone(), cpDone() ? 'Critical path re-run — now the mass budget.' : 'Link the critical-path jobs in order, ending with the Sol 198 launch.');
          bindScroll($('#b12s5r')); bindScroll($('#b12s5l')); wireSpeech(F.body);
        }
        hook.A.plug = () => { st.cp = jobs.map(j => j.id); st.cpBad = false; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 6: J-M4 CONVERTIBLE + TOY 12B STAGING & ROCKET EQUATION ===== */
      if (n === 6) {
        const S = D.stage6;
        const TT = ['stages', 'yo', 'stick'];
        const triedAll = () => TT.every(k => st.stTried[k]);
        function controls() {
          const m = rocket(st), ok = m.dv >= NEED;
          let h = '<div class="b12-seg"><span class="b12-sl">STAGING</span><div class="b8-row"><button type="button" class="b8-btn' + (st.stages === 1 ? ' on' : '') + '" data-stages="1">1 STAGE</button><button type="button" class="b8-btn' + (st.stages === 2 ? ' on' : '') + '" data-stages="2">2 STAGES</button></div></div>';
          h += '<div class="b12-seg"><span class="b12-sl">PAYLOAD</span><div class="b8-row"><button type="button" class="b8-btn' + (st.yo ? ' on' : '') + '" id="b12yo">' + (st.yo ? '✓ ' : '') + 'YO ABOARD · 30 KG</button><button type="button" class="b8-btn' + (st.stick ? ' on' : '') + '" id="b12stick">' + (st.stick ? '✓ ' : '') + 'HOCKEY STICK · 0.6 KG</button></div></div>';
          h += '<div class="b12-eq"><span class="b12-eql">Δv = v_e · ln(m_wet / m_dry)</span>';
          if (!m.two) {
            h += '<span class="b12-eqs" id="b12sub">Δv = ' + VE + ' km/s · ln(' + f0(m.wet) + ' kg / ' + f0(m.dry) + ' kg) = ' + VE + ' · ln(' + f2(m.ratio) + ') = ' + f2(m.dv) + ' km/s</span>';
          } else {
            h += '<span class="b12-eqs" id="b12sub">Stage 1: ' + VE + ' · ln(' + f0(m.m0) + ' / ' + f0(m.m1) + ') = ' + f2(m.dv1) + ' km/s</span>';
            h += '<span class="b12-eqs">Stage 2 (first stage dropped): ' + VE + ' · ln(' + f0(m.m2) + ' / ' + f0(m.m3) + ') = ' + f2(m.dv2) + ' km/s</span>';
            h += '<span class="b12-eqs">Total Δv = ' + f2(m.dv1) + ' + ' + f2(m.dv2) + ' = ' + f2(m.dv) + ' km/s</span>';
          }
          h += '</div>';
          h += '<div class="b12-stats"><div class="b12-stat"><small>PAYLOAD</small><b id="b12pay">' + f1(m.pay) + ' kg</b></div><div class="b12-stat ' + (ok ? 'ok' : 'bad') + '"><small>TOTAL Δv</small><b id="b12dv">' + f2(m.dv) + ' km/s</b></div></div>';
          h += '<div class="b12-lock ' + (ok ? 'ok' : 'bad') + '" id="b12dvstat">' + (ok ? '✓ Δv ' + f2(m.dv) + ' KM/S REACHES THE ' + NEED + ' KM/S NEEDED FOR LOW MARS ORBIT' : '✗ Δv ' + f2(m.dv) + ' KM/S IS SHORT OF THE ' + NEED + ' KM/S NEEDED FOR LOW MARS ORBIT') + '</div>';
          if (!st.stick) h += '<div class="b12-lock ok" id="b12sticknote">HOCKEY STICK (0.6 KG) LEFT ON MARS</div>';
          h += '<div class="b12-tried" id="b12sttried">Controls tried: ' + [['stages', 'staging'], ['yo', 'Yo 30 kg'], ['stick', 'hockey stick']].map(t => '<span class="' + (st.stTried[t[0]] ? 'ok' : '') + '">' + (st.stTried[t[0]] ? '✓ ' : '○ ') + t[1] + '</span>').join(' · ') + '</div>';
          return h;
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b12-toy"><div class="b8-col"><div class="b12-svgwrap" id="b12rk">' + rocketSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b12s6r">' + S.joke.map(lineHTML).join('') +
            '<div class="b8-box" id="b12rkctl"><div class="b8-hd"><span>TOY 12B · STAGING &amp; ROCKET EQUATION</span><span>1 VS 2 STAGES</span></div>' + controls() + '</div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p>' + (st.stTried.yo ? lineHTML(S.yo) : '') + (st.stTried.stick && !st.stick ? lineHTML(S.stick) : '') + '</div></div></div>';
          wire(); check(); bindScroll($('#b12s6r')); wireSpeech(F.body);
        }
        function check() {
          const ok = triedAll() && st.stages === 2;
          setNext(ok, ok ? 'Staged and counted — now the landing legs.' : (!triedAll() ? 'Try every Toy 12B control: staging, Yo and the hockey stick.' : 'Switch to 2 stages and compare.'));
        }
        function wire() {
          $$('[data-stages]').forEach(b => { b.onclick = () => { st.stages = +b.dataset.stages; st.stTried.stages = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          const y = $('#b12yo'); if (y) y.onclick = () => { st.yo = !st.yo; st.stTried.yo = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); };
          const k = $('#b12stick'); if (k) k.onclick = () => { st.stick = !st.stick; st.stTried.stick = true; saveSt(st); sfx(st.stick ? 'tap' : 'ok', { vol: 0.5 }); draw(); };
        }
        hook.A.plug = () => { st.stages = 2; st.stick = false; st.stTried = { stages: 1, yo: 1, stick: 1 }; saveSt(st); draw(); };
        draw();
        return;
      }

      /* pop-up label: show the card title, never the internal storage key (as Build 10 popupRisk) */
  const popCard = c => (c && !c.code) ? Object.assign({}, c, { id: String(c.title || '').toUpperCase(), code: '' }) : c;

  /* ===== STEP 7: EULER BUCKLING · THE CAN CRUMPLES · MARGIN 1.8× ===== */
      if (n === 7) {
        const S = D.stage7;
        const BT = ['len', 'dia', 'load'];
        const triedAll = () => BT.every(k => st.bkTried[k]);
        function controls() {
          const m = buck(st);
          return '<div class="b12-ctl"><label class="b12-sl" for="b12len"><span>COLUMN LENGTH L (0.5 TO 2.0 M)</span><b id="b12lenv">' + f2(st.len) + ' m</b></label><input type="range" id="b12len" min="0.5" max="2" step="0.1" value="' + st.len + '" aria-label="Column length 0.5 to 2.0 m"></div>' +
            '<div class="b12-ctl"><label class="b12-sl" for="b12dia"><span>TUBE OUTER DIAMETER (2 TO 8 CM)</span><b id="b12diav">' + f1(st.dia) + ' cm</b></label><input type="range" id="b12dia" min="2" max="8" step="0.5" value="' + st.dia + '" aria-label="Tube outer diameter 2 to 8 cm"></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b12load">' + (st.loaded ? '↺ RELEASE THE LOAD' : '▼ LOAD THE CAN · ' + f1(DESIGN_LOAD / 1000) + ' KN') + '</button></div>' +
            '<div class="b12-eq"><span class="b12-eql">P_cr = π² · E · I / L²</span><span class="b12-eqs">Longer column → weaker as 1 / L². Wider tube → much stiffer.</span></div>' +
            '<div class="b12-stats"><div class="b12-stat"><small>BUCKLING LOAD P_cr</small><b>' + f2(m.pcr / 1000) + ' kN</b></div><div class="b12-stat ' + (m.margin >= 1 ? 'ok' : 'bad') + '"><small>MARGIN</small><b id="b12margin">' + f2(m.margin) + '×</b></div></div>' +
            (Math.abs(st.len - 1) < 0.001 && Math.abs(st.dia - 4) < 0.001 ? '<div class="b12-lock ok" id="b12design">DESIGN LEG: L = 1.0 M · TUBE Ø 4 CM · MARGIN ' + f2(m.margin) + '×</div>' : '') +
            '<div class="b12-tried" id="b12bktried">Controls tried: ' + [['len', 'length'], ['dia', 'tube width'], ['load', 'load']].map(t => '<span class="' + (st.bkTried[t[0]] ? 'ok' : '') + '">' + (st.bkTried[t[0]] ? '✓ ' : '○ ') + t[1] + '</span>').join(' · ') + (st.crumpleSeen ? ' · <span class="ok">✓ crumple seen</span>' : '') + '</div>';
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b12-toy"><div class="b8-col"><div class="b12-svgwrap" id="b12bk">' + buckSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b12s7r">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box" id="b12bkctl"><div class="b8-hd"><span>TOY 12C · BUCKLING CAN</span><span>EULER’S COLUMN</span></div>' + controls() + '</div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          wire(); check(); bindScroll($('#b12s7r')); wireSpeech(F.body);
        }
        function check() {
          const ok = triedAll() && st.crumpleSeen;
          setNext(ok, ok ? 'Buckling seen — weigh the mass trade-off.' : (!st.crumpleSeen ? 'Make the can crumple once: lengthen it or narrow the tube, then load it.' : 'Try every buckling control: length, tube width and load.'));
        }
        function wire() {
          [['#b12len', 'len'], ['#b12dia', 'dia']].forEach(([s, k]) => { const el = $(s); if (el) el.oninput = () => { st[k] = +el.value; st.bkTried[k] = true; const m = buck(st); if (m.crumples && !st.crumpleSeen) { st.crumpleSeen = true; sfx('clang', { vol: 0.7 }); } saveSt(st); draw(); }; });
          const b = $('#b12load'); if (b) b.onclick = () => { st.loaded = !st.loaded; st.bkTried.load = true; const m = buck(st); if (m.crumples) { st.crumpleSeen = true; sfx('clang', { vol: 0.8 }); } else sfx(st.loaded ? 'thud' : 'tap', { vol: 0.5 }); saveSt(st); draw(); };
        }
        hook.A.plug = () => { st.bkTried = { len: 1, dia: 1, load: 1 }; st.crumpleSeen = true; st.len = 1; st.dia = 4; st.loaded = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 8: TRADE-OFF A/B/C + RISK CARDS ===== */
      if (n === 8) {
        const S = D.stage8;
        function draw(openPopup) {
          const cur = S.options.find(o => o.k === st.plan);
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('landing', S.badgeTop, S.badgeSub) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b12s8r"><div class="b8-hd"><span>TRADE-OFF · ASCENT MASS</span><span>RISK CARDS</span></div>' +
            lineHTML(S.kay) +
            '<div class="b8-trade">' + S.options.map(o => '<button type="button" class="b8-opt' + (st.plan === o.k ? ' sel' : '') + '" data-plan="' + o.k + '"' + (st.committed ? ' disabled' : '') + '><div class="ohd b12-ohd"><span class="b12-oname">' + E(String(o.name).split(' · ')[0]) + '</span><span class="otag b12-otag">' + String(o.cost).split(' · ').map(E).join('<br>') + '</span><span class="b12-osub">' + E(String(o.name).split(' · ').slice(1).join(' · ')) + '</span></div><div class="osum">' + E(o.desc) + '</div></button>').join('') + '</div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b12commit"' + (st.committed ? ' disabled' : '') + '>' + (st.committed ? 'BUILD COMMITTED ✓' : 'COMMIT BUILD') + '</button>' +
            (st.committed && st.plan !== 'C' ? '<button type="button" class="b8-btn" id="b12vrisk">VIEW RISK CARD</button>' : '') + '</div>' +
            (st.committed && cur ? '<div class="' + (cur.k === 'A' ? 'b8-green' : 'b12-amber') + '" id="b12cstat">✓ COMMITTED ' + E(cur.name) + (cur.k === 'A' ? ' · Mass risk REDUCED · extra propellant for the Argo.' : (cur.k === 'B' ? ' · OPEN Risk Card logged: “Razor-thin delta-v margin” (R-11).' : ' · Discussed static trade-off: eats 15 kg of Argo fuel margin.')) + '</div>' : '') +
            '</div></div></div>';
          $$('[data-plan]').forEach(b => { b.onclick = () => { if (st.committed) return; st.plan = b.dataset.plan; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $('#b12commit').onclick = () => {
            if (!st.plan) { sfx('beep'); setNext(false, 'Pick Option A, B, or C first.'); return; }
            st.committed = true; saveSt(st);
            const o = S.options.find(x => x.k === st.plan);
            if (GH.addRisk) {
              ['b12_mass_a', 'b12_dv_margin', 'b12_opt_c'].forEach(id => { GH.removeRisk && GH.removeRisk(id); });
              if (o.k !== 'C') GH.addRisk(o.card);
            }
            sfx('ok'); draw(true);
          };
          if ($('#b12vrisk')) $('#b12vrisk').onclick = () => { const o = S.options.find(x => x.k === st.plan); if (o && GH.openRiskPopup) GH.openRiskPopup(popCard(o.card)); };
          if (openPopup && cur && cur.k !== 'C' && GH.openRiskPopup) GH.openRiskPopup(popCard(cur.card));
          setNext(!!st.committed, st.committed ? 'Build committed — file your Got It notes.' : 'Choose a mass plan and commit it.');
          bindScroll($('#b12s8r')); wireSpeech(F.body); leftScroll(F.body);
        }
        hook.A.plug = () => { if (!st.committed) { st.plan = st.plan || 'A'; saveSt(st); $('#b12commit').click(); } };
        draw(false);
        return;
      }

      /* ===== STEP 9: GOT IT + MORE FOR MY NOTES ===== */
      if (n === 9) {
        const S = D.stage9;
        let showMore = false;
        const card = (q, picked, prefix) => '<div class="b8-qlist" data-q="' + E(prefix) + '">' + q.opts.map((o, idx) =>
          '<button type="button" class="b8-qopt ' + (picked ? 'revealed ' + (o.right ? 'right' : (o.id === picked ? 'wrong' : '')) : '') + '" data-oid="' + E(o.id) + '" data-idx="' + idx + '">' + U(o.text) +
          (picked ? '<div class="b8-qwhy"><span class="b8-qtag">' + E(o.tag) + '</span>' + U(o.why) + '</div>' : '') + '</button>').join('') + '</div>';
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b12s9l">' +
            '<div class="b8-line kay b12-line"><div class="b12-who"><span>GOT IT · BUILD 12</span>' + sayBtn(S.introVoice) + '</div><p class="b8-txt">' + E(S.gotIt.prompt) + '</p></div>' +
            card(S.gotIt, st.gotIt, 'gotit') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b12mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (3 CONCEPTS)') + '</button></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b12s9r">' + (showMore ? S.moreNotes.map(mn => '<div class="b8-box"><div class="b8-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div><p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' + card(mn, st.mn[mn.id] || null, mn.id) + '</div>').join('')
              : '<div class="b8-box"><div class="b8-hd"><span>OPTIONAL DEEP-DIVE</span><span>3 EXTRA CONCEPTS</span></div><p class="b8-sub">Click <b>MORE FOR MY NOTES</b> for the black box, staging and buckling. Not required to finish Build 12 — every choice shows its explanation, even on a first-try right answer.</p></div>') + '</div></div></div>';
          $$('[data-q="gotit"] .b8-qopt').forEach(b => { b.onclick = () => { st.gotIt = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; });
          S.moreNotes.forEach(mn => { $$('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => { b.onclick = () => { st.mn[mn.id] = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; }); });
          $('#b12mnbtn').onclick = () => { showMore = !showMore; sfx('tap', { vol: 0.5 }); draw(); };
          if (st.gotIt === 'right') { setNext(true, 'Got It filed — continue to the Build 12 wrap.'); if (GH.fileNotes) GH.fileNotes(['b12_gotit'], true); }
          else setNext(false, st.gotIt ? 'Read all four explanations, then tap the Right Principle.' : 'Pick the Right Principle for your Got It notes.');
          wireSpeech(F.body); bindScroll($('#b12s9l')); bindScroll($('#b12s9r'));
        }
        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 10: WRAP + CODE LAWS #23 & #24 ===== */
      if (n === 10) {
        st.done = true; saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(12);
        sfx('ok');
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('landing', 'BUILD 12 COMPLETE', 'EVERY GRAM COUNTS · SOL 176') + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b12s10r"><div class="b8-green" id="b12done">✓ 5 CARGO SPARES + 6 SALVAGED PARTS · 39 PARTS, +4 MARGIN · CRITICAL PATH RE-RUN FOR SOL 198 · STAGING AND BUCKLING CHECKED</div>' +
          '<div class="b8-box"><div class="b8-hd"><span>DECRYPTED IN THE CODE</span><span>CODE LAWS #23 &amp; #24</span></div><div class="b8-laws">' +
          D.stage10.laws.map(L => '<div class="b8-law"><div class="lmeta"><span class="lnum">' + E(L.num) + '</span><span class="lname">' + E(L.name) + '</span>' + L.eqs.map(q => '<span class="leq b12-leql">' + E(q) + '</span>').join('') + '</div><div class="b8-row">' +
            L.tools.map(t => '<button type="button" class="b8-btn pri" data-holo="' + t + '">' + E(L.labels[t]) + '</button>').join('') + '</div></div>').join('') +
          '</div></div>' + (GH.eveningStreamHtml ? GH.eveningStreamHtml(12) : '') + '<p class="b8-sub b12-bridge">' + E(D.stage10.bridge) + '</p></div></div></div>';
        $$('[data-holo]').forEach(b => { b.onclick = () => { if (window.PW_SCX && PW_SCX.mathTool) PW_SCX.mathTool(b.dataset.holo); }; });
        setNext(true, 'Build 12 complete! Return to Main Deck.');
        bindScroll($('#b12s10r')); leftScroll(F.body);
      }
    }
  });
})();
