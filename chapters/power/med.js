/* GET HOME · Medical Interlude (#/med/1..4)
   Faithful to Full Game Script Rev 2 (pp. 31-33).
   7-Step Structured Diagnosis Board: 7-step tracker, 4 hypothesis cards, draggable & tap-to-pin evidence pins,
   Surgeon's weight-based pediatric dosing card, 2-hour recovery verify, Step 7 top-shelf poka-yoke debrief.
   No parts spent, no Risk card logged, Yo (never Yohan). */
(function () {
  const E = GH.esc;
  const U = GH.units;
  const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const WS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const LAB = { parts: 'PARTS', sols: 'SOLS', mass: 'LAUNCH MASS' };

  function load() {
    const s = LS('gh.med', {});
    s.pins = Object.assign({ co2: false, temp: false, bag: false, vitals: false }, s.pins || {});
    return s;
  }
  function save(s) { WS('gh.med', s); }

  function artBox(a, h) {
    return '<div class="med-art" style="height:' + (h || 260) + 'px">' +
      '<img src="' + a.img + '" alt="' + E(a.alt) + '">' +
      '<div class="tg"><span class="tg-top">' + E(a.badgeTop) + '</span>' +
      (a.badgeSub ? '<span class="tg-sub">' + E(a.badgeSub) + '</span>' : '') +
      '</div></div>';
  }

  function sayLine(cls, who, text, voice) {
    const btn = voice ? ' <button type="button" class="b" style="padding:2px 8px;font-size:12px;margin-left:6px" data-say="' + E(voice) + '" aria-label="Play voice line">&#9654;</button>' : '';
    return '<div class="med-line ' + cls + '"><span class="who">' + E(who) + ' </span>' + U(E(text)) + btn + '</div>';
  }

  GH.screen('med', {
    render(stage, args) {
      const D = window.GH_MED;
      const n = Math.max(1, Math.min(D.stages.length, parseInt(args[0], 10) || 1));
      const sid = D.stages[n - 1];
      const st = load();
      const N = D.stages.length;
      const dots = '<span class="dots">' +
        D.stages.map((_, i) => '<i class="' + (i + 1 < n ? 'd' : (i + 1 === n ? 'c' : '')) + '"></i>').join('') +
        '</span><span class="mono" style="margin-right:12px">' + n + ' OF ' + N + '</span>';
      const backHref = n > 1 ? '#/med/' + (n - 1) : '#/deck';
      const nextHref = n < N ? '#/med/' + (n + 1) : '#/b5/1';
      const F = GH.frame({
        id: 'med',
        kicker: D.kicker,
        title: D.titles[n - 1].toUpperCase(),
        right: dots,
        bar: '<a class="b q" id="bk" href="' + backHref + '">◂ BACK</a>' +
             '<span class="mono" id="prompt"></span><div class="grow"></div>' +
             '<button class="b pri" id="next" type="button" disabled>' + (n < N ? 'NEXT ▸' : 'BUILD 5 · PHONE HOME ▸') + '</button>' +
             '<span style="width:70px"></span>'
      });
      F.body.className = 'med-wrap';
      F.body.id = 'medBody';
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
        GH.hook('med', Object.assign({ stage: sid, n, st, A }, extra || {}));
      }

      if (GH.lamps) { GH.lamps.setWarn(false); GH.lamps.setMessage(false); }

      /* ==================== STAGE 1: HAB GALLEY ==================== */
      if (sid === 'galley') {
        const S1 = D.stage1;
        body.innerHTML =
          '<div class="med-col L">' +
            artBox(S1.art, 320) +
            '<div class="med-vitals">' +
              '<div class="med-v ok"><small>PULSE</small><b>92 BPM</b></div>' +
              '<div class="med-v ok"><small>BLOOD O₂</small><b>99% GREEN</b></div>' +
              '<div class="med-v warn"><small>YO TEMP</small><b>38.3 °C</b></div>' +
            '</div>' +
            '<div class="med-cue">' + E(S1.sfxCue) + '</div>' +
            '<div class="med-fb"><b>NO PARTS SPENT:</b> Uses 1 pediatric hydration packet &amp; cool cloth from the hab medical kit. Surgeon stays safely asleep in the med pod.</div>' +
          '</div>' +
          '<div class="med-col R">' +
            '<div class="med-dlg">' +
              S1.lines.map(l => sayLine(l.cls, l.who, l.text, l.voice)).join('') +
            '</div>' +
          '</div>';
        wireVoice();
        if (GH.audio) GH.audio.sfx('medbeep', { vol: 0.45 });
        setNext(true, 'OPEN 7-STEP DIAGNOSIS BOARD ▸');
        hk();
      }

      /* ==================== STAGE 2: 7-STEP DIAGNOSIS BOARD ==================== */
      else if (sid === 'board') {
        const S2 = D.stage2;
        let selPin = null;
        let lastFb = 'Drag or tap an evidence pin, then tap its matching hypothesis card to test & eliminate.';

        function drawBoard() {
          const allPinned = S2.pins.every(p => st.pins[p.id]);
          const doseOk = st.weightKg === 28;
          const protoOk = doseOk && !!st.careOn;
          const verified = !!st.verified;
          const debriefed = !!st.debriefed;

          const stepDone = [
            true,                                         /* 1. Define */
            Object.values(st.pins).some(Boolean),         /* 2. Gather */
            Object.values(st.pins).filter(Boolean).length >= 2, /* 3. Hypothesize */
            allPinned,                                    /* 4. Eliminate */
            protoOk,                                      /* 5. Protocol */
            verified,                                     /* 6. Verify 2h */
            debriefed                                     /* 7. Debrief */
          ];

          body.innerHTML =
            '<div class="med-col L">' +
              '<div class="med-steps">' +
                S2.steps.map((lbl, i) => '<div class="med-st' + (stepDone[i] ? ' done' : '') + '"><b>' + (stepDone[i] ? '✓' : (i + 1)) + '</b>' + E(lbl.replace(/^d+.s*/, '')) + '</div>').join('') +
              '</div>' +
              '<div class="med-card">' +
                '<h3>STEP 2–4 · EVIDENCE PINS (DRAG OR TAP PIN → TAP HYPOTHESIS)</h3>' +
                '<div class="med-pins">' +
                  S2.pins.map(p => {
                    const used = !!st.pins[p.id];
                    return '<button type="button" class="med-pin' + (used ? ' used' : '') + (selPin === p.id ? ' sel' : '') + '" draggable="' + (!used) + '" data-pin="' + p.id + '"' + (used ? ' disabled' : '') + '>' +
                      '<span>' + U(E(p.label)) + '</span><span>' + (used ? 'PINNED ✓' : 'PIN →') + '</span></button>';
                  }).join('') +
                '</div>' +
                '<div class="med-hyps">' +
                  S2.hyps.map(h => {
                    const pinObj = S2.pins.find(p => p.target === h.id);
                    const pinned = pinObj && st.pins[pinObj.id];
                    const cls = pinned ? (h.action === 'ELIMINATED' ? ' elim' : ' match') : '';
                    return '<div class="med-hyp' + cls + '" data-hyp="' + h.id + '" role="button" tabindex="0">' +
                      '<h4><span>' + E(h.title) + '</span><span class="tag">' + (pinned ? h.action : 'TEST') + '</span></h4>' +
                      '<p>' + U(E(h.desc)) + '</p>' +
                    '</div>';
                  }).join('') +
                '</div>' +
              '</div>' +
              '<div class="med-fb' + (verified ? ' ok' : '') + '" id="medFb">' + U(E(lastFb)) + '</div>' +
              (st.pins.bag ? sayLine('yo', 'YO', S2.yoConfess, S2.voices.yoConfess) : '') +
            '</div>' +
            '<div class="med-col R">' +
              '<div class="med-vitals">' +
                '<div class="med-v ok"><small>PULSE / SpO₂</small><b>99% GREEN</b></div>' +
                '<div class="med-v ' + (verified ? 'ok' : 'warn') + '"><small>YO TEMP</small><b>' + (verified ? '37.2 °C' : '38.3 °C') + '</b></div>' +
                '<div class="med-v ' + (verified ? 'ok' : '') + '"><small>STATUS</small><b>' + (verified ? 'NORMAL' : 'OBSERVE') + '</b></div>' +
              '</div>' +
              '<div class="med-card">' +
                '<h3>STEP 5 · SURGEON’S WEIGHT-BASED PEDIATRIC PROTOCOL</h3>' +
                '<div style="font-size:15px;color:#cfe7ff">Dose formula (never guess a dose):</div>' +
                '<div style="font-family:monospace;font-size:16px;color:#ffd08a;background:rgba(7,14,28,.8);padding:6px 10px;border-radius:7px">Dose = 10 mg/kg × Body Weight (kg)</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                  S2.weights.map(w =>
                    '<button type="button" class="b' + (st.weightKg === w.kg ? ' pri' : '') + '" data-wt="' + w.kg + '" style="padding:8px 12px;font-size:16px">' + w.kg + ' kg → ' + w.dose + '</button>'
                  ).join('') +
                '</div>' +
                '<button type="button" class="b' + (st.careOn ? ' pri' : '') + '" id="medCare" style="align-self:flex-start;padding:8px 14px;font-size:16px">' +
                  (st.careOn ? '✓ HYDRATION ELECTROLYTES + COOL CLOTH + REST' : 'APPLY HYDRATION + COOL CLOTH + REST') +
                '</button>' +
                (allPinned ? sayLine('kay', 'KAY', S2.kayProto, S2.voices.kayProto) : '') +
              '</div>' +
              '<div class="med-card">' +
                '<h3>STEP 6 &amp; 7 · VERIFY RECOVERY &amp; DEBRIEF HAB RULE</h3>' +
                '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
                  '<button type="button" class="b pri" id="medVerify"' + (!allPinned || !protoOk || verified ? ' disabled' : '') + ' style="padding:9px 14px;font-size:16px">' +
                    (verified ? '2-HOUR CHECK: 37.2 °C NORMAL ✓' : 'STEP 6 · RUN 2-HOUR RECOVERY CHECK ▸') +
                  '</button>' +
                  '<button type="button" class="b pri" id="medDebrief"' + (!verified || debriefed ? ' disabled' : '') + ' style="padding:9px 14px;font-size:16px">' +
                    (debriefed ? 'HAB RULE LOCKED: TOP SHELF ✓' : 'STEP 7 · LOCK TOP-SHELF POKA-YOKE ▸') +
                  '</button>' +
                '</div>' +
                (verified ? '<div class="med-fb ok"><b>STATUS GREEN:</b> ' + E(S2.statusGreen) + '</div>' : '') +
                (debriefed
                  ? sayLine('yo', 'YO', S2.yoFixed, S2.voices.yoFixed) +
                    sayLine('kay', 'KAY', S2.kaySecret, S2.voices.kaySecret)
                  : '') +
              '</div>' +
            '</div>';

          wireVoice();

          function applyPin(pinId, hypId) {
            const p = S2.pins.find(x => x.id === pinId);
            const h = S2.hyps.find(x => x.id === hypId);
            if (!p || !h || st.pins[p.id]) return;
            if (p.target === h.id) {
              st.pins[p.id] = true;
              selPin = null;
              lastFb = h.fb;
              save(st);
              if (GH.audio) GH.audio.sfx('ok', { vol: 0.55 });
            } else {
              lastFb = 'That evidence pin tests a different hypothesis—try matching ' + p.label + ' to the right card.';
              if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 });
            }
            drawBoard();
          }

          $$('[data-pin]').forEach(b => {
            b.onclick = () => { selPin = b.dataset.pin; drawBoard(); };
            b.ondragstart = ev => { selPin = b.dataset.pin; ev.dataTransfer.setData('text/plain', b.dataset.pin); };
          });
          $$('[data-hyp]').forEach(h => {
            h.onclick = () => {
              if (selPin) applyPin(selPin, h.dataset.hyp);
              else {
                /* convenience: if only one matching unpinned pin exists, hint or auto-select */
                const match = S2.pins.find(p => p.target === h.dataset.hyp && !st.pins[p.id]);
                if (match) applyPin(match.id, h.dataset.hyp);
              }
            };
            h.ondragover = ev => ev.preventDefault();
            h.ondrop = ev => {
              ev.preventDefault();
              const pid = ev.dataTransfer.getData('text/plain') || selPin;
              if (pid) applyPin(pid, h.dataset.hyp);
            };
          });
          $$('[data-wt]').forEach(b => {
            b.onclick = () => {
              const kg = +b.dataset.wt;
              st.weightKg = kg;
              const w = S2.weights.find(x => x.kg === kg);
              lastFb = w ? w.note : lastFb;
              save(st);
              if (GH.audio) GH.audio.sfx(w && w.ok ? 'ok' : 'tap', { vol: 0.5 });
              drawBoard();
            };
          });
          if ($('#medCare')) {
            $('#medCare').onclick = () => {
              st.careOn = !st.careOn;
              save(st);
              if (GH.audio) GH.audio.sfx('tap', { vol: 0.5 });
              drawBoard();
            };
          }
          if ($('#medVerify')) {
            $('#medVerify').onclick = () => {
              st.verified = true;
              lastFb = 'Two hours later: Yo is sipping orange electrolyte mix, forehead cool, 37.2 °C normal!';
              save(st);
              if (GH.audio) { GH.audio.sfx('medbeep', { vol: 0.55 }); GH.audio.sfx('ok', { vol: 0.6 }); }
              drawBoard();
            };
          }
          if ($('#medDebrief')) {
            $('#medDebrief').onclick = () => {
              st.debriefed = true;
              lastFb = 'Hab rule locked: Sample bags go on the top shelf — poka-yoke for nine-year-olds!';
              save(st);
              if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
              drawBoard();
            };
          }

          setNext(allPinned && protoOk && verified && debriefed, 'GOT IT QUIZ ▸');
          hk({ allPinned, protoOk, verified, debriefed });
        }

        A.solveBoard = () => {
          st.pins = { co2: true, temp: true, bag: true, vitals: true };
          st.weightKg = 28; st.careOn = true; st.verified = true; st.debriefed = true;
          save(st); drawBoard();
        };
        drawBoard();
      }

      /* ==================== STAGE 3: GOT IT QUIZ + MORE FOR MY NOTES ==================== */
      else if (sid === 'quiz') {
        const S3 = D.stage3;
        let showMore = !!st.moreOpen;

        function drawQuiz() {
          const picked = st.quizPick || null;
          const solved = !!st.quizDone;
          const demo = GH.demo && GH.demo();

          body.innerHTML =
            '<div class="med-col L">' +
              GH.kay(S3.prompt, 'kt11_thinking.jpg') +
              '<div class="med-qopts">' +
                S3.options.map(o => {
                  const isRight = !!o.right;
                  const isPick = picked === o.id;
                  const showAll = solved;
                  const cls = (isPick ? ' picked' : '') + (showAll && isRight ? ' right' : '') + (isPick && !isRight ? ' wrong' : '') + (showAll ? ' shown' : '');
                  return '<button type="button" class="med-qopt' + cls + '" data-q="' + o.id + '">' +
                    '<div>' + U(E(o.text)) + (demo && isRight ? ' <span style="color:#7effba;font-size:14px">[DEMO ANSWER]</span>' : '') + '</div>' +
                    ((showAll || isPick) ? '<div class="med-qexp"><b>' + E(o.tag) + ':</b> ' + U(E(o.exp)) + '</div>' : '') +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="med-col R">' +
              '<div class="med-fb' + (solved ? ' ok' : '') + '">' +
                (solved
                  ? '<b>FILED TO GOT IT NOTES:</b> All four explanations shown above so you see why the 7-step method beats panic.'
                  : 'Pick the best principle for your Got It notes. All four explanations appear once you find it.') +
              '</div>' +
              '<button type="button" class="b" id="medMoreBtn" style="align-self:flex-start;padding:9px 14px;font-size:16px">' +
                (showMore ? 'HIDE MORE FOR MY NOTES ▴' : 'MORE FOR MY NOTES (OPTIONAL) ▾') +
              '</button>' +
              (showMore ? S3.more.map((mq, idx) => {
                const mp = (st.morePicks || {})[idx] || null;
                const mDone = !!((st.moreDone || {})[idx]);
                return '<div class="med-card">' +
                  '<h3>' + E(mq.concept) + '</h3>' +
                  '<div style="font-size:17px;color:#eef6ff;margin-bottom:4px">' + U(E(mq.q)) + '</div>' +
                  mq.options.map(mo => {
                    const cls = (mp === mo.id ? ' picked' : '') + (mDone && mo.right ? ' right' : '') + (mp === mo.id && !mo.right ? ' wrong' : '') + (mDone ? ' shown' : '');
                    return '<button type="button" class="med-qopt' + cls + '" data-mq="' + idx + ':' + mo.id + '" style="font-size:17px;padding:8px 11px">' +
                      '<div>' + U(E(mo.text)) + (demo && mo.right ? ' <span style="color:#7effba;font-size:13px">[DEMO]</span>' : '') + '</div>' +
                      ((mDone || mp === mo.id) ? '<div class="med-qexp">' + U(E(mo.exp)) + '</div>' : '') +
                    '</button>';
                  }).join('') +
                '</div>';
              }).join('') : '') +
            '</div>';

          $$('[data-q]').forEach(b => {
            b.onclick = () => {
              const o = S3.options.find(x => x.id === b.dataset.q);
              st.quizPick = o.id;
              if (o.right) {
                st.quizDone = true;
                if (GH.fileNotes) GH.fileNotes(['t_med_quiz']);
                if (GH.audio) GH.audio.sfx('ok', { vol: 0.65 });
              } else {
                if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 });
              }
              save(st);
              drawQuiz();
            };
          });
          if ($('#medMoreBtn')) {
            $('#medMoreBtn').onclick = () => { showMore = !showMore; st.moreOpen = showMore; save(st); drawQuiz(); };
          }
          $$('[data-mq]').forEach(b => {
            b.onclick = () => {
              const [idx, oid] = b.dataset.mq.split(':');
              const mq = S3.more[+idx];
              const mo = mq.options.find(x => x.id === oid);
              st.morePicks = st.morePicks || {}; st.moreDone = st.moreDone || {};
              st.morePicks[idx] = oid;
              if (mo.right) { st.moreDone[idx] = true; if (GH.audio) GH.audio.sfx('ok', { vol: 0.55 }); }
              else if (GH.audio) GH.audio.sfx('tap', { vol: 0.45 });
              save(st);
              drawQuiz();
            };
          });

          setNext(solved, 'WRAP UP MED INTERLUDE ▸');
          hk({ solved });
        }
        drawQuiz();
      }

      /* ==================== STAGE 4: WRAP ==================== */
      else if (sid === 'wrap') {
        st.done = true;
        save(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done('med');
        body.innerHTML =
          '<div class="med-col L">' +
            artBox({
              img: 'assets/art/yohan/yohan_grin.jpg',
              alt: 'Yo grinning and fully recovered after two hours of rest and electrolytes.',
              badgeTop: 'SOL 17 · STATUS GREEN',
              badgeSub: 'YO 37.2 °C · TOP-SHELF RULE LOCKED'
            }, 340) +
            '<div class="h-bars">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '<div class="med-fb ok"><b>MEDICAL INTERLUDE COMPLETE</b> · 0 parts spent · No Risk card logged.</div>' +
          '</div>' +
          '<div class="med-col R">' +
            GH.kay('Seven engineering steps, one fully recovered nine-year-old, and sample bags safely on the top shelf. Yo is back to pancake strength—and now we are ready to point the high-gain dish at Earth.', 'kt04_grudging_approval.jpg') +
            '<div class="med-fb"><b>NEXT UP IN LEG 2:</b> Sol 20 Afternoon · Build 5: Phone Home (Transistor Switch, Kepler Refresher &amp; Light-Delay Comms).</div>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
              '<a class="b pri" href="#/b5/1" style="padding:11px 18px;font-size:17px">START BUILD 5 · PHONE HOME ▸</a>' +
              '<a class="b" href="#/deck" style="padding:11px 16px;font-size:16px">RETURN TO MAIN DECK</a>' +
            '</div>' +
          '</div>';
        setNext(true, 'BUILD 5 · PHONE HOME ▸');
        hk({ done: true });
      }
    }
  });
})();
