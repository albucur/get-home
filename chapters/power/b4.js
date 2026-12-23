/* GET HOME · Build 4: Don't Freeze (#/b4/1..6)
   Faithful to Full Game Script Rev 2 (pp. 28-30).
   Features full Heat Leak & Lying Thermostat Simulator (all 7 controls + all 5 visual feedback readouts),
   Yo's gel-pack QA beat + Dad Memory (no white Message lamp), Build 3 RTG waste-heat bonus,
   Heat Storage on every path, Risk Card pop-up, scrambled Got It + More for my notes, and Code Law #7. */
(function () {
  const E = GH.esc;
  const U = GH.units;
  const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const WS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const LAB = { parts: 'PARTS', sols: 'SOLS', mass: 'LAUNCH MASS' };

  function load() {
    const s = LS('gh.b4', {});
    s.sim = Object.assign({
      ins: 2,          /* 0..15 cm */
      fin: 'matte',    /* matte | painted | mylar */
      flap: 80,        /* 0..100 % open exterior radiator flap */
      store: false,    /* Heat Storage bucket (available on every path) */
      probe: 'rib',    /* rib | center | heater */
      dual: false,     /* Dual-probe sanity check */
      heater: true,    /* true = AUTO, false = OFF (buys-time experiment) */
      tcam: false,     /* Thermal camera false-color overlay */
      triedOff: false
    }, s.sim || {});
    return s;
  }
  function save(s) { WS('gh.b4', s); }
  function hasRTG() { return LS('gh.b3', {}).tradePick === 'B'; }

  function artBox(a, h) {
    return '<div class="b4-art" style="height:' + (h || 260) + 'px">' +
      '<img src="' + a.img + '" alt="' + E(a.alt) + '">' +
      '<div class="tg"><span class="tg-top">' + E(a.badgeTop) + '</span>' +
      (a.badgeSub ? '<span class="tg-sub">' + E(a.badgeSub) + '</span>' : '') +
      '</div></div>';
  }

  function sayLine(cls, who, text, voice) {
    const btn = voice ? ' <button type="button" class="b" style="padding:2px 8px;font-size:12px;margin-left:6px" data-say="' + E(voice) + '" aria-label="Play voice line">&#9654;</button>' : '';
    return '<div class="b4-line ' + cls + '"><span class="who">' + E(who) + ' </span>' + U(E(text)) + btn + '</div>';
  }

  /* Thermal physics model for the Heat Leak & Lying Thermostat Simulator */
  function computeThermal(sim) {
    const rtg = hasRTG();
    const finObj = (GH_B4.stage2.finishes.find(f => f.id === sim.fin) || GH_B4.stage2.finishes[0]);
    const prbObj = (GH_B4.stage2.probes.find(p => p.id === sim.probe) || GH_B4.stage2.probes[0]);

    /* Three heat paths in Watts (outside -90 C, target cabin 21 C => dT = 111 K) */
    const dT = 111;
    const qCond = Math.round(920 / (1 + sim.ins * 0.28));                       /* orange: ~920 W at 0 cm -> ~177 W at 15 cm */
    const qConv = Math.round(440 * (1 - 0.55 * (sim.ins / 15)) * (sim.store ? 0.85 : 1)); /* cyan: hatch draft damped by insulation + thermal mass */
    const flapMult = 0.28 + 0.72 * (sim.flap / 100);                            /* exterior radiator flap sets radiating area */
    const qRad = Math.round(780 * finObj.e * flapMult);                         /* purple: ~e * A * T^4 */

    const rawLoss = qCond + qConv + qRad;
    const netLoss = Math.round(rawLoss * (rtg ? 0.80 : 1.0));                   /* RTG waste heat shaves 20% off night load */

    /* Heater bay & cabin temp behavior depending on probe placement */
    const maxHeaterW = 1450;
    let cabinTemp = 21;
    let probeRead = 21;
    let bayTemp = 26;
    let duty = 0;

    if (!sim.heater) {
      /* Heater OFF: cabin cools down over the 24.6h sol; thicker insulation + Heat Storage slows the drop */
      duty = 0;
      const tau = (2.8 + sim.ins * 0.65) * (sim.store ? 1.55 : 1.0);
      const drop = Math.min(82, Math.round((netLoss / 120) * (12 / tau)));
      cabinTemp = Math.max(-60, 21 - drop);
      probeRead = Math.max(-75, cabinTemp + prbObj.readOffset);
      bayTemp = cabinTemp;
    } else if (sim.probe === 'rib') {
      /* Lying cold probe bolted to hull rib -> reads ~6 C, slams heater to 100%, bakes heater bay to 40 C */
      duty = 100;
      cabinTemp = Math.round(21 - Math.max(0, (netLoss - 1250) / 140));
      probeRead = 6;
      bayTemp = 40;
    } else if (sim.probe === 'heater') {
      /* Probe beside heater -> reads ~37 C, shuts heater off prematurely, cabin freezes */
      duty = 12;
      cabinTemp = Math.max(7, Math.round(14 - netLoss / 320));
      probeRead = 37;
      bayTemp = 24;
    } else {
      /* Honest Cabin Center probe */
      const reqDuty = Math.round((netLoss / maxHeaterW) * 100);
      duty = Math.max(15, Math.min(100, reqDuty));
      cabinTemp = duty < 98 ? 21 : Math.max(12, Math.round(21 - (netLoss - maxHeaterW) / 120));
      probeRead = cabinTemp;
      bayTemp = Math.round(22 + duty * 0.14);
    }

    /* 24.6-hour cabin temperature curve (13 points from 0h to 24.6h) */
    const pts = [];
    const thermalMass = (sim.store ? 2.1 : 1.0) * (1 + sim.ins * 0.12);
    for (let i = 0; i <= 12; i++) {
      const hr = (i / 12) * 24.6;
      const nightDip = Math.sin((hr / 24.6) * Math.PI); /* deepest cold mid-night */
      let tVal;
      if (!sim.heater) {
        const decay = Math.exp(-hr / (3.2 * thermalMass));
        tVal = -90 + (21 - (-90)) * decay;
      } else if (sim.probe === 'rib') {
        tVal = 21 + 5 * Math.sin(hr * 0.7) - (netLoss > 1100 ? 4 * nightDip : 0);
      } else if (sim.probe === 'heater') {
        tVal = 15 - 7 * nightDip;
      } else {
        const swing = (netLoss / 450) / thermalMass;
        tVal = 21 - swing * nightDip;
      }
      pts.push({ hr, t: Math.max(-85, Math.min(35, tVal)) });
    }

    const damped = sim.probe === 'center' && sim.heater && sim.ins >= 10 && sim.fin === 'mylar' && sim.flap <= 25 && sim.store;
    return { qCond, qConv, qRad, rawLoss, netLoss, rtg, cabinTemp, probeRead, bayTemp, duty, pts, damped, finObj, prbObj, dT };
  }

  GH.screen('b4', {
    render(stage, args) {
      const D = GH_B4;
      const N = D.stages.length;
      const sn = Math.max(1, Math.min(N, parseInt(args[0], 10) || 1));
      const sid = D.stages[sn - 1];
      const st = load();
      let done = false;
      const A = {};

      const dots = '<span class="dots">' +
        D.stages.map((_, i) => '<i class="' + (i + 1 < sn ? 'd' : (i + 1 === sn ? 'c' : '')) + '"></i>').join('') +
        '</span><span class="mono" style="margin-right:12px">' + sn + ' OF ' + N + '</span>';

      const backHref = sn > 1 ? '#/b4/' + (sn - 1) : '#/deck';
      const nextHref = sn < N ? '#/b4/' + (sn + 1) : '#/deck';
      const nextLabel = sn === N ? 'FINISH BUILD 4 · MAIN DECK ▸' : 'NEXT ▸';

      const F = GH.frame({
        id: 'b4',
        kicker: D.kicker,
        title: D.titles[sn - 1].toUpperCase(),
        right: dots,
        bar: '<a class="b q" id="bk" href="' + backHref + '">◂ BACK</a>' +
             '<span class="mono" id="prompt"></span><div class="grow"></div>' +
             '<button class="b pri" id="next" type="button" disabled>' + nextLabel + '</button>' +
             '<span style="width:70px"></span>'
      });
      F.root.classList.add('b4-scr');
      F.root.dataset.stage = sid;
      stage.appendChild(F.root);

      const $ = s => F.root.querySelector(s);
      const $$ = s => [...F.root.querySelectorAll(s)];

      /* Lamps per Rev 2: Stage 1 alarm lights WARN; Dad Memory in Stage 3 does NOT light white Message lamp! */
      if (GH.lamps) {
        GH.lamps.setDelay(13);
        GH.lamps.setWarn((sn === 1 && !st.pickedKit) || (sn === 3 && st.yoTested && !st.yoDualOn));
        GH.lamps.setMessage(false);
      }

      function prompt(txt, passive) { GH.instr($('#prompt'), txt, !passive); }
      function hk() {
        GH.hook('b4', {
          s: sn, n: N, id: sid, done,
          get state() { return JSON.parse(JSON.stringify(st)); },
          get budget() { return GH.state(); },
          next: () => { if ($('#next') && !$('#next').disabled) $('#next').click(); },
          back: () => { location.hash = backHref; },
          do: A
        });
      }
      function ok(p) {
        done = true;
        if ($('#next')) $('#next').disabled = false;
        prompt(p || 'CONTINUE TO NEXT STEP', true);
        hk();
      }
      $('#next').onclick = () => { location.hash = nextHref; };

      function wireVoiceButtons() {
        $$('[data-say]').forEach(b => {
          b.onclick = () => { if (GH.audio) GH.audio.voice(b.dataset.say); };
        });
      }

      /* ==================== STAGE 1: CRISIS + M11 PART PICKER ==================== */
      if (sid === 'crisis') {
        const S1 = D.stage1;
        if (GH.audio) { GH.audio.sfx('frost', { vol: 0.55 }); }
        F.body.innerHTML =
          '<div class="b4-col L">' +
            artBox(S1.art, 185) +
            '<div class="b4-alarm"><span>&#9888; ' + E(S1.alarm) + '</span>' +
              '<button type="button" class="b" style="padding:3px 9px;font-size:12px" data-say="assets/audio/voice/b4_s1_alarm.mp3">&#9654; ALARM</button></div>' +
            '<div class="b4-sfx">' + E(S1.sfxCue) + '</div>' +
            '<div class="b4-dlg">' + S1.lines.map(l => sayLine(l.who === 'KAY' ? 'kay' : '', l.who, l.text, l.voice)).join('') + '</div>' +
          '</div>' +
          '<div class="b4-col R">' +
            '<div class="eyebrow" style="color:#ffd08a">' + E(S1.pickerTitle) + '</div>' +
            '<div style="font-size:18px;color:#dbeafe">' + E(S1.pickerAsk) + '</div>' +
            '<div class="b4-pick" id="b4pick">' +
              S1.parts.map(p =>
                '<button type="button" class="b4-pt' + (st.pickedKit && p.ok ? ' on' : '') + '" data-pid="' + p.id + '">' +
                  '<img src="' + p.img + '" alt="' + E(p.name) + '">' +
                  '<div><b>' + E(p.name) + '</b><small>' + E(p.qty) + '</small></div>' +
                '</button>'
              ).join('') +
            '</div>' +
            '<div class="b4-fb' + (st.pickedKit ? ' ok' : '') + '" id="b4pfb">' +
              (st.pickedKit ? E(S1.parts.find(p => p.ok).reply) : 'Tap the right thermal & sensor kit to open the Heat Leak Simulator.') +
            '</div>' +
            '<div class="h-bars" style="margin-top:auto">' + GH.bars(GH.state(), null, LAB) + '</div>' +
          '</div>';

        wireVoiceButtons();
        A.pick = id => {
          const p = S1.parts.find(x => x.id === id);
          if (!p) return;
          $$('.b4-pt').forEach(b => b.classList.remove('on', 'bad'));
          const btn = F.root.querySelector('[data-pid="' + id + '"]');
          if (p.ok) {
            btn && btn.classList.add('on');
            st.pickedKit = true; save(st);
            $('#b4pfb').className = 'b4-fb ok';
            $('#b4pfb').textContent = p.reply;
            if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
            if (GH.lamps) GH.lamps.setWarn(false);
            ok('KIT READY · OPEN THE HEAT LEAK SIMULATOR');
          } else {
            btn && btn.classList.add('bad');
            $('#b4pfb').className = 'b4-fb bad';
            $('#b4pfb').textContent = p.reply;
            if (GH.audio) GH.audio.sfx('beep', { vol: 0.45 });
          }
        };
        A.plug = () => A.pick('mylar_probe');
        $$('.b4-pt').forEach(b => { b.onclick = () => A.pick(b.dataset.pid); });
        if (st.pickedKit) ok('KIT READY · OPEN THE HEAT LEAK SIMULATOR');
        else { prompt('PICK THE MYLAR ROLL & SECOND THERMISTOR'); hk(); }
      }

      /* ==================== STAGE 2: HEAT LEAK & LYING THERMOSTAT SIMULATOR ==================== */
      else if (sid === 'sim') {
        const S2 = D.stage2;
        F.body.innerHTML =
          '<div class="b4-col L">' +
            '<div class="b4-simbox">' +
              '<div class="b4-sim-hd">' +
                '<b>HEAT LEAK &amp; 24.6-HOUR CABIN CURVE</b>' +
                '<div class="b4-btns">' +
                  '<button type="button" class="b4-cbtn' + (st.sim.tcam ? ' on' : '') + '" id="b4tcam">THERMAL CAM: ' + (st.sim.tcam ? 'ON' : 'OFF') + '</button>' +
                  '<button type="button" class="b4-cbtn' + (st.sim.heater ? ' ok on' : ' warn on') + '" id="b4heat">HEATER: ' + (st.sim.heater ? 'AUTO' : 'OFF') + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="b4-viz" id="b4viz"></div>' +
              '<div class="b4-gauges" id="b4gauges"></div>' +
              '<div class="b4-eqbox" id="b4eq"></div>' +
            '</div>' +
            '<div class="b4-fb" id="b4sfb"></div>' +
          '</div>' +
          '<div class="b4-col R">' +
            '<div class="b4-ctrl">' +
              '<label><span>INSULATION THICKNESS</span><span class="mono" id="b4insv">' + st.sim.ins + ' cm</span></label>' +
              '<input type="range" id="b4ins" min="0" max="15" step="1" value="' + st.sim.ins + '" aria-label="Insulation thickness 0 to 15 cm">' +
            '</div>' +
            '<div class="b4-ctrl">' +
              '<div class="b4-ctrl-row"><span style="font-size:14px;font-weight:700;color:#e6f2ff">OUTER SURFACE FINISH (RADIATION)</span></div>' +
              '<div class="b4-btns">' +
                S2.finishes.map(f => '<button type="button" class="b4-cbtn' + (st.sim.fin === f.id ? ' on' : '') + '" data-fin="' + f.id + '">' + E(f.label) + '</button>').join('') +
              '</div>' +
            '</div>' +
            '<div class="b4-ctrl">' +
              '<label><span>EXTERIOR RADIATOR FLAP (AREA)</span><span class="mono" id="b4flapv">' + st.sim.flap + '% OPEN</span></label>' +
              '<input type="range" id="b4flap" min="0" max="100" step="5" value="' + st.sim.flap + '" aria-label="Exterior radiator flap 0 to 100 percent open">' +
            '</div>' +
            '<div class="b4-ctrl">' +
              '<div class="b4-ctrl-row">' +
                '<span style="font-size:14px;font-weight:700;color:#e6f2ff">THERMAL MASS &amp; REDUNDANCY</span>' +
              '</div>' +
              '<div class="b4-btns">' +
                '<button type="button" class="b4-cbtn ok' + (st.sim.store ? ' on' : '') + '" id="b4store">HEAT STORAGE: ' + (st.sim.store ? 'PACKED' : 'EMPTY') + '</button>' +
                '<button type="button" class="b4-cbtn ok' + (st.sim.dual ? ' on' : '') + '" id="b4dual">DUAL-PROBE CHECK: ' + (st.sim.dual ? 'ON' : 'OFF') + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="b4-ctrl">' +
              '<div class="b4-ctrl-row"><span style="font-size:14px;font-weight:700;color:#e6f2ff">DRAGGABLE THERMOSTAT PROBE PIN</span><span class="mono" id="b4prbv" style="color:#ffd08a"></span></div>' +
              '<div class="b4-track" id="b4track" aria-label="Thermostat probe position track">' +
                '<span>COLD RIB</span><span>CABIN CENTER</span><span>HEATER BAY</span>' +
                '<div class="b4-pin" id="b4pin" role="slider" tabindex="0" aria-label="Drag thermostat probe pin"></div>' +
              '</div>' +
              '<div class="b4-btns">' +
                S2.probes.map(p => '<button type="button" class="b4-cbtn' + (st.sim.probe === p.id ? ' on' : '') + '" data-probe="' + p.id + '">' + E(p.label) + '</button>').join('') +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center">' +
              '<button type="button" class="b" style="padding:5px 10px;font-size:13px" data-say="' + S2.voices.avi1 + '">&#9654; AVI: 3 LEAKS</button>' +
              '<button type="button" class="b" style="padding:5px 10px;font-size:13px" data-say="' + S2.voices.avi2 + '">&#9654; AVI: BUYS TIME</button>' +
              '<button type="button" class="b" style="padding:5px 10px;font-size:13px" data-say="' + S2.voices.kay2 + '">&#9654; KAY: PROBE</button>' +
            '</div>' +
          '</div>';

        wireVoiceButtons();

        function renderSim() {
          const m = computeThermal(st.sim);
          const pinX = m.prbObj.x;
          $('#b4pin').style.left = pinX + '%';
          $('#b4prbv').textContent = m.prbObj.label.toUpperCase();
          $('#b4insv').textContent = st.sim.ins + ' cm';
          $('#b4flapv').textContent = st.sim.flap + '% OPEN';
          $('#b4tcam').textContent = 'THERMAL CAM: ' + (st.sim.tcam ? 'ON' : 'OFF');
          $('#b4tcam').classList.toggle('on', !!st.sim.tcam);
          $('#b4heat').textContent = 'HEATER: ' + (st.sim.heater ? 'AUTO' : 'OFF');
          $('#b4heat').className = 'b4-cbtn ' + (st.sim.heater ? 'ok on' : 'warn on');
          $('#b4store').textContent = 'HEAT STORAGE: ' + (st.sim.store ? 'PACKED' : 'EMPTY');
          $('#b4store').classList.toggle('on', !!st.sim.store);
          $('#b4dual').textContent = 'DUAL-PROBE CHECK: ' + (st.sim.dual ? 'ON' : 'OFF');
          $('#b4dual').classList.toggle('on', !!st.sim.dual);
          $$('[data-fin]').forEach(b => b.classList.toggle('on', b.dataset.fin === st.sim.fin));
          $$('[data-probe]').forEach(b => b.classList.toggle('on', b.dataset.probe === st.sim.probe));

          /* Build combined SVG: top = hab cross-section + 3 colored heat-loss arrows (+ optional thermal cam); bottom = 24.6h cabin curve */
          const wCond = Math.max(18, Math.min(130, Math.round(m.qCond / 7)));
          const wConv = Math.max(18, Math.min(130, Math.round(m.qConv / 3.8)));
          const wRad  = Math.max(14, Math.min(130, Math.round(m.qRad / 5.5)));

          /* Thermal camera false-color gradient overlay */
          const tcamSvg = st.sim.tcam
            ? '<defs><linearGradient id="tcamG" x1="0" y1="0" x2="1" y2="0">' +
                '<stop offset="0%" stop-color="#1d4ed8" stop-opacity="0.88"/>' +
                '<stop offset="22%" stop-color="#06b6d4" stop-opacity="0.65"/>' +
                '<stop offset="55%" stop-color="#f59e0b" stop-opacity="0.58"/>' +
                '<stop offset="100%" stop-color="#ef4444" stop-opacity="0.82"/>' +
              '</linearGradient></defs>' +
              '<rect x="18" y="14" width="320" height="118" rx="10" fill="url(#tcamG)"/>' +
              '<text x="26" y="30" fill="#e0f2fe" font-size="11" font-family="monospace" font-weight="700">IR CAM · AIRLOCK COLD BRIDGE (−62 °C RIB)</text>'
            : '';

          /* Probe pin position inside hab SVG */
          const pSvgX = st.sim.probe === 'rib' ? 30 : (st.sim.probe === 'center' ? 178 : 302);
          const pSvgY = st.sim.probe === 'rib' ? 72 : 66;

          /* 24.6-hour curve points */
          const gx0 = 46, gx1 = 532, gy0 = 152, gy1 = 248;
          const mapX = hr => gx0 + (hr / 24.6) * (gx1 - gx0);
          const mapY = t => gy1 - ((Math.max(-40, Math.min(30, t)) + 40) / 70) * (gy1 - gy0);
          const poly = m.pts.map(pt => mapX(pt.hr).toFixed(1) + ',' + mapY(pt.t).toFixed(1)).join(' ');
          const curveCol = m.damped ? '#4ade80' : (!st.sim.heater ? '#60a5fa' : (m.duty >= 90 ? '#ff6b6b' : '#ffb35c'));

          $('#b4viz').innerHTML =
            '<svg viewBox="0 0 550 264" role="img" aria-label="Hab heat leak vectors and 24.6-hour cabin temperature curve">' +
              /* Hab wall box */
              '<rect x="18" y="14" width="320" height="118" rx="10" fill="#0d1e38" stroke="#4da3d9" stroke-width="1.5"/>' +
              /* Insulation jacket thickness visual */
              '<rect x="18" y="14" width="320" height="118" rx="10" fill="none" stroke="' + (st.sim.fin === 'mylar' ? '#e2e8f0' : (st.sim.fin === 'painted' ? '#94a3b8' : '#334155')) + '" stroke-width="' + (2 + Math.round(st.sim.ins * 0.45)) + '" opacity="0.85"/>' +
              tcamSvg +
              /* Airlock cold bridge rib */
              '<rect x="20" y="22" width="14" height="102" rx="3" fill="#38bdf8" opacity="0.72"/>' +
              '<text x="40" y="124" fill="#93c5fd" font-size="10.5" font-family="monospace">HULL RIB</text>' +
              /* Heater bay */
              '<rect x="292" y="28" width="38" height="84" rx="5" fill="' + (m.bayTemp >= 35 ? '#ef4444' : '#f59e0b') + '" opacity="' + (st.sim.heater ? 0.55 : 0.16) + '"/>' +
              '<text x="311" y="124" text-anchor="middle" fill="#fde68a" font-size="10.5" font-family="monospace">HEATER ' + m.bayTemp + '°C</text>' +
              /* Heat storage blocks */
              (st.sim.store ? '<rect x="136" y="96" width="84" height="22" rx="4" fill="#22c55e" opacity="0.5" stroke="#4ade80"/><text x="178" y="111" text-anchor="middle" fill="#dcfce7" font-size="10.5" font-family="monospace" font-weight="700">HEAT STORAGE</text>' : '') +
              /* Probe pin + optional 2nd probe */
              '<circle cx="' + pSvgX + '" cy="' + pSvgY + '" r="8" fill="#ffd08a" stroke="#091326" stroke-width="2"/>' +
              '<text x="' + pSvgX + '" y="' + (pSvgY - 12) + '" text-anchor="middle" fill="#ffd08a" font-size="11" font-family="monospace" font-weight="700">P1: ' + m.probeRead + '°C</text>' +
              (st.sim.dual ? '<circle cx="212" cy="76" r="6" fill="#4ade80" stroke="#091326" stroke-width="1.5"/><text x="212" y="93" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">P2: ' + m.cabinTemp + '°C</text>' : '') +

              /* Three color-coded heat-loss arrows to -90 C Mars outside */
              '<text x="352" y="24" fill="#93c5fd" font-size="11" font-family="monospace" font-weight="700">3 HEAT PATHS (−90 °C MARS)</text>' +
              /* Conduction (orange) */
              '<line x1="352" y1="46" x2="' + (352 + wCond) + '" y2="46" stroke="#ff8c3a" stroke-width="7" stroke-linecap="round"/>' +
              '<polygon points="' + (352 + wCond) + ',38 ' + (366 + wCond) + ',46 ' + (352 + wCond) + ',54" fill="#ff8c3a"/>' +
              '<text x="352" y="65" fill="#ffb880" font-size="11.5" font-family="monospace" font-weight="700">Conduction: ' + m.qCond + ' W</text>' +
              /* Convection (cyan) */
              '<line x1="352" y1="84" x2="' + (352 + wConv) + '" y2="84" stroke="#38e8ff" stroke-width="7" stroke-linecap="round"/>' +
              '<polygon points="' + (352 + wConv) + ',76 ' + (366 + wConv) + ',84 ' + (352 + wConv) + ',92" fill="#38e8ff"/>' +
              '<text x="352" y="103" fill="#99f6ff" font-size="11.5" font-family="monospace" font-weight="700">Convection: ' + m.qConv + ' W</text>' +
              /* Radiation (purple) */
              '<line x1="352" y1="120" x2="' + (352 + wRad) + '" y2="120" stroke="#c084fc" stroke-width="7" stroke-linecap="round"/>' +
              '<polygon points="' + (352 + wRad) + ',112 ' + (366 + wRad) + ',120 ' + (352 + wRad) + ',128" fill="#c084fc"/>' +
              '<text x="352" y="138" fill="#e9d5ff" font-size="11.5" font-family="monospace" font-weight="700">Radiation: ' + m.qRad + ' W</text>' +

              /* 24.6-hour cabin temp curve */
              '<rect x="' + gx0 + '" y="' + mapY(24).toFixed(1) + '" width="' + (gx1 - gx0) + '" height="' + (mapY(18) - mapY(24)).toFixed(1) + '" fill="#22c55e" opacity="0.16"/>' +
              '<line x1="' + gx0 + '" y1="' + gy1 + '" x2="' + gx1 + '" y2="' + gy1 + '" stroke="#3b5b84" stroke-width="1"/>' +
              '<line x1="' + gx0 + '" y1="' + gy0 + '" x2="' + gx0 + '" y2="' + gy1 + '" stroke="#3b5b84" stroke-width="1"/>' +
              '<text x="8" y="' + (mapY(21) + 4).toFixed(1) + '" fill="#86efac" font-size="10.5" font-family="monospace">21°C</text>' +
              '<text x="12" y="' + (mapY(0) + 4).toFixed(1) + '" fill="#93c5fd" font-size="10.5" font-family="monospace">0°C</text>' +
              '<text x="4" y="' + (gy1 - 2) + '" fill="#93c5fd" font-size="10.5" font-family="monospace">−40°</text>' +
              '<text x="' + gx0 + '" y="261" fill="#b8d4f4" font-size="10.5" font-family="monospace">0 h</text>' +
              '<text x="' + ((gx0 + gx1) / 2) + '" y="261" text-anchor="middle" fill="#b8d4f4" font-size="10.5" font-family="monospace">12.3 h (SOL 16 NIGHT)</text>' +
              '<text x="' + gx1 + '" y="261" text-anchor="end" fill="#b8d4f4" font-size="10.5" font-family="monospace">24.6 h</text>' +
              '<polyline fill="none" stroke="' + curveCol + '" stroke-width="3" points="' + poly + '"/>' +
            '</svg>';

          /* Gauges */
          const dutyCls = m.duty <= 48 && st.sim.heater && st.sim.probe === 'center' ? 'ok' : (m.duty >= 90 ? 'bad' : 'warn');
          const airCls = m.cabinTemp >= 18 && m.cabinTemp <= 24 ? 'ok' : 'bad';
          const mismatch = st.sim.dual && Math.abs(m.probeRead - m.cabinTemp) > 4;
          $('#b4gauges').innerHTML =
            '<div class="b4-g ' + airCls + '"><small>CABIN AIR</small><b>' + m.cabinTemp + ' °C</b></div>' +
            '<div class="b4-g ' + (mismatch ? 'bad' : (st.sim.probe === 'center' ? 'ok' : 'warn')) + '"><small>PROBE 1</small><b>' + m.probeRead + ' °C</b></div>' +
            '<div class="b4-g ' + dutyCls + '"><small>HEATER DUTY</small><b>' + m.duty + '%</b></div>' +
            '<div class="b4-g"><small>NET LOSS</small><b>' + m.netLoss + ' W</b></div>';

          /* Dedicated formula lines (never concatenated inline with prose!) */
          $('#b4eq').innerHTML =
            '<span class="b4-eqline">Q_cond ~ ΔT / d &nbsp;|&nbsp; Q_conv ~ h · ΔT &nbsp;|&nbsp; Q_rad ~ ε · A · T⁴</span>' +
            '<span class="b4-eqsub">Live: d = ' + st.sim.ins + ' cm, ε = ' + m.finObj.e.toFixed(2) + ', flap = ' + st.sim.flap + '% → ' +
            m.qCond + ' W + ' + m.qConv + ' W + ' + m.qRad + ' W = ' + m.rawLoss + ' W' +
            (m.rtg ? ' × 0.80 (RTG bonus) = ' + m.netLoss + ' W' : '') + '</span>';

          /* Feedback banner */
          const fb = $('#b4sfb');
          if (!st.sim.heater) {
            st.sim.triedOff = true;
            fb.className = 'b4-fb warn';
            fb.innerHTML = '<b>INSULATION BUYS TIME, NOT HEAT:</b> With the heater OFF, the cabin still cools—just way slower at ' + st.sim.ins + ' cm' + (st.sim.store ? ' + Heat Storage' : '') + '. Turn Heater back to AUTO to lock the green curve!';
          } else if (mismatch) {
            fb.className = 'b4-fb bad';
            fb.innerHTML = '<b>DUAL-PROBE MISMATCH FLAGGED!</b> Probe 1 reads ' + m.probeRead + ' °C while Probe 2 reads ' + m.cabinTemp + ' °C (|ΔT| = ' + Math.abs(m.probeRead - m.cabinTemp) + ' °C &gt; 4 °C). Move Probe 1 to Cabin Center!';
          } else if (m.damped) {
            fb.className = 'b4-fb ok';
            fb.innerHTML = '<b>STATUS GREEN:</b> CABIN AIR ' + m.cabinTemp + ' °C · HEATER DUTY ' + m.duty + '% · ALL THREE HEAT PATHS DAMPED.' +
              (m.rtg ? ' <span style="color:#ffd08a">(' + E(S2.rtgBonus) + ')</span>' : '');
            if (!st.simDone) {
              st.simDone = true; save(st);
              if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
            }
            ok('ALL THREE HEAT PATHS DAMPED · CONTINUE TO YO’S TEST');
          } else {
            fb.className = 'b4-fb';
            fb.innerHTML = (m.rtg ? '<b style="color:#ffd08a">' + E(S2.rtgBonus) + '</b><br>' : '') +
              (st.sim.probe !== 'center' ? E(S2.kayIntro) : E(S2.kayMoved));
          }
          save(st);
          hk();
        }

        /* Wire all 7 controls */
        $('#b4ins').addEventListener('input', e => { st.sim.ins = +e.target.value; renderSim(); });
        $('#b4flap').addEventListener('input', e => { st.sim.flap = +e.target.value; if (GH.audio) GH.audio.sfx('relay', { vol: 0.35 }); renderSim(); });
        $$('[data-fin]').forEach(b => { b.onclick = () => { st.sim.fin = b.dataset.fin; if (GH.audio) GH.audio.sfx('tap', { vol: 0.5 }); renderSim(); }; });
        $$('[data-probe]').forEach(b => { b.onclick = () => { st.sim.probe = b.dataset.probe; if (GH.audio) GH.audio.sfx('relay', { vol: 0.5 }); renderSim(); }; });
        $('#b4store').onclick = () => { st.sim.store = !st.sim.store; if (GH.audio) GH.audio.sfx('relay', { vol: 0.45 }); renderSim(); };
        $('#b4dual').onclick = () => { st.sim.dual = !st.sim.dual; if (GH.audio) GH.audio.sfx('beep', { vol: 0.45 }); renderSim(); };
        $('#b4heat').onclick = () => { st.sim.heater = !st.sim.heater; if (GH.audio) GH.audio.sfx('relay', { vol: 0.55 }); renderSim(); };
        $('#b4tcam').onclick = () => { st.sim.tcam = !st.sim.tcam; if (GH.audio) GH.audio.sfx('beep', { vol: 0.45 }); renderSim(); };

        /* Pointer drag on the Thermostat Probe Track */
        const track = $('#b4track');
        let dragging = false;
        function setFromClientX(cx) {
          const r = track.getBoundingClientRect();
          const frac = Math.max(0, Math.min(1, (cx - r.left) / r.width));
          st.sim.probe = frac < 0.33 ? 'rib' : (frac < 0.67 ? 'center' : 'heater');
          renderSim();
        }
        track.addEventListener('pointerdown', e => { dragging = true; track.setPointerCapture && track.setPointerCapture(e.pointerId); setFromClientX(e.clientX); });
        track.addEventListener('pointermove', e => { if (dragging) setFromClientX(e.clientX); });
        track.addEventListener('pointerup', () => { dragging = false; if (GH.audio) GH.audio.sfx('relay', { vol: 0.45 }); });

        A.setSim = patch => { Object.assign(st.sim, patch); renderSim(); };
        A.plug = () => {
          Object.assign(st.sim, { ins: 14, fin: 'mylar', flap: 10, store: true, probe: 'center', dual: true, heater: true });
          renderSim();
        };

        renderSim();
        if (st.simDone) ok('ALL THREE HEAT PATHS DAMPED · CONTINUE TO YO’S TEST');
        else prompt('DAMP ALL 3 HEAT PATHS & MOVE PROBE TO CABIN CENTER');
      }

      /* ==================== STAGE 3: YO'S "SAUNA MODE" QA BEAT & DAD MEMORY ==================== */
      else if (sid === 'yo_qa') {
        const S3 = D.stage3;
        function drawYo() {
          const tested = !!st.yoTested;
          const dualOn = !!st.yoDualOn;
          F.body.innerHTML =
            '<div class="b4-col L">' +
              artBox(S3.art, 290) +
              '<div class="b4-gauges" style="grid-template-columns:repeat(3,1fr)">' +
                '<div class="b4-g ' + (tested ? 'bad' : 'ok') + '"><small>PROBE 1 (GEL)</small><b>' + (tested ? '4 °C' : '21 °C') + '</b></div>' +
                '<div class="b4-g ok"><small>PROBE 2 (AIR)</small><b>' + (dualOn ? '21 °C' : '—') + '</b></div>' +
                '<div class="b4-g ' + (tested && !dualOn ? 'bad' : 'ok') + '"><small>HEATER DUTY</small><b>' + (tested && !dualOn ? '100%' : '38%') + '</b></div>' +
              '</div>' +
              '<div class="b4-fb ' + (dualOn ? 'ok' : (tested ? 'bad' : '')) + '">' +
                (dualOn
                  ? '<b>MISMATCH FLAGGED:</b> |T₁ − T₂| = |4 °C − 21 °C| = 17 °C &gt; 4 °C. Heater held safe at 38%!'
                  : (tested ? '<b>ALARM:</b> ' + E(S3.alarm) : 'Yo just wandered past the thermostat holding something from the medical kit…')) +
              '</div>' +
            '</div>' +
            '<div class="b4-col R">' +
              (!tested
                ? '<div class="b4-dlg">' + sayLine('yo', 'YO', 'Hey Avi! Watch what happens when I test your new thermostat…') + '</div>' +
                  '<button type="button" class="b pri" id="b4yoGo" style="align-self:flex-start;padding:12px 18px;font-size:18px">WATCH YO’S “SAUNA MODE” TEST ▸</button>'
                : '<div class="b4-dlg">' +
                    sayLine('yo', 'YO', S3.yoLine, S3.voices.yo1) +
                    '<div class="b4-alarm"><span>&#9888; ' + E(S3.alarm) + '</span>' +
                      '<button type="button" class="b" style="padding:2px 8px;font-size:12px" data-say="' + S3.voices.alarm + '">&#9654;</button></div>' +
                    sayLine('', 'AVI', S3.avi1, S3.voices.avi1) +
                    sayLine('dad', 'DAD MEMORY', S3.dadMemory, S3.voices.dad) +
                    sayLine('', 'AVI', S3.avi2, S3.voices.avi2) +
                  '</div>' +
                  (!dualOn
                    ? '<button type="button" class="b pri" id="b4yoDual" style="align-self:flex-start;padding:10px 16px;font-size:17px">ENABLE DUAL-PROBE SANITY CHECK ▸</button>'
                    : '')) +
            '</div>';

          wireVoiceButtons();
          if (GH.lamps) {
            GH.lamps.setWarn(tested && !dualOn);
            GH.lamps.setMessage(false); /* Dad Memory NEVER lights white Message lamp! */
          }
          if ($('#b4yoGo')) {
            $('#b4yoGo').onclick = () => {
              st.yoTested = true; save(st);
              if (GH.audio) { GH.audio.sfx('alarm', { vol: 0.6 }); GH.audio.voice(S3.voices.yo1); }
              drawYo();
              prompt('ENABLE THE DUAL-PROBE SANITY CHECK TO STOP THE RUNAWAY');
              hk();
            };
          }
          if ($('#b4yoDual')) {
            $('#b4yoDual').onclick = () => {
              st.yoDualOn = true; save(st);
              if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
              drawYo();
              ok('TWO IS ONE, ONE IS NONE · CONTINUE TO THERMAL PLAN');
            };
          }
          if (dualOn) ok('TWO IS ONE, ONE IS NONE · CONTINUE TO THERMAL PLAN');
          else if (tested) { prompt('ENABLE THE DUAL-PROBE SANITY CHECK TO STOP THE RUNAWAY'); hk(); }
          else { prompt('RUN YO’S QA TEST ON THE NEW THERMOSTAT'); hk(); }
        }
        A.triggerYo = () => { if ($('#b4yoGo')) $('#b4yoGo').click(); };
        A.enableDual = () => { if ($('#b4yoDual')) $('#b4yoDual').click(); };
        A.plug = () => { st.yoTested = true; st.yoDualOn = true; save(st); drawYo(); };
        drawYo();
      }

      /* ==================== STAGE 4: HEAT STORAGE & SENSOR TRADE-OFF + RISK CARD ==================== */
      else if (sid === 'trade') {
        const S4 = D.stage4;
        const rtg = hasRTG();
        let curPick = st.tradePick || null;

        function drawTrade() {
          const committed = !!st.tradeCommitted;
          const opt = S4.options.find(o => o.k === curPick);
          F.body.innerHTML =
            '<div class="b4-col L">' +
              artBox(S4.art, 195) +
              '<div class="b4-dlg">' +
                sayLine('kay', 'KAY', S4.kayLine + (rtg ? ' ' + S4.rtgBonus : ''), S4.voices.kay) +
                sayLine('', 'AVI', S4.aviLine, S4.voices.avi) +
              '</div>' +
              '<div class="b4-disc"><b>DISCUSSED TRADE-OFFS ON THE TABLE:</b><br>' +
                S4.discussed.map(d => '• <b>' + E(d.title) + ':</b> ' + E(d.note)).join('<br>') +
              '</div>' +
            '</div>' +
            '<div class="b4-col R">' +
              '<div class="eyebrow" style="color:#ffd08a">HEAT STORAGE PACKED ON EVERY PATH · PICK SENSOR PLAN</div>' +
              '<div class="b4-opts">' +
                S4.options.map(o =>
                  '<button type="button" class="b4-opt' + (curPick === o.k ? ' on' : '') + '" data-tk="' + o.k + '"' + (committed ? ' disabled' : '') + '>' +
                    '<b>' + E(o.name) + '</b>' +
                    '<span class="meta">' + E(o.cost) + '</span>' +
                    '<p>' + E(o.summary) + '</p>' +
                  '</button>'
                ).join('') +
              '</div>' +
              '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
                '<button type="button" class="b pri" id="b4cm"' + (!curPick || committed ? ' disabled' : '') + '>' +
                  (committed ? 'PLAN COMMITTED ✓' : 'COMMIT THERMAL PLAN ▸') +
                '</button>' +
                (committed && curPick === 'single'
                  ? '<button type="button" class="b" id="b4viewRk">VIEW RISK CARD</button>'
                  : '') +
              '</div>' +
              '<div class="b4-fb' + (committed ? (curPick === 'dual' ? ' ok' : ' warn') : '') + '" id="b4tfb">' +
                (committed
                  ? (curPick === 'dual'
                      ? '<b>COMMITTED:</b> Dual Thermal Probes + Heat Storage installed (−3 parts, 0 launch mass). Zero thermal Risk card!'
                      : '<b>COMMITTED:</b> Single Probe + Heat Storage (−2 parts, 0 launch mass). OPEN Risk Card logged: “Single thermal sensor”.')
                  : (opt ? 'Selected: ' + E(opt.name) + '. Click COMMIT THERMAL PLAN to lock in.' : 'Choose Dual Thermal Probes or Single Probe, then commit.')) +
              '</div>' +
              '<div class="h-bars" style="margin-top:auto">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '</div>';

          wireVoiceButtons();
          $$('[data-tk]').forEach(b => {
            b.onclick = () => {
              if (st.tradeCommitted) return;
              curPick = b.dataset.tk;
              drawTrade();
            };
          });
          if ($('#b4cm')) {
            $('#b4cm').onclick = () => {
              if (!curPick || st.tradeCommitted) return;
              const chosen = S4.options.find(o => o.k === curPick);
              st.tradePick = curPick;
              st.tradeCommitted = true;
              save(st);
              if (GH.spend) GH.spend({ parts: chosen.parts, sols: 0 });
              if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
              if (chosen.risk) {
                if (GH.addRisk) GH.addRisk(chosen.risk);
                if (GH.openRiskPopup) GH.openRiskPopup(chosen.risk);
              }
              drawTrade();
              ok('THERMAL PLAN LOCKED IN · CONTINUE TO GOT IT NOTES');
            };
          }
          if ($('#b4viewRk')) {
            $('#b4viewRk').onclick = () => { const singleOpt = S4.options.find(o => o.k === 'single');
              if (singleOpt && singleOpt.risk && GH.openRiskPopup) GH.openRiskPopup(singleOpt.risk); };
          }
          if (committed) ok('THERMAL PLAN LOCKED IN · CONTINUE TO GOT IT NOTES');
          else { prompt('CHOOSE YOUR SENSOR PLAN AND COMMIT'); hk(); }
        }
        A.choose = k => { curPick = k; drawTrade(); };
        A.commit = () => { if ($('#b4cm') && !$('#b4cm').disabled) $('#b4cm').click(); };
        A.plug = () => { curPick = 'dual'; drawTrade(); A.commit(); };
        drawTrade();
      }

      /* ==================== STAGE 5: GOT IT QUIZ + OPTIONAL MORE FOR MY NOTES ==================== */
      else if (sid === 'quiz') {
        const S5 = D.stage5;
        function drawQuiz() {
          const picked = st.quizPick || null;
          const revealed = !!picked;
          F.body.innerHTML =
            '<div class="b4-qwrap">' +
              GH.kay(S5.prompt, 'kt01_neutral_listening.jpg') +
              '<div class="b4-qopts">' +
                S5.choices.map(c =>
                  '<button type="button" class="b4-qopt ' + (c.ok ? 'right' : 'wrong') +
                    (picked === c.k ? ' picked' : '') + (revealed ? ' revealed' : '') + '" data-qk="' + c.k + '">' +
                    '<span>' + E(c.text) + '</span>' +
                    (revealed ? '<span class="why">' + E(c.why) + '</span>' : '') +
                  '</button>'
                ).join('') +
              '</div>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px">' +
                '<div class="b4-fb' + (st.quizDone ? ' ok' : '') + '" style="flex:1">' +
                  (st.quizDone
                    ? '<b>FILED TO GOT IT NOTES:</b> Block all three heat paths and place redundant sensors where they measure the truth.'
                    : 'Pick the core engineering principle for your Got It notes. All four explanations appear so you see why each option lands or misses.') +
                '</div>' +
                '<button type="button" class="b" id="b4more" style="white-space:nowrap">MORE FOR MY NOTES (2) ▸</button>' +
              '</div>' +
            '</div>';

          $$('.b4-qopt').forEach(b => { b.onclick = () => A.answer(b.dataset.qk); });
          $('#b4more').onclick = () => A.openMore();
        }

        A.answer = k => {
          const c = S5.choices.find(x => x.k === k);
          if (!c) return;
          st.quizPick = k;
          if (c.ok) {
            st.quizDone = true;
            if (GH.fileNote) GH.fileNote('t_b4_quiz');
            if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
          } else {
            if (GH.audio) GH.audio.sfx('beep', { vol: 0.45 });
          }
          save(st);
          drawQuiz();
          if (st.quizDone) ok('GOT IT FILED · CHECK MORE FOR MY NOTES OR CONTINUE');
          else { prompt('TRY AGAIN — PICK THE FULL THERMAL PRINCIPLE'); hk(); }
        };

        A.openMore = () => {
          let idx = 0;
          const picks = {};
          function renderMore() {
            const m = S5.more[idx];
            const pk = picks[idx];
            const html =
              '<div class="eyebrow" style="color:#ffd08a">' + E(m.concept) + ' · QUESTION ' + (idx + 1) + ' OF ' + S5.more.length + '</div>' +
              '<p class="lead" style="font-size:20px;margin:6px 0 10px;color:#fff">' + E(m.q) + '</p>' +
              '<div class="b4-qopts">' +
                m.choices.map(c =>
                  '<button type="button" class="b4-qopt ' + (c.ok ? 'right' : 'wrong') +
                    (pk === c.k ? ' picked' : '') + (pk ? ' revealed' : '') + '" data-mk="' + c.k + '">' +
                    '<span>' + E(c.text) + '</span>' +
                    (pk ? '<span class="why">' + E(c.why) + '</span>' : '') +
                  '</button>'
                ).join('') +
              '</div>' +
              '<div style="display:flex;justify-content:space-between;margin-top:12px">' +
                '<button type="button" class="b" id="b4mprev"' + (idx === 0 ? ' disabled' : '') + '>◂ PREV</button>' +
                '<button type="button" class="b pri" id="b4mnext">' + (idx + 1 < S5.more.length ? 'NEXT QUESTION ▸' : 'DONE') + '</button>' +
              '</div>';
            if (GH.dialog) {
              GH.dialog({ title: 'MORE FOR MY NOTES · BUILD 4', html: html });
              const dlg = document.getElementById('gh-dlg');
              if (dlg) {
                dlg.querySelectorAll('[data-mk]').forEach(b => {
                  b.onclick = () => { picks[idx] = b.dataset.mk; renderMore(); };
                });
                const pv = dlg.querySelector('#b4mprev');
                const nx = dlg.querySelector('#b4mnext');
                if (pv) pv.onclick = () => { if (idx > 0) { idx--; renderMore(); } };
                if (nx) nx.onclick = () => { if (idx + 1 < S5.more.length) { idx++; renderMore(); } else if (GH.closeDialog) GH.closeDialog(); };
              }
            }
          }
          renderMore();
        };

        A.plug = () => A.answer('right');
        drawQuiz();
        if (st.quizDone) ok('GOT IT FILED · CHECK MORE FOR MY NOTES OR CONTINUE');
        else { prompt('PICK THE PRINCIPLE THAT GOES IN YOUR GOT IT NOTES'); hk(); }
      }

      /* ==================== STAGE 6: WRAP · CODE LAW #7 DECRYPTED ==================== */
      else if (sid === 'wrap') {
        const S6 = D.stage6;
        st.done = true; save(st);
        PW_STORE.done(4);
        const plan = D.stage4.options.find(o => o.k === (st.tradePick || 'dual')) || D.stage4.options[0];
        const laws = S6.laws.map(id => (window.PW_SC || []).find(c => c.id === id)).filter(Boolean);

        F.body.innerHTML =
          '<div class="b4-col L">' +
            artBox(S6.art, 320) +
            '<div class="h-bars">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '<div class="b4-fb ok"><b>BUILD 4 COMPLETE</b> · Plan: ' + E(plan.name) + '</div>' +
          '</div>' +
          '<div class="b4-col R">' +
            GH.kay('All three heat paths are damped, the hab is holding a steady 21 °C through the −90 °C night, and Code Law #7 is decrypted in THE CODE. Keep that medical kit on the bench—we’ll need it tomorrow morning.', 'kt04_grudging_approval.jpg') +
            '<div class="eyebrow" style="color:#ffd08a;margin-top:4px">DECRYPTED IN THE CODE</div>' +
            '<div class="b4-laws">' +
              laws.map(c =>
                '<div class="b4-law"><div><b>' + E(c.title) + '</b><small>' + E(c.b + ' · ' + c.topic) + '</small></div>' +
                '<button type="button" class="b" data-law="' + c.id + '">OPEN LAW ▸</button></div>'
              ).join('') +
            '</div>' +
            (GH.eveningStreamHtml ? GH.eveningStreamHtml(4) : '') +
            '<div class="b4-fb"><b>NEXT UP IN LEG 2:</b> Sol 17 Morning · Medical Interlude (7-step structured diagnosis).</div>' +
          '</div>';

        A.openLaw = id => { if (GH.openCard) GH.openCard(id); };
        $$('[data-law]').forEach(b => { b.onclick = () => A.openLaw(b.dataset.law); });
        ok('BUILD 4 COMPLETE · RETURN TO MAIN DECK');
      }
    }
  });
})();
