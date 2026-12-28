/* نجوم البيت — تطبيق مهام ومكافآت للأولاد
   كل حاجة محفوظة على الجهاز نفسه (localStorage). مفيش سيرفر ولا تسجيل. */
'use strict';

/* ===== الاسم هنا في مكان واحد بس — غيّره من السطر ده ===== */
const APP_NAME = 'نجوم البيت';
/* ======================================================= */

const VER = '2026.12.28.1';
const KEY = 'stars-home-v1';
const OLD_KEY = 'kids-rewards-v1';
const WEEKDAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const WEEKDAYS_S = ['حد','اتنين','تلات','أربع','خميس','جمعة','سبت'];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

/* ---------- أيقونات SVG ---------- */
const IC = {
  moon:   '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun:    '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
  sunset: '<path d="M3 17.5h18M6.2 17.5a5.8 5.8 0 0 1 11.6 0"/><path d="M12 3.2v4.2M4.6 9.6l1.6 1.6M19.4 9.6l-1.6 1.6"/>',
  book:   '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  open:   '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
  drop:   '<path d="M12 2.7l5.3 5.3a7.5 7.5 0 1 1-10.6 0z"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  broom:  '<path d="M13 3l8 8-2.8 2.8-8-8z"/><path d="M10.2 8.8l-6.7 6.7 3.6 3.6 6.7-6.7"/>',
  spark:  '<path d="M11 3l1.7 4.6L17.3 9.3 12.7 11 11 15.6 9.3 11 4.7 9.3 9.3 7.6z"/><path d="M18 15.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z"/>',
  star:   '<path d="M12 3.2l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.2 6.6 20.1l1-6.1L3.2 9.7l6.1-.9z"/>',
  heart:  '<path d="M20.8 6.6a5 5 0 0 0-7.1 0L12 8.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-7.3a5 5 0 0 0 0-7.1z"/>',
  clock:  '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 2"/>'
};
const ICON_KEYS = ['moon','sun','sunset','book','open','drop','pencil','broom','spark','star','heart','clock'];

const FACE_HAPPY = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="fh" cx="34%" cy="28%"><stop offset="0" stop-color="#ffe98a"/><stop offset="1" stop-color="#ffb020"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#fh)"/><circle cx="23" cy="26.5" r="3.6" fill="#5a3b00"/><circle cx="41" cy="26.5" r="3.6" fill="#5a3b00"/><path d="M20 37c3.6 6.2 8.4 9.2 12 9.2s8.4-3 12-9.2" stroke="#5a3b00" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="15.5" cy="36" r="4.2" fill="#ff8b94" opacity=".5"/><circle cx="48.5" cy="36" r="4.2" fill="#ff8b94" opacity=".5"/></svg>';
const FACE_SAD = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="fs" cx="34%" cy="28%"><stop offset="0" stop-color="#dfe5ff"/><stop offset="1" stop-color="#93a4ea"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#fs)"/><circle cx="23" cy="27" r="3.6" fill="#2b3468"/><circle cx="41" cy="27" r="3.6" fill="#2b3468"/><path d="M22 44.5c2.9-5.2 6.5-7.7 10-7.7s7.1 2.5 10 7.7" stroke="#2b3468" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M44.5 32.5s3.2 3.6 3.2 5.5a3.2 3.2 0 0 1-6.4 0c0-1.9 3.2-5.5 3.2-5.5z" fill="#7fd4ff"/></svg>';
const COIN = '<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#ffc94d"/><circle cx="12" cy="12" r="7.8" fill="#ffdf8a"/><path d="M12 6.6l1.5 3.1 3.4.5-2.5 2.4.6 3.4L12 14.4l-3 1.6.6-3.4L7.1 10.2l3.4-.5z" fill="#a56b00"/></svg>';
const LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.9 6 6.6 1-4.8 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.5 9.4l6.6-1z"/></svg>';

/* ---------- أدوات ---------- */
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
function ar(v){ return String(v).replace(/[0-9]/g, d => AR_DIGITS[+d]); }
function parseNum(v){
  if (typeof v === 'number') return v;
  const map = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','٫':'.',',':'.'};
  const s = String(v ?? '').replace(/[٠-٩٫,]/g, ch => map[ch] ?? ch).replace(/[^\d.\-]/g,'');
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
}
function money(n){
  const v = Math.round(n * 100) / 100;
  return ar(String(v).replace(/\.00$/,''));
}
function ymd(d){ const p = x => String(x).padStart(2,'0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`; }
function fromYmd(s){ const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); }
function uid(){ return 'k' + Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4); }
function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function hijri(d){
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day:'numeric', month:'long', year:'numeric' }).format(d).replace('هـ','هـ');
  } catch(e){ return ''; }
}

