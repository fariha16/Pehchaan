import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { pct as rawPct, fmt as rawFmt } from '../lib/audit.js';
import { en } from './en.jsx';
import { ur } from './ur.jsx';

const COPY = { en, ur };
const KEY = 'pehchaan-lang';
const LangContext = createContext(null);

// ?lang=ur in the link wins, then the visitor's last choice, then English.
function initialLang() {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (COPY[asked]) return asked;
  try {
    const saved = localStorage.getItem(KEY);
    if (COPY[saved]) return saved;
  } catch {
    // storage can be blocked; English is fine
  }
  return 'en';
}

export function LangProvider({ children }) {
  const [lang, setState] = useState(initialLang);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.title = COPY[lang].title;
  }, [lang]);

  const setLang = useCallback((next) => {
    setState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // the choice still holds for this visit
    }
    // Keep the address shareable in the language being read.
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', next);
    window.history.replaceState(null, '', url);
  }, []);

  const value = useMemo(() => {
    // Figures are isolated in Urdu so "45%" never flips to "%45".
    const iso = lang === 'ur' ? (s) => `⁦${s}⁩` : (s) => s;
    return {
      lang,
      setLang,
      t: COPY[lang],
      iso,
      pct: (x, d) => iso(rawPct(x, d)),
      fmt: (x) => iso(rawFmt(x)),
    };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function LangSwitch({ onSwitch }) {
  const { lang, setLang, t } = useLang();
  const pick = (next) => {
    if (next === lang) return;
    setLang(next);
    onSwitch?.(next);
  };
  return (
    <div className="lang-switch" role="group" aria-label={t.langLabel}>
      <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => pick('en')}>
        English
      </button>
      <button type="button" lang="ur" className="is-ur" aria-pressed={lang === 'ur'} onClick={() => pick('ur')}>
        اردو
      </button>
    </div>
  );
}
