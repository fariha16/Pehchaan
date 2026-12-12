// Hand-authored phool patti ornaments: floral border bands, chamak-patti
// mirror trim, the mirror-work medallion, hanging chains, and a small icon set.

import { useEffect, useId, useRef } from 'react';
import { registerChain } from '../lib/motion.js';

function Flower({ x, y, r = 7, petal, heart, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} rx={r * 0.55} ry={r} cy={-r * 0.85} fill={petal} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.5} fill={heart} />
      <circle r={r * 0.18} fill="#2A1530" />
    </g>
  );
}

function Leaf({ x, y, rot, fill = '#3E9B4F', s = 1 }) {
  return (
    <path
      d="M0 0 C 4 -6, 11 -6, 14 0 C 11 6, 4 6, 0 0 Z"
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      fill={fill}
    />
  );
}

/** A horizontal floral border band that tiles to any width. */
export function FloralBand({ className = '', tone = 'lacquer' }) {
  const id = useId().replace(/:/g, '');
  const ground = tone === 'lacquer' ? '#1E0E22' : '#C2185B';
  return (
    <svg className={`floral-band ${className}`} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={`fb-${id}`} width="72" height="32" patternUnits="userSpaceOnUse">
          <rect width="72" height="32" fill={ground} />
          <rect y="0" width="72" height="3" fill="#FFC23D" />
          <rect y="29" width="72" height="3" fill="#FFC23D" />
          <Leaf x={4} y={16} rot={-30} />
          <Leaf x={4} y={16} rot={30} fill="#57B8E6" s={0.7} />
          <Leaf x={40} y={16} rot={-150} />
          <Leaf x={40} y={16} rot={150} fill="#57B8E6" s={0.7} />
          <Flower x={20} y={16} r={6.5} petal="#E0157A" heart="#FFC23D" />
          <Flower x={56} y={16} r={6.5} petal="#FFF7EE" heart="#E0157A" rot={36} />
          <circle cx="38" cy="7" r="1.6" fill="#FFC23D" />
          <circle cx="38" cy="25" r="1.6" fill="#FFC23D" />
          <circle cx="2" cy="7" r="1.6" fill="#FFF7EE" />
          <circle cx="2" cy="25" r="1.6" fill="#FFF7EE" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#fb-${id})`} />
    </svg>
  );
}

/** Chamak patti: the reflective triangle trim on every truck. */
export function MirrorTrim({ className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`mirror-trim ${className}`} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`mt-s-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#C9C3D6" />
          <stop offset="0.55" stopColor="#F2EEF7" />
          <stop offset="1" stopColor="#9C93AE" />
        </linearGradient>
        <pattern id={`mt-${id}`} width="48" height="14" patternUnits="userSpaceOnUse">
          <rect width="48" height="14" fill="#E0157A" />
          <path d="M0 14 L6 0 L12 14 Z" fill={`url(#mt-s-${id})`} />
          <path d="M12 0 L18 14 L24 0 Z" fill="#0E7C74" />
          <path d="M24 14 L30 0 L36 14 Z" fill={`url(#mt-s-${id})`} />
          <path d="M36 0 L42 14 L48 0 Z" fill="#FFC23D" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#mt-${id})`} />
    </svg>
  );
}

/** The round mirror-work boss the name reader sits inside. */
export function MedallionFrame() {
  const id = useId().replace(/:/g, '');
  const mirrors = Array.from({ length: 36 }, (_, i) => i * 10);
  const scallops = Array.from({ length: 48 }, (_, i) => i * 7.5);
  return (
    <svg className="medallion-frame" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <radialGradient id={`md-g-${id}`} cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#0F7A71" />
          <stop offset="1" stopColor="#0A4F4A" />
        </radialGradient>
        <radialGradient id={`md-s-${id}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#CFC8DC" />
          <stop offset="1" stopColor="#8E86A3" />
        </radialGradient>
      </defs>
      <g transform="translate(200 200)">
        {scallops.map((a) => (
          <circle key={a} r="11" cy="-188" fill="#FFC23D" transform={`rotate(${a})`} />
        ))}
        <circle r="186" fill="#E0157A" />
        <circle r="176" fill="#2A1530" />
        {mirrors.map((a, i) =>
          i % 2 === 0 ? (
            <g key={a} transform={`rotate(${a}) translate(0 -162)`}>
              <circle r="8.2" fill="none" stroke="#E0157A" strokeWidth="2.2" strokeDasharray="1.6 1.4" />
              <circle r="5.6" fill={`url(#md-s-${id})`} />
              <circle r="1.6" cx="-1.8" cy="-1.8" fill="#FFFFFF" opacity="0.9" />
            </g>
          ) : (
            <circle key={a} r="2.6" cy="-162" fill="#FFC23D" transform={`rotate(${a})`} />
          ),
        )}
        <circle r="148" fill={`url(#md-g-${id})`} />
        <circle r="148" fill="none" stroke="#FFF7EE" strokeWidth="2" strokeDasharray="2 6" />
      </g>
    </svg>
  );
}

