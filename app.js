/* الألماني من الصفر — app logic (vanilla JS, no build step) */
(function () {
  'use strict';

  var LS = 'deutsch.progress.v3';
  var COURSE = window.COURSE || [];

  /* haptics — quiet, only where the device supports it */
  function haptic(kind) {
    if (!navigator.vibrate) return;
    try {
      if (kind === 'ok') navigator.vibrate(12);
      else if (kind === 'no') navigator.vibrate([14, 40, 14]);
      else if (kind === 'done') navigator.vibrate([12, 50, 12, 50, 24]);
      else navigator.vibrate(8);
    } catch (e) {}
  }

  var installPrompt = null;
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installPrompt = e;
    var btn = document.getElementById('install-card');
    if (btn) btn.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    installPrompt = null;
    toast('اتثبت على الشاشة');
  });
  var PASS = 0.8;
  var DAY = 86400000;

  var progress = load();
  var stack = [];
  var view = { name: 'home' };
  var sess = null;      // lesson/test/exam session
  var review = null;    // SRS session
  var tts = { rate: 1, voice: null, slow: 0.62 };

  /* ---------------- storage ---------------- */
  function blank() {
    return { done: {}, tests: {}, scores: {}, srs: {}, skills: {}, exams: {}, pron: {}, last: null, rate: 1, errors: {}, diag: null };
  }
  function load() {
    try {
      var raw = localStorage.getItem(LS);
      if (!raw) return blank();
      var p = JSON.parse(raw);
      var b = blank();
      b.done = p.done || {}; b.tests = p.tests || {}; b.scores = p.scores || {};
      b.srs = p.srs || {}; b.skills = p.skills || {}; b.exams = p.exams || {};
      b.pron = p.pron || {}; b.last = p.last || null;
      b.errors = p.errors || {}; b.diag = p.diag || null;
      b.rate = typeof p.rate === 'number' ? p.rate : 1;
      return b;
    } catch (e) { return blank(); }
  }
  function save() { try { localStorage.setItem(LS, JSON.stringify(progress)); } catch (e) {} }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function N(v) { return String(v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function levelById(id) { for (var i = 0; i < COURSE.length; i++) if (COURSE[i].id === id) return COURSE[i]; return null; }
  function levelIndex(id) { for (var i = 0; i < COURSE.length; i++) if (COURSE[i].id === id) return i; return -1; }
  function levelUnlocked(lv) {
    var i = levelIndex(lv.id);
    if (i <= 0) return true;
    return !!progress.tests[COURSE[i - 1].id];
  }
  function readyLessons(lv) { return (lv.lessons || []).length; }
  function doneCount(lv) {
    var n = 0; (lv.lessons || []).forEach(function (l) { if (progress.done[l.id]) n++; }); return n;
  }
  function allDone(lv) { var t = readyLessons(lv); return t > 0 && doneCount(lv) >= t; }
  function levelPct(lv) { var t = readyLessons(lv); return t ? Math.round((doneCount(lv) / t) * 100) : 0; }
  function nextLesson(lv) {
    var ls = lv.lessons || [];
    for (var i = 0; i < ls.length; i++) if (!progress.done[ls[i].id]) return ls[i];
    return null;
  }
  function currentLevel() {
    for (var i = 0; i < COURSE.length; i++) {
      var lv = COURSE[i];
      if (lv.status !== 'ready') return lv;
      if (!progress.tests[lv.id]) return lv;
    }
    return COURSE[COURSE.length - 1];
  }
  function overallPct() {
    var total = 0, done = 0;
    COURSE.forEach(function (lv) { if (!readyLessons(lv)) return; total += readyLessons(lv); done += doneCount(lv); });
    return total ? Math.round((done / total) * 100) : 0;
  }
  function lessonById(lv, id) {
    var ls = lv.lessons || [];
    for (var i = 0; i < ls.length; i++) if (ls[i].id === id) return ls[i];
    return null;
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 2400);
  }

  /* ---------------- speech ---------------- */
  function voices() { try { return window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { return []; } }
  function pickVoice() {
    var vs = voices();
    var best = null;
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      if (!/^de(-|_)?/i.test(v.lang)) continue;
      if (!best) best = v;
      if (/Google|Premium|Enhanced|Siri|Anna|Markus|Petra/i.test(v.name)) best = v;
    }
    return best;
  }
  function speak(text, slow) {
    if (!window.speechSynthesis) { toast('المتصفح ده مش بيدعم النطق'); return; }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(String(text));
    u.lang = 'de-DE';
    var v = tts.voice || pickVoice();
    if (v) { u.voice = v; tts.voice = v; }
    u.rate = slow ? tts.slow : (progress.rate || 1);
    u.pitch = 1;
    window.speechSynthesis.speak(u);
  }
  function spk(text, extra) {
    return '<span class="spk">' +
      '<button class="speak" data-act="say" data-text="' + esc(text) + '" aria-label="اسمع">' + ICON.speaker + '</button>' +
      '<button class="speak slow" data-act="say-slow" data-text="' + esc(text) + '" aria-label="ببطء">' + ICON.turtle + '</button>' +
      (extra || '') + '</span>';
  }
  function de(text, cls) { return '<span class="de ' + (cls || '') + '">' + esc(text) + '</span>'; }

  /* ---------------- spaced repetition (SM-2 lite) ---------------- */
  function cardKey(word) { return 'w:' + word; }
  function card(word) {
    var k = cardKey(word);
    if (!progress.srs[k]) progress.srs[k] = { due: 0, iv: 0, ease: 2.5, reps: 0, lapses: 0, seen: 0, ok: 0 };
    return progress.srs[k];
  }
  function allWords() {
    var out = [], seen = {};
    COURSE.forEach(function (lv) {
      (lv.lessons || []).forEach(function (l) {
        (l.vocab || []).forEach(function (w) {
          if (!w || !w.de || seen[w.de]) return;
          seen[w.de] = 1;
          out.push({ de: w.de, ar: w.ar, note: w.note, level: lv.id });
        });
      });
    });
    return out;
  }
  function dueCards(limit) {
    var now = Date.now(), out = [];
    allWords().forEach(function (w) {
      var c = progress.srs[cardKey(w.de)];
      if (!c || c.due <= now) out.push(w);
    });
    out.sort(function (a, b) {
      var ca = progress.srs[cardKey(a.de)] || { due: 0 }, cb = progress.srs[cardKey(b.de)] || { due: 0 };
      return ca.due - cb.due;
    });
    return limit ? out.slice(0, limit) : out;
  }
  function gradeWord(word, q) {
    var c = card(word);
    var now = Date.now();
    c.seen = (c.seen || 0) + 1;
    if (q === 0) {                       // تاني
      c.lapses = (c.lapses || 0) + 1; c.iv = 0; c.ease = Math.max(1.3, c.ease - 0.25); c.due = now + 10 * 60000;
    } else {
      c.ok = (c.ok || 0) + 1;
      if (q === 1) { c.ease = Math.max(1.3, c.ease - 0.15); c.iv = c.iv ? Math.max(1, Math.round(c.iv * 1.2)) : 1; }
      else if (q === 2) { c.iv = c.iv ? Math.round(c.iv * c.ease) : 1; }
      else { c.ease = Math.min(3.2, c.ease + 0.15); c.iv = c.iv ? Math.round(c.iv * c.ease * 1.3) : 2; }
      c.reps = (c.reps || 0) + 1;
      c.due = now + Math.min(c.iv, 180) * DAY;
    }
    save();
  }
  function autoGrade(word, correct) { if (word) gradeWord(word, correct ? 2 : 0); }

  /* ---------------- skills ---------------- */
  var SKILLS = [
    { id: 'listening', ar: 'الاستماع', icon: '🎧' },
    { id: 'reading', ar: 'القراءة', icon: '📖' },
    { id: 'writing', ar: 'الكتابة', icon: '✍️' },
    { id: 'speaking', ar: 'الكلام', icon: '🗣️' },
    { id: 'grammar', ar: 'القواعد', icon: '🧩' }
  ];
  function skillBucket(level, skill) {
    progress.skills[level] = progress.skills[level] || {};
    progress.skills[level][skill] = progress.skills[level][skill] || { c: 0, t: 0 };
    return progress.skills[level][skill];
  }
  function addSkill(level, skill, ok) {
    var b = skillBucket(level, skill);
    b.t++; if (ok) b.c++;
    save();
  }
  function skillPct(level, skill) {
    var b = (progress.skills[level] || {})[skill];
    if (!b || !b.t) return null;
    return Math.round((b.c / b.t) * 100);
  }

  /* ---------------- icons ---------------- */
  var ICON = {
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    turtle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c0-3 3.5-6 8-6s8 3 8 6"/><path d="M4 15h16"/><path d="M9 15V9"/><circle cx="18" cy="8" r="1.6"/><path d="M7 15v2M12 15v2M17 15v2"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>'
  };

  /* ---------------- shell ---------------- */
  function topbar(title, sub) {
    return '<div class="topbar">' +
      '<button class="icon-btn" data-act="settings" aria-label="الإعدادات">' + ICON.gear + '</button>' +
      '<div class="brand-text"><div class="brand-title">' + esc(title) + '</div><div class="brand-sub">' + esc(sub) + '</div></div>' +
      '<div class="brand-mark">DE</div>' +
      '</div>';
  }
  function backRow(label, act, extra) {
    return '<div class="back-row"><button class="back-btn" data-act="' + act + '"' + (extra || '') + '>' + ICON.chev + ' ' + esc(label) + '</button></div>';
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    var lv = currentLevel();
    var nl = lv && lv.status === 'ready' ? nextLesson(lv) : null;
    var pct = overallPct();
    var due = dueCards().length;
    var h = topbar('الألماني من الصفر', 'من A1 لـ C2 — بالعربي المصري');

    h += '<section class="card hero">';
    h += '<h1>من صفر لألماني وحش</h1>';
    h += '<p>تتكلم من أول يوم. كل درس يبدأ بتثبيت اللي فات، وغلطتك بتتصحح بالمصري وتتكرر عليك لحد ما تعديها صح.</p>';
    h += '<div class="hero-tags"><span class="pill">كلمات + قواعد</span><span class="pill yellow">حوارات</span><span class="pill green">مراجعة ذكية</span></div>';
    h += '<div class="progress-wrap"><div class="progress-meta"><span>تقدمك في الكورس</span><span>' + N(pct) + '٪</span></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    if (nl) {
      h += '<button class="btn btn-primary btn-block" data-act="lesson" data-level="' + lv.id + '" data-lesson="' + nl.id + '">كمّل: ' + esc(nl.title) + ' ←</button>';
    } else if (lv && lv.status === 'ready' && allDone(lv)) {
      h += '<button class="btn btn-yellow btn-block" data-act="test" data-level="' + lv.id + '">اختبار ' + esc(lv.id) + ' جاهز ←</button>';
    } else {
      h += '<button class="btn btn-soft btn-block" data-act="scroll-levels">شوف المسار</button>';
    }
    h += '</section>';

    h += '<div class="quick-grid">';
    h += '<button class="quick' + (due ? ' is-hot' : '') + '" data-act="review"><span class="q-ic">🔁</span><span class="q-t">مراجعة</span><span class="q-s">' + (due ? N(due) + ' كارت مستني' : 'مفيش حاجة مستنية') + '</span></button>';
    h += '<button class="quick" data-act="dialogues" data-level="' + (lv ? lv.id : 'A1') + '"><span class="q-ic">💬</span><span class="q-t">حوارات</span><span class="q-s">مواقف حقيقية</span></button>';
    h += '<button class="quick" data-act="pron" data-level="' + (lv ? lv.id : 'A1') + '"><span class="q-ic">🗣️</span><span class="q-t">النطق</span><span class="q-s">أصوات المصريين بتغلط فيها</span></button>';
    h += '<button class="quick" data-act="check" data-level="' + (lv ? lv.id : 'A1') + '"><span class="q-ic">🎧</span><span class="q-t">قعدة مع ألماني</span><span class="q-s">تفهم من غير نص</span></button>';
    h += '</div>';

    if (!progress.diag) {
      h += '<button class="diag-card" data-act="diag-start">' +
        '<span class="ic">◎</span>' +
        '<span class="txt"><b>اعرف مستواك بدقة</b><span>اختبار ١٢ دقيقة بيطلّع مستواك في كل مهارة وقايمة أخطائك.</span></span>' +
        '<span class="chev">' + ICON.chev + '</span></button>';
    } else {
      var openN = openErrors().length;
      h += '<button class="diag-card" data-act="mistakes">' +
        '<span class="ic">◎</span>' +
        '<span class="txt"><b>أخطائي — ' + N(openN) + ' مفتوح</b><span>كل خطأ بيتقفل لما تنتجه صح ٣ مرات متفرقة.</span></span>' +
        '<span class="chev">' + ICON.chev + '</span></button>';
    }
    if (!isStandalone()) {
      h += '<button class="install-card" id="install-card" data-act="install">' +
        '<span class="ic">' + ICON.download + '</span>' +
        '<span class="txt"><b>ثبّت التطبيق على الشاشة</b><span>يفتح زي أي تطبيق، من غير شريط المتصفح، وبيشتغل من غير نت.</span></span>' +
        '<span class="chev">' + ICON.chev + '</span></button>';
    }
    h += '<button class="btn btn-soft btn-block" style="margin-top:10px" data-act="progress">تقدمي الحقيقي — مهارات مش عدّاد دروس</button>';
    h += '<div class="section-title" id="levels"><h2>المسار</h2><span>' + N(COURSE.length) + ' مستويات</span></div>';
    h += '<div class="level-list">';
    COURSE.forEach(function (level) {
      var unlocked = levelUnlocked(level);
      var done = progress.tests[level.id];
      var cls = 'level-card';
      if (!unlocked || level.status !== 'ready') cls += ' is-locked';
      if (done) cls += ' is-done';
      var side = '';
      if (done) side = '<span class="level-side ok">' + ICON.check + '</span>';
      else if (level.status !== 'ready') side = '<span class="level-side soon">قريب</span>';
      else if (!unlocked) side = '<span class="level-side">' + ICON.lock + '</span>';
      else side = '<span class="level-side">' + N(levelPct(level)) + '٪</span>';
      h += '<button class="' + cls + '" data-act="' + (unlocked || level.status !== 'ready' ? 'level' : 'locked-level') + '" data-level="' + level.id + '">' +
        '<span class="level-badge">' + esc(level.id) + '</span>' +
        '<span class="level-main"><span class="level-head"><b>' + esc(level.title) + '</b></span>' +
        '<span class="muted small">' + esc(level.blurb) + '</span></span>' + side + '</button>';
    });
    h += '</div>';
    h += '<div class="note-box lilac">درس واحد في اليوم كفاية. اسمع كل كلمة بصوت عالي، كررها، وخلّص التمارين. المراجعة الذكية بتفتكر لك الكلمات قبل ما تنساها.</div>';
    h += '<div class="footer">الألماني من الصفر · صوت النطق من متصفح الموبايل</div>';
    return h;
  }

  /* ---------------- level ---------------- */
  function renderLevel(levelId) {
    var level = levelById(levelId);
    if (!level) return renderHome();
    var unlocked = levelUnlocked(level);
    var h = topbar(level.id + ' · ' + level.title, 'المستوى ' + N(levelIndex(level.id) + 1) + ' من ' + N(COURSE.length));
    h += backRow('المسار', 'home');

    h += '<section class="card">';
    h += '<div class="level-head"><h2>' + esc(level.id) + ' — ' + esc(level.title) + '</h2></div>';
    h += '<p class="muted">' + esc(level.blurb) + '</p>';
    h += '<div class="hero-tags" style="margin-top:10px"><span class="pill">' + N(readyLessons(level)) + ' درس</span>' +
      (level.status === 'ready' ? '<span class="pill green">المحتوى كامل</span>' : '<span class="pill yellow">المحتوى بيتجهز</span>') + '</div>';
    h += '<div class="progress-wrap" style="margin-top:12px"><div class="progress-meta"><span>' + N(doneCount(level)) + ' من ' + N(readyLessons(level)) + ' دروس</span><span>' + N(levelPct(level)) + '٪</span></div><div class="bar"><i style="width:' + levelPct(level) + '%"></i></div></div>';
    h += '</section>';

    if (!unlocked) {
      h += '<div class="note-box">' + ICON.lock + ' المستوى ده مقفول لحد ما تعدّي اختبار ' + esc(COURSE[levelIndex(level.id) - 1].id) + '.</div>';
      return h;
    }

    if (level.status !== 'ready') {
      h += '<div class="section-title"><h2>الخطة</h2><span>' + N((level.outline || []).length) + ' محاور</span></div>';
      h += '<div class="card"><p>المحتوى ده لسه بيتجهز. دي الخطة اللي هيغطيه، وهيتفتح لما يبقى جاهز — مش هتلاقي دروس ناقصة أو تمارين فاضية.</p><ul class="outline-list">';
      (level.outline || []).forEach(function (o) { h += '<li>' + esc(o) + '</li>'; });
      h += '</ul></div>';
      return h;
    }

    var dCount = (window['DIALOGUES_' + level.id] || []).length;
    var pCount = (window['PRON_' + level.id] || []).length;
    h += '<div class="mini-row">';
    h += '<button class="mini" data-act="dialogues" data-level="' + level.id + '"><span>💬 حوارات</span><b>' + N(dCount) + '</b></button>';
    h += '<button class="mini" data-act="pron" data-level="' + level.id + '"><span>🗣️ نطق</span><b>' + N(pCount) + '</b></button>';
    h += '<button class="mini" data-act="check" data-level="' + level.id + '"><span>🎧 قعدة</span><b>' + N(8) + '</b></button>';
    h += '<button class="mini" data-act="exam" data-level="' + level.id + '"><span>📝 تدريب</span><b>' + esc(level.id) + '</b></button>';
    h += '</div>';

    h += '<div class="section-title"><h2>الدروس</h2><span>' + N(doneCount(level)) + ' / ' + N(readyLessons(level)) + '</span></div>';
    h += '<div class="lesson-list">';
    var next = nextLesson(level);
    (level.lessons || []).forEach(function (l, i) {
      var isDone = progress.done[l.id];
      var isNext = !isDone && next && next.id === l.id;
      var cls = 'lesson-row' + (isDone ? ' is-done' : '') + (isNext ? ' is-next' : '');
      h += '<button class="' + cls + '" data-act="lesson" data-level="' + level.id + '" data-lesson="' + l.id + '">' +
        '<span class="lesson-num">' + (isDone ? ICON.check : N(i + 1)) + '</span>' +
        '<span class="lesson-main"><span class="lesson-title">' + esc(l.title) + '</span>' +
        '<span class="lesson-goal">' + esc(l.goal) + '</span></span>' +
        '<span class="chev">' + ICON.chev + '</span></button>';
    });
    h += '</div>';

    var canTest = allDone(level);
    h += '<div class="card test-card">';
    h += '<h3>' + (progress.tests[level.id] ? '✅ عدّيت اختبار ' + esc(level.id) : 'اختبار ' + esc(level.id)) + '</h3>';
    h += '<p class="muted small">١٢ سؤال من دروس المستوى · النجاح ٨٠٪</p>';
    h += '<button class="btn ' + (canTest ? 'btn-primary' : 'btn-soft') + ' btn-block" style="margin-top:12px" data-act="' + (canTest ? 'test' : 'test-locked') + '" data-level="' + level.id + '">' +
      (canTest ? (progress.tests[level.id] ? 'أعيد الاختبار' : 'ابدأ الاختبار') : 'خلّص الدروس الأول') + '</button>';
    h += '</div>';
    return h;
  }

  /* ---------------- lesson ---------------- */
  function allExercises(level, excludeId) {
    var out = [];
    COURSE.forEach(function (lv) {
      if (levelIndex(lv.id) > levelIndex(level.id)) return;
      (lv.lessons || []).forEach(function (l) {
        if (l.id === excludeId) return;
        (l.exercises || []).forEach(function (e) { out.push({ e: e, from: l.id, level: lv.id }); });
      });
    });
    return out;
  }
  function buildGate(level, lesson) {
    var pool = allExercises(level, lesson.id);
    var idx = -1;
    (level.lessons || []).forEach(function (l, i) { if (l.id === lesson.id) idx = i; });
    // أول درس في الكورس: مفيش بوابة
    if (!pool.length || idx === 0) return [];
    var recent = pool.filter(function (x) { return x.from !== lesson.id; });
    return shuffle(recent).slice(0, 3).map(function (x) { return x.e; });
  }

  function startLesson(levelId, lessonId) {
    var level = levelById(levelId), lesson = lessonById(level, lessonId);
    if (!level || !lesson) return;
    sess = {
      kind: 'lesson', level: level, lesson: lesson,
      step: 'speak', qi: 0, right: 0, firstRight: 0, errors: 0,
      answered: false, pick: -1, phase: 'ex',
      questions: (lesson.exercises || []).slice(), redo: [],
      gate: buildGate(level, lesson), gateRedo: [], gi: 0, gateDone: false
    };
    go({ name: 'lesson', level: levelId, lesson: lessonId });
  }

  function quizBlock(q, phase) {
    var h = '';
    h += '<div class="card quiz-card">';
    h += '<div class="quiz-kicker">' + (phase === 'gate' ? 'تثبيت اللي فات' : (q.write ? 'اكتب بالألماني — تصحيح صارم' : 'تمرين')) + '</div>';
    h += '<div class="quiz-q">' + esc(q.q) + '</div>';
    if (q.sub) h += '<div class="quiz-sub">' + esc(q.sub) + '</div>';
    if (q.audio) h += '<div class="quiz-audio">' + spk(q.audio) + '</div>';
    if (q.write) {
      h += '<input class="write-in de" id="write-in" type="text" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Schreib die Antwort…"' +
        (sess.answered ? ' disabled value="' + esc(sess.pickText || '') + '"' : '') + '>';
      if (!sess.answered) h += '<button class="btn btn-primary btn-block" style="margin-top:10px" data-act="submit-write">صحّح لي</button>';
      if (!sess.answered) h += '<p class="muted small" style="margin-top:8px">التصحيح بيعدّي الحروف الكبيرة والصغيرة والنقطة في الآخر بس. أي حرف ناقص — بالذات الـUmlaut — بيتحسب غلط.</p>';
    } else {
      q.opts.forEach(function (opt, i) {
        var cls = 'opt';
        if (sess.answered) {
          if (i === q.a) cls += ' is-right';
          else if (i === sess.pick) cls += ' is-wrong';
        }
        h += '<button class="' + cls + '" data-act="answer" data-i="' + i + '">' +
          '<span class="key">' + 'أبجد'[i] + '</span><span class="' + (q.de ? 'de opt-de' : '') + '">' + esc(opt) + '</span></button>';
      });
    }
    if (sess.answered) {
      var ok = sess.pick === q.a;
      var corr = q.write ? q.accept[0] : q.opts[q.a];
      var body;
      if (ok) {
        body = '✅ صح. ' + (q.ok ? q.ok : (q.write ? 'كتابتك مطابقة للصح.' : ''));
      } else {
        var whyTxt = (q.write && sess.writeWhy && sess.writeWhy.indexOf('مش من الصيغ') === -1) ? sess.writeWhy : q.why;
        body = '❌ غلط. ' + (whyTxt ? whyTxt + ' ' : '') + 'الصح: <b>' + esc(corr) + '</b>';
      }
      h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + body + '</div>';
      h += '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="nextq">' +
        (ok ? 'اللي بعده' : 'جرّبها تاني') + '</button>';
    }
    h += '</div>';
    return h;
  }

  /* مصحح صارم: بيعدّي بس اللي الألماني بيعديه */
  function normDe(s) {
    return String(s || '').replace(/[\u2018\u2019\u201B]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\s+/g, ' ').trim().replace(/[.!?]$/, '').toLowerCase();
  }
  function foldDe(s) {
    return normDe(s).replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');
  }
  function checkWrite(input, accept) {
    var got = normDe(input);
    if (!got) return { ok: false, why: 'مكتبتش حاجة.' };
    for (var i = 0; i < accept.length; i++) {
      if (got === normDe(accept[i])) return { ok: true };
    }
    var why = 'إجابتك مش من الصيغ المقبولة.';
    var foldedHit = null;
    for (var j = 0; j < accept.length; j++) {
      if (foldDe(input) === foldDe(accept[j])) { foldedHit = accept[j]; break; }
    }
    var gw = got.split(' '), aw = normDe(accept[0]).split(' ');
    if (gw.length === aw.length) {
      for (var w = 0; w < aw.length; w++) {
        var clean = function (x) { return x.replace(/^[^a-zäöüß0-9]+/, '').replace(/[^a-zäöüß0-9]+$/, ''); };
        if (clean(gw[w]) !== clean(aw[w])) { why = 'الكلمة «' + clean(aw[w]) + '» مكتوبة عندك «' + clean(gw[w]) + '» — الكلمة الغلط بتغيّر الجملة كلها.'; break; }
      }
    } else {
      why = 'عدد الكلمات مختلف: إجابتك ' + gw.length + ' كلمة، والصح ' + aw.length + '.';
    }
    if (foldedHit) {
      var missing = [];
      if (/ä/.test(foldedHit) && !/ä/.test(input)) missing.push('ä');
      if (/ö/.test(foldedHit) && !/ö/.test(input)) missing.push('ö');
      if (/ü/.test(foldedHit) && !/ü/.test(input)) missing.push('ü');
      if (/ß/.test(foldedHit) && !/ß/.test(input)) missing.push('ß');
      why = missing.length ? ('ناقص الـUmlaut: ' + missing.join(' و') + ' — الحرف ده مش زينة، بيغيّر الكلمة ونطقها.') : 'في حرف أو ترتيب مش مطابق.';
    }
    return { ok: false, why: why };
  }

  function renderLesson() {
    if (!sess || sess.kind !== 'lesson') return renderHome();
    var level = sess.level, l = sess.lesson;
    var h = topbar(l.id, level.id + ' · ' + level.title);
    h += backRow('دروس ' + level.id, 'level', ' data-level="' + level.id + '"');

    /* ١) اتكلم الأول */
    if (sess.step === 'speak') {
      var line = (l.phrases && l.phrases[0]) || (l.grammar && l.grammar.examples && l.grammar.examples[0]) || { de: 'Guten Tag!', ar: 'نهارك سعيد!' };
      h += '<div class="card lesson-head-card">';
      h += '<div class="lesson-kicker">الدرس ' + esc(l.id) + ' · اتكلم الأول</div>';
      h += '<h2>' + esc(l.title) + '</h2>';
      h += '<p class="lesson-goal-lg">' + esc(l.goal) + '</p>';
      h += '</div>';
      h += '<div class="card speak-first">';
      h += '<div class="quiz-kicker">قولها بصوت عالي دلوقتي — قبل أي شرح</div>';
      h += '<div class="sf-de">' + de(line.de) + '</div>';
      h += '<div class="sf-ar">' + esc(line.ar) + '</div>';
      h += '<div class="sf-ctl">' + spk(line.de) + '<button class="mic-btn" data-act="record" data-text="' + esc(line.de) + '">' + ICON.mic + '</button></div>';
      h += '<p class="muted small">مش مهم تنطقها صح من أول مرة. المهم تحاول، وبعدين الدرس هيثبّت الجملة دي في دمك.</p>';
      h += '</div>';
      h += '<button class="btn btn-primary btn-block" data-act="start-gate">' + (sess.gate.length ? 'كمّل — تثبيت اللي فات' : 'كمّل للشرح') + '</button>';
      return h;
    }

    /* ٢) بوابة: أثبت إن اللي فات لسه معاك */
    if (sess.step === 'gate') {
      if (!sess.gate.length || sess.gi >= sess.gate.length) {
        sess.step = 0; render(); return '';
      }
      h += '<div class="progress-meta" style="margin-bottom:10px"><span>تثبيت ' + N(sess.gi + 1) + ' من ' + N(sess.gate.length) + '</span><span>لازم تعديها صح</span></div>';
      h += '<div class="bar" style="margin-bottom:16px"><i style="width:' + Math.round((sess.gi / sess.gate.length) * 100) + '%"></i></div>';
      h += quizBlock(sess.gate[sess.gi], 'gate');
      return h;
    }

    /* ٣) الشرح */
    if (sess.step === 0) {
      h += '<div class="card lesson-head-card">';
      h += '<div class="lesson-kicker">الدرس ' + esc(l.id) + '</div>';
      h += '<h2>' + esc(l.title) + '</h2>';
      h += '<p class="lesson-goal-lg">' + esc(l.goal) + '</p>';
      h += '</div>';

      if (l.grammar) {
        var g = l.grammar;
        h += '<section class="card grammar-box">';
        h += '<div class="grammar-kicker">' + (g.kicker || '📌 القاعدة') + '</div>';
        if (g.hook) h += '<p class="grammar-hook">' + g.hook + '</p>';
        if ((g.scene || []).length) {
          h += '<div class="mini-scene">';
          g.scene.forEach(function (ln) {
            var side = ln.who === 'A' ? 'left' : 'right';
            h += '<div class="bubble-wrap ' + side + '"><div class="bubble">' +
              (ln.name ? '<div class="bubble-name">' + esc(ln.name) + '</div>' : '') +
              '<div class="bubble-de">' + de(ln.de) + '</div>' +
              '<div class="bubble-ar">' + esc(ln.ar) + '</div>' +
              '<div class="bubble-ctl">' + spk(ln.de) + '</div></div></div>';
          });
          h += '</div>';
        }
        h += '<h3>' + esc(g.title) + '</h3>';
        h += '<p>' + g.explain + '</p>';
        if (g.notice) {
          h += '<details class="notice"><summary>' + esc(g.notice.q) + '</summary><div class="notice-body">' + g.notice.a + '</div></details>';
        }
        if (g.trap) h += '<div class="trap-box">' + g.trap + '</div>';
        h += '<div class="ex-list">';
        (g.examples || []).forEach(function (ex) {
          h += '<div class="ex-row"><div class="ex-main">' + de(ex.de) + '</div>' +
            '<div class="ex-ar">' + esc(ex.ar) + '</div>' + spk(ex.de) + '</div>';
        });
        h += '</div>';
        if (g.after) h += '<p class="grammar-after">' + g.after + '</p>';
        h += '</section>';
      }

      if ((l.vocab || []).length) {
        h += '<div class="section-title"><h2>كلمات الدرس</h2><span>' + N(l.vocab.length) + '</span></div>';
        h += '<div class="card vocab-list">';
        l.vocab.forEach(function (w) {
          h += '<div class="vocab-row"><div class="vocab-main">' + de(w.de) +
            (w.note ? '<div class="vocab-note">' + esc(w.note) + '</div>' : '') +
            '<div class="vocab-ar">' + esc(w.ar) + '</div></div>' + spk(w.de) + '</div>';
        });
        h += '</div>';
      }

      if ((l.phrases || []).length) {
        h += '<div class="section-title"><h2>جمل تفيدك</h2><span>' + N(l.phrases.length) + '</span></div>';
        h += '<div class="card ex-list">';
        l.phrases.forEach(function (p) {
          h += '<div class="ex-row"><div class="ex-main">' + de(p.de) + '</div><div class="ex-ar">' + esc(p.ar) + '</div>' + spk(p.de) + '</div>';
        });
        h += '</div>';
      }

      h += '<button class="btn btn-primary btn-block" style="margin-top:18px" data-act="lesson-ex">ابدأ التمارين (' + N(sess.questions.length) + ')</button>';
      return h;
    }

    /* ٤) التمارين + حلقة التصحيح */
    if (sess.qi >= sess.questions.length) {
      if (sess.redo.length) {
        sess.questions = sess.redo.slice();
        sess.redo = [];
        sess.qi = 0; sess.answered = false; sess.pick = -1; sess.pickText = ''; sess.writeWhy = '';
        h += '<div class="note-box">🔁 جولة تصحيح: هتعيد ' + N(sess.questions.length) + ' سؤال غلطت فيهم. الدرس مش بيتقفل غير لما تعديهم صح.</div>';
      } else {
        var total = sess.questions.length || 1;
        var score = Math.round((sess.firstRight / total) * 100);
        h += '<div class="result-card"><div class="score-ring" style="--p:' + score + '%"><b>' + N(score) + '</b></div>';
        h += '<h2>الدرس اتقفل ✅</h2>';
        h += '<p>' + N(sess.firstRight) + ' صح من أول مرة من ' + N(total) + ' · غلطت في ' + N(sess.errors) + ' وعدّيتهم.</p>';
        h += '<div class="result-actions">';
        var ls = level.lessons, idx = -1;
        ls.forEach(function (x, i) { if (x.id === l.id) idx = i; });
        var nxt = idx + 1 < ls.length ? ls[idx + 1] : null;
        if (nxt) h += '<button class="btn btn-primary btn-block" data-act="lesson" data-level="' + level.id + '" data-lesson="' + nxt.id + '">الدرس اللي بعده: ' + esc(nxt.title) + '</button>';
        else h += '<button class="btn btn-yellow btn-block" data-act="level" data-level="' + level.id + '">ارجع للمستوى</button>';
        h += '<button class="btn btn-ghost btn-block" data-act="review">راجع كلمات الدرس</button>';
        h += '</div></div>';
        return h;
      }
    }

    if (sess.qi < sess.questions.length) {
      var q = sess.questions[sess.qi];
      h += '<div class="progress-meta" style="margin-bottom:10px"><span>سؤال ' + N(sess.qi + 1) + ' من ' + N(sess.questions.length) + '</span><span>' + N(sess.firstRight) + ' صح من أول مرة</span></div>';
      h += '<div class="bar" style="margin-bottom:16px"><i style="width:' + Math.round((sess.qi / sess.questions.length) * 100) + '%"></i></div>';
      h += quizBlock(q, 'ex');
    }
    return h;
  }

  /* ---------------- SRS review ---------------- */
  function startReview() {
    var q = dueCards(20);
    if (!q.length) { toast('مفيش كروت مستنية — كل حاجة محفوظة 👌'); }
    review = { queue: q, i: 0, revealed: false, right: 0 };
    go({ name: 'review' });
  }

  function renderReview() {
    var h = topbar('مراجعة', 'اللي هتنساه، بنرجّعه لك');
    h += backRow('الرئيسية', 'home');
    if (!review) review = { queue: dueCards(20), i: 0, revealed: false, right: 0 };

    if (!review.queue.length) {
      h += '<div class="card"><h3>مفيش مراجعة دلوقتي</h3><p class="muted">الكروت بترجع لوحدها في وقتها. خلّص درس جديد وهتلاقي كروت مستنية.</p></div>';
      h += '<button class="btn btn-primary btn-block" data-act="home">ارجع للرئيسية</button>';
      return h;
    }
    if (review.i >= review.queue.length) {
      var total = review.queue.length;
      h += '<div class="result-card"><div class="score-ring" style="--p:' + Math.round((review.right / total) * 100) + '%"><b>' + N(total) + '</b></div>';
      h += '<h2>خلصت المراجعة ✅</h2>';
      h += '<p>' + N(total) + ' كارت. اللي قلت عليه «تاني» هيرجع لك بعد شوية، والباقي بعد أيام.</p>';
      h += '<div class="result-actions">';
      h += '<button class="btn btn-primary btn-block" data-act="home">ارجع للرئيسية</button>';
      h += '<button class="btn btn-ghost btn-block" data-act="review-again">مراجعة تانية</button>';
      h += '</div></div>';
      return h;
    }

    var w = review.queue[review.i];
    var c = progress.srs[cardKey(w.de)] || {};
    h += '<div class="progress-meta" style="margin-bottom:10px"><span>كارت ' + N(review.i + 1) + ' من ' + N(review.queue.length) + '</span><span>' + esc(w.level) + '</span></div>';
    h += '<div class="bar" style="margin-bottom:16px"><i style="width:' + Math.round((review.i / review.queue.length) * 100) + '%"></i></div>';
    h += '<div class="card srs-card">';
    h += '<div class="srs-word">' + de(w.de) + '</div>';
    h += '<div class="srs-speak">' + spk(w.de) + '</div>';
    if (review.revealed) {
      h += '<div class="srs-ar">' + esc(w.ar) + '</div>';
      if (w.note) h += '<div class="srs-note">' + esc(w.note) + '</div>';
      if (c.reps) h += '<div class="srs-meta">شفتها ' + N(c.seen || 1) + ' مرة · قعدتها ' + N(c.iv || 0) + ' يوم</div>';
      h += '<div class="srs-grades">';
      h += '<button class="grade g0" data-act="grade" data-q="0">تاني</button>';
      h += '<button class="grade g1" data-act="grade" data-q="1">صعب</button>';
      h += '<button class="grade g2" data-act="grade" data-q="2">كويس</button>';
      h += '<button class="grade g3" data-act="grade" data-q="3">سهل</button>';
      h += '</div>';
    } else {
      h += '<button class="btn btn-primary btn-block" style="margin-top:18px" data-act="reveal">اعرض المعنى</button>';
    }
    h += '</div>';
    return h;
  }

  /* ---------------- dialogues ---------------- */
  function renderDialogues(levelId) {
    var level = levelById(levelId) || COURSE[0];
    var list = window['DIALOGUES_' + level.id] || [];
    var h = topbar('حوارات ' + level.id, 'مواقف حقيقية');
    h += backRow('المسار', 'home');
    if (!list.length) {
      h += '<div class="card"><p>حوارات المستوى ده لسه بتتجهز.</p></div>';
      return h;
    }
    h += '<div class="section-title"><h2>مواقف</h2><span>' + N(list.length) + '</span></div>';
    h += '<div class="lesson-list">';
    list.forEach(function (d, i) {
      var done = progress.done[d.id];
      h += '<button class="lesson-row' + (done ? ' is-done' : '') + '" data-act="dialogue" data-level="' + level.id + '" data-id="' + d.id + '">' +
        '<span class="lesson-num">' + (done ? ICON.check : N(i + 1)) + '</span>' +
        '<span class="lesson-main"><span class="lesson-title">' + esc(d.title) + '</span>' +
        '<span class="lesson-goal">' + esc(d.scene) + '</span></span>' +
        '<span class="chev">' + ICON.chev + '</span></button>';
    });
    h += '</div>';
    return h;
  }

  function startDialogue(levelId, id) {
    var level = levelById(levelId);
    var list = window['DIALOGUES_' + levelId] || [];
    var d = null;
    list.forEach(function (x) { if (x.id === id) d = x; });
    if (!d) return;
    sess = { kind: 'dialogue', level: level, d: d, showAll: false, answered: false, pick: -1 };
    go({ name: 'dialogue', level: levelId, id: id });
  }

  function renderDialogue() {
    if (!sess || !sess.d) return renderHome();
    var d = sess.d, level = sess.level;
    var h = topbar(d.title, level.id + ' · حوار');
    h += backRow('الحوارات', 'dialogues', ' data-level="' + level.id + '"');
    h += '<div class="card dialogue-scene"><div class="scene-kicker">الموقف</div><p>' + esc(d.scene) + '</p></div>';

    h += '<div class="card dialogue">';
    (d.lines || []).forEach(function (ln, i) {
      var side = ln.who === 'A' ? 'left' : 'right';
      h += '<div class="bubble-wrap ' + side + '">';
      h += '<div class="bubble"><div class="bubble-de">' + de(ln.de) + '</div>';
      if (sess.showAll) h += '<div class="bubble-ar">' + esc(ln.ar) + '</div>';
      else h += '<button class="bubble-tap" data-act="reveal-line" data-i="' + i + '">اضغط للترجمة</button>';
      h += '<div class="bubble-ctl">' + spk(ln.de) + '</div>';
      h += '</div></div>';
    });
    h += '</div>';

    h += '<button class="btn btn-soft btn-block" data-act="toggle-tr" style="margin-bottom:14px">' + (sess.showAll ? 'خبّي الترجمة' : 'اظهر الترجمة كلها') + '</button>';

    if (d.q) {
      var q = d.q;
      h += '<div class="card quiz-card">';
      h += '<div class="quiz-kicker">سؤال فهم</div>';
      h += '<div class="quiz-q">' + esc(q.q) + '</div>';
      q.opts.forEach(function (opt, i) {
        var cls = 'opt';
        if (sess.answered) {
          if (i === q.a) cls += ' is-right';
          else if (i === sess.pick) cls += ' is-wrong';
        }
        h += '<button class="' + cls + '" data-act="dialogue-answer" data-i="' + i + '"><span class="key">' + 'أبجد'[i] + '</span><span class="' + (q.de ? 'de opt-de' : '') + '">' + esc(opt) + '</span></button>';
      });
      if (sess.answered) {
        var ok = sess.pick === q.a;
        h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✅ صح. ' : '❌ لأ، الصح: <b>' + esc(q.opts[q.a]) + '</b>. ') + (q.why ? esc(q.why) : '') + '</div>';
        h += '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="dialogues" data-level="' + level.id + '">خلصت الحوار</button>';
      }
      h += '</div>';
    }
    return h;
  }

  /* ---------------- pronunciation ---------------- */
  function renderPronList(levelId) {
    var level = levelById(levelId) || COURSE[0];
    var list = window['PRON_' + level.id] || [];
    var h = topbar('النطق ' + level.id, 'الأصوات اللي بتغلط فيها');
    h += backRow('المسار', 'home');
    if (!list.length) { h += '<div class="card"><p>تدريب النطق للمستوى ده لسه بيتجهز.</p></div>'; return h; }
    h += '<div class="lesson-list" style="margin-top:6px">';
    list.forEach(function (p, i) {
      var done = progress.pron[p.id];
      h += '<button class="lesson-row' + (done ? ' is-done' : '') + '" data-act="pron-open" data-level="' + level.id + '" data-id="' + p.id + '">' +
        '<span class="lesson-num">' + (done ? ICON.check : N(i + 1)) + '</span>' +
        '<span class="lesson-main"><span class="lesson-title">' + esc(p.title) + '</span>' +
        '<span class="lesson-goal">' + esc(p.focus) + '</span></span><span class="chev">' + ICON.chev + '</span></button>';
    });
    h += '</div>';
    return h;
  }

  function renderPron(levelId, id) {
    var list = window['PRON_' + levelId] || [], p = null;
    list.forEach(function (x) { if (x.id === id) p = x; });
    if (!p) return renderHome();
    var h = topbar(p.title, levelId + ' · نطق');
    h += backRow('تدريب النطق', 'pron', ' data-level="' + levelId + '"');

    h += '<div class="card pron-card"><div class="scene-kicker">الصوت</div><h3>' + esc(p.title) + '</h3><p>' + p.explain + '</p></div>';

    if ((p.pairs || []).length) {
      h += '<div class="section-title"><h2>فرّق بينهم</h2><span>' + N(p.pairs.length) + '</span></div>';
      h += '<div class="card">';
      p.pairs.forEach(function (pr) {
        h += '<div class="pair-row"><div class="pair"><span class="pair-w">' + de(pr.a) + '</span>' + spk(pr.a) + '</div>' +
          '<div class="pair-vs">مقابل</div>' +
          '<div class="pair"><span class="pair-w">' + de(pr.b) + '</span>' + spk(pr.b) + '</div></div>' +
          '<div class="pair-ar">' + esc(pr.ar) + '</div>';
      });
      h += '</div>';
    }

    h += '<div class="section-title"><h2>كرّر معايا</h2><span>' + N((p.items || []).length) + '</span></div>';
    h += '<div class="card">';
    (p.items || []).forEach(function (it) {
      h += '<div class="drill-row"><div class="drill-main"><div class="drill-de">' + de(it.de) + '</div>' +
        '<div class="drill-hint">' + esc(it.hint) + '</div></div>' + spk(it.de) +
        '<button class="mic-btn" data-act="record" data-text="' + esc(it.de) + '">' + ICON.mic + '</button></div>';
    });
    h += '</div>';
    h += '<button class="btn btn-primary btn-block" data-act="pron-done" data-level="' + levelId + '" data-id="' + id + '">خلصت التدريب</button>';
    h += '<div class="note-box lilac">المايك بيشتغل في Chrome وSafari. لو مش شغال عندك، اسمع الجملة بصوت عالي وكررها ٣ مرات — ده بيفرق فعلًا.</div>';
    return h;
  }

  /* ---------------- exams (Goethe-shaped practice) ---------------- */
  function renderExams() {
    var h = topbar('امتحانات', 'تدريب على شكل Goethe');
    h += backRow('الرئيسية', 'home');
    h += '<div class="note-box">دي نماذج تدريب على شكل امتحانات Goethe (Hören · Lesen · Schreiben · Sprechen)، مش امتحان رسمي ومعتمدة من معهد Goethe. الهدف إنك تتعوّد على الشكل والوقت.</div>';
    h += '<div class="lesson-list" style="margin-top:10px">';
    COURSE.forEach(function (lv) {
      var ex = window['EXAM_' + lv.id];
      var res = progress.exams[lv.id];
      var locked = !levelUnlocked(lv);
      h += '<button class="lesson-row' + (res ? ' is-done' : '') + (locked ? ' is-locked' : '') + '" data-act="exam" data-level="' + lv.id + '">' +
        '<span class="lesson-num">' + esc(lv.id) + '</span>' +
        '<span class="lesson-main"><span class="lesson-title">' + esc(ex ? ex.name : 'نموذج ' + lv.id) + '</span>' +
        '<span class="lesson-goal">' + (res ? 'آخر نتيجة: ' + N(res.total) + '٪' : (ex ? '٤ أقسام زي الامتحان' : 'بيتجهز')) + '</span></span>' +
        '<span class="chev">' + (locked ? ICON.lock : ICON.chev) + '</span></button>';
    });
    h += '</div>';
    return h;
  }

  function renderExamIntro(levelId) {
    var lv = levelById(levelId), ex = window['EXAM_' + levelId];
    var h = topbar('امتحان ' + levelId, 'على شكل Goethe');
    h += backRow('الامتحانات', 'exams');
    if (!ex) { h += '<div class="card"><p>نموذج المستوى ده لسه بيتجهز.</p></div>'; return h; }
    h += '<div class="card"><h3>' + esc(ex.name) + '</h3><p class="muted small">' + esc(ex.note || '') + '</p>';
    h += '<ul class="outline-list">';
    ex.sections.forEach(function (s) {
      h += '<li><b>' + esc(s.title) + '</b> — ' + N(s.minutes) + ' دقيقة</li>';
    });
    h += '</ul>';
    h += '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="exam-start" data-level="' + levelId + '">ابدأ الامتحان</button>';
    h += '</div>';
    return h;
  }

  function startExam(levelId) {
    var lv = levelById(levelId), ex = window['EXAM_' + levelId];
    if (!ex) return;
    sess = { kind: 'exam', level: lv, exam: ex, si: 0, answers: {}, taskDone: {}, results: {}, deadline: 0 };
    go({ name: 'exam', level: levelId });
    startSection();
  }

  function startSection() {
    var s = sess.exam.sections[sess.si];
    sess.deadline = Date.now() + s.minutes * 60000;
    if (window.__timer) clearInterval(window.__timer);
    window.__timer = setInterval(tick, 1000);
    tick();
  }
  function tick() {
    var el = document.getElementById('timer');
    if (!el || !sess || sess.kind !== 'exam') { if (window.__timer) clearInterval(window.__timer); return; }
    var left = Math.max(0, sess.deadline - Date.now());
    var m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    el.textContent = N(m) + ':' + N(('0' + s).slice(-2));
    el.classList.toggle('is-low', left < 60000);
    if (left <= 0) { clearInterval(window.__timer); finishSection(); }
  }

  function renderExam() {
    if (!sess || sess.kind !== 'exam') return renderExams();
    var s = sess.exam.sections[sess.si];
    var h = topbar('امتحان ' + sess.level.id, s.title);
    h += '<div class="exam-head"><div class="exam-sec">قسم ' + N(sess.si + 1) + ' من ' + N(sess.exam.sections.length) + '</div>' +
      '<div class="timer" id="timer">--:--</div></div>';

    if (s.intro) h += '<div class="note-box">' + esc(s.intro) + '</div>';

    if (s.skill === 'writing' || s.skill === 'speaking') {
      (s.tasks || s.prompts || []).forEach(function (t, i) {
        h += '<div class="card task-card">';
        h += '<div class="quiz-kicker">' + (s.skill === 'writing' ? 'مهمة كتابة' : 'مهمة كلام') + ' ' + N(i + 1) + '</div>';
        h += '<p>' + esc(t.ar) + '</p>';
        if (t.de) h += '<div class="task-de">' + de(t.de) + '</div>';
        if (s.skill === 'writing') {
          h += '<textarea class="task-input" rows="4" placeholder="اكتب هنا بالألماني…"></textarea>';
        } else {
          h += '<div class="task-model"><button class="btn btn-soft btn-sm" data-act="model" data-si="' + sess.si + '" data-i="' + i + '">شوف الإجابة النموذجية</button>' +
            '<div class="model-box" id="model-' + i + '" hidden></div>' + spk(t.model || '') + '</div>';
        }
        h += '<label class="check"><input type="checkbox" data-act="task-check" data-si="' + sess.si + '" data-i="' + i + '"> عملتها</label>';
        h += '</div>';
      });
      h += '<button class="btn btn-primary btn-block" data-act="exam-next">' + (sess.si + 1 < sess.exam.sections.length ? 'القسم اللي بعده' : 'شوف النتيجة') + '</button>';
      return h;
    }

    h += '<div class="card">';
    (s.items || []).forEach(function (it, i) {
      var pick = sess.answers[sess.si + ':' + i];
      h += '<div class="exam-item">';
      h += '<div class="quiz-q">' + N(i + 1) + '. ' + esc(it.q) + '</div>';
      if (it.passage) h += '<div class="passage">' + esc(it.passage) + '</div>';
      if (it.audio) h += '<div class="quiz-audio">' + spk(it.audio) + '</div>';
      it.opts.forEach(function (opt, oi) {
        h += '<button class="opt' + (pick === oi ? ' is-pick' : '') + '" data-act="exam-answer" data-si="' + sess.si + '" data-i="' + i + '" data-o="' + oi + '">' +
          '<span class="key">' + 'أبجد'[oi] + '</span><span class="' + (it.de ? 'de opt-de' : '') + '">' + esc(opt) + '</span></button>';
      });
      h += '</div>';
    });
    h += '</div>';
    h += '<button class="btn btn-primary btn-block" data-act="exam-next">' + (sess.si + 1 < sess.exam.sections.length ? 'القسم اللي بعده' : 'شوف النتيجة') + '</button>';
    return h;
  }

  function finishSection() {
    if (!sess || sess.kind !== 'exam') return;
    var s = sess.exam.sections[sess.si];
    var c = 0, t = 0;
    (s.items || []).forEach(function (it, i) {
      t++;
      if (sess.answers[sess.si + ':' + i] === it.a) c++;
    });
    sess.results[s.skill] = { c: c, t: t };
    if (t) addSkill(sess.level.id, s.skill, c / t >= 0.6);
    if (window.__timer) clearInterval(window.__timer);
  }

  function nextSection() {
    finishSection();
    if (sess.si + 1 < sess.exam.sections.length) {
      sess.si++;
      render();
      startSection();
    } else {
      renderExamResult();
    }
  }

  function renderExamResult() {
    var h = topbar('نتيجة الامتحان', sess.level.id);
    var rows = '', cAll = 0, tAll = 0;
    SKILLS.forEach(function (sk) {
      var r = sess.results[sk.id];
      if (!r || !r.t) return;
      cAll += r.c; tAll += r.t;
      var pct = Math.round((r.c / r.t) * 100);
      rows += '<div class="skill-row"><div class="skill-head"><span>' + sk.icon + ' ' + sk.ar + '</span><b>' + N(pct) + '٪</b></div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    });
    var total = tAll ? Math.round((cAll / tAll) * 100) : 0;
    progress.exams[sess.level.id] = { total: total, at: Date.now() };
    save();
    h += '<div class="result-card"><div class="score-ring" style="--p:' + total + '%"><b>' + N(total) + '</b></div>';
    h += '<h2>' + (total >= 60 ? 'شكل حلو 👏' : 'محتاج جولة كمان') + '</h2>';
    h += '<p class="muted">ده تدريب على شكل الامتحان، مش نتيجة رسمية. ' + N(cAll) + ' صح من ' + N(tAll) + ' في الأقسام اللي فيها تصحيح.</p>';
    h += '</div>';
    h += '<div class="card">' + rows + '<div class="note-box lilac" style="margin-top:12px">الكتابة والكلام مش بيتصححوا آليًا. قيّم نفسك من الإجابات النموذجية، وده اللي بيبني مهارة حقيقية.</div></div>';
    h += '<button class="btn btn-primary btn-block" data-act="exam-start" data-level="' + sess.level.id + '">جرّب تاني</button>';
    h += '<button class="btn btn-ghost btn-block" data-act="exams">كل الامتحانات</button>';
    sess = null;
    return h;
  }

  /* ---------------- قعدة مع ألماني ---------------- */
  function startCheck(levelId) {
    var lv = levelById(levelId);
    var ex = window['EXAM_' + levelId];
    var sec = null;
    if (ex) ex.sections.forEach(function (s) { if (s.skill === 'listening') sec = s; });
    if (!sec) { toast('القعدة للمستوى ده لسه بتتجهز'); return; }
    sess = { kind: 'check', level: lv, items: shuffle(sec.items).slice(0, 8), i: 0, right: 0, answered: false, pick: -1 };
    go({ name: 'check', level: levelId });
  }

  function renderCheck() {
    if (!sess || sess.kind !== 'check') return renderHome();
    var lv = sess.level;
    var h = topbar('قعدة مع ألماني', lv.id + ' · فهم سماعي');
    h += backRow('المسار', 'home');
    if (sess.i >= sess.items.length) {
      var pct = Math.round((sess.right / sess.items.length) * 100);
      var verdict = pct >= 75 ? 'فاهم كويس — تقدر تقعد مع ألماني في مواضيع بسيطة زي دي.'
        : pct >= 50 ? 'فاهم نص الكلام. كرر الحوارات والاستماع قبل ما تعدي المستوى.'
        : 'لسه محتاج تدريب سماع. ابدأ بالحوارات وسمع كل جملة مرتين.';
      progress.exams['check-' + lv.id] = { total: pct, at: Date.now() };
      save();
      h += '<div class="result-card"><div class="score-ring" style="--p:' + pct + '%"><b>' + N(sess.right) + '/' + N(sess.items.length) + '</b></div>';
      h += '<h2>' + (pct >= 75 ? 'قعدة ناجحة 👏' : 'محتاج كمان شوية') + '</h2>';
      h += '<p>' + esc(verdict) + '</p></div>';
      h += '<button class="btn btn-primary btn-block" data-act="check" data-level="' + lv.id + '">قعدة تانية</button>';
      h += '<button class="btn btn-ghost btn-block" data-act="dialogues" data-level="' + lv.id + '">ارجع للحوارات</button>';
      return h;
    }
    var it = sess.items[sess.i];
    h += '<div class="progress-meta" style="margin-bottom:10px"><span>سؤال ' + N(sess.i + 1) + ' من ' + N(sess.items.length) + '</span><span>' + N(sess.right) + ' صح</span></div>';
    h += '<div class="bar" style="margin-bottom:16px"><i style="width:' + Math.round((sess.i / sess.items.length) * 100) + '%"></i></div>';
    h += '<div class="card quiz-card">';
    h += '<div class="quiz-kicker">اسمع من غير ما تشوف النص — زي الكلام الحقيقي</div>';
    h += '<div class="quiz-q">' + esc(it.q) + '</div>';
    h += '<div class="quiz-audio">' + spk(it.audio) + '</div>';
    it.opts.forEach(function (opt, i) {
      var cls = 'opt';
      if (sess.answered) { if (i === it.a) cls += ' is-right'; else if (i === sess.pick) cls += ' is-wrong'; }
      h += '<button class="' + cls + '" data-act="check-answer" data-i="' + i + '"><span class="key">' + 'أبجد'[i] + '</span><span>' + esc(opt) + '</span></button>';
    });
    if (sess.answered) {
      var ok = sess.pick === it.a;
      h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✅ صح. ' : '❌ لأ. ') + 'النص: <b>' + esc(it.audio) + '</b></div>';
      h += '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="check-next">' + (sess.i + 1 < sess.items.length ? 'اللي بعده' : 'النتيجة') + '</button>';
    }
    h += '</div>';
    return h;
  }

  /* ---------------- level test ---------------- */
  function startTest(levelId) {
    var lv = levelById(levelId);
    var pool = [];
    (lv.lessons || []).forEach(function (l) {
      (l.exercises || []).forEach(function (e) { pool.push(e); });
    });
    var qs = shuffle(pool).slice(0, 12);
    sess = { kind: 'test', level: lv, questions: qs, qi: 0, right: 0, answered: false, pick: -1 };
    go({ name: 'test', level: levelId });
  }

  function renderTest() {
    if (!sess || sess.kind !== 'test') return renderHome();
    var level = sess.level;
    var h = topbar('اختبار ' + level.id, '١٢ سؤال · النجاح ٨٠٪');
    h += backRow('رجوع للمستوى', 'level', ' data-level="' + level.id + '"');
    if (sess.qi >= sess.questions.length) {
      var score = Math.round((sess.right / sess.questions.length) * 100);
      var passed = score >= PASS * 100;
      var next = COURSE[levelIndex(level.id) + 1];
      h += '<div class="result-card"><div class="score-ring" style="--p:' + score + '%"><b>' + N(score) + '</b></div>';
      h += '<h2>' + (passed ? 'عدّيت! 🎉' : 'لسه محتاج مرة كمان') + '</h2>';
      h += '<p>' + N(sess.right) + ' صح من ' + N(sess.questions.length) + '. ' +
        (passed ? (next ? 'المستوى ' + next.id + ' اتفتح.' : 'مبروك — خلّصت المسار كله من A1 لـ C2 🎓') : 'لازم ١٠ صح من ١٢ عشان تفتح ' + (next ? next.id : 'اللي بعده') + '.') + '</p>';
      h += '<div class="result-actions">';
      if (passed && next) h += '<button class="btn btn-primary btn-block" data-act="level" data-level="' + next.id + '">افتح ' + esc(next.id) + ' — ' + esc(next.title) + '</button>';
      if (passed && !next) h += '<button class="btn btn-yellow btn-block" data-act="home">ارجع للمسار — الكورس خلص 🎉</button>';
      h += '<button class="btn btn-ghost btn-block" data-act="test" data-level="' + level.id + '">' + (passed ? 'أعيد الاختبار' : 'جرّب تاني') + '</button>';
      h += '<button class="btn btn-ghost btn-block" data-act="level" data-level="' + level.id + '">ارجع للدروس</button>';
      if (passed) {
        h += '<div class="note-box" style="text-align:start">عدّيت المستوى — دلوقتي المهم تعرف اللي اتغيّر فعلًا. اختبار المستوى هيوريك مستواك في كل مهارة، وهل أخطاءك القديمة بتقفل ولا لسه.</div>';
        h += '<button class="btn btn-primary btn-block" data-act="diag-start">أعد اختبار المستوى</button>';
      }
      h += '</div></div>';
      return h;
    }
    var q = sess.questions[sess.qi];
    h += '<div class="progress-meta" style="margin-bottom:10px"><span>سؤال ' + N(sess.qi + 1) + ' من ' + N(sess.questions.length) + '</span><span>' + N(sess.right) + ' صح</span></div>';
    h += '<div class="bar" style="margin-bottom:16px"><i style="width:' + Math.round((sess.qi / sess.questions.length) * 100) + '%"></i></div>';
    h += '<div class="card quiz-card"><div class="quiz-q">' + esc(q.q) + '</div>';
    q.opts.forEach(function (opt, i) {
      var cls = 'opt';
      if (sess.answered) { if (i === q.a) cls += ' is-right'; else if (i === sess.pick) cls += ' is-wrong'; }
      h += '<button class="' + cls + '" data-act="answer" data-i="' + i + '"><span class="key">' + 'أبجد'[i] + '</span><span class="' + (q.de ? 'de opt-de' : '') + '">' + esc(opt) + '</span></button>';
    });
    if (sess.answered) {
      var ok = sess.pick === q.a;
      h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✅ صح. ' : '❌ لأ، الصح: <b>' + esc(q.opts[q.a]) + '</b>. ') + (q.why ? esc(q.why) : '') + '</div>';
      h += '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="nextq">' + (sess.qi + 1 < sess.questions.length ? 'السؤال اللي بعده' : 'شوف النتيجة') + '</button>';
    }
    h += '</div>';
    return h;
  }

  /* ---------------- progress (honest skills) ---------------- */

  /* ---------------- diagnostic ---------------- */
  function renderDiagIntro() {
    var h = topbar('اختبار المستوى', 'دقيق، ومبني على إجاباتك');
    h += backRow('الرئيسية', 'home');
    var d = window.DIAG;
    h += '<div class="card"><h3>اختبار واحد، خريطة كاملة</h3>' +
      '<p class="muted small">' + N(d.items.length) + ' سؤال في ست مهارات: استماع، قراءة، قواعد، كلمات، كتابة، وكلام. بياخد حوالي ' + N(d.minutes) + ' دقيقة لو ركزت.</p>' +
      '<p class="muted small" style="margin-top:8px">' + esc(d.note) + '</p>' +
      '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="diag-start">ابدأ الاختبار</button></div>';
    h += '<div class="card"><h3>بيطلعلك إيه؟</h3><ul class="outline-list">' +
      '<li>مستواك في كل مهارة لوحده (مش رقم واحد مبهم).</li>' +
      '<li>قايمة أخطائك بأسمائها، وكل خطأ معاه الدليل من إجابتك.</li>' +
      '<li>الخطأ بيفضل مفتوح لحد ما تنتجه صح ٣ مرات متفرقة.</li></ul></div>';
    return h;
  }

  function renderDiag() {
    if (!sess || sess.kind !== 'diag') return renderDiagIntro();
    var items = window.DIAG.items, it = items[sess.i];
    var h = topbar('اختبار المستوى', 'سؤال ' + N(sess.i + 1) + ' من ' + N(items.length));
    h += '<div class="progress-meta" style="margin-bottom:10px"><span>' + esc((it && it.skill) ? it.skill : '') + '</span><span>' + N(Math.round((sess.i / items.length) * 100)) + '٪</span></div>';
    h += '<div class="bar" style="margin-bottom:14px"><i style="width:' + Math.round((sess.i / items.length) * 100) + '%"></i></div>';
    h += '<div class="card quiz-card">';
    if (it.passage) h += '<div class="passage">' + esc(it.passage) + '</div>';
    if (it.audio) h += '<div class="quiz-audio">' + spk(it.audio) + '</div>';
    if (it.say) h += '<div class="sf-de">' + de(it.say) + '</div>';
    h += '<div class="quiz-q">' + esc(it.q) + '</div>';
    if (it.write) {
      h += '<input class="write-in de" id="write-in" type="text" dir="ltr" placeholder="Schreib die Antwort…"' + (sess.answered ? ' disabled value="' + esc(sess.pickText || '') + '"' : '') + '>';
      if (!sess.answered) h += '<button class="btn btn-primary btn-block" style="margin-top:10px" data-act="diag-write">صحّح</button>';
    } else if (it.say) {
      h += '<div class="sf-ctl"><button class="mic-btn" data-act="record" data-text="' + esc(it.say) + '">' + ICON.mic + '</button>' + spk(it.say) + '</div>';
      if (!sess.answered) h += '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="diag-say">قلتها — كمّل</button>';
    } else {
      (it.opts || []).forEach(function (opt, i) {
        var cls = 'opt';
        if (sess.answered) {
          if (i === it.a) cls += ' is-right';
          else if (i === sess.pick) cls += ' is-wrong';
        }
        h += '<button class="' + cls + '" data-act="diag-answer" data-i="' + i + '"><span class="key">' + 'أبجد'[i] + '</span><span class="' + (it.de ? 'de opt-de' : '') + '">' + esc(opt) + '</span></button>';
      });
    }
    if (sess.answered) {
      var ok = sess.pick === it.a;
      if (!it.say) {
        h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✅ صح. ' : '❌ غلط. ') + (it.why ? esc(it.why) : '') + '</div>';
      }
      h += '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="diag-next">' + (sess.i + 1 >= items.length ? 'شوف النتيجة' : 'اللي بعده') + '</button>';
    }
    h += '</div>';
    return h;
  }

  function diagFinish() {
    var items = window.DIAG.items;
    var bySkill = {};
    items.forEach(function (it) {
      var a = sess.answers[it.id];
      if (a === undefined || a === null) return;
      if (it.say) return;
      bySkill[it.skill] = bySkill[it.skill] || {};
      var lv = it.level;
      bySkill[it.skill][lv] = bySkill[it.skill][lv] || { ok: 0, n: 0 };
      bySkill[it.skill][lv].n++;
      if (a === it.a) bySkill[it.skill][lv].ok++;
    });
    var levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    var out = {};
    Object.keys(bySkill).forEach(function (sk) {
      var best = 'تحت A1';
      levels.forEach(function (lv) {
        var cell = bySkill[sk][lv];
        if (cell && cell.n && cell.ok / cell.n >= 0.67) best = lv;
      });
      out[sk] = best;
    });
    /* errors with evidence */
    items.forEach(function (it) {
      var a = sess.answers[it.id];
      if (a === undefined || a === null) return;
      var right = it.say ? true : (a === it.a);
      var code = it.err || tagErr(it);
      if (!right && code) noteError(code, false, it.q);
      else if (right && code) noteError(code, true);
    });
    var prev = progress.diag && progress.diag.skills ? progress.diag.skills : null;
    progress.diag = { at: Date.now(), skills: out, prev: prev, count: items.length };
    save();
    go({ name: 'diag-result' });
  }

  function renderDiagResult() {
    var d = progress.diag || { skills: {} };
    var names = { listening: 'الاستماع', reading: 'القراءة', grammar: 'القواعد', vocab: 'الكلمات', writing: 'الكتابة', speaking: 'الكلام' };
    var prevS = d.prev || null;
    var LVORDER = ['تحت A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    var h = topbar('نتيجة اختبار المستوى', prevS ? 'بعد الاختبار التاني' : 'خريطة مهاراتك');
    h += backRow('الرئيسية', 'home');
    h += '<div class="card"><h3>مستواك في كل مهارة</h3>';
    Object.keys(names).forEach(function (k) {
      var v = d.skills[k];
      if (!v) return;
      var move = '';
      if (prevS && prevS[k] && prevS[k] !== v) {
        var a1 = LVORDER.indexOf(prevS[k]), b1 = LVORDER.indexOf(v);
        move = b1 > a1 ? ' <span class="cando-state ok">↑ من ' + esc(prevS[k]) + '</span>' : (b1 < a1 ? ' <span class="cando-state mid">↓ من ' + esc(prevS[k]) + '</span>' : '');
      }
      h += '<div class="skill-row"><div class="skill-head"><span>' + esc(names[k]) + '</span><b>' + esc(v) + move + '</b></div></div>';
    });
    if (d.skills && d.skills.speaking === undefined) {
      h += '<div class="skill-row"><div class="skill-head"><span>الكلام</span><b>عينة</b></div></div>';
    }
    h += '<p class="muted small" style="margin-top:10px">التقدير مبني على أسئلة بمستويات مختلفة. «تحت A1» يعني محتاج تبدأ من الحروف، ومش عيب — دي نقطة البداية الحقيقية.</p></div>';

    var errs = openErrors();
    h += '<div class="card"><h3>أخطاؤك بالأسماء</h3>';
    if (!errs.length) {
      h += '<p class="muted small">مفيش أخطاء متكررة في الاختبار ده. لو لسه بتبدأ، الأخطاء هتظهر في الدروس.</p>';
    } else {
      errs.forEach(function (e) {
        h += '<div class="trap-box" style="background:var(--red-soft);border:0"><b>' + esc(e.def ? e.def.ar : e.code) + '</b>' +
          '<div class="small" style="margin-top:4px">' + (e.def ? e.def.fix : '') + '</div>' +
          (e.ev.length ? '<div class="muted small" style="margin-top:6px">الدليل: ' + esc(e.ev[0]) + '</div>' : '') + '</div>';
      });
    }
    h += '</div>';
    h += '<button class="btn btn-primary btn-block" data-act="mistakes">أخطائي — تابعها</button>';
    h += '<button class="btn btn-ghost btn-block" style="margin-top:8px" data-act="diag-start">أعد الاختبار</button>';
    return h;
  }

  function renderMistakes() {
    var errs = openErrors();
    var all = progress.errors || {};
    var closed = 0, seen = 0;
    Object.keys(all).forEach(function (k) {
      if (!all[k].hits) return;
      seen++;
      if (all[k].cleared) closed++;
    });
    var h = topbar('أخطائي', 'اللي لسه بيتكرر عليك');
    h += backRow('الرئيسية', 'home');
    h += '<div class="card"><div class="stat-grid">' +
      '<div class="stat"><b>' + N(errs.length) + '</b><span>خطأ مفتوح</span></div>' +
      '<div class="stat"><b>' + N(closed) + '</b><span>خطأ اتقفل</span></div>' +
      '<div class="stat"><b>' + N(seen) + '</b><span>مرصود</span></div>' +
      '</div><p class="muted small" style="margin-top:10px">الخطأ بيتقفل لما تنتجه صح ٣ مرات متفرقة. لو غلطت فيه تاني بيرجع مفتوح.</p></div>';
    if (!errs.length) {
      h += '<div class="card"><p class="muted small">مفيش أخطاء مفتوحة دلوقتي. اعمل اختبار المستوى أو ابدأ درس وهنرصد اللي بيتكرر.</p></div>';
    } else {
      errs.forEach(function (e) {
        h += '<div class="card"><div class="cando-head"><b>' + esc(e.def ? e.def.ar : e.code) + '</b>' +
          '<span class="cando-state mid">' + N(e.hits) + ' مرة</span></div>' +
          '<p class="small">' + (e.def ? e.def.fix : '') + '</p>' +
          (e.ev.length ? '<p class="muted small" style="margin-top:6px">آخر دليل: ' + esc(e.ev[0]) + '</p>' : '') +
          '<div class="progress-wrap" style="margin-top:10px"><div class="progress-meta"><span>نحو الإغلاق</span><span>' + N(e.streak) + ' / ٣</span></div><div class="bar"><i style="width:' + Math.min(100, (e.streak / 3) * 100) + '%"></i></div></div>' +
          '</div>';
      });
    }
    return h;
  }

  function renderProgress() {
    var h = topbar('تقدمي', 'اللي بتقدر تعمله فعلًا');
    h += backRow('الرئيسية', 'home');
    h += '<div class="card"><h3>المهارات</h3><p class="muted small">النسب دي من إجاباتك الحقيقية في التمارين والحوارات والامتحانات — مش من دروس اتفتحت.</p>';
    var any = false;
    COURSE.forEach(function (lv) {
      var rows = '';
      SKILLS.forEach(function (sk) {
        var p = skillPct(lv.id, sk.id);
        if (p === null) return;
        any = true;
        rows += '<div class="skill-row"><div class="skill-head"><span>' + sk.icon + ' ' + sk.ar + '</span><b>' + N(p) + '٪</b></div><div class="bar"><i style="width:' + p + '%"></i></div></div>';
      });
      if (rows) h += '<div class="skill-block"><div class="skill-level">' + esc(lv.id) + ' — ' + esc(lv.title) + '</div>' + rows + '</div>';
    });
    if (!any) h += '<p class="muted">لسه مفيش بيانات. ابدأ درس وهتلاقي الأرقام بتتحرك.</p>';
    h += '</div>';

    var srs = progress.srs || {};
    var known = 0, learning = 0, total = allWords().length;
    Object.keys(srs).forEach(function (k) {
      if (srs[k].iv >= 7) known++; else if (srs[k].seen) learning++;
    });
    h += '<div class="card"><h3>الكلمات</h3>' +
      '<div class="stat-grid">' +
      '<div class="stat"><b>' + N(known) + '</b><span>محفوظة</span></div>' +
      '<div class="stat"><b>' + N(learning) + '</b><span>بتتثبت</span></div>' +
      '<div class="stat"><b>' + N(dueCards().length) + '</b><span>مستنية مراجعة</span></div>' +
      '<div class="stat"><b>' + N(total) + '</b><span>إجمالي الكلمات</span></div>' +
      '</div></div>';

    var canDo = window['CANDO'] || {};
    var canRows = '';
    COURSE.forEach(function (lv) {
      var list = canDo[lv.id];
      if (!list || !list.length) return;
      var passed = !!progress.tests[lv.id];
      var started = doneCount(lv) > 0;
      var state = passed ? 'مكتمل' : (started ? 'شغال عليه' : 'لسه');
      canRows += '<div class="cando-block"><div class="cando-head"><b>' + esc(lv.id) + '</b><span class="cando-state ' + (passed ? 'ok' : started ? 'mid' : '') + '">' + state + '</span></div><ul class="outline-list">';
      list.forEach(function (c) { canRows += '<li>' + esc(c) + '</li>'; });
      canRows += '</ul></div>';
    });
    if (canRows) h += '<div class="card"><h3>بتقدر تعمل إيه</h3>' + canRows + '</div>';
    return h;
  }

  /* ---------------- settings ---------------- */
  function openSettings() {
    var sheet = document.getElementById('sheet');
    sheet.querySelector('.sheet-title').textContent = 'الإعدادات';
    var vs = voices().filter(function (v) { return /^de/i.test(v.lang); });
    var vname = tts.voice ? tts.voice.name : (pickVoice() ? pickVoice().name : 'مفيش صوت ألماني متاح');
    sheet.querySelector('.sheet-body').innerHTML =
      '<p><b>سرعة النطق العادية:</b> ' + (progress.rate >= 1 ? 'عادي' : 'بطيء') + '</p>' +
      '<button class="btn btn-soft btn-block" style="margin:8px 0 14px" data-act="speed">غيّر لـ ' + (progress.rate >= 1 ? 'بطيء' : 'عادي') + '</button>' +
      '<p><b>الصوت المستخدم:</b> ' + esc(vname) + '</p>' +
      '<p class="muted small">' + N(vs.length) + ' صوت ألماني متاح على الجهاز. جودة النطق من نظام الموبايل نفسه.</p>' +
      '<p style="margin-top:14px"><b>تثبيت على الموبايل:</b></p>' +
      '<ol><li>افتح اللينك في Chrome.</li><li>دوس على النقط التلاتة.</li><li>اختار «إضافة إلى الشاشة الرئيسية».</li></ol>' +
      '<p style="margin-top:12px"><b>تقدمك:</b> ' + N(overallPct()) + '٪ من الكورس · ' + N(Object.keys(progress.done).length) + ' درس مكتمل</p>' +
      '<button class="btn btn-ghost btn-block" style="margin-top:12px;color:var(--red)" data-act="reset">امسح التقدم وابدأ من الأول</button>';
    sheet.hidden = false;
  }

  /* ---------------- microphone compare ---------------- */
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[äÄ]/g, 'a').replace(/[öÖ]/g, 'o').replace(/[üÜ]/g, 'u').replace(/ß/g, 'ss')
      .replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function listen(target) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('المايك مش مدعوم في المتصفح ده — اسمع وكرر بصوت عالي'); return; }
    var rec = new SR();
    rec.lang = 'de-DE';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    toast('اتكلم دلوقتي…');
    rec.onresult = function (e) {
      var said = e.results[0][0].transcript || '';
      var a = norm(said).split(' '), b = norm(target).split(' ');
      var hit = b.filter(function (w) { return a.indexOf(w) >= 0; }).length;
      var pct = Math.round((hit / Math.max(1, b.length)) * 100);
      if (pct >= 70) toast('كويس جدًا — ' + N(pct) + '٪ مطابق 👍');
      else toast('سمعت: «' + said + '» — حاول تاني، ركّز على الصوت');
    };
    rec.onerror = function () { toast('المايك مش شغال — اسمح بالوصول للمايك'); };
    try { rec.start(); } catch (e) {}
  }

  /* ---------------- router ---------------- */

  /* ---------------- error tracking (the spine) ---------------- */
  var ERR_RULES = [
    { re: /\bmit\b|\bvon\b|\bbei\b|\bnach\b|\baus\b|\bzu\b|\bseit\b/i, code: 'dat_mit' },
    { re: /\bden\b/i, code: 'akk_den' },
    { re: /weil|dass\b|obwohl|damit|wenn\b/i, code: 'verb_end' },
    { re: /Partizip|gegessen|gefahren|gemacht|gesprochen|hatte|bin ich/i, code: 'partizip' },
    { re: /Adj|heiße Kaffee|gute|guten|kleine|große/i, code: 'adj_end' },
    { re: /Konjunktiv|Könnten|hätte|würde/i, code: 'konj2' },
    { re: /warten|denken an|interessieren|abhängen/i, code: 'prep_verb' },
    { re: /Umlaut|ä|ö|ü/i, code: 'umlaut' },
    { re: /\bie\b|\bei\b|Liebe|Wein|Zeit/i, code: 'ie_ei' },
    { re: /\bch\b|Buch|ich\b/i, code: 'ch_sound' },
    { re: /Tür|Tisch|Fenster|Mädchen|der |die |das /i, code: 'gender' },
    { re: /Heute|Morgen|Verb|Position|arbeite ich/i, code: 'v2' },
    { re: /kein|nicht/i, code: 'neg' }
  ];
  function tagErr(q) {
    if (!q) return null;
    if (q.err) return q.err;
    var blob = (q.q || '') + ' ' + ((q.opts || []).join(' '));
    for (var i = 0; i < ERR_RULES.length; i++) {
      if (ERR_RULES[i].re.test(blob)) return ERR_RULES[i].code;
    }
    return null;
  }
  function noteError(code, ok, evidence) {
    if (!code) return;
    var e = progress.errors[code] || { hits: 0, streak: 0, cleared: false, ev: [] };
    if (ok) {
      e.streak = (e.streak || 0) + 1;
      if (e.streak >= 3) e.cleared = true;
    } else {
      e.hits = (e.hits || 0) + 1;
      e.streak = 0;
      e.cleared = false;
      if (evidence && e.ev.indexOf(evidence) === -1) e.ev = [evidence].concat(e.ev).slice(0, 3);
    }
    e.last = Date.now();
    progress.errors[code] = e;
    save();
  }
  function openErrors() {
    var out = [];
    Object.keys(progress.errors || {}).forEach(function (k) {
      var e = progress.errors[k];
      if (e.hits > 0 && !e.cleared) out.push({ code: k, hits: e.hits, streak: e.streak || 0, ev: e.ev || [], def: (window.ERRORS || {})[k] || null });
    });
    out.sort(function (a, b) { return b.hits - a.hits; });
    return out;
  }

  function go(v) { view = v; render(); window.scrollTo(0, 0); }

  function render() {
    var html = '';
    if (view.name === 'home') html = renderHome();
    else if (view.name === 'level') html = renderLevel(view.level);
    else if (view.name === 'lesson') html = renderLesson();
    else if (view.name === 'test') html = renderTest();
    else if (view.name === 'review') html = renderReview();
    else if (view.name === 'dialogues') html = renderDialogues(view.level);
    else if (view.name === 'dialogue') html = renderDialogue();
    else if (view.name === 'pron') html = renderPronList(view.level);
    else if (view.name === 'pron-open') html = renderPron(view.level, view.id);
    else if (view.name === 'exams') html = renderExams();
    else if (view.name === 'exam-intro') html = renderExamIntro(view.level);
    else if (view.name === 'exam') html = renderExam();
    else if (view.name === 'exam-result') html = renderExamResult();
    else if (view.name === 'check') html = renderCheck();
    else if (view.name === 'progress') html = renderProgress();
    else if (view.name === 'diag-intro') html = renderDiagIntro();
    else if (view.name === 'diag') html = renderDiag();
    else if (view.name === 'diag-result') html = renderDiagResult();
    else if (view.name === 'mistakes') html = renderMistakes();
    else html = renderHome();
    var appEl = document.getElementById('app');
    appEl.innerHTML = html;
    appEl.classList.remove('view-in');
    void appEl.offsetWidth;
    appEl.classList.add('view-in');
    if (view.name === 'exam') tick();
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var lv = el.getAttribute('data-level');

    if (act === 'say') { speak(el.getAttribute('data-text'), false); return; }
    if (act === 'say-slow') { speak(el.getAttribute('data-text'), true); return; }
    if (act === 'record') { listen(el.getAttribute('data-text')); return; }
    if (act === 'settings') { openSettings(); return; }
    if (act === 'home') { sess = null; go({ name: 'home' }); return; }
    if (act === 'scroll-levels') { var t = document.getElementById('levels'); if (t) t.scrollIntoView({ behavior: 'smooth' }); return; }
    if (act === 'level') { go({ name: 'level', level: lv }); return; }
    if (act === 'locked-level') { toast('المستوى ده مقفول — عدّي اختبار اللي قبله الأول.'); return; }
    if (act === 'lesson') { startLesson(lv, el.getAttribute('data-lesson')); return; }
    if (act === 'start-gate') { sess.step = sess.gate.length ? 'gate' : 0; sess.gi = 0; render(); window.scrollTo(0, 0); return; }
    if (act === 'lesson-ex') { sess.step = 1; render(); window.scrollTo(0, 0); return; }
    if (act === 'test-locked') { toast('خلّص دروس المستوى الأول.'); return; }
    if (act === 'test') { startTest(lv); return; }
    if (act === 'review') { startReview(); return; }
    if (act === 'review-again') { startReview(); return; }
    if (act === 'reveal') { review.revealed = true; render(); return; }
    if (act === 'grade') {
      var w = review.queue[review.i];
      gradeWord(w.de, +el.getAttribute('data-q'));
      if (+el.getAttribute('data-q') >= 2) review.right++;
      review.i++; review.revealed = false; render(); window.scrollTo(0, 0);
      return;
    }
    if (act === 'dialogues') { go({ name: 'dialogues', level: lv || (currentLevel() || {}).id }); return; }
    if (act === 'dialogue') { startDialogue(lv, el.getAttribute('data-id')); return; }
    if (act === 'reveal-line') {
      var i = +el.getAttribute('data-i');
      var ln = sess.d.lines[i];
      el.outerHTML = '<div class="bubble-ar">' + esc(ln.ar) + '</div>';
      return;
    }
    if (act === 'toggle-tr') { sess.showAll = !sess.showAll; render(); return; }
    if (act === 'dialogue-answer') {
      if (sess.answered) return;
      var pick = +el.getAttribute('data-i');
      sess.pick = pick; sess.answered = true;
      var ok = pick === sess.d.q.a;
      addSkill(sess.level.id, 'listening', ok);
      if (ok) { progress.done[sess.d.id] = true; save(); }
      render(); return;
    }
    if (act === 'pron') { go({ name: 'pron', level: lv || (currentLevel() || {}).id }); return; }
    if (act === 'pron-open') { go({ name: 'pron-open', level: lv, id: el.getAttribute('data-id') }); return; }
    if (act === 'pron-done') {
      progress.pron[el.getAttribute('data-id')] = true;
      addSkill(lv, 'speaking', true); save();
      toast('اتسجل التدريب 👍'); go({ name: 'pron', level: lv }); return;
    }
    if (act === 'exams') { go({ name: 'exams' }); return; }
    if (act === 'exam') { go({ name: 'exam-intro', level: lv }); return; }
    if (act === 'exam-start') { startExam(lv); return; }
    if (act === 'exam-answer') {
      sess.answers[el.getAttribute('data-si') + ':' + el.getAttribute('data-i')] = +el.getAttribute('data-o');
      render(); return;
    }
    if (act === 'exam-next') { nextSection(); if (sess) { render(); window.scrollTo(0, 0); } return; }
    if (act === 'model') {
      var si = +el.getAttribute('data-si'), mi = +el.getAttribute('data-i');
      var task = sess.exam.sections[si].prompts[mi];
      var box = document.getElementById('model-' + mi);
      if (box) { box.hidden = !box.hidden; box.innerHTML = '<div class="ex-ar">' + esc(task.modelAr || '') + '</div><div class="model-de">' + de(task.model || '') + '</div>'; }
      return;
    }
    if (act === 'task-check') {
      sess.taskDone[el.getAttribute('data-si') + ':' + el.getAttribute('data-i')] = el.checked;
      if (el.checked) addSkill(sess.level.id, sess.exam.sections[+el.getAttribute('data-si')].skill, true);
      return;
    }
    if (act === 'submit-write') {
      if (sess.answered) return;
      var isGateW = sess.step === 'gate';
      var qw = isGateW ? sess.gate[sess.gi] : sess.questions[sess.qi];
      var box = document.getElementById('write-in');
      var val = box ? box.value : '';
      var res = checkWrite(val, qw.accept || []);
      sess.pickText = val;
      sess.pick = res.ok ? qw.a : -1;
      sess.answered = true;
      sess.writeWhy = res.why || '';
      haptic(res.ok ? 'ok' : 'no');
      noteError(tagErr(qw), res.ok, qw.q);
      var skw = qw.skill || 'grammar';
      addSkill(sess.level.id, skw, res.ok);
      if (res.ok) { sess.right = (sess.right || 0) + 1; if (!isGateW && sess.kind === 'lesson') sess.firstRight++; }
      else { sess.errors++; (isGateW ? sess.gateRedo : sess.redo).push(qw); }
      render(); return;
    }
    if (act === 'answer') {
      if (sess.answered) return;
      var isGate = sess.step === 'gate';
      var q = isGate ? sess.gate[sess.gi] : sess.questions[sess.qi];
      sess.pick = +el.getAttribute('data-i');
      sess.answered = true;
      var right = sess.pick === q.a;
      haptic(right ? 'ok' : 'no');
      noteError(tagErr(q), right, q.q);
      var sk = q.skill || 'grammar';
      addSkill(sess.level.id, sk, right);
      var m = (q.q || '').match(/«(.+?)»/);
      if (m) autoGrade(m[1], right);
      if (right) { sess.right = (sess.right || 0) + 1; if (!isGate && sess.kind === 'lesson') sess.firstRight++; }
      else { sess.errors++; (isGate ? sess.gateRedo : sess.redo).push(q); }
      render(); return;
    }
    if (act === 'nextq') {
      var wasGate = sess.step === 'gate';
      var cur = wasGate ? sess.gate[sess.gi] : sess.questions[sess.qi];
      var ok = sess.pick === (cur ? cur.a : -1);
      sess.answered = false; sess.pick = -1; sess.pickText = ''; sess.writeWhy = '';
      if (wasGate) {
        if (ok) sess.gi++;
        if (sess.gi >= sess.gate.length) {
          if (sess.gateRedo.length) { sess.gate = sess.gateRedo.slice(); sess.gateRedo = []; sess.gi = 0; }
          else { sess.step = 0; sess.gi = 0; }
        }
      } else if (sess.kind === 'lesson') {
        if (ok) sess.qi++;
        if (sess.qi >= sess.questions.length && !sess.redo.length) {
          progress.done[sess.lesson.id] = true; progress.last = sess.lesson.id; save();
          haptic('done');
        }
      } else if (sess.kind === 'check') {
        sess.i++; sess.pick = -1;
      } else {
        sess.qi++;
        if (sess.kind === 'test' && sess.qi >= sess.questions.length) {
          var sc = Math.round((sess.right / sess.questions.length) * 100);
          progress.scores[sess.level.id] = sc;
          if (sc >= PASS * 100) progress.tests[sess.level.id] = true;
          save();
        }
      }
      render(); window.scrollTo(0, 0); return;
    }
    if (act === 'speed') {
      progress.rate = progress.rate >= 1 ? 0.7 : 1; save();
      toast('السرعة اتغيرت'); openSettings(); return;
    }
    if (act === 'reset') {
      if (confirm('هتمسح كل التقدم والمراجعة. متأكد؟')) {
        progress = blank(); save(); document.getElementById('sheet').hidden = true; go({ name: 'home' });
      }
      return;
    }
    if (act === 'check') { startCheck(lv || (currentLevel() || {}).id); return; }
    if (act === 'check-answer') {
      if (sess.answered) return;
      sess.pick = +el.getAttribute('data-i');
      sess.answered = true;
      var cok = sess.pick === sess.items[sess.i].a;
      if (cok) sess.right++;
      addSkill(sess.level.id, 'listening', cok);
      render(); return;
    }
    if (act === 'check-next') { sess.answered = false; sess.pick = -1; sess.pickText = ''; sess.writeWhy = ''; sess.i++; render(); window.scrollTo(0, 0); return; }
    if (act === 'install') {
      if (installPrompt) {
        installPrompt.prompt();
        var ch = installPrompt.userChoice;
        if (ch && ch.then) ch.then(function () { installPrompt = null; });
        return;
      }
      var sh = document.getElementById('sheet');
      sh.querySelector('.sheet-title').textContent = 'ثبّت التطبيق على شاشتك';
      sh.querySelector('.sheet-body').innerHTML =
        '<p>التطبيق بيشتغل زي أي تطبيق على الموبايل: أيقونة على الشاشة، من غير شريط عناوين، وبدون نت بعد أول فتحة.</p>' +
        '<ol>' +
        '<li>افتح الصفحة في <b>Chrome</b> (لو فاتحها في متصفح تاني، انسخ اللينك وافتحه في Chrome).</li>' +
        '<li>دوس على النقط التلاتة فوق على اليمين.</li>' +
        '<li>اختار <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</li>' +
        '<li>أكد، وبعدها افتحه من الأيقونة.</li>' +
        '</ol>' +
        '<p style="margin-top:10px">في Brave: النقط التلاتة ← <b>Add to Home screen</b>.</p>';
      sh.hidden = false;
      return;
    }
    if (act === 'progress') { go({ name: 'progress' }); return; }
    if (act === 'mistakes') { go({ name: 'mistakes' }); return; }
    if (act === 'diag-start') {
      sess = { kind: 'diag', i: 0, answers: {}, pick: -1, pickText: '', answered: false };
      go({ name: 'diag' });
      return;
    }
    if (act === 'diag-answer') {
      if (!sess || sess.answered) return;
      var di = window.DIAG.items[sess.i];
      sess.pick = +el.getAttribute('data-i');
      sess.answered = true;
      sess.answers[di.id] = sess.pick;
      haptic(sess.pick === di.a ? 'ok' : 'no');
      render(); return;
    }
    if (act === 'diag-write') {
      if (!sess || sess.answered) return;
      var dw = window.DIAG.items[sess.i];
      var box2 = document.getElementById('write-in');
      var val2 = box2 ? box2.value : '';
      var r2 = checkWrite(val2, dw.accept || []);
      sess.pickText = val2;
      sess.pick = r2.ok ? dw.a : -1;
      sess.answered = true;
      sess.answers[dw.id] = sess.pick;
      sess.writeWhy = r2.why || '';
      haptic(r2.ok ? 'ok' : 'no');
      render(); return;
    }
    if (act === 'diag-say') {
      if (!sess || sess.answered) return;
      var ds = window.DIAG.items[sess.i];
      sess.pick = 0;
      sess.answered = true;
      sess.answers[ds.id] = 0;
      render(); return;
    }
    if (act === 'diag-next') {
      if (!sess) return;
      sess.answered = false; sess.pick = -1; sess.pickText = '';
      if (sess.i + 1 >= window.DIAG.items.length) { diagFinish(); return; }
      sess.i++;
      render(); window.scrollTo(0, 0); return;
    }
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-act="close-sheet"]') || e.target.classList.contains('sheet')) {
      document.getElementById('sheet').hidden = true;
    }
  });

  /* ---------------- boot ---------------- */
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () { tts.voice = pickVoice(); };
    tts.voice = pickVoice();
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
  window.addEventListener('beforeunload', function () { if (window.__timer) clearInterval(window.__timer); });
  window.addEventListener('scroll', function () {
    var tb = document.querySelector('.topbar');
    if (tb) tb.classList.toggle('is-scrolled', window.scrollY > 4);
  }, { passive: true });
  render();
})();
