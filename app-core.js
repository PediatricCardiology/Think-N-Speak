/* THINK & SPEAK — core: state, storage, dates, gamification, helpers. Everything stays on the device. */
(function () {
  'use strict';
  const KEY = 'thinkspeak_state_v1';

  /* ---------- helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const pad = (n) => String(n).padStart(2, '0');
  const dkey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const addDays = (key, n) => { const [y, m, d] = key.split('-').map(Number); const dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() + n); return dkey(dt); };
  const dayDiff = (a, b) => { const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number); return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000); };
  const weekKey = (d = new Date()) => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + '-W' + pad(Math.ceil(((t - y0) / 86400000 + 1) / 7)); };
  const fmtTime = (sec) => { sec = Math.round(sec); const m = Math.floor(sec / 60), s = sec % 60; return m + ':' + pad(s); };
  const fmtMin = (sec) => { const m = Math.round(sec / 60); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; };
  const hash = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); };
  const wordCount = (t) => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;

  /* ---------- default state ---------- */
  const fresh = () => ({
    v: 1, created: Date.now(), onboarded: false,
    profile: { name: '', goals: [], selfLevel: 2, confidence: 3, goalMin: 10, cefr: 'A2', theme: 'auto', placeSection: 1, stt: false },
    xp: 0, xpDay: {}, secDay: {}, speakDay: {}, timeTotal: 0,
    streak: { cur: 0, best: 0, last: null, freezes: 0, days: [] },
    lessons: {}, checkpoints: {}, pillar: {}, srs: {}, mistakes: [], scenarios: {},
    studio: {}, recs: [], writings: [], badges: {}, week: {}, daily: {}, reviewsTotal: 0,
    seen: {}, errors: [], drills: 0, dailyQ: {},
    coach: { history: [], asked: [], course: {}, roleplays: {}, phrases: {} },
    speakit: { m: {}, done: {} }
  });

  let S;
  function load() {
    try { const raw = localStorage.getItem(KEY); S = raw ? Object.assign(fresh(), JSON.parse(raw)) : fresh(); }
    catch (e) { S = fresh(); }
    S.profile = Object.assign(fresh().profile, S.profile || {});
    S.streak = Object.assign(fresh().streak, S.streak || {});
    S.coach = Object.assign(fresh().coach, S.coach || {});
    S.speakit = Object.assign(fresh().speakit, S.speakit || {});
    return S;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('Storage is full. Delete some recordings in Speak → My recordings.'); }
  }

  /* ---------- IndexedDB for audio recordings ---------- */
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!('indexedDB' in window)) return rej(new Error('no idb'));
      const r = indexedDB.open('thinkspeak', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('audio', { keyPath: 'id' }); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function putAudio(id, blob, mime) { const d = await db(); return new Promise((res, rej) => { const tx = d.transaction('audio', 'readwrite'); tx.objectStore('audio').put({ id, blob, mime }); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
  async function getAudio(id) { const d = await db(); return new Promise((res, rej) => { const q = d.transaction('audio').objectStore('audio').get(id); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
  async function delAudio(id) { const d = await db(); return new Promise((res) => { const tx = d.transaction('audio', 'readwrite'); tx.objectStore('audio').delete(id); tx.oncomplete = res; tx.onerror = res; }); }

  /* ---------- curriculum lookups ---------- */
  const L = () => TS.LESSONS;
  const lessonById = (id) => TS.LESSONS.find(l => l.id === id);
  const lessonIndex = (id) => TS.LESSONS.findIndex(l => l.id === id);
  const isDone = (id) => !!(S.lessons[id] && S.lessons[id].done);
  const sectionLessons = (sec) => TS.LESSONS.filter(l => l.section === sec);
  const sectionDone = (sec) => sectionLessons(sec).every(l => isDone(l.id));
  function unlockedSection() {
    let s = S.profile.placeSection || 1;
    TS.SECTIONS.forEach(sec => { if (S.checkpoints[sec.id]) s = Math.max(s, sec.id + 1); });
    return s;
  }
  function isUnlocked(l) {
    if (l.section <= unlockedSection()) {
      if (l.section < unlockedSection()) return true;
      const i = lessonIndex(l.id);
      if (i === 0) return true;
      const prev = TS.LESSONS[i - 1];
      return prev.section !== l.section ? true : isDone(prev.id) || (S.lessons[l.id] && S.lessons[l.id].done);
    }
    return false;
  }
  const checkpointUnlocked = (sec) => sectionDone(sec) || sec < unlockedSection();
  function nextLesson() { return TS.LESSONS.find(l => !isDone(l.id) && isUnlocked(l)) || null; }

  /* ---------- pillar accuracy & adaptivity ---------- */
  function recordAnswer(pillar, correct) {
    const p = S.pillar[pillar] || (S.pillar[pillar] = { c: 0, t: 0 });
    p.t++; if (correct) p.c++;
  }
  const pillarAcc = (k) => { const p = S.pillar[k]; return p && p.t ? Math.round(100 * p.c / p.t) : null; };
  function weakestPillar(minAttempts = 6) {
    let worst = null;
    Object.keys(TS.PILLARS).forEach(k => { const p = S.pillar[k]; if (p && p.t >= minAttempts) { const a = p.c / p.t; if (!worst || a < worst.a) worst = { k, a }; } });
    return worst;
  }
  function recommended() {
    const w = weakestPillar();
    if (w && w.a < 0.7) {
      const l = TS.LESSONS.find(x => x.pillar === w.k && !isDone(x.id) && isUnlocked(x));
      if (l) return { lesson: l, reason: 'Extra practice for ' + TS.PILLARS[w.k].name + ' (accuracy ' + Math.round(w.a * 100) + '%)' };
    }
    const n = nextLesson();
    return n ? { lesson: n, reason: 'Next on your path' } : null;
  }
  /* Speaking target grows with practice and starts gentler for low confidence */
  function speakTarget(base) {
    const n = S.recs.length;
    const t = 15 + (S.profile.confidence || 3) * 5 + Math.floor(n / 3) * 10;
    return clamp(Math.min(base || 60, t), 15, base || 120);
  }

  /* ---------- XP, time, streaks ---------- */
  const today = () => dkey();
  function addXP(n) {
    n = Math.round(n); if (n <= 0) return 0;
    S.xp += n; S.xpDay[today()] = (S.xpDay[today()] || 0) + n;
    markActive(); save(); return n;
  }
  function addTime(sec) { S.timeTotal += sec; S.secDay[today()] = (S.secDay[today()] || 0) + sec; }
  function markActive() {
    const t = today(), st = S.streak;
    if (st.last === t) return;
    if (!st.last) st.cur = 1;
    else {
      const gap = dayDiff(st.last, t);
      if (gap === 1) st.cur++;
      else if (gap > 1 && st.freezes >= gap - 1) { st.freezes -= gap - 1; st.cur++; toast('Streak freeze used — your streak is safe ❄️'); }
      else if (gap > 1) st.cur = 1;
    }
    st.last = t; st.best = Math.max(st.best, st.cur);
    if (!st.days.includes(t)) { st.days.push(t); if (st.days.length > 400) st.days.shift(); }
    if (st.cur > 0 && st.cur % 7 === 0 && st.freezes < 2) { st.freezes++; setTimeout(() => toast('7 days in a row! You earned a streak freeze ❄️'), 600); }
    checkBadges();
  }
  /* Streak as it stands today (without changing anything) */
  function streakNow() {
    const st = S.streak; if (!st.last) return 0;
    const gap = dayDiff(st.last, today());
    if (gap <= 1) return st.cur;
    return st.freezes >= gap - 1 ? st.cur : 0;
  }
  const doneToday = () => S.streak.last === today();
  const LEVELS = [{ n: 'Beginner', xp: 0 }, { n: 'Intermediate', xp: 600 }, { n: 'Advanced', xp: 1800 }, { n: 'Expert', xp: 4000 }];
  function levelInfo() {
    let i = 0; LEVELS.forEach((lv, k) => { if (S.xp >= lv.xp) i = k; });
    const next = LEVELS[i + 1];
    return { name: LEVELS[i].n, next: next ? next.n : null, pct: next ? Math.round(100 * (S.xp - LEVELS[i].xp) / (next.xp - LEVELS[i].xp)) : 100, toNext: next ? next.xp - S.xp : 0 };
  }

  /* ---------- weekly challenges ---------- */
  function week() {
    const k = weekKey();
    if (S.week.key !== k) S.week = { key: k, run2: 0, explain: 0, words: 0, structured: 0, claimed: {} };
    return S.week;
  }
  const WEEKLY = [
    { id: 'run2', title: 'Speak for 2 minutes without stopping', goal: 120, unit: 's', fmt: v => fmtTime(v) + ' / 2:00', hint: 'Longest stretch with no pause over 3 s, in any recording' },
    { id: 'explain', title: 'Explain 3 ideas in simple English', goal: 3, fmt: v => v + ' / 3', hint: 'Speak → Explain This' },
    { id: 'words', title: 'Learn or review 25 words', goal: 25, fmt: v => v + ' / 25', hint: 'Word lessons and Practice → Review words' },
    { id: 'structured', title: 'Complete 5 structured-answer exercises', goal: 5, fmt: v => v + ' / 5', hint: 'PREP, What–Why–How, SAR and other written answers' }
  ];
  function bumpWeek(id, v, mode = 'add') {
    const w = week();
    w[id] = mode === 'max' ? Math.max(w[id] || 0, v) : (w[id] || 0) + v;
    const c = WEEKLY.find(x => x.id === id);
    if (c && w[id] >= c.goal && !w.claimed[id]) { w.claimed[id] = true; S.xp += 20; S.xpDay[today()] = (S.xpDay[today()] || 0) + 20; setTimeout(() => toast('Weekly challenge complete: +20 XP 🏆'), 900); }
    save();
  }

  /* ---------- spaced repetition (Leitner boxes) ---------- */
  const INTERVALS = [1, 2, 4, 7, 15, 30];
  const wkey = (w) => w.toLowerCase();
  function introduceWords(list) {
    let n = 0;
    (list || []).forEach(w => { const k = wkey(w); if (!S.srs[k]) { S.srs[k] = { box: 1, due: addDays(today(), 1), shown: w, added: today() }; n++; } });
    if (n) bumpWeek('words', n);
    return n;
  }
  const dueWords = () => Object.keys(S.srs).filter(k => S.srs[k].due <= today());
  /* other card types share the same deck: 'ph:<cat>:<i>' phrase, 'pt:<id>' pattern/fix, 'er:<id>' my error */
  const isWordKey = (k) => !/^(ph|pt|er):/.test(k);
  function addCard(k, shown, countWeek = true) {
    if (S.srs[k]) return false;
    S.srs[k] = { box: 1, due: addDays(today(), 1), shown, added: today() };
    if (countWeek) bumpWeek('words', 1); save(); return true;
  }
  function removeCard(k) { delete S.srs[k]; save(); }
  function gradeWord(k, ok) {
    const c = S.srs[k]; if (!c) return;
    c.box = ok ? Math.min(6, c.box + 1) : 1;
    c.due = addDays(today(), ok ? INTERVALS[c.box - 1] : 1);
    S.reviewsTotal++; bumpWeek('words', 1);
  }

  /* ---------- mistakes queue ---------- */
  function addMistake(ref) { if (!S.mistakes.some(m => m.lid === ref.lid && m.i === ref.i)) { S.mistakes.push(ref); if (S.mistakes.length > 60) S.mistakes.shift(); } }
  function clearMistake(ref) { S.mistakes = S.mistakes.filter(m => !(m.lid === ref.lid && m.i === ref.i)); }

  /* ---------- badges ---------- */
  const BADGES = [
    { id: 'first', name: 'First Step', icon: '🌱', desc: 'Finish your first lesson', test: () => Object.values(S.lessons).some(x => x.done) },
    { id: 'clear', name: 'Clear Thinker', icon: '🧠', desc: 'Finish all Think Clearly lessons', test: () => TS.LESSONS.filter(l => l.pillar === 'think').every(l => isDone(l.id)) },
    { id: 'logic', name: 'Logical Mind', icon: '🧩', desc: 'Score 90%+ on 5 thinking lessons', test: () => TS.LESSONS.filter(l => l.pillar === 'think' && S.lessons[l.id] && S.lessons[l.id].best >= 90).length >= 5 },
    { id: 'words', name: 'Word Builder', icon: '📚', desc: 'Have 25 cards in your review deck', test: () => Object.keys(S.srs).length >= 25 },
    { id: 'speaker', name: 'Confident Speaker', icon: '🎙️', desc: 'Save 10 speaking recordings', test: () => S.recs.length >= 10 },
    { id: 'story', name: 'Storyteller', icon: '📖', desc: 'Record 3 stories', test: () => S.recs.filter(r => r.mode === 'stories').length >= 3 },
    { id: 'convo', name: 'Conversation Master', icon: '💬', desc: 'Score 70%+ in every simulation', test: () => Object.keys(TS.SCENARIOS).every(k => S.scenarios[k] && S.scenarios[k].best >= 70) },
    { id: 'streak7', name: 'Seven-Day Streak', icon: '🔥', desc: 'Practise 7 days in a row', test: () => S.streak.best >= 7 },
    { id: 'artic', name: 'Articulation Champion', icon: '🏅', desc: 'Finish all Articulation lessons', test: () => TS.LESSONS.filter(l => l.pillar === 'artic').every(l => isDone(l.id)) },
    { id: 'mile', name: 'Milestone', icon: '🏁', desc: 'Pass your first checkpoint', test: () => Object.keys(S.checkpoints).length > 0 },
    { id: 'simple', name: 'Simplifier', icon: '💡', desc: 'Record 5 "Explain This" answers', test: () => S.recs.filter(r => r.mode === 'explain').length >= 5 },
    { id: 'hour', name: 'Hour of Practice', icon: '⏱️', desc: 'Practise for 60 minutes in total', test: () => S.timeTotal >= 3600 }
  ];
  function checkBadges() {
    BADGES.forEach(b => { if (!S.badges[b.id] && b.test()) { S.badges[b.id] = today(); setTimeout(() => toast('New badge: ' + b.icon + ' ' + b.name), 1200); } });
  }

  /* ---------- daily session ---------- */
  function daily() { if (S.daily.date !== today()) S.daily = { date: today(), warm: false, lesson: false, speak: false }; return S.daily; }
  /* question level grows with practice: level 1 → 2 after 6 speaking recordings, → 3 after 20 */
  const qLevel = () => (S.recs.length >= 20 ? 3 : S.recs.length >= 6 ? 2 : 1);
  function pickQuestion(bank = 'q') {
    const list = bank === 'q' ? TS.QBANK : TS.STUDIO.random.map(q => ({ l: 0, q }));
    const seen = S.seen[bank] || (S.seen[bank] = []);
    const lv = qLevel();
    let pool = list.map((x, i) => i).filter(i => !seen.includes(i) && (bank !== 'q' || list[i].l === lv));
    if (!pool.length) pool = list.map((x, i) => i).filter(i => !seen.includes(i));
    if (!pool.length) { S.seen[bank] = []; pool = list.map((x, i) => i); }
    const i = pool[Math.floor(Math.random() * pool.length)];
    S.seen[bank].push(i); save();
    return { q: list[i].q, l: list[i].l };
  }
  function dailyTopic() {
    if (S.dailyQ.date !== today()) { const p = pickQuestion('q'); S.dailyQ = { date: today(), q: p.q, l: p.l }; save(); }
    return S.dailyQ.q;
  }

  /* ---------- UI helpers ---------- */
  let toastTimer;
  function toast(msg) {
    let t = $('.toast'); if (t) t.remove();
    t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.remove(), 2800);
  }
  /* in-app confirm dialog (native confirm() is blocked in some embedded views) */
  function ask(msg, ok = 'Yes', danger = false) {
    return new Promise(res => {
      const w = document.createElement('div');
      w.style.cssText = 'position:fixed;inset:0;background:rgba(10,10,20,.5);z-index:200;display:grid;place-items:center;padding:20px';
      w.innerHTML = `<div class="card" style="max-width:360px;width:100%"><p style="font-weight:700;font-size:17px">${esc(msg)}</p><div class="row" style="margin-top:16px"><button class="btn ghost" data-n>Cancel</button><button class="btn ${danger ? 'bad' : ''}" data-y>${esc(ok)}</button></div></div>`;
      const done = v => { w.remove(); res(v); };
      w.querySelector('[data-n]').onclick = () => done(false); w.querySelector('[data-y]').onclick = () => done(true);
      w.onclick = e => { if (e.target === w) done(false); };
      document.body.appendChild(w);
    });
  }
  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    const cols = ['#5B4CF0', '#0EA5A4', '#F2762E', '#E2477E', '#2F7CF6', '#F2A516'];
    for (let i = 0; i < 60; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = pick(cols); p.style.animationDuration = (1.4 + Math.random() * 1.4) + 's'; p.style.animationDelay = Math.random() * .4 + 's'; box.appendChild(p); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3500);
  }
  function applyTheme() {
    const t = S.profile.theme;
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#12111C' : '#F6F5FB';
  }
  const MASCOT = (cls = '') => `<svg class="mascot ${cls}" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C6CFF"/><stop offset="1" stop-color="#5B4CF0"/></linearGradient></defs><path d="M22 20h76a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14H58l-22 18v-18H22A14 14 0 0 1 8 74V34a14 14 0 0 1 14-14z" fill="url(#mg)"/><circle cx="44" cy="52" r="9" fill="#fff"/><circle cx="76" cy="52" r="9" fill="#fff"/><circle cx="46" cy="54" r="4.5" fill="#1C1B29"/><circle cx="78" cy="54" r="4.5" fill="#1C1B29"/><path d="M48 70q12 9 24 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M92 8l4 8 8 1-6 6 2 8-8-4-7 4 1-8-6-6 8-1z" fill="#FFC94D"/></svg>`;

  /* ---------- text-to-speech (local voices only where the device marks them) ---------- */
  const TTS = {
    ok: 'speechSynthesis' in window,
    voice: null,
    pickVoice() {
      if (!this.ok) return null;
      const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
      if (!vs.length) return null;
      const score = v => (v.localService ? 10 : 0) + (/en[-_]IN/i.test(v.lang) ? 3 : /en[-_]GB/i.test(v.lang) ? 2 : /en[-_]US/i.test(v.lang) ? 1 : 0);
      this.voice = vs.sort((a, b) => score(b) - score(a))[0];
      return this.voice;
    },
    speak(text, rate = 0.95, onend) {
      if (!this.ok) { onend && onend(false); return false; }
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const v = this.voice || this.pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
        u.rate = rate; u.onend = () => onend && onend(true); u.onerror = () => onend && onend(false);
        speechSynthesis.speak(u); return true;
      } catch (e) { onend && onend(false); return false; }
    },
    stop() { try { this.ok && speechSynthesis.cancel(); } catch (e) {} }
  };
  if (TTS.ok) { try { speechSynthesis.onvoiceschanged = () => TTS.pickVoice(); TTS.pickVoice(); } catch (e) {} }

  /* ---------- active-time tracker (counts only while doing an activity and the app is visible) ---------- */
  const Timer = {
    on: false, last: 0, h: null,
    start() { if (this.on) return; this.on = true; this.last = Date.now(); this.h = setInterval(() => this.tick(), 5000); },
    tick() { if (!this.on) return; const now = Date.now(); const d = Math.min(30, (now - this.last) / 1000); this.last = now; if (document.visibilityState === 'visible') { addTime(d); save(); } },
    stop() { if (!this.on) return; this.tick(); this.on = false; clearInterval(this.h); }
  };

  Object.assign(TS, { $, esc, shuffle, pick, clamp, dkey, addDays, dayDiff, fmtTime, fmtMin, hash, wordCount, today,
    load, save, reset() { S = fresh(); save(); }, replace(obj) { S = Object.assign(fresh(), obj); save(); },
    putAudio, getAudio, delAudio, lessonById, lessonIndex, isDone, sectionLessons, sectionDone, unlockedSection, isUnlocked, checkpointUnlocked,
    nextLesson, recordAnswer, pillarAcc, weakestPillar, recommended, speakTarget, addXP, addTime, markActive, streakNow, doneToday, levelInfo,
    week, WEEKLY, bumpWeek, introduceWords, dueWords, isWordKey, addCard, removeCard, qLevel, pickQuestion, gradeWord, wkey, addMistake, clearMistake, BADGES, checkBadges, daily, dailyTopic,
    toast, ask, confetti, applyTheme, MASCOT, TTS, Timer });
  Object.defineProperty(TS, 'S', { get() { return S; }, configurable: true });
})();
