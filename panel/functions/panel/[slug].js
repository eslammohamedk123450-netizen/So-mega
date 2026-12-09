import { plainNotFound } from '../_lib/http.js';
import { timingSafeEqual } from '../_lib/hash.js';
import { PANEL_HTML } from '../_lib/panel-html.js';

// Panel shell. Served only when the path segment matches ADMIN_SLUG, a long
// random value held as a Pages secret. Anything else is a plain 404, and the
// shell itself is never exposed as a static asset.
export async function onRequest({ env, params }) {
  const expected = env.ADMIN_SLUG || '';
  const slug = String(params.slug || '');
  if (!expected || slug.length !== expected.length || !timingSafeEqual(slug, expected)) {
    return plainNotFound();
  }
  return new Response(PANEL_HTML, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'referrer-policy': 'no-referrer',
      'x-frame-options': 'DENY',
      'x-robots-tag': 'noindex, nofollow',
      'content-security-policy':
        "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    },
  });
}
