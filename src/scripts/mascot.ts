// Mascot behaviour: pupils follow the cursor, an occasional blink, and the small
// head that peeks up from the navbar's bottom edge while you scroll.
// Reduced motion turns all of it off. Touch screens get the blink only.
import { POSES, MASCOT_N, type Pose } from '../data/mascot';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

type Eye = { el: HTMLElement; cx: number; cy: number; px: number; py: number };
type Live = { root: HTMLElement; img: HTMLImageElement; eyes: Eye[]; rx: number; ry: number; visible: boolean };

const lives: Live[] = [];
document.querySelectorAll<HTMLElement>('[data-mascot]').forEach((root) => {
  const img = root.querySelector('img');
  const pupils = root.querySelectorAll<HTMLElement>('.m-pupil');
  if (!img || pupils.length !== 2) return;
  const pose = POSES[root.dataset.mascot as Pose] as any;
  if (!pose?.eyes) return;
  const eyes = pose.eyes.map((e: any, i: number) => ({ el: pupils[i], cx: e.cx, cy: e.cy, px: e.px, py: e.py }));
  lives.push({ root, img, eyes, rx: pose.rx, ry: pose.ry, visible: true });
});

// Only animate mascots that are on screen.
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const l = lives.find((x) => x.root === en.target);
      if (l) l.visible = en.isIntersecting;
    });
  });
  lives.forEach((l) => io.observe(l.root));
}

function place(l: Live, mx: number | null, my: number | null) {
  const rect = l.img.getBoundingClientRect();
  const k = rect.width / MASCOT_N;
  l.eyes.forEach((e) => {
    let dx = e.px - e.cx;
    let dy = e.py - e.cy;
    if (mx !== null && my !== null) {
      const ex = rect.left + e.cx * k;
      const ey = rect.top + e.cy * k;
      const vx = mx - ex;
      const vy = my - ey;
      const d = Math.hypot(vx, vy) || 1;
      const reach = Math.min(1, d / (rect.width * 0.8));
      dx = (vx / d) * reach * l.rx;
      dy = (vy / d) * reach * l.ry;
    }
    const ox = (e.cx + dx - e.px) * k;
    const oy = (e.cy + dy - e.py) * k;
    e.el.style.transform = `translate(calc(-50% + ${ox.toFixed(1)}px), calc(-50% + ${oy.toFixed(1)}px))`;
  });
}

let mx: number | null = null;
let my: number | null = null;
let queued = false;
function frame() {
  queued = false;
  lives.forEach((l) => { if (l.visible) place(l, mx, my); });
}
function onMove(ev: PointerEvent) {
  mx = ev.clientX;
  my = ev.clientY;
  if (!queued) { queued = true; requestAnimationFrame(frame); }
}
function onLeave() { mx = null; my = null; frame(); }

function blink() {
  if (reduce.matches) return;
  lives.forEach((l) => {
    if (!l.visible) return;
    l.root.classList.add('blink');
    window.setTimeout(() => l.root.classList.remove('blink'), 150);
  });
  window.setTimeout(blink, 3000 + Math.random() * 4000);
}

function peekSetup() {
  const peek = document.querySelector<HTMLElement>('[data-peek]');
  if (!peek) return;
  let timer = 0;
  window.addEventListener('scroll', () => {
    if (reduce.matches || window.scrollY < 400) { peek.classList.remove('on'); return; }
    peek.classList.add('on');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => peek.classList.remove('on'), 1400);
  }, { passive: true });
}

if (!reduce.matches) {
  if (finePointer.matches && lives.length) {
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
  }
  if (lives.length) window.setTimeout(blink, 2500);
  peekSetup();
}
