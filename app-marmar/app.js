/* نجوم البيت — تطبيق مهام ومكافآت للأولاد
   كل حاجة محفوظة على الجهاز نفسه (localStorage). مفيش سيرفر ولا تسجيل. */
'use strict';

/* ===== الاسم هنا في مكان واحد بس — غيّره من السطر ده ===== */
const APP_NAME = 'نجوم البيت';
/* ======================================================= */

const VER = '2027.01.01.9';
/* تصحيح من الأب/الأم بعد التسجيل — متفعّلش دلوقتي (سيبه false) */
const ALLOW_PARENT_CORRECTION = false;
const KEY = 'stars-home-v1';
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
const FACE_SKIP = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="#e7ecf7"/><circle cx="32" cy="32" r="27" fill="none" stroke="#9fb0cf" stroke-width="3" stroke-dasharray="7 6"/><path d="M22 32h20" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><path d="M26 22.5l12 19" stroke="#9fb0cf" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>';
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


/* ---------- مواقيت الصلاة (حساب فلكي على الجهاز، طريقة الهيئة المصرية العامة للمساحة) ---------- */
const PRAYER_DEFS = [['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
const PRAYER_ICON = { fajr:'moon', dhuhr:'sun', asr:'sunset', maghrib:'sunset', isha:'moon' };
const CITIES = [
  ['أسيوط', 27.1809, 31.1837], ['القاهرة', 30.0444, 31.2357], ['الجيزة', 30.0131, 31.2089],
  ['الإسكندرية', 31.2001, 29.9187], ['المنصورة', 31.0409, 31.3785], ['طنطا', 30.7865, 31.0004],
  ['الزقازيق', 30.5877, 31.5020], ['بنها', 30.4660, 31.1848], ['شبين الكوم', 30.5503, 31.0090],
  ['كفر الشيخ', 31.1107, 30.9388], ['دمياط', 31.4165, 31.8133], ['بورسعيد', 31.2653, 32.3019],
  ['الإسماعيلية', 30.5965, 32.2715], ['السويس', 29.9668, 32.5498], ['الفيوم', 29.3084, 30.8428],
  ['بني سويف', 29.0661, 31.0994], ['المنيا', 28.1099, 30.7503], ['سوهاج', 26.5591, 31.6957],
  ['قنا', 26.1551, 32.7160], ['الأقصر', 25.6872, 32.6396], ['أسوان', 24.0889, 32.8998],
  ['الغردقة', 27.2579, 33.8116], ['شرم الشيخ', 27.9158, 34.3300], ['مرسى مطروح', 31.3543, 27.2373]
];
const PT = {
  D2R: Math.PI / 180, R2D: 180 / Math.PI,
  sin(d){ return Math.sin(d * this.D2R); },
  cos(d){ return Math.cos(d * this.D2R); },
  tan(d){ return Math.tan(d * this.D2R); },
  arcsin(x){ return this.R2D * Math.asin(x); },
  arccos(x){ return this.R2D * Math.acos(x); },
  arctan2(y, x){ return this.R2D * Math.atan2(y, x); },
  arccot(x){ return this.R2D * Math.atan(1 / x); },
  fixAngle(a){ return ((a % 360) + 360) % 360; },
  fixHour(a){ return ((a % 24) + 24) % 24; },
  sunPosition(jd){
    const D = jd - 2451545.0;
    const g = this.fixAngle(357.529 + 0.98560028 * D);
    const q = this.fixAngle(280.459 + 0.98564736 * D);
    const L = this.fixAngle(q + 1.915 * this.sin(g) + 0.020 * this.sin(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const RA = this.fixHour(this.arctan2(this.cos(e) * this.sin(L), this.cos(L)) / 15);
    return { decl: this.arcsin(this.sin(e) * this.sin(L)), eqt: q / 15 - RA };
  },
  julian(y, m, d){
    if (m <= 2){ y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  },
  times(y, mo, d, lat, lng, tz, fajrAngle, ishaAngle){
    fajrAngle = fajrAngle || 19.5; ishaAngle = ishaAngle || 17.5;
    const self = this;
    const jd = this.julian(y, mo, d) - lng / (15 * 24);
    const midDay = (t) => self.fixHour(12 - self.sunPosition(jd + t).eqt);
    const sunAngleTime = (angle, t, dir) => {
      const decl = self.sunPosition(jd + t).decl;
      const noon = midDay(t);
      const x = (-self.sin(angle) - self.sin(decl) * self.sin(lat)) / (self.cos(decl) * self.cos(lat));
      const t2 = self.arccos(Math.max(-1, Math.min(1, x))) / 15;
      return noon + (dir === 'ccw' ? -t2 : t2);
    };
    const asrTime = (factor, t) => {
      const decl = self.sunPosition(jd + t).decl;
      const angle = -self.arccot(factor + self.tan(Math.abs(lat - decl)));
      return sunAngleTime(angle, t, 'cw');
    };
    const adj = (t) => self.fixHour(t + tz - lng / 15);
    return {
      fajr: adj(sunAngleTime(fajrAngle, 5 / 24, 'ccw')),
      sunrise: adj(sunAngleTime(0.833, 6 / 24, 'ccw')),
      dhuhr: adj(midDay(12 / 24)),
      asr: adj(asrTime(1, 13 / 24)),
      maghrib: adj(sunAngleTime(0.833, 18 / 24, 'cw')),
      isha: adj(sunAngleTime(ishaAngle, 18 / 24, 'cw'))
    };
  }
};
function tzOffsetFor(date){
  const tz = (S.settings.prayer && S.settings.prayer.tz) || 'Africa/Cairo';
  try {
    const dtf = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' });
    const part = (dtf.formatToParts(date).find(p => p.type === 'timeZoneName') || {}).value || '';
    if (part === 'GMT' || part === 'UTC') return 0;
    const m = part.match(/GMT([+-])(\d{2}):?(\d{2})?/);
    if (!m) return 2;
    const sign = m[1] === '-' ? -1 : 1;
    const hh = parseInt(m[2], 10), mm = m[3] ? parseInt(m[3], 10) : 0;
    return sign * (hh + mm / 60);
  } catch(e){ return 2; }
}
function prayerTimesFor(dateStr){
  const p = S.settings.prayer || {};
  const d = fromYmd(dateStr);
  const noonUtc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0));
  const tz = tzOffsetFor(noonUtc);
  const h = PT.times(d.getFullYear(), d.getMonth() + 1, d.getDate(), p.lat, p.lng, tz);
  const out = {};
  for (const k in h){
    const mins = Math.round(h[k] * 60) % 1440;
    const at = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0) + (mins - tz * 60) * 60000);
    out[k] = { mins, at };
  }
  return out;
}
function fmtHM(mins){
  const h24 = Math.floor(mins / 60) % 24, m = mins % 60;
  const suffix = h24 < 12 ? 'ص' : 'م';
  let h = h24 % 12;
  if (h === 0) h = 12;
  return ar(h) + ':' + ar(String(m).padStart(2, '0')) + ' ' + suffix;
}
function nextPrayer(){
  const now = Date.now();
  const t = prayerTimesFor(ymd(new Date()));
  for (const [k] of PRAYER_DEFS){
    if (t[k].at.getTime() > now) return { key: k, at: t[k].at, mins: t[k].mins };
  }
  const tm = new Date(); tm.setDate(tm.getDate() + 1);
  const t2 = prayerTimesFor(ymd(tm));
  return { key: 'fajr', at: t2.fajr.at, mins: t2.fajr.mins };
}
function nextPrayerLabel(){
  const n = nextPrayer();
  const label = (PRAYER_DEFS.find(x => x[0] === n.key) || ['', ''])[1];
  const diff = Math.max(0, Math.round((n.at.getTime() - Date.now()) / 60000));
  const hh = Math.floor(diff / 60), mm = diff % 60;
  const cd = hh ? `بعد ${ar(hh)} ساعة${mm ? ' و' + ar(mm) + ' دقيقة' : ''}` : `بعد ${ar(mm)} دقيقة`;
  return { label, time: fmtHM(n.mins), cd };
}

/* ---------- الحالة ---------- */
function defaultState(){
  const tasks = [
    ['صلاة الفجر','moon'],['صلاة الظهر','sun'],['صلاة العصر','sunset'],['صلاة المغرب','sunset'],['صلاة العشاء','moon'],
    ['مذاكرة','pencil'],['الاستحمام','drop'],['قراءة قرآن','open'],['حفظ قرآن','book'],['التنظيف وترتيب المكان','broom']
  ].map(([name, icon]) => ({ id: uid(), name, icon, days: [0,1,2,3,4,5,6] }));
  return {
    v: 1,
    settings: {
      coin: 0.5, gain: 1, deduct: 1, weekStart: 6, sound: true, theme: 'dark',
      prayer: { on: true, notify: false, city: 'أسيوط', lat: 27.1809, lng: 31.1837, tz: 'Africa/Cairo' },
      /* عقاب الصلاة: جاهز ومتوقف لحد ما الأرقام النهائية توصل — مش مربوط بحساب الكوينز */
      prayerPenalty: { on: true },
      /* استثناءات «أنجز الكل»: أي مهمة اسمها فيه أي كلمة من دي مش بتتعلم تلقائي */
      doneAllExclude: ['الاستحمام', 'الامتحان'],
      /* آخر أسبوع اتقفل واتعرضت شاشة مكافأته */
      lastRewardSeen: ''
    },
    penalties: [], penaltyRemoved: [],
    security: { pin: null },
    kids: [], tasks, log: {}, trash: [], weeks: []
  };
}
function load(){
  try {
    const raw = localStorage.getItem(KEY);
    if (raw){
      const s = JSON.parse(raw);
      s.settings = Object.assign(defaultState().settings, s.settings || {});
      s.settings.prayer = Object.assign(defaultState().settings.prayer, s.settings.prayer || {});
      if (!Array.isArray(s.kids)) s.kids = [];
      if (!Array.isArray(s.tasks) || !s.tasks.length) s.tasks = defaultState().tasks;
      if (!s.log || typeof s.log !== 'object') s.log = {};
      if (!Array.isArray(s.weeks)) s.weeks = [];
      return s;
    }
  } catch(e){}
  const st = defaultState();
  save(st);
  return st;
}
function save(s){
  try { localStorage.setItem(KEY, JSON.stringify(s || S)); return true; }
  catch(e){ console.warn('[save] localStorage فشل:', e && e.name, e && e.message); toast('مساحة التخزين اتملّت — امسحي صورة كبيرة'); return false; }
}

function migrateTasks(){
  const nm = (x) => (x || '').trim();
  const a = S.tasks.find(t => nm(t.name) === 'ترتيب المكان');
  const b = S.tasks.find(t => nm(t.name) === 'تنظيف');
  if (!a && !b) return;
  const keep = a || b;
  const drop = (a && b) ? b : null;
  keep.name = 'التنظيف وترتيب المكان';
  if (!keep.icon || keep.icon === 'spark') keep.icon = 'broom';
  if (drop){
    keep.days = Array.from(new Set([...(keep.days || []), ...(drop.days || [])])).sort((x, y) => x - y);
    Object.keys(S.log || {}).forEach(d => {
      const day = S.log[d];
      if (!day) return;
      Object.keys(day).forEach(kid => {
        const t = day[kid];
        if (!t) return;
        if (t[drop.id] !== undefined){
          const v1 = t[keep.id];
          const v2 = t[drop.id];
          let v = v1;
          if (v1 === undefined) v = v2;
          else if (v2 === 1) v = 1;
          else if (v2 === -1 && v1 !== 1) v = -1;
          t[keep.id] = v;
          delete t[drop.id];
        }
      });
    });
    S.tasks = S.tasks.filter(t => t.id !== drop.id);
  }
  save();
  console.log('[migrate] دمج التنظيف وترتيب المكان');
}

/* ---------- عقاب الصلاة: يوم −٢ · ٣ أيام −١٠ · أسبوع −٢٥ (مرة واحدة لكل حالة) ---------- */
const PEN_DAY = 2, PEN_3 = 10, PEN_WEEK = 25;
function prayerPenaltyOn(){ return !!(S.settings.prayerPenalty && S.settings.prayerPenalty.on !== false); }
function isPrayerTask(t){ return /^صلاة/.test((t && t.name) || ''); }
function prayerTasks(){ return S.tasks.filter(isPrayerTask); }
/* يوم «مصلاش» = كل علامات الصلاة في اليوم ده -1، ومفيش ولا صلاة متسجلة ولا «مفيش النهاردة» */
function missedPrayerDay(kidId, dateStr){
  const pts = prayerTasks();
  if (!pts.length) return false;
  const day = (S.log[dateStr] || {})[kidId] || {};
  let any = false, done = false;
  pts.forEach(t => {
    const v = day[t.id];
    if (v === undefined) return;
    any = true;
    if (v === 1 || v === 2) done = true;
  });
  return any && !done;
}
function eachDate(fromStr, toStr, fn){
  let d = fromYmd(fromStr);
  const end = fromYmd(toStr);
  while (d <= end){ fn(ymd(d)); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); }
}
function recomputePenalties(){
  if (!prayerPenaltyOn()){ S.penalties = []; return; }
  const days = Object.keys(S.log || {}).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  if (!days.length){ S.penalties = []; return; }
  const today = ymd(new Date());
  const from = days[0] < today ? days[0] : today;
  const removed = new Set(S.penaltyRemoved || []);
  const out = [];
  (S.kids || []).forEach(k => {
    let runStart = null, runLen = 0;
    const flush = () => {
      if (!runLen){ runStart = null; return; }
      let left = runLen, seg = 0;
      let cursor = fromYmd(runStart);
      while (left > 0){
        let take, coins, label;
        if (left >= 7){ take = 7; coins = PEN_WEEK; label = 'خصم صلاة — أسبوع كامل'; }
        else if (left >= 3){ take = 3; coins = PEN_3; label = 'خصم صلاة — ٣ أيام'; }
        else { take = 1; coins = PEN_DAY; label = 'خصم صلاة — يوم'; }
        const startD = cursor;
        const endD = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + take - 1);
        const key = k.id + '|' + runStart + '|' + seg;
        if (!removed.has(key)){
          out.push({ key, kid: k.id, date: ymd(endD), start: ymd(startD), days: take, coins: coins, label: label });
        }
        cursor = new Date(endD.getFullYear(), endD.getMonth(), endD.getDate() + 1);
        left -= take; seg++;
      }
      runStart = null; runLen = 0;
    };
    eachDate(from, today, (d) => {
      if (missedPrayerDay(k.id, d)){
        if (!runLen) runStart = d;
        runLen++;
      } else flush();
    });
    flush();
  });
  S.penalties = out;
}
function penaltyCoinsOf(kidId, dateStr){
  return (S.penalties || []).reduce((n, p) => (p.kid === kidId && p.date === dateStr ? n - p.coins : n), 0);
}
function allCoinsOf(kidId){
  let n = 0;
  Object.keys(S.log || {}).forEach(d => { n += coinsOf(kidId, d); });
  return n;
}

