/* GET HOME · Build 11: Feed the Beast (Leg 4). Block 2 = the toys; Block 3 = story screens and dialogue.
   Canon: Full Game Script Rev 2 (pp. 60-63). Route: #/b11/1 .. #/b11/10 (shell, not on the deck). Block 5 = voices, SFX, Got It + More notes (#/b11/9), wrap with Code Laws #20-#22 (#/b11/10).
   Toys are split across steps so every scripted control fits 1180x820 without dropping any:
   step 2 = Toy 11A Pascal Hydraulic Jack; step 3 = Yo's 110% beat + cavitation alarm + KAY's explanation;
   step 4 = M11 picker, then Toy 11B Pipe Drop & Cavitation Pump (picker yields to the toy so all controls fit);
   step 5 = Toy 11B Series Chain builder with the bypass valve beat, Musk Step 4 and series reliability dialogue;
   step 6 = Solar Conjunction blackout alarm. */
(function () {
  const D = window.GH_B11;
  if (!D || !window.GH) return;

  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b11';
  const TOTAL = 10;
  const V = 'assets/audio/voice/';
  const ART = D.art.img;
  const fmt = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const f1 = x => fmt(x, 1), f2 = x => fmt(x, 2), f0 = x => fmt(Math.round(x), 0);

  const COMPS = [
    { id: 'valve', name: 'Valve' }, { id: 'filter', name: 'Filter' }, { id: 'inducer', name: 'Inducer' },
    { id: 'pump', name: 'Pump' }, { id: 'seal', name: 'Seal' }, { id: 'injector', name: 'Injector' },
    { id: 'bypass', name: 'Bypass valve', extra: true }, { id: 'regulator', name: 'Regulator' }
  ];
  const DEF = () => ({
    fin: 100, d1: 2, d2: 6, pushed: false, jackTried: {}, liftedOnce: false,
    h: 2, dp: 4, rpm: 60, pin: 60, cavSeen: false, clearAfterCav: false, bTried: {},
    comps: { valve: 1, filter: 1, inducer: 1, pump: 1, seal: 1, injector: 1, bypass: 1 },
    rel: { valve: 0.95, filter: 0.95, inducer: 0.95, pump: 0.95, seal: 0.95, injector: 0.95, bypass: 0.95, regulator: 0.95 },
    bypassDeleted: false, cTried: false,
    picked: [], pickFb: null, fixReady: false, pump110: false, cavAlarmed: false, fixCav: false,
    plan: null, committed: false, gotIt: null, mn: {}, done: false, partsPaid: false
  });
  const loadSt = () => { try { const s = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); const d = DEF(); s.jackTried = s.jackTried || {}; s.bTried = s.bTried || {}; s.picked = s.picked || []; s.comps = Object.assign({}, d.comps, s.comps || {}); s.mn = s.mn || {}; s.rel = Object.assign({}, d.rel, s.rel || {}); return s; } catch (e) { return DEF(); } };
  const saveSt = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio && GH.audio.sfx) GH.audio.sfx(n, o); };
  const voice = src => { if (src && GH.audio && GH.audio.voice) GH.audio.voice(V + src); };
  const sayBtn = v => v ? '<button type="button" class="b8-say b11-say" data-say="' + E(v) + '">▶ LISTEN</button>' : '';
  function wireSpeech(root) { root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => voice(b.dataset.say); }); }

  function bindScroll(el) {
    if (!el) return;
    const host = el.parentElement;
    let btn = el._b11more || (host && host.querySelector(':scope > .b11-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b11-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b11more = btn;
    const upd = () => {
      const need = el.scrollHeight - el.clientHeight > 14;
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      btn.classList.toggle('hide', !need || atEnd);
    };
    el.addEventListener('scroll', upd, { passive: true });
    requestAnimationFrame(upd); setTimeout(upd, 150);
  }
  function lineHTML(l) {
    let body = U(l.text);
    if (l.formula) body += '<span class="b11-formula" data-formula>' + E(l.formula) + '</span>' + (l.after ? '<span class="b11-after">' + U(l.after) + '</span>' : '');
    return '<div class="b8-line b11-line ' + E(l.cls || '') + '"><div class="b11-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + body + '</p></div>';
  }
  const alarmHTML = (t, id, v) => '<div class="b8-line alarm b11-line"' + (id ? ' id="' + id + '"' : '') + '><div class="b11-who"><span>ALARM</span>' + sayBtn(v) + '</div><p class="b8-txt">' + E(t) + '</p></div>';
  const greenHTML = (parts, id, v) => '<div class="b8-green b11-green"' + (id ? ' id="' + id + '"' : '') + '><b>STATUS GREEN</b>' + sayBtn(v) + parts.map(x => '<span>' + E(x) + '</span>').join('') + '</div>';
  const artHTML = (top, sub) => '<div class="b8-art b10-fit b11-fit"><img src="' + E(ART) + '" alt="' + E(D.art.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>';

  /* ===== TOY 11A MODEL: Pascal Hydraulic Jack =====
     P = F1 / A1 = F2 / A2 ; F_out = F_in × (D2 / D1)² ; stroke ratio = s1 / s2 = (D2 / D1)² (equal fluid volume).
     Hand-pump input stroke 30 cm. Engine block 300 kg on Mars (g = 3.71 m/s²) weighs 1,113 N. */
  const S_IN = 30, ENGINE_KG = 300, G_MARS = 3.71, ENGINE_W = ENGINE_KG * G_MARS;
  function jack(st) {
    const A1 = Math.PI * Math.pow(st.d1 / 200, 2), A2 = Math.PI * Math.pow(st.d2 / 200, 2);
    const ratio = Math.pow(st.d2 / st.d1, 2);
    const pPa = st.fin / A1;
    const fout = st.fin * ratio;
    const lift = fout >= ENGINE_W;
    return { A1, A2, ratio, pBar: pPa / 1e5, fout, sOut: S_IN / ratio, lift, need: ENGINE_W / ratio };
  }
  function jackSvg(st) {
    const m = jack(st);
    const moved = st.pushed && m.lift;
    const r1 = 10 + st.d1 * 5;            // small piston half-width px
    const r2 = 28 + st.d2 * 4.2;          // large piston half-width px
    const x1 = 120, x2 = 420;
    const top1 = 150, top2 = 250;         // cylinder tops
    const bot = 440;                      // fluid line bottom
    const p1 = moved ? 70 : 0;            // small piston travel px (down)
    const p2 = moved ? Math.max(6, Math.min(70, 70 / m.ratio * 4)) : 0; // large piston travel px (up), drawn exaggerated for small ratios but always shorter
    const y1 = top1 + 30 + p1, y2 = top2 + 90 - p2;
    const engY = y2 - 56 - 66;
    const fluid = '#2f8fe0';
    const gauge = (cx, cy, val) => '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#0a1c33" stroke="#cfe6ff" stroke-width="3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 20 * Math.cos(-2.4 + Math.min(1, val / 60) * 4.8)) + '" y2="' + (cy + 20 * Math.sin(-2.4 + Math.min(1, val / 60) * 4.8)) + '" stroke="#ffe09c" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#ffe09c"/>' +
      '<text x="' + cx + '" y="' + (cy + 52) + '" text-anchor="middle" fill="#ffe09c" font-size="17" font-weight="900" font-family="monospace">P = ' + f2(val) + ' bar</text>';
    return '<svg viewBox="0 0 640 540" class="b11-svg" role="img" aria-label="Pascal hydraulic jack: small piston, fluid line and large piston lifting the engine block">' +
      '<text x="14" y="24" text-anchor="start" fill="#8ee8ff" font-size="17" font-weight="900" font-family="monospace">TOY 11A · PASCAL HYDRAULIC JACK</text>' +
      /* fluid line */
      '<rect x="' + (x1 - r1) + '" y="' + top1 + '" width="' + (2 * r1) + '" height="' + (bot - top1) + '" fill="' + fluid + '" opacity=".85"/>' +
      '<rect x="' + (x2 - r2) + '" y="' + top2 + '" width="' + (2 * r2) + '" height="' + (bot - top2) + '" fill="' + fluid + '" opacity=".85"/>' +
      '<rect x="' + (x1 - r1) + '" y="' + (bot - 26) + '" width="' + (x2 - x1 + r1 + r2) + '" height="26" fill="' + fluid + '" opacity=".85"/>' +
      /* cylinder walls */
      '<path d="M' + (x1 - r1 - 5) + ' ' + top1 + ' V' + bot + ' H' + (x2 - r2 - 5) + '" stroke="#d7e6f5" stroke-width="5" fill="none"/>' +
      '<path d="M' + (x1 + r1 + 5) + ' ' + top1 + ' V' + (bot - 36) + ' H' + (x2 + r2 + 5) + ' V' + top2 + '" stroke="#d7e6f5" stroke-width="5" fill="none"/>' +
      '<line x1="' + (x2 - r2 - 5) + '" y1="' + bot + '" x2="' + (x2 + r2 + 5) + '" y2="' + bot + '" stroke="#d7e6f5" stroke-width="5"/>' +
      /* small piston */
      '<rect x="' + (x1 - r1) + '" y="' + (y1 - 16) + '" width="' + (2 * r1) + '" height="16" rx="3" fill="#c9704a" stroke="#ffb08a" stroke-width="2" class="b11-mv"/>' +
      '<rect x="' + (x1 - 5) + '" y="' + (y1 - 16 - 110) + '" width="10" height="110" fill="#b9c6d6" class="b11-mv"/>' +
      '<rect x="' + (x1 - 34) + '" y="' + (y1 - 16 - 124) + '" width="68" height="16" rx="6" fill="#e8d9a8" class="b11-mv"/>' +
      '<text x="' + (x1 + 44) + '" y="' + (y1 - 132) + '" text-anchor="start" fill="#fff" font-size="17" font-weight="900" font-family="monospace">F₁ = ' + st.fin + ' N</text>' +
      (moved ? '<path d="M' + (x1 + r1 + 22) + ' ' + (top1 + 14) + ' v56 m-8 -10 l8 10 l8 -10" stroke="#ffe09c" stroke-width="3" fill="none"/><text x="' + (x1 + r1 + 34) + '" y="' + (top1 + 48) + '" fill="#ffe09c" font-size="15" font-weight="900" font-family="monospace">s₁ = ' + S_IN + ' cm</text>' : '') +
      /* large piston + engine */
      '<rect x="' + (x2 - r2) + '" y="' + (y2 - 16) + '" width="' + (2 * r2) + '" height="16" rx="3" fill="#c9704a" stroke="#ffb08a" stroke-width="2" class="b11-mv"/>' +
      '<rect x="' + (x2 - 9) + '" y="' + (y2 - 56) + '" width="18" height="40" fill="#b9c6d6" class="b11-mv"/>' +
      '<g class="b11-mv"><rect x="' + (x2 - 85) + '" y="' + engY + '" width="170" height="66" rx="8" fill="#27476b" stroke="#9ed8ff" stroke-width="3"/>' +
      '<text x="' + x2 + '" y="' + (engY + 28) + '" text-anchor="middle" fill="#fff" font-size="17" font-weight="900" font-family="monospace">ENGINE BLOCK</text>' +
      '<text x="' + x2 + '" y="' + (engY + 52) + '" text-anchor="middle" fill="#cfe6ff" font-size="15" font-weight="800" font-family="monospace">' + ENGINE_KG + ' kg · ' + f0(ENGINE_W) + ' N ON MARS</text></g>' +
      (st.pushed && !m.lift ? '<text x="' + x2 + '" y="' + (engY - 10) + '" text-anchor="middle" fill="#ff948d" font-size="16" font-weight="900" font-family="monospace">TOO HEAVY TO LIFT</text>' : '') +
      (moved ? '<text x="' + (x2 + r2 + 4 > 630 ? 630 : x2 + r2 + 4) + '" y="' + (y2 - 30) + '" text-anchor="' + (x2 + r2 + 4 > 530 ? 'end' : 'start') + '" fill="#7bffbe" font-size="15" font-weight="900" font-family="monospace">↑ s₂ = ' + f2(m.sOut) + ' cm</text>' : '') +
      /* labels */
      '<text x="' + x1 + '" y="' + (bot + 28) + '" text-anchor="middle" fill="#cfe6ff" font-size="16" font-weight="900" font-family="monospace">A₁ · D₁ = ' + st.d1 + ' cm</text>' +
      '<text x="' + x2 + '" y="' + (bot + 28) + '" text-anchor="middle" fill="#cfe6ff" font-size="16" font-weight="900" font-family="monospace">A₂ · D₂ = ' + st.d2 + ' cm</text>' +
      '<text x="320" y="' + (bot - 4) + '" text-anchor="middle" fill="#eaf6ff" font-size="15" font-weight="900" font-family="monospace">SEALED FLUID</text>' +
      gauge(232, 236, m.pBar) + gauge(232, 340, m.pBar) +
      '<text x="320" y="505" text-anchor="middle" fill="#ffe09c" font-size="19" font-weight="900" font-family="monospace">P = F₁/A₁ = F₂/A₂</text>' +
      '<text x="320" y="530" text-anchor="middle" fill="#c7d2fe" font-size="16" font-weight="800" font-family="monospace">P = ' + st.fin + ' N ÷ ' + (m.A1 * 1e4).toFixed(2) + ' cm² = ' + f2(m.pBar) + ' bar on both gauges</text>' +
      '</svg>';
  }

  /* ===== TOY 11B MODEL: Pipe Drop & Cavitation Pump =====
     Tuning values (not in the script): chilled test fluid ρ = 1,000 kg/m³, Mars g = 3.71 m/s², vapor pressure 20 kPa.
     Pump inlet pressure = tank ullage pressure + head (ρ·g·h) − pipe friction drop − impeller suction.
     Pipe friction drop = 40 kPa × (RPM/100)² × (4 cm ÷ D)² ; impeller suction = 12 kPa × (RPM/100)².
     Ullage (inlet pressure slider) 20 to 160 kPa; tank height 0.5 to 8 m; pipe diameter 2 to 12 cm; pump RPM 0 to 110%.
     Cavitation when inlet pressure at the impeller falls below the vapor pressure. Flow = 40 kg/s × RPM/100 (drops 30% while cavitating). */
  const RHO = 1000, P_VAP = 20, FLOW_NOM = 40;
  function pump(st) {
    const ull = st.pin;
    const head = RHO * G_MARS * st.h / 1000;
    const rr = Math.pow(st.rpm / 100, 2);
    const fric = 40 * rr * Math.pow(4 / st.dp, 2);
    const suc = 12 * rr;
    const pin = ull + head - fric - suc;
    const cav = pin < P_VAP;
    const flow = FLOW_NOM * st.rpm / 100 * (cav ? 0.7 : 1);
    return { ull, head, fric, suc, pin, cav, flow };
  }
  function pumpSvg(st) {
    const m = pump(st);
    const tankTop = 250 - st.h * 16;                 // liquid surface
    const pipeH = 6 + st.dp * 3.2;                   // pipe thickness px
    const py = 400;                                  // pipe centre
    const cx = 470, cy = py, R = 78;
    const spin = st.rpm > 0 ? (1.6 / Math.max(0.1, st.rpm / 60)).toFixed(2) : 0;
    let blades = '';
    for (let i = 0; i < 6; i++) blades += '<path d="M' + cx + ' ' + cy + ' Q' + (cx + 30) + ' ' + (cy - 44) + ' ' + (cx + 14) + ' ' + (cy - 70) + '" stroke="#dfe9f5" stroke-width="7" fill="none" stroke-linecap="round" transform="rotate(' + (i * 60) + ' ' + cx + ' ' + cy + ')"/>';
    let bubbles = '';
    if (m.cav) {
      const pts = [[-50, -30, 9], [-30, -55, 6], [10, -62, 11], [45, -40, 7], [58, 5, 9], [40, 45, 6], [-5, 60, 10], [-45, 35, 7], [-62, 0, 5], [20, 25, 8], [-15, -20, 6], [30, -15, 5]];
      pts.forEach((b, i) => { bubbles += '<circle class="b11-bub" style="animation-delay:' + (i * 0.11).toFixed(2) + 's" cx="' + (cx + b[0]) + '" cy="' + (cy + b[1]) + '" r="' + b[2] + '" fill="rgba(220,245,255,.75)" stroke="#fff" stroke-width="2"/>' +
        '<path class="b11-flash" style="animation-delay:' + (i * 0.11 + 0.5).toFixed(2) + 's" d="M' + (cx + b[0] - 12) + ' ' + (cy + b[1]) + ' h24 M' + (cx + b[0]) + ' ' + (cy + b[1] - 12) + ' v24" stroke="#ffe27a" stroke-width="3"/>'; });
    }
    const gcol = m.cav ? '#ff7e75' : '#7bffbe';
    return '<svg viewBox="0 0 640 540" class="b11-svg' + (m.cav ? ' cav' : '') + '" role="img" aria-label="Propellant tank, suction pipe and turbopump impeller cutaway">' +
      '<text x="320" y="24" text-anchor="middle" fill="#8ee8ff" font-size="17" font-weight="900" font-family="monospace">TOY 11B · PIPE DROP &amp; CAVITATION PUMP</text>' +
      /* tank */
      '<rect x="40" y="90" width="150" height="' + (py + pipeH / 2 - 90) + '" rx="14" fill="#0a1c33" stroke="#d7e6f5" stroke-width="4"/>' +
      '<rect x="44" y="94" width="142" height="' + Math.max(0, tankTop - 94) + '" fill="#8fa6c4" opacity=".35"/>' +
      '<rect x="44" y="' + tankTop + '" width="142" height="' + (py + pipeH / 2 - 4 - tankTop) + '" fill="#3fb6e8" opacity=".8"/>' +
      '<text x="115" y="' + (tankTop - 10 > 112 ? tankTop - 10 : 112) + '" text-anchor="middle" fill="#eaf6ff" font-size="14" font-weight="900" font-family="monospace">ULLAGE ' + m.ull + ' kPa</text>' +
      '<text x="115" y="76" text-anchor="middle" fill="#cfe6ff" font-size="15" font-weight="900" font-family="monospace">PROPELLANT TANK</text>' +
      '<line x1="200" y1="' + tankTop + '" x2="222" y2="' + tankTop + '" stroke="#ffe09c" stroke-width="2"/><line x1="211" y1="' + tankTop + '" x2="211" y2="' + py + '" stroke="#ffe09c" stroke-width="2"/>' +
      '<text x="216" y="' + ((tankTop + py) / 2 + 5) + '" fill="#ffe09c" font-size="15" font-weight="900" font-family="monospace">h = ' + f1(st.h) + ' m</text>' +
      /* suction pipe */
      '<rect x="188" y="' + (py - pipeH / 2) + '" width="' + (cx - R - 188) + '" height="' + pipeH + '" fill="#3fb6e8" opacity=".8" stroke="#d7e6f5" stroke-width="3"/>' +
      '<text x="300" y="' + (py + pipeH / 2 + 24) + '" text-anchor="middle" fill="#cfe6ff" font-size="15" font-weight="900" font-family="monospace">SUCTION PIPE D = ' + f1(st.dp) + ' cm</text>' +
      /* impeller cutaway */
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 8) + '" fill="#0a1c33" stroke="' + (m.cav ? '#ff7e75' : '#d7e6f5') + '" stroke-width="5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#123a5c"/>' +
      '<g' + (spin ? ' class="b11-spin" style="animation-duration:' + spin + 's;transform-origin:' + cx + 'px ' + cy + 'px"' : '') + '>' + blades + '</g>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="12" fill="#c9704a" stroke="#ffb08a" stroke-width="2"/>' +
      bubbles +
      /* discharge */
      '<rect x="' + (cx - 16) + '" y="' + (cy - R - 8 - 90) + '" width="32" height="92" fill="#3fb6e8" opacity=".8" stroke="#d7e6f5" stroke-width="3"/>' +
      '<text x="' + (cx + 26) + '" y="' + (cy - R - 50) + '" fill="#cfe6ff" font-size="15" font-weight="900" font-family="monospace">DISCHARGE</text>' +
      '<text x="' + cx + '" y="' + (cy + R + 34) + '" text-anchor="middle" fill="#cfe6ff" font-size="15" font-weight="900" font-family="monospace">IMPELLER · ' + st.rpm + '% RPM</text>' +
      /* gauge + status */
      '<rect x="40" y="470" width="560" height="60" rx="10" fill="#050f20" stroke="' + gcol + '" stroke-width="2"/>' +
      '<text x="320" y="494" text-anchor="middle" fill="' + gcol + '" font-size="16" font-weight="900" font-family="monospace">IMPELLER INLET: ' + f1(m.pin) + ' kPa · <tspan fill="#ffe09c">VAPOR PRESSURE: ' + P_VAP + ' kPa</tspan></text>' +
      '<text x="320" y="519" text-anchor="middle" fill="' + gcol + '" font-size="16" font-weight="900" font-family="monospace">' + (m.cav ? '⚠ CAVITATION · BUBBLES COLLAPSE ON THE BLADES' : '✓ NO CAVITATION · SUCTION HEAD GREEN') + ' · FLOW ' + f1(m.flow) + ' kg/s</text>' +
      '</svg>';
  }

  /* ===== TOY 11B MODEL: Series Chain =====
     R_total = R₁ × R₂ × ... × Rₙ ; Fail = 1 − R_total */
  function chain(st) {
    const on = COMPS.filter(c => st.comps[c.id]);
    const R = on.reduce((a, c) => a * st.rel[c.id], 1);
    return { on, R, fail: 1 - R };
  }
  function chainBar(st) {
    const m = chain(st);
    const pct = x => (x * 100).toFixed(1) + '%';
    let run = 1;
    return '<div class="b11-chain" id="b11chainbar">' +
      '<div class="b11-chainrow">' + m.on.map((c, i) => { run *= st.rel[c.id]; return (i ? '<span class="b11-mul">×</span>' : '') + '<span class="b11-chip' + (c.extra ? ' extra' : '') + '"><small>' + E(c.name.toUpperCase()) + '</small><b>' + st.rel[c.id].toFixed(2) + '</b></span>'; }).join('') + '</div>' +
      '<div class="b11-bars"><div class="b11-barlab">RELIABILITY (R)</div><div class="b11-bar"><i style="width:' + (m.R * 100).toFixed(1) + '%"></i><b id="b11R">' + pct(m.R) + '</b></div>' +
      '<div class="b11-barlab">FAILURE CHANCE (1 − R)</div><div class="b11-bar fail"><i style="width:' + (m.fail * 100).toFixed(1) + '%"></i><b id="b11F">' + pct(m.fail) + '</b></div></div>' +
      '<div class="b11-prod" id="b11prod">' + m.on.map(c => st.rel[c.id].toFixed(2)).join(' × ') + ' = ' + m.R.toFixed(4) + '</div></div>';
  }


  /* ===== M11 picker icons (drawn hardware) ===== */
  function pickSvg(id) {
    if (id === 'seals') return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="16" fill="none" stroke="#2b2f36" stroke-width="7"/><circle cx="24" cy="24" r="16" fill="none" stroke="#9ed8ff" stroke-width="1.5"/><circle cx="24" cy="24" r="9" fill="none" stroke="#9ed8ff" stroke-width="1.5"/><rect x="20" y="4" width="8" height="36" rx="2" fill="#c9704a" opacity=".85"/></svg>';
    if (id === 'wide') return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="10" width="40" height="28" rx="3" fill="#1f6f9c" stroke="#d7e6f5" stroke-width="2.5"/><path d="M8 24 H38 M32 19 L38 24 L32 29" stroke="#bfefff" stroke-width="3" fill="none"/></svg>';
    if (id === 'narrow') return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="19" width="40" height="10" rx="2" fill="#1f6f9c" stroke="#d7e6f5" stroke-width="2.5"/><path d="M8 24 H38" stroke="#bfefff" stroke-width="2"/></svg>';
    if (id === 'inducer') return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="21" y="6" width="6" height="36" rx="2" fill="#c9704a"/><path d="M24 10 C10 16, 10 30, 22 40 C18 28, 20 18, 24 10 Z" fill="#dfe9f5" stroke="#9ed8ff" stroke-width="1.5"/><path d="M24 10 C38 16, 38 30, 26 40 C30 28, 28 18, 24 10 Z" fill="#c9d8ea" stroke="#9ed8ff" stroke-width="1.5"/></svg>';
    if (id === 'bypass') return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 34 H44" stroke="#d7e6f5" stroke-width="4"/><path d="M12 34 V16 H36 V34" stroke="#d7e6f5" stroke-width="3" fill="none"/><circle cx="24" cy="16" r="6" fill="#ffb45c" stroke="#ffe0b0" stroke-width="2"/><path d="M24 10 V4" stroke="#ffe0b0" stroke-width="3"/></svg>';
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="28" width="20" height="9" rx="3" fill="#2c537a" transform="rotate(-25 16 32)"/><path d="M24 24 L32 18" stroke="#9ec4e8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 8 Q42 14 34 24 Q30 16 32 8 Z" fill="#ff7b47"/></svg>';
  }


  /* ===== BLOCK 4: BLACKOUT RISK ESCALATION (Gerry, Dec 20, 6:17 PM ET: follow the Risk Card ledger) =====
     OPEN R-02 (single-string scrubber), R-03 (dust-dependent power), R-06 (hot catalyst wear) become WORSE; REDUCED stay REDUCED.
     R-08 (daily boil-off drift) unchanged until Build 15.
     OPEN R-09 (throat thermal margin) becomes REDUCED if the feed ends cavitation-free, else WORSE. */
  const feedClean = st => !!(st.clearAfterCav && !pump(st).cav);
  function blackoutEscalate(st) {
    if (!GH.risks || !GH.addRisk) return [];
    const list = GH.risks();
    const stateOf = c => String(c.state || 'OPEN').toUpperCase();
    const find = (ids, re) => list.find(r => ids.includes(r.id) || ids.includes(r.code) || re.test(r.title || '')) || null;
    const B = D.blackout;
    const out = [];
    const worse = (card, text, label) => {
      if (!card) return;
      if (stateOf(card) === 'OPEN') {
        GH.addRisk(Object.assign({}, card, { state: 'WORSE', detail: text }));
        out.push({ label, state: 'WORSE' });
      } else out.push({ label, state: stateOf(card) });
    };
    worse(find(['b2_single_string'], /^single-string (air )?scrubber/i), B.worse.r02, 'R-02 · Single-string scrubber');
    worse(find(['r_b3a', 'r_b3c'], /^dust-dependent power/i), B.worse.r03, 'R-03 · Dust-dependent power');
    worse(find(['R-06'], /^hot catalyst wear/i), B.worse.r06, 'R-06 · Hot catalyst wear');
    const r09 = find(['b10_throat'], /^throat thermal margin/i);
    if (r09) {
      if (stateOf(r09) === 'OPEN') {
        const clean = feedClean(st);
        GH.addRisk(Object.assign({}, r09, { state: clean ? 'REDUCED' : 'WORSE', detail: clean ? B.r09reduced : B.r09worse }));
        out.push({ label: 'R-09 · Throat thermal margin', state: clean ? 'REDUCED' : 'WORSE' });
      } else out.push({ label: 'R-09 · Throat thermal margin', state: stateOf(r09) });
    }
    const r08 = find(['R-08'], /^daily boil-off drift/i);
    if (r08) out.push({ label: 'R-08 · Daily boil-off drift', state: stateOf(r08), note: 'unchanged until Build 15' });
    st.blackoutDone = true; st.blackoutLog = out; saveSt(st);
    return out;
  }

  /* ===== SCREEN ===== */
  GH.screen('b11', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'b11-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b11/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b11/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b11', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      /* nominal −4 parts (turbopump impeller, check valves, hydraulic jack seals), once per playthrough, as Build 10 */
      if (!st.partsPaid) { const b = GH.state(); GH.saveState({ time: b.time, mat: Math.max(0, b.mat - 4) }); st.partsPaid = true; saveSt(st); }

      /* ===== STEP 1: ART + OPENING (minimal shell) ===== */
      if (n === 1) {
        const S = D.stage1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">SFX CUE (MUTED PLAY): ' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b11s1r">' + S.lines.map(lineHTML).join('') +
          '</div></div></div>';
        setNext(true, 'Open Toy 11A, the Pascal hydraulic jack.');
        bindScroll($('#b11s1r')); wireSpeech(F.body);
        sfx('hum', { vol: 0.25 });
        return;
      }

      /* ===== STEP 2: TOY 11A PASCAL HYDRAULIC JACK ===== */
      if (n === 2) {
        const S = D.stage2;
        const JT = [['fin', 'input force'], ['d1', 'small piston'], ['d2', 'large piston'], ['push', 'push']];
        const triedAll = () => JT.every(t => st.jackTried[t[0]]);
        function controls() {
          const m = jack(st);
          return '<div class="b11-ctl"><label class="b11-sl" for="b11fin"><span>INPUT FORCE F₁ (10 TO 200 N)</span><b id="b11finv">' + st.fin + ' N</b></label>' +
            '<input type="range" id="b11fin" min="10" max="200" step="5" value="' + st.fin + '" aria-label="Input force 10 to 200 N"></div>' +
            '<div class="b11-ctl"><label class="b11-sl" for="b11d1"><span>SMALL PISTON DIAMETER D₁ (1 TO 5 cm)</span><b id="b11d1v">' + st.d1 + ' cm</b></label>' +
            '<input type="range" id="b11d1" min="1" max="5" step="0.5" value="' + st.d1 + '" aria-label="Small piston diameter 1 to 5 cm"></div>' +
            '<div class="b11-ctl"><label class="b11-sl" for="b11d2"><span>LARGE PISTON DIAMETER D₂ (5 TO 20 cm)</span><b id="b11d2v">' + st.d2 + ' cm</b></label>' +
            '<input type="range" id="b11d2" min="5" max="20" step="1" value="' + st.d2 + '" aria-label="Large piston diameter 5 to 20 cm"></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b11push">' + (st.pushed ? '↺ RELEASE THE HAND PUMP' : '▼ PUSH THE SMALL PISTON') + '</button></div>' +
            '<div class="b11-stats">' +
            '<div class="b11-stat ' + (m.lift ? 'ok' : '') + '"><small>OUTPUT FORCE F₂</small><b id="b11fout">' + f0(m.fout) + ' N</b></div>' +
            '<div class="b11-stat"><small>STROKE RATIO s₁ ÷ s₂</small><b id="b11sr">' + f1(m.ratio) + ' : 1</b></div>' +
            '<div class="b11-stat"><small>FLUID PRESSURE P</small><b id="b11p">' + f2(m.pBar) + ' bar</b></div>' +
            '<div class="b11-stat"><small>OUTPUT STROKE s₂</small><b id="b11sout">' + f2(m.sOut) + ' cm</b></div></div>' +
            '<div class="b11-eq"><span class="b11-eql">F₂ = F₁ × (D₂ ÷ D₁)²</span>' +
            '<span class="b11-eqs" id="b11sub">F₂ = ' + st.fin + ' N × (' + st.d2 + ' cm ÷ ' + st.d1 + ' cm)² = ' + st.fin + ' N × ' + f2(m.ratio) + ' = ' + f0(m.fout) + ' N</span>' +
            '<span class="b11-eql">s₂ = s₁ ÷ (D₂ ÷ D₁)²</span>' +
            '<span class="b11-eqs">s₂ = ' + S_IN + ' cm ÷ ' + f2(m.ratio) + ' = ' + f2(m.sOut) + ' cm</span></div>' +
            '<div class="b11-lock ' + (m.lift ? 'ok' : 'bad') + '" id="b11lift">' + (m.lift ? '✓ F₂ = ' + f0(m.fout) + ' N BEATS THE ENGINE WEIGHT OF ' + f0(ENGINE_W) + ' N · THE ENGINE BLOCK RISES' + (st.pushed ? '' : ' WHEN YOU PUSH') : '✗ F₂ = ' + f0(m.fout) + ' N IS BELOW THE ENGINE WEIGHT OF ' + f0(ENGINE_W) + ' N · PUSH HARDER OR WIDEN D₂') + '</div>' +
            '<div class="b11-tried" id="b11jtried">Controls tried: ' + JT.map(t => '<span class="' + (st.jackTried[t[0]] ? 'ok' : '') + '">' + (st.jackTried[t[0]] ? '✓ ' : '○ ') + t[1] + '</span>').join(' · ') + '</div>';
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b11-toy"><div class="b8-col"><div class="b11-svgwrap" id="b11jack">' + jackSvg(st) + '</div>' +
'</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b11s2r"><div class="b8-hd"><span>TOY 11A · PASCAL HYDRAULIC JACK</span><span>FORCE MULTIPLIED BY AREA</span></div>' +
            '<div class="b8-box" id="b11jctl">' + controls() + '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          wire();
          bindScroll($('#b11s2r'));
          check();
        }
        function refresh() {
          $('#b11jack').innerHTML = jackSvg(st);
          $('#b11jctl').innerHTML = controls();
          wire();
          check();
        }
        function check() {
          const ok = triedAll() && st.liftedOnce;
          setNext(ok, ok ? 'Engine mounted — now for the turbopump.' : (!st.liftedOnce ? 'Push the small piston and lift the engine block.' : 'Try every Toy 11A control: input force, both piston diameters and the push.'));
        }
        function wire() {
          [['#b11fin', 'fin'], ['#b11d1', 'd1'], ['#b11d2', 'd2']].forEach(([s, k]) => { const el = $(s); if (el) el.oninput = () => { st[k] = +el.value; st.jackTried[k] = true; if (st.pushed && jack(st).lift && !st.liftedOnce) { st.liftedOnce = true; sfx('ok'); } saveSt(st); refresh(); }; });
          const b = $('#b11push'); if (b) b.onclick = () => { st.pushed = !st.pushed; st.jackTried.push = true; if (st.pushed && jack(st).lift) st.liftedOnce = true; saveSt(st); sfx(st.pushed && jack(st).lift ? 'ok' : 'tap', { vol: 0.5 }); refresh(); };
        }
        hook.A.plug = () => { st.fin = 150; st.d1 = 2; st.d2 = 10; st.pushed = true; st.liftedOnce = true; st.jackTried = { fin: 1, d1: 1, d2: 1, push: 1 }; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 3: SPIN IT FASTER · YO'S 110% BEAT · CAVITATION ALARM · KAY ===== */
      if (n === 3) {
        const S = D.stage3;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">SFX CUE (MUTED PLAY): ' + E(S.sfxCue) + '</div>' +
          (st.liftedOnce ? greenHTML(D.stage2.statusGreen, 'b11jackgreen', D.stage2.statusGreenVoice) : '') + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b11s3r">' + S.lines.map(lineHTML).join('') + alarmHTML(S.alarm, 'b11cavalarm', S.alarmVoice) + S.after.map(lineHTML).join('') +
          '</div></div></div>';
        setNext(true, 'Pick the feed fix parts, then open the pump toy.');
        bindScroll($('#b11s3r')); wireSpeech(F.body);
        /* v16.1 item 4: on wide viewports (iPad full-screen Safari 1180x682, desktop 1611x962) the stage is wider than 1180 logical px,
           the art grows taller and the STATUS GREEN box is pushed past the bottom of the left column. Let that column scroll with a visible ▼ MORE. */
        const b11L = F.body.querySelector('.b8-grid > .b8-col');
        const b11Lchk = () => { if (!b11L || !b11L.isConnected || b11L.classList.contains('b11-lscroll')) return;
        if (b11L.scrollHeight > b11L.clientHeight + 2) {
          b11L.classList.add('b11-lscroll');
          const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'b11-more b11-lmore'; mb.textContent = '\u25bc MORE';
          mb.onclick = () => b11L.scrollBy({ top: 180, behavior: 'smooth' });
          b11L.appendChild(mb);
          const upd = () => mb.classList.toggle('hide', b11L.scrollTop + b11L.clientHeight >= b11L.scrollHeight - 10);
          b11L.addEventListener('scroll', upd, { passive: true }); requestAnimationFrame(upd); setTimeout(upd, 200);
        } };
        b11Lchk(); requestAnimationFrame(b11Lchk); [120, 400, 1000].forEach(t => setTimeout(b11Lchk, t));
        if (b11L) b11L.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', b11Lchk); });
        if (st.liftedOnce) sfx('ok', { vol: 0.5 });
        sfx('crackle', { vol: 0.8 }); setTimeout(() => sfx('alarm', { vol: 0.4 }), 900); /* *CRACKLE-PING-PING!* then the cavitation alarm */
        return;
      }

      /* ===== STEP 4: M11 PICKER, THEN TOY 11B PIPE DROP & CAVITATION PUMP ===== */
      if (n === 4) {
        const S = D.stage4;
        const BT = [['h', 'tank height'], ['dp', 'pipe diameter'], ['rpm', 'pump RPM'], ['pin', 'inlet pressure']];
        const triedAll = () => BT.every(t => st.bTried[t[0]]);
        function controls() {
          const m = pump(st);
          return '<div class="b11-ctl"><label class="b11-sl" for="b11h"><span>TANK HEIGHT h (HEAD · 0.5 TO 8 m)</span><b id="b11hv">' + f1(st.h) + ' m</b></label>' +
            '<input type="range" id="b11h" min="0.5" max="8" step="0.5" value="' + st.h + '" aria-label="Tank height 0.5 to 8 m"></div>' +
            '<div class="b11-ctl"><label class="b11-sl" for="b11dp"><span>SUCTION PIPE DIAMETER (FRICTION DROP · 2 TO 12 cm)</span><b id="b11dpv">' + f1(st.dp) + ' cm</b></label>' +
            '<input type="range" id="b11dp" min="2" max="12" step="0.5" value="' + st.dp + '" aria-label="Pipe diameter 2 to 12 cm"></div>' +
            '<div class="b11-ctl"><label class="b11-sl" for="b11rpm"><span>PUMP RPM (0 TO 110%)</span><b id="b11rpmv">' + st.rpm + '%</b></label>' +
            '<input type="range" id="b11rpm" min="0" max="110" step="5" value="' + st.rpm + '" aria-label="Pump RPM 0 to 110%"></div>' +
            '<div class="b11-ctl"><label class="b11-sl" for="b11pin"><span>INLET PRESSURE (TANK ULLAGE · 20 TO 160 kPa)</span><b id="b11pinv">' + st.pin + ' kPa</b></label>' +
            '<input type="range" id="b11pin" min="20" max="160" step="5" value="' + st.pin + '" aria-label="Inlet pressure 20 to 160 kPa"></div>' +
            '<div class="b11-eq"><span class="b11-eql">P_inlet = P_ullage + ρ·g·h</span><span class="b11-eql b11-eql2">− ΔP_friction − ΔP_suction</span>' +
            '<span class="b11-eqs" id="b11psub">P_inlet = ' + m.ull + ' + ' + f1(m.head) + ' − ' + f1(m.fric) + ' − ' + f1(m.suc) + ' = ' + f1(m.pin) + ' kPa</span>' +
            '<span class="b11-eqs">Cavitation starts below the vapor pressure of ' + P_VAP + ' kPa. Speed up → pressure down.</span></div>' +
            '<div class="b11-read"><span>HEAD ρ·g·h <b id="b11head">' + f1(m.head) + ' kPa</b></span><span>FRICTION DROP <b id="b11fric">' + f1(m.fric) + ' kPa</b></span><span>SUCTION DROP <b id="b11suc">' + f1(m.suc) + ' kPa</b></span></div>' +
            (st.cavSeen ? '<div class="b8-sfx" id="b11cavsfx">SFX CUE (MUTED PLAY): *CRACKLE-PING-PING!* bubbles bursting on the impeller blades</div>' : '') +
            '<div class="b11-lock ' + (m.cav ? 'bad' : (st.cavSeen ? 'ok' : '')) + '" id="b11cav">' + (m.cav ? '⚠ CAVITATION DETECTED · INLET PRESSURE ' + f1(m.pin) + ' kPa IS BELOW ' + P_VAP + ' kPa' : (st.clearAfterCav ? '✓ CAVITATION ELIMINATED · SUCTION HEAD GREEN · FLOW ' + f1(m.flow) + ' kg/s' : 'No cavitation. Crank the RPM up or lower the inlet pressure to see the bubbles form.')) + '</div>' +
            '<div class="b11-tried" id="b11btried">Controls tried: ' + BT.map(t => '<span class="' + (st.bTried[t[0]] ? 'ok' : '') + '">' + (st.bTried[t[0]] ? '✓ ' : '○ ') + t[1] + '</span>').join(' · ') + '</div>';
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b11-toy"><div class="b8-col"><div class="b11-svgwrap" id="b11pump">' + pumpSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b11s4r"><div class="b8-hd b11-hd2"><span>TOY 11B · PIPE DROP &amp; CAVITATION PUMP</span><span>PRESSURE HEAD &amp; BERNOULLI</span></div>' +
            '<div class="b8-box" id="b11bctl">' + controls() + '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          wire(); bindScroll($('#b11s4r')); check();
        }
        function refresh() { $('#b11pump').innerHTML = pumpSvg(st); $('#b11bctl').innerHTML = controls(); wire(); check(); }
        function check() {
          const ok = triedAll() && st.cavSeen && st.clearAfterCav;
          setNext(ok, ok ? 'Cavitation eliminated — read the suction gauge.' : 'Try all four pump controls, make cavitation appear, then clear it.');
        }
        function wire() {
          [['#b11h', 'h'], ['#b11dp', 'dp'], ['#b11rpm', 'rpm'], ['#b11pin', 'pin']].forEach(([s, k]) => { const el = $(s); if (el) el.oninput = () => {
            st[k] = +el.value; st.bTried[k] = true;
            const c = pump(st).cav;
            if (c && !st.cavSeen) { st.cavSeen = true; sfx('crackle', { vol: 0.8 }); }
            if (!c && st.cavSeen) st.clearAfterCav = true;
            saveSt(st); refresh();
          }; });
        }
        hook.A.plug = () => { st.fixReady = true; st.picked = need.slice(); st.h = 6; st.dp = 10; st.rpm = 100; st.pin = 100; st.cavSeen = true; st.clearAfterCav = true; st.bTried = { h: 1, dp: 1, rpm: 1, pin: 1 }; saveSt(st); draw(); };

        /* M11 Visual Part & Tool Picker (drawn parts) before the fix toy opens */
        const need = S.picker.filter(o => o.right).map(o => o.id);
        function drawPicker() {
          const ready = need.every(id => st.picked.includes(id));
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(D.stage3.badgeTop, D.stage3.badgeSub) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b11s4p">' +
            '<div class="b8-box"><div class="b8-hd b11-hd2"><span>M11 PART &amp; TOOL PICKER</span><span>FIX THE FEED · PICK 3 PARTS</span></div>' +
            '<p class="b8-sub">' + E(S.pickerAsk) + '</p>' +
            '<div class="b11-pickgrid" id="b11pick">' + S.picker.map((o, idx) => '<button type="button" class="b11-pick' + (st.picked.includes(o.id) ? (o.right ? ' ok' : ' bad') : '') + '" data-pick="' + E(o.id) + '" data-idx="' + idx + '">' +
              pickSvg(o.id) + '<div><b>' + E(o.name) + '</b><span>' + E(o.desc) + '</span></div></button>').join('') + '</div>' +
            '<div class="b8-pfb' + (ready ? ' ok' : (st.pickFb && !st.pickFb.right ? ' bad' : '')) + '" id="b11pfb">' + (ready ? E(S.pickerDone) : (st.pickFb ? E(st.pickFb.why) : 'Picked ' + st.picked.filter(id => need.includes(id)).length + ' of 3 right parts.')) + '</div>' +
            '</div>' + (ready ? '<p class="b8-sub b11-toyplay"><b>TOY PLAY:</b> ' + E(S.pickerPlay) + '</p>' : '') +
            (ready ? '<div class="b8-row"><button type="button" class="b8-btn pri" id="b11openfix">▶ OPEN THE PROPELLANT FEED &amp; CAVITATION FLOW TOY</button></div>' : '') +
            '</div></div></div>';
          $$('[data-pick]').forEach(b => { b.onclick = () => {
            const id = b.dataset.pick, o = S.picker.find(x => x.id === id);
            if (st.picked.includes(id)) st.picked = st.picked.filter(x => x !== id); else st.picked.push(id);
            st.pickFb = { right: !!o.right, why: o.right ? o.why : 'KAY: “' + o.why + '”' };
            saveSt(st); sfx(o.right ? 'tap' : 'beep', { vol: 0.5 }); drawPicker();
          }; });
          const ob = $('#b11openfix'); if (ob) ob.onclick = () => { st.fixReady = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); };
          setNext(false, ready ? 'Open the Propellant Feed & Cavitation Flow Toy.' : 'Pick the Pascal jack seals, the wide suction pipe and the slow-entry inducer.');
          bindScroll($('#b11s4p'));
        }
        if (!st.fixReady) { drawPicker(); return; }
        draw();
        return;
      }

      /* ===== STEP 5: CAVITATION ELIMINATED · AVI’S SUCTION GAUGE LINE · STATUS GREEN ===== */
      if (n === 5) {
        const S = D.stage5;
        F.body.innerHTML = '<div class="b8-grid wide b11-toy"><div class="b8-col"><div class="b11-svgwrap" id="b11pump">' + pumpSvg(st) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b11s5r">' + lineHTML({ who: 'AVI', cls: '', voice: S.gaugeVoice, text: S.gauge }) + greenHTML(S.statusGreen, 'b11cavgreen', S.statusGreenVoice) + D.stage6.bypass.map(lineHTML).join('') +
          '</div></div></div>';
        setNext(true, 'Cavitation eliminated — now check the feed line schematic.');
        bindScroll($('#b11s5r')); wireSpeech(F.body);
        sfx('ok', { vol: 0.5 }); /* STATUS GREEN: cavitation eliminated */
        return;
      }

      /* ===== STEP 6: TOY 11B SERIES CHAIN BUILDER + BYPASS VALVE BEAT, MUSK STEP 4, SERIES RELIABILITY ===== */
      if (n === 6) {
        const S = D.stage6;
        const count = () => COMPS.filter(c => st.comps[c.id]).length;
        function list() {
          const c = count();
          return '<div class="b11-comps" id="b11comps">' + COMPS.map(cp => {
            const on = !!st.comps[cp.id];
            const lockOff = on && c <= 3, lockOn = !on && c >= 8;
            return '<div class="b11-comp' + (on ? ' on' : '') + (cp.extra ? ' extra' : '') + '" data-comp="' + cp.id + '">' +
              '<button type="button" class="b11-tog' + (on ? ' on' : '') + '" data-tog="' + cp.id + '"' + (lockOff || lockOn ? ' disabled' : '') + ' aria-pressed="' + on + '">' + (on ? '✓ IN CHAIN' : '+ ADD') + '</button>' +
              '<span class="b11-cname">' + E(cp.name) + (cp.extra ? ' <small>(unneeded)</small>' : '') + '</span>' +
              '<input type="range" data-rel="' + cp.id + '" min="0.90" max="0.99" step="0.01" value="' + st.rel[cp.id] + '"' + (on ? '' : ' disabled') + ' aria-label="' + E(cp.name) + ' reliability 0.90 to 0.99">' +
              '<b class="b11-rval">' + st.rel[cp.id].toFixed(2) + '</b></div>';
          }).join('') + '</div><div class="b11-tried" id="b11count">Components in series: ' + c + ' (toggle 3 to 8) · each reliability 0.90 to 0.99</div>';
        }
        function draw() {
          const m = chain(st);
          F.body.innerHTML = '<div class="b8-grid wide b11-toy b11-series"><div class="b8-col"><div class="b8-hd"><span>SERIES CHAIN MULTIPLICATION</span><span>' + m.on.length + ' LINKS</span></div>' + chainBar(st) +
            '<div class="b11-eq"><span class="b11-eql">R_total = R₁ × R₂ × ... × Rₙ</span><span class="b11-eql">Fail = 1 − R_total</span>' +
            '<span class="b11-eqs" id="b11csub">R_total = ' + m.R.toFixed(4) + ' · Fail = 1 − ' + m.R.toFixed(4) + ' = ' + m.fail.toFixed(4) + '</span>' +
            '<span class="b11-eqs">Six components at 0.95 each: 0.95⁶ ≈ 73%.</span></div>' +
            (st.bypassDeleted ? '<div class="b11-lock ok" id="b11deleted">✓ UNNEEDED BYPASS VALVE DELETED · ONE LESS LINK IN THE CHAIN</div>' : '<div class="b11-lock" id="b11deleted">The bypass valve is not needed in the feed line. Delete it and watch the failure chance drop.</div>') +
            '<div class="b8-scroll b11-storyscroll" id="b11s6l">' + (st.bypassDeleted ? '<div class="b8-green b11-musk" id="b11musk"><b>' + E(S.muskTop) + '</b>' + sayBtn(S.muskVoice) + '<span>' + E(S.muskSub) + '</span></div>' + S.series.map(lineHTML).join('') : '') + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b11s6r">' +
            '<div class="b8-hd"><span>TOY 11B · SERIES CHAIN BUILDER</span><span>TOGGLE &amp; SET RELIABILITY</span></div>' +
            '<div class="b8-box">' + list() + '</div><p class="b8-sub">' + E(S.toyPlay) + '</p>' +
            '</div></div></div>';
          wire(); bindScroll($('#b11s6r')); bindScroll($('#b11s6l')); wireSpeech(F.body); check();
        }
        function refresh() { draw(); }
        function check() {
          const ok = st.bypassDeleted;
          setNext(ok, ok ? 'Series chain checked — Sol 170 is coming.' : 'Delete the unneeded bypass valve.');
        }
        function wire() {
          $$('[data-tog]').forEach(b => { b.onclick = () => {
            const id = b.dataset.tog, c = count();
            if (st.comps[id]) { if (c <= 3) return; st.comps[id] = 0; if (id === 'bypass') st.bypassDeleted = true; }
            else { if (c >= 8) return; st.comps[id] = 1; }
            st.cTried = true; saveSt(st); sfx(id === 'bypass' && st.bypassDeleted && !st.comps.bypass ? 'chime' : 'tap', { vol: 0.5 }); refresh(); /* Musk Step 4 unlock chime */
          }; });
          $$('[data-rel]').forEach(el => { el.oninput = () => { st.rel[el.dataset.rel] = +el.value; st.cTried = true; saveSt(st); refresh(); const again = $('[data-rel="' + el.dataset.rel + '"]'); if (again) again.focus(); }; });
        }
        hook.A.plug = () => { st.comps.bypass = 0; st.bypassDeleted = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 7: SOLAR CONJUNCTION BLACKOUT (SOL 170) ===== */
      if (n === 7) {
        const S = D.stage7;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">SFX CUE (MUTED PLAY): ' + E(S.sfxCue) + '</div><div class="b11-boardslot" id="b11s7l"></div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b11s7r">' + alarmHTML(S.alarm, 'b11blackout', S.alarmVoice) +
          lineHTML({ who: 'KAY', cls: 'kay', voice: S.kayVoice, text: S.kay }) + lineHTML({ who: 'AVI', cls: '', voice: S.aviVoice, text: S.avi }) +
          '</div></div></div>';
        blackoutEscalate(st);
        const log = st.blackoutLog || [];
        if (log.length) {
          const el = $('#b11s7l');
          el.insertAdjacentHTML('beforeend', '<div class="b11-board" id="b11board"><div class="b11-boardhd">RISK LOG · SOLAR CONJUNCTION BLACKOUT</div>' +
            log.map(x => '<div class="b11-boardrow"><span>' + E(x.label) + '</span><b class="st-' + E(x.state.toLowerCase()) + '">' + E(x.state) + (x.note ? ' · ' + E(x.note) : '') + '</b></div>').join('') + '</div>');
          bindScroll(el);
        }
        setNext(true, 'Blackout entered — weigh the feed-system trade-off.');
        bindScroll($('#b11s7r')); wireSpeech(F.body);
        sfx('fade', { vol: 0.6 }); setTimeout(() => sfx('conjalarm', { vol: 0.5 }), 600); /* radio static fading to silence, then the conjunction alarm */
        return;
      }

      /* ===== STEP 8: TRADE-OFF A/B/C + RISK CARDS ===== */
      if (n === 8) {
        const S = D.stage8;
        function draw(openPopup) {
          const cur = S.options.find(o => o.k === st.plan);
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) + lineHTML(S.avi) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b11s8r"><div class="b8-hd"><span>TRADE-OFF · FEED SYSTEM</span><span>RISK CARDS</span></div>' +
            (S.kay ? lineHTML(S.kay) : '') + /* v16.1: KAY presents the feed-system choice */
            '<div class="b8-trade">' + S.options.map(o => '<button type="button" class="b8-opt' + (st.plan === o.k ? ' sel' : '') + '" data-plan="' + o.k + '"' + (st.committed ? ' disabled' : '') + '><div class="ohd b11-ohd"><span class="b11-oname">' + E(String(o.name).split(' · ')[0]) + '</span><span class="otag b11-otag">' + String(o.cost).split(' · ').map(E).join('<br>') + '</span><span class="b11-osub">' + E(String(o.name).split(' · ').slice(1).join(' · ')) + '</span></div><div class="osum">' + E(o.desc) + '</div></button>').join('') + '</div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b11commit"' + (st.committed ? ' disabled' : '') + '>' + (st.committed ? 'BUILD COMMITTED ✓' : 'COMMIT BUILD') + '</button>' +
            (st.committed && st.plan !== 'C' ? '<button type="button" class="b8-btn" id="b11vrisk">VIEW RISK CARD</button>' : '') + '</div>' +
            (st.committed && cur ? '<div class="' + (cur.k === 'A' ? 'b11-amber' : 'b8-green') + '" id="b11cstat">✓ COMMITTED ' + E(cur.name) + (cur.k === 'A' ? ' · OPEN Risk Card logged: “Complex pump series chain”.' : (cur.k === 'B' ? ' · Feed risk kept REDUCED.' : ' · Discussed static trade-off: simplest chain, thick heavy tanks.')) + '</div>' : '') +
            '</div></div></div>';
          $$('[data-plan]').forEach(b => { b.onclick = () => { if (st.committed) return; st.plan = b.dataset.plan; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $('#b11commit').onclick = () => {
            if (!st.plan) { sfx('beep'); setNext(false, 'Pick Option A, B, or C first.'); return; }
            st.committed = true; saveSt(st);
            const o = S.options.find(x => x.k === st.plan);
            if (GH.addRisk) {
              ['b11_pump_chain', 'b11_feed', 'b11_opt_c'].forEach(id => { GH.removeRisk && GH.removeRisk(id); });
              if (o.k !== 'C') GH.addRisk(o.risk);
            }
            sfx('ok'); draw(true);
          };
          if ($('#b11vrisk')) $('#b11vrisk').onclick = () => { const o = S.options.find(x => x.k === st.plan); if (o && GH.openRiskPopup) GH.openRiskPopup(o.risk); };
          if (openPopup && cur && cur.k !== 'C' && GH.openRiskPopup) GH.openRiskPopup(cur.risk);
          setNext(!!st.committed, st.committed ? 'Build committed — file your Got It notes.' : 'Choose a feed-system build and commit it.');
          bindScroll($('#b11s8r')); wireSpeech(F.body);
        }
        hook.A.plug = () => { if (!st.committed) { st.plan = st.plan || 'B'; saveSt(st); $('#b11commit').click(); } };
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
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b11s9l">' +
            '<div class="b8-line kay b11-line"><div class="b11-who"><span>GOT IT · BUILD 11</span>' + sayBtn(S.introVoice) + '</div><p class="b8-txt">' + E(S.gotIt.prompt) + '</p></div>' +
            card(S.gotIt, st.gotIt, 'gotit') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b11mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (2 CONCEPTS)') + '</button></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b11s9r">' + (showMore ? S.moreNotes.map(mn => '<div class="b8-box"><div class="b8-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div><p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' + card(mn, st.mn[mn.id] || null, mn.id) + '</div>').join('')
              : '<div class="b8-box"><div class="b8-hd"><span>OPTIONAL DEEP-DIVE</span><span>2 EXTRA CONCEPTS</span></div><p class="b8-sub">Click <b>MORE FOR MY NOTES</b> for cavitation physics and pipe friction &amp; suction head. Not required to finish Build 11 — every choice shows its explanation, even on a first-try right answer.</p></div>') + '</div></div></div>';
          $$('[data-q="gotit"] .b8-qopt').forEach(b => { b.onclick = () => { st.gotIt = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; });
          S.moreNotes.forEach(mn => { $$('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => { b.onclick = () => { st.mn[mn.id] = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; }); });
          $('#b11mnbtn').onclick = () => { showMore = !showMore; sfx('tap', { vol: 0.5 }); draw(); };
          if (st.gotIt === 'right') { setNext(true, 'Got It filed — continue to the Build 11 wrap.'); if (GH.fileNotes) GH.fileNotes(['b11_gotit'], true); }
          else setNext(false, st.gotIt ? 'Read all four explanations, then tap the Right Principle.' : 'Pick the Right Principle for your Got It notes.');
          wireSpeech(F.body); bindScroll($('#b11s9l')); bindScroll($('#b11s9r'));
        }
        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 10: WRAP + CODE LAWS #20, #21 & #22 ===== */
      if (n === 10) {
        st.done = true; saveSt(st);
        /* Build 11's laws use their own key 'B11': the old vault card 'rocket' sits at ch 11, so done(11) would unlock it early. */
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done('B11');
        sfx('ok');
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('BUILD 11 COMPLETE', 'FEED THE BEAST · SOL 170 BLACKOUT') + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b11s10r"><div class="b8-green" id="b11done">✓ PASCAL JACK LOCKED · CAVITATION ELIMINATED · SERIES CHAIN CHECKED · SOLAR CONJUNCTION ENTERED</div>' +
          '<div class="b8-box"><div class="b8-hd"><span>DECRYPTED IN THE CODE</span><span>INTERACTIVE HOLO SIMS</span></div><div class="b8-laws">' +
          D.stage10.laws.map(L => '<div class="b8-law"><div class="lmeta"><span class="lnum">' + E(L.num) + '</span><span class="lname">' + E(L.name) + '</span>' + L.eqs.map(q => '<span class="leq b11-leql">' + E(q) + '</span>').join('') + '</div><div class="b8-row">' +
            L.tools.map(t => '<button type="button" class="b8-btn pri" data-holo="' + t + '">' + E(L.labels[t]) + '</button>').join('') + '</div></div>').join('') +
          '</div></div></div></div></div>';
        $$('[data-holo]').forEach(b => { b.onclick = () => { if (window.PW_SCX && PW_SCX.mathTool) PW_SCX.mathTool(b.dataset.holo); }; });
        setNext(true, 'Build 11 complete! Return to Main Deck.');
        bindScroll($('#b11s10r'));
      }
    }
  });
})();
