// 糙活工具箱：用代码搭形状，同时记下每条棱。
// 棱和面用同一批顶点（都抖过一次），所以线稿和实体天然对得上。
import * as THREE from 'three';
import { rng } from './textures.js';

export const hex = (h) => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.hypot(...a) || 1e-9;
const norm = (a) => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l]; };
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export class Kit {
  constructor(seed = 1) {
    this.R = rng(seed); this.flat = this.buf(); this.round = this.buf(); this.lines = []; // {pts,w,delay,zb,chalk,rank}
    this.delay = 0; this.zb = 0; this.rank = 1; this.jit = .05; this.dark = 0; this.chalk = 0;
  }
  buf() { return { p: [], n: [], c: [], k: [], u: [] }; }
  j(v, a = this.jit) { return v + (this.R() - .5) * 2 * a; }
  with(o, fn) { const old = {}; for (const k in o) { old[k] = this[k]; this[k] = o[k]; } fn(); Object.assign(this, old); return this; }
  vert(b, p, n, c, dark, win, uv) { b.p.push(...p); b.n.push(...n); b.c.push(...c); b.k.push(this.delayAt ? this.delayAt(p) : this.delay, this.zb, dark, win); b.u.push(...(uv || [-1, -1])); }
  tri(a, b, c, col, o = {}) {
    const n = o.n || norm(cross(sub(b, a), sub(c, a))), d = (i) => (o.dark ? (Array.isArray(o.dark) ? o.dark[i] : o.dark) : 0) + this.dark;
    [a, b, c].forEach((p, i) => this.vert(this.flat, p, n, col, d(i), o.win || 0, o.uv && o.uv[i]));
  }
  quad(a, b, c, d, col, o = {}) {
    const k = o.dark, uv = o.uv && (o.uv.length === 4 && typeof o.uv[0] === 'number' ? [[o.uv[0], o.uv[1]], [o.uv[2], o.uv[1]], [o.uv[2], o.uv[3]], [o.uv[0], o.uv[3]]] : o.uv);
    const K = Array.isArray(k) ? k : [k || 0, k || 0, k || 0, k || 0];
    this.tri(a, b, c, col, { ...o, dark: [K[0], K[1], K[2]], uv: uv && [uv[0], uv[1], uv[2]] });
    this.tri(a, c, d, col, { ...o, dark: [K[0], K[2], K[3]], uv: uv && [uv[0], uv[2], uv[3]] });
  }
  line(pts, w = 2, o = {}) { this.lines.push({ pts, w, dl: this.delayAt ? pts.map(this.delayAt) : null, delay: this.delay, zb: this.zb, chalk: o.chalk ?? this.chalk, rank: o.rank ?? this.rank }); }
  loop(pts, w, o) { this.line([...pts, pts[0]], w, o); }

  // 盒子：底面中心 (x,y,z)，可以上大下小、歪着
  box(x, y, z, w, h, d, col, o = {}) {
    const t = o.top ?? 1, lx = o.lean ?? 0, a = o.jit ?? this.jit, v = [];
    for (const yy of [0, 1]) for (const [sx, sz] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
      const s = yy ? t : 1; v.push([this.j(x + sx * w / 2 * s + yy * lx, a), y + yy * h + (yy ? this.j(0, a) : 0), this.j(z + sz * d / 2 * s, a)]);
    }
    if (o.rot) { const c = Math.cos(o.rot), s = Math.sin(o.rot); v.forEach(p => { const dx = p[0] - x, dz = p[2] - z; p[0] = x + dx * c + dz * s; p[2] = z - dx * s + dz * c; }); }
    const C = o.cols || {}, lw = o.lw ?? 2.4, dk = o.dark || 0;
    const g = o.grime ?? .0;
    this.quad(v[0], v[1], v[5], v[4], C.f || col, { dark: [dk + g, dk + g, dk, dk], uv: o.uvF });
    this.quad(v[1], v[2], v[6], v[5], C.r || col, { dark: [dk + g, dk + g, dk, dk], uv: o.uvR });
    this.quad(v[3], v[0], v[4], v[7], C.l || col, { dark: [dk + g, dk + g, dk, dk], uv: o.uvL });
    this.quad(v[2], v[3], v[7], v[6], C.b || col, { dark: dk });
    if (!o.noTop) this.quad(v[4], v[5], v[6], v[7], C.t || col, { dark: dk, uv: o.uvT });
    if (!o.noBottom) this.quad(v[3], v[2], v[1], v[0], C.b || col, { dark: dk + .3 });
    if (lw) {
      const E = o.edges || 'all';
      this.loop([v[0], v[1], v[5], v[4]], lw);
      this.line([v[5], v[6], v[7], v[4]], lw * .85); this.line([v[1], v[2], v[6]], lw * .85); this.line([v[0], v[3], v[7]], lw * .7); this.line([v[2], v[3]], lw * .6);
    }
    return v;
  }
  // 平面多边形（凸），pts 逆时针朝外
  poly(pts, col, o = {}) { const u = o.uv; for (let i = 1; i < pts.length - 1; i++) this.tri(pts[0], pts[i], pts[i + 1], col, { ...o, uv: u && [u[0], u[i], u[i + 1]] }); if (o.lw) this.loop(pts, o.lw); }
  // 沿 z 拉伸的多边形
  prism(P, z0, z1, col, o = {}) {
    const a = o.jit ?? this.jit, F = P.map(([x, y]) => [this.j(x, a), this.j(y, a), z1]), B = F.map(p => [this.j(p[0], a * .5), p[1], z0]);
    this.poly(F, col, { uv: o.uv }); this.poly([...B].reverse(), o.back || col);
    F.forEach((p, i) => { const q = (i + 1) % F.length; this.quad(B[i], B[q], F[q], p, (o.sides && o.sides[i]) || o.side || col, { dark: o.sideDark || 0 }); });
    const lw = o.lw ?? 2.4; if (lw) { this.loop(F, lw); this.loop(B, lw * .7); F.forEach((p, i) => this.line([p, B[i]], lw * .8)); }
    return [F, B];
  }
  // 贴在墙上的一片：中心、右向、上向
  panel(c, r, u, w, h, col, o = {}) {
    const a = o.jit ?? this.jit * .7, n = norm(cross(r, u)), P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, k]) => add(add(add(c, r, this.j(i * w / 2, a)), u, this.j(k * h / 2, a)), n, o.off ?? .02));
    this.quad(P[0], P[1], P[2], P[3], col, { win: o.win, uv: o.uv, dark: o.dark });
    if (o.lw !== 0) this.loop(P, o.lw ?? 2);
    return P;
  }
  // 车出来的圆东西：剖面 [[r,y]…]
  lathe(x, y, z, prof, seg, col, o = {}) {
    const b = o.hull === false ? this.flat : this.round, sx = o.sx ?? 1, sz = o.sz ?? 1, tilt = o.m;
    const pt = (r, h, a) => { let p = [r * Math.cos(a) * sx, h, r * Math.sin(a) * sz]; if (tilt) p = tilt(p); return [p[0] + x, p[1] + y, p[2] + z]; };
    const ns = prof.map((_, i) => { const a = prof[Math.max(0, i - 1)], c = prof[Math.min(prof.length - 1, i + 1)]; return norm([c[1] - a[1], -(c[0] - a[0]), 0]); });
    const nn = (k, a) => { let n = [ns[k][0] * Math.cos(a), ns[k][1], ns[k][0] * Math.sin(a)]; if (tilt) n = tilt(n); return norm(n); };
    for (let i = 0; i < prof.length - 1; i++) for (let s = 0; s < seg; s++) {
      const a0 = s / seg * 6.283185, a1 = (s + 1) / seg * 6.283185, [r0, h0] = prof[i], [r1, h1] = prof[i + 1];
      const A = pt(r0, h0, a0), B = pt(r0, h0, a1), C = pt(r1, h1, a1), D = pt(r1, h1, a0);
      const cc = o.colAt ? o.colAt(i, s) : col, dk = (o.dark || 0) + this.dark;
      const f = o.flip;
      const q = [[A, nn(i, a0)], [D, nn(i + 1, a0)], [C, nn(i + 1, a1)], [A, nn(i, a0)], [C, nn(i + 1, a1)], [B, nn(i, a1)]];
      const ord = f ? [0, 2, 1, 3, 5, 4] : [0, 1, 2, 3, 4, 5];
      ord.forEach(k => { const v = q[k]; const n = f ? v[1].map(t => -t) : v[1]; this.vert(b, v[0], n, cc, dk, o.win || 0); });
    }
    (o.rings || []).forEach(([i, w]) => { const P = []; const st = this.R() * 6; for (let s = 0; s <= 22; s++) P.push(pt(prof[i][0], prof[i][1], st + s / 22 * 6.6)); this.line(P, w); });
  }
  ball(x, y, z, r, col, o = {}) { const n = o.n || 7, P = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + i / n * Math.PI; P.push([Math.cos(a) * r, Math.sin(a) * r * (o.sy ?? 1)]); } this.lathe(x, y, z, P, o.seg || 12, col, o); }
  // 圆管，沿折线
  tube(pts, r, col, o = {}) {
    const n = o.seg || 7, b = o.hull === false ? this.flat : this.round, rings = [];
    let up = [0, 0, 1];
    pts.forEach((p, i) => {
      const t = norm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])); if (Math.abs(t[2]) > .9) up = [0, 1, 0];
      const s = norm(cross(t, up)), v = cross(s, t), R = [];
      const rr = Array.isArray(r) ? r[0] + (r[1] - r[0]) * i / (pts.length - 1) : r;
      for (let k = 0; k < n; k++) { const a = k / n * 6.283185, d = add([s[0] * Math.cos(a), s[1] * Math.cos(a), s[2] * Math.cos(a)], v, Math.sin(a)); R.push([add(p, d, rr), d]); }
      rings.push(R);
    });
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) { const q = (k + 1) % n, A = rings[i][k], B = rings[i][q], C = rings[i + 1][q], D = rings[i + 1][k];[A, C, B, A, D, C].forEach(v => this.vert(b, v[0], v[1], col, (o.dark || 0) + this.dark, 0)); }
  }
  geometry(which) {
    const b = this[which], g = new THREE.BufferGeometry(), f = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n);
    g.setAttribute('position', f(b.p, 3)); g.setAttribute('normal', f(b.n, 3)); g.setAttribute('color', f(b.c, 3)); g.setAttribute('aK', f(b.k, 4)); g.setAttribute('aUv', f(b.u, 2));
    return g;
  }
  merged() { const k = new Kit(); for (const a of ['p', 'n', 'c', 'k', 'u']) k.flat[a] = [...this.flat[a], ...this.round[a]]; return k.geometry('flat'); }
}

