// Page motion. Content is always visible at rest; nothing fades in on scroll.
// Lenis smooths wheel scrolling. It is off under reduced motion, and it leaves
// sideways scrolling drawings and dialogs alone (data-lenis-prevent).
import Lenis from 'lenis';

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -80 } });
}
