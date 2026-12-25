/* THINK & SPEAK — Coach, Course and Role-play screens (AI features) */
(function () {
  'use strict';
  const { esc } = TS;
  const Coach = TS.Coach = TS.Coach || {};
  const wc = (t) => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;

  /* ---------- dictation: one set of listeners, routed to the active answer box ---------- */
  let wired = false, active = null;
  function wireDictation() {
    const d = TS.AI.dictation(); if (!d || wired) return d; wired = true;
    d.onPartial(({ text }) => { if (active) active.partial(text); });
    d.onFinal(({ text }) => { if (active) active.final(text); });
    d.onState(({ state }) => { if (active) active.state(state); });
    return d;
  }

  /* answer box: speak (dictation) or type; ≥5 words to submit */
  Coach.answerBox = function (el, o = {}) {
    const can = TS.AI.canDictate;
    el.innerHTML = `<div class="card"><textarea class="input" rows="5" placeholder="${esc(o.placeholder || (can ? 'Tap Speak and answer aloud — or type here' : 'Type your answer here'))}"></textarea>
      <div class="small faint" data-partial style="min-height:18px;margin-top:4px"></div>
      <div class="row" style="margin-top:8px">${can ? '<button class="btn sm" data-mic>🎙 Speak</button>' : ''}<span class="small muted kbd grow" data-t>${o.seconds ? 'Aim for ' + o.seconds + ' s' : ''}</span><span class="tiny faint" data-wc>0 words</span></div>
      <button class="btn good" data-submit disabled style="margin-top:12px">${esc(o.submitLabel || 'Get feedback')}</button></div>`;
    const ta = el.querySelector('textarea'), sub = el.querySelector('[data-submit]'), mic = el.querySelector('[data-mic]'), part = el.querySelector('[data-partial]'), tl = el.querySelector('[data-t]'), wcl = el.querySelector('[data-wc]');
    let listening = false, timer = null, left = o.seconds || 0;
    const upd = () => { const n = wc(ta.value); wcl.textContent = n + ' words'; sub.disabled = n < 5; };
    ta.oninput = upd;
    const stopTimer = () => { clearInterval(timer); timer = null; };
    const box = {
      partial(t) { part.textContent = t; },
      final(t) { part.textContent = ''; ta.value = (ta.value.trim() + ' ' + t).trim(); upd(); },
      state(s) { listening = s === 'listening'; if (mic) mic.textContent = listening ? '⏹ Stop' : '🎙 Speak'; if (!listening) { stopTimer(); part.textContent = ''; } }
    };
    if (mic) mic.onclick = () => {
      const d = wireDictation(); if (!d) return;
      if (listening) { d.stop().catch(() => {}); return; }
      active = box;
      d.start().catch(e => { const c = (e && (e.code || e.message)) || e; if (String(c).includes('not_granted')) { TS.AI.canDictate = false; mic.remove(); TS.toast('Microphone not allowed — you can type your answer instead.'); } });
      box.state('listening');
      if (o.seconds) { left = o.seconds; tl.textContent = left + ' s left'; stopTimer(); timer = setInterval(() => { left--; tl.textContent = Math.max(0, left) + ' s left'; if (left <= 0) { stopTimer(); tl.textContent = 'Time — finish your sentence and stop'; if (listening) d.stop().catch(() => {}); } }, 1000); }
    };
    sub.onclick = async () => {
      const d = TS.AI.dictation(); if (listening && d) { try { await d.stop(); } catch (e) {} }
      stopTimer(); active = null; o.onSubmit && o.onSubmit(ta.value.trim());
    };
    upd();
    return { get text() { return ta.value.trim(); }, set text(v) { ta.value = v; upd(); } };
  };

  /* ---------- feedback ---------- */
  const ICON = { yes: ['✓', 'var(--good)'], partly: ['~', 'var(--warn)'], no: ['✗', 'var(--bad)'] };
  const LABEL = { point: 'Point clear?', reasoning: 'Reasoning holds?', relevant: 'Relevant?', concise: 'Concise?' };
  Coach.feedbackCard = function (el, fb) {
    el.innerHTML = `<div class="card"><div class="small muted" style="font-weight:800">YOUR THINKING</div>
      ${Object.keys(LABEL).map(k => { const t = fb.thinking[k], ic = ICON[t.v]; return `<div class="row" style="align-items:flex-start;padding:6px 0;border-bottom:1px solid var(--line)"><b style="color:${ic[1]};width:18px;font-size:17px">${ic[0]}</b><div class="grow"><b style="font-size:14.5px">${LABEL[k]}</b><div class="small muted">${esc(t.why)}</div></div></div>`; }).join('')}</div>
      <div class="card" style="margin-top:10px"><div class="row between"><div class="small muted" style="font-weight:800">POLISHED VERSION</div>${TS.AI.canSpeak ? '<button class="btn sm ghost" data-hear>🔊 Hear it</button>' : ''}</div>
        <p style="margin-top:8px;font-size:17px;line-height:1.5">${esc(fb.polished)}</p></div>
      <div class="card" style="margin-top:10px"><div class="small muted" style="font-weight:800">PHRASES TO STEAL</div>
        ${fb.steal.map(x => `<div style="margin-top:8px"><span style="display:inline-block;background:var(--brand-soft);color:var(--brand);font-weight:800;padding:3px 9px;border-radius:9px">${esc(x.phrase)}</span> <span class="small muted">${esc(x.meaning || '')}</span></div>`).join('')}</div>
      <div class="card" style="margin-top:10px"><div class="small muted" style="font-weight:800">ONE FIX · ${esc(fb.fix.cat)}</div>
        <p style="margin-top:6px;color:var(--bad)">✗ ${esc(fb.fix.said)}</p><p style="color:var(--good-dark);font-weight:750">✓ ${esc(fb.fix.better)}</p><p class="small muted">${esc(fb.fix.why || '')}</p></div>`;
    const h = el.querySelector('[data-hear]'); if (h) h.onclick = () => TS.AI.say(fb.polished);
  };
  Coach.thinking = (el, msg) => { el.innerHTML = `<div class="card center" style="padding:28px"><div class="small muted">${esc(msg || 'Claude is reading your answer…')}</div><div class="bar thin" style="margin:12px auto 0;max-width:200px"><i style="width:60%;animation:pulse 1.2s infinite alternate"></i></div></div>`; };
  Coach.error = (el, e, onRetry) => { el.innerHTML = `<div class="honest" style="color:var(--bad)">${esc(TS.AI.errorText(e))}</div>${onRetry ? '<button class="btn sm ghost" data-retry style="margin-top:8px">Try again</button>' : ''}`; const r = el.querySelector('[data-retry]'); if (r) r.onclick = onRetry; };
  Coach.runFeedback = async function (el, { question, answer, focus }) {
    Coach.thinking(el);
    try {
      const fb = await TS.AI.ask(TS.AI.feedbackPrompt({ question, answer, focus }), { modelTier: 'default' });
      if (!TS.AI.validFeedback(fb)) throw { code: 'bad_json' };
      Coach.feedbackCard(el, fb); return fb;
    } catch (e) { Coach.error(el, e); return null; }
  };
  Coach.saveFeedback = function (fb, question, answer) {
    const S = TS.S;
    fb.steal.forEach(x => { const k = 'st:' + TS.hash(x.phrase.toLowerCase()); S.coach.phrases[k] = { phrase: x.phrase, meaning: x.meaning || '' }; TS.addCard(k, x.phrase); });
    if (fb.fix && fb.fix.said && fb.fix.better) {
      const e = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), wrong: fb.fix.said.slice(0, 200), right: fb.fix.better.slice(0, 200), cat: fb.fix.cat, note: (fb.fix.why || '').slice(0, 200), date: TS.today(), src: 'coach' };
      S.errors.unshift(e); TS.addCard('er:' + e.id, e.wrong, false);
    }
    S.coach.history.unshift({ date: TS.today(), q: question, answer, fb }); if (S.coach.history.length > 100) S.coach.history.pop();
    TS.addXP(15); TS.save();
  };
})();

