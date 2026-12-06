/* سو ميجا — نسخة ويب (تأكيد الشكل بس)
   المصدر: دليل الأسس + الشاشات الثمانية. البيانات كلها محاكاة ومعلمة كده في الشريط العلوي.
   مش بنقيس استهلاك حقيقي، ومش بنحظر حاجة، والعداد محاكاة.

   عن "المشترك": data/shared.js مولّد من أندرويد. الألوان منه، وشوية نصوص، وأرقام الفيكستشر
   بقت منه كمان: wifiFactor (0.12 واي فاي = 0.88 موبايل) وcycleDay (25) وdailyPattern
   (24 يوم، والرسم بطولها). أي رقم الفيكستشر بيقوله، الشاشة بتقراه منه ومش بتكتبه بإيديها. */
(function () {
  'use strict';

  var S = window.SO_MEGA || {};
  /* نصوص عربي وإنجليزي من values/ وvalues-en/ عن طريق المولّد. SH بيتغيّر مع اللغة،
     واللي التطبيق ملهوش ترجمة بيفضل عربي زي ما أندرويد بيرجع للـ default. */
  var STR_AR = S.strings || {};
  var STR_EN = S.stringsEn || {};
  var SH = STR_AR;
  var MONTHS_AR = S.months || [];
  var MONTHS_EN = S.monthsEn || [];
  var F = S.fixtures || {};
  var UE = window.UpdateEngine;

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
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m10 6 6 6-6 6"/></svg>',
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
  /* صفوف التطبيقات اللي الفيكستشر بيعرّفها: خمسة، وباقي التطبيقات رقم واحد (4.1)
     زي otherAppsGb في FakeUsage. الأربعة الزيادة تحت مش من الفيكستشر: الرسم بيرسمهم
     في شاشة الحظر (9 تطبيقات، "5 من 9") وفي كارت "حدود تانية"، فبيفضلوا للشاشتين دول. */
  var APP_IDS = { 'واتساب': 'whatsapp', 'تيك توك': 'tiktok', 'يوتيوب': 'youtube',
                  'كروم': 'chrome', 'جوجل بلاي': 'play' };
  /* أسماء التطبيقات بالإنجليزي: دي أسماء الحزم على جهاز إنجليزي (device labels)، مش نصوص
     واجهة، ومفيش لها مصدر في التطبيق لأن التطبيق بياخدها من الجهاز نفسه. الصفحة العربي
     بتفضل بأسماء الفيكستشر زي ما هي. */
  var APP_EN = { whatsapp: 'WhatsApp', tiktok: 'TikTok', youtube: 'YouTube', chrome: 'Chrome',
                 play: 'Google Play', instagram: 'Instagram', facebook: 'Facebook',
                 telegram: 'Telegram', maps: 'Google Maps' };
  var APPS_FIX = (F.apps || []).map(function (a) {
    var id = APP_IDS[a.label] || a.label;
    return { id: id, name: a.label, en: APP_EN[id] || a.label, gb: a.gb };
  });
  /* خمسة صفوف بس، صفوف الفيكستشر بتاعة التطبيق. كان فيه هنا أربعة صفوف زيادة
     (انستجرام 1.9، فيسبوك 1.2، تيليجرام 0.6، خرائط جوجل 0.4) مش موجودة في شجرة
     التطبيق بأي شكل، واتشالت. */
  var APPS = APPS_FIX;
  var OTHER_APPS_GB = (typeof F.otherAppsGb === 'number') ? F.otherAppsGb : 4.1;
  /* مفيش قراءة = مفيش أرقام. التطبيق بيقول «مفيش قراءة لسه» مش صفر، والويب بيقول نفس
     الكلام: «عدم وجود قراءة مش قراءة صفر»، وده تعليق التطبيق نفسه في HomeScreen.kt. */
  var HAS_READING = (typeof F.usedGb === 'number');
  /* السلسلة اليومية زي ما التطبيق بيرسمها بالحرف: أيام الدورة كلها (30)،
     النمط لأيام اللي فاتت، قيمة النهاردة لوحدها، وأصفار للأيام اللي جاية. */
  var DAILY = F.daily || [];
  var CHART_DAYS = DAILY.length || 30;
  var MONTH = DAILY.map(function (d) { return d.gb; });
  var TODAY = (typeof F.cycleDay === 'number') ? F.cycleDay : CHART_DAYS;
  var START_DAY = 1;
  /* اسم الشهر زي Format.monthName: التطبيق بيقراه من تاريخ الجهاز، والفيكستشر
     بتاعنا شهر ديسمبر. */
  /* شهر الفيكستشر: ديسمبر (Calendar.MONTH = 11). الاسم من month_names في strings.xml
     زي Format.monthName، مش مكتوب هنا. */
  var MONTH_INDEX = 11;
  /* الإجمالي من الفيكستشر نفسه (usedGb)، مش مجموع الأعمدة: التطبيق بيقول 47.2
     وأعمدة الفيكستشر مجموعها 35.6، وده حال التطبيق نفسه. */
  var MONTH_TOTAL = (typeof F.usedGb === 'number') ? F.usedGb
    : round1(MONTH.reduce(function (a, b) { return a + b; }, 0));
  /* التطبيق بيقسم موبايل/واي فاي من عدادات الجهاز الحقيقية، ومفيش نسبة في الفيكستشر.
     الرسم هو اللي بيرسم 6.9 / 1.5 (82/18)، فالنسبة دي من الرسم ومكتوبة هنا صريحة. */
  var MOBILE = 0.82, WIFI = 0.18;

  /* الرئيسية بترسم نفس سلسلة التطبيق، مش سلسلة مستخرجة من الرسم. */
  var HOME_DAILY = MONTH;

  /* يوتيوب: مجموعه 8.4 وأعلى يوم 12 ديسمبر = 1.2 */
  /* يوتيوب: نفس توزيع أيام الشهر (مش أرقام مخترعة)، مجموعها 8.4، وأعلى يوم 12 ديسمبر = 1.2
     زي كارت "أعلى يوم". اليوم 12 هو القمة، والباقي بيتوزّع بنسبة أيام الشهر. */
  var YT = (function () {
    var v = MONTH.map(function (x) { return x; });
    var peak = 12 - START_DAY;  // 12 ديسمبر في مكانه من السلسلة
    var maxIdx = v.indexOf(Math.max.apply(null, v));
    v[peak] = v[maxIdx];        // القمة تتنقل على 12 ديسمبر
    v[maxIdx] = MONTH[peak];
    var sum = v.reduce(function (a2, b) { return a2 + b; }, 0);
    var k = 8.4 / sum;
    var out = v.map(function (x) { return round1(x * k); });
    out[peak] = 1.2;            // القمة 1.2 بالظبط، زي كارت «أعلى يوم»
    var drift = round1(8.4 - out.reduce(function (a2, b) { return a2 + b; }, 0));
    if (drift) {
      /* الفرق بيتحط على أكبر عمود غير القمة، عشان القمة تفضل 1.2. */
      var big = -1;
      out.forEach(function (x, i) { if (i !== peak && (big < 0 || x > out[big])) big = i; });
      out[big] = round1(out[big] + drift);
    }
    return out;
  })();

  /* الأربع شركات بتيجي من PlanSettings.kt عن طريق المولّد؛ مفيش نسخة مكتوبة بإيد هنا. */
  /* الأربع شركات بتيجي من PlanSettings.kt عن طريق المولّد، واسمها من operator_* باللغة
     اللي الصفحة فيها (PlanSettings.labelOf)، مش من اسم عربي متجمّد. */
  var OP_SRC = F.operators || [];
  var OPERATORS = OP_SRC;
  /* الحرف الأول من اسم الشركة زي ما الكتالوج بيكتبه: WE بتاخد W، مش و. */
  function opLetter(name) { return String(name || '').charAt(0); }
  /* نفس ترتيب التطبيق: operatorChoices بيمشي على الكتالوج، والكتالوج فودافون، أورنج،
     اتصالات، وي. الترتيب الثابت القديم كان بيحط اتصالات تانية. */
  var OP_ORDER = ['vodafone_eg', 'orange_eg', 'etisalat_eg', 'we_eg'];

  /* ---------- الحالة ---------- */
  var KEY = 'somega.web.v4';
  /* اللي بيتحفظ على الجهاز زي التطبيق (الباقة، مفاتيح الحظر، الحدود، الأذونات).
     المدى وفلتر الشبكة واليوم المخصص والشيت مش بيتحفظوا: التطبيق بيفتح على
     الكل والشهر كل مرة، ولو الويب فتح على 38.7 الرقم مش رقم التطبيق. */
  var SESSION_ONLY = ['range', 'customDay', 'customMonth', 'customYear', 'cal', 'net', 'sheet', 'customOpen'];
  var DEFAULTS = {
    /* مفيش شركة مختارة على جهاز جديد: التطبيق بياخدها من الشريحة (SimOperator)،
       والويب مش عنده شريحة، فمكانش ينفع يبدأ بفودافون مختارة. */
    /* مفيش باقة متسجلة على جهاز جديد: PlanSettings.amountValue = null، فمفيش
       «من 60 جيجا» على الرئيسية. */
    plan: { operatorId: null, mb: null, renewalDay: 12, pkgId: null, customName: null },
    range: 'month',
    customDay: null,
    customMonth: null,
    customYear: null,
    cal: null,
    net: 'all',
    /* زي BlockSettings() في التطبيق: مفيش مفتاح متسجل، فالشاشة بتفتح على صفر. */
    modes: {},
    /* الحدود بالميجا زي LimitSettings: السلايدر بيتحرك بجيجا كاملة، والخانة المكتوبة
       بأي ميجا. لو خزّنا جيجا، الرقم اللي بيكتبه بإيده مش بيرجع زي ما كتبه. */
    /* زي LimitSettings(): مفيش تطبيق مختار على جهاز جديد (selectedKey = null)، والقيمة
       12000 ميجا و80% هما DEFAULT_LIMIT_MB وDEFAULT_ALERT بتوع التطبيق، وحد الشهر
       بيبدأ صفر. اللي اتشال هو يوتيوب المختارة مسبقًا وحد الشهر 60 جيجا. */
    limits: { scope: 'app', appId: null, appMb: 12000, monthMb: 0, threshold: 80,
              othersMb: {} },
    /* الويب مش بيقدر ياخد إذن الاستخدام أصلاً، فالحالة الحقيقية هي حالة التطبيق قبل
       الإذن: غير مسموح. لازم دي تطابق الرئيسية اللي بتقول مفيش قراءة لسه. */
    perms: { usage: false, vpn: false },
    confirmed: false,
    updateDismissed: false,
    /* اللغة زي LanguageStore: عربي افتراضي، وإنجليزي اختيار. مفيش "اتبع النظام". */
    lang: 'ar'
  };
  var state = load();
  var LANG = state.lang === 'en' ? 'en' : 'ar';
  var savedFlash = false;
  function isEn() { return LANG === 'en'; }
  /* نص الويب اللي ملهوش أصل في التطبيق (شريط المحاكاة، شاشة الخطأ، ملاحظة الصلاحيات)
     بيتكتب بالاتنين هنا، ومحدش بيترجم نص التطبيق. */
  function t(ar, en) { return isEn() ? en : ar; }
  function months() { return (isEn() && MONTHS_EN.length) ? MONTHS_EN : MONTHS_AR; }
  function monthName() { return months()[MONTH_INDEX] || ''; }
  /* اسم شهر بأي رقم، زي Format.monthName(context, month). */
  function monthNameAt(i) { return months()[i] || ''; }
  /* LanguageStore.labelOf في التطبيق: الاسمين مكتوبين في الكوتلن، مش في strings. */
  function langLabel() { return isEn() ? 'English' : 'العربية'; }
  /* أدوات المعاينة (?tour و?state= و?dev) مش بتظهر في الشاشة العادية. */
  var DEV = /[?&]dev(=|&|$)/.test(location.search);
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULTS));
      var s = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(DEFAULTS)), s);
    } catch (e) { return JSON.parse(JSON.stringify(DEFAULTS)); }
  }
  function save() {
    try {
      var out = {};
      Object.keys(state).forEach(function (k) { if (SESSION_ONLY.indexOf(k) < 0) out[k] = state[k]; });
      localStorage.setItem(KEY, JSON.stringify(out));
    } catch (e) {}
  }

  /* ---------- نسخة التطبيق والتحديث ---------- */
  /* نسخة التطبيق من build.gradle عن طريق المولّد: اسم ورقم، زي versionLabel(context). */
  var APP_VERSION = F.version ? (F.version.name + ' (' + F.version.code + ')') : '';
  var LATEST_VERSION = '1.1.0 (13)';       // محاكاة: السيرفر بيقول فيه أحدث
  /* إشعار التحديث محاكاة ويب (التنزيل خطوة أندرويد بس)، فمش بيظهر في الشاشة
     العادية: ?dev هو اللي بيفتحه. */
  var update = (DEV && UE) ? UE.decide(APP_VERSION, LATEST_VERSION) : { state: 'up-to-date' };
  // لو النسخة الجاية مش مقروءة، الحالة "مش معروف" مش "آخر نسخة": مش من حقنا نطمّن المستخدم.
  var updateLabel = update.state === 'update-available'
    ? 'متاح ' + LATEST_VERSION
    : (update.state === 'up-to-date' ? 'آخر نسخة' : 'مش معروف');

  /* ---------- أدوات ---------- */
  function round1(n) { return Math.round(n * 10) / 10; }
  function gb(n) { return round1(n).toFixed(1); }
  function intFmt(n) { return n.toLocaleString('en-US'); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function gbShort(n) { var v = round1(n); return Number.isInteger(v) ? String(v) : v.toFixed(1); }
  function appOf(id) { return APPS.filter(function (a) { return a.id === id; })[0]; }
  /* اسم التطبيق باللغة اللي الصفحة فيها: الإنجليزي بياخده من APP_EN، والعربي زي الفيكستشر. */
  function appName(a) { return (isEn() && a && a.en) ? a.en : (a ? a.name : ''); }
  function planGb() { return state.plan.mb ? round1(state.plan.mb / 1000) : 0; }   // 1000 ميجا = جيجا، زي مثال التصميم
  /* قيمة يوم من الشهر بالسلسلة. الأيام اللي بره اللي اترسم مالهاش قيمة. */
  function dayValue(day) {
    /* الفيكستشر شهر واحد بس: يوم من شهر تاني مالوش قيمة، زي يوم مالوش استخدام في التطبيق. */
    if (typeof state.customMonth === 'number' && state.customMonth !== MONTH_INDEX) return 0;
    var i = day - START_DAY;
    return (i >= 0 && i < MONTH.length) ? MONTH[i] : 0;
  }
  function rangeDays() {
    /* مفيش سلسلة بالساعة في البيانات، فآخر ساعة = آخر يوم مسجّل ÷ 24. */
    if (state.range === 'hour') return [round1(MONTH[MONTH.length - 1] / 24)];
    if (state.range === 'yesterday') return [dayValue(TODAY - 1)];
    if (state.range === 'week') return MONTH.slice(-7);
    if (state.range === 'custom' && state.customDay) return [dayValue(state.customDay)];
    return MONTH;
  }
  function rangeTotal() {
    /* الشهر: الإجمالي اللي الفيكستشر بيقوله (usedGb)، مش مجموع الأعمدة. التطبيق
       بيعرض totalsBetween للشهر، والفييكستشر بيرجّع 47.2 مهما كان مجموع الأعمدة. */
    if (state.range === 'month' || !state.range) return MONTH_TOTAL;
    return round1(rangeDays().reduce(function (a, b) { return a + b; }, 0));
  }
  /* موبايل/واي فاي: التطبيق بيقراهم من عدادات الجهاز، ومفيش نسبة في الفيكستشر.
     0.18 من الرسم (6.9 / 1.5 على يوتيوب). */
  function netShare() {
    if (state.net === 'wifi') return WIFI;
    if (state.net === 'mobile') return MOBILE;
    return 1;
  }
  function scale() { return rangeTotal() / MONTH_TOTAL; }
  function blockCount() {
    return APPS.filter(function (a) { return state.modes[a.id] && state.modes[a.id] !== 'allowed'; }).length;
  }
  function modeCount(mode) {
    return APPS.filter(function (a) { return state.modes[a.id] === mode; }).length;
  }
  /* أشكال التطبيق الأربعة لسطر التقسيم تحت العدّاد، لكل وضع على حدة.
     الأربعة من عند التطبيق بعد ما وصل إن الشكل الواحد كان بيوصل: "1 محظورة دائمًا". */
  function blockSplitLabel(n, kind) {
    /* الأشكال الأربعة من countedNoun في التطبيق: واحد، اتنين، 3-10، 11 وطالع.
       المفاتيح نفسها اللي BlockScreen بيمرّرها، ومفيش كلمة محظورة مكتوبة هنا. */
    var always = kind === 'always';
    if (n === 1) return SH[always ? 'block_split_always_one' : 'block_split_background_one'] || '';
    if (n === 2) return SH[always ? 'block_split_always_two' : 'block_split_background_two'] || '';
    var tpl = SH[always ? (n <= 10 ? 'block_split_always' : 'block_split_always_many')
                      : (n <= 10 ? 'block_split_background' : 'block_split_background_many')] || '';
    return tpl.replace('%1$s', n);
  }

  function statusText(mode) {
    if (mode === 'always') return { text: SH.block_mode_always || '', cls: 'always' };
    if (mode === 'background') return { text: SH.block_mode_background || '', cls: 'background' };
    return { text: SH.block_mode_allowed || '', cls: 'allowed' };
  }

  /* ---------- الوضع الليلي ---------- */
  /* نفس اللي التطبيق بيعمله: isSystemInDarkTheme(). الملف بيتبع prefers-color-scheme،
     والصف في الإعدادات بيقول الوضع الحالي بكلمة التطبيق نفسها. */
  var DARKQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function themeValue() {
    return (DARKQ && DARKQ.matches) ? (SH.settings_theme_dark || '') : (SH.settings_theme_light || '');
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
      var badge = it.r === 'settings' && update.state === 'update-available';
      return '<button data-act="nav" data-route="' + it.r + '"' + (active ? ' aria-current="page"' : '') + '>' +
        '<span class="house">' + it.i + '</span><span>' + it.t + '</span>' + (badge ? '<span class="badge"></span>' : '') + '</button>';
    }).join('');
  }

  function topInner(title, chip) {
    // زر الرجوع الأول في DOM، فبيقع على الحافة الأمامية (اليمين في RTL) زي التصميم.
    return '<div class="topbar inner">' +
      '<button class="back" data-act="back" aria-label="رجوع">' + ic.back + '</button>' +
      '<span class="title">' + title + '</span>' +
      (chip || '') +
      '</div>';
  }

  /* زي DailyBars في التطبيق: العمود بصفر بيترسم قصير وباهت، والنهاردة برتقالي. */
  function bars(values, totalDays, todayIdx) {
    var days = totalDays || values.length;
    var max = Math.max.apply(null, values.concat([0.001]));
    var out = '';
    for (var d = 1; d <= days; d++) {
      var v = d <= values.length ? values[d - 1] : 0;
      var h = v > 0 ? Math.max(4, Math.round((v / max) * 100)) : 4;
      var cls = (START_DAY + d - 1) === todayIdx ? 'today' : (v > 0 ? '' : 'future');
      out += '<i class="' + cls + '" style="height:' + h + '%"></i>';
    }
    return out;
  }
  /* زي DailyAxis: كل يوم سابع، تحت عموده بالظبط. */
  function axis(totalDays) {
    var days = totalDays || CHART_DAYS;
    var marks = [];
    for (var d = 1; d <= days; d += 7) marks.push(d);
    return marks.map(function (d) {
      /* inset-inline-start بدل right: في العربي بيقع يمين زي ما كان، وفي الإنجليزي بيتقلب. */
      return '<span style="inset-inline-start:' + (((d - 0.5) / days) * 100).toFixed(2) + '%">' + d + '</span>';
    }).join('');
  }

  function appRow(a, maxGb, scaleK) {
    var value = round1(a.gb * scaleK);
    var w = Math.min(100, (a.gb / maxGb) * 100);
    return '<div class="app" role="button" tabindex="0" data-act="open-app" data-id="' + a.id + '">' +
      '<span class="tile">' + appIcon(a.id) + '</span>' +
      '<div class="body">' +
        '<div class="line1"><span class="name">' + appName(a) + '</span>' +
        '<span class="val">' + gb(value) + '<span class="u">' + unitAr('GB') + '</span></span></div>' +
        '<div class="track"><i style="width:' + w.toFixed(1) + '%"></i></div>' +
      '</div></div>';
  }

  /* ---------- الشاشات ---------- */
  /* الرئيسية زي HomeScreen.kt بالحرف: شريط عنوان، فلتر شبكة ثلاثي، شرائح مدى،
     الرقم، متر الباقة، كارت التنزيل/الرفع، الرسم اليومي، وبعدين التطبيقات. */
  var RANGES = [['hour', 'range_last_hour', 'آخر ساعة'], ['day', 'range_today', 'اليوم'],
                ['yesterday', 'range_yesterday', 'أمس'], ['week', 'range_last_week', 'آخر أسبوع'],
                ['month', 'range_month_full', 'الشهر كامل'], ['custom', 'range_custom_day', null]];

  function chipLabel(id) {
    /* الشريحة السادسة زي RangeChips: «يوم مخصص» قبل ما تختار يوم، وبعده اليوم والشهر
       (range_custom_day). الشهر هو اللي اتختار من تقويم التطبيق. */
    if (id === 'custom') {
      var cm = typeof state.customMonth === 'number' ? state.customMonth : MONTH_INDEX;
      return state.customDay
        ? (SH.range_custom_day || '%1$s %2$s').replace('%1$s', state.customDay).replace('%2$s', monthNameAt(cm))
        : (SH.range_custom || 'يوم مخصص');
    }
    var r = RANGES.filter(function (x) { return x[0] === id; })[0];
    return (r && (SH[r[1]] || r[2])) || id;
  }
  /* نفس بانر التطبيق (UsageAccessBanner) في حالته الحقيقية من غير إذن. من غير زرار:
     الزرار في التطبيق بيفتح إعدادات أندرويد، ومفيش حاجة يفتحها المتصفح. */
  function usageBanner() {
    /* نفس شكل UsageAccessBanner: العنوان، و«مطلوب» على الطرف، والنص، والزرار.
       الزرار مش بيعمل حاجة في المتصفح، ومكتوب في مكانه إنه للشكل بس. */
    return '<div class="card" style="margin:12px 18px 0;padding:14px">' +
      '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">' +
      '<div style="font-size:13.5px;font-weight:700;color:var(--navy)">' + (SH.usage_access_title || '') + '</div>' +
      '<div style="font-size:11.5px;font-weight:700;color:var(--amber-deep,#B26A00)">' +
      (SH.usage_access_needed || '') + '</div></div>' +
      '<div class="caption" style="margin:6px 0 10px">' + (SH.usage_access_body || '') + '</div>' +
      '<button class="btn" data-act="usage-access">' + (SH.usage_access_action || '') + '</button>' +
      '</div>';
  }

  function screenUsage() {
    var base = rangeTotal();
    var rawTotal = base * netShare();
    var total = round1(rawTotal);
    var k = MONTH_TOTAL ? total / MONTH_TOTAL : 0;
    var dlShare = (typeof F.downloadGb === 'number' && F.usedGb)
      ? round1(F.downloadGb / F.usedGb * 10000) / 10000 : 0.8602;
    var dl = round1(total * dlShare);
    var ul = round1(total - dl);
    var plan = planGb();
    var pct = plan > 0 ? Math.min(100, Math.round((total / plan) * 100)) : 0;
    /* زي التطبيق: نفس السلسلة، مفيش صياغة ويب لما النسبة تطلع صفر. */
    var pctText = (SH.home_used_percent || '%1$s%% مستخدم').replace('%1$s', pct).replace('%%', '%');
    var left = round1(Math.max(0, plan - total));
    var rest = round1(OTHER_APPS_GB * k);
    var maxGb = APPS_FIX.length ? APPS_FIX[0].gb : 0;
    var html = topInner(SH.nav_home || 'الرئيسية');

    /* Segmented: الكل / موبايل / واي فاي، زي التطبيق. */
    html += '<div class="seg net filter">' +
      [['all', SH.net_all || 'الكل'], ['mobile', SH.net_mobile || 'موبايل'],
       ['wifi', SH.net_wifi || 'واي فاي']].map(function (o) {
        return '<button data-act="net" data-v="' + o[0] + '" aria-pressed="' + (state.net === o[0]) + '">' + o[1] + '</button>';
      }).join('') + '</div>';

    /* شرائح المدى الستة، وآخر واحدة يوم مخصص. */
    html += '<div class="chips">' + RANGES.map(function (r) {
      return '<button data-act="range" data-v="' + r[0] + '" aria-pressed="' + (state.range === r[0]) + '">' + chipLabel(r[0]) + '</button>';
    }).join('') + '</div>';

    if (!HAS_READING) {
      /* من غير قراءة: العنوان زي ما هو، والمكان اللي كان فيه الرقم بيقول مفيش قراءة. */
      html += '<div class="hero home"><div class="label">' + chipLabel(state.range) + '</div>' +
        '<div class="row"><span class="num words">' + (SH.usage_no_reading || 'مفيش قراءة لسه') +
        '</span></div></div>';
      html += usageBanner();
    } else {
    html += '<div class="hero home"><div class="label">' + chipLabel(state.range) + '</div>' +
      '<div class="row"><span class="num' + (gb(total).length > 4 ? ' words' : '') + '">' + gb(total) + '</span>' +
      '<span class="unit">' + unitAr('GB') + '</span>' +
      (plan > 0 ? '<span class="plan">' + (SH.home_of_plan_unit || 'من %1$s %2$s')
        .replace('%1$s', gbShort(plan)).replace('%2$s', unitAr('GB')) + '</span>' : '') + '</div></div>';
    }

    if (state.range === 'hour') {
      html += '<div class="caption" style="margin:6px 18px 0">' + (SH.home_last_hour_source || '') + '</div>';
    }

    /* متر الباقة: برتقالي 8px، وتحته النسبة والمتبقي بنفس ستايل النص. من غير قراءة
       أو من غير باقة، مفيش متر أصلاً. */
    if (HAS_READING && plan > 0) {
    html += '<div class="meter" role="img" aria-label="' +
      t('مستخدم ' + pct + ' في المية من الباقة', pct + '% of the plan used') + '"><i style="width:' +
      (rawTotal > 0 ? Math.max(pct, 1.2) : 0).toFixed(1) + '%"></i></div>';
    html += '<div class="meterline"><span class="pct">' + pctText + '</span><span>' +
      /* التطبيق بيرسم السطر ده بـ limits_remaining بالرقم والوحدة، مش بمفتاح تاني. */
      (SH.limits_remaining || 'متبقي %1$s %2$s').replace('%1$s', gb(left)).replace('%2$s', unitAr('GB')) +
      '</span></div>';
    }

    if (HAS_READING) {
    html += '<div class="card splitcard">' +
      /* صفر استهلاك = شريط فاضي. التطبيق بيرسمه عنبري بالكامل عند 0.0، وده باج بيصلحه. */
      '<div class="splitbar"><i class="dl" style="width:' + (total > 0 ? (dlShare * 100).toFixed(1) : 0) + '%"></i></div>' +
      '<div class="legendrow">' +
      '<span class="item"><span class="dot blue"></span><span class="lab">' + (SH.split_download || 'تنزيل') + '</span><span class="val">' + gb(dl) + ' ' + unitAr('GB') + '</span></span>' +
      '<span class="item"><span class="dot amber"></span><span class="lab">' + (SH.split_upload || 'رفع') + '</span><span class="val">' + gb(ul) + ' ' + unitAr('GB') + '</span></span>' +
      '</div></div>';
    }

    if (HAS_READING) {
    html += '<div class="card hchart"><div class="head"><h3>' + (SH.chart_daily_title || 'الاستهلاك اليومي') + '</h3>' + '</div>' +
      '<div class="bars home">' + bars(HOME_DAILY, CHART_DAYS, TODAY) + '</div>' +
      '<div class="axis home">' + axis(CHART_DAYS) + '</div></div>';
    }

    html += '<div class="sec tight home"><h2>' + (SH.all_apps_title || 'كل التطبيقات') + '</h2>' +
      '<span class="count">' + appsLabel(APPS.length) + '</span>' +
      (APPS.length > 5 ? '<button class="showall" data-act="all-apps">' + (SH.apps_show_all || 'اعرض الكل') + '</button>' : '') +
      '</div>';
    html += '<div class="homelist">' + APPS_FIX.map(function (a2) { return appRow(a2, maxGb, k); }).join('') + '</div>';
    /* صف «والباقي» بيعدّ التطبيقات اللي مش في الخمسة المعروضين. مفيش صفوف زيادة
       دلوقتي، فالعدّاد صفر والصف مش بيترسم. */
    var extraCount = Math.max(0, APPS.length - APPS_FIX.length);
    if (rest > 0 && extraCount > 0) {
      /* الترتيب زي التطبيق: والباقي، وبعده الحجم، وبعده العدد. */
      html += '<div class="restrow" data-act="all-apps"><span class="lab">' + (SH.apps_rest || 'والباقي') + '</span>' +
        '<span class="val">' + gb(rest) + ' ' + unitAr('GB') + '</span>' +
        '<span class="cnt">' + appsLabel(extraCount) + '</span></div>';
    }
    return html;
  }

  function top5Count() { return APPS_FIX.length; }
  /* عدّاد عربي صح: 1 و2 و3-10 و11+ ليهم صيغ مختلفة، مش «رقم + كلمة». */
  function countLabel(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    /* اللي جاي من strings.xml فيه %1$s، والكلمة اللي بإيدنا لأ. */
    var tpl = (n >= 3 && n <= 10) ? few : many;
    return tpl.indexOf('%1$s') >= 0 ? tpl.replace('%1$s', n) : n + ' ' + tpl;
  }
  function pkgLabel(n) {
    if (!n) return SH.plans_family_count_none || '';
    return countLabel(n, SH.plans_family_count_one || '', SH.plans_family_count_two || '',
      SH.plans_family_count || '%1$s باقات', SH.plans_family_count_many || '%1$s باقة');
  }
  function appsLabel(n) {
    if (!n) return SH.count_none || 'مفيش';
    return countLabel(n, SH.count_one_app || 'تطبيق واحد', SH.count_two_apps || 'تطبيقين',
      SH.count_apps || '%1$s تطبيقات', SH.count_apps_many || '%1$s تطبيق');
  }

  /* UsageScreen.kt: عنوان «الاستخدام»، وتحته اسم المدى، وبعده كل التطبيقات بعددها،
     بنفس صف التطبيق بتاع الرئيسية (UsageAppRow). الرئيسية كانت بتعرض خمسة وسطر
     «اعرض الكل» من غير شاشة وراه؛ دي الشاشة اللي التطبيق بيفتحها. */
  function screenUsageApps() {
    var k = MONTH_TOTAL ? (rangeTotal() * netShare()) / MONTH_TOTAL : 0;
    var maxGb = APPS.length ? APPS[0].gb : 1;
    var html = topInner(SH.usage_title || 'الاستخدام');
    html += '<div class="caption" style="margin:2px 18px 6px">' + chipLabel(state.range) + '</div>';
    html += '<div class="sec tight"><h2>' + (SH.all_apps_title || '') + '</h2>' +
      '<span class="count">' + appsLabel(APPS.length) + '</span></div>';
    html += '<div class="homelist">' + APPS.map(function (a) {
      return appRow(a, maxGb, k);
    }).join('') + '</div>';
    return html;
  }

  function screenApp(id) {
    var a = appOf(id);
    /* مفيش تطبيقات مسجّلة = مفيش شاشة تطبيق، ومش بنخترع واحدة. */
    if (!a) {
      return topInner(SH.app_detail_title || 'تطبيق واحد') +
        '<div class="caption" style="margin:18px 18px 0">' + (SH.limits_no_apps || '') + '</div>';
    }
    var values = a.id === 'youtube' ? YT : MONTH.map(function (v) { return round1(v * (a.gb / MONTH_TOTAL)); });
    var topVal = Math.max.apply(null, values.concat([0]));
    var topDay = values.indexOf(topVal) + START_DAY;
    var hasData = values.some(function (v) { return v > 0; });
    var mobile = round1(a.gb * MOBILE), wifi = round1(a.gb - mobile);
    var html = topInner(SH.app_detail_title || 'تطبيق واحد');
    html += '<div class="app" style="padding:14px 18px 0">' +
      '<span class="tile" style="width:34px;height:34px;border-radius:11px">' + appIcon(a.id) + '</span>' +
      '<span style="font-size:16px;font-weight:800">' + appName(a) + '</span></div>';
    html += '<div class="hero small"><div class="label">' +
      (SH.app_detail_subtitle || 'استهلاك %1$s في %2$s').replace('%1$s', appName(a)).replace('%2$s', monthName()) + '</div>' +
      '<div class="row"><span class="num">' + gb(a.gb) + '</span><span class="unit">' + unitAr('GB') + '</span>' +
      '<span class="plan">' + (SH.app_detail_of_total || 'من %1$s %2$s')
        .replace('%1$s', gb(MONTH_TOTAL)).replace('%2$s', unitAr('GB')) + '</span></div></div>';

    html += '<div class="card pad" style="margin-top:18px"><div class="chart-head"><h3>' +
      (SH.chart_daily_title || 'الاستهلاك اليومي') + '</h3>' +
      '<span class="key"><span class="dot amber"></span>' + (SH.chart_today || 'اليوم') + '</span></div>' +
      (hasData
        ? '<div class="bars tall">' + bars(values, CHART_DAYS, TODAY) + '</div><div class="axis">' + axis(CHART_DAYS) + '</div>'
        : '<div class="adempty">' + (SH.app_detail_empty || 'مفيش بيانات للفترة دي') + '</div>') + '</div>';

    html += '<div class="card topday" style="margin-top:14px">' +
      '<span class="tile">' + ic.bars + '</span>' +
      '<span class="txt">' + (SH.app_detail_top_day || 'أعلى يوم') + '</span>' +
      '<span class="meta">' + (hasData
        ? (SH.app_detail_top_day_value || '%1$s · %2$s جيجا').replace('%1$s', topDay + ' ' + monthName())
            .replace('%2$s', gb(topVal))
        : (SH.app_detail_no_day || 'لسه مفيش يوم')) + '</span></div>';

    html += '<div class="card mw" style="margin-top:14px">' +
      '<div class="head"><h3>' + (SH.app_detail_split_title || 'موبايل وواي فاي') + '</h3>' +
      '<span class="cap">' + (SH.app_detail_of_total || 'من %1$s %2$s')
        .replace('%1$s', gb(a.gb)).replace('%2$s', unitAr('GB')) + '</span></div>' +
      /* صفر = مسار فاضي، زي SplitBar(hasData = false) في 92f7f3a. */
      '<div class="bar">' + (a.gb > 0
        ? '<i class="m" style="width:' + ((mobile / a.gb) * 100).toFixed(1) + '%"></i>' +
          '<i class="w" style="width:' + ((wifi / a.gb) * 100).toFixed(1) + '%"></i>'
        : '') + '</div>' +
      '<div class="legend"><span class="item"><span class="dot blue"></span>' + (SH.net_mobile || 'موبايل') +
      ' <b>' + gb(mobile) + '</b> <span class="u">' + unitAr('GB') + '</span></span>' +
      '<span class="item"><span class="dot soft"></span>' + (SH.net_wifi || 'واي فاي') +
      ' <b>' + gb(wifi) + '</b> <span class="u">' + unitAr('GB') + '</span></span></div></div>';
    return html;
  }

  /* ---------- اختبار السرعة ----------
     SpeedTestScreen.kt: القوس، الخانة اللي جواه، الوحدة، الرفع والبنج، الزر، كارت الفشل،
     سطر البيانات وسطر السيرفر، عنوان النتائج، الجدول، والفوتر.
     والقياس حقيقي زي التطبيق، مش محاكاة: نفس نقطة Cloudflare ونفس الحدود، كلها من
     core/SpeedTest.kt عن طريق المولّد. والفشل بيقول سببه من الجمل الأربعة بتاعة التطبيق. */
  /* ---------- اختبار السرعة ----------
     SpeedTestScreen.kt من 26f7cba (contract v33): القوس، الخانة اللي جواه، الوحدة، الرفع
     والبنج، الزر، كارت البيانات قبل أي بايت، سطر الفشل، سطر السقف، عنوان النتائج، الجدول،
     والفوتر. والقياس حقيقي زي التطبيق: نفس نقطة Cloudflare، ونفس السقفين، ونفس قاعدة
     التوقف من core/SpeedMeter.kt، وكل الأرقام دي بتيجي من المولّد مش مكتوبة هنا.

     الفرق الوحيد المقصود: التطبيق بيعرف من النظام لو الشبكة محدودة، والمتصفح لأ. فالمتصفح
     بيعتبر كل وصلة محدودة إلا لو المتصفح قال بوضوح إنها wifi أو ethernet، وبيعرض كارت
     البيانات قبل أي بايت في كل الحالات، وبيبدأ بالاختبار الصغير. مفيش اختبار كامل بيمشي
     من غير ضغطة صريحة على الويب. */
  var SP = F.speed || {};
  var speedState = { phase: null, outcome: null, card: false, mode: 'full' };

  /* Format.mbps: رقم واحد بعد العلامة، أرقام لاتينية. Format.ms: رقم صحيح. */
  function speedMbps(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  function speedMs(v) { return String(Math.round(v)); }

  /* SpeedTest.linkKind على الويب. type إشارة موجبة بس: wifi أو ethernet يعني «مش موبايل
     على الأغلب»، وأي حاجة تانية (cellular، unknown، undefined، ولا API خالص في سفاري
     وفايرفوكس) بتتعامل كمحدودة. */
  function speedLink() {
    if (navigator.onLine === false) return 'none';
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var type = c && c.type;
    if (type === 'wifi' || type === 'ethernet') return 'unmetered';
    return 'metered';
  }

  function speedMode(name) {
    var modes = SP.modes || {};
    return modes[name] || modes.light || { pings: 3, minPings: 2, downBytes: 1500000, upBytes: 750000 };
  }

  /* SpeedMeter.kt بالنص، بالمللي ثانية بدل النانو: نفس التسخين (أول ثانية أو 20% من
     السقف)، نفس النافذة (كل 250 مللي أو سقف/25)، نفس شرط التوقف (4 نوافذ، 15% من السقف،
     300 مللي، وآخر ثلاث تقديرات في حدود 5%)، ونفس السقف الزمني 10 ثواني. */
  function SpeedMeter(ceiling) {
    var M = SP.meter || {};
    var warmupBytes = Math.floor(ceiling / (M.warmupDivisor || 5));
    var windowBytes = Math.max(Math.floor(ceiling / (M.windowDivisor || 25)), 1);
    var minMeasuredBytes = Math.floor(ceiling * (M.minMeasuredPercent || 15) / 100);
    var started = false, t0 = 0, total = 0;
    var warm = false, mStart = 0, base = 0;
    var winStartT = 0, winStartBytes = 0, windows = 0, estimates = [];

    function estimate(now) {
      var ms = now - mStart, bytes = total - base;
      if (ms <= 0 || bytes <= 0) return null;
      return bytes * 8 / 1000000 / (ms / 1000);
    }
    function settled(now) {
      if (!warm || windows < (M.minWindows || 4) || estimates.length < (M.minEstimates || 3)) return false;
      if (total - base < minMeasuredBytes) return false;
      if (now - mStart < (M.minMeasuredMs || 300)) return false;
      var last = estimates.slice(-3);
      var hi = Math.max.apply(null, last), lo = Math.min.apply(null, last);
      return hi > 0 && (hi - lo) / hi <= (M.settleTolerance || 0.05);
    }
    function finish(now, stop) {
      var e = warm ? estimate(now) : null;
      var mbps = e;
      if (mbps == null) {
        var ms = now - t0;
        if (ms <= 0 || total <= 0) return null;
        mbps = total * 8 / 1000000 / (ms / 1000);
      }
      var s = (e == null && stop === 'CONVERGED') ? 'CEILING' : stop;
      return { mbps: mbps, bytes: total, stop: s };
    }
    return {
      /* البايتات بس. القرار كله في tick، وبيتاخد على الساعة مش على وصول الشنك: المتصفح
         بيوصّل الداتا في دفعات، والقرار على دفعة كان بيقفل النافذة ناقصة فيطلع تقدير واطي
         واللي بعدها عالي، فتلات تقديرات على خط ثابت بتطلع بره الـ5% ويتقال أرضية. */
      feed: function (bytes, now) {
        if (!started) { started = true; t0 = now; }
        total += bytes;
        return null;
      },
      tick: function (now) {
        if (!started) return null;
        var sinceStart = now - t0;
        if (!warm) {
          if (sinceStart >= (M.warmupMs || 1000) || total >= warmupBytes) {
            warm = true; mStart = now; base = total; winStartT = now; winStartBytes = total;
          }
          return total >= ceiling ? finish(now, 'CEILING') : null;
        }
        if (now - winStartT >= (M.windowMs || 250) || total - winStartBytes >= windowBytes) {
          var e = estimate(now);
          if (e != null) { estimates.push(e); windows++; }
          winStartT = now; winStartBytes = total;
          if (settled(now)) return finish(now, 'CONVERGED');
        }
        if (total >= ceiling) return finish(now, settled(now) ? 'CONVERGED' : 'CEILING');
        if (sinceStart >= (M.budgetMs || 10000)) return finish(now, 'TIME');
        return null;
      },
      end: function (now) {
        if (!started) return null;
        return finish(now, settled(now) ? 'CONVERGED' : 'CEILING');
      }
    };
  }

  /* قوس Gauge: من startAngle بزاوية sweepAngle، ونص القطر لمّن القلم (123dp)
     وسمك القلم 13dp. المسار بيتحسب من أرقام المولّد، مش مكتوب بإيد. */
  function speedArc(progress) {
    var g = SP.gauge || {};
    var w = 354;                                  /* 390 ناقص 2×18 (Sizes.screenPadding) */
    var cx = w / 2, cy = g.centerYDp, r = g.radiusDp;
    function pt(deg) {
      var a = deg * Math.PI / 180;
      return (cx + r * Math.cos(a)).toFixed(2) + ' ' + (cy + r * Math.sin(a)).toFixed(2);
    }
    var sweep = g.sweepAngle * Math.max(0, Math.min(1, progress || 0));
    return 'M' + pt(g.startAngle) + 'A' + r + ' ' + r + ' 0 ' + (sweep > 180 ? 1 : 0) + ' 1 ' +
      pt(g.startAngle + sweep);
  }

  function screenSpeed() {
    var g = SP.gauge || {};
    var link = speedLink();
    var phaseText = speedState.phase ? (SH['speed_phase_' + speedState.phase] || '') : '';
    var done = speedState.outcome && speedState.outcome.ok ? speedState.outcome : null;
    var failed = speedState.outcome && !speedState.outcome.ok ? speedState.outcome : null;
    var dash = SH.speed_no_value || '';
    /* بعد اختبار الشاشة بتقول إن اللي فوق آخر نتيجة، مش قراية حالية. */
    var lastChip = done ? '<span class="lastchip">' + (SH.speed_results_title || '') + '</span>' : '';
    var html = topInner(SH.settings_speedtest || 'اختبار السرعة', lastChip);

    /* القوس: 182dp، والقيمة على 82dp من أعلاه، والوحدة بعد 26dp. */
    var slot = phaseText || (done ? speedMbps(done.download) : (failed ? (SH.speed_failed || '') : (SH.speed_no_test || '')));
    html += '<div class="speedarch" style="height:' + g.boxHeightDp + 'px">' +
      '<svg viewBox="0 0 354 ' + g.boxHeightDp + '" fill="none" aria-hidden="true">' +
      '<path d="' + speedArc(1) + '" stroke="var(--seg)" stroke-width="' + g.strokeDp + '" stroke-linecap="round"/>' +
      (done ? '<path d="' + speedArc(done.download / 100) + '" stroke="var(--blue)" stroke-width="' +
        g.strokeDp + '" stroke-linecap="round"/>' : '') +
      '</svg>' +
      '<div class="slot" style="top:' + g.valueTopDp + 'px">' +
      '<div class="nt">' + slot + '</div>' +
      '<div class="u">' + (SH.speed_unit || '') + '</div></div></div>';

    /* الرفع بنقطة برتقالية، والبنج من غير نقطة، والوحدة مفتاح من التطبيق مش كلمة هنا. */
    html += '<div class="speedpair">' +
      '<span class="item"><span class="dot amber"></span><span class="lab">' + (SH.split_upload || '') +
      '</span><b>' + (SH.speed_mbps_value || '%1$s').replace('%1$s',
        (done && done.upload != null) ? speedMbps(done.upload) : dash) +
      '</b></span>' +
      '<span class="ping"><b>' +
      (SH.speed_ping_value || '%1$s').replace('%1$s', done ? speedMs(done.ping) : dash) + '</b></span></div>';

    /* سقف اتوصل له والرقم لسه بيطلع: الرقم أرضية، والسطر بيقعد مع النتيجة اللي فوقه،
       مش تحت الزر عشان ما يقراش كأنه تحذير قبل ما تبدأ. */
    if (done && done.downloadCapped) {
      html += '<div class="caption lastnote">' + (SH.speed_capped_note_download || '') + '</div>';
    }
    if (done && done.uploadCapped) {
      html += '<div class="caption lastnote">' + (SH.speed_capped_note_upload || '') + '</div>';
    }

    /* الكارت مفتوح = الزر معطّل: مفيش زرارين أساسيين على شاشة واحدة. الكارت بيظهر بعد
       الضغطة وقبل أي بايت، وبيشيل الضغط عن الزر لحد ما يتقفل. */
    var busy = speedState.phase || speedState.card;
    html += '<button class="btn speedbtn" data-act="speed-run"' + (busy ? ' disabled' : '') + '>' +
      ic.bolt + (phaseText || (SH.speed_start || '')) + '</button>';

    /* كارت البيانات: بيظهر قبل أي بايت على كل وصلة، ومفيش اختبار كامل بيمشي من غيره.
       على wifi المتصفح بقدّم الاختبار الكامل جواه، وعلى أي حاجة تانية الصغير هو الافتراضي. */
    if (speedState.card && !speedState.phase) {
      var unmetered = link === 'unmetered';
      var cost = unmetered ? (SH.speed_data_cost || '') : (SH.speed_data_cost_mobile || '');
      var primary = unmetered
        ? '<button class="btn stepbtn" data-act="speed-full">' + (SH.speed_run_full_anyway || '') + '</button>'
        : '<button class="btn stepbtn" data-act="speed-small">' + (SH.speed_run_small || '') + '</button>';
      var secondary = unmetered
        ? '<button class="linkbtn" data-act="speed-small">' + (SH.speed_run_small || '') + '</button>'
        : '<button class="linkbtn" data-act="speed-full">' + (SH.speed_run_full_anyway || '') + '</button>';
      /* الكارت خطوة مش زرار تاني: عنوان ظاهر فوقه، وإطار، والزر اللي جواه أهدى من الزر
         اللي فتحه، فالضغطة التانية ما تحسّش كأنها نفس الضغطة. */
      html += '<div class="stepcard">' +
        '<div class="stepcard-h">' + (SH.perms_title || '') + '</div>' +
        '<div class="stepcard-b">' + cost + '</div>' +
        primary + secondary +
        '<button class="linkbtn stepcard-cancel" data-act="speed-cancel">' + (SH.speed_cancel || '') + '</button>' +
        '</div>';
    }

    /* اختبار مكملش: الكارت بيقول السبب، ومفيش رقم بيتعرض ما اتقاسش. */
    if (failed) {
      html += '<div class="card failbox">' + (SH[failed.reason] || '') + '</div>';
    }

    /* اللي الاختبار بياخده من النت، ومين التطبيق بيكلمه، قبل الضغط مش بعده.
       الكارت المفتوح بيقول نفس الكلام، فالسطر مش بيتكرر تحته. */
    if (!speedState.card) {
      html += '<div class="caption" style="margin:10px 18px 0">' +
        (link === 'unmetered' ? (SH.speed_data_cost || '') : (SH.speed_data_cost_mobile || '')) + '</div>';
    }
    html += '<div class="caption" style="margin:4px 18px 0">' + (SH.speed_source_note || '') + '</div>';

    html += '<div class="sec"><h2>' + (SH.speed_results_title || '') + '</h2>' +
      '<span class="count">' + (SH.speed_results_trailing || '') + '</span></div>';

    /* ResultsTable: صف عنوان بأربع خانات بأوزان التطبيق، خط فاصل، وسطر واحد فاضي. */
    var cells = (SP.headerCells || []).map(function (c) {
      return '<span class="' + (c.align === 'Start' ? 'start' : 'mid') + '" style="flex:' + c.weight +
        ' 1 0">' + (SH[c.key] || '') + '</span>';
    }).join('');
    html += '<div class="speedtable"><div class="row th">' + cells + '</div>' +
      '<div class="divider"></div>' +
      '<div class="emptyrow">' + (SH.speed_table_empty || '') + '</div></div>';

    html += '<div class="caption" style="margin:12px 18px 0">' + (SH.speed_footer || '') + '</div>';
    return html;
  }

  /* ---------- القياس ----------
     نفس ترتيب SpeedTest.kt: بنج (ميديان عدد القراءات، والحد الأدنى منها)، تنزيل، رفع.
     كل مرحلة ليها حد زمني، والسقف بيتفرض في الكود اللي بيجيب البايتات نفسه. */
  function speedGuard(ms) {
    var ctrl = new AbortController();
    var id = setTimeout(function () { ctrl.abort(); }, ms);
    return { signal: ctrl.signal, done: function () { clearTimeout(id); } };
  }
  function speedRefused() { var e = new Error('refused'); e.speedReason = 'speed_fail_refused'; return e; }
  function speedChanged() { var e = new Error('changed'); e.speedReason = 'speed_fail_network_changed'; return e; }
  function speedReason(err) {
    if (err && err.speedReason) return err.speedReason;
    if (navigator.onLine === false) return 'speed_fail_offline';
    if (err && err.name === 'AbortError') return 'speed_fail_timeout';
    if (err instanceof TypeError) return 'speed_fail_offline';
    return 'speed_fail_unknown';
  }

  function speedPing(mode) {
    var samples = [], last = null, i = 0;
    function one() {
      if (i >= mode.pings) return Promise.resolve();
      i++;
      var guard = speedGuard(SP.readTimeoutMs);
      var t0 = performance.now();
      return fetch(SP.downloadUrl + '0', { cache: 'no-store', signal: guard.signal })
        .then(function (r) { if (!r.ok) throw speedRefused(); return r.arrayBuffer(); })
        .then(function () { samples.push(performance.now() - t0); })
        .catch(function (e) { last = e; })
        .then(function () { guard.done(); return one(); });
    }
    return one().then(function () {
      if (samples.length < mode.minPings) throw last || speedRefused();
      samples.sort(function (a, b) { return a - b; });
      return Math.round(samples[Math.floor(samples.length / 2)]);
    });
  }

  function speedDownload(mode, held) {
    var ceiling = mode.downBytes;
    var guard = speedGuard((SP.meter.budgetMs || 10000) + SP.readTimeoutMs);
    return fetch(SP.downloadUrl + ceiling, { cache: 'no-store', signal: guard.signal })
      .then(function (res) {
        if (!res.ok) throw speedRefused();
        var meter = SpeedMeter(ceiling);
        var reader = res.body.getReader();
        var result = null;
        /* ساعة كل 25 مللي: بتقرا العدّاد اللي وصل وبتاخد قرار النافذة. وصول الشنك بيعدّ
           بايتات بس، فدفعات الشبكة مش بتتحكم في التقدير. */
        var timer = setInterval(function () {
          if (result) return;
          var r = meter.tick(performance.now());
          if (r) { result = r; try { reader.cancel(); } catch (e) {} }
        }, 25);
        function stopClock() { clearInterval(timer); }
        function pump() {
          if (held()) {
            stopClock();
            try { reader.cancel(); } catch (e) {}
            throw speedChanged();
          }
          if (result) return Promise.resolve();
          return reader.read().then(function (chunk) {
            if (chunk.done) {
              if (!result) { result = meter.end(performance.now()); }
              stopClock();
              return;
            }
            meter.feed(chunk.value.byteLength, performance.now());
            return pump();
          });
        }
        return pump().then(function () {
          stopClock(); guard.done();
          if (!result || !result.bytes) throw speedRefused();
          return { mbps: result.mbps, capped: result.stop === 'CEILING', bytes: result.bytes };
        }, function (e) { stopClock(); guard.done(); throw e; });
      });
  }

  /* الرفع بـ XHR لأن progress هو اللي بيقول مكتوب كام بايت، فنقدر نقيس ونقف بدري
     ونلغي الطلب. الطلب نفسه بحجم السقف، فالسيرفر مش هياخد أكتر منه. */
  /* الرفع: المتصفح مبيقولش مكتوب كام بايت على السوكيت، فحدث progress بيوصل دفعة واحدة
     في الآخر والرقم يطلع غير حقيقي. فالقياس هنا من أول الطلب لآخر رد: البايتات على الزمن
     الكلي، والجسم نفسه بحجم السقف فالسيرفر مش هياخد أكتر منه. التطبيق بيقيس نوافذ ويقف
     بدري؛ المتصفح مبيقدرش، وده فرق مقصود ومذكور في تقرير النشر. */
  function speedUpload(mode, held) {
    var ceiling = mode.upBytes;
    return new Promise(function (resolve, reject) {
      var body = new Uint8Array(ceiling);
      var xhr = new XMLHttpRequest();
      var t0 = performance.now();
      var settled = false;
      var hard = setTimeout(function () {
        try { xhr.abort(); } catch (e) {}
        done(speedRefused());
      }, (SP.meter.budgetMs || 10000) + SP.readTimeoutMs);
      function done(err, value) {
        if (settled) return;
        settled = true;
        clearTimeout(hard);
        if (err) reject(err); else resolve(value);
      }
      xhr.open('POST', SP.uploadUrl, true);
      xhr.setRequestHeader('Content-Type', 'application/octet-stream');
      xhr.upload.onprogress = function () {
        if (held()) {
          try { xhr.abort(); } catch (e) {}
          done(speedChanged());
        }
      };
      xhr.onload = function () {
        if (xhr.status < 200 || xhr.status > 299) { done(speedRefused()); return; }
        var ms = performance.now() - t0;
        if (ms <= 0) { done(speedRefused()); return; }
        done(null, { mbps: ceiling * 8 / 1000000 / (ms / 1000), capped: false, bytes: ceiling });
      };
      xhr.onerror = function () { done(speedRefused()); };
      xhr.ontimeout = function () { done(speedRefused()); };
      xhr.onabort = function () { done(speedRefused()); };
      xhr.send(body);
    });
  }

  /* allowFull: المستخدم اختار الاختبار الكامل وهو على وصلة محدودة، فمسموح يكمل.
     لو اختاره وهو على wifi، الاختبار بيقف لو الوصلة بقت محدودة في النص (زي التطبيق). */
  function runSpeedTest(modeName, allowFull) {
    if (speedState.phase) return;
    var mode = speedMode(modeName);
    speedState.card = false;
    speedState.outcome = null;
    speedState.mode = modeName;
    function phase(p) { speedState.phase = p; render(true); }
    function held() { return modeName === 'full' && !allowFull && speedLink() !== 'unmetered'; }
    phase('ping');
    speedPing(mode).then(function (ping) {
      if (held()) throw speedChanged();
      phase('download');
      return speedDownload(mode, held).then(function (d) { return { ping: ping, d: d }; });
    }).then(function (a) {
      if (held()) throw speedChanged();
      phase('upload');
      /* الرفع: المتصفح بيبعت السقف كله في طلب واحد ويقيس المتوسط، فمش شايف لحظة سقف
         يقدر يقول فيها إن الرقم أرضية. فمفيش رقم رفع معروض: شرطة زي التطبيق من غير قراءة،
         والتنزيل والبنج مقاسين. مذكور في قايمة فروق الويب. */
      return speedUpload(mode, held).then(function (u) {
        return { ping: a.ping, d: a.d, u: { mbps: null, capped: false, bytes: u.bytes } };
      });
    }).then(function (r) {
      return {
        ok: true, ping: r.ping, download: r.d.mbps, upload: r.u.mbps,
        downloadCapped: r.d.capped, uploadCapped: r.u.capped
      };
    }).catch(function (e) {
      return { ok: false, reason: speedReason(e) };
    }).then(function (res) {
      speedState.phase = null;
      speedState.outcome = res;
      render(true);
    });
  }

  /* زي BlockScreen.kt: العدّاد هو عدد المفاتيح اللي على "محظور"، والسطر تحته
     بيقسّمه على الوضعين، والاتنين من نفس الخريطة. التطبيق مش بيرسم فوتر تحت
     القايمة، فمفيش فوتر هنا كمان. كارت برو (محاكاة) موجود في التطبيق في نسخة
     الديبج بس، فهو هنا ورا ?dev. */
  function screenBlock() {
    var apps = APPS;
    var count = blockCount();
    var always = modeCount('always'), bg = modeCount('background');
    var split = [];
    if (always > 0) split.push(blockSplitLabel(always, 'always'));
    if (bg > 0) split.push(blockSplitLabel(bg, 'background'));
    var html = topInner(SH.block_title || 'الحظر');
    html += '<div class="blockintro">' + (SH.block_blocked_section || 'تطبيقات عليها حظر') + '</div>';
    html += '<div class="blockhero"><span class="num">' + count + '</span>' +
      (apps.length ? '<span class="cnt">' + (SH.block_trailing_count || 'من %1$s').replace('%1$s', apps.length) + '</span>' : '') +
      '</div>';
    html += '<div class="blocksub">' +
      (count === 0 ? (SH.block_none_blocked || 'مفيش تطبيق عليه حظر') : split.join(' · ')) + '</div>';
    html += '<div class="sec tight"><h2>' + (SH.all_apps_title || 'كل التطبيقات') + '</h2>' +
      '<span class="count">' + appsLabel(apps.length) + '</span></div>';
    if (!apps.length) {
      html += '<div class="blockempty">' +
        (state.perms.usage ? (SH.block_empty_no_usage || '') : (SH.block_empty_no_permission || '')) + '</div>';
    } else {
      html += apps.map(function (a) {
        var mode = state.modes[a.id] || 'allowed';
        var st = statusText(mode);
        var on = mode !== 'allowed';
        return '<div class="app blockrow">' +
          '<span class="tile">' + appIcon(a.id) + '</span>' +
          '<div class="body">' +
            '<div class="name">' + appName(a) + '</div>' +
            '<span class="status ' + st.cls + '" role="button" tabindex="0" data-act="status" data-id="' + a.id + '">' +
              st.text + ic.chevL + '</span>' +
          '</div>' +
          '<span class="size">' + gb(a.gb) + ' ' + unitAr('GB') + '</span>' +
          '<button class="switch" role="switch" aria-checked="' + on + '" data-act="toggle" data-id="' + a.id +
            '" aria-label="' + appName(a) + '"><i></i></button>' +
          '</div>';
      }).join('');
    }
    if (DEV) {
      html += '<div class="card" style="margin:20px 18px 0;padding:14px">' +
        '<div style="font-size:13.5px;font-weight:700;color:var(--navy)">' + (SH.block_pro_title || 'برو (محاكاة)') + '</div>' +
        '<div class="caption" style="margin:4px 0 0">' + (SH.block_pro_sim_note || '') + '</div>' +
        '<div class="devrow"><span>' + (SH.block_pro_switch || 'برو مفعّل') + '</span>' +
        '<button class="switch" role="switch" aria-checked="' + !!state.proOn + '" data-act="pro-toggle"><i></i></button></div>' +
        '<div class="devrow"><span>' + (SH.block_expired_switch || 'الاشتراك منتهي (محاكاة)') + '</span>' +
        '<button class="switch" role="switch" aria-checked="' + !!state.expiredOn + '" data-act="expired-toggle"><i></i></button></div>' +
        '</div>';
    }
    return html;
  }

  /* limitNumber / limitUnit زي التطبيق: ميجا تحت الألف، جيجا صحيحة لو بتنقسم على 1000،
     وإلا جيجا بعشري. */
  function limitNumber(mb) {
    if (mb < 1000) return intFmt(mb);
    if (mb % 1000 === 0) return intFmt(mb / 1000);
    return gb(mb / 1000);
  }
  function limitUnit(mb) { return mb < 1000 ? unitAr('MB') : unitAr('GB'); }

  function screenLimits() {
    var L = state.limits;
    /* مفيش تطبيق مختار = مفيش كارت حد. التطبيق بيفتح على selectedKey = null وبيعرض
       "اختار تطبيق" بس، مش حد 12 جيجا ليوتيوب من غير ما المستخدم يختارها. */
    var app = L.appId ? appOf(L.appId) : null;
    var used = L.scope === 'month' ? round1(F.usedGb || (app ? app.gb : 0)) : (app ? app.gb : 0);
    var limitMb = L.scope === 'month' ? L.monthMb : L.appMb;
    var limit = limitMb / 1000;
    var pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
    var html = topInner(SH.nav_limits || 'الحدود');
    var isMonth = L.scope === 'month';
    html += '<div class="seg">' +
      [['app', SH.limits_scope_app || 'تطبيق'], ['month', SH.limits_scope_month || 'للشهر']].map(function (o) {
        return '<button data-act="limit-scope" data-v="' + o[0] + '" aria-pressed="' +
          ((isMonth ? 'month' : 'app') === o[0]) + '">' + o[1] + '</button>';
      }).join('') + '</div>';
    if (!isMonth) {
      html += '<button class="picker" data-act="limit-app">' +
        (app
          ? '<span class="tile">' + appIcon(app.id) + '</span><span class="n">' + appName(app) + '</span>'
          : '<span class="tile">' + (SH.limits_no_app_icon || '؟') + '</span>' +
            '<span class="n">' + (SH.limits_choose_app || 'اختار تطبيق') + '</span>') +
        '<span class="ch">' + ic.chevL + '</span></button>';
    } else {
      html += '<div class="card" style="margin-top:14px;padding:12px">' +
        '<div style="font-size:12.5px;font-weight:500;color:var(--navy)">' + (SH.limits_month_title || '') + '</div>' +
        '<div class="caption" style="margin:4px 0 0">' + (SH.limits_month_body || '') + '</div></div>';
    }
    if (!app && !isMonth) {
      /* نفس حالة التطبيق من غير تطبيق مختار: الاختيار بس، ومن غير كارت حد ولا حفظ. */
      var none = Object.keys(L.othersMb || {});
      html += '<div class="sec tight"><h2>' + (SH.limits_others_title || 'حدود تانية') + '</h2>' +
        (none.length ? '<span class="count">' + appsLabel(none.length) + '</span>' : '') + '</div>';
      if (!none.length) {
        html += '<div class="caption" style="margin:0 18px 12px">' +
          (SH.limits_others_empty || '') + '</div>';
      }
      return html;
    }
    var heroLabel = isMonth ? (SH.limits_app_month_title || 'حد الاستهلاك الشهري')
      : (SH.limits_app_month_title_named || 'حد %1$s الشهري').replace('%1$s', appName(app));
    /* maxFor(): للتطبيق 30 جيجا ثابتة، وللشهر باقة المستخدم (1..1000). */
    var maxGb = isMonth ? Math.max(1, Math.min(1000, planGb())) : 30;
    html += '<div class="hero small" style="padding-top:12px"><div class="label">' + heroLabel + '</div>' +
      '<div class="row"><span class="num">' + limitNumber(limitMb) + '</span><span class="unit">' +
      limitUnit(limitMb) + '</span></div></div>';
    html += '<div class="slider-wrap" style="margin-top:10px"><input type="range" min="0" max="' + maxGb +
      '" step="1" value="' + limit + '" data-act="limit-slider" id="limitSlider">' +
      '<div class="marks"><span>0</span><span>' + Math.round(maxGb / 2) + '</span><span>' + maxGb + '</span></div></div>';
    /* الخانة المكتوبة: نفس الرقم اللي السلايدر بيحطه، بأي ميجا. */
    html += '<div class="typedrow"><span class="t">' + (SH.limits_typed_mb_label || 'أو اكتب الحد بالميجا') +
      '</span><input id="typedMb" inputmode="numeric" value="' + intFmt(limitMb) + '" data-act="limit-typed">' +
      '<span class="u">' + unitAr('MB') + '</span></div>';
    html += '<div class="label" style="margin:12px 18px 0;font-size:12.5px;font-weight:500;color:var(--muted)">' +
      (SH.limits_alert_title || 'تنبيه قبل ما الحد يخلص') + '</div>';
    html += '<div class="seg small">' + [70, 80, 90].map(function (t) {
      return '<button data-act="threshold" data-v="' + t + '" aria-pressed="' + (L.threshold === t) + '">' + t + '%</button>';
    }).join('') + '</div>';
    html += '<div class="card used" style="margin-top:14px">' +
      '<div class="head"><h3>' + (SH.limits_used_of_limit || 'المستخدم من الحد') + '</h3>' +
      '<span class="pct">' + (SH.home_used_percent || '%1$s%% مستخدم').replace('%1$s', pct).replace('%%', '%') + '</span></div>' +
      '<div class="track"><i style="width:' + Math.min(100, pct) + '%"></i></div>' +
      '<div class="foot"><span class="now">' +
      (SH.limits_used_line_gb || '%1$s من %2$s').replace('%1$s', gb(used) + ' ' + unitAr('GB'))
        .replace('%2$s', limitNumber(limitMb) + ' ' + limitUnit(limitMb)) + '</span>' +
      '<span class="left">' + (SH.limits_remaining || 'متبقي %1$s %2$s')
        .replace('%1$s', gb(Math.max(0, limit - used))).replace('%2$s', unitAr('GB')) + '</span></div></div>';
    var others = Object.keys(L.othersMb || {});
    html += '<div class="sec tight"><h2>' + (SH.limits_others_title || 'حدود تانية') + '</h2>' +
      (others.length ? '<span class="count">' + appsLabel(others.length) + '</span>' : '') + '</div>';
    if (!others.length) {
      /* التطبيق بيفتح من غير أي حد محفوظ، فالسطر اللي بيقوله هو ده مش صفوف مخترعة. */
      html += '<div class="caption" style="margin:0 18px 12px">' + (SH.limits_others_empty || '') + '</div>';
    } else {
      html += '<div class="card" style="margin-bottom:12px">' + others.map(function (id) {
        var a = appOf(id), lim = (L.othersMb[id] || 1000) / 1000;
        var p = lim > 0 ? Math.min(100, Math.round((a.gb / lim) * 100)) : 0;
        return '<div class="limrow">' +
          '<span class="tile">' + appIcon(id) + '</span>' +
          '<div class="body"><div class="line1"><span class="name">' + appName(a) + '</span>' +
          '<span class="val">' + (SH.limits_used_line_gb || '%1$s من %2$s')
            .replace('%1$s', gb(a.gb)).replace('%2$s', lim + ' ' + unitAr('GB')) + '</span></div>' +
          '<div class="track"><i style="width:' + p + '%"></i></div></div></div>';
      }).join('') + '</div>';
    }
    html += '<button class="btn" data-act="save-limit">' + (SH.limits_save || 'حفظ الحد') + '</button>';
    if (savedFlash) html += '<div class="caption center" style="color:var(--blue-deep);font-weight:700">' +
      (SH.limits_saved_flash || '') + '</div>';
    return html;
  }

  /* ---------- كتالوج الباقات: شركة ← عائلة ← اللي جوه العائلة ---------- */
  var CAT = window.SO_MEGA_CATALOGUE || { operators: [] };
  /* وحدات الحجم من unit_mega/unit_giga/unit_flex/... زي التطبيق، مش من خريطة بإيدنا. */
  var UNIT_KEYS = { MB: 'unit_mega', GB: 'unit_giga', flex: 'unit_flex', mix: 'unit_mix',
                    kix: 'unit_kix', super_mega: 'unit_super_mega' };

  /* العائلات من حقل kind في الكتالوج. اسم كل عائلة هو اسم الشركة لنفس المنتج،
     والوصف بيقول اللي جواها. كارت الفكة مالوش باقات في الكتالوج خالص،
     فالعائلة موجودة عن قصد ومفيش تحتها حاجة. */
  var FAMILIES = {
    vodafone_eg: [
      { id: 'card', kind: null, key: 'plans_family_recharge' },
      { id: 'mixed_flex', kind: 'mixed_flex', key: 'plans_family_flex' },
      { id: 'app_specific', kind: 'app_specific', key: 'plans_family_app' }
    ],
    etisalat_eg: [
      { id: 'card', kind: null, key: 'plans_family_recharge' },
      { id: 'mixed_flex', kind: 'mixed_flex', key: 'plans_family_flex' }
    ],
    orange_eg: [
      { id: 'card', kind: null, key: 'plans_family_recharge' },
      { id: 'app_specific', kind: 'app_specific', key: 'plans_family_app' }
    ],
    we_eg: [
      { id: 'card', kind: null, key: 'plans_family_recharge' },
      { id: 'mixed_flex', kind: 'mixed_flex', key: 'plans_family_flex' }
    ]
  };

  function catOp(id) {
    return CAT.operators.filter(function (o) { return o.id === id; })[0] || null;
  }
  /* اسم الشركة من الكتالوج بالحرف، ومفيش تبديل: WE بتفضل WE. */
  function opNameOf(id) {
    /* اسم الشركة من operator_* في strings.xml زي PlanSettings.labelOf، فبيتبع اللغة.
       اسم الكتالوج عربي وبيبقى احتياطي بس. */
    var o = OPERATORS.filter(function (x) { return x.id === id; })[0];
    if (o && o.name) return o.name;
    var c = catOp(id);
    return (c && c.name) || id;
  }
  /* العائلات اللي اتسمّت بس: كارت فكة، باقات فليكس، ميجات. عائلة ملهاش باقات
     عند الشركة مش بتظهر أصلاً بدل ما تظهر فاضية، وكارت الفكة بيظهر عند الأربعة. */
  function famList(opId) {
    var op = catOp(opId);
    if (!op) return [];
    return (FAMILIES[opId] || []).filter(function (f) {
      return !f.kind || op.packages.some(function (p) { return p.kind === f.kind; });
    });
  }
  function famName(f) { return (f && f.key && SH[f.key]) || ''; }
  function famOf(opId, famId) {
    return famList(opId).filter(function (f) { return f.id === famId; })[0] || null;
  }
  function famPkgs(opId, famId) {
    var op = catOp(opId), f = famOf(opId, famId);
    if (!op || !f || !f.kind) return [];
    return op.packages.filter(function (p) { return p.kind === f.kind; });
  }
  /* الحجم بوحدة الشركة زي الكتالوج. الرقم اللي في الاسم سعر عند الشركة مش حجم، فمش بنقراه. */
  /* وحدة الشركة بالعربي زي PackageCopy.unit، والحجم زي amount: أرقام غربية بفواصل. */
  function unitAr(u) { return (UNIT_KEYS[u] && SH[UNIT_KEYS[u]]) || u; }
  function pkgAmount(p) {
    if (p.value == null || p.value <= 0) return null;
    var lab = unitAr(p.unit);
    return lab ? intFmt(p.value) + ' ' + lab : null;
  }
  /* نفس مجموعات PackageCopy.scope: اسم تطبيق واحد أدق من الفئة، والفئة لما كل الأسماء فيها. */
  var GAMES = ['PUBG', 'Clash Royale', 'Free Fire', 'Mobile Legends', 'Call of Duty'];
  var SOCIAL = ['Facebook', 'WhatsApp', 'Instagram', 'TikTok', 'X', 'Snapchat'];
  var VIDEO = ['YouTube', 'Anghami', 'Vodafone TV', 'فيديو'];
  var SCOPE_ONE = { 'YouTube': 'plan_scope_youtube', 'TikTok': 'plan_scope_tiktok',
                    'Amazon': 'plan_scope_amazon', 'Google Play': 'plan_scope_google_play' };
  function pkgScope(p) {
    var names = (p.apps || []).map(function (x) { return String(x).trim(); }).filter(Boolean);
    if (!names.length) return null;
    if (names.length === 1 && SCOPE_ONE[names[0]]) return SH[SCOPE_ONE[names[0]]] || null;
    var all = function (set) { return names.every(function (n) { return set.indexOf(n) >= 0; }); };
    if (all(GAMES)) return SH.plan_scope_games || null;
    if (all(SOCIAL)) return SH.plan_scope_social || null;
    if (all(VIDEO)) return SH.plan_scope_video || null;
    if (names.every(function (n) { return SOCIAL.indexOf(n) >= 0 || VIDEO.indexOf(n) >= 0; })) {
      return SH.plan_scope_social_video || null;
    }
    return null;
  }
  /* السطر الواحد اللي ممكن يتحت الصف: السقف، وبعده الفئة، وبعده شرط الحجمين. */
  function pkgExtra(p) {
    if (p.maxMb > 0) {
      return (SH.plan_ceiling || 'أقصى %1$s %2$s').replace('%1$s', intFmt(p.maxMb)).replace('%2$s', unitAr('MB'));
    }
    var sc = pkgScope(p);
    if (sc) return sc;
    var m = /مع تجديد فري ماكس:\s*(\d+)\s*ميجا.*?من غير فري ماكس:\s*(\d+)\s*ميجا/.exec(p.note || '');
    if (m) return (SH.plans_size_dual_condition || 'من غير فري ماكس %1$s ميجا').replace('%1$s', intFmt(m[2]));
    return null;
  }

  function pkgSizeText(p) {
    if (p.value == null) return SH.plans_size_missing || 'الحجم مش متاح';
    return intFmt(p.value) + ' ' + unitAr(p.unit);
  }
  /* الميجا اللي الباقة بتتحول بيها: الوحدة الصريحة، أو أقصى حجم نت للوحدات المختلطة.
     سوبر ميجا مالوش رقم ميجا في الكتالوج، فبيرجع null ومش بيتحوّل لباقة جيجا. */
  function pkgMb(p) {
    if (p.unit === 'MB' && p.value != null) return p.value;
    if (p.unit === 'GB' && p.value != null) return p.value * 1000;
    if (p.maxMb != null) return p.maxMb;
    return null;
  }
  function allPkgs() {
    var out = [];
    CAT.operators.forEach(function (o) { o.packages.forEach(function (p) { out.push(p); }); });
    return out;
  }
  function selPkg() {
    var id = state.plan.pkgId;
    if (!id) return null;
    if (id === 'custom') {
      return {
        id: 'custom', name: state.plan.customName || 'باقة مخصصة', custom: true,
        sizeText: intFmt(state.plan.mb) + ' ميجا', mb: state.plan.mb
      };
    }
    var p = allPkgs().filter(function (x) { return x.id === id; })[0];
    if (!p) return null;
    return { id: p.id, name: p.name, sizeText: pkgSizeText(p), mb: pkgMb(p), pkg: p };
  }
  function selNote(sel) {
    if (!sel) return '';
    if (sel.custom) return 'حجمها اللي كتبته انت، مش من الكتالوج';
    if (sel.mb == null) return 'الحجم بوحدة الشركة، ومفيش رقم ميجا في الكتالوج';
    if (sel.pkg.unit !== 'MB' && sel.pkg.unit !== 'GB') {
      return sel.sizeText + ' · أقصى ' + intFmt(sel.mb) + ' ميجا نت = ' + gb(sel.mb / 1000) + ' جيجا';
    }
    return sel.sizeText + ' = ' + gb(sel.mb / 1000) + ' جيجا';
  }

  function topPlans(title, upTo) {
    return '<div class="topbar inner">' +
      '<button class="back" data-act="plan-up" data-to="' + upTo + '" aria-label="رجوع">' + ic.back + '</button>' +
      '<span class="title">' + esc(title) + '</span></div>';
  }

  /* كارت "الباقة المختارة": الرقم اللي بيتحسب عليه الرئيسية، وتأكيده.
     سطر الحساب اللي المالك ظبطه (1000 ميجا = جيجا) سايبه بالحرف. */
  function planCard() {
    var plan = state.plan;
    var sel = selPkg();
    var html = '<div class="sec"><h2>' + (SH.plans_selected_title || 'الباقة المختارة') + '</h2>' +
      '<span class="count">' + (SH.plans_type_mb || 'اكتب الميجا') + '</span></div>';
    html += '<div class="field"><input id="mbInput" inputmode="numeric" value="' + intFmt(plan.mb) +
      '" data-act="mb"><span class="u">' + unitAr('MB') + '</span></div>';
    html += '<div class="caption">' +
      (SH.plans_size_conversion || '%1$s ميجا = %2$s جيجا').replace('%1$s', intFmt(plan.mb))
        .replace('%2$s', gb(plan.mb / 1000)) + '</div>';
    html += '<div class="sec"><h2>' + (SH.plans_renewal_section || 'يوم التجديد') + '</h2>' +
      '<span class="count">' + (SH.plans_renewal_hint || 'من 1 إلى 31') + '</span></div>';
    html += '<div class="field"><input id="dayInput" inputmode="numeric" value="' + plan.renewalDay +
      '" data-act="renewal-day"><span class="u">' + (SH.plans_renewal_label || 'يوم التجديد في الشهر') + '</span></div>';
    html += '<button class="btn" data-act="confirm-plan">' + (SH.plans_confirm || 'تأكيد الباقة') + '</button>';
    html += '<div class="caption center">' + (state.confirmed ? (SH.plans_saved_flash || '') : (SH.plans_no_prices_note || '')) + '</div>';
    return html;
  }

  function screenPlans(r) {
    if (r.param && r.param2) return plansFamily(r.param, r.param2);
    if (r.param) return plansFamilies(r.param);
    return plansOperators();
  }

  function plansOperators() {
    var plan = state.plan;
    var html = '<div class="plans-top">' + topInner(SH.nav_plans || 'الباقات');
    html += '<div class="sec tight"><h2>' + (SH.plans_operator_label || 'الشركة') + '</h2>' +
      '<span class="count">' + (SH.plans_choose_operator || 'اختار شركتك') + '</span></div>';
    var orderedOps = OP_ORDER.map(function (id) { return OPERATORS.filter(function (o) { return o.id === id; })[0]; }).filter(Boolean);
    html += '<div class="ops">' + orderedOps.map(function (o) {
      return '<button class="op" data-act="plan-op" data-id="' + o.id + '" aria-pressed="' + (plan.operatorId === o.id) + '">' +
        '<span class="letter">' + opLetter(opNameOf(o.id)) + '</span>' +
        '<span class="n">' + opNameOf(o.id) + '</span>' +
        '<span class="check">' + ic.check + '</span></button>';
    }).join('') + '</div>';
    html += '</div>';
    return html;
  }

  function plansFamilies(opId) {
    var fams = famList(opId);
    /* العنوان في التطبيق هو اسم العيلة، مش اسم الشركة. */
    var html = topPlans(opNameOf(opId), 'plans');
    html += '<div class="sec tight"><h2>' + (SH.plans_family_header || 'نوع الباقة') + '</h2></div>';
    html += fams.map(function (f) {
      var n = famPkgs(opId, f.id).length;
      /* العدّاد بس للعيلة اللي ليها صفوف. كارت الفكة معندهوش باقات أصلاً،
         فالعدّاد عليه بيقول للقارئ «مفيش» وهو عارف، فبيتشال. */
      var cnt = (f.kind && n) ? '<span class="cnt">' + pkgLabel(n) + '</span>' : '';
      return '<button class="fam" data-act="plan-fam" data-op="' + opId + '" data-fam="' + f.id + '">' +
        '<span class="body"><span class="n"><bdi>' + esc(famName(f)) + '</bdi></span></span>' +
        cnt + '<span class="ch">' + ic.chevL + '</span></button>';
    }).join('');
    /* مخصص آخر القايمة زي familiesOf: صف باسمه بس، والكتابة جوه الشيت. */
    html += '<button class="fam custom" data-act="custom" aria-pressed="' + (state.plan.pkgId === 'custom') + '">' +
      '<span class="body"><span class="n">' + (SH.plans_family_custom || 'مخصص') + '</span></span>' +
      '<span class="ch">' + ic.chevL + '</span></button>';
    return html;
  }

  function plansFamily(opId, famId) {
    var f = famOf(opId, famId);
    if (!f) return topPlans(opNameOf(opId), 'plans/' + opId);
    /* زي التطبيق: العنوان في قايمة الباقات هو اسم العيلة، مش اسم الشركة. */
    var html = topPlans(famName(f), 'plans/' + opId);
    if (!f.kind) {
      /* كارت الفكة: الكتالوج مالوش أي باقة ليه، فالشاشة بتقول كده ومش بتخترع باقة. */
      /* التطبيق بيرسم كارت فيه جملة واحدة، ومفيش أيقونة ولا زرار رجوع جوه المحتوى. */
      html += '<div class="card" style="margin-top:14px;padding:14px">' +
        '<div style="font-size:12.5px;font-weight:500;color:var(--navy)">' +
        (SH.plans_recharge_empty || '') + '</div></div>';
      return html;
    }
    var pkgs = famPkgs(opId, famId);
    var withMb = pkgs.filter(function (p) { return pkgMb(p) != null; }).length;
    html += '<div class="sec tight"><h2>' + esc(famName(f)) + '</h2><span class="count">' +
      pkgLabel(pkgs.length) + '</span></div>';
    html += pkgs.map(pkgRow).join('');
    /* مخصص زي CustomCard: كارت جوه الشاشة، مش شيت، وفيه الاسم والحجم واستخدم الباقة دي. */
    if (state.customOpen) {
      html += '<div class="card" style="margin:0 18px 10px;padding:14px">' +
        '<div class="body"><span class="n" style="display:block;font-size:14px;font-weight:700;color:var(--blue-deep)">' +
        (SH.plans_family_custom || 'مخصص') + '</span>' +
        '<span class="d" style="display:block;font-size:11.5px;font-weight:500;color:var(--muted);margin-top:2px">' +
        (SH.plans_family_custom_hint || '') + '</span></div>' +
        '<div class="flabel" style="margin-top:10px">' + (SH.plans_custom_name || 'اسم الباقة') + '</div>' +
        '<div class="field soft" style="margin:0"><input id="cusName" value="' + esc(state.plan.customName || '') + '"></div>' +
        '<div class="flabel" style="margin-top:10px">' + (SH.plans_custom_size || 'الحجم بالميجا') + '</div>' +
        '<div class="field" style="margin:0"><input id="cusMb" inputmode="numeric" value="' + intFmt(state.plan.mb) +
        '"><span class="u">' + unitAr('MB') + '</span></div>' +
        '<button class="opt" data-act="custom-save" style="margin-top:12px">' +
        (SH.plans_custom_use || 'استخدم الباقة دي') + '</button></div>';
    } else {
      html += '<button class="pkg custom" data-act="custom" aria-pressed="' + (state.plan.pkgId === 'custom') + '">' +
        '<span class="body"><span class="n">' + (SH.plans_family_custom || 'مخصص') + '</span>' +
        '<span class="d">' + (SH.plans_family_custom_hint || '') + '</span></span>' +
        '<span class="radio">' + ic.check + '</span></button>';
    }
    /* 15: بلوك الباقة المختارة في آخر قايمة الباقات، زي التطبيق. */
    html += '<div class="planpin">' + planCard() + '</div>';
    return html;
  }

  /* صف باقة: الاسم بنص الكتالوج بالحرف، وتحته الحجم والوحدة والمدة.
     الراديو على الشمال البصري زي الرسم. الباقة اللي ملهاش رقم ميجا بتاخد شيب "وحدة الشركة"
     مكان الراديو، لأن اختيارها مش بيغيّر رقم الباقة في الرئيسية. */
  function pkgRow(p) {
    var on = state.plan.pkgId === p.id;
    var amount = pkgAmount(p);
    var extra = pkgExtra(p);
    return '<button class="pkg" data-act="pkg" data-id="' + p.id + '" aria-pressed="' + on + '">' +
      '<span class="body"><span class="n"><bdi>' + esc(p.name) + '</bdi></span>' +
      '<span class="amt' + (amount ? '' : ' miss') + '">' +
        (amount ? esc(amount) : (SH.plans_size_missing || 'الحجم مش متاح')) + '</span>' +
      (extra ? '<span class="d">' + esc(extra) + '</span>' : '') + '</span>' +
      '<span class="radio">' + ic.check + '</span></button>';
  }

  function screenPerms() {
    var html = '<div class="permwrap">';
    html += '<div class="perm-intro">' +
      '<span class="logo">' + ic.wifi.replace('currentColor', 'var(--on-blue)') + '</span>' +
      '<h1>' + (SH.perms_title || 'قبل ما نبدأ') + '</h1>' +
      '<p>' + (SH.perms_body || '') + '</p></div>';
    html += '<div class="perm"><span class="tile">' + ic.bars + '</span><div class="body">' +
      '<div class="head"><h3>' + (SH.perms_usage_title || '') + '</h3>' +
      '<span class="state ' + (state.perms.usage ? 'ok' : '') + '">' +
      (state.perms.usage ? (SH.perms_status_allowed || 'مسموح') + ic.check : (SH.perms_status_denied || 'غير مسموح')) +
      '</span></div>' +
      '<p>' + (SH.perms_usage_body || '') + '</p></div></div>';
    html += '<div class="perm"><span class="tile">' + ic.lock + '</span><div class="body">' +
      '<div class="head"><h3>' + (SH.perms_vpn_title || '') + '</h3>' +
      '<span class="state ' + (state.perms.vpn ? 'ok' : '') + '">' +
      (state.perms.vpn ? (SH.perms_status_allowed || 'مسموح') + ic.check : (SH.perms_status_denied || 'غير مسموح')) +
      '</span></div>' +
      '<p>' + (SH.perms_vpn_body || '') + '</p></div></div>';
    /* صف الـ VPN للقراءة بس: المتصفح مش بيقدر يفتح شاشة موافقة النظام، فمفيش زرار
       بيقلب حالة محدش يقدر ينفذها. مذكور في قايمة الفروق. */
    html += '<div class="perm-foot">' +
      '<div class="perm-hint">' + (SH.perms_caption || '') + '</div></div>';
    html += '</div>';
    return html;
  }

  function screenSettings() {
    var granted = (state.perms.usage ? 1 : 0) + (state.perms.vpn ? 1 : 0);
    var html = '<div class="setwrap">' + topInner(SH.settings_title || 'الإعدادات');
    html += '<div class="sec tight"><h2>' + (SH.settings_account_section || 'الحساب') + '</h2></div>';
    html += '<button class="pro" data-act="pro">' +
      '<span class="tile">' + ic.star + '</span>' +
      '<span style="flex:1"><h3>' + (SH.settings_pro_title || 'سو ميجا برو') + '</h3>' +
      '<p>' + (SH.settings_pro_subtitle || '') + '</p></span>' +
      '<span class="ch">' + ic.chevL + '</span></button>';

    html += '<div class="sec"><h2>' + (SH.settings_prefs_section || 'التفضيلات') + '</h2></div>';
    html += '<button class="srow" data-act="lang-sheet"><span class="tile">' + ic.globe + '</span><span class="t">' +
      (SH.settings_language || 'اللغة') + '</span><span class="v">' + langLabel() +
      '</span><span class="ch">' + ic.chevL + '</span></button>';
    /* زي SettingRow في التطبيق: الصف بيقول الوضع اللي التطبيق فيه فعلًا، ومفيش سهم،
       لأنه مش بيفتح حاجة. الوضع بيتبع النظام زي isSystemInDarkTheme(). */
    html += '<div class="srow ro"><span class="tile">' + ic.moon + '</span><span class="t">' +
      (SH.settings_theme || 'المظهر') + '</span><span class="v">' + themeValue() + '</span></div>';
    /* صف اختبار السرعة في التطبيق قيمته سرعة الوحدة، مش فاضي. */
    html += '<button class="srow" data-act="nav" data-route="speed"><span class="tile">' + ic.speed +
      '</span><span class="t">' + (SH.settings_speedtest || 'اختبار السرعة') + '</span><span class="v">' +
      (SH.speed_unit_short || 'ميجابت/ث') + '</span><span class="ch">' + ic.chevL + '</span></button>';

    html += '<div class="sec"><h2>' + (SH.settings_permissions_title || 'الصلاحيات') + '</h2></div>';
    html += '<button class="srow" data-act="nav" data-route="perms"><span class="tile">' + ic.lock +
      '</span><span class="t">' + (SH.settings_permissions_row || 'أذونات التطبيق') + '</span><span class="v">' +
      (SH.settings_permissions_count || '%1$s من 2').replace('%1$s', granted) +
      '</span><span class="ch">' + ic.chevL + '</span></button>';

    /* التطبيق مش عنده شاشة تحديث، فمفيش قسم تحديثات هنا خالص. */

    html += '<div class="sec"><h2>' + (SH.settings_support_section || '') + '</h2></div>';
    html += '<button class="srow" style="margin-bottom:0"><span class="tile">' + ic.info +
      '</span><span class="t">' + (SH.settings_version_row || 'النسخة') + '</span><span class="v" dir="ltr">' +
      APP_VERSION + '</span></button>';

    /* سطر الشكر: 72dp تحت صف النسخة، ومربع 18dp، زي SettingsScreen.kt. */
    html += '<div class="foot"><span class="logo">' +
      ic.wifi.replace('currentColor', 'var(--on-blue)') + '</span>' + (SH.settings_credit || '') + '</div>';
    return html + '</div>';
  }

  /* ---------- تقويم اليوم المخصص ----------
     CalendarDialog في HomeScreen.kt: عنوان، سهمين على الشهر، شبكة بتبدأ بالسبت،
     النهاردة primarySoft، الأيام الجاية TextSecondary ومش بتتختار، وإلغاء في الآخر.
     الشهر اللي الصفحة بتشتغل عليه هو شهر الفيكستشر (ديسمبر). */
  var CAL_TODAY = { y: new Date().getFullYear(), m: MONTH_INDEX, d: TODAY };

  function openCalendar() {
    var cal = { y: CAL_TODAY.y, m: MONTH_INDEX };
    if (state.customDay && typeof state.customMonth === 'number') {
      cal = { y: state.customYear || CAL_TODAY.y, m: state.customMonth };
    }
    state.cal = cal;
    state.sheet = 'cal';
    render();
  }

  function calendarSheet() {
    var cal = state.cal || { y: CAL_TODAY.y, m: MONTH_INDEX };
    var first = new Date(cal.y, cal.m, 1);
    var daysInMonth = new Date(cal.y, cal.m + 1, 0).getDate();
    /* leading = (DAY_OF_WEEK - SATURDAY + 7) % 7 في التطبيق: الأسبوع بيبدأ بالسبت. */
    var leading = (first.getDay() + 1) % 7;
    var cells = leading + daysInMonth;
    var rows = Math.ceil(cells / 7) * 7;
    var todayAt = new Date(CAL_TODAY.y, CAL_TODAY.m, CAL_TODAY.d).getTime();
    var out = '';
    for (var i = 0; i < rows; i++) {
      if (i >= leading && i < cells) {
        var day = i - leading + 1;
        var isToday = cal.y === CAL_TODAY.y && cal.m === CAL_TODAY.m && day === CAL_TODAY.d;
        var isFuture = new Date(cal.y, cal.m, day).getTime() > todayAt;
        out += '<button class="cell' + (isToday ? ' today' : '') + (isFuture ? ' future' : '') + '"' +
          (isFuture ? ' disabled' : ' data-act="cal-day" data-v="' + day + '"') +
          '><span>' + day + '</span></button>';
      } else {
        out += '<span class="cell"></span>';
      }
    }
    /* التطبيق بيسيب الشهر الجاي لحد 31 يوم من النهاردة، واللي قبله من غير حد. */
    var nextOk = new Date(cal.y, cal.m + 1, 1).getTime() <= todayAt + 31 * 86400000;
    return '<div class="sheet-backdrop" data-act="sheet-close"><div class="sheet dlg cal" role="dialog" aria-modal="true">' +
      '<div class="ct">' + (SH.calendar_title || '') + '</div>' +
      '<div class="head">' +
      '<button data-act="cal-prev">' + ic.chevR + '</button>' +
      '<span class="m">' + monthNameAt(cal.m) + '</span>' +
      '<button data-act="cal-next"' + (nextOk ? '' : ' disabled') + '>' + ic.chevL + '</button>' +
      '</div>' +
      '<div class="grid">' + out + '</div>' +
      '<button class="cancel" data-act="sheet-close">' + (SH.calendar_cancel || '') + '</button>' +
      '</div></div>';
  }

  /* LanguageDialog في التطبيق: عنوان، وبعده الاختيارين بأسمائهم من LanguageStore.labelOf،
     وعلامة صح على اللي مختار. مفيش أزرار تحت. */
  function langSheet() {
    var options = [['ar', 'العربية'], ['en', 'English']];
    return '<div class="sheet-backdrop" data-act="sheet-close"><div class="sheet dlg" role="dialog" aria-modal="true">' +
      '<h3>' + (SH.settings_language || 'اللغة') + '</h3>' +
      options.map(function (o) {
        return '<button class="opt row" data-act="lang-pick" data-v="' + o[0] + '" aria-pressed="' +
          (LANG === o[0]) + '"><span>' + o[1] + '</span>' +
          (LANG === o[0] ? '<span class="tick">' + ic.check + '</span>' : '') + '</button>';
      }).join('') +
      '</div></div>';
  }

  function sheet(id) {
    if (id === 'cal') return calendarSheet();
    if (id === 'lang') return langSheet();
    return '';
  }

  /* ---------- الراوتر ---------- */
  function route() {
    var h = (location.hash || '#usage').replace('#', '');
    var parts = h.split('/');
    return { name: parts[0], param: parts[1], param2: parts[2] };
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
      '<span class="sr-only">' + t('بيحمّل…', 'Loading…') + '</span>' +
      '<div class="sk sk-top"></div>' +
      (inner ? '<div class="sk sk-hero"></div><div class="sk sk-bar"></div>' : '') +
      [1, 2, 3, 4, 5, 6].map(function () { return '<div class="sk sk-row"></div>'; }).join('') +
      '</div>';
    return html;
  }

  function errorState() {
    return '<div class="err" role="alert">' +
      '<span class="ico">' + ic.info + '</span>' +
      '<h2>' + t('مش قادرين نحمّل البيانات', "We can't load the data") + '</h2>' +
      '<p>' + t('القراءة فشلت. جرّب تاني، ولو المشكلة كملت اقفل التطبيق وافتحه.',
                'The read failed. Try again, and if it keeps failing, close the app and open it again.') + '</p>' +
      '<button class="btn" data-act="retry">' + t('جرّب تاني', 'Try again') + '</button>' +
      '</div>';
  }

  function screenFor(r) {
    if (r.name === 'usage' && r.param === 'apps') return screenUsageApps();
    if (r.name === 'usage') return screenUsage();
    if (r.name === 'app') return screenApp(r.param);
    if (r.name === 'speed') return screenSpeed();
    if (r.name === 'block') return screenBlock();
    if (r.name === 'limits') return screenLimits();
    if (r.name === 'plans') return screenPlans(r);
    if (r.name === 'perms') return screenPerms();
    if (r.name === 'settings') return screenSettings();
    return screenUsage();
  }

  /* شريط التحديث: بياخد مكان شريط المحاكاة في نفس الارتفاع بالظبط (22px)،
     فمفيش أي تكلفة على تخطيط الشاشات. الضغط عليه بيفتح شيت التحديث،
     والشارة على تاب الإعدادات بتفضل الإشارة الدائمة. "لاحقًا" بيرجّع شريط المحاكاة. */
  function paintNote() {
    var n = document.getElementById('note');
    if (!n) return;
    /* مفيش شريط فوق الشاشة أصلاً: لا سطر بيقول إن ده ويب، ولا إشعار تحديث. */
    n.classList.remove('upd');
    n.removeAttribute('data-act');
    n.removeAttribute('role');
    n.removeAttribute('tabindex');
    n.textContent = '';
    n.style.display = 'none';
  }

  function applyLanguage() {
    SH = isEn() ? Object.assign({}, STR_AR, STR_EN) : STR_AR;
    OPERATORS = OP_SRC.map(function (o) {
      return { id: o.id, name: (o.labelKey && SH[o.labelKey]) || o.name, labelKey: o.labelKey };
    });
    var root = document.documentElement;
    root.lang = isEn() ? 'en' : 'ar';
    root.dir = isEn() ? 'ltr' : 'rtl';
  }

  function render(keepScroll) {
    applyLanguage();
    var r = route();
    /* حالة الاختبار لحظية على شاشة السرعة بس، زي remember في التطبيق: تخرج من الشاشة
       النتيجة تروح، فمش بترجع تلاقي رقم قديم قاعد كأنه قراية حالية. */
    if (r.name !== 'speed' && !speedState.phase) {
      speedState.card = false;
      speedState.outcome = null;
    }
    var key = r.name + '/' + (r.param || '') + '/' + (r.param2 || '');
    if (view.key !== key) beginLoad(key);
    var screen = document.getElementById('screen');
    var nav = document.getElementById('nav');
    var html = view.phase === 'loading' ? skeleton(r) : (view.phase === 'error' ? errorState() : screenFor(r));
    if (state.sheet && view.phase === 'ready') html += sheet(state.sheet);
    var kept = keepScroll ? screen.scrollTop : 0;
    screen.innerHTML = html;
    screen.classList.toggle('home', r.name === 'usage');
    /* شاشة الحدود زرها بيتثبت تحت المحتوى، مش بيسيب فراغ تحته. */
    screen.classList.toggle('pin', r.name === 'limits');
    nav.innerHTML = navBar(r.name);
    paintNote();
    /* مراحل اختبار السرعة بتعيد الرسم من غير ما الشاشة تنط لفوق. */
    screen.scrollTop = kept;
    var slider = document.getElementById('limitSlider');
    if (slider) paintSlider(slider);
  }

  function paintSlider(el) {
    var pct = (Number(el.value) / Number(el.max)) * 100;
    /* السلايدر نفسه بيتقلب مع الاتجاه، فالملوّن بيمشي من الحافة اللي الرقم بيبدأ منها. */
    var to = isEn() ? 'to right' : 'to left';
    el.style.background = 'linear-gradient(' + to + ', var(--blue) ' + pct + '%, var(--line) ' + pct + '%)';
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
    if (act === 'lang-sheet') { state.sheet = 'lang'; render(); return; }
    if (act === 'lang-pick') {
      LANG = el.dataset.v === 'en' ? 'en' : 'ar';
      state.lang = LANG; state.sheet = null; save(); render(); return;
    }
    if (act === 'cal-prev') {
      var cp = state.cal || { y: CAL_TODAY.y, m: MONTH_INDEX };
      var pd = new Date(cp.y, cp.m - 1, 1);
      state.cal = { y: pd.getFullYear(), m: pd.getMonth() }; render(); return;
    }
    if (act === 'cal-next') {
      var cn = state.cal || { y: CAL_TODAY.y, m: MONTH_INDEX };
      var nd = new Date(cn.y, cn.m + 1, 1);
      var limit = new Date(CAL_TODAY.y, CAL_TODAY.m, CAL_TODAY.d).getTime() + 31 * 86400000;
      if (nd.getTime() <= limit) state.cal = { y: nd.getFullYear(), m: nd.getMonth() };
      render(); return;
    }
    if (act === 'cal-day') {
      var cd = state.cal || { y: CAL_TODAY.y, m: MONTH_INDEX };
      state.range = 'custom';
      state.customDay = Number(el.dataset.v);
      state.customMonth = cd.m;
      state.customYear = cd.y;
      state.sheet = null; save(); render(); return;
    }
    if (act === 'net') { state.net = el.dataset.v; save(); render(); return; }
    if (act === 'retry') { demoCleared = true; beginLoad(view.key); render(); return; }
    if (act === 'back') { if (history.length > 1) history.back(); else go('usage'); return; }
    if (act === 'range') {
      /* زي HomeScreen.kt: الشريحة السادسة بتفتح التقويم بس، والمدى بيتغيّر لما يوم يتختار.
         والإلغاء بيرجّع المدى اللي كان، مش بيسيب الشريحة مضغوطة على مدى مش مختار. */
      if (el.dataset.v === 'custom') { openCalendar(); return; }
      state.range = el.dataset.v;
      save(); render(); return;
    }
    if (act === 'all-apps') { go('usage', 'apps'); return; }
    if (act === 'open-app') { go('app', el.dataset.id); return; }

    if (act === 'toggle') {
      var id = el.dataset.id;
      var cur = state.modes[id] || 'allowed';
      state.modes[id] = cur === 'allowed' ? 'always' : 'allowed';
      save(); render(); return;
    }
    if (act === 'status') {
      /* زي nextMode(): دائمًا ← في الخلفية ← مسموح ← دائمًا. التطبيق بيلف، مش بيفتح شيت. */
      var mid = el.dataset.id;
      var m0 = state.modes[mid] || 'allowed';
      state.modes[mid] = m0 === 'always' ? 'background' : (m0 === 'background' ? 'allowed' : 'always');
      save(); render(); return;
    }
    if (act === 'pro-toggle') { state.proOn = !state.proOn; save(); render(); return; }
    if (act === 'expired-toggle') { state.expiredOn = !state.expiredOn; save(); render(); return; }
    if (act === 'sheet-close') {
      if (e.target.closest('.sheet') && !e.target.closest('[data-act="sheet-close"]')) return;
      state.sheet = null; render(); return;
    }
    if (act === 'mode') {
      state.modes[el.dataset.id] = el.dataset.v; state.sheet = null; save(); render(); return;
    }

    if (act === 'limit-slider') return;
    if (act === 'limit-scope') { state.limits.scope = el.dataset.v; save(); render(); return; }
    if (act === 'threshold') { state.limits.threshold = Number(el.dataset.v); save(); render(); return; }
    if (act === 'save-limit') {
      /* زي setAppLimit: الحد بيتحفظ للتطبيق المختار. مفيش حذف، لأن التطبيق مفيهوش حذف. */
      if (state.limits.scope === 'app') state.limits.othersMb[state.limits.appId] = state.limits.appMb;
      savedFlash = true; save(); render();
      setTimeout(function () { savedFlash = false; render(); }, 2500);
      return;
    }
    if (act === 'limit-app') {
      // اختيار التطبيق لسه مش في التصميم كشيت؛ الصف بيفتح شيت الأوضاع في شاشة الحظر بس.
      return;
    }

    /* الباقات: شركة ← عائلة ← باقات، والمسار في الهاش عشان الرجوع يشتغل. */
    if (act === 'plan-op') {
      state.plan.operatorId = el.dataset.id; state.confirmed = false; save();
      location.hash = '#plans/' + el.dataset.id; return;
    }
    if (act === 'plan-fam') { location.hash = '#plans/' + el.dataset.op + '/' + el.dataset.fam; return; }
    if (act === 'plan-up') { location.hash = '#' + el.dataset.to; return; }
    if (act === 'pkg') {
      var pk = allPkgs().filter(function (x) { return x.id === el.dataset.id; })[0];
      if (!pk || pkgMb(pk) == null) return;      // مفيش رقم ميجا في الكتالوج = مش باقة جيجا
      state.plan.mb = pkgMb(pk); state.plan.pkgId = pk.id; state.plan.customName = null;
      state.confirmed = false; save(); render(); return;
    }
    if (act === 'custom') { state.customOpen = !state.customOpen; render(); return; }
    if (act === 'custom-save') {
      var nameEl = document.getElementById('cusName');
      var mbEl = document.getElementById('cusMb');
      var typed = mbEl ? mbEl.value.replace(/[^\d]/g, '') : '';
      var mb = typed ? parseInt(typed, 10) : state.plan.mb;
      state.plan.mb = mb;
      state.plan.pkgId = 'custom';
      state.plan.customName = nameEl && nameEl.value.trim() ? nameEl.value.trim().slice(0, 40) : null;
      state.confirmed = false; state.customOpen = false; save(); render(); return;
    }
    if (act === 'confirm-plan') { state.confirmed = true; save(); render(); return; }

    if (act === 'pro') { state.proOpen = true; render(); return; }
    if (act === 'speed-run') {
      /* التطبيق بيمسح النتيجة القديمة أول ما تدوس، فالقوس بيرجع لحالته قبل الكارت. */
      speedState.outcome = null;
      /* التطبيق: لو مفيش نت، فشل فورًا من غير كارت. وغير كده الكارت الأول، على كل وصلة. */
      if (speedLink() === 'none') {
        speedState.outcome = { ok: false, reason: 'speed_fail_offline' };
        speedState.card = false;
        render(true); return;
      }
      speedState.card = true;
      render(true); return;
    }
    if (act === 'speed-small') { runSpeedTest('light', false); return; }
    if (act === 'speed-full') { runSpeedTest('full', speedLink() === 'metered'); return; }
    if (act === 'speed-cancel') { speedState.card = false; render(true); return; }
  });

  if (DARKQ && DARKQ.addEventListener) {
    DARKQ.addEventListener('change', function () { render(); });
  }

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset && el.dataset.act === 'limit-slider') {
      var isMonth = state.limits.scope === 'month';
      if (isMonth) state.limits.monthMb = Number(el.value) * 1000; else state.limits.appMb = Number(el.value) * 1000;
      var lim = (isMonth ? state.limits.monthMb : state.limits.appMb) / 1000;
      paintSlider(el);
      var used = isMonth ? round1(F.usedGb || 0) : (appOf(state.limits.appId) || APPS[2]).gb;
      var pct = lim > 0 ? Math.round((used / lim) * 100) : 0;
      var card = el.closest('.screen').querySelector('.used');
      if (card) {
        card.querySelector('.pct').textContent = pct + '%';
        card.querySelector('.track i').style.width = Math.min(100, pct) + '%';
        card.querySelector('.foot .now').textContent = (SH.limits_used_line_gb || '%1$s من %2$s')
          .replace('%1$s', gb(used)).replace('%2$s', lim + ' ' + unitAr('GB'));
        card.querySelector('.foot .left').textContent = (SH.limits_remaining || 'متبقي %1$s %2$s')
          .replace('%1$s', gb(Math.max(0, lim - used))).replace('%2$s', unitAr('GB'));
      }
      var heroNum = el.closest('.screen').querySelector('.hero .num');
      if (heroNum) heroNum.textContent = limitNumber(lim * 1000);
      var heroUnit = el.closest('.screen').querySelector('.hero .unit');
      if (heroUnit) heroUnit.textContent = limitUnit(lim * 1000);
      var typedEl = el.closest('.screen').querySelector('#typedMb');
      if (typedEl) typedEl.value = intFmt(lim * 1000);
      save();
      return;
    }
    if (el.dataset && el.dataset.act === 'limit-typed') {
      var tdig = el.value.replace(/[^\d]/g, '').slice(0, 6);
      var typedNum = tdig ? parseInt(tdig, 10) : 0;
      var mb = Math.min(30000, Math.max(1, typedNum || 1));
      /* التطبيق بيرجّع الرقم المحدود في الخانة، مش بيسيبه مكتوب غلط. */
      if (String(typedNum) !== tdig || typedNum !== mb) el.value = intFmt(mb);
      var tm = state.limits.scope === 'month';
      if (tm) state.limits.monthMb = mb; else state.limits.appMb = mb;
      var tlim = mb / 1000;
      var tused = tm ? round1(F.usedGb || 0) : (appOf(state.limits.appId) || APPS[2]).gb;
      var tpct = tlim > 0 ? Math.round((tused / tlim) * 100) : 0;
      var sc = el.closest('.screen');
      var hero = sc.querySelector('.hero .num'), hunit = sc.querySelector('.hero .unit');
      if (hero) hero.textContent = limitNumber(mb);
      if (hunit) hunit.textContent = limitUnit(mb);
      var slider = sc.querySelector('input[type=range]');
      if (slider) { slider.value = Math.min(Number(slider.max), tlim); paintSlider(slider); }
      var usedCard = sc.querySelector('.used');
      if (usedCard) {
        usedCard.querySelector('.pct').textContent = tpct + '%';
        usedCard.querySelector('.track i').style.width = Math.min(100, tpct) + '%';
        usedCard.querySelector('.foot .now').textContent =
          (SH.limits_used_line_gb || '%1$s من %2$s').replace('%1$s', gb(tused) + ' جيجا')
            .replace('%2$s', limitNumber(mb) + ' ' + limitUnit(mb));
        usedCard.querySelector('.foot .left').textContent =
          (SH.limits_remaining || 'متبقي %1$s %2$s').replace('%1$s', gb(Math.max(0, tlim - tused)))
            .replace('%2$s', unitAr('GB'));
      }
      save();
      return;
    }
    if (el.dataset && el.dataset.act === 'renewal-day') {
      var dd = el.value.replace(/[^\d]/g, '').slice(0, 2);
      var dn = dd ? parseInt(dd, 10) : 0;
      state.plan.renewalDay = Math.min(31, Math.max(1, dn || 1));
      state.confirmed = false;
      save();
      return;
    }
    if (el.dataset && el.dataset.act === 'mb') {
      var digits = el.value.replace(/[^\d]/g, '');
      state.plan.mb = digits ? parseInt(digits, 10) : 0;
      /* الرقم اللي بيكتبه بإيده مش الباقة اللي اختارها من الكتالوج. */
      state.plan.pkgId = null; state.plan.customName = null;
      state.confirmed = false;
      save();
      var cap = el.closest('.screen').querySelector('.caption');
      if (cap) cap.textContent = (SH.plans_size_conversion || '%1$s ميجا = %2$s جيجا')
        .replace('%1$s', intFmt(state.plan.mb)).replace('%2$s', gb(state.plan.mb / 1000));
    }
  });

  document.addEventListener('blur', function (e) {
    if (e.target && e.target.id === 'mbInput') render();
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target.closest('[data-act]');
    if (!el || el.tagName === 'BUTTON' || el.tagName === 'INPUT') return;
    e.preventDefault();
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