// 把笔画排成实例。先后按 rank，再按上一笔收在哪就近接着画，像一根没怎么离开纸的线
export function lineGeometry(lines, { penSpeed = 1, seg = 7, order = true } = {}) {
  const R = rng(99), KX = .36, KY = .27;
  const flat = (p, zb) => [p[0] - KX * p[2], p[1] - KY * p[2]];
  let L = lines.map((l) => { let s = 0; const a = [0]; for (let i = 1; i < l.pts.length; i++) { s += len(sub(l.pts[i], l.pts[i - 1])); a.push(s); } return { ...l, acc: a, total: Math.max(s, 1e-4), seed: R() }; });
  if (order) {
    const out = [], ranks = [...new Set(L.map(l => l.rank))].sort((a, b) => a - b); let pen = [-14, 0];
    for (const r of ranks) {
      const pool = L.filter(l => l.rank === r);
      while (pool.length) {
        let bi = 0, bd = 1e9, rev = false;
        pool.forEach((l, i) => { const a = flat(l.pts[0]), b = flat(l.pts[l.pts.length - 1]), da = Math.hypot(a[0] - pen[0], a[1] - pen[1]), db = Math.hypot(b[0] - pen[0], b[1] - pen[1]); if (da < bd) { bd = da; bi = i; rev = false; } if (db < bd) { bd = db; bi = i; rev = true; } });
        const l = pool.splice(bi, 1)[0];
        if (rev) { l.pts = [...l.pts].reverse(); l.dl = l.dl && [...l.dl].reverse(); const a = [0]; let s = 0; for (let i = 1; i < l.pts.length; i++) { s += len(sub(l.pts[i], l.pts[i - 1])); a.push(s); } l.acc = a; }
        pen = flat(l.pts[l.pts.length - 1]); out.push(l);
      }
    }
    L = out;
  }
  // 时间表：rank 0 一根线慢慢走；rank 越大同时下的笔越多
  const pens = (r) => r <= 0 ? 1 : r === 1 ? 3 : r === 2 ? 9 : 20; let t = 0; const T = [];
  L.forEach(l => { const d = Math.pow(l.total, .75) + .12; T.push([t, t + d]); t += d / pens(l.rank); });
  const end = Math.max(...T.map(x => x[1]));
  const A = [], B = [], P = [], Q = [], TT = [];
  L.forEach((l, i) => { for (let k = 0; k < l.pts.length - 1; k++) { A.push(...l.pts[k]); B.push(...l.pts[k + 1]); P.push(l.acc[k], l.acc[k + 1], l.total, l.seed); Q.push(l.w, l.dl ? l.dl[k] : l.delay, l.zb, l.chalk); TT.push(T[i][0] / end, T[i][1] / end, l.dl ? l.dl[k + 1] : l.delay); } });
  const g = new THREE.InstancedBufferGeometry(), v = [], ix = [];
  for (let i = 0; i <= seg; i++) v.push(i / seg, -1, 0, i / seg, 1, 0);
  for (let i = 0; i < seg; i++) { const a = i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix);
  const f = (n, a, s) => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(a), s));
  f('iA', A, 3); f('iB', B, 3); f('iP', P, 4); f('iQ', Q, 4); f('iT', TT, 3);
  g.instanceCount = A.length / 3; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  return g;
}
export { sub, add, cross, len, norm, lerp };
