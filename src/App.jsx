import { useEffect, useState } from 'react';
import { loadModel } from './lib/model.js';
import { swingChains, prefersReducedMotion } from './lib/motion.js';
import { NameReader } from './components/NameReader.jsx';
import { Audit } from './components/Audit.jsx';
import { Goal } from './components/Goal.jsx';
import { LangSwitch, useLang } from './i18n/index.jsx';
import { FloralBand, MirrorTrim, NamePlate, Pole, Rope, Ring, Chains, IconArrowDown, IconLock, FlowerMark } from './components/Ornaments.jsx';

export default function App() {
  const { t } = useLang();
  const [model, setModel] = useState(null);
  const [modelError, setModelError] = useState('');
  const [lastRead, setLastRead] = useState(null);

  useEffect(() => {
    loadModel().then(setModel, (e) => setModelError(e.message || 'network error'));
  }, []);

  // The board sways on its ropes (CSS); the chains below follow a beat later.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setTimeout(() => swingChains(-150), 260);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <a className="skip" href="#audit">{t.skip}</a>
      <header className="topbar">
        <a className="brand" href="#top" aria-label={t.home}>
          <span className="brand-en" lang="en">Pehchaan</span>
          <span className="brand-ur" lang="ur" dir="rtl">پہچان</span>
        </a>
        <nav className="nav" aria-label={t.navLabel}>
          <a href="#goal">{t.nav.goal}</a>
          <a href="#audit">{t.nav.audit}</a>
          <a href="#how">{t.nav.how}</a>
          <a href="#care">{t.nav.care}</a>
        </nav>
        <p className="private-pill">
          <IconLock width="16" height="16" /> {t.pill}
        </p>
        <LangSwitch onSwitch={(next) => swingChains(next === 'ur' ? 150 : -150)} />
      </header>

      <main id="top">
        <Pole />
        <section className="tailboard-wrap" aria-labelledby="hero-title">
          <div className="hang">
            <div className="tailboard">
              <FloralBand className="tb-band tb-band-top" />
              <NamePlate />
              <Ring side="l" />
              <Ring side="r" />
              <div className="tb-inner">
                <MirrorTrim className="tb-trim tb-trim-l" />
                <MirrorTrim className="tb-trim tb-trim-r" />
                <div className="tb-copy">
                  <h1 id="hero-title" className="lettered">{t.hero.title}</h1>
                  <p className="tb-lede">{t.hero.lede}</p>
                  <div className="tb-actions">
                    <a className="btn btn-paint btn-lg" href="#audit">
                      {t.hero.cta} <IconArrowDown />
                    </a>
                    <p className="tb-proof">{t.hero.proof}</p>
                  </div>
                </div>
                <NameReader
                  model={model}
                  modelError={modelError}
                  onRead={(p) => {
                    swingChains(p.label === 'Female' ? 90 : -90);
                    setLastRead(p);
                  }}
                />
              </div>
              <FloralBand className="tb-band tb-band-bottom" />
            </div>
            <Chains />
          </div>
          <Rope side="l" />
          <Rope side="r" />
        </section>

        <Goal model={model} />

        <section id="audit" className="section section-audit" aria-labelledby="audit-title">
          <div className="section-head">
            <h2 id="audit-title" className="section-title">{t.audit.title}</h2>
            <p className="section-lede">{t.audit.lede}</p>
          </div>
          <Audit model={model} />
        </section>

        <HowItReads lastRead={lastRead} />
        <Care />
      </main>

      <footer className="footer">
        <FloralBand className="footer-band" />
        <div className="footer-inner">
          <div className="footer-credit">
            <span className="brand-en" lang="en">Pehchaan</span>
            <p>{t.footer.credit}</p>
          </div>
          <div className="footer-sources">
            <p className="footer-h">{t.footer.sources}</p>
            <ul>
              <li>{t.footer.s1}</li>
              <li>{t.footer.s2}</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

function charGrams(word) {
  const w = ' ' + word.toLowerCase() + ' ';
  const out = [];
  for (let n = 2; n <= 4; n++) for (let o = 0; o + n <= w.length; o++) out.push(w.substring(o, o + n));
  return out.map((g) => g.replace(/^ /, '‹').replace(/ $/, '›'));
}

function HowItReads({ lastRead }) {
  const { t } = useLang();
  const h = t.how;
  const word = (lastRead?.readText || 'Ayesha').split(' ').find((w) => w.length > 2) || 'Ayesha';
  const grams = charGrams(word).slice(0, 18);
  return (
    <section id="how" className="section section-how" aria-labelledby="how-title">
      <div className="section-head">
        <h2 id="how-title" className="section-title">{h.title}</h2>
        <p className="section-lede">{h.lede}</p>
      </div>

      <ol className="route">
        <li className="stop">
          <h3 className="stop-title">{h.s1t}</h3>
          <p>{h.s1}</p>
          <div className="cnic" dir="ltr" role="img" aria-label={h.cnicAria}>
            <span>35202-1234567-</span>
            <span className="cnic-last">8</span>
            <span className="cnic-note">{h.cnicNote}</span>
          </div>
        </li>
        <li className="stop">
          <h3 className="stop-title">{h.s2t}</h3>
          <p>{h.s2(word)}</p>
          <ul className="gram-cloud" dir="ltr" aria-label={h.s2aria(word)}>
            {grams.map((g, i) => (
              <li key={g + i}>{g}</li>
            ))}
          </ul>
        </li>
        <li className="stop">
          <h3 className="stop-title">{h.s3t}</h3>
          <p>{h.s3}</p>
          <table className="metrics">
            <caption>{h.mCap}</caption>
            <thead>
              <tr>
                <td />
                {h.mCols.map((c, i) => <th key={i} scope="col">{c}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">{h.mWomen}</th>{['93.5%', '97.5%', '95.4%'].map((v) => <td key={v}><bdi dir="ltr">{v}</bdi></td>)}</tr>
              <tr><th scope="row">{h.mMen}</th>{['99.4%', '98.4%', '98.9%'].map((v) => <td key={v}><bdi dir="ltr">{v}</bdi></td>)}</tr>
            </tbody>
          </table>
        </li>
        <li className="stop">
          <h3 className="stop-title">{h.s4t}</h3>
          <p>{h.s4}</p>
          <p className="stop-extra">{h.s4x}</p>
        </li>
      </ol>
    </section>
  );
}

function Care() {
  const { t } = useLang();
  return (
    <section id="care" className="section section-care" aria-labelledby="care-title">
      <div className="care-panel">
        <h2 id="care-title" className="section-title on-dark">{t.care.title}</h2>
        <ul className="care-list">
          {t.care.items.map(([title, text]) => (
            <li key={title}>
              <FlowerMark size={26} />
              <div>
                <p className="care-t">{title}</p>
                <p className="care-d">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
