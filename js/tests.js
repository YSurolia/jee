// Mock tests (#/tests): full JEE Main mocks, subject, chapter and custom tests drawn from the practice bank.
// Everything runs in the browser. Attempts are kept in localStorage under 'jee-tests' (the newest 40).
// js/app.js sets JEE.app (its helpers) before the first route and sends every #/tests… route here.
(function () {
  'use strict';
  var JEE = window.JEE = window.JEE || {};
  var KEY = 'jee-tests', KEEP = 40, RIGHT = 4, WRONG = -1;
  var MIX = [.3, .5, .2];                       // share of Basic / JEE Main / JEE Advanced questions
  var A = null;
  function app() { return (A = A || JEE.app); }

  // ---------- storage ----------
  function db() { var d = app().load(KEY, null); return d && d.list ? d : { list: [] }; }
  function store(d) {
    while (d.list.length > KEEP) {
      var k = d.list.findIndex(function (t) { return t.status === 'done'; });
      d.list.splice(k < 0 ? 0 : k, 1);
    }
    app().save(KEY, d);
  }
  function getTest(id) { return db().list.filter(function (t) { return t.id === id; })[0] || null; }
  function putTest(t) {
    var d = db(), i = d.list.findIndex(function (x) { return x.id === t.id; });
    if (i < 0) d.list.push(t); else d.list[i] = t;
    store(d);
  }
  function removeTest(id) { var d = db(); d.list = d.list.filter(function (t) { return t.id !== id; }); store(d); }
  function openTest() { return db().list.filter(function (t) { return t.status !== 'done'; }).pop() || null; }

  // ---------- small helpers ----------
  function has(v) { return v !== undefined && v !== null && v !== ''; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clock(sec) { sec = Math.max(0, Math.round(sec)); return pad(Math.floor(sec / 3600)) + ':' + pad(Math.floor(sec / 60) % 60) + ':' + pad(sec % 60); }
  function dur(sec) {
    sec = Math.round(sec);
    if (sec < 60) return sec + ' s';
    var m = Math.floor(sec / 60), s = sec % 60;
    if (m < 60) return m + ' min' + (s ? ' ' + s + ' s' : '');
    return Math.floor(m / 60) + ' h ' + pad(m % 60) + ' min';
  }
  function date(ts) { return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); }
  function chTitle(k) { var p = k.split('/'), f = app().findChapter(p[0], p[1]); return f ? f.ch.title : k; }
  function chaptersOf(s) { return JEE[s].chapters.map(function (c) { return s + '/' + c.id; }); }
  function Q(t, i) { var p = t.qs[i].k.split('#'), L = app().LESSONS[p[0]]; return L && L.practice ? L.practice[+p[1]] : null; }
  function lessonKeys(t) { var o = {}; t.qs.forEach(function (q) { o[q.k.split('#')[0]] = 1; }); return Object.keys(o); }
  function loaded(t) { return lessonKeys(t).every(function (k) { return app().LESSONS[k]; }); }
  function isRight(q, v) { return q.type === 'mcq' ? v === q.correct : Math.abs(parseFloat(v) - q.answer) <= q.tol; }

  // ---------- building a test ----------
  function pool(keys, diff) {
    var out = [];
    keys.forEach(function (k) {
      var L = app().LESSONS[k];
      if (!L || !L.practice) return;
      L.practice.forEach(function (q, qi) {
        if (diff === 'main' && q.level > 2) return;
        if (diff === 'adv' && q.level < 3) return;
        out.push({ k: k + '#' + qi, s: k.split('/')[0], ch: k, lv: q.level, type: q.type });
      });
    });
    return out;
  }
  function usedCounts() { var u = {}; db().list.forEach(function (t) { t.qs.forEach(function (q) { u[q.k] = (u[q.k] || 0) + 1; }); }); return u; }
  // Round-robin over the chapters in random order, taking the least-used question that still fits the level mix;
  // once no chapter can fill a level, the mix is relaxed so the test always reaches n questions if the pool allows.
  function draw(items, n, mix, used) {
    var by = {}, out = [];
    items.forEach(function (q) { (by[q.ch] = by[q.ch] || []).push(q); });
    var chs = shuffle(Object.keys(by));
    chs.forEach(function (c) { by[c] = shuffle(by[c]).sort(function (a, b) { return (used[a.k] || 0) - (used[b.k] || 0); }); });
    var need = null;
    if (mix) { need = { 1: Math.round(n * mix[0]), 3: Math.round(n * mix[2]) }; need[2] = n - need[1] - need[3]; }
    for (var guard = 0; out.length < n && guard < 5000; guard++) {
      var moved = false;
      for (var c = 0; c < chs.length && out.length < n; c++) {
        var list = by[chs[c]], j = need ? list.findIndex(function (q) { return need[q.lv] > 0; }) : (list.length ? 0 : -1);
        if (j < 0) continue;
        var q = list.splice(j, 1)[0];
        out.push(q);
        if (need) need[q.lv]--;
        moved = true;
      }
      if (!moved) { if (need) need = null; else break; }
    }
    return out;
  }
  // Group by subject (Physics, Chemistry, Maths), single-correct before numerical, as in the real paper.
  function arrange(items) {
    var S = app().SUBJECTS, qs = [], sections = [];
    S.forEach(function (s) {
      var part = items.filter(function (q) { return q.s === s; });
      if (!part.length) return;
      part = part.filter(function (q) { return q.type === 'mcq'; }).concat(part.filter(function (q) { return q.type !== 'mcq'; }));
      sections.push({ s: s, from: qs.length, to: qs.length + part.length });
      part.forEach(function (q) { qs.push({ k: q.k, s: q.s }); });
    });
    return { qs: qs, sections: sections };
  }
  function specKeys(spec) {
    if (spec.kind === 'full') return [].concat.apply([], app().SUBJECTS.map(chaptersOf));
    if (spec.kind === 'subject') return chaptersOf(spec.s);
    if (spec.kind === 'chapter') return [spec.k];
    return spec.keys;
  }
  function build(spec) {
    var used = usedCounts(), items = [], title, minutes, keys = specKeys(spec);
    if (spec.kind === 'full' || spec.kind === 'subject') {
      (spec.kind === 'full' ? app().SUBJECTS : [spec.s]).forEach(function (s) {
        var p = pool(chaptersOf(s));
        items = items.concat(draw(p.filter(function (q) { return q.type === 'mcq'; }), 20, MIX, used),
          draw(p.filter(function (q) { return q.type !== 'mcq'; }), 5, MIX, used));
      });
      title = spec.kind === 'full' ? 'Full JEE Main mock' : JEE[spec.s].name + ' test';
      minutes = spec.kind === 'full' ? 180 : 60;
    } else if (spec.kind === 'chapter') {
      var cp = pool(keys);
      items = draw(cp, Math.min(15, cp.length), MIX, used);
      title = chTitle(spec.k) + ' chapter test';
      minutes = 2 * items.length;
    } else {
      var p2 = pool(keys, spec.diff);
      items = draw(p2, Math.min(spec.n, p2.length), spec.diff === 'mixed' ? MIX : null, used);
      title = 'Custom test';
      minutes = items.length * spec.mpq;
    }
    if (!items.length) return null;
    var a = arrange(items);
    return { id: 't' + Date.now().toString(36), kind: spec.kind, spec: spec, title: title, created: Date.now(), dur: Math.round(minutes * 60),
      qs: a.qs, sections: a.sections, ans: {}, mark: {}, seen: {}, time: {}, cur: 0, elapsed: 0, status: 'ready' };
  }
  function failed() { document.getElementById('app').innerHTML = app().loadFailed('Some questions'); }
  function create(spec, replace) {
    var keys = specKeys(spec), box = document.getElementById('t-prog');
    app().loadLessonFiles(keys, function (n, total) { if (box) box.textContent = n + ' of ' + total + ' chapter' + (total === 1 ? '' : 's'); }, function (ok) {
      if (!ok) return failed();
      var t = build(spec);
      if (!t) { alert('There are no questions that match these choices.'); return; }
      putTest(t);
      if (replace) location.replace('#/tests/run/' + t.id); else location.hash = '#/tests/run/' + t.id;
    });
  }

  // ---------- grading ----------
  function grade(t) {
    var r = { score: 0, max: RIGHT * t.qs.length, right: 0, wrong: 0, skip: 0, res: [], subj: {}, ch: {}, time: 0 };
    t.qs.forEach(function (x, i) {
      var q = Q(t, i), v = t.ans[i], ch = x.k.split('#')[0], st = !has(v) ? 's' : isRight(q, v) ? 'r' : 'w';
      r.res.push(st);
      var S = r.subj[x.s] = r.subj[x.s] || { right: 0, wrong: 0, skip: 0, n: 0, score: 0, time: 0 };
      var C = r.ch[ch] = r.ch[ch] || { right: 0, wrong: 0, skip: 0, n: 0 };
      S.n++; C.n++; S.time += (t.time[i] || 0) / 1000; r.time += (t.time[i] || 0) / 1000;
      if (st === 'r') { r.right++; S.right++; C.right++; r.score += RIGHT; S.score += RIGHT; }
      else if (st === 'w') { r.wrong++; S.wrong++; C.wrong++; r.score += WRONG; S.score += WRONG; }
      else { r.skip++; S.skip++; C.skip++; }
    });
    return r;
  }
  function submit(t) {
    if (t.status === 'done') return;
    stopTimer();
    t.status = 'done';
    t.finished = Date.now();
    t.result = grade(t);
    putTest(t);
    if (JEE.fx) JEE.fx.reward('test', { right: t.result.right, full: t.kind === 'full', score: t.result.score });
    location.hash = '#/tests/result/' + t.id;
  }

  // ---------- views ----------
  function crumbs(last) { return '<div class="crumbs"><a href="#/">Home</a> › ' + (last ? '<a href="#/tests">Tests</a> › ' + last : 'Tests') + '</div>'; }
  function loadingView(msg) { return crumbs('') + '<p class="loading">' + (msg || 'Preparing your test…') + ' <span id="t-prog"></span></p>'; }
  function resumeBanner() {
    var t = openTest();
    if (!t) return '';
    var left = t.dur - t.elapsed / 1000;
    return '<a class="card t-resume" href="#/tests/run/' + t.id + '">' + app().icon('play') + '<span><b>' + (t.status === 'ready' ? 'Start' : 'Resume') + ' your test: ' + app().esc(t.title) + '</b>' +
      '<small>' + t.qs.length + ' questions · ' + dur(left) + ' left</small></span>' + app().icon('arrow-right') + '</a>';
  }

  function hubView() {
    var a = app(), d = db(), done = d.list.filter(function (t) { return t.status === 'done'; }), I = a.icon;
    var full = done.filter(function (t) { return t.kind === 'full'; }), best = full.length ? Math.max.apply(null, full.map(function (t) { return t.result.score; })) : null;
    var avg = done.length ? Math.round(done.reduce(function (s, t) { return s + 100 * t.result.score / t.result.max; }, 0) / done.length) : null;
    var chOpts = a.SUBJECTS.map(function (s) {
      return '<optgroup label="' + JEE[s].name + '">' + JEE[s].chapters.map(function (c, i) { return '<option value="' + s + '/' + c.id + '">' + (i + 1) + '. ' + a.esc(c.title) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
    return crumbs('') + '<h1>Mock tests</h1>' +
      '<p class="lab-lead">Timed tests in the JEE Main format, built fresh from the practice bank each time: +4 for a right answer, −1 for a wrong one, 0 if you leave it. Answers and solutions appear only after you submit.</p>' +
      resumeBanner() +
      '<div class="t-grid">' +
        '<div class="card t-card t-full"><span class="t-ico">' + I('trophy') + '</span><h2>Full JEE Main mock</h2>' +
          '<p>75 questions · 3 hours · 300 marks. For each subject, 20 single-correct questions (Section A) and 5 numerical-value questions (Section B).</p>' +
          '<button type="button" class="btn primary" data-start="full">' + I('play') + ' Start the full mock</button></div>' +
        '<div class="card t-card"><span class="t-ico">' + I('book-open') + '</span><h2>Subject test</h2><p>25 questions (20 + 5) from one subject · 1 hour · 100 marks.</p>' +
          '<div class="t-btns">' + a.SUBJECTS.map(function (s) { return '<button type="button" class="btn" data-start="subject:' + s + '" style="--c:' + a.COLORS[s] + '">' + JEE[s].name + '</button>'; }).join('') + '</div></div>' +
        '<div class="card t-card"><span class="t-ico">' + I('target') + '</span><h2>Chapter test</h2><p>15 questions from one chapter · 30 minutes.</p>' +
          '<select class="t-select" id="t-ch" aria-label="Chapter">' + chOpts + '</select>' +
          '<button type="button" class="btn" data-start="chapter">' + I('play') + ' Start chapter test</button></div>' +
        '<div class="card t-card"><span class="t-ico">' + I('sparkles') + '</span><h2>Custom test</h2>' +
          '<div class="t-form">' +
            '<label>Subjects</label><div class="sim-seg t-subj">' + a.SUBJECTS.map(function (s) { return '<button type="button" class="on" data-s="' + s + '">' + JEE[s].name + '</button>'; }).join('') + '</div>' +
            '<label>Questions</label><div class="sim-seg" data-f="n"><button type="button" data-v="10" class="on">10</button><button type="button" data-v="20">20</button><button type="button" data-v="30">30</button></div>' +
            '<label>Difficulty</label><div class="sim-seg" data-f="diff"><button type="button" data-v="mixed" class="on">Mixed</button><button type="button" data-v="main">Up to Main</button><button type="button" data-v="adv">Advanced</button></div>' +
            '<label>Minutes per question</label><div class="sim-seg" data-f="mpq"><button type="button" data-v="1">1</button><button type="button" data-v="2" class="on">2</button><button type="button" data-v="3">3</button></div>' +
          '</div><button type="button" class="btn" data-start="custom">' + I('play') + ' Start custom test</button></div>' +
      '</div>' +
      '<h2>' + I('activity') + ' Your results</h2>' +
      (done.length ? '<div class="tiles">' +
          '<div class="tile"><span class="tile-ico">' + I('list-checks') + '</span><b data-count="' + done.length + '">' + done.length + '</b><small>tests taken</small></div>' +
          '<div class="tile"><span class="tile-ico">' + I('trophy') + '</span><b>' + (best === null ? '–' : best + '/300') + '</b><small>best full mock</small></div>' +
          '<div class="tile"><span class="tile-ico">' + I('target') + '</span><b data-count="' + avg + '" data-suffix="%">' + avg + '%</b><small>average score</small></div></div>' +
        (done.length > 1 ? '<div class="card chart-card"><h3>Score in each test (%)</h3><div class="chart-box" id="t-hist"></div></div>' : '') +
        '<div class="t-list">' + done.slice().reverse().map(function (t) {
          var p = Math.round(100 * t.result.score / t.result.max);
          return '<a class="t-row" href="#/tests/result/' + t.id + '"><span class="t-row-t"><b>' + a.esc(t.title) + '</b><small>' + date(t.finished) + ' · ' + t.qs.length + ' questions</small></span>' +
            '<span class="t-row-s"><b>' + t.result.score + '</b>/' + t.result.max + '<small>' + p + '%</small></span></a>';
        }).join('') + '</div>'
        : '<p class="me-note">No tests yet. Your scores, a chart of your progress and every attempt will appear here.</p>');
  }

  function rulesView(t) {
    var a = app(), secs = t.sections.map(function (s) {
      var n = s.to - s.from, m = 0;
      for (var i = s.from; i < s.to; i++) if (t.qs[i] && (Q(t, i) || {}).type === 'mcq') m++;
      return '<li><b>' + JEE[s.s].name + ':</b> ' + n + ' questions (' + m + ' single-correct' + (n - m ? ', ' + (n - m) + ' numerical value' : '') + ')</li>';
    }).join('');
    return crumbs(a.esc(t.title)) + '<h1>' + a.esc(t.title) + '</h1>' +
      '<div class="card t-rules"><h3>' + a.icon('list-checks') + ' Before you start</h3><ul>' +
        '<li><b>' + t.qs.length + ' questions</b>, <b>' + dur(t.dur) + '</b>, maximum <b>' + RIGHT * t.qs.length + ' marks</b>.</li>' + secs +
        '<li>Marking: <b>+4</b> for a right answer, <b>−1</b> for a wrong one (both sections), 0 if not answered.</li>' +
        '<li>Numerical answers: type a number; answers within the stated rounding count as right. Use <b>±</b> to make it negative.</li>' +
        '<li>You can change any answer until you submit. The test submits itself when the time runs out.</li>' +
        '<li>If you close the page, the test is saved; the clock runs only while the test page is open.</li></ul>' +
        '<h3>' + a.icon('grid-3x3') + ' Question palette</h3><div class="pal-legend big">' + legendItems() + '</div>' +
        '<p class="t-keys">Keys: <kbd>1</kbd>–<kbd>4</kbd> choose an option · <kbd>N</kbd> next · <kbd>P</kbd> previous · <kbd>M</kbd> mark for review</p>' +
        '<div class="t-btns"><button type="button" class="btn primary" data-act="begin">' + a.icon('play') + ' I am ready: start the test</button>' +
        '<button type="button" class="btn" data-act="cancel">Cancel</button></div></div>';
  }
  function legendItems(c) {
    var L = [['v', 'Not visited'], ['n', 'Not answered'], ['a', 'Answered'], ['m', 'Marked for review'], ['am', 'Answered and marked (will be graded)']];
    return L.map(function (x) { return '<span><i class="ps ps-' + x[0] + '"></i>' + x[1] + (c ? ' <b>' + c[x[0]] + '</b>' : '') + '</span>'; }).join('');
  }
  function examView(t) {
    var a = app();
    return '<div class="exam" id="exam">' +
      '<div class="exam-top card glass"><div class="exam-name"><h1>' + a.esc(t.title) + '</h1><small>' + t.qs.length + ' questions · +4 / −1</small></div>' +
        '<div class="exam-timer" id="exam-timer" title="Time left">' + a.icon('timer') + '<span>' + clock(t.dur - t.elapsed / 1000) + '</span></div>' +
        '<button type="button" class="btn primary exam-submit" data-act="submit">Submit</button></div>' +
      (t.sections.length > 1 ? '<div class="exam-secs" id="exam-secs"></div>' : '') +
      '<div class="exam-body"><section class="card exam-q" id="exam-q" aria-live="polite"></section>' +
        '<aside class="card exam-pal" id="exam-pal" aria-label="Question palette"></aside></div>' +
      '<button type="button" class="btn exam-pal-toggle" id="exam-pal-toggle">' + a.icon('grid-3x3') + '<span></span></button>' +
      '<div class="exam-scrim" id="exam-scrim" hidden></div></div>';
  }

  function status(t, i) { var a = has(t.ans[i]), m = t.mark[i]; return m ? (a ? 'am' : 'm') : a ? 'a' : t.seen[i] ? 'n' : 'v'; }
  function counts(t) { var c = { v: 0, n: 0, a: 0, m: 0, am: 0 }; t.qs.forEach(function (x, i) { c[status(t, i)]++; }); return c; }
  function qHTML(t, i) {
    var a = app(), q = Q(t, i), v = t.ans[i], mcq = q.type === 'mcq';
    return '<div class="eq-head"><b>Question ' + (i + 1) + '</b><span class="eq-sec">' + JEE[t.qs[i].s].name + ' · ' + (mcq ? 'Section A · single correct' : 'Section B · numerical value') + '</span>' +
      '<span class="eq-marks">+4 / −1</span>' + (t.mark[i] ? '<span class="eq-flag">' + a.icon('target') + 'Marked for review</span>' : '') + '</div>' +
      '<div class="q">' + q.q + '</div>' +
      (mcq ? '<div class="options">' + q.options.map(function (o, k) {
        return '<button type="button" class="opt' + (v === k ? ' chosen' : '') + '" data-opt="' + k + '" aria-pressed="' + (v === k) + '"><span class="opt-key">' + 'ABCD'[k] + '</span><span>' + o + '</span></button>';
      }).join('') + '</div>'
        : '<div class="num-row"><button type="button" class="btn num-sign" title="Make the answer negative or positive" aria-label="Change sign">±</button>' +
          '<input class="num-input" id="eq-num" type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer" value="' + a.esc(has(v) ? v : '') + '">' +
          (q.unit ? '<span class="num-unit">' + q.unit + '</span>' : '') + '</div>') +
      '<div class="eq-actions"><button type="button" class="btn" data-act="prev"' + (i ? '' : ' disabled') + '>' + a.icon('arrow-left') + ' Previous</button>' +
        '<button type="button" class="btn" data-act="clear">Clear response</button>' +
        '<button type="button" class="btn eq-mark" data-act="mark">Mark for review &amp; next</button>' +
        '<button type="button" class="btn primary" data-act="next">' + (i === t.qs.length - 1 ? 'Save' : 'Save &amp; next') + ' ' + a.icon('arrow-right') + '</button></div>';
  }
  function palHTML(t) {
    var c = counts(t), a = app();
    return '<div class="pal-legend">' + legendItems(c) + '</div>' + t.sections.map(function (sec) {
      var btns = '';
      for (var i = sec.from; i < sec.to; i++) {
        var st = status(t, i);
        btns += '<button type="button" class="ps ps-' + st + (i === t.cur ? ' cur' : '') + '" data-go="' + i + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + '</button>';
      }
      return (t.sections.length > 1 ? '<h4 style="--c:' + a.COLORS[sec.s] + '">' + JEE[sec.s].name + '</h4>' : '') + '<div class="pal-grid">' + btns + '</div>';
    }).join('') + '<button type="button" class="btn primary pal-submit" data-act="submit">Submit test</button>';
  }

  // ---------- the running exam ----------
  var run = null;   // { t, timer, last, saveAt }
  function stopTimer() { if (run && run.timer) clearInterval(run.timer); run = null; }
  function bindExam(t) {
    stopTimer();
    var root = document.getElementById('exam'), qEl = document.getElementById('exam-q'), pal = document.getElementById('exam-pal');
    var secs = document.getElementById('exam-secs'), timerEl = document.querySelector('#exam-timer span'), tog = document.getElementById('exam-pal-toggle'), scrim = document.getElementById('exam-scrim');
    run = { t: t, last: Date.now(), saveAt: Date.now() };
    function drawQ(focus) {
      t.seen[t.cur] = true;
      qEl.innerHTML = qHTML(t, t.cur);
      app().renderMath(qEl);
      pal.innerHTML = palHTML(t);
      if (secs) secs.innerHTML = t.sections.map(function (s, k) {
        var n = 0; for (var i = s.from; i < s.to; i++) if (has(t.ans[i])) n++;
        return '<button type="button" data-sec="' + k + '" class="' + (t.cur >= s.from && t.cur < s.to ? 'on' : '') + '" style="--c:' + app().COLORS[s.s] + '">' + JEE[s.s].name + ' <small>' + n + '/' + (s.to - s.from) + '</small></button>';
      }).join('');
      var c = counts(t);
      tog.querySelector('span').textContent = 'Question ' + (t.cur + 1) + ' of ' + t.qs.length + ' · ' + (c.a + c.am) + ' answered';
      if (focus) { var top = qEl.getBoundingClientRect().top; if (top < 0 || top > innerHeight * .6) qEl.scrollIntoView({ block: 'start' }); }
      putTest(t);
    }
    function go(i) { t.cur = Math.max(0, Math.min(t.qs.length - 1, i)); setPal(false); drawQ(true); }
    function setPal(open) { root.classList.toggle('pal-open', open); scrim.hidden = !open; }
    function act(x) {
      if (x === 'next') go(t.cur + 1);
      else if (x === 'prev') go(t.cur - 1);
      else if (x === 'mark') { t.mark[t.cur] = true; go(t.cur + 1 < t.qs.length ? t.cur + 1 : t.cur); }
      else if (x === 'clear') { delete t.ans[t.cur]; delete t.mark[t.cur]; drawQ(); }
      else if (x === 'submit') {
        var c = counts(t);
        if (confirm('Submit the test now?\n\nAnswered: ' + (c.a + c.am) + '\nNot answered: ' + (c.n + c.v) + '\nMarked for review: ' + (c.m + c.am) + '\n\nYou cannot change answers after submitting.')) submit(t);
      }
    }
    root.addEventListener('click', function (e) {
      var o = e.target.closest('.opt'), b = e.target.closest('[data-act]'), g = e.target.closest('[data-go]'), s = e.target.closest('[data-sec]');
      if (o) { var k = +o.getAttribute('data-opt'); if (t.ans[t.cur] === k) delete t.ans[t.cur]; else t.ans[t.cur] = k; drawQ(); }
      else if (e.target.closest('.num-sign')) {
        var inp = document.getElementById('eq-num'), v = inp.value.trim();
        inp.value = v.charAt(0) === '-' ? v.slice(1) : '-' + v;
        saveNum(inp);
        inp.focus();
      }
      else if (b) act(b.getAttribute('data-act'));
      else if (g) go(+g.getAttribute('data-go'));
      else if (s) go(t.sections[+s.getAttribute('data-sec')].from);
      else if (e.target.closest('#exam-pal-toggle')) setPal(!root.classList.contains('pal-open'));
      else if (e.target === scrim) setPal(false);
    });
    function saveNum(inp) {
      var v = inp.value.trim().replace(/,/g, '');
      if (v === '' || v === '-') delete t.ans[t.cur]; else t.ans[t.cur] = v;
      pal.innerHTML = palHTML(t);
      putTest(t);
    }
    root.addEventListener('input', function (e) { if (e.target.id === 'eq-num') saveNum(e.target); });
    root.addEventListener('keydown', function (e) { if (e.target.id === 'eq-num' && e.key === 'Enter') { e.preventDefault(); act('next'); } });
    run.keys = function (e) {
      var k = e.key;
      if (/^[1-4]$/.test(k) && Q(t, t.cur).type === 'mcq') { t.ans[t.cur] = +k - 1; drawQ(); }
      else if (k === 'n' || k === 'N' || k === 'ArrowRight') act('next');
      else if (k === 'p' || k === 'P' || k === 'ArrowLeft') act('prev');
      else if (k === 'm' || k === 'M') act('mark');
      else return;
      e.preventDefault();
    };
    function tick() {
      if (!document.getElementById('exam') || !run || run.t !== t) { stopTimer(); return; }
      var now = Date.now(), dt = Math.min(5000, now - run.last);
      run.last = now;
      t.elapsed += dt;
      t.time[t.cur] = (t.time[t.cur] || 0) + dt;
      var left = t.dur - t.elapsed / 1000;
      timerEl.textContent = clock(left);
      timerEl.parentNode.classList.toggle('low', left < 300);
      if (now - run.saveAt > 5000) { run.saveAt = now; putTest(t); }
      if (left <= 0) { alert('Time is up. Your test has been submitted.'); submit(t); }
    }
    run.timer = setInterval(tick, 1000);
    drawQ();
  }
  document.addEventListener('keydown', function (e) {
    if (!run || !run.keys || !document.getElementById('exam')) return;
    var tg = e.target;
    if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'SELECT' || tg.tagName === 'TEXTAREA') || e.ctrlKey || e.metaKey || e.altKey) return;
    run.keys(e);
  });
  window.addEventListener('pagehide', function () { if (run && run.t) putTest(run.t); });

  // ---------- results ----------
  function resultView(t) {
    var a = app(), r = t.result, I = a.icon, pct = Math.round(100 * r.score / r.max), acc = r.right + r.wrong ? Math.round(100 * r.right / (r.right + r.wrong)) : 0;
    var chs = Object.keys(r.ch).map(function (k) { var c = r.ch[k]; return { k: k, c: c, p: c.n ? c.right / c.n : 0 }; }).sort(function (x, y) { return x.p - y.p || y.c.n - x.c.n; });
    return crumbs(a.esc(t.title)) + '<h1>Result: ' + a.esc(t.title) + '</h1>' +
      '<section class="card t-score' + (pct >= 60 ? ' great' : '') + '"><div class="t-big"><b data-count="' + Math.max(0, r.score) + '">' + r.score + '</b><span>/ ' + r.max + '</span></div>' +
        '<div class="t-score-text"><span class="ch-kicker">' + date(t.finished) + ' · ' + pct + '%</span>' +
        '<p>' + (pct >= 80 ? 'Outstanding. You are in great shape.' : pct >= 60 ? 'Strong score. Fix the few slips below and you are flying.' : pct >= 35 ? 'Good effort. The chapter list below shows exactly what to work on.' : 'Every mock teaches you something. Start with the weakest chapters below.') + '</p>' +
        '<div class="progress"><div style="width:' + Math.max(0, pct) + '%"></div></div></div></section>' +
      '<div class="tiles">' +
        '<div class="tile"><span class="tile-ico">' + I('circle-check') + '</span><b>' + r.right + '</b><small>right (+' + RIGHT * r.right + ')</small></div>' +
        '<div class="tile"><span class="tile-ico">' + I('x') + '</span><b>' + r.wrong + '</b><small>wrong (' + WRONG * r.wrong + ')</small></div>' +
        '<div class="tile"><span class="tile-ico">' + I('circle-help') + '</span><b>' + r.skip + '</b><small>not answered</small></div>' +
        '<div class="tile"><span class="tile-ico">' + I('target') + '</span><b>' + acc + '%</b><small>accuracy of attempted</small></div>' +
        '<div class="tile"><span class="tile-ico">' + I('timer') + '</span><b>' + dur(r.time) + '</b><small>of ' + dur(t.dur) + ' used</small></div></div>' +
      (t.sections.length > 1 ? '<h2>' + I('book-open') + ' By subject</h2><div class="me-subjects">' + t.sections.map(function (s) {
        var S = r.subj[s.s], m = RIGHT * S.n;
        return '<div class="card me-subj" style="--c:' + a.COLORS[s.s] + '"><b>' + I(a.SUBJECT_ICONS[s.s][0]) + JEE[s.s].name + '</b>' +
          '<div class="t-subj-score"><b>' + S.score + '</b>/' + m + '</div><div class="progress"><div style="width:' + Math.max(0, 100 * S.score / m) + '%"></div></div>' +
          '<small>' + S.right + ' right · ' + S.wrong + ' wrong · ' + S.skip + ' not answered · ' + dur(S.time) + '</small></div>';
      }).join('') + '</div>' : '') +
      '<h2>' + I('list-checks') + ' By chapter <small class="me-count">weakest first</small></h2><div class="card t-chs">' + chs.map(function (x) {
        var p = x.k.split('/');
        return '<div class="t-ch" style="--c:' + a.COLORS[p[0]] + '"><span class="t-ch-t"><b>' + a.esc(chTitle(x.k)) + '</b><small>' + x.c.right + ' of ' + x.c.n + ' right' + (x.c.wrong ? ' · ' + x.c.wrong + ' wrong' : '') + '</small></span>' +
          '<span class="t-meter" title="' + Math.round(100 * x.p) + '% right"><i style="width:' + Math.round(100 * x.p) + '%"></i></span>' +
          '<span class="t-ch-l"><a href="#/s/' + x.k + '/practice">Practice</a><a href="#/s/' + x.k + '/theory">Theory</a></span></div>';
      }).join('') + '</div>' +
      '<h2>' + I('timer') + ' Time on each question</h2><div class="card chart-card"><div class="chart-legend"><span><i class="sw sw-r"></i>Right</span><span><i class="sw sw-w"></i>Wrong</span><span><i class="sw sw-s"></i>Not answered</span></div>' +
        '<div class="chart-box" id="t-time"></div></div>' +
      '<h2>' + I('pencil-line') + ' Review every question</h2>' +
      '<div class="rv-modes t-filter" role="group" aria-label="Show"><button type="button" class="chip active" data-f="all">All <span>' + t.qs.length + '</span></button>' +
        '<button type="button" class="chip" data-f="w">Wrong <span>' + r.wrong + '</span></button><button type="button" class="chip" data-f="s">Not answered <span>' + r.skip + '</span></button>' +
        '<button type="button" class="chip" data-f="m">Marked <span>' + Object.keys(t.mark).filter(function (k) { return t.mark[k]; }).length + '</span></button></div>' +
      '<div class="t-review">' + t.qs.map(function (x, i) { return reviewCard(t, i); }).join('') + '</div>' +
      '<div class="t-btns t-end"><button type="button" class="btn primary" data-again="1">' + I('rotate-ccw') + ' New test of this type</button><a class="btn" href="#/tests">All tests</a></div>';
  }
  function reviewCard(t, i) {
    var a = app(), q = Q(t, i), v = t.ans[i], st = t.result.res[i], ch = t.qs[i].k.split('#')[0];
    var tag = st === 'r' ? '<span class="t-tag r">' + a.icon('circle-check') + 'Right +4</span>' : st === 'w' ? '<span class="t-tag w">' + a.icon('x') + 'Wrong −1</span>' : '<span class="t-tag s">' + a.icon('circle-help') + 'Not answered 0</span>';
    var body = q.type === 'mcq' ? '<div class="options">' + q.options.map(function (o, k) {
      var cls = 'opt' + (k === q.correct ? ' right' : v === k ? ' wrong' : '');
      return '<div class="' + cls + '"><span class="opt-key">' + 'ABCD'[k] + '</span><span>' + o + '</span>' + (v === k ? '<small class="t-you">your answer</small>' : '') + '</div>';
    }).join('') + '</div>' : '<p class="t-num">Your answer: <b>' + (has(v) ? a.esc(v) : '–') + '</b> · Correct answer: <b>' + q.answer + (q.unit ? ' ' + q.unit : '') + '</b></p>';
    return '<div class="card pq t-rq is-' + st + '" data-st="' + st + '" data-m="' + (t.mark[i] ? 1 : 0) + '">' +
      '<div class="ex-meta"><b>Q' + (i + 1) + '</b>' + a.levelBadge(q.level) + tag + '<span class="ex-topic">' + JEE[t.qs[i].s].name + ' · ' + a.esc(chTitle(ch)) + ' · ' + dur((t.time[i] || 0) / 1000) + '</span></div>' +
      '<div class="q">' + q.q + '</div>' + body + '<details><summary>Show solution</summary><div class="solution">' + q.solution + '</div></details></div>';
  }

  // ---------- charts (inline SVG drawn at the container's width; hover shows a tooltip) ----------
  function tipLayer(box) {
    var tip = document.createElement('div');
    tip.className = 'chart-tip'; tip.hidden = true; box.appendChild(tip);
    box.addEventListener('pointermove', function (e) {
      var h = e.target.closest('[data-tip]');
      if (!h) { tip.hidden = true; return; }
      var r = box.getBoundingClientRect();
      tip.textContent = h.getAttribute('data-tip'); tip.hidden = false;
      var x = e.clientX - r.left, w = tip.offsetWidth;
      tip.style.left = Math.max(0, Math.min(r.width - w, x - w / 2)) + 'px';
      tip.style.top = Math.max(0, e.clientY - r.top - tip.offsetHeight - 12) + 'px';
    });
    box.addEventListener('pointerleave', function () { tip.hidden = true; });
  }
  function niceStep(max, n) { var raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
  function timeChart(box, t) {
    var r = t.result, n = t.qs.length, W = box.clientWidth || 600, H = 200, L = 44, R = 8, T = 12, B = 26, w = W - L - R, h = H - T - B;
    var secs = t.qs.map(function (x, i) { return (t.time[i] || 0) / 1000; }), top = Math.max(60, Math.max.apply(null, secs));
    var unit = top > 600 ? 60 : 1, step = niceStep(top / unit, 3) * unit, ymax = Math.ceil(top / step) * step;
    var slot = w / n, bw = Math.max(2, Math.min(24, slot - 2)), s = '';
    for (var g = 0; g <= ymax + 1e-9; g += step) {
      var y = T + h - g / ymax * h;
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" class="c-grid"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" class="c-ax" text-anchor="end">' + (g >= 60 ? Math.round(g / 60) + ' min' : g + ' s') + '</text>';
    }
    secs.forEach(function (v, i) {
      var x = L + i * slot + (slot - bw) / 2, bh = v / ymax * h, y = T + h - bh, st = r.res[i], rr = Math.min(4, bw / 2, bh);
      var label = 'Q' + (i + 1) + ' · ' + dur(v) + ' · ' + (st === 'r' ? 'Right' : st === 'w' ? 'Wrong' : 'Not answered');
      if (bh > .5) s += '<path class="c-bar c-' + st + '" d="M' + x + ' ' + (T + h) + 'V' + (y + rr) + 'Q' + x + ' ' + y + ' ' + (x + rr) + ' ' + y + 'H' + (x + bw - rr) + 'Q' + (x + bw) + ' ' + y + ' ' + (x + bw) + ' ' + (y + rr) + 'V' + (T + h) + 'Z"/>';
      s += '<rect class="c-hit" x="' + (L + i * slot) + '" y="' + T + '" width="' + slot + '" height="' + h + '" data-tip="' + label + '"/>';
    });
    var every = n > 40 ? 10 : n > 15 ? 5 : 1;
    for (var i = 0; i < n; i++) if (i === 0 || (i + 1) % every === 0) s += '<text x="' + (L + i * slot + slot / 2) + '" y="' + (H - 8) + '" class="c-ax" text-anchor="middle">' + (i + 1) + '</text>';
    s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + h) + '" y2="' + (T + h) + '" class="c-base"/>';
    box.innerHTML = '<svg width="' + W + '" height="' + H + '" role="img" aria-label="Time spent on each question">' + s + '</svg>';
    tipLayer(box);
  }
  function historyChart(box, done) {
    var W = box.clientWidth || 600, H = 190, L = 40, R = 18, T = 14, B = 26, w = W - L - R, h = H - T - B, n = done.length;
    var X = function (i) { return L + (n === 1 ? w / 2 : i * w / (n - 1)); }, Y = function (p) { return T + h - Math.max(0, p) / 100 * h; }, s = '';
    [0, 25, 50, 75, 100].forEach(function (g) { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(g) + '" y2="' + Y(g) + '" class="c-grid"/><text x="' + (L - 6) + '" y="' + (Y(g) + 4) + '" class="c-ax" text-anchor="end">' + g + '%</text>'; });
    var pts = done.map(function (t, i) { return { x: X(i), y: Y(100 * t.result.score / t.result.max), t: t }; });
    s += '<path class="c-line" d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join('') + '"/>';
    pts.forEach(function (p, i) {
      var pc = Math.round(100 * p.t.result.score / p.t.result.max);
      s += '<circle class="c-dot" cx="' + p.x + '" cy="' + p.y + '" r="4.5"/><circle class="c-hit" cx="' + p.x + '" cy="' + p.y + '" r="14" data-tip="' + p.t.title.replace(/"/g, '') + ' · ' + date(p.t.finished) + ' · ' + p.t.result.score + '/' + p.t.result.max + ' (' + pc + '%)"/>';
      if (i === pts.length - 1) s += '<text x="' + Math.min(p.x, W - R - 2) + '" y="' + (p.y - 10) + '" class="c-val" text-anchor="end">' + pc + '%</text>';
    });
    var every = Math.max(1, Math.ceil(n / 8));
    pts.forEach(function (p, i) { if (i % every === 0 || i === n - 1) s += '<text x="' + p.x + '" y="' + (H - 8) + '" class="c-ax" text-anchor="middle">' + (i + 1) + '</text>'; });
    box.innerHTML = '<svg width="' + W + '" height="' + H + '" role="img" aria-label="Score in each test">' + s + '</svg>';
    tipLayer(box);
  }

  // ---------- routing (called by js/app.js) ----------
  function view(parts) {
    var sub = parts[1];
    if (!sub) return hubView();
    if (sub === 'new') return loadingView();
    var t = getTest(parts[2]);
    if (!t) return crumbs('Not found') + '<h1>Test not found</h1><p>It may have been removed. <a href="#/tests">See all tests</a></p>';
    if (!loaded(t)) return loadingView('Loading the questions…');
    if (sub === 'result' || t.status === 'done') return t.status === 'done' ? resultView(t) : examView(t);
    return t.status === 'ready' ? rulesView(t) : examView(t);
  }
  function bind(parts) {
    var sub = parts[1], root = document.getElementById('app');
    if (!sub) return bindHub(root);
    if (sub === 'new') {
      var k = parts[2], spec = k === 'chapter' ? { kind: 'chapter', k: parts[3] + '/' + parts[4] } : k === 'subject' ? { kind: 'subject', s: parts[3] } : { kind: 'full' };
      return create(spec, true);
    }
    var t = getTest(parts[2]);
    if (!t) return;
    if (!loaded(t)) {
      app().loadLessonFiles(lessonKeys(t), function (n, total) { var b = document.getElementById('t-prog'); if (b) b.textContent = n + ' of ' + total; }, function (ok) { if (ok) app().route(); else failed(); });
      return;
    }
    if (sub === 'result' && t.status !== 'done') { location.replace('#/tests/run/' + t.id); return; }
    if (sub === 'run' && t.status === 'done') { location.replace('#/tests/result/' + t.id); return; }
    if (t.status === 'ready') {
      root.querySelector('[data-act="begin"]').addEventListener('click', function () { t.status = 'running'; t.started = Date.now(); putTest(t); app().route(); });
      root.querySelector('[data-act="cancel"]').addEventListener('click', function () { removeTest(t.id); location.hash = '#/tests'; });
    } else if (t.status === 'running') bindExam(t);
    else bindResult(root, t);
  }
  function bindHub(root) {
    var hist = document.getElementById('t-hist');
    if (hist) historyChart(hist, db().list.filter(function (t) { return t.status === 'done'; }));
    var form = { n: 10, diff: 'mixed', mpq: 2 };
    root.querySelectorAll('.t-form .sim-seg[data-f]').forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        g.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        form[g.getAttribute('data-f')] = g.getAttribute('data-f') === 'diff' ? b.getAttribute('data-v') : +b.getAttribute('data-v');
      });
    });
    root.querySelectorAll('.t-subj button').forEach(function (b) { b.addEventListener('click', function () { b.classList.toggle('on'); }); });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-start]');
      if (!b) return;
      var v = b.getAttribute('data-start'), spec;
      if (openTest() && !confirm('You have an unfinished test. Start a new one anyway? (The unfinished one stays saved.)')) return;
      if (v === 'full') spec = { kind: 'full' };
      else if (v.indexOf('subject:') === 0) spec = { kind: 'subject', s: v.slice(8) };
      else if (v === 'chapter') spec = { kind: 'chapter', k: document.getElementById('t-ch').value };
      else {
        var subs = [].slice.call(root.querySelectorAll('.t-subj button.on')).map(function (x) { return x.getAttribute('data-s'); });
        if (!subs.length) { alert('Choose at least one subject.'); return; }
        spec = { kind: 'custom', keys: [].concat.apply([], subs.map(chaptersOf)), n: form.n, diff: form.diff, mpq: form.mpq };
      }
      b.disabled = true;
      b.innerHTML = 'Preparing… <span id="t-prog"></span>';
      create(spec);
    });
  }
  function bindResult(root, t) {
    var box = document.getElementById('t-time');
    if (box) timeChart(box, t);
    if (JEE.fx && !t.cheered && 100 * t.result.score / t.result.max >= 60) { t.cheered = true; putTest(t); JEE.fx.confetti(0, 0, { rain: true, n: 160 }); }
    var f = root.querySelector('.t-filter');
    f.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      f.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('active', c === b); });
      var k = b.getAttribute('data-f');
      root.querySelectorAll('.t-rq').forEach(function (c) { c.hidden = !(k === 'all' || (k === 'm' ? c.getAttribute('data-m') === '1' : c.getAttribute('data-st') === k)); });
    });
    root.querySelector('[data-again]').addEventListener('click', function (e) {
      e.currentTarget.disabled = true;
      create(t.spec || { kind: t.kind });
    });
  }

  // Leaving the exam page (any navigation) saves the latest state and stops the clock.
  function leave() { if (run && run.t && run.t.status === 'running') putTest(run.t); stopTimer(); }
  JEE.tests = { view: view, bind: bind, open: openTest, resumeBanner: function () { return JEE.app ? resumeBanner() : ''; }, leave: leave,
    _build: function (spec) { return build(spec); }, _grade: grade };
})();
