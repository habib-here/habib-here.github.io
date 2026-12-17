// Page motion. Content is always visible at rest; nothing fades in on scroll.
// Lenis smooths scrolling on GSAP's ticker, and GSAP does one short fade
// when you leave a page. All of it is off under reduced motion.
import { gsap } from 'gsap';
import Lenis from 'lenis';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  const lenis = new Lenis({ autoRaf: false, lerp: 0.12, anchors: { offset: -80 } });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) return; // in-page anchors are left to Lenis
    if (/\.(mp4|xml|png|jpg|webp|pdf)$/i.test(url.pathname)) return;
    e.preventDefault();
    gsap.to('main', { opacity: 0, duration: 0.16, ease: 'expo.out', onComplete: () => { location.href = url.href; } });
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set('main', { opacity: 1 });
  });
}
