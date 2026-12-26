// 戴报纸帽的小人：圆手圆脚，面条胳膊腿。姿势是时间的函数，按每秒 8 帧抽着走。
import * as THREE from 'three';
import { Kit, lineGeometry } from './kit.js';
import { C } from './palette.js';

const part = (fn, seed = 3) => { const k = new Kit(seed); fn(k); return { all: k.merged(), round: k.geometry('round') }; };

// 面条：六段圆管，CPU 上改顶点，便宜
class Noodle {
  constructor(r, col, mats) {
    this.r = r; this.S = 7; this.N = 7; const n = (this.N + 1) * this.S, g = this.g = new THREE.BufferGeometry();
    this.p = new Float32Array(n * 3); this.n = new Float32Array(n * 3);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.n, 3));
    const c = new Float32Array(n * 3), k = new Float32Array(n * 4), u = new Float32Array(n * 2).fill(-1); for (let i = 0; i < n; i++) c.set(col, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('aK', new THREE.BufferAttribute(k, 4)); g.setAttribute('aUv', new THREE.BufferAttribute(u, 2));
    const ix = []; for (let i = 0; i < this.N; i++) for (let s = 0; s < this.S; s++) { const q = (s + 1) % this.S, a = i * this.S; ix.push(a + s, a + q, a + this.S + q, a + s, a + this.S + q, a + this.S + s); }
    g.setIndex(ix); this.mesh = new THREE.Group(); for (const m of mats) { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.userData.hull = m.userData.hull; this.mesh.add(o); }
  }
  set(a, m, b) {
    const { N, S, p, n, r } = this, v = [0, 0, 0], t = [0, 0, 0];
    for (let i = 0; i <= N; i++) {
      const u = i / N, w = 1 - u; for (let q = 0; q < 3; q++) { v[q] = w * w * a[q] + 2 * w * u * m[q] + u * u * b[q]; t[q] = 2 * w * (m[q] - a[q]) + 2 * u * (b[q] - m[q]); }
      let l = Math.hypot(...t) || 1; t[0] /= l; t[1] /= l; t[2] /= l;
      let sx = t[1], sy = -t[0], sz = 0; l = Math.hypot(sx, sy); if (l < .05) { sx = 1; sy = 0; l = 1; } sx /= l; sy /= l;
      const ux = sy * t[2] - sz * t[1], uy = sz * t[0] - sx * t[2], uz = sx * t[1] - sy * t[0];
      for (let s = 0; s < S; s++) { const A = s / S * 6.2832, c = Math.cos(A), d = Math.sin(A), nx = sx * c + ux * d, ny = sy * c + uy * d, nz = sz * c + uz * d, o = (i * S + s) * 3; n[o] = nx; n[o + 1] = ny; n[o + 2] = nz; p[o] = v[0] + nx * r; p[o + 1] = v[1] + ny * r; p[o + 2] = v[2] + nz * r; }
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true;
  }
}

