// Generates functions/_lib/panel-html.js from panel-src/panel.html.
// Run: node scripts/build-panel.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const html = fs.readFileSync(path.join(root, 'panel-src/panel.html'), 'utf8');
const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/`/g, '\\`')
  .replace(/\$\{/g, '\\${')
  .replace(/<\//g, '<\\/');
const out = `// Generated from panel-src/panel.html by scripts/build-panel.mjs - do not edit by hand.\nexport const PANEL_HTML = \`${escaped}\`;\n`;
fs.writeFileSync(path.join(root, 'functions/_lib/panel-html.js'), out);
console.log('panel-html.js written', out.length, 'bytes');
