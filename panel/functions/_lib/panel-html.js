// Generated from panel-src/panel.html by scripts/build-panel.mjs - do not edit by hand.
export const PANEL_HTML = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>So Mega — لوحة التحكم<\/title>
<style>
  :root { color-scheme: dark; --bg:#0e1116; --panel:#161b22; --line:#253040; --text:#e6edf3; --muted:#93a1b3; --accent:#3b82f6; --ok:#1f9d55; --warn:#b45309; --err:#b91c1c; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--text); font:15px/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }
  header { display:flex; align-items:center; gap:12px; padding:14px 18px; border-bottom:1px solid var(--line); background:var(--panel); }
  header h1 { font-size:17px; margin:0; font-weight:600; }
  header .spacer { flex:1; }
  main { max-width:980px; margin:0 auto; padding:20px 16px 60px; }
  .card { background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:18px; margin-bottom:18px; }
  .card h2 { font-size:15px; margin:0 0 14px; font-weight:600; color:var(--muted); letter-spacing:.3px; }
  label { display:block; font-size:13px; color:var(--muted); margin:10px 0 4px; }
  input, select, textarea, button { font:inherit; }
  input, select, textarea { width:100%; background:#0b0f14; border:1px solid var(--line); color:var(--text); border-radius:8px; padding:9px 11px; }
  textarea { min-height:70px; resize:vertical; }
  .row { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
  .row3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px; }
  button { background:var(--accent); color:#fff; border:0; border-radius:8px; padding:10px 16px; cursor:pointer; font-weight:600; }
  button.ghost { background:transparent; border:1px solid var(--line); color:var(--text); font-weight:500; }
  button:disabled { opacity:.5; cursor:not-allowed; }
  .tabs { display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap; }
  .tabs button { background:transparent; border:1px solid var(--line); color:var(--muted); font-weight:500; }
  .tabs button.on { background:var(--accent); border-color:var(--accent); color:#fff; }
  .msg { border-radius:8px; padding:10px 12px; margin:12px 0; font-size:13.5px; display:none; }
  .msg.show { display:block; }
  .msg.ok { background:rgba(31,157,85,.14); border:1px solid rgba(31,157,85,.5); }
  .msg.err { background:rgba(185,28,28,.14); border:1px solid rgba(185,28,28,.5); }
  .msg.warn { background:rgba(180,83,9,.14); border:1px solid rgba(180,83,9,.5); }
  .mono { font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:12.5px; word-break:break-all; direction:ltr; text-align:left; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { text-align:right; padding:8px 6px; border-bottom:1px solid var(--line); vertical-align:top; }
  th { color:var(--muted); font-weight:500; }
  .muted { color:var(--muted); font-size:13px; }
  .hide { display:none !important; }
  .pill { display:inline-block; border:1px solid var(--line); border-radius:999px; padding:2px 9px; font-size:12px; color:var(--muted); }
  .pill.ok { color:#7ee2b8; border-color:rgba(31,157,85,.6); }
  .code { background:#0b0f14; border:1px dashed var(--accent); border-radius:8px; padding:12px; margin-top:10px; }
  .flex { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
  pre { background:#0b0f14; border:1px solid var(--line); border-radius:8px; padding:10px; overflow:auto; max-height:280px; margin:6px 0; }
<\/style>
<\/head>
<body>
<header>
  <h1>So Mega — لوحة التحكم<\/h1>
  <span class="pill" id="key-state">المفتاح مقفول<\/span>
  <span class="spacer"><\/span>
  <button class="ghost hide" id="btn-logout">خروج<\/button>
<\/header>
<main>
  <div class="msg" id="msg"><\/div>

  <section id="view-boot" class="card"><p class="muted">جارٍ التحميل…<\/p><\/section>

  <section id="view-setup" class="card hide">
    <h2>إعداد أول مرة<\/h2>
    <p class="muted">إيميل وكلمة مرور ورقم تحقق تختاره بنفسك. كلمة المرور دي كمان أساس تشفير مفتاح التوقيع، والسيرفر مش هيشوفها.<\/p>
    <label>الإيميل<\/label><input type="email" id="setup-email" autocomplete="username">
    <label>كلمة المرور (12 حرف على الأقل)<\/label><input type="password" id="setup-pass" autocomplete="new-password">
    <label>تأكيد كلمة المرور<\/label><input type="password" id="setup-pass2" autocomplete="new-password">
    <div class="flex" style="margin-top:14px"><button id="btn-setup">التالي<\/button><\/div>
  <\/section>

  <section id="view-pin" class="card hide">
    <h2>رقم التحقق<\/h2>
    <p class="muted">من 6 لـ 12 رقم، هتكتبه مع الإيميل وكلمة المرور كل مرة تدخل. بيتخزن كـ هاش بس، مفيش حد يقدر يقراه.<\/p>
    <label>الرقم<\/label><input type="password" id="pin-1" inputmode="numeric" autocomplete="new-password">
    <label>تأكيد الرقم<\/label><input type="password" id="pin-2" inputmode="numeric" autocomplete="new-password">
    <div class="flex" style="margin-top:14px"><button id="btn-pin-set">حفظ<\/button><\/div>
  <\/section>

  <section id="view-kit" class="card hide">
    <h2>كيت الاسترداد<\/h2>
    <p class="muted">مفتاح إعادة الضبط الرئيسي بيظهر مرة واحدة بس. لو نسيت الرقم أو كلمة المرور، ده الطريق الوحيد ترجع بيه من غير تدخّل مننا. نزّله واحفظه، ومش هيتعرض تاني.<\/p>
    <div class="code" id="kit-key"><\/div>
    <div class="flex" style="margin-top:14px">
      <button id="btn-kit-download">تنزيل الكيت<\/button>
      <button class="ghost" id="btn-kit-copy">نسخ المفتاح<\/button>
      <button id="btn-kit-next">حفظته، كمّل<\/button>
    <\/div>
  <\/section>

  <section id="view-login" class="card hide">
    <h2>دخول<\/h2>
    <label>الإيميل<\/label><input type="email" id="login-email" autocomplete="username">
    <label>كلمة المرور<\/label><input type="password" id="login-pass" autocomplete="current-password">
    <div class="flex" style="margin-top:14px"><button id="btn-login">التالي<\/button><\/div>
    <p class="muted" style="margin-top:12px"><a href="#" id="link-reset">نسيت الرقم؟ استخدم مفتاح إعادة الضبط<\/a><\/p>
  <\/section>

  <section id="view-pin-login" class="card hide">
    <h2>رقم التحقق<\/h2>
    <label>الرقم<\/label><input type="password" id="login-pin" inputmode="numeric" autocomplete="off">
    <div class="flex" style="margin-top:14px"><button id="btn-pin-verify">دخول<\/button><\/div>
    <p class="muted" style="margin-top:12px" id="lockout-note"><\/p>
  <\/section>

  <section id="view-reset" class="card hide">
    <h2>إعادة ضبط<\/h2>
    <p class="muted">إيميل + كلمة المرور + مفتاح إعادة الضبط الرئيسي، وبعدها تحدد رقم جديد وكلمة مرور جديدة. مفاتيح الاسترداد القديمة تتلغي وتطلع جديدة.<\/p>
    <label>الإيميل<\/label><input type="email" id="reset-email" autocomplete="username">
    <label>كلمة المرور<\/label><input type="password" id="reset-pass" autocomplete="current-password">
    <label>مفتاح إعادة الضبط<\/label><input type="text" id="reset-key" autocomplete="off">
    <label>الرقم الجديد (6+)<\/label><input type="password" id="reset-pin" inputmode="numeric" autocomplete="off">
    <label>كلمة المرور الجديدة (12+)<\/label><input type="password" id="reset-newpass" autocomplete="new-password">
    <div class="flex" style="margin-top:14px"><button id="btn-reset">إعادة الضبط<\/button><\/div>
  <\/section>

  <div id="view-app" class="hide">
    <div class="tabs">
      <button data-tab="config" class="on">الإعدادات<\/button>
      <button data-tab="licences">التراخيص<\/button>
      <button data-tab="key">مفتاح التوقيع<\/button>
      <button data-tab="audit">السجل<\/button>
    <\/div>

    <section id="tab-config">
      <div class="card">
        <h2>بيانات التطبيق<\/h2>
        <div class="row3">
          <div><label>آخر إصدار (رقم)<\/label><input id="c-latestVersionCode" type="number" min="0"><\/div>
          <div><label>آخر إصدار (اسم)<\/label><input id="c-latestVersionName" type="text"><\/div>
          <div><label>أقل إصدار مسموح<\/label><input id="c-minVersionCode" type="number" min="0"><\/div>
        <\/div>
        <p class="muted">أقل إصدار مسموح لو أكبر من صفر بيوقف التطبيق عند المستخدم لحد ما يحدّث. سيبه صفر إلا لو ده مقصود.<\/p>
      <\/div>

      <div class="card">
        <h2>التجربة والسعر<\/h2>
        <div class="row3">
          <div><label>أيام التجربة<\/label><input id="c-trialDays" type="number" min="0"><\/div>
          <div><label>حد التجربة<\/label><select id="c-trialEnforced"><option value="true">مفعّل<\/option><option value="false">موقوف<\/option><\/select><\/div>
          <div><label>مدة الكاش (ثواني)<\/label><input id="c-cacheSeconds" type="number" min="0"><\/div>
        <\/div>
        <div class="row3">
          <div><label>السعر (بالقرش)<\/label><input id="c-proPriceMinor" type="number" min="0"><\/div>
          <div><label>العملة<\/label><input id="c-proCurrency" type="text" maxlength="3"><\/div>
          <div><label>نص السعر المعروض<\/label><input id="c-proPriceLabel" type="text"><\/div>
        <\/div>
        <label>رقم التواصل (واتساب)<\/label>
        <input id="c-proContactUrl" type="text">
        <p class="muted">لازم يبدأ بـ https:// — ده اللينك اللي التطبيق بيفتحه للتواصل والاشتراك.<\/p>
      <\/div>

      <div class="card">
        <h2>إعلان / عرض داخل التطبيق<\/h2>
        <div class="row3">
          <div><label>ظهور الإعلان<\/label><select id="c-noticeEnabled"><option value="false">مقفول<\/option><option value="true">مفتوح<\/option><\/select><\/div>
          <div><label>من (اختياري)<\/label><input id="c-noticeStartsAt" type="text" placeholder="2026-12-10T00:00:00Z"><\/div>
          <div><label>إلى (اختياري)<\/label><input id="c-noticeEndsAt" type="text" placeholder="2026-12-20T00:00:00Z"><\/div>
        <\/div>
        <label>العنوان<\/label><input id="c-noticeTitle" type="text">
        <label>النص<\/label><textarea id="c-noticeBody"><\/textarea>
        <label>لينك (اختياري)<\/label><input id="c-noticeUrl" type="text" placeholder="https://…">
        <div class="flex" style="margin-top:16px">
          <button id="btn-save-config">حفظ الإعدادات<\/button>
          <button class="ghost" id="btn-reload-config">إعادة تحميل<\/button>
          <span class="muted" id="config-updated"><\/span>
        <\/div>
      <\/div>

      <div class="card">
        <h2>اللي التطبيق بيقراه دلوقتي<\/h2>
        <p class="muted">نفس اللي بيرجع من <span class="mono">/api/v1/config<\/span><\/p>
        <pre class="mono" id="config-published"><\/pre>
      <\/div>
    <\/section>

    <section id="tab-licences" class="hide">
      <div class="card">
        <h2>إصدار كود برو<\/h2>
        <p class="muted">الكود بيتوقّع في المتصفح بمفتاحك الخاص، وبيتحفظ في القاعدة الهاش بتاعه بس.<\/p>
        <div class="row3">
          <div><label>الوحدة<\/label>
            <select id="l-unit">
              <option value="3" selected>شهر<\/option>
              <option value="4">سنة<\/option>
              <option value="2">أسبوع<\/option>
              <option value="1">يوم<\/option>
            <\/select>
          <\/div>
          <div><label>العدد (1–99)<\/label><input id="l-count" type="number" min="1" max="99" value="1"><\/div>
          <div><label>ملاحظة (لمين وليه)<\/label><input id="l-note" type="text"><\/div>
        <\/div>
        <div class="flex" style="margin-top:16px"><button id="btn-issue">إصدار الكود<\/button><\/div>
        <div id="licence-out" class="code hide">
          <div class="muted">الكود بيظهر هنا مرة واحدة. انسخه وابعته لصاحبه.<\/div>
          <div class="mono" id="licence-code" style="margin:10px 0; font-size:13px"><\/div>
          <div class="muted" id="licence-expiry"><\/div>
          <div class="flex" style="margin-top:10px"><button class="ghost" id="btn-copy-code">نسخ الكود<\/button><\/div>
        <\/div>
      <\/div>
      <div class="card">
        <h2>التراخيص الصادرة<\/h2>
        <table>
          <thead><tr><th>السيريال<\/th><th>الوحدة<\/th><th>العدد<\/th><th>الإصدار<\/th><th>الانتهاء<\/th><th>ملاحظة<\/th><th><\/th><\/tr><\/thead>
          <tbody id="licence-rows"><\/tbody>
        <\/table>
      <\/div>
    <\/section>

    <section id="tab-key" class="hide">
      <div class="card">
        <h2>مفتاح التوقيع<\/h2>
        <p class="muted">المفتاح الخاص بيتشفّر في المتصفح بمفتاح مشتق من كلمة مرورك، والسيرفر بيحفظ النسخة المشفّرة بس. التوقيع بيحصل هنا بعد ما تفتح المفتاح.<\/p>
        <div id="key-none">
          <p class="msg warn show">مفيش مفتاح توقيع متخزن. ولّده دلوقتي — ده مفتاح ECDSA P-256 للأكواد بس، ومنفصل تمامًا عن مفتاح توقيع الـ APK.<\/p>
          <p class="muted">لو المفتاح ده ضاع، الأكواد اللي اتوقّعت بيه مش هتتحقق في التطبيق. مفتاح الـ APK مالوش علاقة بالمفتاح ده ومش بيتبعت للسيرفر ولا للمتصفح.<\/p>
          <div class="flex" style="margin-top:12px">
            <button id="btn-genkey">توليد مفتاح التوقيع<\/button>
          <\/div>
        <\/div>
        <div id="key-have" class="hide">
          <label>المفتاح العام — Base64 لـ PUBLIC_KEY_B64 جوه التطبيق<\/label>
          <pre class="mono" id="pub-b64"><\/pre>
          <label>PEM<\/label>
          <pre class="mono" id="pub-pem"><\/pre>
          <label>JWK<\/label>
          <pre class="mono" id="pub-jwk"><\/pre>
          <div class="flex" style="margin-top:10px">
            <button class="ghost" id="btn-copy-pub">نسخ المفتاح العام<\/button>
            <button class="ghost" id="btn-backup">تنزيل النسخة المشفّرة<\/button>
          <\/div>
          <label>فتح المفتاح بكلمة المرور (لو مش مفتوح)<\/label>
          <div class="row">
            <input type="password" id="unlock-pass" placeholder="كلمة المرور">
            <button id="btn-unlock">فتح<\/button>
          <\/div>
          <p class="muted" id="key-meta"><\/p>
        <\/div>
      <\/div>
      <div class="card">
        <h2>تغيير كلمة المرور<\/h2>
        <div class="row">
          <div><label>كلمة المرور الحالية<\/label><input type="password" id="pw-current" autocomplete="current-password"><\/div>
          <div><label>الجديدة (12+)<\/label><input type="password" id="pw-new" autocomplete="new-password"><\/div>
        <\/div>
        <div class="flex" style="margin-top:14px"><button id="btn-change-pw">تغيير<\/button><\/div>
        <p class="muted">التغيير بيعيد تشفير مفتاح التوقيع تحت الكلمة الجديدة، ومحتاج المفتاح يكون مفتوح هنا.<\/p>
      <\/div>
      <div class="card">
        <h2>تغيير رقم التحقق<\/h2>
        <div class="row">
          <div><label>كلمة المرور الحالية<\/label><input type="password" id="pinpw-current" autocomplete="current-password"><\/div>
          <div><label>الرقم الجديد (6+)<\/label><input type="password" id="pin-new" inputmode="numeric" autocomplete="off"><\/div>
        <\/div>
        <div class="flex" style="margin-top:14px"><button id="btn-change-pin">تغيير الرقم<\/button><\/div>
        <p class="muted">بيطلع مفتاح إعادة ضبط جديد مرة واحدة، والقديم يتلغي.<\/p>
        <div class="code hide" id="kit-key-2"><\/div>
      <\/div>
    <\/section>

    <section id="tab-audit" class="hide">
      <div class="card">
        <h2>آخر الأحداث<\/h2>
        <table><thead><tr><th>الوقت<\/th><th>الحدث<\/th><th>تفاصيل<\/th><\/tr><\/thead><tbody id="audit-rows"><\/tbody><\/table>
      <\/div>
    <\/section>
  <\/div>
<\/main>
<script>
/* So Mega Pro code format.
   payload 12 bytes || ECDSA P-256/SHA-256 signature raw r||s (64) = 76 bytes,
   Crockford base32 (no I L O U), 122 data chars + 1 check char = 123, grouped in fives. */
(function (global) {
  'use strict';

  var ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  var EPOCH_MS = Date.UTC(2020, 0, 1); // 2020-01-01T00:00:00Z
  var DAY_MS = 86400000;
  var UNIT_DAY = 1, UNIT_WEEK = 2, UNIT_MONTH = 3, UNIT_YEAR = 4;

  function b64uToBytes(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function bytesToB64(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }

  /* Days since 2020-01-01 UTC for a moment in time. */
  function dayIndex(ms) {
    return Math.floor((ms - EPOCH_MS) / DAY_MS);
  }

  function makePayload(unit, count, issuedDay, serial) {
    var b = new Uint8Array(12);
    b[0] = 0x01;                       // ver
    b[1] = 0x01;                       // kid
    b[2] = 0x01;                       // product: Pro
    b[3] = unit & 0xff;
    b[4] = count & 0xff;
    b[5] = (issuedDay >> 16) & 0xff;   // issued, days since 2020-01-01 UTC
    b[6] = (issuedDay >> 8) & 0xff;
    b[7] = issuedDay & 0xff;
    b.set(serial, 8);                  // serial, 4 bytes
    return b;
  }

  function readPayload(bytes) {
    return {
      ver: bytes[0],
      kid: bytes[1],
      product: bytes[2],
      unit: bytes[3],
      count: bytes[4],
      issuedDay: (bytes[5] << 16) | (bytes[6] << 8) | bytes[7],
      serial: [bytes[8], bytes[9], bytes[10], bytes[11]]
    };
  }

  /* ECDSA signatures arrive DER-encoded; the code carries raw r||s. */
  function derToRaw(der) {
    var i = 0;
    if (der[i++] !== 0x30) throw new Error('bad DER');
    var len = der[i++];
    if (len & 0x80) {
      var n = len & 0x7f; len = 0;
      for (var k = 0; k < n; k++) len = (len << 8) | der[i++];
    }
    var out = new Uint8Array(64);
    for (var part = 0; part < 2; part++) {
      if (der[i++] !== 0x02) throw new Error('bad DER');
      var l = der[i++];
      if (l & 0x80) {
        var m = l & 0x7f; l = 0;
        for (var j = 0; j < m; j++) l = (l << 8) | der[i++];
      }
      var v = der.subarray(i, i + l); i += l;
      while (v.length > 32 && v[0] === 0) v = v.subarray(1);
      if (v.length > 32) throw new Error('bad DER integer');
      out.set(v, part * 32 + (32 - v.length));
    }
    return out;
  }

  function rawToDer(raw) {
    var parts = [raw.subarray(0, 32), raw.subarray(32, 64)];
    var body = [];
    parts.forEach(function (p) {
      var start = 0;
      while (start < p.length - 1 && p[start] === 0) start++;
      var int = Array.prototype.slice.call(p.subarray(start));
      if (int[0] & 0x80) int.unshift(0);
      body.push(0x02, int.length); body = body.concat(int);
    });
    return new Uint8Array([0x30, body.length].concat(body));
  }

  async function signPayload(privateKey, payload) {
    var out = new Uint8Array(await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' }, privateKey, payload));
    // WebCrypto returns raw r||s; some engines hand back DER, so take both.
    if (out.length === 64) return out;
    return derToRaw(out);
  }

  async function verifyPayload(publicKey, payload, raw) {
    try {
      return await crypto.subtle.verify(
        { name: 'ECDSA', hash: 'SHA-256' }, publicKey, raw, payload);
    } catch (e) { return false; }
  }

  function encodeCode(bytes76) {
    var v = 0n;
    for (var i = 0; i < bytes76.length; i++) v = (v << 8n) | BigInt(bytes76[i]);
    v <<= 2n; // 608 bits into 610: the last two bits of the code are zero
    var digits = new Array(122);
    for (var k = 121; k >= 0; k--) { digits[k] = Number(v & 31n); v >>= 5n; }
    var sum = 0;
    for (var d = 0; d < 122; d++) sum += digits[d];
    var text = ALPHABET[sum % 32] + digits.map(function (x) { return ALPHABET[x]; }).join('');
    return text.match(/.{1,5}/g).join('-');
  }

  function valueOfChar(ch) {
    if (ch === 'O') return 0;
    if (ch === 'I' || ch === 'L') return 1;
    if (ch === 'U') return -1;
    return ALPHABET.indexOf(ch);
  }

  /* Reads a pasted code back to its 76 bytes; null when anything is off. */
  function decodeCode(text) {
    var clean = String(text).replace(/[\\s\\-\\u2013\\u2014]/g, '').toUpperCase();
    if (clean.length !== 123) return null;
    var digits = [], sum = 0;
    for (var i = 1; i < 123; i++) {
      var d = valueOfChar(clean[i]);
      if (d < 0) return null;
      digits.push(d); sum += d;
    }
    if (valueOfChar(clean[0]) !== sum % 32) return null;
    var v = 0n;
    for (var k = 0; k < digits.length; k++) v = (v << 5n) | BigInt(digits[k]);
    if ((v & 3n) !== 0n) return null;
    v >>= 2n;
    var out = new Uint8Array(76);
    for (var j = 75; j >= 0; j--) { out[j] = Number(v & 255n); v >>= 8n; }
    if (v !== 0n) return null;
    return out;
  }

  /* The instant the licence ends: the signed issue date plus count x unit,
     months and years counted on the calendar and clamped like java.util.Calendar. */
  function expiryMs(unit, count, issuedDay) {
    var base = EPOCH_MS + issuedDay * DAY_MS;
    if (unit === UNIT_DAY) return base + count * DAY_MS;
    if (unit === UNIT_WEEK) return base + count * 7 * DAY_MS;
    var months = unit === UNIT_MONTH ? count : count * 12;
    var d = new Date(base);
    var y = d.getUTCFullYear(), m = d.getUTCMonth(), day = d.getUTCDate();
    var t = m + months;
    var ny = y + Math.floor(t / 12);
    var nm = ((t % 12) + 12) % 12;
    var daysInMonth = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
    return Date.UTC(ny, nm, Math.min(day, daysInMonth));
  }

  /* base64 SubjectPublicKeyInfo for the app's PUBLIC_KEY_B64 constant. */
  function spkiBase64(jwk) {
    var x = b64uToBytes(jwk.x), y = b64uToBytes(jwk.y);
    var head = [0x30, 0x59, 0x30, 0x13, 0x06, 0x07, 0x2a, 0x86, 0x48, 0xce, 0x3d, 0x02, 0x01,
                0x06, 0x08, 0x2a, 0x86, 0x48, 0xce, 0x3d, 0x03, 0x01, 0x07,
                0x03, 0x42, 0x00, 0x04];
    var out = new Uint8Array(head.length + 64);
    out.set(head, 0); out.set(x, head.length); out.set(y, head.length + 32);
    return bytesToB64(out);
  }

  function pemFromSpkiBase64(b64) {
    var lines = b64.match(/.{1,64}/g) || [];
    return '-----BEGIN PUBLIC KEY-----\\n' + lines.join('\\n') + '\\n-----END PUBLIC KEY-----\\n';
  }

  async function generateKeyPair() {
    var pair = await crypto.subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    var privJwk = await crypto.subtle.exportKey('jwk', pair.privateKey);
    var pubJwk = await crypto.subtle.exportKey('jwk', pair.publicKey);
    return { privateJwk: privJwk, publicJwk: pubJwk };
  }

  async function importPrivateJwk(jwk) {
    return crypto.subtle.importKey('jwk',
      { kty: 'EC', crv: 'P-256', d: jwk.d, x: jwk.x, y: jwk.y, ext: true },
      { name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']);
  }

  async function importPublicJwk(jwk) {
    return crypto.subtle.importKey('jwk',
      { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, ext: true },
      { name: 'ECDSA', namedCurve: 'P-256' }, true, ['verify']);
  }

  var api = {
    ALPHABET: ALPHABET, EPOCH_MS: EPOCH_MS, DAY_MS: DAY_MS,
    UNIT_DAY: UNIT_DAY, UNIT_WEEK: UNIT_WEEK, UNIT_MONTH: UNIT_MONTH, UNIT_YEAR: UNIT_YEAR,
    dayIndex: dayIndex, makePayload: makePayload, readPayload: readPayload,
    derToRaw: derToRaw, rawToDer: rawToDer, signPayload: signPayload, verifyPayload: verifyPayload,
    encodeCode: encodeCode, decodeCode: decodeCode, expiryMs: expiryMs,
    spkiBase64: spkiBase64, pemFromSpkiBase64: pemFromSpkiBase64,
    generateKeyPair: generateKeyPair, importPrivateJwk: importPrivateJwk, importPublicJwk: importPublicJwk,
    b64uToBytes: b64uToBytes, bytesToB64: bytesToB64
  };

  global.SoMegaPro = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

<\/script>

<script>
(function () {
  'use strict';
  var P = window.SoMegaPro;
  var segs = location.pathname.split('/').filter(Boolean);
  var SLUG = segs[1] || '';
  var API = '/panel/api/' + SLUG;
  var KDF_ITERATIONS = 310000;
  var UNIT_NAMES = { 1: 'day', 2: 'week', 3: 'month', 4: 'year' };
  var UNIT_LABEL = { 1: 'يوم', 2: 'أسبوع', 3: 'شهر', 4: 'سنة' };
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  var SETUP_SECRET = new URLSearchParams(location.search).get('setup') || '';
  var state = {
    challenge: '',
    email: '',
    masterKey: '',
    pendingPassword: '',
    key: null,
    privateKey: null,
    publicKey: null,
    password: null
  };

  function $(id) { return document.getElementById(id); }
  function show(id, on) { $(id).classList.toggle('hide', !on); }
  function msg(text, kind) {
    var el = $('msg');
    el.textContent = text || '';
    el.className = 'msg' + (text ? ' show ' + (kind || 'ok') : '');
  }

  function b64url(buf) {
    var bytes = new Uint8Array(buf), s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
  }
  function fromB64url(str) {
    var b = str.replace(/-/g, '+').replace(/_/g, '/');
    return Uint8Array.from(atob(b), function (c) { return c.charCodeAt(0); });
  }
  function randomBytes(n) {
    var b = new Uint8Array(n);
    crypto.getRandomValues(b);
    return b;
  }
  function toHex(buf) {
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  async function sha256Hex(text) {
    return toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  }
  function isoDay(ms) {
    var d = new Date(ms), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getUTCFullYear() + '-' + p(d.getUTCMonth() + 1) + '-' + p(d.getUTCDate());
  }
  function arabicDate(ms) {
    var d = new Date(ms);
    return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }
  function durationText(unit, count) {
    if (count === 1) return 'شهر واحد'.replace('شهر', UNIT_LABEL[unit]);
    if (count === 2) return UNIT_LABEL[unit] + 'ين';
    return count + ' ' + UNIT_LABEL[unit];
  }

  async function deriveKey(password, salt, iterations) {
    var base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: iterations },
      base,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encryptPrivateKey(jwk, password) {
    var salt = randomBytes(16), iv = randomBytes(12);
    var key = await deriveKey(password, salt, KDF_ITERATIONS);
    var ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, new TextEncoder().encode(JSON.stringify(jwk)));
    return {
      ciphertext: b64url(ct),
      iv: b64url(iv),
      kdfSalt: b64url(salt),
      kdfIterations: KDF_ITERATIONS,
      alg: 'AES-GCM-256/PBKDF2-SHA256'
    };
  }

  async function decryptPrivateKey(blob, password) {
    var key = await deriveKey(password, fromB64url(blob.kdfSalt), blob.kdfIterations);
    var plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64url(blob.iv) }, key, fromB64url(blob.ciphertext));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  async function api(action, opts) {
    opts = opts || {};
    var headers = { 'content-type': 'application/json' };
    var res = await fetch(API + '/' + action, {
      method: opts.method || 'GET',
      headers: headers,
      credentials: 'same-origin',
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    var data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    if (!res.ok) {
      if (res.status === 401 && ['session', 'config', 'licences', 'key', 'audit', 'password', 'pin'].indexOf(action) >= 0) {
        renderLogin();
      }
      var err = new Error((data && (data.error || (data.errors && data.errors.join('; ')))) || ('HTTP ' + res.status));
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  function setKeyState(on) {
    $('key-state').textContent = on ? 'المفتاح مفتوح' : 'المفتاح مقفول';
    $('key-state').className = 'pill' + (on ? ' ok' : '');
  }

  var AUTH_VIEWS = ['view-setup', 'view-pin', 'view-kit', 'view-login', 'view-pin-login', 'view-reset'];
  function renderOnly(id) {
    show('view-boot', id === 'view-boot');
    show('view-app', id === 'view-app');
    AUTH_VIEWS.forEach(function (v) { show(v, v === id); });
    $('btn-logout').classList.toggle('hide', id !== 'view-app');
  }
  function renderBoot() { renderOnly('view-boot'); }
  function renderSetup() { renderOnly('view-setup'); }
  function renderPin() { renderOnly('view-pin'); }
  function renderKit() { renderOnly('view-kit'); }
  function renderLogin() { renderOnly('view-login'); }
  function renderPinLogin() { renderOnly('view-pin-login'); }
  function renderReset() { renderOnly('view-reset'); }
  function renderApp() { renderOnly('view-app'); }

  // ---- config --------------------------------------------------------------
  function fillConfigForm(c) {
    $('c-latestVersionCode').value = c.latestVersionCode;
    $('c-latestVersionName').value = c.latestVersionName;
    $('c-minVersionCode').value = c.minVersionCode;
    $('c-trialDays').value = c.trialDays;
    $('c-trialEnforced').value = String(!!c.trialEnforced);
    $('c-cacheSeconds').value = c.cacheSeconds;
    $('c-proPriceMinor').value = c.proPriceMinor;
    $('c-proCurrency').value = c.proCurrency;
    $('c-proPriceLabel').value = c.proPriceLabel;
    $('c-proContactUrl').value = c.proContactUrl;
    $('c-noticeEnabled').value = String(!!c.noticeEnabled);
    $('c-noticeTitle').value = c.noticeTitle || '';
    $('c-noticeBody').value = c.noticeBody || '';
    $('c-noticeUrl').value = c.noticeUrl || '';
    $('c-noticeStartsAt').value = c.noticeStartsAt || '';
    $('c-noticeEndsAt').value = c.noticeEndsAt || '';
  }

  function readConfigForm() {
    return {
      schemaVersion: 1,
      cacheSeconds: Number($('c-cacheSeconds').value),
      latestVersionCode: Number($('c-latestVersionCode').value),
      latestVersionName: $('c-latestVersionName').value.trim(),
      minVersionCode: Number($('c-minVersionCode').value),
      trialDays: Number($('c-trialDays').value),
      trialEnforced: $('c-trialEnforced').value === 'true',
      proPriceMinor: Number($('c-proPriceMinor').value),
      proCurrency: $('c-proCurrency').value.trim().toUpperCase(),
      proPriceLabel: $('c-proPriceLabel').value.trim(),
      proContactUrl: $('c-proContactUrl').value.trim(),
      noticeEnabled: $('c-noticeEnabled').value === 'true',
      noticeTitle: $('c-noticeTitle').value,
      noticeBody: $('c-noticeBody').value,
      noticeUrl: $('c-noticeUrl').value.trim() || null,
      noticeStartsAt: $('c-noticeStartsAt').value.trim() || null,
      noticeEndsAt: $('c-noticeEndsAt').value.trim() || null
    };
  }

  async function loadConfig() {
    var data = await api('config');
    fillConfigForm(data.config);
    $('config-published').textContent = JSON.stringify(data.published, null, 2);
    $('config-updated').textContent = 'آخر تحديث: ' + (data.updatedAt || '—');
  }

  async function saveConfig() {
    msg('');
    try {
      var data = await api('config', { method: 'PUT', body: { config: readConfigForm() } });
      $('config-published').textContent = JSON.stringify(data.published, null, 2);
      await loadConfig();
      msg('تم الحفظ. التطبيق هيقرا القيم دي بعد ما الكاش يخلص.', 'ok');
    } catch (e) {
      msg('مش اتحفظ: ' + e.message, 'err');
    }
  }

  // ---- key -----------------------------------------------------------------
  function publicJwkOf(jwk) {
    return { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, ext: true };
  }

  async function adoptPrivateJwk(jwk, blobInfo) {
    state.privateKey = await P.importPrivateJwk(jwk);
    state.publicKey = await P.importPublicJwk(jwk);
    var pubB64 = P.spkiBase64(jwk);
    $('pub-b64').textContent = pubB64;
    $('pub-pem').textContent = P.pemFromSpkiBase64(pubB64);
    $('pub-jwk').textContent = JSON.stringify(publicJwkOf(jwk), null, 2);
    setKeyState(true);
  }

  async function loadKey() {
    var data = await api('key');
    state.key = data.key;
    if (!data.key) {
      show('key-none', true); show('key-have', false);
      setKeyState(false);
      return;
    }
    show('key-none', false); show('key-have', true);
    $('key-meta').textContent = 'اتخزن: ' + data.key.createdAt + ' — آخر تحديث: ' + data.key.updatedAt;
    if (data.key.publicJwk) {
      var jwk = JSON.parse(data.key.publicJwk);
      $('pub-b64').textContent = P.spkiBase64(jwk);
      $('pub-pem').textContent = P.pemFromSpkiBase64(P.spkiBase64(jwk));
      $('pub-jwk').textContent = JSON.stringify(jwk, null, 2);
    }
    setKeyState(!!state.privateKey);
  }

  async function autoUnlock() {
    if (!state.key || !state.password) return false;
    try {
      var jwk = await decryptPrivateKey(state.key, state.password);
      await adoptPrivateJwk(jwk);
      return true;
    } catch (e) {
      return false;
    }
  }

  async function unlockKey() {
    var pw = $('unlock-pass').value || state.password;
    if (!pw) { msg('اكتب كلمة المرور.', 'warn'); return; }
    try {
      var jwk = await decryptPrivateKey(state.key, pw);
      state.password = pw;
      await adoptPrivateJwk(jwk);
      msg('المفتاح اتفتح في التاب ده.', 'ok');
    } catch (e) {
      msg('كلمة المرور مش مظبوطة.', 'err');
    }
  }

  async function storeKey(jwk, note) {
    if (!state.password) { msg('محتاج كلمة المرور عشان نشفّر المفتاح. اكتبها في خانة فتح المفتاح.', 'warn'); return; }
    var blob = await encryptPrivateKey(jwk, state.password);
    blob.publicJwk = JSON.stringify(publicJwkOf(jwk));
    await api('key', { method: 'PUT', body: { key: blob } });
    await loadKey();
    await adoptPrivateJwk(jwk);
    msg(note, 'ok');
  }

  async function generateKey() {
    if (!state.password) { msg('اكتب كلمة المرور الأول في خانة فتح المفتاح.', 'warn'); return; }
    if (state.key && !confirm('توليد مفتاح جديد معناه إن التطبيق لازم يتحط فيه المفتاح العام الجديد قبل أي كود جديد. تكمل؟')) return;
    var pair = await P.generateKeyPair();
    await storeKey(pair.privateJwk, 'اتولد مفتاح جديد. المفتاح العام تحت — لازم يتحط في التطبيق.');
  }

  async function changePassword() {
    var current = $('pw-current').value, next = $('pw-new').value;
    if (!current || !next) { msg('اكتب كلمة المرور الحالية والجديدة.', 'warn'); return; }
    if (next.length < 12) { msg('كلمة المرور الجديدة 12 حرف على الأقل.', 'warn'); return; }
    var blob = null;
    if (state.privateKey) {
      var jwk = await crypto.subtle.exportKey('jwk', state.privateKey);
      blob = await encryptPrivateKey(jwk, next);
      blob.publicJwk = state.key ? state.key.publicJwk : JSON.stringify(publicJwkOf(jwk));
    }
    try {
      if (blob) await api('key', { method: 'PUT', body: { key: blob } });
      var data = await api('password', { method: 'POST', body: { currentPassword: current, newPassword: next } });
      state.token = data.token;
      state.password = next;
      sessionStorage.setItem('sm_token', data.token);
      $('pw-current').value = ''; $('pw-new').value = '';
      msg('اتغيرت كلمة المرور.', 'ok');
      await loadKey();
    } catch (e) {
      msg('مش اتغيرت: ' + e.message, 'err');
    }
  }

  // ---- licences ------------------------------------------------------------
  async function issueLicence() {
    if (!state.privateKey || !state.publicKey) { msg('افتح مفتاح التوقيع الأول.', 'warn'); return; }
    var unit = Number($('l-unit').value);
    var count = Number($('l-count').value);
    if (!(count >= 1 && count <= 99)) { msg('العدد من 1 لـ 99.', 'err'); return; }
    var issuedDay = P.dayIndex(Date.now());
    var serial = crypto.getRandomValues(new Uint8Array(4));
    var payload = P.makePayload(unit, count, issuedDay, serial);
    var sig = await P.signPayload(state.privateKey, payload);
    var bytes = new Uint8Array(76);
    bytes.set(payload); bytes.set(sig, 12);
    var code = P.encodeCode(bytes);
    var okSig = await P.verifyPayload(state.publicKey, payload, sig);
    var back = P.decodeCode(code);
    if (!okSig || !back || back.length !== 76 || back[0] !== 1 || back[2] !== 1) {
      msg('الكود الجديد مش عدّى الفحص الذاتي، مش هيتعرض.', 'err');
      return;
    }
    var expiryMs = P.expiryMs(unit, count, issuedDay);
    try {
      await api('licences', {
        method: 'POST',
        body: {
          code: code,
          unit: UNIT_NAMES[unit],
          count: count,
          serial: toHex(serial).toUpperCase(),
          issuedAt: isoDay(P.EPOCH_MS + issuedDay * P.DAY_MS),
          expiryAt: isoDay(expiryMs),
          note: $('l-note').value.trim() || null
        }
      });
      $('licence-code').textContent = code;
      $('licence-expiry').textContent = 'بينتهي في ' + arabicDate(expiryMs) + ' · ' + isoDay(expiryMs) + ' (UTC) — المدة: ' + durationText(unit, count);
      $('licence-out').classList.remove('hide');
      $('l-note').value = '';
      await loadLicences();
      try { await navigator.clipboard.writeText(code); } catch (e) {}
    } catch (e) {
      msg('مش اتصدر: ' + e.message, 'err');
    }
  }

  async function loadLicences() {
    var data = await api('licences');
    var rows = $('licence-rows');
    rows.innerHTML = '';
    (data.licences || []).forEach(function (l) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td class="mono">' + l.serial + '<\/td><td>' + (UNIT_LABEL[{ day: 1, week: 2, month: 3, year: 4 }[l.unit]] || l.unit) +
        '<\/td><td>' + l.count + '<\/td><td class="mono">' + l.issued_at + '<\/td><td class="mono">' + (l.expiry_at || '—') +
        '<\/td><td>' + (l.note || '') + '<\/td><td><\/td>';
      var btn = document.createElement('button');
      btn.className = 'ghost';
      btn.textContent = 'حذف';
      btn.onclick = function () {
        if (!confirm('حذف السجل؟ الكود نفسه مش هيتوقف.')) return;
        api('licences?id=' + encodeURIComponent(l.id), { method: 'DELETE' }).then(loadLicences);
      };
      tr.lastChild.appendChild(btn);
      rows.appendChild(tr);
    });
  }

  async function loadAudit() {
    var data = await api('audit');
    var rows = $('audit-rows');
    rows.innerHTML = '';
    (data.events || []).forEach(function (e) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td class="mono">' + e.ts + '<\/td><td>' + e.action + '<\/td><td class="muted">' + (e.detail || '') + '<\/td>';
      rows.appendChild(tr);
    });
  }

  async function loadAll() {
    await loadConfig();
    await loadKey();
    await autoUnlock();
    await loadLicences();
    await loadAudit();
  }

  async function boot() {
    renderBoot();
    if (!SLUG) { return; }
    try {
      await api('session');
      renderApp();
      await loadAll();
      return;
    } catch (e) {
      if (e.status !== 401) { msg('تعذر التحميل: ' + e.message, 'err'); }
    }
    try {
      var st = await api('setup-state');
      if (st && st.open) {
        if (SETUP_SECRET) { renderSetup(); }
        else { renderLogin(); msg('الإعداد محتاج لينك الإعداد الخاص.', 'warn'); }
        return;
      }
    } catch (e2) {}
    renderLogin();
  }

  function showKit(key, targetId) {
    state.masterKey = key || '';
    var el = $(targetId || 'kit-key');
    el.textContent = state.masterKey;
    el.classList.remove('hide');
  }

  function downloadKit() {
    var text = 'So Mega - مفتاح إعادة الضبط الرئيسي\\n' +
      'الإيميل: ' + (state.email || '') + '\\n' +
      'المفتاح: ' + state.masterKey + '\\n' +
      'اتحفظ في: ' + new Date().toISOString() + '\\n\\n' +
      'لو نسيت رقم التحقق أو كلمة المرور: افتح لينك اللوحة، اختار "نسيت الرقم؟"، واكتب الإيميل وكلمة المرور والمفتاح ده.\\n' +
      'لو ضاع المفتاح ده كمان: اللوحة بتتعاد من لينك إعداد جديد، وملف النسخة الاحتياطية لمفتاح التوقيع بيرجّع القدرة على التوقيع.\\n';
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'somega-recovery-kit.txt';
    a.click();
  }

  $('btn-setup').onclick = async function () {
    var email = ($('setup-email').value || '').trim();
    var p1 = $('setup-pass').value, p2 = $('setup-pass2').value;
    if (!email) { msg('اكتب الإيميل.', 'err'); return; }
    if (p1.length < 12) { msg('كلمة المرور 12 حرف على الأقل.', 'err'); return; }
    if (p1 !== p2) { msg('كلمتين المرور مش زي بعض.', 'err'); return; }
    try {
      var data = await api('setup', { method: 'POST', body: { email: email, password: p1, setupSecret: SETUP_SECRET } });
      state.challenge = data.challenge;
      state.email = email;
      state.pendingPassword = p1;
      renderPin();
    } catch (e) {
      msg(e.status === 404 ? 'لينك الإعداد مش صالح أو اتستخدم قبل كده.' : 'مش اتحفظ: ' + e.message, 'err');
    }
  };

  $('btn-pin-set').onclick = async function () {
    var a = ($('pin-1').value || '').trim(), b = ($('pin-2').value || '').trim();
    if (a.length < 6) { msg('الرقم 6 أرقام على الأقل.', 'err'); return; }
    if (a !== b) { msg('الرقمين مش زي بعض.', 'err'); return; }
    try {
      var data = await api('pin/set', { method: 'POST', body: { challenge: state.challenge, pin: a } });
      state.password = state.pendingPassword;
      state.pendingPassword = '';
      showKit(data.masterResetKey, 'kit-key');
      renderKit();
    } catch (e) {
      msg('مش اتحفظ: ' + e.message, 'err');
    }
  };

  $('btn-kit-copy').onclick = function () { navigator.clipboard.writeText(state.masterKey); msg('اتنسخ.', 'ok'); };
  $('btn-kit-download').onclick = function () { downloadKit(); };
  $('btn-kit-next').onclick = async function () {
    renderApp();
    await loadAll();
    try {
      if (!state.key) { await generateKey(); }
      msg('تم. مفتاح التوقيع اتولد — نزّل النسخة الاحتياطية المشفّرة من تاب المفتاح.', 'ok');
    } catch (e) { msg('المفتاح مش اتولد: ' + e.message, 'err'); }
  };

  $('btn-login').onclick = async function () {
    var email = ($('login-email').value || '').trim();
    var pw = $('login-pass').value;
    try {
      var data = await api('login', { method: 'POST', body: { email: email, password: pw } });
      state.challenge = data.challenge;
      state.email = email;
      state.pendingPassword = pw;
      $('lockout-note').textContent = '';
      renderPinLogin();
    } catch (e) {
      msg(e.status === 401 ? 'الإيميل أو كلمة المرور غلط.' : 'مش قدر يدخل: ' + e.message, 'err');
    }
  };

  $('btn-pin-verify').onclick = async function () {
    var pin = ($('login-pin').value || '').trim();
    if (pin.length < 6) { msg('الرقم 6 أرقام على الأقل.', 'err'); return; }
    try {
      await api('login/verify', { method: 'POST', body: { challenge: state.challenge, pin: pin } });
      state.password = state.pendingPassword;
      state.pendingPassword = '';
      renderApp();
      await loadAll();
    } catch (e) {
      if (e.status === 429 && e.data && e.data.lockedFor) {
        $('lockout-note').textContent = 'مقفول مؤقتًا. جرّب بعد ' + Math.ceil(e.data.lockedFor / 60) + ' دقيقة.';
        msg('محاولات كتير غلط — قفل 15 دقيقة.', 'err');
      } else {
        msg(e.status === 401 ? 'الرقم غلط.' : 'مش قدر يدخل: ' + e.message, 'err');
      }
    }
  };

  $('link-reset').onclick = function (ev) { ev.preventDefault(); msg(''); renderReset(); };

  $('btn-reset').onclick = async function () {
    var email = ($('reset-email').value || '').trim();
    var pass = $('reset-pass').value;
    var key = ($('reset-key').value || '').trim();
    var pin = ($('reset-pin').value || '').trim();
    var newPass = $('reset-newpass').value;
    if (!email || !pass || !key) { msg('كمّل الإيميل وكلمة المرور والمفتاح.', 'err'); return; }
    if (pin.length < 6) { msg('الرقم 6 أرقام على الأقل.', 'err'); return; }
    if (newPass.length < 12) { msg('كلمة المرور الجديدة 12 حرف على الأقل.', 'err'); return; }
    try {
      var data = await api('login/reset', { method: 'POST', body: { email: email, password: pass, masterResetKey: key, pin: pin, newPassword: newPass } });
      state.email = email;
      state.password = newPass;
      state.pendingPassword = '';
      showKit(data.masterResetKey, 'kit-key');
      renderKit();
      msg('اتعمل. ده مفتاح إعادة الضبط الجديد — احفظه، القديم اتلغى.', 'ok');
    } catch (e) {
      msg(e.status === 401 ? 'بيانات مش مظبوطة.' : 'مش اتعمل: ' + e.message, 'err');
    }
  };

  $('btn-change-pin').onclick = async function () {
    var pw = $('pinpw-current').value, pin = ($('pin-new').value || '').trim();
    if (pin.length < 6) { msg('الرقم 6 أرقام على الأقل.', 'err'); return; }
    try {
      var data = await api('pin', { method: 'POST', body: { currentPassword: pw, pin: pin } });
      showKit(data.masterResetKey, 'kit-key-2');
      msg('الرقم اتغير. احفظ مفتاح إعادة الضبط الجديد — القديم اتلغى.', 'ok');
    } catch (e) {
      msg(e.status === 401 ? 'كلمة المرور غلط.' : 'مش اتعمل: ' + e.message, 'err');
    }
  };

  $('btn-logout').onclick = async function () {
    try { await api('logout', { method: 'POST' }); } catch (e) {}
    state.privateKey = null; state.publicKey = null; state.password = null; state.key = null;
    setKeyState(false);
    renderLogin();
  };

  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('.tabs button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['config', 'licences', 'key', 'audit'].forEach(function (t) { show('tab-' + t, t === b.dataset.tab); });
    };
  });

  $('btn-save-config').onclick = saveConfig;
  $('btn-reload-config').onclick = function () { loadConfig().then(function () { msg('اتحدّث.', 'ok'); }); };
  $('btn-genkey').onclick = function () { generateKey().catch(function (e) { msg(e.message, 'err'); }); };
  $('btn-unlock').onclick = unlockKey;
  $('btn-change-pw').onclick = function () { changePassword().catch(function (e) { msg(e.message, 'err'); }); };
  $('btn-issue').onclick = function () { issueLicence().catch(function (e) { msg(e.message, 'err'); }); };
  $('btn-copy-pub').onclick = function () { navigator.clipboard.writeText($('pub-b64').textContent); msg('اتنسخ.', 'ok'); };
  $('btn-copy-code').onclick = function () { navigator.clipboard.writeText($('licence-code').textContent); msg('اتنسخ.', 'ok'); };
  $('btn-backup').onclick = function () {
    var blob = new Blob([JSON.stringify(state.key, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'somega-signing-key-encrypted.json';
    a.click();
  };

  boot();
})();

<\/script>
<\/body>
<\/html>
`;
