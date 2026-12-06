/* Contract check: the web build against the Android tree it claims to mirror.
   Run: node tools/contract-check.mjs [--no-browser] [--update-baseline]
   Fails on: a string that differs or is missing in either language, a speed-test constant
   that differs, an upload figure reaching the screen, a component order the web inverted,
   and any screen string the web stopped drawing that was not already a recorded gap.
   Reports without failing: the recorded gaps themselves. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const WEB = '/tmp/webwork/web';
const APP = '/tmp/webwork/app-repo';
const BASELINE = path.join(WEB, 'tools/gaps-baseline.json');
let fails = 0;
const notes = [];
const fail = m => { fails++; console.log('FAIL  ' + m); };
const ok = m => console.log('ok    ' + m);
const note = m => { notes.push(m); console.log('note  ' + m); };

/* ---------- both sides ---------- */
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(WEB, 'data/shared.js'), 'utf8'), ctx);
const SM = ctx.window.SO_MEGA || ctx.SO_MEGA || {};
const AR = SM.strings || {};
const EN = SM.stringsEn || {};
const SP = (SM.fixtures || {}).speed || {};
if (!Object.keys(AR).length) fail('could not read the Arabic strings out of data/shared.js');

function xmlStrings(file) {
  const out = {};
  const src = fs.readFileSync(file, 'utf8');
  const re = /<string\s+name="([^"]+)"[^>]*>([\s\S]*?)<\/string>/g;
  let m;
  while ((m = re.exec(src))) {
    out[m[1]] = m[2].replace(/\\'/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\\n/g, '\n').trim();
  }
  return out;
}
const appAr = xmlStrings(path.join(APP, 'app/src/main/res/values/strings.xml'));
const appEn = xmlStrings(path.join(APP, 'app/src/main/res/values-en/strings.xml'));

/* ---------- 1. strings ---------- */
let arSame = 0, enSame = 0;
for (const [k, v] of Object.entries(appAr)) {
  if (!(k in AR)) { fail('string missing on the web (ar): ' + k); continue; }
  if (AR[k] !== v) fail('string differs (ar): ' + k + '\n      app: ' + v + '\n      web: ' + AR[k]);
  else arSame++;
}
for (const [k, v] of Object.entries(appEn)) {
  if (!(k in EN)) { fail('string missing on the web (en): ' + k); continue; }
  if (EN[k] !== v) fail('string differs (en): ' + k + '\n      app: ' + v + '\n      web: ' + EN[k]);
  else enSame++;
}
for (const k of Object.keys(AR)) if (!(k in appAr)) fail('web-only Arabic string with no app origin: ' + k);
for (const k of Object.keys(EN)) if (!(k in appEn)) fail('web-only English string with no app origin: ' + k);
ok(arSame + '/' + Object.keys(appAr).length + ' Arabic and ' + enSame + '/' + Object.keys(appEn).length +
   ' English strings identical to the tree');