/* ---------- daily coach session ---------- */
(function () {
  'use strict';
  const { esc } = TS; const Coach = TS.Coach;
  const level = () => { const n = TS.S.coach.history.length; return n < 10 ? 'B2' : n < 30 ? 'B2–C1' : 'C1'; };

  Coach.home = function () {
    const S = TS.S, d = TS.daily(), done = d.warm && d.lesson && d.speak && S.coach.history.some(h => h.date === TS.today());
    const thinkDone = TS.COURSE.filter(s => s.track === 'think' && S.coach.course[s.id]).length, articDone = TS.COURSE.filter(s => s.track === 'artic' && S.coach.course[s.id]).length;
    const last = S.coach.history[0];
    return `<div class="stack"><div><h1>${new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 17 ? 'Good afternoon' : 'Good evening'}${S.profile.name ? ', ' + esc(S.profile.name) : ''}</h1>
      <p class="muted small">Think in English. Speak it polished.</p></div>
      <div class="card hero"><div class="small" style="opacity:.85;font-weight:800">TODAY'S COACH SESSION · ~15 MIN</div><h2 style="margin-top:4px">${done ? 'Done for today 🎉 — another round?' : 'Warm up → Answer → Polish → Say it again'}</h2>
        <div style="margin-top:8px">${[['Think-in-English warm-up', '5 rapid prompts, 20 s each'], ['Main question', 'Speak 60–90 s · level ' + level()], ['Feedback + say it again', 'Your thinking and your English']].map((x, i) => `<div class="session-step"><div class="st">${i + 1}</div><div class="grow"><b>${x[0]}</b><div class="small muted">${x[1]}</div></div></div>`).join('')}</div>
        <button class="btn white" style="margin-top:12px" data-coach="session">${done ? 'Start another' : 'Start'}</button></div>
      <div class="grid2"><div class="tile tap" data-tab-go="learn"><div class="small muted" style="font-weight:800">THINKING</div><div class="big">${thinkDone}/12</div><div class="small muted">course steps</div></div>
        <div class="tile tap" data-tab-go="learn"><div class="small muted" style="font-weight:800">ARTICULATION</div><div class="big">${articDone}/12</div><div class="small muted">course steps</div></div></div>
      <div class="section-title">Role-play conversations</div>
      ${TS.ROLEPLAYS.map(r => `<div class="lesson-row" data-rp="${r.id}"><div class="num" style="background:var(--social)">💬</div><div class="grow"><b>${esc(r.title)}</b><div class="small muted">${esc(r.setting)}</div></div>${S.coach.roleplays[r.id] ? '<span class="done-mark">✓</span>' : ''}</div>`).join('')}
      ${last ? `<div class="section-title">Last feedback</div><div class="card"><div class="small muted">${esc(last.date)} · ${esc(last.q)}</div><p style="margin-top:6px">${esc(last.fb.polished)}</p></div>` : ''}</div>`;
  };
  Coach.wire = function (root, rerender) {
    root.querySelectorAll('[data-coach="session"]').forEach(b => b.onclick = () => Coach.session(rerender));
    root.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => Coach.roleplay && Coach.roleplay(b.dataset.rp, rerender));
    root.querySelectorAll('[data-step]').forEach(b => b.onclick = () => Coach.openStep && Coach.openStep(b.dataset.step, rerender));
    root.querySelectorAll('[data-steplocked]').forEach(b => b.onclick = () => TS.toast('Finish the previous step in this track first.'));
  };

  /* overlay with a guarded close */
  Coach.shell = function (title, onClose) {
    TS.Timer.start();
    const ui = TS.Runner.overlay(); let dirty = true;
    ui.top.innerHTML = `<button class="iconbtn" data-x aria-label="Close">✕</button><div class="grow" style="font-weight:800">${esc(title)}</div>`;
    ui.top.querySelector('[data-x]').onclick = async () => { if (dirty && !(await TS.ask('Leave now? This session won\'t be saved.', 'Leave', true))) return; TS.AI.stopSpeaking(); TS.Runner.close(); onClose && onClose(); };
    ui.clean = () => { dirty = false; };
    ui.progress = (pct) => { let b = ui.top.querySelector('.bar'); if (!b) { b = document.createElement('div'); b.className = 'bar thin'; b.style.width = '90px'; b.innerHTML = '<i></i>'; ui.top.appendChild(b); } b.firstChild.style.width = pct + '%'; };
    return ui;
  };

  Coach.session = async function (onClose) {
    const ui = Coach.shell('Coach session', onClose), body = ui.body, foot = ui.foot;
    const st = { warm: [], q: null, first: '', fb: null, second: '', cmp: null };
    foot.innerHTML = '';
    /* 1. warm-up */
    Coach.thinking(body, 'Preparing your warm-up…'); ui.progress(5);
    let prompts;
    try { const r = await TS.AI.ask(TS.AI.warmupPrompt(), { modelTier: 'quick' }); prompts = (r.prompts || []).filter(x => typeof x === 'string').slice(0, 5); if (prompts.length < 3) throw { code: 'bad_json' }; }
    catch (e) { return Coach.error(body, e, () => Coach.session(onClose)); }
    for (let i = 0; i < prompts.length; i++) {
      ui.progress(10 + i * 8);
      const ans = await new Promise(res => {
        body.innerHTML = `<div class="q-label">Warm-up · ${i + 1} of ${prompts.length} · answer at once, in English</div><div class="q-text">${esc(prompts[i])}</div><div data-box></div><button class="linkbtn small" data-skip style="width:100%;margin-top:6px">Skip this one</button>`;
        Coach.answerBox(body.querySelector('[data-box]'), { seconds: 20, submitLabel: i < prompts.length - 1 ? 'Next' : 'Done', onSubmit: res });
        body.querySelector('[data-skip]').onclick = () => res('');
      });
      st.warm.push({ prompt: prompts[i], answer: ans });
    }
    Coach.thinking(body, 'Claude is polishing your quick answers…');
    try {
      const r = await TS.AI.ask(TS.AI.warmupFeedbackPrompt(st.warm), { modelTier: 'quick' });
      const items = Array.isArray(r.items) ? r.items : [];
      body.innerHTML = `<div class="q-label">Warm-up · a natural way to say it</div>${st.warm.map((w, i) => `<div class="card" style="margin-bottom:8px"><div class="small muted">${esc(w.prompt)}</div>${w.answer ? `<p class="small" style="margin-top:4px">You: ${esc(w.answer)}</p>` : ''}<p style="margin-top:4px;font-weight:700;color:var(--good-dark)">${esc((items[i] && items[i].natural) || '—')}</p></div>`).join('')}`;
    } catch (e) { body.innerHTML = `<div class="honest">${esc(TS.AI.errorText(e))} Moving on to the main question.</div>`; }
    await new Promise(res => { foot.innerHTML = '<button class="btn" data-next>Main question →</button>'; foot.querySelector('[data-next]').onclick = res; });
    foot.innerHTML = '';
    /* 2. main question */
    ui.progress(55); Coach.thinking(body, 'Choosing today\'s question…');
    try { const r = await TS.AI.ask(TS.AI.questionPrompt(TS.S.coach.asked, level()), { modelTier: 'quick' }); if (!r.question || typeof r.question !== 'string') throw { code: 'bad_json' }; st.q = r.question.trim(); }
    catch (e) { st.q = TS.pickQuestion('q').q; }
    const main = async () => {
      st.first = await new Promise(res => {
        body.innerHTML = `<div class="q-label">Main question · pause, then speak 60–90 s</div><div class="q-text">${esc(st.q)}</div><div class="small muted" style="margin:-8px 0 12px">Think: point → reason → example → point.</div><div data-box></div>`;
        Coach.answerBox(body.querySelector('[data-box]'), { seconds: 90, onSubmit: res });
      });
      ui.progress(70); const out = document.createElement('div'); body.innerHTML = `<div class="q-label">Feedback</div><div class="small muted" style="margin-bottom:8px">${esc(st.q)}</div>`; body.appendChild(out);
      st.fb = await Coach.runFeedback(out, { question: st.q, answer: st.first });
      if (!st.fb) { foot.innerHTML = '<button class="btn ghost" data-retry>Try again</button>'; foot.querySelector('[data-retry]').onclick = () => { foot.innerHTML = ''; main(); }; return; }
      foot.innerHTML = '<div class="row"><button class="btn ghost" data-finish>Finish</button><button class="btn" data-again>Say it again</button></div>';
      foot.querySelector('[data-finish]').onclick = finish; foot.querySelector('[data-again]').onclick = again;
    };
    /* 3. say it again */
    const again = async () => {
      foot.innerHTML = ''; ui.progress(82);
      st.second = await new Promise(res => {
        body.innerHTML = `<div class="q-label">Say it again — use the phrases you stole</div><div class="q-text">${esc(st.q)}</div><div class="card" style="margin-bottom:10px"><div class="small muted" style="font-weight:800">PHRASES TO USE</div>${st.fb.steal.map(x => `<span class="tag" style="margin:4px 4px 0 0;background:var(--brand-soft);color:var(--brand)">${esc(x.phrase)}</span>`).join('')}</div><div data-box></div>`;
        Coach.answerBox(body.querySelector('[data-box]'), { seconds: 90, submitLabel: 'Compare', onSubmit: res });
      });
      Coach.thinking(body, 'Comparing your two answers…');
      try { st.cmp = await TS.AI.ask(TS.AI.comparePrompt({ question: st.q, first: st.first, polished: st.fb.polished, second: st.second }), { modelTier: 'quick' });
        body.innerHTML = `<div class="q-label">Second attempt</div><div class="card"><div class="small muted" style="font-weight:800">WHAT IMPROVED</div><p style="margin-top:4px">${esc(st.cmp.improved || '')}</p><div class="small muted" style="font-weight:800;margin-top:10px">TRY NEXT TIME</div><p style="margin-top:4px">${esc(st.cmp.next || '')}</p></div>`; }
      catch (e) { Coach.error(body, e); }
      foot.innerHTML = '<button class="btn good" data-finish>Finish</button>'; foot.querySelector('[data-finish]').onclick = finish;
    };
    /* 4. save once, at the end */
    const finish = () => {
      const S = TS.S;
      Coach.saveFeedback(st.fb, st.q, st.first);
      if (st.second) S.coach.history[0].again = { answer: st.second, cmp: st.cmp };
      S.coach.asked.unshift(st.q); S.coach.asked = S.coach.asked.slice(0, 60);
      const d = TS.daily(); d.warm = d.lesson = d.speak = true;
      TS.addXP(5); TS.checkBadges(); TS.save(); ui.clean(); ui.progress(100); TS.confetti();
      body.innerHTML = `<div class="center" style="padding-top:30px">${TS.MASCOT()}<h1 style="margin-top:10px">Session complete</h1><p class="muted" style="margin-top:6px">Your 3 stolen phrases are in your review deck, and today's fix is in your error notebook.</p></div>`;
      foot.innerHTML = '<button class="btn good" data-done>Done</button>'; foot.querySelector('[data-done]').onclick = () => { TS.Runner.close(); onClose && onClose(); };
    };
    main();
  };
})();

