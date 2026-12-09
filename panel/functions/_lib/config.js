export const CONTRACT_SCHEMA = 1;

export async function readConfigRow(db) {
  return db.prepare('SELECT * FROM config WHERE id = 1').first();
}

export function buildPayload(row) {
  return {
    schema: Number(row.schema_version),
    generatedAt: new Date().toISOString(),
    cacheSeconds: Number(row.cache_seconds),
    app: {
      latestVersionCode: Number(row.latest_version_code),
      latestVersionName: String(row.latest_version_name),
      minVersionCode: Number(row.min_version_code),
    },
    trial: { days: Number(row.trial_days), enforced: !!row.trial_enforced },
    pro: {
      priceMinor: Number(row.pro_price_minor),
      currency: String(row.pro_currency),
      priceLabel: String(row.pro_price_label),
      contactUrl: String(row.pro_contact_url),
    },
    notice: {
      enabled: !!row.notice_enabled,
      title: row.notice_title == null ? '' : String(row.notice_title),
      body: row.notice_body == null ? '' : String(row.notice_body),
      url: row.notice_url == null ? null : String(row.notice_url),
      startsAt: row.notice_starts_at == null ? null : String(row.notice_starts_at),
      endsAt: row.notice_ends_at == null ? null : String(row.notice_ends_at),
    },
  };
}

const isInt = (v) => typeof v === 'number' && Number.isFinite(v) && Math.floor(v) === v;
const isHttpsUrl = (v) => {
  if (typeof v !== 'string' || !v.trim()) return false;
  try {
    const u = new URL(v.trim());
    return u.protocol === 'https:';
  } catch {
    return false;
  }
};
const isIso = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(v);

// Validates a panel-submitted config against the published contract. Every
// required field must be present and non-null; only the four documented fields
// may be null.
export function validateConfig(input) {
  const errors = [];
  const out = {};
  if (!input || typeof input !== 'object') return { ok: false, errors: ['body must be an object'] };

  const int = (key, min, max) => {
    const v = input[key];
    if (!isInt(v) || v < min || v > max) errors.push(`${key} must be an integer between ${min} and ${max}`);
    else out[key] = v;
  };
  const str = (key, maxLen, { allowEmpty = false } = {}) => {
    const v = input[key];
    if (typeof v !== 'string') errors.push(`${key} must be a string`);
    else if (!allowEmpty && !v.trim()) errors.push(`${key} must not be empty`);
    else if (v.length > maxLen) errors.push(`${key} must be at most ${maxLen} characters`);
    else out[key] = v;
  };
  const bool = (key) => {
    if (typeof input[key] !== 'boolean') errors.push(`${key} must be true or false`);
    else out[key] = input[key];
  };

  int('schemaVersion', 1, 1000);
  int('cacheSeconds', 0, 604800);
  int('latestVersionCode', 0, 1000000);
  str('latestVersionName', 40);
  int('minVersionCode', 0, 1000000);
  int('trialDays', 0, 3650);
  bool('trialEnforced');
  int('proPriceMinor', 0, 100000000);
  str('proCurrency', 8);
  str('proPriceLabel', 40);
  str('proContactUrl', 300);
  bool('noticeEnabled');
  str('noticeTitle', 120, { allowEmpty: true });
  str('noticeBody', 2000, { allowEmpty: true });
  bool('noticeActive');

  for (const key of ['noticeUrl', 'noticeStartsAt', 'noticeEndsAt']) {
    const v = input[key];
    if (v === null || v === undefined || v === '') out[key] = null;
    else if (key === 'noticeUrl') {
      if (!isHttpsUrl(v)) errors.push('noticeUrl must be an https URL or empty');
      else out[key] = v.trim();
    } else {
      if (!isIso(v)) errors.push(`${key} must be an ISO-8601 UTC timestamp (…Z) or empty`);
      else out[key] = v;
    }
  }

  if (out.proCurrency && !/^[A-Z]{3}$/.test(out.proCurrency)) errors.push('proCurrency must be a 3-letter code such as EGP');
  if (out.proContactUrl && !isHttpsUrl(out.proContactUrl)) errors.push('proContactUrl must be an https URL');
  if (out.noticeEnabled && !out.noticeTitle?.trim() && !out.noticeBody?.trim()) {
    errors.push('a notice needs a title or a body before it can be enabled');
  }
  if (out.noticeStartsAt && out.noticeEndsAt && Date.parse(out.noticeEndsAt) <= Date.parse(out.noticeStartsAt)) {
    errors.push('noticeEndsAt must be after noticeStartsAt');
  }
  if (typeof out.minVersionCode === 'number' && typeof out.latestVersionCode === 'number' && out.minVersionCode > out.latestVersionCode) {
    errors.push('minVersionCode cannot be higher than latestVersionCode');
  }

  return { ok: errors.length === 0, errors, value: out };
}