/* ---------- الحالة ---------- */
function defaultState(){
  const tasks = [
    ['صلاة الفجر','moon'],['صلاة الظهر','sun'],['صلاة العصر','sunset'],['صلاة المغرب','sunset'],['صلاة العشاء','moon'],
    ['مذاكرة','pencil'],['الاستحمام','drop'],['قراءة قرآن','open'],['حفظ قرآن','book'],['ترتيب المكان','broom'],['تنظيف','spark']
  ].map(([name, icon]) => ({ id: uid(), name, icon, days: [0,1,2,3,4,5,6] }));
  return {
    v: 1,
    settings: { coin: 0.5, gain: 1, deduct: 1, weekStart: 6, sound: true, theme: 'dark' },
    kids: [], tasks, log: {}
  };
}
function migrateOld(){
  try {
    const raw = localStorage.getItem(OLD_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw);
    const st = defaultState();
    if (Array.isArray(o.kids) && o.kids.length){
      st.kids = o.kids.map(k => ({ id: k.id || uid(), name: String(k.name || '').trim() || 'بدون اسم', sex: k.sex === 'f' ? 'f' : 'm', img: k.img || '' })).filter(k => k.name);
    }
    if (Array.isArray(o.tasks) && o.tasks.length){
      const old = o.tasks.filter(t => t && t.name);
      if (old.length) st.tasks = old.map(t => ({ id: t.id || uid(), name: t.name, icon: t.icon || 'star', days: [0,1,2,3,4,5,6] }));
    }
    if (o.log && typeof o.log === 'object') st.log = o.log;
    if (o.settings){
      const s = o.settings;
      if (isFinite(+s.coin)) st.settings.coin = +s.coin;
      if (isFinite(+s.gain)) st.settings.gain = +s.gain;
      if (isFinite(+s.deduct)) st.settings.deduct = +s.deduct;
      if (isFinite(+s.weekStart)) st.settings.weekStart = +s.weekStart;
    }
    return st.kids.length ? st : null;
  } catch(e){ return null; }
}
function load(){
  try {
    const raw = localStorage.getItem(KEY);
    if (raw){
      const s = JSON.parse(raw);
      s.settings = Object.assign(defaultState().settings, s.settings || {});
      if (!Array.isArray(s.kids)) s.kids = [];
      if (!Array.isArray(s.tasks) || !s.tasks.length) s.tasks = defaultState().tasks;
      if (!s.log || typeof s.log !== 'object') s.log = {};
      return s;
    }
  } catch(e){}
  const old = migrateOld();
  const st = old || defaultState();
  save(st);
  return st;
}
function save(s){
  try { localStorage.setItem(KEY, JSON.stringify(s || S)); } catch(e){ toast('مساحة التخزين اتملّت — امسحي صورة كبيرة'); }
}

let S = load();
let route = S.kids.length ? 'pick' : 'setup';
let kidId = null;
let viewDate = ymd(new Date());
let weekDay = new Date().getDay();
let pendingPhotoFor = null;
let justSaved = null;

