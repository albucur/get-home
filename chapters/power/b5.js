/* GET HOME · Build 5: Phone Home (#/b5/1..7)
   Faithful to Full Game Script Rev 2 (pp. 34-37 + p. 8 Conditional Nearby-Cache Digging Panel).
   Toy 5A: Transistor Switch Board (base toggle + 0-5 V slider, collector supply, live SVG current flow, load meter).
   Toy 5B: Visual Kepler Refresher (calendar slider, Earth/Mars ellipses, 4-22 min light delay, 1/r^2 bar) +
           Dish-Scan Loop (WHILE signal < threshold, nested FOR az/el, beam width 30/10/2 deg, step 1/2/5 deg, live heatmap & SNR).
   Yo's 24-min light-delay mic beat, Trade-off A/B/C (+ conditional Nearby-Cache Digging Panel), Risk Card pop-up,
   White Message Lamp Houston Relay, Mystery Clue Step 2, scrambled Got It + More for My Notes, Code Laws #8 & #9. */
(function () {
  const E = GH.esc;
  const U = GH.units;
  const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const WS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const LAB = { parts: 'PARTS', sols: 'SOLS', mass: 'LAUNCH MASS' };

  function load() {
    const s = LS('gh.b5', {});
    s.t5a = Object.assign({ baseV: 0.0, railV: 24, online: false }, s.t5a || {});
    s.t5b = Object.assign({ month: 8.5, beam: 30, step: 5, thresh: -85, locked: false, scanned: false, missed: false, peakDb: -112, peakAz: 40, peakEl: 15, battery: 100 }, s.t5b || {});
    return s;
  }
  function save(s) { WS('gh.b5', s); }

  function artBox(a, h) {
    return '<div class="b5-art" style="height:' + (h || 250) + 'px">' +
      '<img src="' + a.img + '" alt="' + E(a.alt) + '">' +
      '<div class="tg"><span class="tg-top">' + E(a.badgeTop) + '</span>' +
      (a.badgeSub ? '<span class="tg-sub">' + E(a.badgeSub) + '</span>' : '') +
      '</div></div>';
  }

  function sayLine(cls, who, text, voice) {
    const btn = voice ? ' <button type="button" class="b" style="padding:2px 8px;font-size:12px;margin-left:6px" data-say="' + E(voice) + '" aria-label="Play voice line">&#9654;</button>' : '';
    return '<div class="b5-line ' + cls + '"><span class="who">' + E(who) + ' </span>' + U(E(text)) + btn + '</div>';
  }

  /* Kepler Earth-Mars geometry for calendar slider (0..26 months) */
  function kepler(month) {
    const thetaE = (month / 12) * 2 * Math.PI;
    const thetaM = (month / 22.6) * 2 * Math.PI - 0.35;
    const rE = 1.0;
    const rM = 1.524 * (1 - 0.093 * Math.cos(thetaM));
    const ex = rE * Math.cos(thetaE), ey = rE * Math.sin(thetaE);
    const mx = rM * Math.cos(thetaM), my = rM * Math.sin(thetaM);
    const dAU = Math.hypot(mx - ex, my - ey); /* ~0.48 AU to ~2.55 AU */
    const dMkm = Math.round(dAU * 149.6);
    const oneWayMin = +(dAU * 8.317).toFixed(1); /* ~4.0 min to ~21.8 min */
    const rtMin = +(oneWayMin * 2).toFixed(1);
    const relSig = Math.min(100, Math.round(100 * (0.52 * 0.52) / (dAU * dAU)));
    const lossDb = Math.round(-20 * Math.log10(dAU / 0.52));
    return { ex, ey, mx, my, dAU: +dAU.toFixed(2), dMkm, oneWayMin, rtMin, relSig, lossDb };
  }

  GH.screen('b5', {
    render(stage, args) {
      const D = window.GH_B5;
      const n = Math.max(1, Math.min(D.stages.length, parseInt(args[0], 10) || 1));
      const sid = D.stages[n - 1];
      const st = load();
      const N = D.stages.length;
      const dots = '<span class="dots">' +
        D.stages.map((_, i) => '<i class="' + (i + 1 < n ? 'd' : (i + 1 === n ? 'c' : '')) + '"></i>').join('') +
        '</span><span class="mono" style="margin-right:12px">' + n + ' OF ' + N + '</span>';
      const backHref = n > 1 ? '#/b5/' + (n - 1) : '#/deck';
      const nextHref = n < N ? '#/b5/' + (n + 1) : '#/deck';
      const F = GH.frame({
        id: 'b5',
        kicker: D.kicker,
        title: D.titles[n - 1].toUpperCase(),
        right: dots,
        bar: '<a class="b q" id="bk" href="' + backHref + '">◂ BACK</a>' +
             '<span class="mono" id="prompt"></span><div class="grow"></div>' +
             '<button class="b pri" id="next" type="button" disabled>' + (n < N ? 'NEXT ▸' : 'RETURN TO MAIN DECK ▸') + '</button>' +
             '<span style="width:70px"></span>'
      });
      F.body.className = 'b5-wrap';
      F.body.id = 'b5Body';
      stage.appendChild(F.root);
      const body = F.body;
      const $ = s => F.root.querySelector(s);
      const $$ = s => Array.from(F.root.querySelectorAll(s));
      const A = {};
      const nextBtn = $('#next');
      if (nextBtn) nextBtn.onclick = () => { location.hash = nextHref; };

      function wireVoice() {
        $$('[data-say]').forEach(b => {
          b.onclick = () => { if (GH.audio) GH.audio.voice(b.dataset.say); };
        });
      }
      function setNext(ready, label) {
        if (nextBtn) {
          nextBtn.disabled = !ready;
          if (label) nextBtn.textContent = label;
        }
      }
      function hk(extra) {
        GH.hook('b5', Object.assign({ stage: sid, n, st, A }, extra || {}));
      }

      if (GH.lamps) {
        GH.lamps.setWarn(sid === 'crisis' && !st.pickedRight);
        GH.lamps.setMessage(sid === 'trade' && !!st.tradeCommitted);
      }

      /* ==================== STAGE 1: DEAD CARRIER + M11 PICKER ==================== */
      if (sid === 'crisis') {
        const S1 = D.stage1;
        let lastPick = st.pickerPick || null;
        const demo = GH.demo && GH.demo();

        function drawS1() {
          const solved = !!st.pickedRight;
          const pObj = S1.pickerOpts.find(o => o.id === lastPick);
          body.innerHTML =
            '<div class="b5-col L">' +
              artBox(S1.art, 290) +
              '<div class="b5-cue">' + E(S1.sfxCue) + '</div>' +
              '<div class="b5-gauges">' +
                '<div class="b5-g ' + (solved ? 'ok' : 'bad') + '"><small>CARRIER METER</small><b>' + (solved ? 'READY' : '0.0 W') + '</b></div>' +
                '<div class="b5-g"><small>CPU PIN MAX</small><b>15 mA</b></div>' +
                '<div class="b5-g"><small>DISH AMP NEED</small><b>3.2 A</b></div>' +
              '</div>' +
              '<div class="h-bars">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '</div>' +
            '<div class="b5-col R">' +
              '<div class="b5-dlg">' +
                S1.lines.map(l => sayLine(l.cls, l.who, l.text, l.voice)).join('') +
              '</div>' +
              '<div class="b5-card">' +
                '<h3>' + E(S1.pickerTitle) + '</h3>' +
                '<div class="b5-pick">' +
                  S1.pickerOpts.map(o => {
                    const cls = (lastPick === o.id ? (o.right ? ' right' : ' wrong') : '') + (solved && o.right ? ' right' : '');
                    return '<button type="button" class="b5-popt' + cls + '" data-pk="' + o.id + '">' +
                      '<b>' + E(o.name) + (demo && o.right ? ' <span style="color:#7effba;font-size:12px">[DEMO]</span>' : '') + '</b>' +
                      '<small>' + U(E(o.desc)) + '</small>' +
                    '</button>';
                  }).join('') +
                '</div>' +
                (pObj ? '<div class="b5-fb ' + (pObj.right ? 'ok' : 'warn') + '">' + U(E(pObj.fb)) + '</div>' : '') +
              '</div>' +
            '</div>';

          wireVoice();
          $$('[data-pk]').forEach(b => {
            b.onclick = () => {
              const o = S1.pickerOpts.find(x => x.id === b.dataset.pk);
              lastPick = o.id;
              st.pickerPick = o.id;
              if (o.right && !st.pickedRight) {
                st.pickedRight = true;
                if (GH.spend) GH.spend({ parts: 3, sols: 0 });
                if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
              } else if (!o.right && GH.audio) {
                GH.audio.sfx('tap', { vol: 0.45 });
              }
              save(st);
              drawS1();
            };
          });
          setNext(solved, 'OPEN TOY 5A · TRANSISTOR BOARD ▸');
          hk({ solved });
        }
        if (GH.audio) GH.audio.sfx('static', { vol: 0.35 });
        drawS1();
      }

      /* ==================== STAGE 2: TOY 5A TRANSISTOR SWITCH BOARD ==================== */
      else if (sid === 'toy5a') {
        const S2 = D.stage2;
        function draw5A() {
          const baseV = +st.t5a.baseV;
          const railV = +st.t5a.railV;
          const ibMa = baseV < 0.6 ? 0 : +((baseV - 0.6) * 3.5).toFixed(1); /* 0..15.4 mA */
          const beta = 220;
          const icA = baseV < 0.7 ? 0 : Math.min(railV / 7.5, +((ibMa * beta) / 1000).toFixed(2));
          const powerW = Math.round(icA * railV);
          const online = baseV >= 0.7 && railV >= 24 && powerW >= 60;
          if (online && !st.t5a.online) {
            st.t5a.online = true;
            save(st);
            if (GH.audio) GH.audio.sfx('carrier', { vol: 0.6 });
          }

          const baseDash = ibMa > 0 ? 'stroke-dasharray="6 5"' : '';
          const colDash = icA > 0 ? 'stroke-dasharray="10 6"' : '';
          const loadPct = Math.min(100, Math.round((powerW / 105) * 100));

          body.innerHTML =
            '<div class="b5-col L">' +
              artBox(S2.art, 210) +
              '<div class="b5-card">' +
                '<h3>LIVE TRANSISTOR GATE · CURRENT FLOW</h3>' +
                '<svg viewBox="0 0 460 155" style="width:100%;height:150px;background:#071122;border-radius:8px;border:1px solid rgba(120,200,255,.3)">' +
                  '<text x="14" y="22" fill="#93e4ff" font-size="12" font-weight="700">CPU PIN (BASE)</text>' +
                  '<text x="14" y="38" fill="#ffd08a" font-size="13" font-weight="700">' + baseV.toFixed(1) + ' V · ' + ibMa.toFixed(1) + ' mA</text>' +
                  '<line x1="125" y1="80" x2="205" y2="80" stroke="' + (ibMa > 0 ? '#ffd08a' : '#4a6080') + '" stroke-width="' + (ibMa > 0 ? 4 : 2) + '" ' + baseDash + '/>' +
                  '<circle cx="230" cy="80" r="30" fill="rgba(18,38,68,.95)" stroke="' + (online ? '#7effba' : '#6bd4ff') + '" stroke-width="2.5"/>' +
                  '<line x1="215" y1="62" x2="215" y2="98" stroke="#eef6ff" stroke-width="4"/>' +
                  '<line x1="215" y1="72" x2="245" y2="50" stroke="' + (icA > 0 ? '#7effba' : '#6d87a8') + '" stroke-width="3.5"/>' +
                  '<line x1="215" y1="88" x2="245" y2="110" stroke="' + (icA > 0 ? '#7effba' : '#6d87a8') + '" stroke-width="3.5"/>' +
                  '<text x="208" y="132" fill="#cfe7ff" font-size="11" font-weight="700">NPN GATE</text>' +
                  '<line x1="245" y1="18" x2="245" y2="50" stroke="' + (icA > 0 ? '#7effba' : '#4a6080') + '" stroke-width="' + (icA > 0 ? 6 : 2.5) + '" ' + colDash + '/>' +
                  '<line x1="245" y1="110" x2="245" y2="145" stroke="' + (icA > 0 ? '#7effba' : '#4a6080') + '" stroke-width="' + (icA > 0 ? 6 : 2.5) + '" ' + colDash + '/>' +
                  '<text x="262" y="26" fill="#7effba" font-size="12" font-weight="700">COLLECTOR RAIL (' + railV + ' V)</text>' +
                  '<text x="262" y="44" fill="#eef6ff" font-size="13" font-weight="700">' + icA.toFixed(2) + ' A → DISH AMP</text>' +
                  '<rect x="330" y="64" width="116" height="44" rx="8" fill="' + (online ? 'rgba(18,72,50,.95)' : 'rgba(20,30,48,.95)') + '" stroke="' + (online ? '#7effba' : '#6d87a8') + '" stroke-width="2"/>' +
                  '<text x="388" y="83" text-anchor="middle" fill="' + (online ? '#7effba' : '#b8d7f5') + '" font-size="12" font-weight="800">DISH CARRIER</text>' +
                  '<text x="388" y="100" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">' + powerW + ' W</text>' +
                  '<line x1="245" y1="86" x2="330" y2="86" stroke="' + (online ? '#7effba' : '#4a6080') + '" stroke-width="' + (online ? 5 : 2) + '" ' + colDash + '/>' +
                '</svg>' +
                '<div class="b5-formula">' +
                  '<span class="eq">I_C = β × I_B</span>' +
                  '<span class="sub">Base trickle ' + ibMa.toFixed(1) + ' mA × gain 220 → Collector river ' + icA.toFixed(2) + ' A (' + powerW + ' W carrier)</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="b5-col R">' +
              '<div class="b5-card">' +
                '<h3>1. BASE CONTROL SIGNAL (0 TO 5 V)</h3>' +
                '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
                  '<button type="button" class="b' + (baseV < 0.7 ? ' pri' : '') + '" id="t5aLow" style="padding:8px 14px;font-size:16px">BASE LOW (0 V)</button>' +
                  '<button type="button" class="b' + (baseV >= 0.7 ? ' pri' : '') + '" id="t5aHigh" style="padding:8px 14px;font-size:16px">BASE HIGH (5 V)</button>' +
                  '<span style="font-size:16px;color:#ffd08a;font-weight:700;margin-left:auto">' + baseV.toFixed(1) + ' V</span>' +
                '</div>' +
                '<input type="range" id="t5aBase" min="0" max="5" step="0.1" value="' + baseV + '" aria-label="Base control voltage 0 to 5 V">' +
              '</div>' +
              '<div class="b5-card">' +
                '<h3>2. COLLECTOR POWER SUPPLY RAIL</h3>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                  [12, 24, 28].map(v =>
                    '<button type="button" class="b' + (railV === v ? ' pri' : '') + '" data-rail="' + v + '" style="padding:8px 14px;font-size:16px">' + v + ' V Bus</button>'
                  ).join('') +
                '</div>' +
              '</div>' +
              '<div class="b5-card">' +
                '<h3>3. TRANSMITTER LOAD METER</h3>' +
                '<div class="b5-gauges">' +
                  '<div class="b5-g ' + (ibMa > 0 ? 'ok' : '') + '"><small>BASE I_B</small><b>' + ibMa.toFixed(1) + ' mA</b></div>' +
                  '<div class="b5-g ' + (icA >= 2.5 ? 'ok' : '') + '"><small>COLLECTOR I_C</small><b>' + icA.toFixed(2) + ' A</b></div>' +
                  '<div class="b5-g ' + (online ? 'ok' : 'warn') + '"><small>CARRIER</small><b>' + powerW + ' W</b></div>' +
                '</div>' +
                '<div class="b5-bar ' + (online ? '' : 'warn') + '"><i style="width:' + loadPct + '%"></i></div>' +
              '</div>' +
              (online
                ? '<div class="b5-fb ok"><b>STATUS GREEN:</b> ' + E(S2.statusGreen) + '</div>' +
                  sayLine('', 'AVI', S2.aviLine, S2.aviVoice)
                : '<div class="b5-fb">Nudge the base voltage above 0.7 V (with a 24 V or 28 V collector rail) to switch full dish transmitter power ON!</div>') +
            '</div>';

          wireVoice();
          $('#t5aBase').oninput = e => { st.t5a.baseV = +e.target.value; save(st); draw5A(); };
          $('#t5aLow').onclick = () => { st.t5a.baseV = 0; save(st); if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 }); draw5A(); };
          $('#t5aHigh').onclick = () => { st.t5a.baseV = 5; save(st); if (GH.audio) GH.audio.sfx('relay', { vol: 0.55 }); draw5A(); };
          $$('[data-rail]').forEach(b => {
            b.onclick = () => { st.t5a.railV = +b.dataset.rail; save(st); if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 }); draw5A(); };
          });

          setNext(!!st.t5a.online, 'OPEN TOY 5B · KEPLER & DISH SCAN ▸');
          hk({ online, baseV, railV, powerW });
        }
        A.solve5A = () => { st.t5a.baseV = 3.3; st.t5a.railV = 24; st.t5a.online = true; save(st); draw5A(); };
        draw5A();
      }

      /* ==================== STAGE 3: TOY 5B KEPLER + DISH-SCAN LOOP ==================== */
      else if (sid === 'toy5b') {
        const S3 = D.stage3;
        const targetAz = 48, targetEl = 22;
        const azVals = [40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60];
        const elVals = [15, 18, 21, 24, 27, 30];

        function draw5B() {
          const t = st.t5b;
          const K = kepler(t.month);
          const cx = 135, cy = 88, sc = 42;
          const ex = cx + K.ex * sc, ey = cy + K.ey * sc;
          const mx = cx + K.mx * sc, my = cy + K.my * sc;

          const beamGainDb = t.beam === 2 ? 28 : (t.beam === 10 ? 18 : 6);
          const baseSnr = Math.max(0, Math.min(100, Math.round(K.relSig * 0.65 + beamGainDb * 1.8)));

          /* Build heatmap cells */
          const cells = [];
          for (let r = elVals.length - 1; r >= 0; r--) {
            for (let c = 0; c < azVals.length; c++) {
              const az = azVals[c], el = elVals[r];
              const isTarget = az === 48 && el === 21;
              let cls = '';
              let txt = '';
              if (t.scanned) {
                const hitAz = ((az - 40) % t.step === 0);
                const hitEl = ((el - 15) % Math.max(1, t.step) === 0);
                if (isTarget && t.locked) { cls = ' peak'; txt = '★'; }
                else if (isTarget && t.missed) { cls = ' miss'; txt = '×'; }
                else if (hitAz && hitEl) { cls = (Math.abs(az - targetAz) <= 4 && Math.abs(el - targetEl) <= 4) ? ' warm' : ' scan'; }
              }
              cells.push('<div class="b5-cell' + cls + '" title="Az ' + az + '° El ' + el + '°">' + txt + '</div>');
            }
          }

          body.innerHTML =
            '<div class="b5-col L">' +
              '<div class="b5-card">' +
                '<h3>VISUAL KEPLER REFRESHER · EARTH–MARS ORBITS</h3>' +
                '<div style="display:grid;grid-template-columns:270px 1fr;gap:10px;align-items:center">' +
                  '<svg viewBox="0 0 270 176" style="width:100%;height:165px;background:#050c1a;border-radius:8px;border:1px solid rgba(120,200,255,.3)">' +
                    '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#ffd25a"/>' +
                    '<circle cx="' + cx + '" cy="' + cy + '" r="' + sc + '" fill="none" stroke="rgba(100,190,255,.45)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
                    '<ellipse cx="' + (cx - 5) + '" cy="' + cy + '" rx="' + (1.524 * sc) + '" ry="' + (1.51 * sc) + '" fill="none" stroke="rgba(255,140,100,.45)" stroke-width="1.4"/>' +
                    '<line x1="' + mx.toFixed(1) + '" y1="' + my.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#7effba" stroke-width="2" stroke-dasharray="6 4"/>' +
                    '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="6" fill="#59b8ff" stroke="#fff" stroke-width="1.2"/>' +
                    '<text x="' + (ex + 8).toFixed(1) + '" y="' + (ey + 4).toFixed(1) + '" fill="#93d8ff" font-size="11" font-weight="700">EARTH</text>' +
                    '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="5.5" fill="#ff7852" stroke="#ffd0b8" stroke-width="1.2"/>' +
                    '<text x="' + (mx + 8).toFixed(1) + '" y="' + (my + 4).toFixed(1) + '" fill="#ffb394" font-size="11" font-weight="700">MARS</text>' +
                  '</svg>' +
                  '<div style="display:flex;flex-direction:column;gap:6px">' +
                    '<div class="b5-g"><small>DISTANCE d</small><b>' + K.dAU + ' AU (' + K.dMkm + 'M km)</b></div>' +
                    '<div class="b5-g warn"><small>LIGHT DELAY (1-WAY / RT)</small><b>' + K.oneWayMin + ' min / ' + K.rtMin + ' min</b></div>' +
                    '<div class="b5-g"><small>1/d² SIGNAL (' + K.lossDb + ' dB)</small><div class="b5-bar" style="margin-top:4px"><i style="width:' + K.relSig + '%"></i></div></div>' +
                  '</div>' +
                '</div>' +
                '<label style="font-size:14px;color:#cfe7ff;display:flex;justify-content:space-between"><span>Calendar Slider (26-month synodic cycle):</span><b>Month ' + t.month.toFixed(1) + '</b></label>' +
                '<input type="range" id="b5Month" min="0" max="26" step="0.5" value="' + t.month + '" aria-label="Kepler calendar slider 0 to 26 months">' +
                '<div class="b5-formula">' +
                  '<span class="eq">Signal ∝ G / d²</span>' +
                  '<span class="sub">Distance ' + K.dAU + ' AU → 1/d² drops signal to ' + K.relSig + '% (narrow dish beam boosts gain G)</span>' +
                '</div>' +
              '</div>' +
              '<div class="b5-dlg">' +
                sayLine('kay', 'KAY', S3.kayJoke, S3.kayJokeVoice) +
                sayLine('', 'AVI', S3.aviJoke, S3.aviJokeVoice) +
              '</div>' +
            '</div>' +
            '<div class="b5-col R">' +
              '<div class="b5-card">' +
                '<h3>DISH-SCAN LOOP SIM · WHILE + NESTED FOR</h3>' +
                '<div class="b5-code">' +
                  '<span class="kw">WHILE</span> signal &lt; ' + t.thresh + ' dBm:<br>' +
                  '&nbsp;&nbsp;<span class="kw">FOR</span> az = 40°..60° <span class="kw">STEP</span> ' + t.step + '°:<br>' +
                  '&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">FOR</span> el = 15°..30° <span class="kw">STEP</span> ' + t.step + '°:<br>' +
                  '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;db = read_carrier(az, el, beam=' + t.beam + '°)<br>' +
                  '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">IF</span> db &gt; peak: <span class="ok">record_peak(az, el, db)</span>' +
                '</div>' +
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
                  '<div>' +
                    '<div style="font-size:13px;color:#ffd08a;font-weight:700;margin-bottom:4px">DISH BEAM WIDTH (GAIN)</div>' +
                    '<div style="display:flex;gap:5px">' +
                      [{ v: 30, l: 'Wide 30°' }, { v: 10, l: 'Med 10°' }, { v: 2, l: 'Narrow 2°' }].map(b =>
                        '<button type="button" class="b' + (t.beam === b.v ? ' pri' : '') + '" data-beam="' + b.v + '" style="padding:6px 8px;font-size:14px">' + b.l + '</button>'
                      ).join('') +
                    '</div>' +
                  '</div>' +
                  '<div>' +
                    '<div style="font-size:13px;color:#ffd08a;font-weight:700;margin-bottom:4px">SCAN STEP SIZE</div>' +
                    '<div style="display:flex;gap:5px">' +
                      [1, 2, 5].map(sv =>
                        '<button type="button" class="b' + (t.step === sv ? ' pri' : '') + '" data-step="' + sv + '" style="padding:6px 10px;font-size:14px">' + sv + '°</button>'
                      ).join('') +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div style="display:flex;gap:8px;align-items:center">' +
                  '<button type="button" class="b pri" id="b5RunScan" style="padding:9px 16px;font-size:16px">RUN SKY-SCAN LOOP ▸</button>' +
                  '<span style="font-size:13px;color:#cfe7ff">Target threshold: ' + t.thresh + ' dBm</span>' +
                '</div>' +
                '<div class="b5-heat" aria-label="Sky scan heatmap">' + cells.join('') + '</div>' +
                '<div class="b5-gauges">' +
                  '<div class="b5-g ' + (t.locked ? 'ok' : (t.missed ? 'bad' : '')) + '"><small>PEAK SIGNAL</small><b>' + t.peakDb + ' dBm</b></div>' +
                  '<div class="b5-g ' + (t.locked ? 'ok' : '') + '"><small>LOCK COORDS</small><b>' + (t.locked ? '48°, 22°' : '—') + '</b></div>' +
                  '<div class="b5-g ' + (t.battery < 65 ? 'warn' : 'ok') + '"><small>SCAN BATTERY</small><b>' + t.battery + '%</b></div>' +
                '</div>' +
                '<div style="font-size:12px;color:#b8d7f5">LIVE SIGNAL-TO-NOISE (SNR)</div>' +
                '<div class="b5-bar ' + (t.locked ? '' : 'warn') + '"><i style="width:' + (t.locked ? 94 : Math.min(58, baseSnr)) + '%"></i></div>' +
              '</div>' +
              (t.locked
                ? '<div class="b5-fb ok"><b>STATUS GREEN:</b> ' + E(S3.statusGreen) + '</div>'
                : (t.missed
                    ? '<div class="b5-fb bad"><b>BEAM MISSED / WEAK:</b> ' +
                        (t.beam === 30
                          ? 'Wide 30° beam spreads energy too thin against 1/d² loss (SNR below threshold). Narrow the beam to 2° or 10°!'
                          : '5° step jumped right over Earth’s narrow 2° beam at (48°, 22°)! Tighten step size to 1° or 2°.') +
                      '</div>'
                    : '<div class="b5-fb">Pick a narrow dish beam (2° or 10°) and tight step size (1° or 2°), then run the FOR/WHILE sky-scan loop!</div>')) +
            '</div>';

          wireVoice();
          $('#b5Month').oninput = e => { st.t5b.month = +e.target.value; save(st); draw5B(); };
          $$('[data-beam]').forEach(b => {
            b.onclick = () => { st.t5b.beam = +b.dataset.beam; save(st); if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 }); draw5B(); };
          });
          $$('[data-step]').forEach(b => {
            b.onclick = () => { st.t5b.step = +b.dataset.step; save(st); if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 }); draw5B(); };
          });
          $('#b5RunScan').onclick = () => {
            if (GH.audio) GH.audio.sfx('servo', { vol: 0.5 });
            st.t5b.scanned = true;
            st.t5b.battery = st.t5b.step === 1 ? 68 : (st.t5b.step === 2 ? 88 : 96);
            if (st.t5b.beam === 30) {
              st.t5b.locked = false; st.t5b.missed = true; st.t5b.peakDb = -98;
            } else if (st.t5b.beam === 2 && st.t5b.step === 5) {
              st.t5b.locked = false; st.t5b.missed = true; st.t5b.peakDb = -104;
            } else {
              st.t5b.locked = true; st.t5b.missed = false; st.t5b.peakDb = st.t5b.beam === 2 ? -64 : -76;
              st.t5b.peakAz = 48; st.t5b.peakEl = 22;
              if (GH.audio) GH.audio.sfx('carrier', { vol: 0.65 });
            }
            save(st);
            draw5B();
          };

          setNext(!!st.t5b.locked, 'TEST THE EARTH LINK WITH YO ▸');
          hk({ locked: !!st.t5b.locked, beam: t.beam, step: t.step, month: t.month });
        }
        A.solve5B = () => {
          st.t5b.beam = 2; st.t5b.step = 2; st.t5b.scanned = true; st.t5b.locked = true;
          st.t5b.missed = false; st.t5b.peakDb = -64; st.t5b.battery = 88;
          save(st); draw5B();
        };
        draw5B();
      }

      /* ==================== STAGE 4: YO'S LIGHT-DELAY MIC BEAT ==================== */
      else if (sid === 'yo_qa') {
        const S4 = D.stage4;
        function drawYo() {
          const sent = !!st.yoSent;
          body.innerHTML =
            '<div class="b5-col L">' +
              artBox(S4.art, 310) +
              '<div class="b5-gauges">' +
                '<div class="b5-g ok"><small>LIGHT SPEED c</small><b>300,000 km/s</b></div>' +
                '<div class="b5-g warn"><small>ONE-WAY DELAY</small><b>12 min 05 s</b></div>' +
                '<div class="b5-g ' + (sent ? 'ok' : 'warn') + '"><small>ROUND-TRIP</small><b>24 min 10 s</b></div>' +
              '</div>' +
              '<div class="b5-fb ' + (sent ? 'ok' : '') + '">' +
                (sent
                  ? '<b>IN FLIGHT:</b> Yo’s peanut-butter broadcast is racing across 217 million km of vacuum at c — Earth hears it in 12 minutes!'
                  : 'Carrier is locked onto Earth Deep Space Network. Yo has grabbed the comms mic…') +
              '</div>' +
            '</div>' +
            '<div class="b5-col R">' +
              (!sent
                ? '<div class="b5-dlg">' + sayLine('yo', 'YO', 'Is the green light on?! Can I talk to Earth first?!') + '</div>' +
                  '<button type="button" class="b pri" id="b5YoTx" style="align-self:flex-start;padding:12px 18px;font-size:18px">PRESS TO TRANSMIT YO’S MESSAGE ▸</button>'
                : '<div class="b5-dlg">' +
                    sayLine('yo', 'YO', S4.yo1, S4.yo1Voice) +
                    sayLine('', 'AVI', S4.avi1, S4.avi1Voice) +
                    sayLine('yo', 'YO', S4.yo2, S4.yo2Voice) +
                  '</div>' +
                  '<div class="b5-formula">' +
                    '<span class="eq">t_round-trip = 2 × d / c</span>' +
                    '<span class="sub">2 × 217,000,000 km / 300,000 km/s ≈ 1,450 s ≈ 24 min 10 s</span>' +
                  '</div>') +
            '</div>';

          wireVoice();
          if ($('#b5YoTx')) {
            $('#b5YoTx').onclick = () => {
              st.yoSent = true;
              save(st);
              if (GH.audio) { GH.audio.sfx('send', { vol: 0.6 }); GH.audio.voice(S4.yo1Voice); }
              drawYo();
            };
          }
          setNext(sent, 'CHOOSE DISH LOCK PLAN ▸');
          hk({ sent });
        }
        A.triggerYo = () => { if ($('#b5YoTx')) $('#b5YoTx').click(); };
        drawYo();
      }

      /* ==================== STAGE 5: TRADE-OFF + DIGGING PANEL + RISK + HOUSTON + CLUE 2 ==================== */
      else if (sid === 'trade') {
        const S5 = D.stage5;
        let curPick = st.tradePick || null;
        let optCPay = st.optCPay || 'parts'; /* 'parts' | 'sols' */
        let showDigModal = false;

        function openRisk(opt) {
          if (opt && opt.risk && GH.openRiskPopup) {
            GH.openRiskPopup(opt.risk);
          }
        }

        function commitPlan(chosen, payMode) {
          st.tradePick = chosen.k;
          st.optCPay = payMode;
          st.tradeCommitted = true;
          save(st);
          if (chosen.k === 'C') {
            if (GH.spend) GH.spend(payMode === 'sols' ? { parts: 0, sols: 3 } : { parts: 2, sols: 0 });
          }
          if (chosen.risk && GH.addRisk) GH.addRisk(chosen.risk);
          if (GH.fileNotes) GH.fileNotes(['c_b5_clue2']);
          if (GH.lamps) GH.lamps.setMessage(true);
          if (GH.audio) GH.audio.sfx('carrier', { vol: 0.6 });
          drawTrade();
          if (chosen.risk) openRisk(chosen);
        }

        function drawTrade() {
          const committed = !!st.tradeCommitted;
          const curOpt = S5.options.find(o => o.k === curPick);
          const partsNow = (GH.state && GH.state().parts != null) ? GH.state().parts : 10;
          const shortOnParts = partsNow < 2;

          body.innerHTML =
            '<div class="b5-col L">' +
              artBox(S5.art, 185) +
              (!committed
                ? '<div class="b5-dlg">' + sayLine('kay', 'KAY', S5.kayTrade, S5.kayTradeVoice) + '</div>'
                : '<div class="b5-card" style="border-color:#fff">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
                      '<span class="b5-lamp"><i></i>WHITE MESSAGE LAMP · EARTH RELAY (+24 MIN)</span>' +
                    '</div>' +
                    sayLine('hou', S5.houston.who, S5.houston.text, S5.houston.voice) +
                  '</div>' +
                  '<div class="b5-dlg">' +
                    sayLine('', 'AVI', S5.clue.avi2, S5.clue.avi2Voice) +
                    sayLine('kay', 'KAY', S5.clue.kay, S5.clue.kayVoice) +
                  '</div>') +
            '</div>' +
            '<div class="b5-col R">' +
              '<div class="b5-trades">' +
                S5.options.map(o =>
                  '<button type="button" class="b5-topt' + (curPick === o.k ? ' on' : '') + '" data-tk="' + o.k + '"' + (committed ? ' disabled' : '') + '>' +
                    '<b>' + E(o.name) + '</b>' +
                    '<small style="color:#ffd08a;font-weight:700">' + E(o.costText) + '</small>' +
                    '<small>' + E(o.desc) + '</small>' +
                  '</button>'
                ).join('') +
              '</div>' +
              (!committed && curPick === 'C'
                ? '<div class="b5-card">' +
                    '<h3>OPTION C PAYMENT CHOICE (APPROVED PARTS-OR-SOLS RULE)</h3>' +
                    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                      '<button type="button" class="b' + (optCPay === 'parts' && !shortOnParts ? ' pri' : '') + '" id="b5PayParts"' + (shortOnParts ? ' disabled' : '') + ' style="padding:7px 12px;font-size:15px">PAY −2 EXTRA PARTS' + (shortOnParts ? ' (OUT OF PARTS)' : '') + '</button>' +
                      '<button type="button" class="b' + (optCPay === 'sols' || shortOnParts ? ' pri' : '') + '" id="b5PaySols" style="padding:7px 12px;font-size:15px">PAY +3 SOLS NOW (NEARBY-CACHE DIG)</button>' +
                    '</div>' +
                  '</div>'
                : '') +
              '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
                '<button type="button" class="b pri" id="b5Commit"' + (!curPick || committed ? ' disabled' : '') + ' style="padding:10px 16px;font-size:16px">' +
                  (committed ? 'DISH PLAN LOCKED ✓' : 'LOCK DISH PLAN &amp; SEND STATUS PACKET ▸') +
                '</button>' +
                (committed && curOpt && curOpt.risk
                  ? '<button type="button" class="b" id="b5ViewRisk" style="padding:9px 14px;font-size:15px">VIEW RISK CARD</button>'
                  : '') +
              '</div>' +
              '<div class="b5-fb ' + (committed ? (curPick === 'A' ? 'warn' : 'ok') : '') + '">' +
                (committed
                  ? '<b>COMMITTED (' + E(curOpt.name) + '):</b> Houston relay received! <b>Clue Step 2</b> filed to Avi’s Notes (Earth 14:02 vs. Hab 14:19).'
                  : (curOpt ? 'Selected: ' + E(curOpt.name) + '. Lock in to transmit our status packet to Houston.' : 'Choose Option A, B, or C to lock the Earth link.')) +
              '</div>' +
              '<div class="h-bars" style="margin-top:auto">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '</div>';

          if (showDigModal) {
            const m = document.createElement('div');
            m.className = 'b5-modal';
            m.id = 'b5DigModal';
            m.innerHTML =
              '<div class="b5-mbox">' +
                '<div style="display:flex;justify-content:space-between;align-items:center">' +
                  '<b style="color:#ffd08a;font-size:18px;letter-spacing:.06em">NEARBY-CACHE DIGGING PANEL (+3 SOLS · EXACT 2 PARTS)</b>' +
                  '<span style="color:#ff9e9e;font-weight:800;font-size:14px">PAYING IN SOLS (+3)</span>' +
                '</div>' +
                '<div class="b5-art" style="height:175px"><img src="' + S5.digging.art + '" alt="Red Martian dust twenty paces from the airlock"><div class="tg"><span class="tg-top">TWENTY PACES FROM AIRLOCK</span><span class="tg-sub">PRE-LANDING SURVEY CRATE (NOT HERMES DROP)</span></div></div>' +
                '<div class="b5-cue">' + E(S5.digging.sfxCue) + '</div>' +
                '<div class="b5-dlg">' + S5.digging.lines.map(l => sayLine(l.cls, l.who, l.text, l.voice)).join('') + '</div>' +
                '<button type="button" class="b pri" id="b5DigDone" style="align-self:flex-end;padding:10px 18px;font-size:16px">GRAB THE 2 DUAL-DISH PARTS (+3 SOLS) ▸</button>' +
              '</div>';
            F.root.appendChild(m);
            m.querySelector('#b5DigDone').onclick = () => {
              showDigModal = false;
              m.remove();
              commitPlan(S5.options[2], 'sols');
            };
          }

          wireVoice();
          $$('[data-tk]').forEach(b => {
            b.onclick = () => {
              if (st.tradeCommitted) return;
              curPick = b.dataset.tk;
              if (curPick === 'C' && shortOnParts) optCPay = 'sols';
              drawTrade();
            };
          });
          if ($('#b5PayParts')) $('#b5PayParts').onclick = () => { optCPay = 'parts'; drawTrade(); };
          if ($('#b5PaySols')) $('#b5PaySols').onclick = () => { optCPay = 'sols'; drawTrade(); };
          if ($('#b5Commit')) {
            $('#b5Commit').onclick = () => {
              if (!curPick || st.tradeCommitted) return;
              const chosen = S5.options.find(o => o.k === curPick);
              if (chosen.k === 'C' && (optCPay === 'sols' || shortOnParts)) {
                showDigModal = true;
                if (GH.audio) GH.audio.sfx('clang', { vol: 0.65 });
                drawTrade();
                return;
              }
              commitPlan(chosen, optCPay);
            };
          }
          if ($('#b5ViewRisk')) {
            $('#b5ViewRisk').onclick = () => openRisk(curOpt);
          }

          /* v16.1 item 4: after the dish plan is locked the left column can run past its bottom; let it scroll with a visible ▼ MORE */
          const b5L = body.querySelector('.b5-col.L');
          if (b5L && b5L.scrollHeight > b5L.clientHeight + 2 && GH.scroller) GH.scroller(b5L).update();
          setNext(committed, 'GOT IT · COMMS NOTES ▸');
          hk({ committed, pick: curPick });
        }
        drawTrade();
      }

      /* ==================== STAGE 6: GOT IT QUIZ + MORE FOR MY NOTES ==================== */
      else if (sid === 'quiz') {
        const S6 = D.stage6;
        let showMore = !!st.moreOpen;

        function drawQuiz() {
          const picked = st.quizPick || null;
          const solved = !!st.quizDone;
          const demo = GH.demo && GH.demo();

          body.innerHTML =
            '<div class="b5-col L">' +
              GH.kay(S6.prompt, 'kt11_thinking.jpg') +
              '<div class="b5-qopts">' +
                S6.options.map(o => {
                  const isRight = !!o.right;
                  const isPick = picked === o.id;
                  const showAll = solved;
                  const cls = (isPick ? ' picked' : '') + (showAll && isRight ? ' right' : '') + (isPick && !isRight ? ' wrong' : '') + (showAll ? ' shown' : '');
                  return '<button type="button" class="b5-qopt' + cls + '" data-q="' + o.id + '">' +
                    '<div>' + U(E(o.text)) + (demo && isRight ? ' <span style="color:#7effba;font-size:14px">[DEMO ANSWER]</span>' : '') + '</div>' +
                    ((showAll || isPick) ? '<div class="b5-qexp"><b>' + E(o.tag) + ':</b> ' + U(E(o.exp)) + '</div>' : '') +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="b5-col R">' +
              '<div class="b5-fb ' + (solved ? 'ok' : '') + '">' +
                (solved
                  ? '<b>FILED TO GOT IT NOTES:</b> All four explanations displayed so every misconception is cleared.'
                  : 'Pick the best principle for your Got It notes. All four explanations show once you solve it.') +
              '</div>' +
              '<button type="button" class="b" id="b5MoreBtn" style="align-self:flex-start;padding:9px 14px;font-size:16px">' +
                (showMore ? 'HIDE MORE FOR MY NOTES ▴' : 'MORE FOR MY NOTES (OPTIONAL · 2 CONCEPTS) ▾') +
              '</button>' +
              (showMore ? S6.more.map((mq, idx) => {
                const mp = (st.morePicks || {})[idx] || null;
                const mDone = !!((st.moreDone || {})[idx]);
                return '<div class="b5-card">' +
                  '<h3>' + E(mq.concept) + '</h3>' +
                  '<div style="font-size:16px;color:#eef6ff;margin-bottom:4px">' + U(E(mq.q)) + '</div>' +
                  mq.options.map(mo => {
                    const cls = (mp === mo.id ? ' picked' : '') + (mDone && mo.right ? ' right' : '') + (mp === mo.id && !mo.right ? ' wrong' : '') + (mDone ? ' shown' : '');
                    return '<button type="button" class="b5-qopt' + cls + '" data-mq="' + idx + ':' + mo.id + '" style="font-size:16px;padding:7px 10px">' +
                      '<div>' + U(E(mo.text)) + (demo && mo.right ? ' <span style="color:#7effba;font-size:13px">[DEMO]</span>' : '') + '</div>' +
                      ((mDone || mp === mo.id) ? '<div class="b5-qexp">' + U(E(mo.exp)) + '</div>' : '') +
                    '</button>';
                  }).join('') +
                '</div>';
              }).join('') : '') +
            '</div>';

          $$('[data-q]').forEach(b => {
            b.onclick = () => {
              const o = S6.options.find(x => x.id === b.dataset.q);
              st.quizPick = o.id;
              if (o.right) {
                st.quizDone = true;
                if (GH.fileNotes) GH.fileNotes(['t_b5_quiz', 'b5_plant_dish'], true);
                if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
              } else if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 });
              save(st);
              drawQuiz();
            };
          });
          if ($('#b5MoreBtn')) {
            $('#b5MoreBtn').onclick = () => { showMore = !showMore; st.moreOpen = showMore; save(st); drawQuiz(); };
          }
          $$('[data-mq]').forEach(b => {
            b.onclick = () => {
              const [idx, oid] = b.dataset.mq.split(':');
              const mq = S6.more[+idx];
              const mo = mq.options.find(x => x.id === oid);
              st.morePicks = st.morePicks || {}; st.moreDone = st.moreDone || {};
              st.morePicks[idx] = oid;
              if (mo.right) { st.moreDone[idx] = true; if (GH.audio) GH.audio.sfx('ok', { vol: 0.55 }); }
              else if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 });
              save(st);
              drawQuiz();
            };
          });

          setNext(solved, 'BUILD 5 WRAP &amp; CODE LAWS ▸');
          hk({ solved });
        }
        drawQuiz();
      }

      /* ==================== STAGE 7: WRAP & DECRYPTED CODE LAWS #8 & #9 ==================== */
      else if (sid === 'wrap') {
        st.done = true;
        save(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(5);
        const laws = (window.PW_SC || []).filter(c => c.ch === 5);
        const plan = (D.stage5.options.find(o => o.k === st.tradePick) || D.stage5.options[1]);

        body.innerHTML =
          '<div class="b5-col L">' +
            artBox(D.stage5.art, 315) +
            '<div class="h-bars">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '<div class="b5-fb ok"><b>BUILD 5 COMPLETE</b> · Dish Plan: ' + E(plan.name) + ' · Houston Link Online!</div>' +
          '</div>' +
          '<div class="b5-col R">' +
            GH.kay('Transistor driver humming, high-gain dish locked onto Earth, Houston knows all five of us are alive, and Hermes is prepping. Oh—and we have a 17-minute time-travel mystery sitting in our landing log. Code Laws #8 and #9 are decrypted in THE CODE.', 'kt04_grudging_approval.jpg') +
            '<div class="eyebrow" style="color:#ffd08a;margin-top:4px">DECRYPTED IN THE CODE</div>' +
            '<div class="b5-laws">' +
              laws.map(c =>
                '<div class="b5-law"><div><b>' + E(c.title) + '</b><small>' + E(c.b + ' · ' + c.topic) + '</small></div>' +
                '<button type="button" class="b" data-law="' + c.id + '">OPEN LAW ▸</button></div>'
              ).join('') +
            '</div>' +
            (GH.eveningStreamHtml ? GH.eveningStreamHtml(5) : '') +
            '<div class="b5-fb"><b>LEG 2 BUILDS 3 to 5 + MED COMPLETE!</b> Return to Main Deck to review THE CODE, Risk Cards, and Avi’s Notes.</div>' +
          '</div>';

        A.openLaw = id => { if (GH.openCard) GH.openCard(id); };
        $$('[data-law]').forEach(b => { b.onclick = () => A.openLaw(b.dataset.law); });
        setNext(true, 'BUILD 5 COMPLETE · RETURN TO MAIN DECK ▸');
        hk({ done: true, laws: laws.map(c => c.id) });
      }
    }
  });
})();
