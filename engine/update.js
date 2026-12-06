/* محرك التحديث — الجزء النقي المشترك.
   بيعرف نسخة التطبيق، ويقارنها بأحدث نسخة معروفة، ويقرر: فيه تحديث ولا لأ.
   مفيش شبكة هنا ومفيش تنزيل: ده الجزء اللي بيتشارك بين الويب وأندرويد.
   نفس الحالات بالظبط موجودة في UpdateEngine.kt، والاتنين بيتأكدوا من
   shared/update-vectors.json. القاعدة: رقم النسخة (code) هو الحكم الأول،
   والاسم (major.minor.patch) بيفصل لو الأرقام متساوية أو ناقصة. */
(function (global) {
  'use strict';

  function parse(text) {
    if (typeof text !== 'string') return null;
    var s = text.trim();
    if (!s) return null;
    var m = s.match(/^(\d+)\.(\d+)\.(\d+)(?:\s*\((\d+)\))?$/);
    if (!m) return null;
    return {
      major: parseInt(m[1], 10),
      minor: parseInt(m[2], 10),
      patch: parseInt(m[3], 10),
      code: m[4] === undefined ? null : parseInt(m[4], 10)
    };
  }

  function compareNames(a, b) {
    if (a.major !== b.major) return a.major < b.major ? -1 : 1;
    if (a.minor !== b.minor) return a.minor < b.minor ? -1 : 1;
    if (a.patch !== b.patch) return a.patch < b.patch ? -1 : 1;
    return 0;
  }

  function compare(current, latest) {
    if (current.code !== null && latest.code !== null && current.code !== latest.code) {
      return current.code < latest.code ? -1 : 1;
    }
    return compareNames(current, latest);
  }

  /* state: 'update-available' | 'up-to-date' | 'invalid' */
  function decide(currentText, latestText) {
    var current = parse(currentText);
    var latest = parse(latestText);
    if (!current || !latest) {
      return { state: 'invalid', current: currentText, latest: latestText };
    }
    var cmp = compare(current, latest);
    return {
      state: cmp < 0 ? 'update-available' : 'up-to-date',
      current: current,
      latest: latest
    };
  }

  global.UpdateEngine = { parse: parse, compare: compare, decide: decide };
})(typeof window !== 'undefined' ? window : globalThis);
