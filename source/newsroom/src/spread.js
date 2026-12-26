// 第 8 站：回到平面。上一站的“报馆”两个字原地变成线稿，退出来是一张报纸，报上的字是真的字，能点。
// 版面由网页排（.fig 放房子、.sheet 是报纸、.next 是隔壁那块空地），画布照着网页量出来的位置画，横屏竖屏都对得上。
import * as THREE from 'three';
import { Kit, lineGeometry } from './kit.js';
import { Stage } from './stage.js';
import { buildHouse } from './house.js';
import { C } from './palette.js';
import { seg, ss, mix, aim } from './rig.js';

const REPO = 'https://github.com/shangshang21/hotdesk';
export const HTML = `<div class="spread"><div class="next" aria-hidden="true"></div><article class="sheet">
<header><b>报馆</b><span>2026 年 10 月</span></header>
<div class="fig" aria-hidden="true"></div>
<h2><span>明晚</span><span>还开门。</span></h2>
<ul>
<li><a href="${REPO}"><b>源码</b><span>整座报馆都在 GitHub 上。</span></a></li>
<li><a href="${REPO}#%E5%90%AF%E5%8A%A8%E4%B8%8E%E5%81%9C%E6%AD%A2"><b>怎么跑</b><span>装好 Node.js 24，依次敲：<code>npm ci</code><code>npm run setup:agents</code><code>npm start</code></span></a></li>
<li><a href="${REPO}/tree/main/examples/production-case-2026-10-marriage"><b>真实案例</b><span>9 个来源、23 条事实、三个平台的成稿，都在里头。</span></a></li>
</ul></article></div>`;