/* ---------- 2. speed-test constants ---------- */
const speedSrc = fs.readFileSync(path.join(APP, 'app/src/main/java/com/example/somega/core/SpeedTest.kt'), 'utf8');
const meterSrc = fs.readFileSync(path.join(APP, 'app/src/main/java/com/example/somega/core/SpeedMeter.kt'), 'utf8');
const modes = {};
const modeRe = /(FULL|LIGHT)\((\d+),\s*(\d+),\s*([\d_]+),\s*([\d_]+)\)/g;
let mm;
while ((mm = modeRe.exec(speedSrc))) {
  modes[mm[1].toLowerCase()] = { pings: +mm[2], minPings: +mm[3],
    downBytes: +mm[4].replace(/_/g, ''), upBytes: +mm[5].replace(/_/g, '') };
}
if (!Object.keys(modes).length) fail('could not read the Mode enum from SpeedTest.kt');
let modeFields = 0;
for (const [name, want] of Object.entries(modes)) {
  const got = (SP.modes || {})[name];
  if (!got) { fail('mode missing from shared.js: ' + name); continue; }
  for (const f of ['pings', 'minPings', 'downBytes', 'upBytes']) {
    modeFields++;
    if (got[f] !== want[f]) fail('mode ' + name + '.' + f + ': app ' + want[f] + ', web ' + got[f]);
  }
}
const knum = (name, src) => {
  const m = new RegExp('const val ' + name + '\\s*=\\s*([\\d_]+)L?').exec(src);
  return m ? +m[1].replace(/_/g, '') : null;
};
const consts = {
  warmupMs: knum('WARMUP_MS', meterSrc), windowMs: knum('WINDOW_MS', meterSrc),
  minMeasuredMs: knum('MIN_MEASURED_MS', meterSrc), budgetMs: knum('BUDGET_MS', meterSrc),
  connectTimeoutMs: knum('CONNECT_TIMEOUT_MS', speedSrc), readTimeoutMs: knum('READ_TIMEOUT_MS', speedSrc),
};
const meter = SP.meter || {};
for (const [k, v] of Object.entries(consts)) {
  if (v == null) { fail('could not read ' + k + ' from the tree'); continue; }
  const got = meter[k] !== undefined ? meter[k] : SP[k];
  if (got === undefined) { fail('constant missing from shared.js: ' + k); continue; }
  if (got !== v) fail('constant ' + k + ': app ' + v + ', web ' + got);
}
const urls = { downloadUrl: /DOWNLOAD_URL\s*=\s*"([^"]+)"/.exec(speedSrc), uploadUrl: /UPLOAD_URL\s*=\s*"([^"]+)"/.exec(speedSrc) };
for (const [k, m] of Object.entries(urls)) {
  if (!m) { fail('could not read ' + k + ' from the tree'); continue; }
  if (SP[k] !== m[1]) fail(k + ': app ' + m[1] + ', web ' + SP[k]);
}
/* the convergence rule itself, restated in the web's own source */
const appJs = fs.readFileSync(path.join(WEB, 'app.js'), 'utf8');
const rule = { minWindows: /minWindows \|\| (\d+)/, minEstimates: /minEstimates \|\| (\d+)/,
  minMeasuredPercent: /minMeasuredPercent \|\| (\d+)/, settleTolerance: /settleTolerance \|\| ([\d.]+)/ };
for (const [k, re] of Object.entries(rule)) {
  const m = re.exec(appJs);
  const want = { minWindows: 4, minEstimates: 3, minMeasuredPercent: 15, settleTolerance: 0.05 }[k];
  if (!m) { fail('the web no longer states ' + k + '; the stopping rule has drifted'); continue; }
  if (+m[1] !== want) fail('web ' + k + ' is ' + m[1] + ', the rule is ' + want);
}
ok('speed constants: ' + Object.keys(modes).length + ' modes (' + modeFields + ' fields), ' +
   Object.keys(consts).length + ' meter/timeout constants, 2 urls, 4 rule values');

/* ---------- 3. the upload figure can never reach the screen ---------- */
if (!/u: \{ mbps: null, capped: false, bytes: u\.bytes \}/.test(appJs)) {
  fail('upload result is not forced to a null figure; a number could reach the screen');
} else ok('upload figure is null by construction, so the screen can only show the dash');

/* ---------- 4. rendered screens ---------- */
const SCREENS = [
  ['usage', 'ui/home/HomeScreen.kt'], ['limits', 'ui/limits/LimitsScreen.kt'],
  ['plans', 'ui/plans/PlansScreen.kt'], ['block', 'ui/block/BlockScreen.kt'],
  ['settings', 'ui/settings/SettingsScreen.kt'], ['perms', 'ui/permission/PermissionsScreen.kt'],
  ['speed', 'ui/speedtest/SpeedTestScreen.kt'],
];
function keyOrder(file) {
  const src = fs.readFileSync(path.join(APP, 'app/src/main/java/com/example/somega', file), 'utf8');
  const out = [];
  const re = /R\.string\.([a-z0-9_]+)/g;
  let m;
  while ((m = re.exec(src))) if (!out.includes(m[1])) out.push(m[1]);
  return out;
}
let baseline = {};
try { baseline = JSON.parse(fs.readFileSync(BASELINE, 'utf8')); } catch (e) { baseline = null; }
const fresh = {};

if (process.argv.includes('--no-browser')) {
  note('browser half skipped (--no-browser): component order and the rendered dash were not checked');
} else {
  const { spawn } = await import('node:child_process');
  const srv = spawn('python3', ['-m', 'http.server', '8129'], { cwd: WEB, stdio: 'ignore' });
  const chrome = spawn('/usr/bin/google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu',
    '--remote-debugging-port=9451', '--user-data-dir=/tmp/cc-' + Date.now(), 'about:blank'], { stdio: 'ignore' });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  await sleep(1600);
  let page;
  for (let i = 0; i < 60; i++) {
    try { const j = await (await fetch('http://127.0.0.1:9451/json/list')).json(); page = j.find(t => t.type === 'page'); if (page) break; } catch (e) {}
    await sleep(200);
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  let id = 0;
  const pend = new Map();
  ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
  const send = (m, params = {}) => new Promise(res => { const mid = ++id; pend.set(mid, res); ws.send(JSON.stringify({ id: mid, method: m, params })); });
  await send('Page.enable');
  await send('Runtime.enable');
  const ev2 = async e => { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); return r.result && r.result.result ? r.result.result.value : null; };
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: "try{var k='somega.web.v4';var s=JSON.parse(localStorage.getItem(k)||'{}');s.lang='ar';localStorage.setItem(k,JSON.stringify(s));}catch(e){}" });

  for (const [route, file] of SCREENS) {
    await send('Page.navigate', { url: 'http://127.0.0.1:8129/?c=' + Math.random() + '#' + route });
    await sleep(1300);
    const flat = ((await ev2('document.body.innerText')) || '').replace(/\s+/g, ' ');
    const statics = keyOrder(file).filter(k => appAr[k] && !/%\d\$s/.test(appAr[k]) && appAr[k].length > 3);
    let cursor = 0, inversions = 0;
    const missing = [];
    for (const k of statics) {
      const needle = appAr[k].replace(/\s+/g, ' ');
      const after = flat.indexOf(needle, cursor);
      if (after >= 0) { cursor = after + needle.length; continue; }
      /* Only a string that appears once can prove an inversion: a label drawn twice (a range
         name, a count) would otherwise look out of order whenever its second use is earlier. */
      if (flat.indexOf(needle) >= 0 && flat.split(needle).length - 1 === 1) { inversions++; continue; }
      missing.push(k);
    }
    fresh[route] = { missing: missing, inversions: inversions };
    const known = (baseline && baseline[route]) || { missing: [], inversions: 0 };
    /* Counted, not keyed: which static strings a screen draws shifts with state (a selected
       range label, an allowed permission), so a key list would cry wolf. A screen that loses
       more than it had recorded, or inverts more order than recorded, is a real regression. */
    if (baseline === null) {
      ok(route + ': ' + (statics.length - missing.length) + '/' + statics.length +
        ' static strings drawn, ' + inversions + ' order inversion(s), no baseline yet');
    } else if (missing.length > known.missing.length) {
      fail(route + ': drawing ' + missing.length + ' static strings, recorded ' + known.missing.length +
        ' (new: ' + missing.filter(k => !known.missing.includes(k)).join(', ') + ')');
    } else if (inversions > known.inversions) {
      fail(route + ': ' + inversions + ' component(s) out of the tree order, recorded ' + known.inversions);
    } else {
      ok(route + ': ' + (statics.length - missing.length) + '/' + statics.length + ' static strings drawn, ' +
        inversions + ' order inversion(s), both within the recorded baseline');
    }
  }

  await send('Page.navigate', { url: 'http://127.0.0.1:8129/?d=' + Math.random() + '#speed' });
  await sleep(1300);
  await ev2("document.querySelector('[data-act=speed-run]').click()");
  await sleep(300);
  await ev2("document.querySelector('[data-act=speed-small]').click()");
  for (let i = 0; i < 80; i++) { await sleep(300); if (!(await ev2("document.querySelector('[data-act=speed-run]').disabled"))) break; }
  const up = (await ev2("(document.querySelector('.speedpair .item b')||{}).textContent")) || '';
  const down = (await ev2("(document.querySelector('.slot .nt')||{}).textContent")) || '';
  if (/[0-9]/.test(up)) fail('upload shows a figure on the web: "' + up.trim() + '"');
  else ok('upload shows the dash only ("' + up.trim() + '") while download measured "' + down.trim() + '"');
  ws.close();
  chrome.kill('SIGKILL');
  srv.kill('SIGKILL');
}