/* ---------- الصوت ---------- */
const Sound = {
  ctx: null, bufs: {}, started: false,
  names: ['cheer1','cheer2','sad1','sad2','alldone'],
  init(){
    if (!this.ctx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    if (!this.started){ this.started = true; this.load(); }
    return this.ctx;
  },
  async load(){
    for (const n of this.names){
      if (this.bufs[n]) continue;
      try {
        const src = (window.KIDS_AUDIO && window.KIDS_AUDIO[n]) || ('audio/' + n + '.mp3');
        const r = await fetch(src);
        if (!r.ok) continue;
        const b = await r.arrayBuffer();
        this.bufs[n] = await new Promise((res, rej) => this.ctx.decodeAudioData(b, res, rej));
      } catch(e){}
    }
  },
  play(name){
    if (!S.settings.sound) return;
    const ctx = this.init();
    if (!ctx) return;
    const buf = this.bufs[name];
    if (buf){
      const src = ctx.createBufferSource();
      const g = ctx.createGain();
      g.gain.value = 0.95;
      src.buffer = buf; src.connect(g); g.connect(ctx.destination); src.start();
      return;
    }
    this.synth(name);
  },
  tone(freq, start, dur, type, vol){
    const ctx = this.ctx;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol == null ? 0.18 : vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  },
  synth(name){
    if (name === 'sad1' || name === 'sad2'){
      this.tone(392, 0, .38, 'sine', .16);
      this.tone(311, .22, .5, 'sine', .15);
    } else if (name === 'alldone'){
      [523,659,784,1047].forEach((f,i) => this.tone(f, i*.1, .3, 'triangle', .16));
    } else {
      [523,659,784,1047].forEach((f,i) => this.tone(f, i*.075, .24, 'triangle', .15));
    }
  }
};

/* ---------- حساب ---------- */
function weekDates(base){
  const d = base || new Date();
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = (start.getDay() - S.settings.weekStart + 7) % 7;
  start.setDate(start.getDate() - diff);
  return Array.from({ length: 7 }, (_, i) => { const x = new Date(start); x.setDate(start.getDate() + i); return x; });
}
function tasksForDate(dateStr){
  const wd = fromYmd(dateStr).getDay();
  return S.tasks.filter(t => (t.days || []).includes(wd));
}
function markOf(kid, dateStr, taskId){
  const d = S.log[dateStr];
  if (!d || !d[kid]) return 0;
  return d[kid][taskId] || 0;
}
function setMark(kid, dateStr, taskId, val){
  if (!S.log[dateStr]) S.log[dateStr] = {};
  if (!S.log[dateStr][kid]) S.log[dateStr][kid] = {};
  const cur = S.log[dateStr][kid][taskId] || 0;
  if (cur === val) delete S.log[dateStr][kid][taskId];
  else S.log[dateStr][kid][taskId] = val;
  if (!Object.keys(S.log[dateStr][kid]).length) delete S.log[dateStr][kid];
  if (!Object.keys(S.log[dateStr]).length) delete S.log[dateStr];
  save();
}
function coinsOf(kid, dateStr){
  const d = S.log[dateStr] && S.log[dateStr][kid];
  if (!d) return 0;
  let c = 0;
  for (const tid in d){
    if (d[tid] === 1) c += S.settings.gain;
    else if (d[tid] === -1) c -= S.settings.deduct;
  }
  return c;
}
function weekCoins(kid, base){
  return weekDates(base).reduce((sum, d) => sum + coinsOf(kid, ymd(d)), 0);
}
function dayProgress(kid, dateStr){
  const ts = tasksForDate(dateStr);
  const done = ts.filter(t => markOf(kid, dateStr, t.id) === 1).length;
  return { done, total: ts.length, pct: ts.length ? Math.round(done * 100 / ts.length) : 0 };
}
function kidById(id){ return S.kids.find(k => k.id === id) || null; }

/* ---------- صور رمزية ---------- */
function avatarSvg(sex){
  const boy = sex !== 'f';
  const bg = boy ? '#dfeeff' : '#ffe3ee';
  const body = boy ? '#7fb8ee' : '#ffb6cf';
  const hair = boy ? '#6b4a2f' : '#f6a8c2';
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="50" fill="${bg}"/><path d="M50 74c-11 0-19 6-21 15h42c-2-9-10-15-21-15z" fill="${body}"/><circle cx="50" cy="49" r="${boy ? 21 : 30}" fill="${hair}"/><circle cx="50" cy="52" r="21" fill="#f8cba6"/><circle cx="43" cy="53" r="2.4" fill="#4a3728"/><circle cx="57" cy="53" r="2.4" fill="#4a3728"/><path d="M44 61q6 5 12 0" stroke="#b96a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
}
function avatarHtml(kid, size){
  const cls = 'avatar' + (size ? ' ' + size : '');
  if (kid && kid.img) return `<div class="${cls}"><img src="${kid.img}" alt="${esc(kid.name)}"></div>`;
  const svg = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(avatarSvg(kid && kid.sex));
  return `<div class="${cls}"><img src="${svg}" alt="${esc(kid ? kid.name : '')}"></div>`;
}

/* ---------- واجهة ---------- */
const app = document.getElementById('app');
function toast(msg){
  const box = document.getElementById('toast'), t = document.getElementById('toastmsg');
  t.textContent = msg; box.firstElementChild.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => box.firstElementChild.classList.remove('show'), 2200);
}
function confetti(){
  const colors = ['#8b5cf6','#22d3ee','#ffc94d','#34d399','#fb7185'];
  for (let i = 0; i < 26; i++){
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.left = (10 + Math.random() * 80) + 'vw';
    c.style.top = (Math.random() * 20 - 10) + 'vh';
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (1.1 + Math.random() * 1.1) + 's';
    c.style.animationDelay = (Math.random() * .25) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2600);
  }
}
function celebrate(text){
  const box = document.createElement('div');
  box.className = 'celebrate';
  box.innerHTML = `<div class="big">${esc(text)}</div>`;
  document.body.appendChild(box);
  confetti();
  setTimeout(() => box.remove(), 1800);
}

function topbar(){
  const tabs = kidId ? [
    ['today','النهاردة'],['week','الأسبوع'],['rank','الترتيب'],['settings','إعدادات']
  ] : [];
  return `<div class="topbar">
    <div class="brand"><span class="logo">${LOGO}</span><span>${esc(APP_NAME)}</span></div>
    <div class="spacer"></div>
    ${tabs.length ? `<div class="tabs">${tabs.map(([r,label]) => `<button class="tab ${route === r ? 'on' : ''}" data-act="go" data-route="${r}">${label}</button>`).join('')}</div>` : ''}
    ${kidId ? `<button class="iconbtn" data-act="go" data-route="pick" title="تغيير الاسم"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg></button>` : ''}
    <button class="iconbtn" data-act="theme" title="الوضع الغامق / الفاتح">${S.settings.theme === 'dark'
      ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.4"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'}</button>
    <button class="iconbtn" data-act="sound" title="الصوت">${S.settings.sound
      ? '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z"/><path d="M17 9a4.5 4.5 0 0 1 0 6"/><path d="M19.5 6.5a8 8 0 0 1 0 11"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>'}</button>
  </div>`;
}

