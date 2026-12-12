// Checks that the English and Urdu copy have exactly the same keys, and that
// no Urdu string was left in English. Run: npm test
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { en } = await vite.ssrLoadModule('/src/i18n/en.jsx');
  const { ur } = await vite.ssrLoadModule('/src/i18n/ur.jsx');
  let count = 0;
  const walk = (a, b, path) => {
    const plain = (v) => v && typeof v === 'object' && !v.$$typeof;
    if (plain(a)) {
      assert.ok(plain(b), `${path}: shape differs`);
      assert.deepEqual(Object.keys(b).sort(), Object.keys(a).sort(), `${path || 'root'}: keys differ`);
      for (const k of Object.keys(a)) walk(a[k], b[k], path ? `${path}.${k}` : k);
      return;
    }
    count++;
    assert.equal(typeof b === 'function', typeof a === 'function', `${path}: one side is a function`);
    if (typeof b === 'string') assert.match(b, /[\u0600-\u06ff]/, `${path}: not translated`);
  };
  walk(en, ur, '');
  console.log(`English and Urdu copy match: ${count} entries.`);
} finally {
  await vite.close();
}
