import { useEffect, useMemo, useRef, useState } from 'react';
import { parseCSV, parseNameList, detectColumns, classifyRows, summarise, exportCSV } from '../lib/audit.js';
import { useLang } from '../i18n/index.jsx';
import { IconUpload, IconPaste, IconRestart, FlowerMark, FloralBand, MirrorTrim } from './Ornaments.jsx';
import { Report } from './Report.jsx';
import { ReviewQueue } from './ReviewQueue.jsx';

const SAMPLES = [
  { key: 'loans', file: 'sunehri-microfinance-loans.csv' },
  { key: 'scholarships', file: 'scholarship-applicants.csv' },
  { key: 'payroll', file: 'garment-factory-payroll.csv' },
];

const MAX_BYTES = 30 * 1024 * 1024;

export function Audit({ model }) {
  const { t, pct, fmt, iso } = useLang();
  const a = t.audit;
  const [data, setData] = useState(null); // { headers, rows, sample | file | pasted, base }
  const [cols, setCols] = useState(null); // { nameCol, groupCol, numCol, groupCols, numericCols }
  const [threshold, setThreshold] = useState(0.8);
  const [preds, setPreds] = useState(null);
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const [reviews, setReviews] = useState({});
  const [error, setError] = useState(null); // { key, arg } into t.audit.err
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);
  const topRef = useRef(null);

  const summary = useMemo(() => {
    if (!data || !preds) return null;
    return summarise({ rows: data.rows, preds, threshold, reviews, groupCol: cols.groupCol, numCol: cols.numCol });
  }, [data, preds, threshold, reviews, cols]);

  // Built on render, so an open report follows the language switch.
  const label = !data ? '' : data.sample ? a.sampleLabel(a.samples[data.sample].title) : data.file || a.pastedLabel(fmt(data.rows.length));

  const unsureLeft = summary ? summary.overall.unsure : 0;
  const phase = !data ? 0 : !preds ? 1 : 3;

  function accept(parsed, meta) {
    if (!parsed.rows.length) {
      setError({ key: 'noRows' });
      return;
    }
    const detected = detectColumns(parsed);
    const nextCols = {
      ...detected,
      groupCol: detected.groupCols[0] ?? null,
      numCol: detected.numericCols[0] ?? null,
    };
    const { instant, ...info } = meta;
    setData({ ...parsed, ...info });
    setCols(nextCols);
    setPreds(null);
    setReviews({});
    setError(null);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: instant ? 'instant' : 'smooth', block: 'start' }));
    return { parsed, nextCols };
  }

  async function loadSample(s, autoRun = false) {
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}samples/${s.file}`);
      if (!res.ok) throw new Error(res.status);
      const got = accept(parseCSV(await res.text()), {
        sample: s.key,
        base: s.file.replace(/\.csv$/, ''),
        instant: autoRun,
      });
      if (autoRun && got) run(got.parsed, got.nextCols);
    } catch {
      setError({ key: 'sample' });
    }
  }

  // Deep link: ?sample=loans|scholarships|payroll opens straight into a finished report.
  const deepLinked = useRef(false);
  useEffect(() => {
    if (!model || deepLinked.current) return;
    deepLinked.current = true;
    const key = new URLSearchParams(window.location.search).get('sample');
    const s = SAMPLES.find((x) => x.key === key);
    if (s) loadSample(s, true);
    // run once, when the model arrives
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model]);

  function loadFile(file) {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setError({ key: 'big', arg: (file.size / 1048576).toFixed(0) });
      return;
    }
    if (/\.(xlsx?|ods)$/i.test(file.name)) {
      setError({ key: 'excel' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseCSV(reader.result);
      if (!parsed.headers.length) {
        setError({ key: 'blank' });
        return;
      }
      accept(parsed, { file: file.name, base: file.name.replace(/\.[^.]+$/, '') });
    };
    reader.onerror = () => setError({ key: 'unreadable' });
    reader.readAsText(file);
  }

  function loadPaste() {
    const parsed = parseNameList(pasteText);
    if (!parsed.rows.length) {
      setError({ key: 'pasteEmpty' });
      return;
    }
    accept(parsed, { pasted: true, base: 'pasted-names' });
  }

  async function run(d = data, c = cols) {
    if (!model || !d) return;
    setRunning(true);
    setProgress(0);
    const out = await classifyRows(d.rows, c.nameCol, model, setProgress);
    setPreds(out);
    setReviews({});
    setRunning(false);
  }

  function reset() {
    setData(null);
    setCols(null);
    setPreds(null);
    setReviews({});
    setError(null);
    setPasteText('');
    setPasteOpen(false);
  }

  function download() {
    const text = exportCSV({ headers: data.headers, rows: data.rows, preds, statuses: summary.statuses });
    const blob = new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.base}-pehchaan.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="cargo" ref={topRef}>
      <FloralBand className="cargo-band cargo-band-top" />
      <div className="audit">
      <MirrorTrim className="cargo-trim cargo-trim-l" />
      <MirrorTrim className="cargo-trim cargo-trim-r" />
      <ol className="phases" aria-label={a.stepsAria}>
        {a.phases.map((p, i) => {
          let state = i < phase ? 'done' : i === phase ? 'current' : 'todo';
          if (i === 2) state = !preds ? 'todo' : unsureLeft ? 'current' : 'done';
          if (i === 3 && preds && unsureLeft) state = 'done';
          return (
            <li key={p} className={`phase is-${state}`} aria-current={state === 'current' ? 'step' : undefined}>
              <FlowerMark size={20} petal={state === 'todo' ? '#D9A9BC' : '#E0157A'} heart={state === 'todo' ? '#F3D9E3' : '#FFC23D'} />
              <span className="phase-name">{p}</span>
              {i === 2 && preds && <span className="phase-meta">{unsureLeft ? a.toCheck(unsureLeft) : a.settled}</span>}
            </li>
          );
        })}
      </ol>

      {error && (
        <p className="audit-error" role="alert">
          {a.err[error.key](error.arg)}
        </p>
      )}

      {!data && (
        <div className="load">
          <div className="crates">
            {SAMPLES.map((s) => (
              <button key={s.file} type="button" className="crate" onClick={() => loadSample(s)}>
                <span className="crate-title">{a.samples[s.key].title}</span>
                <span className="crate-blurb">{a.samples[s.key].blurb}</span>
                <span className="crate-tag">{a.sampleTag}</span>
              </button>
            ))}
          </div>

          <div
            className={`drop ${dragging ? 'is-dragging' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              loadFile(e.dataTransfer.files?.[0]);
            }}
          >
            <p className="drop-title">{a.ownTitle}</p>
            <p className="drop-text">{a.ownText}</p>
            <div className="drop-actions">
              <button type="button" className="btn btn-ink" onClick={() => fileRef.current?.click()}>
                <IconUpload /> <span>{a.choose}</span>
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setPasteOpen((v) => !v)} aria-expanded={pasteOpen}>
                <IconPaste /> {a.paste}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".csv,.tsv,.txt,text/csv"
                hidden
                onChange={(e) => {
                  loadFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </div>
            {pasteOpen && (
              <div className="paste">
                <label htmlFor="paste-box" className="field-label">{a.pasteLabel}</label>
                <textarea
                  id="paste-box"
                  dir="ltr"
                  rows={6}
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder={'Ayesha Siddiqui\nKamran Akhtar\nRUKHSANA BIBI'}
                />
                <button type="button" className="btn btn-paint" onClick={loadPaste}>
                  {a.pasteUse}
                </button>
              </div>
            )}
            <p className="drop-privacy">{a.privacy}</p>
          </div>
        </div>
      )}

      {data && !preds && (
        <div className="setup">
          <div className="setup-head">
            <div>
              <h3 className="setup-title"><bdi>{label}</bdi></h3>
              <p className="setup-meta">
                {a.meta(fmt(data.rows.length), data.headers.length)}
              </p>
            </div>
            <button type="button" className="btn btn-ghost" onClick={reset}>
              <IconRestart /> {a.another}
            </button>
          </div>

          <div className="setup-grid">
            <Field label={a.fName}>
              <select value={cols.nameCol} onChange={(e) => setCols({ ...cols, nameCol: +e.target.value })}>
                {data.headers.map((h, i) => (
                  <option key={i} value={i}>{h}</option>
                ))}
              </select>
            </Field>
            <Field label={a.fGroup}>
              <select value={cols.groupCol ?? ''} onChange={(e) => setCols({ ...cols, groupCol: e.target.value === '' ? null : +e.target.value })}>
                <option value="">{a.none}</option>
                {data.headers.map((h, i) => i !== cols.nameCol && <option key={i} value={i}>{h}</option>)}
              </select>
            </Field>
            <Field label={a.fAmount}>
              <select value={cols.numCol ?? ''} onChange={(e) => setCols({ ...cols, numCol: e.target.value === '' ? null : +e.target.value })}>
                <option value="">{a.none}</option>
                {data.headers.map((h, i) => i !== cols.nameCol && <option key={i} value={i}>{h}</option>)}
              </select>
            </Field>
            <Field label={a.fThreshold(pct(threshold))}>
              <input
                type="range"
                min="0.6"
                max="0.95"
                step="0.05"
                value={threshold}
                onChange={(e) => setThreshold(+e.target.value)}
                aria-valuetext={pct(threshold)}
              />
            </Field>
          </div>

          <div className="preview" role="region" aria-label={a.previewAria} tabIndex={0} dir="ltr">
            <table>
              <thead>
                <tr>
                  {data.headers.map((h, i) => (
                    <th key={i} className={i === cols.nameCol ? 'is-name' : ''}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.rows.slice(0, 5).map((r, k) => (
                  <tr key={k}>
                    {r.map((v, i) => (
                      <td key={i} className={i === cols.nameCol ? 'is-name' : ''}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="setup-go">
            <button type="button" className="btn btn-paint btn-lg" onClick={() => run()} disabled={running || !model}>
              {running ? a.running(iso(`${Math.round(progress * 100)}%`)) : a.run(fmt(data.rows.length))}
            </button>
            {running && (
              <div className="progress" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${progress * 100}%` }} />
              </div>
            )}
          </div>
        </div>
      )}

      {data && preds && summary && (
        <div className="results">
          <div className="setup-head">
            <div>
              <h3 className="setup-title"><bdi>{label}</bdi></h3>
              <p className="setup-meta">
                {a.doneMeta(fmt(data.rows.length), pct(threshold))}
              </p>
            </div>
            <div className="results-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setPreds(null)}>{a.changeCols}</button>
              <button type="button" className="btn btn-ghost" onClick={reset}>
                <IconRestart /> {a.newList}
              </button>
            </div>
          </div>
          <div className="results-grid">
            <Report data={data} label={label} cols={cols} summary={summary} onDownload={download} />
            <ReviewQueue
              data={data}
              cols={cols}
              preds={preds}
              statuses={summary.statuses}
              reviews={reviews}
              setReview={(i, v) => setReviews((r) => ({ ...r, [i]: v }))}
              clearReview={(i) =>
                setReviews((r) => {
                  const n = { ...r };
                  delete n[i];
                  return n;
                })
              }
            />
          </div>
        </div>
      )}
      </div>
      <FloralBand className="cargo-band cargo-band-bottom" />
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}
