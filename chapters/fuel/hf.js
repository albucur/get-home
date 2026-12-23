/* GET HOME · Leg 3 Interlude: The Human Factor (#/hf/1..7). */
(function () {
  const D = window.GH_HF;
  if (!D || !window.GH) return;
  const E = GH.esc, U = GH.units, TOTAL = D.total;
  const KEY = 'gh.hf';
  const loadSt = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const saveSt = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio) GH.audio.sfx(n, o || { vol: 0.45 }); };
  const isDemo = () => !!(GH.demoOn && GH.demoOn());

  const sayBtn = id => id ? '<button type="button" class="b8-say" data-voice="assets/audio/voice/' + E(id) + '.mp3">▶ LISTEN</button>' : '';
  const lineHTML = l => '<div class="b8-line ' + E(l.k || 'avi') + '"><div class="b8-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + U(l.text) + '</p></div>';
  const artHTML = (key, top, sub) => {
    const a = D.art[key];
    return '<div class="b8-art b10-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>';
  };

  function wireSpeech(root) {
    root.querySelectorAll('.b8-say').forEach(btn => {
      btn.onclick = () => {
        if (!GH.audio) return;
        btn.disabled = true;
        GH.audio.voice(btn.dataset.voice).finally(() => { btn.disabled = false; });
      };
    });
  }
  function bindScroll(sc) {
    if (!sc || !GH.scroller) return;
    GH.scroller(sc);
  }

  function swissSvg(fixes) {
    const slices = D.s5.slices;
    const allBlocked = slices.every(sl => !!fixes[sl.id]);
    const anyBlocked = slices.some(sl => !!fixes[sl.id]);
    const xs = [130, 250, 370, 490];
    const holeY = 205;
    let stopX = 604;
    for (let i = 0; i < slices.length; i++) {
      if (fixes[slices[i].id]) { stopX = xs[i] - 24; break; }
    }
    const travelDist = Math.max(40, stopX - 30);
    const dur = (travelDist / 260).toFixed(2) + 's';
    let g = '<svg class="hf-svg" viewBox="0 0 640 420" role="img" aria-label="Animated Swiss Cheese Model of four aligned risk slices">';
    g += '<defs>';
    g += '<filter id="hfGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    g += '<linearGradient id="hfBeam" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#ff3b30"/><stop offset="70%" stop-color="#ff6b57"/><stop offset="100%" stop-color="#ffd166"/></linearGradient>';
    g += '</defs>';
    g += '<rect width="640" height="420" fill="#050f20"/>';
    g += '<text x="320" y="30" text-anchor="middle" font-family="monospace" font-size="18" font-weight="900" fill="#cfe6ff">SWISS CHEESE STACK · ' + (allBlocked ? 'ALL BARRIERS ALIGNED SAFE' : (anyBlocked ? 'CHAIN BROKEN · KEEP SHIFTING' : 'HOLES ALIGNED — HAZARD PASSES')) + '</text>';

    // Draw the 4 cheese slices first (with varied Swiss-cheese holes of different sizes; solid cheese always blocks holeY when shifted!)
    const extraHoles = [
      // Slice 1 (shifts UP dy=-56 -> y=242..280 must stay solid)
      [{ dx: -8, y: 112, r: 5 }, { dx: 9, y: 132, r: 9 }, { dx: -7, y: 162, r: 7 }, { dx: 10, y: 180, r: 4 }, { dx: -9, y: 292, r: 8 }, { dx: 8, y: 304, r: 5 }],
      // Slice 2 (shifts DOWN dy=+56 -> y=130..168 must stay solid)
      [{ dx: 8, y: 108, r: 7 }, { dx: -9, y: 116, r: 4 }, { dx: -8, y: 242, r: 9 }, { dx: 10, y: 262, r: 5 }, { dx: -6, y: 286, r: 10 }, { dx: 9, y: 304, r: 6 }],
      // Slice 3 (shifts UP dy=-56 -> y=242..280 must stay solid)
      [{ dx: 7, y: 110, r: 8 }, { dx: -10, y: 138, r: 5 }, { dx: 8, y: 158, r: 10 }, { dx: -7, y: 178, r: 4 }, { dx: 7, y: 294, r: 7 }, { dx: -9, y: 306, r: 5 }],
      // Slice 4 (shifts DOWN dy=+56 -> y=130..168 must stay solid)
      [{ dx: -7, y: 108, r: 6 }, { dx: 9, y: 115, r: 5 }, { dx: 8, y: 244, r: 8 }, { dx: -9, y: 266, r: 6 }, { dx: 6, y: 292, r: 11 }, { dx: -10, y: 305, r: 4 }]
    ];
    slices.forEach((sl, i) => {
      const x = xs[i];
      const shifted = !!fixes[sl.id];
      const dy = shifted ? (i % 2 === 0 ? -56 : 56) : 0;
      const fill = shifted ? 'rgba(47,157,106,0.38)' : 'rgba(245,158,11,0.32)';
      const stroke = shifted ? '#48e09b' : '#fbbf24';
      g += '<g transform="translate(0,' + dy + ')">';
      g += '<rect x="' + (x - 24) + '" y="92" width="48" height="226" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
      extraHoles[i].forEach(h => {
        g += '<circle cx="' + (x + h.dx) + '" cy="' + h.y + '" r="' + h.r + '" fill="#050f20" stroke="' + stroke + '" stroke-width="1.4" opacity="0.88"/>';
      });
      g += '<circle cx="' + x + '" cy="' + holeY + '" r="17" fill="#050f20" stroke="' + stroke + '" stroke-width="2.2"/>';
      g += '</g>';
      g += '<text x="' + x + '" y="394" text-anchor="middle" font-family="monospace" font-size="16" font-weight="800" fill="' + (shifted ? '#7bffbe' : '#ffe09c') + '">SLICE ' + (i + 1) + '</text>';
    });

    // Animated hazard beam + traveling pulses
    g += '<text x="30" y="182" font-family="monospace" font-size="16" font-weight="900" fill="#ff7e75">HAZARD</text>';
    g += '<line x1="30" y1="' + holeY + '" x2="' + stopX + '" y2="' + holeY + '" stroke="url(#hfBeam)" stroke-width="6" stroke-linecap="round" opacity="0.55"/>';
    g += '<line x1="30" y1="' + holeY + '" x2="' + stopX + '" y2="' + holeY + '" stroke="#ff5e57" stroke-width="8" stroke-linecap="round" stroke-dasharray="18 24" filter="url(#hfGlow)">' +
      '<animate attributeName="stroke-dashoffset" from="42" to="0" dur="0.55s" repeatCount="indefinite"/></line>';

    // Two bright hazard bolts streaming left-to-right
    [0, 0.5].forEach(frac => {
      const begin = (parseFloat(dur) * frac).toFixed(2) + 's';
      g += '<circle cx="30" cy="' + holeY + '" r="7" fill="#fff1f0" stroke="#ff3b30" stroke-width="3" filter="url(#hfGlow)">' +
        '<animate attributeName="cx" from="30" to="' + stopX + '" dur="' + dur + '" begin="' + begin + '" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="0;1;1;0.9" keyTimes="0;0.1;0.88;1" dur="' + dur + '" begin="' + begin + '" repeatCount="indefinite"/>' +
        '</circle>';
    });

    if (stopX >= 600) {
      g += '<polygon points="616,' + holeY + ' 594,' + (holeY - 13) + ' 594,' + (holeY + 13) + '" fill="#ff5e57" filter="url(#hfGlow)"/>';
      g += '<circle cx="604" cy="' + holeY + '" r="10" fill="none" stroke="#ff5e57" stroke-width="3">' +
        '<animate attributeName="r" values="8;24;8" dur="1.1s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="0.9;0.15;0.9" dur="1.1s" repeatCount="indefinite"/></circle>';
      g += '<text x="562" y="176" text-anchor="middle" font-family="monospace" font-size="16" font-weight="900" fill="#ff7e75">ACCIDENT!</text>';
    } else {
      // Blocked spark & bounce ring where the hazard hits the solid barrier slice
      g += '<circle cx="' + stopX + '" cy="' + holeY + '" r="9" fill="#48e09b" stroke="#ffffff" stroke-width="2.5" filter="url(#hfGlow)"/>';
      g += '<circle cx="' + stopX + '" cy="' + holeY + '" r="12" fill="none" stroke="#ffd166" stroke-width="3">' +
        '<animate attributeName="r" values="9;24" dur="0.85s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="0.95;0" dur="0.85s" repeatCount="indefinite"/></circle>';
      g += '<line x1="' + stopX + '" y1="' + holeY + '" x2="' + (stopX - 18) + '" y2="' + (holeY - 18) + '" stroke="#ffd166" stroke-width="2.5" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="1;0;1" dur="0.85s" repeatCount="indefinite"/></line>';
      g += '<line x1="' + stopX + '" y1="' + holeY + '" x2="' + (stopX - 18) + '" y2="' + (holeY + 18) + '" stroke="#ffd166" stroke-width="2.5" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="0.2;1;0.2" dur="0.85s" repeatCount="indefinite"/></line>';
      g += '<text x="562" y="176" text-anchor="middle" font-family="monospace" font-size="16" font-weight="900" fill="#7bffbe">BLOCKED ✓</text>';
    }
    g += '</svg>';
    return g;
  }

  GH.screen('hf', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'hf-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/hf/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => {
        const allow = !!ready || isDemo();
        nextBtn.disabled = !allow;
        nextBtn.classList.toggle('pri', allow);
        GH.instr(promptEl, msg || '', !ready);
      };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/hf/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('hf', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      if (n === 1) {
        const S = D.s1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('open', S.badgeTop, S.badgeSub) + '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="hfs1r">' + S.lines.map(lineHTML).join('') + '</div></div></div>';
        setNext(true, 'Start the routine transfer.');
        bindScroll($('#hfs1r')); wireSpeech(F.body);
        return;
      }

      if (n === 2) {
        const S = D.s2;
        if (!st.crunch) st.crunch = { taps: 0, pressure: 48, flow: 62, pings: 0, timer: 45, redHit: false };
        const c = st.crunch;
        function drawC() {
          const vigPct = Math.max(18, 68 - c.taps * 14);
          const vigAlpha = Math.min(0.88, c.taps * 0.24);
          const vigStyle = c.taps > 0 ? 'background:radial-gradient(circle at 50% 82%, rgba(0,0,0,0) ' + vigPct + '%, rgba(2,6,16,' + vigAlpha.toFixed(2) + ') ' + (vigPct + 26) + '%)' : '';
          const pCol = c.pressure >= 85 ? '#ff5e57' : (c.pressure >= 70 ? '#fbbf24' : '#48e09b');
          F.body.innerHTML = '<div class="b8-grid wide"><div class="b8-col"><div class="hf-crunch">' +
            '<div class="hf-vig" style="' + vigStyle + '"></div>' +
            '<div class="hf-gauges">' +
            '<div class="hf-g' + (c.pressure >= 85 ? ' red' : (c.pressure >= 70 ? ' warn' : '')) + '"><small>TANK PRESSURE</small><b>' + c.pressure + ' %</b><div class="hf-bar"><i style="width:' + Math.min(100, c.pressure) + '%;background:' + pCol + '"></i></div></div>' +
            '<div class="hf-g"><small>TRANSFER FLOW</small><b>' + c.flow + ' L/min</b><div class="hf-bar"><i style="width:' + c.flow + '%;background:#5eb8ff"></i></div></div>' +
            '<div class="hf-g"><small>SUNSET CLOCK</small><b>00:' + String(Math.max(0, c.timer)).padStart(2, '0') + '</b></div>' +
            '<div class="hf-g"><small>COMMS PINGS</small><b>' + c.pings + ' ACKED</b></div>' +
            '</div>' +
            '<div class="hf-latch"><span class="hf-lamp"></span><b>PANEL B LATCH · BLINKING YELLOW (' + c.taps + '/3 TAPS)</b></div>' +
            '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="hfs2r">' +
            '<div class="b8-box"><div class="b8-hd"><span>TOY · THE COCKPIT CRUNCH</span><span>TUNNEL VISION</span></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn pri" id="hftap">TAP TO SILENCE YELLOW LIGHT</button>' +
            '<button type="button" class="b8-btn" id="hfping">ACK COMMS PING</button>' +
            '<button type="button" class="b8-btn" id="hfreset">RESET</button></div>' +
            '<p class="b8-sub">' + (c.redHit ? 'Tunnel vision locked onto the blinking light — Tank Pressure crept straight into the RED!' : E(S.toyPlay)) + '</p>' +
            '</div>' + S.lines.map(lineHTML).join('') + '</div></div></div>';
          $('#hftap').onclick = () => {
            c.taps = Math.min(4, c.taps + 1);
            c.pressure = Math.min(98, c.pressure + 16);
            c.timer = Math.max(5, c.timer - 9);
            if (c.pressure >= 85) c.redHit = true;
            saveSt(st); sfx(c.redHit ? 'alarm' : 'beep', { vol: 0.45 }); drawC();
          };
          $('#hfping').onclick = () => {
            c.pings += 1;
            c.pressure = Math.min(98, c.pressure + 10);
            c.timer = Math.max(5, c.timer - 6);
            if (c.pressure >= 85) c.redHit = true;
            saveSt(st); sfx('tap', { vol: 0.45 }); drawC();
          };
          $('#hfreset').onclick = () => { st.crunch = { taps: 0, pressure: 48, flow: 62, pings: 0, timer: 45, redHit: false }; saveSt(st); drawC(); };
          setNext(c.redHit, c.redHit ? 'Pressure is in the red — Yo steps in.' : 'Tap the blinking yellow light to see how tunnel vision hides the pressure climb.');
          bindScroll($('#hfs2r')); wireSpeech(F.body);
        }
        hook.A.plug = () => { st.crunch = { taps: 3, pressure: 96, flow: 62, pings: 1, timer: 18, redHit: true }; saveSt(st); drawC(); };
        drawC();
        return;
      }

      if (n === 3) {
        const S = D.s3;
        function draw3() {
          const vented = !!st.vented;
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('nearmiss', S.badgeTop, S.badgeSub) + (vented ? '<div class="b8-sfx">' + E(S.sfxCue) + '</div>' : '') + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="hfs3r">' + lineHTML(S.yoLine) +
            (!vented ? '<div class="b8-row"><button type="button" class="b8-btn pri" id="hfvent">VENT / STOP TRANSFER</button></div>' : S.afterVent.map(lineHTML).join('')) +
            '</div></div></div>';
          if (!vented) $('#hfvent').onclick = () => { st.vented = true; saveSt(st); sfx('hiss', { vol: 0.55 }); draw3(); };
          setNext(vented, vented ? 'Tank safe — KAY pulls up your own notes.' : 'Hit VENT / STOP TRANSFER to bleed the tank.');
          bindScroll($('#hfs3r')); wireSpeech(F.body);
        }
        hook.A.plug = () => { st.vented = true; saveSt(st); draw3(); };
        draw3();
        return;
      }

      if (n === 4) {
        const S = D.s4;
        if (st.logIdx == null) st.logIdx = 0;
        function draw4() {
          const idx = Math.max(0, Math.min(S.cards.length - 1, st.logIdx | 0));
          const card = S.cards[idx];
          const postit = '<div class="hf-postit-wrap">' +
            '<div class="hf-postit-stack">' +
            '<div class="hf-postit-back b1" aria-hidden="true"></div>' +
            '<div class="hf-postit-back b2" aria-hidden="true"></div>' +
            '<div class="hf-postit" id="hfpostit">' +
            '<div class="hf-postit-hd"><small>' + E(card.tag) + '</small><span>NOTE ' + (idx + 1) + ' OF ' + S.cards.length + '</span></div>' +
            '<p>' + E(card.text) + '</p>' +
            '</div></div>' +
            '<div class="hf-postit-nav">' +
            '<div class="hf-postit-dots">' + S.cards.map((c, i) => '<button type="button" class="hf-pdot' + (i === idx ? ' on' : '') + '" data-pidx="' + i + '">BUILD ' + (i === 0 ? '3' : i === 1 ? '5' : '7') + '</button>').join('') + '</div>' +
            '<button type="button" class="b8-btn pri" id="hfflip">' + (idx < S.cards.length - 1 ? 'FLIP NEXT NOTE ▸' : 'BACK TO NOTE 1 ↺') + '</button>' +
            '</div></div>';
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('open', S.badgeTop, S.badgeSub) + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="hfs4r">' + S.lines.map(lineHTML).join('') +
            postit + lineHTML(S.close) + '</div></div></div>';
          $('#hfflip').onclick = () => { st.logIdx = (idx + 1) % S.cards.length; saveSt(st); sfx('tap', { vol: 0.4 }); draw4(); };
          $$('[data-pidx]').forEach(b => { b.onclick = () => { st.logIdx = +b.dataset.pidx; saveSt(st); sfx('tap', { vol: 0.4 }); draw4(); }; });
          setNext(true, 'Flip through Avi’s Post-it logs, then break the Swiss Cheese chain.');
          bindScroll($('#hfs4r')); wireSpeech(F.body);
        }
        hook.A.plug = () => { st.logIdx = S.cards.length - 1; saveSt(st); draw4(); };
        draw4();
        return;
      }

      if (n === 5) {
        const S = D.s5;
        if (!st.fixes) st.fixes = {};
        function draw5() {
          const count = S.slices.filter(sl => !!st.fixes[sl.id]).length;
          const allOk = count === S.slices.length;
          F.body.innerHTML = '<div class="b8-grid wide"><div class="b8-col"><div class="hf-svgwrap">' + swissSvg(st.fixes) + '</div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="hfs5r">' +
            '<div class="b8-box"><div class="b8-hd"><span>TOY · THE SWISS CHEESE STACK</span><span>' + count + ' OF 4 SHIFTED</span></div>' +
            '<div class="hf-togs">' + S.slices.map(sl => {
              const on = !!st.fixes[sl.id];
              return '<button type="button" class="hf-tog' + (on ? ' on' : '') + '" data-fix="' + sl.id + '"><b>' + (on ? '✓ ' : '') + E(sl.fix) + '</b><span>' + E(sl.name) + '</span></button>';
            }).join('') + '</div>' +
            '<p class="b8-sub">' + E(allOk ? 'Every slice shifted! Multiple independent barriers now stop the chain.' : S.toyPlay) + '</p>' +
            '</div>' + S.lines.map(lineHTML).join('') + '</div></div></div>';
          $$('[data-fix]').forEach(b => {
            b.onclick = () => {
              const id = b.dataset.fix;
              st.fixes[id] = !st.fixes[id];
              saveSt(st); sfx(st.fixes[id] ? 'ok' : 'tap', { vol: 0.45 }); draw5();
            };
          });
          setNext(allOk, allOk ? 'Chain broken — run the two-person checklist with Yo.' : 'Apply all 4 countermeasures to shift every Swiss Cheese slice.');
          bindScroll($('#hfs5r')); wireSpeech(F.body);
        }
        hook.A.plug = () => { st.fixes = { fatigue: true, norm: true, gti: true, check: true }; saveSt(st); draw5(); };
        draw5();
        return;
      }

      if (n === 6) {
        const S = D.s6;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('check', S.badgeTop, S.badgeSub) + '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="hfs6r">' + S.lines.map(lineHTML).join('') +
          '<div class="hf-chklist">' + S.checklist.map(r => '<div class="hf-chkrow"><b>' + E(r.call) + '</b><span>' + E(r.resp) + '</span></div>').join('') + '</div>' +
          '</div></div></div>';
        setNext(true, 'File the Human Factors Risk Card.');
        bindScroll($('#hfs6r')); wireSpeech(F.body);
        return;
      }

      if (n === 7) {
        const S = D.s7;
        if (!st.riskLogged) {
          st.riskLogged = true;
          saveSt(st);
          if (GH.addRisk) GH.addRisk(S.riskCard);
        }
        function draw7() {
          const picked = st.gotIt || null;
          const opt = S.gotIt.opts.find(o => o.k === picked);
          const right = !!(opt && opt.right);
          if (right && !st.done) {
            st.done = true; saveSt(st);
            if (window.PW_STORE && PW_STORE.done) PW_STORE.done('hf');
            if (GH.fileNotes) GH.fileNotes(['hf_gotit'], true);
          }
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="hfs7l">' +
            '<div class="b8-box"><div class="b8-hd"><span>HUMAN FACTORS · AFFECTING DECISION-MAKING</span><span>4 CORE TRAPS</span></div>' +
            '<div class="hf-rgrid">' + S.items.map(it => '<div class="hf-ritem"><b>' + it.n + '. ' + E(it.t) + '</b><span>' + E(it.d) + '</span></div>').join('') + '</div>' +
            '<div class="b8-row" style="margin-top:8px"><button type="button" class="b8-btn" id="hfopenrisk">OPEN RISK CARD POPUP</button></div>' +
            '</div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="hfs7r">' +
            '<div class="b8-box"><div class="b8-hd"><span>GOT IT CHECK</span><span>CRM</span></div>' +
            '<p class="b8-txt" style="margin:4px 0 8px">' + E(S.gotIt.q) + '</p>' +
            S.gotIt.opts.map(o => '<button type="button" class="hf-opt' + (picked === o.k ? (o.right ? ' ok' : ' bad') : '') + '" data-opt="' + o.k + '">' + E(o.txt) + '</button>').join('') +
            (opt ? '<p class="b8-sub" style="margin-top:8px;color:' + (opt.right ? '#7bffbe' : '#ffb0aa') + '">' + E(opt.why) + '</p>' : '') +
            '</div></div></div></div>';
          $('#hfopenrisk').onclick = () => { if (GH.openRiskPopup) GH.openRiskPopup(S.riskCard, { title: 'Human Factors Risk Card' }); };
          $$('[data-opt]').forEach(b => {
            b.onclick = () => {
              st.gotIt = b.dataset.opt; saveSt(st);
              const o2 = S.gotIt.opts.find(x => x.k === st.gotIt);
              sfx(o2 && o2.right ? 'ok' : 'tap', { vol: 0.45 });
              draw7();
            };
          });
          setNext(right, right ? 'Human Factors Risk Card logged — back to Main Deck.' : 'Pick the right CRM principle to complete the interlude.');
          bindScroll($('#hfs7l')); bindScroll($('#hfs7r'));
        }
        hook.A.plug = () => { st.gotIt = 'c'; st.done = true; saveSt(st); draw7(); };
        draw7();
      }
    }
  });
})();
