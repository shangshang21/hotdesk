// 第 6 站：装好车，发动了，不走。等人来拉这一下。
// k 是拉杆之后的进度（0 没拉，1 车已经开没影了），由主程序按时间推；其余仍是滚动进度的纯函数。
import * as THREE from 'three';
import { Kit } from './kit.js';
import { Stage } from './stage.js';
import { C } from './palette.js';
import { seg, ss, mix, clamp, track, aim, backOut } from './rig.js';

export const DT = { b: [.17, .29, .41], engine: .50, wait: .66 };
const LAY = {
  tall: { lx: -.62, lz: 5.5, cam: track([[0, 1.55, 1.0, 3.2, 1.5, 76, 0, 46, -10], [.09, .9, 1.5, 2, 9, 34, 6, 46, -6], [.20, .3, 2.6, 0, 15, 14, 6, 46, 3], [.50, .1, 3.1, 0, 15.6, 9, -4, 46, -2], [DT.wait, -.05, 3.55, 0, 15.4, 5, 0, 46, 0], [1, -.05, 3.6, 0, 15.0, 5, 0, 46, 0]]) },
  wide: { lx: -2.15, lz: 5.0, cam: track([[0, 1.55, 1.0, 3.2, 1.5, 76, 0, 46, -10], [.09, .9, 1.5, 2, 8, 34, 8, 46, -6], [.20, -.2, 2.4, 0, 12, 12, 12, 44, 3], [.50, -.8, 2.9, 0, 13.4, 6, -8, 44, -2], [DT.wait, -1.0, 3.1, 0, 14, 3, 0, 44, 0], [1, -1.0, 3.1, 0, 13.6, 3, 0, 44, 0]]) },
};
const ARM = 2.75;
export class Depart extends Stage {
  constructor(E) {
    super(E); const D = E.decal.box, X = [1, 0, 0], Y = [0, 1, 0]; this.bg = 0x17393D; this.hand = new THREE.Vector3();
    const row = (k, a, b, side) => { for (let i = a; i < b; i++) for (const s of side) { const w = 5 + k.R() * 2.5, h = 4.4 + k.R() * 4.5, z = -6 - i * 8.6 - k.R() * 2, x = s * (7.2 + w / 2 + k.R() * 1.2); k.jit = .1; const col = [C.sky, C.far2, C.dark][k.R() * 3 | 0]; if (s < 0 && i === a && a > 3) for (let q = 0; q < 9; q++) { k.box(-6.6, 0, -2 - q * 3.2, .22, 1.9, .3, C.wall2, { lw: 3 }); k.box(-6.6, 1.25, -3.6 - q * 3.2, .1, .3, 3.2, C.wall2, { lw: 3 }); } k.box(x, 0, z, w, h, 7, col, { lw: 2.6, lean: k.j(0, .15) }); k.prism([[x - w / 2 - .3, h], [x + w / 2 + .3, h], [x + k.j(0, .6), h + 1.6 + k.R()]], z - 3.6, z + 3.7, C.dark, { lw: 2.4 }); for (let q = 0; q < 4; q++) if (k.R() > .35) k.loop([0, 1, 2, 3].map((n) => { const a = x - s * w / 2 - s * .03, y = 1.4 + (q % 2) * 2.1 + (n > 1 ? 1 : 0), zz = z - 1.8 + (q >> 1) * 2.6 + (n === 1 || n === 2 ? .8 : 0); return [a, Math.min(y, h - .3), zz]; }), 1.6); } };
    this.nearL = this.kit(135, (k) => row(k, 3, 6, [-1])); // 左边近处这三间只在竖屏出现，横屏会糊在拉杆后头
    this.kit(131, (k) => {
      // 路：一直伸到天边，两旁的房子一间比一间小
      k.quad([-60, 0, 8.6], [60, 0, 8.6], [60, 0, -130], [-60, 0, -130], C.snow); k.quad([-60, -.45, 8.6], [60, -.45, 8.6], [60, 0, 8.6], [-60, 0, 8.6], C.stone, { dark: .3 }); k.line([[-60, 0, 8.6], [-6, .04, 8.6], [6, 0, 8.6], [60, 0, 8.6]], 3.2);
      k.quad([-4.4, .02, 8.55], [4.4, .02, 8.55], [4.4, .02, -130], [-4.4, .02, -130], C.wall2); for (const s of [-1, 1]) { k.line([[s * 4.4, .05, 8.5], [s * 4.45, .05, -10], [s * 4.4, .05, -40], [s * 4.4, .05, -130]], 3); k.line([[s * 4.75, .05, 8.5], [s * 4.8, .05, -30], [s * 4.75, .05, -130]], 1.6); for (const d of [1.15, 1.45]) k.line([[s * d, .05, 8.5], [s * d + .06, .05, 0], [s * d, .05, -20], [s * d, .05, -130]], 1.5); }
      row(k, 0, 11, [1]); row(k, 6, 11, [-1]);
      k.jit = .04; for (let i = 0; i < 8; i++) { const z = -3 - i * 13, x = 5.7; k.tube([[x, 0, z], [x + .08, 4, z], [x, 8.4, z]], [.17, .11], C.woodD); k.box(x, 7.5, z, 2, .14, .14, C.woodD, { lw: 2 }); for (const d of [-.8, 0, .8]) { const P = []; for (let q = 0; q <= 8; q++) { const t = q / 8; P.push([x + d, 7.7 - Math.sin(t * Math.PI) * .9, z + 13 * (1 - t) - (i ? 0 : 0)]); } k.line(P, 1.6, { chalk: .6 }); } }
      // 报馆的门脸，只露半边
      k.box(8.3, 0, 1.4, 5.6, 9, 6, C.wall, { lw: 3.8, cols: { l: C.wallR } }); k.panel([5.45, 1.75, 1.7], [0, 0, 1], Y, 1.9, 3.3, C.trim, { lw: 3 }); k.panel([5.42, 1.7, 1.7], [0, 0, 1], Y, 1.55, 3.0, C.lamp, { win: 1, lw: 2.2 }); k.box(5.2, 3.9, 1.6, .22, 1.2, 3.2, C.paper, { lw: 3.2, uvL: D.sign }); k.panel([5.45, 6.6, .9], [0, 0, 1], Y, 1.7, 1.6, C.lamp, { win: 1, lw: 2.6 }); k.line([[5.38, 5.8, .9], [5.38, 7.4, .9]], 2.2);
      // 路灯
      k.lathe(-5.4, 0, -1.5, [[.32, 0], [.3, .22], [.12, .42], [.08, 5.6]], 9, C.dark); k.tube([[-5.4, 5.5, -1.5], [-5.1, 6.1, -1.5], [-4.3, 6.1, -1.5]], .07, C.dark); k.lathe(-4.2, 5.5, -1.5, [[.62, 0], [.5, .16], [.12, .44], [.05, .6]], 12, C.roof, { rings: [[0, 2.6]] }); k.ball(-4.2, 5.45, -1.5, .22, C.lamp, { win: 1, seg: 9 });
    });
    // 天：快亮了，地平线上一道浅的；月亮低低挂着
    this.kit(132, (k) => { k.jit = .3; [[60, C.sky2], [40, C.door], [27, C.roof], [18, C.mid], [11, C.wallR], [5.5, C.paper]].forEach(([h, c], q) => { const P = [[-150, -2, -140 + q], [150, -2, -140 + q]]; for (let i = 0; i <= 26; i++) P.push([150 - i * 300 / 26, h * (1 + k.j(0, .09)), -140 + q]); k.poly(P, c, { win: 1, lw: 0 }); }); for (let i = 0; i < 16; i++) { const y = 2 + i * 1.5; k.line([[-90 + k.R() * 40, y, -133], [-20 + k.j(0, 20), y + k.j(0, .4), -133], [60 + k.R() * 40, y, -133]], 1.8); } const P = []; for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; P.push([-17 + Math.cos(a) * 6.5, 36 + Math.sin(a) * 6.5, -132]); } k.poly(P, C.lamp, { win: 1, lw: 4 }); for (let i = 0; i < 60; i++) { const x = k.j(0, 90), y = 62 + k.R() * 60; k.line([[x, y, -132], [x + .5, y + .1, -132]], 3, { chalk: 1 }); } });
    // 车：屁股对着人，两扇门敞着
    this.truck = new THREE.Group(); this.scene.add(this.truck);
    this.kit(133, (k) => {
      k.jit = .04; const w = 3.5, h = 3.5, y = .95, z0 = 2.6, z1 = -2.6; k.box(0, y - .28, 0, w + .1, .3, 5.4, C.dark, { lw: 3 });
      const B = (x, yy, zz) => [x, yy, zz], hw = w / 2; // 车厢是空心的，看得见里头
      k.quad(B(-hw, y, z1), B(-hw, y, z0), B(-hw, y + h, z0), B(-hw, y + h, z1), C.wall2); k.quad(B(hw, y, z0), B(hw, y, z1), B(hw, y + h, z1), B(hw, y + h, z0), C.wall2); k.quad(B(-hw, y + h, z0), B(hw, y + h, z0), B(hw, y + h, z1), B(-hw, y + h, z1), C.wallR);
      k.quad(B(-hw, y, z1 + .1), B(hw, y, z1 + .1), B(hw, y + h, z1 + .1), B(-hw, y + h, z1 + .1), C.far2); k.quad(B(-hw, y + .02, z0), B(hw, y + .02, z0), B(hw, y + .02, z1), B(-hw, y + .02, z1), C.woodD); k.quad(B(-hw + .05, y, z0), B(-hw + .05, y, z1), B(-hw + .05, y + h, z1), B(-hw + .05, y + h, z0), C.far); k.quad(B(hw - .05, y, z1), B(hw - .05, y, z0), B(hw - .05, y + h, z0), B(hw - .05, y + h, z1), C.far); k.quad(B(-hw, y + h - .05, z1), B(hw, y + h - .05, z1), B(hw, y + h - .05, z0), B(-hw, y + h - .05, z0), C.far2, { dark: .5 });
      for (const s of [-1, 1]) k.box(s * hw, y, z0 - .1, .3, h + .1, .3, C.paper, { lw: 4.5, win: 1 }); k.box(0, y + h - .1, z0 - .1, w + .3, .34, .34, C.paper, { lw: 4.5 }); k.line([B(-hw, y + h, z0), B(-hw, y + h, z1), B(hw, y + h, z1), B(hw, y + h, z0)], 3); k.loop([B(-hw + .16, y + .1, z0 + .01), B(hw - .16, y + .1, z0 + .01), B(hw - .16, y + h - .16, z0 + .01), B(-hw + .16, y + h - .16, z0 + .01)], 2);
      k.box(0, y + h + .2, z0 - .2, 2.7, 1.0, .24, C.paper, { lw: 5, uvF: [D.small[0], D.small[1] + .012, D.small[2], D.small[3] - .012] });
      for (const s of [-1, 1]) { const a = s * hw, b = a + s * .75, zz = z0 + 1.35, P = [B(a, y + .05, z0), B(b, y + .05, zz), B(b, y + h - .1, zz), B(a, y + h - .1, z0)]; k.poly(s > 0 ? P : [...P].reverse(), C.paper, { lw: 5, win: 1 }); k.poly(s > 0 ? [...P].reverse() : P, C.paper, { win: 1 }); for (let q = 0; q < 6; q++) { const m = (u, v) => [mix(P[0][0], P[1][0], u) , y + v * h, mix(P[0][2], P[1][2], u) + .03], v = .08 + q * .052, l = .85 - q * .12; k.line([m(.97, v + l * .16), m(.97 - l * .5, v + l * .07), m(.97 - l, v)], 7); } k.line([[mix(P[0][0], P[1][0], .14), y + .3, mix(P[0][2], P[1][2], .14) + .02], [mix(P[0][0], P[1][0], .14), y + h - .4, mix(P[0][2], P[1][2], .14) + .02]], 3); k.ball(s * 1.45, y - .1, z0 + .1, .17, C.trim, { win: .7, seg: 9 });
        for (const z of [1.55, -1.7]) k.lathe(s * (hw - .12), .62, z, [[.02, -.24], [.62, -.24], [.62, .24], [.02, .24]], 16, C.ink, { m: (p) => [p[1] * 1, p[0], p[2]], rings: [[1, 3], [2, 3]] }); }
      k.box(0, y - .1, -3.7, 3.0, 2.5, 2.1, C.roof, { lw: 3.4 }); k.tube([[-1.2, y - .3, z0 - .2], [-1.2, y - .34, z0 + .35]], .11, C.tin); k.box(0, y - .42, z0 + .12, 3.4, .22, .18, C.stone, { lw: 2.6 });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) this.bundle(k, -1.15 + j * 1.14, y + .02 + i * .62, -1.7, 1.0, .58);
    }, { dyn: true, to: this.truck });
    this.b = [0, 1, 2].map((i) => this.kit(140 + i, (k) => { k.jit = .02; this.bundle(k, 0, 0, 0, 1.15, .62, true); }, { dyn: true, to: this.scene, o: 3 }));
    const pf = new Kit(4); pf.ball(0, 0, 0, .5, C.snow, { seg: 10, n: 7 }); this.puff = Array.from({ length: 9 }, () => this.put(pf, { dyn: true }));
    // 拉杆：铸铁座、长杆、大圆把手；杆上钉一块小牌
    this.lev = new THREE.Group(); this.scene.add(this.lev);
    this.kit(150, (k) => { k.jit = .02; k.box(0, 0, 0, 1.9, .3, 1.3, C.ink, { lw: 4 }); k.box(0, .3, 0, 1.55, 1.75, .95, C.dark, { lw: 5, cols: { t: C.mid } }); k.box(0, 2.05, 0, 1.1, .75, .7, C.roof, { lw: 5, cols: { t: C.mid } }); for (const s of [-1, 1]) for (const y of [.55, 1.85]) k.ball(s * .66, y, .49, .06, C.trim, { seg: 6, n: 4 });
      const P = []; for (let i = 0; i <= 12; i++) { const a = .30 + i / 12 * 2.55; P.push([Math.cos(a) * 1.05, 2.5 + Math.sin(a) * 1.05, .37]); } k.line(P, 8); for (let i = 0; i < 8; i++) { const a = .4 + i / 7 * 2.35; k.line([[Math.cos(a) * .9, 2.5 + Math.sin(a) * .9, .38], [Math.cos(a) * 1.12, 2.5 + Math.sin(a) * 1.12, .38]], 5); }
      k.panel([0, 1.18, .50], X, Y, 1.78, .86, C.ink, { lw: 0 }); k.panel([0, 1.18, .53], X, Y, 1.72, .78, C.paper, { lw: 5, win: 1, uv: D.manual }); }, { dyn: true, to: this.lev, o: 12 });
    this.arm = new THREE.Group(); this.arm.position.set(0, 2.5, 0); this.lev.add(this.arm);
    this.kit(151, (k) => { k.jit = 0; k.tube([[0, -.1, 0], [0, 1.3, 0], [0, ARM - .2, 0]], .15, C.ink, { seg: 9 }); k.line([[-.06, .5, .16], [-.05, 1.2, .16], [-.06, 1.9, .16]], 5, { chalk: 1 }); k.ball(0, ARM, 0, .46, C.ink, { seg: 16, n: 10 }); k.line([[-.24, ARM + .16, .40], [-.13, ARM + .28, .37], [.02, ARM + .33, .33]], 9, { chalk: 1 }); k.lathe(0, 0, 0, [[.001, .42], [.30, .42], [.30, .2]], 12, C.paper, { win: 1, flip: true, m: (p) => [p[0], p[2], p[1]] }); }, { dyn: true, to: this.arm, o: 12 });
    this.boss = this.fig('boss', 2.9, 0, 4.4, -.5, 1.15); this.runner = this.fig('runner', 1.7, 0, 3.4, 2.6, 1.15);
  }
  bundle(k, x, y, z, w, h, big) { const D = this.E.decal.box; k.box(x, y, z, w, h, w * .8, C.trim, { lw: 2.4, uvT: big ? D.news : undefined, cols: { t: C.trim } }); for (let i = 1; i < 4; i++) k.line([[x - w / 2, y + h * i / 4, z + w * .405], [x + w / 2, y + h * i / 4 + .01, z + w * .405]], 1.2); k.line([[x, y, z + w * .42], [x + .01, y + h + .01, z + w * .41], [x, y + h + .02, z - w * .4]], 3.4); if (big) { const P = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, r = i % 2 ? .05 : .095; P.push([x + w * .3 + Math.cos(a) * r, y + h + .03, z - .1 - Math.sin(a) * r]); } for (let i = 0; i < 10; i++) k.tri([x + w * .3, y + h + .03, z - .1], P[i], P[(i + 1) % 10], C.HOT, { win: 1, n: [0, 1, 0] }); } }

  update(cam, p, t, L, still, ctx = {}) {
    const lay = LAY[L], T8 = Math.floor(t * 8) / 8, wide = L === 'wide', k = (ctx.k || 0) * ss(p, .58, .64), auto = ctx.auto;
    const pull = backOut(seg(k, .03, .13), 1.6), go = Math.max(0, k - .20) / .80, dz = -Math.pow(go, 2.1) * 105, on = ss(p, DT.engine, DT.engine + .03);
    this.indoor([[-4.2, 5.2, -1.2, 6.2], [4.6, 2.2, 2.2, 4.2], [0, 2.6, .2 + dz, 2.2], [lay.lx, 2.4, lay.lz + 1.6, 6]], .55);
    const jig = on * (go > 0 ? 1.4 : 1), sh = jig * (Math.sin(t * 58) * .028 + Math.sin(t * 37) * .014); let kick = 0; DT.b.forEach((q) => { kick += .16 * Math.exp(-Math.max(0, p - q) * 70) * (p >= q ? 1 : 0); });
    this.nearL.visible = !wide;
    this.truck.position.set(sh * .5, sh + Math.abs(sh) * .3 - kick + go * Math.abs(Math.sin(go * 40)) * .10, dz); this.truck.rotation.set(-.03 * Math.min(1, go * 6) * (1 - go), 0, sh * .22 - kick * .12);
    // 三捆报纸，一捆一捆扔上去
    this.b.forEach((g, i) => { const q = DT.b[i], u = clamp((p - (q - .055)) / .055), sx = 1.55, y0 = i === 0 ? 0 : .62 * 0; const X0 = [sx, .02 + (2 - i) * .63, 3.35], X1 = [-1.0 + i * 1.02, .98, .9]; const hop = Math.sin(u * Math.PI) * 1.9; g.visible = true; g.position.set(mix(X0[0], X1[0], u) + (u >= 1 ? this.truck.position.x : 0), mix(X0[1], X1[1], u) + hop + (u >= 1 ? this.truck.position.y : 0), mix(X0[2], X1[2], u) + (u >= 1 ? dz : 0)); g.rotation.set(u * (1 - u) * 1.6, u * 6.283 * .5 * (i % 2 ? 1 : -1), 0); });
    // 尾气
    this.puff.forEach((g, i) => { const v = (T8 * .55 + i / 9) % 1, burst = go > 0 && go < .5; const s = on * (.25 + v * (burst ? 1.5 : .8)) * (1 - ss(v, .65, 1)) * (go > .62 ? 0 : 1); g.visible = s > .02; g.position.set(-1.2 - v * .9 * (i % 2 ? 1 : .4), .5 + v * 1.3, 3.0 + dz * (burst ? .5 : 1) + v * 1.2); g.scale.setScalar(s); });
    // 拉杆
    this.lev.position.set(lay.lx, 0, lay.lz); this.lev.scale.setScalar(wide ? 1.12 : 1.0); this.arm.rotation.z = mix(.34, -1.02, pull) + (k > 0 ? 0 : .025 * Math.sin(T8 * 3) * ss(p, DT.wait, .8));
    // 主编：等着；没人拉，他自己吊上去
    const w = Math.sin(T8 * 6), wait = ss(p, DT.wait - .03, DT.wait), h = this.hand.set(0, ARM, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), this.arm.rotation.z).multiplyScalar(this.lev.scale.x).add(new THREE.Vector3(lay.lx, 2.5 * this.lev.scale.x, lay.lz));
    const B = this.boss, R = this.runner, bx = wide ? 2.4 : 1.75;
    if (auto && k > 0 && k < .5) { const up = ss(k, 0, .03), dr = ss(k, .13, .2); B.root.position.set(mix(bx, h.x + .15, up), mix(0, Math.max(0, h.y - 2.25), up * (1 - dr)), mix(4.4, lay.lz + .35, up)); B.root.rotation.y = 0; B.pose({ L: [-.22, 1.72, .1], R: [.22, 1.72, .1], elbow: .06, nod: -.3, fl: [-.2, -.1 * (1 - dr), -.3 * (1 - dr)], fr: [.2, -.05 * (1 - dr), -.4 * (1 - dr)] }); }
    else { B.root.position.set(bx, 0, 4.4); B.root.rotation.y = mix(-2.6, -.25, wait); go > .05 ? B.pose({ L: [-.5, .55, .1], R: [.62, 1.55 + .16 * w, .1], hop: .05 * Math.abs(w), turn: -.2, nod: -.05 }) : B.pose({ L: [-.42, .62, .28], R: [mix(.45, .40, wait), mix(.62, .70, wait), .3], nod: .02, turn: -.15 + .12 * Math.sin(T8 * .8), cock: .08 * wait * Math.sin(T8 * 1.1), hop: .012 * Math.abs(w), tilt: .02 }); }
    let th = 0; DT.b.forEach((q) => { const u = seg(p, q - .075, q - .02); if (u > 0 && u < 1) th = Math.sin(u * Math.PI); }); R.root.position.set(wide ? 3.3 : 2.35, 0, 3.0); R.root.rotation.y = mix(-1.9, -.5, wait); R.pose({ L: [-.42, mix(.7, 1.7, th), .35], R: [.42, mix(.7, 1.7, th), .35], hop: .18 * th, lean: -.12 * th, turn: wait * .2, nod: -.1 * th });
    const c = lay.cam(p); c[1] -= wide ? 0 : Math.max(0, cam.aspect - .47) * 5.5; aim(cam, c, 1, t); if (go > 0 && go < .2) cam.position.x += Math.sin(t * 70) * .05; cam.near = .2; cam.far = 170; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); this.scene.updateMatrixWorld(true);
  }
}
