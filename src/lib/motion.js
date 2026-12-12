// Truck-art motion engine.
//
// One requestAnimationFrame loop drives everything that moves with the page:
//  - hanging chains are damped pendulums. Longer chains swing slower, and they
//    react to scroll acceleration (the "truck" speeding up or braking) and to
//    impulses (a name being read, the board swaying on its ropes);
//  - --roll on <html> lets plain CSS flowers turn with the scroll too.
// The loop sleeps whenever nothing is moving, and is never started when the
// visitor prefers reduced motion.

const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)');
export const prefersReducedMotion = () => !!reduced?.matches;

const chains = new Set();

let raf = 0;
let last = 0;
let lastY = typeof window !== 'undefined' ? window.scrollY : 0;
let lastV = 0;
let listening = false;

function kick() {
  if (prefersReducedMotion()) return;
  if (!listening) {
    listening = true;
    window.addEventListener('scroll', kick, { passive: true });
    reduced?.addEventListener?.('change', () => {
      if (reduced.matches) settleAll();
    });
  }
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
}

function settleAll() {
  for (const c of chains) {
    c.th = 0;
    c.w = 0;
    c.el.style.transform = '';
  }
  document.documentElement.style.setProperty('--roll', '0deg');
}

function frame(now) {
  const dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000));
  last = now;
  const y = window.scrollY;
  const v = (y - lastY) / dt; // px/s
  const a = (v - lastV) / dt; // px/s^2
  lastY = y;
  lastV = v;

  // Chains: theta'' = -(k/len) theta - c theta' + drive. Units are degrees.
  const drive = Math.max(-2400, Math.min(2400, -a * 0.012));
  let energy = 0;
  for (const c of chains) {
    const k = 260 / c.len;
    c.w += (-k * c.th - 2.1 * c.w + drive * (0.8 + c.len * 0.06)) * dt;
    c.th += c.w * dt;
    if (c.th > 28) { c.th = 28; c.w *= -0.4; }
    if (c.th < -28) { c.th = -28; c.w *= -0.4; }
    energy += Math.abs(c.th) + Math.abs(c.w) * 0.05;
    c.el.style.transform = `rotate(${c.th.toFixed(2)}deg)`;
  }

  document.documentElement.style.setProperty('--roll', `${((y * 0.4) % 360).toFixed(1)}deg`);

  const moving = Math.abs(v) > 2 || energy > 0.05 * Math.max(1, chains.size);
  if (moving) raf = requestAnimationFrame(frame);
  else {
    raf = 0;
    lastV = 0;
  }
}

export function registerChain(el, len) {
  if (!el || prefersReducedMotion()) return () => {};
  const c = { el, len, th: 0, w: 0 };
  chains.add(c);
  kick();
  return () => chains.delete(c);
}

/** Give every chain a push. Positive swings the bottoms to the left. */
export function swingChains(strength = 80) {
  if (prefersReducedMotion()) return;
  let i = 0;
  for (const c of chains) {
    c.w += strength * (0.75 + ((i * 37) % 10) / 20);
    i++;
  }
  kick();
}
