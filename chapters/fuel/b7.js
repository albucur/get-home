/* GET HOME · Build 7: Fuel Factory (Leg 3 · Sol 65 Midday)
   Canon: Full Game Script Rev 2 (pp. 45-47).
   Route: #/b7/1 .. #/b7/6. Uses Yo (never Yohan). */
(function () {
  const D = window.GH_B7;
  if (!D || !window.GH) return;

  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(P(s)) : E(P(s));
  const STORE_KEY = 'gh.b7';
  const loadSt = () => {
    try { return Object.assign({ picked: null, akDone: false, yoTripped: false, yoRecovered: false, plan: null, committed: false, gotIt: null, mn: {}, done: false }, JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
    catch { return { picked: null, akDone: false, yoTripped: false, yoRecovered: false, plan: null, committed: false, gotIt: null, mn: {}, done: false }; }
  };
  const saveSt = st => { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {} };

  function readUpstream() {
    let b3 = {}, b6 = {};
    try { b3 = JSON.parse(localStorage.getItem('gh.b3') || '{}'); } catch {}
    try { b6 = JSON.parse(localStorage.getItem('gh.b6') || '{}'); } catch {}
    const powerKw = b3.plan === 'A' ? 14 : (b3.plan === 'C' ? 18 : 16);
    const iceKg = b6.plan === 'A' ? 420 : (b6.plan === 'C' ? 360 : 390);
    const kestrelWaterUsed = !!b6.kestrelWaterUsed;
    return { powerKw, iceKg, kestrelWaterUsed };
  }

  function bindScroll(el) {
    if (!el) return;
    let btn = el.querySelector('.b7-more');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'b7-more hide';
      btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      el.appendChild(btn);
    }
    const upd = () => {
      const need = el.scrollHeight - el.clientHeight > 14;
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      btn.classList.toggle('hide', !need || atEnd);
    };
    el.addEventListener('scroll', upd, { passive: true });
    requestAnimationFrame(upd);
    setTimeout(upd, 120);
  }

  function speakBtn(voice) {
    if (!voice) return '';
    return '<button type="button" class="b7-say" data-say="' + E(voice) + '">▶ LISTEN</button>';
  }

  function wireSpeech(root) {
    root.querySelectorAll('[data-say]').forEach(btn => {
      btn.onclick = () => {
        const src = btn.dataset.say;
        if (window.GH_AUDIO && GH_AUDIO.say) GH_AUDIO.say(src);
      };
    });
  }

  function lineHTML(l) {
    return '<div class="b7-line ' + E(l.cls || '') + '">' +
      '<div class="b7-who"><span>' + E(l.who) + '</span>' + speakBtn(l.voice) + '</div>' +
      '<p class="b7-txt">' + U(l.text) + '</p>' +
    '</div>';
  }

  function pickerSvg(id) {
    if (id === 'torch') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="16" y="24" width="16" height="18" rx="4" fill="#2c537a"/><path d="M24 24 V16 L30 12" stroke="#9ec4e8" stroke-width="3" fill="none"/><path d="M32 10 Q38 6 36 16 Q32 14 32 10 Z" fill="#ff7b47"/></svg>';
    }
    if (id === 'hose') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 34 C10 14, 38 14, 38 34 C38 22, 18 22, 18 36" stroke="#48d18a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="10" cy="34" r="3" fill="#ffd27a"/><circle cx="18" cy="36" r="3" fill="#ffd27a"/></svg>';
    }
    if (id === 'catalyst') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="13" y="10" width="22" height="28" rx="5" fill="#18385c" stroke="#7ee8ff" stroke-width="2"/><line x1="17" y1="18" x2="31" y2="18" stroke="#ffb86c" stroke-width="2.5"/><line x1="17" y1="24" x2="31" y2="24" stroke="#ffb86c" stroke-width="2.5"/><line x1="17" y1="30" x2="31" y2="30" stroke="#ffb86c" stroke-width="2.5"/><path d="M6 18 H13 M6 30 H13 M35 24 H42" stroke="#7ee8ff" stroke-width="2.5"/></svg>';
    }
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="11" width="26" height="10" rx="3" fill="#e8eef6"/><path d="M36 16 H40 V26 L24 30 V40" stroke="#8fb8de" stroke-width="3" fill="none"/></svg>';
  }

  function akSvg(m) {
    const ventCO2 = m.excessCO2 > 0;
    const ventH2 = m.excessH2 > 0;
    const ventCol = ventCO2 ? '#ff9468' : (ventH2 ? '#68d8ff' : '#355270');
    const ventTxt = ventCO2 ? ('VENTING +' + m.excessCO2 + ' CO₂') : (ventH2 ? ('VENTING +' + m.excessH2 + ' H₂') : 'ZERO EXCESS VENT');
    const heatCol = m.heaterOk ? '#ff9e4a' : (m.heater < 600 ? '#4f7ea8' : '#ff554c');
    const recCol = m.recycle ? '#48e09b' : '#395574';
    const o2Col = m.o2Green ? '#48e09b' : '#ff6b62';
    const ch4H = Math.min(72, Math.round(m.ch4 * 10));
    const o2H = Math.min(72, Math.round((m.o2Ratio / 4.0) * 72));

    return '<svg viewBox="0 0 580 236" aria-label="Atom Kitchen Sabatier reactor, exhaust vent stack, water recycle loop, and methane and oxygen tanks">' +
      '<rect x="4" y="4" width="572" height="228" rx="10" fill="#061224" stroke="#2c537a"/>' +
      /* Intake pipes */
      '<rect x="16" y="44" width="96" height="36" rx="7" fill="#10294a" stroke="#ffb86c" stroke-width="2"/>' +
      '<text x="64" y="60" text-anchor="middle" fill="#ffe09c" font-size="11" font-weight="800" font-family="monospace">CO₂ INTAKE</text>' +
      '<text x="64" y="74" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="monospace">' + m.co2 + ' mol/h</text>' +
      '<line x1="112" y1="62" x2="176" y2="96" stroke="#ffb86c" stroke-width="4"/>' +

      '<rect x="16" y="132" width="96" height="36" rx="7" fill="#10294a" stroke="#68d8ff" stroke-width="2"/>' +
      '<text x="64" y="148" text-anchor="middle" fill="#7ee8ff" font-size="11" font-weight="800" font-family="monospace">H₂ INTAKE</text>' +
      '<text x="64" y="162" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="monospace">' + m.h2 + ' mol/h</text>' +
      '<line x1="112" y1="150" x2="176" y2="128" stroke="#68d8ff" stroke-width="4"/>' +

      /* Exhaust Vent Stack */
      '<rect x="218" y="14" width="46" height="44" rx="4" fill="#10223a" stroke="' + ventCol + '" stroke-width="2"/>' +
      (ventCO2 || ventH2 ? '<circle cx="232" cy="24" r="6" fill="' + ventCol + '" opacity="0.75"/><circle cx="250" cy="18" r="5" fill="' + ventCol + '" opacity="0.55"/>' : '') +
      '<text x="241" y="52" text-anchor="middle" fill="' + ventCol + '" font-size="9" font-weight="800" font-family="monospace">VENT</text>' +
      '<text x="241" y="12" text-anchor="middle" fill="' + (ventCO2 || ventH2 ? '#ffd0a8' : '#7dffbe') + '" font-size="10" font-weight="800" font-family="monospace">' + ventTxt + '</text>' +

      /* Sabatier Reactor Core */
      '<rect x="176" y="58" width="130" height="106" rx="14" fill="#0d223f" stroke="' + heatCol + '" stroke-width="3"/>' +
      '<text x="241" y="79" text-anchor="middle" fill="#7ee8ff" font-size="11" font-weight="800" font-family="monospace">SABATIER REACTOR</text>' +
      '<rect x="192" y="88" width="98" height="24" rx="5" fill="' + heatCol + '" opacity="0.24" stroke="' + heatCol + '"/>' +
      '<text x="241" y="104" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="monospace">Ni Bed · ' + m.tempC + ' °C</text>' +
      '<text x="241" y="129" text-anchor="middle" fill="#b8ffd8" font-size="12" font-weight="800" font-family="monospace">CH₄: ' + m.ch4 + ' mol/h</text>' +
      '<text x="241" y="147" text-anchor="middle" fill="#9cd8ff" font-size="12" font-weight="800" font-family="monospace">H₂O: ' + m.h2o + ' mol/h</text>' +

      /* Water Recycle Loop */
      '<path d="M241 164 V206 H64 V168" fill="none" stroke="' + recCol + '" stroke-width="3.5" stroke-dasharray="' + (m.recycle ? '0' : '6 5') + '"/>' +
      '<rect x="108" y="190" width="166" height="26" rx="6" fill="#081a30" stroke="' + recCol + '" stroke-width="2"/>' +
      '<text x="191" y="207" text-anchor="middle" fill="' + (m.recycle ? '#8affc7' : '#9bb4ce') + '" font-size="11" font-weight="800" font-family="monospace">WATER RECYCLE: ' + (m.recycle ? 'ON (2H₂O→O₂)' : 'OFF') + '</text>' +

      /* Output Pipes to CH4 & O2 Tanks */
      '<line x1="306" y1="92" x2="368" y2="92" stroke="#68d8ff" stroke-width="4"/>' +
      '<line x1="306" y1="138" x2="462" y2="138" stroke="' + o2Col + '" stroke-width="3.5"/>' +

      /* CH4 Tank */
      '<rect x="368" y="48" width="76" height="106" rx="10" fill="#091a30" stroke="#68d8ff" stroke-width="2"/>' +
      '<rect x="374" y="' + (148 - ch4H) + '" width="64" height="' + ch4H + '" rx="5" fill="#38c8ff" opacity="0.88"/>' +
      '<text x="406" y="40" text-anchor="middle" fill="#7ee8ff" font-size="11" font-weight="800" font-family="monospace">CH₄ FUEL</text>' +
      '<text x="406" y="170" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="monospace">' + m.ch4KgHr.toFixed(2) + ' kg/h</text>' +

      /* LOX Tank */
      '<rect x="468" y="48" width="84" height="106" rx="10" fill="#091a30" stroke="' + o2Col + '" stroke-width="2"/>' +
      '<rect x="474" y="' + (148 - o2H) + '" width="72" height="' + o2H + '" rx="5" fill="' + o2Col + '" opacity="0.88"/>' +
      '<line x1="468" y1="85" x2="552" y2="85" stroke="#ffe09c" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="510" y="40" text-anchor="middle" fill="' + o2Col + '" font-size="11" font-weight="800" font-family="monospace">LOX (3.5:1)</text>' +
      '<text x="510" y="170" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="monospace">O/F ' + m.o2Ratio.toFixed(1) + ':1</text>' +

      /* Atom Bookkeeping Strip */
      '<rect x="334" y="188" width="232" height="32" rx="7" fill="#0a1c36" stroke="rgba(126,200,255,.4)"/>' +
      '<text x="450" y="202" text-anchor="middle" fill="#9cd4f8" font-size="10" font-weight="800" font-family="monospace">ATOM BOOKKEEPING (REACTED)</text>' +
      '<text x="450" y="215" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="monospace">C:' + m.ch4 + '  H:' + (m.ch4 * 8) + '  O:' + (m.ch4 * 2) + ' · MASS CONSERVED</text>' +
    '</svg>';
  }

  function computeAK(co2, h2, heater, recycle, topup, up) {
    const tempC = Math.round(60 + (heater / 1000) * 310);
    const heaterOk = heater >= 600 && heater <= 1000;
    const rxn = heater >= 450 ? Math.min(co2, Math.floor(h2 / 4)) : 0;
    const excessCO2 = co2 - rxn;
    const excessH2 = h2 - rxn * 4;
    const balanced = rxn > 0 && excessCO2 === 0 && excessH2 === 0;
    const limiting = balanced ? 'NONE' : (excessCO2 > 0 ? 'H2' : (excessH2 > 0 ? 'CO2' : 'HEAT'));
    const ch4 = rxn;
    const h2o = rxn * 2;
    const ch4KgHr = (ch4 * 16) / 1000;
    /* Sabatier + water recycle yields 2.0 kg O2 per kg CH4; extra electrolysis or MOXIE closes the 3.5:1 O/F margin to 3.6:1 */
    let o2Ratio = 0.0;
    if (ch4 > 0) {
      o2Ratio = recycle ? 2.0 : 0.6;
      if (topup === 'elec') o2Ratio += 1.6;
      else if (topup === 'moxie') o2Ratio += 1.7;
    }
    const o2Green = ch4 > 0 && recycle && o2Ratio >= 3.5;
    const kwhPerKg = topup === 'moxie' ? 19.4 : (topup === 'elec' ? 21.8 : 16.5);
    const effectiveRate = Math.max(0.05, ch4KgHr * (up.powerKw / 16));
    const solsToFill = ch4 > 0 ? Math.max(12, Math.round((48 / effectiveRate) * (360 / up.iceKg))) : 999;
    const ready = balanced && heaterOk && recycle && o2Green;
    return { co2, h2, heater, tempC, heaterOk, rxn, excessCO2, excessH2, balanced, limiting, ch4, h2o, ch4KgHr, recycle, topup, o2Ratio, o2Green, kwhPerKg, solsToFill, ready };
  }

  GH.screen('b7', {
    render(stage, args) {
      const n = Math.max(1, Math.min(D.stages.length, +(args[0] || 1)));
      const st = loadSt();
      const up = readUpstream();
      const backHref = n > 1 ? '#/b7/' + (n - 1) : '#/deck';
      const nextHref = n < D.stages.length ? '#/b7/' + (n + 1) : '#/deck';
      const nextLbl = n < D.stages.length ? 'NEXT →' : 'MAIN DECK →';

      const F = GH.frame({
        id: 'b7-' + n,
        kicker: D.kicker,
        title: D.title + ' · ' + n + '/' + D.stages.length,
        home: true,
        bar: '<a class="b" href="' + backHref + '">◂ ' + (n > 1 ? 'BACK' : 'DECK') + '</a>' +
             '<div class="prompt" id="prompt"></div>' +
             '<div class="grow"></div>' +
             '<a class="b pri" id="b7next" href="' + nextHref + '">' + nextLbl + '</a>'
      });

      stage.appendChild(F.root);
      const nxt = F.root.querySelector('#b7next');
      const pr = F.root.querySelector('#prompt');
      function setNext(ready, msg) {
        if (nxt) {
          nxt.classList.toggle('off', !ready);
          nxt.setAttribute('aria-disabled', ready ? 'false' : 'true');
          nxt.style.pointerEvents = ready ? '' : 'none';
          nxt.style.opacity = ready ? '' : '.42';
        }
        if (GH.instr) GH.instr(pr, msg || '', !ready);
        else if (pr) pr.textContent = msg || '';
      }

      const hook = { stage: n, A: {} };
      GH.hook('b7', hook);

      /* ===== STAGE 1: PROPELLANT SHED OPENING & M11 PICKER ===== */
      if (n === 1) {
        const S1 = D.stage1;
        F.body.innerHTML =
          '<div class="b7-grid">' +
            '<div class="b7-col">' +
              '<div class="b7-art">' +
                '<img src="' + E(S1.art.img) + '" alt="' + E(S1.art.alt) + '">' +
                '<div class="tg"><span class="tg-top">' + E(S1.art.badgeTop) + '</span><span class="tg-sub">' + E(S1.art.badgeSub) + '</span></div>' +
              '</div>' +
              '<div class="b7-sfx">' + E(S1.sfxCue) + '</div>' +
              '<div class="b7-eq">' +
                '<div class="eq-f">CO₂ + 4H₂ → CH₄ + 2H₂O</div>' +
                '<div class="eq-p">Sabatier mass balance: 95% Martian CO₂ air + crater-ice hydrogen make rocket methane and byproduct water.</div>' +
              '</div>' +
            '</div>' +
            '<div class="b7-col">' +
              '<div class="b7-scroll" id="b7s1">' +
                S1.lines.map(lineHTML).join('') +
                '<div class="b7-box">' +
                  '<div class="b7-hd"><span>' + E(S1.pickerTitle) + '</span><span>PICK RIGHT HARDWARE</span></div>' +
                  '<div class="b7-pickgrid" id="b7pick">' +
                    S1.pickerOpts.map((o, idx) =>
                      '<button type="button" class="b7-pick" data-id="' + E(o.id) + '" data-idx="' + idx + '">' +
                        pickerSvg(o.id) +
                        '<div><b>' + E(o.name) + '</b><span>' + E(o.desc) + '</span></div>' +
                      '</button>'
                    ).join('') +
                  '</div>' +
                  '<div class="b7-sub" id="b7pfb">Select the right reactor hardware to open Atom Kitchen.</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        const fb = F.body.querySelector('#b7pfb');
        function choosePick(id) {
          const opt = S1.pickerOpts.find(o => o.id === id);
          if (!opt) return;
          F.body.querySelectorAll('.b7-pick').forEach(b => {
            b.classList.remove('right', 'wrong');
            if (b.dataset.id === id) b.classList.add(opt.right ? 'right' : 'wrong');
          });
          fb.textContent = opt.why;
          if (opt.right) {
            st.picked = id;
            saveSt(st);
            if (window.GH_AUDIO) GH_AUDIO.sfx('ok');
            setNext(true, 'Reactor manifold ready — open Atom Kitchen.');
          } else {
            if (window.GH_AUDIO) GH_AUDIO.sfx('beep');
            setNext(false, 'Not that part — read KAY’s note and try again.');
          }
        }
        F.body.querySelectorAll('.b7-pick').forEach(b => { b.onclick = () => choosePick(b.dataset.id); });
        if (st.picked) choosePick(st.picked);
        else setNext(false, 'Pick the right Sabatier reactor hardware in the M11 picker.');

        hook.A.plug = () => choosePick('catalyst');
        hook.A.answer = 'Nickel Catalyst Bed & Mass-Flow Manifold (option 3)';
        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b7s1'));
        if (window.GH_AUDIO) GH_AUDIO.sfx('hum', { vol: 0.35 });
        return;
      }

      /* ===== STAGE 2: ATOM KITCHEN (SABATIER + LIMITING REAGENT + O2 MARGIN + ENERGY COUPLING) ===== */
      if (n === 2) {
        const S2 = D.stage2;
        let co2 = st.akDone ? 6 : 8;
        let h2 = st.akDone ? 24 : 12;
        let heater = st.akDone ? 800 : 750;
        let recycle = !!st.akDone;
        let topup = st.akDone ? 'elec' : 'none';

        F.body.innerHTML =
          '<div class="b7-grid toy">' +
            '<div class="b7-col">' +
              '<div class="b7-svgbox">' +
                '<div class="b7-hd"><span>ATOM KITCHEN · SABATIER &amp; ELECTROLYSIS REACTOR</span><span>BUILD 3: ' + up.powerKw + ' kW · BUILD 6: ' + up.iceKg + ' kg ICE</span></div>' +
                '<div id="b7aksvg"></div>' +
                '<div id="b7aktag" class="b7-tag warn"></div>' +
                '<div class="b7-barwrap">' +
                  '<div class="b7-barhd"><span>ROCKET O₂ MARGIN (TARGET ≥ 3.5 kg O₂ / kg CH₄)</span><span id="b7o2txt"></span></div>' +
                  '<div class="b7-track"><div class="b7-fill bad" id="b7o2fill" style="width:20%"></div></div>' +
                '</div>' +
                '<div class="b7-pills">' +
                  '<div class="b7-pill" id="b7p1"><span class="pk">CH₄ / H₂O RATE</span><span class="pv" id="b7v1"></span></div>' +
                  '<div class="b7-pill" id="b7p2"><span class="pk">ENERGY COST</span><span class="pv" id="b7v2"></span></div>' +
                  '<div class="b7-pill" id="b7p3"><span class="pk">SOLS TO FILL</span><span class="pv" id="b7v3"></span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="b7-col">' +
              '<div class="b7-scroll" id="b7s2">' +
                '<div class="b7-box b7-ctrl">' +
                  '<div class="b7-hd"><span>REACTOR CONTROLS</span><span id="b7htstat"></span></div>' +
                  '<label class="b7-sl"><span>CO₂ Intake: <b id="b7co2v">' + co2 + '</b> mol/hr</span>' +
                    '<input type="range" id="b7co2" min="1" max="12" step="1" value="' + co2 + '" aria-label="CO2 intake moles per hour"></label>' +
                  '<label class="b7-sl"><span>H₂ Intake: <b id="b7h2v">' + h2 + '</b> mol/hr</span>' +
                    '<input type="range" id="b7h2" min="4" max="32" step="2" value="' + h2 + '" aria-label="H2 intake moles per hour"></label>' +
                  '<label class="b7-sl"><span>Reactor Heater: <b id="b7htv">' + heater + '</b> W (target 600 to 1000 W)</span>' +
                    '<input type="range" id="b7ht" min="0" max="1200" step="50" value="' + heater + '" aria-label="Reactor heater watts"></label>' +
                  '<div class="b7-row">' +
                    '<button type="button" class="b7-btn sm" id="b7rec">WATER-RECYCLE LOOP: OFF</button>' +
                  '</div>' +
                  '<div class="b7-row">' +
                    '<span class="b7-sub" style="font-size:14px;font-weight:700">O₂-Margin Top-Up:</span>' +
                    '<button type="button" class="b7-btn sm" data-top="none">NONE</button>' +
                    '<button type="button" class="b7-btn sm" data-top="elec">EXTRA ELECTROLYSIS</button>' +
                    '<button type="button" class="b7-btn sm" data-top="moxie">MOXIE</button>' +
                  '</div>' +
                '</div>' +
                '<div class="b7-eq">' +
                  '<div class="eq-f">CO₂ + 4H₂ → CH₄ + 2H₂O</div>' +
                  '<div class="eq-f">O/F ≈ 3.5 kg O₂ per 1 kg CH₄</div>' +
                  '<div class="eq-s" id="b7subeq"></div>' +
                  '<div class="eq-p">Balance 1 CO₂ to 4 H₂ for zero waste, switch on water recycle, and add an O₂ top-up to close the rocket’s 3.5:1 burn ratio.</div>' +
                '</div>' +
                '<div class="b7-sfx">' + E(S2.sfxCue) + '</div>' +
                S2.lines.map(lineHTML).join('') +
              '</div>' +
            '</div>' +
          '</div>';

        const svgEl = F.body.querySelector('#b7aksvg');
        const tagEl = F.body.querySelector('#b7aktag');
        const o2Txt = F.body.querySelector('#b7o2txt');
        const o2Fill = F.body.querySelector('#b7o2fill');
        const v1 = F.body.querySelector('#b7v1'), v2 = F.body.querySelector('#b7v2'), v3 = F.body.querySelector('#b7v3');
        const p1 = F.body.querySelector('#b7p1'), p2 = F.body.querySelector('#b7p2'), p3 = F.body.querySelector('#b7p3');
        const subEq = F.body.querySelector('#b7subeq');
        const htStat = F.body.querySelector('#b7htstat');
        const slCo2 = F.body.querySelector('#b7co2'), slH2 = F.body.querySelector('#b7h2'), slHt = F.body.querySelector('#b7ht');
        const recBtn = F.body.querySelector('#b7rec');
        const topBtns = [...F.body.querySelectorAll('[data-top]')];

        function renderAK(playSfx) {
          const m = computeAK(co2, h2, heater, recycle, topup, up);
          F.body.querySelector('#b7co2v').textContent = String(co2);
          F.body.querySelector('#b7h2v').textContent = String(h2);
          F.body.querySelector('#b7htv').textContent = String(heater);
          htStat.textContent = m.tempC + ' °C · ' + (m.heaterOk ? 'OPTIMAL' : (heater < 600 ? 'TOO COLD' : 'OVERHEAT'));

          recBtn.textContent = 'WATER-RECYCLE LOOP: ' + (recycle ? 'ON' : 'OFF');
          recBtn.classList.toggle('good', recycle);
          topBtns.forEach(b => b.classList.toggle('on', b.dataset.top === topup));

          svgEl.innerHTML = akSvg(m);
          if (m.limiting === 'H2') {
            tagEl.className = 'b7-tag bad';
            tagEl.textContent = '⚠ LIMITING REAGENT: H₂ — +' + m.excessCO2 + ' CO₂ VENTING UNUSED!';
          } else if (m.limiting === 'CO2') {
            tagEl.className = 'b7-tag warn';
            tagEl.textContent = '⚠ LIMITING REAGENT: CO₂ — +' + m.excessH2 + ' H₂ VENTING UNUSED!';
          } else if (m.limiting === 'HEAT') {
            tagEl.className = 'b7-tag bad';
            tagEl.textContent = '⚠ REACTOR TOO COLD — RAISE HEATER TO 600 to 1000 W';
          } else {
            tagEl.className = 'b7-tag ok';
            tagEl.textContent = '✓ STOICHIOMETRIC 1:4 BALANCE · ZERO EXCESS REAGENT';
          }

          const pct = Math.min(100, Math.round((m.o2Ratio / 3.8) * 100));
          o2Fill.style.width = pct + '%';
          o2Fill.className = 'b7-fill ' + (m.o2Green ? 'ok' : 'bad');
          o2Txt.textContent = m.o2Ratio.toFixed(1) + ' : 1 ' + (m.o2Green ? '✓ BALANCED' : '· O₂ DEFICIT');

          v1.textContent = m.ch4 + ' CH₄ · ' + m.h2o + ' H₂O';
          v2.textContent = m.kwhPerKg.toFixed(1) + ' kWh/kg';
          v3.textContent = m.solsToFill < 900 ? (m.solsToFill + ' sols') : 'STALLED';
          p1.className = 'b7-pill ' + (m.balanced ? 'ok' : 'amber');
          p2.className = 'b7-pill ' + (m.heaterOk ? 'ok' : 'bad');
          p3.className = 'b7-pill ' + (m.o2Green ? 'ok' : 'bad');
          subEq.textContent = co2 + ' CO₂ + ' + h2 + ' H₂ → ' + m.ch4 + ' CH₄ + ' + m.h2o + ' H₂O (excess: ' + m.excessCO2 + ' CO₂, ' + m.excessH2 + ' H₂)';

          hook.ak = m;
          if (m.ready) {
            st.akDone = true;
            saveSt(st);
            if (playSfx && window.GH_AUDIO) GH_AUDIO.sfx('ok');
            setNext(true, 'Atom Kitchen balanced & O₂ margin green — watch out for Yo’s QA test!');
          } else {
            if (playSfx && window.GH_AUDIO && (m.excessCO2 > 0 || m.excessH2 > 0)) GH_AUDIO.sfx('hiss', { vol: 0.3 });
            setNext(false, 'Balance CO₂:H₂ at 1:4, set heater 600 to 1000 W, turn Water-Recycle ON, and close O₂ margin ≥ 3.5:1.');
          }
        }

        slCo2.oninput = () => { co2 = +slCo2.value; renderAK(true); };
        slH2.oninput = () => { h2 = +slH2.value; renderAK(true); };
        slHt.oninput = () => { heater = +slHt.value; renderAK(false); };
        recBtn.onclick = () => { recycle = !recycle; if (window.GH_AUDIO) GH_AUDIO.sfx('bubble', { vol: 0.45 }); renderAK(true); };
        topBtns.forEach(b => {
          b.onclick = () => { topup = b.dataset.top; if (window.GH_AUDIO) GH_AUDIO.sfx('relay', { vol: 0.45 }); renderAK(true); };
        });

        hook.A.plug = () => {
          co2 = 6; h2 = 24; heater = 800; recycle = true; topup = 'elec';
          slCo2.value = '6'; slH2.value = '24'; slHt.value = '800';
          renderAK(true);
        };
        hook.A.answer = 'CO₂ = 6, H₂ = 24 (1:4), Heater = 800 W, Water-Recycle ON, O₂ Top-Up = Extra Electrolysis or MOXIE';

        renderAK(false);
        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b7s2'));
        return;
      }

      /* ===== STAGE 3: YO'S ELECTROLYZER BROWNOUT QA BEAT (1.23 V FLOOR) ===== */
      if (n === 3) {
        const S3 = D.stage3;
        F.body.innerHTML =
          '<div class="b7-grid">' +
            '<div class="b7-col">' +
              '<div class="b7-art">' +
                '<img src="' + E(S3.art.img) + '" alt="' + E(S3.art.alt) + '">' +
                '<div class="tg"><span class="tg-top">' + E(S3.art.badgeTop) + '</span><span class="tg-sub">' + E(S3.art.badgeSub) + '</span></div>' +
              '</div>' +
              '<div class="b7-sfx">' + E(S3.sfxCue) + '</div>' +
              '<div class="b7-eq">' +
                '<div class="eq-f">V_cell ≥ 1.23 V</div>' +
                '<div class="eq-p">Thermodynamic splitting floor for water electrolysis: below 1.23 V, H₂O refuses to split no matter how high you crank the demand slider.</div>' +
              '</div>' +
            '</div>' +
            '<div class="b7-col">' +
              '<div class="b7-scroll" id="b7s3">' +
                lineHTML(S3.lines[0]) +
                '<div class="b7-box">' +
                  '<div class="b7-hd"><span>YO’S LIVE STRESS TEST</span><span id="b7vbadge">CELL VOLTAGE: 1.85 V · NOMINAL</span></div>' +
                  '<div class="b7-pills">' +
                    '<div class="b7-pill" id="b7yd"><span class="pk">DEMAND SLIDER</span><span class="pv" id="b7ydv">60%</span></div>' +
                    '<div class="b7-pill" id="b7yp"><span class="pk">POWER INPUT</span><span class="pv" id="b7ypv">100%</span></div>' +
                    '<div class="b7-pill ok" id="b7yv"><span class="pk">CELL VOLTAGE</span><span class="pv" id="b7yvv">1.85 V</span></div>' +
                  '</div>' +
                  '<div class="b7-row">' +
                    '<button type="button" class="b7-btn warn" id="b7trip">RUN YO’S PRANK (MAX DEMAND + TINY POWER)</button>' +
                    '<button type="button" class="b7-btn good" id="b7fix" style="display:none">RESTORE POWER ABOVE 1.23 V</button>' +
                  '</div>' +
                '</div>' +
                '<div id="b7yores" style="display:none;flex-direction:column;gap:10px">' +
                  lineHTML(S3.lines[1]) +
                  lineHTML(S3.lines[2]) +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        const tripBtn = F.body.querySelector('#b7trip');
        const fixBtn = F.body.querySelector('#b7fix');
        const resBox = F.body.querySelector('#b7yores');
        const vBadge = F.body.querySelector('#b7vbadge');
        const ydV = F.body.querySelector('#b7ydv'), ypV = F.body.querySelector('#b7ypv'), yvV = F.body.querySelector('#b7yvv');
        const yvP = F.body.querySelector('#b7yv');

        function applyYo(playSfx) {
          if (st.yoRecovered) {
            ydV.textContent = '70%'; ypV.textContent = '100%'; yvV.textContent = '1.85 V';
            yvP.className = 'b7-pill ok';
            vBadge.textContent = 'CELL VOLTAGE: 1.85 V · RECOVERED';
            resBox.style.display = 'flex';
            tripBtn.style.display = 'none';
            fixBtn.style.display = 'none';
            setNext(true, '1.23 V floor verified — pick your O₂ margin plan.');
          } else if (st.yoTripped) {
            ydV.textContent = '100% MAX'; ypV.textContent = '12% TINY'; yvV.textContent = '0.85 V';
            yvP.className = 'b7-pill bad';
            vBadge.textContent = 'BROWNOUT: 0.85 V < 1.23 V FLOOR';
            resBox.style.display = 'flex';
            tripBtn.style.display = 'none';
            fixBtn.style.display = 'inline-block';
            if (playSfx && window.GH_AUDIO) { GH_AUDIO.sfx('sag'); setTimeout(() => GH_AUDIO.sfx('alarm', { vol: 0.45 }), 220); }
            setNext(false, 'Electrolyzer browned out below 1.23 V — restore power above the floor!');
          } else {
            setNext(false, 'Click “RUN YO’S PRANK” to test what happens below 1.23 V.');
          }
          hook.yo = { tripped: st.yoTripped, recovered: st.yoRecovered };
        }

        tripBtn.onclick = () => { st.yoTripped = true; saveSt(st); applyYo(true); };
        fixBtn.onclick = () => { st.yoRecovered = true; saveSt(st); if (window.GH_AUDIO) GH_AUDIO.sfx('ok'); applyYo(false); };
        hook.A.plug = () => { st.yoTripped = true; st.yoRecovered = true; saveSt(st); applyYo(false); };
        hook.A.answer = 'Trigger Yo’s brownout (< 1.23 V), then restore power above 1.23 V.';

        applyYo(false);
        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b7s3'));
        return;
      }

      /* ===== STAGE 4: O2 MARGIN TRADE-OFF + RISK CARD + 4-ITEM PARTS SHORTAGE ===== */
      if (n === 4) {
        const S4 = D.stage4;
        let selected = st.plan || null;

        F.body.innerHTML =
          '<div class="b7-grid">' +
            '<div class="b7-col">' +
              '<div class="b7-scroll" id="b7s4l">' +
                S4.introLines.map(lineHTML).join('') +
                '<div class="b7-box">' +
                  '<div class="b7-hd"><span>KESTREL SPLIT LANDER TANKS</span><span>BUILD 6 CALLBACK</span></div>' +
                  '<p class="b7-sub">' + (up.kestrelWaterUsed
                    ? 'Build 6 drew from Kestrel’s WATER tank share, leaving Kestrel’s separate OXIDIZER tank share 100% untouched—Option C stays fully available!'
                    : 'Kestrel’s lander tanks are split into separate WATER and OXIDIZER shares—Option C is completely untouched and never greyed out.') + '</p>' +
                '</div>' +
                '<div class="b7-sfx">' + E(S4.sfxCue) + '</div>' +
                '<div id="b7shortage" style="display:none;flex-direction:column;gap:9px">' +
                  lineHTML(S4.shortageAlarm) +
                  '<div class="b7-shortgrid">' +
                    S4.shortageItems.map(it =>
                      '<div class="b7-shortitem"><b>(' + E(it.n) + ') ' + E(it.name) + '</b><span>' + E(it.note) + '</span></div>'
                    ).join('') +
                  '</div>' +
                  S4.outroLines.map(lineHTML).join('') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="b7-col">' +
              '<div class="b7-scroll" id="b7s4r">' +
                '<div class="b7-hd"><span>CHOOSE YOUR O₂-MARGIN PATH</span><span>PARTS COUNTER: −4</span></div>' +
                '<div class="b7-trade" id="b7opts">' +
                  S4.options.map(o =>
                    '<button type="button" class="b7-opt" data-plan="' + E(o.id) + '">' +
                      '<div class="ohd"><span>OPTION ' + E(o.id) + ' · ' + E(o.title) + '</span><span class="otag">' + E(o.tag) + '</span></div>' +
                      '<div class="osum">' + E(o.summary) + '</div>' +
                    '</button>'
                  ).join('') +
                '</div>' +
                '<div class="b7-row">' +
                  '<button type="button" class="b7-btn pri" id="b7commit">COMMIT O₂ PATH</button>' +
                  '<button type="button" class="b7-btn" id="b7viewrk" style="display:none">VIEW RISK CARD</button>' +
                '</div>' +
                '<div class="b7-green" id="b7cstatus" style="display:none"></div>' +
              '</div>' +
            '</div>' +
          '</div>';

        const optBtns = [...F.body.querySelectorAll('.b7-opt')];
        const commitBtn = F.body.querySelector('#b7commit');
        const rkBtn = F.body.querySelector('#b7viewrk');
        const cStat = F.body.querySelector('#b7cstatus');
        const shortBox = F.body.querySelector('#b7shortage');

        function highlight(id) {
          selected = id;
          optBtns.forEach(b => b.classList.toggle('sel', b.dataset.plan === id));
        }

        function showCommitted(openPopup) {
          const opt = S4.options.find(o => o.id === st.plan);
          if (!opt) return;
          highlight(opt.id);
          shortBox.style.display = 'flex';
          rkBtn.style.display = 'inline-block';
          cStat.style.display = 'block';
          cStat.textContent = '✓ COMMITTED OPTION ' + opt.id + ' (' + opt.title + ') · PARTS −4 SHORTAGE FLAGGED AT HERMES DROP.';
          rkBtn.onclick = () => { if (GH.openRiskPopup) GH.openRiskPopup(opt.risk); };
          setNext(true, 'O₂ path locked & 4-item Hermes shortage logged — file your Got It notes.');
          if (openPopup && GH.openRiskPopup) GH.openRiskPopup(opt.risk);
          hook.plan = opt.id;
        }

        optBtns.forEach(b => {
          b.onclick = () => {
            highlight(b.dataset.plan);
            if (window.GH_AUDIO) GH_AUDIO.sfx('tap', { vol: 0.45 });
          };
        });

        commitBtn.onclick = () => {
          if (!selected) {
            if (window.GH_AUDIO) GH_AUDIO.sfx('beep');
            setNext(false, 'Select Option A, B, or C first, then click COMMIT O₂ PATH.');
            return;
          }
          st.plan = selected;
          st.committed = true;
          st.partsDelta = -4;
          saveSt(st);
          /* v13.5: log the real OPEN risk R-06 (Option B) to the Risk Cards board; Options A/C log no risk and clear a previous R-06 */
          { const cOpt = S4.options.find(o => o.id === st.plan);
            if (cOpt && cOpt.id === 'B' && cOpt.risk) { if (GH.addRisk) GH.addRisk(cOpt.risk); }
            else if (GH.removeRisk) { GH.removeRisk('R-06'); } }
          if (window.GH_AUDIO) { GH_AUDIO.sfx('ok'); setTimeout(() => GH_AUDIO.sfx('alarm', { vol: 0.4 }), 260); }
          showCommitted(true);
        };

        if (st.committed && st.plan) {
          showCommitted(false);
        } else {
          if (selected) highlight(selected);
          setNext(false, 'Choose Option A, B, or C and commit your O₂-margin path.');
        }

        hook.A.plug = () => {
          selected = 'B';
          st.plan = 'B';
          st.committed = true;
          st.partsDelta = -4;
          saveSt(st);
          /* v13.5: log the real OPEN risk R-06 (Option B) to the Risk Cards board; Options A/C log no risk and clear a previous R-06 */
          { const cOpt = S4.options.find(o => o.id === st.plan);
            if (cOpt && cOpt.id === 'B' && cOpt.risk) { if (GH.addRisk) GH.addRisk(cOpt.risk); }
            else if (GH.removeRisk) { GH.removeRisk('R-06'); } }
          showCommitted(true);
        };
        hook.A.answer = 'Option A (+2 sols, clean), Option B (MOXIE, OPEN Risk R-06), or Option C (Kestrel dedicated OXIDIZER share)';

        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b7s4l'));
        bindScroll(F.body.querySelector('#b7s4r'));
        return;
      }

      /* ===== STAGE 5: GOT IT QUIZ + OPTIONAL "MORE FOR MY NOTES" ===== */
      if (n === 5) {
        const S5 = D.stage5;
        let showMore = false;

        function renderQuizCard(qObj, pickedId, prefix) {
          const answered = !!pickedId;
          return '<div class="b7-qlist" data-q="' + E(prefix) + '">' +
            qObj.opts.map((o, idx) => {
              const cls = answered
                ? ('revealed ' + (o.right ? 'right' : (o.id === pickedId ? 'wrong' : '')))
                : '';
              const whyHtml = answered
                ? '<div class="b7-qwhy"><span class="b7-qtag">' + E(o.tag) + '</span>' + U(o.why) + '</div>'
                : '';
              return '<button type="button" class="b7-qopt ' + cls + '" data-oid="' + E(o.id) + '" data-idx="' + idx + '">' +
                U(o.text) + whyHtml +
              '</button>';
            }).join('') +
          '</div>';
        }

        function drawStage5() {
          F.body.innerHTML =
            '<div class="b7-grid">' +
              '<div class="b7-col">' +
                '<div class="b7-scroll" id="b7s5l">' +
                  '<div class="b7-line kay">' +
                    '<div class="b7-who"><span>GOT IT · BUILD 7</span>' + speakBtn(S5.introVoice) + '</div>' +
                    '<p class="b7-txt">' + U(S5.gotIt.prompt) + '</p>' +
                  '</div>' +
                  renderQuizCard(S5.gotIt, st.gotIt, 'gotit') +
                  '<div class="b7-row" style="margin-top:4px">' +
                    '<button type="button" class="b7-btn" id="b7mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (2 CONCEPTS)') + '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="b7-col">' +
                '<div class="b7-scroll" id="b7s5r">' +
                  (showMore
                    ? S5.moreNotes.map(mn =>
                        '<div class="b7-box">' +
                          '<div class="b7-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div>' +
                          '<p class="b7-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' +
                          renderQuizCard(mn, st.mn[mn.id] || null, mn.id) +
                        '</div>'
                      ).join('')
                    : '<div class="b7-box">' +
                        '<div class="b7-hd"><span>OPTIONAL DEEP-DIVE</span><span>2 EXTRA CONCEPTS</span></div>' +
                        '<p class="b7-sub">Click <b>MORE FOR MY NOTES</b> to test Limiting Reagent math and Rocket O/F Oxygen Margin. Not required to complete Build 7—every choice shows its full explanation even on a first-try right answer.</p>' +
                      '</div>'
                  ) +
                '</div>' +
              '</div>' +
            '</div>';

          F.body.querySelectorAll('[data-q="gotit"] .b7-qopt').forEach(b => {
            b.onclick = () => {
              const oid = b.dataset.oid;
              const opt = S5.gotIt.opts.find(o => o.id === oid);
              st.gotIt = oid;
              saveSt(st);
              if (window.GH_AUDIO) GH_AUDIO.sfx(opt && opt.right ? 'ok' : 'beep');
              drawStage5();
            };
          });

          S5.moreNotes.forEach(mn => {
            F.body.querySelectorAll('[data-q="' + mn.id + '"] .b7-qopt').forEach(b => {
              b.onclick = () => {
                const oid = b.dataset.oid;
                const opt = mn.opts.find(o => o.id === oid);
                st.mn[mn.id] = oid;
                saveSt(st);
                if (window.GH_AUDIO) GH_AUDIO.sfx(opt && opt.right ? 'ok' : 'beep');
                drawStage5();
              };
            });
          });

          const mnBtn = F.body.querySelector('#b7mnbtn');
          if (mnBtn) mnBtn.onclick = () => { showMore = !showMore; drawStage5(); };

          const rightPicked = st.gotIt === 'right';
          setNext(rightPicked, rightPicked ? 'Got It filed! Wrap Build 7 and inspect Code Law #14.' : 'Pick the Right Principle to file your Got It note.');
          hook.quiz = { gotIt: st.gotIt, showMore };
          wireSpeech(F.body);
          bindScroll(F.body.querySelector('#b7s5l'));
          bindScroll(F.body.querySelector('#b7s5r'));
        }

        hook.A.plug = () => { st.gotIt = 'right'; saveSt(st); drawStage5(); };
        hook.A.answer = 'Fuel-making is strict atom bookkeeping—watch your limiting reagent, pay the energy per kilogram, and close the oxygen margin. (option 3)';
        drawStage5();
        return;
      }

      /* ===== STAGE 6: WRAP & CODE LAW #14 ===== */
      if (n === 6) {
        const S6 = D.stage6;
        st.done = true;
        saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(7);
        if (GH.fileNotes) GH.fileNotes(['b7_gotit', 'b7_plant_valve3'], true);
        if (GH.finishEffect) GH.finishEffect();

        const planObj = D.stage4.options.find(o => o.id === st.plan) || D.stage4.options[0];
        F.body.innerHTML =
          '<div class="b7-grid">' +
            '<div class="b7-col">' +
              '<div class="b7-art">' +
                '<img src="' + E(S6.art.img) + '" alt="' + E(S6.art.alt) + '">' +
                '<div class="tg"><span class="tg-top">' + E(S6.art.badgeTop) + '</span><span class="tg-sub">' + E(S6.art.badgeSub) + '</span></div>' +
              '</div>' +
              '<div class="b7-green">✓ BUILD 7 COMPLETE · O₂ PATH: OPTION ' + E(planObj.id) + ' (' + E(planObj.title) + ') · PARTS: −4 · CODE LAW #14 DECRYPTED.</div>' +
            '</div>' +
            '<div class="b7-col">' +
              '<div class="b7-scroll" id="b7s6">' +
                '<div class="b7-box">' +
                  '<div class="b7-hd"><span>THE CODE · DECRYPTED IN BUILD 7</span><span>2 INTERACTIVE HOLOS</span></div>' +
                  '<div class="b7-laws">' +
                    S6.laws.map(l =>
                      '<div class="b7-law">' +
                        '<div class="lmeta"><span class="lnum">' + E(l.num) + '</span><span class="lname">' + E(l.name) + '</span><span class="leq">' + E(l.eq) + '</span></div>' +
                        '<button type="button" class="b7-btn pri" data-holo="' + E(l.tool) + '">' + E(l.btnLabel || 'OPEN HOLO') + '</button>' +
                      '</div>'
                    ).join('') +
                  '</div>' +
                '</div>' +
                '<div class="b7-box">' +
                  '<div class="b7-hd"><span>NEXT UP · BUILD 8</span><span>HERMES DROP · 18 KM OUT</span></div>' +
                  '<p class="b7-sub">Four missing parts sit across four scattered crates in a boulder field: (1) Spare Catalyst Cartridge, (2) Cryo Valve Seals, (3) High-Current Relay Board, and (4) Thermal Sensor Unit. Time to wake up Ada and code the rover’s brain.</p>' +
                '</div>' +
                (GH.eveningStreamHtml ? GH.eveningStreamHtml(7) : '') +
              '</div>' +
            '</div>' +
          '</div>';

        F.body.querySelectorAll('[data-holo]').forEach(b => {
          b.onclick = () => { if (window.PW_SCX && PW_SCX.mathTool) PW_SCX.mathTool(b.dataset.holo); };
        });
        setNext(true, 'Build 7 complete! Return to Main Deck.');
        bindScroll(F.body.querySelector('#b7s6'));
      }
    }
  });
})();
