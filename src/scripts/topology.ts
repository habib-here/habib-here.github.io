// Homepage network map. A service is shown on the map when its key is
// hovered, focused or tapped. Packets run along its route once and stop.
// On touch, the first tap shows the behaviour and the second opens the service.
const fig = document.querySelector<HTMLElement>('[data-topo]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

if (fig) {
  const keys = Array.from(fig.querySelectorAll<HTMLAnchorElement>('[data-s]'));
  const cap = fig.querySelector<HTMLElement>('.topo-cap');
  const layer = fig.querySelector<SVGGElement>('[data-packets]');
  const idle = cap?.textContent ?? '';
  let active: string | null = null;
  let runId = 0;

  const points = (el: SVGPolylineElement) =>
    (el.getAttribute('points') ?? '').trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number]);

  function run(key: string) {
    if (!layer || reduce.matches) return;
    const id = ++runId;
    layer.replaceChildren();
    const routes = Array.from(fig!.querySelectorAll<SVGPolylineElement>(`[data-route="${key}"]`));
    const delay = key === 'failover' ? 350 : 0;
    routes.forEach((r) => {
      const pts = points(r);
      const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
      const total = segs.reduce((a, b) => a + b, 0);
      [0, 260].forEach((lag) => {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', '3.2');
        c.setAttribute('class', 'packet');
        c.style.opacity = '0';
        layer.appendChild(c);
        const start = performance.now() + delay + lag;
        const dur = 900;
        const step = (now: number) => {
          if (id !== runId) return;
          const t = Math.min(1, Math.max(0, (now - start) / dur));
          let d = t * total;
          let i = 0;
          while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
          const k = segs[i] ? d / segs[i] : 0;
          const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k;
          const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
          c.setAttribute('cx', x.toFixed(1));
          c.setAttribute('cy', y.toFixed(1));
          c.style.opacity = now < start || t >= 1 ? '0' : '1';
          if (t < 1) requestAnimationFrame(step); else c.remove();
        };
        requestAnimationFrame(step);
      });
    });
  }

  function show(key: string) {
    if (active === key) return;
    active = key;
    fig!.dataset.active = key;
    keys.forEach((k) => k.setAttribute('aria-current', String(k.dataset.s === key)));
    const k = keys.find((x) => x.dataset.s === key);
    if (cap && k) cap.textContent = k.dataset.says ?? '';
    run(key);
  }

  function clear() {
    active = null;
    runId++;
    layer?.replaceChildren();
    delete fig!.dataset.active;
    keys.forEach((k) => k.removeAttribute('aria-current'));
    if (cap) cap.textContent = idle;
  }

  let touchAt = 0;
  keys.forEach((k) => {
    const key = k.dataset.s!;
    k.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') touchAt = performance.now(); });
    k.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(key); });
    // A tap also focuses the link on some phones; let the click handler decide then.
    k.addEventListener('focus', () => { if (performance.now() - touchAt > 600) show(key); });
    k.addEventListener('click', (e) => {
      // First tap on a touch screen shows the behaviour; the second opens the page.
      const touch = performance.now() - touchAt < 600;
      if (touch && active !== key) { e.preventDefault(); show(key); }
    });
  });
  fig.querySelector('.topo-keys')?.addEventListener('pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse') clear(); });
  fig.addEventListener('focusout', (e) => { if (!fig.contains(e.relatedTarget as Node)) clear(); });
}