/* ---------- advanced course ---------- */
(function () {
  'use strict';
  const { esc } = TS; const Coach = TS.Coach;
  let track = 'think';
  const stepDone = (id) => !!TS.S.coach.course[id];
  Coach.stepUnlocked = (s) => s.n === 1 || stepDone(TS.COURSE.find(x => x.track === s.track && x.n === s.n - 1).id);
  Coach.course = function (basicsHtml) {
    const tabs = [['think', '◆ Thinking', 'var(--think)'], ['artic', '❖ Articulation', 'var(--artic)'], ['basics', '● Basics', 'var(--faint)']];
    const head = `<h1>Course</h1><p class="muted small" style="margin:2px 0 14px">Small steps: learn one idea, practise it aloud, get feedback.</p>
      <div class="pill-tabs">${tabs.map(([k, n, c]) => `<button class="${k === track ? 'on' : ''}" style="${k === track ? 'background:' + c : ''}" data-ctrack="${k}">${n}</button>`).join('')}</div>`;
    if (track === 'basics') return head + '<p class="small muted" style="margin:12px 0">The foundation lessons — useful for a quick refresher.</p>' + basicsHtml().replace(/^<h1>Learn<\/h1>/, '');
    const steps = TS.COURSE.filter(s => s.track === track), done = steps.filter(s => stepDone(s.id)).length;
    return head + `<div class="card" style="margin:12px 0"><h2>${track === 'think' ? 'Thinking clearly' : 'Articulation'}</h2><p class="small muted" style="margin-top:4px">${track === 'think' ? 'Analyse arguments, weigh evidence, decide well — and say your reasoning aloud.' : 'Structure, concision, explanation and persuasion — spoken on the spot.'}</p>
      <div class="row" style="margin-top:10px"><div class="grow"><div class="bar thin"><i style="width:${Math.round(100 * done / 12)}%"></i></div></div><b class="small">${done}/12</b></div></div>
      ${steps.map(s => { const un = Coach.stepUnlocked(s), dn = stepDone(s.id); return `<div class="lesson-row ${un ? '' : 'locked'}" ${un ? `data-step="${s.id}"` : `data-steplocked="${s.id}"`}><div class="num" style="background:${un ? (track === 'think' ? 'var(--think)' : 'var(--artic)') : 'var(--faint)'}">${un ? s.n : '🔒'}</div><div class="grow"><b>${esc(s.title)}</b><div class="small muted">${esc(s.skill)}</div></div>${dn ? '<span class="done-mark">✓</span>' : ''}</div>`; }).join('')}`;
  };
  const oldWire = Coach.wire;
  Coach.wire = function (root, rerender) { oldWire(root, rerender); root.querySelectorAll('[data-ctrack]').forEach(b => b.onclick = () => { track = b.dataset.ctrack; rerender(); }); };

  Coach.openStep = async function (id, onClose) {
    const s = TS.COURSE.find(x => x.id === id); if (!s) return;
    if (!TS.AI.ready) return Coach.openStepOffline(s, onClose);
    const ui = Coach.shell((s.track === 'think' ? 'Thinking' : 'Articulation') + ' · Step ' + s.n, onClose), body = ui.body, foot = ui.foot;
    const total = 2 + s.practice.length; let k = 0;
    const nextBtn = (label) => new Promise(res => { foot.innerHTML = `<button class="btn" data-next>${esc(label)}</button>`; foot.querySelector('[data-next]').onclick = () => { foot.innerHTML = ''; res(); }; });
    ui.progress(5);
    body.innerHTML = `<div class="q-label">Step ${s.n} · the idea</div><div class="learn-card"><h2>${esc(s.title)}</h2><p style="font-size:17px;margin-top:8px">${esc(s.idea)}</p></div>`;
    await nextBtn('See an example'); ui.progress(100 * ++k / total);
    body.innerHTML = `<div class="q-label">Example</div><div class="learn-card"><div class="example">${esc(s.example)}</div><p class="small muted" style="margin-top:12px"><b>You'll practise:</b> ${esc(s.skill)}</p></div>`;
    await nextBtn('Practise it'); ui.progress(100 * ++k / total);
    const fixes = [];
    for (let i = 0; i < s.practice.length; i++) {
      const type = s.practice[i];
      Coach.thinking(body, 'Preparing practice ' + (i + 1) + ' of ' + s.practice.length + '…');
      let item;
      for (;;) {
        try { item = await TS.AI.ask(TS.AI.practicePrompt(s, type), { modelTier: 'quick' }); if (!item || typeof item.prompt !== 'string') throw { code: 'bad_json' }; break; }
        catch (e) { const again = await new Promise(res => { Coach.error(body, e, () => res(true)); foot.innerHTML = '<button class="btn ghost" data-skipit>Skip this practice</button>'; foot.querySelector('[data-skipit]').onclick = () => res(false); }); foot.innerHTML = ''; if (!again) { item = null; break; } Coach.thinking(body); }
      }
      if (!item) continue;
      const material = typeof item.material === 'string' ? item.material.trim() : '';
      const ans = await new Promise(res => {
        body.innerHTML = `<div class="q-label">Practice ${i + 1} of ${s.practice.length} · ${type === 'analyse' ? 'analyse aloud' : type === 'rewrite' ? 'say it better' : 'speak'}</div><div class="q-text">${esc(item.prompt)}</div>
          ${material ? `<div class="card" style="margin-bottom:12px"><div class="tiny faint" style="font-weight:800">Invented example — not a real case</div><p style="margin-top:4px">${esc(material)}</p></div>` : ''}<div data-box></div>`;
        Coach.answerBox(body.querySelector('[data-box]'), { seconds: type === 'speak' ? 60 : 45, onSubmit: res });
      });
      const out = document.createElement('div'); body.innerHTML = '<div class="q-label">Feedback</div>'; body.appendChild(out);
      const fb = await Coach.runFeedback(out, { question: item.prompt + (material ? '\nPASSAGE: ' + material : ''), answer: ans, focus: s.skill });
      if (fb) fixes.push(fb.fix);
      await new Promise(res => { foot.innerHTML = '<button class="btn" data-cont>Continue</button>'; foot.querySelector('[data-cont]').onclick = () => { foot.innerHTML = ''; res(); }; });
      ui.progress(100 * ++k / total);
    }
    /* save once at the end: step done + fixes to the notebook */
    const S = TS.S; S.coach.course[s.id] = TS.today();
    fixes.forEach(f => { if (!f || !f.said || !f.better) return; const e = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), wrong: f.said.slice(0, 200), right: f.better.slice(0, 200), cat: f.cat, note: (f.why || '').slice(0, 200), date: TS.today(), src: 'course' }; S.errors.unshift(e); TS.addCard('er:' + e.id, e.wrong, false); });
    TS.addXP(10); TS.checkBadges(); TS.save(); ui.clean(); TS.confetti();
    const nxt = TS.COURSE.find(x => x.track === s.track && x.n === s.n + 1);
    body.innerHTML = `<div class="center" style="padding-top:30px">${TS.MASCOT()}<h1 style="margin-top:10px">Step ${s.n} complete</h1><p class="muted" style="margin-top:6px">${esc(s.title)} ✓${nxt ? ' · Next: ' + esc(nxt.title) : ' · Track finished!'}</p></div>`;
    foot.innerHTML = '<button class="btn good" data-done>Done</button>'; foot.querySelector('[data-done]').onclick = () => { TS.Runner.close(); onClose && onClose(); };
  };
})();

