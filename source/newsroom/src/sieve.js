// 第 2 站：三层筛子。横着的长镜头，只跟一条；过不去的褪了颜色往下掉。
import * as THREE from 'three';
import { Stage } from './stage.js';
import { sieveStrips, splatStrips } from './strips.js';
import { rng } from './textures.js';
import { C } from './palette.js';
import { seg, ss, mix, clamp, track, aim, backOut } from './rig.js';

// 第一道网换成正面：f0 切过去，slam 网砸到地，die 褪色，cut 切回侧面。最后黑一拍，lamp 灯亮
export const ST2 = { f0: .165, slam: .212, die: .262, hero: .285, cut: .335, lamp: .725 };
export const SX = [0, 17, 34], SP = [.27, .46, .65];   // 三层筛子的位置，和那一条碰上它们的时刻
const HX = track([[0, -17.5], [.08, -10.5], [.24, -1.5], [SP[0], 0], [.31, 2.6], [.43, 15.4], [SP[1], 17], [.50, 19.6], [.62, 32.4], [SP[2], 34], [.70, 38.2], [.80, 39.6], [.88, 40.1], [1, 40.8]]);
// 机位跟着它走：[p, 相对它的 dx,dy, 距离, 俯角, 偏航, 视角, 倾斜]
const CAM = {
  tall: track([[0, 2.4, -1.6, 9, 2, -62, 56, 6], [.12, 1.6, -2.0, 13.0, 3, -40, 52, 3], [.27, 1.2, -2.2, 13.6, 4, -34, 52, -2], [.46, 1.0, -2.3, 13.2, 7, -46, 52, 3], [.65, .8, -2.1, 12.6, 3, -30, 52, -3], [.71, -.8, -1.75, 15.8, 2, -14, 50, -2], [.87, -1.0, -1.7, 14.8, 2, -10, 50, 1], [.95, 0, 0, 11, 0, 0, 50, 0], [1, 0, 0, 11, 0, 0, 50, 0]]),
  wide: track([[0, 3.4, -1.15, 9, 2, -64, 48, 6], [.12, 3.2, -1.75, 13.0, 3, -40, 46, 3], [.27, 2.6, -1.95, 13.6, 4, -32, 46, -2], [.46, 2.4, -2.15, 13.6, 7, -44, 46, 3], [.65, 2.2, -1.95, 13, 3, -28, 46, -3], [.71, -1.4, -1.9, 16, 2, -20, 44, -2], [.87, -1.9, -1.8, 14.6, 2, -13, 44, 1], [.95, 0, 0, 11, 0, 0, 44, 0], [1, 0, 0, 11, 0, 0, 44, 0]]),
};
const FL = -6;

