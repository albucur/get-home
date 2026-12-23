/* GET HOME · Build 13: Keep It Upright (Leg 5). Route #/b13/1 .. #/b13/9.
   Canon: Full Game Script Rev 2 (digest "BUILD 13 · Keep It Upright"). Template: Build 12.
   Step 1 20 m tethered test hop · 2 [DAD MEMORY] "Crawl, walk, run" + Toy 13A PID Balance Lab (P → PD → PID) ·
   3 Toy 13A Integral + Yo maxes I with the clamp locked (windup) · 4 Toy 13B 2-of-3 voting (gyro #2 45°, #1 and #3 0.2°) ·
   5 Toy 13C sample rate & aliasing · 6 J-MOM3 reminder + scheduler fix (Flush & Reset Queue) · 7 trade-off 3rd gyro vs manual cross-check ·
   8 Got It + More notes · 9 wrap + Code Laws #25, #26. */
(function () {
  const D = window.GH_B13;
  if (!D || !window.GH) return;

  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(E(P(s))) : E(P(s));
  const KEY = 'gh.b13';
  const TOTAL = 9;
  const V = 'assets/audio/voice/';
  const fmt = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const f1 = x => fmt(x, 1), f2 = x => fmt(x, 2);

  const DEF = () => ({
    dadSeen: false,
    kp: 1.0, kd: 0, ki: 0, lean: false, clamp: false, anti: false,
    s3init: false, ranP: false, ranPD: false, ranPID: false, pidTried: {},
    windupSeen: false, antiSeen: false, lastRun: null,
    truth: 0, lie: null, voteMode: 'vote', voted: false, lieSeen: false,
    fs: 20, wob: 2, sampTried: false, aliasSeen: false,
    flushed: false, momPlayed: false,
    plan: null, committed: false, gotIt: null, mn: {}, done: false, partsPaid: false, boardPaid: false
  });
  const loadSt = () => { try { const s = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); s.pidTried = s.pidTried || {}; s.mn = s.mn || {}; return s; } catch (e) { return DEF(); } };
  const saveSt = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio && GH.audio.sfx) GH.audio.sfx(n, o); };
  const voice = src => { if (src && GH.audio && GH.audio.voice) GH.audio.voice(V + src); };
  const sayBtn = v => v ? '<button type="button" class="b8-say b13-say" data-say="' + E(v) + '">▶ LISTEN</button>' : '';
  function wireSpeech(root) { root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => voice(b.dataset.say); }); }

  function bindScroll(el) {
    if (!el) return;
    const host = el.parentElement;
    let btn = el._b13more || (host && host.querySelector(':scope > .b13-more'));
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'b13-more hide'; btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      if (host) host.insertBefore(btn, el.nextSibling); else el.appendChild(btn);
    }
    el._b13more = btn;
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
    const chk = () => { if (!L || !L.isConnected || L.classList.contains('b13-lscroll')) return;
      if (L.scrollHeight > L.clientHeight + 2) {
        L.classList.add('b13-lscroll');
        const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'b13-more b13-lmore'; mb.textContent = '\u25bc MORE';
        mb.onclick = () => L.scrollBy({ top: 180, behavior: 'smooth' });
        L.appendChild(mb);
        const upd = () => mb.classList.toggle('hide', L.scrollTop + L.clientHeight >= L.scrollHeight - 10);
        L.addEventListener('scroll', upd, { passive: true }); requestAnimationFrame(upd); setTimeout(upd, 200);
      } };
    chk(); requestAnimationFrame(chk); [120, 400, 1000].forEach(t => setTimeout(chk, t));
    if (L) L.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', chk); });
  }
  function lineHTML(l) {
    return '<div class="b8-line b13-line ' + E(l.cls || '') + '"><div class="b13-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + U(l.text) + '</p></div>';
  }
  const artHTML = (top, sub) => { const a = D.art.hop; return '<div class="b8-art b10-fit b13-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>'; };

  /* ===== TOY 13A MODEL: PID Balance Lab =====
     Simplified tilt model (assumption, logged): the rocket is an upside-down pendulum that falls faster the farther it leans.
       tilt acceleration = 4 · tilt − control + lean
     control = K_p · error + K_i · (sum of error over time) + K_d · (rate of change of error), error = 0 − tilt.
     Starts 10° off upright. STEADY LEAN adds a constant push of 6° worth. CLAMP LOCKED holds the rocket at its 10 deg start and the engine cannot act,
     but the Integral keeps adding up the error; the clamp releases at t = 3 s. ANTI-WINDUP freezes the Integral while clamped.
     Integral is capped at ±60. Control is limited to ±80. Falls over past 45°. Simulated 12 s at 100 steps per second. */
  const T_END = 12, DT = 0.01, CLAMP_T = 3, FALL = 45;
  function pidSim(o) {
    let th = 10, om = 0, integ = 0, prev = -10;
    const pts = [];
    let fell = false, maxAfter = 0, peakI = 0;
    for (let i = 0; i <= T_END / DT; i++) {
      const t = i * DT;
      const e = -th;
      const clamped = o.clamp && t < CLAMP_T;
      if (!(clamped && o.anti)) integ += e * DT;
      integ = Math.max(-60, Math.min(60, integ));
      const de = (e - prev) / DT; prev = e;
      let u = -(o.kp * e + o.ki * integ + o.kd * de); /* e = 0 - tilt, so the correction pushes opposite to the error */
      u = Math.max(-80, Math.min(80, u));
      if (clamped) u = 0;
      const acc = 4 * th - u + (o.lean ? 6 : 0);
      if (clamped) { th = 10; om = 0; } else { om += acc * DT; th += om * DT; } /* clamp holds the rocket at its 10 deg start tilt until t = 3 s */
      if (Math.abs(th) > FALL) { fell = true; th = Math.sign(th) * FALL; om = 0; }
      if (t >= (o.clamp ? CLAMP_T : 0)) maxAfter = Math.max(maxAfter, Math.abs(th));
      peakI = Math.max(peakI, Math.abs(o.ki * integ));
      if (i % 5 === 0) pts.push([t, th]);
      if (fell) { for (let k = i + 5; k <= T_END / DT; k += 5) pts.push([k * DT, th]); break; }
    }
    const tail = pts.filter(p => p[0] >= T_END - 2).map(p => Math.abs(p[1]));
    const steady = fell ? null : tail.reduce((a, b) => a + b, 0) / tail.length;
    const tl = pts.filter(p => p[0] >= T_END - 2).map(p => p[1]);
    const swing = fell ? 0 : (Math.max(...tl) - Math.min(...tl)) / 2;
    const end = pts[pts.length - 1][1];
    return { pts, fell, steady, maxAfter, peakI, swing, end };
  }
  function pidSvg(st, sim, title) {
    const last = sim ? sim.pts[sim.pts.length - 1][1] : 10;
    let s = '<svg viewBox="0 0 640 540" class="b13-svg" role="img" aria-label="PID balance lab: a rocket seen from the side tilting, and a trace of its tilt over time">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="34" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">' + E(title) + '</text>';
    /* rocket */
    const cx = 110, cy = 250;
    s += '<line x1="' + cx + '" y1="60" x2="' + cx + '" y2="290" stroke="#3b6a99" stroke-width="2" stroke-dasharray="6 6"/>';
    s += '<text x="' + (cx + 6) + '" y="76" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">UPRIGHT</text>';
    s += '<g transform="rotate(' + (-last).toFixed(1) + ' ' + cx + ' 290)">';
    s += '<rect x="' + (cx - 18) + '" y="120" width="36" height="150" rx="8" fill="#d7e6f5" stroke="#9ed8ff" stroke-width="3"/>';
    s += '<polygon points="' + (cx - 18) + ',140 ' + cx + ',96 ' + (cx + 18) + ',140" fill="#f4f8fc" stroke="#9ed8ff" stroke-width="3"/>';
    s += '<polygon points="' + (cx - 18) + ',240 ' + (cx - 34) + ',282 ' + (cx - 18) + ',270" fill="#8b95ab"/><polygon points="' + (cx + 18) + ',240 ' + (cx + 34) + ',282 ' + (cx + 18) + ',270" fill="#8b95ab"/>';
    s += '<circle cx="' + cx + '" cy="170" r="8" fill="#3fb6e8"/>';
    s += '</g>';
    s += '<rect x="30" y="290" width="160" height="10" fill="#2c537a"/>';
    s += '<text x="' + cx + '" y="326" text-anchor="middle" fill="#ffe09c" font-size="18" font-weight="900" font-family="monospace">TILT ' + f1(last) + '°</text>';
    if (st.clamp) s += '<text x="10" y="372" text-anchor="start" fill="#ffb45c" font-size="18" font-weight="900" font-family="monospace">CLAMP: ' + (st.lastRun && st.lastRun.clamp ? 'LOCKED 0 TO 3 S' : 'LOCKED') + '</text>';
    /* trace */
    const X0 = 250, Y0 = 290, W = 360, H = 210, SC = H / 2 / 50;
    s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#9ed8ff" stroke-width="2"/>';
    s += '<line x1="' + X0 + '" y1="' + (Y0 - H / 2) + '" x2="' + (X0 + W) + '" y2="' + (Y0 - H / 2) + '" stroke="#3b6a99" stroke-width="2" stroke-dasharray="6 6"/>';
    s += '<line x1="' + X0 + '" y1="' + (Y0 + H / 2) + '" x2="' + (X0 + W) + '" y2="' + (Y0 + H / 2) + '" stroke="#3b6a99" stroke-width="1"/>';
    [-45, 0, 45].forEach(v => { s += '<text x="' + (X0 - 8) + '" y="' + (Y0 - v * SC + 5) + '" text-anchor="end" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">' + v + '°</text>'; });
    [0, 3, 6, 9, 12].forEach(t => { s += '<text x="' + (X0 + t / T_END * W) + '" y="' + (Y0 + H / 2 + 24) + '" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">' + t + '</text>'; });
    s += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + H / 2 + 48) + '" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">TIME (SECONDS)</text>';
    if (st.clamp) { const xc = X0 + CLAMP_T / T_END * W; s += '<line x1="' + xc + '" y1="' + (Y0 - H / 2) + '" x2="' + xc + '" y2="' + (Y0 + H / 2) + '" stroke="#ffb45c" stroke-width="2" stroke-dasharray="4 4"/><text x="' + (xc + 5) + '" y="' + (Y0 - H / 2 + 16) + '" fill="#ffb45c" font-size="18" font-weight="900" font-family="monospace">CLAMP RELEASES</text>'; }
    if (sim) {
      const path = sim.pts.map((p, i) => (i ? 'L' : 'M') + (X0 + p[0] / T_END * W).toFixed(1) + ',' + (Y0 - Math.max(-50, Math.min(50, p[1])) * SC).toFixed(1)).join(' ');
      s += '<path d="' + path + '" fill="none" stroke="' + (sim.fell ? '#ff7e75' : '#ffe09c') + '" stroke-width="3"/>';
    } else {
      s += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 - 20) + '" text-anchor="middle" fill="#8fb0d6" font-size="18" font-weight="800" font-family="monospace">PRESS RUN THE HOP</text>';
    }
    const msg = !sim ? '' : sim.fell ? '✗ FELL OVER (PAST 45°)' : (sim.swing > 3 ? 'STILL WOBBLING ±' + f1(sim.swing) + '° · ' : '') + 'END TILT ' + f1(sim.end) + '°' + ' · LARGEST TILT ' + f1(sim.maxAfter) + '°';
    s += '<text x="320" y="530" text-anchor="middle" fill="' + (sim && (sim.fell || Math.abs(sim.end) > 1 || sim.swing > 3) ? '#ffb0aa' : '#7bffbe') + '" font-size="18" font-weight="900" font-family="monospace">' + msg + '</text>';
    s += '</svg>';
    return s;
  }

  /* ===== TOY 13B MODEL: 2-of-3 voting ===== */
  function gyros(st) {
    const t = st.truth;
    const g = [t + 0.2 * 0 + 0.0, t, t];
    /* small honest scatter: #1 reads +0.0? Rev 2: #1 and #3 read 0.2° when upright. Use ±0.0 offsets; upright reading 0.2 shown as truth + 0.2 for #1 and #3 when truth 0 */
    const r1 = st.truth === 0 ? 0.2 : t + 0.1, r3 = st.truth === 0 ? 0.2 : t - 0.1;
    let r2 = st.truth === 0 ? 0.2 : t;
    if (st.lie === 2) r2 = 45;
    const arr = [st.lie === 1 ? 45 : r1, r2, st.lie === 3 ? 45 : r3];
    const sorted = arr.slice().sort((a, b) => a - b);
    const vote = sorted[1];
    const single = arr[1];
    return { arr, vote, single };
  }
  function voteSvg(st) {
    const g = gyros(st);
    let s = '<svg viewBox="0 0 640 540" class="b13-svg" role="img" aria-label="Three gyros on a rocket and their tilt readings, with the 2-of-3 vote">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="34" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">GUIDANCE GYROS · 2-OF-3 VOTE</text>';
    for (let i = 0; i < 3; i++) {
      const x = 30 + i * 200, lying = st.lie === i + 1;
      s += '<rect x="' + x + '" y="60" width="180" height="200" rx="12" fill="' + (lying ? '#3a1a1c' : '#0a1c33') + '" stroke="' + (lying ? '#ff7e75' : '#7fb3ff') + '" stroke-width="3"/>';
      s += '<text x="' + (x + 90) + '" y="96" text-anchor="middle" fill="#cfe6ff" font-size="20" font-weight="900" font-family="monospace">GYRO #' + (i + 1) + '</text>';
      s += '<circle cx="' + (x + 90) + '" cy="150" r="34" fill="#123a5c" stroke="#9ed8ff" stroke-width="3"/>';
      s += '<line x1="' + (x + 90) + '" y1="150" x2="' + ((x + 90) + 30 * Math.sin(g.arr[i] * Math.PI / 180)) + '" y2="' + (150 - 30 * Math.cos(g.arr[i] * Math.PI / 180)) + '" stroke="#ffe09c" stroke-width="4"/>';
      s += '<text x="' + (x + 90) + '" y="225" text-anchor="middle" fill="' + (lying ? '#ffb0aa' : '#fff') + '" font-size="30" font-weight="900" font-family="monospace">' + f1(g.arr[i]) + '°</text>';
      s += '<text x="' + (x + 90) + '" y="250" text-anchor="middle" fill="#ffb0aa" font-size="18" font-weight="900" font-family="monospace">' + (lying ? 'LYING SENSOR' : '') + '</text>';
    }
    s += '<text x="320" y="300" text-anchor="middle" fill="#ffe09c" font-size="18" font-weight="900" font-family="monospace">TRUE TILT ' + f1(st.truth) + '°</text>';
    const useVote = st.voteMode === 'vote';
    const used = useVote ? g.vote : g.single;
    const bad = Math.abs(used - st.truth) > 2;
    s += '<rect x="30" y="320" width="280" height="190" rx="12" fill="#061224" stroke="' + (Math.abs(g.single - st.truth) > 2 ? '#ff7e75' : '#2c537a') + '" stroke-width="3"/>';
    s += '<text x="170" y="356" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">TRUST GYRO #2 ALONE</text>';
    s += '<text x="170" y="420" text-anchor="middle" fill="' + (Math.abs(g.single - st.truth) > 2 ? '#ffb0aa' : '#7bffbe') + '" font-size="40" font-weight="900" font-family="monospace">' + f1(g.single) + '°</text>';
    s += '<text x="170" y="470" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">' + (Math.abs(g.single - st.truth) > 2 ? '✗ STEERS ON A LIE' : '✓ MATCHES TRUE TILT') + '</text>';
    s += '<rect x="330" y="320" width="280" height="190" rx="12" fill="#061224" stroke="' + (Math.abs(g.vote - st.truth) > 2 ? '#ff7e75' : '#48e09b') + '" stroke-width="3"/>';
    s += '<text x="470" y="356" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">2-OF-3 VOTE (MIDDLE VALUE)</text>';
    s += '<text x="470" y="420" text-anchor="middle" fill="' + (Math.abs(g.vote - st.truth) > 2 ? '#ffb0aa' : '#7bffbe') + '" font-size="40" font-weight="900" font-family="monospace">' + f1(g.vote) + '°</text>';
    s += '<text x="470" y="470" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">' + (Math.abs(g.vote - st.truth) > 2 ? '✗ WRONG' : '✓ OUTVOTES ONE LYING SENSOR') + '</text>';
    s += '</svg>';
    return s;
  }

  /* ===== TOY 13C MODEL: sample rate and aliasing =====
     True wobble: sine at f Hz. Sampled at f_s samples per second. The sampled points also lie on a ghost wobble at |f − f_s| Hz
     (and other repeats); when f_s < 2·f the ghost is slower than the true wobble: aliasing. */
  function aliasInfo(st) {
    let best = st.wob;
    for (let k = -3; k <= 3; k++) { const a = Math.abs(st.wob - k * st.fs); if (a < best) best = a; }
    return { ghost: best, alias: st.fs < 2 * st.wob };
  }
  function aliasSvg(st) {
    const info = aliasInfo(st);
    const X0 = 60, W = 550, Y0 = 200, A = 80, T = 4;
    const px = t => X0 + t / T * W, py = v => Y0 - v * A;
    let s = '<svg viewBox="0 0 640 540" class="b13-svg" role="img" aria-label="A true wobble curve with sampled points, and the ghost wobble the samples trace when sampling is too slow">';
    s += '<rect x="0" y="0" width="640" height="540" fill="#050f20"/>';
    s += '<text x="320" y="34" text-anchor="middle" fill="#9ed8ff" font-size="20" font-weight="900" font-family="monospace">TRUE WOBBLE AND SAMPLED POINTS</text>';
    s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#3b6a99" stroke-width="2"/>';
    let path = '';
    for (let t = 0; t <= T + 1e-9; t += 0.01) path += (path ? 'L' : 'M') + px(t).toFixed(1) + ',' + py(Math.sin(2 * Math.PI * st.wob * t)).toFixed(1) + ' ';
    s += '<path d="' + path + '" fill="none" stroke="#7fb3ff" stroke-width="3"/>';
    const n = Math.round(st.fs * T);
    const sp = [];
    for (let k = 0; k <= n; k++) { const t = k / st.fs; if (t > T + 1e-9) break; sp.push([t, Math.sin(2 * Math.PI * st.wob * t)]); }
    if (info.alias && sp.length > 1) s += '<polyline points="' + sp.map(p => px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1)).join(' ') + '" fill="none" stroke="#ff7e75" stroke-width="3" stroke-dasharray="8 5"/>';
    sp.forEach(p => { s += '<circle cx="' + px(p[0]).toFixed(1) + '" cy="' + py(p[1]).toFixed(1) + '" r="6" fill="#ffe09c" stroke="#fff" stroke-width="1.5"/>'; });
    [0, 1, 2, 3, 4].forEach(t => { s += '<text x="' + px(t) + '" y="' + (Y0 + A + 30) + '" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">' + t + ' s</text>'; });
    s += '<rect x="40" y="350" width="270" height="26" rx="6" fill="#0a1c33"/><line x1="50" y1="363" x2="80" y2="363" stroke="#7fb3ff" stroke-width="4"/><text x="90" y="369" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">TRUE WOBBLE</text>';
    s += '<circle cx="322" cy="363" r="6" fill="#ffe09c"/><text x="345" y="369" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">SAMPLED POINTS</text>';
    s += '<line x1="514" y1="363" x2="538" y2="363" stroke="#ff7e75" stroke-width="4" stroke-dasharray="8 5"/><text x="538" y="369" fill="#cfe6ff" font-size="18" font-weight="800" font-family="monospace">GHOST</text>';
    s += '<rect x="40" y="395" width="560" height="125" rx="12" fill="#061224" stroke="' + (info.alias ? '#ff7e75' : '#48e09b') + '" stroke-width="3"/>';
    s += '<text x="320" y="424" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">WOBBLE ' + f1(st.wob) + ' HZ · SAMPLE RATE ' + f1(st.fs) + ' HZ</text>';
    s += '<text x="320" y="450" text-anchor="middle" fill="#cfe6ff" font-size="18" font-weight="900" font-family="monospace">' + f1(st.fs / st.wob) + ' SAMPLES PER WOBBLE</text>';
    s += '<text x="320" y="476" text-anchor="middle" fill="#ffe09c" font-size="18" font-weight="900" font-family="monospace">NEEDS MORE THAN 2 PER WOBBLE (ABOVE ' + f1(2 * st.wob) + ' HZ)</text>';
        s += '<text x="320" y="506" text-anchor="middle" fill="' + (info.alias ? '#ffb0aa' : '#7bffbe') + '" font-size="19" font-weight="900" font-family="monospace">' + (info.alias ? '✗ ALIASING · SAMPLES TRACE A GHOST WOBBLE AT ' + f1(info.ghost) + ' HZ' : '✓ ENOUGH SAMPLES · NO GHOST WOBBLE') + '</text>';
    s += '</svg>';
    return s;
  }

  /* ===== SCREEN ===== */
  GH.screen('b13', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'b13-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b13/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/b13/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('b13', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      /* nominal −3 parts (Rev 2: parts −3), once per playthrough */
      if (!st.partsPaid) { const b = GH.state(); GH.saveState({ time: b.time, mat: Math.max(0, b.mat - 3) }); st.partsPaid = true; saveSt(st); }

      /* ===== STEP 1: 20 M TETHERED TEST HOP ===== */
      if (n === 1) {
        const S = D.stage1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div><div class="b13-fact">' + E(S.fact) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b13s1r">' + S.lines.map(lineHTML).join('') + '</div></div></div>';
        setNext(true, 'Start with P: the crawl.');
        bindScroll($('#b13s1r')); wireSpeech(F.body); leftScroll(F.body);
        sfx('roar', { vol: 0.5 }); setTimeout(() => sfx('alarm', { vol: 0.35 }), 1200);
        return;
      }

      /* ===== STEP 2 & 3: TOY 13A PID BALANCE LAB ===== */
      if (n === 2 || n === 3) {
        const S2 = D.stage2, S3 = D.stage3;
        const isWind = n === 3;
        if (isWind && !st.s3init) { st.s3init = true; if (st.kp < 7) st.kp = 8; if (st.kd < 2) st.kd = 2; saveSt(st); } /* step 3 starts from a tuned P and D so the windup and anti-windup runs can be compared (assumption) */
        let sim = st.lastRun && st.lastRun.step === n ? pidSim(st.lastRun) : null;
        function controls() {
          let h = '';
          h += '<div class="b13-ctl"><label class="b13-sl" for="b13kp"><span>P · PROPORTIONAL GAIN K_p (0 TO 10)</span><b>' + f1(st.kp) + '</b></label><input type="range" id="b13kp" min="0" max="10" step="0.5" value="' + st.kp + '" aria-label="Proportional gain 0 to 10"></div>';
          h += '<div class="b13-ctl"><label class="b13-sl" for="b13kd"><span>D · DERIVATIVE GAIN K_d (0 TO 5)</span><b>' + f1(st.kd) + '</b></label><input type="range" id="b13kd" min="0" max="5" step="0.1" value="' + st.kd + '" aria-label="Derivative gain 0 to 5"></div>';
          if (isWind) {
            h += '<div class="b13-ctl"><label class="b13-sl" for="b13ki"><span>I · INTEGRAL GAIN K_i (0 TO 5 · MAX = 5)</span><b>' + f1(st.ki) + '</b></label><input type="range" id="b13ki" min="0" max="5" step="0.1" value="' + st.ki + '" aria-label="Integral gain 0 to 5"></div>';
            h += '<div class="b8-row b13-togs"><button type="button" class="b8-btn' + (st.lean ? ' on' : '') + '" id="b13lean">' + (st.lean ? '✓ ' : '') + 'STEADY LEAN</button>' +
              '<button type="button" class="b8-btn' + (st.clamp ? ' on' : '') + '" id="b13clamp">' + (st.clamp ? '✓ ' : '') + 'CLAMP LOCKED (0 TO 3 S)</button>' +
              '<button type="button" class="b8-btn' + (st.anti ? ' on' : '') + '" id="b13anti">' + (st.anti ? '✓ ' : '') + 'ANTI-WINDUP</button></div>';
          }
          h += '<div class="b8-row"><button type="button" class="b8-btn pri" id="b13run">▶ RUN THE HOP</button></div>';
          h += '<div class="b13-eq"><span class="b13-eql">u = K_p · e + K_i · ∫e dt + K_d · de/dt</span><span class="b13-eqs">e = error = target tilt (0°) − measured tilt</span></div>';
          if (!isWind) h += '<div class="b13-tried" id="b13pstat">' + (st.ranP ? '✓ ' : '○ ') + 'P run · ' + (st.ranPD ? '✓ ' : '○ ') + 'PD run (D above 0)</div>';
          else h += '<div class="b13-tried" id="b13wstat">' + (st.ranPID ? '✓ ' : '○ ') + 'PID run with I · ' + (st.windupSeen ? '✓ ' : '○ ') + 'windup seen (clamp locked, I at MAX) · ' + (st.antiSeen ? '✓ ' : '○ ') + 'anti-windup tried</div>';
          return h;
        }
        function draw() {
          const head = isWind ? S3.yo : null;
          F.body.innerHTML = '<div class="b8-grid wide b13-toy"><div class="b8-col"><div class="b13-svgwrap" id="b13pid">' + pidSvg(st, sim, isWind ? 'TOY 13A · PID BALANCE LAB · INTEGRAL & WINDUP' : 'TOY 13A · PID BALANCE LAB · P → PD') + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b13sr">' +
            '<div class="b8-box" id="b13pidctl"><div class="b8-hd"><span>TOY 13A · PID BALANCE LAB</span><span>' + (isWind ? 'I &amp; WINDUP' : 'CRAWL, WALK') + '</span></div>' + controls() + '</div>' +
            (isWind ? lineHTML(S3.yo) : lineHTML(S2.dad) + '<div class="b13-dadcard">★ ' + E(S2.card) + '</div>' + S2.lines.map(lineHTML).join('')) +
            '<p class="b8-sub">' + E(isWind ? S3.toyPlay : S2.toyPlay) + '</p>' +
            (isWind && st.windupSeen ? lineHTML(S3.windup) : '') + (isWind && st.antiSeen ? lineHTML(S3.avi) : '') +
            '</div></div></div>';
          wire(); check(); bindScroll($('#b13sr')); wireSpeech(F.body);
        }
        function check() {
          if (!isWind) { const ok = st.ranP && st.ranPD; setNext(ok, ok ? 'P and PD tried — now the Integral.' : 'Run the hop with P alone, then add D and run it again.'); }
          else { const ok = st.ranPID && st.windupSeen && st.antiSeen; setNext(ok, ok ? 'Windup seen and tamed — now the gyros.' : 'Run PID with I, then see windup (clamp locked, I at MAX), then try anti-windup.'); }
        }
        function run() {
          const o = { kp: st.kp, kd: st.kd, ki: isWind ? st.ki : 0, lean: isWind && st.lean, clamp: isWind && st.clamp, anti: isWind && st.anti };
          sim = pidSim(o);
          st.lastRun = Object.assign({ step: n }, o);
          if (!isWind) { if (st.kd > 0) st.ranPD = true; else st.ranP = true; }
          else {
            if (st.ki > 0) st.ranPID = true;
            if (st.clamp && st.ki >= 5 && !st.anti) { st.windupSeen = true; }
            if (st.clamp && st.ki >= 5 && st.anti) st.antiSeen = true;
          }
          saveSt(st); sfx(sim.fell ? 'alarm' : 'ok', { vol: 0.4 }); draw();
        }
        function wire() {
          [['#b13kp', 'kp'], ['#b13kd', 'kd'], ['#b13ki', 'ki']].forEach(([s, k]) => { const el = $(s); if (el) el.oninput = () => { st[k] = +el.value; saveSt(st); const b = el.parentElement.querySelector('b'); if (b) b.textContent = f1(st[k]); }; });
          [['#b13lean', 'lean'], ['#b13clamp', 'clamp'], ['#b13anti', 'anti']].forEach(([s, k]) => { const el = $(s); if (el) el.onclick = () => { st[k] = !st[k]; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          const r = $('#b13run'); if (r) r.onclick = run;
        }
        if (!isWind) {
          if (!st.dadSeen) { st.dadSeen = true; saveSt(st); if (GH.fileNotes) GH.fileNotes(['b13_dad_crawl'], true); }
          hook.A.plug = () => { st.ranP = true; st.ranPD = true; st.kd = 1.5; saveSt(st); draw(); };
        } else hook.A.plug = () => { st.ki = 5; st.ranPID = true; st.windupSeen = true; st.antiSeen = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 4: TOY 13B 2-OF-3 VOTING ===== */
      if (n === 4) {
        const S = D.stage4;
        function controls() {
          let h = '<div class="b13-ctl"><label class="b13-sl" for="b13truth"><span>TRUE TILT (−10° TO 10°)</span><b>' + f1(st.truth) + '°</b></label><input type="range" id="b13truth" min="-10" max="10" step="0.5" value="' + st.truth + '" aria-label="True tilt minus 10 to 10 degrees"></div>';
          h += '<div class="b13-seg"><span class="b13-sl">MAKE A GYRO LIE (READS 45°)</span><div class="b8-row">' + [0, 1, 2, 3].map(k => '<button type="button" class="b8-btn' + ((st.lie || 0) === k ? ' on' : '') + '" data-lie="' + k + '">' + (k === 0 ? 'NONE' : 'GYRO #' + k) + '</button>').join('') + '</div></div>';
          h += '<div class="b13-tried" id="b13vstat">' + (st.lieSeen ? '✓ ' : '○ ') + 'lying gyro seen · ' + (st.voted ? '✓ ' : '○ ') + 'tilt changed</div>';
          return h;
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b13-toy"><div class="b8-col"><div class="b13-svgwrap" id="b13vote">' + voteSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b13sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box" id="b13votectl"><div class="b8-hd"><span>TOY 13B · 2-OF-3 VOTING</span><span>THREE GYROS</span></div>' + controls() + '</div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          const tr = $('#b13truth'); if (tr) tr.oninput = () => { st.truth = +tr.value; st.voted = true; saveSt(st); draw(); };
          $$('[data-lie]').forEach(b => { b.onclick = () => { const k = +b.dataset.lie; st.lie = k || null; if (k) st.lieSeen = true; saveSt(st); sfx(k ? 'glitch' : 'tap', { vol: 0.5 }); draw(); }; });
          check(); bindScroll($('#b13sr')); wireSpeech(F.body);
        }
        function check() { const ok = st.lieSeen && st.voted; setNext(ok, ok ? 'Voting checked — now the sample rate.' : 'Make one gyro lie, and change the true tilt.'); }
        hook.A.plug = () => { st.lie = 2; st.lieSeen = true; st.voted = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 5: TOY 13C SAMPLE RATE & ALIASING ===== */
      if (n === 5) {
        const S = D.stage5;
        function controls() {
          return '<div class="b13-ctl"><label class="b13-sl" for="b13wob"><span>WOBBLE FREQUENCY (0.5 TO 4 HZ)</span><b>' + f1(st.wob) + ' Hz</b></label><input type="range" id="b13wob" min="0.5" max="4" step="0.5" value="' + st.wob + '" aria-label="Wobble frequency 0.5 to 4 Hz"></div>' +
            '<div class="b13-ctl"><label class="b13-sl" for="b13fs"><span>SAMPLE RATE (1 TO 20 HZ)</span><b>' + f1(st.fs) + ' Hz</b></label><input type="range" id="b13fs" min="1" max="20" step="0.5" value="' + st.fs + '" aria-label="Sample rate 1 to 20 Hz"></div>' +
            '<div class="b13-eq"><span class="b13-eql">ghost frequency = |f_wobble − k · f_sample|</span><span class="b13-eqs">Aliasing starts when the sample rate falls below twice the wobble frequency.</span></div>' +
            '<div class="b13-tried" id="b13sstat">' + (st.aliasSeen ? '✓ ' : '○ ') + 'aliasing seen · ' + (st.sampTried ? '✓ ' : '○ ') + 'sample rate changed</div>';
        }
        function draw() {
          F.body.innerHTML = '<div class="b8-grid wide b13-toy"><div class="b8-col"><div class="b13-svgwrap" id="b13alias">' + aliasSvg(st) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b13sr">' + S.lines.map(lineHTML).join('') +
            '<div class="b8-box" id="b13aliasctl"><div class="b8-hd"><span>TOY 13C · SAMPLE RATE &amp; ALIASING</span><span>GHOST WOBBLE</span></div>' + controls() + '</div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p></div></div></div>';
          [['#b13fs', 'fs'], ['#b13wob', 'wob']].forEach(([s, k]) => { const el = $(s); if (el) el.oninput = () => { st[k] = +el.value; if (k === 'fs') st.sampTried = true; if (aliasInfo(st).alias) st.aliasSeen = true; saveSt(st); draw(); }; });
          check(); bindScroll($('#b13sr')); wireSpeech(F.body);
        }
        function check() { const ok = st.aliasSeen && st.sampTried; setNext(ok, ok ? 'Aliasing seen — a reminder is about to play.' : 'Lower the sample rate until the ghost wobble appears.'); }
        hook.A.plug = () => { st.fs = 20; st.sampTried = true; st.aliasSeen = true; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 6: J-MOM3 REMINDER + SCHEDULER FIX ===== */
      if (n === 6) {
        const S = D.stage6;
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) +
            '<div class="b8-sfx">' + E(S.sfxCue) + '</div>' +
            '<div class="b13-board" id="b13queue"><div class="b13-boardhd">SCHEDULER QUEUE · COMM_RELAY_SLOT_09</div>' +
            S.queue.map(q => '<div class="b13-boardrow"><span><b>' + E(q[0]) + '</b> ' + E(q[1]) + '</span><b class="' + (st.flushed ? 'st-reduced' : 'st-open') + '">' + (st.flushed ? 'CLEARED' : E(q[2])) + '</b></div>').join('') + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b13s6r">' + lineHTML(S.mom) + S.lines.map(lineHTML).join('') +
            '<div class="b8-row"><button type="button" class="b8-btn' + (st.flushed ? '' : ' pri') + '" id="b13flush"' + (st.flushed ? ' disabled' : '') + '>' + E(S.flushBtn) + '</button></div>' +
            (st.flushed ? '<div class="b13-lock ok" id="b13flushdone">' + E(S.flushDone) + '</div>' : '') + '</div></div></div>';
          $('#b13flush').onclick = () => { st.flushed = true; saveSt(st); sfx('wipe', { vol: 0.6 }); draw(); };
          setNext(st.flushed, st.flushed ? 'Queue flushed — choose the gyro trade-off.' : 'Press FLUSH & RESET QUEUE.');
          bindScroll($('#b13s6r')); wireSpeech(F.body); leftScroll(F.body);
        }
        hook.A.plug = () => { st.flushed = true; saveSt(st); draw(); };
        draw();
        sfx('chime', { vol: 0.5 });
        return;
      }

      /* ===== STEP 7: TRADE-OFF ===== */
      if (n === 7) {
        const S = D.stage7;
        function draw(openPopup) {
          const cur = S.options.find(o => o.k === st.plan);
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML(S.badgeTop, S.badgeSub) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b13s7r"><div class="b8-hd"><span>TRADE-OFF · GUIDANCE GYROS</span><span>RISK CARD R-12</span></div>' +
            lineHTML(S.kay) +
            '<div class="b8-trade">' + S.options.map(o => '<button type="button" class="b8-opt' + (st.plan === o.k ? ' sel' : '') + '" data-plan="' + o.k + '"' + (st.committed ? ' disabled' : '') + '><div class="ohd b13-ohd"><span class="b13-oname">' + E(String(o.name).split(' · ')[0]) + '</span><span class="otag b13-otag">' + String(o.cost).split(' · ').map(E).join('<br>') + '</span><span class="b13-osub">' + E(String(o.name).split(' · ').slice(1).join(' · ')) + '</span></div><div class="osum">' + E(o.desc) + '</div></button>').join('') + '</div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="b13commit"' + (st.committed ? ' disabled' : '') + '>' + (st.committed ? 'BUILD COMMITTED ✓' : 'COMMIT BUILD') + '</button>' +
            (st.committed ? '<button type="button" class="b8-btn" id="b13vrisk">VIEW RISK CARD</button>' : '') + '</div>' +
            (st.committed && cur ? '<div class="' + (cur.k === 'A' ? 'b8-green' : 'b13-amber') + '" id="b13cstat">✓ COMMITTED ' + E(cur.name) + (cur.k === 'A' ? ' · R-12 “Single/dual-sensor guidance vulnerability” OPEN → REDUCED · −1 board.' : ' · R-12 “Single/dual-sensor guidance vulnerability” stays OPEN.') + '</div>' : '') +
            '</div></div></div>';
          $$('[data-plan]').forEach(b => { b.onclick = () => { if (st.committed) return; st.plan = b.dataset.plan; saveSt(st); sfx('tap', { vol: 0.5 }); draw(); }; });
          $('#b13commit').onclick = () => {
            if (!st.plan) { sfx('beep'); setNext(false, 'Pick Option A or B first.'); return; }
            st.committed = true;
            const o = S.options.find(x => x.k === st.plan);
            if (o.k === 'A' && !st.boardPaid) { const b = GH.state(); GH.saveState({ time: b.time, mat: Math.max(0, b.mat - 1) }); st.boardPaid = true; }
            if (o.k === 'B' && st.boardPaid) { const b = GH.state(); GH.saveState({ time: b.time, mat: b.mat + 1 }); st.boardPaid = false; }
            saveSt(st);
            if (GH.addRisk) GH.addRisk(o.card);
            sfx('ok'); draw(true);
          };
          if ($('#b13vrisk')) $('#b13vrisk').onclick = () => { const o = S.options.find(x => x.k === st.plan); if (o && GH.openRiskPopup) GH.openRiskPopup(o.card); };
          if (openPopup && cur && GH.openRiskPopup) GH.openRiskPopup(cur.card);
          setNext(!!st.committed, st.committed ? 'Build committed — file your Got It notes.' : 'Choose a gyro plan and commit it.');
          bindScroll($('#b13s7r')); wireSpeech(F.body); leftScroll(F.body);
        }
        hook.A.plug = () => { if (!st.committed) { st.plan = st.plan || 'A'; saveSt(st); $('#b13commit').click(); } };
        draw(false);
        return;
      }

      /* ===== STEP 8: GOT IT + MORE FOR MY NOTES ===== */
      if (n === 8) {
        const S = D.stage8;
        let showMore = false;
        const card = (q, picked, prefix) => '<div class="b8-qlist" data-q="' + E(prefix) + '">' + q.opts.map((o, idx) =>
          '<button type="button" class="b8-qopt ' + (picked ? 'revealed ' + (o.right ? 'right' : (o.id === picked ? 'wrong' : '')) : '') + '" data-oid="' + E(o.id) + '" data-idx="' + idx + '">' + U(o.text) +
          (picked ? '<div class="b8-qwhy"><span class="b8-qtag">' + E(o.tag) + '</span>' + U(o.why) + '</div>' : '') + '</button>').join('') + '</div>';
        function draw() {
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="b13s8l">' +
            '<div class="b8-line kay b13-line"><div class="b13-who"><span>GOT IT · BUILD 13</span>' + sayBtn(S.introVoice) + '</div><p class="b8-txt">' + E(S.gotIt.prompt) + '</p></div>' +
            card(S.gotIt, st.gotIt, 'gotit') +
            '<div class="b8-row"><button type="button" class="b8-btn" id="b13mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (2 CONCEPTS)') + '</button></div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="b13s8r">' + (showMore ? S.moreNotes.map(mn => '<div class="b8-box"><div class="b8-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div><p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' + card(mn, st.mn[mn.id] || null, mn.id) + '</div>').join('')
              : '<div class="b8-box"><div class="b8-hd"><span>OPTIONAL DEEP-DIVE</span><span>2 EXTRA CONCEPTS</span></div><p class="b8-sub">Click <b>MORE FOR MY NOTES</b> for PID roles and voting. Not required to finish Build 13 — every choice shows its explanation, even on a first-try right answer.</p></div>') + '</div></div></div>';
          $$('[data-q="gotit"] .b8-qopt').forEach(b => { b.onclick = () => { st.gotIt = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; });
          S.moreNotes.forEach(mn => { $$('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => { b.onclick = () => { st.mn[mn.id] = b.dataset.oid; saveSt(st); sfx(b.dataset.oid === 'right' ? 'ok' : 'beep'); draw(); }; }); });
          $('#b13mnbtn').onclick = () => { showMore = !showMore; sfx('tap', { vol: 0.5 }); draw(); };
          if (st.gotIt === 'right') { setNext(true, 'Got It filed — continue to the Build 13 wrap.'); if (GH.fileNotes) GH.fileNotes(['b13_gotit'], true); }
          else setNext(false, st.gotIt ? 'Read all four explanations, then tap the Right Principle.' : 'Pick the Right Principle for your Got It notes.');
          wireSpeech(F.body); bindScroll($('#b13s8l')); bindScroll($('#b13s8r'));
        }
        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); draw(); };
        draw();
        return;
      }

      /* ===== STEP 9: WRAP + CODE LAWS #25 & #26 ===== */
      if (n === 9) {
        st.done = true; saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(13);
        sfx('ok');
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('BUILD 13 COMPLETE', 'KEEP IT UPRIGHT · SOL 186') + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="b13s9r"><div class="b8-green" id="b13done">✓ PID TUNED · WINDUP SEEN · 2-OF-3 VOTING CHECKED · ALIASING SEEN · SCHEDULER QUEUE FLUSHED</div>' +
          '<div class="b8-box"><div class="b8-hd"><span>DECRYPTED IN THE CODE</span><span>CODE LAWS #25 &amp; #26</span></div><div class="b8-laws">' +
          D.stage9.laws.map(L => '<div class="b8-law"><div class="lmeta"><span class="lnum">' + E(L.num) + '</span><span class="lname">' + E(L.name) + '</span>' + L.eqs.map(q => '<span class="leq b13-leql">' + E(q) + '</span>').join('') + '</div></div>').join('') +
          '</div></div>' + (GH.eveningStreamHtml ? GH.eveningStreamHtml(13) : '') + '<p class="b8-sub b13-bridge">' + E(D.stage9.bridge) + '</p></div></div></div>';
        setNext(true, 'Build 13 complete! Return to Main Deck.');
        bindScroll($('#b13s9r')); leftScroll(F.body);
      }
    }
  });
})();