/* ----- شاشة الإعداد / إدارة الأولاد ----- */
function viewSetup(){
  const first = !S.kids.length;
  return `
  <div class="pickhead">
    <h1>${first ? 'مين أولادك؟' : 'أولادك'}</h1>
    <p>${first ? 'اكتب أسماء أولادك وحطّ صورتهم لو حبيت — كل ده بيتحفظ على الجهاز بس.' : 'زوّد أو عدّل أو امسح أي اسم في أي وقت.'}</p>
  </div>
  <div class="panel" style="max-width:720px;margin:0 auto">
    <div id="kidsedit">
      ${S.kids.length ? S.kids.map((k, i) => `
        <div class="krow" data-kid="${k.id}">
          ${avatarHtml(k, 'sm')}
          <input type="text" class="kn" data-act="rename" data-kid="${k.id}" value="${esc(k.name)}" placeholder="اسم الولد" style="background:transparent;border:0;font-weight:800;font-size:17px;padding:6px 4px" />
          <button class="btn sm" data-act="sex" data-kid="${k.id}">${k.sex === 'f' ? 'بنت' : 'ولد'}</button>
          <button class="btn sm" data-act="photo" data-kid="${k.id}">${k.img ? 'تغيير الصورة' : 'صورة'}</button>
          ${k.img ? `<button class="btn sm" data-act="delphoto" data-kid="${k.id}">شيل</button>` : ''}
          <button class="btn sm danger" data-act="delkid" data-kid="${k.id}">مسح</button>
        </div>`).join('') : `<div class="empty">لسه مفيش أسماء — اكتب أول اسم تحت.</div>`}
    </div>
    <div class="row" style="margin-top:16px">
      <input type="text" id="newname" placeholder="اسم ابنك أو بنتك" style="flex:1;min-width:160px;padding:13px 16px;border-radius:14px;border:1px solid var(--line);background:var(--card2);font-weight:700" />
      <button class="btn primary" data-act="addkid">زوّد الاسم</button>
    </div>
    <div class="note">الصور بتتحفظ على الجهاز نفسه ومش بتترفع لأي مكان.</div>
    <div class="row" style="margin-top:18px">
      ${S.kids.length ? `<button class="btn primary" data-act="finishSetup">خلصت — يلا نبدأ</button>` : ''}
      ${!first ? `<button class="btn" data-act="go" data-route="pick">رجوع</button>` : ''}
    </div>
  </div>`;
}

/* ----- اختيار الاسم ----- */
function viewPick(){
  return `
  <div class="pickhead">
    <h1>مين بيلعب النهاردة؟</h1>
    <p>اختار اسمك ويلا نشوف مهام النهاردة</p>
  </div>
  <div class="kidgrid">
    ${S.kids.map(k => `
      <button class="kidcard" data-act="pickkid" data-kid="${k.id}">
        ${avatarHtml(k)}
        <div class="name">${esc(k.name)}</div>
        <div class="go">كوين النهاردة: ${ar(coinsOf(k.id, ymd(new Date())))}<br>مكافأة الأسبوع: ${ar(money(weekCoins(k.id) * S.settings.coin))} ج.م</div>
      </button>`).join('')}
    <button class="kidcard addcard" data-act="go" data-route="setup">
      <span class="plus">+</span>
      <div class="name" style="font-size:17px">${S.kids.length ? 'تعديل الأسماء' : 'ابدأ بكتابة الأسماء'}</div>
    </button>
  </div>`;
}