export class Sieve extends Stage {
  constructor(E, lite) {
    super(E); const D = E.decal.box, R = rng(12);
    this.kit(41, (k) => {
      // 屋子：地板一长条，墙上一排高窗，管子一路伸过去
      k.quad([-30, FL, 3], [64, FL, 3], [64, FL, -9], [-30, FL, -9], C.snow); k.quad([-30, FL - .5, 5], [64, FL - .5, 3], [64, FL, 3], [-30, FL, 5], C.stone, { dark: .3 });
      const run = (y, z, w) => { for (let x = -30; x < 64; x += 8) k.line([[x, y + k.j(0, .04), z], [x + 4, y + k.j(0, .04), z], [x + 8.2, y, z]], w); }; run(FL, 3, 3); run(FL - .5, 3, 2.4); run(FL, -9, 2);
      for (let x = -28; x < 64; x += 4) k.line([[x, FL + .01, 3], [x, FL + .01, -9]], 1.2);
      k.quad([-40, FL, -9], [74, FL, -9], [74, 13, -9], [-40, 13, -9], C.far);
      for (let i = 0; i < 9; i++) { const x = -23 + i * 9.6; k.panel([x, 1.2, -8.95], [1, 0, 0], [0, 1, 0], 2.7, 5.8, C.mid, { lw: 3 }); k.panel([x, 1.2, -8.9], [1, 0, 0], [0, 1, 0], 2.1, 5.2, C.wallR, { lw: 2.4, win: .85 }); k.line([[x, -1.4, -8.8], [x, 3.8, -8.8]], 2); for (const y of [-.1, 1.7]) k.line([[x - 1.05, y, -8.8], [x + 1.05, y, -8.8]], 2); k.box(x, -1.75, -8.7, 2.9, .22, .5, C.mid, { lw: 2 }); }
      for (let i = 0; i < 8; i++) { const x = -18.3 + i * 9.6; k.box(x, FL, -8.2, 4.4, 3.0 + (i % 3) * .5, 1.3, C.door, { lw: 2.6 }); for (let q = 0; q < 6; q++) k.box(x - 1.6 + q * .62, FL + 3.0 + (i % 3) * .5, -8.0, .46, .7 + k.R() * .7, .8, [C.mid, C.far, C.kraft, C.trim][k.R() * 4 | 0], { lw: 1.6, lean: k.j(0, .06) }); }
      k.tube([[-40, 6.4, -6], [74, 6.4, -6]], .42, C.roof); k.tube([[-40, 5.3, -6.6], [74, 5.3, -6.6]], .2, C.door); for (let x = -30; x < 70; x += 7) k.box(x, 5.0, -6.1, .3, 2.2, .3, C.dark, { lw: 1.8 });
      // 出口：漏斗底下那根管子
      k.lathe(-17.6, .2, 0, [[2.7, -.2], [3.0, 0], [3.0, .5], [2.6, .6], [2.6, 14]], 20, C.tin, { m: (p) => [-p[1], p[0], p[2]], rings: [[1, 4], [2, 3], [3, 2.6]] }); k.lathe(-17.6, .2, 0, [[.05, 7], [2.62, 0]], 20, C.ink, { m: (p) => [-p[1], p[0], p[2]], hull: false });
      SX.forEach((X, i) => {
        // 吊灯
        k.line([[X + 8, 13, -2], [X + 8, 6.6, -2]], 2.6); k.lathe(X + 8, 5.4, -2, [[1.5, 0], [1.2, .35], [.25, 1.1], [.1, 1.3]], 14, C.dark, { rings: [[0, 3]] }); k.ball(X + 8, 5.3, -2, .42, C.lamp, { win: 1, seg: 10 });
      });
    });
    // 三道筛子：平时吊在顶上，那一条快到跟前才砸下来。眼儿一层比一层细
    this.gate = SX.map((x, i) => { const g = this.kit(51 + i, (k) => {
        const X = 0, h = 3.7, z = 4.1, t = .55; for (const s of [-1, 1]) { k.box(X, -h - t, s * (z + t / 2), t * 1.4, 2 * h + 2 * t, t, C.wall2, { lw: 4.6 }); k.box(X, s > 0 ? h : -h - t, 0, t * 1.4, t, 2 * z, C.wall2, { lw: 4.6 }); k.box(X, FL, s > 0 ? 2.6 : -z - .3, 1.6, -h - t - FL, .9, C.mid, { lw: 3.4 }); }
        if (i) { const nz = [4, 9, 18][i], ny = [4, 8, 16][i], w = [5.5, 3.4, 2.2][i]; k.with({ chalk: 1 }, () => { for (let a = 1; a < nz; a++) { const zz = -z + 2 * z * a / nz; k.line([[X, -h, zz + k.j(0, .05)], [X + k.j(0, .08), 0, zz + k.j(0, .05)], [X, h, zz]], w); } for (let a = 1; a < ny; a++) { const y = -h + 2 * h * a / ny; k.line([[X, y, -z], [X + k.j(0, .08), y + k.j(0, .05), 0], [X, y, z]], w); } }); }
        k.lathe(X - .5, h + 1.3, 3.2, [[.02, 0], [.95, 0], [.95, .16], [.02, .16]], 18, C.trim, { m: (p) => [-p[1], p[0], p[2]], rings: [[1, 3], [2, 2]] }); k.tube([[X, h + .4, 3.2], [X - .4, h + 1.3, 3.2]], .09, C.dark);
        const u = D['n' + (i + 1)]; k.quad([X - .70, h + .75, 2.65], [X - .70, h + .75, 3.75], [X - .70, h + 1.85, 3.75], [X - .70, h + 1.85, 2.65], C.trim, { uv: u });
    }, { dyn: true }); g.position.x = x; return g; });
    // 第一道网是粗绳子，会被撞得鼓起来：鼓的形状做在模型里，用 x 方向的缩放来鼓
    this.net = this.kit(55, (k) => { k.jit = 0; const h = 3.7, z = 4.1, B = (y, q) => .02 + Math.cos(y / h * 1.5708) * Math.cos(q / z * 1.5708), N = 5; for (let a = 1; a < N; a++) { const q = -z + 2 * z * a / N, y = -h + 2 * h * a / N, P = [], Q = []; for (let i = 0; i <= 10; i++) { const u = -1 + i / 5; P.push([B(u * h, q), u * h, q]); Q.push([B(y, u * z), y, u * z]); } k.tube(P, .13, C.paper, { seg: 6, win: 1 }); k.line(P.map((v) => [v[0] + .1, v[1], v[2] + .16]), 7); k.line(P.map((v) => [v[0] + .1, v[1], v[2] - .16]), 5); k.line(Q.map((v) => [v[0] + .1, v[1] - .16, v[2]]), 7); k.line(Q.map((v) => [v[0] + .1, v[1] + .16, v[2]]), 5); k.tube(Q, .13, C.paper, { seg: 6, win: 1 }); for (let b = 1; b < N; b++) k.ball(B(y, -z + 2 * z * b / N), y, -z + 2 * z * b / N, .25, C.paper, { seg: 7, n: 5, win: 1 }); } }, { dyn: true, to: this.gate[0], o: 9 });
    this.splat = splatStrips(E, lite ? 120 : 170, SX[0], FL); this.scene.add(this.splat.mesh);
    // 砸到地上震起来的几道
    this.dust = this.kit(57, (k) => { for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const a = .12 + i * .17, q = 1 + (i % 2) * .35; k.line([[s * (1.0 + Math.cos(a) * .7), FL + Math.sin(a) * .9 + .1, 3], [s * (1.2 + Math.cos(a) * 2.6 * q), FL + Math.sin(a) * 2.6 * q + .1, 3.2]], 7, { chalk: 1 }); } }, { dyn: true, o: 12 });
    // 最后那束光：三层平涂，一层比一层亮；地上一摊
    this.beam = this.kit(58, (k) => { const top = 13, cone = (a, b, z, c) => k.quad([-b, FL + .02, z], [b, FL + .02, z], [a, top, z], [-a, top, z], c, { win: 1 }); cone(1.5, 4.9, -3.2, C.roof); cone(1.0, 3.8, -3.1, C.mid); cone(.55, 2.6, -3.0, C.wallR); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const y = -4.6 + i * 2.2, w = 4.9 - (y - FL) / 19 * 3.4; k.line([[s * w, y, -2.9], [s * (w - .35 - (i % 3) * .3), y + .5, -2.9]], 5); }
      const el = (rx, rz, y, c, lw) => k.poly(Array.from({ length: 22 }, (_, i) => { const a = -i / 22 * 6.2832; return [Math.cos(a) * rx * (1 + .03 * Math.sin(i * 5)), y, Math.sin(a) * rz - .6]; }), c, { win: 1, lw }); el(4.7, 3.0, FL + .03, C.wall2, 3); el(3.3, 2.0, FL + .05, C.paper, 0); }, { dyn: true, o: 1 });
    this.lampO = this.kit(59, (k) => { k.lathe(0, 0, 0, [[1.9, 0], [1.5, .5], [.4, 1.5], [.15, 1.8]], 18, C.paper, { rings: [[0, 5]] }); k.ball(0, .05, 0, .8, C.lamp, { win: 1, seg: 12 }); k.line([[0, 1.8, 0], [0, 9, 0]], 5); }, { dyn: true, o: 2 });
    this.keep = this.fig('runner', 36.7, FL, 2.2, .75, 2.15);
    // 近处掠过去的柱子和铁链
    this.post = this.kit(43, (k) => { for (let i = 0; i < 3; i++) { const x = -8.5 + i * 15.2; k.box(x, FL - 9, 5.6, .7, 26, .7, C.ink, { lw: 0 }); } });
    // 两个干活的，趴在框沿上往下看
    this.a = this.fig('runner', SX[0], 4.25, -1.4, -1.45, 1.5); this.b = this.fig('boss', SX[1], 4.25, -1.6, -1.45, 1.5); this.c = this.fig('scholar', SX[2], 4.25, -1.5, -1.45, 1.5);
    this.S = sieveStrips(E, lite ? 280 : 460, SX, FL); this.scene.add(this.S.mesh, this.S.hero);
    const sn = []; // 纸屑一样的灰
  }
  update(cam, p, t, L, still) {
    const tick = Math.floor(t * 8), T8 = tick / 8, hx = HX(p)[0], near = (i) => Math.exp(-Math.pow((hx - SX[i]) / 2.2, 2));
    const hit = Math.max(near(0), near(1), near(2)), hy = .25 * Math.sin(hx * .55) + .10 * Math.sin(t * 2.1), hz = .3 * Math.sin(hx * .31);
    this.indoor([[hx + .4, hy + 1.6, 2.4, 5.2], ...SX.map((x) => [x + 8, 3.6, -2.4, 8.8])], .62);
    const f = (g, i, o = {}) => { const n = near(i), w = Math.sin(T8 * 9 + i); g.pose({ L: [-.42, .95, .52], R: [.46, .85 + .25 * w * (.3 + n), .5], elbow: .2, fl: [-.24, -.12 + .08 * w, .42], fr: [.24, -.12 - .08 * w, .42], flr: -.4, frr: -.4, nod: .42, turn: clamp((hx - SX[i]) * .12, -.6, .6), lean: .16, hop: -.36, ...o }); }; f(this.a, 0); f(this.b, 1); f(this.c, 2);
    // 第二、三道网：离它还有几步的时候砸下来
    const front = p >= ST2.f0 && p < ST2.cut, wide = L === 'wide', drop = [Math.pow(seg(p, ST2.slam - .022, ST2.slam), 2.2), ...[1, 2].map((i) => Math.pow(seg(hx, SX[i] - 6.4, SX[i] - 3.4), 2.4))]; if (p < ST2.f0) drop[0] = 0;
    let shake = 0, dx = null; this.gate.forEach((g, i) => { g.position.y = (1 - drop[i]) * 15; const a = i ? seg(hx, SX[i] - 3.4, SX[i] - .4) : seg(p, ST2.slam, ST2.slam + .03); if (a > 0 && a < 1) { shake = Math.max(shake, Math.exp(-a * 5) * (i ? .5 : 1)); if (!front) dx = [SX[i], a]; } });
    this.dust.visible = !!dx && !still; if (dx) { this.dust.position.set(dx[0], 0, 0); this.dust.scale.set(.7 + dx[1], 1, 1); }
    // 正面：满屋子的热搜撞在网上，糊成一面黄墙，褪了色往下掉
    const go = seg(p, ST2.f0, ST2.die), die = seg(p, ST2.die, ST2.cut + .02), bul = p < ST2.slam ? .12 : .12 + 1.15 * ss(p, ST2.slam + .004, ST2.slam + .026) * (1 - .75 * ss(p, ST2.die, ST2.die + .05)) + .16 * Math.sin((p - ST2.slam) * 420) * Math.exp(-(p - ST2.slam) * 55);
    this.net.scale.x = bul; this.splat.mesh.visible = front; this.splat.set(go, die, bul, tick); this.S.mesh.visible = !front; this.post.visible = !front;
    this.S.set({ hx: hx + 9 * ss(p, .665, .72), tick, t }); const c = CAM[L](p);
    // 收尾：黑一拍，啪，灯亮了，只照着留下来的那一条
    const on = p >= ST2.lamp, dim = ss(p, .675, .70); this.beam.visible = on; this.beam.position.set(hx, 0, 0); this.lampO.visible = p > .66; this.lampO.position.set(hx, 6.6, -2.8); this.keep.root.visible = p > .55;
    if (p > .66) { const l = this.E.u.uLamp.value; if (on) { l[0].set(hx, hy + 1, 3.4, 7.5); l[1].set(36.9, -3.4, 5.0, 5.0); l[2].set(hx, FL + 1, 1, 4.5); l[3].w = 0; } else { l[0].w *= 1 - .7 * dim; l[3].w *= 1 - dim; } this.E.u.uNight.value = on ? .8 : mix(.62, 1, dim); }
    { const w = Math.sin(T8 * 3), k = this.keep; k.root.rotation.y = on ? .95 : .3; k.pose(on ? { L: [-.62, 1.30, .05], R: [.40, 1.62 + .03 * w, .30], elbow: .2, nod: -.42, turn: .1, tilt: .10, hop: .02 * Math.abs(w) } : { L: [-.62, 1.30, .05], R: [.42, .60, .2], nod: .1, turn: .5 * Math.sin(T8 * 1.4) }); }
    if (front) { const q = seg(p, ST2.f0, ST2.cut), d = wide ? 6.0 : 8.3; aim(cam, [SX[0], -.1, 0, d + 1.2 * (1 - ss(p, ST2.f0, ST2.slam)) + 1.0 * bul, 0, 90, 46, mix(-4, 4, q)], .4, t); }
    else aim(cam, [hx + c[0], hy * .5 + c[1], 0, c[2], c[3], c[4], c[5], c[6]], 1, t);
    if (shake > .01 && !still) { cam.position.y += Math.cos(p * 1900) * .34 * shake; cam.position.z += Math.sin(p * 1500) * .12 * shake; } cam.near = .15; cam.far = 90; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    // 主角：一直在镜头中间；三层都过了，它朝镜头扑过来，盖满
    const H = this.S.hero, g = Math.pow(seg(p, .86, 1), 2.6), turn = ss(p, .72, .88); H.position.set(hx, hy, mix(hz, 1.5, g)); H.rotation.set(.12 * Math.sin(t * 1.6) * (1 - g), mix(-.55, 0, turn) + .15 * Math.sin(hx * .5) * (1 - turn), -.05 + .10 * Math.sin(hx * .7) * (1 - turn) - .08 * g);
    H.scale.setScalar(mix(mix(L === 'tall' ? 4.4 : 5.2, L === 'tall' ? 4.6 : 6.4, turn), L === 'tall' ? 95 : 90, g)); this.S.blank.value = ss(p, .93, .975);
    if (front) { const a = seg(p, ST2.hero, ST2.cut), b = ss(a, .25, .75), dd = cam.position.x - SX[0], T = Math.tan(23 * Math.PI / 180) * cam.aspect * 2; H.visible = a > 0; const x = mix(-3, dd - (wide ? 3.6 : 4.6), 1 - Math.pow(1 - a, 2)); H.position.set(SX[0] + x, -.1 + .5 * Math.sin(a * 3), 0); H.rotation.set(.05, b * Math.PI / 2, -.10 + .06 * Math.sin(T8 * 5)); H.scale.setScalar(mix(2.4, (wide ? 3.6 : 4.6) * T * .94, b)); H.curl.set(.5, 1.2 - .7 * b, T8 * 7, 0); } else H.visible = true; H.curl.set(.7 * (1 - turn * .6) * (1 - g), (.8 + .9 * hit) * (1 - g), T8 * 5, 0);
    this.scene.updateMatrixWorld(true);
  }
}