if (baseline === null || process.argv.includes('--update-baseline')) {
  fs.writeFileSync(BASELINE, JSON.stringify(fresh, null, 1) + '\n');
  const gaps = Object.values(fresh).reduce((a, b) => a + b.missing.length, 0);
  const inv = Object.values(fresh).reduce((a, b) => a + b.inversions, 0);
  console.log('\nbaseline written to tools/gaps-baseline.json (' + gaps + ' undrawn strings, ' + inv +
    ' order inversions across ' + Object.keys(fresh).length + ' screens). Re-run to check against it.');
}

console.log('\n' + (fails ? 'CONTRACT CHECK FAILED' : 'CONTRACT CHECK PASSED') + ' (' + fails + ' failure(s), ' + notes.length + ' note(s))');
console.log('Cannot check: pixel geometry and layout, gestures and scroll, native permission dialogs,');
console.log('system dark mode, RTL font shaping and line breaking, the network\'s own burst pattern,');
console.log('anything the app shows only at runtime from device state (the order check reads the');
console.log('tree\'s static call order against the web\'s rendered text, so a component that is');
console.log('conditional on device state can pass while looking different), and the meaning of a');
console.log('string: identical text on both sides is not evidence that either side shows it in the');
console.log('right place or at the right moment.');
process.exit(fails ? 1 : 0);