let S = load();
if (!Array.isArray(S.trash)) S.trash = [];
if (!S.security) S.security = { pin: null };
purgeTrash();
migrateTasks();
if (!Array.isArray(S.penalties)) S.penalties = [];
if (!Array.isArray(S.penaltyRemoved)) S.penaltyRemoved = [];
recomputePenalties();
save();
let route = S.kids.length ? 'pick' : 'setup';
let kidId = null;
let viewDate = ymd(new Date());
let viewDay = 'today';        /* 'today' | 'yesterday' — امبارح بيتفتح بنية المستخدم بس */
let weekDay = new Date().getDay();
let pendingPhotoFor = null;
let justSaved = null;
let rewardWeek = null;       /* بداية الأسبوع اللي شاشة مكافأته مفتوحة */
let rewardFrom = 'auto';     /* جاية من الفتح التلقائي ولا من تاب المكافآت */
let weekAtBoot = weekStartStr(new Date());

/* ---------- الصوت ---------- */
const Sound = {
  ctx: null, bufs: {}, loading: null, pending: [],
  names: ['right','wrong','done'],
  init(){
    if (!this.ctx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    if (!this.loading) this.loading = this.load();
    return this.ctx;
  },
  async load(){
    if (!window.KIDS_AUDIO) return;   /* مفيش ملفات صوت → الخطة البديلة (نغمات WebAudio) بدل طلبات 404 */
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
  playBuffer(buf){
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    g.gain.value = 1;
    src.buffer = buf; src.connect(g); g.connect(ctx.destination); src.start();
  },
  /* خطة بديلة: نغمة من WebAudio لو الملف ما اشتغلش */
  tone(freq, start, dur, type, vol){
    const ctx = this.ctx;
    if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol == null ? 0.18 : vol, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  },
  synth(name){
    if (name === 'right'){ [523,659,784,1047].forEach((f,i) => this.tone(f, i*0.08, 0.26, 'triangle', 0.16)); }
    else if (name === 'wrong'){ this.tone(311, 0, 0.32, 'sine', 0.18); this.tone(233, 0.18, 0.42, 'sine', 0.16); }
    else if (name === 'done'){ [523,659,784,1047,1319].forEach((f,i) => this.tone(f, i*0.11, 0.4, 'triangle', 0.15)); }
    else { [440,554,659].forEach((f,i) => this.tone(f, i*1.2, 1.2, 'sine', 0.11)); }
  },
  play(name){
    if (!S.settings.sound) return;
    const ctx = this.init();
    if (!ctx) return;
    const buf = this.bufs[name];
    if (buf){ this.playBuffer(buf); return; }
    if (!(window.KIDS_AUDIO && window.KIDS_AUDIO[name])){ this.synth(name); return; }
    if (this.pending.indexOf(name) === -1) this.pending.push(name);
    if (this.loading) this.loading.then(() => {
      const q = this.pending; this.pending = [];
      q.forEach(n => { if (this.bufs[n]) this.playBuffer(this.bufs[n]); });
    });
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

/* ---------- «أنجز الكل» ---------- */
let doneAllDay = 'today';
function doneAllExcluded(name){
  const list = (S.settings.doneAllExclude || []).map(x => String(x || '').trim()).filter(Boolean);
  const n = String(name || '');
  return list.some(w => n.indexOf(w) !== -1);
}
function yesterdayStr(){ const d = new Date(); d.setDate(d.getDate() - 1); return ymd(d); }
function yesterdayOpen(){
  /* «أمس» لحد ١٢ الضهر بتوقيت الجهاز، وبس لو لسه في نفس الأسبوع المفتوح */
  if (new Date().getHours() >= 12) return false;
  return weekStartStr(yesterdayStr()) === weekStartStr(new Date());
}
function doneAllDate(day){ return day === 'yesterday' && yesterdayOpen() ? yesterdayStr() : ymd(new Date()); }
function doneAllPending(kid, date){
  return tasksForDate(date).filter(t => markOf(kid, date, t.id) === 0 && !doneAllExcluded(t.name));
}
function bulkBar(kid){
  const date = ymd(new Date());
  const left = doneAllPending(kid.id, date).length;
  const ex = (S.settings.doneAllExclude || []).join(' · ');
  return `<div class="row" style="margin-top:14px;gap:8px">
    <button class="btn sm primary" data-act="doneall">أنجز الكل</button>
    <span class="badge">${ar(left)} مهمة هتتعلم</span>
  </div>
  <div class="note" style="margin:6px 0 0">مش هتتعلم: ${esc(ex || 'مفيش')}</div>`;
}
function coinsOf(kid, dateStr){
  const d = S.log[dateStr] && S.log[dateStr][kid];
  if (!d) return 0;
  let c = 0;
  for (const tid in d){
    if (d[tid] === 1) c += S.settings.gain;
    else if (d[tid] === -1) c -= S.settings.deduct;
  }
  return c + penaltyCoinsOf(kid, dateStr);
}
function weekCoins(kid, base){
  return weekDates(base).reduce((sum, d) => sum + coinsOf(kid, ymd(d)), 0);
}

/* ---------- الأسبوع: بيقفل لوحده الجمعة ١٢ بالليل (بداية السبت) ---------- */
function weekStartStr(when){
  const d = typeof when === 'string' ? fromYmd(when) : new Date(when.getFullYear(), when.getMonth(), when.getDate());
  const diff = (d.getDay() - (S.settings.weekStart ?? 6) + 7) % 7;
  d.setDate(d.getDate() - diff);
  return ymd(d);
}
function weekEndStr(startStr){
  const d = fromYmd(startStr); d.setDate(d.getDate() + 6); return ymd(d);
}
function weekTotals(kidId, startStr, endStr){
  let coins = 0, done = 0, missed = 0, skipped = 0;
  eachDate(startStr, endStr, (ds) => {
    coins += coinsOf(kidId, ds);
    const m = (S.log[ds] || {})[kidId] || {};
    for (const tid in m){
      if (m[tid] === 1) done++;
      else if (m[tid] === -1) missed++;
      else if (m[tid] === 2) skipped++;
    }
  });
  return { coins: Math.round(coins * 100) / 100, done, missed, skipped };
}
function weekSnapshot(startStr){
  const endStr = weekEndStr(startStr);
  const coin = Number(S.settings.coin) || 0;
  const kids = (S.kids || []).map(k => {
    const t = weekTotals(k.id, startStr, endStr);
    return { id: k.id, name: k.name, coins: t.coins, done: t.done, missed: t.missed, skipped: t.skipped,
             egp: Math.round(t.coins * coin * 100) / 100 };
  });
  return { start: startStr, end: endStr, closedAt: new Date().toISOString(), coin, kids };
}
/* يقفل أي أسبوع خلص ومحفوظش — بيشتغل لوحده عند فتح التطبيق وبعد نص الليل */
function closeWeeks(){
  if (!Array.isArray(S.weeks)) S.weeks = [];
  if (!(S.kids || []).length) return false;
  const days = Object.keys(S.log || {}).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  if (!days.length) return false;
  const cur = weekStartStr(new Date());
  const last = S.weeks.length ? S.weeks[S.weeks.length - 1].start : '';
  let start = weekStartStr(days[0]);
  if (last && last > start) start = last;
  if (start >= cur) return false;
  recomputePenalties();
  let added = false;
  while (start < cur){
    if (!S.weeks.some(w => w && w.start === start)){
      const snap = weekSnapshot(start);
      if (weekActivity(snap)){ S.weeks.push(snap); added = true; }   /* الأسبوع الفاضي مش بيتسجل */
    }
    const d = fromYmd(start); d.setDate(d.getDate() + 7); start = ymd(d);
  }
  if (added){
    S.weeks.sort((a, b) => (a.start < b.start ? -1 : 1));
    save();
  }
  return added;
}
function weekActivity(w){ return !!w && (w.kids || []).some(k => k.coins || k.done || k.missed || k.skipped); }
function pendingReward(){
  const seen = S.settings.lastRewardSeen || '';
  const list = (S.weeks || []).filter(w => w && w.start > seen && weekActivity(w));
  if (!list.length) return null;
  return list.reduce((a, b) => (a.start > b.start ? a : b));
}
function markRewardSeen(startStr){
  if (!startStr) return;
  if (startStr > (S.settings.lastRewardSeen || '')){ S.settings.lastRewardSeen = startStr; save(); }
}
function numAr(n){
  n = Math.round((Number(n) || 0) * 100) / 100;
  return (n < 0 ? '−' : '') + ar(String(Math.abs(n)));
}
function egpAr(n){ return numAr(n) + ' ج.م'; }
function weekRangeText(w){
  const a = fromYmd(w.start), b = fromYmd(w.end);
  const one = (d) => `<span class="nowrap">${WEEKDAYS[d.getDay()]} ${ar(d.getDate())} ${MONTHS[d.getMonth()]}</span>`;
  return one(a) + ' <span class="rwsep2">—</span> ' + one(b);
}
function rewardRows(w){
  const coin = Number(w.coin ?? S.settings.coin) || 0;
  return (w.kids || []).map(r => {
    const k = kidById(r.id) || { id: r.id, name: r.name, sex: 'm', img: '' };
    return { r, k, name: r.name || (k && k.name) || '', coins: r.coins || 0,
             egp: (r.egp !== undefined && r.egp !== null) ? r.egp : Math.round((r.coins || 0) * coin * 100) / 100,
             done: r.done || 0, missed: r.missed || 0, skipped: r.skipped || 0 };
  }).sort((a, b) => b.coins - a.coins);
}
function topIdOf(rows){
  if (!rows.length || !(rows[0].coins > 0)) return null;
  if (rows.length > 1 && rows[1].coins === rows[0].coins) return null;   /* تعادل = مفيش نجم واحد */
  return rows[0].r ? rows[0].r.id : (rows[0].k ? rows[0].k.id : null);
}
function rewardRowHtml(row, top){
  const marks = (row.done || 0) + (row.missed || 0) + (row.skipped || 0);
  const meta = marks
    ? `أنجز ${ar(row.done)} · لم ينجز ${ar(row.missed)}${row.skipped ? ' · مفيش ' + ar(row.skipped) : ''}`
    : 'مفيش تسجيل في الأسبوع ده';
  return `<div class="rwrow ${top ? 'top' : ''}">
    ${avatarHtml(row.k, 'xs')}
    <div class="rwinfo">
      <div class="rwn">${esc(row.name)}${top ? '<span class="rwstar">نجم الأسبوع</span>' : ''}</div>
      <div class="rws">${meta}</div>
    </div>
    <div class="rwval"><b>${numAr(row.coins)}</b><small>كوين</small></div>
    <div class="rwval money"><b>${numAr(row.egp)}</b><small>ج.م</small></div>
  </div>`;
}
function dayProgress(kid, dateStr){
  const ts = tasksForDate(dateStr);
  const skipped = ts.filter(t => markOf(kid, dateStr, t.id) === 2).length;
  const total = ts.length - skipped;
  const done = ts.filter(t => markOf(kid, dateStr, t.id) === 1).length;
  return { done, total, skipped, pct: total ? Math.round(done * 100 / total) : 0 };
}
function examOf(k){
  if (!k || !k.exam) return null;
  const sc = k.exam.score;
  if (sc === null || sc === undefined || sc === '') return null;
  const mx = Math.round(Number(k.exam.max)) || 100;
  return { score: Math.round(Number(sc)), max: mx };
}
function isPastDate(ds){ return ds < ymd(new Date()); }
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
    ['today','النهاردة'],['week','الأسبوع'],['rank','الترتيب'],['rewards','المكافآت'],['settings','إعدادات']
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
          <label class="avatarwrap" for="photopick" data-act="photolabel" data-kid="${k.id}" title="حط صورة">
            ${avatarHtml(k, 'sm')}
            <span class="cambadge"><svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.4" r="3.4"/></svg></span>
          </label>
          <input type="text" class="kn" data-act="rename" data-kid="${k.id}" value="${esc(k.name)}" placeholder="اسم الولد" style="background:transparent;border:0;font-weight:800;font-size:17px;padding:6px 4px" />
          <button class="btn sm" data-act="sex" data-kid="${k.id}">${k.sex === 'f' ? 'بنت' : 'ولد'}</button>
          <button class="btn sm ghost" data-act="resetKid" data-kid="${k.id}" title="تصفير تقدم الولد ده">تصفير</button>
          <button class="delico" data-act="delkid" data-kid="${k.id}" title="مسح الاسم" aria-label="مسح الاسم"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M6.5 7l.8 12.1A2 2 0 0 0 9.3 21h5.4a2 2 0 0 0 2-1.9L17.5 7M10 11v6M14 11v6"/></svg></button>
          <div class="krowbtns">
            <label class="photobtn" for="photopick" data-act="photolabel" data-kid="${k.id}"><span class="pico"><svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.4" r="3.4"/></svg></span>${k.img ? 'تغيير الصورة' : 'صورة'}</label>
            ${k.img ? `<button class="btn sm ghost" data-act="delphoto" data-kid="${k.id}">شيل الصورة</button>` : ''}
            <div class="examfield">
              <span class="elbl">الدرجة النهائية في الامتحان</span>
              <div class="examrow">
                <input type="number" inputmode="numeric" min="0" step="1" class="esc" data-act="examscore" data-kid="${k.id}" value="${examOf(k) ? examOf(k).score : ''}" placeholder="—" />
                <span class="of">من</span>
                <input type="number" inputmode="numeric" min="1" step="1" class="emx" data-act="examax" data-kid="${k.id}" value="${k.exam && k.exam.max ? k.exam.max : 100}" />
              </div>
            </div>
          </div>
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
    ${lastBackup() ? `<div class="row" style="margin-top:10px">
      <button class="btn" data-act="restoreAsk">استرجاع آخر نسخة (${fmtWhen(lastBackup().at)})</button>
      <label class="btn" for="importfile" data-act="importAsk">استرجاع من ملف</label>
    </div>` : ''}
  </div>`;
}

/* ----- اختيار الاسم ----- */
function prayerCardHtml(compact){
  if (!S.settings.prayer || !S.settings.prayer.on) return '';
  const ptimes = prayerTimesFor(ymd(new Date()));
  const np = nextPrayerLabel();
  return `
    <div class="panel" style="${compact ? 'margin-bottom:18px' : 'margin-top:18px'}">
      <h3 style="margin-bottom:10px"><span class="dot"></span>مواقيت الصلاة · ${esc(S.settings.prayer.city || 'أسيوط')}</h3>
      <div class="ptimes">
        ${PRAYER_DEFS.map(([k, label]) => `<div class="ptime ${k === np.key ? 'next' : ''}">
          <span class="pi"><svg viewBox="0 0 24 24">${IC[PRAYER_ICON[k]] || IC.moon}</svg></span>
          <span class="pn">${label}</span>
          <span class="pv">${fmtHM(ptimes[k].mins)}</span>
        </div>`).join('')}
      </div>
      <div class="pnext" id="prayerNext">${np.label} ${np.time} · ${np.cd}</div>
      <div class="row" style="margin-top:10px"><button class="btn sm" data-act="go" data-route="settings">تعديل المدينة والإشعارات</button></div>
    </div>`;
}
function viewPick(){
  return `
  ${prayerCardHtml(true)}
  <div class="pickhead">
    <h1>مين بيلعب النهاردة؟</h1>
    <p>اختار اسمك ويلا نشوف مهام النهاردة</p>
  </div>
  <div class="kidgrid">
    ${S.kids.map(k => `
      <div class="kidcard" data-act="pickkid" data-kid="${k.id}" role="button" tabindex="0">
        <label class="cardphoto" for="photopick" data-act="photolabel" data-kid="${k.id}" aria-label="تغيير الصورة" title="تغيير الصورة">
          ${avatarHtml(k)}
          <span class="cambadge big"><svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.4" r="3.4"/></svg></span>
        </label>
        <div class="name">${esc(k.name)}</div>
        <div class="go">كوين النهاردة ${ar(coinsOf(k.id, ymd(new Date())))}<br>الرصيد ${ar(allCoinsOf(k.id))} كوين · ${ar(money(allCoinsOf(k.id) * S.settings.coin))} ج.م</div>
        ${examOf(k) ? `<div class="exambadge">الدرجة النهائية ${ar(examOf(k).score)} من ${ar(examOf(k).max)}</div>` : ''}
        <div class="cardacts">
          <label class="minibtn" for="photopick" data-act="photolabel" data-kid="${k.id}"><svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.4" r="3.4"/></svg>${k.img ? 'تغيير الصورة' : 'صورة'}</label>
          ${k.img ? `<button class="minibtn ghost" data-act="delphoto" data-kid="${k.id}">شيل الصورة</button>` : ''}
        </div>
      </div>`).join('')}
    <button class="kidcard addcard" data-act="go" data-route="setup">
      <span class="plus">+</span>
      <div class="name" style="font-size:17px">${S.kids.length ? 'تعديل الأسماء' : 'ابدأ بكتابة الأسماء'}</div>
    </button>
  </div>`;
}

/* ---------- نقل علامات النهاردة لامبارح (مرة واحدة، بأمر مرمر ١ يناير) ---------- */
function marksCount(dateStr){
  const day = S.log[dateStr] || {};
  let n = 0, kids = 0;
  Object.keys(day).forEach(k => {
    const c = Object.keys(day[k] || {}).length;
    if (c){ n += c; kids++; }
  });
  return { marks: n, kids };
}
function canMoveToday(){
  const t = ymd(new Date());
  if (S.settings.movedTodayTo === t) return false;
  if (!S.kids.length) return false;
  return marksCount(t).marks > 0;
}
function moveTodayToYesterday(){
  const t = ymd(new Date());
  const y = yesterdayStr();
  if (t === y) return 0;
  const from = S.log[t];
  if (!from) return 0;
  const to = S.log[y] || {};
  let moved = 0;
  Object.keys(from).forEach(kid => {
    const src = from[kid] || {};
    to[kid] = to[kid] || {};
    Object.keys(src).forEach(tid => {
      if (to[kid][tid] === undefined){ to[kid][tid] = src[tid]; moved++; }   /* علامة امبارح الأصلية تفضل */
    });
  });
  S.log[y] = to;
  delete S.log[t];
  S.settings.movedTodayTo = t;
  recomputePenalties();
  save();
  return moved;
}
function moveBar(){
  if (!canMoveToday()) return '';
  const c = marksCount(ymd(new Date()));
  return `<div class="panel" style="margin-top:18px;border-color:rgba(255,201,77,.45)">
    <h3><span class="dot"></span>علامات اتحطت على اليوم الغلط؟</h3>
    <div class="note" style="margin:0 0 10px">لو علّمتي وانت شايفة شاشة امبارح والعلامات اتسجلت على النهاردة، الزرار ده ينقلها لامبارح (${ar(c.marks)} علامة). العلامات اللي على امبارح بالفعل مش هتتغير.</div>
    <button class="btn danger" data-act="moveAsk">انقلي علامات النهاردة لامبارح</button>
  </div>`;
}

/* ----- النهاردة ----- */
function viewToday(){
  const kid = kidById(kidId);
  if (!kid) return viewPick();
  const today = ymd(new Date());
  const yest = yesterdayStr();
  /* الشاشة بتعرض النهاردة بس — مفيش أي طريقة لعرض يوم فات (طلب مرمر ١ يناير) */
  viewDay = 'today';
  viewDate = today;
  const d = fromYmd(viewDate);
  const isToday = viewDate === today;
  const isYesterday = false;
  const past = !isToday;
  const dayWord = 'النهاردة';
  const prog = dayProgress(kid.id, viewDate);
  const dayCoins = coinsOf(kid.id, viewDate);
  const wk = weekCoins(kid.id, d);
  const ts = tasksForDate(viewDate);
  const C = 2 * Math.PI * 52;

  const tasksHtml = ts.length ? ts.map(t => {
    const m = markOf(kid.id, viewDate, t.id);
    const locked = m !== 0;
    return `<div class="task ${m === 1 ? 'done' : m === -1 ? 'missed' : m === 2 ? 'skipped' : ''}" data-taskcard="${t.id}">
      <div class="top">
        <span class="ico"><svg viewBox="0 0 24 24">${IC[t.icon] || IC.star}</svg></span>
        <div>
          <div class="tname">${esc(t.name)}</div>
          <div class="val">أنجز <b class="plus">+${ar(S.settings.gain)}</b> · لم ينجز <b class="minus">−${ar(S.settings.deduct)}</b></div>
        </div>
      </div>
      <div class="faces">
        <button class="face happy ${m === 1 ? 'on' : ''}" data-act="mark" data-v="1" data-task="${t.id}" ${(past || locked) ? 'disabled' : ''}>${FACE_HAPPY}<span>أنجز</span></button>
        <button class="face sad ${m === -1 ? 'on' : ''}" data-act="mark" data-v="-1" data-task="${t.id}" ${(past || locked) ? 'disabled' : ''}>${FACE_SAD}<span>لم ينجز</span></button>
        <button class="face skip ${m === 2 ? 'on' : ''}" data-act="mark" data-v="2" data-task="${t.id}" ${(past || locked) ? 'disabled' : ''}>${FACE_SKIP}<span>مفيش النهاردة</span></button>
      </div>
      ${locked ? `<div class="locked">${m === 2 ? 'مفيش النهاردة — مش محسوب في النسبة' : 'اتسجل — مش هيتغير'}</div>` : ''}
    </div>`;
  }).join('') : `<div class="empty">مفيش مهام متحددة لليوم ده — روح لتاب «الأسبوع» وحدّد المهام.</div>`;

  const ptimes = prayerTimesFor(ymd(new Date()));
  const np = nextPrayerLabel();
  const prayerCard = (S.settings.prayer && S.settings.prayer.on) ? `
    <div class="panel" style="margin-top:18px">
      <h3 style="margin-bottom:10px"><span class="dot"></span>مواقيت الصلاة · ${esc(S.settings.prayer.city || 'أسيوط')}</h3>
      <div class="ptimes">
        ${PRAYER_DEFS.map(([k, label]) => `<div class="ptime ${k === np.key ? 'next' : ''}">
          <span class="pi"><svg viewBox="0 0 24 24">${IC[PRAYER_ICON[k]] || IC.moon}</svg></span>
          <span class="pn">${label}</span>
          <span class="pv">${fmtHM(ptimes[k].mins)}</span>
        </div>`).join('')}
      </div>
      <div class="pnext" id="prayerNext">${np.label} ${np.time} · ${np.cd}</div>
      <div class="row" style="margin-top:10px"><button class="btn sm" data-act="go" data-route="settings">تعديل المدينة والإشعارات</button></div>
    </div>` : '';

  return `
  <div class="hero">
    ${avatarHtml(kid)}
    <div class="who">
      <h2>${esc(kid.name)}</h2>
      <div class="sub">${dayWord} ${WEEKDAYS[d.getDay()]} ${ar(d.getDate())} ${MONTHS[d.getMonth()]} ${ar(d.getFullYear())}${hijri(d) ? ' · ' + hijri(d) : ''}</div>
      <label class="herophoto" for="photopick" data-act="photolabel" data-kid="${kid.id}"><svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.4" r="3.4"/></svg>${kid.img ? 'تغيير الصورة' : 'حط صورة'}</label>

    </div>
    <div class="coinbox">
      <div class="pill gold">${COIN}<div><span class="lbl">كوين ${isYesterday ? 'امبارح' : 'اليوم'}</span>${ar(dayCoins)}</div></div>
      <div class="pill">${COIN}<div><span class="lbl">كوين الأسبوع</span>${ar(wk)}</div></div>
      <div class="pill green"><div><span class="lbl">مكافأة الأسبوع</span>${ar(money(wk * S.settings.coin))} ج.م</div></div>
    </div>
  </div>

  ${prayerCard}

  <div class="grid today">
    <div class="panel">
      <h3><span class="dot"></span>إنجاز ${isYesterday ? 'امبارح' : 'اليوم'}</h3>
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
      <div style="display:flex;align-items:center;gap:8px; flex-wrap:wrap">
        <h3 style="margin:0;flex:1"><span class="dot"></span>مهام ${isYesterday ? 'امبارح' : 'النهاردة'}</h3>
        <span class="badge">${WEEKDAYS[d.getDay()]} ${ar(d.getDate())} ${MONTHS[d.getMonth()]}</span>
      </div>
      ${bulkBar(kid)}
      <div class="tasks" style="margin-top:16px">${tasksHtml}</div>
    </div>
  </div>
  ${moveBar()}`;
}

/* ----- الأسبوع ----- */
function viewWeek(){
  const kid = kidById(kidId);
  if (!kid) return viewPick();
  const todayWd = new Date().getDay();
  const wds = [6,0,1,2,3,4,5];
  const countFor = (wd) => S.tasks.filter(t => (t.days || []).includes(wd)).length;
  const listHtml = `
    <div class="daystrip" style="grid-template-columns:repeat(7,1fr)">
      ${wds.map(wd => `<button class="daychip ${wd === weekDay ? 'on' : ''} ${wd === todayWd ? 'today' : ''}" data-act="weekday" data-wd="${wd}">
        <div class="d">${WEEKDAYS_S[wd]}</div>
        <div class="n">${ar(countFor(wd))}</div>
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
          ${wds.map(wd => `<th class="${wd === todayWd ? 'now' : ''}">${WEEKDAYS_S[wd]}</th>`).join('')}
        </tr></thead>
        <tbody>
          ${S.tasks.map(t => `<tr>
            <td class="tname">${esc(t.name)}</td>
            ${wds.map(wd => `<td><button class="cell ${(t.days || []).includes(wd) ? 'on' : ''} ${wd === todayWd ? 'today' : ''}" data-act="toggle" data-task="${t.id}" data-wd="${wd}"><svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11"/></svg></button></td>`).join('')}
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;

  return `
  <div class="panel" style="margin-top:4px">
    <h3><span class="dot"></span>جدول الأسبوع</h3>
    <div class="note" style="margin:0 0 10px">ده إعداد بس: بتحدد فيه أي مهام تنزل في أي يوم من أيام الأسبوع. التعليم («أنجز / لم ينجز») بيتعمل من شاشة «النهاردة» بس، والنهاردة بيتغيّر لوحده بعد نص الليل.</div>
    <div class="wk-mobile">${listHtml}</div>
    <div class="wk-desktop">${gridHtml}</div>
    <div class="note">كل ولد بيمشي على نفس الجدول. تقدر تزوّد أو تمسح مهام من تاب «إعدادات».</div>
  </div>
  <div class="panel" style="margin-top:18px">
    <h3><span class="dot"></span>حصيلة الأسبوع</h3>
    <div class="rank">
      ${S.kids.map(k => {
        const wk = weekCoins(k.id);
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
  const rows = S.kids.map(k => ({ k, wk: weekCoins(k.id), today: coinsOf(k.id, ymd(new Date())), ex: examOf(k) }))
    .sort((a, b) => b.wk - a.wk);
  const max = Math.max(1, ...rows.map(r => Math.abs(r.wk)));
  return `
  <div class="pickhead" style="margin-top:8px"><h1 style="font-size:clamp(24px,4vw,36px)">مين أكتر واحد ملتزم؟</h1><p>بالكوينز من بداية الأسبوع · والدرجة النهائية في الامتحان</p></div>
  <div class="panel">
    <div class="rank">
      ${rows.map((r, i) => `<div class="rrow ${r.k.id === kidId ? 'me' : ''}">
        <div class="medal r${i < 3 ? i + 1 : 'n'}">${ar(i + 1)}</div>
        ${avatarHtml(r.k, 'sm')}
        <div class="rname">${esc(r.k.name)}
          <small>النهاردة ${ar(r.today)} · الأسبوع ${ar(money(r.wk * S.settings.coin))} ج.م</small>
          <div class="rbar"><i style="width:${Math.round(Math.abs(r.wk) * 100 / max)}%"></i></div>
        </div>
        <div class="rexam"><small>الدرجة</small>${r.ex ? `<b>${ar(r.ex.score)}</b><i>من ${ar(r.ex.max)}</i>` : '<b>—</b>'}</div>
        <div class="rcoins"><small>كوينز</small><b>${ar(r.wk)}</b></div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* ----- شاشة مكافأة الأسبوع اللي اتقفل ----- */
function viewReward(startStr){
  const list = (S.weeks || []).slice().sort((a, b) => (a.start < b.start ? 1 : -1));
  const w = list.find(x => x.start === startStr) || list[0];
  if (!w) return viewPick();
  const rows = rewardRows(w);
  const topId = topIdOf(rows);
  const total = rows.reduce((n, r) => n + r.coins, 0);
  const totalEgp = Math.round(rows.reduce((n, r) => n + r.egp, 0) * 100) / 100;
  return `
  <div class="rewardhero">
    <div class="rwcap">مكافأة الأسبوع</div>
    <div class="rwrange">${weekRangeText(w)}</div>
    <div class="rwtotal"><span class="rwpill">${COIN}${numAr(total)}</span><span class="rwpill money">${numAr(totalEgp)} ج.م</span></div>
    <div class="rwsub">الأسبوع ده اتقفل لوحده يوم الجمعة ١٢ بالليل</div>
  </div>
  <div class="panel" style="margin-top:18px">
    <h3><span class="dot"></span>الكوينز والفلوس لكل واحد</h3>
    ${rows.length ? rows.map(r => rewardRowHtml(r, r.r.id === topId)).join('') : '<div class="empty">مفيش أسماء في الأسبوع ده.</div>'}
    <div class="note">السبت بدأ أسبوع جديد من صفر. الأسبوع المقفول محفوظ للعرض بس في تاب «المكافآت» ومش بيتعدل.</div>
    <div class="row" style="margin-top:14px">
      <button class="btn primary" data-act="rewardDone">تمام</button>
      <button class="btn" data-act="go" data-route="rewards">كل الأسابيع</button>
    </div>
  </div>`;
}

/* ----- تاب المكافآت: الأسبوع الحالي + الأسابيع المقفولة ----- */
function viewRewards(){
  const today = ymd(new Date());
  const cur = weekStartStr(today);
  const curEnd = weekEndStr(cur);
  const left = Math.round((fromYmd(curEnd) - fromYmd(today)) / 86400000) + 1;
  const liveRows = S.kids.map(k => {
    const t = weekTotals(k.id, cur, today);
    return { k, r: { id: k.id, name: k.name }, name: k.name, coins: t.coins, egp: Math.round(t.coins * S.settings.coin * 100) / 100,
             done: t.done, missed: t.missed, skipped: t.skipped };
  }).sort((a, b) => b.coins - a.coins);
  const liveTop = topIdOf(liveRows);
  const closed = (S.weeks || []).slice().sort((a, b) => (a.start < b.start ? 1 : -1));
  const closedHtml = closed.map((w, i) => {
    const rows = rewardRows(w);
    const tot = rows.reduce((n, r) => n + r.coins, 0);
    const totEgp = Math.round(rows.reduce((n, r) => n + r.egp, 0) * 100) / 100;
    const top = topIdOf(rows);
    return `<details class="wkbox" ${i === 0 ? 'open' : ''}>
      <summary>
        <span class="wkh">${weekRangeText(w)}</span>
        <span class="wkt">${numAr(tot)} كوين · ${egpAr(totEgp)}</span>
      </summary>
      <div class="wkbody">
        ${rows.length ? rows.map(r => rewardRowHtml(r, r.r.id === top)).join('') : '<div class="empty">مفيش أسماء.</div>'}
        <div class="row" style="margin:2px 2px 6px"><button class="btn sm" data-act="openweek" data-week="${w.start}">شاشة المكافأة</button></div>
      </div>
    </details>`;
  }).join('');
  return `
  <div class="pickhead" style="margin-top:8px"><h1 style="font-size:clamp(24px,4.5vw,38px)">المكافآت</h1><p>الأسبوع الحالي · والأسابيع اللي اتقفلت ومحفوظة</p></div>
  <div class="panel">
    <h3><span class="dot"></span>الأسبوع الحالي</h3>
    <div class="note" style="margin:0 0 10px">${weekRangeText({ start: cur, end: curEnd })} · بيقفل لوحده الجمعة ١٢ بالليل${left > 0 ? ' — فاضل ' + ar(left) + (left === 1 ? ' يوم' : ' أيام') : ''}</div>
    ${liveRows.length ? liveRows.map(r => rewardRowHtml(r, r.k.id === liveTop)).join('') : '<div class="empty">لسه مفيش أسماء.</div>'}
    <div class="note">الأرقام دي بتتحرك مع كل علامة لحد ما الأسبوع يقفل. بعد القفل بتتثبت في «الأسابيع المقفولة» تحت.</div>
  </div>
  <div class="panel" style="margin-top:18px">
    <h3><span class="dot"></span>الأسابيع المقفولة</h3>
    ${closed.length ? closedHtml : '<div class="empty">لسه مفيش أسبوع اتقفل — أول قفل الجمعة ١٢ بالليل.</div>'}
    <div class="note">الأسابيع المقفولة للعرض بس: ما ينفعش تتعدل ولا تتمسح.</div>
  </div>`;
}

/* ----- الإعدادات ----- */
function viewSettings(){
  const kid = kidById(kidId);
  return `
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
    <div class="panel">
      <h3><span class="dot"></span>خصومات الصلاة</h3>
      <div class="note" style="margin-top:0">لو الطفل مصلاش: يوم −${ar(PEN_DAY)} · ٣ أيام −${ar(PEN_3)} · أسبوع −${ar(PEN_WEEK)} كوين. الخصم بيتسجل مرة واحدة لكل حالة، ومينفعش يتكرر.</div>
      ${(S.penalties || []).length ? (S.penalties || []).map((p, i) => {
        const k = kidById(p.kid);
        return `<div class="krow">
          <div class="kn">${esc(k ? k.name : '—')} — ${esc(p.label)}
            <div class="note" style="margin:0">${ar(p.days)} يوم · بين ${ar(p.start)} و${ar(p.date)}</div>
          </div>
          <b style="color:var(--bad)">−${ar(p.coins)}</b>
          <button class="btn sm ghost" data-act="penaltyRemove" data-key="${esc(p.key)}">شيل الخصم</button>
        </div>`;
      }).join('') : '<div class="note">مفيش خصومات مسجلة.</div>'}
    </div>

    <div class="panel">
      <h3><span class="dot"></span>استثناءات «أنجز الكل»</h3>
      <div class="note" style="margin-top:0">أي مهمة اسمها فيه واحدة من الكلمات دي مش هتتعلم لوحدها مع «أنجز الكل».</div>
      <div class="row" style="margin-top:10px">
        ${(S.settings.doneAllExclude || []).length ? (S.settings.doneAllExclude || []).map(w => `<button class="btn sm ghost" data-act="excldel" data-word="${esc(w)}">${esc(w)} ✕</button>`).join('') : '<span class="note" style="margin:0">مفيش استثناءات.</span>'}
      </div>
      <div class="row" style="margin-top:12px">
        <input type="text" id="newexcl" placeholder="زوّدي كلمة (مثال: الامتحان)" style="width:100%;padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card2);font-weight:700" />
      </div>
      <div class="row" style="margin-top:8px"><button class="btn primary" data-act="excladd">زوّد</button></div>
      <div class="note" style="margin-top:12px">من مهامك:</div>
      <div class="row" style="margin-top:6px">
        ${S.tasks.filter(t => !doneAllExcluded(t.name)).map(t => `<button class="btn sm ghost" data-act="excltask" data-task="${t.id}">+ ${esc(t.name)}</button>`).join('') || '<span class="note" style="margin:0">كل المهام مستثناة.</span>'}
      </div>
    </div>

    <div class="panel">
      <h3><span class="dot"></span>قفل التطبيق (PIN)</h3>
      ${pinSet() ? `
        <div class="note" style="margin-top:0">القفل شغال — التطبيق بيطلب الرقم عند كل فتح.</div>
        <div class="field"><label>الرقم الحالي</label><input type="password" inputmode="numeric" maxlength="4" id="pinold" class="pinin" autocomplete="off" /></div>
        <div class="field"><label>الرقم الجديد (٤ أرقام)</label><input type="password" inputmode="numeric" maxlength="4" id="pinnew" class="pinin" autocomplete="off" /></div>
        <div class="field"><label>تأكيد الرقم الجديد</label><input type="password" inputmode="numeric" maxlength="4" id="pinnew2" class="pinin" autocomplete="off" /></div>
        <div class="row"><button class="btn primary" data-act="pinChange">تغيير الرقم</button><button class="btn danger" data-act="pinRemove">شيل القفل</button></div>
      ` : `
        <div class="note" style="margin-top:0">مفيش قفل دلوقتي. حطي رقم من ٤ أرقام وهيتطلب عند كل فتح للتطبيق.</div>
        <div class="field"><label>الرقم السري (٤ أرقام)</label><input type="password" inputmode="numeric" maxlength="4" id="pinnew" class="pinin" autocomplete="off" /></div>
        <div class="field"><label>تأكيد الرقم</label><input type="password" inputmode="numeric" maxlength="4" id="pinnew2" class="pinin" autocomplete="off" /></div>
        <div class="row"><button class="btn primary" data-act="pinSave">حفظ الرقم</button></div>
      `}
      <div class="note">الرقم بيتخزن مشفّر (PBKDF2-SHA256 مع ملح) — مش نص صريح. مفيش طريقة تتخطى القفل، والاسترجاع الوحيد لو نُسي هو ملف نسخة احتياطية.</div>
    </div>

    <div class="panel">
      <h3><span class="dot"></span>المحذوفات (آخر ٣٠ يوم)</h3>
      ${(S.trash || []).length ? (S.trash || []).map((t, i) => `<div class="krow">
        ${avatarHtml(t.kid, 'sm')}
        <div class="kn">${esc(t.kid.name)}<div class="note" style="margin:0">اتمسح ${fmtWhen(t.at)}</div></div>
        <button class="btn sm primary" data-act="restoreTrash" data-i="${i}">رجّع</button>
      </div>`).join('') : '<div class="note" style="margin-top:0">مفيش أسماء محذوفة.</div>'}
    </div>

    <div class="panel">
      <h3><span class="dot"></span>تصفير التقدم</h3>
      <div class="note" style="margin-top:0">بيمسح كل العلامات (أنجز / لم ينجز / مفيش النهاردة) وكل الكوينز والسجل — والأسماء والصور والمهام والإعدادات والدرجات بتفضل زي ما هي.</div>
      <div class="row" style="margin-top:12px">
        <button class="btn danger" data-act="resetAll">تصفير التقدم لكل الأولاد</button>
      </div>
      <div class="note">للتصفير لولد واحد: من «الأولاد» ← زرار «تصفير» جنب اسمه.</div>
      <div style="height:1px;background:var(--line);margin:16px 0"></div>
      <h3 style="font-size:15px"><span class="dot"></span>نسخة احتياطية</h3>
      <div class="note" style="margin-top:0">${lastBackup() ? 'آخر نسخة محفوظة: ' + fmtWhen(lastBackup().at) : 'لسه مفيش نسخة محفوظة — أول تصفير أو مسح هيعمل نسخة تلقائي.'}</div>
      <div class="row" style="margin-top:10px">
        <button class="btn" data-act="restoreAsk" ${lastBackup() ? '' : 'disabled'}>استرجاع آخر نسخة</button>
        <button class="btn" data-act="exportData">تنزيل نسخة من البيانات</button>
        <label class="btn" for="importfile" data-act="importAsk">استرجاع من ملف</label>
      </div>
    </div>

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
      <h3><span class="dot"></span>مواقيت الصلاة والإشعارات</h3>
      <div class="field"><label>مواقيت الصلاة في التطبيق</label>
        <div class="switch ${S.settings.prayer.on ? 'on' : ''}" data-act="prayerToggle"><i></i></div></div>
      <div class="field"><label>المدينة<span class="hint">الحساب بيتم على الجهاز من إحداثيات المدينة</span></label>
        <select data-set="prayerCity">${CITIES.map(c => `<option value="${c[0]}" ${S.settings.prayer.city === c[0] ? 'selected' : ''}>${c[0]}</option>`).join('')}</select></div>
      <div class="field"><label>موقعي الحالي<span class="hint">لو وافقت على إذن الموقع، الإحداثيات بتتحفظ على الجهاز</span></label>
        <button class="btn sm" data-act="useMyLocation">استخدم موقعي</button></div>
      <div class="field"><label>إشعارات الصلاة<span class="hint">إشعار النظام (لو التطبيق مفتوح أو في الخلفية)</span></label>
        <div class="switch ${S.settings.prayer.notify ? 'on' : ''}" data-act="prayerNotify"><i></i></div></div>
      <div class="note">الإشعار بييجي بصوت النظام العادي، من غير أي أذان جوه التطبيق.</div>
    </div>

    <div class="panel">
      <h3><span class="dot"></span>عن التطبيق</h3>
      <div class="note" style="margin-top:0">${esc(APP_NAME)} — جدول مهام ومكافآت للأولاد. كل البيانات على الجهاز، مفيش سيرفر ومفيش تسجيل.</div>
      <div class="note">مواقيت الصلاة: حساب فلكي على الجهاز، طريقة الهيئة المصرية العامة للمساحة، توقيت Africa/Cairo. النتيجة تقريبية ±دقيقتين.</div>
      <div class="note">الإصدار ${ar(VER)}</div>
      <div style="height:1px;background:var(--line);margin:16px 0"></div>
      <h3 style="font-size:15px;color:var(--bad)"><span class="dot" style="background:var(--bad)"></span>منطقة خطرة — مسح نهائي</h3>
      <div class="note" style="margin-top:0">بيمسح كل حاجة: الأسماء والصور والمهام والكوينز. مش بيتمسح تلقائي أبدًا، ولازم تكتبي كلمة «امسح» بنفسك. وقبل المسح بيتم حفظ نسخة احتياطية.</div>
      <div class="row" style="margin-top:10px">
        <input type="text" id="wipeword" placeholder="اكتبي: امسح" style="flex:1;min-width:140px;padding:11px 14px;border-radius:13px;border:1px solid var(--line);background:var(--card2);font-weight:800" />
        <button class="btn danger" data-act="wipeAsk">مسح نهائي</button>
      </div>
    </div>

    <div class="panel">
      <h3><span class="dot"></span>الشكل والصوت</h3>
      <div class="field"><label>الصوت<span class="hint">نغمة صح لما ينجز، ونغمة غلط لما مينجزش</span></label>
        <div class="switch ${S.settings.sound ? 'on' : ''}" data-act="sound"><i></i></div></div>
      <div class="field"><label>الوضع الغامق</label>
        <div class="switch ${S.settings.theme === 'dark' ? 'on' : ''}" data-act="theme"><i></i></div></div>
      <div class="field"><label>تجربة الأصوات</label>
        <div class="row"><button class="btn sm" data-act="test" data-name="right">صح</button><button class="btn sm" data-act="test" data-name="wrong">غلط</button><button class="btn sm" data-act="test" data-name="done">خلّصت</button></div></div>
      <div class="note">البيانات محفوظة على الجهاز. لو مسحت بيانات المتصفح هتتمسح معاها.</div>
    </div>
  </div>`;
}


/* ---------- إشعارات الصلاة ---------- */
let swReg = null;
function notifySystem(title, body){
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return false;
    const opts = { body, dir: 'rtl', lang: 'ar', icon: 'icon.svg', badge: 'icon.svg', tag: 'prayer' };
    if (swReg && swReg.showNotification) swReg.showNotification(title, opts);
    else new Notification(title, opts);
    return true;
  } catch(e){ return false; }
}
function prayerSeenKey(){ return KEY + ':prayer:' + ymd(new Date()); }
function prayerSeen(){
  try { return JSON.parse(localStorage.getItem(prayerSeenKey()) || '{}'); } catch(e){ return {}; }
}
function markPrayerSeen(k){
  const o = prayerSeen(); o[k] = 1;
  try { localStorage.setItem(prayerSeenKey(), JSON.stringify(o)); } catch(e){}
}
function showPrayerAlert(label, mins){
  const old = document.querySelector('.palert');
  if (old) old.remove();
  const pr = S.settings.prayer || {};
  const el = document.createElement('div');
  el.className = 'palert';
  el.innerHTML = `<div class="pbox">
    <div class="ptitle">حان الآن وقت صلاة ${label}</div>
    <div class="psub">${fmtHM(mins)} · ${esc(pr.city || '')}</div>
    <div class="row" style="margin-top:12px; justify-content:center">
      <button class="btn primary" data-act="closeAlert">تم</button>
    </div>
  </div>`;
  document.body.appendChild(el);
}
function checkPrayer(){
  const pr = S.settings.prayer;
  if (!pr || !pr.on) return;
  const t = prayerTimesFor(ymd(new Date()));
  const now = Date.now();
  const seen = prayerSeen();
  for (const [k, label] of PRAYER_DEFS){
    const at = t[k].at.getTime();
    if (now >= at && now - at < 25 * 60000 && !seen[k]){
      markPrayerSeen(k);
      showPrayerAlert(label, t[k].mins);
      notifySystem('حان وقت صلاة ' + label, fmtHM(t[k].mins) + (pr.city ? ' · ' + pr.city : ''));
      return;
    }
  }
}
function tickPrayerCard(){
  const el = document.getElementById('prayerNext');
  if (!el) return;
  const np = nextPrayerLabel();
  el.textContent = np.label + ' ' + np.time + ' · ' + np.cd;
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
  else if (route === 'reward') body = viewReward(rewardWeek);
  else if (route === 'rewards') body = viewRewards();
  else if (route === 'settings') body = viewSettings();
  app.innerHTML = topbar() + body;
  const focusId = justSaved;
  justSaved = null;
  if (focusId){
    const el = document.querySelector(`[data-act="${focusId[0]}"][data-kid="${focusId[1]}"]`);
    if (el && el.focus) { el.focus(); if (el.setSelectionRange) { const n = el.value.length; el.setSelectionRange(n, n); } }
  }
}

/* ---------- سلة المحذوفات ---------- */
function purgeTrash(){
  const cut = Date.now() - 30 * 86400000;
  const before = (S.trash || []).length;
  S.trash = (S.trash || []).filter(t => t && t.kid && t.at && new Date(t.at).getTime() > cut).slice(0, 20);
  if (S.trash.length !== before) save();
}
function deleteKid(id){
  const k = kidById(id);
  if (!k) return false;
  backupAll();
  const log = {};
  Object.keys(S.log || {}).forEach(d => {
    if (S.log[d] && S.log[d][id]){
      log[d] = S.log[d][id];
      delete S.log[d][id];
      if (!Object.keys(S.log[d]).length) delete S.log[d];
    }
  });
  S.trash = (S.trash || []).filter(t => t && t.kid).slice(0, 20);
  S.trash.unshift({ kid: k, log, at: new Date().toISOString() });
  S.kids = S.kids.filter(x => x.id !== id);
  if (kidId === id){ kidId = null; route = S.kids.length ? 'pick' : 'setup'; }
  save(); render();
  console.log('[trash] اتمسح:', k.name, '— موجود في المحذوفات');
  return true;
}
function restoreTrash(idx){
  const t = (S.trash || [])[idx];
  if (!t) return;
  S.trash.splice(idx, 1);
  if (!S.kids.some(x => x.id === t.kid.id)) S.kids.push(t.kid);
  Object.keys(t.log || {}).forEach(d => {
    S.log[d] = S.log[d] || {};
    S.log[d][t.kid.id] = t.log[d];
  });
  save(); render();
  toast('رجّعنا ' + t.kid.name);
}
function showUndo(text, fn){
  const old = document.getElementById('undobar');
  if (old) old.remove();
  const bar = document.createElement('div');
  bar.id = 'undobar';
  bar.className = 'undobar';
  bar.innerHTML = `<span>${esc(text)}</span><button class="btn sm primary" id="undobtn">تراجع</button>`;
  document.body.appendChild(bar);
  const close = () => { const b = document.getElementById('undobar'); if (b) b.remove(); };
  bar.querySelector('#undobtn').addEventListener('click', () => { close(); fn(); });
  setTimeout(close, 9000);
}
function openDeleteConfirm(id){
  const k = kidById(id);
  if (!k) return;
  const old = document.getElementById('resetcfm');
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = 'resetcfm';
  box.className = 'cfm';
  box.innerHTML = `<div class="cfmcard" role="dialog" aria-modal="true">
    <h3>هيتمسح ${esc(k.name)} وكل تقدمه — متأكد؟</h3>
    <p>الاسم والصورة وكل العلامات والكوينز بتاعته هيتشالوا. هيفضل في «المحذوفات» ٣٠ يوم وتقدري ترجّعه.</p>
    <p style="margin-top:10px">اكتبي اسم الولد عشان تتأكدي: <b>${esc(k.name)}</b></p>
    <input type="text" id="delword" placeholder="${esc(k.name)}" style="width:100%;margin-top:8px;padding:11px 14px;border-radius:13px;border:1px solid var(--line);background:var(--card2);font-weight:800" />
    <div class="row" style="margin-top:14px">
      <button class="btn danger" data-act="deleteDo" data-kid="${k.id}">أيوة، امسح ${esc(k.name)}</button>
      <button class="btn" data-act="resetCancel">إلغاء</button>
    </div>
  </div>`;
  document.body.appendChild(box);
}

/* ---------- قفل التطبيق (PIN) ---------- */
const PIN_ITER = 120000;
let unlocked = false;
let hiddenAt = 0;
let pinFails = 0;
let pinCooldownUntil = 0;
function pinSet(){ return !!(S.security && S.security.hash); }
function b64(buf){ return btoa(String.fromCharCode.apply(null, new Uint8Array(buf))); }
async function pinHash(pin, saltB64, iter){
  const enc = new TextEncoder();
  const salt = Uint8Array.from(atob(saltB64), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: iter || PIN_ITER, hash: 'SHA-256' }, key, 256);
  return b64(bits);
}
async function setPinCode(pin){
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const saltB64 = b64(salt);
  const hash = await pinHash(pin, saltB64, PIN_ITER);
  S.security = { v: 1, salt: saltB64, hash, iter: PIN_ITER, setAt: new Date().toISOString() };
  save();
}
async function checkPinCode(pin){
  if (!pinSet()) return true;
  try { return (await pinHash(pin, S.security.salt, S.security.iter || PIN_ITER)) === S.security.hash; }
  catch(e){ console.warn('[pin] فشل التحقق:', e && e.message); return false; }
}
function pinDotsHtml(){
  return '<div class="pindots">' + [0,1,2,3].map(() => '<i></i>').join('') + '</div>';
}
function showLock(){
  const old = document.getElementById('lockscreen');
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = 'lockscreen';
  box.className = 'lock';
  box.innerHTML = `<div class="lockcard">
    <div class="locklogo">${LOGO}</div>
    <h2>${esc(APP_NAME)}</h2>
    <p id="lockmsg">اكتبي الرقم السري</p>
    ${pinDotsHtml()}
    <div class="keypad" id="keypad">
      ${['1','2','3','4','5','6','7','8','9'].map(d => `<button class="key" data-pin="${d}">${ar(d)}</button>`).join('')}
      <button class="key ghost" data-pin="del">⌫</button>
      <button class="key" data-pin="0">${ar('0')}</button>
      <button class="key ghost" data-pin="forgot" style="font-size:12px">نسيت؟</button>
    </div>
  </div>`;
  document.body.appendChild(box);
  document.getElementById('app').style.visibility = 'hidden';
}
function hideLock(){
  const box = document.getElementById('lockscreen');
  if (box) box.remove();
  document.getElementById('app').style.visibility = '';
}
let pinBuffer = '';
async function pinPress(key){
  if (key === 'forgot'){ openPinForgot(); return; }
  if (Date.now() < pinCooldownUntil){
    const left = Math.ceil((pinCooldownUntil - Date.now()) / 1000);
    const m = document.getElementById('lockmsg');
    if (m) m.textContent = 'استني ' + ar(left) + ' ثانية وحاولي تاني';
    return;
  }
  if (key === 'del'){ pinBuffer = pinBuffer.slice(0, -1); }
  else if (pinBuffer.length < 4){ pinBuffer += key; }
  const dots = document.querySelectorAll('#lockscreen .pindots i');
  dots.forEach((d, i) => d.classList.toggle('on', i < pinBuffer.length));
  if (pinBuffer.length === 4){
    const ok = await checkPinCode(pinBuffer);
    if (ok){
      unlocked = true; pinFails = 0; pinBuffer = ''; hideLock(); render();
      return;
    }
    pinFails++;
    pinBuffer = '';
    dots.forEach(d => d.classList.remove('on'));
    const card = document.querySelector('#lockscreen .lockcard');
    if (card){ card.classList.add('shake'); setTimeout(() => card.classList.remove('shake'), 500); }
    const m = document.getElementById('lockmsg');
    if (pinFails >= 5){
      pinCooldownUntil = Date.now() + 30000;
      pinFails = 0;
      if (m) m.textContent = 'محاولات كتير — استني ٣٠ ثانية';
    } else if (m){ m.textContent = 'الرقم غلط — جرّبي تاني'; }
  }
}
function openPinForgot(){
  const old = document.getElementById('resetcfm');
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = 'resetcfm';
  box.className = 'cfm';
  box.innerHTML = `<div class="cfmcard" role="dialog" aria-modal="true">
    <h3>نسيتي الرقم السري؟</h3>
    <p>مفيش باب خلفي في التطبيق. الطريقة الوحيدة للرجوع لبياناتك هي ملف نسخة احتياطية كنتي نزّلتيه من «تنزيل نسخة من البيانات».</p>
    <p style="margin-top:8px">لو معندكيش نسخة، مفيش طريقة لفتح البيانات — ينفع بس تمسحيها وتبدأي من جديد.</p>
    <div class="row" style="margin-top:14px">
      <label class="btn primary" for="importfile" data-act="importPick">استرجاع من ملف نسخة</label>
      <button class="btn" data-act="pinWipeAsk">مسح البيانات والبدء من جديد</button>
      <button class="btn" data-act="resetCancel">إلغاء</button>
    </div>
  </div>`;
  document.body.appendChild(box);
}

/* ---------- نسخة احتياطية + عدّادات ---------- */
const BACKUP_KEY = 'stars-home-backup-v1';
function backupAll(){
  try {
    const raw = localStorage.getItem(BACKUP_KEY);
    let arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) arr = [];
    arr.unshift({ at: new Date().toISOString(), state: JSON.parse(JSON.stringify(S)) });
    arr = arr.slice(0, 5);
    localStorage.setItem(BACKUP_KEY, JSON.stringify(arr));
    return true;
  } catch(e){ console.warn('[backup] فشل الحفظ:', e && e.name, e && e.message); return false; }
}
function lastBackup(){
  try {
    const arr = JSON.parse(localStorage.getItem(BACKUP_KEY) || '[]');
    return Array.isArray(arr) && arr.length ? arr[0] : null;
  } catch(e){ return null; }
}
function countMarks(kidIdFilter){
  let n = 0, coins = 0;
  Object.keys(S.log || {}).forEach(d => {
    const day = S.log[d] || {};
    Object.keys(day).forEach(kid => {
      if (kidIdFilter && kid !== kidIdFilter) return;
      const tasks = day[kid] || {};
      Object.keys(tasks).forEach(t => {
        const v = tasks[t];
        if (v === 1 || v === -1 || v === 2) n++;
        if (v === 1) coins += S.settings.gain;
        if (v === -1) coins -= S.settings.deduct;
      });
    });
  });
  return { marks: n, coins: coins, kids: S.kids.length };
}
function fmtWhen(iso){
  try {
    const d = new Date(iso);
    const pad = (x) => String(x).padStart(2, '0');
    return ar(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' · ' + ar(d.getHours()) + ':' + ar(pad(d.getMinutes()));
  } catch(e){ return ''; }
}
function doExport(){
  try {
    const data = JSON.stringify(S, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d = new Date();
    const pad = (x) => String(x).padStart(2, '0');
    a.href = url;
    a.download = 'نجوم-البيت-' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('اتنزل ملف النسخة على الجهاز');
  } catch(e){ console.warn('[export] فشل:', e && e.message); toast('مش قادر أعمل الملف — جرّبي تاني'); }
}
function applyImported(obj){
  if (!obj || typeof obj !== 'object' || !Array.isArray(obj.kids) || typeof obj.log !== 'object'){
    toast('الملف ده مش نسخة صحيحة من نجوم البيت'); return false;
  }
  backupAll();
  const base = defaultState();
  S = Object.assign(base, obj);
  S.settings = Object.assign(defaultState().settings, obj.settings || {});
  if (!Array.isArray(S.kids)) S.kids = [];
  if (!Array.isArray(S.tasks)) S.tasks = [];
  if (!S.log || typeof S.log !== 'object') S.log = {};
  save();
  toast('اترجع النسخة — ' + ar((S.kids || []).length) + ' أسماء');
  if (pinSet()){ unlocked = false; pinBuffer = ''; showLock(); }
  else { unlocked = true; hideLock(); render(); }
  return true;
}
function restoreLastBackup(){
  const b = lastBackup();
  if (!b || !b.state){ toast('مفيش نسخة احتياطية محفوظة'); return; }
  backupAll();
  S = b.state;
  if (!S.security) S.security = { pin: null };
  save();
  toast('اترجع آخر نسخة (' + fmtWhen(b.at) + ')');
  if (pinSet()){ unlocked = false; pinBuffer = ''; showLock(); }
  else { unlocked = true; hideLock(); render(); }
}

/* ---------- تأكيد تصفير التقدم ---------- */
function resetProgress(kidIdToReset){
  if (kidIdToReset){
    Object.keys(S.log || {}).forEach(d => {
      if (S.log[d] && S.log[d][kidIdToReset]) delete S.log[d][kidIdToReset];
      if (S.log[d] && !Object.keys(S.log[d]).length) delete S.log[d];
    });
  } else {
    S.log = {};
  }
  save();
}
function openResetConfirm(kidIdToReset){
  const k = kidIdToReset ? kidById(kidIdToReset) : null;
  const c = countMarks(kidIdToReset || null);
  const old = document.getElementById('resetcfm');
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = 'resetcfm';
  box.className = 'cfm';
  box.innerHTML = `<div class="cfmcard" role="dialog" aria-modal="true">
    <h3>${k ? 'هيتمسح كل تقدم ' + esc(k.name) + ' — متأكد؟' : 'هيتمسح كل التقدم — متأكد؟'}</h3>
    <p style="color:var(--bad);font-weight:800">هيتمسح: ${ar(c.marks)} علامة · ${ar(c.coins)} كوين${k ? '' : ' · ' + ar(c.kids) + ' أسماء هتفضل موجودة'}</p>
    <p>الأسماء والصور والمهام والدرجات والإعدادات مش هتتمسح. وقبل المسح بيتم حفظ نسخة احتياطية تلقائيًا، وتقدري ترجّعها من «استرجاع آخر نسخة».</p>
    <div class="row" style="margin-top:14px">
      <button class="btn danger" data-act="resetConfirm" data-kid="${kidIdToReset || ''}">أيوة، امسح</button>
      <button class="btn" data-act="resetCancel">إلغاء</button>
    </div>
  </div>`;
  document.body.appendChild(box);
}
function openRestoreConfirm(kind){
  const b = lastBackup();
  const old = document.getElementById('resetcfm');
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = 'resetcfm';
  box.className = 'cfm';
  const info = b ? ('نسخة ' + fmtWhen(b.at) + ' · ' + ar(((b.state || {}).kids || []).length) + ' أسماء · ' + ar(countIn(b.state)) + ' علامة') : '';
  box.innerHTML = `<div class="cfmcard" role="dialog" aria-modal="true">
    <h3>${kind === 'import' ? 'استرجاع من ملف — متأكد؟' : 'استرجاع آخر نسخة — متأكد؟'}</h3>
    <p>${info || 'الملف هيرجع البيانات اللي فيه بدل اللي موجودة دلوقتي.'}</p>
    <p>الحالة الحالية بتتحفظ في النسخة الاحتياطية قبل الاسترجاع.</p>
    <div class="row" style="margin-top:14px">
      <button class="btn primary" data-act="${kind === 'import' ? 'importPick' : 'restoreDo'}">أيوة، رجّع</button>
      <button class="btn" data-act="resetCancel">إلغاء</button>
    </div>
  </div>`;
  document.body.appendChild(box);
}
function countIn(st){
  try {
    let n = 0;
    Object.keys((st || {}).log || {}).forEach(d => {
      const day = st.log[d] || {};
      Object.keys(day).forEach(k => { n += Object.keys(day[k] || {}).length; });
    });
    return n;
  } catch(e){ return 0; }
}

/* ---------- أحداث ---------- */
const photoInput = document.createElement('input');
photoInput.type = 'file'; photoInput.accept = 'image/*'; photoInput.id = 'photopick';
photoInput.setAttribute('aria-hidden', 'true');
photoInput.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;overflow:hidden';
document.body.appendChild(photoInput);
function handlePhotoFile(f){
  if (!f || !pendingPhotoFor) return;
  const kid = kidById(pendingPhotoFor);
  if (!kid) return;
  const nm = f.name || 'ملف';
  const ext = (nm.split('.').pop() || '').toLowerCase();
  const isHeic = f.type === 'image/heic' || f.type === 'image/heif' || ext === 'heic' || ext === 'heif';
  const looksImage = /^image\//.test(f.type || '') || /^(jpe?g|png|webp|gif|bmp|heic|heif|avif)$/.test(ext);
  if (!looksImage){ console.warn('[photo] مش صورة:', nm, f.type); toast('ده مش ملف صورة — اختاري صورة'); return; }
  if (f.size > 30 * 1024 * 1024){ console.warn('[photo] كبيرة جدًا:', f.size); toast('الصورة كبيرة جدًا — اختاري صورة أصغر'); return; }
  toast('بيتم تحميل الصورة…');

  const LIMIT = 380 * 1024;
  let storageFail = false;
  function drawSquare(src, w, h){
    const OUT = 400;
    const side = Math.min(w, h);
    const cv = document.createElement('canvas');
    cv.width = OUT; cv.height = OUT;
    const ctx = cv.getContext('2d');
    ctx.drawImage(src, (w - side) / 2, (h - side) / 2, side, side, 0, 0, OUT, OUT);
    let q = 0.82;
    let data = cv.toDataURL('image/jpeg', q);
    while (data.length > LIMIT && q > 0.4){ q = Math.round((q - 0.1) * 100) / 100; data = cv.toDataURL('image/jpeg', q); }
    if (data.length > LIMIT){
      const cv2 = document.createElement('canvas'); cv2.width = 300; cv2.height = 300;
      cv2.getContext('2d').drawImage(cv, 0, 0, 300, 300);
      data = cv2.toDataURL('image/jpeg', 0.7);
    }
    return data;
  }
  function saveIt(data){
    const prev = kid.img || '';
    kid.img = data;
    const okSave = save();
    let stored = false;
    try {
      const st = JSON.parse(localStorage.getItem(KEY) || '{}');
      const kk = (st.kids || []).find(x => x.id === kid.id);
      stored = !!(kk && kk.img && kk.img.length > 100);
    } catch(e){ console.warn('[photo] فحص التخزين فشل:', e && e.message); }
    if (!okSave || !stored){
      kid.img = prev;
      storageFail = true;
      console.warn('[photo] الصورة مش اتخزنت — الحجم:', data.length, 'okSave:', okSave, 'stored:', stored);
      toast('الصورة مش اتخزنت — جرّبي صورة أصغر');
      render();
      return false;
    }
    console.log('[photo] اتحفظت:', kid.name, Math.round(data.length / 1024) + 'KB');
    toast('اتحفظت صورة ' + kid.name);
    render();
    return true;
  }
  const viaBitmap = () => new Promise((res) => {
    if (!('createImageBitmap' in window)) return res(false);
    createImageBitmap(f).then((bmp) => {
      try { res(saveIt(drawSquare(bmp, bmp.width, bmp.height))); }
      catch(e){ console.warn('[photo] canvas من bitmap فشل:', e && e.message); res(false); }
    }).catch((e) => { console.warn('[photo] createImageBitmap فشل:', e && e.message); res(false); });
  });
  const viaImg = () => new Promise((res) => {
    let url;
    try { url = URL.createObjectURL(f); }
    catch(e){ console.warn('[photo] objectURL فشل:', e && e.message); return res(false); }
    const img = new Image();
    const done = (v) => { try { URL.revokeObjectURL(url); } catch(e){} res(v); };
    img.onload = () => {
      try { done(saveIt(drawSquare(img, img.naturalWidth || img.width, img.naturalHeight || img.height))); }
      catch(e){ console.warn('[photo] canvas فشل:', e && e.message); done(false); }
    };
    img.onerror = () => { console.warn('[photo] الصيغة مش مدعومة في المتصفح:', nm, f.type); done(false); };
    img.src = url;
  });
  (async () => {
    let ok = await viaBitmap();
    if (!ok && !storageFail) ok = await viaImg();
    if (!ok && storageFail){
      toast('الصورة مش اتخزنت — المساحة مليانة، امسحي صورة قديمة أو جرّبي صورة أصغر');
      return;
    }
    if (!ok){
      console.warn('[photo] كل طرق القراءة فشلت:', nm, f.type, f.size);
      toast(isHeic
        ? 'صيغة HEIC مش مدعومة في المتصفح — حوّليها JPG من إعدادات الكاميرا أو اختاري صورة JPG'
        : 'الصورة مش مقروءة — جرّبي صورة تانية (JPG أو PNG)');
    }
  })();
}
const importInput = document.createElement('input');
importInput.type = 'file'; importInput.accept = 'application/json,.json'; importInput.id = 'importfile';
importInput.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;overflow:hidden';
document.body.appendChild(importInput);
document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (!el || el.id !== 'importfile') return;
  const f = el.files && el.files[0];
  el.value = '';
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try { applyImported(JSON.parse(rd.result)); }
    catch(e){ console.warn('[import] الملف مش JSON:', e && e.message); toast('الملف مش مقروء — لازم يكون ملف النسخة اللي نزّلناه'); }
  };
  rd.onerror = () => toast('مش قادر أقرا الملف ده');
  rd.readAsText(f);
});
/* تفويض على document: أي input للصور بيتعامل معاه من هنا، حتى لو الصفحة اترسمت من جديد */
document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (!el || el.id !== 'photopick') return;
  const f = el.files && el.files[0];
  el.value = '';
  handlePhotoFile(f);
});

document.addEventListener('click', (ev) => {
  const k = ev.target.closest('[data-pin]');
  if (!k) return;
  ev.preventDefault();
  pinPress(k.dataset.pin);
});
/* ---------- تبديل اليوم: أي رجوع للتطبيق بعد نص الليل لازم يحدّث الشاشة ---------- */
function syncDay(){
  const t = ymd(new Date());
  if (viewDate === t) return false;
  if (viewDay === 'yesterday' && yesterdayOpen()){ viewDate = yesterdayStr(); return false; }   /* عرض امبارح مقصود */
  viewDate = t;
  viewDay = 'today';
  if (route === 'today' || route === 'reward' || route === 'rewards') render();
  return true;
}
window.addEventListener('focus', () => { syncDay(); });
window.addEventListener('pageshow', () => { syncDay(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden){ hiddenAt = Date.now(); return; }
  syncDay();
  const ws = weekStartStr(new Date());
  if (ws !== weekAtBoot){
    weekAtBoot = ws;
    if (closeWeeks()){
      const w = pendingReward();
      if (w && route !== 'reward'){ rewardWeek = w.start; rewardFrom = 'auto'; route = 'reward'; render(); }
    }
  }
  if (pinSet() && unlocked && hiddenAt && (Date.now() - hiddenAt) > 60000){
    unlocked = false;
    showLock();
  }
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
    if (S.settings.sound) Sound.play('right');
    return;
  }
  if (act === 'test'){ Sound.play(btn.dataset.name); return; }
  if (act === 'closeAlert'){ const a = document.querySelector('.palert'); if (a) a.remove(); return; }
  if (act === 'prayerToggle'){ S.settings.prayer.on = !S.settings.prayer.on; save(); render(); return; }
  if (act === 'prayerNotify'){
    if (S.settings.prayer.notify){ S.settings.prayer.notify = false; save(); render(); return; }
    if (!('Notification' in window)){ toast('الجهاز/المتصفح ده مش بيدعم إشعارات النظام'); return; }
    Notification.requestPermission().then(pm => {
      if (pm === 'granted'){ S.settings.prayer.notify = true; save(); toast('الإشعارات اتفعّلت'); render(); }
      else toast('الإذن مرفوض — الإشعار هيظهر جوه التطبيق بس');
    }).catch(() => toast('مش عارف أطلب إذن الإشعارات'));
    return;
  }
  if (act === 'useMyLocation'){
    if (!navigator.geolocation){ toast('الجهاز مش بيدعم تحديد الموقع'); return; }
    toast('بجيب موقعك…');
    navigator.geolocation.getCurrentPosition(pos => {
      S.settings.prayer.lat = Math.round(pos.coords.latitude * 10000) / 10000;
      S.settings.prayer.lng = Math.round(pos.coords.longitude * 10000) / 10000;
      S.settings.prayer.city = 'موقعي';
      save(); render(); toast('اتحدّد موقعك');
    }, () => toast('معرفتش آخد موقعك — اختاري المدينة'), { timeout: 12000, maximumAge: 600000 });
    return;
  }
  if (act === 'go'){ route = btn.dataset.route; render(); return; }
  if (act === 'rewardDone'){
    markRewardSeen(rewardWeek);
    rewardWeek = null;
    route = rewardFrom === 'tab' ? 'rewards' : (S.kids.length ? 'pick' : 'setup');
    rewardFrom = 'auto';
    render(); return;
  }
  if (act === 'openweek'){
    rewardWeek = btn.dataset.week || null;
    rewardFrom = 'tab';
    route = 'reward';
    render(); return;
  }
  if (act === 'pickkid'){
    kidId = kid; route = 'today'; viewDay = 'today'; viewDate = ymd(new Date());
    Sound.init();
    render(); return;
  }
  if (act === 'shift'){
    const n = parseInt(btn.dataset.n, 10);
    const d = fromYmd(viewDate); d.setDate(d.getDate() + n);
    const todayS = ymd(new Date());
    const curWeekStart = ymd(weekDates(new Date())[0]);
    if (ymd(weekDates(d)[0]) < curWeekStart){ viewDate = todayS; render(); return; }
    viewDate = ymd(d); render(); return;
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
  if (act === 'penaltyRemove'){
    const key = btn.dataset.key;
    S.penaltyRemoved = Array.from(new Set([...(S.penaltyRemoved || []), key]));
    recomputePenalties();
    save(); render();
    toast('اتشال الخصم');
    return;
  }
  if (act === 'pinSave'){
    const a = document.getElementById('pinnew');
    const b = document.getElementById('pinnew2');
    const p1 = (a && a.value || '').trim();
    const p2 = (b && b.value || '').trim();
    if (!/^[0-9]{4}$/.test(p1)){ toast('الرقم لازم ٤ أرقام'); return; }
    if (p1 !== p2){ toast('الرقمين مش زي بعض'); return; }
    setPinCode(p1).then(() => { unlocked = true; hideLock(); toast('اتقفل التطبيق بالرقم'); render(); });
    return;
  }
  if (act === 'pinChange'){
    const o = document.getElementById('pinold');
    const a = document.getElementById('pinnew');
    const b = document.getElementById('pinnew2');
    const oldp = (o && o.value || '').trim();
    const p1 = (a && a.value || '').trim();
    const p2 = (b && b.value || '').trim();
    if (!/^[0-9]{4}$/.test(p1)){ toast('الرقم الجديد لازم ٤ أرقام'); return; }
    if (p1 !== p2){ toast('الرقمين الجداد مش زي بعض'); return; }
    checkPinCode(oldp).then(ok => {
      if (!ok){ toast('الرقم الحالي غلط'); return; }
      setPinCode(p1).then(() => { toast('اتغيّر الرقم السري'); render(); });
    });
    return;
  }
  if (act === 'pinRemove'){
    const o = document.getElementById('pinold');
    const oldp = (o && o.value || '').trim();
    checkPinCode(oldp).then(ok => {
      if (!ok){ toast('اكتبي الرقم الحالي الأول'); return; }
      S.security = { pin: null };
      save(); unlocked = true; hideLock();
      toast('اتشال القفل');
      render();
    });
    return;
  }
  if (act === 'pinWipeAsk'){
    const old = document.getElementById('resetcfm'); if (old) old.remove();
    const box = document.createElement('div');
    box.id = 'resetcfm'; box.className = 'cfm';
    box.innerHTML = `<div class="cfmcard" role="dialog" aria-modal="true">
      <h3>مسح كل البيانات والبدء من جديد — متأكد؟</h3>
      <p style="color:var(--bad);font-weight:800">كل الأسماء والصور والمهام والكوينز هتتمسح نهائيًا.</p>
      <p style="margin-top:8px">اكتبي كلمة <b>امسح</b> عشان تتأكدي:</p>
      <input type="text" id="wipeword2" placeholder="امسح" style="width:100%;margin-top:8px;padding:11px 14px;border-radius:13px;border:1px solid var(--line);background:var(--card2);font-weight:800" />
      <div class="row" style="margin-top:14px">
        <button class="btn danger" data-act="pinWipeDo">أيوة، امسح كل حاجة</button>
        <button class="btn" data-act="resetCancel">إلغاء</button>
      </div>
    </div>`;
    document.body.appendChild(box);
    return;
  }
  if (act === 'pinWipeDo'){
    const w = document.getElementById('wipeword2');
    if (!w || w.value.trim() !== 'امسح'){ toast('اكتبي كلمة «امسح» الأول'); return; }
    const box = document.getElementById('resetcfm'); if (box) box.remove();
    S = defaultState(); kidId = null; route = 'setup';
    unlocked = true; pinBuffer = '';
    save(); hideLock(); render();
    toast('اتمسح كل حاجة — ابدأي من جديد');
    return;
  }
  if (act === 'restoreAsk'){ openRestoreConfirm('backup'); return; }
  if (act === 'restoreDo'){
    const b = document.getElementById('resetcfm'); if (b) b.remove();
    restoreLastBackup(); return;
  }
  if (act === 'exportData'){ doExport(); return; }
  if (act === 'importAsk'){ openRestoreConfirm('import'); return; }
  if (act === 'importPick'){ const b = document.getElementById('resetcfm'); if (b) b.remove(); const inp = document.getElementById('importfile'); if (inp) inp.click(); return; }
  if (act === 'delkid'){ openDeleteConfirm(kid); return; }
  if (act === 'deleteDo'){
    const k = kidById(btn.dataset.kid);
    const w = document.getElementById('delword');
    if (!k) { const b0 = document.getElementById('resetcfm'); if (b0) b0.remove(); return; }
    if (!w || w.value.trim() !== k.name.trim()){ toast('اكتبي الاسم زي ما هو بالظبط: ' + k.name); return; }
    const b = document.getElementById('resetcfm'); if (b) b.remove();
    if (deleteKid(k.id)) showUndo('اتمسح ' + k.name + ' — تقدري ترجّعه', () => restoreTrash(0));
    return;
  }
  if (act === 'restoreTrash'){
    restoreTrash(parseInt(btn.dataset.i, 10));
    return;
  }
  if (act === 'sex'){
    const k = kidById(kid);
    if (k){ k.sex = k.sex === 'f' ? 'm' : 'f'; save(); render(); }
    return;
  }
  if (act === 'photolabel'){ pendingPhotoFor = kid; return; }
  if (act === 'photo'){ pendingPhotoFor = kid; photoInput.click(); return; }
  if (act === 'resetAll'){ openResetConfirm(null); return; }
  if (act === 'resetKid'){ openResetConfirm(kid); return; }
  if (act === 'resetCancel'){ const b = document.getElementById('resetcfm'); if (b) b.remove(); return; }
  if (act === 'resetConfirm'){
    const b = document.getElementById('resetcfm'); if (b) b.remove();
    backupAll();
    resetProgress(btn.dataset.kid || null);
    toast('اتصفّر التقدم — الكوينز رجعت صفر');
    render();
    return;
  }
  if (act === 'delphoto'){
    const k = kidById(kid); if (k){ k.img = ''; save(); render(); } return;
  }
  if (act === 'finishSetup'){
    route = S.kids.length ? 'pick' : 'setup'; render(); return;
  }
  if (act === 'mark'){
    if (!kidId) return;
    if (syncDay()){ toast('اليوم اتغيّر — الشاشة اتحدّثت، جرّبي تاني'); return; }
    if (isPastDate(viewDate)){ toast('اليوم ده فات — للعرض فقط'); return; }
    if (!ALLOW_PARENT_CORRECTION && markOf(kidId, viewDate, task) !== 0){
      toast('الاختيار اتسجل — مش هيتغير');
      return;
    }
    const v = parseInt(btn.dataset.v, 10);
    const card = document.querySelector(`[data-taskcard="${task}"]`);
    recomputePenalties();
    const before = markOf(kidId, viewDate, task);
    setMark(kidId, viewDate, task, v);
    const after = markOf(kidId, viewDate, task);
    if (card){
      card.classList.remove('pop','shake');
      void card.offsetWidth;
      card.classList.add(after === v ? (v === 1 ? 'pop' : v === -1 ? 'shake' : 'pop') : 'pop');
    }
    if (after === v){
      if (v === 1) Sound.play('right');
      else if (v === -1) Sound.play('wrong');
    }
    recomputePenalties();
    save();
    render();
    const p = dayProgress(kidId, viewDate);
    if (v === 1 && p.total && p.done === p.total && before !== 1){
      setTimeout(() => { Sound.play('done'); celebrate('مبروك! خلّصت كل مهام اليوم'); }, 260);
    }
    return;
  }
  if (act === 'moveAsk'){
    const c = marksCount(ymd(new Date()));
    const old = document.getElementById('resetcfm'); if (old) old.remove();
    const box = document.createElement('div');
    box.id = 'resetcfm'; box.className = 'cfm';
    box.innerHTML = `<div class="cfmcard" role="dialog" aria-modal="true">
      <h3>تنقل ${ar(c.marks)} علامة من النهاردة لامبارح؟</h3>
      <p>العلامات اللي على النهاردة هتتنقل لامبارح، والنهاردة يبقى فاضي. أي علامة موجودة على امبارح أصلاً هتفضل زي ما هي.</p>
      <div class="row" style="margin-top:14px">
        <button class="btn danger" data-act="moveDo">أيوة، انقلها</button>
        <button class="btn" data-act="resetCancel">إلغاء</button>
      </div>
    </div>`;
    document.body.appendChild(box);
    return;
  }
  if (act === 'moveDo'){
    const b = document.getElementById('resetcfm'); if (b) b.remove();
    backupAll();
    const n = moveTodayToYesterday();
    render();
    toast(n ? 'اتنقلت ' + ar(n) + ' علامة لامبارح' : 'مفيش حاجة تتنقل');
    return;
  }
  if (act === 'doneall'){
    if (!kidId) return;
    syncDay();
    const date = ymd(new Date());
    const isY = false;
    const targets = doneAllPending(kidId, date);
    if (!targets.length){ toast('مفيش مهام جديدة تتعلم'); return; }
    const beforeLog = JSON.parse(JSON.stringify((S.log[date] && S.log[date][kidId]) || {}));
    const hadKidDay = !!(S.log[date] && S.log[date][kidId]);
    recomputePenalties();
    targets.forEach(t => setMark(kidId, date, t.id, 1));
    recomputePenalties();
    save(); render();
    Sound.play('right');
    showUndo('اتعلم ' + ar(targets.length) + ' مهمة ' + (isY ? 'امبارح' : 'النهاردة'), () => {
      if (S.log[date]){
        if (hadKidDay && Object.keys(beforeLog).length) S.log[date][kidId] = beforeLog;
        else delete S.log[date][kidId];
        if (!Object.keys(S.log[date]).length) delete S.log[date];
      }
      recomputePenalties(); save(); render(); toast('رجعنا زي ما كان');
    });
    if (!isY){
      const p = dayProgress(kidId, date);
      if (p.total && p.done === p.total) setTimeout(() => { Sound.play('done'); celebrate('مبروك! خلّصت كل مهام اليوم'); }, 300);
    }
    return;
  }
  if (act === 'excladd'){
    const inp = document.getElementById('newexcl');
    const w = ((inp && inp.value) || '').trim();
    if (!w){ toast('اكتبي الكلمة'); if (inp) inp.focus(); return; }
    if (!S.settings.doneAllExclude) S.settings.doneAllExclude = [];
    if (S.settings.doneAllExclude.indexOf(w) === -1) S.settings.doneAllExclude.push(w);
    save(); render(); toast('اتزادت ' + w); return;
  }
  if (act === 'excldel'){
    const w = btn.dataset.word || '';
    S.settings.doneAllExclude = (S.settings.doneAllExclude || []).filter(x => x !== w);
    save(); render(); toast('اتشالت ' + w); return;
  }
  if (act === 'excltask'){
    const t = S.tasks.find(x => x.id === task);
    if (!t) return;
    if (!S.settings.doneAllExclude) S.settings.doneAllExclude = [];
    if (S.settings.doneAllExclude.indexOf(t.name) === -1) S.settings.doneAllExclude.push(t.name);
    save(); render(); toast('اتزادت ' + t.name); return;
  }
  if (act === 'weekday'){ weekDay = parseInt(btn.dataset.wd, 10); render(); return; }
  if (act === 'noop'){ toast('اليوم ده فات — للعرض فقط'); return; }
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
    backupAll();
    S.tasks = S.tasks.filter(x => x.id !== task);
    for (const d in S.log) for (const k in S.log[d]) delete S.log[d][k][task];
    save(); render(); return;
  }
  if (act === 'wipeAsk'){
    const w = document.getElementById('wipeword');
    if (!w || w.value.trim() !== 'امسح'){ toast('لازم تكتبي كلمة «امسح» في الخانة الأول'); return; }
    const c = countMarks(null);
    const old = document.getElementById('resetcfm');
    if (old) old.remove();
    const box = document.createElement('div');
    box.id = 'resetcfm';
    box.className = 'cfm';
    box.innerHTML = `<div class="cfmcard" role="dialog" aria-modal="true">
      <h3>مسح نهائي لكل حاجة — متأكد؟</h3>
      <p style="color:var(--bad);font-weight:800">هيتمسح: ${ar(c.kids)} أسماء · ${ar(c.marks)} علامة · ${ar(c.coins)} كوين</p>
      <p>الأسماء والصور والمهام هتتمسح. قبل المسح بنحفظ نسخة احتياطية، وتقدري ترجّعها من «استرجاع آخر نسخة».</p>
      <div class="row" style="margin-top:14px">
        <button class="btn danger" data-act="wipeDo">أيوة، امسح كل حاجة</button>
        <button class="btn" data-act="resetCancel">إلغاء</button>
      </div>
    </div>`;
    document.body.appendChild(box);
    return;
  }
  if (act === 'wipeDo'){
    const b = document.getElementById('resetcfm'); if (b) b.remove();
    backupAll();
    S = defaultState(); kidId = null; route = 'setup';
    save(); render();
    toast('اتمسح كل حاجة — فيه نسخة احتياطية لو حبيتي ترجّعيها');
    return;
  }
});

document.addEventListener('input', (ev) => {
  const el = ev.target.closest('[data-act="rename"],[data-act="renametask"],[data-act="examscore"],[data-act="examax"]');
  if (!el) return;
  if (el.dataset.act === 'examscore' || el.dataset.act === 'examax'){
    const k = kidById(el.dataset.kid);
    if (!k) return;
    k.exam = k.exam || { score: null, max: 100 };
    if (el.dataset.act === 'examscore'){
      const v = el.value.trim();
      k.exam.score = v === '' ? null : Math.max(0, Math.round(Number(v)));
      if (k.exam.score !== null && k.exam.max && k.exam.score > k.exam.max) k.exam.max = k.exam.score;
    } else {
      const m = Math.round(Number(el.value));
      k.exam.max = m > 0 ? m : 100;
    }
    save(); return;
  }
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
  if (key === 'prayerCity'){
    const c = CITIES.find(x => x[0] === el.value);
    if (c){ S.settings.prayer.city = c[0]; S.settings.prayer.lat = c[1]; S.settings.prayer.lng = c[2]; save(); render(); }
    return;
  }
  const val = parseNum(el.value);
  if (key === 'weekStart') S.settings.weekStart = parseInt(el.value, 10);
  else S.settings[key] = Math.max(0, val);
  save(); render();
});

/* ---------- تشغيل ---------- */
closeWeeks();
(function(){
  const w = pendingReward();
  if (w){ rewardWeek = w.start; route = 'reward'; }
})();
if (pinSet()) showLock(); else render();
if ('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(reg => {
      swReg = reg;
      if (reg.waiting && navigator.serviceWorker.controller) showUpdateBar(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdateBar(nw);
        });
      });
      reg.update().catch(() => {});
      setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
    }).catch(() => {});
  });
}
function showUpdateBar(worker){
  if (document.getElementById('updatebar')) return;
  const el = document.createElement('div');
  el.id = 'updatebar';
  el.className = 'updatebar';
  el.innerHTML = '<span>فيه نسخة جديدة من التطبيق</span><button class="btn sm primary" id="updatebtn">تحديث</button>';
  document.body.appendChild(el);
  const go = () => {
    el.remove();
    try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch(e){}
    setTimeout(() => location.reload(), 500);
  };
  document.getElementById('updatebtn').addEventListener('click', go);
}
setInterval(checkPrayer, 25000);
setInterval(() => {
  const t = ymd(new Date());
  const ws = weekStartStr(new Date());
  if (ws !== weekAtBoot){
    weekAtBoot = ws;
    if (closeWeeks()){
      const w = pendingReward();
      if (w){ rewardWeek = w.start; rewardFrom = 'auto'; route = 'reward'; render(); return; }
    }
  }
  syncDay();
}, 30000);
setInterval(tickPrayerCard, 30000);
setTimeout(checkPrayer, 1500);
