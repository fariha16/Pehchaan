import { useMemo, useState } from 'react';
import { useLang } from '../i18n/index.jsx';

const PAGE = 12;

export function ReviewQueue({ data, cols, preds, statuses, reviews, setReview, clearReview }) {
  const { t, fmt, iso } = useLang();
  const q = t.review;
  const [showDone, setShowDone] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  // Everything that was unsure before review, in order of how unsure it was.
  const queue = useMemo(
    () =>
      preds
        .map((p, i) => ({ i, p }))
        .filter(({ p, i }) => p.source !== 'relation' && p.label && (statuses[i] === 'unsure' || reviews[i]))
        .sort((a, b) => a.p.confidence - b.p.confidence),
    [preds, statuses, reviews],
  );

  const open = queue.filter(({ i }) => !reviews[i]);
  const done = queue.filter(({ i }) => reviews[i]);
  const list = showDone ? done : open;

  return (
    <aside className="review" aria-label={q.aria}>
      <div className="review-head">
        <h4 className="block-title">{q.title}</h4>
        <p className="review-sub">
          {open.length
            ? q.open(fmt(open.length))
            : queue.length
              ? q.allDone
              : q.nothing}
        </p>
        {done.length > 0 && (
          <div className="review-tabs" role="tablist">
            <button role="tab" aria-selected={!showDone} className={!showDone ? 'is-on' : ''} onClick={() => setShowDone(false)}>
              {q.tabOpen(open.length)}
            </button>
            <button role="tab" aria-selected={showDone} className={showDone ? 'is-on' : ''} onClick={() => setShowDone(true)}>
              {q.tabDone(done.length)}
            </button>
          </div>
        )}
      </div>

      {list.length > 0 && (
        <ul className="review-list">
          {list.slice(0, limit).map(({ i, p }) => {
            const w = Math.round(p.pFemale * 100);
            const r = reviews[i];
            const name = data.rows[i][cols.nameCol];
            const lean = w >= 50 ? t.reader.womanPct(iso(`${w}%`)) : t.reader.manPct(iso(`${100 - w}%`));
            const ctx = cols.groupCol != null ? data.rows[i][cols.groupCol] : null;
            return (
              <li key={i} className="review-item">
                <div className="review-name" title={`${name} · ${lean}`}>
                  <span className="review-text"><bdi>{name}</bdi></span>
                  <span className="review-lean">
                    {lean}
                    {ctx && <> · <bdi>{ctx}</bdi></>}
                  </span>
                </div>
                <div className="review-btns seg" role="group" aria-label={q.mark(name)}>
                  {r ? (
                    <>
                      <span className={`review-mark is-${r}`}>{r === 'woman' ? q.woman : r === 'man' ? q.man : q.cant}</span>
                      <button type="button" className="mini" onClick={() => clearReview(i)}>{q.undo}</button>
                    </>
                  ) : (
                    <>
                      <button type="button" className="mini is-w" onClick={() => setReview(i, 'woman')}>{q.woman}</button>
                      <button type="button" className="mini is-m" onClick={() => setReview(i, 'man')}>{q.man}</button>
                      <button type="button" className="mini" onClick={() => setReview(i, 'unknown')} title={q.cantTitle}>{q.cant}</button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {list.length > limit && (
        <button type="button" className="btn btn-ghost review-more" onClick={() => setLimit((l) => l + PAGE * 2)}>
          {q.more(Math.min(PAGE * 2, list.length - limit))}
        </button>
      )}
    </aside>
  );
}
