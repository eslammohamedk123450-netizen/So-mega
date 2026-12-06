// node tools/test-update.js — runs the shared vectors against the pure engine.
const fs = require('fs');
const path = require('path');
global.window = global;
require(path.join(__dirname, '..', 'engine', 'update.js'));
const vectors = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'shared', 'update-vectors.json'), 'utf8')).vectors;
let failed = 0;
for (const v of vectors) {
  const got = window.UpdateEngine.decide(v.current, v.latest).state;
  const ok = got === v.state;
  if (!ok) failed++;
  console.log((ok ? 'ok  ' : 'FAIL') + '  ' + JSON.stringify(v.current) + ' vs ' + JSON.stringify(v.latest) + ' -> ' + got + (ok ? '' : ' (expected ' + v.state + ')'));
}
console.log(failed ? failed + ' failed' : 'all ' + vectors.length + ' vectors pass');
process.exit(failed ? 1 : 0);