/* ----- النهاردة ----- */
function viewToday(){
  const kid = kidById(kidId);
  if (!kid) return viewPick();
  const d = fromYmd(viewDate);
  const today = ymd(new Date());
  const isToday = viewDate === today;
  const prog = dayProgress(kid.id, viewDate);
  const dayCoins = coinsOf(kid.id, viewDate);
  const wk = weekCoins(kid.id, d);
  const ts = tasksForDate(viewDate);
  const days = weekDates(d);
  const C = 2 * Math.PI * 52;

  const tasksHtml = ts.length ? ts.map(t => {
    const m = markOf(kid.id, viewDate, t.id);
    return `<div class="task ${m === 1 ? 'done' : m === -1 ? 'missed' : ''}" data-taskcard="${t.id}">
      <div class="top">
        <span class="ico"><svg viewBox="0 0 24 24">${IC[t.icon] || IC.star}</svg></span>
        <div>
          <div class="tname">${esc(t.name)}</div>
          <div class="val">أنجز <b>+${ar(S.settings.gain)}</b> · لم ينجز <b style="color:#fb7185">−${ar(S.settings.deduct)}</b></div>
        </div>
      </div>
      <div class="faces">
        <button class="face happy ${m === 1 ? 'on' : ''}" data-act="mark" data-v="1" data-task="${t.id}">${FACE_HAPPY}<span>أنجز</span></button>
        <button class="face sad ${m === -1 ? 'on' : ''}" data-act="mark" data-v="-1" data-task="${t.id}">${FACE_SAD}<span>لم ينجز</span></button>
      </div>
    </div>`;
  }).join('') : `<div class="empty">مفيش مهام متحددة لليوم ده — روح لتاب «الأسبوع» وحدّد المهام.</div>`;

  return `
  <div class="hero">
    ${avatarHtml(kid)}
    <div class="who">
      <h2>${esc(kid.name)}</h2>
      <div class="sub">${isToday ? 'النهاردة' : 'يوم'} ${WEEKDAYS[d.getDay()]} ${ar(d.getDate())} ${MONTHS[d.getMonth()]} ${ar(d.getFullYear())}${hijri(d) ? ' · ' + hijri(d) : ''}</div>
    </div>
    <div class="coinbox">
      <div class="pill gold">${COIN}<div><span class="lbl">كوين اليوم</span>${ar(dayCoins)}</div></div>
      <div class="pill">${COIN}<div><span class="lbl">كوين الأسبوع</span>${ar(wk)}</div></div>
      <div class="pill green"><div><span class="lbl">مكافأة الأسبوع</span>${ar(money(wk * S.settings.coin))} ج.م</div></div>
    </div>
  </div>

  <div class="grid today">
    <div class="panel">
      <h3><span class="dot"></span>إنجاز اليوم</h3>
      <div class="ringwrap">
        <div class="ring">
          <svg width="86" height="86" viewBox="0 0 118 118">
            <circle cx="59" cy="59" r="52" fill="none" stroke="var(--card3)" stroke-width="12"/>
            <circle cx="59" cy="59" r="52" fill="none" stroke="url(#grad)" stroke-width="12" stroke-linecap="round"
              stroke-dasharray="${C}" stroke-dashoffset="${C - C * prog.pct / 100}"/>
            <defs><linearGradient id="grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
          </svg>
          <div class="num">${ar(prog.pct)}%<small>${ar(prog.done)} من ${ar(prog.total)}</small></div>
        </div>
        <div class="ringtxt">
          <b>${prog.pct === 100 && prog.total ? 'كمّلت كل حاجة!' : prog.done ? 'ماشي حلو، كمّل' : 'لسه مبدأناش'}</b>
          <span>${ar(prog.done)} من ${ar(prog.total)} مهمة خلصت</span>
        </div>
      </div>
    </div>
    <div class="panel">
      <h3><span class="dot"></span>${isToday ? 'مهام النهاردة' : 'مهام ' + WEEKDAYS[d.getDay()] + ' ' + ar(d.getDate())}</h3>
      <div style="display:flex; align-items:center; gap:6px; margin-top:10px">
        <button class="iconbtn" data-act="shift" data-n="7" title="الأسبوع الجاي" style="flex:0 0 auto;width:34px;height:34px;border-radius:11px"><svg viewBox="0 0 24 24" style="width:18px;height:18px"><path d="M14 6l-6 6 6 6"/></svg></button>
        <div class="daystrip" style="flex:1;margin:0">
        ${days.map(x => {
          const ds = ymd(x), p = dayProgress(kid.id, ds);
          return `<button class="daychip ${ds === viewDate ? 'on' : ''} ${ds === today ? 'today' : ''}" data-act="day" data-date="${ds}">
            <div class="d">${WEEKDAYS_S[x.getDay()]}</div>
            <div class="n">${ar(x.getDate())}</div>
            <div class="bar"><i style="width:${p.pct}%"></i></div>
          </button>`;
        }).join('')}
        </div>
        <button class="iconbtn" data-act="shift" data-n="-7" title="الأسبوع اللي فات" style="flex:0 0 auto;width:34px;height:34px;border-radius:11px"><svg viewBox="0 0 24 24" style="width:18px;height:18px"><path d="M10 6l6 6-6 6"/></svg></button>
      </div>
      <div class="tasks" style="margin-top:16px">${tasksHtml}</div>
    </div>
  </div>`;
}