/** The painted signboard plate on the top border, carrying the Urdu name. */
export function NamePlate() {
  const edge = 'M34 4 H166 C 170 18, 180 26, 196 34 C 180 42, 170 50, 166 64 H34 C 30 50, 20 42, 4 34 C 20 26, 30 18, 34 4 Z';
  return (
    <span className="plate" aria-hidden="true">
      <svg viewBox="0 0 200 68">
        <path d={edge} fill="#2A1530" stroke="#FFC23D" strokeWidth="3.5" strokeLinejoin="round" />
        <path d={edge} fill="none" stroke="#E0157A" strokeWidth="2.5" strokeLinejoin="round" transform="translate(100 34) scale(0.9 0.82) translate(-100 -34)" />
        <circle cx="27" cy="34" r="3" fill="#FFF7EE" />
        <circle cx="173" cy="34" r="3" fill="#FFF7EE" />
      </svg>
      <span className="plate-word" lang="ur" dir="rtl">پہچان</span>
    </span>
  );
}

/** The lacquered pole the board hangs from, ringed like turned charpai legs. */
export function Pole() {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="pole" aria-hidden="true">
      <defs>
        <pattern id={`pl-${id}`} width="180" height="16" patternUnits="userSpaceOnUse">
          <rect width="180" height="16" fill="#C2185B" />
          <rect x="60" width="60" height="16" fill="#0E7C74" />
          {[54, 120].map((x) => (
            <g key={x}>
              <rect x={x} width="6" height="16" fill="#FFC23D" />
              <rect x={x - 5} width="3" height="16" fill="#FFF7EE" />
              <rect x={x + 8} width="3" height="16" fill="#FFF7EE" />
            </g>
          ))}
        </pattern>
        <linearGradient id={`ps-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A1530" stopOpacity="0.2" />
          <stop offset="0.28" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#2A1530" stopOpacity="0" />
          <stop offset="1" stopColor="#2A1530" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <rect width="100%" height="16" fill={`url(#pl-${id})`} />
      <rect width="100%" height="16" fill={`url(#ps-${id})`} />
    </svg>
  );
}

const STRANDS = ['#FFC23D', '#FFF3DC', '#E0157A'];

/** One twist of rope: a fat lozenge lying across the cord. */
function Strand({ x, y, i, w = 8.4, tilt = -32 }) {
  return <ellipse cx={x} cy={y} rx={w} ry="4.1" transform={`rotate(${tilt} ${x} ${y})`} fill={STRANDS[i % 3]} stroke="#7A2E12" strokeWidth="1.1" />;
}

/** A twisted rope: hitched over the pole, whipped at the end, looped through a ring. */
export function Rope({ side }) {
  return (
    <span className={`rope rope-${side}`} aria-hidden="true">
      <svg className="rope-line" viewBox="0 0 40 84">
        <ellipse cx="20" cy="54" rx="6" ry="9" fill="none" stroke="#7A2E12" strokeWidth="6.6" />
        <ellipse cx="20" cy="54" rx="6" ry="9" fill="none" stroke="#FFC23D" strokeWidth="4.4" />
        <ellipse cx="20" cy="54" rx="6" ry="9" fill="none" stroke="#E0157A" strokeWidth="4.4" strokeDasharray="3 7" />
        {Array.from({ length: 6 }, (_, i) => <Strand key={i} x={20} y={8 + i * 5.6} i={i} />)}
        {[38, 43, 48].map((y, i) => <Strand key={y} x={20} y={y} i={i === 1 ? 2 : 0} w={10.5} tilt={-6} />)}
      </svg>
      <svg className="rope-hitch" viewBox="0 0 40 30">
        {[10, 17, 24, 31].map((x, i) => <Strand key={x} x={x - 0.5} y={15} i={i} w={13} tilt={-78} />)}
      </svg>
    </span>
  );
}

/** Brass ring and boss bolted to the board where a rope holds it. */
export function Ring({ side }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`ring ring-${side}`} viewBox="0 0 40 52" aria-hidden="true">
      <defs>
        <linearGradient id={`rg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9A8" />
          <stop offset="0.5" stopColor="#E8A21C" />
          <stop offset="1" stopColor="#9A5D00" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="15" r="12" fill="none" stroke="#5E3600" strokeWidth="5.6" />
      <circle cx="20" cy="15" r="12" fill="none" stroke={`url(#rg-${id})`} strokeWidth="3.8" />
      <circle cx="20" cy="36" r="13.5" fill={`url(#rg-${id})`} stroke="#5E3600" strokeWidth="1.2" />
      <circle cx="20" cy="36" r="9" fill="#C2185B" />
      <g transform="translate(20 36)"><Flower x={0} y={0} r={4.6} petal="#FFF7EE" heart="#FFC23D" /></g>
    </svg>
  );
}

/** Hanging chains with leaf drops: real pendulums, driven by lib/motion.js. */
export function Chains() {
  const drops = Array.from({ length: 22 }, (_, i) => ({ i, len: 3 + ((i * 7) % 4) }));
  const ref = useRef(null);
  useEffect(() => {
    const els = [...ref.current.querySelectorAll('.chain')];
    const offs = els.map((el, i) => registerChain(el, drops[i].len));
    return () => offs.forEach((off) => off());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="chains" aria-hidden="true" ref={ref}>
      {drops.map(({ i, len }) => (
        <svg key={i} className="chain" viewBox={`0 0 14 ${len * 12 + 22}`} style={{ height: `${len * 9 + 16}px` }}>
          {Array.from({ length: len }, (_, k) => (
            <ellipse key={k} cx="7" cy={6 + k * 12} rx="3.2" ry="6" fill="none" stroke={k % 2 ? '#FFC23D' : '#C9C3D6'} strokeWidth="1.8" />
          ))}
          <path
            d={`M7 ${len * 12} C 13 ${len * 12 + 6}, 13 ${len * 12 + 14}, 7 ${len * 12 + 20} C 1 ${len * 12 + 14}, 1 ${len * 12 + 6}, 7 ${len * 12} Z`}
            fill={['#E0157A', '#0E7C74', '#FFC23D'][i % 3]}
          />
        </svg>
      ))}
    </div>
  );
}

/* Icons: one 24px grid, 1.8 stroke, round caps. */
const I = ({ children, ...p }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
);
export const IconUpload = (p) => <I {...p}><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15" /></I>;
export const IconDownload = (p) => <I {...p}><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15" /></I>;
export const IconCopy = (p) => <I {...p}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></I>;
export const IconCheck = (p) => <I {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></I>;
export const IconArrowDown = (p) => <I {...p}><path d="M12 5v14M6 13l6 6 6-6" /></I>;
export const IconLock = (p) => <I {...p}><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></I>;
export const IconRestart = (p) => <I {...p}><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4" /></I>;
export const IconPaste = (p) => <I {...p}><rect x="5" y="4.5" width="14" height="16" rx="2" /><path d="M9 4.5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v.5M8.5 10h7M8.5 13.5h7M8.5 17h4" /></I>;

export function FlowerMark({ size = 18, petal = '#E0157A', heart = '#FFC23D' }) {
  return (
    <svg viewBox="-12 -12 24 24" width={size} height={size} aria-hidden="true" className="flower-mark">
      <Flower x={0} y={0} r={6} petal={petal} heart={heart} />
    </svg>
  );
}
