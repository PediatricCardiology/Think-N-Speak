/* THINK & SPEAK — screens: onboarding, home (path), learn, speak, practice, profile; boot */
(function () {
  'use strict';
  const { esc, fmtTime, fmtMin } = TS;
  let tab = 'home', learnPillar = 'think';
  const app = () => document.getElementById('app');

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>',
    learn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2V17l7 4 7-4v-3.8L12 17z"/></svg>',
    speak: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>',
    practice: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.6 7.4 16.6 3.4l-1.4 1.4 1.3 1.3-6.4 6.4-1.3-1.3-1.4 1.4 1.3 1.3L3 19.6 4.4 21l5.7-5.7 1.3 1.3 1.4-1.4-1.3-1.3 6.4-6.4 1.3 1.3z"/></svg>',
    profile: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-9 2-9 6v2h18v-2c0-4-5-6-9-6z"/></svg>'
  };

  function topbar() {
    const s = TS.streakNow(), done = TS.doneToday();
    return `<div class="topbar"><div class="row" style="gap:8px">${TS.MASCOT('sm')}<b style="font-size:17px;letter-spacing:-.01em">Think&nbsp;&amp;&nbsp;Speak</b></div>
      <div class="chips"><span class="chip ${done ? 'flame' : 'off'}" title="Streak">🔥 ${s}</span><span class="chip xp" title="XP today">⚡ ${TS.S.xpDay[TS.today()] || 0}</span></div></div>`;
  }
  function nav() {
    const tabs = [['home', TS.AI.ready ? 'Coach' : 'Home'], ['learn', 'Course'], ['speak', 'Speak'], ['practice', 'Practice'], ['profile', 'Profile']];
    return `<nav class="nav">${tabs.map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-tab="${k}" aria-label="${n}">${ICONS[k]}<span>${n}</span></button>`).join('')}</nav>`;
  }
  function render() {
    if (!TS.S.onboarded) return onboarding();
    const V = { home: () => TS.AI.ready ? TS.Coach.home() : (TS.SpeakIt ? TS.SpeakIt.home() : home()), learn: () => TS.Coach.course ? TS.Coach.course(learn) : learn(), speak, practice, profile }[tab];
    app().innerHTML = `<div class="screen">${topbar()}${V()}</div>${nav()}`;
    app().querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; window.scrollTo(0, 0); render(); });
    wire(app());
  }
  /* generic action wiring */
  function wire(root) {
    root.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => openLesson(b.dataset.lesson));
    root.querySelectorAll('[data-locked]').forEach(b => b.onclick = () => TS.toast(b.dataset.locked));
    root.querySelectorAll('[data-check]').forEach(b => b.onclick = () => TS.Runner.practice('checkpoint', { section: +b.dataset.check, onDone: render }));
    root.querySelectorAll('[data-studio]').forEach(b => b.onclick = () => TS.Speak.studio(b.dataset.studio, { onClose: render }));
    root.querySelectorAll('[data-scen]').forEach(b => b.onclick = () => TS.Runner.scenario(b.dataset.scen, render));
    root.querySelectorAll('[data-prac]').forEach(b => b.onclick = () => TS.Runner.practice(b.dataset.prac, { pillar: b.dataset.pillar, onDone: render }));
    root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { tab = b.dataset.go; window.scrollTo(0, 0); render(); });
    root.querySelectorAll('[data-act]').forEach(b => b.onclick = () => ACTIONS[b.dataset.act] && ACTIONS[b.dataset.act](b));
    root.querySelectorAll('[data-tab-go]').forEach(b => b.onclick = () => { tab = b.dataset.tabGo; window.scrollTo(0, 0); render(); });
    if (TS.Coach.wire) TS.Coach.wire(root, render);
    if (TS.SpeakIt) TS.SpeakIt.wire(root, render);
  }
  function openLesson(id) {
    const l = TS.lessonById(id); if (!l) return;
    TS.Runner.open(Object.assign({ kind: 'lesson' }, l), () => { render(); });
  }

  /* ================= HOME ================= */
  function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; }
  function home() {
    const S = TS.S, d = TS.daily(), goalSec = S.profile.goalMin * 60, todaySec = S.secDay[TS.today()] || 0;
    const pct = Math.min(100, Math.round(100 * todaySec / goalSec));
    const rec = TS.recommended();
    const steps = [['warm', 'Mental warm-up', '2 min · logic & language'], ['lesson', rec ? rec.lesson.title : 'Lesson', 'Learn & apply one idea'], ['speak', 'Speak: daily topic', TS.dailyTopic()]];
    const nextStep = steps.find(s => !d[s[0]]);
    const allDone = !nextStep;
    const name = S.profile.name ? ', ' + esc(S.profile.name) : '';
    return `<div class="stack">
      ${TS.AI.checked && !TS.AI.ready && window.claude ? '<div class="honest"><b>✨ AI Coach</b> — daily feedback on your thinking and polished English. To use it, open this page in Chrome while signed in to Claude.</div>' : ''}
      <div class="row between"><div><h1>${greeting()}${name}</h1><p class="muted small">${TS.doneToday() ? 'You practised today — streak safe 🔥' : TS.streakNow() ? 'Practise today to keep your ' + TS.streakNow() + '-day streak' : 'Start a streak today'}</p></div></div>
      <div class="card hero"><div class="row between"><div><div class="small" style="opacity:.85;font-weight:800">TODAY'S SESSION</div><h2 style="margin-top:2px">${allDone ? 'All done for today! 🎉' : 'Think → Organise → Speak'}</h2></div>
        <div class="ring" style="--p:${pct}"><span>${Math.round(todaySec / 60)}/${S.profile.goalMin}</span></div></div>
        <div style="margin-top:8px">${steps.map((s, i) => `<div class="session-step ${d[s[0]] ? 'done' : ''}"><div class="st">${d[s[0]] ? '✓' : i + 1}</div><div class="grow"><div style="font-weight:800">${esc(s[1])}</div><div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s[2])}</div></div></div>`).join('')}</div>
        <button class="btn white" style="margin-top:12px" data-act="session">${allDone ? 'Keep going — next lesson' : d.warm || d.lesson || d.speak ? 'Continue' : 'Start'}</button>
        <p class="tiny" style="opacity:.8;margin-top:8px;text-align:center">Daily goal: ${S.profile.goalMin} min of active practice · ${pct}% done</p></div>
      ${rec ? `<div class="card tap" data-lesson="${rec.lesson.id}"><div class="row"><div class="icon-dot" style="background:${TS.PILLARS[rec.lesson.pillar].color}">${TS.PILLARS[rec.lesson.pillar].icon}</div><div class="grow"><div class="tiny faint" style="font-weight:800">RECOMMENDED · ${esc(rec.reason).toUpperCase()}</div><div style="font-weight:800">${esc(rec.lesson.title)}</div><div class="small muted">${esc(rec.lesson.objective)}</div></div></div></div>` : ''}
      <div class="card tap" data-studio="oneminute"><div class="row"><div class="icon-dot" style="background:var(--speak)">⏱️</div><div class="grow"><div class="tiny faint" style="font-weight:800">DAILY CHALLENGE</div><div style="font-weight:800">One-Minute Challenge</div><div class="small muted">Speak for a full minute on a random topic.</div></div></div></div>
      ${TS.COURSE ? `<div class="card tap" data-tab-go="learn"><div class="row"><div class="icon-dot" style="background:var(--think)">◆</div><div class="grow"><div class="tiny faint" style="font-weight:800">ADVANCED COURSE</div><div style="font-weight:800">Thinking & Articulation · ${Object.keys(TS.S.coach.course).length}/24 steps</div><div class="small muted">Analyse arguments, structure answers, persuade — one small step at a time.</div></div></div></div>` : ''}
      <div class="card tap" data-act="phrases"><div class="row"><div class="icon-dot" style="background:var(--artic)">💬</div><div class="grow"><div class="tiny faint" style="font-weight:800">GET YOUR TONGUE ROLLING</div><div style="font-weight:800">Phrasebook & 1-minute warm-up</div><div class="small muted">Ready-made openers, smart fillers and closers for everyday situations.</div></div></div></div>
      ${weeklyCard()}
      <div class="section-title">Your learning path</div>${path()}</div>`;
  }
  function weeklyCard() {
    const w = TS.week();
    return `<div class="card"><div class="row between"><h3>Weekly challenges</h3><span class="tiny faint">+20 XP each</span></div>
      ${TS.WEEKLY.map(c => { const v = w[c.id] || 0, p = Math.min(100, Math.round(100 * v / c.goal)); return `<div style="margin-top:12px"><div class="row between small"><b>${w.claimed[c.id] ? '✅ ' : ''}${esc(c.title)}</b><span class="muted kbd">${c.fmt(v)}</span></div><div class="bar thin" style="margin-top:5px"><i style="width:${p}%"></i></div><div class="tiny faint" style="margin-top:3px">${esc(c.hint)}</div></div>`; }).join('')}</div>`;
  }
  function path() {
    const offsets = [0, 46, 70, 46, 0, -46, -70, -46];
    const cur = TS.nextLesson(); let html = '<div class="path">', k = 0;
    TS.SECTIONS.forEach(sec => {
      const unlocked = sec.id <= TS.unlockedSection();
      html += `<div class="path-section"><div class="banner" style="${unlocked ? '' : 'background:var(--faint);box-shadow:0 4px 0 var(--line)'}"><span class="tiny" style="opacity:.85;font-weight:800">SECTION ${sec.id} · ${sec.level}</span><b>${esc(sec.title)}</b><span class="tiny" style="opacity:.85">${esc(sec.blurb)}</span></div></div>`;
      TS.sectionLessons(sec.id).forEach(l => {
        const P = TS.PILLARS[l.pillar], done = TS.isDone(l.id), un = TS.isUnlocked(l), isCur = cur && cur.id === l.id;
        const off = offsets[k++ % offsets.length];
        html += `<div class="node-wrap ${isCur ? 'cur' : ''}" style="transform:translateX(${off}px)"><button class="node ${un ? '' : 'locked'} ${isCur ? 'current' : ''}" style="background:${P.color};box-shadow:0 5px 0 rgba(0,0,0,.18)" ${un ? `data-lesson="${l.id}"` : `data-locked="Finish the previous lesson to unlock this one."`} aria-label="${esc(l.title)}">${isCur ? '<span class="start-flag">START</span>' : ''}${done ? '✓' : un ? P.icon : '🔒'}</button><div class="node-label">${esc(l.title)}</div></div>`;
      });
      const cu = TS.checkpointUnlocked(sec.id), cd = TS.S.checkpoints[sec.id];
      html += `<div class="node-wrap"><button class="node check ${cu ? '' : 'locked'}" style="background:#F2A516;box-shadow:0 5px 0 #C27F00" ${cu ? `data-check="${sec.id}"` : `data-locked="Finish all lessons in this section to unlock the checkpoint."`} aria-label="Checkpoint ${sec.id}">${cd ? '🏆' : cu ? '🏁' : '🔒'}</button><div class="node-label">Checkpoint ${sec.id}${cd ? ' · passed' : ''}</div></div>`;
    });
    return html + '</div>';
  }

  /* Today's session: warm-up → lesson → daily topic speaking → summary */
  function runSession() {
    const d = TS.daily();
    if (!d.warm) return TS.Runner.practice('warm', { onDone: () => { render(); setTimeout(runSession, 250); } });
    if (!d.lesson) { const r = TS.recommended(); if (r) return TS.Runner.open(Object.assign({ kind: 'lesson' }, r.lesson), () => { render(); setTimeout(runSession, 250); }); d.lesson = true; }
    if (!d.speak) return TS.Speak.studio('topic', { daily: true, onClose: () => { render(); if (TS.daily().speak) setTimeout(sessionSummary, 200); } });
    const r = TS.recommended(); if (r) openLesson(r.lesson.id); else TS.toast('You have finished every lesson! Keep practising in Speak and Practice.');
  }
  function sessionSummary() {
    const S = TS.S, ui = TS.Runner.overlay();
    TS.confetti();
    ui.top.innerHTML = '';
    ui.body.innerHTML = `<div class="center" style="padding-top:30px">${TS.MASCOT()}<h1 style="margin-top:10px">Session complete!</h1>
      <p class="muted" style="margin-top:6px">You warmed up, learned something new, and spoke about it. That's the whole loop: think → organise → speak.</p>
      <div class="grid2" style="margin-top:18px"><div class="metric"><b>${S.xpDay[TS.today()] || 0}</b><span>XP TODAY</span></div><div class="metric"><b>${TS.streakNow()} 🔥</b><span>DAY STREAK</span></div>
      <div class="metric"><b>${Math.round((S.secDay[TS.today()] || 0) / 60)} min</b><span>PRACTICE TODAY</span></div><div class="metric"><b>${fmtTime(S.speakDay[TS.today()] || 0)}</b><span>SPEAKING TODAY</span></div></div>
      <p class="small faint" style="margin-top:14px">Tomorrow: try using one phrase from today's lesson in a real conversation.</p></div>`;
    ui.foot.innerHTML = '<button class="btn good" data-d>Done</button>';
    ui.foot.querySelector('[data-d]').onclick = () => { TS.Runner.close(); render(); };
  }

  /* ================= LEARN ================= */
  function learn() {
    const P = TS.PILLARS;
    const ls = TS.LESSONS.filter(l => l.pillar === learnPillar);
    const done = ls.filter(l => TS.isDone(l.id)).length, acc = TS.pillarAcc(learnPillar);
    return `<h1>Learn</h1><p class="muted small" style="margin:2px 0 14px">Five pillars, one goal: think clearly and say it well.</p>
      <div class="pill-tabs">${Object.keys(P).map(k => `<button class="${k === learnPillar ? 'on' : ''}" style="${k === learnPillar ? 'background:' + P[k].color : ''}" data-act="pillar" data-p="${k}">${P[k].icon} ${P[k].short}</button>`).join('')}</div>
      <div class="card" style="margin:12px 0 14px;border-left:6px solid ${P[learnPillar].color}"><h2>${P[learnPillar].name}</h2>
        <p class="small muted" style="margin-top:4px">${PILLAR_BLURB[learnPillar]}</p>
        <div class="row" style="margin-top:12px"><div class="grow"><div class="bar thin"><i style="width:${Math.round(100 * done / ls.length)}%;background:${P[learnPillar].color}"></i></div></div><span class="small"><b>${done}/${ls.length}</b> lessons</span></div>
        <p class="tiny faint" style="margin-top:6px">Accuracy in this pillar: ${acc == null ? 'not enough answers yet' : acc + '%'}</p></div>
      ${ls.map((l, i) => { const un = TS.isUnlocked(l), dn = TS.isDone(l.id), best = TS.S.lessons[l.id] && TS.S.lessons[l.id].best;
        return `<div class="lesson-row ${un ? '' : 'locked'}" ${un ? `data-lesson="${l.id}"` : `data-locked="Reach this lesson on your learning path to unlock it."`}><div class="num" style="background:${un ? P[l.pillar].color : 'var(--faint)'}">${un ? i + 1 : '🔒'}</div>
          <div class="grow"><div style="font-weight:800">${esc(l.title)}</div><div class="small muted">${esc(l.objective)}</div><div style="margin-top:4px"><span class="tag lvl">${l.level}</span> <span class="tag">Section ${l.section}</span>${best != null ? ` <span class="tag">Best ${best}%</span>` : ''}</div></div>${dn ? '<span class="done-mark">✓</span>' : ''}</div>`; }).join('')}`;
  }
  const PILLAR_BLURB = {
    think: 'Logic, assumptions, cause and effect, problem-solving and thinking traps.',
    artic: 'Turn thoughts into structured answers: PREP, What–Why–How, stories and simple explanations.',
    speak: 'Practical spoken English: introductions, questions, tenses, meetings, interviews and fewer fillers.',
    words: 'Useful words taught with meaning, examples, real use, practice and a speaking challenge.',
    social: 'Real conversations: small talk, disagreeing, requests, criticism, negotiation and tough questions.'
  };

  /* ================= SPEAK ================= */
  function speak() {
    const M = TS.Speak.MODES, S = TS.S;
    const order = ['topic', 'ladder', 'oneminute', 'read', 'shadow', 'explain', 'random', 'stories'];
    const totalSpeak = Object.values(S.speakDay).reduce((a, b) => a + b, 0);
    return `<h1>Speak</h1><p class="muted small" style="margin:2px 0 14px">Your speaking studio. Everything you record stays on this phone.</p>
      <div class="grid2"><div class="tile"><div class="big">${S.recs.length}</div><div class="small muted">recordings</div></div><div class="tile"><div class="big">${fmtTime(totalSpeak)}</div><div class="small muted">total speaking time</div></div></div>
      <div class="card tap" data-act="phrases" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:var(--artic)">💬</div><div class="grow"><b>Phrasebook</b><div class="small muted">Openers, smart fillers, rescue phrases and closers · tongue warm-up</div></div><span class="faint">›</span></div></div>
      <div class="card tap" data-act="recs" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:var(--brand)">🎧</div><div class="grow"><b>My recordings</b><div class="small muted">Play back and compare first vs latest</div></div><span class="faint">›</span></div></div>
      <div class="section-title">Practice modes</div>
      ${order.map(k => `<div class="lesson-row" data-studio="${k}"><div class="num" style="background:${M[k].color}">${M[k].icon}</div><div class="grow"><b>${M[k].name}</b><div class="small muted">${k === 'topic' ? esc(TS.dailyTopic()) : M[k].desc}</div></div><span class="tiny faint">${S.studio[k] || 0}×</span></div>`).join('')}
      <div class="section-title">Conversation simulations</div>
      ${Object.keys(TS.SCENARIOS).map(k => { const sc = TS.SCENARIOS[k], best = S.scenarios[k] && S.scenarios[k].best;
        return `<div class="lesson-row" data-scen="${k}"><div class="num" style="background:${TS.PILLARS[sc.pillar].color}">💬</div><div class="grow"><b>${esc(sc.title)}</b><div class="small muted">${esc(sc.intro)}</div></div>${best != null ? `<span class="tag">${best}%</span>` : ''}</div>`; }).join('')}
      <div class="honest" style="margin-top:14px"><b>About speech feedback:</b> the app measures speaking time and pauses from sound levels on your phone. ${TS.Speak.STT.status === 'available' && S.profile.stt ? 'On-device transcription is on, so it also counts words and possible fillers.' : 'It does not transcribe your words unless on-device recognition is available and switched on in Profile → Settings.'} It never sends your voice anywhere and never invents scores.</div>`;
  }

  /* ================= PRACTICE ================= */
  function practice() {
    const S = TS.S, due = TS.dueWords().length, deck = Object.keys(S.srs).length, wordKeys = Object.keys(S.srs).filter(TS.isWordKey), words = wordKeys.length, w = TS.weakestPillar(4);
    const patAdded = TS.PATTERNS.filter(p => S.srs['pt:' + p.id]).length;
    const doneCount = TS.LESSONS.filter(l => TS.isDone(l.id)).length;
    const weakK = w ? w.k : (TS.LESSONS.find(l => TS.isDone(l.id)) || {}).pillar;
    return `<h1>Practice</h1><p class="muted small" style="margin:2px 0 14px">Revision that adapts to you.</p>
      <div class="card tap" data-prac="words"><div class="row"><div class="icon-dot" style="background:var(--words)">✦</div><div class="grow"><b>Review deck</b><div class="small muted">${due ? due + ' card' + (due > 1 ? 's' : '') + ' due today · words, phrases, patterns, your mistakes' : deck ? deck + ' cards · nothing due — come back tomorrow' : 'Cards come from Word Power lessons, the phrasebook ☆, patterns and your notebook'}</div></div>${due ? `<span class="tag" style="background:var(--words);color:#fff">${due}</span>` : ''}</div></div>
      <div class="card tap" data-prac="patterns" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:var(--think)">🧱</div><div class="grow"><b>Sentence patterns & common fixes</b><div class="small muted">${patAdded < TS.PATTERNS.length ? 'Learn 5 new (' + patAdded + '/' + TS.PATTERNS.length + ' added) — e.g. "I have a doubt" → "I have a question"' : 'All ' + TS.PATTERNS.length + ' are in your review deck'}</div></div></div></div>
      <div class="card tap" data-act="notebook" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:var(--speak)">📓</div><div class="grow"><b>My error notebook</b><div class="small muted">${S.errors.length ? S.errors.length + ' mistake' + (S.errors.length > 1 ? 's' : '') + ' saved — they come back in your review deck' : 'Write down mistakes you notice, and the app turns them into revision'}</div></div></div></div>
      <div class="card tap" data-prac="situations" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:var(--artic)">💬</div><div class="grow"><b>Which phrase fits?</b><div class="small muted">Pick the right opener, filler or closer for a situation</div></div></div></div>
      <div class="card tap" data-prac="mistakes" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:var(--bad)">↺</div><div class="grow"><b>Fix my mistakes</b><div class="small muted">${S.mistakes.length ? S.mistakes.length + ' question' + (S.mistakes.length > 1 ? 's' : '') + ' you missed before' : 'No mistakes waiting'}</div></div></div></div>
      ${weakK ? `<div class="card tap" data-prac="weak" data-pillar="${weakK}" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:${TS.PILLARS[weakK].color}">🎯</div><div class="grow"><b>Weak-area workout: ${TS.PILLARS[weakK].name}</b><div class="small muted">${w ? 'Your lowest accuracy so far (' + Math.round(w.a * 100) + '%)' : 'Based on lessons you have finished'}</div></div></div></div>` : ''}
      <div class="card tap" data-prac="quiz" style="margin-top:10px"><div class="row"><div class="icon-dot" style="background:var(--brand)">⚡</div><div class="grow"><b>Quick quiz</b><div class="small muted">8 mixed questions from ${doneCount} finished lesson${doneCount === 1 ? '' : 's'}</div></div></div></div>
      <div class="section-title">Skills by pillar</div>
      <div class="card">${Object.keys(TS.PILLARS).map(k => { const a = TS.pillarAcc(k), P = TS.PILLARS[k], p = S.pillar[k];
        return `<div style="margin-bottom:12px"><div class="row between small"><b>${P.icon} ${P.name}</b><span class="muted">${a == null ? '—' : a + '% · ' + p.t + ' answers'}</span></div><div class="bar thin" style="margin-top:5px"><i style="width:${a || 0}%;background:${P.color}"></i></div></div>`; }).join('')}
        <p class="tiny faint">Accuracy on first attempts. Speaking and writing are self-assessed, so they're shown in Profile instead.</p></div>
      <div class="section-title">Word bank (${words})</div>
      ${words ? wordKeys.map(k => { const W = TS.WORDS[k] || {}, c = S.srs[k]; return `<details class="card" style="margin-bottom:8px"><summary style="font-weight:800;cursor:pointer">${esc(c.shown)} <span class="tag" style="margin-left:6px">box ${c.box}/6</span> <span class="tiny faint">next: ${c.due}</span></summary>
        <p style="margin-top:8px"><b>Meaning:</b> ${esc(W.meaning)}</p><p class="small"><b>Simply:</b> ${esc(W.simple)}</p><div class="example" style="margin-top:6px">${esc(W.ex)}</div><p class="small muted" style="margin-top:6px">${esc(W.usage)}</p>
        <p class="small" style="margin-top:6px"><b>🎙 Speaking challenge:</b> ${esc(W.speak)}</p></details>`; }).join('') : '<p class="small muted">Complete a Word Power lesson to start your word bank.</p>'}
      <div class="section-title">Writing journal (${S.writings.length})</div>
      ${S.writings.length ? S.writings.slice(0, 12).map(w => `<details class="card" style="margin-bottom:8px"><summary style="font-weight:750;cursor:pointer">${esc(w.q)} <span class="tiny faint">· ${w.date} · self-check ${w.self}</span></summary><p class="pre small" style="margin-top:8px">${esc(w.text)}</p></details>`).join('') : '<p class="small muted">Your written answers from lessons appear here so you can see how your writing changes.</p>'}`;
  }

  /* ================= PROFILE ================= */
  function profile() {
    const S = TS.S, lv = TS.levelInfo();
    const lessonsDone = TS.LESSONS.filter(l => TS.isDone(l.id)).length;
    const totalSpeak = Object.values(S.speakDay).reduce((a, b) => a + b, 0);
    const days = []; for (let i = 6; i >= 0; i--) days.push(TS.addDays(TS.today(), -i));
    const maxXP = Math.max(20, ...days.map(d => S.xpDay[d] || 0));
    const chart = `<svg class="svgchart" viewBox="0 0 280 120" width="100%" role="img" aria-label="XP over the last 7 days">${days.map((d, i) => { const v = S.xpDay[d] || 0, h = Math.round(80 * v / maxXP), x = 12 + i * 38;
      return `<rect x="${x}" y="${95 - h}" width="26" height="${Math.max(2, h)}" rx="6" fill="${d === TS.today() ? 'var(--brand)' : 'var(--artic)'}" opacity="${v ? 1 : .25}"/><text x="${x + 13}" y="110" text-anchor="middle">${'SMTWTFS'[new Date(d + 'T12:00').getDay()]}</text>${v ? `<text x="${x + 13}" y="${90 - h}" text-anchor="middle">${v}</text>` : ''}`; }).join('')}</svg>`;
    const heat = []; const start = TS.addDays(TS.today(), -27);
    for (let i = 0; i < 28; i++) { const d = TS.addDays(start, i), s = S.secDay[d] || 0, act = S.streak.days.includes(d); heat.push(`<i class="${s >= 900 ? 'l3' : s >= 300 ? 'l2' : act || s > 0 ? 'l1' : ''}" title="${d}"></i>`); }
    const selfAvg = (() => { const r = S.recs.filter(x => TS.Speak.selfAvg(x) != null); if (!r.length) return null; const recent = r.slice(0, 5), old = r.slice(-5); const f = a => (a.reduce((s, x) => s + TS.Speak.selfAvg(x), 0) / a.length).toFixed(1); return { recent: f(recent), first: f(old), n: r.length }; })();
    const month = (() => { let a = 0, b = 0; for (let i = 0; i < 30; i++) { a += S.secDay[TS.addDays(TS.today(), -i)] || 0; b += S.secDay[TS.addDays(TS.today(), -30 - i)] || 0; } return { a, b }; })();
    return `<div class="center"><div style="width:84px;height:84px;margin:0 auto;border-radius:50%;background:var(--brand-soft);display:grid;place-items:center;font-size:34px;font-weight:900;color:var(--brand)">${esc((S.profile.name || '🙂').slice(0, 1).toUpperCase())}</div>
      <h1 style="margin-top:8px">${esc(S.profile.name || 'Learner')}</h1><p class="muted small">${lv.name} · starting level ${esc(S.profile.cefr)} · ${S.xp} XP</p>
      <div class="bar thin" style="margin:10px auto 0;max-width:260px"><i style="width:${lv.pct}%;background:var(--brand)"></i></div><p class="tiny faint" style="margin-top:4px">${lv.next ? lv.toNext + ' XP to ' + lv.next : 'Top level reached'}</p></div>
      <div class="grid2" style="margin-top:16px">
        <div class="tile"><div class="big">🔥 ${TS.streakNow()}</div><div class="small muted">day streak · best ${S.streak.best}</div></div>
        <div class="tile"><div class="big">❄️ ${S.streak.freezes}</div><div class="small muted">streak freezes (earn 1 per 7 days)</div></div>
        <div class="tile"><div class="big">${lessonsDone}/${TS.LESSONS.length}</div><div class="small muted">lessons completed</div></div>
        <div class="tile"><div class="big">${Object.keys(S.srs).filter(TS.isWordKey).length}</div><div class="small muted">words learned · ${Object.keys(S.srs).length} review cards</div></div>
        <div class="tile"><div class="big">${fmtMin(S.timeTotal)}</div><div class="small muted">active practice time</div></div>
        <div class="tile"><div class="big">${fmtTime(totalSpeak)}</div><div class="small muted">speaking time · ${S.recs.length} recordings</div></div></div>
      <div class="section-title">XP — last 7 days</div><div class="card">${chart}</div>
      <div class="section-title">Activity — last 4 weeks</div><div class="card"><div class="heat">${heat.join('')}</div><p class="tiny faint" style="margin-top:8px">Darker = more practice. Last 30 days: ${fmtMin(month.a)} · previous 30 days: ${fmtMin(month.b)}.</p></div>
      <div class="section-title">Skills breakdown</div><div class="card">${Object.keys(TS.PILLARS).map(k => { const P = TS.PILLARS[k], ls = TS.LESSONS.filter(l => l.pillar === k), d = ls.filter(l => TS.isDone(l.id)).length, a = TS.pillarAcc(k);
        return `<div style="margin-bottom:12px"><div class="row between small"><b>${P.icon} ${P.name}</b><span class="muted">${d}/${ls.length} lessons · ${a == null ? 'accuracy —' : a + '% accuracy'}</span></div><div class="bar thin" style="margin-top:5px"><i style="width:${Math.round(100 * d / ls.length)}%;background:${P.color}"></i></div></div>`; }).join('')}
        <div class="divider"></div><p class="small"><b>Speaking self-ratings:</b> ${selfAvg ? `first recordings ${selfAvg.first}/5 → recent ${selfAvg.recent}/5 (${selfAvg.n} rated)` : 'record and rate a few answers to see a trend'}.</p>
        <p class="tiny faint" style="margin-top:6px">There is no single "fluency" or "intelligence" score — progress is shown skill by skill.</p></div>
      <div class="section-title">Achievements</div><div class="card"><div class="grid2" style="grid-template-columns:repeat(3,1fr);gap:14px">${TS.BADGES.map(b => `<div class="badge ${S.badges[b.id] ? 'got' : ''}"><div class="medal">${b.icon}</div><b>${esc(b.name)}</b><span>${esc(b.desc)}</span></div>`).join('')}</div></div>
      <div class="section-title">Settings</div>${settings()}`;
  }
  function settings() {
    const p = TS.S.profile, stt = TS.Speak.STT;
    return `<div class="card">
      <div class="field-label" style="margin-top:0">Your name</div><input class="input" data-set="name" value="${esc(p.name)}" placeholder="Optional">
      <div class="field-label">Daily goal</div><div class="rate-row">${[5, 10, 15, 20].map(m => `<button class="${p.goalMin === m ? 'sel' : ''}" data-act="goal" data-v="${m}">${m} min</button>`).join('')}</div>
      <div class="field-label">Theme</div><div class="rate-row">${['auto', 'light', 'dark'].map(t => `<button class="${p.theme === t ? 'sel' : ''}" data-act="theme" data-v="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div>
      <div class="field-label">On-device transcription (experimental)</div>
      <p class="small muted">${esc(stt.label())}.</p>
      ${stt.status === 'available' ? `<div class="rate-row" style="margin-top:6px"><button class="${p.stt ? 'sel' : ''}" data-act="stt" data-v="1">On</button><button class="${!p.stt ? 'sel' : ''}" data-act="stt" data-v="0">Off</button></div>` : ''}
      ${stt.status === 'downloadable' ? `<button class="btn sm ghost" style="margin-top:6px" data-act="sttinstall">Install offline English pack (needs internet once)</button>` : ''}
      <p class="tiny faint" style="margin-top:4px">Used only when your browser confirms recognition runs on the phone itself. There is no cloud fallback.</p>
      <div class="field-label">Your data</div><p class="small muted">Everything is stored on this device only. Save a backup file and keep a copy somewhere safe (e.g. Google Drive or WhatsApp to yourself).</p>
      <div class="grid2" style="margin-top:8px"><button class="btn sm ghost" data-act="exportFull">Full backup (with recordings)</button><button class="btn sm ghost" data-act="export">Progress only (small file)</button></div>
      <button class="btn sm ghost" style="margin-top:8px;width:100%" data-act="import">Restore from a backup file</button>
      <button class="linkbtn small" style="color:var(--bad);margin-top:10px" data-act="reset">Reset all progress…</button>
      <div class="divider"></div>
      <details><summary class="small" style="font-weight:800;cursor:pointer">How offline works</summary><p class="small muted" style="margin-top:6px">After the first visit, the app's files are saved by your browser, so it opens in airplane mode. Lessons, words and simulations are built in. Progress is saved in your browser's local storage, and recordings in its local database (IndexedDB). Listening exercises use your phone's built-in text-to-speech voice; if no offline voice is installed, the text is shown instead. Clearing your browser's site data deletes your progress, so export a backup now and then.</p></details>
      <p class="tiny faint center" style="margin-top:12px">Think &amp; Speak · v2.0 · works offline (AI Coach needs Chrome + Claude)</p></div>`;
  }

  const ACTIONS = {
    session: () => runSession(),
    recs: () => TS.Speak.recordings(render),
    pillar: (b) => { learnPillar = b.dataset.p; render(); },
    goal: (b) => { TS.S.profile.goalMin = +b.dataset.v; TS.save(); render(); },
    theme: (b) => { TS.S.profile.theme = b.dataset.v; TS.save(); TS.applyTheme(); render(); },
    stt: (b) => { TS.S.profile.stt = b.dataset.v === '1'; TS.save(); render(); },
    sttinstall: async () => { TS.toast('Installing…'); await TS.Speak.STT.install(); render(); },
    phrases: () => TS.Speak.phrasebook(render),
    notebook: () => notebook(),
    export: () => download(new Blob([JSON.stringify(TS.S)], { type: 'application/json' }), 'think-speak-progress-' + TS.today() + '.json'),
    exportFull: async () => {
      TS.toast('Preparing backup…');
      const recordings = [];
      for (const r of TS.S.recs) {
        try { const a = await TS.getAudio(r.id); if (a) recordings.push({ id: r.id, mime: a.mime, data: await blobToB64(a.blob) }); } catch (e) {}
      }
      const blob = new Blob([JSON.stringify({ kind: 'think-speak-full', v: 1, date: TS.today(), state: TS.S, recordings })], { type: 'application/json' });
      download(blob, 'think-speak-full-backup-' + TS.today() + '.json');
      TS.toast('Backup saved: ' + recordings.length + ' recording' + (recordings.length === 1 ? '' : 's') + ', ' + (blob.size / 1048576).toFixed(1) + ' MB');
    },
    import: () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
      inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => {
        let obj; try { obj = JSON.parse(r.result); } catch (e) { obj = null; }
        const full = obj && obj.kind === 'think-speak-full';
        const state = full ? obj.state : obj;
        if (!state || state.v !== 1) return TS.toast('That file is not a Think & Speak backup.');
        TS.ask('Replace your current progress with this backup' + (full ? ' (including ' + obj.recordings.length + ' recordings)' : '') + '?', 'Replace', true).then(async y => {
          if (!y) return;
          if (full) for (const rec of obj.recordings) { try { await TS.putAudio(rec.id, b64ToBlob(rec.data, rec.mime), rec.mime); } catch (e) {} }
          TS.replace(state); TS.applyTheme(); render(); TS.toast('Backup restored');
        });
      }; r.readAsText(f); };
      inp.click();
    },
    reset: async () => { if (await TS.ask('Delete ALL progress on this device? Recordings stay until you delete them.', 'Continue', true) && await TS.ask('Are you sure? This cannot be undone.', 'Delete everything', true)) { TS.reset(); tab = 'home'; render(); } }
  };
  function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  const blobToB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
  function b64ToBlob(b64, mime) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: mime }); }

  /* ================= ERROR NOTEBOOK ================= */
  const ERR_CATS = ['Grammar', 'Tense', 'Preposition', 'Word choice', 'Pronunciation', 'Filler / habit', 'Other'];
  function errorForm() {
    return new Promise(res => {
      const w = document.createElement('div');
      w.style.cssText = 'position:fixed;inset:0;background:rgba(10,10,20,.5);z-index:200;display:grid;place-items:center;padding:16px';
      w.innerHTML = `<div class="card" style="max-width:420px;width:100%"><h3>Add a mistake</h3><p class="small muted" style="margin-top:4px">Something you said or wrote that wasn't quite right.</p>
        <div class="field-label">What I said</div><input class="input" data-w placeholder="e.g. I am working here since two years">
        <div class="field-label">Better version</div><input class="input" data-r placeholder="e.g. I have been working here for two years">
        <div class="field-label">Type</div><select class="input" data-c>${ERR_CATS.map(c => `<option>${c}</option>`).join('')}</select>
        <div class="field-label">Note (optional)</div><input class="input" data-n placeholder="e.g. for + length of time">
        <p class="tiny faint" style="margin-top:6px">Not sure of the correct version? Ask a teacher or friend, then add it.</p>
        <div class="row" style="margin-top:14px"><button class="btn ghost" data-x>Cancel</button><button class="btn" data-ok>Save</button></div></div>`;
      const close = v => { w.remove(); res(v); };
      w.querySelector('[data-x]').onclick = () => close(null);
      w.querySelector('[data-ok]').onclick = () => {
        const wrong = w.querySelector('[data-w]').value.trim(), right = w.querySelector('[data-r]').value.trim();
        if (!wrong || !right) return TS.toast('Fill in both what you said and the better version.');
        const e = { id: Date.now().toString(36), wrong: wrong.slice(0, 200), right: right.slice(0, 200), cat: w.querySelector('[data-c]').value, note: w.querySelector('[data-n]').value.trim().slice(0, 200), date: TS.today() };
        TS.S.errors.unshift(e); TS.addCard('er:' + e.id, e.wrong, false); TS.save(); close(e);
      };
      document.body.appendChild(w); w.querySelector('[data-w]').focus();
    });
  }
  function notebook() {
    const ui = TS.Runner.overlay();
    ui.top.innerHTML = `<button class="iconbtn" data-x aria-label="Close">✕</button><div class="grow" style="font-weight:800">📓 My error notebook</div>`;
    ui.top.querySelector('[data-x]').onclick = () => { TS.Runner.close(); render(); };
    const draw = () => {
      const E = TS.S.errors, counts = {}; E.forEach(e => counts[e.cat] = (counts[e.cat] || 0) + 1);
      ui.body.innerHTML = `<p class="muted">Write down mistakes you notice — when you listen to your recordings, in your coaching sessions, or at work. Each one comes back in your review deck until it sticks.</p>
        ${E.length ? `<div class="card" style="margin-top:12px"><b>Your patterns</b><div style="margin-top:6px">${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([c, n]) => `<span class="tag" style="margin:2px">${esc(c)} × ${n}</span>`).join('')}</div>
          <p class="tiny faint" style="margin-top:6px">The biggest number shows what to focus on this week.</p></div>` : ''}
        ${E.map(e => `<div class="card" style="margin-top:10px"><div class="row between"><span class="tag">${esc(e.cat)}</span><button class="iconbtn" data-del="${e.id}" aria-label="Delete">🗑</button></div>
          <p style="margin-top:6px;color:var(--bad)">✗ ${esc(e.wrong)}</p><p style="margin-top:4px;color:var(--good-dark);font-weight:750">✓ ${esc(e.right)}</p>${e.note ? `<p class="small muted" style="margin-top:4px">${esc(e.note)}</p>` : ''}<p class="tiny faint" style="margin-top:4px">${e.date}</p></div>`).join('') || '<div class="center" style="padding:30px 0">' + TS.MASCOT() + '<p class="muted" style="margin-top:10px">No mistakes saved yet.</p></div>'}`;
      ui.foot.innerHTML = `<div class="row"><button class="btn ghost" data-add>＋ Add mistake</button>${E.length ? '<button class="btn" data-rev>Practise them</button>' : ''}</div>`;
      ui.foot.querySelector('[data-add]').onclick = async () => { if (await errorForm()) { TS.toast('Saved to your notebook'); draw(); } };
      const rv = ui.foot.querySelector('[data-rev]'); if (rv) rv.onclick = () => { TS.Runner.close(); TS.Runner.practice('errors', { onDone: render }); };
      ui.body.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!(await TS.ask('Delete this mistake from your notebook?', 'Delete', true))) return; TS.S.errors = TS.S.errors.filter(x => x.id !== b.dataset.del); TS.removeCard('er:' + b.dataset.del); draw(); });
    };
    draw();
  }
  TS.errorForm = errorForm;

  document.addEventListener('change', e => { const t = e.target; if (t.dataset && t.dataset.set === 'name') { TS.S.profile.name = t.value.trim().slice(0, 30); TS.save(); } });

  /* ================= ONBOARDING ================= */
  const OB = { step: 0, ans: {}, place: { i: 0, score: 0, max: 0, correctLv: [] } };
  function onboarding() {
    const a = OB.ans, root = app();
    const shell = (inner, btn, can = true) => { root.innerHTML = `<div class="screen" style="padding-bottom:30px"><div class="bar thin" style="margin:8px 0 22px"><i style="width:${Math.round(100 * OB.step / 7)}%;background:var(--brand)"></i></div>${inner}<div style="margin-top:22px"><button class="btn" data-ob ${can ? '' : 'disabled'}>${btn}</button></div></div>`; root.querySelector('[data-ob]').onclick = nextOB; };
    const choice = (key, opts, multi) => opts.map(([v, t, s]) => `<button class="select-card ${multi ? ((a[key] || []).includes(v) ? 'sel' : '') : a[key] === v ? 'sel' : ''}" data-k="${key}" data-v="${v}" data-m="${multi ? 1 : ''}">${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</button>`).join('');
    const bindChoices = () => root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k, v = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; if (b.dataset.m) { a[k] = a[k] || []; a[k] = a[k].includes(v) ? a[k].filter(x => x !== v) : a[k].concat(v); } else a[k] = v; onboarding(); });
    switch (OB.step) {
      case 0: shell(`<div class="center">${TS.MASCOT()}<h1 style="margin-top:14px">Think clearly.<br>Speak confidently.</h1><p class="muted" style="margin-top:10px;font-size:17px">Short daily lessons that train how you think, how you organise ideas, and how you say them in English.</p>
        <p class="small faint" style="margin-top:16px">No account. No internet needed. Your data stays on this phone.</p></div>`, 'Get started'); break;
      case 1: shell(`<h2>What should we call you?</h2><p class="muted small" style="margin:4px 0 14px">Optional — it stays on your device.</p><input class="input" id="obname" placeholder="Your first name" value="${esc(a.name || '')}" maxlength="30">`, 'Continue');
        root.querySelector('#obname').oninput = e => a.name = e.target.value; break;
      case 2: shell(`<h2>What do you want to improve?</h2><p class="muted small" style="margin:4px 0 14px">Choose all that apply.</p>${choice('goals', [['think', 'Think more clearly', 'Logic, decisions, problem-solving'], ['artic', 'Organise and express my thoughts', 'Structured, clear answers'], ['speak', 'Speak English fluently', 'Less hesitation, more confidence'], ['work', 'Communicate better at work', 'Meetings, presentations, interviews'], ['social', 'Feel confident in conversations', 'Small talk, disagreements, tough questions']], true)}`, 'Continue', (a.goals || []).length > 0); bindChoices(); break;
      case 3: shell(`<h2>How would you rate your English?</h2><p class="muted small" style="margin:4px 0 14px">Your honest guess. A short check comes next.</p>${choice('selfLevel', [[1, 'Beginner', 'I know basic words and simple sentences'], [2, 'Elementary', 'I can handle everyday topics slowly'], [3, 'Intermediate', 'I can discuss most topics, with mistakes'], [4, 'Upper-intermediate', 'I\'m comfortable, but want to sound clearer'], [5, 'Advanced', 'I want polish, structure and confidence']])}`, 'Continue', !!a.selfLevel); bindChoices(); break;
      case 4: shell(`<h2>How confident do you feel speaking English?</h2><p class="muted small" style="margin:4px 0 14px">We'll start speaking tasks at a comfortable length and build up.</p>${choice('confidence', [[1, 'Very nervous', 'I avoid speaking when I can'], [2, 'Nervous', 'I speak, but I freeze or hesitate'], [3, 'Okay', 'I manage, but I could be clearer'], [4, 'Fairly confident', 'I want to be more polished'], [5, 'Confident', 'I want to be excellent']])}`, 'Continue', !!a.confidence); bindChoices(); break;
      case 5: shell(`<h2>Pick a daily goal</h2><p class="muted small" style="margin:4px 0 14px">Small and daily beats long and rare.</p>${choice('goalMin', [[5, '5 minutes', 'Casual'], [10, '10 minutes', 'Regular — recommended'], [15, '15 minutes', 'Serious'], [20, '20 minutes', 'Intense']])}`, 'Continue', !!a.goalMin); bindChoices(); break;
      case 6: placement(); break;
      default: finishOB();
    }
  }
  function nextOB() { OB.step++; window.scrollTo(0, 0); onboarding(); }
  function placement() {
    const P = OB.place, q = TS.PLACEMENT[P.i], root = app();
    if (!q) { OB.step++; return onboarding(); }
    root.innerHTML = `<div class="screen" style="padding-bottom:30px"><div class="bar thin" style="margin:8px 0 22px"><i style="width:${Math.round(100 * (6 + P.i / TS.PLACEMENT.length) / 7)}%;background:var(--brand)"></i></div>
      <div class="q-label">Quick level check · ${P.i + 1} of ${TS.PLACEMENT.length}</div><div class="q-text">${esc(q.q)}</div>
      ${q.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}
      <button class="linkbtn small" data-skipall style="width:100%;margin-top:10px">I'm not sure — skip the check</button></div>`;
    root.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (+b.dataset.i === q.answer) { P.score += q.lvl; P.correctLv.push(q.lvl); } P.max += q.lvl; P.i++; placement(); });
    root.querySelector('[data-skipall]').onclick = () => { P.skipped = true; P.i = TS.PLACEMENT.length; placement(); };
  }
  function finishOB() {
    const a = OB.ans, P = OB.place, S = TS.S;
    const ratio = P.max ? P.score / P.max : 0;
    let test = P.skipped ? null : ratio >= 0.85 ? 4 : ratio >= 0.65 ? 3 : ratio >= 0.4 ? 2 : 1;
    const combined = test == null ? a.selfLevel : Math.round((test * 2 + a.selfLevel) / 3);
    const cefr = ['A1', 'A1', 'A2', 'B1', 'B2', 'C1'][Math.max(1, Math.min(5, combined))];
    const placeSection = combined >= 4 ? 2 : 1; /* strong learners may skip ahead; earlier lessons stay open for review */
    Object.assign(S.profile, { name: (a.name || '').trim().slice(0, 30), goals: a.goals || [], selfLevel: a.selfLevel, confidence: a.confidence, goalMin: a.goalMin, cefr, placeSection });
    S.onboarded = true; TS.save();
    const root = app();
    root.innerHTML = `<div class="screen center" style="padding-top:40px">${TS.MASCOT()}<h1 style="margin-top:12px">You're all set${S.profile.name ? ', ' + esc(S.profile.name) : ''}!</h1>
      <div class="card" style="margin-top:18px;text-align:left"><div class="row between"><span class="muted">Estimated starting level</span><b style="font-size:22px;color:var(--brand)">${cefr}</b></div>
      <p class="small muted" style="margin-top:8px">${test == null ? 'Based on your own rating.' : `Level check: ${P.correctLv.length}/${TS.PLACEMENT.length} correct, combined with your own rating.`} This is a rough, CEFR-inspired guide from a 10-question check — not an official certificate.</p>
      <p class="small" style="margin-top:8px">${placeSection > 1 ? 'You can start at Section 2. Section 1 lessons stay open if you want a refresher.' : 'You\'ll start at Section 1: Foundations.'}</p></div>
      <p class="small faint" style="margin-top:14px">Tip: add this app to your home screen from the browser menu so it opens like an app — even offline.</p>
      <button class="btn" style="margin-top:18px" data-go2>Start learning</button></div>`;
    root.querySelector('[data-go2]').onclick = () => { tab = 'home'; render(); };
  }

  /* ================= BOOT ================= */
  function boot() {
    TS.load(); TS.applyTheme();
    if (window.matchMedia) try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', TS.applyTheme); } catch (e) {}
    render();
    TS.AI.init().then(() => { if (!document.getElementById('overlay')) render(); });
    TS.AI.onChange(() => { if (!document.getElementById('overlay')) render(); });
    TS.Speak.STT.check().then(() => { if (tab === 'speak' || tab === 'profile') render(); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !document.getElementById('overlay')) render(); });
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  TS.render = render;
  document.addEventListener('DOMContentLoaded', boot);
})();