// 只留房子和门口那摞报纸：远处的房子、电线杆、路灯都不要，隔壁本来就还没盖
function alone(k) {
  const ok = (zb, x) => (zb === 0 || zb === .9 || zb === -2) && x > -5.4 && x < 6; k.lines = k.lines.filter((l) => l.pts.every((q) => ok(l.zb, q[0]) && !(q[1] < .08 && Math.abs(q[2]) > 1.3)));
  for (const b of [k.flat, k.round]) { const o = { p: [], n: [], c: [], k: [], u: [] }, n = b.p.length / 3; for (let i = 0; i < n; i += 3) { let g = true; for (let q = i; q < i + 3; q++) g &&= ok(b.k[q * 4 + 1], b.p[q * 3]) && !(b.p[q * 3 + 1] < .04 && b.p[q * 3 + 2] > 1.3); if (g) { o.p.push(...b.p.slice(i * 3, i * 3 + 9)); o.n.push(...b.n.slice(i * 3, i * 3 + 9)); o.c.push(...b.c.slice(i * 3, i * 3 + 9)); o.k.push(...b.k.slice(i * 4, i * 4 + 12)); o.u.push(...b.u.slice(i * 2, i * 2 + 6)); } } Object.assign(b, o); }
  k.line([[-4.4, .02, .3], [-1, 0, .3], [2, .03, .3], [5, 0, .3]], 3.6); return k;
}
const FOV = 42, TAN = Math.tan(FOV * Math.PI / 360), SIGN = [-.35, -3.25];
export class Spread extends Stage {
  constructor(E) { super(E); this.bg = 0x10262A; const D = E.decal.box, on = { uRise: { value: 1 } }, line = { uDraw: { value: 1 }, uLineA: { value: 1 }, uNight: { value: 1 }, ...on };
    this.flat = { fill: E.fill(), hull: E.hull(), line: E.line({}, { uDraw: { value: 1 }, uRise: { value: 0 } }) }; this.put(alone(buildHouse(D)), { to: this.scene, M: this.flat, o: 4 });
    const dy = { defines: { DYN: 1 } }, ob = { uObj: { value: new THREE.Vector2() } }; this.up = { fill: E.fill(dy, { ...on, ...ob, uPaint: { value: 9 } }), hull: E.hull(dy, { ...on, ...ob }), line: E.line(dy, { ...line, ...ob }) }; this.pen = { uDraw: { value: 0 }, uLineA: { value: 1 }, uNight: { value: 1 }, ...on }; this.penM = E.line({}, this.pen); this.key = '';
  }
  // 量一遍网页上的框，按框摆纸、摆隔壁
  lay(vw, vh) {
    const el = this.el ||= document.querySelector('.spread'), box = (q) => { let e = el.querySelector(q), x = 0, y = 0, w = e.offsetWidth, h = e.offsetHeight; while (e && e !== el) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w, h }; };
    const f = box('.fig'), s = box('.sheet'), n = box('.next'), key = [vw, vh, f.x, f.y, f.w, f.h, s.w, s.h, n.w, n.h].join(); if (key === this.key) return; this.key = key;
    const u = Math.min(f.h / 13, f.w / 9.6), hx = f.x + f.w / 2 - .3 * u, hy = f.y + f.h / 2 + 6 * u; // u：一个单位几个像素；(hx,hy)：房子脚下那一点
    const W = (x, y) => [(x - hx) / u, (y - hy) / u]; this.u = u; this.W = W; this.T = W(vw / 2, vh / 2); this.D = vh / u / 2 / TAN;
    if (this.g) { this.scene.remove(this.g); this.g.traverse((m) => m.geometry?.dispose()); } const g = this.g = new THREE.Group(); this.scene.add(g); const k = new Kit(181); k.jit = 0;
    const j = () => (k.R() - .5) * 5, A = W(s.x + j(), s.y + j()), B = W(s.x + s.w + j(), s.y - 4 + j()), Cc = W(s.x + s.w + j(), s.y + s.h + j()), Dd = W(s.x + j(), s.y + s.h + j()), P = ([x, z], y = -.6) => [x, y, z];
    // 底下还压着两张
    for (const [q, c] of [[14, C.wallR], [7, C.wall2]]) { const o = q / u, a = [P([A[0] + o * .6, A[1] + o], -1.2), P([Dd[0] + o * .5, Dd[1] + o], -1.2), P([Cc[0] + o, Cc[1] + o * .9], -1.2), P([B[0] + o, B[1] + o * .7], -1.2)]; k.poly(a, c, { win: 1, lw: 3 }); }
    k.poly([P(A), P(Dd), P(Cc), P(B)], C.paper, { win: 1, lw: 5 });
    // 纸角压着最后一小条热搜
    const wide = vw / vh > .82, K = wide ? W(s.x + s.w, s.y + s.h - Math.min(70, s.h * .16)) : W(s.x + s.w - 34, s.y), e = 1 / u, tape = [[-26, -7], [24, -13], [27, 6], [-23, 12]].map(([x, y]) => P([K[0] + x * e, K[1] + y * e], .4)); k.poly([...tape].reverse(), C.HOT, { win: 1, lw: 3 }); for (const x of [-12, -3, 6]) k.line([P([K[0] + x * e, K[1] - 5 * e], .5), P([K[0] + (x + 4) * e, K[1] + 5 * e], .5)], 2.6);
    this.pp = this.put(k, { to: g, M: this.up, o: 1 });
    // 隔壁：一根线从纸角出去，走到空地上，把还没盖的房子描出来
    const L = [], v = Math.min(n.w / 11, n.h / 10.5), ox = n.x + n.w / 2, oy = n.y + n.h - .6 * v, N = (x, y) => P(W(ox + x * v, oy - y * v), .3), ln = (pts, w = 8) => L.push({ pts, w, delay: 0, zb: 0, chalk: 1, rank: 0 }), dash = (a, b, w) => { const m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.05)); for (let i = 0; i < m; i++) { const q = (t) => N(mix(a[0], b[0], t) + (k.R() - .5) * .12, mix(a[1], b[1], t) + (k.R() - .5) * .12); ln([q(i / m), q((i + .3) / m), q((i + .62) / m)], w); } };
    const g0 = N(-5.2, 0), s0 = P([K[0] + 22 * e, K[1]], .3), mid = wide ? [mix(s0[0], g0[0], .5), .3, mix(s0[2], g0[2], .5) + 14 * e] : [s0[0] + 3 * e, .3, mix(s0[2], N(5, 0)[2], .5)]; if (wide) ln([s0, mid, g0, N(-2, -.1), N(2, .1), N(5.2, 0)], 9); else ln([s0, mid, N(5, 0), N(2, .1), N(-2, -.1), N(-5.2, 0)], 9);
    dash([-3.4, .1], [-3.4, 5.2], 7.5); dash([-4.1, 5.0], [0, 8.8], 8.2); dash([0, 8.8], [4.1, 5.0], 8.2); dash([3.4, 5.2], [3.4, .1], 7.5); dash([-3.4, 5.1], [3.4, 5.1], 5.1); dash([.6, .1], [.6, 2.7], 6.0); dash([.6, 2.7], [2.3, 2.7], 6.0); dash([2.3, 2.7], [2.3, .1], 6.0); dash([-2.5, 1.2], [-2.5, 3.1], 5.1); dash([-2.5, 3.1], [-.6, 3.1], 5.1); dash([-.6, 3.1], [-.6, 1.2], 5.1); dash([-.6, 1.2], [-2.5, 1.2], 5.1); dash([1.4, 7.6], [1.4, 9.6], 6.0); dash([1.4, 9.6], [2.4, 9.6], 6.0); dash([2.4, 9.6], [2.4, 6.7], 6.0);
    const m = new THREE.Mesh(lineGeometry(L, { order: false }), this.penM); m.frustumCulled = false; m.renderOrder = 9; g.add(m);
  }
  update(cam, p, t, Lname, still) {
    this.lay(this.E.w, this.E.h); this.indoor([], 0); const U = this.E.u; U.uRise.value = 0; U.uPaint.value = 0; U.uHatch.value = 0; U.uHullShow.value = 1;
    const wide = Lname === 'wide', q = still ? 1 : ss(p, .03, .40), H0 = wide ? 18 : 20.5, d0 = H0 / 2 / TAN, d = Math.exp(mix(Math.log(d0), Math.log(this.D), q)), f = Math.abs(this.D - d0) < .01 ? q : (d - d0) / (this.D - d0), off = wide ? [0, -.15 * H0] : [-.05 * .46 * H0, -.165 * H0];
    { const S = 1 + 7 * Math.pow(1 - q, 2.4); this.pp.scale.set(S, 1, S); this.pp.position.set(0, 0, -6 * (1 - S)); } // 一开始满屏都是纸，退出来才看见纸边
    this.pen.uDraw.value = still ? 1 : seg(p, .66, .94);
    aim(cam, [mix(SIGN[0] + off[0], this.T[0], f), 0, mix(SIGN[1] + off[1], this.T[1], f), d, 90, 0, FOV, mix(-1.5, 0, q)], 0, t); cam.near = d * .2; cam.far = d + 30; cam.updateProjectionMatrix(); this.scene.updateMatrixWorld(true);
  }
}
