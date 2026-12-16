// Vanta NET behind the home hero, in the site's own greys. Loaded late, only on
// devices that can afford it. Phones, low-memory devices, Save-Data and reduced
// motion all keep the static grid instead.
type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

const el = document.querySelector<HTMLElement>('[data-hero-fx]');
const nav = navigator as Nav;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const small = window.matchMedia('(max-width: 759px)').matches;
const lowPower = (nav.deviceMemory !== undefined && nav.deviceMemory < 4) || (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency < 4);
const saveData = Boolean(nav.connection?.saveData);
const dark = window.matchMedia('(prefers-color-scheme: dark)');

function webgl(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

const palette = () => (dark.matches
  ? { color: 0x3a3a36, backgroundColor: 0x0c0c0b }
  : { color: 0xbdbdb6, backgroundColor: 0xf7f7f4 });

async function start(target: HTMLElement) {
  const [THREE, { default: NET }] = await Promise.all([import('three'), import('vanta/src/vanta.net.js')]);
  const effect = NET({
    el: target,
    THREE,
    mouseControls: true,
    touchControls: false,
    gyroControls: false,
    scale: 1,
    scaleMobile: 1,
    points: 9,
    maxDistance: 21,
    spacing: 18,
    showDots: true,
    ...palette(),
  });
  dark.addEventListener('change', () => effect.setOptions(palette()));
  reduce.addEventListener('change', () => { if (reduce.matches) effect.destroy(); });
}

if (el && !reduce.matches && !small && !lowPower && !saveData && webgl()) {
  const go = () => start(el).catch(() => { /* keep the static grid */ });
  if ('requestIdleCallback' in window) (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback(go, { timeout: 2000 });
  else setTimeout(go, 800);
}