export function makeFigure(makeMats, D, o = {}) {
  const { solid: mats, line } = makeMats(), root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(); root.add(body); body.add(head);
  const add = (geo, to, only) => { const g = new THREE.Group(); for (const m of only || mats) { const e = new THREE.Mesh(m === mats[1] ? geo.round : geo.all, m); e.frustumCulled = false; g.add(e); } to.add(g); return g; };
  const coat = o.coat || C.mid, trou = o.trousers || C.dark, skin = C.paper;
  // 身子像一颗豆子，下面套着围裙或背带
  add(part(k => {
    k.lathe(0, 0, 0, [[.02, .40], [.25, .41], [.37, .52], [.385, .70], [.33, .92], [.23, 1.08], [.05, 1.13]], 14, coat, { sz: .86, colAt: o.apron ? (i, s) => (i < 4 && s >= 1 && s <= 5 ? o.apron : i < 2 ? trou : coat) : (i) => i < 2 ? trou : coat });
    if (o.scarf) k.lathe(0, 1.02, 0, [[.2, 0], [.29, .05], [.27, .13], [.16, .16]], 12, o.scarf, { sz: .95 });
  }), body);
  head.position.set(0, 1.08, 0);
  add(part(k => {
    k.ball(0, .30, 0, .39, skin, { sy: .9, seg: 16, n: 9, win: .35 });
    for (const s of [-1, 1]) { k.ball(s * .14, .235, .352, o.glasses ? .046 : .058, C.ink, { sy: 1.4, seg: 7, n: 5, hull: false, win: 1 }); }

    if (o.glasses) for (const s of [-1, 1]) { const P = [], q = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.2832; P.push([s * .155 + Math.cos(a) * .145, .235 + Math.sin(a) * .14, .40]); } k.tube(P, .020, C.ink, { seg: 5, hull: false }); }
    if (o.glasses) k.tube([[-.03, .25, .41], [.03, .25, .41]],   .013, C.ink, { seg: 5, hull: false });
  }), head);
  // 报纸帽：折出来的船形帽
  add(part(k => {
    const u = D.news, U = (a, b) => [u[0] + (u[2] - u[0]) * a, u[1] + (u[3] - u[1]) * b];
    const L = [-.5, .5, 0], Rr = [.5, .52, 0], T = [.03, 1.02, 0], F = [.02, .47, .38], B = [0, .49, -.38];
    const q = (a, b, c, uv) => { k.poly([a, b, c], C.trim, { uv }); };
    q(L, F, T, [U(.0, .55), U(.5, .5), U(.5, 1)]); q(F, Rr, T, [U(.5, .5), U(1, .55), U(.5, 1)]); q(Rr, B, T, [U(0, .1), U(.5, .05), U(.5, .5)]); q(B, L, T, [U(.5, 0), U(1, 0), U(.5, .5)]);
    k.poly([B, Rr, F, L], C.kraft, { dark: .4 });
    // 翻起来的帽檐
    const e = (p, s, h) => [p[0] * s, p[1] + h, p[2] * s];
    k.poly([e(L, 1.08, -.05), e(F, 1.1, -.05), e(F, 1.0, .19), e(L, .9, .18)], C.trim, { uv: [U(0, .2), U(.5, .2), U(.5, .42), U(0, .42)] }); k.poly([e(F, 1.1, -.05), e(Rr, 1.08, -.05), e(Rr, .9, .18), e(F, 1.0, .19)], C.trim, { uv: [U(.5, .2), U(1, .2), U(1, .42), U(.5, .42)] });
    k.poly([e(Rr, 1.08, -.05), e(B, 1.1, -.05), e(B, 1, .19), e(Rr, .9, .18)], C.trim); k.poly([e(B, 1.1, -.05), e(L, 1.08, -.05), e(L, .9, .18), e(B, 1, .19)], C.trim);
  }, 5), head, [mats[0]]);
  const hatLines = [[e2([-.5, .5, 0], 1.08, -.05), e2([.02, .47, .38], 1.1, -.05), e2([.5, .52, 0], 1.08, -.05)], [e2([-.5, .5, 0], .9, .18), e2([.02, .47, .38], 1, .19), e2([.5, .52, 0], .9, .18), [.03, 1.02, 0], e2([-.5, .5, 0], .9, .18)], [e2([-.5, .5, 0], 1.08, -.05), e2([-.5, .5, 0], .9, .18)], [e2([.5, .52, 0], 1.08, -.05), e2([.5, .52, 0], .9, .18)], [e2([.02, .47, .38], 1, .19), [.03, 1.02, 0]], [e2([.02, .47, .38], 1.1, -.05), e2([.02, .47, .38], 1, .19)]];
  function e2(p, s, h) { return [p[0] * s, p[1] + h, p[2] * s]; }
  const hl = new THREE.Mesh(lineGeometry(hatLines.map(pts => ({ pts, w: 2.8, delay: 0, zb: 0, chalk: 0, rank: 0 })), { order: false }), line); hl.frustumCulled = false; hl.renderOrder = 5; head.add(hl);
  const hand = part(k => k.ball(0, 0, 0, .125, skin, { seg: 10, n: 6 })), foot = part(k => k.lathe(0, 0, .05, [[.02, 0], [.17, .01], [.19, .08], [.13, .18], [.02, .21]], 12, o.shoes || C.ink, { sz: 1.35 }));
  const hL = add(hand, body), hR = add(hand, body), fL = add(foot, root), fR = add(foot, root);
  const aL = new Noodle(.068, coat, mats), aR = new Noodle(.068, coat, mats), lL = new Noodle(.078, trou, mats), lR = new Noodle(.078, trou, mats);
  body.add(aL.mesh, aR.mesh); root.add(lL.mesh, lR.mesh);
  const V = new THREE.Vector3();
  const fig = {
    root, body, head, hL, hR, mats, lineMat: line,
    // pose: { hop, tilt, turn, nod, L:[x,y,z], R:[x,y,z], fl:[x,y,z], fr:[x,y,z], bend }
    pose(q) {
      body.position.set(q.sway || 0, q.hop || 0, 0); body.rotation.set(q.lean || 0, q.twist || 0, q.tilt || 0); body.scale.set(1 + (q.sq || 0) * .5, 1 - (q.sq || 0), 1 + (q.sq || 0) * .5);
      head.rotation.set(q.nod || 0, q.turn || 0, q.cock || 0);
      const el = (s, h) => [(s * .33 + h[0]) / 2 + s * (q.elbow ?? .16), (.9 + h[1]) / 2 - .12, h[2] / 2 + (q.ez ?? .02)];
      const L = q.L || [-.52, .52, .1], Rr = q.R || [.52, .52, .1];
      hL.position.set(...L); hR.position.set(...Rr); aL.set([-.27, .93, 0], el(-1, L), L); aR.set([.27, .93, 0], el(1, Rr), Rr);
      const A = q.fl || [-.19, 0, .02], B = q.fr || [.19, 0, .02]; fL.position.set(...A); fR.position.set(...B); fL.rotation.set(q.flr || 0, -.25, 0); fR.rotation.set(q.frr || 0, .25, 0);
      const hy = .52 + (q.hop || 0); lL.set([-.17 + (q.sway || 0), hy, 0], [(A[0] - .17) / 2 - .05, (A[1] + .1 + hy) / 2, A[2] / 2 + .08], [A[0], A[1] + .1, A[2]]); lR.set([.17 + (q.sway || 0), hy, 0], [(B[0] + .17) / 2 + .05, (B[1] + .1 + hy) / 2, B[2] / 2 + .08], [B[0], B[1] + .1, B[2]]);
    },
  };
  fig.pose({});
  return fig;
}