/* ----- الأسبوع ----- */
function viewWeek(){
  const kid = kidById(kidId);
  if (!kid) return viewPick();
  const days = weekDates(fromYmd(viewDate));
  const todayWd = new Date().getDay();
  const listHtml = `
    <div class="daystrip">
      ${days.map(d => `<button class="daychip ${d.getDay() === weekDay ? 'on' : ''} ${d.getDay() === todayWd ? 'today' : ''}" data-act="weekday" data-wd="${d.getDay()}">
        <div class="d">${WEEKDAYS_S[d.getDay()]}</div>
        <div class="n">${ar(d.getDate())}</div>
      </button>`).join('')}
    </div>
    <div style="margin-top:12px">
      ${S.tasks.map(t => `<div class="krow">
        <span class="ico" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(140deg,rgba(139,92,246,.35),rgba(34,211,238,.22))"><svg viewBox="0 0 24 24" style="width:19px;height:19px;stroke:#fff;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round">${IC[t.icon] || IC.star}</svg></span>
        <span class="kn" style="font-size:15px">${esc(t.name)}</span>
        <div class="switch ${(t.days || []).includes(weekDay) ? 'on' : ''}" data-act="toggle" data-task="${t.id}" data-wd="${weekDay}"><i></i></div>
      </div>`).join('')}
    </div>`;

  const gridHtml = `
    <div class="scrollx">
      <table class="wktable">
        <thead><tr>
          <th style="text-align:right">المهمة</th>
          ${days.map(d => `<th class="${ymd(d) === ymd(new Date()) ? 'now' : ''}">${WEEKDAYS_S[d.getDay()]}<br><span style="font-weight:600">${ar(d.getDate())}</span></th>`).join('')}
        </tr></thead>
        <tbody>
          ${S.tasks.map(t => `<tr>
            <td class="tname">${esc(t.name)}</td>
            ${days.map(d => `<td><button class="cell ${(t.days || []).includes(d.getDay()) ? 'on' : ''} ${ymd(d) === ymd(new Date()) ? 'today' : ''}" data-act="toggle" data-task="${t.id}" data-wd="${d.getDay()}"><svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11"/></svg></button></td>`).join('')}
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;

  return `
  <div class="panel" style="margin-top:4px">
    <h3><span class="dot"></span>جدول الأسبوع</h3>
    <div class="wk-mobile">
      <div class="note" style="margin:0 0 10px">اختار اليوم، وبعدين ظبّط مهامه.</div>
      ${listHtml}
    </div>
    <div class="wk-desktop">
      <div class="note" style="margin:0 0 10px">دوس على المربع تظبط المهمة على اليوم اللي تحبه.</div>
      ${gridHtml}
    </div>
    <div class="note">كل ولد بيمشي على نفس الجدول. تقدر تزوّد أو تمسح مهام من تاب «إعدادات».</div>
  </div>
  <div class="panel" style="margin-top:18px">
    <h3><span class="dot"></span>حصيلة الأسبوع</h3>
    <div class="rank">
      ${S.kids.map(k => {
        const wk = weekCoins(k.id, fromYmd(viewDate));
        return `<div class="rrow ${k.id === kidId ? 'me' : ''}">
          ${avatarHtml(k, 'xs')}
          <div class="rname">${esc(k.name)}<small>${ar(money(wk * S.settings.coin))} ج.م</small></div>
          <div class="rcoins">${ar(wk)} ${COIN}</div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

/* ----- الترتيب ----- */
function viewRank(){
  const rows = S.kids.map(k => ({ k, wk: weekCoins(k.id), today: coinsOf(k.id, ymd(new Date())) }))
    .sort((a, b) => b.wk - a.wk);
  const max = Math.max(1, ...rows.map(r => Math.abs(r.wk)));
  return `
  <div class="pickhead" style="margin-top:8px"><h1 style="font-size:clamp(24px,4vw,36px)">مين أكتر واحد ملتزم؟</h1><p>بالكوينز من بداية الأسبوع</p></div>
  <div class="panel">
    <div class="rank">
      ${rows.map((r, i) => `<div class="rrow ${r.k.id === kidId ? 'me' : ''}">
        <div class="medal r${i < 3 ? i + 1 : 'n'}">${ar(i + 1)}</div>
        ${avatarHtml(r.k, 'sm')}
        <div class="rname">${esc(r.k.name)}
          <small>النهاردة ${ar(r.today)} · الأسبوع ${ar(money(r.wk * S.settings.coin))} ج.م</small>
          <div class="rbar"><i style="width:${Math.round(Math.abs(r.wk) * 100 / max)}%"></i></div>
        </div>
        <div class="rcoins">${ar(r.wk)}</div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* ----- الإعدادات ----- */
function viewSettings(){
  const kid = kidById(kidId);
  return `
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
    <div class="panel">
      <h3><span class="dot"></span>الأولاد</h3>
      <div class="row"><button class="btn primary" data-act="go" data-route="setup">زوّد / عدّل / امسح الأسماء والصور</button></div>
      <div class="note">${ar(S.kids.length)} أسماء على الجهاز.</div>
    </div>

    <div class="panel">
      <h3><span class="dot"></span>قيمة الكوين والمكافأة</h3>
      <div class="field"><label>قيمة الكوين بالجنيه<span class="hint">المكافأة الأسبوعية = الكوينز × الرقم ده</span></label>
        <input type="number" step="0.25" min="0" data-set="coin" value="${S.settings.coin}" /></div>
      <div class="field"><label>كوينز لما ينجز</label><input type="number" step="1" min="0" data-set="gain" value="${S.settings.gain}" /></div>
      <div class="field"><label>كوينز لما مينجزش (بتتخصم)</label><input type="number" step="1" min="0" data-set="deduct" value="${S.settings.deduct}" /></div>
      <div class="field"><label>بداية الأسبوع</label>
        <select data-set="weekStart">${[6,0,1,2,3,4,5].map(wd => `<option value="${wd}" ${S.settings.weekStart === wd ? 'selected' : ''}>${WEEKDAYS[wd]}</option>`).join('')}</select></div>
    </div>

    <div class="panel">
      <h3><span class="dot"></span>المهام</h3>
      <div id="taskedit">
        ${S.tasks.map(t => `<div class="krow">
          <span class="ico" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(140deg,rgba(139,92,246,.35),rgba(34,211,238,.22))"><svg viewBox="0 0 24 24" style="width:19px;height:19px;stroke:#fff;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round">${IC[t.icon] || IC.star}</svg></span>
          <input type="text" class="kn" data-act="renametask" data-task="${t.id}" value="${esc(t.name)}" style="background:transparent;border:0;font-weight:700;font-size:15px;padding:4px" />
          <button class="btn sm danger" data-act="deltask" data-task="${t.id}">مسح</button>
        </div>`).join('')}
      </div>
      <div class="row" style="margin-top:12px">
        <input type="text" id="newtask" placeholder="مهمة جديدة" style="flex:1;min-width:120px;padding:11px 14px;border-radius:13px;border:1px solid var(--line);background:var(--card2);font-weight:700" />
        <button class="btn" data-act="addtask">زوّد</button>
      </div>
    </div>

    <div class="panel">
      <h3><span class="dot"></span>الشكل والصوت</h3>
      <div class="field"><label>الصوت<span class="hint">تشجيع لما ينجز وصوت زعل لما مينجزش</span></label>
        <div class="switch ${S.settings.sound ? 'on' : ''}" data-act="sound"><i></i></div></div>
      <div class="field"><label>الوضع الغامق</label>
        <div class="switch ${S.settings.theme === 'dark' ? 'on' : ''}" data-act="theme"><i></i></div></div>
      <div class="field"><label>تجربة الأصوات</label>
        <div class="row"><button class="btn sm" data-act="test" data-name="cheer1">تشجيع</button><button class="btn sm" data-act="test" data-name="sad1">زعل</button><button class="btn sm" data-act="test" data-name="alldone">خلّصت</button></div></div>
      <div class="note">الإصدار ${ar(VER)} · البيانات محفوظة على الجهاز. لو مسحت بيانات المتصفح هتتمسح معاها.</div>
      <div class="row" style="margin-top:12px"><button class="btn danger" data-act="reset">تصفير كل البيانات</button></div>
    </div>
  </div>`;
}

/* ---------- رسم ---------- */
function render(){
  document.body.classList.toggle('light', S.settings.theme === 'light');
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', S.settings.theme === 'light' ? '#f4f5fc' : '#080d1c');
  document.title = APP_NAME;
  let body = '';
  if (route === 'setup') body = viewSetup();
  else if (route === 'pick') body = viewPick();
  else if (route === 'today') body = viewToday();
  else if (route === 'week') body = viewWeek();
  else if (route === 'rank') body = viewRank();
  else if (route === 'settings') body = viewSettings();
  app.innerHTML = topbar() + body;
  const focusId = justSaved;
  justSaved = null;
  if (focusId){
    const el = document.querySelector(`[data-act="${focusId[0]}"][data-kid="${focusId[1]}"]`);
    if (el && el.focus) { el.focus(); if (el.setSelectionRange) { const n = el.value.length; el.setSelectionRange(n, n); } }
  }
}

/* ---------- أحداث ---------- */
const photoInput = document.createElement('input');
photoInput.type = 'file'; photoInput.accept = 'image/*'; photoInput.style.display = 'none';
document.body.appendChild(photoInput);
photoInput.addEventListener('change', () => {
  const f = photoInput.files && photoInput.files[0];
  photoInput.value = '';
  if (!f || !pendingPhotoFor) return;
  const kid = kidById(pendingPhotoFor);
  if (!kid) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const cv = document.createElement('canvas');
      cv.width = 256; cv.height = 256;
      const ctx = cv.getContext('2d');
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 256, 256);
      try { kid.img = cv.toDataURL('image/jpeg', 0.82); }
      catch(e){ toast('الصورة دي مش بتقرأ — جرّب صورة تانية'); return; }
      save(); toast('اتحفظت صورة ' + kid.name); render();
    };
    img.onerror = () => toast('الصورة دي مش بتقرأ — جرّب صورة تانية');
    img.src = reader.result;
  };
  reader.readAsDataURL(f);
});

