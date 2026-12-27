/* مكافآت الأولاد — كل البيانات محفوظة على الجهاز (localStorage) */
(function () {
  'use strict';

  var STORE = 'kids-rewards-v1';
  var VER = '2026.12.27.1';
  var ARD = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  var DEFAULT_TASKS = [
    { id: 'fajr', name: 'صلاة الفجر', icon: '🌅' },
    { id: 'dhuhr', name: 'صلاة الظهر', icon: '☀️' },
    { id: 'asr', name: 'صلاة العصر', icon: '🌤️' },
    { id: 'maghrib', name: 'صلاة المغرب', icon: '🌇' },
    { id: 'isha', name: 'صلاة العشاء', icon: '🌙' },
    { id: 'study', name: 'المذاكرة', icon: '📚' },
    { id: 'bath', name: 'الاستحمام', icon: '🚿' },
    { id: 'qread', name: 'قراءة القرآن', icon: '📖' },
    { id: 'qmem', name: 'حفظ القرآن', icon: '🧠' },
    { id: 'clean', name: 'التنظيف', icon: '🧹' },
    { id: 'tidy', name: 'ترتيب المكان', icon: '🛏️' }
  ];
  var DEFAULT_KIDS = [{ name: 'أحمد', sex: 'boy' }, { name: 'مريم', sex: 'girl' }, { name: 'يوسف', sex: 'boy' }];
  var CUSTOM_ICONS = ['⭐', '🎯', '🧼', '🍽️', '🐟', '🎨', '🏃', '💧', '🧸', '🌱'];

  /* ---------- أدوات ---------- */
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function money(v) {
    var x = Math.round(v * 100) / 100;
    var s = (x % 1 === 0) ? String(x) : x.toFixed(2).replace(/0$/, '');
    return ar(s.replace('.', '٫'));
  }
  function uid(p) { return (p || 'x') + Math.random().toString(36).slice(2, 8); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ---------- الأفاتار ---------- */
  function avatarSVG(sex) {
    var girl = sex === 'girl';
    var bg = girl ? '#ffe3ee' : '#dfeeff';
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">' +
      '<circle cx="50" cy="50" r="50" fill="' + bg + '"/>' +
      '<path d="M50 74c-11 0-19 6-21 15h42c-2-9-10-15-21-15z" fill="' + (girl ? '#ffb6cf' : '#7fb8ee') + '"/>' +
      (girl ? '<circle cx="50" cy="49" r="30" fill="#f6a8c2"/>' : '') +
      '<circle cx="50" cy="52" r="21" fill="#f8cba6"/>' +
      (girl ? '' : '<path d="M29 51c0-13 9-21 21-21s21 8 21 21c-1-3-4-5-7-6-4 2-9 3-14 3s-10-1-14-3c-3 1-6 3-7 6z" fill="#6b4a2f"/>') +
      '<circle cx="43" cy="53" r="2.3" fill="#4a3728"/><circle cx="57" cy="53" r="2.3" fill="#4a3728"/>' +
      '<path d="M44 61q6 5 12 0" stroke="#b96a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }
  function avatarSrc(kid) { return (kid && kid.img) ? kid.img : avatarSVG(kid && kid.sex); }
  function avatarTag(kid, cls) {
    return '<img class="av ' + (cls || '') + '" src="' + avatarSrc(kid) + '" alt="' + esc(kid.name) + '">';
  }

  /* ---------- التواريخ ---------- */
  function dkey(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }
  function todayKey() { return dkey(new Date()); }
  function startOfWeek(d) {
    var ws = S.settings.weekStart;
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var diff = (x.getDay() - ws + 7) % 7;
    x.setDate(x.getDate() - diff);
    return x;
  }
  function weekKeys(offset) {
    var s = startOfWeek(new Date());
    s.setDate(s.getDate() + (offset || 0) * 7);
    var out = [];
    for (var i = 0; i < 7; i++) {
      var d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + i);
      out.push(dkey(d));
    }
    return out;
  }
  function weekRangeText(offset) {
    var s = startOfWeek(new Date());
    s.setDate(s.getDate() + (offset || 0) * 7);
    var e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6);
    return DAYS[s.getDay()] + ' ' + ar(s.getDate()) + ' ' + MONTHS[s.getMonth()] + ' – ' + DAYS[e.getDay()] + ' ' + ar(e.getDate()) + ' ' + MONTHS[e.getMonth()];
  }

  /* ---------- الحالة ---------- */
  var S = null;

  function seed() {
    var kids = DEFAULT_KIDS.map(function (k) { return { id: uid('k'), name: k.name, sex: k.sex, img: null }; });
    return {
      settings: { coin: 0.5, gain: 1, deduct: 1, weekStart: 6 },
      kids: kids,
      tasks: DEFAULT_TASKS.map(function (t) { return { id: t.id, name: t.name, icon: t.icon, custom: false }; }),
      log: {}
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && s.settings && Array.isArray(s.kids) && Array.isArray(s.tasks)) {
          s.log = s.log || {};
          s.settings.coin = num(s.settings.coin, 0.5);
          s.settings.gain = num(s.settings.gain, 1);
          s.settings.deduct = num(s.settings.deduct, 1);
          s.settings.weekStart = (typeof s.settings.weekStart === 'number') ? s.settings.weekStart : 6;
          s.kids.forEach(function (k) {
            if (!k.sex) k.sex = (/مريم|سارة|فاطمة|هنا|ملك|جنى|نور|حبيبة|ياسمين|رحمه|رحم|أسماء|امنية|أمنية/.test(k.name || '')) ? 'girl' : 'boy';
            if (typeof k.img !== 'string') k.img = null;
          });
          return s;
        }
      }
    } catch (e) { /* بيانات تالفة: نبدأ من جديد */ }
    return seed();
  }
  function num(v, dflt) {
    var n = parseFloat(v);
    return isFinite(n) && n >= 0 ? n : dflt;
  }
  function parseNum(v, dflt) {
    var t = String(v == null ? '' : v).trim();
    t = t.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
         .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
         .replace(/[\u066B,\s]/g, '.')
         .replace(/[^0-9.]/g, '');
    var n = parseFloat(t);
    return isFinite(n) && n >= 0 ? n : dflt;
  }
  function arInput(val, decimal) {
    var inp = el('input');
    inp.type = 'text';
    inp.inputMode = decimal ? 'decimal' : 'numeric';
    inp.value = decimal ? money(val) : ar(val);
    inp.setAttribute('autocomplete', 'off');
    inp.addEventListener('focus', function () {
      inp._fresh = true;
      setTimeout(function () { try { inp.setSelectionRange(0, inp.value.length); } catch (e) { } }, 0);
    });
    inp.addEventListener('beforeinput', function () {
      if (inp._fresh) { inp.value = ''; inp._fresh = false; }
    });
    inp.addEventListener('blur', function () { inp._fresh = false; });
    return inp;
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(S)); }
    catch (e) { toast('مش قادر أحفظ على الجهاز'); }
  }

  /* ---------- الحسابات ---------- */
  function getCell(kidId, taskId, dk) {
    var row = S.log[dk] && S.log[dk][kidId];
    return row ? (row[taskId] || 0) : 0;
  }
  function setCell(kidId, taskId, val, dk) {
    if (!S.log[dk]) S.log[dk] = {};
    if (!S.log[dk][kidId]) S.log[dk][kidId] = {};
    if (val === 0) {
      delete S.log[dk][kidId][taskId];
      var any = Object.keys(S.log[dk][kidId]).length;
      if (!any) delete S.log[dk][kidId];
      if (!Object.keys(S.log[dk]).length) delete S.log[dk];
    } else {
      S.log[dk][kidId][taskId] = val;
    }
    save();
  }
  function statFor(kidId, keys) {
    var coins = 0, done = 0, missed = 0;
    keys.forEach(function (dk) {
      var row = S.log[dk] && S.log[dk][kidId];
      if (!row) return;
      S.tasks.forEach(function (t) {
        var v = row[t.id];
        if (v === 1) { coins += S.settings.gain; done++; }
        else if (v === -1) { coins -= S.settings.deduct; missed++; }
      });
    });
    var tot = done + missed;
    return { coins: coins, done: done, missed: missed, pct: tot ? Math.round(done * 100 / tot) : 0 };
  }
  function dueFor(coins) { return Math.max(0, coins) * S.settings.coin; }

  /* ---------- الرأس ---------- */
  function renderHeader() {
    var now = new Date();
    $('#dayName').textContent = DAYS[now.getDay()];
    $('#dayDate').textContent = ar(now.getDate()) + ' ' + MONTHS[now.getMonth()];
    $('#weekLabel').textContent = 'الأسبوع: ' + weekRangeText(0);
    $('#ver').textContent = 'الإصدار ' + ar(VER) + ' · البيانات محفوظة على جهازك';
  }

  /* ---------- تبويب اليوم ---------- */
  function renderToday() {
    var p = $('#p-today');
    p.innerHTML = '';
    if (!S.kids.length) {
      p.appendChild(el('div', 'card empty', '<span class="big">👶</span>مفيش أسماء لسه. ضيفي أسماء الأولاد من الإعدادات.'));
      var b = el('button', 'btn primary', 'افتحي الإعدادات');
      b.onclick = function () { showTab('settings'); };
      var w = el('div', 'btnrow'); w.style.justifyContent = 'center'; w.appendChild(b); p.appendChild(w);
      return;
    }
    if (!S.tasks.length) {
      p.appendChild(el('div', 'card empty', '<span class="big">📝</span>مفيش مهام. ضيفي مهمة من الإعدادات.'));
      return;
    }
    var dk = todayKey(), wk = weekKeys(0);
    S.kids.forEach(function (kid) {
      var card = el('div', 'kid'); card.dataset.kid = kid.id;
      var head = el('div', 'kid-h');
      var who = el('div', 'who', avatarTag(kid) + '<span class="kname">' + esc(kid.name) + '</span>');
      head.appendChild(who);
      var st = el('div', 'kstat');
      var today = statFor(kid.id, [dk]);
      var week = statFor(kid.id, wk);
      var c1 = el('span', 'chip gold', '<span>🪙</span> النهاردة <b data-today>' + ar(today.coins) + '</b>');
      var c2 = el('span', 'chip week', 'الأسبوع <b data-week>' + ar(week.coins) + '</b>');
      st.appendChild(c1); st.appendChild(c2);
      head.appendChild(st);
      card.appendChild(head);

      var tasks = el('div', 'tasks');
      S.tasks.forEach(function (t) {
        var v = getCell(kid.id, t.id, dk);
        var row = el('div', 'task');
        row.appendChild(el('span', 'ticon', t.icon || '⭐'));
        row.appendChild(el('span', 'tname', esc(t.name)));
        var faces = el('div', 'faces');
        var ok = el('button', 'face ok' + (v === 1 ? ' sel' : ''), '<span class="em">😀</span><small>أنجز</small>');
        ok.dataset.act = 'tap'; ok.dataset.kid = kid.id; ok.dataset.task = t.id; ok.dataset.v = '1';
        var no = el('button', 'face no' + (v === -1 ? ' sel' : ''), '<span class="em">😞</span><small>لم ينجز</small>');
        no.dataset.act = 'tap'; no.dataset.kid = kid.id; no.dataset.task = t.id; no.dataset.v = '-1';
        faces.appendChild(ok); faces.appendChild(no);
        row.appendChild(faces);
        tasks.appendChild(row);
      });
      card.appendChild(tasks);
      p.appendChild(card);
    });
  }

  function fly(anchor, text, val) {
    var r = anchor.getBoundingClientRect();
    var f = el('div', 'fly ' + (val > 0 ? 'plus' : 'minus'), text);
    f.style.left = (r.left + r.width / 2 - 12) + 'px';
    f.style.top = (r.top - 6) + 'px';
    document.body.appendChild(f);
    setTimeout(function () { f.remove(); }, 850);
  }
  function updateKidHead(kidId) {
    var card = document.querySelector('.kid[data-kid="' + kidId + '"]');
    if (!card) return;
    var t = card.querySelector('[data-today]'), w = card.querySelector('[data-week]');
    var dk = todayKey();
    if (t) {
      t.textContent = ar(statFor(kidId, [dk]).coins);
      var chip = t.parentNode; chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump');
    }
    if (w) w.textContent = ar(statFor(kidId, weekKeys(0)).coins);
  }

  /* ---------- تبويب الترتيب ---------- */
  function renderRank() {
    var p = $('#p-rank'); p.innerHTML = '';
    var card = el('div', 'card');
    card.appendChild(el('h2', 'set-h', '<span>🏆</span> مين الأكتر التزامًا'));
    card.appendChild(el('p', '', '<span style="font-size:13px;color:var(--ink2)">ترتيب الأسبوع الحالي بالكوينات ونسبة الإنجاز — ' + esc(weekRangeText(0)) + '</span>'));
    if (!S.kids.length) { p.appendChild(card); p.appendChild(el('div', 'card empty', 'ضيفي أسماء الأولاد من الإعدادات.')); return; }
    var wk = weekKeys(0);
    var rows = S.kids.map(function (k) { var s = statFor(k.id, wk); return { kid: k, s: s }; });
    rows.sort(function (a, b) { return b.s.coins - a.s.coins || b.s.pct - a.s.pct || a.kid.name.localeCompare(b.kid.name); });
    var medals = ['🥇', '🥈', '🥉'];
    var box = el('div', '');
    rows.forEach(function (r, i) {
      var row = el('div', 'rankrow');
      row.appendChild(el('span', 'medal', medals[i] || ar(i + 1)));
      var main = el('div', 'rk-main');
      var top = el('div', 'rk-top');
      top.appendChild(el('span', 'rk-name', avatarTag(r.kid, 'sm') + '<span>' + esc(r.kid.name) + '</span>'));
      top.appendChild(el('span', 'rk-coins', '🪙 ' + ar(r.s.coins)));
      main.appendChild(top);
      var bar = el('div', 'bar'); var fill = el('i'); fill.style.width = Math.max(0, Math.min(100, r.s.pct)) + '%'; bar.appendChild(fill);
      main.appendChild(bar);
      main.appendChild(el('div', 'rk-sub', 'نسبة الإنجاز ' + ar(r.s.pct) + '٪ · أنجز ' + ar(r.s.done) + ' · لم ينجز ' + ar(r.s.missed)));
      row.appendChild(main);
      box.appendChild(row);
    });
    card.appendChild(box);
    p.appendChild(card);
    var note = el('div', 'card', '<span style="font-size:13.5px;color:var(--ink2)">الكوين بيزيد لما تلمسي «أنجز» وينقص لما تلمسي «لم ينجز». لمستين على نفس الوش بترجّع الخانة زي ما كانت.</span>');
    p.appendChild(note);
  }

  /* ---------- تبويب التقرير ---------- */
  function renderReport() {
    var p = $('#p-report'); p.innerHTML = '';
    var thisWk = weekKeys(0), lastWk = weekKeys(-1);

    var c1 = el('div', 'card');
    var h1 = el('div', 'rep-h');
    h1.appendChild(el('h2', '', 'تقرير الأسبوع'));
    h1.appendChild(el('span', 'sub', esc(weekRangeText(0))));
    c1.appendChild(h1);

    var totalCoins = 0, totalMoney = 0;
    if (S.kids.length) {
      var t = el('table', 'tbl');
      t.innerHTML = '<thead><tr><th>الاسم</th><th>كوينات</th><th>أنجز</th><th>لم ينجز</th><th>الإنجاز</th><th>المستحق للتكريم</th></tr></thead>';
      var tb = el('tbody');
      S.kids.forEach(function (k) {
        var s = statFor(k.id, thisWk);
        var due = dueFor(s.coins);
        totalCoins += s.coins; totalMoney += due;
        var tr = el('tr');
        tr.innerHTML = '<td class="name"><span class="nm">' + avatarTag(k, 'sm') + esc(k.name) + '</span></td>' +
          '<td>' + ar(s.coins) + '</td>' +
          '<td>' + ar(s.done) + '</td>' +
          '<td>' + ar(s.missed) + '</td>' +
          '<td>' + ar(s.pct) + '٪</td>' +
          '<td class="money">' + money(due) + ' ج.م</td>';
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      c1.appendChild(t);
      var foot = el('div', 'rep-h'); foot.style.marginTop = '12px'; foot.style.marginBottom = '0';
      foot.appendChild(el('span', 'sub', 'قيمة الكوين: ' + money(S.settings.coin) + ' ج.م · كوينز المهمة: ' + ar(S.settings.gain) + ' · خصم عدم الإنجاز: ' + ar(S.settings.deduct)));
      foot.appendChild(el('span', 'money', 'الإجمالي ' + ar(totalCoins) + ' 🪙 = ' + money(totalMoney) + ' ج.م'));
      c1.appendChild(foot);
    } else {
      c1.appendChild(el('div', 'empty', 'ضيفي أسماء الأولاد من الإعدادات.'));
    }
    p.appendChild(c1);

    var c2 = el('div', 'card');
    var h2 = el('div', 'rep-h');
    h2.appendChild(el('h2', '', 'مقارنة بالأسبوع اللي فات'));
    h2.appendChild(el('span', 'sub', esc(weekRangeText(-1))));
    c2.appendChild(h2);
    if (S.kids.length) {
      var t2 = el('table', 'tbl');
      t2.innerHTML = '<thead><tr><th>الاسم</th><th>الأسبوع اللي فات</th><th>الأسبوع ده</th><th>الفرق</th></tr></thead>';
      var tb2 = el('tbody');
      S.kids.forEach(function (k) {
        var last = statFor(k.id, lastWk), now = statFor(k.id, thisWk);
        var d = now.coins - last.coins;
        var dTxt = d > 0 ? '<span class="up">▲ ' + ar(d) + '</span>' : d < 0 ? '<span class="down">▼ ' + ar(Math.abs(d)) + '</span>' : '<span class="same">زي ما هو</span>';
        var tr = el('tr');
        tr.innerHTML = '<td class="name"><span class="nm">' + avatarTag(k, 'sm') + esc(k.name) + '</span></td><td>' + ar(last.coins) + ' 🪙</td><td>' + ar(now.coins) + ' 🪙</td><td>' + dTxt + '</td>';
        tb2.appendChild(tr);
      });
      t2.appendChild(tb2);
      c2.appendChild(t2);
    } else {
      c2.appendChild(el('div', 'empty', 'مفيش بيانات لسه.'));
    }
    p.appendChild(c2);

    var c3 = el('div', 'card');
    c3.appendChild(el('h3', 'set-h', '<span>💡</span> إزاي بيتحسب'));
    c3.appendChild(el('div', '', '<div style="font-size:14px;color:var(--ink2);line-height:1.9">' +
      '• كل مهمة «أنجز» بتضيف ' + ar(S.settings.gain) + ' كوين، و«لم ينجز» بتنقص ' + ar(S.settings.deduct) + ' كوين.<br>' +
      '• المبلغ المستحق = مجموع كوينات الأسبوع × ' + money(S.settings.coin) + ' ج.م (بيتحسب على الكوينات الموجبة بس، يعني الخصم مش بيخلي عليها فلوس).<br>' +
      '• الأسبوع بيبدأ يوم ' + DAYS[S.settings.weekStart] + ' وبيتقفل آخر اليوم اللي قبله.' +
      '</div>'));
    p.appendChild(c3);
  }

  /* ---------- تبويب الإعدادات ---------- */
  function renderSettings() {
    var p = $('#p-settings'); p.innerHTML = '';

    /* الكوينز */
    var c1 = el('div', 'card');
    c1.appendChild(el('h2', 'set-h', '<span>🪙</span> قيمة الكوين'));

    var f1 = el('div', 'field');
    f1.appendChild(el('label', '', 'قيمة الكوين بالجنيه<span class="hint">المبلغ اللي بيتحسب لكل كوين في تقرير التكريم</span>'));
    var inCoin = arInput(S.settings.coin, true);
    f1.appendChild(inCoin);
    c1.appendChild(f1);
    var q = el('div', 'quick');
    [0.25, 0.5, 1, 2, 5].forEach(function (v) {
      var b = el('button', S.settings.coin === v ? 'on' : '', money(v) + ' ج.م');
      b.dataset.act = 'coin'; b.dataset.v = v;
      q.appendChild(b);
    });
    c1.appendChild(q);
    inCoin.addEventListener('change', function () {
      S.settings.coin = parseNum(inCoin.value, 0.5); save(); renderSettings(); toast('قيمة الكوين: ' + money(S.settings.coin) + ' ج.م');
    });

    var f2 = el('div', 'field');
    f2.appendChild(el('label', '', 'كوينات المهمة اللي اتعملت<span class="hint">الافتراضي كوين واحد</span>'));
    var inGain = arInput(S.settings.gain, false);
    f2.appendChild(inGain); c1.appendChild(f2);
    inGain.addEventListener('change', function () { S.settings.gain = parseNum(inGain.value, 1); save(); renderSettings(); toast('اتحفظ'); });

    var f3 = el('div', 'field');
    f3.appendChild(el('label', '', 'خصم المهمة اللي ما اتعملتش<span class="hint">الافتراضي كوين واحد كمان</span>'));
    var inDed = arInput(S.settings.deduct, false);
    f3.appendChild(inDed); c1.appendChild(f3);
    inDed.addEventListener('change', function () { S.settings.deduct = parseNum(inDed.value, 1); save(); renderSettings(); toast('اتحفظ'); });

    var f4 = el('div', 'field');
    f4.appendChild(el('label', '', 'بداية الأسبوع'));
    var sel = el('select');
    [[6, 'السبت'], [0, 'الأحد'], [1, 'الاثنين'], [5, 'الجمعة']].forEach(function (o) {
      var op = el('option', '', o[1]); op.value = o[0]; if (S.settings.weekStart === o[0]) op.selected = true; sel.appendChild(op);
    });
    f4.appendChild(sel); c1.appendChild(f4);
    sel.addEventListener('change', function () { S.settings.weekStart = parseInt(sel.value, 10); save(); renderHeader(); toast('بداية الأسبوع اتغيرت'); });
    p.appendChild(c1);

    /* الأولاد */
    var c2 = el('div', 'card');
    c2.appendChild(el('h2', 'set-h', '<span>👦</span> الأولاد'));
    var list = el('div', 'list');
    S.kids.forEach(function (k) {
      var blk = el('div', 'kidblock');
      var top = el('div', 'top');
      var av = el('button', 'avbtn', avatarTag(k, 'lg') + '<span class="cam">📷</span>');
      av.dataset.act = 'setphoto'; av.dataset.id = k.id; av.setAttribute('aria-label', 'صورة ' + k.name);
      top.appendChild(av);
      var inp = el('input'); inp.type = 'text'; inp.value = k.name; inp.setAttribute('aria-label', 'اسم الولد');
      inp.addEventListener('change', function () {
        var v = inp.value.trim();
        if (!v) { inp.value = k.name; toast('الاسم ما ينفعش يبقى فاضي'); return; }
        k.name = v; save(); toast('الاسم اتغير');
      });
      top.appendChild(inp);
      var del = el('button', 'iconbtn', '✕'); del.setAttribute('aria-label', 'شيل ' + k.name);
      del.dataset.act = 'delkid'; del.dataset.id = k.id;
      top.appendChild(del);
      blk.appendChild(top);

      var sub = el('div', 'sub');
      var seg = el('div', 'seg');
      [['boy', 'ولد 👦'], ['girl', 'بنت 👧']].forEach(function (o) {
        var b = el('button', k.sex === o[0] ? 'on' : '', o[1]);
        b.dataset.act = 'setsex'; b.dataset.id = k.id; b.dataset.v = o[0];
        seg.appendChild(b);
      });
      sub.appendChild(seg);
      if (k.img) {
        var rm = el('button', 'mini', 'شيل الصورة');
        rm.dataset.act = 'delphoto'; rm.dataset.id = k.id;
        sub.appendChild(rm);
      } else {
        sub.appendChild(el('span', 'hint2', 'دوسي على الصورة لتحميل صورة من الجهاز'));
      }
      blk.appendChild(sub);
      list.appendChild(blk);
    });
    c2.appendChild(list);
    var addRow = el('div', 'row'); addRow.style.marginTop = '10px';
    var addIn = el('input'); addIn.type = 'text'; addIn.placeholder = 'اسم ولد جديد'; addIn.id = 'newkid';
    var addSex = el('select'); addSex.id = 'newkidsex'; addSex.setAttribute('aria-label', 'نوع الولد');
    [['boy', 'ولد'], ['girl', 'بنت']].forEach(function (o) { var op = el('option', '', o[1]); op.value = o[0]; addSex.appendChild(op); });
    var addBtn = el('button', 'iconbtn add', '＋'); addBtn.dataset.act = 'addkid'; addBtn.setAttribute('aria-label', 'ضيف ولد');
    addRow.appendChild(addIn); addRow.appendChild(addSex); addRow.appendChild(addBtn);
    c2.appendChild(addRow);
    p.appendChild(c2);

    /* المهام */
    var c3 = el('div', 'card');
    c3.appendChild(el('h2', 'set-h', '<span>📝</span> المهام'));
    var list2 = el('div', 'list');
    S.tasks.forEach(function (t) {
      var row = el('div', 'row');
      row.appendChild(el('span', 'ticon', t.icon || '⭐'));
      var inp = el('input'); inp.type = 'text'; inp.value = t.name; inp.setAttribute('aria-label', 'اسم المهمة');
      inp.addEventListener('change', function () {
        var v = inp.value.trim(); if (!v) { inp.value = t.name; return; }
        t.name = v; save(); toast('اسم المهمة اتغير');
      });
      var del = el('button', 'iconbtn', '✕'); del.setAttribute('aria-label', 'شيل ' + t.name);
      del.dataset.act = 'deltask'; del.dataset.id = t.id;
      row.appendChild(inp); row.appendChild(del);
      list2.appendChild(row);
    });
    c3.appendChild(list2);
    var addRow2 = el('div', 'row'); addRow2.style.marginTop = '10px';
    var addIn2 = el('input'); addIn2.type = 'text'; addIn2.placeholder = 'مهمة جديدة (مثلاً: ترتيب الشنطة)'; addIn2.id = 'newtask';
    var addBtn2 = el('button', 'iconbtn add', '＋'); addBtn2.dataset.act = 'addtask'; addBtn2.setAttribute('aria-label', 'ضيف مهمة');
    addRow2.appendChild(addIn2); addRow2.appendChild(addBtn2);
    c3.appendChild(addRow2);
    var restore = el('button', 'btn ghost', 'رجّعي المهام الأصلية اللي اتشالت');
    restore.style.marginTop = '10px';
    restore.dataset.act = 'restore';
    c3.appendChild(restore);
    p.appendChild(c3);

    /* البيانات */
    var c4 = el('div', 'card');
    c4.appendChild(el('h2', 'set-h', '<span>🔒</span> البيانات'));
    c4.appendChild(el('div', '', '<div style="font-size:14px;color:var(--ink2);line-height:1.9">كل حاجة محفوظة على الجهاز ده بس — مفيش حساب ولا إيميل ولا حاجة بتطلع على أي سيرفر. لو مسحت بيانات المتصفح هتتمسح معاها.</div>'));
    var brow = el('div', 'btnrow');
    var reset = el('button', 'btn danger', 'مسح كل البيانات والبدء من جديد');
    reset.dataset.act = 'reset';
    brow.appendChild(reset);
    c4.appendChild(brow);
    p.appendChild(c4);
  }

  /* ---------- التبويبات ---------- */
  var current = 'today';
  function showTab(name) {
    current = name;
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) { b.classList.toggle('on', b.dataset.tab === name); });
    Array.prototype.forEach.call(document.querySelectorAll('.panel'), function (s) { s.classList.toggle('on', s.id === 'p-' + name); });
    if (name === 'today') renderToday();
    if (name === 'rank') renderRank();
    if (name === 'report') renderReport();
    if (name === 'settings') renderSettings();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- صور الأولاد ---------- */
  function pickPhoto(kidId) {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*';
    inp.style.display = 'none';
    document.body.appendChild(inp);
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0];
      inp.remove();
      if (!f) return;
      if (!/^image\//.test(f.type)) { toast('اختاري صورة من الجهاز'); return; }
      readPhoto(f, kidId);
    });
    inp.click();
  }
  function readPhoto(file, kidId) {
    var kid = S.kids.filter(function (k) { return k.id === kidId; })[0];
    if (!kid) return;
    var reader = new FileReader();
    reader.onerror = function () { toast('مش قادر أقرا الصورة'); };
    reader.onload = function () {
      var img = new Image();
      img.onerror = function () { toast('الصورة مش مقروءة، جرّبي صورة تانية'); };
      img.onload = function () {
        try {
          var size = 256;
          var c = document.createElement('canvas'); c.width = size; c.height = size;
          var ctx = c.getContext('2d');
          var s = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
          var sx = ((img.naturalWidth || img.width) - s) / 2;
          var sy = ((img.naturalHeight || img.height) - s) / 2;
          ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
          kid.img = c.toDataURL('image/jpeg', 0.85);
          save();
          renderSettings();
          toast('صورة ' + kid.name + ' اتحفظت على الجهاز');
        } catch (err) {
          toast('مش قادر أجهّز الصورة، جرّبي صورة تانية');
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest ? e.target.closest('.tab') : null;
    if (tab) { showTab(tab.dataset.tab); return; }

    var b = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b) return;
    var act = b.dataset.act;

    if (act === 'tap') {
      var kidId = b.dataset.kid, taskId = b.dataset.task, v = parseInt(b.dataset.v, 10);
      var dk = todayKey();
      var cur = getCell(kidId, taskId, dk);
      var next = (cur === v) ? 0 : v;
      setCell(kidId, taskId, next, dk);
      var card = document.querySelector('.kid[data-kid="' + kidId + '"]');
      if (card) {
        Array.prototype.forEach.call(card.querySelectorAll('.face[data-task="' + taskId + '"]'), function (x) {
          x.classList.toggle('sel', parseInt(x.dataset.v, 10) === next);
        });
      }
      updateKidHead(kidId);
      if (next !== 0) {
        fly(b, next === 1 ? '+' + ar(S.settings.gain) : '−' + ar(S.settings.deduct), next);
        if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) { } }
      }
      return;
    }

    if (act === 'coin') {
      S.settings.coin = parseFloat(b.dataset.v); save(); renderSettings(); toast('قيمة الكوين: ' + money(S.settings.coin) + ' ج.م');
      return;
    }
    if (act === 'setsex') {
      var kk = S.kids.filter(function (k) { return k.id === b.dataset.id; })[0];
      if (!kk) return;
      kk.sex = b.dataset.v === 'girl' ? 'girl' : 'boy';
      save(); renderSettings(); toast(kk.name + ': ' + (kk.sex === 'girl' ? 'بنت' : 'ولد'));
      return;
    }
    if (act === 'setphoto') { pickPhoto(b.dataset.id); return; }
    if (act === 'delphoto') {
      var kp = S.kids.filter(function (k) { return k.id === b.dataset.id; })[0];
      if (!kp) return;
      kp.img = null; save(); renderSettings(); toast('اتشالت صورة ' + kp.name);
      return;
    }
    if (act === 'addkid') {
      var inp = $('#newkid'); var name = (inp.value || '').trim();
      var sexSel = $('#newkidsex');
      if (!name) { toast('اكتبي اسم الولد الأول'); inp.focus(); return; }
      S.kids.push({ id: uid('k'), name: name, sex: (sexSel && sexSel.value === 'girl') ? 'girl' : 'boy', img: null });
      save(); renderSettings(); toast('اتضاف ' + name);
      return;
    }
    if (act === 'delkid') {
      var kid = S.kids.filter(function (k) { return k.id === b.dataset.id; })[0];
      if (!kid) return;
      if (!confirm('تشيلي ' + kid.name + '؟ كل درجاته هتتمسح.')) return;
      S.kids = S.kids.filter(function (k) { return k.id !== kid.id; });
      Object.keys(S.log).forEach(function (dk2) {
        if (S.log[dk2][kid.id]) {
          delete S.log[dk2][kid.id];
          if (!Object.keys(S.log[dk2]).length) delete S.log[dk2];
        }
      });
      save(); renderSettings(); toast('اتشال ' + kid.name);
      return;
    }
    if (act === 'addtask') {
      var in2 = $('#newtask'); var nm = (in2.value || '').trim();
      if (!nm) { toast('اكتبي اسم المهمة الأول'); in2.focus(); return; }
      var icon = CUSTOM_ICONS[S.tasks.length % CUSTOM_ICONS.length];
      S.tasks.push({ id: uid('t'), name: nm, icon: icon, custom: true });
      save(); renderSettings(); toast('اتضافت ' + nm);
      return;
    }
    if (act === 'deltask') {
      var task = S.tasks.filter(function (t) { return t.id === b.dataset.id; })[0];
      if (!task) return;
      if (!confirm('تشيلي مهمة «' + task.name + '» من كل الأولاد؟')) return;
      S.tasks = S.tasks.filter(function (t) { return t.id !== task.id; });
      Object.keys(S.log).forEach(function (dk3) {
        Object.keys(S.log[dk3]).forEach(function (kidId2) {
          delete S.log[dk3][kidId2][task.id];
        });
      });
      save(); renderSettings(); toast('اتشالت ' + task.name);
      return;
    }
    if (act === 'restore') {
      var missing = DEFAULT_TASKS.filter(function (d) { return !S.tasks.some(function (t) { return t.id === d.id; }); });
      if (!missing.length) { toast('كل المهام الأصلية موجودة'); return; }
      missing.forEach(function (d) { S.tasks.push({ id: d.id, name: d.name, icon: d.icon, custom: false }); });
      save(); renderSettings(); toast('رجعت ' + ar(missing.length) + ' مهمة');
      return;
    }
    if (act === 'reset') {
      if (!confirm('ده هيمسح كل الأولاد والمهام والدرجات من الجهاز. متأكدة؟')) return;
      S = seed(); save(); renderHeader(); renderSettings(); toast('بدأنا من جديد');
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target;
    if (!t || t.tagName !== 'INPUT') return;
    if (t.id === 'newkid') { e.preventDefault(); document.querySelector('[data-act="addkid"]').click(); }
    if (t.id === 'newtask') { e.preventDefault(); document.querySelector('[data-act="addtask"]').click(); }
  });

  /* ---------- التشغيل ---------- */
  S = load();
  save();
  renderHeader();
  renderToday();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* التطبيق شغال حتى لو التسجيل فشل */ });
    });
  }
})();
