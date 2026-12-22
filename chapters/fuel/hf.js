/* GET HOME · Leg 3 Interlude: The Human Factor (#/hf/1..7). */
(function () {
  const D = window.GH_HF;
  if (!D || !window.GH) return;
  const E = GH.esc, U = GH.units, TOTAL = D.total;
  const KEY = 'gh.hf';
  const loadSt = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const saveSt = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio) GH.audio.sfx(n, o || { vol: 0.45 }); };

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
    let g = '<svg class="hf-svg" viewBox="0 0 640 420" role="img" aria-label="Swiss Cheese Model of four aligned risk slices">';
    g += '<rect width="640" height="420" fill="#050f20"/>';
    g += '<text x="320" y="30" text-anchor="middle" font-family="monospace" font-size="18" font-weight="900" fill="#cfe6ff">SWISS CHEESE STACK · ' + (allBlocked ? 'ALL BARRIERS ALIGNED SAFE' : (anyBlocked ? 'CHAIN BROKEN · KEEP SHIFTING' : 'HOLES ALIGNED — HAZARD PASSES')) + '</text>';
    const xs = [130, 250, 370, 490];
    const holeY = 205;
    // Draw hazard beam from left (x=28) until first blocked slice
    let stopX = 612;
    for (let i = 0; i < slices.length; i++) {
      if (fixes[slices[i].id]) { stopX = xs[i] - 16; break; }
    }
    g += '<text x="32" y="185" font-family="monospace" font-size="16" font-weight="900" fill="#ff7e75">HAZARD</text>';
    g += '<line x1="30" y1="' + holeY + '" x2="' + stopX + '" y2="' + holeY + '" stroke="#ff5e57" stroke-width="8" stroke-linecap="round"/>';
    if (stopX >= 610) {
      g += '<polygon points="614,' + holeY + ' 596,' + (holeY - 12) + ' 596,' + (holeY + 12) + '" fill="#ff5e57"/>';
      g += '<text x="560" y="185" text-anchor="middle" font-family="monospace" font-size="16" font-weight="900" fill="#ff7e75">ACCIDENT!</text>';
    } else {
      g += '<circle cx="' + stopX + '" cy="' + holeY + '" r="11" fill="#48e09b" stroke="#fff" stroke-width="2"/>';
      g += '<text x="560" y="185" text-anchor="middle" font-family="monospace" font-size="16" font-weight="900" fill="#7bffbe">BLOCKED ✓</text>';
    }
    slices.forEach((sl, i) => {
      const x = xs[i];
      const shifted = !!fixes[sl.id];
      const dy = shifted ? (i % 2 === 0 ? -54 : 54) : 0;
      const fill = shifted ? 'rgba(47,157,106,0.34)' : 'rgba(245,158,11,0.30)';
      const stroke = shifted ? '#48e09b' : '#fbbf24';
      g += '<g transform="translate(0,' + dy + ')">';
      g += '<rect x="' + (x - 22) + '" y="92" width="44" height="226" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
      g += '<circle cx="' + x + '" cy="' + holeY + '" r="16" fill="#050f20" stroke="' + stroke + '" stroke-width="2"/>';
      g += '</g>';
      g += '<text x="' + x + '" y="392" text-anchor="middle" font-family="monospace" font-size="16" font-weight="800" fill="' + (shifted ? '#7bffbe' : '#ffe09c') + '">SLICE ' + (i + 1) + '</text>';
    });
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
      const setNext = (ready, msg) => { nextBtn.disabled = !ready; nextBtn.classList.toggle('pri', !!ready); GH.instr(promptEl, msg || '', !ready); };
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
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('open', S.badgeTop, S.badgeSub) + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="hfs4r">' + S.lines.map(lineHTML).join('') +
          '<div class="hf-cards">' + S.cards.map(c => '<div class="hf-card"><small>' + E(c.tag) + '</small><p>' + E(c.text) + '</p></div>').join('') + '</div>' +
          lineHTML(S.close) + '</div></div></div>';
        setNext(true, 'Break the Swiss Cheese chain.');
        bindScroll($('#hfs4r')); wireSpeech(F.body);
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
            if (GH.fileNotes) GH.fileNotes(['hf_gotit'], true);
          }
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="hfs7l">' +
            '<div class="b8-box"><div class="b8-hd"><span>HUMAN FACTORS RISK CARD</span><span>4 CORE TRAPS</span></div>' +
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
