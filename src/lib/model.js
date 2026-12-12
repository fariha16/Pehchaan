// In-browser re-implementation of the trained scikit-learn pipeline:
//   TfidfVectorizer(analyzer='char_wb', ngram_range=(2,4)) -> L2 normalise -> LogisticRegression
// Weights come from public/model.json, which is the original project's
// model/model_export.json copied byte-for-byte.

// Relation markers common on Pakistani forms. When one is present, the
// marker itself tells us the person's gender, and everything after it is a
// father's or husband's name that would otherwise sway the model.
const RELATION_MARKERS = [
  { re: /\s(?:d\s*\/\s*o|daughter of|bint)\s/i, label: 'Female', marker: 'D/O' },
  { re: /\s(?:w\s*\/\s*o|wife of|zauja)\s/i, label: 'Female', marker: 'W/O' },
  { re: /\s(?:s\s*\/\s*o|son of)\s/i, label: 'Male', marker: 'S/O' },
];

// Titles and name-prefixes that carry no gender signal of their own, skipped
// when finding the given name for the second look.
const PREFIX = /^(muhammad|mohammad|muhammed|mohd|m\.|ghulam|abdul|syed|syeda|sayed|mst\.?|mrs?\.?|miss|dr\.?|malik|rana|chaudhry|ch\.?|mian|hafiz|haji|sheikh|rao|mir)$/i;

export function givenName(name) {
  const w = name.split(' ');
  let k = 0;
  while (k < w.length - 1 && PREFIX.test(w[k])) k++;
  return w.slice(0, k + 1).join(' ');
}

// Below this confidence on the full name, Pehchaan takes a second look at the
// given name alone (surnames are shared by both genders and can drag a read).
export const SECOND_LOOK_BELOW = 0.9;

export function cleanName(raw) {
  return String(raw ?? '')
    .replace(/[​-‍﻿]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function createModel(raw) {
  const index = new Map();
  raw.ngrams.forEach((g, i) => index.set(g, i));
  const { idf, coef, intercept, classes } = raw;
  const [minN, maxN] = raw.ngram_range;

  function ngrams(text) {
    const grams = [];
    const words = text.split(' ').filter(Boolean);
    for (const word of words) {
      const w = ' ' + word + ' ';
      for (let n = minN; n <= Math.min(maxN, w.length); n++) {
        for (let o = 0; o + n <= w.length; o++) grams.push(w.substring(o, o + n));
      }
    }
    return grams;
  }

  // Returns z (log-odds of classes[1] = Male) and, optionally, the
  // per-n-gram contribution to z so the UI can explain the read.
  function score(text, withParts) {
    const counts = new Map();
    for (const g of ngrams(text)) {
      if (index.has(g)) counts.set(g, (counts.get(g) || 0) + 1);
    }
    let z = intercept;
    const parts = withParts ? [] : null;
    if (counts.size) {
      let sumSq = 0;
      const vals = [];
      for (const [g, c] of counts) {
        const idx = index.get(g);
        const v = c * idf[idx];
        vals.push([g, idx, v]);
        sumSq += v * v;
      }
      const norm = Math.sqrt(sumSq) || 1;
      for (const [g, idx, v] of vals) {
        const contrib = coef[idx] * (v / norm);
        z += contrib;
        if (parts) parts.push({ gram: g, contrib });
      }
    }
    return { z, parts, known: counts.size };
  }

  function predict(rawName, { explain = false } = {}) {
    const name = cleanName(rawName);
    if (!name) return null;
    let own = name;
    let relation = null;
    const padded = ' ' + name + ' ';
    for (const m of RELATION_MARKERS) {
      const hit = padded.match(m.re);
      if (hit) {
        own = padded.slice(0, hit.index).trim() || name;
        relation = { marker: m.marker, label: m.label };
        break;
      }
    }
    let read = score(own.toLowerCase(), explain);
    let pFemale = 1 / (1 + Math.exp(read.z));
    let source = 'spelling';
    let readText = own;
    const given = givenName(own);
    if (Math.max(pFemale, 1 - pFemale) < SECOND_LOOK_BELOW && given !== own) {
      const g = score(given.toLowerCase(), explain);
      const gF = 1 / (1 + Math.exp(g.z));
      if (Math.max(gF, 1 - gF) >= SECOND_LOOK_BELOW) {
        read = g;
        pFemale = gF;
        source = 'given';
        readText = given;
      }
    }
    const { parts, known } = read;
    let label = pFemale > 0.5 ? classes[0] : classes[1];
    if (relation) {
      label = relation.label;
      pFemale = label === 'Female' ? 1 : 0;
      source = 'relation';
    }
    const confidence = Math.max(pFemale, 1 - pFemale);
    return {
      name,
      own,
      readText,
      label,
      pFemale,
      confidence,
      source,
      relation,
      known,
      parts: parts ? topParts(parts) : null,
    };
  }

  return { predict, size: raw.ngrams.length };
}

function topParts(parts) {
  // Positive contrib pushes towards Male, negative towards Female.
  return parts
    .filter((p) => Math.abs(p.contrib) > 0.02)
    .sort((a, b) => Math.abs(b.contrib) - Math.abs(a.contrib))
    .slice(0, 8)
    .map((p) => ({
      gram: p.gram,
      display: p.gram.replace(/^ /, '‹').replace(/ $/, '›'),
      towards: p.contrib < 0 ? 'Female' : 'Male',
      weight: Math.abs(p.contrib),
    }));
}

let modelPromise = null;
export function loadModel() {
  if (!modelPromise) {
    modelPromise = fetch(`${import.meta.env.BASE_URL}model.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`model.json returned ${r.status}`);
        return r.json();
      })
      .then(createModel)
      .catch((e) => {
        modelPromise = null;
        throw e;
      });
  }
  return modelPromise;
}
