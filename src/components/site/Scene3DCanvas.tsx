import { useEffect, useRef } from "react";
import * as THREE from "three";

export type Variant = "core" | "knot" | "gyro" | "wave" | "helix" | "stack" | "web" | "mobile" | "cloud" | "hardware";

type Built = { group: THREE.Object3D; update: (t: number) => void };
type Ctx = { accent: () => THREE.Color; line: () => THREE.Color; tag: (m: THREE.Material, accent: boolean) => void };

const edges = (geo: THREE.BufferGeometry, ctx: Ctx, accent: boolean, opacity = 1) => {
  const m = new THREE.LineBasicMaterial({ color: accent ? ctx.accent() : ctx.line(), transparent: true, opacity });
  ctx.tag(m, accent);
  return new THREE.LineSegments(new THREE.EdgesGeometry(geo), m);
};
const wireMesh = (geo: THREE.BufferGeometry, ctx: Ctx, accent: boolean, opacity = 0.7) => {
  const m = new THREE.MeshBasicMaterial({ color: accent ? ctx.accent() : ctx.line(), wireframe: true, transparent: true, opacity });
  ctx.tag(m, accent);
  return new THREE.Mesh(geo, m);
};
const points = (arr: Float32Array, ctx: Ctx, accent: boolean, size = 0.04, opacity = 0.8) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const m = new THREE.PointsMaterial({ size, color: accent ? ctx.accent() : ctx.line(), transparent: true, opacity });
  ctx.tag(m, accent);
  return new THREE.Points(g, m);
};
const dust = (ctx: Ctx) => {
  const N = 450, a = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 4 + Math.random() * 5, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    a.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
  }
  return points(a, ctx, false, 0.03, 0.55);
};