document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  const kid = btn.dataset.kid;
  const task = btn.dataset.task;

  if (act === 'theme'){
    S.settings.theme = S.settings.theme === 'dark' ? 'light' : 'dark';
    save(); render(); return;
  }
  if (act === 'sound'){
    S.settings.sound = !S.settings.sound;
    save(); render();
    if (S.settings.sound) Sound.play('cheer2');
    return;
  }
  if (act === 'test'){ Sound.play(btn.dataset.name); return; }
  if (act === 'go'){ route = btn.dataset.route; render(); return; }
  if (act === 'pickkid'){
    kidId = kid; route = 'today'; viewDate = ymd(new Date());
    Sound.init();
    render(); return;
  }
  if (act === 'shift'){
    const n = parseInt(btn.dataset.n, 10);
    const d = fromYmd(viewDate); d.setDate(d.getDate() + n); viewDate = ymd(d); render(); return;
  }
  if (act === 'day'){ viewDate = btn.dataset.date; render(); return; }
  if (act === 'addkid'){
    const inp = document.getElementById('newname');
    const name = (inp && inp.value || '').trim();
    if (!name){ toast('اكتب الاسم الأول'); if (inp) inp.focus(); return; }
    S.kids.push({ id: uid(), name, sex: 'm', img: '' });
    save(); render();
    const inp2 = document.getElementById('newname'); if (inp2) inp2.focus();
    toast('اتزاد ' + name);
    return;
  }
  if (act === 'delkid'){
    const k = kidById(kid);
    if (!k) return;
    if (!confirm('تمسح ' + k.name + '؟ كل الكوينز بتاعته هتتمسح معاه.')) return;
    S.kids = S.kids.filter(x => x.id !== kid);
    for (const d in S.log){ if (S.log[d]) delete S.log[d][kid]; }
    if (kidId === kid){ kidId = null; route = S.kids.length ? 'pick' : 'setup'; }
    save(); render(); return;
  }
  if (act === 'sex'){
    const k = kidById(kid);
    if (k){ k.sex = k.sex === 'f' ? 'm' : 'f'; save(); render(); }
    return;
  }
  if (act === 'photo'){ pendingPhotoFor = kid; photoInput.click(); return; }
  if (act === 'delphoto'){
    const k = kidById(kid); if (k){ k.img = ''; save(); render(); } return;
  }
  if (act === 'finishSetup'){
    route = S.kids.length ? 'pick' : 'setup'; render(); return;
  }
  if (act === 'mark'){
    if (!kidId) return;
    const v = parseInt(btn.dataset.v, 10);
    const card = document.querySelector(`[data-taskcard="${task}"]`);
    const before = markOf(kidId, viewDate, task);
    setMark(kidId, viewDate, task, v);
    const after = markOf(kidId, viewDate, task);
    if (card){
      card.classList.remove('pop','shake');
      void card.offsetWidth;
      card.classList.add(after === v ? (v === 1 ? 'pop' : 'shake') : 'pop');
    }
    if (after === v){
      if (v === 1) Sound.play(Math.random() < 0.5 ? 'cheer1' : 'cheer2');
      else Sound.play(Math.random() < 0.5 ? 'sad1' : 'sad2');
    }
    render();
    const p = dayProgress(kidId, viewDate);
    if (v === 1 && p.total && p.done === p.total && before !== 1){
      setTimeout(() => { Sound.play('alldone'); celebrate('مبروك! خلّصت كل مهام اليوم'); }, 260);
    }
    return;
  }
  if (act === 'weekday'){ weekDay = parseInt(btn.dataset.wd, 10); render(); return; }
  if (act === 'toggle'){
    const t = S.tasks.find(x => x.id === task);
    if (!t) return;
    const wd = parseInt(btn.dataset.wd, 10);
    t.days = t.days || [];
    if (t.days.includes(wd)) t.days = t.days.filter(x => x !== wd);
    else t.days.push(wd);
    save(); render(); return;
  }
  if (act === 'addtask'){
    const inp = document.getElementById('newtask');
    const name = (inp && inp.value || '').trim();
    if (!name){ toast('اكتب اسم المهمة'); if (inp) inp.focus(); return; }
    S.tasks.push({ id: uid(), name, icon: 'star', days: [0,1,2,3,4,5,6] });
    save(); render(); toast('اتزادت ' + name); return;
  }
  if (act === 'deltask'){
    if (!confirm('تمسح المهمة دي من كل الأيام؟')) return;
    S.tasks = S.tasks.filter(x => x.id !== task);
    for (const d in S.log) for (const k in S.log[d]) delete S.log[d][k][task];
    save(); render(); return;
  }
  if (act === 'reset'){
    if (!confirm('هيتمسح كل حاجة: الأسماء والصور والمهام والكوينز. متأكد؟')) return;
    S = defaultState(); kidId = null; route = 'setup';
    save(); render(); return;
  }
});

document.addEventListener('input', (ev) => {
  const el = ev.target.closest('[data-act="rename"],[data-act="renametask"]');
  if (!el) return;
  if (el.dataset.act === 'rename'){
    const k = kidById(el.dataset.kid);
    if (k) { k.name = el.value; save(); }
  } else {
    const t = S.tasks.find(x => x.id === el.dataset.task);
    if (t) { t.name = el.value; save(); }
  }
});

document.addEventListener('change', (ev) => {
  const el = ev.target.closest('[data-set]');
  if (!el) return;
  const key = el.dataset.set;
  const val = parseNum(el.value);
  if (key === 'weekStart') S.settings.weekStart = parseInt(el.value, 10);
  else S.settings[key] = Math.max(0, val);
  save(); render();
});

/* ---------- تشغيل ---------- */
render();
if ('serviceWorker' in navigator){
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
