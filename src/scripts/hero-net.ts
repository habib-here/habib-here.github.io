// Homepage hero network, drawn on one canvas.
// A loose 3D mesh of nodes fills the hero, denser on the right and faint
// behind the text. A few nodes are small wireframe boxes. Sparse packets move
// along the links. The five service links sit on the mesh; hovering,
// focusing or tapping one plays its behaviour once, then holds the end state.
// Reduced motion: one still frame, and a service shows its end state at once.
// The loop pauses when the hero is off screen or the tab is hidden.

type V3 = { x: number; y: number; z: number };
type MeshNode = V3 & { fixed?: boolean; near?: boolean; cube: boolean; size: number; rx: number; ry: number; X: number; Y: number; s: number };
type Packet = { a: number; b: number; t0: number; dur: number };
type Pt = { x: number; y: number };

const hero = document.querySelector<HTMLElement>('[data-net]');
const canvas = hero?.querySelector<HTMLCanvasElement>('.net-canvas');
const ctx = canvas?.getContext('2d');
const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
const darkMq = window.matchMedia('(prefers-color-scheme: dark)');

if (hero && canvas && ctx) {
  hero.classList.add('net-on');
  const anchors = Array.from(hero.querySelectorAll<HTMLAnchorElement>('.net-node'));
  const live = hero.querySelector<HTMLElement>('[data-net-live]');
  const copy = hero.querySelector<HTMLElement>('.net-copy');

  let W = 0, H = 0, dpr = 1, wide = true;
  let col = { ink: '#0A0A0A', text2: '#555', lines: '#C8C8C8', paper: '#fff', tint1: '#F2F2F2', tint2: '#E0E0E0', accent: '#825C0F', accentInk: '#5C420B' };
  let mesh: MeshNode[] = [];
  let links: [number, number][] = [];
  let backbone: [number, number][] = [];
  let packets: Packet[] = [];
  let svc: Record<string, Pt> = {};
  let copyBox = { x: 0, y: 0, w: 0, h: 0 };
  let active: { key: string; t0: number } | null = null;
  let running = false, visible = true, raf = 0, lastSpawn = 0;
  let par = { x: 0, y: 0 }, parT = { x: 0, y: 0 };

  // Seeded random so the network looks the same on every visit.
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  let light = true;
  function readColours() {
    const cs = getComputedStyle(document.documentElement);
    const v = (n: string, f: string) => cs.getPropertyValue(n).trim() || f;
    col = { ink: v('--ink', col.ink), text2: v('--text-2', col.text2), lines: v('--lines', col.lines), paper: v('--paper', col.paper),
      tint1: v('--tint-1', col.tint1), tint2: v('--tint-2', col.tint2), accent: v('--accent', col.accent), accentInk: v('--accent-ink', col.accentInk) };
    const hex = col.paper.replace('#', ''); light = hex.length >= 6 ? parseInt(hex.slice(0, 2), 16) > 128 : !darkMq.matches;
  }

  function project(n: V3): { X: number; Y: number; s: number } {
    const m = (n as MeshNode).fixed ? 0 : 1 - n.z;
    return { X: n.x + par.x * m * 9, Y: n.y + par.y * m * 6, s: 1 - n.z * 0.45 };
  }

  // The network is built like infrastructure, not a random web: clusters
  // (sites) around hubs, hubs joined by a backbone, and a faint far layer for
  // depth. Hubs include the five services. Wide screens put the weight on the
  // right; phones put it under the text.
  function build() {
    seed = 7;
    mesh = []; links = []; packets = []; backbone = [];
    const k = Math.min(1.15, Math.max(0.6, W / 1280));
    const add = (x: number, y: number, z: number, cube: boolean, size: number) => { mesh.push({ x, y, z, cube, size, rx: 0, ry: 0.6, X: x, Y: y, s: 1 }); return mesh.length - 1; };
    const hubs: number[] = [];
    const boxes = anchors.map((a) => { const b = a.getBoundingClientRect(), h = hero!.getBoundingClientRect(); return { x: b.left - h.left - 10, y: b.top - h.top - 6, w: b.width + 20, h: b.height + 12 }; });
    const clash = (x: number, y: number) => boxes.some((b) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h);
    const svcPts = Object.values(svc);
    const extra: Pt[] = wide
      ? [{ x: W * 0.95, y: H * 0.36 }, { x: W * 0.97, y: H * 0.74 }, { x: W * 0.62, y: H * 0.95 }, { x: W * 0.52, y: H * 0.12 }]
      : [{ x: W * 0.9, y: H * 0.7 }, { x: W * 0.45, y: H * 0.98 }];
    const faint: Pt[] = wide ? [{ x: W * 0.1, y: H * 0.2 }, { x: W * 0.3, y: H * 0.62 }, { x: W * 0.14, y: H * 0.9 }] : [{ x: W * 0.2, y: H * 0.15 }, { x: W * 0.75, y: H * 0.35 }];
    [...svcPts.map((p) => ({ p, svc: true, faint: false })), ...extra.map((p) => ({ p, svc: false, faint: false })), ...faint.map((p) => ({ p, svc: false, faint: true }))]
      .forEach(({ p, svc: isSvc, faint: isFaint }) => {
        const h = add(p.x, p.y, isFaint ? 0.6 : 0.15, !isSvc, isSvc ? 0 : 5);
        if (isSvc) mesh[h].fixed = true;
        hubs.push(h);
        const n = isFaint ? 4 : wide ? 6 + Math.floor(rnd() * 4) : 4 + Math.floor(rnd() * 3);
        for (let i = 0; i < n; i++) {
          let ang = rnd() * Math.PI * 2, r = (38 + rnd() * 90) * k;
          // Keep clear of the service labels, which sit to one side of each service node.
          for (let tries = 0; tries < 8 && clash(p.x + Math.cos(ang) * r * 1.25, p.y + Math.sin(ang) * r * 0.75); tries++) { ang = rnd() * Math.PI * 2; r = (38 + rnd() * 90) * k; }
          const z = Math.min(0.95, (isFaint ? 0.55 : 0.1) + rnd() * 0.6);
          const c = rnd() < 0.22;
          const j = add(p.x + Math.cos(ang) * r * 1.25, p.y + Math.sin(ang) * r * 0.75, z, c, c ? 3.5 + rnd() * 1.5 : 1.1 + rnd() * 0.9);
          links.push([h, j]);
          if (i > 0 && rnd() < 0.45) links.push([j - 1, j]);
        }
      });
    // Backbone: each hub to its two nearest hubs.
    const seen = new Set<string>();
    hubs.forEach((h) => {
      hubs.filter((q) => q !== h).map((q) => ({ q, d: (mesh[q].x - mesh[h].x) ** 2 + (mesh[q].y - mesh[h].y) ** 2 }))
        .sort((p, q) => p.d - q.d).slice(0, 2).forEach(({ q }) => {
          const key = h < q ? `${h}-${q}` : `${q}-${h}`;
          if (!seen.has(key)) { seen.add(key); backbone.push([h, q]); }
        });
    });
    // A few large boxes in the near layer, faint, so the network has a front as well as a back.
    const nears: Pt[] = wide ? [{ x: W * 0.99, y: H * 0.18 }, { x: W * 0.9, y: H * 0.97 }, { x: W * 0.58, y: H * 0.05 }] : [{ x: W * 0.97, y: H * 0.62 }];
    nears.forEach((p) => { const i = add(p.x, p.y, 0, true, 10 + rnd() * 3); mesh[i].near = true; });
    // A sparse far layer for depth.
    const far = wide ? 26 : 14;
    const start = mesh.length;
    for (let i = 0; i < far; i++) {
      const x = wide ? W * (0.35 + 0.67 * Math.sqrt(rnd())) : W * rnd();
      const y = wide ? H * rnd() : H * (0.3 + 0.7 * rnd());
      add(x, y, 0.75 + rnd() * 0.25, false, 0.9);
    }
    for (let i = start; i < mesh.length; i++) {
      let best = -1, bd = Infinity;
      for (let j = start; j < mesh.length; j++) if (j !== i) { const d = (mesh[j].x - mesh[i].x) ** 2 + (mesh[j].y - mesh[i].y) ** 2; if (d < bd) { bd = d; best = j; } }
      if (best >= 0) links.push([i, best]);
    }
  }

  function measure() {
    const r = hero!.getBoundingClientRect();
    W = r.width; H = r.height;
    wide = window.innerWidth >= 980;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(W * dpr); canvas!.height = Math.round(H * dpr);
    svc = {};
    anchors.forEach((a) => {
      const b = a.getBoundingClientRect();
      const st = getComputedStyle(a);
      const markerRight = parseFloat(st.paddingRight) > parseFloat(st.paddingLeft);
      svc[a.dataset.s!] = { x: (markerRight ? b.right : b.left) - r.left, y: b.top + b.height / 2 - r.top };
    });
    if (copy) { const c = copy.getBoundingClientRect(); copyBox = { x: c.left - r.left, y: c.top - r.top, w: c.width, h: c.height }; }
    build();
  }

  // How strongly to draw at a point: fainter behind the text, fainter far away.
  function fade(X: number, Y: number, z: number) {
    let f = 0.28 + 0.72 * (1 - z);
    const inX = X > copyBox.x - 24 && X < copyBox.x + copyBox.w + 24;
    const inY = Y > copyBox.y - 24 && Y < copyBox.y + copyBox.h + 24;
    if (inX && inY) f *= 0.16;
    return f;
  }
  // A link whose two ends sit outside the text can still cross it, so test points along it.
  function crosses(a: Pt, b: Pt) {
    for (let t = 0.1; t < 1; t += 0.1) {
      const X = a.x + (b.x - a.x) * t, Y = a.y + (b.y - a.y) * t;
      if (X > copyBox.x - 16 && X < copyBox.x + copyBox.w + 16 && Y > copyBox.y - 16 && Y < copyBox.y + copyBox.h + 16) return true;
    }
    return false;
  }
  function segFade(a: { X: number; Y: number; z: number }, b: { X: number; Y: number; z: number }) {
    const f = Math.min(fade(a.X, a.Y, a.z), fade(b.X, b.Y, b.z));
    return crosses({ x: a.X, y: a.Y }, { x: b.X, y: b.Y }) ? Math.min(f, 0.16) : f;
  }

  const lerp = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const ease = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;

  function line(a: Pt, b: Pt, colour: string, alpha: number, width = 1, dash: number[] = []) {
    ctx!.globalAlpha = alpha; ctx!.strokeStyle = colour; ctx!.lineWidth = width; ctx!.setLineDash(dash);
    ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke(); ctx!.setLineDash([]);
  }

  // A small wireframe box seen from slightly above, with lit faces.
  function cube(cx: number, cy: number, size: number, rot: number, alpha: number, stroke: string, dashed = false) {
    const c = Math.cos(rot), s = Math.sin(rot), tilt = 0.55;
    const P = (x: number, y: number, z: number): Pt => ({ x: cx + (x * c - y * s) * size, y: cy + ((x * s + y * c) * tilt - z * 1.1) * size });
    const b = [P(-1, -1, 0), P(1, -1, 0), P(1, 1, 0), P(-1, 1, 0)];
    const t = [P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)];
    ctx!.globalAlpha = alpha; ctx!.lineWidth = 1; ctx!.strokeStyle = stroke; ctx!.setLineDash(dashed ? [3, 3] : []);
    // Two front faces and the top, filled so the box hides the lines behind it.
    const face = (pts: Pt[], fill: string) => { ctx!.beginPath(); pts.forEach((p, i) => (i ? ctx!.lineTo(p.x, p.y) : ctx!.moveTo(p.x, p.y))); ctx!.closePath(); ctx!.fillStyle = fill; ctx!.fill(); ctx!.stroke(); };
    const sides = [[b[0], b[1], t[1], t[0]], [b[1], b[2], t[2], t[1]], [b[2], b[3], t[3], t[2]], [b[3], b[0], t[0], t[3]]];
    sides.sort((p, q) => (p[0].y + p[1].y) - (q[0].y + q[1].y)).slice(2).forEach((f, i) => face(f, i ? col.tint2 : col.tint1));
    face(t, col.paper);
    ctx!.setLineDash([]);
  }

  function label(text: string, p: Pt, colour: string, alpha: number, align: CanvasTextAlign = 'left', weight = 600) {
    ctx!.globalAlpha = alpha; ctx!.font = `${weight} 14px "Plex Sans", system-ui, sans-serif`; ctx!.textAlign = align; ctx!.textBaseline = 'middle';
    // Keep labels inside the canvas.
    const w = ctx!.measureText(text).width;
    if (align === 'left') p = { x: Math.max(8, Math.min(p.x, W - 8 - w)), y: p.y };
    else if (align === 'right') p = { x: Math.max(8 + w, Math.min(p.x, W - 8)), y: p.y };
    ctx!.lineWidth = 4; ctx!.strokeStyle = col.paper; ctx!.lineJoin = 'round'; ctx!.strokeText(text, p.x, p.y);
    ctx!.fillStyle = colour; ctx!.fillText(text, p.x, p.y);
  }

  function dot(p: Pt, r: number, colour: string, alpha: number) {
    ctx!.globalAlpha = alpha; ctx!.fillStyle = colour; ctx!.beginPath(); ctx!.arc(p.x, p.y, r, 0, Math.PI * 2); ctx!.fill();
  }

  // Helper points for each behaviour, placed around the service's node.
  function rig(key: string) {
    const p = svc[key]; if (!p) return null;
    const k = wide ? Math.min(1, W / 1280) : 0.62;
    const o = (dx: number, dy: number): Pt => ({ x: p.x + dx * k, y: p.y + dy * k });
    switch (key) {
      case 'vpn': return { p, peer: o(-80, 70) };
      case 'edge': return { p, client: o(-120, -55), origin: o(60, 80) };
      case 'failover': return { p, up: wide ? o(110, -60) : o(-150, -30), a1: o(-70, -60), a2: o(-60, 50) };
      case 'mail': return { p, to: o(-80, 50) };
      case 'review': return { p, a: o(-90, -35), b: o(90, -60), c: o(30, 75) };
    }
    return null;
  }

  function drawActive(now: number) {
    if (!active) return;
    const r: any = rig(active.key); if (!r) return;
    const t = reduceMq.matches ? 99 : (now - active.t0) / 1000;
    const A = col.accent, at = (s: number) => t >= s;
    const steps = (anchors.find((x) => x.dataset.s === active!.key)?.dataset.steps ?? '').split('|');
    // A packet that runs from a to b between start and start+dur. stopAt < 1 stops it part way.
    const pkt = (a: Pt, b: Pt, start: number, dur = 0.7, colour = A) => {
      const u = (t - start) / dur; if (u <= 0 || u >= 1) return;
      dot(lerp(a, b, ease(u)), 3.2, colour, 1);
    };
    const LH = 18;
    switch (active.key) {
      case 'vpn': {
        // Handshake both ways, key check, then the tunnel comes up and carries traffic.
        cube(r.peer.x, r.peer.y, 5.5, 0.6, 1, at(1.0) ? A : col.text2);
        line(r.peer, r.p, col.text2, 0.6, 1, [2, 4]);
        pkt(r.peer, r.p, 0.05, 0.5, col.ink); pkt(r.p, r.peer, 0.6, 0.5, col.ink);
        if (at(1.1)) {
          const d = { x: r.p.x - r.peer.x, y: r.p.y - r.peer.y }, L = Math.hypot(d.x, d.y), n = { x: -d.y / L * 4, y: d.x / L * 4 };
          const end = lerp(r.peer, r.p, ease((t - 1.1) / 0.5));
          line({ x: r.peer.x + n.x, y: r.peer.y + n.y }, { x: end.x + n.x, y: end.y + n.y }, A, 0.95, 1.2);
          line({ x: r.peer.x - n.x, y: r.peer.y - n.y }, { x: end.x - n.x, y: end.y - n.y }, A, 0.95, 1.2);
        }
        pkt(r.peer, r.p, 1.7, 0.6); pkt(r.peer, r.p, 2.1, 0.6); pkt(r.p, r.peer, 2.4, 0.6);
        steps.forEach((s, i) => at([0, 1.0, 1.6][i] ?? 9) && label(s, { x: r.peer.x - 14, y: r.peer.y + 22 + i * LH }, i === steps.length - 1 ? col.accentInk : col.text2, 1));
        break;
      }
      case 'edge': {
        // Requests go through Cloudflare to the origin; a direct attempt is stopped at the firewall.
        cube(r.client.x, r.client.y, 5.5, 0.6, 1, col.text2); cube(r.origin.x, r.origin.y, 6.5, 0.6, 1, A);
        line(r.client, r.p, A, 0.9, 1.4); line(r.p, r.origin, A, 0.9, 1.4);
        pkt(r.client, r.p, 0.05, 0.45); pkt(r.p, r.origin, 0.5, 0.45); pkt(r.client, r.p, 0.45, 0.45); pkt(r.p, r.origin, 0.9, 0.45);
        if (at(1.4)) {
          line(r.client, r.origin, col.text2, 0.7, 1, [3, 4]);
          const m = lerp(r.client, r.origin, 0.55);
          const u = Math.min(1, (t - 1.4) / 0.5);
          if (u < 1) dot(lerp(r.client, m, ease(u)), 3.2, col.ink, 1);
          if (at(1.9)) {
            ctx!.globalAlpha = 1; ctx!.strokeStyle = A; ctx!.lineWidth = 2;
            ctx!.beginPath(); ctx!.moveTo(m.x - 5, m.y - 5); ctx!.lineTo(m.x + 5, m.y + 5); ctx!.moveTo(m.x + 5, m.y - 5); ctx!.lineTo(m.x - 5, m.y + 5); ctx!.stroke();
          }
        }
        if (at(0)) label(steps[0], { x: r.client.x - 14, y: r.client.y - 20 }, col.text2, 1);
        if (at(1.9) && steps[1]) label(steps[1], { x: r.origin.x + 16, y: r.origin.y + 20 }, col.accentInk, 1);
        break;
      }
      case 'failover': {
        const down = at(0.7);
        cube(r.up.x, r.up.y, 5.5, 0.6, 1, col.text2);
        cube(r.a1.x, r.a1.y, 7, 0.6, 1, down ? A : col.text2, down);
        cube(r.a2.x, r.a2.y, 7, 0.6, 1, at(1.6) ? A : col.text2);
        line(r.p, r.a1, A, 0.7, 1, [2, 3]); line(r.p, r.a2, A, 0.7, 1, [2, 3]);
        line(r.up, r.a1, down ? col.lines : A, down ? 0.5 : 0.9, 1.2);
        if (at(1.6)) line(r.up, r.a2, A, 0.9, 1.4);
        pkt(r.up, r.a1, 0, 0.6); pkt(r.p, r.a1, 0.9, 0.4, col.ink); pkt(r.p, r.a2, 1.2, 0.4, col.ink);
        pkt(r.up, r.a2, 1.7, 0.6); pkt(r.up, r.a2, 2.1, 0.6);
        if (at(0.7)) label(steps[0], { x: r.a1.x + 16, y: r.a1.y - 16 }, col.text2, 1);
        if (at(1.7)) label(steps[1], { x: r.a2.x + 16, y: r.a2.y + 20 }, col.accentInk, 1);
        break;
      }
      case 'mail': {
        // The message travels to the receiving server, which checks it one record at a time.
        line(r.p, r.to, A, 0.9, 1.4);
        cube(r.to.x, r.to.y, 5.5, 0.6, 1, at(2.0) ? A : col.text2);
        const u = Math.min(1, t / 0.9);
        if (u < 1) { const q = lerp(r.p, r.to, ease(u)); ctx!.globalAlpha = 1; ctx!.strokeStyle = A; ctx!.lineWidth = 1.2; ctx!.strokeRect(q.x - 5, q.y - 3.5, 10, 7); ctx!.beginPath(); ctx!.moveTo(q.x - 5, q.y - 3.5); ctx!.lineTo(q.x, q.y + 0.5); ctx!.lineTo(q.x + 5, q.y - 3.5); ctx!.stroke(); }
        steps.forEach((s, i) => at(1.0 + i * 0.45) && label(s, { x: r.to.x - 14, y: r.to.y - LH + i * LH }, i === steps.length - 1 ? col.accentInk : col.text2, 1, 'right'));
        break;
      }
      case 'review': {
        // A scan sweeps out; each box it passes is checked, and the exposed one stays marked.
        const R = 24 + ease(t / 1.3) * 130;
        if (t < 1.5) { ctx!.globalAlpha = 0.7 * (1 - t / 1.5); ctx!.strokeStyle = A; ctx!.lineWidth = 1; ctx!.beginPath(); ctx!.ellipse(r.p.x, r.p.y, R, R * 0.55, 0, 0, Math.PI * 2); ctx!.stroke(); }
        [r.a, r.b, r.c].forEach((q: Pt, i: number) => {
          const d = Math.hypot((q.x - r.p.x), (q.y - r.p.y) / 0.55);
          const reached = R >= d || t >= 1.5;
          const flagged = i === 2 && reached;
          line(r.p, q, flagged ? A : col.lines, flagged ? 0.9 : 0.7, flagged ? 1.3 : 1);
          cube(q.x, q.y, 5.5, 0.6, 1, flagged ? A : reached ? col.ink : col.text2);
        });
        if (at(0)) label(steps[0], { x: r.p.x - 16, y: r.p.y + 24 }, col.text2, 1, 'right', 500);
        if (at(1.5)) label(steps[1], { x: r.c.x + 16, y: r.c.y + 4 }, col.accentInk, 1);
        break;
      }
    }
  }

  // Service hub: a box on a small base plate, so hubs read as stations.
  // A service hub: the same base plate for all five, and one line symbol each,
  // so the services read apart without colour.
  function hub(p: Pt, colour: string, key = '', width = 1.3) {
    const w = 13, h = 6.5;
    const c = ctx!;
    c.globalAlpha = 0.9; c.strokeStyle = colour; c.lineWidth = 1; c.setLineDash([]);
    c.beginPath(); c.moveTo(p.x - w, p.y + 4); c.lineTo(p.x, p.y + 4 - h); c.lineTo(p.x + w, p.y + 4); c.lineTo(p.x, p.y + 4 + h); c.closePath(); c.stroke();
    const x = p.x, y = p.y - 4;
    // A paper tile so the lines behind never run through the symbol.
    c.globalAlpha = 1; c.fillStyle = col.paper; c.lineWidth = width; c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath(); c.rect(x - 9, y - 9, 18, 18); c.fill(); c.stroke();
    c.beginPath();
    switch (key) {
      case 'vpn': // padlock
        c.rect(x - 4.5, y - 1, 9, 6.5);
        c.moveTo(x - 2.8, y - 1); c.lineTo(x - 2.8, y - 3.2); c.arc(x, y - 3.2, 2.8, Math.PI, 0); c.lineTo(x + 2.8, y - 1);
        break;
      case 'edge': // shield
        c.moveTo(x, y - 6); c.lineTo(x + 5, y - 4); c.lineTo(x + 5, y); c.quadraticCurveTo(x + 5, y + 4.5, x, y + 6.5); c.quadraticCurveTo(x - 5, y + 4.5, x - 5, y); c.lineTo(x - 5, y - 4); c.closePath();
        break;
      case 'failover': // two servers and a switch-over arrow
        c.rect(x - 5.5, y - 5.5, 7, 4); c.rect(x - 5.5, y + 1.5, 7, 4);
        c.moveTo(x + 2.5, y - 3.5); c.quadraticCurveTo(x + 6, y - 3.5, x + 6, y); c.quadraticCurveTo(x + 6, y + 3.5, x + 2.5, y + 3.5);
        c.moveTo(x + 4.3, y + 2); c.lineTo(x + 2.5, y + 3.5); c.lineTo(x + 4.3, y + 5);
        break;
      case 'mail': // envelope
        c.rect(x - 5.5, y - 4, 11, 8); c.moveTo(x - 5.5, y - 4); c.lineTo(x, y + 0.5); c.lineTo(x + 5.5, y - 4);
        break;
      case 'review': // magnifier
        c.arc(x - 1, y - 1, 3.8, 0, Math.PI * 2); c.moveTo(x + 1.8, y + 1.8); c.lineTo(x + 5.5, y + 5.5);
        break;
      default:
        c.rect(x - 4, y - 4, 8, 8);
    }
    c.stroke();
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  // One short, once-a-visit hint that the services can be explored.
  let cue: { t0: number } | null = null;
  function drawCue(now: number) {
    if (!cue) return;
    const keys = Object.keys(svc), t = (now - cue.t0) / 1000;
    keys.forEach((key, i) => {
      const u = t - i * 0.18;
      const a = anchors.find((x) => x.dataset.s === key);
      const on = u > 0 && u < 0.5;
      a?.classList.toggle('cue', on);
      if (on) hub(svc[key], col.accent, key);
    });
    if (t > keys.length * 0.18 + 0.6) { cue = null; anchors.forEach((a) => a.classList.remove('cue')); }
  }

  function frame(now: number) {
    raf = 0;
    par.x += (parT.x - par.x) * 0.06; par.y += (parT.y - par.y) * 0.06;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.clearRect(0, 0, W, H);
    mesh.forEach((n) => { const p = project(n); n.X = p.X; n.Y = p.Y; n.s = p.s; });

    // Links: fine, fogged by depth. Far links are thinner and lighter.
    links.forEach(([i, j]) => {
      const a = mesh[i], b = mesh[j];
      const f = segFade(a, b);
      const far = Math.max(a.z, b.z) > 0.7;
      line({ x: a.X, y: a.Y }, { x: b.X, y: b.Y }, far ? (light ? col.text2 : col.lines) : col.text2, (far ? (light ? 0.34 : 0.5) : light ? 0.44 : 0.3) * f, far ? 0.6 : 0.8);
    });
    // The backbone carries the meaningful traffic, so it is the strongest line.
    backbone.forEach(([i, j]) => {
      const a = mesh[i], b = mesh[j];
      const f = segFade(a, b);
      line({ x: a.X, y: a.Y }, { x: b.X, y: b.Y }, light ? col.ink : col.text2, (light ? 0.5 : 0.45) * f, 1);
    });
    // Nodes, back to front.
    [...mesh].sort((a, b) => b.z - a.z).forEach((n) => {
      const f = fade(n.X, n.Y, n.z);
      if (n.near) cube(n.X, n.Y, n.size, n.ry, 0.4 * f, col.text2);
      else if (n.cube && n.size) cube(n.X, n.Y, n.size * n.s, n.ry, 0.85 * f, col.text2);
      else if (n.size) dot({ x: n.X, y: n.Y }, n.size * n.s, col.text2, (light ? 0.85 : 0.7) * f);
    });

    // Ambient packets: a few at a time, along the backbone, away from the text.
    if (running && !reduceMq.matches) {
      if (now - lastSpawn > 650 && packets.length < 5) {
        lastSpawn = now;
        const pool = Math.random() < 0.7 ? backbone : links;
        const cands = pool.filter(([i, j]) => fade(mesh[i].X, mesh[i].Y, 0) > 0.5 && fade(mesh[j].X, mesh[j].Y, 0) > 0.5 && !crosses({ x: mesh[i].X, y: mesh[i].Y }, { x: mesh[j].X, y: mesh[j].Y }));
        if (cands.length) { const [a, b] = cands[Math.floor(Math.random() * cands.length)]; packets.push({ a, b, t0: now, dur: 1400 + Math.random() * 900 }); }
      }
      packets = packets.filter((k) => now - k.t0 < k.dur);
      packets.forEach((k) => {
        const u = (now - k.t0) / k.dur, a = mesh[k.a], b = mesh[k.b];
        dot(lerp({ x: a.X, y: a.Y }, { x: b.X, y: b.Y }, u), 1.8, col.ink, 0.55 * Math.sin(u * Math.PI));
      });
    }

    // Service hubs: larger, on a base plate, accent when active.
    Object.entries(svc).forEach(([key, p]) => hub(p, active?.key === key ? col.accent : col.ink, key));
    drawActive(now);
    drawCue(now);
    ctx!.globalAlpha = 1;

    if (running || cue) raf = requestAnimationFrame(frame);
  }

  function start() { if (!running && visible && !reduceMq.matches && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function still() { if (!running && !raf) raf = requestAnimationFrame(frame); }

  // Services: hover and keyboard focus show a behaviour; on touch the first
  // tap shows it and the second opens the service.
  let touchAt = 0;
  let interacted = false;
  const show = (key: string) => {
    interacted = true; cue = null; anchors.forEach((a) => a.classList.remove('cue'));
    if (active?.key === key) return;
    active = { key, t0: performance.now() };
    anchors.forEach((a) => a.setAttribute('aria-current', String(a.dataset.s === key)));
    const a = anchors.find((x) => x.dataset.s === key);
    if (live && a) live.textContent = a.dataset.says ?? '';
    if (running) return; still();
  };
  const clear = () => { active = null; anchors.forEach((a) => a.removeAttribute('aria-current')); if (live) live.textContent = ''; if (!running) still(); };
  anchors.forEach((a) => {
    const key = a.dataset.s!;
    a.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') touchAt = performance.now(); });
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(key); });
    a.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && document.activeElement !== a) clear(); });
    a.addEventListener('focus', () => { if (performance.now() - touchAt > 600) show(key); });
    a.addEventListener('blur', () => clear());
    a.addEventListener('click', (e) => { if (performance.now() - touchAt < 600 && active?.key !== key) { e.preventDefault(); show(key); } });
  });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || reduceMq.matches) return;
    parT = { x: (e.clientX / window.innerWidth - 0.5) * 2, y: (e.clientY / window.innerHeight - 0.5) * 2 };
  }, { passive: true });

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  new ResizeObserver(() => { measure(); still(); }).observe(hero);
  darkMq.addEventListener('change', () => { readColours(); still(); });
  reduceMq.addEventListener('change', () => { if (reduceMq.matches) { stop(); still(); } else start(); });
  // The preview's theme switch changes colours without a media change.
  new MutationObserver(() => { readColours(); still(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tw-theme', 'class'] });

  // The hint runs once per visit, only if nobody has touched the services yet.
  window.setTimeout(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('net-cue') === '1'; sessionStorage.setItem('net-cue', '1'); } catch { /* storage blocked */ }
    if (seen || interacted || reduceMq.matches || !visible) return;
    cue = { t0: performance.now() };
    if (!raf) raf = requestAnimationFrame(frame);
  }, 1600);

  readColours();
  document.fonts?.ready.then(() => { measure(); still(); });
  measure();
  if (reduceMq.matches) still(); else start();
}
