// CSV parsing, column detection, and the gender-gap arithmetic.

export function parseCSV(text) {
  text = String(text).replace(/^﻿/, '');
  const firstLine = text.split(/\r?\n/, 1)[0] || '';
  const delim = [',', ';', '\t', '|']
    .map((d) => [d, firstLine.split(d).length])
    .sort((a, b) => b[1] - a[1])[0][0];

  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === delim) { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((v) => v.trim() !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((v) => v.trim() !== '')) rows.push(row);
  if (!rows.length) return { headers: [], rows: [] };

  const headers = rows[0].map((h, i) => h.trim() || `Column ${i + 1}`);
  const body = rows.slice(1).map((r) => headers.map((_, i) => (r[i] ?? '').trim()));
  return { headers, rows: body };
}

/** Plain list of names, one per line (for the paste box). */
export function parseNameList(text) {
  const names = String(text).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  return { headers: ['Name'], rows: names.map((n) => [n]) };
}

export function toNumber(v) {
  if (v == null) return NaN;
  const s = String(v).replace(/(rs\.?|pkr|,|\s)/gi, '');
  if (!/^-?\d+(\.\d+)?$/.test(s)) return NaN;
  return Number(s);
}

export function detectColumns({ headers, rows }) {
  const sample = rows.slice(0, 300);
  const stats = headers.map((h, i) => {
    const vals = sample.map((r) => r[i]).filter((v) => v !== '');
    const numeric = vals.filter((v) => !Number.isNaN(toNumber(v))).length;
    const alpha = vals.filter((v) => /^[A-Za-z][A-Za-z .'\/-]+$/.test(v) && /\s/.test(v)).length;
    const unique = new Set(vals).size;
    return { h, i, n: vals.length, numeric, alpha, unique };
  });

  const byHeader = stats.find((s) => /(^|\b|_)(full\s*)?name(\b|_|$)/i.test(s.h) && !/(father|husband|guardian|company|branch|file|user)/i.test(s.h));
  const byShape = [...stats].sort((a, b) => b.alpha - a.alpha)[0];
  const nameCol = (byHeader || byShape)?.i ?? 0;

  const numericCols = stats
    .filter((s) => s.i !== nameCol && s.n && s.numeric / s.n > 0.9 && s.unique > 5 && !/(^|\b)(id|sr|no|cnic|ntn|phone|mobile|year|roll)(\b|$)/i.test(s.h))
    .map((s) => s.i);

  const groupCols = stats
    .filter((s) => s.i !== nameCol && s.n && s.numeric / s.n < 0.5 && s.unique >= 2 && s.unique <= 40)
    .map((s) => s.i);

  return { nameCol, groupCols, numericCols };
}

export function classifyRows(rows, nameCol, model, onProgress) {
  // Chunked so a 50k-row list keeps the page responsive and the progress bar moves.
  return new Promise((resolve) => {
    const out = new Array(rows.length);
    let i = 0;
    const CHUNK = 1500;
    function step() {
      const end = Math.min(rows.length, i + CHUNK);
      for (; i < end; i++) {
        const p = model.predict(rows[i][nameCol]);
        out[i] = p
          ? { pFemale: p.pFemale, label: p.label, confidence: p.confidence, source: p.source }
          : { pFemale: NaN, label: null, confidence: 0, source: 'empty' };
      }
      onProgress?.(i / rows.length);
      if (i < rows.length) setTimeout(step, 0);
      else resolve(out);
    }
    step();
  });
}

/** Final status for a row after the threshold and any human review. */
export function statusOf(pred, threshold, review) {
  if (review) return review; // 'woman' | 'man' | 'unknown'
  if (!pred.label) return 'unknown';
  if (pred.source === 'relation') return pred.label === 'Female' ? 'woman' : 'man';
  if (pred.confidence < threshold) return 'unsure';
  return pred.label === 'Female' ? 'woman' : 'man';
}

function median(arr) {
  if (!arr.length) return NaN;
  const s = [...arr].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function summarise({ rows, preds, threshold, reviews, groupCol, numCol }) {
  const statuses = preds.map((p, i) => statusOf(p, threshold, reviews[i]));
  const count = (s) => statuses.filter((x) => x === s).length;
  const women = count('woman');
  const men = count('man');
  const unsure = count('unsure');
  const unknown = count('unknown');
  const total = rows.length - unknown;
  const decided = women + men;

  const overall = {
    total,
    women,
    men,
    unsure,
    unknown,
    reviewed: Object.keys(reviews).length,
    share: decided ? women / decided : NaN,
    low: total ? women / total : NaN,
    high: total ? (women + unsure) / total : NaN,
  };

  let groups = null;
  if (groupCol != null) {
    const map = new Map();
    rows.forEach((r, i) => {
      const key = r[groupCol] || '(blank)';
      if (!map.has(key)) map.set(key, { key, women: 0, men: 0, unsure: 0 });
      const g = map.get(key);
      const s = statuses[i];
      if (s === 'woman') g.women++;
      else if (s === 'man') g.men++;
      else if (s === 'unsure') g.unsure++;
    });
    groups = [...map.values()]
      .map((g) => ({ ...g, n: g.women + g.men + g.unsure, share: g.women + g.men ? g.women / (g.women + g.men) : NaN }))
      .filter((g) => g.n > 0)
      .sort((a, b) => b.share - a.share);
  }

  let numeric = null;
  if (numCol != null) {
    const w = [];
    const m = [];
    rows.forEach((r, i) => {
      const v = toNumber(r[numCol]);
      if (Number.isNaN(v)) return;
      if (statuses[i] === 'woman') w.push(v);
      else if (statuses[i] === 'man') m.push(v);
    });
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    const wSum = sum(w);
    const mSum = sum(m);
    numeric = {
      womenMedian: median(w),
      menMedian: median(m),
      womenMean: w.length ? wSum / w.length : NaN,
      menMean: m.length ? mSum / m.length : NaN,
      womenTotalShare: wSum + mSum ? wSum / (wSum + mSum) : NaN,
      perHundred: median(m) ? (median(w) / median(m)) * 100 : NaN,
      nWomen: w.length,
      nMen: m.length,
    };
  }

  return { statuses, overall, groups, numeric };
}

export function exportCSV({ headers, rows, preds, statuses }) {
  const esc = (v) => {
    const s = String(v ?? '');
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const head = [...headers, 'pehchaan_gender', 'pehchaan_p_woman', 'pehchaan_basis'];
  const lines = [head.map(esc).join(',')];
  rows.forEach((r, i) => {
    const p = preds[i];
    const basis = p.source === 'relation' ? 'relation marker' : p.source === 'empty' ? 'no name' : 'spelling';
    lines.push([...r, statuses[i], Number.isNaN(p.pFemale) ? '' : p.pFemale.toFixed(3), basis].map(esc).join(','));
  });
  return lines.join('\r\n');
}

export const pct = (x, d = 0) => (Number.isFinite(x) ? (x * 100).toFixed(d) + '%' : '–');
export const fmt = (x) => (Number.isFinite(x) ? Math.round(x).toLocaleString('en-PK') : '–');
