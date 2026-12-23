/* GET HOME · Build 14: Climb to Orbit (Leg 5). Route #/b14/1 .. #/b14/9.
   Canon: Full Game Script Rev 2 (digest "BUILD 14 · Climb to Orbit"). Template: Build 13.
   Step 1 Earth comms restored, orbit slipped · 2 Newton's cannonball + J-O4 twelve axe heads · 3 gravity turn ·
   4 [DAD MEMORY] "Finish strong." + Yo's footrace · 5 first typed-code peak (closed-loop ascent guidance) + Musk Step 5 ·
   6 Kepler phasing, lower faster orbit (Gemini 4) · 7 trade-off A/B/C · 8 Got It + More notes · 9 wrap + Code Laws #27, #28. */
(function () {
  const D = window.GH_B14;
  if (!D || !window.GH) return;
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b14';
  const TOTAL = 9;
  const V = 'assets/audio/voice/';
  const fmt = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const f1 = x => fmt(x, 1), f2 = x => fmt(x, 2), f0 = x => fmt(x, 0);

  const DEF = () => ({
    cv: 1.0, cFired: false, cTried: {}, 
    tipH: 10, tipDeg: 20, gtFlown: false, gtTried: {},
    dadSeen: false, lane1: 'in', lane2: 'out', raced: false, laneTried: false,
    src: null, runs: [], lastRun: null, day: 'calm', okRun: false, failSeen: false,
    chase: 'lower', phChase: 250, phRan: false, phTried: {},
    plan: null, committed: false, gotIt: null, mn: {}, done: false, partsPaid: false
  });
  const loadSt = () => { try { const s = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); s.cTried = s.cTried || {}; s.gtTried = s.gtTried || {}; s.phTried = s.phTried || {}; s.mn = s.mn || {}; s.runs = s.runs || []; return s; } catch (e) { return DEF(); } };
  const saveSt = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio && GH.audio.sfx) GH.audio.sfx(n, o); };
  const voice = src => { if (src && GH.audio && GH.audio.voice) GH.audio.voice(V + src); };
  const sayBtn = v => v ? '<button type="button" class="b8-say b14-say" data-say="' + E(v) + '">▶ LISTEN</button>' : '';
  function wireSpeech(root) { root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => voice(b.dataset.say); }); }

  function bindScroll(el) {
    if (!el) return;
    const host = el.parentElement;
    let btn = el._b14more || (host && host.querySelector(':scope > .b14-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b14-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b14more = btn;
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
    const chk = () => { if (!L || !L.isConnected || L.classList.contains('b14-lscroll')) return;
      if (L.scrollHeight > L.clientHeight + 2) {
        L.classList.add('b14-lscroll');
        const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'b14-more b14-lmore'; mb.textContent = '\u25bc MORE';
        mb.onclick = () => L.scrollBy({ top: 180, behavior: 'smooth' });
        L.appendChild(mb);
        const upd = () => mb.classList.toggle('hide', L.scrollTop + L.clientHeight >= L.scrollHeight - 10);
        L.addEventListener('scroll', upd, { passive: true }); requestAnimationFrame(upd); setTimeout(upd, 200);
      } };
    chk(); requestAnimationFrame(chk); [120, 400, 1000].forEach(t => setTimeout(chk, t));
    if (L) L.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', chk); });
  }
  function lineHTML(l) {
    return '<div class="b8-line b14-line ' + E(l.cls || '') + '"><div class="b14-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + U(l.text) + '</p></div>';
  }
  const artHTML = (key, top, sub) => { const a = D.art[key]; return '<div class="b8-art b10-fit b14-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>'; };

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
  const fitAll = root => requestAnimationFrame(() => root.querySelectorAll('svg.b14-svg').forEach(fitSvgText));

  /* ===== ORBIT MATH (Mars) ===== */
  const RM = 3390, MU = 42828; /* km, km^3/s^2 */
  const vorb = r => Math.sqrt(MU / r);
  const period = a => 2 * Math.PI * Math.sqrt(a * a * a / MU);
  function apo(r, vr, vt) { const eps = (vr * vr + vt * vt) / 2 - MU / r; if (eps >= 0) return Infinity; const a = -MU / (2 * eps); const h = r * vt; const e = Math.sqrt(Math.max(0, 1 + 2 * eps * h * h / (MU * MU))); return a * (1 + e) - RM; }
  function peri(r, vr, vt) { const eps = (vr * vr + vt * vt) / 2 - MU / r; if (eps >= 0) return -Infinity; const a = -MU / (2 * eps); const h = r * vt; const e = Math.sqrt(Math.max(0, 1 + 2 * eps * h * h / (MU * MU))); return a * (1 - e) - RM; }

const RHO0 = 0.020, HS = 11.1, CD = 0.6, AREA = 12;
const G0 = 9.81;
function atm14(h) { return h > 150 ? 0 : RHO0 * Math.exp(-Math.max(h, 0) / HS); }
function apoS(r, vr, vt) { /* km, km/s */ const eps = (vr*vr + vt*vt) / 2 - MU / r; if (eps >= 0) return Infinity; const a = -MU / (2 * eps); const h = r * vt; const e = Math.sqrt(Math.max(0, 1 + 2 * eps * h * h / (MU * MU))); return a * (1 + e) - RM; }
function periS(r, vr, vt) { const eps = (vr*vr + vt*vt) / 2 - MU / r; const a = -MU / (2 * eps); const h = r * vt; const e = Math.sqrt(Math.max(0, 1 + 2 * eps * h * h / (MU * MU))); return a * (1 - e) - RM; }
function fly(P, env) {
  env = Object.assign({ wind: 0, thrustScale: 1, startPhase: 0 }, env || {});
  const M0 = P.m0, MF = P.mf, F = P.thrust * (env.thrustScale || 1), VE = P.ve;
  const dt = 0.05; let t = 0, h = 0.05, down = 0, theta = 0, vr = 0, vt = 0, m = M0, th = 0, g = 0;
  const path = []; let maxQ = 0, maxG = 0, apoMax = 0, cut = false, status = 'flying', phase = 'vertical';
  PT = {}; let ip = -1; let coastT = 0;
  const noCut = !P.code.some(c => c.op === 'cutoff');
  function exec(i, s, depth) {
    depth = (depth || 0) + 1; if (depth > 200) return;
    ip = i;
    const ins = P.code[i];
    if (!ins) { return; }
    if (ins.op === 'while') { s.loopTop = i; s.loopCond = ins; if (!cond(ins, s)) { let d = 1, j = i + 1; while (j < P.code.length && d > 0) { if (P.code[j].op === 'while') d++; if (P.code[j].op === 'end') d--; j++; } return exec(j, s, depth); } return exec(i + 1, s, depth); }
    if (ins.op === 'end') { return exec(s.loopTop != null ? s.loopTop : i + 1, s, depth); }
    if (ins.op === 'if') { if (cond(ins, s)) return exec(i + 1, s, depth); let j = i + 1; while (j < P.code.length && P.code[j].op !== 'else' && P.code[j].op !== 'endif') j++; return exec(j + 1, s, depth); }
    if (ins.op === 'else') { let j = i + 1; while (j < P.code.length && P.code[j].op !== 'endif') j++; return exec(j + 1, s, depth); }
    if (ins.op === 'endif') return exec(i + 1, s, depth);
    if (ins.op === 'vertical') { s.cmd = 0; return exec(i + 1, s, depth); }
    if (ins.op === 'steer') { s.cmd = pitchTarget(s.h, P.pitchEnd); return exec(i + 1, s, depth); }
    if (ins.op === 'pitch') { s.cmd = ins.arg; return exec(i + 1, s, depth); }
    if (ins.op === 'throttle') { s.thr = true; return exec(i + 1, s, depth); }
    if (ins.op === 'cutoff') { cut = true; return; }
    return exec(i + 1, s, depth);
  }
  let s = { cmd: 0, thr: false };
  for (let step = 0; step < 40000 && status === 'flying'; step++) {
    const r = RM + h; PT = { h, vt, vr, t, tKick: PT.tKick, kick: PT.kick };
    const speed = Math.hypot(vr, vt);
    const rho = atm14(h) * (env.rhoScale || 1);
    const q = 0.5 * rho * speed * speed * 1e6; // Pa (rho kg/m3, v m/s)
    const apoNow = apoS(r, vr, vt);
    s.h = h; s.t = t; s.apo = apoNow; s.q = q; s.cmd = null; s.thr = false; ip = -1;
    exec(0, s);
    let thr = 1;
    if (s.thr) { // throttle limits
      const aFull = F / m / 1000; // km/s2
      if (q > P.qLimit * 0.92) thr = Math.min(thr, 0.65);
      const gAcc = Math.hypot(F / m, 0) / G0; // thrust accel in g (Earth g units as used for crew loads)
      if (gAcc > 3.8) thr = Math.min(thr, 3.8 / gAcc);
    }
    const T = F * thr;
    if (cut) { status = 'cutoff'; break; }
    if (noCut && s.apo >= 300 && coastT === 0) coastT = t;
    if (coastT && t - coastT > 20) { status = 'nocut'; break; }
    // steering: rotate pitch toward cmd at limited rate
    const cmd = s.cmd == null ? th : s.cmd;
    const rate = 3; // deg/s
    th += Math.max(-rate * dt, Math.min(rate * dt, cmd - th));
    const thr_rad = th * Math.PI / 180;
    const aT = T / m / 1000;
    const drag = 0.5 * rho * speed * speed * CD * AREA / m; // km/s2
    const grav = MU / (r * r);
    let ar = aT * Math.cos(thr_rad) - grav + vt * vt / r;
    let at = aT * Math.sin(thr_rad);
    if (speed > 1e-6) { ar -= drag * vr / speed; at -= drag * vt / speed; }
    if (h <= 0.001 && ar < 0 && vr <= 0) { ar = 0; }
    const gLoad = Math.hypot(aT * 1000 - (speed > 1e-6 ? drag * 1000 : 0), 0) / G0 + grav * 1000 / G0 * 0; 
    const acc = Math.hypot(aT - (speed > 1e-6 ? drag * vr / speed : 0), aT * 0 + (speed > 1e-6 ? drag * vt / speed : 0)) * 1000 / G0;
    maxG = Math.max(maxG, acc); maxQ = Math.max(maxQ, q);
    vr += ar * dt; vt += at * dt; h += vr * dt; down += vt / r * RM * dt; theta += vt / r * dt;
    m -= T / (VE * 1000) * dt;
    t += dt;
    apoMax = Math.max(apoMax, apoNow);
    if (step % 10 === 0) path.push({ t, h, down, vr, vt, th, q, apo: apoNow, ip, m, thr });
    if (h < 0 && t > 2) { status = 'crashed'; break; }
    if (m <= MF) { status = 'fuel'; break; }
    if (t > 1500) { status = 'timeout'; break; }
  }
  const r = RM + h;
  return { theta, autoStop: cut && P.code[ip] && P.code[ip].op === 'while', status, t, h, vr, vt, apo: apoS(r, vr, vt), peri: periS(r, vr, vt), maxQ, maxG, path, m, fuelUsed: M0 - m, down };
}
function cond(ins, s) {
  const v = ins.lhs === 'apoapsis' ? s.apo : ins.lhs === 'altitude' ? s.h : ins.lhs === 'time' ? s.t : NaN;
  return ins.cmp === '<' ? v < ins.rhs : v > ins.rhs;
}
function pitchTarget(h, arg) { /* planned pitch schedule for steer(target_pitch) (assumption): vertical below 10 km,
  then pitch from vertical grows with altitude up to 90 deg (horizontal) at H90 */
  const H90 = 95, EX = 0.65; /* tuned: the reference code ends at apoapsis 300.2 km, periapsis about 86 km */
  const x = Math.max(0, Math.min(1, (h - 10) / (H90 - 10)));
  return 90 * Math.pow(x, EX) * (arg / 90);
}
let PT = {};

function parse(src) {
  const code = [], errs = []; const stack = [];
  const lines = String(src).split('\n');
  lines.forEach((raw, ln) => {
    let l = raw.replace(/#.*$/, '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!l) return;
    const ind = raw.match(/^\s*/)[0].replace(/\t/g, '  ').length;
    l = l.replace(/:$/, '');
    let m;
    if ((m = l.match(/^while (apoapsis|altitude) ?(<|≤|<=|>) ?([\d.]+)( km)?$/))) { code.push({ op: 'while', lhs: m[1], cmp: m[2] === '>' ? '>' : '<', rhs: +m[3], ln }); stack.push('while'); return; }
    if ((m = l.match(/^while (time|clock) ?(<|≤|<=) ?([\d.]+)( s)?$/))) { code.push({ op: 'while', lhs: 'time', cmp: '<', rhs: +m[3], ln }); stack.push('while'); return; }
    if (l === 'end' || l === 'end while') { if (stack.pop() !== 'while') errs.push('Line ' + (ln + 1) + ': END without WHILE'); code.push({ op: 'end', ln }); return; }
    if ((m = l.match(/^if (apoapsis|altitude) ?(<|≤|<=|>) ?([\d.]+)( km)?( then)?$/))) { code.push({ op: 'if', lhs: m[1], cmp: m[2] === '>' ? '>' : '<', rhs: +m[3], ln }); stack.push('if'); return; }
    if (l === 'else') { code.push({ op: 'else', ln }); return; }
    if (l === 'end if' || l === 'endif') { if (stack.pop() !== 'if') errs.push('Line ' + (ln + 1) + ': END IF without IF'); code.push({ op: 'endif', ln }); return; }
    if (/^hold[_ ]vertical(\(\))?$/.test(l)) { code.push({ op: 'vertical', ln }); return; }
    if (/^steer\(target_pitch\)$/.test(l)) { code.push({ op: 'steer', arg: 90, ln }); return; }
    if ((m = l.match(/^steer\(([\d.]+)\)$/))) { code.push({ op: 'pitch', arg: +m[1], ln }); return; }
    if (/^throttle(.*)$/.test(l) && /max.?q|4 ?g|throttle_limits|throttle\(\)/.test(l)) { code.push({ op: 'throttle', ln }); return; }
    if (/^(engine[_ ])?cut_?off(\(\))?$/.test(l)) { code.push({ op: 'cutoff', ln }); return; }
    errs.push('Line ' + (ln + 1) + ': I don’t understand “' + raw.trim() + '”');
  });
  if (stack.length) errs.push('Missing END for ' + stack[stack.length - 1].toUpperCase());
  return { code, errs };
}

  /* ===== TOY 14A · NEWTON'S CANNONBALL =====
     Cannon on a peak 100 km above Mars, fired sideways (assumption: the peak is above the air, so there is no drag).
     Two-body orbit from position r0 = RM + 100 and velocity v sideways. Below circular speed the ellipse dips lower on the far side;
     if its lowest point is under the surface, the ball hits the ground. At circular speed it circles. Above it, the ellipse rises higher.
     At escape speed (√2 · circular) it never comes back. */
  const CH = 100;
  function cannon(v) {
    const r0 = RM + CH, vc = vorb(r0), ve = vc * Math.SQRT2;
    const eps = v * v / 2 - MU / r0;
    const pts = []; let kind, land = null, lo = null, hi = null;
    if (v < 0.05) { kind = 'drop'; for (let i = 0; i <= 20; i++) pts.push([0, r0 - (r0 - RM) * (i / 20) * (i / 20)]); return { kind, pts, vc, ve, lo, hi }; }
    if (eps >= 0) {
      kind = 'escape';
      /* hyperbolic path: integrate */
      let x = r0, y = 0, vx = 0, vy = v, dt = 2;
      for (let i = 0; i < 4000; i++) { const r = Math.hypot(x, y); const g = -MU / (r * r * r); vx += g * x * dt; vy += g * y * dt; x += vx * dt; y += vy * dt; pts.push([x, y]); if (r > RM * 3.2) break; }
      return { kind, pts, vc, ve };
    }
    const a = -MU / (2 * eps), hh = r0 * v, e = Math.sqrt(Math.max(0, 1 + 2 * eps * hh * hh / (MU * MU)));
    hi = a * (1 + e); lo = a * (1 - e);
    kind = Math.abs(v - vc) < 0.03 ? 'circle' : (lo < RM ? 'hit' : (v < vc ? 'ellipse-low' : 'ellipse-high'));
    /* sample true anomaly from 0 (launch, apoapsis or periapsis) */
    const p = a * (1 - e * e);
    for (let i = 0; i <= 360; i++) {
      const th = i * Math.PI / 180;
      /* launch point is periapsis if v > vc (r0 = a(1-e)), apoapsis if v < vc */
      const nu = v >= vc ? th : th + Math.PI;
      const r = p / (1 + e * Math.cos(nu));
      const x = r * Math.cos(th), y = r * Math.sin(th);
      if (kind === 'hit' && r < RM && i > 0) { pts.push([x * RM / r, y * RM / r]); land = pts[pts.length - 1]; break; }
      pts.push([x, y]);
    }
    return { kind, pts, vc, ve, lo: lo - RM, hi: hi - RM, land };
  }
  function cannonSvg(st) {
    const c = cannon(st.cv);
    const cx = 320, cy = 236, S = 0.048; /* px per km */
    const X = x => cx + x * S, Y = y => cy - y * S;
    let s = '<svg viewBox="0 0 640 540" class="b14-svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Newton\'s cannon on a high peak on Mars, with the path of the ball at the chosen sideways speed">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="32" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">TOY 14A · NEWTON’S CANNONBALL</text>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (RM * S) + '" fill="#b5532f" stroke="#e08a5a" stroke-width="3"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + ((RM + 300) * S) + '" fill="none" stroke="#7bffbe" stroke-width="1.5" stroke-dasharray="5 6"/>';
    s += '<text x="' + (cx - 4) + '" y="' + (cy + (RM + 300) * S - 6) + '" text-anchor="middle" fill="#7bffbe" font-size="17" font-weight="800" font-family="monospace">300 KM ORBIT</text>';
    /* peak */
    const rp = (RM + CH) * S;
    s += '<polygon points="' + (cx - 12) + ',' + (cy - RM * S + 4) + ' ' + cx + ',' + (cy - rp) + ' ' + (cx + 12) + ',' + (cy - RM * S + 4) + '" fill="#8a3f24" stroke="#e08a5a" stroke-width="2"/>';
    s += '<rect x="' + (cx - 9) + '" y="' + (cy - rp - 7) + '" width="16" height="7" fill="#d7e6f5"/>';
    s += '<text x="' + (cx + 16) + '" y="' + (cy - rp - 12) + '" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">PEAK · 100 KM</text>';
    if (st.cFired) {
      const path = c.pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ');
      const col = c.kind === 'hit' || c.kind === 'drop' ? '#ffb45c' : c.kind === 'escape' ? '#ff7e75' : '#ffe09c';
      s += '<path d="' + path + '" fill="none" stroke="' + col + '" stroke-width="3"/>';
      if (c.land) s += '<circle cx="' + X(c.land[0]).toFixed(1) + '" cy="' + Y(c.land[1]).toFixed(1) + '" r="7" fill="#ff7e75"/>';
    }
    const msg = !st.cFired ? 'SET THE SIDEWAYS SPEED, THEN FIRE' :
      c.kind === 'drop' ? 'DROPS STRAIGHT DOWN · NO SIDEWAYS SPEED' :
      c.kind === 'hit' ? 'FALLS TO THE GROUND · LOWEST POINT BELOW THE SURFACE' :
      c.kind === 'circle' ? '✓ CIRCLES MARS AT ' + f2(c.vc) + ' KM/S · FALLING AND MISSING' :
      c.kind === 'escape' ? 'ESCAPE SPEED ' + f2(c.ve) + ' KM/S OR MORE · NEVER COMES BACK' :
      c.kind === 'ellipse-low' ? 'ELLIPSE · LOWEST POINT ' + f0(c.lo) + ' KM · STILL AN ORBIT' :
      'ELLIPSE · HIGHEST POINT ' + f0(c.hi) + ' KM · STILL AN ORBIT';
    s += '<rect x="30" y="470" width="580" height="56" rx="12" fill="#061224" stroke="' + (c.kind === 'circle' && st.cFired ? '#48e09b' : '#2c537a') + '" stroke-width="3"/>';
    s += '<text x="320" y="491" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">SPEED ' + f2(st.cv) + ' · CIRCULAR ' + f2(c.vc) + ' · ESCAPE ' + f2(c.ve) + ' KM/S</text>';
    s += '<text x="320" y="516" text-anchor="middle" fill="' + (st.cFired && c.kind === 'circle' ? '#7bffbe' : '#ffe09c') + '" font-size="17" font-weight="900" font-family="monospace">' + msg + '</text>';
    s += '</svg>';
    return s;
  }

  /* ===== TOY 14B · GRAVITY TURN =====
     Simplified climb (assumption): vertical until the tip-over height, then the pitch from vertical grows steadily to the tip angle
     over the next 20 km and holds it. Engine gives a fixed push; gravity and thin Mars air drag act. Flight ends at engine cutoff after
     a fixed burn, or on hitting the ground. Readouts: highest point, sideways speed at the end, apoapsis of the path. */
  function gravityTurn(tipH, tipDeg) {
    const M0 = 75000, F = 560000, VE = 3600, dt = 0.1, TB = 250; /* fixed 250 s burn (assumption) */
    let t = 0, h = 0.05, down = 0, vr = 0.001, vt = 0, m = M0, th = 0;
    const pts = []; let maxH = 0, crashed = false;
    for (let i = 0; t < TB; i++) {
      let cmd = 0;
      if (h > tipH) cmd = tipDeg * Math.min(1, (h - tipH) / 20);
      th += Math.max(-2 * dt, Math.min(2 * dt, cmd - th));
      const r = RM + h, sp = Math.hypot(vr, vt);
      const rho = h > 150 ? 0 : 0.02 * Math.exp(-h / 11.1);
      const drag = 0.5 * rho * sp * sp * 0.6 * 12 / m;
      const aT = F / m / 1000, rad = th * Math.PI / 180;
      let ar = aT * Math.cos(rad) - MU / (r * r) + vt * vt / r, at = aT * Math.sin(rad);
      if (sp > 1e-6) { ar -= drag * vr / sp; at -= drag * vt / sp; }
      vr += ar * dt; vt += at * dt; h += vr * dt; down += vt / r * RM * dt; m -= F / VE * dt; t += dt;
      maxH = Math.max(maxH, h);
      if (i % 10 === 0) pts.push([down, h, th]);
      if (h <= 0 && t > 5) { crashed = true; h = 0; pts.push([down, 0, th]); break; }
    }
    /* coast after the burn until the path hits the ground or starts climbing again past its low point */
    for (let i = 0; t < TB + 900 && !crashed; i++) {
      const r = RM + h, sp = Math.hypot(vr, vt);
      const rho = h > 150 ? 0 : 0.02 * Math.exp(-h / 11.1);
      const drag = 0.5 * rho * sp * sp * 0.6 * 12 / m;
      let ar = -MU / (r * r) + vt * vt / r, at = -vr * vt / r;
      if (sp > 1e-6) { ar -= drag * vr / sp; at -= drag * vt / sp; }
      vr += ar * dt; vt += at * dt; h += vr * dt; down += vt / r * RM * dt; t += dt;
      maxH = Math.max(maxH, h);
      if (i % 10 === 0) pts.push([down, h, th]);
      if (h <= 0) { crashed = true; pts.push([down, 0, th]); break; }
      if (vr > 0 && h > 120) break;
    }
    const r = RM + h;
    return { pts, crashed, maxH, vt, vr, apo: apo(r, vr, vt), peri: peri(r, vr, vt), h };
  }
  function gtSvg(st, res) {
    let s = '<svg viewBox="0 0 640 540" class="b14-svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Gravity turn: the climb path of the rocket, height against distance downrange">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="32" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">TOY 14B · GRAVITY TURN</text>';
    const X0 = 70, Y0 = 400, W = 540, H = 330;
    const maxD = Math.max(200, res ? Math.max(...res.pts.map(p => p[0])) * 1.1 : 200);
    const px = d => X0 + d / maxD * W, py = h => Y0 - Math.min(h, 330) / 330 * H;
    [0, 100, 200, 300].forEach(hh => { s += '<line x1="' + X0 + '" y1="' + py(hh) + '" x2="' + (X0 + W) + '" y2="' + py(hh) + '" stroke="#1d3f63" stroke-width="1.5"/><text x="' + (X0 - 8) + '" y="' + (py(hh) + 6) + '" text-anchor="end" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">' + hh + '</text>'; });
    s += '<text x="20" y="60" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">KM</text>';
    s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#e08a5a" stroke-width="3"/>';
    s += '<line x1="' + X0 + '" y1="' + py(300) + '" x2="' + (X0 + W) + '" y2="' + py(300) + '" stroke="#7bffbe" stroke-width="2" stroke-dasharray="6 5"/>';
    s += '<text x="' + (X0 + W - 4) + '" y="' + (py(300) - 8) + '" text-anchor="end" fill="#7bffbe" font-size="17" font-weight="900" font-family="monospace">TARGET ORBIT 300 KM</text>';
    s += '<polygon points="' + (X0 - 7) + ',' + Y0 + ' ' + X0 + ',' + (Y0 - 22) + ' ' + (X0 + 7) + ',' + Y0 + '" fill="#d7e6f5"/>';
    if (res) {
      const path = res.pts.map((p, i) => (i ? 'L' : 'M') + px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1)).join(' ');
      s += '<path d="' + path + '" fill="none" stroke="' + (res.crashed ? '#ff7e75' : '#ffe09c') + '" stroke-width="3.5"/>';
      const last = res.pts[res.pts.length - 1];
      s += '<g transform="translate(' + px(last[0]).toFixed(1) + ' ' + py(last[1]).toFixed(1) + ') rotate(' + last[2].toFixed(1) + ')"><polygon points="0,-16 7,8 -7,8" fill="#f4f8fc" stroke="#9ed8ff" stroke-width="2"/></g>';
    } else {
      s += '<text x="' + (X0 + W / 2) + '" y="220" text-anchor="middle" fill="#8fb0d6" font-size="19" font-weight="800" font-family="monospace">PRESS FLY THE CLIMB</text>';
    }
    s += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + 26) + '" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">DISTANCE DOWNRANGE (KM)</text>';
    s += '<rect x="30" y="440" width="580" height="86" rx="12" fill="#061224" stroke="#2c537a" stroke-width="3"/>';
    s += '<text x="320" y="466" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">TIP OVER AT ' + f0(st.tipH) + ' KM · TIP ANGLE ' + f0(st.tipDeg) + '° FROM VERTICAL</text>';
    const m2 = !res ? '' : res.crashed ? '✗ TIPPED TOO FAR TOO LOW · FELL BACK' : 'PEAK ' + f0(res.maxH) + ' KM · SIDEWAYS ' + f2(res.vt) + ' KM/S · APOAPSIS ' + (isFinite(res.apo) ? f0(res.apo) + ' KM' : 'ESCAPE');
    s += '<text x="320" y="506" text-anchor="middle" fill="' + (res && res.crashed ? '#ffb0aa' : '#7bffbe') + '" font-size="17" font-weight="900" font-family="monospace">' + m2 + '</text>';
    s += '</svg>';
    return s;
  }

  /* ===== STEP 4 · YO’S FOOTRACE + ORBIT LAPS =====
     Track: lanes are 1.22 m wide (standard), bend radius 36.5 m to the middle of the inside lane (assumption). One lap = 2 straights of 84.39 m + 2 bends.
     Runners run at the same speed, 5 m/s; the inside lane covers less ground, so it finishes the lap sooner.
     Orbits: circular orbit period T = 2π·√(a³/μ). A lower orbit has both a smaller circle and a higher speed. */
  function laneLap(lane) { const R = 36.5 + (lane === 'out' ? 3 * 1.22 : 0); return 2 * 84.39 + 2 * Math.PI * R; }
  function raceSvg(st) {
    const li = laneLap('in'), lo = laneLap('out'), v = 5;
    let s = '<svg viewBox="0 0 640 540" class="b14-svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A running track with an inside and an outside lane, and lap times for two orbits">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="32" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">YO’S FOOTRACE · ONE LAP</text>';
    const cx = 200, cy = 180;
    s += '<rect x="' + (cx - 90) + '" y="' + (cy - 80) + '" width="180" height="160" rx="80" fill="#8a3f24"/>';
    [['in', 70, '#ffe09c'], ['out', 100, '#7fb3ff']].forEach(([k, rr, col]) => {
      s += '<rect x="' + (cx - 90 - (rr - 70)) + '" y="' + (cy - rr) + '" width="' + (180 + 2 * (rr - 70)) + '" height="' + (2 * rr) + '" rx="' + rr + '" fill="none" stroke="' + col + '" stroke-width="' + (st.raced ? 4 : 2.5) + '" opacity="' + ((k === 'in' ? st.lane1 === 'in' || st.lane2 === 'in' : st.lane1 === 'out' || st.lane2 === 'out') ? 1 : 0.6) + '"/>';
    });
    s += '<line x1="' + cx + '" y1="' + (cy + 66) + '" x2="' + cx + '" y2="' + (cy + 104) + '" stroke="#fff" stroke-width="3"/>';
    s += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" fill="#ffe09c" font-size="18" font-weight="900" font-family="monospace">INSIDE</text>';
    s += '<text x="' + cx + '" y="' + (cy - 112) + '" text-anchor="middle" fill="#7fb3ff" font-size="18" font-weight="900" font-family="monospace">OUTSIDE</text>';
    s += '<text x="' + cx + '" y="' + (cy + 128) + '" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">START / FINISH</text>';
    /* results panel */
    const rx = 370;
    s += '<rect x="' + rx + '" y="56" width="250" height="250" rx="12" fill="#061224" stroke="#2c537a" stroke-width="3"/>';
    s += '<text x="' + (rx + 125) + '" y="86" text-anchor="middle" fill="#9ed8ff" font-size="18" font-weight="900" font-family="monospace">LAP AT 5 M/S</text>';
    const row = (y, lab, len, col) => { s += '<text x="' + (rx + 14) + '" y="' + y + '" fill="' + col + '" font-size="17" font-weight="900" font-family="monospace">' + lab + '</text>'; s += '<text x="' + (rx + 14) + '" y="' + (y + 24) + '" fill="#fff" font-size="17" font-weight="800" font-family="monospace">' + f0(len) + ' M · ' + f1(len / v) + ' S</text>'; };
    row(118, 'INSIDE LANE', li, '#ffe09c');
    row(172, 'OUTSIDE LANE · 3 OUT', lo, '#7fb3ff');
    s += '<text x="' + (rx + 125) + '" y="240" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">' + (st.raced ? 'INSIDE SHORTER BY ' + f0(lo - li) + ' M' : 'PRESS RUN THE RACE') + '</text>';
    s += '<text x="' + (rx + 125) + '" y="284" text-anchor="middle" fill="#7bffbe" font-size="17" font-weight="900" font-family="monospace">' + (st.raced ? 'INSIDE FINISHES ' + f1((lo - li) / v) + ' S SOONER' : '') + '</text>';
    /* orbit laps */
    const o1 = 300, o2 = 1000;
    const T1 = period(RM + o1) / 60, T2 = period(RM + o2) / 60;
    s += '<rect x="30" y="330" width="580" height="196" rx="12" fill="#061224" stroke="#2c537a" stroke-width="3"/>';
    s += '<text x="320" y="358" text-anchor="middle" fill="#9ed8ff" font-size="18" font-weight="900" font-family="monospace">ORBITS AROUND MARS · ONE LAP</text>';
    s += '<text x="320" y="386" text-anchor="middle" fill="#ffe09c" font-size="19" font-weight="900" font-family="monospace">T = 2π · √(a³ / μ)</text>';
    s += '<text x="170" y="420" text-anchor="middle" fill="#ffe09c" font-size="17" font-weight="900" font-family="monospace">LOW ORBIT · 300 KM</text>';
    s += '<text x="170" y="446" text-anchor="middle" fill="#fff" font-size="17" font-weight="800" font-family="monospace">SPEED ' + f2(vorb(RM + o1)) + ' KM/S</text>';
    s += '<text x="170" y="472" text-anchor="middle" fill="#fff" font-size="17" font-weight="800" font-family="monospace">LAP ' + f1(T1) + ' MIN</text>';
    s += '<text x="470" y="420" text-anchor="middle" fill="#7fb3ff" font-size="17" font-weight="900" font-family="monospace">HIGH ORBIT · 1,000 KM</text>';
    s += '<text x="470" y="446" text-anchor="middle" fill="#fff" font-size="17" font-weight="800" font-family="monospace">SPEED ' + f2(vorb(RM + o2)) + ' KM/S</text>';
    s += '<text x="470" y="472" text-anchor="middle" fill="#fff" font-size="17" font-weight="800" font-family="monospace">LAP ' + f1(T2) + ' MIN</text>';
    s += '<text x="320" y="508" text-anchor="middle" fill="#7bffbe" font-size="17" font-weight="900" font-family="monospace">SMALLER CIRCLE AND FASTER: THE LOW ORBIT LAPS SOONER</text>';
    s += '</svg>';
    return s;
  }

  /* ===== STEP 6 · KEPLER PHASING =====
     Chaser and the ride home start in the same 300 km circular orbit, the ride home PHASE_AHEAD degrees ahead.
     SPEED UP: a prograde burn raises the chaser into a bigger ellipse, whose lap is longer, so it falls farther behind.
     DROP LOWER: a retrograde burn drops the chaser into a smaller ellipse (low point = chosen chase orbit), whose lap is shorter, so it catches up;
     after whole laps the chaser is back at the low point when the ride home passes, and a burn there raises it to meet the ride home. */
  const PHASE_AHEAD = 30;
  function phasing(mode, chaseAlt) {
    const r0 = RM + 300;
    const n0 = Math.sqrt(MU / (r0 * r0 * r0));
    let a, rp, ra;
    if (mode === 'up') { ra = r0 + 250; rp = r0; a = (ra + rp) / 2; }
    else { rp = RM + chaseAlt; ra = r0; a = (ra + rp) / 2; }
    const Tc = period(a), T0 = period(r0);
    /* angle of chaser from start after time t: mean motion of its ellipse */
    const nc = 2 * Math.PI / Tc;
    const laps = [];
    /* find catch: chaser gains (nc - n0) per second on the target which is PHASE_AHEAD ahead... for 'up' nc < n0 so gap grows */
    const gap0 = PHASE_AHEAD * Math.PI / 180;
    let tCatch = null;
    if (nc > n0) { const need = gap0; tCatch = need / (nc - n0); }
    const k = tCatch ? Math.max(1, Math.round(tCatch / Tc)) : 3;
    const tEnd = tCatch ? k * Tc : 3 * Tc;
    const sep = t => { let d = gap0 + (n0 - nc) * t; d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return d; };
    return { mode, a, rp, ra, r0, Tc, T0, nc, n0, tCatch, tEnd, sep, k, chaseAlt };
  }
  function phaseSvg(st) {
    const ph = phasing(st.chase, st.phChase);
    let s = '<svg viewBox="0 0 640 540" class="b14-svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mars with the ride home orbit, the chaser orbit, and the gap between the two ships over time">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="32" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">TOY 14D · PHASING · CATCH THE RIDE HOME</text>';
    const cx = 160, cy = 215, S = 0.034;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (RM * S) + '" fill="#b5532f" stroke="#e08a5a" stroke-width="3"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (ph.r0 * S) + '" fill="none" stroke="#7fb3ff" stroke-width="2.5"/>';
    if (st.phRan) {
      const a = ph.a, e = (ph.ra - ph.rp) / (ph.ra + ph.rp);
      const pts = [];
      for (let i = 0; i <= 180; i++) { const th = i * 2 * Math.PI / 180; const rr = a * (1 - e * e) / (1 + e * Math.cos(th + (ph.mode === 'up' ? Math.PI : 0))); pts.push((cx + rr * S * Math.cos(th - Math.PI / 2)).toFixed(1) + ',' + (cy + rr * S * Math.sin(th - Math.PI / 2)).toFixed(1)); }
      s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#ffe09c" stroke-width="2.5" stroke-dasharray="7 5"/>';
    }
    /* ships at start: chaser at bottom, target PHASE_AHEAD ahead (counterclockwise) */
    const ang0 = Math.PI / 2, angT = ang0 + PHASE_AHEAD * Math.PI / 180;
    s += '<circle cx="' + (cx + ph.r0 * S * Math.cos(ang0)).toFixed(1) + '" cy="' + (cy + ph.r0 * S * Math.sin(ang0)).toFixed(1) + '" r="8" fill="#ffe09c" stroke="#fff" stroke-width="2"/>';
    s += '<circle cx="' + (cx + ph.r0 * S * Math.cos(angT)).toFixed(1) + '" cy="' + (cy + ph.r0 * S * Math.sin(angT)).toFixed(1) + '" r="8" fill="#7fb3ff" stroke="#fff" stroke-width="2"/>';
    s += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" fill="#ffe6d6" font-size="17" font-weight="900" font-family="monospace">MARS</text>';
    s += '<text x="160" y="400" text-anchor="middle" fill="#ffe09c" font-size="17" font-weight="900" font-family="monospace">● CHASER</text>';
    s += '<text x="160" y="424" text-anchor="middle" fill="#7fb3ff" font-size="17" font-weight="900" font-family="monospace">● RIDE HOME · ' + PHASE_AHEAD + '° AHEAD</text>';
    /* gap chart */
    const X0 = 392, Y0 = 230, W = 222, H = 150;
    s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#9ed8ff" stroke-width="2"/>';
    s += '<text x="' + (X0 - 6) + '" y="' + (Y0 - H / 2 + 6) + '" text-anchor="end" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">+180°</text>';
    s += '<text x="' + (X0 - 6) + '" y="' + (Y0 + H / 2 + 6) + '" text-anchor="end" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">−180°</text>';
    s += '<text x="' + (X0 - 6) + '" y="' + (Y0 + 6) + '" text-anchor="end" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">0°</text>';
    s += '<text x="' + (X0 + W / 2) + '" y="70" text-anchor="middle" fill="#9ed8ff" font-size="17" font-weight="900" font-family="monospace">GAP TO RIDE HOME</text>';
    if (st.phRan) {
      let path = '';
      for (let i = 0; i <= 240; i++) { const t = ph.tEnd * i / 240; const d = ph.sep(t) * 180 / Math.PI; path += (i ? 'L' : 'M') + (X0 + W * i / 240).toFixed(1) + ',' + (Y0 - d / 180 * H / 2).toFixed(1); }
      s += '<path d="' + path + '" fill="none" stroke="#ffe09c" stroke-width="3"/>';
      s += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + H / 2 + 24) + '" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">' + f1(ph.tEnd / 60) + ' MIN</text>';
    }
    s += '<rect x="30" y="440" width="580" height="88" rx="12" fill="#061224" stroke="#2c537a" stroke-width="3"/>';
    const lapC = ph.Tc / 60, lapT = ph.T0 / 60;
    s += '<text x="320" y="466" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="900" font-family="monospace">CHASER LAP ' + f1(lapC) + ' MIN · RIDE HOME LAP ' + f1(lapT) + ' MIN</text>';
    let m = 'PICK A CHASE, THEN RUN THE ORBITS';
    if (st.phRan) m = ph.mode === 'up' ? '✗ SPEEDING UP LIFTS THE CHASER · LONGER LAP · FALLS FARTHER BEHIND' : '✓ LOWER · SHORTER LAP · CATCHES UP IN ' + f1(ph.tCatch / 60) + ' MIN · THEN RISES';
    s += '<text x="320" y="506" text-anchor="middle" fill="' + (!st.phRan ? '#ffe09c' : ph.mode === 'up' ? '#ffb0aa' : '#7bffbe') + '" font-size="17" font-weight="900" font-family="monospace">' + m + '</text>';
    s += '</svg>';
    return s;
  }
  /* ===== STEP 5 · TYPED-CODE PEAK: closed-loop ascent guidance =====
     Vehicle (assumption, tuned): 75,000 kg at liftoff, 360,000 N thrust, exhaust speed 3.6 km/s, Mars air.
     The guidance is re-read every 0.05 s from the top, so a WHILE loop keeps checking the measured apoapsis.
     Days: CALM, THIN AIR (air density 0.8), THICK AIR (1.25), WEAK ENGINE (thrust 0.95), STRONG ENGINE (1.05).
     Phase error: along-track distance at apoapsis between the ship and the planned meeting point with the ride home.
     The planned meeting point is set so the reference closed-loop code on a calm day has a phase error under 0.8 km (assumption). */
  const VEH = { m0: 75000, mf: 9000, thrust: 360000, ve: 3.6, qLimit: 15000, pitchEnd: 90 };
  const DAYS = { calm: {}, thin: { rhoScale: 0.8 }, thick: { rhoScale: 1.25 }, weak: { thrustScale: 0.95 }, strong: { thrustScale: 1.05 } };
  const DAY_NAMES = [['calm', 'CALM DAY'], ['thin', 'THIN AIR'], ['thick', 'THICK AIR'], ['weak', 'WEAK ENGINE'], ['strong', 'STRONG ENGINE']];
  const PHASE_REF = -9.12 * Math.PI / 180, PHASE_OFF = 0.01;
  function coastApo(res) {
    let r = RM + res.h, vr = res.vr, vt = res.vt, t = 0, ang = 0, passed = vr > 0; const dt = 0.5;
    for (let i = 0; i < 40000; i++) { if (passed && vr <= 0) break; if (vr > 0) passed = true; const g = MU / (r * r); const ar = -g + vt * vt / r, at = -vr * vt / r; vr += ar * dt; vt += at * dt; ang += vt / r * dt; r += vr * dt; t += dt; }
    return { dt: t, ang };
  }
  function runGuidance(code, day) {
    const res = fly(Object.assign({ code }, VEH), DAYS[day] || {});
    const out = { status: res.status, apo: res.apo, peri: res.peri, t: res.t, maxQ: res.maxQ / 1000, maxG: res.maxG, h: res.h, vt: res.vt, path: res.path.map(p => [p.down, p.h, p.apo, p.t]) };
    const orbit = res.status === 'cutoff' && isFinite(res.apo) && res.peri > 0;
    out.orbit = orbit;
    if (orbit) {
      const c = coastApo(res);
      const nT = Math.sqrt(MU / Math.pow(RM + 300, 3));
      const dAng = res.theta + c.ang - nT * (res.t + c.dt);
      let d = dAng - PHASE_REF; d = Math.atan2(Math.sin(d), Math.cos(d));
      out.phase = Math.abs(d * (RM + res.apo) + PHASE_OFF);
      out.coast = c.dt;
    } else out.phase = null;
    out.ok = orbit && Math.abs(res.apo - 300) <= 3 && out.phase < 0.8;
    return out;
  }

  /* ===== SCREEN ===== */
  GH.screen('b14', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'b14-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b14/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b14/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b14', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      /* nominal −2 parts (Rev 2: parts −2), once per playthrough */
      if (!st.partsPaid) { const b = GH.state(); GH.saveState({ time: b.time, mat: Math.max(0, b.mat - 2) }); st.partsPaid = true; saveSt(st); }

      /* ===== STEP 1 ===== */
      if (n === 1) {
        const S = D.stage1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('orbit', S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b14s1r">' + lineHTML(S.earth) + S.lines.map(lineHTML).join('') + '</div></div></div>';
        setNext(true, 'What keeps a ship in orbit?');
        bindScroll($('#b14s1r')); wireSpeech(F.body); fitAll(F.body); leftScroll(F.body);
        sfx('radio', { vol: 0.4 });
        return;
      }

      /* ===== STEP 2: TOY 14A NEWTON'S CANNONBALL ===== */
      if (n === 2) {
        const S = D.stage2;
        function draw() {
          const c = cannon(st.cv);
          const tried = st.cTried;
          F.body.innerHTML = '<div class="b8-grid wide b14-toy"><div class="b8-col"><div class="b14-svgwrap" id="b14cannon">' + cannonSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b14sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box" id="b14cannonctl"><div class="b8-hd"><span>TOY 14A · NEWTON’S CANNONBALL</span><span>SIDEWAYS SPEED</span></div>' +
            '<div class="b14-ctl"><label class="b14-sl" for="b14cv"><span>SIDEWAYS LAUNCH SPEED (0 TO 5.5 KM/S)</span><b>' + f2(st.cv) + ' km/s</b></label><input type="range" id="b14cv" min="0" max="5.5" step="0.05" value="' + st.cv + '" aria-label="Sideways launch speed 0 to 5.5 km/s"></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b14fire">▶ FIRE THE CANNON</button></div>' +
            '<div class="b14-eq"><span class="b14-eql">v_circular = √(μ / r)</span><span class="b14-eqs">About 3.4 km/s sideways for a low Mars orbit.</span><span class="b14-eqs">Escape speed = √2 · v_circular.</span></div>' +
            '<div class="b14-tried" id="b14cstat">' + (tried.hit ? '✓ ' : '○ ') + 'fell to the ground · ' + (tried.circle ? '✓ ' : '○ ') + 'circled Mars · ' + (tried.escape ? '✓ ' : '○ ') + 'escape tried</div>' +
            '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          const cv = $('#b14cv'); cv.oninput = () => { st.cv = +cv.value; saveSt(st); cv.parentElement.querySelector('b').textContent = f2(st.cv) + ' km/s'; };
          $('#b14fire').onclick = () => { st.cFired = true; const k = cannon(st.cv).kind; if (k === 'hit' || k === 'drop') st.cTried.hit = true; if (k === 'circle' || k === 'ellipse-low' || k === 'ellipse-high') st.cTried.circle = true; if (k === 'escape') st.cTried.escape = true; saveSt(st); sfx(k === 'hit' || k === 'drop' ? 'thud' : 'ok', { vol: 0.4 }); draw(); };
          check(); bindScroll($('#b14sr')); wireSpeech(F.body); fitAll(F.body);
        }
        function check() { const t = st.cTried; const ok = !!(t.hit && t.circle); setNext(ok, ok ? 'Orbit is falling and missing — now the gravity turn.' : 'Fire once so the ball falls to the ground, and once fast enough to circle Mars.'); }
        hook.A.plug = () => { st.cTried = { hit: true, circle: true, escape: true }; st.cFired = true; st.cv = +cannon(3.4).vc.toFixed(2); saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 3: TOY 14B GRAVITY TURN ===== */
      if (n === 3) {
        const S = D.stage3;
        
        function draw() {
          const res = st.gtFlown && st.gtLast ? gravityTurn(st.gtLast[0], st.gtLast[1]) : null;
          F.body.innerHTML = '<div class="b8-grid wide b14-toy"><div class="b8-col"><div class="b14-svgwrap" id="b14gt">' + gtSvg(st, res) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b14sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box" id="b14gtctl"><div class="b8-hd"><span>TOY 14B · GRAVITY TURN</span><span>ASCENT PATH</span></div>' +
            '<div class="b14-ctl"><label class="b14-sl" for="b14tiph"><span>TIP OVER AT HEIGHT (2 TO 40 KM)</span><b>' + f0(st.tipH) + ' km</b></label><input type="range" id="b14tiph" min="2" max="40" step="1" value="' + st.tipH + '" aria-label="Tip over height 2 to 40 km"></div>' +
            '<div class="b14-ctl"><label class="b14-sl" for="b14tipd"><span>TIP ANGLE FROM VERTICAL (0° TO 85°)</span><b>' + f0(st.tipDeg) + '°</b></label><input type="range" id="b14tipd" min="0" max="85" step="5" value="' + st.tipDeg + '" aria-label="Tip angle 0 to 85 degrees"></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b14fly">▶ FLY THE CLIMB</button></div>' +
            '<div class="b14-tried" id="b14gstat">' + (st.gtTried.up ? '✓ ' : '○ ') + 'straight-up climb tried · ' + (st.gtTried.turn ? '✓ ' : '○ ') + 'gravity turn tried · ' + (st.gtTried.fall ? '✓ ' : '○ ') + 'tipped too far seen</div>' +
            '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          [['#b14tiph', 'tipH'], ['#b14tipd', 'tipDeg']].forEach(([s, k]) => { const el = $(s); el.oninput = () => { st[k] = +el.value; saveSt(st); el.parentElement.querySelector('b').textContent = f0(st[k]) + (k === 'tipH' ? ' km' : '°'); }; });
          $('#b14fly').onclick = () => { st.gtFlown = true; st.gtLast = [st.tipH, st.tipDeg]; const res = gravityTurn(st.tipH, st.tipDeg); if (st.tipDeg === 0) st.gtTried.up = true; if (!res.crashed && res.vt > 1.5) st.gtTried.turn = true; if (res.crashed) st.gtTried.fall = true; saveSt(st); sfx(res.crashed ? 'alarm' : 'roar', { vol: 0.4 }); draw(); };
          check(); bindScroll($('#b14sr')); wireSpeech(F.body); fitAll(F.body);
        }
        function check() { const t = st.gtTried; const ok = !!(t.up && t.turn); setNext(ok, ok ? 'Gravity turn flown — Yo has a race to show you.' : 'Fly once straight up (tip angle 0°), then fly a gravity turn that builds sideways speed.'); }
        hook.A.plug = () => { st.gtTried = { up: true, turn: true }; st.gtFlown = true; st.gtLast = [10, 60]; st.tipH = 10; st.tipDeg = 60; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 4: DAD MEMORY + YO'S FOOTRACE ===== */
      if (n === 4) {
        const S = D.stage4;
        if (!st.dadSeen) { st.dadSeen = true; saveSt(st); if (GH.fileNotes) GH.fileNotes(['b14_dad_finish'], true); }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b14-toy"><div class="b8-col"><div class="b14-svgwrap" id="b14race">' + raceSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b14sr">' + '<div class="b8-box"><div class="b8-hd"><span>YO’S FOOTRACE</span><span>INSIDE VS OUTSIDE LANE</span></div>' +
            '<div class="b14-seg"><span class="b14-sl">RUNNER 1 LANE</span><div class="b8-row">' + ['in', 'out'].map(k => '<button type="button" class="b8-btn' + (st.lane1 === k ? ' on' : '') + '" data-l1="' + k + '">' + (k === 'in' ? 'INSIDE LANE' : 'OUTSIDE LANE') + '</button>').join('') + '</div></div>' +
            '<div class="b14-seg"><span class="b14-sl">RUNNER 2 LANE</span><div class="b8-row">' + ['in', 'out'].map(k => '<button type="button" class="b8-btn' + (st.lane2 === k ? ' on' : '') + '" data-l2="' + k + '">' + (k === 'in' ? 'INSIDE LANE' : 'OUTSIDE LANE') + '</button>').join('') + '</div></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b14racebtn">▶ RUN ONE LAP</button></div></div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p>' + lineHTML(S.dad) + '<div class="b14-dadcard">★ ' + E(S.card) + '</div>' +
            lineHTML(S.yo) + S.lines.map(lineHTML).join('') +
            '</div></div></div>';
          $$('[data-l1]').forEach(b => { b.onclick = () => { st.lane1 = b.dataset.l1; st.laneTried = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $$('[data-l2]').forEach(b => { b.onclick = () => { st.lane2 = b.dataset.l2; st.laneTried = true; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $('#b14racebtn').onclick = () => { st.raced = true; saveSt(st); sfx('ok', { vol: 0.4 }); draw(); };
          setNext(st.raced, st.raced ? 'The smaller circle is faster — now type the guidance.' : 'Run one lap of the footrace.');
          bindScroll($('#b14sr')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { st.raced = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 5: TYPED-CODE PEAK ===== */
      if (n === 5) {
        const S = D.stage5;
        if (st.src == null) { st.src = S.starter; saveSt(st); }
        
        function codeSvg() {
          let s = '<svg viewBox="0 0 640 540" class="b14-svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Ascent trajectory flown by the typed guidance: height against distance downrange, with the resulting orbit ellipse around Mars">';
          s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
          s += '<text x="320" y="30" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">ASCENT TRAJECTORY · TYPED GUIDANCE</text>';
          const X0 = 60, Y0 = 300, W = 300, H = 240;
          const last = st.lastRun; const path = last && last.path || [];
          const maxD = Math.max(300, ...path.map(p => p[0])) * 1.05;
          const px = d => X0 + d / maxD * W, py = h => Y0 - Math.max(0, Math.min(h, 340)) / 340 * H;
          [0, 100, 200, 300].forEach(hh => { s += '<line x1="' + X0 + '" y1="' + py(hh) + '" x2="' + (X0 + W) + '" y2="' + py(hh) + '" stroke="#1d3f63" stroke-width="1.5"/><text x="' + (X0 - 6) + '" y="' + (py(hh) + 5) + '" text-anchor="end" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">' + hh + '</text>'; });
          s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#e08a5a" stroke-width="3"/>';
          s += '<line x1="' + X0 + '" y1="' + py(300) + '" x2="' + (X0 + W) + '" y2="' + py(300) + '" stroke="#7bffbe" stroke-width="2" stroke-dasharray="6 5"/>';
          s += '<text x="' + (X0 + 4) + '" y="' + (py(300) - 6) + '" fill="#7bffbe" font-size="17" font-weight="900" font-family="monospace">300 KM</text>';
          s += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + 22) + '" text-anchor="middle" fill="#cfe6ff" font-size="17" font-weight="800" font-family="monospace">DOWNRANGE (KM)</text>';
          if (path.length) s += '<path d="' + path.map((p, i) => (i ? 'L' : 'M') + px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1)).join(' ') + '" fill="none" stroke="#ffe09c" stroke-width="3.5"/>';
          else s += '<text x="' + (X0 + W / 2) + '" y="180" text-anchor="middle" fill="#8fb0d6" font-size="18" font-weight="800" font-family="monospace">PRESS RUN GUIDANCE</text>';
          /* orbit ellipse */
          const cx = 500, cy = 185, S0 = 0.034;
          s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (RM * S0) + '" fill="#b5532f" stroke="#e08a5a" stroke-width="2"/>';
          s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + ((RM + 300) * S0) + '" fill="none" stroke="#7bffbe" stroke-width="1.5" stroke-dasharray="5 5"/>';
          s += '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" fill="#ffe6d6" font-size="17" font-weight="900" font-family="monospace">MARS</text>';
          if (last && last.orbit) {
            const ra = RM + last.apo, rp = RM + last.peri, a = (ra + rp) / 2, e = (ra - rp) / (ra + rp);
            const pts = [];
            for (let i = 0; i <= 180; i++) { const th = i * 2 * Math.PI / 180; const rr = a * (1 - e * e) / (1 - e * Math.cos(th)); pts.push((cx + rr * S0 * Math.sin(th)).toFixed(1) + ',' + (cy + rr * S0 * Math.cos(th)).toFixed(1)); }
            s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + (last.ok ? '#ffe09c' : '#ffb45c') + '" stroke-width="2.5"/>';
            s += '<text x="' + cx + '" y="' + (cy - ra * S0 - 6) + '" text-anchor="middle" fill="#ffe09c" font-size="17" font-weight="900" font-family="monospace">APOAPSIS</text>';
            s += '<text x="' + cx + '" y="' + (cy + rp * S0 + 16) + '" text-anchor="middle" fill="#ffe09c" font-size="17" font-weight="900" font-family="monospace">PERIAPSIS</text>';
          }
          /* readouts */
          s += '<rect x="20" y="340" width="600" height="190" rx="12" fill="#061224" stroke="' + (last && last.ok ? '#48e09b' : '#2c537a') + '" stroke-width="3"/>';
          const L = st.lastRun;
          const row = (y, a, b) => { s += '<text x="40" y="' + y + '" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">' + a + '</text><text x="600" y="' + y + '" text-anchor="end" fill="#fff" font-size="18" font-weight="900" font-family="monospace">' + b + '</text>'; };
          if (!L) { s += '<text x="320" y="440" text-anchor="middle" fill="#8fb0d6" font-size="18" font-weight="800" font-family="monospace">NO RUN YET</text>'; }
          else {
            row(368, 'RESULT · ' + E((DAY_NAMES.find(d => d[0] === L.day) || ['', ''])[1]), L.status === 'crashed' ? 'FELL BACK TO THE GROUND' : L.status === 'fuel' ? 'PROPELLANT USED UP' : L.status === 'nocut' ? 'NO CUTOFF · KEPT BURNING' : 'ENGINE CUTOFF');
            row(396, 'APOAPSIS (HIGH POINT)', isFinite(L.apo) ? f1(L.apo) + ' KM' : 'ESCAPE');
            row(424, 'PERIAPSIS (LOW POINT)', isFinite(L.peri) ? f1(L.peri) + ' KM' + (L.peri <= 0 ? ' · INSIDE MARS' : L.peri < 120 ? ' · SKIMS THE UPPER AIR' : '') : '—');
            row(452, 'PHASE ERROR AT APOAPSIS', L.phase == null ? '— · NOT IN ORBIT' : f2(L.phase) + ' KM' + (L.phase < 0.8 ? ' · UNDER 0.8 KM' : ' · OVER 0.8 KM'));
            row(480, 'MAX-Q · MAX G', f2(L.maxQ) + ' KPA · ' + f2(L.maxG) + ' G' + (L.maxG < 4 ? '' : ' · OVER 4 G'));
            const verdict = L.ok ? '✓ ELLIPSE · APOAPSIS NEAR 300 KM · PHASE UNDER 0.8 KM' : !L.orbit ? '✗ NOT IN ORBIT · THE PATH FALLS BACK TO MARS' : '✗ MISSES THE TARGET · CHECK THE GUIDANCE';
            s += '<text x="320" y="514" text-anchor="middle" fill="' + (L.ok ? '#7bffbe' : '#ffb0aa') + '" font-size="17" font-weight="900" font-family="monospace">' + verdict + '</text>';
          }
          s += '</svg>';
          return s;
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b14-toy"><div class="b8-col"><div class="b14-svgwrap" id="b14code">' + codeSvg() + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b14sr">' + lineHTML(S.lines[0]) +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p>' +
            '<div class="b8-box" id="b14codectl"><div class="b8-hd"><span>TYPED GUIDANCE · CLOSED LOOP</span><span>MUSK STEP 5 · AUTOMATE LAST</span></div>' +
            '<textarea id="b14src" class="b14-code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your guidance code">' + E(st.src) + '</textarea>' +
            '<div class="b14-seg"><span class="b14-sl">FLIGHT DAY</span><div class="b8-row b14-togs">' + DAY_NAMES.map(d => '<button type="button" class="b8-btn' + (st.day === d[0] ? ' on' : '') + '" data-day="' + d[0] + '">' + d[1] + '</button>').join('') + '</div></div>' +
            '<div class="b8-row b14-togs"><button type="button" class="b8-btn pri" id="b14run">▶ RUN GUIDANCE</button><button type="button" class="b8-btn" id="b14reset">RESET CODE</button><button type="button" class="b8-btn" id="b14open">LOAD OPEN-LOOP PLAN</button></div>' +
            '<div class="b14-help">Commands: while apoapsis &lt; 300: · while time &lt; 544: · if altitude &lt; 10: · else: · end if · hold vertical · steer(target_pitch) · throttle for max-Q and G under 4 g · end · cutoff</div>' +
            (st.errs && st.errs.length ? '<div class="b14-lock bad" id="b14errs">' + st.errs.map(E).join('<br>') + '</div>' : '') +
            '<div class="b14-tried" id="b14rstat">' + (st.okRun ? '✓ ' : '○ ') + 'closed-loop run on target · ' + (st.failSeen ? '✓ ' : '○ ') + 'a run that missed</div>' +
            '</div>' + lineHTML(S.lines[1]) + '</div></div></div>';
          const ta = $('#b14src');
          ta.oninput = () => { st.src = ta.value; saveSt(st); };
          $$('[data-day]').forEach(b => { b.onclick = () => { st.src = ta.value; st.day = b.dataset.day; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $('#b14run').onclick = () => {
            st.src = ta.value;
            const p = parse(st.src);
            if (/___/.test(st.src)) p.errs.push('Fill in the blanks marked ___.');
            if (p.errs.length) { st.errs = p.errs; saveSt(st); sfx('beep'); draw(); return; }
            st.errs = [];
            const o = runGuidance(p.code, st.day); o.day = st.day;
            st.lastRun = o;
            st.runs.push({ day: st.day, apo: o.apo, ok: o.ok });
            if (o.ok) st.okRun = true; else st.failSeen = true;
            saveSt(st); sfx(o.ok ? 'ok' : 'alarm', { vol: 0.4 }); draw();
          };
          $('#b14reset').onclick = () => { st.src = S.starter; st.errs = []; saveSt(st); draw(); };
          $('#b14open').onclick = () => { st.src = 'while time < 544:\n  if altitude < 10:\n    hold vertical\n  else:\n    steer(target_pitch)\n  end if\n  throttle for max-Q and G under 4 g\nend\ncutoff'; st.errs = []; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); };
          check(); bindScroll($('#b14sr')); wireSpeech(F.body); fitAll(F.body);
        }
        function check() { const ok = st.okRun; setNext(ok, ok ? 'Guidance flies to apoapsis near 300 km — now catch the ride home.' : 'Fill in the blanks, run the guidance, and reach apoapsis near 300 km with phase error under 0.8 km.'); }
        hook.A.plug = () => { st.src = S.ref.join('\n'); st.day = 'calm'; const o = runGuidance(parse(st.src).code, 'calm'); o.day = 'calm'; st.lastRun = o; st.okRun = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 6: KEPLER PHASING ===== */
      if (n === 6) {
        const S = D.stage6;
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b14-toy"><div class="b8-col"><div class="b14-svgwrap" id="b14phase">' + phaseSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b14sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box" id="b14phasectl"><div class="b8-hd"><span>TOY 14D · PHASING</span><span>KEPLER ORBITS</span></div>' +
            '<div class="b14-seg"><span class="b14-sl">CHASE PLAN</span><div class="b8-row b14-togs"><button type="button" class="b8-btn' + (st.chase === 'up' ? ' on' : '') + '" data-chase="up">SPEED UP TOWARD IT</button><button type="button" class="b8-btn' + (st.chase === 'lower' ? ' on' : '') + '" data-chase="lower">DROP TO A LOWER ORBIT</button></div></div>' +
            '<div class="b14-ctl"><label class="b14-sl" for="b14phc"><span>LOWER ORBIT HEIGHT (150 TO 280 KM)</span><b>' + f0(st.phChase) + ' km</b></label><input type="range" id="b14phc" min="150" max="280" step="10" value="' + st.phChase + '" aria-label="Lower orbit height 150 to 280 km"' + (st.chase === 'lower' ? '' : ' disabled') + '></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b14phrun">▶ RUN THE ORBITS</button></div>' +
            '<div class="b14-eq"><span class="b14-eql">T = 2π · √(a³ / μ)</span><span class="b14-eqs">Smaller orbit, shorter lap. The departure window of roughly 480 sols comes from the same Kepler model.</span></div>' +
            '<div class="b14-tried" id="b14phstat">' + (st.phTried.up ? '✓ ' : '○ ') + 'speed up tried · ' + (st.phTried.lower ? '✓ ' : '○ ') + 'lower orbit tried</div>' +
            '</div><p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          $$('[data-chase]').forEach(b => { b.onclick = () => { st.chase = b.dataset.chase; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          const pc = $('#b14phc'); pc.oninput = () => { st.phChase = +pc.value; saveSt(st); pc.parentElement.querySelector('b').textContent = f0(st.phChase) + ' km'; };
          $('#b14phrun').onclick = () => { st.phRan = true; st.phTried[st.chase] = true; saveSt(st); sfx('ok', { vol: 0.4 }); draw(); };
          const ok = !!(st.phTried.up && st.phTried.lower);
          setNext(ok, ok ? 'Lower and faster catches up — choose the climb.' : 'Run both chases: speed up toward it, and drop to a lower orbit.');
          bindScroll($('#b14sr')); wireSpeech(F.body); fitAll(F.body);
        }
        hook.A.plug = () => { st.phTried = { up: true, lower: true }; st.phRan = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 7: TRADE-OFF A/B/C ===== */
      if (n === 7) {
        const S = D.stage7;
        function draw(openPopup) {
          const cur = S.options.find(o => o.k === st.plan);
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('launch', S.badgeTop, S.badgeSub) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b14s7r"><div class="b8-hd"><span>TRADE-OFF · ASCENT PLAN</span><span>SETS THE ARGO LEVER</span></div>' +
            lineHTML(S.kay) +
            '<div class="b8-trade">' + S.options.map(o => '<button type="button" class="b8-opt' + (st.plan === o.k ? ' sel' : '') + '" data-plan="' + o.k + '"' + (st.committed ? ' disabled' : '') + '><div class="ohd b14-ohd"><span class="b14-oname">' + E(String(o.name).split(' · ')[0]) + '</span><span class="otag b14-otag">' + String(o.cost).split(' · ').map(E).join('<br>') + '</span><span class="b14-osub">' + E(String(o.name).split(' · ').slice(1).join(' · ')) + '</span></div><div class="osum">' + E(o.desc) + '</div></button>').join('') + '</div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b14commit"' + (st.committed ? ' disabled' : '') + '>' + (st.committed ? 'BUILD COMMITTED ✓' : 'COMMIT BUILD') + '</button>' +
            (st.committed && cur && cur.card ? '<button type="button" class="b8-btn" id="b14vrisk">VIEW RISK CARD</button>' : '') + '</div>' +
            (st.committed && cur ? '<div class="' + (cur.k === 'A' ? 'b14-amber' : 'b8-green') + '" id="b14cstat">✓ COMMITTED ' + E(cur.name) + (cur.k === 'A' ? ' · R-13 “Tight ascent pitch margin” OPEN, reviewed at Go/No-Go · saves ~45 m/s.' : cur.k === 'C' ? ' · R-14 “Orbit insertion and phasing risk” REDUCED.' : ' · Discussed, no tracked risk card.') + '</div><div class="b14-fact">' + E(S.lever) + ': ' + (cur.k === 'A' ? 'MORE PROPELLANT LEFT' : cur.k === 'B' ? 'LOFTED CLIMB' : 'TWO-BURN PHASING') + '</div>' : '') +
            '</div></div></div>';
          $$('[data-plan]').forEach(b => { b.onclick = () => { if (st.committed) return; st.plan = b.dataset.plan; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $('#b14commit').onclick = () => {
            if (!st.plan) { sfx('beep'); setNext(false, 'Pick Option A, B or C first.'); return; }
            st.committed = true; saveSt(st);
            const o = S.options.find(x => x.k === st.plan);
            if (o.card && GH.addRisk) GH.addRisk(o.card);
            try { localStorage.setItem('gh.b14.ascent', o.k); } catch (e) {}
            sfx('ok'); draw(!!(o.card));
          };
          if ($('#b14vrisk')) $('#b14vrisk').onclick = () => { const o = S.options.find(x => x.k === st.plan); if (o && o.card && GH.openRiskPopup) GH.openRiskPopup(o.card); };
          if (openPopup && cur && cur.card && GH.openRiskPopup) GH.openRiskPopup(cur.card);
          setNext(!!st.committed, st.committed ? 'Climb committed — file your Got It notes.' : 'Choose an ascent plan and commit it.');
          bindScroll($('#b14s7r')); wireSpeech(F.body); fitAll(F.body); leftScroll(F.body);
        }
        hook.A.plug = () => { if (!st.committed) { st.plan = st.plan || 'C'; saveSt(st); $('#b14commit').click(); } };
        draw(false);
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
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b14s8l">' +
            '<div class="b8-line kay b14-line"><div class="b14-who"><span>GOT IT · BUILD 14</span>' + sayBtn(S.introVoice) + '</div><p class="b8-txt">' + E(S.gotIt.prompt) + '</p></div>' +
            card(S.gotIt, st.gotIt, 'gotit') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b14mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (2 CONCEPTS)') + '</button></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b14s8r">' + (showMore ? S.moreNotes.map(mn => '<div class="b8-box"><div class="b8-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div><p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' + card(mn, st.mn[mn.id] || null, mn.id) + '</div>').join('')
              : '<div class="b8-box"><div class="b8-hd"><span>OPTIONAL DEEP-DIVE</span><span>2 EXTRA CONCEPTS</span></div><p class="b8-sub">Click <b>MORE FOR MY NOTES</b> for the gravity turn and closed vs open loop. Not required to finish Build 14 — every choice shows its explanation, even on a first-try right answer.</p></div>') + '</div></div></div>';
          $$('[data-q="gotit"] .b8-qopt').forEach(b => { b.onclick = () => { st.gotIt = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; });
          S.moreNotes.forEach(mn => { $$('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => { b.onclick = () => { st.mn[mn.id] = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; }); });
          $('#b14mnbtn').onclick = () => { showMore = !showMore; sfx('tap', { vol: 0.5 }); draw(); };
          if (st.gotIt === 'right') { setNext(true, 'Got It filed — continue to the Build 14 wrap.'); if (GH.fileNotes) GH.fileNotes(['b14_gotit'], true); }
          else setNext(false, st.gotIt ? 'Read all four explanations, then tap the Right Principle.' : 'Pick the Right Principle for your Got It notes.');
          wireSpeech(F.body); fitAll(F.body); bindScroll($('#b14s8l')); bindScroll($('#b14s8r'));
        }
        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 9: WRAP ===== */
      if (n === 9) {
        st.done = true; saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(14);
        sfx('ok');
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('orbit', 'BUILD 14 COMPLETE', 'CLIMB TO ORBIT · SOL 194') + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b14s9r"><div class="b8-green" id="b14done">✓ ORBIT AS FALLING AND MISSING · GRAVITY TURN FLOWN · GUIDANCE TYPED · PHASING CHECKED · ASCENT CHOSEN</div>' +
          '<div class="b8-box"><div class="b8-hd"><span>DECRYPTED IN THE CODE</span><span>CODE LAWS #27 &amp; #28</span></div><div class="b8-laws">' +
          D.stage9.laws.map(L => '<div class="b8-law"><div class="lmeta"><span class="lnum">' + E(L.num) + '</span><span class="lname">' + E(L.name) + '</span>' + L.eqs.map(q => '<span class="leq b14-leql">' + E(q) + '</span>').join('') + '</div></div>').join('') +
          '</div></div>' + (GH.eveningStreamHtml ? GH.eveningStreamHtml(14) : '') + '<p class="b8-sub b14-bridge">' + E(D.stage9.bridge) + '</p></div></div></div>';
        setNext(true, 'Build 14 complete! Return to Main Deck.');
        bindScroll($('#b14s9r')); leftScroll(F.body);
      }
    }
  });
})();
