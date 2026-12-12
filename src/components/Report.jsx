import { useState } from 'react';
import { useLang } from '../i18n/index.jsx';
import { IconDownload, IconCopy, IconCheck } from './Ornaments.jsx';

export function Report({ data, label, cols, summary, onDownload }) {
  const { t, pct, fmt } = useLang();
  const r = t.report;
  const { overall: o, groups, numeric } = summary;
  const [copied, setCopied] = useState(false);
  const groupName = cols.groupCol != null ? data.headers[cols.groupCol] : null;
  const numName = cols.numCol != null ? data.headers[cols.numCol] : null;
  const decided = o.women + o.men;
  const known = Number.isFinite(o.share);
  const wPct = Math.round(o.share * 100);

  async function copy() {
    try {
      await navigator.clipboard.writeText(summaryText({ data, label, o, groups, numeric, groupName, numName, t, pct, fmt }));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="report" aria-label={r.aria}>
      <div className="headline-figure">
        <div className="big-pair">
          <p className="big-share is-w">
            <span className="big-num" dir="ltr">{known ? wPct : '–'}<span className="big-pct">%</span></span>
            <span className="big-who">{r.women}</span>
          </p>
          <p className="big-share is-m">
            <span className="big-num" dir="ltr">{known ? 100 - wPct : '–'}<span className="big-pct">%</span></span>
            <span className="big-who">{r.men}</span>
          </p>
        </div>
        <div className="headline-copy">
          <p className="headline-lede">{r.lede(fmt(decided), fmt(o.women), fmt(o.men))}</p>
          <p className="headline-range">
            {o.unsure > 0 ? r.range(pct(o.low), pct(o.high), pct(1 - o.high), pct(1 - o.low), fmt(o.unsure)) : r.settled(o.reviewed)}
          </p>
        </div>
      </div>

      <div className="stripe" role="img" aria-label={r.stripeAria(o.women, o.unsure, o.men)}>
        <span className="stripe-w" style={{ flexGrow: o.women }} />
        <span className="stripe-u" style={{ flexGrow: o.unsure }} />
        <span className="stripe-m" style={{ flexGrow: o.men }} />
      </div>
      <dl className="stripe-key">
        <div><dt><i className="key key-w" />{r.kWomen}</dt><dd>{fmt(o.women)}</dd></div>
        <div><dt><i className="key key-u" />{r.kUnsure}</dt><dd>{fmt(o.unsure)}</dd></div>
        <div><dt><i className="key key-m" />{r.kMen}</dt><dd>{fmt(o.men)}</dd></div>
        {o.unknown > 0 && <div><dt>{r.kBlank}</dt><dd>{fmt(o.unknown)}</dd></div>}
      </dl>

      {numeric && numeric.nWomen > 0 && numeric.nMen > 0 && <Money r={r} o={o} numeric={numeric} numName={numName} />}

      {groups && groups.length > 1 && (
        <div className="groups">
          <h4 className="block-title">{r.groups(groupName)}</h4>
          <ul className="group-list">
            {groups.slice(0, 14).map((g) => {
              const ok = Number.isFinite(g.share);
              const w = Math.round(g.share * 100);
              return (
                <li key={g.key} className="group">
                  <span className="group-name" title={g.key}>
                    <bdi>{g.key}</bdi> <small>{fmt(g.n)}</small>
                  </span>
                  <span className={`group-track ${ok ? '' : 'is-empty'}`}>
                    <span className="group-fill" style={{ width: `${(g.share || 0) * 100}%` }} />
                    <span className="group-mark" style={{ insetInlineStart: `${o.share * 100}%` }} aria-hidden="true" />
                  </span>
                  <span className="group-val">
                    <span className="is-w">{ok ? pct(w / 100) : '–'}</span>
                    <span className="is-m">{ok ? pct((100 - w) / 100) : '–'}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="groups-key">
            <i className="tick" aria-hidden="true" />
            <span>
              {r.groupsKey(pct(o.share))}
              {groups.length > 14 && r.groupsMore(groups.length)}
            </span>
          </p>
        </div>
      )}

      <div className="export">
        <button type="button" className="btn btn-paint" onClick={onDownload}>
          <IconDownload /> {r.download}
        </button>
        <button type="button" className="btn btn-ghost" onClick={copy}>
          {copied ? <IconCheck /> : <IconCopy />} {copied ? r.copied : r.copy}
        </button>
      </div>
      <p className="export-note">{r.note}</p>
    </section>
  );
}

function Money({ r, o, numeric, numName }) {
  const { pct } = useLang();
  const { womenMedian: w, menMedian: m } = numeric;
  const menHigher = m >= w;
  const top = Math.max(w, m);
  const per = Math.round((Math.min(w, m) / top) * 100);
  return (
    <div className="money">
      <h4 className="block-title"><bdi>{numName}</bdi></h4>
      {Number.isFinite(per) && <p className="money-line">{r.money(menHigher, <strong className="money-figure">{per}</strong>)}</p>}
      <div className="money-bars">
        <MoneyBar who={r.kWomen} value={w} max={top} tone="w" />
        <MoneyBar who={r.kMen} value={m} max={top} tone="m" />
      </div>
      <p className="money-note">{r.moneyNote(pct(o.share), pct(numeric.womenTotalShare), pct(1 - numeric.womenTotalShare))}</p>
    </div>
  );
}

function MoneyBar({ who, value, max, tone }) {
  const { fmt } = useLang();
  return (
    <div className={`money-bar is-${tone}`}>
      <span className="money-who">{who}</span>
      <span className="money-track">
        <span className="money-fill" style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
      </span>
      <span className="money-val">{fmt(value)}</span>
    </div>
  );
}

function summaryText({ data, label, o, groups, numeric, groupName, numName, t, pct, fmt }) {
  const s = t.report.sum;
  const lines = [
    s.head(label, fmt(data.rows.length)),
    s.count(pct(o.share, 1), pct(1 - o.share, 1), pct(o.low, 1), pct(o.high, 1), o.unsure, o.reviewed),
  ];
  if (groups && groups.length > 1) {
    const hi = groups[0];
    const lo = groups[groups.length - 1];
    lines.push(s.groups(groupName, pct(lo.share), lo.key, pct(hi.share), hi.key));
  }
  if (numeric && numeric.nWomen > 0 && numeric.nMen > 0) lines.push(s.money(numName, fmt(numeric.womenMedian), fmt(numeric.menMedian)));
  lines.push(s.method);
  return lines.join('\n');
}
