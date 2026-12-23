/* GET HOME · Build 16: All the Way Home (Leg 5). Route #/b16/1 .. #/b16/12.
   Canon: approved draft overnight-dec21/build16-script.md. Template: Build 15.
   Step 1 climb · 2 Argo ahead + Toy 16A rendezvous · 3 docking + spin begins · 4 Toy 16B stop the spin + Gemini 8 ·
   5 Dad memory · 6 departure + transit · 7 Toy 16C arriving at Earth · 8 LEO + Toy 16D second rendezvous ·
   9 welcome + pods · 10 launch replay + final score · 11 Got It + More notes · 12 Code Law #30 + closing. */
(function () {
  const D = window.GH_B16;
  if (!D || !window.GH) return;
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b16';
  const isDemo = () => !!(GH.demoOn && GH.demoOn());
  let teiTimer = null;
  function stopTei() { if (teiTimer) { clearInterval(teiTimer); teiTimer = null; } }
  addEventListener('hashchange', stopTei);
  const TOTAL = 12;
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
  const sayBtn = v => v ? '<button type="button" class="b8-say b16-say" data-say="' + E(v) + '">▶ LISTEN</button>' : '';
  function wireSpeech(root) { root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => voice(b.dataset.say); }); }

  function bindScroll(el) {
    if (!el) return;
    const host = el.parentElement;
    let btn = el._b16more || (host && host.querySelector(':scope > .b16-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b16-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b16more = btn;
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
    const chk = () => { if (!L || !L.isConnected || L.classList.contains('b16-lscroll')) return;
      if (L.scrollHeight > L.clientHeight + 2) {
        L.classList.add('b16-lscroll');
        const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'b16-more b16-lmore'; mb.textContent = '\u25bc MORE';
        mb.onclick = () => L.scrollBy({ top: 180, behavior: 'smooth' });
        L.appendChild(mb);
        const upd = () => mb.classList.toggle('hide', L.scrollTop + L.clientHeight >= L.scrollHeight - 10);
        L.addEventListener('scroll', upd, { passive: true }); requestAnimationFrame(upd); setTimeout(upd, 200);
      } };
    chk(); requestAnimationFrame(chk); [120, 400, 1000].forEach(t => setTimeout(chk, t));
    if (L) L.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', chk); });
  }
  function lineHTML(l) {
    return '<div class="b8-line b16-line ' + E(l.cls || '') + '"><div class="b16-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + U(l.text) + '</p></div>';
  }
  const artHTML = (key, top, sub) => { const a = D.art[key]; return '<div class="b8-art b10-fit b16-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>'; };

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
  const fitAll = root => requestAnimationFrame(() => root.querySelectorAll('svg.b16-svg').forEach(fitSvgText));

  const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const PLANS = {
    b12: { A: 'Two-stage with stripped fairing', B: 'Single-stage stretched tank', C: 'Two-stage with heavy salvaged legs' },
    b14: { A: 'Aggressive low-drag gravity turn', B: 'Lofted high-clearance ascent', C: 'Two-burn Hohmann phasing ascent' }
  };
  function planOf(b) { const s = lsGet('gh.' + b); const k = b === 'b14' ? (localStorage.getItem('gh.b14.ascent') || (s && s.plan)) : (s && s.plan); return k && PLANS[b][k] ? k + ' · ' + PLANS[b][k] : null; }
  const svgOpen = (title) => '<svg class="b16-svg" viewBox="0 0 640 540" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + E(title) + '"><rect x="0" y="0" width="640" height="540" fill="#050f20"/>' +
    '<text x="320" y="36" text-anchor="middle" fill="#9ed8ff" font-size="19" font-weight="900" font-family="monospace">' + E(title) + '</text>';
  const T = (x, y, s, o) => { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'start') + '" fill="' + (o.c || '#e6f2ff') + '" font-size="' + (o.s || 17) + '" font-weight="' + (o.w || 800) + '" font-family="monospace">' + s + '</text>'; };



  /* ===== physics helpers ===== */
  const RM = 3390, MU = 42828;          /* Mars: km, km^3/s^2 */
  const RE = 6371, MUE = 398600;        /* Earth */
  const TAU = 2 * Math.PI;
  const wrapPi = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
  const planKey = b => { const s = lsGet('gh.' + b); return b === 'b14' ? (localStorage.getItem('gh.b14.ascent') || (s && s.plan) || null) : ((s && s.plan) || null); };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ===== rendezvous model (Toy 16A around Mars, Toy 16D around Earth) =====
     Both ships start in the same circular orbit; the target is ahead.
     LOWER THE ORBIT: a retrograde burn at our position drops us into an ellipse whose HIGH point is where we burned
       and whose low point is the chosen orbit height. The lap is shorter, so we gain on the target, and after whole
       laps we are back at the high point, level with the target orbit.
     RAISE THE ORBIT: from the circular orbit a prograde burn lifts us into an ellipse whose LOW point is where we
       burned and whose high point is the chosen height. The lap is longer, so we fall behind.
       From a lower ellipse, a prograde burn at the high point raises the low point back to the target orbit.
     Speed change from orbit energy; propellant from the rocket equation. */
  const RDV = {
    mars: { R: RM, MU: MU, alt: 300, name: 'MARS', target: 'ARGO', us: 'US', gap0: 12, prop0: 600, col: '#c8552b', hMin: 150, hMax: 450 },
    earth: { R: RE, MU: MUE, alt: 400, name: 'EARTH', target: 'FERRY', us: 'ARGO', gap0: 10, prop0: 800, col: '#2f7fd6', hMin: 250, hMax: 550 }
  };
  const VE = 3.6, MD = 20000;
  const DOCK_KM = 150; /* docking allowed once back on the target orbit within 150 km (assumption) */ /* exhaust speed km/s, ship mass kg (assumptions) */
  const burnKg = dv => MD * (1 - Math.exp(-Math.abs(dv) / VE));
  const rdvInit = key => ({ key, h: key === 'mars' ? 250 : 350, mode: 'same', alt: RDV[key].alt, t0: 0, th0: 0, t: 0, prop: RDV[key].prop0, burns: 0, docked: false, triedLower: false, triedRaise: false, msg: '' });

  function rdvState(r) {
    const P = RDV[r.key], r0 = P.R + P.alt, n0 = Math.sqrt(P.MU / (r0 * r0 * r0));
    const dt = Math.max(0, r.t - r.t0);
    let a, rp, ra, th, rr, nu;
    if (r.mode === 'same') { a = r0; rp = r0; ra = r0; th = r.th0 + n0 * dt; rr = r0; }
    else {
      rp = P.R + Math.min(r.alt, P.alt); ra = P.R + Math.max(r.alt, P.alt);
      if (r.mode === 'high') { rp = r0; ra = P.R + r.alt; }
      a = (rp + ra) / 2;
      const n = Math.sqrt(P.MU / (a * a * a));
      /* start at apoapsis for 'low' (nu = pi), at periapsis for 'high' (nu = 0) */
      const M0 = r.mode === 'low' ? Math.PI : 0;
      const M = M0 + n * dt;
      let Ek = M; for (let i = 0; i < 40; i++) Ek = Ek - (Ek - ((a - rp) / a) * Math.sin(Ek) - M) / (1 - ((a - rp) / a) * Math.cos(Ek));
      const e = (ra - rp) / (ra + rp);
      nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(Ek / 2), Math.sqrt(1 - e) * Math.cos(Ek / 2));
      rr = a * (1 - e * e) / (1 + e * Math.cos(nu));
      /* angle from the burn point: low mode starts at apoapsis so travelled angle = nu - pi */
      th = r.th0 + (r.mode === 'low' ? nu - Math.PI : nu);
    }
    const thT = r.thT0 != null ? r.thT0 + n0 * (r.t - r.tT0) : P.gap0 * Math.PI / 180 + n0 * r.t;
    const gapAng = wrapPi(thT - th);
    const v = Math.sqrt(P.MU * (2 / rr - 1 / a));
    return { P, r0, n0, a, rp, ra, th, rr, thT, gapAng, gapKm: Math.abs(gapAng) * r0, v, vc: Math.sqrt(P.MU / r0), altNow: rr - P.R, period: TAU * Math.sqrt(a * a * a / P.MU), T0: TAU / n0 };
  }
  /* record target reference so target keeps moving smoothly: store thT0 at tT0 = 0 initially */
  function rdvAdvanceTo(r, t) { r.t = t; }
  function rdvBurn(r, dir) {
    const s = rdvState(r), P = s.P, r0 = s.r0;
    let dv = 0, newMode = r.mode, newAlt = r.alt;
    if (dir === 'lower') {
      if (r.mode !== 'same') return 'Already in a lower or higher orbit. Raise it back first.';
      if (r.h >= P.alt) return 'Set the orbit height below ' + P.alt + ' km to drop lower.';
      const rp = P.R + r.h, a = (rp + r0) / 2;
      const vApo = Math.sqrt(P.MU * (2 / r0 - 1 / a));
      dv = s.vc - vApo; newMode = 'low'; newAlt = r.h;
    } else {
      if (r.mode === 'same') {
        if (r.h <= P.alt) return 'Set the orbit height above ' + P.alt + ' km to raise the orbit.';
        const ra = P.R + r.h, a = (r0 + ra) / 2;
        const vPer = Math.sqrt(P.MU * (2 / r0 - 1 / a));
        dv = vPer - s.vc; newMode = 'high'; newAlt = r.h;
      } else if (r.mode === 'low') {
        /* raise at the high point: only when we are near the high point */
        const rr = s.rr;
        if (Math.abs(rr - r0) > 3) return 'Wait until we are back at the high point, level with the ' + P.target + ' orbit, then raise.';
        const vNow = Math.sqrt(P.MU * (2 / r0 - 1 / s.a));
        dv = s.vc - vNow; newMode = 'same'; newAlt = P.alt;
      } else {
        /* high mode: lower back at periapsis */
        const rr = s.rr;
        if (Math.abs(rr - r0) > 3) return 'Wait until we are back at the low point, then lower back.';
        const vNow = Math.sqrt(P.MU * (2 / r0 - 1 / s.a));
        dv = vNow - s.vc; newMode = 'same'; newAlt = P.alt;
      }
    }
    const kg = burnKg(dv);
    if (kg > r.prop) return 'Not enough propellant for that burn.';
    r.prop -= kg; r.burns++;
    r.th0 = s.th; r.t0 = r.t;
    if (r.thT0 == null) { r.thT0 = P.gap0 * Math.PI / 180; r.tT0 = 0; }
    r.mode = newMode; r.alt = newAlt;
    if (dir === 'lower') r.triedLower = true; else r.triedRaise = true;
    return '';
  }
  function rdvCheckDock(r) {
    const s = rdvState(r);
    if (r.mode === 'same' && r.burns > 0 && s.gapKm <= DOCK_KM) { r.docked = true; return true; }
    return false;
  }
  function rdvSvg(r) {
    const s0 = rdvState(r), P = s0.P;
    let s = svgOpen('TOY ' + (r.key === 'mars' ? '16A' : '16D') + ' · RENDEZVOUS · ' + (r.key === 'mars' ? 'CATCH THE ARGO' : 'CATCH THE FERRY'));
    const cx = 200, cy = 285, maxR = P.R + Math.max(P.alt, P.hMax) + 120, S = 200 / maxR;
    const px = (rad, th) => [cx + rad * S * Math.sin(th), cy - rad * S * Math.cos(th)];
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (P.R * S).toFixed(1) + '" fill="' + P.col + '" stroke="#ffd0b0" stroke-width="1.5"/>';
    s += T(cx, cy + 6, P.name, { a: 'middle', s: 18, w: 900, c: '#fff1e6' });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (s0.r0 * S).toFixed(1) + '" fill="none" stroke="#9ed8ff" stroke-width="2" stroke-dasharray="6 5"/>';
    if (r.mode !== 'same') {
      let d = '';
      const a = s0.a, rp = s0.rp, ra = s0.ra, e = (ra - rp) / (ra + rp);
      /* periapsis direction: low mode burn point (th0) is apoapsis so periapsis is th0 + pi; high mode burn point is periapsis */
      const periDir = r.th0 + (r.mode === 'low' ? Math.PI : 0);
      for (let k = 0; k <= 120; k++) { const nu = k / 120 * TAU; const rr = a * (1 - e * e) / (1 + e * Math.cos(nu)); const [x, y] = px(rr, periDir + nu); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' '; }
      s += '<path d="' + d + '" fill="none" stroke="#ffd166" stroke-width="2.5"/>';
    }
    const [ux, uy] = px(s0.rr, s0.th);
    const [tx, ty] = px(s0.r0, s0.thT);
    s += '<circle cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" r="11" fill="#7bffbe" stroke="#fff" stroke-width="2"/>';
    const out = (x, y) => { const dx = x - cx, dy = y - cy, L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
    const [ox, oy] = out(ux, uy), [qx, qy] = out(tx, ty);
    const anch = v => v > 0.35 ? 'start' : v < -0.35 ? 'end' : 'middle';
    const lx = ux + ox * 26, ly = uy + oy * 26 + 6;
    s += T(clamp(lx + (anch(ox) === 'middle' ? 0 : (anch(ox) === 'start' ? 2 : -2)), 30, 380), ly, P.us, { a: anch(ox), s: 17, w: 900, c: '#ffd166' });
    let mx = tx - qx * 28, my = ty - qy * 28 + 6;
    if (Math.hypot(mx - lx, my - ly) < 46) { mx = tx + qx * 28 + (tx >= ux ? 30 : -30); my = ty + qy * 28 + 30; }
    s += T(clamp(mx, 30, 380), my, P.target, { a: anch(-qx), s: 17, w: 900, c: '#7bffbe' });
    const X = 414;
    const ro = (y, lab, val, col) => T(X, y, lab, { s: 17, c: '#cfe6ff' }) + T(626, y + 25, val, { a: 'end', s: 19, w: 900, c: col || '#ffe09c' });
    s += '<rect x="404" y="54" width="230" height="420" rx="12" fill="#061224" stroke="#2c537a" stroke-width="2"/>';
    s += ro(82, 'OUR HEIGHT', f0(s0.altNow) + ' KM');
    s += ro(140, 'LOW / HIGH POINT', f0(s0.rp - P.R) + ' / ' + f0(s0.ra - P.R));
    s += ro(198, 'SPEED VS ' + P.target, (s0.v - s0.vc >= 0 ? '+' : '−') + f0(Math.abs(s0.v - s0.vc) * 1000) + ' M/S');
    s += ro(256, 'GAP TO ' + P.target, f0(s0.gapKm) + ' KM');
    s += T(626, 300, s0.gapAng >= 0 ? P.target + ' AHEAD' : P.target + ' BEHIND', { a: 'end', s: 17, c: '#cfe6ff' });
    s += ro(330, 'PROPELLANT LEFT', f0(r.prop) + ' KG');
    s += ro(386, 'TIME', f0(r.t / 60) + ' MIN');
    const ok = r.docked;
    s += '<rect x="412" y="424" width="214" height="42" rx="9" fill="' + (ok ? '#0f3b2a' : '#0a1c33') + '" stroke="' + (ok ? '#48e09b' : '#2c537a') + '" stroke-width="2"/>';
    s += T(519, 451, ok ? '✓ DOCKED' : (r.mode === 'same' ? 'ON THE ' + P.target + ' ORBIT' : (r.mode === 'low' ? 'LOWER ORBIT' : 'HIGHER ORBIT')), { a: 'middle', s: 17, w: 900, c: ok ? '#7bffbe' : '#e6f2ff' });
    s += T(200, 526, 'DASHED: ' + P.target + ' ORBIT · YELLOW: OURS', { a: 'middle', s: 17, c: '#cfe6ff' });
    return s + '</svg>';
  }

  /* ===== Toy 16B: stop the spin =====
     Stuck thruster keeps pushing the docked pair. Spin rate grows with angular acceleration = torque / inertia.
     Undock: our ship alone has much less inertia, so the same push spins it faster. Other thrusters push against the spin. */
  const SPIN0 = 12;          /* deg/s at the start of the toy (assumption) */
  const ALPHA_DOCK = 0.6;    /* deg/s^2 while docked (assumption) */
  const INERTIA_RATIO = 3;   /* docked pair / our ship alone (assumption) */
  const COUNTER = 2.4;       /* deg/s^2 from the other thrusters (assumption) */
  const spinInit = () => ({ w: SPIN0, ang: 0, docked: true, stuck: true, counter: false, undocked: false, stopped: false, t: 0 });
  function spinStep(s, dt) {
    if (s.stopped) return;
    const I = s.docked ? 1 : 1 / INERTIA_RATIO;
    let acc = s.stuck ? ALPHA_DOCK / I : 0;
    if (s.counter) acc -= COUNTER / I;
    s.w = s.w + acc * dt;
    if (s.counter && s.w <= 0) { s.w = 0; s.stopped = true; s.stuck = false; }
    s.ang = (s.ang + s.w * dt) % 360;
    s.t += dt;
  }
  function spinSvg(s) {
    let g = svgOpen('TOY 16B · STOP THE SPIN');
    const cx = 205, cy = 280;
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="190" fill="none" stroke="#1d3f63" stroke-width="2" stroke-dasharray="4 8"/>';
    g += '<g transform="rotate(' + s.ang.toFixed(1) + ' ' + cx + ' ' + cy + ')">';
    if (s.docked) {
      g += '<rect x="' + (cx - 150) + '" y="' + (cy - 34) + '" width="140" height="68" rx="30" fill="#e8edf3" stroke="#9fb3c8" stroke-width="2"/>';
      g += '<rect x="' + (cx + 10) + '" y="' + (cy - 50) + '" width="150" height="100" rx="44" fill="#f4f7fa" stroke="#9fb3c8" stroke-width="2"/>';
      g += '<rect x="' + (cx - 6) + '" y="' + (cy - 10) + '" width="18" height="20" fill="#8aa0b8"/>';
      g += T(cx - 80, cy + 7, 'OUR SHIP', { a: 'middle', s: 17, w: 900, c: '#0b1b2e' });
      g += T(cx + 86, cy + 7, 'ARGO', { a: 'middle', s: 17, w: 900, c: '#0b1b2e' });
      if (s.stuck) g += '<path d="M' + (cx - 150) + ' ' + (cy - 20) + ' l-46 -22 l10 22 l-10 22 z" fill="#ff9a3c" class="b16-flash"/>';
    } else {
      g += '<rect x="' + (cx - 75) + '" y="' + (cy - 34) + '" width="150" height="68" rx="30" fill="#e8edf3" stroke="#9fb3c8" stroke-width="2"/>';
      g += T(cx, cy + 7, 'OUR SHIP', { a: 'middle', s: 17, w: 900, c: '#0b1b2e' });
      if (s.stuck) g += '<path d="M' + (cx - 75) + ' ' + (cy - 20) + ' l-46 -22 l10 22 l-10 22 z" fill="#ff9a3c" class="b16-flash"/>';
    }
    g += '</g>';
    if (!s.docked) g += '<rect x="' + (cx + 120) + '" y="' + (cy - 150) + '" width="80" height="56" rx="24" fill="#f4f7fa" stroke="#9fb3c8" stroke-width="2" opacity="0.8"/>' + T(cx + 160, cy - 115, 'ARGO', { a: 'middle', s: 17, w: 900, c: '#0b1b2e' });
    if (s.counter && !s.stopped) g += T(cx, cy + 150, 'OTHER THRUSTERS FIRING', { a: 'middle', s: 17, w: 900, c: '#7bffbe' });
    const X = 414;
    const ro = (y, lab, val, col) => T(X, y, lab, { s: 17, c: '#cfe6ff' }) + T(626, y + 26, val, { a: 'end', s: 20, w: 900, c: col || '#ffe09c' });
    g += '<rect x="404" y="54" width="230" height="420" rx="12" fill="#061224" stroke="#2c537a" stroke-width="2"/>';
    g += ro(84, 'SPIN RATE', f1(s.w) + ' °/S', s.stopped ? '#7bffbe' : '#ffb0aa');
    g += ro(150, 'SHIPS’ ANGLE', f0(s.ang) + '°');
    g += ro(216, 'STUCK THRUSTER', s.stuck ? 'FIRING' : 'OFF', s.stuck ? '#ffb0aa' : '#7bffbe');
    g += ro(282, 'DOCKED TO ARGO', s.docked ? 'YES' : 'NO, UNDOCKED');
    g += '<rect x="412" y="360" width="214" height="100" rx="9" fill="' + (s.stopped ? '#0f3b2a' : '#0a1c33') + '" stroke="' + (s.stopped ? '#48e09b' : '#2c537a') + '" stroke-width="2"/>';
    g += T(519, 400, s.stopped ? '✓ SPIN STOPPED' : (s.docked ? 'PAIR IS SPINNING' : 'OUR SHIP ALONE'), { a: 'middle', s: 17, w: 900, c: s.stopped ? '#7bffbe' : '#ffb0aa' });
    g += T(519, 432, s.stopped ? 'THRUSTER SHUT DOWN' : 'STUCK THRUSTER PUSHES', { a: 'middle', s: 17, c: '#e6f2ff' });
    return g + '</svg>';
  }

  /* ===== Toy 16C: arriving at Earth =====
     Hyperbolic arrival: vis-viva. Engine braking removes speed at perigee; capture needs the speed below escape speed there.
     Aerobraking: drag in the upper air removes speed on one pass; the drag grows as the air gets denser lower down.
     Model: speed lost in one pass = DVREF * exp(-(hp - 100) / HS), tuned so a dip near 100 km captures into orbit. Assumptions logged. */
  const VINF = 3.0;              /* km/s arrival excess speed (assumption) */
  const RP_MIN = RE + 60;
  const vEsc = rp => Math.sqrt(2 * MUE / rp);
  const vArr = rp => Math.sqrt(VINF * VINF + 2 * MUE / rp);
  const DVREF = 2.2, HS = 12;    /* km/s, km */
  const dvAero = hp => DVREF * Math.exp(-(hp - 100) / HS);
  const heatAero = hp => Math.exp(-(hp - 100) / 9);  /* relative peak heating, 1 at 100 km */
  const PROP_RES = { A: 5200, B: 4400, C: 4700 };    /* kg propellant left, by Build 14 climb (assumption) */
  const SHIP_M = 20000, VE_ARGO = 3.6;
  function reserveKg() { const k = planKey('b14'); return PROP_RES[k] || 5000; }
  function earthResult(st) {
    const res0 = reserveKg();
    if (st.method === 'engine') {
      const rp = RE + 300;
      const dv = st.burn / 1000;
      const v1 = vArr(rp) - dv;
      const used = SHIP_M * (Math.exp(dv / VE_ARGO) - 1);
      const vesc = vEsc(rp);
      let kind;
      if (v1 >= vesc) kind = 'flyby'; else kind = 'captured';
      const ra = kind === 'captured' ? (1 / (2 / rp - v1 * v1 / MUE)) * 2 - rp : Infinity;
      return { method: 'engine', rp, v1, used, left: res0 - used, kind, ra, hp: null, heat: 0, short: used > res0 };
    }
    const hp = st.dip, rp = RE + hp;
    const v1 = Math.max(0, vArr(rp) - dvAero(hp));
    const heat = heatAero(hp);
    let kind, ra = Infinity;
    if (heat > 2.2) kind = 'hot';
    else if (v1 >= vEsc(rp)) kind = 'flyby';
    else { kind = 'captured'; ra = 2 / (2 / rp - v1 * v1 / MUE) - rp; }
    return { method: 'aero', rp, v1, used: 0, left: res0, kind, ra, hp, heat, short: false };
  }
  function earthSvg(st) {
    const R = earthResult(st);
    const captured = st.flown && R.kind === 'captured' && !R.short;
    let g = svgOpen('TOY 16C · ARRIVING AT EARTH');
    const cx = 196, cy = 278, Rp = 92, rAtmo = 132;
    /* Soft radial gradient ring for Earth's atmosphere (denser near surface, fading to TOP OF ATMOSPHERE at 120 km) */
    g += '<defs><radialGradient id="b16Atmo" cx="50%" cy="50%" r="50%">' +
      '<stop offset="68%" stop-color="#3fa3ff" stop-opacity="0.72"/>' +
      '<stop offset="84%" stop-color="#3fa3ff" stop-opacity="0.34"/>' +
      '<stop offset="100%" stop-color="#3fa3ff" stop-opacity="0.02"/>' +
      '</radialGradient></defs>';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rAtmo + '" fill="url(#b16Atmo)" stroke="#5eb8ff" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="5 5"/>';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Rp + '" fill="#2f7fd6" stroke="#bfe3ff" stroke-width="2"/>';
    g += T(cx, cy + 6, 'EARTH', { a: 'middle', s: 18, w: 900, c: '#eaf5ff' });
    g += '<line x1="' + (cx - 88) + '" y1="' + (cy + rAtmo + 26) + '" x2="' + (cx - 104) + '" y2="' + (cy + rAtmo - 44) + '" stroke="#bfe3ff" stroke-width="1.5"/>';
    g += T(cx - 82, cy + rAtmo + 32, 'TOP OF ATMOSPHERE', { a: 'start', s: 17, c: '#bfe3ff' });
    /* Map altitude so 75..120 km visibly dips inside the gradient atmosphere ring, while 300 km clears above it */
    const per = R.method === 'aero' ? R.hp : 300;
    const rPix = per <= 120 ? (Rp + 8 + ((per - 60) / 60) * (rAtmo - Rp - 8)) : (rAtmo + 18);
    const py0 = cy - rPix;
    const col = !st.flown ? '#ffd166' : (captured ? '#7bffbe' : '#ffb0aa');
    const xin = cx + 178, xout = cx - 178;
    const approach = 'M' + xin + ' 62 C ' + (cx + 148) + ' ' + Math.max(66, py0 - 70).toFixed(0) + ' ' + (cx + 76) + ' ' + py0.toFixed(0) + ' ' + cx + ' ' + py0.toFixed(0);
    if (captured) {
      g += '<path d="' + approach + '" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.8"/>';
      if (st.raised) {
        g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rPix.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="3"/>';
      } else {
        /* Real closed ellipse surrounding Earth with Earth (cx, cy) at the upper focus */
        const raPx = Math.min(206, rPix + 28 + Math.min(Math.max(0, R.ra - RE), 40000) / 360);
        const aE = (rPix + raPx) / 2;
        const cE = (raPx - rPix) / 2;
        const bE = Math.sqrt(Math.max(100, aE * aE - cE * cE));
        g += '<ellipse cx="' + cx + '" cy="' + (cy + cE).toFixed(1) + '" rx="' + bE.toFixed(1) + '" ry="' + aE.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="3"/>';
      }
    } else {
      const flyby = approach + ' C ' + (cx - 76) + ' ' + py0.toFixed(0) + ' ' + (cx - 148) + ' ' + Math.max(66, py0 - 70).toFixed(0) + ' ' + xout + ' 62';
      g += '<path d="' + flyby + '" fill="none" stroke="' + col + '" stroke-width="3"/>';
    }
    g += '<circle cx="' + cx + '" cy="' + py0.toFixed(1) + '" r="8" fill="#ffd166" stroke="#fff" stroke-width="2"/>';
    g += T(cx + 14, py0 - 8, 'US', { s: 17, w: 900, c: '#ffd166' });
    const X = 414;
    const ro = (y, lab, val, c) => T(X, y, lab, { s: 17, c: '#cfe6ff' }) + T(626, y + 24, val, { a: 'end', s: 19, w: 900, c: c || '#ffe09c' });
    g += '<rect x="404" y="54" width="230" height="470" rx="12" fill="#061224" stroke="#2c537a" stroke-width="2"/>';
    g += ro(80, st.flown ? 'SPEED AFTER SLOWING' : 'SPEED AT LOWEST POINT', f2(st.flown ? R.v1 : vArr(R.rp)) + ' KM/S');
    g += ro(134, 'LOWEST HEIGHT', st.method ? f0(per) + ' KM' : '—');
    let orb = R.short ? 'SWINGS PAST (SHORT)' : (R.kind === 'captured' ? (R.method === 'aero' && !st.raised ? 'ELLIPSE, LOW ' + f0(per) + ' KM' : 'ORBIT') : (R.kind === 'hot' ? 'TOO MUCH HEAT' : 'SWINGS PAST'));
    if (captured && R.ra < 1e6) orb = f0(per) + ' × ' + f0(R.ra - RE) + ' KM';
    if (!st.flown) orb = '—';
    g += ro(188, 'RESULTING ORBIT', orb, captured ? '#7bffbe' : '#ffb0aa');
    g += ro(242, 'PROPELLANT LEFT', f0(Math.max(0, R.left)) + ' KG', R.short ? '#ffb0aa' : '#ffe09c');
    g += ro(296, 'PEAK HEATING', !st.method ? '—' : R.method === 'aero' ? (st.flown ? f1(R.heat) + ' × REF' : 'AFTER THE DIP') : 'NONE');
    if (R.method === 'engine') g += ro(340, 'PROPELLANT USED', f0(R.used) + ' KG', R.short ? '#ffb0aa' : '#ffe09c');
    const verdict = !st.flown ? 'SET UP AND FLY IT' : captured ? '✓ CAPTURED AT EARTH' : R.short ? 'NOT ENOUGH PROPELLANT' : R.kind === 'hot' ? '✗ HEAT SHIELD OVERLOADED' : '✗ SWINGS PAST EARTH';
    g += '<rect x="412" y="' + (R.method === 'engine' ? 380 : 356) + '" width="214" height="' + (R.method === 'engine' ? 62 : 70) + '" rx="9" fill="#0a1c33" stroke="#2c537a" stroke-width="2"/>';
    g += T(519, R.method === 'engine' ? 419 : 397, verdict, { a: 'middle', s: 17, w: 900, c: verdict[0] === '✓' ? '#7bffbe' : (R.short ? '#ffb0aa' : '#e6f2ff') });
    if (st.raised) g += T(519, 452, '✓ LOW POINT RAISED', { a: 'middle', s: 17, w: 900, c: '#7bffbe' });
    return g + '</svg>';
  }

  /* ===== replay + score data ===== */
  const CHOICES = [
    { b: 1, key: 'gh.hab', label: 'Build 1 · Seal the seam', field: 'design', opts: { A: 'Doubler at full cabin pressure', B: 'Spherical liner', C: 'Exploration atmosphere' } },
    { b: 5, key: 'gh.b5', label: 'Build 5 · Dish trade-off', opts: { A: 'Narrow-beam high-gain lock', B: 'Medium-gain compromise dish', C: 'Dual-dish backup + ground relay mast' } },
    { b: 6, key: 'gh.b6', label: 'Build 6 · Find water', opts: { A: 'Crater winch haul', B: 'Near-hab regolith', C: 'Kestrel split tanks' } },
    { b: 7, key: 'gh.b7', label: 'Build 7 · Fuel factory', opts: { A: 'Extra crater-ice electrolysis', B: 'MOXIE solid-oxide CO₂ splitter', C: 'Kestrel dedicated oxidizer share' } },
    { b: 8, key: 'gh.b8', label: 'Build 8 · Radio protocol', opts: { A: 'Enable Mod-10 checksum + resend', B: 'Skip checksum to rush the run' } },
    { b: 9, key: 'gh.b9', label: 'Build 9 · Cold storage', opts: { A: 'Passive thick MLI foil + sunshade', B: 'Active zero-boil-off cryocooler', C: 'Sub-cooled stainless shared-bulkhead tank + modest cooler' } },
    { b: 10, key: 'gh.b10', label: 'Build 10 · Engine', opts: { A: 'Higher chamber pressure & aggressive bell', B: 'Conservative medium-pressure chamber', C: 'Film-cooled injector ring' } },
    { b: 11, key: 'gh.b11', label: 'Build 11 · Feed system', opts: { A: 'Gas-generator turbopump', B: 'Simpler electric-battery pump', C: 'High-pressure blowdown tank' } },
    { b: 12, key: 'gh.b12', label: 'Build 12 · Staging', opts: { A: 'Two-stage with stripped fairing', B: 'Single-stage stretched tank', C: 'Two-stage with heavy salvaged legs' } },
    { b: 13, key: 'gh.b13', label: 'Build 13 · Gyros', opts: { A: 'Wire the 3rd gyro', B: 'Keep the 2-sensor manual cross-check' } },
    { b: 14, key: 'gh.b14', label: 'Build 14 · Climb to orbit', opts: { A: 'Aggressive low-drag gravity turn', B: 'Lofted high-clearance ascent', C: 'Two-burn Hohmann phasing ascent' } },
    { b: 15, key: 'gh.b15', label: 'Build 15 · Go / No-Go', opts: { hold: 'Hold & purge', launch: 'Launch', scrub: 'Scrub' }, field: 'call' }
  ];
  function replayRows() {
    return CHOICES.map(c => {
      const s = lsGet(c.key) || {};
      let k = c.field ? s[c.field] : (c.b === 14 ? (localStorage.getItem('gh.b14.ascent') || s.plan) : (s.plan || s.tradePick || (typeof s.picked === 'string' ? s.picked : null)));
      if (c.b === 1 && !k) { const d = lsGet('gh.design'); k = typeof d === 'string' ? d : null; }
      let txt = k == null ? 'No choice saved' : (c.opts && c.opts[k] ? (/^[ABC]$/.test(k) ? 'Option ' + k + ' · ' : '') + c.opts[k] : String(k));
      return { label: c.label, txt };
    });
  }

  /* ===== SCREEN ===== */
  GH.screen('b16', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'b16-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b16/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b16/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b16', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      /* ===== STEP 1: CLIMB & STAGE SEPARATION ===== */
      if (n === 1) {
        const S = D.stage1;
        const b12 = planKey('b12');
        const singleStage = b12 === 'B';
        if (!st.s1v) st.s1v = 'climb';
        function drawS1() {
          const fired = !!st.s1Fired;
          const isStg = st.s1v === 'staging';
          const cmdLabel = singleStage ? 'COMMAND: ORBITAL INSERTION' : 'COMMAND: STAGE SEPARATION';
          const cmdBar = !fired
            ? '<div class="b16-cmdbar"><b>FLIGHT CONTROL · READY FOR STAGING</b><button type="button" class="b8-btn pri" id="b16cmd">' + cmdLabel + '</button></div>'
            : '<div class="b16-cmdbar fired"><b>' + (singleStage ? '✓ ORBITAL INSERTION BURN CONFIRMED' : '✓ STAGE 1 SEPARATED · UPPER STAGE BURNING') + '</b>' +
              '<div class="b16-arttabs" style="margin:0"><button type="button" class="b16-atab' + (!isStg ? ' on' : '') + '" data-s1v="climb">CLIMB</button>' +
              '<button type="button" class="b16-atab' + (isStg ? ' on' : '') + '" data-s1v="staging">STAGE SEPARATION</button></div></div>';
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' +
            (isStg ? artHTML('staging', 'STAGE SEPARATION', 'UPPER STAGE IGNITION') : artHTML('climb', S.badgeTop, S.badgeSub)) +
            cmdBar + '<div class="b8-sfx">' + E(isStg ? '[Stage Separation Bolts · Upper Stage Ignition]' : S.sfxCue) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s1r">' + S.lines.map(lineHTML).join('') +
            (b12 ? '<div class="b16-fact" id="b16staged">' + E(singleStage ? S.notStaged : S.staged) + '</div>' : '') + '</div></div></div>';
          const cmdBtn = $('#b16cmd');
          if (cmdBtn) {
            cmdBtn.onclick = () => {
              st.s1Fired = true;
              st.s1v = 'staging';
              saveSt(st);
              sfx('clang', { vol: 0.5 });
              setTimeout(() => sfx('roar', { vol: 0.4 }), 220);
              drawS1();
            };
          }
          $$('[data-s1v]').forEach(b => { b.onclick = () => { st.s1v = b.dataset.s1v; saveSt(st); sfx(st.s1v === 'staging' ? 'clang' : 'roar', { vol: 0.4 }); drawS1(); }; });
          setNext(fired || isDemo(), fired ? 'In orbit — find the Argo.' : 'Press ' + cmdLabel + ' to execute staging.');
          bindScroll($('#b16s1r')); wireSpeech(F.body); leftScroll(F.body);
        }
        hook.A.plug = () => { st.s1Fired = true; st.s1v = 'staging'; saveSt(st); drawS1(); };
        drawS1();
        sfx('roar', { vol: 0.4 });
        return;
      }

      /* ===== STEP 2: ARGO AHEAD + TOY 16A ===== */
      if (n === 2) {
        const S = D.stage2;
        if (!st.rdvM) st.rdvM = rdvInit('mars');
        let r = st.rdvM;
        function draw() {
          r = st.rdvM;
          const P = RDV.mars;
          const tMax = 10 * rdvState(r).T0 / 60;
          F.body.innerHTML = '<div class="b8-grid wide b16-toy"><div class="b8-col"><div class="b16-svgwrap" id="b16rdv">' + rdvSvg(r) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s2r">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-row b16-row">' + S.picks.map(p => '<button type="button" class="b8-btn' + (st.pick === p.k ? ' sel' : '') + '" data-pick="' + p.k + '">' + E(p.name) + '</button>').join('') + '</div>' +
            (st.pick ? '<div class="b16-fact" id="b16pickres">' + E(st.pick === 'up' ? S.upText : S.downText) + '</div>' : '') +
            '<div class="b8-box"><div class="b8-hd"><span>TOY 16A · RENDEZVOUS</span><span>MARS ORBIT</span></div>' +
            '<div class="b16-ctl"><label class="b16-sl" for="b16h"><span>ORBIT HEIGHT (' + P.hMin + ' TO ' + P.hMax + ' KM)</span><b>' + r.h + ' km</b></label><input type="range" id="b16h" min="' + P.hMin + '" max="' + P.hMax + '" step="10" value="' + r.h + '" aria-label="Orbit height"></div>' +
            '<div class="b8-row b16-row"><button type="button" class="b8-btn" id="b16lower">BURN: LOWER THE ORBIT</button><button type="button" class="b8-btn" id="b16raise">BURN: RAISE THE ORBIT</button><button type="button" class="b8-btn" id="b16rreset">RESET</button></div>' +
            '<div class="b16-ctl"><label class="b16-sl" for="b16t"><span>TIME (MIN)</span><b>' + f0(r.t / 60) + ' min</b></label><input type="range" id="b16t" min="0" max="' + Math.ceil(tMax) + '" step="1" value="' + f0(r.t / 60) + '" aria-label="Time in minutes"></div>' +
            '<div class="b8-row b16-row"><button type="button" class="b8-btn pri" id="b16dock"' + (r.docked ? ' disabled' : '') + '>DOCK WHEN MATCHED</button></div>' +
            (r.msg ? '<p class="b8-sub" id="b16rmsg">' + E(r.msg) + '</p>' : '') +
            '</div><p class="b8-sub b16-toyplay">' + E(S.toyPlay) + '</p></div></div></div>';
          $$('[data-pick]').forEach(b => { b.onclick = () => { st.pick = b.dataset.pick; saveSt(st); sfx(st.pick === 'down' ? 'ok' : 'beep', { vol: 0.4 }); draw(); }; });
          $('#b16h').oninput = e => { r.h = +e.target.value; saveSt(st); draw(); };
          $('#b16t').oninput = e => { r.t = +e.target.value * 60; saveSt(st); const w = $('#b16rdv'); if (w) w.innerHTML = rdvSvg(r); const lab = $('#b16t').parentElement.querySelector('b'); if (lab) lab.textContent = f0(r.t / 60) + ' min'; fitAll(F.body); };
          $('#b16lower').onclick = () => { r.msg = rdvBurn(r, 'lower'); saveSt(st); sfx(r.msg ? 'beep' : 'hiss', { vol: 0.4 }); draw(); };
          $('#b16raise').onclick = () => { r.msg = rdvBurn(r, 'raise'); saveSt(st); sfx(r.msg ? 'beep' : 'hiss', { vol: 0.4 }); draw(); };
          $('#b16rreset').onclick = () => { st.rdvM = rdvInit('mars'); saveSt(st); draw(); };
          $('#b16dock').onclick = () => { const ok = rdvCheckDock(r); if (!ok) { const s = rdvState(r); r.msg = r.mode !== 'same' ? 'Match the Argo’s orbit first: raise back to ' + P.alt + ' km at the high point.' : 'Get within ' + DOCK_KM + ' km of the Argo first. Gap now ' + f0(s.gapKm) + ' km.'; sfx('beep'); } else { r.msg = ''; sfx('clang', { vol: 0.5 }); } saveSt(st); draw(); };
          const ready = !!st.pick && r.docked;
          setNext(ready, ready ? 'Docked with the Argo — next.' : (!st.pick ? 'Pick what you would do to catch the Argo, then fly Toy 16A.' : 'Fly Toy 16A: close the gap, match the Argo’s orbit, and dock.'));
          bindScroll($('#b16s2r')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { st.pick = st.pick || 'down'; st.rdvM = {"key": "mars", "h": 250, "mode": "same", "alt": 300, "t0": 20209.156846724807, "th0": -6.283185307179584, "t": 20209.156846724807, "prop": 470.8825710395365, "burns": 2, "docked": true, "triedLower": true, "triedRaise": true, "msg": "", "thT0": 0.20943951023931953, "tT0": 0}; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 3: DOCKING + SPIN BEGINS ===== */
      if (n === 3) {
        const S = D.stage3;
        const showSpin = !!st.spinShown;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + (showSpin ? artHTML('spin', S.badgeTop2, S.badgeSub2) : artHTML('dockArgo', S.badgeTop, S.badgeSub)) +
          '<div class="b8-sfx">' + E(showSpin ? S.sfxCue2 : S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b16s3r">' + lineHTML(S.dock) +
          (showSpin ? S.spin.map(lineHTML).join('') : '<div class="b8-row"><button type="button" class="b8-btn pri" id="b16spinstart">CONTINUE ▸</button></div>') + '</div></div></div>';
        if (!showSpin) $('#b16spinstart').onclick = () => { st.spinShown = true; saveSt(st); sfx('alarm', { vol: 0.5 }); window.dispatchEvent(new HashChangeEvent('hashchange')); };
        setNext(showSpin, showSpin ? 'Stop the spin.' : 'Press CONTINUE to see what happens next.');
        bindScroll($('#b16s3r')); wireSpeech(F.body); leftScroll(F.body);
        sfx(showSpin ? 'alarm' : 'clang', { vol: 0.4 });
        hook.A.plug = () => { st.spinShown = true; saveSt(st); window.dispatchEvent(new HashChangeEvent('hashchange')); };
        return;
      }

      /* ===== STEP 4: TOY 16B STOP THE SPIN + GEMINI 8 ===== */
      if (n === 4) {
        const S = D.stage4;
        if (!st.spin) st.spin = spinInit();
        let s = st.spin;
        let timer = null;
        function draw() {
          s = st.spin;
          F.body.innerHTML = '<div class="b8-grid wide b16-toy"><div class="b8-col"><div class="b16-svgwrap" id="b16spin">' + spinSvg(s) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s4r">' +
            '<div class="b8-box"><div class="b8-hd"><span>TOY 16B · STOP THE SPIN</span><span>' + (s.docked ? 'DOCKED PAIR' : 'UNDOCKED') + '</span></div>' +
            '<div class="b8-row b16-row"><button type="button" class="b8-btn" id="b16undock"' + (s.docked && !s.stopped ? '' : ' disabled') + '>UNDOCK</button>' +
            '<button type="button" class="b8-btn pri" id="b16counter"' + (s.stopped ? ' disabled' : '') + '>' + (s.counter ? 'OTHER THRUSTERS FIRING…' : 'FIRE OTHER THRUSTERS') + '</button>' +
            '<button type="button" class="b8-btn" id="b16spinreset">RESET</button></div>' +
            (s.undocked ? '<div class="b16-fact" id="b16undockmsg">KAY: ' + E(S.undockText) + '</div>' : '') +
            '</div>' + (s.stopped ? S.lines.map(lineHTML).join('') : '') +
            '<p class="b8-sub b16-toyplay">' + E(S.toyPlay) + '</p></div></div></div>';
          const run = () => {
            if (timer) return;
            timer = setInterval(() => {
              spinStep(s, 0.1);
              const w = $('#b16spin'); if (!w) { clearInterval(timer); timer = null; return; }
              w.innerHTML = spinSvg(s);
              if (s.stopped || (!s.counter && s.w > 200)) { clearInterval(timer); timer = null; saveSt(st); draw(); }
            }, 100);
          };
          if (!s.stopped) run();
          $('#b16undock').onclick = () => { s.docked = false; s.undocked = true; saveSt(st); sfx('clang', { vol: 0.5 }); draw(); };
          $('#b16counter').onclick = () => { s.counter = true; saveSt(st); sfx('hiss', { vol: 0.5 }); draw(); };
          $('#b16spinreset').onclick = () => { if (timer) { clearInterval(timer); timer = null; } const u = s.undocked; st.spin = spinInit(); st.spin.undocked = u; saveSt(st); draw(); };
          setNext(s.stopped, s.stopped ? 'Spin stopped — Dad has a saying.' : 'Stop the spin with the other thrusters.');
          bindScroll($('#b16s4r')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { s.stopped = true; s.w = 0; s.stuck = false; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 5: DAD MEMORY ===== */
      if (n === 5) {
        const S = D.stage5;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('spinRecovery', 'COUNTER-THRUSTERS FIRING', 'SPIN STOPPED') + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b16s5r">' +
          '<div class="b8-line b16-line dad"><div class="b16-who"><span>' + E(S.tag) + ' · DAD · MEMORY</span>' + sayBtn(S.dad.voice) + '</div><p class="b8-txt">' + U(S.dad.text) + '</p></div>' +
          '<div class="b16-dadcard" id="b16dadcard">' + E(S.card) + '</div>' + lineHTML(S.kay) + '</div></div></div>';
        if (GH.fileNotes) GH.fileNotes(['b16_dad_calm'], true);
        setNext(true, 'Spin stopped — leave Mars.');
        bindScroll($('#b16s5r')); wireSpeech(F.body); leftScroll(F.body);
        return;
      }

      /* ===== STEP 6: DEPARTURE + TRANSIT (EXACT KEPLERIAN MARS->EARTH HOHMANN) ===== */
      if (n === 6) {
        stopTei();
        const S = D.stage6;
        if (st.transit == null) st.transit = 0;
        const DAYS = 259; /* Exact Mars (1.524 AU) to Earth (1.000 AU) Hohmann transfer: ~259 days */
        const rE_AU = 1.000, rM_AU = 1.524;
        const a_AU = (rM_AU + rE_AU) / 2; /* 1.262 AU */
        const ecc = (rM_AU - rE_AU) / (rM_AU + rE_AU); /* 0.207607 */
        const wM = (2 * Math.PI) / 687;    /* Mars angular rate, rad/day (prograde CCW) */
        const wE = (2 * Math.PI) / 365.25; /* Earth angular rate, rad/day (prograde CCW) */
        const TH0 = Math.PI;               /* Mars & ARGO depart at aphelion (9 o'clock, left) */
        const TH_E0 = TH0 + Math.PI - wE * DAYS; /* Earth starts ~75.3 deg behind Mars so it meets ARGO at 3 o'clock on Day 259 */

        function keplerArgo(day) {
          const M = Math.PI + Math.PI * (day / DAYS); /* pi at aphelion (Day 0) -> 2*pi at perihelion (Day 259) */
          let E = M;
          for (let i = 0; i < 6; i++) {
            E -= (E - ecc * Math.sin(E) - M) / (1 - ecc * Math.cos(E));
          }
          const rAU = a_AU * (1 - ecc * Math.cos(E));
          let nu = Math.atan2(Math.sqrt(1 - ecc * ecc) * Math.sin(E), Math.cos(E) - ecc);
          if (nu < 0) nu += 2 * Math.PI;
          /* At day=0: E=pi => nu=pi (9 o'clock, Mars). At day=259: E=2pi => nu=0 (3 o'clock, Earth). */
          const th = TH0 + (nu - Math.PI);
          return { rAU, th };
        }

        function transitSvg(pct) {
          const f = Math.max(0, Math.min(1, pct / 100));
          const days = Math.round(DAYS * f);
          const cx = 232, cy = 285, PX = 104; /* 1 AU = 104 px => rE=104, rM=158.5 */
          const rE = rE_AU * PX, rM = rM_AU * PX;
          const pt = (rPx, th) => [cx + rPx * Math.cos(th), cy - rPx * Math.sin(th)]; /* CCW prograde in SVG */

          let g = svgOpen('THE LONG TRANSIT · MARS TO EARTH');
          /* Sun at focus (cx, cy) */
          g += '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#ffcf4a" stroke="#fff3c4" stroke-width="3"/>' + T(cx, cy + 6, 'SUN', { a: 'middle', s: 16, w: 900, c: '#3a2600' });
          /* Planetary orbits */
          g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rE.toFixed(1) + '" fill="none" stroke="#4f9dff" stroke-width="2" opacity="0.85"/>';
          g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rM.toFixed(1) + '" fill="none" stroke="#e07a4a" stroke-width="2" opacity="0.85"/>';

          /* Full inward Hohmann transfer ellipse (Mars Day 0 at 9 o'clock -> CCW downward -> Earth Day 259 at 3 o'clock) */
          let dFull = '', dDone = '';
          for (let k = 0; k <= 72; k++) {
            const kd = (k / 72) * DAYS;
            const p = keplerArgo(kd);
            const [x, y] = pt(p.rAU * PX, p.th);
            dFull += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
            if (kd <= days + 0.01) dDone += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
          }
          g += '<path d="' + dFull + '" fill="none" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="7 5" opacity="0.72"/>';
          if (dDone && days > 0) {
            g += '<path d="' + dDone + '" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-linecap="round"/>';
          }

          /* Subtle departure marker on Mars Day 0 (9 o'clock) & arrival marker on Earth Day 259 (3 o'clock) */
          const [depX, depY] = pt(rM, TH0);
          const [arrX, arrY] = pt(rE, 0);
          g += '<circle cx="' + depX.toFixed(1) + '" cy="' + depY.toFixed(1) + '" r="4" fill="#ffb08a" opacity="0.65"/>';
          g += '<circle cx="' + arrX.toFixed(1) + '" cy="' + arrY.toFixed(1) + '" r="5" fill="none" stroke="#7bffbe" stroke-width="1.8" stroke-dasharray="3 2" opacity="0.75"/>';

          /* Direction arrow at bottom of transfer arc showing prograde Mars -> Earth motion */
          const midP = keplerArgo(DAYS * 0.52);
          const [mx, my] = pt(midP.rAU * PX, midP.th);
          g += '<polygon points="' + (mx + 9).toFixed(1) + ',' + my.toFixed(1) + ' ' + (mx - 5).toFixed(1) + ',' + (my - 6).toFixed(1) + ' ' + (mx - 5).toFixed(1) + ',' + (my + 6).toFixed(1) + '" fill="#ffd166"/>';

          /* Live Mars position (moving prograde CCW from TH0) */
          const thM = TH0 + wM * days;
          const [marsX, marsY] = pt(rM, thM);
          const [mLx, mLy] = pt(rM + 26, thM);
          g += '<circle cx="' + marsX.toFixed(1) + '" cy="' + marsY.toFixed(1) + '" r="11" fill="#d9663a" stroke="#ffb08a" stroke-width="2"/>';
          g += T(mLx, mLy + 5, 'MARS', { a: 'middle', s: 16, w: 900, c: '#ffb08a' });

          /* Live Earth position (moving prograde CCW from TH_E0 -> arrives at 3 o'clock on Day 259!) */
          const thE = TH_E0 + wE * days;
          const [earthX, earthY] = pt(rE, thE);
          const [eLx, eLy] = pt(rE - 26, thE);
          g += '<circle cx="' + earthX.toFixed(1) + '" cy="' + earthY.toFixed(1) + '" r="12" fill="#3d8be0" stroke="#bfe3ff" stroke-width="2"/>';
          g += T(eLx, eLy + 5, 'EARTH', { a: 'middle', s: 15, w: 900, c: '#bfe3ff' });

          /* Live ARGO spacecraft position */
          const argo = keplerArgo(days);
          const [sx, sy] = pt(argo.rAU * PX, argo.th);
          g += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="8" fill="#ffd166" stroke="#ffffff" stroke-width="2.5"/>';
          g += T(sx, sy + (sy > cy ? 26 : -16), 'ARGO', { a: 'middle', s: 16, w: 900, c: '#ffe09c' });

          /* Telemetry boxes on the right */
          g += '<rect x="448" y="76" width="182" height="150" rx="12" fill="#061224" stroke="#2c537a" stroke-width="2"/>';
          g += T(539, 112, 'DAYS OF TRANSIT', { a: 'middle', s: 16, c: '#cfe6ff' }) + T(539, 156, days + ' OF ' + DAYS, { a: 'middle', s: 24, w: 900, c: '#ffe09c' });
          g += T(539, 200, f >= 1 ? '✓ EARTH RENDEZVOUS' : (teiTimer ? 'INWARD HOHMANN' : 'MARS → EARTH'), { a: 'middle', s: 15, w: 900, c: f >= 1 ? '#7bffbe' : '#e6f2ff' });
          if (f >= 1) {
            g += '<rect x="448" y="252" width="182" height="118" rx="12" fill="#0f3b2a" stroke="#48e09b" stroke-width="2"/>' +
              T(539, 290, 'SOLS TO HOME', { a: 'middle', s: 16, c: '#cfe6ff' }) +
              T(539, 338, String(DAYS), { a: 'middle', s: 30, w: 900, c: '#7bffbe' });
          }
          g += T(232, 524, 'CCW PROGRADE · MARS → EARTH HOHMANN', { a: 'middle', s: 15, c: '#cfe6ff' });
          g += '</svg>';
          return g;
        }

        function startAutoTransit() {
          stopTei();
          st.s6v = 'sim';
          if (st.transit >= 100) st.transit = 0;
          saveSt(st);
          sfx('roar', { vol: 0.45 });
          draw();
          teiTimer = setInterval(() => {
            if (!document.querySelector('#b16tr')) { stopTei(); return; }
            st.transit = Math.min(100, st.transit + 2);
            saveSt(st);
            const days = Math.round(DAYS * (st.transit / 100));
            const wrap = $('.b16-svgwrap');
            if (wrap) { wrap.innerHTML = transitSvg(st.transit); fitAll(wrap); }
            const sl = $('#b16tr'); if (sl) sl.value = String(st.transit);
            const hd = $('#b16s6day'); if (hd) hd.textContent = 'DAY ' + days + ' OF ' + DAYS;
            const lb = $('#b16s6lbl'); if (lb) lb.textContent = 'DAY ' + days;
            if (st.transit >= 100) {
              stopTei();
              sfx('ok', { vol: 0.45 });
              draw();
            }
          }, 85);
        }

        function draw() {
          const days = Math.round(DAYS * (st.transit / 100));
          const s6v = st.s6v || 'sim';
          const s6Left = s6v === 'art'
            ? artHTML('departure', S.badgeTop, S.badgeSub)
            : '<div class="b16-svgwrap">' + transitSvg(st.transit) + '</div>';
          const btnLbl = teiTimer ? '■ PAUSE TRANSIT' : (st.transit >= 100 ? '↺ REPLAY TRANS-EARTH INSERTION BURN' : 'TRANS-EARTH INSERTION BURN');
          F.body.innerHTML = '<div class="b8-grid wide b16-toy"><div class="b8-col">' + s6Left +
            '<div class="b16-arttabs" role="tablist" aria-label="Transit views">' +
            '<button type="button" class="b16-atab' + (s6v === 'sim' ? ' on' : '') + '" data-s6v="sim">TRANSIT MAP</button>' +
            '<button type="button" class="b16-atab' + (s6v === 'art' ? ' on' : '') + '" data-s6v="art">MARS DEPARTURE</button>' +
            '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s6r">' +
            '<div class="b8-box"><div class="b8-hd"><span>MARS TO EARTH TRANSIT</span><span id="b16s6day">DAY ' + days + ' OF ' + DAYS + '</span></div>' +
            '<div class="b8-row" style="margin-bottom:6px"><button type="button" class="b8-btn pri" id="b16tei">' + btnLbl + '</button></div>' +
            '<div class="b16-ctl"><label class="b16-sl" for="b16tr"><span>DAYS OVERRIDE · MANUAL SCRUB</span><b id="b16s6lbl">DAY ' + days + '</b></label><input type="range" id="b16tr" min="0" max="100" step="1" value="' + st.transit + '" aria-label="Transit time"></div></div>' +
            '<div class="b8-sfx">' + E(S.sfxCue) + '</div>' + S.lines.map(lineHTML).join('') +
            '</div></div></div>';
          $$('[data-s6v]').forEach(b => { b.onclick = () => { stopTei(); st.s6v = b.dataset.s6v; saveSt(st); sfx('tap', { vol: 0.4 }); draw(); }; });
          $('#b16tei').onclick = () => { if (teiTimer) { stopTei(); draw(); } else { startAutoTransit(); } };
          $('#b16tr').oninput = e => { stopTei(); st.transit = +e.target.value; st.s6v = 'sim'; saveSt(st); draw(); };
          setNext(st.transit >= 100 || isDemo(), st.transit >= 100 ? 'Arrived at Earth — slow down.' : 'Fire TRANS-EARTH INSERTION BURN (or drag the days slider) to complete the transit.');
          bindScroll($('#b16s6r')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { stopTei(); st.transit = 100; st.s6v = 'sim'; saveSt(st); draw(); };
        draw();
        sfx('roar', { vol: 0.35 });
        return;
      }

      /* ===== STEP 7: EARTH ARRIVAL FLIGHT CONTROL + TOY 16C ===== */
      if (n === 7) {
        const S = D.stage7;
        if (!st.earth) st.earth = { method: null, burn: 2500, dip: 110, flown: false, raised: false, logged: null, triedEngine: false, triedAero: false };
        const e = st.earth;
        if (st.s7cone == null) st.s7cone = !!e.logged;
        function draw() {
          const R = earthResult(e);
          const k14 = planKey('b14');
          const coneSepDone = !!st.s7cone;
          const s7v = !coneSepDone ? 'coneSep' : (st.s7v || 'sim');
          const s7Left = s7v === 'coneSep'
            ? artHTML('coneSep', 'CREW CONE SEPARATION', 'EARTH APPROACH')
            : (s7v === 'aero' ? artHTML('aero', 'AEROBRAKING', 'UPPER ATMOSPHERE') : '<div class="b16-svgwrap">' + earthSvg(e) + '</div>');

          let cmdBar = '';
          if (!coneSepDone) {
            cmdBar = '<div class="b16-cmdbar"><b>EARTH APPROACH · CREW CONE ARMED</b><button type="button" class="b8-btn pri" id="b16sepcone">COMMAND: SEPARATE CREW CONE</button></div>';
          } else if (e.logged === 'aero' && s7v !== 'aero') {
            cmdBar = '<div class="b16-cmdbar fired"><b>✓ CAPTURED AT EARTH · AEROBRAKE READY</b><button type="button" class="b8-btn pri" id="b16viewaero">COMMAND: VIEW AEROBRAKING</button></div>';
          } else if (s7v === 'aero') {
            cmdBar = '<div class="b16-cmdbar fired"><b>✓ AEROBRAKING PASS COMPLETE · LEO CAPTURE</b><button type="button" class="b8-btn" id="b16viewsim">↺ TRAJECTORY MAP</button></div>';
          } else {
            cmdBar = '<div class="b16-cmdbar fired"><b>✓ CONE SEPARATED · FLY ARRIVAL TRAJECTORY</b><button type="button" class="b8-btn" id="b16viewcone">↺ CONE SEP</button></div>';
          }

          F.body.innerHTML = '<div class="b8-grid wide b16-toy"><div class="b8-col">' + s7Left + cmdBar + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s7r">' + S.lines.map(lineHTML).join('') +
            '<div class="b16-fact" id="b16reserve">PROPELLANT RESERVE FROM BUILD 14' + (k14 ? ' (CLIMB ' + E(k14) + ')' : '') + ': ' + f0(reserveKg()) + ' KG</div>' +
            '<div class="b8-box"><div class="b8-hd"><span>TOY 16C · ARRIVING AT EARTH</span><span>ARRIVAL METHOD</span></div>' +
            '<div class="b8-row b16-row"><button type="button" class="b8-btn' + (e.method === 'engine' ? ' sel' : '') + '" data-method="engine">ENGINE BRAKING</button><button type="button" class="b8-btn' + (e.method === 'aero' ? ' sel' : '') + '" data-method="aero">AEROBRAKING</button></div>' +
            (e.method === 'engine' ? '<div class="b16-ctl"><label class="b16-sl" for="b16burn"><span>ENGINE BURN (SPEED REMOVED)</span><b>' + f0(e.burn) + ' m/s</b></label><input type="range" id="b16burn" min="0" max="4000" step="50" value="' + e.burn + '" aria-label="Engine burn"></div>' : '') +
            (e.method === 'aero' ? '<div class="b16-ctl"><label class="b16-sl" for="b16dip"><span>DIP DEPTH (75 TO 120 KM)</span><b>' + e.dip + ' km</b></label><input type="range" id="b16dip" min="75" max="120" step="1" value="' + e.dip + '" aria-label="Dip depth"></div>' : '') +
            (e.method ? '<div class="b8-row b16-row"><button type="button" class="b8-btn pri" id="b16fly">COMMAND: FLY THE ARRIVAL</button>' +
              (e.method === 'aero' && e.flown && R.kind === 'captured' && !e.raised ? '<button type="button" class="b8-btn" id="b16raiseleo">SMALL BURN: RAISE THE LOW POINT</button>' : '') + '</div>' : '') +
            (e.logged ? '<div class="b16-fact" id="b16logged">LOGGED · ' + E(e.logged === 'engine' ? S.logEngine : S.logAero) + '</div>' + (e.logged === 'engine' && earthResult(e).left < 800 ? '<p class="b8-sub">' + E(S.short) + '</p>' : '') : '') +
            '</div><p class="b8-sub b16-toyplay">' + E(S.toyPlay) + '</p></div></div></div>';

          if ($('#b16sepcone')) $('#b16sepcone').onclick = () => { st.s7cone = true; st.s7v = 'sim'; saveSt(st); sfx('clang', { vol: 0.48 }); draw(); };
          if ($('#b16viewaero')) $('#b16viewaero').onclick = () => { st.s7v = 'aero'; saveSt(st); sfx('roar', { vol: 0.42 }); draw(); };
          if ($('#b16viewsim')) $('#b16viewsim').onclick = () => { st.s7v = 'sim'; saveSt(st); sfx('tap', { vol: 0.35 }); draw(); };
          if ($('#b16viewcone')) $('#b16viewcone').onclick = () => { st.s7v = 'coneSep'; saveSt(st); sfx('tap', { vol: 0.35 }); draw(); };
          $$('[data-method]').forEach(b => { b.onclick = () => { st.s7cone = true; e.method = b.dataset.method; e.flown = false; e.raised = false; st.s7v = 'sim'; saveSt(st); sfx('tap'); draw(); }; });
          if ($('#b16burn')) $('#b16burn').oninput = ev => { e.burn = +ev.target.value; e.flown = false; saveSt(st); draw(); };
          if ($('#b16dip')) $('#b16dip').oninput = ev => { e.dip = +ev.target.value; e.flown = false; e.raised = false; saveSt(st); draw(); };
          if ($('#b16fly')) $('#b16fly').onclick = () => {
            st.s7cone = true;
            e.flown = true;
            if (e.method === 'engine') e.triedEngine = true;
            if (e.method === 'aero') e.triedAero = true;
            const res = earthResult(e);
            if (res.kind === 'captured') {
              e.logged = e.method;
              sfx('ok', { vol: 0.45 });
            } else {
              sfx(res.kind === 'heat' ? 'alarm' : 'beep', { vol: 0.45 });
            }
            saveSt(st); draw();
          };
          if ($('#b16raiseleo')) $('#b16raiseleo').onclick = () => { e.raised = true; st.s7v = 'aero'; saveSt(st); sfx('roar', { vol: 0.45 }); draw(); };
          const ok = !!(coneSepDone && e.logged);
          setNext(ok || isDemo(), ok ? 'Captured in Earth orbit — rendezvous with the ferry.' : (!coneSepDone ? 'Press COMMAND: SEPARATE CREW CONE to begin Earth arrival.' : 'Fly Toy 16C to capture in Earth orbit.'));
          bindScroll($('#b16s7r')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { st.s7cone = true; st.s7v = 'aero'; st.earth = { method: 'aero', burn: 2500, dip: 95, flown: true, raised: true, logged: 'aero', triedEngine: true, triedAero: true }; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 8: LEO FLIGHT CONTROL + TOY 16D ===== */
      if (n === 8) {
        const S = D.stage8;
        if (!st.rdvE) st.rdvE = rdvInit('earth');
        let r = st.rdvE;
        if (st.s8init == null) st.s8init = !!r.docked;
        function draw() {
          r = st.rdvE;
          const P = RDV.earth;
          const tMax = 10 * rdvState(r).T0 / 60;
          const started = !!st.s8init;
          const s8v = !started ? 'starship' : (st.s8v || (r.docked ? 'dockStar' : 'sim'));
          const s8Left = s8v === 'starship'
            ? artHTML('starship', S.badgeTop, S.badgeSub)
            : (s8v === 'dockStar' && r.docked ? artHTML('dockStar', 'DOCKED WITH THE FERRY', 'LOW EARTH ORBIT') : '<div class="b16-svgwrap" id="b16rdv">' + rdvSvg(r) + '</div>');

          let cmdBar = '';
          if (!started) {
            cmdBar = '<div class="b16-cmdbar"><b>LOW EARTH ORBIT · ASTRA X ON RADAR</b><button type="button" class="b8-btn pri" id="b16s8go">COMMAND: INITIATE LEO RENDEZVOUS</button></div>';
          } else if (r.docked && s8v === 'dockStar') {
            cmdBar = '<div class="b16-cmdbar fired"><b>✓ HARD DOCK CONFIRMED · ASTRA X FERRY</b><button type="button" class="b8-btn" id="b16s8map">↺ ORBIT MAP</button></div>';
          } else if (r.docked) {
            cmdBar = '<div class="b16-cmdbar fired"><b>✓ HARD DOCK CONFIRMED · ASTRA X FERRY</b><button type="button" class="b8-btn pri" id="b16s8dockv">VIEW DOCKED FERRY</button></div>';
          } else {
            cmdBar = '<div class="b16-cmdbar fired"><b>✓ RENDEZVOUS ACTIVE · CLOSE GAP &amp; DOCK</b><button type="button" class="b8-btn" id="b16s8ship">↺ ASTRA X</button></div>';
          }

          F.body.innerHTML = '<div class="b8-grid wide b16-toy"><div class="b8-col">' + s8Left + cmdBar + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s8r">' +
            '<div class="b8-box"><div class="b8-hd"><span>TOY 16D · SECOND RENDEZVOUS</span><span>EARTH ORBIT</span></div>' +
            '<div class="b16-ctl"><label class="b16-sl" for="b16h"><span>ORBIT HEIGHT (' + P.hMin + ' TO ' + P.hMax + ' KM)</span><b>' + r.h + ' km</b></label><input type="range" id="b16h" min="' + P.hMin + '" max="' + P.hMax + '" step="10" value="' + r.h + '" aria-label="Orbit height"></div>' +
            '<div class="b8-row b16-row"><button type="button" class="b8-btn" id="b16lower">BURN: LOWER THE ORBIT</button><button type="button" class="b8-btn" id="b16raise">BURN: RAISE THE ORBIT</button><button type="button" class="b8-btn" id="b16rreset">RESET</button></div>' +
            '<div class="b16-ctl"><label class="b16-sl" for="b16t"><span>TIME (MIN)</span><b>' + f0(r.t / 60) + ' min</b></label><input type="range" id="b16t" min="0" max="' + Math.ceil(tMax) + '" step="1" value="' + f0(r.t / 60) + '" aria-label="Time in minutes"></div>' +
            '<div class="b8-row b16-row"><button type="button" class="b8-btn pri" id="b16dock"' + (r.docked ? ' disabled' : '') + '>COMMAND: DOCK WITH ASTRA X</button></div>' +
            (r.msg ? '<p class="b8-sub" id="b16rmsg">' + E(r.msg) + '</p>' : '') +
            (r.docked ? '<div class="b8-sfx">' + E(S.sfxCue) + '</div>' : '') +
            '</div>' + S.lines.map(lineHTML).join('') +
            '<p class="b8-sub b16-toyplay">' + E(S.toyPlay) + '</p></div></div></div>';

          if ($('#b16s8go')) $('#b16s8go').onclick = () => { st.s8init = true; st.s8v = 'sim'; saveSt(st); sfx('beep', { vol: 0.4 }); draw(); };
          if ($('#b16s8map')) $('#b16s8map').onclick = () => { st.s8v = 'sim'; saveSt(st); sfx('tap', { vol: 0.35 }); draw(); };
          if ($('#b16s8dockv')) $('#b16s8dockv').onclick = () => { st.s8v = 'dockStar'; saveSt(st); sfx('tap', { vol: 0.35 }); draw(); };
          if ($('#b16s8ship')) $('#b16s8ship').onclick = () => { st.s8v = 'starship'; saveSt(st); sfx('tap', { vol: 0.35 }); draw(); };
          $('#b16h').oninput = ev => { st.s8init = true; st.s8v = 'sim'; r.h = +ev.target.value; saveSt(st); draw(); };
          $('#b16t').oninput = ev => { st.s8init = true; st.s8v = 'sim'; r.t = +ev.target.value * 60; saveSt(st); draw(); };
          $('#b16lower').onclick = () => { st.s8init = true; st.s8v = 'sim'; r.msg = rdvBurn(r, 'lower'); saveSt(st); sfx(r.msg ? 'beep' : 'hiss', { vol: 0.4 }); draw(); };
          $('#b16raise').onclick = () => { st.s8init = true; st.s8v = 'sim'; r.msg = rdvBurn(r, 'raise'); saveSt(st); sfx(r.msg ? 'beep' : 'hiss', { vol: 0.4 }); draw(); };
          $('#b16rreset').onclick = () => { st.rdvE = rdvInit('earth'); st.s8v = 'sim'; saveSt(st); draw(); };
          $('#b16dock').onclick = () => {
            st.s8init = true;
            const ok = rdvCheckDock(r);
            if (!ok) {
              const s = rdvState(r);
              r.msg = r.mode !== 'same' ? 'Match the ferry’s orbit first: raise back to ' + P.alt + ' km at the high point.' : 'Get within ' + DOCK_KM + ' km of the ferry first. Gap now ' + f0(s.gapKm) + ' km.';
              sfx('beep');
            } else {
              r.msg = '';
              st.s8v = 'dockStar';
              sfx('clang', { vol: 0.5 });
            }
            saveSt(st); draw();
          };
          setNext(r.docked || isDemo(), r.docked ? 'Docked with the ferry — the welcome.' : (!started ? 'Press COMMAND: INITIATE LEO RENDEZVOUS to begin.' : 'Close the gap, match the ferry’s orbit, and press COMMAND: DOCK WITH ASTRA X.'));
          bindScroll($('#b16s8r')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { st.s8init = true; st.s8v = 'dockStar'; st.rdvE = {"key": "earth", "h": 350, "mode": "same", "alt": 400, "t0": 27570.88652422787, "th0": -6.283185307179592, "t": 27570.88652422787, "prop": 642.1995379768966, "burns": 2, "docked": true, "triedLower": true, "triedRaise": true, "msg": "", "thT0": 0.17453292519943295, "tT0": 0}; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 9: WELCOME + PODS + RE-ENTRY FINALE (GUIDED SEQUENCE) ===== */
      if (n === 9) {
        const S = D.stage9;
        const BEATS = [
          { key: 'dockStar', top: S.badgeTop, sub: S.badgeSub, sfx: S.sfxCue, nextLbl: 'CONTINUE: WAKE THE PODS ▸', snd: 'hiss' },
          { key: 'pods', top: S.wakeBadgeTop, sub: S.wakeBadgeSub, sfx: S.wakeSfx, nextLbl: 'NEXT: RE-ENTRY INTERFACE ▸', snd: 'roar' },
          { key: 'starshipReentry', top: 'ASTRA X · RE-ENTRY INTERFACE', sub: 'PEAK HEATING · BELLY-FIRST', sfx: '[Re-entry Plasma Roar]', nextLbl: 'NEXT: INSIDE THE CABIN ▸', snd: 'roar' },
          { key: 'starshipInt', top: 'ASTRA X CABIN', sub: 'PEAK HEATING · RE-ENTRY', sfx: '[Cabin Hum · Plasma Glow]', nextLbl: 'NEXT: PAN OUT TO SEAT 3 ▸', snd: 'chime' },
          { key: 'starshipKay', top: 'ASTRA X CABIN · SEAT 3', sub: 'CREW MORALE', sfx: '[Seatbelt Click · Dry Smirk]', nextLbl: '↺ REPLAY SEQUENCE', snd: 'tap' }
        ];
        if (st.s9step == null) st.s9step = st.woke ? 1 : 0;
        if (st.s9max == null) st.s9max = st.s9step;
        function drawS9() {
          const idx = Math.max(0, Math.min(BEATS.length - 1, st.s9step | 0));
          st.s9max = Math.max(st.s9max | 0, idx);
          const doneSeq = st.s9max >= BEATS.length - 1;
          if (doneSeq) st.woke = true;
          const B = BEATS[idx];
          const fin = S.finale || [];
          let linesHtml = '';
          if (idx === 0) linesHtml = S.lines.map(lineHTML).join('');
          else if (idx === 1) linesHtml = S.wake.map(lineHTML).join('');
          else if (idx === 2) linesHtml = '<div class="b16-fact">Re-entry interface at 120 km — ASTRA X pitches belly-first into Earth’s upper atmosphere, turning orbital speed into a glowing plasma bow shock.</div>' +
            '<div class="b8-line kay"><div class="b8-who"><span>KAY</span></div><p class="b8-txt">Entry interface confirmed. Heat shield nominal. Peak heating in thirty seconds — enjoy the view.</p></div>';
          else if (idx === 3) linesHtml = (fin[0] ? lineHTML(fin[0]) : '');
          else linesHtml = fin.slice(1).map(lineHTML).join('');

          const dots = BEATS.map((b, i) => '<button type="button" class="b16-dot' + (i === idx ? ' on' : (i <= st.s9max ? ' done' : '')) + '" data-s9i="' + i + '"' + (i > st.s9max && !isDemo() ? ' disabled' : '') + ' title="' + E(b.top) + '">' + (i + 1) + '</button>').join('');
          const seqBar = '<div class="b16-seqbar"><div class="b16-dots" aria-label="Re-entry sequence progress">' + dots + '</div>' +
            '<button type="button" class="b8-btn pri" id="b16s9next">' + E(B.nextLbl) + '</button></div>';

          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(B.key, B.top, B.sub) + seqBar + '<div class="b8-sfx">' + E(B.sfx) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s9r">' + linesHtml + '</div></div></div>';

          $('#b16s9next').onclick = () => {
            const nxt = idx < BEATS.length - 1 ? idx + 1 : 0;
            st.s9step = nxt;
            st.s9max = Math.max(st.s9max | 0, nxt);
            if (st.s9max >= BEATS.length - 1) st.woke = true;
            saveSt(st);
            sfx(B.snd || 'tap', { vol: 0.42 });
            drawS9();
          };
          $$('[data-s9i]').forEach(b => {
            b.onclick = () => {
              st.s9step = +b.dataset.s9i;
              saveSt(st);
              sfx('tap', { vol: 0.35 });
              drawS9();
            };
          });
          setNext(doneSeq || isDemo(), doneSeq ? 'Welcome home — the replay and final score.' : 'Step through the re-entry sequence (' + (idx + 1) + ' of ' + BEATS.length + ').');
          bindScroll($('#b16s9r')); wireSpeech(F.body); leftScroll(F.body);
        }
        hook.A.plug = () => { st.s9step = BEATS.length - 1; st.s9max = BEATS.length - 1; st.woke = true; saveSt(st); drawS9(); };
        drawS9();
        sfx('chime', { vol: 0.4 });
        return;
      }

      /* ===== STEP 10: LAUNCH REPLAY + FINAL SCORE ===== */
      if (n === 10) {
        const S = D.stage10;
        const rows = replayRows();
        if (st.replay == null) st.replay = 0;
        function draw() {
          const b = GH.state();
          const risks = GH.risks ? GH.risks() : [];
          const notes = lsGet('gh.notes') || {};
          const gotits = Object.keys(notes).filter(k => /gotit/.test(k)).length;
          const shown = rows.slice(0, st.replay);
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b16s10l">' +
            '<div class="b8-box"><div class="b8-hd"><span>' + E(S.title) + '</span><span>' + st.replay + ' OF ' + rows.length + '</span></div>' +
            '<div class="b16-replay" id="b16replay">' + shown.map(r => '<div class="b16-rrow"><b>' + E(r.label) + '</b><span>' + E(r.txt) + '</span></div>').join('') + '</div>' +
            '<div class="b8-row b16-row"><button type="button" class="b8-btn pri" id="b16repnext"' + (st.replay >= rows.length ? ' disabled' : '') + '>NEXT CHOICE ▸</button><button type="button" class="b8-btn" id="b16repall">SHOW ALL</button></div></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s10r">' +
            (st.replay >= rows.length ? '<div class="b8-box" id="b16score"><div class="b8-hd"><span>' + E(S.scoreTitle) + '</span><span>NOSTOS</span></div>' +
              '<div class="b16-score"><div><small>TOTAL SOLS</small><b>' + f0(b.time) + '</b></div><div><small>PARTS LEFT</small><b>' + f0(b.mat) + ' of 20</b></div>' +
              '<div><small>RISK LOG SUMMARY</small><b>' + risks.length + ' CARDS · ' + risks.filter(x => /OPEN|WORSE/.test(String(x.state || x.status || '').toUpperCase())).length + ' OPEN</b></div>' +
              '<div><small>GOT IT NOTES ARCHIVE</small><b>' + gotits + ' FILED</b></div></div></div>'
              : '<div class="b8-box"><div class="b8-hd"><span>' + E(S.scoreTitle) + '</span><span>AFTER THE REPLAY</span></div><p class="b8-sub">The final score appears when the replay is complete.</p></div>') +
            '<p class="b8-sub b16-toyplay">' + E(S.toyPlay) + '</p></div></div></div>';
          $('#b16repnext').onclick = () => { st.replay = Math.min(rows.length, st.replay + 1); saveSt(st); sfx('tap'); draw(); };
          $('#b16repall').onclick = () => { st.replay = rows.length; saveSt(st); sfx('tap'); draw(); };
          setNext(st.replay >= rows.length, st.replay >= rows.length ? 'Replay and score seen — Got It notes.' : 'Step through the replay of Avi’s choices.');
          bindScroll($('#b16s10l')); bindScroll($('#b16s10r'));
        }
        hook.A.plug = () => { st.replay = rows.length; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 11: GOT IT + MORE ===== */
      if (n === 11) {
        const S = D.stage11;
        let showMore = false;
        const card = (q, picked, prefix) => '<div class="b8-qlist" data-q="' + E(prefix) + '">' + q.opts.map((o, idx) =>
          '<button type="button" class="b8-qopt ' + (picked ? 'revealed ' + (o.right ? 'right' : (o.id === picked ? 'wrong' : '')) : '') + '" data-oid="' + E(o.id) + '" data-idx="' + idx + '">' + U(o.text) +
          (picked ? '<div class="b8-qwhy"><span class="b8-qtag">' + E(o.tag) + '</span>' + U(o.why) + '</div>' : '') + '</button>').join('') + '</div>';
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b16s11l">' +
            '<div class="b8-line kay b16-line"><div class="b16-who"><span>GOT IT · BUILD 16</span>' + sayBtn(S.introVoice) + '</div><p class="b8-txt">' + E(S.gotIt.prompt) + '</p></div>' +
            card(S.gotIt, st.gotIt, 'gotit') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b16mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (2 CONCEPTS)') + '</button></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b16s11r">' + (showMore ? S.moreNotes.map(mn => '<div class="b8-box"><div class="b8-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div><p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' + card(mn, st.mn[mn.id] || null, mn.id) + '</div>').join('')
              : '<div class="b8-box"><div class="b8-hd"><span>OPTIONAL DEEP-DIVE</span><span>2 EXTRA CONCEPTS</span></div><p class="b8-sub">Click <b>MORE FOR MY NOTES</b> for rendezvous, and aerobraking vs engine braking. Not required to finish Build 16. Every choice shows its explanation.</p></div>') + '</div></div></div>';
          $$('[data-q="gotit"] .b8-qopt').forEach(b => { b.onclick = () => { st.gotIt = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; });
          S.moreNotes.forEach(mn => { $$('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => { b.onclick = () => { st.mn[mn.id] = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; }); });
          $('#b16mnbtn').onclick = () => { showMore = !showMore; sfx('tap', { vol: 0.5 }); draw(); };
          if (st.gotIt === 'right') { setNext(true, 'Got It filed — the closing.'); if (GH.fileNotes) GH.fileNotes(['b16_gotit'], true); }
          else setNext(false, st.gotIt ? 'Read all four explanations, then tap the Right Principle.' : 'Pick the Right Principle for your Got It notes.');
          wireSpeech(F.body); fitAll(F.body); bindScroll($('#b16s11l')); bindScroll($('#b16s11r'));
        }
        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 12: CODE LAW #30 + CLOSING ===== */
      if (n === 12) {
        const S = D.stage12;
        st.done = true; saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(16);
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('blue', S.badgeTop, S.badgeSub) + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b16s12r"><div class="b16-closing" id="b16closing">' + E(S.closing) + '</div>' +
          '<div class="b8-box"><div class="b8-hd"><span>DECRYPTED IN THE CODE</span><span>CODE LAW #30</span></div><div class="b8-laws">' +
          S.laws.map(L => '<div class="b8-law"><div class="lmeta"><span class="lnum">' + E(L.num) + '</span><span class="lname">' + E(L.name) + '</span>' + L.eqs.map(q => '<span class="leq b16-leql">' + E(q) + '</span>').join('') + '</div></div>').join('') +
          '</div></div><div class="b16-fact" id="b16bonus">' + E(S.bonus) + '</div>' + (GH.eveningStreamHtml ? GH.eveningStreamHtml(16) : '') + '<p class="b8-sub b16-bridge">' + E(S.bridge) + '</p></div></div></div>';
        setNext(true, 'Build 16 complete! Return to Main Deck.');
        bindScroll($('#b16s12r')); wireSpeech(F.body); leftScroll(F.body);
        sfx('chime', { vol: 0.4 });
      }
    }
  });
})();