const builders: Record<Variant, (ctx: Ctx) => Built> = {
  core(ctx) {
    const g = new THREE.Group();
    const outer = edges(new THREE.IcosahedronGeometry(2.3, 1), ctx, false, 0.9);
    const mid = edges(new THREE.OctahedronGeometry(1.5, 0), ctx, true);
    const inner = edges(new THREE.BoxGeometry(0.9, 0.9, 0.9), ctx, false);
    g.add(outer, mid, inner, dust(ctx));
    const orb = Array.from({ length: 6 }, (_, i) => {
      const m = edges(new THREE.BoxGeometry(0.28, 0.28, 0.28), ctx, i % 2 === 0, 0.9);
      g.add(m);
      return { m, r: 2.9 + (i % 3) * 0.35, s: 0.25 + i * 0.07, o: (i / 6) * Math.PI * 2 };
    });
    return { group: g, update: (t) => {
      outer.rotation.set(t * 0.12, t * 0.18, 0);
      mid.rotation.set(-t * 0.3, t * 0.22, t * 0.1);
      inner.rotation.set(t * 0.5, -t * 0.4, 0);
      orb.forEach((o, i) => {
        const a = o.o + t * o.s;
        o.m.position.set(Math.cos(a) * o.r, Math.sin(a * 1.3) * 1.2, Math.sin(a) * o.r);
        o.m.rotation.set(t, t * 0.7 + i, 0);
      });
    } };
  },
  knot(ctx) {
    const g = new THREE.Group();
    const knot = wireMesh(new THREE.TorusKnotGeometry(1.5, 0.45, 160, 18), ctx, true, 0.65);
    const ring = wireMesh(new THREE.TorusGeometry(2.9, 0.02, 8, 120), ctx, false, 0.9);
    const ring2 = wireMesh(new THREE.TorusGeometry(2.5, 0.02, 8, 120), ctx, false, 0.6);
    g.add(knot, ring, ring2, dust(ctx));
    return { group: g, update: (t) => {
      knot.rotation.set(t * 0.25, t * 0.35, 0);
      ring.rotation.set(Math.PI / 2.4, t * 0.3, 0);
      ring2.rotation.set(t * 0.2, Math.PI / 3, t * 0.25);
    } };
  },
  gyro(ctx) {
    const g = new THREE.Group();
    const rings = [2.8, 2.2, 1.6].map((r, i) => {
      const m = wireMesh(new THREE.TorusGeometry(r, 0.035, 8, 100), ctx, i === 1, 0.95);
      g.add(m);
      return m;
    });
    const sphere = wireMesh(new THREE.SphereGeometry(1.0, 16, 12), ctx, true, 0.5);
    g.add(sphere, dust(ctx));
    return { group: g, update: (t) => {
      rings[0].rotation.set(t * 0.4, 0, 0);
      rings[1].rotation.set(0, t * 0.5, Math.PI / 4);
      rings[2].rotation.set(t * 0.3, t * 0.6, 0);
      sphere.rotation.y = -t * 0.3;
    } };
  },
  wave(ctx) {
    const g = new THREE.Group();
    const W = 48, H = 48, arr = new Float32Array(W * H * 3);
    const pts = points(arr, ctx, true, 0.05, 0.9);
    g.add(pts);
    const base = edges(new THREE.BoxGeometry(5.4, 0.01, 5.4), ctx, false, 0.5);
    g.add(base, dust(ctx));
    g.rotation.x = 0.6;
    g.scale.setScalar(0.72);
    return { group: g, update: (t) => {
      let i = 0;
      for (let x = 0; x < W; x++) for (let z = 0; z < H; z++) {
        const px = (x / (W - 1) - 0.5) * 5.4, pz = (z / (H - 1) - 0.5) * 5.4;
        arr[i++] = px;
        arr[i++] = Math.sin(px * 1.6 + t * 1.4) * 0.45 + Math.cos(pz * 1.6 + t) * 0.45;
        arr[i++] = pz;
      }
      (pts.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      g.rotation.y = t * 0.12;
    } };
  },
  helix(ctx) {
    const g = new THREE.Group();
    const N = 60, a = new Float32Array(N * 3), b = new Float32Array(N * 3);
    const rungs: THREE.Line[] = [];
    for (let i = 0; i < N; i++) {
      const y = (i / N - 0.5) * 6, ang = i * 0.42;
      a.set([Math.cos(ang) * 1.3, y, Math.sin(ang) * 1.3], i * 3);
      b.set([Math.cos(ang + Math.PI) * 1.3, y, Math.sin(ang + Math.PI) * 1.3], i * 3);
      if (i % 2 === 0) {
        const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(a[i * 3], y, a[i * 3 + 2]), new THREE.Vector3(b[i * 3], y, b[i * 3 + 2])]);
        const lm = new THREE.LineBasicMaterial({ color: ctx.line(), transparent: true, opacity: 0.4 });
        ctx.tag(lm, false);
        const l = new THREE.Line(lg, lm);
        rungs.push(l);
        g.add(l);
      }
    }
    g.add(points(a, ctx, true, 0.12, 1), points(b, ctx, false, 0.12, 1), dust(ctx));
    return { group: g, update: (t) => { g.rotation.y = t * 0.35; g.rotation.z = 0.35; } };
  },
  stack(ctx) {
    const g = new THREE.Group();
    const layers = [0, 1, 2, 3].map((i) => {
      const m = edges(new THREE.BoxGeometry(3.2 - i * 0.3, 0.22, 3.2 - i * 0.3), ctx, i === 3, 0.95);
      g.add(m);
      return m;
    });
    g.add(dust(ctx));
    g.rotation.x = 0.5;
    return { group: g, update: (t) => {
      layers.forEach((l, i) => {
        l.position.y = (i - 1.5) * (0.75 + Math.sin(t * 1.1) * 0.25);
        l.rotation.y = t * (0.25 + i * 0.12) * (i % 2 ? 1 : -1);
      });
    } };
  },
  web(ctx) {
    const g = new THREE.Group();
    const win = edges(new THREE.BoxGeometry(4.2, 2.8, 0.15), ctx, false);
    const bar = edges(new THREE.BoxGeometry(4.2, 0.35, 0.18), ctx, true);
    bar.position.y = 1.225;
    const blocks = [[-1.2, 0.1, 1.5, 1.0], [1.1, 0.1, 1.4, 1.0], [-1.2, -0.95, 1.5, 0.5], [1.1, -0.95, 1.4, 0.5]].map(([x, y, w, h], i) => {
      const b = edges(new THREE.BoxGeometry(w, h, 0.12), ctx, i === 1);
      b.position.set(x, y, 0.2);
      g.add(b);
      return b;
    });
    g.add(win, bar, dust(ctx));
    return { group: g, update: (t) => { g.rotation.y = Math.sin(t * 0.5) * 0.5; blocks.forEach((b, i) => (b.position.z = 0.2 + Math.sin(t * 1.5 + i) * 0.25)); } };
  },
  mobile(ctx) {
    const g = new THREE.Group();
    const body = edges(new THREE.BoxGeometry(1.7, 3.4, 0.22), ctx, false);
    const screen = wireMesh(new THREE.PlaneGeometry(1.4, 3.0, 5, 10), ctx, true, 0.55);
    screen.position.z = 0.12;
    const r1 = wireMesh(new THREE.TorusGeometry(2.6, 0.02, 8, 100), ctx, false, 0.8);
    const r2 = wireMesh(new THREE.TorusGeometry(3.1, 0.02, 8, 100), ctx, false, 0.5);
    g.add(body, screen, r1, r2, dust(ctx));
    return { group: g, update: (t) => { g.rotation.y = t * 0.5; r1.rotation.set(Math.PI / 2.2, t * 0.4, 0); r2.rotation.set(Math.PI / 1.8, -t * 0.3, 0); } };
  },
  cloud(ctx) {
    const g = new THREE.Group();
    const spots: [number, number, number, number][] = [[0, 0, 0, 1.1], [-1.9, 0.8, 0.4, 0.7], [1.9, 0.6, -0.3, 0.8], [-0.9, -1.2, 0.8, 0.6], [1.1, -1.1, 0.5, 0.55], [0.2, 1.5, -0.6, 0.5]];
    const parts = spots.map(([x, y, z, r], i) => {
      const m = wireMesh(new THREE.IcosahedronGeometry(r, 1), ctx, i === 0, 0.8);
      m.position.set(x, y, z);
      g.add(m);
      return m;
    });
    const pts: THREE.Vector3[] = [];
    spots.slice(1).forEach(([x, y, z]) => pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z)));
    const lm = new THREE.LineBasicMaterial({ color: ctx.line(), transparent: true, opacity: 0.5 });
    ctx.tag(lm, false);
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lm), dust(ctx));
    return { group: g, update: (t) => { g.rotation.y = t * 0.25; parts.forEach((p, i) => (p.rotation.set(t * 0.3 + i, t * 0.2, 0))); } };
  },
  hardware(ctx) {
    const g = new THREE.Group();
    const chip = edges(new THREE.BoxGeometry(2.4, 0.3, 2.4), ctx, true);
    const die = edges(new THREE.BoxGeometry(1.2, 0.34, 1.2), ctx, false);
    g.add(chip, die);
    for (let i = 0; i < 8; i++) {
      const o = -1.05 + i * 0.3;
      [[o, 1.45, 0], [o, -1.45, 0], [1.45, o, 1], [-1.45, o, 1]].forEach(([a, b, rot]) => {
        const pin = edges(new THREE.BoxGeometry(rot ? 0.5 : 0.1, 0.06, rot ? 0.1 : 0.5), ctx, false, 0.8);
        pin.position.set(rot ? a : a, 0, rot ? b : b);
        g.add(pin);
      });
    }
    g.add(dust(ctx));
    g.rotation.x = 0.6;
    return { group: g, update: (t) => { g.rotation.y = t * 0.4; die.position.y = Math.sin(t * 2) * 0.12; } };
  },
};

