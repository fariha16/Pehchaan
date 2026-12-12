import { useEffect, useRef, useState } from 'react';
import { MedallionFrame } from './Ornaments.jsx';
import { useLang } from '../i18n/index.jsx';

const EXAMPLES = ['Ayesha Khan', 'Tanveer', 'Muhammad Bilal', 'Noor ul Ain', 'Hira D/O Javed Iqbal', 'Sajid Jatoi'];

const URDU_SCRIPT = /[\u0600-\u06ff]/;

export function NameReader({ model, modelError, onRead }) {
  const { t } = useLang();
  const r = t.reader;
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null); // a key into t.reader, so it follows the language

  function read(name = value) {
    if (!model) return;
    // The model learned Latin spellings, so an Urdu-script name would be a blind guess.
    const p = URDU_SCRIPT.test(name) ? null : model.predict(name, { explain: true });
    if (!p) {
      setError(URDU_SCRIPT.test(name) ? 'urduScript' : 'empty');
      setResult(null);
      return;
    }
    setError(null);
    setValue(name);
    setResult({ ...p, key: Date.now() });
    onRead?.(p);
  }

  // Deep link: ?name=Ayesha%20Khan opens with that name already read.
  const deepLinked = useRef(false);
  useEffect(() => {
    if (!model || deepLinked.current) return;
    deepLinked.current = true;
    const n = new URLSearchParams(window.location.search).get('name');
    if (n) read(n.slice(0, 80));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model]);

  const verdict = result && describe(result, r);

  // On small screens the medallion is too small to hold the verdict, so it
  // reads out just beneath the circle instead of inside it.
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 720px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const output = (
    <div className="reader-out" aria-live="polite">
      {error && <p className="reader-error">{r[error]}</p>}
      {modelError && <p className="reader-error">{r.modelError(modelError)}</p>}
      {!result && !error && !modelError && (
        <p id="reader-help" className="reader-hint">{r.hint}</p>
      )}
      {result && (
        <div className="verdict" key={result.key}>
          <p className="verdict-name" title={result.name}><bdi>{result.name}</bdi></p>
          <p className={`verdict-word is-${verdict.tone}`}>{verdict.word}</p>
          <Balance pFemale={result.pFemale} />
        </div>
      )}
    </div>
  );

  return (
    <div className="reader">
      <div className="medallion">
        <MedallionFrame />
        <form
          className="medallion-body"
          onSubmit={(e) => {
            e.preventDefault();
            read();
          }}
        >
          <label htmlFor="name-input" className="reader-label">{r.label}</label>
          <div className="reader-row">
            <input
              id="name-input"
              className="reader-input"
              dir="ltr"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Mahnoor Butt"
              autoComplete="off"
              spellCheck="false"
              maxLength={80}
              aria-describedby="reader-help"
            />
            <button className="btn btn-paint" type="submit" disabled={!model}>
              {model ? r.read : modelError ? r.offline : r.loading}
            </button>
          </div>
          {!narrow && output}
        </form>
      </div>
      {narrow && output}

      <div className="reader-notes">
        {result ? (
          <Why result={result} />
        ) : (
          <div className="examples">
            <span>{r.tryThese}</span>
            {EXAMPLES.map((n) => (
              <button key={n} type="button" className="chip-btn" onClick={() => read(n)} disabled={!model}>
                <bdi>{n}</bdi>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function describe(r, c) {
  const said = { word: r.label === 'Female' ? c.woman : c.man, tone: r.label === 'Female' ? 'woman' : 'man' };
  const sure = Math.round(r.confidence * 100);
  if (r.source === 'relation') return said;
  if (r.confidence < 0.8) return { word: c.either, tone: 'unsure', sure };
  return { ...said, sure };
}

function Balance({ pFemale }) {
  const { t, iso } = useLang();
  const w = Math.round(pFemale * 100);
  return (
    <div className="balance">
      <div className="balance-bar" role="img" aria-label={t.reader.balanceAria(w, 100 - w)}>
        <span className="balance-w" style={{ width: `${w}%` }} />
        <span className="balance-m" style={{ width: `${100 - w}%` }} />
      </div>
      <div className="balance-legend">
        <span>{t.reader.womanPct(iso(`${w}%`))}</span>
        <span>{t.reader.manPct(iso(`${100 - w}%`))}</span>
      </div>
    </div>
  );
}

function Why({ result }) {
  const { t } = useLang();
  const r = t.reader;
  const { parts, source, relation, readText, own } = result;
  return (
    <div className="why">
      {source === 'relation' && <p className="why-note">{r.relation(relation.marker)}</p>}
      {source === 'given' && <p className="why-note">{r.given(readText, own.split(' ').slice(-1)[0])}</p>}
      {parts?.length ? (
        <>
          <p className="why-title">{r.patterns}</p>
          <ul className="grams">
            {parts.map((p, i) => (
              <li key={p.gram} className={`gram is-${p.towards === 'Female' ? 'woman' : 'man'}`} style={{ '--i': i }}>
                <span className="gram-text" dir="ltr">{p.display}</span>
                <span className="gram-dir">{p.towards === 'Female' ? r.towardsWoman : r.towardsMan}</span>
              </li>
            ))}
          </ul>
          <p className="why-foot">{r.patternsFoot}</p>
        </>
      ) : (
        source !== 'relation' && <p className="why-note">{r.noPatterns}</p>
      )}
    </div>
  );
}
