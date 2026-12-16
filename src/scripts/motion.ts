// Scroll and page motion. Short fades with a small slide, nothing springy.
// Runs only when the visitor hasn't asked for reduced motion. Without this script
// every element is simply visible.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showAll() {
  root.classList.remove('motion-pending');
}

if (reduce) {
  showAll();
} else {
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add('motion');

  // Smooth scroll, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
  const lenis = new Lenis({ autoRaf: false, lerp: 0.12, anchors: { offset: -80 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const ease = 'power2.out';

  // Page entry: header text and hero lines come in one after another.
  const enter = gsap.utils.toArray<HTMLElement>('[data-enter]');
  gsap.fromTo(enter, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease, stagger: 0.07, clearProps: 'transform' });

  // Scroll reveals for single blocks.
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 20 }, {
      autoAlpha: 1, y: 0, duration: 0.6, ease, clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // Groups: children come in with a small stagger (cards, rows, stats).
  gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = Array.from(group.children) as HTMLElement[];
    gsap.fromTo(items, { autoAlpha: 0, y: 18 }, {
      autoAlpha: 1, y: 0, duration: 0.5, ease, stagger: 0.06, clearProps: 'transform',
      scrollTrigger: { trigger: group, start: 'top 88%', once: true },
    });
  });

  showAll();

  // Page leave: a quick fade before same-site navigation.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) return; // in-page anchors are left to Lenis
    if (/\.(mp4|xml|png|jpg|webp|pdf)$/i.test(url.pathname)) return;
    e.preventDefault();
    gsap.to('main', { autoAlpha: 0, y: -8, duration: 0.18, ease: 'power1.in', onComplete: () => { location.href = url.href; } });
  });

  // Coming back with the back button shows the page again.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set('main', { autoAlpha: 1, y: 0 });
  });
}
