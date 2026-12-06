// node tools/record.mjs <url> <outDir> <durationMs> — يصور الشاشة من كروم بالـCDP ويحفظ فريمات.
// كل فريم صورة كاملة 780×1688 (سكيل 2×)، والكود بعدها بيجمعهم فيديو بـffmpeg.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] || 'http://127.0.0.1:8130/index.html?tour=1';
const outDir = process.argv[3] || '/tmp/frames';
const durationMs = Number(process.argv[4] || 30000);
const PORT = 9333;
const INTERVAL = 400;

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const chrome = spawn('google-chrome', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/chrome-rec',
  '--window-size=390,844', 'about:blank'
], { stdio: 'ignore' });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function targets() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await r.json();
      const page = list.find(t => t.type === 'page');
      if (page) return page;
    } catch (e) {}
    await sleep(250);
  }
  throw new Error('chrome did not expose a page target');
}

const page = await targets();
const ws = new WebSocket(page.webSocketDebuggerUrl);
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
});
function send(method, params = {}) {
  return new Promise((res) => { const id = ++seq; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
}
await new Promise(r => ws.addEventListener('open', r, { once: true }));

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.navigate', { url });
await sleep(1800);

const start = Date.now();
let n = 0;
while (Date.now() - start < durationMs) {
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  if (shot && shot.data) {
    n++;
    fs.writeFileSync(path.join(outDir, `frame_${String(n).padStart(4, '0')}.png`), Buffer.from(shot.data, 'base64'));
  }
  const wait = INTERVAL - ((Date.now() - start) % INTERVAL);
  await sleep(wait > 0 ? wait : INTERVAL);
}
console.log(`captured ${n} frames over ${((Date.now() - start) / 1000).toFixed(1)}s -> ${outDir}`);
ws.close();
chrome.kill('SIGKILL');
process.exit(0);
