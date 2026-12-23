/* GET HOME · Build 6: Find Water (#/b6/1..7 · Leg 3 · Sol 40 Morning)
   Canon: Full Game Script Rev 2 (pp. 40-44).
   Stages: 1 opening+eureka+picker, 2 Toy 6A (A-Frame Trig & Winch Gears), 3 Yo QA beat,
           4 Toy 6B (Polarity Diode & 2:1 Electrolysis), 5 EV Water Trade-Off & Split Tanks,
           6 Got It Quiz + More for my notes, 7 Wrap & Code Laws #11-#13. */
(function () {
  const E = GH.esc;
  const U = GH.units;
  const NM = GH.nm;
  const STORE_KEY = 'gh.b6';

  function loadSt() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveSt(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function defaults(s) {
    s = s || {};
    if (typeof s.angle !== 'number') s.angle = 12;
    if (typeof s.ratio !== 'number') s.ratio = 1;
    if (typeof s.torqueLim !== 'number') s.torqueLim = 100;
    if (!s.loadId) s.loadId = 'ice';
    if (!s.polarity) s.polarity = 'fwd';
    if (!s.fuse) s.fuse = 'in';         // 'in' | 'blown' | 'empty'
    if (!s.diode) s.diode = 'bypass';   // 'bypass' | 'in'
    if (typeof s.currentA !== 'number') s.currentA = 0;
    if (typeof s.o2ml !== 'number') s.o2ml = 0;
    if (!s.mn) s.mn = {};
    return s;
  }

  function sayLine(cls, who, text, voice) {
    const btn = voice
      ? '<button type="button" class="b6-btn vplay" data-say="' + E(voice) + '" aria-label="Play voice line">&#9654; PLAY</button>'
      : '';
    return '<div class="b6-line' + (cls ? ' ' + cls : '') + '">' +
      '<div class="b6-who"><span>' + E(who) + '</span>' + btn + '</div>' +
      '<p class="b6-txt">' + U(E(NM(text))) + '</p></div>';
  }

  function sfx(name, opts) {
    if (GH.audio && GH.audio.sfx) GH.audio.sfx(name, opts);
  }
  function voice(url) {
    if (GH.audio && GH.audio.voice && url) GH.audio.voice(url);
  }

  /* Pure physics calculations for Toy 6A */
  function calc6A(st) {
    const D = GH_B6.stage2;
    const load = D.loads.find(l => l.id === st.loadId) || D.loads[0];
    const rad = st.angle * Math.PI / 180;
    const sinT = Math.sin(rad);
    const tensionN = Math.round(load.weightN / (2 * sinT));
    const snapped = tensionN > D.cableLimitN;
    const angleSafe = st.angle >= 55 && !snapped;
    const reqTorqueNm = Math.round(load.weightN * load.drumRadiusM);
    const outTorqueNm = Math.round(st.torqueLim * st.ratio);
    const torqueOk = outTorqueNm >= reqTorqueNm && st.ratio >= 6;
    const drumRpm = +(60 / st.ratio).toFixed(1);
    const workJ = load.weightN * D.liftHeightM; // Force x Distance stays constant!
    const solved = angleSafe && torqueOk;
    return { load, sinT, tensionN, snapped, angleSafe, reqTorqueNm, outTorqueNm, torqueOk, drumRpm, workJ, solved };
  }

  GH.screen('b6', {
    render(stage, args) {
      const D = GH_B6;
      const n = Math.max(1, Math.min(7, parseInt(args[0] || '1', 10) || 1));
      const sid = D.stages[n - 1];
      const st = defaults(loadSt());
      let gearTimer = null;

      const prevHref = n > 1 ? '#/b6/' + (n - 1) : '#/deck';
      const nextHref = n < 7 ? '#/b6/' + (n + 1) : '#/deck';

      const F = GH.frame({
        id: 'b6-' + n,
        kicker: D.kicker,
        title: D.title + ' · ' + n + '/7',
        home: true,
        bar: '<a class="b" href="' + prevHref + '">◂ ' + (n > 1 ? 'BACK' : 'DECK') + '</a>' +
          '<div class="prompt" id="prompt"></div>' +
          '<div class="grow"></div>' +
          '<a class="b pri" id="next" href="' + nextHref + '">' + (n < 7 ? 'NEXT ▸' : 'MAIN DECK ▸') + '</a>'
      });

      const promptEl = F.root.querySelector('#prompt');
      const nextEl = F.root.querySelector('#next');
      const A = {};

      function setNext(ready, promptText) {
        if (nextEl) {
          nextEl.classList.toggle('off', !ready);
          nextEl.setAttribute('aria-disabled', ready ? 'false' : 'true');
          nextEl.style.pointerEvents = ready ? '' : 'none';
          nextEl.style.opacity = ready ? '' : '.42';
        }
        GH.instr(promptEl, promptText, !ready);
      }

      function wireVoiceButtons(root) {
        root.querySelectorAll('[data-say]').forEach(b => {
          b.onclick = () => voice(b.dataset.say);
        });
      }

      function updateHook(extra) {
        GH.hook('b6', Object.assign({ stage: sid, n, st, A }, extra || {}));
      }

      /* ---------------- STAGE 1: Opening, Eureka #3, Dad Memory, M11 Picker ---------------- */
      if (n === 1) {
        const S1 = D.stage1;
        function draw1() {
          const picked = st.pick1 || '';
          const solved = picked === 'winchkit';
          F.body.innerHTML =
            '<div class="b6-grid">' +
              '<div class="b6-col">' +
                '<div class="b6-art">' +
                  '<img src="' + E(S1.art.img) + '" alt="' + E(S1.art.alt) + '">' +
                  '<div class="tg"><span class="tg-top">' + E(S1.art.badgeTop) + '</span><span class="tg-sub">' + E(S1.art.badgeSub) + '</span></div>' +
                '</div>' +
                '<div class="b6-sfx">' + E(S1.sfxCue) + '</div>' +
                '<div class="b6-eq">' +
                  '<div class="eq-f">T = W / (2 · sin θ)</div>' +
                  '<div class="eq-s">At θ = 12°: sin(12°) = 0.208 → T = 1,200 / 0.416 = 2,886 N (OVERLOAD)</div>' +
                  '<div class="eq-p">Raise the A-frame legs past 55° so sin(θ) climbs and cable tension drops safely into green.</div>' +
                '</div>' +
              '</div>' +
              '<div class="b6-col">' +
                '<div class="b6-scroll" id="b6s1">' +
                  S1.lines.map(l => sayLine(l.cls, l.who, l.text, l.voice)).join('') +
                  '<div class="b6-line dad">' +
                    '<div class="b6-who"><span>' + E(S1.dadMemory.tag) + '</span><button type="button" class="b6-btn vplay" data-say="' + E(S1.dadMemory.voice) + '">&#9654; PLAY</button></div>' +
                    '<p class="b6-txt">' + U(E(NM(S1.dadMemory.text))) + '</p>' +
                    '<p class="b6-sub">Dad memory logged (does not light the white Message lamp).</p>' +
                  '</div>' +
                  '<div class="b6-box">' +
                    '<div class="b6-hd"><span>' + E(S1.pickerTitle) + '</span><span>' + (solved ? 'KIT READY' : 'PICK 1') + '</span></div>' +
                    '<div class="b6-opts">' +
                      S1.pickerOpts.map(o => {
                        const isSel = picked === o.id;
                        const cls = isSel ? (o.right ? ' ok' : ' bad') : '';
                        return '<button type="button" class="b6-opt' + cls + '" data-pick="' + E(o.id) + '">' +
                          '<span><b>' + E(o.name) + '</b> — ' + E(o.desc) + '</span>' +
                          (isSel ? '<span class="owhy">' + U(E(o.fb)) + '</span>' : '') +
                        '</button>';
                      }).join('') +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';
          GH.scroller(F.body.querySelector('#b6s1'));
          wireVoiceButtons(F.body);
          F.body.querySelectorAll('[data-pick]').forEach(b => {
            b.onclick = () => A.pick(b.dataset.pick);
          });
          setNext(solved, solved ? 'Kit selected (−3 parts) — head to Toy 6A.' : 'Grab the winch kit from the M11 Part & Tool Picker.');
          updateHook({ solved });
        }
        A.pick = id => {
          st.pick1 = id;
          saveSt(st);
          sfx(id === 'winchkit' ? 'ok' : 'tap');
          draw1();
        };
        A.plug = () => A.pick('winchkit');
        draw1();
      }

      /* ---------------- STAGE 2: Toy 6A — Crater A-Frame Trig & Turning Winch Gears ---------------- */
      if (n === 2) {
        const D2 = D.stage2;
        let phase = 0;

        function svg6A(p) {
          // A-frame triangle geometry scaled cleanly in 560x270 viewBox
          const rad = st.angle * Math.PI / 180;
          const span = 120;
          const apexY = Math.max(24, Math.min(185, 195 - Math.tan(Math.min(rad, 1.38)) * 75));
          const leftX = 48, rightX = 288, midX = 168;
          const cableCol = p.snapped ? '#ff645a' : (p.angleSafe ? '#4ef0a5' : '#ffbe55');
          // Meshing gears on the right side of the SVG
          const g1x = 395, g1y = 118, g1r = 26;
          const g2r = st.ratio === 1 ? 26 : (st.ratio === 3 ? 40 : (st.ratio === 6 ? 52 : 62));
          const g2x = g1x + g1r + g2r + 2, g2y = 118;
          const spokes = (cx, cy, r, deg, col) => {
            let s = '<g transform="rotate(' + deg.toFixed(1) + ' ' + cx + ' ' + cy + ')">';
            s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="rgba(26,56,96,.85)" stroke="' + col + '" stroke-width="3" stroke-dasharray="7 4"/>';
            for (let k = 0; k < 6; k++) {
              const a = k * Math.PI / 3;
              s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(a) * (r - 4)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (r - 4)).toFixed(1) + '" stroke="' + col + '" stroke-width="2.2"/>';
            }
            s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + col + '"/></g>';
            return s;
          };
          const a1 = phase * 36;
          const a2 = -(phase * 36) / st.ratio;

          return '<svg viewBox="0 0 560 260" aria-label="Crater A-frame force-vector triangle and meshing winch gears">' +
            '<rect x="0" y="0" width="560" height="260" rx="10" fill="#061224"/>' +
            /* Crater rim & floor */
            '<path d="M0 198 L70 198 L108 248 L228 248 L266 198 L330 198 L330 260 L0 260 Z" fill="#3a1c14" stroke="#994b32" stroke-width="1.5"/>' +
            '<rect x="115" y="236" width="106" height="12" rx="4" fill="#7ee8ff" opacity=".78"/>' +
            /* A-frame legs */
            '<line x1="' + (leftX + 12) + '" y1="198" x2="' + midX + '" y2="' + apexY.toFixed(1) + '" stroke="#cbdcf0" stroke-width="5" stroke-linecap="round"/>' +
            '<line x1="' + (rightX - 12) + '" y1="198" x2="' + midX + '" y2="' + apexY.toFixed(1) + '" stroke="#cbdcf0" stroke-width="5" stroke-linecap="round"/>' +
            /* Hoist cable & force vectors */
            (p.snapped
              ? '<line x1="' + leftX + '" y1="198" x2="' + (midX - 18) + '" y2="' + (apexY + 12).toFixed(1) + '" stroke="#ff645a" stroke-width="3" stroke-dasharray="5 4"/>' +
                '<text x="' + midX + '" y="' + Math.max(20, apexY - 8).toFixed(1) + '" text-anchor="middle" fill="#ff7a70" font-size="13" font-weight="800" font-family="monospace">SNAP! T &gt; ' + D2.cableLimitN + ' N</text>'
              : '<line x1="' + leftX + '" y1="198" x2="' + midX + '" y2="' + apexY.toFixed(1) + '" stroke="' + cableCol + '" stroke-width="3.2"/>' +
                '<line x1="' + rightX + '" y1="198" x2="' + midX + '" y2="' + apexY.toFixed(1) + '" stroke="' + cableCol + '" stroke-width="3.2"/>') +
            /* Vertical lift line & load */
            '<line x1="' + midX + '" y1="' + apexY.toFixed(1) + '" x2="' + midX + '" y2="212" stroke="#7ee8ff" stroke-width="2.5" stroke-dasharray="4 3"/>' +
            '<rect x="' + (midX - 24) + '" y="210" width="48" height="24" rx="4" fill="' + (st.loadId === 'ice' ? '#7be6ff' : '#ffb86c') + '" stroke="#081424" stroke-width="2"/>' +
            '<text x="' + midX + '" y="226" text-anchor="middle" fill="#061224" font-size="11" font-weight="800" font-family="monospace">' + p.load.weightN + ' N</text>' +
            /* Angle arc label */
            '<text x="' + (leftX + 36) + '" y="191" fill="#ffe09c" font-size="13" font-weight="800" font-family="monospace">θ = ' + st.angle + '°</text>' +
            '<text x="16" y="22" fill="#8ad8ff" font-size="12" font-weight="800" font-family="monospace">A-FRAME FORCE TRIANGLE</text>' +
            /* Divider & Meshing Winch Gears */
            '<line x1="336" y1="14" x2="336" y2="246" stroke="rgba(126,200,255,.25)" stroke-dasharray="4 4"/>' +
            '<text x="350" y="22" fill="#8ad8ff" font-size="12" font-weight="800" font-family="monospace">MESHING WINCH GEARS (' + st.ratio + ':1)</text>' +
            spokes(g1x, g1y, g1r, a1, '#7ee8ff') +
            spokes(g2x, g2y, g2r, a2, p.torqueOk ? '#4ef0a5' : '#ffbe55') +
            '<text x="' + g1x + '" y="206" text-anchor="middle" fill="#9ee6ff" font-size="11" font-family="monospace">MOTOR 60 RPM</text>' +
            '<text x="' + g2x + '" y="206" text-anchor="middle" fill="' + (p.torqueOk ? '#7effba' : '#ffe09c') + '" font-size="11" font-family="monospace">DRUM ' + p.drumRpm + ' RPM</text>' +
            /* Constant Work Joules Bar */
            '<rect x="350" y="222" width="196" height="24" rx="5" fill="#0c203c" stroke="#7ee8ff" stroke-width="1.2"/>' +
            '<rect x="352" y="224" width="' + Math.round(Math.min(192, (p.workJ / 60000) * 192)) + '" height="20" rx="4" fill="#38c8ff" opacity=".82"/>' +
            '<text x="448" y="238" text-anchor="middle" fill="#061224" font-size="11" font-weight="800" font-family="monospace">WORK = ' + p.workJ.toLocaleString() + ' J (CONSTANT)</text>' +
          '</svg>';
        }

        function draw2(skipVoice) {
          const p = calc6A(st);
          const wasSolved = !!st.toy6aDone;
          if (p.solved && !st.toy6aDone) {
            st.toy6aDone = true;
            saveSt(st);
            sfx('ok');
            if (!skipVoice) voice(D2.aviVoice);
          }
          F.body.innerHTML =
            '<div class="b6-grid toy">' +
              '<div class="b6-col">' +
                '<div class="b6-svgbox" id="svg6a">' + svg6A(p) + '</div>' +
                '<div class="b6-pills">' +
                  '<div class="b6-pill ' + (p.angleSafe ? 'ok' : (p.snapped ? 'bad' : '')) + '"><span>CABLE TENSION T</span><b>' + p.tensionN + ' N</b></div>' +
                  '<div class="b6-pill ' + (p.torqueOk ? 'ok' : 'bad') + '"><span>OUTPUT TORQUE</span><b>' + p.outTorqueNm + ' N·m</b></div>' +
                  '<div class="b6-pill ok"><span>WORK (30 m LIFT)</span><b>' + p.workJ.toLocaleString() + ' J</b></div>' +
                '</div>' +
                '<div class="b6-eq">' +
                  '<div class="eq-f">T = W / (2 · sin θ) &nbsp; | &nbsp; Torque_out = Torque_in × Ratio &nbsp; | &nbsp; Work = Force × Distance</div>' +
                  '<div class="eq-s">T = ' + p.load.weightN + ' / (2 · ' + p.sinT.toFixed(3) + ') = ' + p.tensionN + ' N (limit ' + D2.cableLimitN + ' N) · Need ' + p.reqTorqueNm + ' N·m</div>' +
                '</div>' +
              '</div>' +
              '<div class="b6-col">' +
                '<div class="b6-scroll" id="b6s2">' +
                  '<div class="b6-box b6-ctrl">' +
                    '<div class="b6-hd"><span>TOY 6A CONTROLS</span><span>' + (p.solved ? 'NOMINAL' : 'TUNE BOTH') + '</span></div>' +
                    '<label class="b6-sl"><span>A-Frame Cable Angle θ (10° to 85°): <b>' + st.angle + '°</b> (need ≥ 55°)</span>' +
                      '<input type="range" id="slAngle" min="10" max="85" step="1" value="' + st.angle + '" aria-label="Cable angle slider 10 to 85 degrees"></label>' +
                    '<div><div class="b6-hd" style="margin-bottom:5px"><span>WINCH GEAR RATIO</span><span>DRUM ' + p.drumRpm + ' RPM</span></div>' +
                      '<div class="b6-row">' + D2.ratios.map(r => '<button type="button" class="b6-btn' + (st.ratio === r ? ' on' : '') + '" data-ratio="' + r + '">' + r + ':1</button>').join('') + '</div></div>' +
                    '<label class="b6-sl"><span>Motor Torque Limit (60 to 140 N·m): <b>' + st.torqueLim + ' N·m</b></span>' +
                      '<input type="range" id="slTorq" min="60" max="140" step="5" value="' + st.torqueLim + '" aria-label="Motor torque limit slider"></label>' +
                    '<div><div class="b6-hd" style="margin-bottom:5px"><span>LIFT LOAD TOGGLE</span><span>W = ' + p.load.weightN + ' N</span></div>' +
                      '<div class="b6-row">' + D2.loads.map(ld => '<button type="button" class="b6-btn' + (st.loadId === ld.id ? ' on' : '') + '" data-load="' + E(ld.id) + '">' + E(ld.label) + '</button>').join('') + '</div></div>' +
                  '</div>' +
                  (p.snapped ? '<div class="b6-warn">CABLE OVERLOAD SNAP! Angle ' + st.angle + '° is too shallow — raise the A-frame legs past 55°!</div>' : '') +
                  (p.solved ? sayLine('', 'AVI', D2.aviLine, D2.aviVoice) : '') +
                '</div>' +
              '</div>' +
            '</div>';
          GH.scroller(F.body.querySelector('#b6s2'));
          wireVoiceButtons(F.body);
          F.body.querySelector('#slAngle').oninput = e => {
            const prevSnap = calc6A(st).snapped;
            st.angle = +e.target.value; saveSt(st);
            if (!prevSnap && calc6A(st).snapped) sfx('snap');
            draw2(false);
          };
          F.body.querySelector('#slTorq').oninput = e => { st.torqueLim = +e.target.value; saveSt(st); draw2(false); };
          F.body.querySelectorAll('[data-ratio]').forEach(b => {
            b.onclick = () => { st.ratio = +b.dataset.ratio; saveSt(st); sfx('gear'); draw2(false); };
          });
          F.body.querySelectorAll('[data-load]').forEach(b => {
            b.onclick = () => { st.loadId = b.dataset.load; saveSt(st); sfx('tap'); draw2(false); };
          });
          const ready = !!st.toy6aDone;
          setNext(ready, ready ? 'A-frame tension green & 6:1+ winch torque nominal — continue to Yo’s battery test.' : 'Raise angle ≥ 55° into green AND select 6:1 or 12:1 gear ratio for sufficient torque.');
          updateHook({ solved: ready, calc: p });
        }

        A.setAngle = v => { st.angle = v; saveSt(st); draw2(true); };
        A.setRatio = r => { st.ratio = r; saveSt(st); sfx('gear'); draw2(true); };
        A.setTorque = v => { st.torqueLim = v; saveSt(st); draw2(true); };
        A.setLoad = id => { st.loadId = id; saveSt(st); draw2(true); };
        A.plug = () => { st.angle = 65; st.ratio = 6; st.torqueLim = 100; st.loadId = 'ice'; saveSt(st); draw2(true); };

        draw2(true);
        /* Gentle gear rotation animation */
        gearTimer = setInterval(() => {
          const box = F.body.querySelector('#svg6a');
          if (!box || !document.body.contains(box)) { clearInterval(gearTimer); return; }
          phase = (phase + 0.12) % 10;
          box.innerHTML = svg6A(calc6A(st));
        }, 120);
      }

      /* ---------------- STAGE 3: Yo's Backwards Jumper-Cable QA Beat ---------------- */
      if (n === 3) {
        const S3 = D.stage3;
        function draw3() {
          const done = !!st.yoQaDone;
          F.body.innerHTML =
            '<div class="b6-grid">' +
              '<div class="b6-col">' +
                '<div class="b6-art">' +
                  '<img src="' + E(S3.art.img) + '" alt="' + E(S3.art.alt) + '">' +
                  '<div class="tg"><span class="tg-top">' + E(S3.art.badgeTop) + '</span><span class="tg-sub">' + E(S3.art.badgeSub) + '</span></div>' +
                '</div>' +
                '<div class="b6-sfx">' + E(S3.sfxCue) + '</div>' +
              '</div>' +
              '<div class="b6-col">' +
                '<div class="b6-scroll" id="b6s3">' +
                  S3.lines.map(l => sayLine(l.cls, l.who, l.text, l.voice)).join('') +
                  '<div class="b6-box">' +
                    '<div class="b6-hd"><span>QA FAILURE RECOVERY</span><span>' + (done ? 'PLUG KEYED' : 'ACTION NEEDED') + '</span></div>' +
                    '<p class="b6-sub">Yo’s backwards clip proved why fuses save boards—and why a one-way diode + keyed plug stops the mistake before a fuse ever blows.</p>' +
                    '<button type="button" class="b6-btn ' + (done ? 'good' : 'pri') + '" id="btnYoQa">' +
                      (done ? '✓ BLOWN 20 A FUSE INSPECTED & PLUG KEYED' : 'INSPECT BLOWN 20 A FUSE & KEY THE PLUG') +
                    '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';
          GH.scroller(F.body.querySelector('#b6s3'));
          wireVoiceButtons(F.body);
          F.body.querySelector('#btnYoQa').onclick = () => A.inspect();
          setNext(done, done ? 'Fuse inspected & plug keyed — wire the one-way diode and electrolysis cell in Toy 6B.' : 'Inspect the blown 20 A fuse and key the rover battery plug.');
          updateHook({ solved: done });
        }
        A.inspect = () => {
          st.yoQaDone = true;
          saveSt(st);
          sfx('spark');
          voice(S3.lines[0].voice);
          draw3();
        };
        A.plug = () => A.inspect();
        draw3();
      }

      /* ---------------- STAGE 4: Toy 6B — Polarity Diode & 2:1 Electrolysis Cell ---------------- */
      if (n === 4) {
        const S4 = D.stage4;
        function eval6B() {
          const rev = st.polarity === 'rev';
          const diodeIn = st.diode === 'in';
          const fuseOk = st.fuse === 'in';
          const blown = st.fuse === 'blown';
          const blocked = rev && diodeIn && fuseOk;
          const running = !rev && diodeIn && fuseOk && st.currentA >= 8;
          const h2ml = st.o2ml * 2;
          const elecDone = st.o2ml >= 30; // H2 = 60 mL, O2 = 30 mL (exact 2:1!)
          if (blocked && !st.diodeVerified) { st.diodeVerified = true; saveSt(st); }
          const solved = !!st.diodeVerified && elecDone;
          return { rev, diodeIn, fuseOk, blown, blocked, running, h2ml, elecDone, solved };
        }

        function svg6B(b) {
          const o2H = Math.min(115, Math.round(b.elecDone ? 58 : (st.o2ml / 60) * 115));
          const h2H = Math.min(118, o2H * 2);
          const wireCol = b.blown ? '#ff645a' : (b.blocked ? '#4ef0a5' : (b.running ? '#38c8ff' : '#8aa8c8'));
          return '<svg viewBox="0 0 560 250" aria-label="Polarity diode protection circuit and 2-to-1 water electrolysis tubes">' +
            '<rect x="0" y="0" width="560" height="250" rx="10" fill="#061224"/>' +
            /* Left: Polarity Circuit */
            '<text x="16" y="22" fill="#8ad8ff" font-size="12" font-weight="800" font-family="monospace">POLARITY GUARD CIRCUIT</text>' +
            '<rect x="20" y="76" width="76" height="84" rx="8" fill="#132848" stroke="' + (b.rev ? '#ff8a4c' : '#4ef0a5') + '" stroke-width="2.5"/>' +
            '<text x="58" y="102" text-anchor="middle" fill="#eaf4ff" font-size="12" font-weight="800" font-family="monospace">ROVER</text>' +
            '<text x="58" y="120" text-anchor="middle" fill="' + (b.rev ? '#ff9f66' : '#7effba') + '" font-size="13" font-weight="800" font-family="monospace">' + (b.rev ? 'YO REV (−/+)' : 'FWD (+/−)') + '</text>' +
            /* Circuit wires */
            '<path d="M96 96 L282 96 L282 140 M96 140 L282 140" fill="none" stroke="' + wireCol + '" stroke-width="3"/>' +
            /* Fuse slot */
            '<rect x="122" y="81" width="60" height="30" rx="6" fill="' + (b.blown ? '#4d1418' : '#0b223d') + '" stroke="' + (b.blown ? '#ff645a' : '#7ee8ff') + '" stroke-width="2"/>' +
            '<text x="152" y="100" text-anchor="middle" fill="' + (b.blown ? '#ff9a92' : '#eaf4ff') + '" font-size="11" font-weight="800" font-family="monospace">' + (b.blown ? 'BLOWN!' : (b.fuseOk ? '20A FUSE' : 'EMPTY')) + '</text>' +
            /* Diode slot */
            '<rect x="200" y="81" width="64" height="30" rx="6" fill="' + (b.diodeIn ? '#0d3629' : '#1d2738') + '" stroke="' + (b.diodeIn ? '#4ef0a5' : '#ffbe55') + '" stroke-width="2"/>' +
            (b.diodeIn
              ? '<polygon points="218,88 238,96 218,104" fill="#4ef0a5"/><line x1="240" y1="88" x2="240" y2="104" stroke="#4ef0a5" stroke-width="3"/>'
              : '<text x="232" y="100" text-anchor="middle" fill="#ffe09c" font-size="10" font-weight="800" font-family="monospace">BYPASS</text>') +
            /* Status text under circuit */
            '<text x="20" y="196" fill="' + (b.blown ? '#ff8b82' : (b.blocked ? '#7effba' : '#9ee6ff')) + '" font-size="13" font-weight="800" font-family="monospace">' +
              (b.blown ? 'SNAP-SPARK! FUSE BLOWN (NO DIODE)' : (b.blocked ? '0.0 A · REVERSE BLOCKED SAFELY!' : (b.running ? 'FORWARD ' + st.currentA + ' A · SPLITTING H2O' : 'READY · SET DIODE + FORWARD'))) +
            '</text>' +
            /* Divider & Right: 2:1 Electrolysis Cell */
            '<line x1="306" y1="14" x2="306" y2="236" stroke="rgba(126,200,255,.25)" stroke-dasharray="4 4"/>' +
            '<text x="322" y="22" fill="#8ad8ff" font-size="12" font-weight="800" font-family="monospace">2:1 WATER ELECTROLYSIS CELL</text>' +
            /* Water tank */
            '<rect x="330" y="162" width="204" height="58" rx="8" fill="rgba(48,162,235,.28)" stroke="#62ccff" stroke-width="2"/>' +
            /* H2 graduated tube (2x height) */
            '<rect x="358" y="42" width="52" height="140" rx="8" fill="#081a30" stroke="#7ee8ff" stroke-width="2"/>' +
            '<rect x="362" y="' + (180 - h2H) + '" width="44" height="' + h2H + '" rx="4" fill="#38c8ff" opacity=".82"/>' +
            '<text x="384" y="36" text-anchor="middle" fill="#7ee8ff" font-size="12" font-weight="800" font-family="monospace">H₂ (' + b.h2ml + ' mL)</text>' +
            /* O2 graduated tube (1x height) */
            '<rect x="454" y="42" width="52" height="140" rx="8" fill="#081a30" stroke="#7effba" stroke-width="2"/>' +
            '<rect x="458" y="' + (180 - o2H) + '" width="44" height="' + o2H + '" rx="4" fill="#4ef0a5" opacity=".82"/>' +
            '<text x="480" y="36" text-anchor="middle" fill="#7effba" font-size="12" font-weight="800" font-family="monospace">O₂ (' + st.o2ml + ' mL)</text>' +
            '<text x="432" y="238" text-anchor="middle" fill="#ffe09c" font-size="13" font-weight="800" font-family="monospace">2H₂O → 2H₂ + O₂  (RATIO 2:1)</text>' +
          '</svg>';
        }

        function draw4(skipVoice) {
          const b = eval6B();
          if (b.solved && !st.toy6bDone) {
            st.toy6bDone = true;
            saveSt(st);
            sfx('ok');
            if (!skipVoice) voice(S4.aviVoice);
          }
          F.body.innerHTML =
            '<div class="b6-grid toy">' +
              '<div class="b6-col">' +
                '<div class="b6-svgbox">' + svg6B(b) + '</div>' +
                '<div class="b6-pills">' +
                  '<div class="b6-pill ' + (st.diodeVerified ? 'ok' : '') + '"><span>REVERSE GUARD</span><b>' + (st.diodeVerified ? 'VERIFIED' : 'TEST REV') + '</b></div>' +
                  '<div class="b6-pill ' + (b.elecDone ? 'ok' : '') + '"><span>H₂ : O₂ VOLUME</span><b>' + b.h2ml + ' : ' + st.o2ml + ' mL</b></div>' +
                  '<div class="b6-pill ' + (b.fuseOk ? 'ok' : 'bad') + '"><span>20 A FUSE</span><b>' + (b.blown ? 'BLOWN' : (b.fuseOk ? 'INTACT' : 'EMPTY')) + '</b></div>' +
                '</div>' +
                '<div class="b6-eq">' +
                  '<div class="eq-f">2H₂O → 2H₂ + O₂</div>' +
                  '<div class="eq-p">Step 1: Snap in the One-Way Diode and test Yo-Backwards polarity (0 A, zero blown fuse). Step 2: Flip Forward and run electrolysis current to fill the 2:1 tubes.</div>' +
                '</div>' +
              '</div>' +
              '<div class="b6-col">' +
                '<div class="b6-scroll" id="b6s4">' +
                  '<div class="b6-box b6-ctrl">' +
                    '<div class="b6-hd"><span>TOY 6B CONTROLS</span><span>' + (b.solved ? 'VERIFIED' : '2 STEPS') + '</span></div>' +
                    '<div><div class="b6-hd" style="margin-bottom:5px"><span>BATTERY POLARITY SWITCH</span></div>' +
                      '<div class="b6-row">' +
                        '<button type="button" class="b6-btn' + (st.polarity === 'fwd' ? ' on' : '') + '" data-pol="fwd">FORWARD (+ → −)</button>' +
                        '<button type="button" class="b6-btn' + (st.polarity === 'rev' ? ' warn' : '') + '" data-pol="rev">YO-BACKWARDS (− → +)</button>' +
                      '</div></div>' +
                    '<div><div class="b6-hd" style="margin-bottom:5px"><span>FUSE &amp; ONE-WAY DIODE SLOTS</span></div>' +
                      '<div class="b6-row">' +
                        '<button type="button" class="b6-btn' + (st.fuse === 'in' ? ' good' : ' warn') + '" id="btnFuse">' + (st.fuse === 'blown' ? 'REPLACE BLOWN 20 A FUSE' : (st.fuse === 'in' ? '20 A FUSE: IN' : 'INSERT 20 A FUSE')) + '</button>' +
                        '<button type="button" class="b6-btn' + (st.diode === 'in' ? ' good' : '') + '" id="btnDiode">' + (st.diode === 'in' ? 'ONE-WAY DIODE: IN' : 'SNAP IN ONE-WAY DIODE') + '</button>' +
                      '</div></div>' +
                    '<label class="b6-sl"><span>Electrolysis Current (0 to 20 A): <b>' + st.currentA + ' A</b></span>' +
                      '<input type="range" id="slAmp" min="0" max="20" step="2" value="' + st.currentA + '" aria-label="Electrolysis current slider 0 to 20 amps"></label>' +
                    '<button type="button" class="b6-btn pri" id="btnRunElec">RUN ELECTROLYSIS PULSE (+15 mL O₂ / +30 mL H₂)</button>' +
                  '</div>' +
                  (b.solved ? '<div class="b6-green">' + E(S4.statusGreen) + '</div>' + sayLine('', 'AVI', S4.aviLine, S4.aviVoice) : '') +
                '</div>' +
              '</div>' +
            '</div>';
          GH.scroller(F.body.querySelector('#b6s4'));
          wireVoiceButtons(F.body);
          F.body.querySelectorAll('[data-pol]').forEach(btn => {
            btn.onclick = () => A.setPol(btn.dataset.pol);
          });
          F.body.querySelector('#btnFuse').onclick = () => A.toggleFuse();
          F.body.querySelector('#btnDiode').onclick = () => A.toggleDiode();
          F.body.querySelector('#slAmp').oninput = e => { st.currentA = +e.target.value; saveSt(st); draw4(false); };
          F.body.querySelector('#btnRunElec').onclick = () => A.runElec();
          const ready = !!st.toy6bDone;
          setNext(ready, ready ? 'Diode guard & 2:1 electrolysis verified — weigh the water sources.' : 'Snap in the diode, test Yo-Backwards polarity safely, then flip Forward and run electrolysis.');
          updateHook({ solved: ready, state6b: b });
        }

        A.setPol = pol => {
          st.polarity = pol;
          if (pol === 'rev' && st.diode !== 'in' && st.fuse === 'in') {
            st.fuse = 'blown';
            sfx('spark');
          } else {
            sfx('tap');
          }
          saveSt(st);
          draw4(false);
        };
        A.toggleFuse = () => {
          st.fuse = st.fuse === 'in' ? 'empty' : 'in';
          saveSt(st); sfx('tap'); draw4(false);
        };
        A.toggleDiode = () => {
          st.diode = st.diode === 'in' ? 'bypass' : 'in';
          saveSt(st); sfx('ok'); draw4(false);
        };
        A.runElec = () => {
          if (st.polarity === 'fwd' && st.fuse === 'in' && st.diode === 'in' && st.currentA >= 8) {
            st.o2ml = Math.min(45, st.o2ml + 15);
            saveSt(st); sfx('bubble');
          } else if (st.polarity === 'rev' && st.diode !== 'in' && st.fuse === 'in') {
            st.fuse = 'blown'; saveSt(st); sfx('spark');
          } else {
            sfx('tap');
          }
          draw4(false);
        };
        A.plug = () => {
          st.fuse = 'in'; st.diode = 'in'; st.diodeVerified = true;
          st.polarity = 'fwd'; st.currentA = 16; st.o2ml = 30;
          saveSt(st); draw4(true);
        };
        draw4(true);
      }

      /* ---------------- STAGE 5: Water-Source Expected Value & Split Lander Tanks ---------------- */
      if (n === 5) {
        const S5 = D.stage5;
        function draw5() {
          const chosen = S5.options.find(o => o.id === st.plan) || null;
          F.body.innerHTML =
            '<div class="b6-grid">' +
              '<div class="b6-col">' +
                '<div class="b6-art">' +
                  '<img src="' + E(S5.art.img) + '" alt="' + E(S5.art.alt) + '">' +
                  '<div class="tg"><span class="tg-top">' + E(S5.art.badgeTop) + '</span><span class="tg-sub">' + E(S5.art.badgeSub) + '</span></div>' +
                '</div>' +
                '<div class="b6-box">' +
                  '<div class="b6-hd"><span>EXPECTED-VALUE COMPARATOR</span><span>EV = P × Yield</span></div>' +
                  '<table class="b6-evtbl"><thead><tr><th>SOURCE</th><th>YIELD</th><th>ODDS</th><th>EV</th><th>IMPACT</th></tr></thead><tbody>' +
                    S5.options.map(o => '<tr class="' + (st.plan === o.id ? 'hi' : '') + '"><td><b>' + E(o.id) + '</b></td><td>' + o.yieldKg.toLocaleString() + ' kg</td><td>' + Math.round(o.prob * 100) + '%</td><td><b>' + o.evKg.toLocaleString() + ' kg</b></td><td>' + E(o.badge) + '</td></tr>').join('') +
                  '</tbody></table>' +
                '</div>' +
              '</div>' +
              '<div class="b6-col">' +
                '<div class="b6-scroll" id="b6s5">' +
                  sayLine('kay', 'KAY', S5.kayLine, S5.kayVoice) +
                  sayLine('', 'AVI', S5.aviLine, S5.aviVoice) +
                  '<div class="b6-opts">' +
                    S5.options.map(o => {
                      const sel = st.plan === o.id;
                      return '<button type="button" class="b6-opt' + (sel ? ' ok' : '') + '" data-plan="' + E(o.id) + '">' +
                        '<span class="otag">' + E(o.kicker) + ' · EV ' + o.evKg.toLocaleString() + ' KG</span>' +
                        '<span><b>' + E(o.title) + '</b></span>' +
                        '<span class="owhy">' + U(E(o.summary)) + '</span>' +
                      '</button>';
                    }).join('') +
                  '</div>' +
                  (chosen && chosen.risk
                    ? '<div class="b6-row"><button type="button" class="b6-btn warn" id="btnRisk">VIEW RISK CARD · WINCH CABLE FATIGUE</button></div>'
                    : (chosen && chosen.id === 'C'
                      ? '<div class="b6-green">SPLIT LANDER TANKS ENFORCED: Kestrel WATER share drawn · Kestrel OXIDIZER share stays 100% untouched for Build 7.</div>'
                      : '')) +
                '</div>' +
              '</div>' +
            '</div>';
          GH.scroller(F.body.querySelector('#b6s5'));
          wireVoiceButtons(F.body);
          F.body.querySelectorAll('[data-plan]').forEach(b => {
            b.onclick = () => A.pickPlan(b.dataset.plan);
          });
          const rkBtn = F.body.querySelector('#btnRisk');
          if (rkBtn && chosen && chosen.risk) {
            rkBtn.onclick = () => { if (GH.openRiskPopup) GH.openRiskPopup(chosen.risk); };
          }
          setNext(!!chosen, chosen ? 'Water plan locked (Option ' + chosen.id + ') — file your Got It notes.' : 'Compare Expected Value and lock Option A, B, or C.');
          updateHook({ solved: !!chosen, plan: st.plan || null });
        }

        A.pickPlan = id => {
          const opt = S5.options.find(o => o.id === id);
          if (!opt) return;
          st.plan = id;
          st.kestrelWaterUsed = (id === 'C');
          st.kestrelOxidizerUntouched = true;
          saveSt(st);
          if (opt.risk) {
            if (GH.addRisk) GH.addRisk(opt.risk);
            if (GH.openRiskPopup) GH.openRiskPopup(opt.risk);
          } else {
            if (GH.removeRisk) GH.removeRisk('r05b_winch_cable');
          }
          sfx('ok');
          draw5();
        };
        A.plug = () => A.pickPlan('A');
        draw5();
      }

      /* ---------------- STAGE 6: Got It Quiz & Optional "More for my notes" ---------------- */
      if (n === 6) {
        const S6 = D.stage6;
        function draw6() {
          const answered = !!st.quizPick;
          const solved = st.quizPick === 'right';
          const showMore = !!st.showMore;
          F.body.innerHTML =
            '<div class="b6-grid">' +
              '<div class="b6-col">' +
                sayLine('kay', 'KAY', S6.kayAsk, S6.kayVoice) +
                '<div class="b6-box">' +
                  '<div class="b6-hd"><span>GOT IT QUIZ</span><span>' + (solved ? 'FILED TO NOTES' : 'PICK THE RIGHT PRINCIPLE') + '</span></div>' +
                  '<div class="b6-opts">' +
                    S6.quiz.map(o => {
                      const cls = answered ? (o.right ? ' ok' : (st.quizPick === o.id ? ' bad' : '')) : '';
                      return '<button type="button" class="b6-opt' + cls + '" data-q="' + E(o.id) + '">' +
                        (answered ? '<span class="otag">' + E(o.tag) + '</span>' : '') +
                        '<span>' + U(E(NM(o.text))) + '</span>' +
                        (answered ? '<span class="owhy">' + U(E(NM(o.why))) + '</span>' : '') +
                      '</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="b6-col">' +
                '<div class="b6-scroll" id="b6s6">' +
                  '<div class="b6-box">' +
                    '<div class="b6-hd"><span>OPTIONAL DEEP DIVE</span><span>3 CORE CONCEPTS</span></div>' +
                    '<p class="b6-sub">Not required to finish Build 6, but great for locking in trig tension, diodes vs. fuses, and 2:1 electrolysis.</p>' +
                    '<button type="button" class="b6-btn ' + (showMore ? 'on' : 'pri') + '" id="btnMore">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (3 QUESTIONS)') + '</button>' +
                  '</div>' +
                  (showMore ? S6.moreNotes.map(q => {
                    const pick = st.mn[q.id];
                    const hasPick = !!pick;
                    return '<div class="b6-box">' +
                      '<div class="b6-hd"><span>' + E(q.concept) + '</span><span>' + (pick === 'right' ? 'LOCKED' : 'OPTIONAL') + '</span></div>' +
                      '<p class="b6-sub" style="color:#f4f9ff;font-weight:700">' + U(E(NM(q.q))) + '</p>' +
                      '<div class="b6-opts">' +
                        q.opts.map(o => {
                          const cls = hasPick ? (o.right ? ' ok' : (pick === o.id ? ' bad' : '')) : '';
                          return '<button type="button" class="b6-opt' + cls + '" data-mn="' + E(q.id) + '" data-opt="' + E(o.id) + '">' +
                            (hasPick ? '<span class="otag">' + E(o.tag) + '</span>' : '') +
                            '<span>' + U(E(NM(o.text))) + '</span>' +
                            (hasPick ? '<span class="owhy">' + U(E(NM(o.why))) + '</span>' : '') +
                          '</button>';
                        }).join('') +
                      '</div>' +
                    '</div>';
                  }).join('') : '') +
                '</div>' +
              '</div>' +
            '</div>';
          GH.scroller(F.body.querySelector('#b6s6'));
          /* v16.1 item 4: after the quiz is answered the left column clips the last option; let it scroll with a visible ▼ MORE */
          const b6L = F.body.querySelector('.b6-grid>.b6-col');
          if (b6L && b6L.scrollHeight > b6L.clientHeight + 2 && GH.scroller) GH.scroller(b6L).update();
          wireVoiceButtons(F.body);
          F.body.querySelectorAll('[data-q]').forEach(b => {
            b.onclick = () => A.answer(b.dataset.q);
          });
          F.body.querySelector('#btnMore').onclick = () => { st.showMore = !st.showMore; saveSt(st); sfx('tap'); draw6(); };
          F.body.querySelectorAll('[data-mn]').forEach(b => {
            b.onclick = () => {
              st.mn[b.dataset.mn] = b.dataset.opt;
              saveSt(st);
              sfx(b.dataset.opt === 'right' ? 'ok' : 'tap');
              draw6();
            };
          });
          setNext(solved, solved ? 'Got It note filed! Open Build 6 Wrap & decrypt Code Laws #11–#13.' : 'Pick the Right Principle for your Got It notes.');
          updateHook({ solved });
        }

        A.answer = id => {
          st.quizPick = id;
          if (id === 'right') {
            st.quizOk = true;
            if (GH.fileNotes) GH.fileNotes(['b6_gotit', 'b6_dad_smooth']);
            sfx('ok');
          } else {
            sfx('tap');
          }
          saveSt(st);
          draw6();
        };
        A.plug = () => A.answer('right');
        draw6();
      }

      /* ---------------- STAGE 7: Wrap & Code Laws #11, #12, #13 ---------------- */
      if (n === 7) {
        const S7 = D.stage7;
        st.done = true;
        saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(6);
        if (GH.fileNotes) GH.fileNotes(['b6_gotit', 'b6_dad_smooth'], true);
        if (GH.finishEffect) GH.finishEffect();

        const planObj = D.stage5.options.find(o => o.id === st.plan) || D.stage5.options[0];
        F.body.innerHTML =
          '<div class="b6-grid">' +
            '<div class="b6-col">' +
              '<div class="b6-art">' +
                '<img src="' + E(S7.art.img) + '" alt="' + E(S7.art.alt) + '">' +
                '<div class="tg"><span class="tg-top">' + E(S7.art.badgeTop) + '</span><span class="tg-sub">' + E(S7.art.badgeSub) + '</span></div>' +
              '</div>' +
              '<div class="b6-green">✓ BUILD 6 COMPLETE · WATER PLAN: OPTION ' + E(planObj.id) + ' (' + E(planObj.title) + ') · PARTS: −3 · CODE LAWS #11–#13 DECRYPTED.</div>' +
            '</div>' +
            '<div class="b6-col">' +
              '<div class="b6-scroll" id="b6s7">' +
                '<div class="b6-box">' +
                  '<div class="b6-hd"><span>THE CODE · DECRYPTED IN BUILD 6</span><span>3 INTERACTIVE HOLOS</span></div>' +
                  '<div class="b6-laws">' +
                    S7.laws.map(l => '<div class="b6-law">' +
                      '<div class="lmeta"><span class="lnum">' + E(l.num) + '</span><span class="lname">' + E(l.name) + '</span><span class="leq">' + E(l.eq) + '</span></div>' +
                      '<button type="button" class="b6-btn pri" data-holo="' + E(l.tool) + '">OPEN HOLO</button>' +
                    '</div>').join('') +
                  '</div>' +
                '</div>' +
                '<div class="b6-line dad">' +
                  '<div class="b6-who"><span>DAD MEMORY FILED</span></div>' +
                  '<p class="b6-sub">“Slow is smooth, and smooth is fast. Don’t force a winch—multiply your force.”</p>' +
                '</div>' +
                (GH.eveningStreamHtml ? GH.eveningStreamHtml(6) : '') +
              '</div>' +
            '</div>' +
          '</div>';
        GH.scroller(F.body.querySelector('#b6s7'));
        F.body.querySelectorAll('[data-holo]').forEach(b => {
          b.onclick = () => { if (window.PW_SCX && PW_SCX.mathTool) PW_SCX.mathTool(b.dataset.holo); };
        });
        setNext(true, 'Build 6 complete! Return to Main Deck or inspect your decrypted Code Laws.');
        updateHook({ solved: true, done: true });
      }

      stage.appendChild(F.root);
    }
  });
})();