/* ---------- role-play conversations ---------- */
(function () {
  'use strict';
  const { esc } = TS; const Coach = TS.Coach; const MAX = 6;
  Coach.roleplay = async function (id, onClose) {
    const rp = TS.ROLEPLAYS.find(r => r.id === id); if (!rp) return;
    const ui = Coach.shell('Role-play · ' + rp.title, onClose), body = ui.body, foot = ui.foot;
    const turns = [{ who: 'them', text: rp.opener }]; let ended = false;
    body.innerHTML = `<div class="card" style="margin-bottom:12px"><div class="small muted"><b>Setting:</b> ${esc(rp.setting)}</div><div class="small muted" style="margin-top:4px"><b>Your goal:</b> ${esc(rp.goal)}</div></div><div class="chat" data-chat></div><div data-box style="margin-top:12px"></div>`;
    const chat = body.querySelector('[data-chat]'), boxEl = body.querySelector('[data-box]');
    const bubble = (who, text) => { const b = document.createElement('div'); b.className = 'bubble ' + who; if (who === 'them') { b.innerHTML = `<div class="who">${esc(rp.title)}</div>`; const sp = document.createElement('span'); sp.textContent = text; b.appendChild(sp); if (TS.AI.canSpeak) { const h = document.createElement('button'); h.className = 'linkbtn small'; h.textContent = ' 🔊'; h.onclick = () => TS.AI.say(text); b.appendChild(h); } } else b.textContent = text; chat.appendChild(b); ui.o.scrollTop = ui.o.scrollHeight; };
    bubble('them', rp.opener);
    const mine = () => turns.filter(t => t.who === 'me').length;
    const ask = () => {
      foot.innerHTML = mine() ? '<button class="linkbtn small" data-end style="width:100%">End conversation & get my report</button>' : '';
      const e = foot.querySelector('[data-end]'); if (e) e.onclick = report;
      Coach.answerBox(boxEl, { seconds: 45, submitLabel: 'Send', placeholder: 'Your reply — tap Speak or type', onSubmit: async (text) => {
        turns.push({ who: 'me', text }); bubble('me', text); boxEl.innerHTML = '<div class="small muted center">…</div>'; foot.innerHTML = '';
        if (mine() >= MAX) return report();
        try { const r = await TS.AI.ask(TS.AI.rpTurnPrompt(rp, turns), { modelTier: 'quick' }); const reply = (r && typeof r.reply === 'string' && r.reply.trim()) || 'Go on — tell me more.'; turns.push({ who: 'them', text: reply }); bubble('them', reply); }
        catch (err) { Coach.error(boxEl, err); foot.innerHTML = '<button class="btn ghost" data-end>End & get report</button>'; foot.querySelector('[data-end]').onclick = report; return; }
        ask();
      } });
    };
    const report = async () => {
      if (ended) return; ended = true; foot.innerHTML = ''; boxEl.innerHTML = '';
      const out = document.createElement('div'); body.appendChild(out); Coach.thinking(out, 'Claude is reviewing your conversation…'); ui.o.scrollTop = ui.o.scrollHeight;
      let r;
      try { r = await TS.AI.ask(TS.AI.rpReportPrompt(rp, turns)); if (!r || !Array.isArray(r.best)) throw { code: 'bad_json' }; }
      catch (e) { ended = false; Coach.error(out, e, () => { out.remove(); report(); }); return; }
      const rw = Array.isArray(r.rewrites) ? r.rewrites.slice(0, 3) : [], iss = Array.isArray(r.issues) ? r.issues.slice(0, 3) : [];
      out.innerHTML = `<div class="card" style="margin-top:12px"><div class="small muted" style="font-weight:800">WHAT WENT WELL</div>${r.best.slice(0, 3).map(x => `<p style="margin-top:4px">✓ ${esc(x)}</p>`).join('')}</div>
        ${rw.length ? `<div class="card" style="margin-top:10px"><div class="small muted" style="font-weight:800">POLISHED REWRITES</div>${rw.map(x => `<p class="small" style="margin-top:8px;color:var(--muted)">You: ${esc(x.said)}</p><p style="font-weight:700;color:var(--good-dark)">${esc(x.better)}</p>`).join('')}</div>` : ''}
        ${iss.length ? `<div class="card" style="margin-top:10px"><div class="small muted" style="font-weight:800">TO PRACTISE (added to your notebook)</div>${iss.map(x => `<p style="margin-top:8px"><span style="color:var(--bad)">✗ ${esc(x.said)}</span> → <b style="color:var(--good-dark)">${esc(x.better)}</b></p><p class="small muted">${esc(x.why || '')}</p>`).join('')}</div>` : ''}`;
      const S = TS.S;
      iss.forEach(x => { if (!x || !x.said || !x.better) return; const e = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), wrong: String(x.said).slice(0, 200), right: String(x.better).slice(0, 200), cat: TS.AI.CATS.includes(x.cat) ? x.cat : 'Other', note: String(x.why || '').slice(0, 200), date: TS.today(), src: 'roleplay' }; S.errors.unshift(e); TS.addCard('er:' + e.id, e.wrong, false); });
      S.coach.roleplays[rp.id] = { date: TS.today(), turns: mine() };
      TS.addXP(15); TS.checkBadges(); TS.save(); ui.clean();
      foot.innerHTML = '<button class="btn good" data-done>Done</button>'; foot.querySelector('[data-done]').onclick = () => { TS.Runner.close(); onClose && onClose(); };
      ui.o.scrollTop = ui.o.scrollHeight;
    };
    ask();
  };
})();

