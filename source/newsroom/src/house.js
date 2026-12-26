// 第一栋：报馆。正面在 z=0，向后进深 5。
import { Kit, lerp } from './kit.js';
import { C } from './palette.js';

export function buildHouse(D) {
  const k = new Kit(11);
  // 整栋房子是同一张纸：起身先后只跟高度有关，越高越晚，立起来时是弯的
  k.delayAt = (p) => k.zb !== 0 ? k.delay : .04 + p[1] * .007;
  const X = [1, 0, 0], Y = [0, 1, 0], RZ = [0, 0, -1];
  const front = (x, y, w, h, col, o) => k.panel([x, y, o?.z ?? 0], X, Y, w, h, col, o);
  const side = (z, y, w, h, col, o) => k.panel([2.62 + (o?.dx ?? 0), y, z], RZ, Y, w, h, col, o);

  // —— 主体：先画最大的轮廓 ——
  k.with({ rank: 0, delay: .05, jit: .09 }, () => {
    k.box(0, 0, -2.4, 5.1, 3.3, 4.8, C.wall, { cols: { r: C.wallR, l: C.wallR }, lw: 3.8, top: 1.02, lean: .05, grime: .42 });
  });
  k.with({ rank: 0, delay: .2, jit: .08 }, () => {
    k.box(.08, 3.3, -2.35, 5.7, 2.75, 5.15, C.wall2, { cols: { r: C.wall, l: C.wall }, lw: 3.8, top: .97, lean: -.12 });
  });
  // 山墙尖和屋顶
  k.with({ rank: 0, delay: .34, jit: .06 }, () => {
    k.prism([[-2.75, 6.0], [2.75, 6.03], [-.05, 8.25]], -4.85, .16, C.wall2, { lw: 3.2, back: C.wall });
    // 两片屋面板，挑出来
    const th = .22, slab = (a, b, z0, z1, col) => {
      const A = [a[0], a[1], z1], B = [b[0], b[1], z1], A2 = [a[0], a[1] + th * 1.3, z1], B2 = [b[0], b[1] + th * 1.3, z1];
      const s = (p) => [p[0] + k.j(0, .05), p[1], z0], a0 = s(A), b0 = s(B), a2 = s(A2), b2 = s(B2);
      const dirR = b[0] > a[0];
      const q = (p, o) => dirR ? k.quad(...p, col, o) : k.quad(p[1], p[0], p[3], p[2], col, o);
      q([A, B, B2, A2]); q([A2, B2, b2, a2]); q([b0, a0, a2, b2]);
      dirR ? k.quad(B, b0, b2, B2, col) : k.quad(b0, B, B2, b2, col); q([a0, b0, B, A], { dark: .7 });
      k.loop([A, B, B2, A2], 3.4); k.line([A2, a2, b2, B2], 3); k.line([B, b0, b2], 2.6);
      return [A2, B2, a2, b2];
    };
    k.slabL = slab([-.05, 8.12], [-3.45, 5.55], -5.1, .72, C.roof);
    k.slabR = slab([-.05, 8.12], [3.4, 5.6], -5.1, .72, C.roof);
  });
  // 屋面瓦：只画几处，不铺满
  k.with({ rank: 2, delay: .36 }, () => {
    for (const S of [k.slabL, k.slabR]) for (let r = 1; r < 6; r++) {
      const a = lerp(S[0], S[1], r / 6), b = lerp(S[2], S[3], r / 6); a[1] += .02; b[1] += .02;
      const s0 = k.R() * .2, s1 = .55 + k.R() * .45; k.line([lerp(a, b, s0), lerp(a, b, s1)], 1.5);
      for (let i = 0; i < 6; i++) { const t = s0 + (s1 - s0) * (i + k.R() * .6) / 6, p = lerp(a, b, t); const down = lerp(lerp(S[0], S[1], Math.min(1, (r + .8) / 6)), lerp(S[2], S[3], Math.min(1, (r + .8) / 6)), t + .01); if (k.R() > .35) k.line([p, down], 1.3); }
    }
  });
  // 屋檐底下的暗
  k.with({ rank: 3, delay: .2 }, () => {
    k.quad([-2.75, 5.4, .24], [2.7, 5.4, .24], [2.7, 6.0, .24], [-2.7, 6.0, .24], C.wall2, { dark: [0, 0, .8, .8] });
    k.quad([-2.55, 2.75, .03], [2.6, 2.75, .03], [2.62, 3.32, .03], [-2.5, 3.32, .03], C.wall, { dark: [0, 0, .85, .85] });
  });

  // —— 屋顶的大漏斗：跟房子一样宽 ——
  k.with({ delay: .6, zb: 0, rank: 0, jit: .04 }, () => {
    const cx = -.05, cz = -2.3, m = (p) => [p[0] + p[1] * .05, p[1] + p[0] * -.045, p[2]];
    k.lathe(cx, 8.0, cz, [[.62, 0], [.66, .5], [.62, 1.0], [2.95, 3.25], [3.05, 3.6]], 22, C.tin, { m, rings: [[4, 4.4], [3, 2.4], [2, 2.2]] });
    k.lathe(cx, 8.0, cz, [[.3, .9], [2.8, 3.22], [2.96, 3.6]], 22, C.tinIn, { m, flip: true, hull: false, dark: .3 });
    k.lathe(cx, 8.0, cz, [[2.93, 3.6], [3.06, 3.6]], 22, C.trim, { m, hull: false });
    k.lathe(cx, 8.0, cz, [[.31, .9], [.02, .88]], 14, C.ink, { m, hull: false, flip: true });
    k.rank = 2;
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .2; const p = (r, h) => { const q = m([r * Math.cos(a), h, r * Math.sin(a)]); return [q[0] + cx, q[1] + 8.0, q[2] + cz]; }; k.line([p(.75, 1.08), p(2.92, 3.2)], 1.8); for (const f of [.25, .5, .78]) { const q = p(.66 + 2.3 * f + .04, 1.0 + 2.25 * f); const q2 = [q[0] + .05, q[1] + .07, q[2]]; k.line([q, q2], 3); } }
    // 漏斗里头的接缝，俯冲进去时看得见
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; const p = (r, h) => { const q = m([r * Math.cos(a), h, r * Math.sin(a)]); return [q[0] + cx, q[1] + 8.0, q[2] + cz]; }; k.line([p(.34, .98), p(1.5, 2.1), p(2.72, 3.2)], 1.8); }
    for (const [r, h] of [[2.1, 2.62], [1.2, 1.84]]) { const P = []; for (let i = 0; i <= 26; i++) { const a = i / 25 * 6.4, q = m([r * Math.cos(a), h, r * Math.sin(a)]); P.push([q[0] + cx, q[1] + 8.0, q[2] + cz]); } k.line(P, 1.8); }
    // 支架
    k.rank = 1;
    for (const [sx, sz] of [[-1, .9], [1, .9], [1, -1], [-1, -1]]) k.tube([[cx + sx * 1.75, 6.95, cz + sz * 1.7], [cx + sx * 1.62, 10.15, cz + sz * 1.05]], .075, C.wood);
  });
  // 烟囱
  k.with({ delay: .5, rank: 1, zb: 0 }, () => {
    k.box(2.15, 6.4, -3.7, .72, 2.2, .72, C.kraft, { lw: 2.8 }); k.box(2.15, 8.6, -3.7, .95, .22, .95, C.stone, { lw: 2.6 });
  });

  // —— 一楼：大窗、门、招牌 ——
  k.with({ rank: 1, delay: .1 }, () => {
    const mach = D.machine;
    front(-1.02, 1.62, 2.5, 1.72, C.trim, { off: .03, lw: 3 });
    front(-1.02, 1.62, 2.22, 1.46, C.lamp, { off: .06, lw: 2, win: 1, uv: [mach[0], mach[1] + .02, mach[2], mach[3]] });
    k.line([[-1.02, .9, .09], [-1.0, 2.36, .09]], 2.6); k.line([[-2.12, 1.72, .09], [.1, 1.7, .09]], 2.6);
    k.box(-1.02, .52, .14, 2.75, .2, .34, C.wood, { lw: 2.4 });
    // 门开着，门板往外摆
    front(1.5, 1.32, 1.36, 2.5, C.trim, { off: .03, lw: 3 });
    front(1.5, 1.28, 1.1, 2.3, C.lamp, { off: .06, lw: 2, win: 1 });
    k.poly([[.98, .13, .08], [.55, .1, .95], [.55, 2.42, .95], [.98, 2.42, .08]].reverse(), C.door, { lw: 2.8 });
    k.poly([[.97, .13, .08], [.54, .1, .95], [.54, 2.42, .95], [.97, 2.42, .08]], C.door, {});
    k.loop([[.9, .4, .27], [.66, .4, .76], [.66, 1.15, .76], [.9, 1.15, .27]], 1.6); k.loop([[.9, 1.4, .27], [.66, 1.4, .76], [.66, 2.2, .76], [.9, 2.2, .27]], 1.6);
    k.box(1.5, 0, .45, 1.9, .16, .95, C.stone, { lw: 2.6 });
  });
  k.with({ rank: 1, delay: .3, jit: .05 }, () => {
    // 招牌：横跨门脸
    const s = D.sign; k.box(-.2, 2.78, .28, 3.9, 1.18, .3, C.paper, { lw: 3.8, uvF: s, cols: { r: C.stone, t: C.trim }, lean: .06 });
    k.line([[-1.9, 3.95, .3], [-1.75, 4.45, .05]], 2); k.line([[1.5, 3.95, .3], [1.4, 4.45, .05]], 2);
  });
  // 门上的雨篷
  // —— 二楼：两扇窗，一扇有人影 ——
  k.with({ rank: 1, delay: .4 }, () => {
    for (const [x, w, uv] of [[-1.35, 1.25, D.shadeA], [1.3, 1.1, null]]) {
      front(x, 5.0, w + .24, 1.34, C.trim, { z: .24, off: .02, lw: 2.8 }); front(x, 5.0, w, 1.12, uv ? C.lamp : C.dark, { z: .24, off: .05, lw: 1.8, win: uv ? 1 : 0, uv: uv || undefined });
      k.line([[x, 4.45, .32], [x, 5.55, .32]], 2.2); k.box(x, 4.2, .36, w + .5, .14, .3, C.wood, { lw: 2.2 });
    }
    k.line([[.8, 4.6, .32], [1.2, 5.3, .32]], 1.4, { chalk: 1 }); k.line([[1.0, 4.55, .32], [1.35, 5.15, .32]], 1.4, { chalk: 1 });
  });
  // 山墙上的钟
  k.with({ rank: 1, delay: .5 }, () => {
    const cx = -.05, cy = 6.95, z = .22, P = [], u = D.clock; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.2832; P.push([cx + Math.cos(a) * .62, cy + Math.sin(a) * .6, z]); }
    k.poly(P, C.lamp, { win: .8, uv: P.map(p => [(u[0] + u[2]) / 2 + (p[0] - cx) / .64 * (u[2] - u[0]) / 2, (u[1] + u[3]) / 2 + (p[1] - cy) / .64 * (u[3] - u[1]) / 2]) });
    const Q = []; for (let i = 0; i <= 22; i++) { const a = i / 20 * 6.2832 + 1; Q.push([cx + Math.cos(a) * .64, cy + Math.sin(a) * .62, z + .02]); } k.line(Q, 3.2);
    k.line([[cx, cy, z + .03], [cx + .07, cy + .3, z + .03]], 4.6); k.line([[cx, cy, z + .03], [cx + .17, cy + .46, z + .03]], 3);
  });
  // —— 右墙：窗、管子、梯子、报捆 ——
  k.with({ rank: 1, delay: .3 }, () => {
    side(-3.3, 1.9, 1.3, 1.2, C.trim, { lw: 2.6 }); side(-3.3, 1.9, 1.05, .95, C.lamp, { off: .05, lw: 1.8, win: 1 }); k.line([[2.7, 1.42, -3.3], [2.7, 2.38, -3.3]], 2);
    side(-1.4, 4.9, 1.0, 1.0, C.trim, { dx: .3, lw: 2.4 }); side(-1.4, 4.9, .78, .78, C.dark, { dx: .3, off: .05, lw: 1.6 });
    // 漏斗的管子，绕下来进一楼
    k.delay = .55; k.tube([[.35, 8.9, -1.7], [1.5, 9.0, -1.0], [2.6, 8.3, -.75], [3.15, 7.2, -.72], [3.18, 4.2, -.72], [3.16, 2.2, -.72], [2.95, 1.65, -.72], [2.5, 1.5, -.72]], .2, C.tin, { seg: 8 });
    for (const y of [6.6, 4.6, 2.6]) k.lathe(3.17, y, -.72, [[.27, -.1], [.29, 0], [.27, .1]], 9, C.stone);
  });
  // 墙上零星的砖缝：一小撮一小撮，留大片空
  k.with({ rank: 3, delay: .15 }, () => {
    const br = (x, y, z, s) => { for (let r = 0; r < 3; r++) { const n = 1 + (k.R() * 2.4 | 0); for (let i = 0; i < n; i++) { const xx = x + i * .5 + (r % 2) * .22, yy = y + r * .2; s ? k.loop([[2.66, yy, z - xx], [2.66, yy, z - xx - .4], [2.66, yy + .15, z - xx - .4], [2.66, yy + .15, z - xx]], 1.2) : k.loop([[xx, yy, z], [xx + .4, yy, z], [xx + .4, yy + .15, z], [xx, yy + .15, z]], 1.2); } } };
    br(-2.4, .18, .06); br(-.15, 4.55, .28); br(-2.6, 5.35, .28); br(2.05, 2.2, .06); br(1.6, .4, 0, 1); br(3.6, 2.5, 0, 1); br(.3, 2.4, 0, 1); br(2.2, 4.0, .02);
  });

  // —— 门口 ——
  const bundle = (x, y, z, w, d, n, r = 0) => { for (let i = 0; i < n; i++) k.box(x + k.j(0, .05), y + i * .26, z + k.j(0, .05), w, .25, d, C.trim, { lw: 2, rot: r + k.j(0, .12), uvT: D.news, jit: .025 }); k.line([[x - w * .1, y + n * .26 + .02, z + d * .5], [x - w * .08, y + n * .26 + .02, z - d * .5]], 2.6); };
  k.with({ rank: 2, delay: .3, zb: .9 }, () => { bundle(-1.55, 0, .95, .95, .7, 4); bundle(-.62, 0, 1.05, .9, .66, 2, .25); });
  k.with({ rank: 2, delay: .45, zb: -2 }, () => { bundle(3.5, 0, -2.4, .9, .9, 5, .1); });

  // 路灯
  k.with({ rank: 1, delay: .4, zb: 1.6 }, () => {
    const x = -5.6, z = 1.6; k.lathe(x, 0, z, [[.34, 0], [.32, .22], [.13, .42], [.09, 1.4], [.08, 5.0]], 9, C.dark); k.tube([[x, 4.95, z], [x + .15, 5.5, z], [x + .7, 5.72, z], [x + 1.15, 5.5, z]], .07, C.dark);
    k.lathe(x + 1.2, 5.02, z, [[.62, 0], [.5, .16], [.12, .44], [.05, .6]], 12, C.roof, { rings: [[0, 2.6]] }); k.ball(x + 1.2, 4.98, z, .2, C.lamp, { win: 1, seg: 9 });
  });
  // 电线杆和电线
  k.with({ rank: 1, delay: .45, zb: -1 }, () => {
    const x = 7.6, z = -1.2; k.tube([[x, 0, z], [x + .12, 4.5, z], [x - .1, 9.6, z]], [.2, .13], C.woodD); k.box(x - .08, 8.5, z, 2.5, .17, .17, C.woodD, { lw: 2.2 }); k.box(x - .06, 7.8, z, 1.8, .15, .15, C.woodD, { lw: 2 });
    for (const dx of [-1.1, -.4, .5, 1.1]) k.lathe(x + dx - .08, 8.66, z, [[.07, 0], [.1, .12], [.05, .25]], 7, C.trim);
    const sag = (a, b, s) => { const P = []; for (let i = 0; i <= 12; i++) { const t = i / 12, p = lerp(a, b, t); p[1] -= Math.sin(t * Math.PI) * s; P.push(p); } k.line(P, 1.7, { chalk: .55 }); };
    sag([x - 1.18, 8.9, z], [3.3, 6.5, -.4], .8); sag([x - .48, 8.9, z], [3.3, 6.2, -.9], 1.1); sag([x + .42, 8.9, z], [21, 9.4, -2], 1.7); sag([x + 1.02, 8.9, z], [21, 9.0, -2], 2.1);
  });
  // 送报三轮
  k.with({ rank: 2, delay: .3, zb: 2.6 }, () => {
    const ox = 5.4, oz = 2.4, wheel = (x, z, r) => { const P = (q) => { const a = []; for (let i = 0; i <= 18; i++) { const t = i / 17 * 6.283; a.push([x + Math.cos(t) * q, r + Math.sin(t) * q, z]); } return a; }; k.line(P(r), 4.2); k.line(P(r * .8), 1.5); for (let i = 0; i < 6; i++) { const t = i / 6 * 3.14159; k.line([[x + Math.cos(t) * r * .8, r + Math.sin(t) * r * .8, z], [x - Math.cos(t) * r * .8, r - Math.sin(t) * r * .8, z]], 1); } };
    wheel(ox - 1.35, oz, .5); wheel(ox + .95, oz + .62, .5); wheel(ox + .95, oz - .62, .5);
    k.box(ox + 1.0, .72, oz, 1.7, .8, 1.15, C.mid, { lw: 2.8, uvF: [D.small[0] - .02, D.small[1], D.small[2] + .02, D.small[3]], top: 1.06 });
    k.tube([[ox - 1.35, .5, oz], [ox - 1.12, 1.35, oz], [ox - 1.02, 1.62, oz]], .05, C.dark); k.tube([[ox - 1.2, 1.1, oz], [ox - .55, .55, oz], [ox + .4, .72, oz]], .05, C.dark); k.tube([[ox - .5, .55, oz], [ox - .38, 1.2, oz]], .05, C.dark); k.tube([[ox - 1.2, 1.62, oz - .32], [ox - .98, 1.62, oz], [ox - 1.2, 1.62, oz + .32]], .045, C.dark); k.ball(ox - .36, 1.25, oz, .2, C.dark, { sy: .45, seg: 8 });
    for (let i = 0; i < 3; i++) k.box(ox + .65 + i * .34, 1.5, oz + k.j(0, .1), .28, .28 + k.R() * .2, .8, C.trim, { lw: 1.8, jit: .03 });
  });
  // 地上的线：马路牙子、雪堆、脚印
  k.with({ rank: 2, delay: 0, zb: 0 }, () => {
    const g = (x0, z0, x1, z1, w) => { const P = []; for (let i = 0; i <= 10; i++) { const t = i / 10; P.push([x0 + (x1 - x0) * t, .03, z0 + (z1 - z0) * t + (k.R() - .5) * .1]); } k.line(P, w); };
    k.rank = 0; g(-15, .5, -2.7, .22, 2.6); k.rank = 2; g(2.9, .3, 15, .5, 2.6); g(-15, 4.6, 15, 4.35, 2.8); g(-15, 4.95, 15, 4.75, 1.4);
    for (let i = 0; i < 9; i++) { const x = 1.6 + i * .52, z = 1.5 + i * .34 + (i % 2) * .3; const P = []; for (let q = 0; q <= 8; q++) { const a = q / 8 * 6.6; P.push([x + Math.cos(a) * .13, .03, z + Math.sin(a) * .08]); } k.line(P, 1.5); }
  });
  // 远处睡着的房子：纸板剪影，一层层立起来
  const flatHouse = (x, z, w, h, r, col, dl) => k.with({ rank: 3, delay: dl, zb: z, jit: .12 }, () => {
    const P = [[x - w / 2, 0], [x + w / 2, 0], [x + w / 2, h], [x + w * .1, h + r], [x - w / 2, h * .96]].map(([a, b]) => [k.j(a), b ? k.j(b) : 0, z]);
    k.poly(P, col, { lw: 2.2 }); k.chalk = 0;
    for (let i = 0; i < 3; i++) if (k.R() > .3) { const xx = x + (k.R() - .5) * w * .6, yy = h * (.25 + k.R() * .5); k.loop([[xx, yy, z + .03], [xx + .5, yy, z + .03], [xx + .5, yy + .6, z + .03], [xx, yy + .6, z + .03]], 1.3); }
  });
  flatHouse(-9.6, -4.2, 5.2, 4.2, 1.5, C.far, .75); flatHouse(-14.8, -5.2, 5.5, 5.8, 1.2, C.far2, .9); flatHouse(-5.3, -5.6, 3.6, 3.1, 1.6, C.far2, .85);
  flatHouse(6.4, -5.2, 4.6, 3.6, 1.8, C.far, .7); flatHouse(11.4, -5.8, 5.4, 5.2, 1.1, C.far2, .85); flatHouse(16.4, -4.8, 4.8, 3.9, 1.5, C.far, .95);
  return k;
}