export function Scene3DCanvas({ variant = "core", className }: { variant?: Variant; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dark = () => document.documentElement.classList.contains("dark");
    const accent = () => new THREE.Color(dark() ? "#ff6a2b" : "#e2490f");
    const line = () => new THREE.Color(dark() ? "#efe9dd" : "#1c1a17");
    const tagged: { m: THREE.Material & { color?: THREE.Color }; accent: boolean }[] = [];
    const ctx: Ctx = { accent, line, tag: (m, a) => tagged.push({ m: m as any, accent: a }) };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);
    const root = new THREE.Group();
    scene.add(root);
    const built = builders[variant](ctx);
    root.add(built.group);

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      built.update(reduce ? 0 : clock.getElapsedTime());
      root.rotation.y += (target.x * 0.6 - root.rotation.y) * 0.05;
      root.rotation.x += (target.y * 0.4 - root.rotation.x) * 0.05;
      const sy = reduce ? 0 : window.scrollY;
      root.rotation.z = sy * 0.0007;
      root.position.y = Math.min(sy, 800) * 0.0018;
      const A = accent(), L = line();
      tagged.forEach(({ m, accent: a }) => m.color?.copy(a ? A : L));
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant]);

  return <div ref={host} className={className} aria-hidden="true" />;
}
