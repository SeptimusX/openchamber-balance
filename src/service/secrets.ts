const MIN_SECRET_LENGTH = 4;
const MAX_REGEX_SECRET_LENGTH = 128;

const SAFE_PROTOCOL_KEYS = new Set([
  'id', 'name', 'ok', 'plan', 'balance', 'detail', 'windows', 'updatedAt', 'stale',
  'error', 'fetchedAt', 'providers', 'relays', 'baseUrl', 'hasKey', 'providerId',
  'enabled', 'kind', 'custom', 'usage', 'configured', 'usedPercent', 'remainingPercent',
  'resetAt', 'resetAtText', 'valueLabel', 'planLabel', 'value', 'label', 'unit',
  'key', 'raw', 'data', 'method', 'authHeader', 'authScheme', 'headers', 'body', 'mapping',
  'balancePath', 'usedPath', 'limitPath', 'usedPercentPath', 'resetAtPath', 'planPath',
  'detailPath', 'windowLabel', 'hasCredential', 'isCustomConfig',
]);

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildMatcher = (secret: string): ((text: string) => string) => {
  if (secret.length <= MAX_REGEX_SECRET_LENGTH) {
    const pattern = new RegExp(Array.from(secret, (char) => {
      const encoded = [...Buffer.from(char)]
        .map((byte) => `%${byte.toString(16).padStart(2, '0').replace(/[a-f]/g, (hex) => `[${hex}${hex.toUpperCase()}]`)}`)
        .join('');
      return `(?:${escapeRegExp(char)}|${encoded}${char === ' ' ? '|\\+' : ''})`;
    }).join(''), 'g');
    return (text: string) => text.replace(pattern, '{key}');
  }
  const encoded = encodeURIComponent(secret);
  const formEncoded = encoded.replace(/%20/g, '+');
  const variants = [...new Set([secret, encoded, formEncoded, encoded.toLowerCase(), formEncoded.toLowerCase()])];
  return (text: string) => {
    let result = text;
    for (const variant of variants) {
      if (variant && result.includes(variant)) {
        result = result.split(variant).join('{key}');
      }
    }
    return result;
  };
};

export const sanitizeSecrets = <T>(value: T, secrets: Iterable<string>): T => {
  const values = [...new Set(secrets)]
    .filter((item) => typeof item === 'string' && item.length >= MIN_SECRET_LENGTH)
    .sort((a, b) => b.length - a.length);
  if (values.length === 0) return value;
  const matchers = values.map(buildMatcher);
  const numericSet = new Set(values);
  const redact = (text: string): string => matchers.reduce((result, fn) => fn(result), text);
  const visit = (entry: unknown): unknown => {
    if (typeof entry === 'string') return redact(entry);
    if (typeof entry === 'number' && numericSet.has(String(entry))) return null;
    if (Array.isArray(entry)) return entry.map(visit);
    if (entry && typeof entry === 'object') {
      return Object.fromEntries(Object.entries(entry).map(([key, item]) => [
        SAFE_PROTOCOL_KEYS.has(key) ? key : redact(key),
        visit(item),
      ]));
    }
    return entry;
  };
  return visit(value) as T;
};
