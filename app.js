/* سو ميجا — نسخة ويب (تأكيد الشكل بس)
   المصدر: دليل الأسس + الشاشات الثمانية. البيانات كلها محاكاة ومعلمة كده في الشريط العلوي.
   مش بنقيس استهلاك حقيقي، ومش بنحظر حاجة، والعداد محاكاة.

   عن "المشترك": data/shared.js مولّد من أندرويد، وبنستخدم منه الألوان وشوية نصوص بس.
   أرقام الفيكستشر هنا مش جاية منه: توزيع الموبايل/واي فاي 0.82 مش 0.88 اللي wifiFactor
   بيدّيه، والنهاردة 24 ديسمبر مش cycleDay 25. يعني المسارين مش بيتشاركوا مصدر واحد
   للأرقام، والملف ده مش بيدّعي غير الألوان والنصوص اللي بيقراها فعلاً. */
(function () {
  'use strict';

  var S = window.SO_MEGA || {};
  var SH = S.strings || {};
  var F = S.fixtures || {};
  var C = S.colors || {};
  var UE = window.UpdateEngine;

  /* الألوان من مولّد المشترك (Color.kt) */
  var palette = {
    Primary: '--blue', PrimaryDark: '--blue-deep', TextPrimary: '--navy', TextSecondary: '--muted',
    PageBackground: '--ground', CardSurface: '--card', Hairline: '--line', Amber: '--amber',
    LineSoft: '--line-soft', Seg: '--seg', Tile: '--tile', BlueSoft: '--blue-soft'
  };
  Object.keys(palette).forEach(function (k) {
    if (C[k]) document.documentElement.style.setProperty(palette[k], C[k]);
  });

  /* ---------- أيقونات ---------- */
  var ic = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5"/><path d="M6.5 10v9h11v-9"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.5 19 6v6c0 4-3 6.8-7 8.5C8 18.8 5 16 5 12V6l7-2.5Z"/></svg>',
    speed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4.5 17a8 8 0 1 1 15 0"/><path d="m12 13.5 3.5-4.5"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6.5" width="18" height="11" rx="3"/><path d="M3 10.5h18"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="var(--card)"/><circle cx="15" cy="12" r="2.2" fill="var(--card)"/><circle cx="9" cy="17" r="2.2" fill="var(--card)"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>',
    chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.4 3.6 8.5S14.4 18.1 12 20.5c-2.4-2.4-3.6-5.4-3.6-8.5S9.6 5.9 12 3.5Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10.5" width="14" height="9.5" rx="3"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 8h.01"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 4 2.5 5.2 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9 5.5-.8L12 4Z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
    bars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 19V11M10 19V6M15 19v-5M20 19V9"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10a12 12 0 0 1 16 0"/><path d="M7 13.5a8 8 0 0 1 10 0"/><circle cx="12" cy="17.5" r="1.4" fill="currentColor"/></svg>',
    update: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/></svg>'
  };

  function appIcon(id) {
    var m = {
      whatsapp: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#25D366"/><path d="M8.6 16.4l.5-2.1a4.9 4.9 0 1 1 2 1.9l-2.5.2Z" fill="#fff"/></svg>',
      tiktok: '<svg viewBox="0 0 24 24" fill="#0B0B0B"><path d="M14.2 3h2.1c.3 1.9 1.5 3.2 3.7 3.4v2.2c-1.4.1-2.6-.3-3.7-1v6.2a5.2 5.2 0 1 1-5.2-5.2c.3 0 .6 0 .9.1v2.3a2.8 2.8 0 1 0 2 2.7V3Z"/></svg>',
      youtube: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="4" fill="#FF0000"/><path d="m10.4 9.4 5.1 2.6-5.1 2.6V9.4Z" fill="#fff"/></svg>',
      chrome: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#4285F4"/><circle cx="12" cy="12" r="4.3" fill="#fff"/><path d="M12 7.7a4.3 4.3 0 0 1 3.8 2.3l4.9-1.6A10 10 0 0 0 12 2v5.7Z" fill="#EA4335"/><path d="M15.8 10a4.3 4.3 0 0 1-2.4 5.7l2.4 4.6A10 10 0 0 0 20.5 8.4L15.8 10Z" fill="#34A853"/><path d="M8.4 9.9 3.5 8.3A10 10 0 0 0 12 22l2.2-5.9a4.3 4.3 0 0 1-5.8-6.2Z" fill="#FBBC05"/></svg>',
      play: '<svg viewBox="0 0 24 24"><path d="M4 3.6 20 12 4 20.4V3.6Z" fill="#34A853"/><path d="M4 3.6 13.2 12 4 20.4" fill="#4285F4"/><path d="m13.2 12 6.8-8.4L8.6 8.4 13.2 12Z" fill="#FBBC05"/><path d="m13.2 12 6.8 8.4-11.4-4.8L13.2 12Z" fill="#EA4335"/></svg>',
      instagram: '<svg viewBox="0 0 24 24"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="#E1306C" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#E1306C" stroke-width="2"/><circle cx="17" cy="7" r="1.3" fill="#E1306C"/></svg>',
      facebook: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1877F2"/><path d="M13.6 21v-6.2h2.1l.4-2.6h-2.5V10c0-.8.3-1.3 1.4-1.3h1.3V6.4c-.6-.1-1.4-.2-2.2-.2-2.2 0-3.5 1.3-3.5 3.6v2.4H8.4v2.6h2.2V21h3Z" fill="#fff"/></svg>',
      telegram: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#229ED9"/><path d="m6.8 12 10.4-4.2-3.2 8.6-2.3-1.9-1.6 2.1-.5-2.7L6.8 12Z" fill="#fff"/></svg>',
      maps: '<svg viewBox="0 0 24 24"><path d="M12 2.6c-3.3 0-6 2.7-6 6 0 4.4 6 12.8 6 12.8s6-8.4 6-12.8c0-3.3-2.7-6-6-6Z" fill="#1A73E8"/><circle cx="12" cy="8.5" r="2.2" fill="#fff"/></svg>'
    };
    return m[id] || '';
  }

  /* ---------- البيانات (محاكاة، متسقة مع بعضها زي الدوك §8) ---------- */
  var APPS = [
    { id: 'whatsapp', name: 'واتساب', gb: 15.8 },
    { id: 'tiktok', name: 'تيك توك', gb: 11.2 },
    { id: 'youtube', name: 'يوتيوب', gb: 8.4 },
    { id: 'chrome', name: 'كروم', gb: 4.6 },
    { id: 'play', name: 'جوجل بلاي', gb: 3.1 },
    { id: 'instagram', name: 'انستجرام', gb: 1.9 },
    { id: 'facebook', name: 'فيسبوك', gb: 1.2 },
    { id: 'telegram', name: 'تيليجرام', gb: 0.6 },
    { id: 'maps', name: 'خرائط جوجل', gb: 0.4 }
  ];
  var MONTH = (F.dailyPattern || []).slice(0, 24);
  var TODAY = 24;              // اليوم في التصميم 24 ديسمبر
  var MONTH_TOTAL = round1(MONTH.reduce(function (a, b) { return a + b; }, 0));

  /* يوتيوب: مجموعه 8.4 وأعلى يوم 12 ديسمبر = 1.2 */
  /* يوتيوب: نفس توزيع أيام الشهر (مش أرقام مخترعة)، مجموعها 8.4، وأعلى يوم 12 ديسمبر = 1.2
     زي كارت "أعلى يوم". اليوم 12 هو القمة، والباقي بيتوزّع بنسبة أيام الشهر. */
  var YT = (function () {
    var v = MONTH.map(function (x) { return x; });
    var maxIdx = v.indexOf(Math.max.apply(null, v));
    v[11] = v[maxIdx];          // القمة تتنقل على 12 ديسمبر
    v[maxIdx] = MONTH[11];
    var sum = v.reduce(function (a2, b) { return a2 + b; }, 0);
    var k = 8.4 / sum;
    var out = v.map(function (x) { return round1(x * k); });
    out[11] = 1.2;
    var drift = round1(8.4 - out.reduce(function (a2, b) { return a2 + b; }, 0));
    var big = out.indexOf(Math.max.apply(null, out));
    out[big] = round1(out[big] + drift);
    return out;
  })();

  var OPERATORS = F.operators && F.operators.length ? F.operators : [
    { id: 'vodafone_eg', name: 'فودافون' }, { id: 'orange_eg', name: 'أورنج' },
    { id: 'etisalat_eg', name: 'اتصالات' }, { id: 'we_eg', name: 'وي' }
  ];
  var OP_LETTER = { vodafone_eg: 'ف', orange_eg: 'أ', etisalat_eg: 'ا', we_eg: 'و' };
  var PACKAGES = [
    { gb: 15, desc: 'تصلح للاستخدام خفيف' },
    { gb: 30, desc: 'الأنسب للاستخدام اليومي' },
    { gb: 60, desc: 'للمشاهدة والتحميل' },
    { gb: 120, desc: 'للاستخدام التقيل' }
  ];
  var SPEED_ROWS = [
    { when: 'اليوم 12:40', down: 24.6, up: 5.1, ping: 18 },
    { when: 'أمس 22:10', down: 19.8, up: 4.6, ping: 24 },
    { when: '4 ديسمبر 09:05', down: 31.2, up: 6.4, ping: 15 },
    { when: '2 ديسمبر 18:22', down: 12.4, up: 3.2, ping: 41 },
    { when: '1 ديسمبر 21:40', down: 27.8, up: 5.9, ping: 21 },
    { when: '28 نوفمبر 20:10', down: 22.4, up: 4.1, ping: 19 }
  ];

  /* ---------- الحالة ---------- */
  var KEY = 'somega.web.v2';
  var DEFAULTS = {
    plan: { operatorId: 'vodafone_eg', mb: 60000, renewalDay: 12 },
    range: 'month',
    modes: {
      whatsapp: 'allowed', tiktok: 'always', youtube: 'background', chrome: 'allowed',
      play: 'always', instagram: 'allowed', facebook: 'always', telegram: 'background', maps: 'allowed'
    },
    limits: { appId: 'youtube', gb: 12, threshold: 80, others: { instagram: 5, chrome: 8 } },
    perms: { usage: true, vpn: false },
    confirmed: false,
    updateDismissed: false
  };
  var state = load();
  var savedFlash = false;
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULTS));
      var s = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(DEFAULTS)), s);
    } catch (e) { return JSON.parse(JSON.stringify(DEFAULTS)); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  /* ---------- نسخة التطبيق والتحديث ---------- */
  var APP_VERSION = '1.0.0 (12)';
  var LATEST_VERSION = '1.1.0 (13)';       // محاكاة: السيرفر بيقول فيه أحدث
  var update = UE ? UE.decide(APP_VERSION, LATEST_VERSION) : { state: 'invalid' };
  // لو النسخة الجاية مش مقروءة، الحالة "مش معروف" مش "آخر نسخة": مش من حقنا نطمّن المستخدم.
  var updateLabel = update.state === 'update-available'
    ? 'متاح ' + LATEST_VERSION
    : (update.state === 'up-to-date' ? 'آخر نسخة' : 'مش معروف');

  /* ---------- أدوات ---------- */
  var MB_PER_GB = 1000;        // 1000 ميجا = جيجا، زي مثال الرسم: 60,000 ميجا = 60.0 جيجا
  function round1(n) { return Math.round(n * 10) / 10; }
  function gb(n) { return round1(n).toFixed(1); }
  function intFmt(n) { return n.toLocaleString('en-US'); }
  function gbShort(n) { var v = round1(n); return Number.isInteger(v) ? String(v) : v.toFixed(1); }
  function appOf(id) { return APPS.filter(function (a) { return a.id === id; })[0]; }
  function planGb() { return round1(state.plan.mb / MB_PER_GB); }
  function rangeTotal() {
    if (state.range === 'day') return MONTH[MONTH.length - 1];
    if (state.range === 'week') return round1(MONTH.slice(-7).reduce(function (a, b) { return a + b; }, 0));
    return MONTH_TOTAL;
  }
  function rangeLabel() {
    if (state.range === 'day') return 'إجمالي اليوم';
    if (state.range === 'week') return 'إجمالي آخر 7 أيام';
    return 'إجمالي ديسمبر';
  }
  function scale() { return rangeTotal() / MONTH_TOTAL; }
  function blockCount() {
    return APPS.filter(function (a) { return state.modes[a.id] && state.modes[a.id] !== 'allowed'; }).length;
  }
  function modeCount(mode) {
    return APPS.filter(function (a) { return state.modes[a.id] === mode; }).length;
  }
  function statusText(mode) {
    if (mode === 'always') return { text: 'محظور دائمًا', cls: 'always' };
    if (mode === 'background') return { text: 'محظور في الخلفية', cls: 'background' };
    return { text: 'مسموح أثناء الاستخدام', cls: 'allowed' };
  }

  /* ---------- رسم مشترك ---------- */
  function navBar(route) {
    var items = [
      { r: 'usage', t: SH.nav_home || 'الرئيسية', i: ic.home },
      { r: 'block', t: SH.nav_block || 'الحظر', i: ic.shield },
      { r: 'limits', t: SH.nav_limits || 'الحدود', i: ic.speed },
      { r: 'plans', t: SH.nav_plans || 'الباقات', i: ic.card },
      { r: 'settings', t: SH.nav_settings || 'الإعدادات', i: ic.settings }
    ];
    return items.map(function (it) {
      var active = it.r === route || (route === 'app' && it.r === 'usage');
      return '<button data-act="nav" data-route="' + it.r + '"' + (active ? ' aria-current="page"' : '') + '>' +
        '<span class="house">' + it.i + '</span><span>' + it.t + '</span></button>';
    }).join('');
  }

  function topHome() {
    return '<div class="topbar">' +
      '<span class="logo">' + ic.wifi.replace('currentColor', '#fff') + '</span>' +
      '<span class="brand">سو ميجا</span>' +
      '<button class="chip">ديسمبر ' + ic.chevD + '</button>' +
      '</div>';
  }

  function topInner(title) {
    // زر الرجوع الأول في DOM، فبيقع على الحافة الأمامية (اليمين في RTL) زي التصميم.
    return '<div class="topbar inner">' +
      '<button class="back" data-act="back" aria-label="رجوع">' + ic.back + '</button>' +
      '<span class="title">' + title + '</span>' +
      '</div>';
  }

  function bars(values, totalDays, todayIdx) {
    totalDays = totalDays || 31;
    var max = Math.max.apply(null, values.concat([0.001]));
    var out = '';
    for (var d = 1; d <= totalDays; d++) {
      var v = d <= values.length ? values[d - 1] : 0;
      var future = d > values.length;
      var h = future ? 3 : Math.max(3, Math.round((v / max) * 100));
      var cls = future ? 'future' : (d === todayIdx ? 'today' : '');
      out += '<i class="' + cls + '" style="height:' + h + '%"></i>';
    }
    return out;
  }
  function axis(totalDays) {
    totalDays = totalDays || 31;
    return [1, 8, 15, 22, 29].map(function (d) {
      return '<span style="right:' + (((d - 0.5) / totalDays) * 100).toFixed(2) + '%">' + d + '</span>';
    }).join('');
  }

  function appRow(a, maxGb, scaleK) {
    var value = round1(a.gb * scaleK);
    var w = Math.min(100, (a.gb / maxGb) * 100);
    return '<div class="app" role="button" tabindex="0" data-act="open-app" data-id="' + a.id + '">' +
      '<span class="tile">' + appIcon(a.id) + '</span>' +
      '<div class="body">' +
        '<div class="line1"><span class="name">' + a.name + '</span>' +
        '<span class="val">' + gb(value) + '<span class="u">جيجا</span></span></div>' +
        '<div class="track"><i style="width:' + w.toFixed(1) + '%"></i></div>' +
      '</div></div>';
  }

  /* ---------- الشاشات ---------- */
  function screenUsage() {
    var total = rangeTotal();
    var k = scale();
    var dl = round1(total * 0.86);
    var ul = round1(total - dl);
    var maxGb = APPS[0].gb;
    var html = topHome();

    if (update.state === 'update-available' && !state.updateDismissed) {
      html += '<div class="note" style="display:flex;align-items:center;gap:8px;padding:10px 12px;margin-top:10px">' +
        '<span style="width:32px;height:32px;border-radius:10px;background:var(--tile);display:grid;place-items:center;color:var(--blue-deep);flex:none">' + ic.update + '</span>' +
        '<span style="flex:1;font-size:11.5px;font-weight:500;color:var(--navy)">فيه نسخة أحدث: ' + LATEST_VERSION + '</span>' +
        '<button class="chip" data-act="open-update" style="height:26px;font-size:11px;font-weight:700">تحديث</button>' +
        '<button class="chip" data-act="dismiss-update" style="height:26px;font-size:11px;font-weight:700">لاحقًا</button>' +
        '</div>';
    }

    html += '<div class="seg filter">' +
      ['month:شهر', 'week:أسبوع', 'day:يوم'].map(function (p) {
        var v = p.split(':')[0];
        return '<button data-act="range" data-v="' + v + '" aria-pressed="' + (state.range === v) + '">' + p.split(':')[1] + '</button>';
      }).join('') + '</div>';

    html += '<div class="hero"><div class="label">' + rangeLabel() + '</div>' +
      '<div class="row"><span class="num">' + gb(total) + '</span><span class="unit">جيجا</span>' +
      '<span class="plan">من ' + gbShort(planGb()) + ' جيجا</span></div></div>';

    /* الشريط مليان 100% زي الرسم: تنزيل بعده رفع بنسب المجموع. المتخلف من الباقة مالوش ذيل فاضي هنا. */
    html += '<div class="split" role="img" aria-label="تنزيل ' + gb(dl) + ' جيجا ورفع ' + gb(ul) + ' جيجا من ' + gb(total) + ' جيجا">' +
      '<i class="dl" style="width:' + ((dl / total) * 100).toFixed(1) + '%"></i>' +
      '<i class="ul" style="width:' + ((ul / total) * 100).toFixed(1) + '%"></i></div>';

    html += '<div class="legend">' +
      '<span class="item"><span class="dot blue"></span>' + (SH.split_download || 'تنزيل') + ' <b>' + gb(dl) + '</b> <span class="u">جيجا</span></span>' +
      '<span class="item"><span class="dot amber"></span>' + (SH.split_upload || 'رفع') + ' <b>' + gb(ul) + '</b> <span class="u">جيجا</span></span>' +
      '</div>';

    html += '<div class="sec"><h2>كل التطبيقات</h2><span class="count">' + APPS.length + ' تطبيقات</span></div>';
    html += APPS.map(function (a) { return appRow(a, maxGb, k); }).join('');
    return html;
  }

  function screenApp(id) {
    var a = appOf(id) || APPS[2];
    var values = a.id === 'youtube' ? YT : MONTH.map(function (v) { return round1(v * (a.gb / MONTH_TOTAL)); });
    var topDay = values.indexOf(Math.max.apply(null, values)) + 1;
    var topVal = Math.max.apply(null, values);
    var mobile = round1(a.gb * 0.82), wifi = round1(a.gb - mobile);
    var html = topInner('تطبيق واحد');
    html += '<div class="app" style="padding:14px 18px 0">' +
      '<span class="tile" style="width:40px;height:40px;border-radius:13px">' + appIcon(a.id) + '</span>' +
      '<span style="font-size:16px;font-weight:800">' + a.name + '</span></div>';
    html += '<div class="hero small"><div class="label">استهلاك ' + a.name + ' في ديسمبر</div>' +
      '<div class="row"><span class="num">' + gb(a.gb) + '</span><span class="unit">جيجا</span>' +
      '<span class="plan">من ' + gb(MONTH_TOTAL) + ' جيجا</span></div></div>';

    html += '<div class="card pad" style="margin-top:18px"><div class="chart-head"><h3>' + (SH.chart_daily_title || 'الاستهلاك اليومي') + '</h3>' +
      '<span class="key"><span class="dot amber"></span>' + (SH.chart_today || 'اليوم') + '</span></div>' +
      '<div class="bars">' + bars(values, 31, TODAY) + '</div><div class="axis">' + axis(31) + '</div></div>';

    html += '<div class="card topday" style="margin-top:14px">' +
      '<span class="tile">' + ic.bars + '</span>' +
      '<span class="txt">أعلى يوم</span>' +
      '<span class="meta">' + topDay + ' ديسمبر · ' + gb(topVal) + ' جيجا</span></div>';

    html += '<div class="card mw" style="margin-top:14px">' +
      '<div class="head"><h3>موبايل وواي فاي</h3><span class="cap">من ' + gb(a.gb) + ' جيجا</span></div>' +
      '<div class="bar"><i class="m" style="width:' + ((mobile / a.gb) * 100).toFixed(1) + '%"></i>' +
      '<i class="w" style="width:' + ((wifi / a.gb) * 100).toFixed(1) + '%"></i></div>' +
      '<div class="legend"><span class="item"><span class="dot blue"></span>موبايل <b>' + gb(mobile) + '</b> <span class="u">جيجا</span></span>' +
      '<span class="item"><span class="dot soft"></span>واي فاي <b>' + gb(wifi) + '</b> <span class="u">جيجا</span></span></div></div>';
    return html;
  }

  function screenSpeed() {
    var r = 124, len = Math.PI * r, pct = 24.6 / 60;
    var html = topInner('اختبار السرعة');
    html += '<div class="gauge">' +
      '<svg viewBox="0 0 288 168" fill="none">' +
      '<path d="M20 148a124 124 0 0 1 248 0" stroke="var(--seg)" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M20 148a124 124 0 0 1 248 0" stroke="var(--blue)" stroke-width="13" stroke-linecap="round" ' +
      'stroke-dasharray="' + (len * pct).toFixed(1) + ' ' + len.toFixed(1) + '"/>' +
      '</svg>' +
      '<div class="read"><div class="v">24.6</div><div class="u">ميجابت في الثانية</div>' +
      '<div class="when">آخر اختبار اليوم · 12:40</div></div></div>';
    html += '<div class="legend" style="justify-content:center;gap:26px;margin-top:14px">' +
      '<span class="item"><span class="dot amber"></span>رفع <b>5.1</b> <span class="u">ميجابت</span></span>' +
      '<span class="item">بنج <b>18</b> <span class="u">مللي</span></span></div>';
    html += '<button class="btn" data-act="speed-run">' + ic.bolt + 'ابدأ الاختبار</button>';
    html += '<div class="note">الرقم هنا محاكاة. القياس الحقيقي من المتصفح تقديري، وسيرفر الاختبار لسه سؤال مفتوح (7).</div>';
    html += '<div class="sec"><h2>آخر النتائج</h2><span class="count">السرعة ميجابت/ث · البنج مللي ثانية</span></div>';
    html += '<div class="table"><div class="tr th"><span class="date">التاريخ</span><span class="n">تنزيل</span><span class="n">رفع</span><span class="n">البنج</span></div>' +
      SPEED_ROWS.map(function (r2) {
        return '<div class="tr"><span class="date">' + r2.when + '</span>' +
          '<span class="n">' + r2.down.toFixed(1) + '</span>' +
          '<span class="n">' + r2.up.toFixed(1) + '</span>' +
          '<span class="n">' + r2.ping + '</span></div>';
      }).join('') + '</div>';
    return html;
  }

  function screenBlock() {
    var count = blockCount();
    var always = modeCount('always'), bg = modeCount('background');
    var html = topInner('الحظر');
    html += '<div class="hero small"><div class="label">تطبيقات عليها حظر</div>' +
      '<div class="row"><span class="num">' + count + '</span><span class="unit">من ' + APPS.length + '</span></div>' +
      '<div class="label" style="margin-top:2px">' +
        (count ? always + ' محظورة دائمًا · ' + bg + ' محظورة في الخلفية' : 'مفيش تطبيق عليه حظر') +
      '</div></div>';
    html += '<div class="sec tight"><h2>كل التطبيقات</h2><span class="count">' + APPS.length + ' تطبيقات</span></div>';
    html += APPS.map(function (a) {
      var mode = state.modes[a.id] || 'allowed';
      var st = statusText(mode);
      var on = mode !== 'allowed';
      return '<div class="app blockrow">' +
        '<span class="tile">' + appIcon(a.id) + '</span>' +
        '<div class="body">' +
          '<div class="line1"><span class="name">' + a.name + '</span>' +
          '<span class="val">' + gb(a.gb) + '<span class="u">جيجا</span></span></div>' +
          '<span class="status ' + st.cls + '" role="button" tabindex="0" data-act="status" data-id="' + a.id + '">' + st.text + ic.chevL + '</span>' +
        '</div>' +
        '<button class="switch" role="switch" aria-checked="' + on + '" data-act="toggle" data-id="' + a.id + '" aria-label="' + a.name + '"><i></i></button>' +
        '</div>';
    }).join('');
    html += '<div class="note" style="margin-top:6px;padding:8px 12px">المفاتيح بتتحفظ على الجهاز بس. النسخة دي مفيش فيها كود حظر حقيقي.</div>';
    return html;
  }

  function screenLimits() {
    var L = state.limits;
    var app = appOf(L.appId) || APPS[2];
    var used = app.gb;
    var limit = L.gb;
    var pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
    var html = topInner('الحدود');
    html += '<div class="seg"><button aria-pressed="true">تطبيق</button>' +
      '<button disabled aria-disabled="true" title="حد لكل تطبيق بس في النسخة دي">للشهر</button></div>';
    html += '<button class="picker" data-act="limit-app-open">' +
      '<span class="tile">' + appIcon(app.id) + '</span><span class="n">' + app.name + '</span>' +
      '<span class="ch">' + ic.chevL + '</span></button>';
    html += '<div class="hero small" style="padding-top:12px"><div class="label">حد ' + app.name + ' الشهري</div>' +
      '<div class="row"><span class="num">' + limit + '</span><span class="unit">جيجا</span></div></div>';
    html += '<div class="slider-wrap" style="margin-top:10px"><input type="range" min="0" max="30" step="1" value="' + limit + '" data-act="limit-slider" id="limitSlider">' +
      '<div class="marks"><span>0</span><span>15</span><span>30</span></div></div>';
    html += '<div class="label" style="margin:12px 18px 0;font-size:12.5px;font-weight:500;color:var(--muted)">تنبيه قبل ما الحد يخلص</div>';
    html += '<div class="seg small">' + [70, 80, 90].map(function (t) {
      return '<button data-act="threshold" data-v="' + t + '" aria-pressed="' + (L.threshold === t) + '">' + t + '%</button>';
    }).join('') + '</div>';
    html += '<div class="caption" style="margin:10px 18px 0">التنبيه إشعار بس، مش فترة سماح: القطع فوري لما الحد يتعدى.</div>';
    html += '<div class="card used" style="margin-top:14px">' +
      '<div class="head"><h3>المستخدم من الحد</h3><span class="pct">' + pct + '% مستخدم</span></div>' +
      '<div class="track"><i style="width:' + Math.min(100, pct) + '%"></i></div>' +
      '<div class="foot"><span class="now">' + gb(used) + ' من ' + gbShort(limit) + ' جيجا</span>' +
      '<span class="left">' + (limit > 0 ? 'متبقي ' + gb(Math.max(0, limit - used)) + ' جيجا' : 'مفيش حد متحدد') + '</span></div></div>';
    html += '<div class="sec tight"><h2>حدود تانية</h2><span class="count">تطبيقات</span></div>';
    html += '<div class="card">' + ['instagram', 'chrome'].map(function (id) {
      var a = appOf(id), lim = L.others[id] || 1;
      var p = lim > 0 ? Math.min(100, Math.round((a.gb / lim) * 100)) : 0;
      return '<div class="limrow">' +
        '<span class="tile">' + appIcon(id) + '</span>' +
        '<div class="body"><div class="line1"><span class="name">' + a.name + '</span>' +
        '<span class="val">' + gb(a.gb) + ' <span class="u">من ' + lim + ' جيجا</span></span></div>' +
        '<div class="track"><i style="width:' + p + '%"></i></div></div></div>';
    }).join('') + '</div>';
    html += '<button class="btn" style="margin-top:12px" data-act="save-limit">حفظ الحد</button>';
    if (savedFlash) html += '<div class="caption center" style="color:var(--blue-deep);font-weight:700">اتحفظ</div>';
    return html;
  }

  function screenPlans() {
    var plan = state.plan;
    var html = topInner('الباقات');
    html += '<div class="sec tight"><h2>الشركة</h2><span class="count">اختار شركتك</span></div>';
    var OP_ORDER = ['vodafone_eg', 'etisalat_eg', 'orange_eg', 'we_eg'];   // ترتيب التصميم
    var orderedOps = OP_ORDER.map(function (id) { return OPERATORS.filter(function (o) { return o.id === id; })[0]; }).filter(Boolean);
    html += '<div class="ops">' + orderedOps.map(function (o) {
      return '<button class="op" data-act="op" data-id="' + o.id + '" aria-pressed="' + (plan.operatorId === o.id) + '">' +
        '<span class="letter">' + (OP_LETTER[o.id] || o.name.charAt(0)) + '</span>' +
        '<span class="n">' + o.name + '</span>' +
        '<span class="check">' + ic.check + '</span></button>';
    }).join('') + '</div>';

    html += '<div class="sec"><h2>الباقات</h2><span class="count">' + PACKAGES.length + ' باقات</span></div>';
    html += PACKAGES.map(function (p) {
      var on = Math.round(plan.mb / MB_PER_GB) === p.gb;
      return '<button class="pkg" data-act="pkg" data-gb="' + p.gb + '" aria-pressed="' + on + '">' +
        '<span class="body"><span class="n">باقة ' + p.gb + ' جيجا</span><span class="d">' + p.desc + '</span></span>' +
        '<span class="radio">' + ic.check + '</span></button>';
    }).join('');

    html += '<div class="sec"><h2>الباقة المختارة</h2><span class="count">اكتب الميجا بتاعتك</span></div>';
    html += '<div class="field"><input id="mbInput" inputmode="numeric" value="' + intFmt(plan.mb) + '" data-act="mb"><span class="u">ميجا</span></div>';
    html += '<div class="caption">' + intFmt(plan.mb) + ' ميجا = ' + gb(plan.mb / MB_PER_GB) + ' جيجا · تقدر تغيّر الرقم</div>';
    html += '<button class="btn" data-act="confirm-plan">تأكيد الباقة</button>';
    if (state.confirmed) {
      html += '<div class="caption center" style="color:var(--blue-deep);font-weight:700">اتأكدت: ' +
        gb(plan.mb / MB_PER_GB) + ' جيجا، التجديد يوم ' + plan.renewalDay + '</div>';
    }
    return html;
  }

  function screenPerms() {
    var html = '';
    html += '<div class="perm-intro">' +
      '<span class="logo">' + ic.wifi.replace('currentColor', '#fff') + '</span>' +
      '<h1>قبل ما نبدأ</h1>' +
      '<p>سو ميجا بيطلب إذنين منك. إذن الاستخدام بيقفل قراءة الاستهلاك، وإذن الـVPN بيقفل الحظر. النسخة دي بتشتغل من غير إذن الـVPN كمان.</p></div>';
    html += '<div class="perm"><span class="tile">' + ic.bars + '</span><div class="body">' +
      '<div class="head"><h3>الوصول إلى الاستخدام</h3>' +
      '<span class="state ' + (state.perms.usage ? 'ok' : '') + '">' + (state.perms.usage ? 'مسموح ' + ic.check : 'غير مسموح') + '</span></div>' +
      '<p>بيخلّي سو ميجا يعرف كل تطبيق استهلك كام، من غير ما يشوف محتوى أي حاجة.</p></div></div>';
    html += '<div class="perm"><span class="tile">' + ic.lock + '</span><div class="body">' +
      '<div class="head"><h3>إذن الـ VPN</h3>' +
      '<span class="state ' + (state.perms.vpn ? 'ok' : '') + '">' + (state.perms.vpn ? 'مسموح ' + ic.check : 'غير مسموح') + '</span></div>' +
      '<p>بيخلّي سو ميجا يوقف بيانات التطبيقات اللي تحظرها. الإذن ده بيشتغل محليًا على جهازك، ومش شرط لقياس السرعة.</p></div></div>';
    html += '<button class="btn" data-act="allow-vpn">السماح بالـVPN</button>';
    html += '<div class="note">في المتصفح مفيش صلاحيات جهاز: الشاشة دي واجهة بس، والزر بيقلّد الحالة للعرض.</div>';
    return html;
  }

  function screenSettings() {
    var html = topInner('الإعدادات');
    html += '<div class="sec tight"><h2>الحساب</h2></div>';
    html += '<button class="pro" data-act="pro">' +
      '<span class="tile">' + ic.star + '</span>' +
      '<span style="flex:1"><h3>سو ميجا برو</h3><p>ميزات إضافية للحساب</p></span>' +
      '<span class="ch">' + ic.chevL + '</span></button>';

    html += '<div class="sec"><h2>التفضيلات</h2></div>';
    html += '<button class="srow"><span class="tile">' + ic.globe + '</span><span class="t">اللغة</span><span class="v">العربية</span><span class="ch">' + ic.chevL + '</span></button>';
    html += '<button class="srow"><span class="tile">' + ic.sun + '</span><span class="t">المظهر</span><span class="v">فاتح</span><span class="ch">' + ic.chevL + '</span></button>';

    html += '<div class="sec"><h2>الأذونات</h2></div>';
    html += '<button class="srow" data-act="nav" data-route="perms"><span class="tile">' + ic.lock + '</span><span class="t">أذونات التطبيق</span><span class="v">' +
      ((state.perms.usage ? 1 : 0) + (state.perms.vpn ? 1 : 0)) + ' من 2</span><span class="ch">' + ic.chevL + '</span></button>';

    html += '<div class="sec"><h2>التحديثات</h2></div>';
    html += '<button class="srow" data-act="open-update"><span class="tile">' + ic.update + '</span><span class="t">التحديث</span><span class="v">' +
      (update.state === 'update-available' ? 'متاح <span dir="ltr">' + LATEST_VERSION + '</span>' : (update.state === 'up-to-date' ? 'آخر نسخة' : 'مش معروف')) + '</span><span class="ch">' + ic.chevL + '</span></button>';

    html += '<div class="sec"><h2>عن التطبيق</h2></div>';
    html += '<button class="srow"><span class="tile">' + ic.info + '</span><span class="t">النسخة</span><span class="v" dir="ltr">' + APP_VERSION + '</span></button>';

    html += '<div class="foot"><span class="logo">' + ic.wifi.replace('currentColor', '#fff') + '</span>من تطوير شركة سولي تكنولوجي</div>';
    return html;
  }

  /* ---------- الشيت (اختيار وضع الحظر) ---------- */
  /* اختيار التطبيق اللي عليه الحد. كان زر بسهم من غير أي فعل، فبقى بيفتح الشيت ده. */
  function limitAppSheet() {
    var cur = state.limits.appId;
    var html = '<div class="sheet-backdrop" data-act="sheet-close"><div class="sheet">' +
      '<h3>اختار التطبيق</h3>' +
      '<p class="hint">الحد بيتطبق على تطبيق واحد في النسخة دي. الحد الحالي ' + state.limits.gb + ' جيجا.</p>' +
      APPS.map(function (a) {
        return '<button class="opt" data-act="limit-app" data-id="' + a.id + '" aria-pressed="' + (cur === a.id) + '">' +
          '<span class="tile" style="width:26px;height:26px;border-radius:9px;display:inline-grid;place-items:center;vertical-align:middle;margin-inline-end:8px">' + appIcon(a.id) + '</span>' +
          a.name + ' · ' + gb(a.gb) + ' جيجا</button>';
      }).join('') +
      '<button class="close" data-act="sheet-close">إلغاء</button>' +
      '</div></div>';
    return html;
  }

  function sheet(id) {
    if (id === '__limit-app') return limitAppSheet();
    var a = appOf(id);
    var mode = state.modes[id] || 'allowed';
    var opts = [['always', 'محظور دائمًا'], ['background', 'محظور في الخلفية'], ['allowed', 'مسموح أثناء الاستخدام']];
    var html = '<div class="sheet-backdrop" data-act="sheet-close"><div class="sheet">' +
      '<h3>' + a.name + '</h3>' +
      '<p class="hint">طريقة الاختيار بين التلات أوضاع لسه سؤال مفتوح في الدوك (سؤال 2)، فالشيت ده اقتراح للعرض بس.</p>' +
      opts.map(function (o) {
        return '<button class="opt" data-act="mode" data-id="' + id + '" data-v="' + o[0] + '" aria-pressed="' + (mode === o[0]) + '">' + o[1] + '</button>';
      }).join('') +
      '<button class="close" data-act="sheet-close">إلغاء</button>' +
      '</div></div>';
    return html;
  }

  /* ---------- الراوتر ---------- */
  function route() {
    var h = (location.hash || '#usage').replace('#', '');
    var parts = h.split('/');
    return { name: parts[0], param: parts[1] };
  }

  /* ---------- حالات التحميل والخطأ ----------
     الدوك §6 بيطلب حالتين لكل شاشة والتصميم ساكت عنهم. الشاشات هنا بتقرا من فيكستشر،
     فبنحاكي القراءة زي ما بتحصل في التطبيق: كل انتقال بيعدي على "بيحمّل" قصيرة، والخطأ
     بيتعرض لما القراءة تفشل. للمعاينة: ?state=loading أو ?state=error في الرابط. */
  var DEMO = (function () {
    var v = new URLSearchParams(location.search).get('state');
    return (v === 'loading' || v === 'error') ? v : null;
  })();
  var demoCleared = false;
  var view = { key: null, phase: 'ready', timer: 0 };

  function beginLoad(key) {
    clearTimeout(view.timer);
    var forced = DEMO && !demoCleared ? DEMO : null;
    if (forced) { view = { key: key, phase: forced, timer: 0 }; return; }
    view = { key: key, phase: 'loading', timer: 0 };
    view.timer = setTimeout(function () { view.phase = 'ready'; render(); }, 320);
  }

  function skeleton(r) {
    var inner = r.name === 'usage' || r.name === 'app' || r.name === 'block' || r.name === 'speed';
    var html = '<div class="skwrap" role="status" aria-live="polite">' +
      '<span class="sr-only">بيحمّل…</span>' +
      '<div class="sk sk-top"></div>' +
      (inner ? '<div class="sk sk-hero"></div><div class="sk sk-bar"></div>' : '') +
      [1, 2, 3, 4, 5, 6].map(function () { return '<div class="sk sk-row"></div>'; }).join('') +
      '</div>';
    return html;
  }

  function errorState() {
    return '<div class="err" role="alert">' +
      '<span class="ico">' + ic.info + '</span>' +
      '<h2>مش قادرين نحمّل البيانات</h2>' +
      '<p>القراءة فشلت. جرّب تاني، ولو المشكلة كملت اقفل التطبيق وافتحه.</p>' +
      '<button class="btn" data-act="retry">جرّب تاني</button>' +
      '</div>';
  }

  function screenFor(r) {
    if (r.name === 'usage') return screenUsage();
    if (r.name === 'app') return screenApp(r.param);
    if (r.name === 'speed') return screenSpeed();
    if (r.name === 'block') return screenBlock();
    if (r.name === 'limits') return screenLimits();
    if (r.name === 'plans') return screenPlans();
    if (r.name === 'perms') return screenPerms();
    if (r.name === 'settings') return screenSettings();
    return screenUsage();
  }

  /* التركيز بعد إعادة الرسم: innerHTML بتبلّي التركيز على BODY، فبنحتفظ بمكان العنصر
     اللي اتفاعل معاه من الكيبورد ونرجّعه بعد الرسم (أو زر الرجوع لو الشاشة اتغيّرت). */
  var pendingFocus = '';
  function focusKey(el) {
    if (!el || !el.dataset) return '';
    return [el.dataset.act || '', el.dataset.id || el.dataset.route || el.dataset.v || ''].join('|');
  }

  function render() {
    var r = route();
    var key = r.name + '/' + (r.param || '');
    if (view.key !== key) beginLoad(key);
    var screen = document.getElementById('screen');
    var nav = document.getElementById('nav');
    var html = view.phase === 'loading' ? skeleton(r) : (view.phase === 'error' ? errorState() : screenFor(r));
    if (state.sheet && view.phase === 'ready') html += sheet(state.sheet);
    screen.innerHTML = html;
    if (pendingFocus && view.phase === 'ready') {
      var again = Array.prototype.slice.call(screen.querySelectorAll('[data-act]')).filter(function (el) {
        return focusKey(el) === pendingFocus;
      })[0];
      if (again) again.focus();
      else {
        // العنصر نفسه مش موجود في الشاشة الجديدة (فتح تطبيق مثلاً)، فالمكان المنطقي هو زر الرجوع.
        var bk = screen.querySelector('.back');
        if (bk) bk.focus();
      }
      pendingFocus = '';
    }
    nav.innerHTML = navBar(r.name);
    screen.scrollTop = 0;
    var slider = document.getElementById('limitSlider');
    if (slider) paintSlider(slider);
  }

  function paintSlider(el) {
    var pct = (Number(el.value) / Number(el.max)) * 100;
    el.style.background = 'linear-gradient(to left, var(--blue) ' + pct + '%, var(--line) ' + pct + '%)';
  }

  function go(name, param) {
    location.hash = '#' + name + (param ? '/' + param : '');
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;

    if (act === 'nav') { go(el.dataset.route); return; }
    if (act === 'retry') { demoCleared = true; beginLoad(view.key); render(); return; }
    if (act === 'back') { if (history.length > 1) history.back(); else go('usage'); return; }
    if (act === 'range') { state.range = el.dataset.v; save(); render(); return; }
    if (act === 'open-app') { go('app', el.dataset.id); return; }

    if (act === 'toggle') {
      var id = el.dataset.id;
      var cur = state.modes[id] || 'allowed';
      state.modes[id] = cur === 'allowed' ? 'always' : 'allowed';
      save(); render(); return;
    }
    if (act === 'status') { state.sheet = el.dataset.id; render(); return; }
    if (act === 'sheet-close') {
      if (e.target.closest('.sheet') && !e.target.closest('[data-act="sheet-close"]')) return;
      state.sheet = null; render(); return;
    }
    if (act === 'mode') {
      state.modes[el.dataset.id] = el.dataset.v; state.sheet = null; save(); render(); return;
    }

    if (act === 'limit-slider') return;
    if (act === 'threshold') { state.limits.threshold = Number(el.dataset.v); save(); render(); return; }
    if (act === 'save-limit') { savedFlash = true; render(); setTimeout(function () { savedFlash = false; render(); }, 2500); return; }
    if (act === 'limit-app-open') { state.sheet = '__limit-app'; render(); return; }
    if (act === 'limit-app') { state.limits.appId = el.dataset.id; state.sheet = null; save(); render(); return; }

    if (act === 'op') { state.plan.operatorId = el.dataset.id; state.confirmed = false; save(); render(); return; }
    if (act === 'pkg') {
      state.plan.mb = Number(el.dataset.gb) * MB_PER_GB; state.confirmed = false; save(); render(); return;
    }
    if (act === 'confirm-plan') { state.confirmed = true; save(); render(); return; }

    if (act === 'allow-vpn') { state.perms.vpn = !state.perms.vpn; save(); render(); return; }
    if (act === 'pro') { state.proOpen = true; render(); return; }
    if (act === 'open-update') { state.updateOpen = true; showUpdateNote(); return; }
    if (act === 'dismiss-update') { state.updateDismissed = true; save(); render(); return; }
    if (act === 'speed-run') { showUpdateNote('العداد محاكاة. القياس الحقيقي محتاج سيرفر اختبار (سؤال 7).'); return; }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset && el.dataset.act === 'limit-slider') {
      state.limits.gb = Number(el.value);
      paintSlider(el);
      var used = (appOf(state.limits.appId) || APPS[2]).gb;
      var lim = state.limits.gb;
      var pct = lim > 0 ? Math.round((used / lim) * 100) : 0;   // صفر حد = صفر نسبة، مش Infinity
      var card = el.closest('.screen').querySelector('.used');
      if (card) {
        card.querySelector('.pct').textContent = pct + '% مستخدم';
        card.querySelector('.track i').style.width = Math.min(100, pct) + '%';
        card.querySelector('.foot .now').textContent = gb(used) + ' من ' + lim + ' جيجا';
        card.querySelector('.foot .left').textContent = lim > 0
          ? 'متبقي ' + gb(Math.max(0, lim - used)) + ' جيجا'
          : 'مفيش حد متحدد';
      }
      var heroNum = el.closest('.screen').querySelector('.hero .num');
      if (heroNum) heroNum.textContent = state.limits.gb;
      save();
      return;
    }
    if (el.dataset && el.dataset.act === 'mb') {
      var digits = el.value.replace(/[^\d]/g, '');
      state.plan.mb = digits ? parseInt(digits, 10) : 0;
      state.confirmed = false;
      save();
      var cap = el.closest('.screen').querySelector('.caption');
      if (cap) cap.textContent = intFmt(state.plan.mb) + ' ميجا = ' + gb(state.plan.mb / MB_PER_GB) + ' جيجا · تقدر تغيّر الرقم';
    }
  });

  document.addEventListener('blur', function (e) {
    if (e.target && e.target.id === 'mbInput') render();
  }, true);

  function showUpdateNote(text) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'note toast';
    d.style.position = 'absolute';
    d.style.insetInline = '0';
    d.style.bottom = '70px';
    d.style.margin = '0 18px';
    d.style.zIndex = 30;
    d.style.background = 'var(--card)';
    d.textContent = text || ('فيه نسخة أحدث ' + LATEST_VERSION + '. التنزيل جوه التطبيق خطوة أندرويد بس (VpnService مش داخلة فيها)، والويب بيعرض الإشعار بس.');
    document.getElementById('frame').appendChild(d);
    setTimeout(function () { d.remove(); }, 5200);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target.closest('[data-act]');
    if (!el || el.tagName === 'BUTTON' || el.tagName === 'INPUT') return;
    e.preventDefault();
    pendingFocus = focusKey(el);
    el.click();
  });

  window.addEventListener('hashchange', function () { state.sheet = null; savedFlash = false; render(); });

  /* ---------- جولة عرض للفيديو ---------- */
  function tour() {
    var steps = [
      ['usage', 3800], ['app/youtube', 3600], ['speed', 3200], ['block', 3800],
      ['limits', 3600], ['plans', 3600], ['perms', 3200], ['settings', 3600]
    ];
    var i = 0;
    function next() {
      if (i >= steps.length) { location.hash = '#usage'; return; }
      var s = steps[i++];
      location.hash = '#' + s[0];
      setTimeout(next, s[1]);
    }
    next();
  }

  render();
  if (location.search.indexOf('tour') !== -1) tour();
})();