/* ---------- advanced course without AI: fixed practice, model answers, self-check ---------- */
(function () {
  'use strict';
  const { esc } = TS; const Coach = TS.Coach;
  Coach.openStepOffline = async function (s, onClose) {
    const items = (TS.COURSE_OFFLINE || {})[s.id] || [];
    const ui = Coach.shell((s.track === 'think' ? 'Thinking' : 'Articulation') + ' · Step ' + s.n, onClose), body = ui.body, foot = ui.foot;
    const total = 2 + items.length; let k = 0;
    const nextBtn = (label) => new Promise(res => { foot.innerHTML = `<button class="btn" data-next>${esc(label)}</button>`; foot.querySelector('[data-next]').onclick = () => { foot.innerHTML = ''; res(); }; });
    ui.progress(5);
    body.innerHTML = `<div class="q-label">Step ${s.n} · the idea</div><div class="learn-card"><h2>${esc(s.title)}</h2><p style="font-size:17px;margin-top:8px">${esc(s.idea)}</p></div>`;
    await nextBtn('See an example'); ui.progress(100 * ++k / total);
    body.innerHTML = `<div class="q-label">Example</div><div class="learn-card"><div class="example">${esc(s.example)}</div><p class="small muted" style="margin-top:12px"><b>You'll practise:</b> ${esc(s.skill)}</p></div>`;
    await nextBtn('Practise it'); ui.progress(100 * ++k / total);
    for (let i = 0; i < items.length; i++) {
      const it = items[i], label = it.type === 'analyse' ? 'analyse aloud' : it.type === 'rewrite' ? 'say it better' : 'speak';
      const head = `<div class="q-label">Practice ${i + 1} of ${items.length} · ${label}</div><div class="q-text">${esc(it.prompt)}</div>
        ${it.material ? `<div class="card" style="margin-bottom:12px"><div class="tiny faint" style="font-weight:800">Invented example — not a real case</div><p style="margin-top:4px">${esc(it.material)}</p></div>` : ''}`;
      /* answer: type it, record it, or say it aloud */
      const answer = await new Promise(res => {
        const typed = () => {
          body.innerHTML = head + `<div class="card"><textarea class="input" rows="4" placeholder="Think first, then say it aloud — and type the key words here if you like"></textarea>
            <div class="row" style="margin-top:10px">${TS.Speak.Rec.supported() ? '<button class="btn sm ghost" data-rec>🎙 Record instead</button>' : ''}<span class="grow"></span></div></div>
            <p class="small faint" style="margin-top:8px">Answer aloud first. Writing a few words helps you compare afterwards.</p>`;
          foot.innerHTML = '<button class="btn" data-show>Show model answer</button><button class="linkbtn small" data-aloud style="width:100%;margin-top:6px">I said it aloud — show the model</button>';
          foot.querySelector('[data-show]').onclick = () => res({ text: body.querySelector('textarea').value.trim() });
          foot.querySelector('[data-aloud]').onclick = () => res({ text: '' });
          const r = body.querySelector('[data-rec]'); if (r) r.onclick = recorded;
        };
        const recorded = () => {
          TS.Speak.inline(body, foot, { mode: 'lesson', label: 'Practice ' + (i + 1) + ' · ' + label, title: it.prompt, text: it.type === 'rewrite' ? '' : '', prompt: it.material ? 'Passage: ' + it.material : '', seconds: it.type === 'speak' ? 60 : 40, tips: [], ref: s.id,
            onSaved: () => res({ text: '', recorded: true }), onSkip: () => typed() });
        };
        typed();
      });
      /* compare */
      body.innerHTML = head.replace(/<div class="q-text">/, '<div class="q-text" style="font-size:16px">') +
        (answer.text ? `<div class="card"><div class="small muted" style="font-weight:800">YOUR ANSWER</div><p style="margin-top:4px">${esc(answer.text)}</p></div>` : answer.recorded ? '<p class="small muted">Your recording is saved in Speak → My recordings.</p>' : '') +
        `<div class="field-label">Model answer</div><div class="model">${esc(it.model)}</div>
        <div class="field-label">Tick what your answer did</div>${it.checks.map((c, j) => `<label class="check-item"><input type="checkbox" data-c="${j}"> <span>${esc(c)}</span></label>`).join('')}
        <p class="small faint" style="margin-top:8px">Now say the model answer aloud once, in your own voice — it helps the phrasing stick.</p>`;
      ui.o.scrollTop = 0;
      await new Promise(res => { foot.innerHTML = '<button class="btn good" data-cont>Continue</button>'; foot.querySelector('[data-cont]').onclick = () => {
        if (answer.text) { TS.S.writings.unshift({ lid: s.id, q: it.prompt, prompt: it.material || it.prompt, text: answer.text, self: body.querySelectorAll('[data-c]:checked').length + '/' + it.checks.length, date: TS.today() }); if (TS.S.writings.length > 80) TS.S.writings.pop(); }
        foot.innerHTML = ''; res(); }; });
      ui.progress(100 * ++k / total);
    }
    TS.S.coach.course[s.id] = TS.today(); TS.addXP(10); TS.checkBadges(); TS.save(); ui.clean(); TS.confetti();
    const nxt = TS.COURSE.find(x => x.track === s.track && x.n === s.n + 1);
    body.innerHTML = `<div class="center" style="padding-top:30px">${TS.MASCOT()}<h1 style="margin-top:10px">Step ${s.n} complete</h1><p class="muted" style="margin-top:6px">${esc(s.title)} ✓${nxt ? ' · Next: ' + esc(nxt.title) : ' · Track finished!'}</p></div>`;
    foot.innerHTML = '<button class="btn good" data-done>Done</button>'; foot.querySelector('[data-done]').onclick = () => { TS.Runner.close(); onClose && onClose(); };
  };
})();
