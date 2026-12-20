/* GET HOME · Build 10: Light the Fire (Leg 4 · Sol 140 Afternoon)
   Canon: Full Game Script Rev 2 (pp. 56-59). Route: #/b10/1 .. #/b10/8.
   Toys are split across steps so every scripted control fits 1180x820 without dropping any:
   step 2 = Toy 10A Engine Bench; step 3 = Toy 10B Truss, I-Beam & Resonance Lab; step 4 = Build 3 state-machine callback. */
(function () {
  const D = window.GH_B10;
  if (!D || !window.GH) return;

  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b10';
  const V = D.V;
  const TOTAL = 8;
  const ART = D.art.img;

  const DEF = () => ({
    picked: [], pickFb: null,
    of: 2.5, pc: 20, throat: 90, eps: 12, touched: {}, locked: false, triedLock: false,
    yoTap: false, alarmed: false, braces: [], beam: 'flat', beamSeen: { flat: true }, stiff: 10, stiffMoved: false, shook: false, resGreen: false,
    dadSeen: false, wired: [], fsmRan: false, fsmDone: false, abortSeen: false,
    sparkSeen: false, r01c: null, fired: false, fireDone: false, aborted: false, abortFrom: null, momSeen: false,
    plan: null, committed: false, partsPaid: false,
    gotIt: null, mn: {}, done: false
  });
  const loadSt = () => { try { const s = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); s.touched = s.touched || {}; s.beamSeen = s.beamSeen || {}; s.braces = s.braces || []; s.wired = s.wired || []; s.picked = s.picked || []; s.mn = s.mn || {}; return s; } catch (e) { return DEF(); } };
  const saveSt = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio && GH.audio.sfx) GH.audio.sfx(n, o); };
  /* Option C's card has no R-number in the script: the pop-up shows a clean FILM-COOLED THROAT label instead of the internal storage id. */
  const popupRisk = r => (r && r.id === 'b10_engine') ? Object.assign({}, r, { id: 'FILM-COOLED THROAT', code: '' }) : r;
  const voice = src => { if (src && GH.audio && GH.audio.voice) GH.audio.voice(V + src); };

  function bindScroll(el) {
    if (!el) return;
    const host = el.parentElement;
    let btn = el._b10more || (host && host.querySelector(':scope > .b10-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b10-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b10more = btn;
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
  function lineHTML(l) {
    let body = U(l.text);
    if (l.formula) body += '<span class="b10-formula" data-formula>' + E(l.formula) + '</span>' + (l.after ? '<span class="b10-after">' + U(l.after) + '</span>' : '');
    return '<div class="b8-line b10-line ' + E(l.cls || '') + '">' +
      '<div class="b10-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div>' +
      '<p class="b8-txt">' + body + '</p></div>';
  }
  const artHTML = (top, sub, img) => '<div class="b8-art b10-fit"><img src="' + E(img || ART) + '" alt="' + E(D.art.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>';

  /* ===== M11 picker icons (drawn hardware) ===== */
  function pickSvg(id) {
    const w = 'stroke-width="3" fill="none" stroke-linecap="round"';
    if (id === 'rings') return '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="14" cy="24" rx="6" ry="14" fill="#2c537a" stroke="#9ed8ff" stroke-width="2"/><ellipse cx="24" cy="24" rx="6" ry="12" fill="#35618f" stroke="#9ed8ff" stroke-width="2"/><ellipse cx="34" cy="24" rx="6" ry="10" fill="#3f72a6" stroke="#9ed8ff" stroke-width="2"/></svg>';
    if (id === 'igniter') return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="16" width="22" height="16" rx="3" fill="#1d3f66" stroke="#9ed8ff" stroke-width="2"/><path d="M12 20 q3 4 0 8 M17 20 q3 4 0 8 M22 20 q3 4 0 8" stroke="#ffd166" stroke-width="2" fill="none"/><path d="M34 12 L29 26 L34 26 L31 38 L41 22 L35 22 Z" fill="#ffe066" stroke="#ff9f1c" stroke-width="1.5"/></svg>';
    if (id === 'ibeam') return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 8 H40 V15 H28 V33 H40 V40 H8 V33 H20 V15 H8 Z" fill="#c9704a" stroke="#ffb08a" stroke-width="1.5"/></svg>';
    if (id === 'pipe') return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="15" width="36" height="18" rx="2" fill="#3a5a7c" stroke="#9ed8ff" stroke-width="2"/><ellipse cx="42" cy="24" rx="3" ry="9" fill="#0b1d33" stroke="#9ed8ff" stroke-width="2"/></svg>';
    if (id === 'torch') return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="28" width="20" height="9" rx="3" fill="#2c537a" transform="rotate(-25 16 32)"/><path d="M24 24 L32 18" stroke="#9ec4e8" ' + w + '/><path d="M32 8 Q42 14 34 24 Q30 16 32 8 Z" fill="#ff7b47"/></svg>';
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 34 C16 10, 32 10, 40 34" stroke="#e8d9a8" stroke-width="4" fill="none"/><path d="M8 34 H40" stroke="#e8d9a8" stroke-width="4"/><circle cx="24" cy="22" r="4" fill="none" stroke="#c9b67a" stroke-width="3"/></svg>';
  }

  /* ===== TOY 10A: ENGINE BENCH MODEL =====
     Tuning values (not in the script): chamber 10 to 100 bar, throat 50 to 120 mm, bell expansion ratio 10 to 800 (log slider),
     Mars ambient 0.6 kPa. Exit Mach from the area–Mach relation (γ ≈ 1.25); exit pressure from isentropic flow.
     Matched (pe = Mars ambient) needs a bell of about 90 (10 bar) to 540 (100 bar); the plume is under-expanded below that and over-expanded above it. */
  const G = 1.25, PA = 0.6;
  const EPS_MIN = 10, EPS_MAX = 800;
  const epsFromSlider = v => Math.round(EPS_MIN * Math.pow(EPS_MAX / EPS_MIN, (+v) / 1000));
  const sliderFromEps = e => Math.round(1000 * Math.log(e / EPS_MIN) / Math.log(EPS_MAX / EPS_MIN));
  function exitMach(eps) {
    let lo = 1.0001, hi = 8;
    for (let i = 0; i < 60; i++) {
      const m = (lo + hi) / 2;
      const a = (1 / m) * Math.pow((2 / (G + 1)) * (1 + (G - 1) / 2 * m * m), (G + 1) / (2 * (G - 1)));
      if (a < eps) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  }
  function engine(st) {
    const Me = exitMach(st.eps);
    const pe = st.pc * 100 * Math.pow(1 + (G - 1) / 2 * Me * Me, -G / (G - 1));
    const At = Math.PI * Math.pow(st.throat / 2000, 2);
    const mdot = 0.66 * st.pc * 1e5 * At / Math.sqrt(3500 * (0.9 + 0.08 * Math.abs(st.of - 3.4)));
    const cstar = 1780 * (1 - 0.05 * Math.abs(st.of - 3.4));
    const ve = cstar * Math.sqrt(Math.max(0.05, (2 * G / (G - 1)) * (1 - Math.pow(pe / (st.pc * 100), (G - 1) / G)))) + (pe - PA) * 1000 * At * st.eps / Math.max(0.01, mdot);
    const F = mdot * ve;
    const ratio = pe / PA;
    const plume = ratio > 1.25 ? 'under' : (ratio < 0.8 ? 'over' : 'right');
    const hot = st.of >= 3.0 && st.of <= 3.8;
    const sep = pe < 0.4 * PA; /* gross over-expansion: the plume separates from the bell wall */
    return { Me, pe, mdot, ve, F, ratio, plume, hot, sep, tuned: plume === 'right' && hot && Me >= 3 };
  }
  const ALL4 = ['of', 'pc', 'throat', 'eps'];
  const triedAll = st => ALL4.every(k => st.touched && st.touched[k]);
  function machColor(M) {
    /* live Mach-number color map: blue (slow) → cyan → yellow → orange → red (fast) */
    const stops = [[0, 30, 70, 160], [0.5, 40, 150, 220], [1, 60, 210, 200], [2, 240, 220, 80], [3, 255, 150, 50], [4.2, 235, 60, 50]];
    let i = 0; while (i < stops.length - 2 && M > stops[i + 1][0]) i++;
    const a = stops[i], b = stops[i + 1], t = Math.max(0, Math.min(1, (M - a[0]) / (b[0] - a[0])));
    return 'rgb(' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ',' + Math.round(a[3] + (b[3] - a[3]) * t) + ')';
  }
  function nozzleSvg(st) {
    const m = engine(st);
    const cx = 170, x0 = 44, xc = 130, xt = 196, xe = 372;
    const Rc = 66, Rt = Math.max(16, Math.min(38, st.throat * 0.3)), Re = Math.min(128, Rt * Math.sqrt(st.eps));
    const top = x => {
      if (x < xc) return Rc;
      if (x < xt) { const t = (x - xc) / (xt - xc); return Rc - (Rc - Rt) * (0.5 - 0.5 * Math.cos(Math.PI * t)); }
      const t = (x - xt) / (xe - xt); return Rt + (Re - Rt) * Math.pow(t, 0.7);
    };
    /* Mach at a station: subsonic and rising in the converging part, Mach 1 at the throat, supersonic and rising in the bell */
    const machAt = x => {
      if (x < xt - 6) {
        if (x < xc) return 0.2;
        const rr = top(x) / Rt; /* local area ratio A/A* */
        return Math.max(0.2, Math.min(0.98, 1 / (rr * rr) * 1.0));
      }
      if (x <= xt + 4) return 1.0;
      const lr = Math.pow(top(x) / Rt, 2);
      return 1 + (m.Me - 1) * Math.min(1, (lr - 1) / Math.max(0.01, st.eps - 1));
    };
    let bands = '';
    for (let x = x0; x < xe; x += 4) {
      const r1 = top(x), r2 = top(x + 4.5);
      bands += '<polygon points="' + x + ',' + (cx - r1).toFixed(1) + ' ' + (x + 4.5) + ',' + (cx - r2).toFixed(1) + ' ' + (x + 4.5) + ',' + (cx + r2).toFixed(1) + ' ' + x + ',' + (cx + r1).toFixed(1) + '" fill="' + machColor(machAt(x)) + '"/>';
    }
    let wall = 'M' + x0 + ',' + (cx - Rc); for (let x = x0; x <= xe; x += 5) wall += ' L' + x + ',' + (cx - top(x)).toFixed(1);
    let wallB = 'M' + x0 + ',' + (cx + Rc); for (let x = x0; x <= xe; x += 5) wallB += ' L' + x + ',' + (cx + top(x)).toFixed(1);
    /* exhaust plume + shock diamonds. Under-expanded: plume balloons outward; over-expanded: plume pinches inward;
       matched: straight column with crisp diamonds that turn green when locked. O/F tints the flame; chamber pressure sets its brightness. */
    const spread = m.plume === 'under' ? Math.min(1.45, 1 + 0.12 * Math.log(Math.max(1, m.ratio))) : (m.plume === 'over' ? Math.max(0.5, 1 - 0.16 * Math.log(Math.max(1, 1 / Math.max(0.01, m.ratio)))) : 1.0);
    const plen = Math.min(250, 120 + 1.3 * st.pc);
    const bright = 0.45 + 0.55 * (st.pc - 10) / 90;
    const flameTint = st.of < 3.0 ? '#ffb35c' : (st.of > 3.8 ? '#b9a6ff' : '#9fd0ff');
    const plumeCol = m.tuned ? 'rgba(72,224,155,' + (0.22 + 0.25 * bright).toFixed(2) + ')' : (st.of < 3.0 ? 'rgba(255,170,90,' + (0.12 + 0.25 * bright).toFixed(2) + ')' : 'rgba(150,190,255,' + (0.12 + 0.28 * bright).toFixed(2) + ')');
    const dcol = m.tuned ? '#48e09b' : (m.plume === 'under' ? '#ffb454' : (m.plume === 'over' ? '#c9a6ff' : flameTint));
    let diamonds = '';
    const nD = 5, dl = plen / nD;
    const startX = m.sep ? xe - 40 : xe + 6; /* separated flow: diamonds start inside the bell */
    for (let i = 0; i < nD; i++) {
      const xa = startX + i * dl, xb = xa + dl, xm = (xa + xb) / 2;
      const base = m.sep ? Re * 0.55 : Re;
      const wa = Math.min(140, base * (1 + (spread - 1) * (i / nD))) * 0.82, wb = Math.min(140, base * spread) * (i % 2 ? 0.5 : 0.66);
      diamonds += '<polygon class="b10-diamond" points="' + xa.toFixed(1) + ',' + (cx - wa).toFixed(1) + ' ' + xm.toFixed(1) + ',' + (cx - wb * 0.35).toFixed(1) + ' ' + xb.toFixed(1) + ',' + (cx - wa).toFixed(1) + ' ' + xm.toFixed(1) + ',' + (cx + wb * 0.35).toFixed(1) + '" fill="' + dcol + '" opacity="' + ((0.55 + 0.4 * bright) - i * 0.12).toFixed(2) + '"/>';
    }
    const plume = '<polygon points="' + xe + ',' + (cx - Re).toFixed(1) + ' ' + (xe + plen).toFixed(1) + ',' + (cx - Math.min(146, Re * spread)).toFixed(1) + ' ' + (xe + plen).toFixed(1) + ',' + (cx + Math.min(146, Re * spread)).toFixed(1) + ' ' + xe + ',' + (cx + Re).toFixed(1) + '" fill="' + plumeCol + '"/>';
    const label = m.tuned ? 'SHOCK DIAMONDS LOCKED · GREEN' : (m.plume === 'right' && !m.hot ? 'PLUME MATCHED · MIXTURE OFF PEAK (KEEP O/F 3.0 TO 3.8)' : (m.plume === 'under' ? 'UNDER-EXPANDED PLUME (BELL TOO NARROW FOR THIS PRESSURE)' : (m.sep ? 'OVER-EXPANDED · FLOW SEPARATES FROM THE BELL WALL' : 'OVER-EXPANDED PLUME (BELL TOO WIDE FOR THIS PRESSURE)')));
    const tried = ALL4.filter(k => st.touched && st.touched[k]).length;
    return '<svg viewBox="0 0 640 366" width="640" height="366" class="b10-noz" aria-label="Engine bench: De Laval nozzle side view with live Mach-number color map and exhaust shock diamonds" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="2" y="2" width="636" height="362" rx="12" fill="#050f20" stroke="#2c537a"/>' +
      '<text x="18" y="28" fill="#8ee8ff" font-size="16" font-weight="900" font-family="monospace">TOY 10A · ENGINE BENCH · NOZZLE FLOW &amp; CONTINUITY</text>' +
      plume + bands + diamonds +
      '<path d="' + wall + '" stroke="#dbeafe" stroke-width="4" fill="none"/><path d="' + wallB + '" stroke="#dbeafe" stroke-width="4" fill="none"/>' +
      '<rect x="' + (x0 - 14) + '" y="' + (cx - Rc - 4) + '" width="16" height="' + (2 * Rc + 8) + '" rx="4" fill="#27476b" stroke="#9ed8ff" stroke-width="2"/>' +
      '<text x="' + (x0 + 34) + '" y="' + (cx + 6) + '" fill="#fff" font-size="15" font-weight="900" font-family="monospace">CHAMBER</text>' +
      '<line x1="' + xt + '" y1="' + (cx - Rt - 26) + '" x2="' + xt + '" y2="' + (cx - Rt - 4) + '" stroke="#ffe09c" stroke-width="2"/>' +
      '<text x="' + (xt + 8) + '" y="' + (cx - Rt - 32) + '" text-anchor="middle" fill="#ffe09c" font-size="14" font-weight="900" font-family="monospace">THROAT · MACH 1</text>' +
      '<text x="' + (xe - 6) + '" y="' + (cx + Re + 22) + '" text-anchor="end" fill="#cfe6ff" font-size="14" font-weight="800" font-family="monospace">BELL EXIT</text>' +
      '<text x="470" y="52" text-anchor="middle" fill="#cfe6ff" font-size="13" font-weight="800" font-family="monospace">EXHAUST PLUME</text>' +
      /* Mach legend */
      '<g transform="translate(18,326)">' + [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((M, i) => '<rect x="' + (i * 30) + '" y="0" width="30" height="14" fill="' + machColor(M) + '"/>').join('') +
      '<text x="0" y="32" fill="#dbeafe" font-size="13" font-weight="800" font-family="monospace">MACH 0</text><text x="120" y="32" text-anchor="middle" fill="#dbeafe" font-size="13" font-weight="800" font-family="monospace">MACH 2</text><text x="270" y="32" text-anchor="end" fill="#dbeafe" font-size="13" font-weight="800" font-family="monospace">MACH 4+</text>' +
      '<text x="330" y="12" fill="' + (triedAll(st) ? '#7bffbe' : '#ffe09c') + '" font-size="14" font-weight="900" font-family="monospace" data-tried>CONTROLS TRIED: ' + tried + ' OF 4</text></g>' +
      '</svg>';
  }

  /* Step 2 readouts live under the drawing as short stacked lines; every formula sits on its own line with its numbers below. */
  function nozzleReadouts(st) {
    const m = engine(st);
    const label = m.tuned ? 'SHOCK DIAMONDS LOCKED · GREEN' : (m.plume === 'right' && !m.hot ? 'PLUME MATCHED · MIXTURE OFF PEAK (KEEP O/F 3.0 TO 3.8)' : (m.plume === 'under' ? 'UNDER-EXPANDED PLUME (BELL TOO NARROW FOR THIS PRESSURE)' : (m.sep ? 'OVER-EXPANDED · FLOW SEPARATES FROM THE BELL WALL' : 'OVER-EXPANDED PLUME (BELL TOO WIDE FOR THIS PRESSURE)')));
    return '<div class="b10-nozread" id="b10nozread">' +
      '<div class="b10-plumelabel' + (m.tuned ? ' ok' : '') + '">' + label + '</div>' +
      '<div class="b10-readgrid"><div class="b10-readcol">' +
      '<span>Exit Mach ' + m.Me.toFixed(2) + '</span>' +
      '<span>Exit pressure ' + m.pe.toFixed(2) + ' kPa</span>' +
      '<span>Mars ambient ' + PA + ' kPa</span>' +
      '<span class="b10-nowrap">Exit pressure ÷ ambient = ' + m.ratio.toFixed(2) + '</span></div>' +
      '<div class="b10-readcol"><span class="b10-eqonly">ṁ = ρ·A·v</span>' +
      '<span>ṁ = ' + m.mdot.toFixed(2) + ' kg/s</span>' +
      '<span class="b10-eqonly">F = ṁ·v_e</span>' +
      '<span>F = ' + m.mdot.toFixed(2) + ' × ' + m.ve.toFixed(0) + ' m/s = ' + (m.F / 1000).toFixed(1) + ' kN</span></div></div></div>';
  }

  /* ===== TOY 10B: TRUSS, I-BEAM & RESONANCE MODEL =====
     f₀ = (1 / 2π)·√(k / m): the natural frequency rises with the square root of stiffness.
     Tuning values (not in the script): the bare square frame with the flat-plate section at the starting stiffness (10%) rings at
     exactly 42 Hz, matching the engine rumble. Each diagonal brace, each stiffer beam section (identical mass) and the stiffness
     slider raise k. Two braces + I-beam + stiffness 100% reaches exactly 78 Hz (the script's STATUS GREEN line).
     Relative stiffness: braces ×1 / ×1.27 / ×1.55; beam flat ×1, tube ×1.30, I-beam ×1.62; slider ×0.94 at 0% to ×1.374 at 100% (×1 at 10%). */
  const BEAM = { flat: { k: 1.0, name: 'Flat plate', bend: 46 }, tube: { k: 1.30, name: 'Round tube', bend: 22 }, ibeam: { k: 1.62, name: 'I-beam', bend: 7 } };
  const BRACE_K = [1, 1.27, 1.55];
  function stiffK(p) { return p <= 10 ? 0.94 + 0.06 * p / 10 : 1 + 0.3737 * (p - 10) / 90; }
  function relStiff(st) { return BRACE_K[Math.min(2, st.braces.length)] * BEAM[st.beam].k * stiffK(st.stiff); }
  function resonance(st) { return Math.round(42 * Math.sqrt(relStiff(st))); }
  function ampFactor(f) { const r = 42 / f; return 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(2 * 0.06 * r, 2)); }
  function trussSvg(st, shake) {
    const nb = st.braces.length, f = resonance(st), amp = ampFactor(f);
    const green = st.resGreen;
    const dx = shake ? Math.max(1.2, Math.min(18, amp * 2.1)) : 0;
    const TL = [150, 110], TR = [430, 110], BL = [150, 330], BR = [430, 330];
    const mem = (a, b, kind, off) => '<line x1="' + (a[0] + (off || 0)) + '" y1="' + a[1] + '" x2="' + (b[0] + (off || 0)) + '" y2="' + b[1] + '" stroke="' + (kind === 'T' ? '#4f8fd6' : (kind === 'C' ? '#c8642f' : '#8aa4c4')) + '" stroke-width="' + (kind ? 11 : 9) + '" stroke-linecap="round"/>';
    let s = '<svg viewBox="0 0 580 420" width="580" height="420" preserveAspectRatio="xMidYMid meet" aria-label="Test-stand truss: tension members steel-blue, compression members rust-orange">' +
      '<rect x="2" y="2" width="576" height="416" rx="12" fill="#050f20" stroke="#2c537a"/>' +
      '<text x="18" y="28" fill="#8ee8ff" font-size="16" font-weight="900" font-family="monospace">TOY 10B · TRUSS, I-BEAM &amp; RESONANCE LAB</text>' +
      '<rect x="60" y="340" width="460" height="22" fill="#5a2e1c" stroke="#a35a38" stroke-width="2"/>';
    /* engine hanging from the top beam */
    s += '<g class="' + (shake ? 'b10-shake' : '') + '" style="--dx:' + dx.toFixed(1) + 'px">';
    s += mem(BL, TL, nb ? 'C' : '', 0) + mem(BR, TR, nb ? 'C' : '') + mem(BL, BR, '', 0) + mem(TL, TR, nb ? 'T' : '');
    if (st.braces.includes('d1')) s += mem(BL, TR, 'T');
    else s += '<line x1="' + BL[0] + '" y1="' + BL[1] + '" x2="' + TR[0] + '" y2="' + TR[1] + '" stroke="#ffe09c" stroke-width="3" stroke-dasharray="8 8" opacity=".7"/>';
    if (st.braces.includes('d2')) s += mem(BR, TL, 'T');
    else s += '<line x1="' + BR[0] + '" y1="' + BR[1] + '" x2="' + TL[0] + '" y2="' + TL[1] + '" stroke="#ffe09c" stroke-width="3" stroke-dasharray="8 8" opacity=".7"/>';
    s += '<rect x="262" y="112" width="56" height="70" rx="8" fill="#27476b" stroke="#9ed8ff" stroke-width="2"/>' +
      '<path d="M266 182 H314 L330 250 H250 Z" fill="#b9c6d6" stroke="#eef4fb" stroke-width="2"/>' +
      '<text x="290" y="150" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="monospace">ENGINE</text>';
    [TL, TR, BL, BR].forEach(p => { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#0b1d33" stroke="#dbeafe" stroke-width="3"/>'; });
    s += '</g>';
    s += '<text x="290" y="392" text-anchor="middle" fill="' + (nb === 2 ? '#7bffbe' : '#ffe09c') + '" font-size="15" font-weight="900" font-family="monospace">' + (nb === 2 ? 'TRIANGULATED TRUSS · TENSION STEEL-BLUE · COMPRESSION RUST-ORANGE' : (nb === 1 ? 'ONE DIAGONAL BRACE IN · ADD THE SECOND DIAGONAL' : 'SQUARE FRAME FLEXES SIDEWAYS · ADD DIAGONAL BRACES')) + '</text>';
    s += '<g transform="translate(18,40)"><rect x="0" y="0" width="14" height="10" fill="#4f8fd6"/><text x="20" y="10" fill="#dbeafe" font-size="12" font-weight="800" font-family="monospace">TENSION</text>' +
      '<rect x="0" y="16" width="14" height="10" fill="#c8642f"/><text x="20" y="26" fill="#dbeafe" font-size="12" font-weight="800" font-family="monospace">COMPRESSION</text></g>';
    s += '</svg>';
    return s;
  }
  function beamSvg(st) {
    const B = BEAM[st.beam];
    const sect = st.beam === 'flat' ? '<rect x="60" y="62" width="120" height="10" fill="#c9704a" stroke="#ffb08a" stroke-width="2"/>'
      : (st.beam === 'tube' ? '<circle cx="120" cy="66" r="24" fill="none" stroke="#c9704a" stroke-width="9"/>'
        : '<path d="M84 40 H156 V52 H126 V80 H156 V92 H84 V80 H114 V52 H84 Z" fill="#c9704a" stroke="#ffb08a" stroke-width="2"/>');
    const bend = B.bend;
    return '<svg viewBox="0 0 620 150" width="620" height="150" preserveAspectRatio="xMidYMid meet" aria-label="Beam section comparison, identical mass: ' + B.name + '">' +
      '<rect x="2" y="2" width="616" height="146" rx="12" fill="#050f20" stroke="#2c537a"/>' +
      '<text x="16" y="24" fill="#8ee8ff" font-size="14" font-weight="900" font-family="monospace">BEAM SECTION · IDENTICAL MASS OF STEEL</text>' +
      sect + '<text x="120" y="126" text-anchor="middle" fill="#e6f2ff" font-size="14" font-weight="800" font-family="monospace">' + B.name.toUpperCase() + ' · CROSS-SECTION</text>' +
      '<path d="M230 60 Q400 ' + (60 + bend * 2) + ' 560 60" stroke="' + (bend < 10 ? '#48e09b' : (bend < 30 ? '#ffd166' : '#ff7e75')) + '" stroke-width="' + (st.beam === 'flat' ? 8 : 12) + '" fill="none" stroke-linecap="round"/>' +
      '<line x1="230" y1="60" x2="560" y2="60" stroke="#8aa4c4" stroke-width="1.5" stroke-dasharray="5 5"/>' +
      '<path d="M395 30 V' + (58 + bend) + '" stroke="#ffe09c" stroke-width="3" marker-end="url(#b10arr)"/>' +
      '<defs><marker id="b10arr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#ffe09c"/></marker></defs>' +
      '<text x="415" y="140" text-anchor="middle" fill="#e6f2ff" font-size="14" font-weight="800" font-family="monospace">' + (st.beam === 'flat' ? 'FLAT BAR BENDS LIKE A RULER' : (st.beam === 'tube' ? 'ROUND TUBE BENDS LESS' : 'I-BEAM BARELY TWITCHES')) + ' · DEFLECTION ' + (bend / 10).toFixed(1) + ' mm</text>' +
      '</svg>';
  }
  function fftSvg(st) {
    const f = resonance(st), amp = ampFactor(f);
    const X = hz => 40 + (hz - 10) / 110 * 520, Y = a => 150 - Math.min(1, a / 9) * 125;
    const resp = Math.min(8.6, amp);
    let pts = [];
    for (let hz = 10; hz <= 120; hz += 0.5) {
      const a = 0.2 + resp * Math.exp(-Math.pow((hz - 42) / 1.6, 2));
      pts.push(X(hz).toFixed(1) + ',' + Y(a).toFixed(1));
    }
    const danger = Math.abs(f - 42) < 6;
    const ok = f >= 76;
    const col = ok ? '#48e09b' : (danger ? '#ff7e75' : '#ffd166');
    return '<svg viewBox="0 0 580 180" width="580" height="180" aria-label="Shaking stand FFT: how strongly the stand answers the 42 Hz engine rumble, and the stand natural frequency" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="2" y="2" width="576" height="176" rx="12" fill="#050f20" stroke="#2c537a"/>' +
      '<text x="16" y="20" fill="#8ee8ff" font-size="14" font-weight="900" font-family="monospace">SHAKING STAND · FFT · RESPONSE TO THE 42 Hz ENGINE RUMBLE</text>' +
      '<rect x="' + X(76) + '" y="26" width="' + (X(120) - X(76)) + '" height="124" fill="rgba(72,224,155,.12)"/>' +
      '<line x1="40" y1="150" x2="562" y2="150" stroke="#8fb8de" stroke-width="2"/>' +
      '<line x1="' + X(42) + '" y1="26" x2="' + X(42) + '" y2="150" stroke="#ff7e75" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<text x="' + X(42) + '" y="168" text-anchor="middle" fill="#ff9e98" font-size="12" font-weight="900" font-family="monospace">ENGINE 42 Hz</text>' +
      '<text x="' + X(98) + '" y="168" text-anchor="middle" fill="#7bffbe" font-size="12" font-weight="900" font-family="monospace">GREEN ZONE 76 Hz+</text>' +
      '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="3"/>' +
      '<circle cx="' + X(42) + '" cy="' + Y(0.2 + resp) + '" r="6" fill="' + col + '"/>' +
      '<text x="562" y="42" text-anchor="end" fill="#fff" font-size="13" font-weight="900" font-family="monospace">SHAKING ×' + amp.toFixed(1) + '</text>' +
      '<line x1="' + X(f) + '" y1="30" x2="' + X(f) + '" y2="150" stroke="#9ed8ff" stroke-width="2.5"/>' +
      (Math.abs(f - 42) < 9
        ? '<text x="' + (X(f) + 14) + '" y="42" text-anchor="start" fill="#cfeaff" font-size="13" font-weight="900" font-family="monospace">STAND f₀ ' + f + ' Hz</text>'
        : '<text x="' + Math.min(505, Math.max(60, X(f))) + '" y="42" text-anchor="middle" fill="#cfeaff" font-size="13" font-weight="900" font-family="monospace">STAND f₀ ' + f + ' Hz</text>') +
      '</svg>';
  }

  /* ===== STATE MACHINE (Build 3 callback) ===== */
  const SEQ = ['SAFE', 'PURGE', 'ARMED', 'IGNITE', 'FIRING', 'SHUTDOWN'];
  const SEQ_DESC = { SAFE: 'valves closed, igniter off', PURGE: 'nitrogen flush clears leftover fuel', ARMED: 'propellant valves ready, igniter armed', IGNITE: 'igniter coil fires', FIRING: 'full combustion, 3.0 s burn', SHUTDOWN: 'valves closed, clean stop' };
  /* SCRAMBLED wiring palette: not in sequence order */
  const PALETTE = ['IGNITE', 'SAFE', 'SHUTDOWN', 'PURGE', 'FIRING', 'ARMED'];
  function fsmSvg(active, aborted) {
    const W = 580, H = 256;
    const pos = { SAFE: [80, 70], PURGE: [230, 70], ARMED: [380, 70], IGNITE: [380, 180], FIRING: [230, 180], SHUTDOWN: [80, 180] };
    const nx = { SAFE: 'PURGE', PURGE: 'ARMED', ARMED: 'IGNITE', IGNITE: 'FIRING', FIRING: 'SHUTDOWN', SHUTDOWN: 'SAFE' };
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-label="Ignition state machine: SAFE, PURGE, ARMED, IGNITE, FIRING, SHUTDOWN, with ABORT from every active state">' +
      '<rect x="2" y="2" width="' + (W - 4) + '" height="' + (H - 4) + '" rx="12" fill="#050f20" stroke="#2c537a"/>' +
      '<defs><marker id="b10fa" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#9ed8ff"/></marker><marker id="b10fr" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#ff7e75"/></marker></defs>';
    const arrow = (a, b, col, dash) => {
      const A = pos[a], B = pos[b];
      const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      return '<line x1="' + (A[0] + ux * 58) + '" y1="' + (A[1] + uy * 26) + '" x2="' + (B[0] - ux * 60) + '" y2="' + (B[1] - uy * 28) + '" stroke="' + col + '" stroke-width="3" ' + (dash ? 'stroke-dasharray="6 5"' : '') + ' marker-end="url(#' + (col === '#ff7e75' ? 'b10fr' : 'b10fa') + ')"/>';
    };
    SEQ.forEach(k => { s += arrow(k, nx[k], '#9ed8ff', k === 'SHUTDOWN'); });
    s += '<rect x="470" y="95" width="96" height="60" rx="12" fill="' + (aborted ? '#7a1d1d' : '#3a1418') + '" stroke="#ff7e75" stroke-width="3"/>' +
      '<text x="518" y="122" text-anchor="middle" fill="#ffd2ce" font-size="17" font-weight="900" font-family="monospace">ABORT</text>' +
      '<text x="518" y="142" text-anchor="middle" fill="#ffd2ce" font-size="11" font-weight="800" font-family="monospace">→ SAFE</text>';
    ['PURGE', 'ARMED', 'IGNITE', 'FIRING'].forEach(k => { const A = pos[k]; s += '<line x1="' + (k === 'ARMED' || k === 'IGNITE' ? A[0] + 56 : A[0] + 40) + '" y1="' + (A[1] + (k === 'PURGE' || k === 'ARMED' ? 22 : -22)) + '" x2="' + (k === 'PURGE' || k === 'FIRING' ? 500 : 472) + '" y2="' + (k === 'PURGE' || k === 'ARMED' ? 100 : 150) + '" stroke="#ff7e75" stroke-width="2" stroke-dasharray="5 4" opacity=".85" marker-end="url(#b10fr)"/>'; });
    SEQ.forEach(k => {
      const A = pos[k], on = active === k;
      s += '<g class="b10-fsn' + (on ? ' on' : '') + '" data-fsn="' + k + '"><rect x="' + (A[0] - 58) + '" y="' + (A[1] - 26) + '" width="116" height="52" rx="12" fill="' + (on ? '#1f7a52' : '#10294a') + '" stroke="' + (on ? '#7bffbe' : '#4f7ea8') + '" stroke-width="' + (on ? 4 : 2) + '"/>' +
        '<text x="' + A[0] + '" y="' + (A[1] + 6) + '" text-anchor="middle" fill="#fff" font-size="17" font-weight="900" font-family="monospace">' + k + '</text></g>';
    });
    s += '<text x="290" y="228" text-anchor="middle" fill="#ffb3ad" font-size="13" font-weight="800" font-family="monospace">RED DASHED: AUTOMATIC ABORT FROM ANY ACTIVE STATE</text>' +
      '<text x="290" y="244" text-anchor="middle" fill="#ffb3ad" font-size="13" font-weight="800" font-family="monospace">IF CHAMBER PRESSURE OR VIBRATION SPIKES</text>';
    s += '</svg>';
    return s;
  }
  function fireSvg(t, phase) {
    /* t: 0 to 3 s of burn */
    const on = phase === 'FIRING' || phase === 'IGNITE';
    const len = phase === 'FIRING' ? 190 : (phase === 'IGNITE' ? 60 : 0);
    let flame = '';
    if (len) {
      flame = '<path d="M250 250 Q262 ' + (250 + len * 0.6) + ' 290 ' + (250 + len) + ' Q318 ' + (250 + len * 0.6) + ' 330 250 Z" fill="#6f7dff" opacity=".85"/>' +
        '<path d="M266 250 Q274 ' + (250 + len * 0.5) + ' 290 ' + (250 + len * 0.72) + ' Q306 ' + (250 + len * 0.5) + ' 314 250 Z" fill="#c9f0ff" opacity=".9"/>';
      for (let i = 0; i < 4; i++) { const y = 270 + i * 38; if (y < 250 + len) flame += '<polygon points="276,' + y + ' 290,' + (y + 16) + ' 304,' + y + ' 290,' + (y - 14) + '" fill="#e6f6ff" opacity="' + (0.9 - i * 0.15) + '"/>'; }
    }
    return '<svg viewBox="0 0 580 520" aria-label="Static-fire test stand: engine firing with a violet-blue methane flame">' +
      '<rect x="2" y="2" width="576" height="516" rx="12" fill="#0a1424" stroke="#2c537a"/>' +
      '<rect x="120" y="30" width="18" height="420" fill="#5b6b80"/><rect x="442" y="30" width="18" height="420" fill="#5b6b80"/>' +
      '<path d="M138 60 L442 150 M442 60 L138 150 M138 170 L442 260 M442 170 L138 260" stroke="#8aa4c4" stroke-width="6"/>' +
      '<rect x="138" y="40" width="304" height="16" fill="#6b7c92"/>' +
      '<rect x="240" y="56" width="100" height="110" rx="10" fill="#27476b" stroke="#9ed8ff" stroke-width="3"/>' +
      '<path d="M252 166 H328 L352 250 H228 Z" fill="#b9c6d6" stroke="#eef4fb" stroke-width="3"/>' +
      flame +
      '<path d="M150 450 L230 380 H350 L430 450 Z" fill="#3b4353" stroke="#6b7c92" stroke-width="3"/>' +
      '<rect x="40" y="470" width="500" height="30" fill="#5a2e1c"/>' +
      '<text x="290" y="28" text-anchor="middle" fill="#8ee8ff" font-size="16" font-weight="900" font-family="monospace">STATIC-FIRE TEST STAND · ' + E(phase || 'SAFE') + '</text>' +
      (phase === 'FIRING' ? '<text x="470" y="300" text-anchor="middle" fill="#c9d4ff" font-size="15" font-weight="900" font-family="monospace">VIOLET-BLUE</text><text x="470" y="320" text-anchor="middle" fill="#c9d4ff" font-size="15" font-weight="900" font-family="monospace">METHANE FLAME</text><text x="470" y="350" text-anchor="middle" fill="#fff" font-size="20" font-weight="900" font-family="monospace">T + ' + t.toFixed(1) + ' s</text>' : '') +
      '</svg>';
  }

  /* ===== Build 1 C risk helpers ===== */
  function b1Design() { try { return ((JSON.parse(localStorage.getItem('gh.hab') || '{}').b1) || {}).design || null; } catch (e) { return null; } }
  function r01cCard() { return (GH.risks ? GH.risks() : []).find(r => r.id === 'R-01C' || /fire risk until launch/i.test(r.title || '')) || null; }
  function b1ChoseC() { if (r01cCard()) return true; return b1Design() === 'C'; }

  /* ===== SCREEN ===== */
  GH.screen('b10', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'b10-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b10/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b10/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b10', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];
      const demo = () => { try { return localStorage.getItem('gh.demo') === '1'; } catch (e) { return false; } };

      /* nominal −4 parts (nozzle throat rings, igniter coils, test-stand struts), once per playthrough */
      if (!st.partsPaid) { const b = GH.state(); GH.saveState({ time: b.time, mat: Math.max(0, b.mat - 4) }); st.partsPaid = true; saveSt(st); }

      /* ===== STEP 1: TEST STAND OPENING + EUREKA #4 + M11 PICKER ===== */
      if (n === 1) {
        const S = D.stage1;
        const need = S.picker.filter(o => o.right).map(o => o.id);
        function draw() {
          const ready = need.every(id => st.picked.includes(id));
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) +
            '<div class="b8-sfx">SFX CUE (MUTED PLAY): ' + E(S.sfxCue) + '</div>' +
            '<div class="b10-eureka"><span class="b10-eu-top">★ ' + E(S.eurekaTop) + '</span><span class="b10-eu-sub">' + E(S.eurekaSub) + '</span>' +
            '<span class="b10-formula" data-formula>F = ṁ · v_e</span></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b10s1r">' + S.lines.map(lineHTML).join('') + S.eureka.map(lineHTML).join('') +
            '<div class="b8-box"><div class="b8-hd"><span>' + E(S.pickerTitle) + '</span><span>PICK 3 PARTS</span></div>' +
            '<p class="b8-sub">' + E(S.pickerAsk) + '</p>' +
            '<div class="b10-pickgrid" id="b10pick">' + S.picker.map((o, idx) => '<button type="button" class="b10-pick' + (st.picked.includes(o.id) ? (o.right ? ' ok' : ' bad') : '') + '" data-pick="' + E(o.id) + '" data-idx="' + idx + '">' +
              pickSvg(o.id) + '<div><b>' + E(o.name) + '</b><span>' + E(o.desc) + '</span></div></button>').join('') + '</div>' +
            '<div class="b8-pfb' + (ready ? ' ok' : (st.pickFb && !st.pickFb.right ? ' bad' : '')) + '" id="b10pfb">' + (ready ? E(S.pickerDone) : (st.pickFb ? E(st.pickFb.why) : 'Picked ' + st.picked.filter(id => need.includes(id)).length + ' of 3 right parts.')) + '</div>' +
            '</div></div></div></div>';
          $$('[data-pick]').forEach(b => { b.onclick = () => {
            const id = b.dataset.pick, o = S.picker.find(x => x.id === id);
            if (st.picked.includes(id)) st.picked = st.picked.filter(x => x !== id); else st.picked.push(id);
            st.pickFb = { right: !!o.right, why: o.right ? o.why : 'KAY: “' + o.why + '”' };
            saveSt(st); sfx(o.right ? 'tap' : 'beep', { vol: 0.5 }); draw();
          }; });
          setNext(ready, ready ? 'Kit ready — open the Engine Bench (Toy 10A).' : 'Pick the nozzle throat rings, igniter coil and I-beam bracing struts.');
          wireSpeech(F.body); bindScroll($('#b10s1r'));
        }
        hook.A.plug = () => { st.picked = need.slice(); st.pickFb = null; saveSt(st); draw(); };
        sfx('wind', { vol: 0.3 });
        draw();
        return;
      }

      /* ===== STEP 2: TOY 10A ENGINE BENCH ===== */
      if (n === 2) {
        const S = D.stage2;
        function controls() {
          const m = engine(st);
          return '<div class="b10-ctl"><label class="b10-sl"><span>MIXTURE RATIO O/F (2.5 TO 4.0)</span><b id="b10ofv">' + st.of.toFixed(1) + '</b></label>' +
            '<input type="range" id="b10of" min="2.5" max="4.0" step="0.1" value="' + st.of + '" aria-label="Mixture ratio O/F 2.5 to 4.0"></div>' +
            '<div class="b10-ctl"><label class="b10-sl"><span>CHAMBER PRESSURE</span><b id="b10pcv">' + st.pc + ' bar</b></label>' +
            '<input type="range" id="b10pc" min="10" max="100" step="1" value="' + st.pc + '" aria-label="Chamber pressure 10 to 100 bar"></div>' +
            '<div class="b10-ctl"><label class="b10-sl"><span>NOZZLE THROAT DIAMETER</span><b id="b10thv">' + st.throat + ' mm</b></label>' +
            '<input type="range" id="b10th" min="50" max="120" step="1" value="' + st.throat + '" aria-label="Nozzle throat diameter 50 to 120 mm"></div>' +
            '<div class="b10-ctl"><label class="b10-sl"><span>BELL EXPANSION RATIO (EXIT ÷ THROAT AREA)</span><b id="b10epv">' + st.eps + '</b></label>' +
            '<input type="range" id="b10ep" min="0" max="1000" step="1" value="' + sliderFromEps(st.eps) + '" aria-label="Bell expansion ratio 10 to 800"></div>' +
            '<div class="b10-stats">' +
            '<div class="b10-stat"><small>EXIT MACH</small><b id="b10me">' + m.Me.toFixed(2) + '</b></div>' +
            '<div class="b10-stat"><small>MASS FLOW ṁ</small><b id="b10md">' + m.mdot.toFixed(2) + ' kg/s</b></div>' +
            '<div class="b10-stat"><small>EXHAUST v_e</small><b id="b10ve">' + m.ve.toFixed(0) + ' m/s</b></div>' +
            '<div class="b10-stat ' + (m.tuned ? 'ok' : '') + '"><small>THRUST</small><small class="b10-statf">F = ṁ·v_e</small><b id="b10f">' + (m.F / 1000).toFixed(1) + ' kN</b></div></div>' +
            '<div class="b10-tried" id="b10triedl">Controls tried: ' + ALL4.map(k => '<span class="' + (st.touched[k] ? 'ok' : '') + '">' + (st.touched[k] ? '✓ ' : '○ ') + ({ of: 'O/F', pc: 'chamber pressure', throat: 'throat', eps: 'bell' }[k]) + '</span>').join(' · ') + '</div>' +
            '<div class="b10-lock ' + (st.locked ? 'ok' : '') + '" id="b10lock">' + (st.locked ? '✓ SHOCK DIAMONDS LOCKED GREEN · EXHAUST VELOCITY IN THE GREEN' : 'Tune the throat and bell until the shock diamonds lock green for Mars’s thin air. Keep O/F near 3.0 to 3.8 for a hot, fast exhaust.') + '</div>';
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b10-toy"><div class="b8-col"><div class="b10-svgwrap" id="b10noz">' + nozzleSvg(st) + '</div>' + nozzleReadouts(st) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b10s2r"><div class="b8-hd"><span>TOY 10A · ENGINE BENCH</span><span>NOZZLE FLOW &amp; CONTINUITY</span></div>' +
            '<div class="b8-box" id="b10ctl">' + controls() + '</div>' +
            (st.locked ? lineHTML(S.avi) : '<p class="b8-sub">' + E(S.toyPlay) + '</p>') +
            '</div></div></div>';
          wire(); wireSpeech(F.body); bindScroll($('#b10s2r'));
          check();
        }
        function refresh() {
          const w = $('#b10noz'); if (w) w.innerHTML = nozzleSvg(st);
          const rd = $('#b10nozread'); if (rd) rd.outerHTML = nozzleReadouts(st);
          const c = $('#b10ctl'); if (c) c.innerHTML = controls();
          const m = engine(st);
          const all = triedAll(st);
          if (m.tuned && all && !st.locked) { st.locked = true; saveSt(st); sfx('ok'); draw(); return; }
          if (m.tuned && !all && !st.triedLock) { st.triedLock = true; saveSt(st); draw(); return; }
          if ((!m.tuned || all) && st.triedLock && !st.locked) { st.triedLock = false; saveSt(st); }
          check();
        }
        function check() {
          const all = triedAll(st);
          setNext(st.locked && all, st.locked && all ? 'Nozzle tuned — Yo has something to show you on the test stand.' : (!all && engine(st).tuned ? 'Shock diamonds are green — now try every slider: move all four Engine Bench controls.' : 'Move all four Engine Bench sliders and lock the shock diamonds green.'));
        }
        function wire() {
          const bind = (sel, key, fmt) => { const el = $(sel); if (!el) return; el.oninput = () => { st[key] = key === 'eps' ? epsFromSlider(el.value) : +el.value; st.touched[key] = true; saveSt(st); refresh(); bind2(); }; };
          bind('#b10of', 'of'); bind('#b10pc', 'pc'); bind('#b10th', 'throat'); bind('#b10ep', 'eps');
        }
        function bind2() { wire(); }
        hook.A.plug = () => { st.of = 3.4; st.pc = 60; st.throat = 80; st.eps = 340; st.touched = { of: 1, pc: 1, throat: 1, eps: 1 }; saveSt(st); draw(); refresh(); };
        draw();
        return;
      }

      /* ===== STEP 3: YO WRENCH TAP + TOY 10B TRUSS, I-BEAM & RESONANCE LAB ===== */
      if (n === 3) {
        const S = D.stage3;
        let shaking = false, shakeT = null;
        const triOk = () => st.braces.length === 2;
        const beamsOk = () => ['flat', 'tube', 'ibeam'].every(k => st.beamSeen[k]);
        function greenNow() { return triOk() && beamsOk() && st.beam === 'ibeam' && resonance(st) >= 78 && st.stiffMoved && st.shook; }
        function draw() {
          if (greenNow() && !st.resGreen) { st.resGreen = true; saveSt(st); }
          const f = resonance(st);
          F.body.innerHTML = '<div class="b8-grid wide b10-toy"><div class="b8-col"><div class="b10-svgwrap" id="b10truss">' + trussSvg(st, shaking) + '</div><div id="b10fft">' + fftSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b10s3r">' +
            (st.alarmed ? '<div class="b8-box"><div class="b8-hd"><span>TOY 10B · TRUSS BUILDER</span><span>TRIANGULATE THE FRAME</span></div>' +
              '<div class="b8-row"><button type="button" class="b8-btn' + (st.braces.includes('d1') ? ' on' : ' pri') + '" data-brace="d1">' + (st.braces.includes('d1') ? '✓ ' : '') + 'DIAGONAL BRACE ╱</button>' +
              '<button type="button" class="b8-btn' + (st.braces.includes('d2') ? ' on' : ' pri') + '" data-brace="d2">' + (st.braces.includes('d2') ? '✓ ' : '') + 'DIAGONAL BRACE ╲</button></div>' +
              '<div class="b8-hd"><span>BEAM SECTION · IDENTICAL MASS</span><span>FLAT PLATE · ROUND TUBE · I-BEAM</span></div>' +
              '<div class="b8-row"><button type="button" class="b8-btn' + (st.beam === 'flat' ? ' on' : '') + '" data-beam="flat">FLAT PLATE</button>' +
              '<button type="button" class="b8-btn' + (st.beam === 'tube' ? ' on' : '') + '" data-beam="tube">ROUND TUBE</button>' +
              '<button type="button" class="b8-btn' + (st.beam === 'ibeam' ? ' on' : '') + '" data-beam="ibeam">I-BEAM</button></div>' +
              '<div id="b10beam">' + beamSvg(st) + '</div>' +
              '<label class="b10-sl"><span>STAND STIFFNESS vs 42 Hz ENGINE VIBRATION</span><b id="b10stv">' + st.stiff + '%</b></label>' +
              '<input type="range" id="b10stiff" min="0" max="100" step="1" value="' + st.stiff + '" aria-label="Stand stiffness 0 to 100 percent">' +
              '<div class="b8-row"><button type="button" class="b8-btn pri" id="b10shake">SHAKE THE STAND · RESONANCE SHAKER</button><span class="b10-fn" id="b10fn">NATURAL FREQUENCY ' + f + ' Hz</span></div>' +
              '</div>' : '') +
            (st.alarmed ? '<div class="b10-storyhd">STORY · YO’S WRENCH TAP & THE 42 Hz ALARM</div>' : '') +
            lineHTML(S.yo) +
            '<div class="b8-row"><button type="button" class="b8-btn' + (st.yoTap ? '' : ' pri') + '" id="b10tap">' + (st.yoTap ? 'TAP THE STRUT AGAIN' : 'YO TAPS THE STRUT WITH A WRENCH') + '</button></div>' +
            (st.yoTap ? '<div class="b8-sfx">SFX CUE (MUTED PLAY): *BONG-G-G!* — the strut rings like a bell</div>' : '') +
            (st.alarmed ? '<div class="b8-line alarm b10-line"><div class="b10-who"><span>ALARM</span></div><p class="b8-txt">' + E(S.alarm) + '</p></div>' + S.lines.map(lineHTML).join('') : '') +
            (st.resGreen ? '<div class="b8-green" id="b10resgreen">STATUS GREEN · ' + E(S.statusGreen) + '</div>' : '') +
            '</div></div></div>';
          $('#b10tap').onclick = () => {
            st.yoTap = true; saveSt(st); sfx('bong', { vol: 0.9 });
            shaking = true; draw();
            clearTimeout(shakeT); shakeT = setTimeout(() => {
              shaking = false;
              if (!st.alarmed) { st.alarmed = true; saveSt(st); sfx('alarm', { vol: 0.6 }); if (GH.lamps) GH.lamps.setWarn(true); }
              draw();
            }, 1500);
          };
          $$('[data-brace]').forEach(b => { b.onclick = () => { const k = b.dataset.brace; if (!st.braces.includes(k)) st.braces.push(k); else st.braces = st.braces.filter(x => x !== k); saveSt(st); sfx('clang', { vol: 0.5 }); draw(); }; });
          $$('[data-beam]').forEach(b => { b.onclick = () => { st.beam = b.dataset.beam; st.beamSeen[st.beam] = true; saveSt(st); sfx('tap'); draw(); }; });
          const sl = $('#b10stiff'); if (sl) sl.oninput = () => { st.stiff = +sl.value; st.stiffMoved = true; st.shook = false; saveSt(st); $('#b10fft').innerHTML = fftSvg(st); const tw = $('#b10truss'); if (tw) tw.innerHTML = trussSvg(st, shaking); $('#b10fn').textContent = 'NATURAL FREQUENCY ' + resonance(st) + ' Hz'; $('#b10stv').textContent = st.stiff + '%'; check(); };
          const sh = $('#b10shake'); if (sh) sh.onclick = () => {
            st.shook = true; saveSt(st); shaking = true;
            const f2 = resonance(st); sfx(Math.abs(f2 - 42) < 6 ? 'bong' : 'hum', { vol: 0.7 });
            draw(); clearTimeout(shakeT); shakeT = setTimeout(() => { shaking = false; if (st.resGreen && GH.lamps) GH.lamps.setWarn(false); draw(); }, 1600);
          };
          wireSpeech(F.body); bindScroll($('#b10s3r'));
          check();
        }
        function check() {
          const ready = st.resGreen || greenNow();
          let msg = 'Listen to Yo tap the strut.';
          if (st.yoTap && !st.alarmed) msg = 'Listen…';
          else if (st.alarmed && !triOk()) msg = 'Add both diagonal braces to triangulate the frame into a truss.';
          else if (st.alarmed && !beamsOk()) msg = 'Compare all three beam sections: flat plate, round tube and I-beam.';
          else if (st.alarmed && st.beam !== 'ibeam') msg = 'Fit the I-beam section, then shake the stand.';
          else if (st.alarmed && resonance(st) < 70) msg = 'Raise the stand stiffness until the natural frequency moves well above 42 Hz.';
          else if (st.alarmed && !st.shook) msg = 'Press SHAKE THE STAND to see the FFT peak.';
          setNext(ready, ready ? 'Resonance damped — brief the ignition sequence.' : msg);
        }
        hook.A.plug = () => { st.yoTap = true; st.alarmed = true; st.braces = ['d1', 'd2']; st.beam = 'ibeam'; st.beamSeen = { flat: true, tube: true, ibeam: true }; st.stiff = 100; st.stiffMoved = true; st.shook = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 4: DAD MEMORY + STATE-MACHINE CALLBACK (BUILD 3 REUSE) ===== */
      if (n === 4) {
        const S = D.stage4;
        let active = st.fsmDone ? 'SHUTDOWN' : null, aborted = false, runT = [];
        const wiredOk = () => st.wired.length === SEQ.length && st.wired.every((k, i) => k === SEQ[i]);
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b10-toy"><div class="b8-col"><div class="b10-svgwrap" id="b10fsm">' + fsmSvg(active, aborted) + '</div>' +
            '<div class="b8-box"><div class="b8-hd"><span>WIRED SEQUENCE</span><span>BUILD 3 CALLBACK</span></div><div class="b10-wired" id="b10wired">' +
            SEQ.map((_, i) => '<span class="b10-slot' + (st.wired[i] ? (st.wired[i] === SEQ[i] ? ' ok' : ' bad') : '') + '">' + (i + 1) + '. ' + E(st.wired[i] || '—') + '</span>').join('<span class="b10-arr">→</span>') + '</div>' +
            '<div class="b10-fsmfb" id="b10fsmfb">' + (wiredOk() ? '✓ Sequence wired: SAFE → PURGE (nitrogen flush) → ARMED → IGNITE → FIRING → SHUTDOWN, with ABORT from every active state.' : 'Tap the states in the safe order to wire the ignition sequence.') + '</div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b10s4r">' +
            lineHTML(S.dad) + '<div class="b8-sfx">DAD MEMORY · DOES NOT LIGHT THE WHITE MESSAGE LAMP</div>' + lineHTML(S.kay) +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p>' +
            '<div class="b8-box"><div class="b8-hd"><span>STATE PALETTE</span><span>TAP IN ORDER</span></div><div class="b8-row">' +
            PALETTE.map(k => '<button type="button" class="b8-btn' + (st.wired.includes(k) ? ' on' : '') + '" data-state="' + k + '"' + (st.wired.includes(k) ? ' disabled' : '') + '>' + k + '</button>').join('') +
            '<button type="button" class="b8-btn" id="b10unwire">CLEAR</button></div>' +
            '<div class="b10-descs">' + SEQ.map(k => '<span><b>' + k + '</b> · ' + E(SEQ_DESC[k]) + '</span>').join('') + '</div></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn' + (wiredOk() && !st.fsmDone ? ' pri' : '') + '" id="b10dry"' + (wiredOk() ? '' : ' disabled') + '>DRY RUN THE SEQUENCE ▸</button>' +
            '<button type="button" class="b8-btn warn" id="b10fault"' + (wiredOk() ? '' : ' disabled') + '>SIMULATE SENSOR SPIKE → ABORT</button></div>' +
            '<div id="b10fsmstat" class="b10-lock' + (st.fsmDone ? ' ok' : '') + '">' + (st.fsmDone ? '✓ DRY RUN COMPLETE · ALL SIX STATES STEPPED IN ORDER' : 'Wire the sequence, then dry-run it.') + (st.abortSeen ? ' · ABORT path tested: spike → ABORT → SAFE.' : '') + '</div>' +
            (st.fsmDone ? lineHTML(S.avi) : '') +
            '</div></div></div>';
          $$('[data-state]').forEach(b => { b.onclick = () => {
            const k = b.dataset.state;
            if (k !== SEQ[st.wired.length]) { sfx('beep'); const fb = $('#b10fsmfb'); fb.textContent = 'Not yet—' + k + ' doesn’t come next. Brief it in order: ' + SEQ.join(' → ') + '.'; fb.classList.add('bad'); return; }
            st.wired.push(k); saveSt(st); sfx('relay', { vol: 0.5 }); draw();
          }; });
          $('#b10unwire').onclick = () => { st.wired = []; saveSt(st); draw(); };
          $('#b10dry').onclick = () => {
            if (!wiredOk()) return;
            runT.forEach(clearTimeout); runT = [];
            SEQ.forEach((k, i) => runT.push(setTimeout(() => { active = k; aborted = false; const w = $('#b10fsm'); if (w) w.innerHTML = fsmSvg(active, aborted); sfx('relay', { vol: 0.4 }); }, i * 600)));
            runT.push(setTimeout(() => { st.fsmDone = true; saveSt(st); sfx('ok'); draw(); }, SEQ.length * 600 + 200));
          };
          $('#b10fault').onclick = () => {
            if (!wiredOk()) return;
            runT.forEach(clearTimeout); runT = [];
            active = 'FIRING'; aborted = false; draw();
            runT.push(setTimeout(() => { aborted = true; active = null; sfx('alarm', { vol: 0.6 }); const w = $('#b10fsm'); if (w) w.innerHTML = fsmSvg(active, aborted); }, 700));
            runT.push(setTimeout(() => { aborted = false; active = 'SAFE'; st.abortSeen = true; saveSt(st); const w = $('#b10fsm'); if (w) w.innerHTML = fsmSvg(active, aborted); const s = $('#b10fsmstat'); if (s && !/ABORT path/.test(s.textContent)) s.textContent += ' · ABORT path tested: spike → ABORT → SAFE.'; }, 2000));
          };
          if (!st.dadSeen) { st.dadSeen = true; saveSt(st); if (GH.fileNotes) GH.fileNotes(['b10_dad_brief'], true); }
          setNext(st.fsmDone, st.fsmDone ? 'Sequence briefed — ignition telemetry prep and the static fire.' : 'Wire SAFE → PURGE → ARMED → IGNITE → FIRING → SHUTDOWN, then dry-run it.');
          wireSpeech(F.body); bindScroll($('#b10s4r'));
        }
        hook.A.plug = () => { st.wired = SEQ.slice(); st.fsmDone = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 5: IGNITION PREP (R-01C PAYOFF) + STATIC FIRE + MOM ===== */
      if (n === 5) {
        const S = D.stage5;
        const inPlay = b1ChoseC();
        let phase = st.fireDone ? 'SHUTDOWN' : 'SAFE', burnT = 0, timers = [];
        function closeR01C(how) {
          const c = r01cCard() || { id: 'R-01C', title: 'Fire risk until launch', build: 1 };
          const detail = how === 'purge'
            ? 'Closed in Build 10: a static spark tripped the hab wiring alarm during ignition telemetry prep; the inert purge and wiring check were run (+1 sol).'
            : 'Closed in Build 10: a static spark tripped the hab wiring alarm during ignition telemetry prep; the purge and wiring check were skipped and the wiring was made safe the long way (+4 sols).';
          if (GH.addRisk) GH.addRisk(Object.assign({}, c, { id: c.id || 'R-01C', code: 'R-01C', state: 'CLOSED', detail, mitigation: '' })); /* status text lives in detail only, so the risk pop-up shows it once */
          const b = GH.state(); GH.saveState({ time: b.time + (how === 'purge' ? 1 : 4), mat: b.mat });
          st.r01c = how; saveSt(st);
        }
        const r01cSettled = () => !inPlay || !!st.r01c;
        function r01cHTML() {
          if (!inPlay) return ''; /* Build 1 C not chosen: the R-01C beat is absent entirely */
          if (st.r01c) return '<div class="b10-r01 green" id="b10r01done">RISK CARD · R-01C · FIRE RISK UNTIL LAUNCH · CLOSED (GREEN) · ' + (st.r01c === 'purge' ? 'INERT PURGE &amp; WIRING CHECK RUN · +1 SOL' : 'PURGE &amp; WIRING CHECK SKIPPED · +4 SOLS') + '</div>' +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b10vr01c">VIEW RISK CARD</button></div>';
          return '<div class="b8-line alarm b10-line" id="b10spark"><div class="b10-who"><span>ALARM</span></div><p class="b8-txt">' + E(S.sparkAlarm) + '</p></div>' +
            '<div class="b8-sfx">SFX CUE (MUTED PLAY): crackle of a static spark · wiring alarm buzzer</div>' +
            '<div class="b10-r01" id="b10r01open">RISK CARD · R-01C · FIRE RISK UNTIL LAUNCH · OPEN (AMBER). Build 1 Option C comes due here, during ignition telemetry prep.</div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b10purge">RUN INERT PURGE &amp; WIRING CHECK (+1 SOL)</button>' +
            '<button type="button" class="b8-btn" id="b10skip">SKIP IT (+4 SOLS)</button></div>';
        }
        function draw() {
          const bud = GH.state();
          F.body.innerHTML = '<div class="b8-grid wide b10-toy"><div class="b8-col"><div class="b10-svgwrap" id="b10fire">' + fireSvg(burnT, phase) + '</div>' +
            '<div class="b10-statestrip" id="b10strip">' + SEQ.concat(['ABORT']).map(k => '<span class="b10-chip' + (phase === k ? ' on' : '') + (k === 'ABORT' ? ' ab' : '') + '" data-chip="' + k + '">' + k + '</span>').join('') + '</div>' +
            (st.fireDone ? '<div class="b8-green" id="b10firegreen">STATUS GREEN · ' + E(S.statusGreen) + '</div>' : '') + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b10s5r"><div class="b8-hd"><span>IGNITION TELEMETRY PREP</span><span>SOLS ELAPSED: ' + bud.time + '</span></div>' +
            r01cHTML() +
            '<div class="b8-box"><div class="b8-hd"><span>STATIC FIRE · 3.0 S FULL COMBUSTION</span><span>STATE MACHINE</span></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn' + (r01cSettled() && !st.fireDone ? ' pri' : '') + '" id="b10firebtn"' + (r01cSettled() ? '' : ' disabled') + '>' + (st.fireDone ? 'FIRE AGAIN · REPLAY' : 'READY… 3, 2, 1— FIRE!') + '</button>' +
            '<button type="button" class="b8-btn warn b10-abortbtn" id="b10abortbtn"' + (r01cSettled() ? '' : ' disabled') + '>ABORT</button>' +
            '<button type="button" class="b8-btn" id="b10spikebtn"' + (r01cSettled() ? '' : ' disabled') + '>SIMULATE SENSOR SPIKE → AUTO-ABORT</button></div>' +
            (st.aborted ? '<div class="b8-sfx" id="b10abortcue">SFX CUE (MUTED PLAY): abort alarm · valves slam shut · nitrogen purge hiss</div>' : '') +
            '<div class="b10-fsmfb" id="b10firestat">' + (st.aborted && !st.fireDone ? 'ABORT from ' + E(st.abortFrom || 'the sequence') + ' → SAFE. The engine is safe and unpowered. Press FIRE to run the sequence again.' : (st.fireDone ? 'Clean shutdown. Thrust 100% nominal.' : (r01cSettled() ? 'Press FIRE to run the wired ignition sequence. ABORT or a sensor spike drops any active state straight to ABORT, then SAFE.' : 'Settle the Build 1 C fire risk before lighting the engine.'))) + '</div></div>' +
            (st.fireDone ? S.after.map(lineHTML).join('') +
              '<div class="b8-row"><button type="button" class="b8-btn' + (st.momSeen ? '' : ' pri') + '" id="b10mom">' + (st.momSeen ? '▶ REPLAY MOM’S MESSAGE' : '✉ WHITE MESSAGE LAMP BLINKS · PLAY MESSAGE') + '</button></div>' +
              (st.momSeen ? '<div class="b8-sfx">WHITE MESSAGE LAMP · RECORDED PLAYBACK</div>' + lineHTML(S.mom) + S.tail.map(lineHTML).join('') : '') : '') +
            '</div></div></div>';
          if (inPlay && !st.r01c && !st.sparkSeen) { st.sparkSeen = true; saveSt(st); sfx('spark', { vol: 0.8 }); setTimeout(() => sfx('alarm', { vol: 0.5 }), 400); }
          if ($('#b10purge')) $('#b10purge').onclick = () => { closeR01C('purge'); sfx('hiss', { vol: 0.5 }); draw(); if (GH.openRiskPopup) GH.openRiskPopup(r01cCard()); };
          if ($('#b10skip')) $('#b10skip').onclick = () => { closeR01C('skip'); sfx('ok'); draw(); if (GH.openRiskPopup) GH.openRiskPopup(r01cCard()); };
          if ($('#b10vr01c')) $('#b10vr01c').onclick = () => { const c = r01cCard(); if (c && GH.openRiskPopup) GH.openRiskPopup(c); };
          $('#b10firebtn').onclick = runFire;
          const ab = $('#b10abortbtn'); if (ab) ab.onclick = () => doAbort('manual');
          const sp = $('#b10spikebtn'); if (sp) sp.onclick = () => doAbort('spike');
          if ($('#b10mom')) $('#b10mom').onclick = () => { st.momSeen = true; saveSt(st); if (GH.lamps) GH.lamps.setMessage(true, 'MOM'); sfx('chime', { vol: 0.7 }); voice(S.mom.voice); draw(); };
          check();
          wireSpeech(F.body); bindScroll($('#b10s5r'));
        }
        function setPhase(k) { phase = k; const w = $('#b10fire'); if (w) w.innerHTML = fireSvg(burnT, phase); $$('[data-chip]').forEach(c => c.classList.toggle('on', c.dataset.chip === k)); const s = $('#b10firestat'); if (s) s.textContent = 'STATE: ' + k + (SEQ_DESC[k] ? ' · ' + SEQ_DESC[k] : ''); }
        let running = false, demoTimers = [];
        const ACTIVE = ['PURGE', 'ARMED', 'IGNITE', 'FIRING'];
        function clearTimers() { timers.forEach(clearInterval); timers.forEach(clearTimeout); timers = []; demoTimers.forEach(clearTimeout); demoTimers = []; }
        /* ABORT from any active state (Build 3 discipline). Before a run, ABORT shows the path from SAFE's next state is not active,
           so a spike demo first steps into PURGE, then aborts from there. */
        function doAbort(kind) {
          if (!r01cSettled()) return;
          if (!running) {
            if (kind !== 'spike') { const s = $('#b10firestat'); if (s) s.textContent = 'Nothing is running. Press FIRE, then press ABORT during PURGE, ARMED, IGNITE or FIRING — or press SIMULATE SENSOR SPIKE to watch the auto-ABORT.'; sfx('beep', { vol: 0.4 }); return; }
            running = true; clearTimers(); setPhase('PURGE'); sfx('hiss', { vol: 0.5 });
            demoTimers.push(setTimeout(() => abortNow('spike', 'PURGE'), 900));
            return;
          }
          abortNow(kind, phase);
        }
        function abortNow(kind, from) {
          clearTimers(); running = false; burnT = 0;
          st.aborted = true; st.abortFrom = from; saveSt(st);
          setPhase('ABORT'); sfx('alarm', { vol: 0.6 });
          const s = $('#b10firestat'); if (s) s.textContent = (kind === 'spike' ? 'SENSOR SPIKE during ' : 'ABORT pressed during ') + from + ' → ABORT: valves closed, igniter off.';
          timers.push(setTimeout(() => { sfx('hiss', { vol: 0.4 }); }, 700));
          timers.push(setTimeout(() => { setPhase('SAFE'); draw(); }, 1500));
        }
        function runFire() {
          if (!r01cSettled()) return;
          clearTimers(); running = true;
          st.fired = true; st.aborted = false; saveSt(st);
          const steps = [['SAFE', 0], ['PURGE', 800], ['ARMED', 1700], ['IGNITE', 2500]];
          steps.forEach(([k, t]) => timers.push(setTimeout(() => { setPhase(k); sfx(k === 'PURGE' ? 'hiss' : (k === 'IGNITE' ? 'spark' : 'relay'), { vol: 0.5 }); }, t)));
          timers.push(setTimeout(() => {
            setPhase('FIRING'); sfx('roar', { vol: 0.9 });
            const t0 = performance.now();
            const iv = setInterval(() => { burnT = Math.min(3, (performance.now() - t0) / 1000); const w = $('#b10fire'); if (w) w.innerHTML = fireSvg(burnT, 'FIRING'); if (burnT >= 3) clearInterval(iv); }, 100);
            timers.push(iv);
          }, 3300));
          timers.push(setTimeout(() => { setPhase('SHUTDOWN'); sfx('hiss', { vol: 0.4 }); }, 6500));
          timers.push(setTimeout(() => { running = false; st.fireDone = true; saveSt(st); sfx('ok'); draw(); }, 7300));
        }
        function check() {
          const ready = st.fireDone && st.momSeen;
          setNext(ready, ready ? 'Static fire complete — pick the flight-chamber build.' : (!r01cSettled() ? 'Settle the Build 1 C fire risk, then fire the engine.' : (!st.fireDone ? 'Fire the engine for the 3.0 s static fire.' : 'Play Mom’s message from the white Message lamp.')));
        }
        hook.A.plug = () => { if (inPlay && !st.r01c) { closeR01C('purge'); } st.fireDone = true; st.momSeen = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 6: TRADE-OFF A/B/C + RISK CARDS ===== */
      if (n === 6) {
        const S = D.stage6;
        function draw(openPopup) {
          const cur = S.options.find(o => o.k === st.plan);
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('FLIGHT-CHAMBER BUILD', 'CHOOSE THE ENGINE TRADE-OFF') + lineHTML(S.avi) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b10s6r"><div class="b8-hd"><span>TRADE-OFF · FLIGHT-CHAMBER BUILD</span><span>RISK CARDS</span></div>' +
            '<div class="b8-trade">' + S.options.map(o => '<button type="button" class="b8-opt' + (st.plan === o.k ? ' sel' : '') + '" data-plan="' + o.k + '"' + (st.committed ? ' disabled' : '') + '><div class="ohd b10-ohd"><span class="b10-oname">' + E(String(o.name).split(' · ')[0]) + '</span><span class="otag b10-otag">' + String(o.cost).split(' · ').map(E).join('<br>') + '</span><span class="b10-osub">' + String(o.name).split(' · ').slice(1).map(E).join(' · ') + '</span></div><div class="osum">' + E(o.desc) + '</div></button>').join('') + '</div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b10commit"' + (st.committed ? ' disabled' : '') + '>' + (st.committed ? 'BUILD COMMITTED ✓' : 'COMMIT BUILD') + '</button>' +
            (st.committed && st.plan !== 'B' ? '<button type="button" class="b8-btn" id="b10vrisk">VIEW RISK CARD</button>' : '') + '</div>' +
            (st.committed && cur ? '<div class="' + (cur.k === 'A' ? 'b10-amber' : 'b8-green') + '" id="b10cstat">✓ COMMITTED ' + E(cur.name) + (cur.k === 'A' ? ' · OPEN Risk Card logged: “Throat thermal margin”.' : (cur.k === 'C' ? ' · Engine risk kept REDUCED.' : ' · Discussed static trade-off: heavier, gentler on the metal.')) + '</div>' : '') +
            '</div></div></div>';
          $$('[data-plan]').forEach(b => { b.onclick = () => { if (st.committed) return; st.plan = b.dataset.plan; saveSt(st); draw(); }; });
          $('#b10commit').onclick = () => {
            if (!st.plan) { sfx('beep'); setNext(false, 'Pick Option A, B, or C first.'); return; }
            st.committed = true; saveSt(st);
            const o = S.options.find(x => x.k === st.plan);
            if (GH.addRisk) {
              ['b10_throat', 'b10_opt_b', 'b10_engine'].forEach(id => { GH.removeRisk && GH.removeRisk(id); });
              if (o.k !== 'B') GH.addRisk(o.risk);
            }
            sfx('ok'); draw(true);
          };
          if ($('#b10vrisk')) $('#b10vrisk').onclick = () => { const o = S.options.find(x => x.k === st.plan); if (o && GH.openRiskPopup) GH.openRiskPopup(popupRisk(o.risk)); };
          if (openPopup && cur && cur.k !== 'B' && GH.openRiskPopup) GH.openRiskPopup(popupRisk(cur.risk));
          setNext(!!st.committed, st.committed ? 'Build committed — file your Got It notes.' : 'Choose a flight-chamber build and commit it.');
          wireSpeech(F.body); bindScroll($('#b10s6r'));
        }
        hook.A.plug = () => { if (!st.committed) { st.plan = st.plan || 'C'; saveSt(st); $('#b10commit').click(); } };
        draw(false);
        return;
      }

      /* ===== STEP 7: GOT IT + MORE FOR MY NOTES ===== */
      if (n === 7) {
        const S = D.stage7;
        let showMore = false;
        const card = (q, picked, prefix) => '<div class="b8-qlist" data-q="' + E(prefix) + '">' + q.opts.map((o, idx) =>
          '<button type="button" class="b8-qopt ' + (picked ? 'revealed ' + (o.right ? 'right' : (o.id === picked ? 'wrong' : '')) : '') + '" data-oid="' + E(o.id) + '" data-idx="' + idx + '">' + U(o.text) +
          (picked ? '<div class="b8-qwhy"><span class="b8-qtag">' + E(o.tag) + '</span>' + U(o.why) + '</div>' : '') + '</button>').join('') + '</div>';
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b10s7l">' +
            '<div class="b8-line kay b10-line"><div class="b10-who"><span>GOT IT · BUILD 10</span>' + sayBtn(S.introVoice) + '</div><p class="b8-txt">' + E(S.gotIt.prompt) + '</p></div>' +
            card(S.gotIt, st.gotIt, 'gotit') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b10mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (2 CONCEPTS)') + '</button></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b10s7r">' + (showMore ? S.moreNotes.map(mn => '<div class="b8-box"><div class="b8-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div><p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' + card(mn, st.mn[mn.id] || null, mn.id) + '</div>').join('')
              : '<div class="b8-box"><div class="b8-hd"><span>OPTIONAL DEEP-DIVE</span><span>2 EXTRA CONCEPTS</span></div><p class="b8-sub">Click <b>MORE FOR MY NOTES</b> for structural resonance and state-machine safety. Not required to finish Build 10 — every choice shows its explanation, even on a first-try right answer.</p></div>') + '</div></div></div>';
          $$('[data-q="gotit"] .b8-qopt').forEach(b => { b.onclick = () => { st.gotIt = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; });
          S.moreNotes.forEach(mn => { $$('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => { b.onclick = () => { st.mn[mn.id] = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; }); });
          $('#b10mnbtn').onclick = () => { showMore = !showMore; draw(); };
          if (st.gotIt === 'right') { setNext(true, 'Got It filed — continue to the Build 10 wrap.'); if (GH.fileNotes) GH.fileNotes(['b10_gotit'], true); }
          else setNext(false, st.gotIt ? 'Read all four explanations, then tap the Right Principle.' : 'Pick the Right Principle for your Got It notes.');
          wireSpeech(F.body); bindScroll($('#b10s7l')); bindScroll($('#b10s7r'));
        }
        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 8: WRAP + CODE LAWS #18 & #19 ===== */
      if (n === 8) {
        st.done = true; saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(10);
        sfx('ok');
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('BUILD 10 COMPLETE', 'LIGHT THE FIRE · −4 PARTS NOMINAL') + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b10s8r"><div class="b8-green">✓ STATIC FIRE COMPLETE · RESONANCE DAMPED AT 78 Hz · IGNITION STATE MACHINE PROVEN</div>' +
          '<div class="b8-box"><div class="b8-hd"><span>DECRYPTED IN THE CODE</span><span>INTERACTIVE HOLO SIMS</span></div><div class="b8-laws">' +
          D.stage8.laws.map(L => '<div class="b8-law"><div class="lmeta"><span class="lnum">' + E(L.num) + '</span><span class="lname">' + E(L.name) + '</span>' + L.eqs.map(q => '<span class="leq b10-leql">' + E(q) + '</span>').join('') + '</div><div class="b8-row">' +
            L.tools.map(t => '<button type="button" class="b8-btn pri" data-holo="' + t + '">' + E(L.labels[t]) + '</button>').join('') + '</div></div>').join('') +
          '</div></div>' +
          '<div class="b8-box"><div class="b8-hd"><span>NEXT ON THE ROADMAP</span><span>LEG 4</span></div><p class="b8-sub">Build 10 is checked off on Main Deck. Next up in Leg 4: Build 11, Feed the Beast.</p></div></div></div></div>';
        $$('[data-holo]').forEach(b => { b.onclick = () => { if (window.PW_SCX && PW_SCX.mathTool) PW_SCX.mathTool(b.dataset.holo); }; });
        setNext(true, 'Build 10 complete! Return to Main Deck.');
        bindScroll($('#b10s8r'));
      }
    }
  });
})();
