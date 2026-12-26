// 第 0、1 站共用的世界：一张大纸，立起来就是街和夜空。
import * as THREE from 'three';
import { Kit, lineGeometry } from './kit.js';
import { buildHouse } from './house.js';
import { makeFigure } from './figure.js';
import { Strips } from './strips.js';
import { C } from './palette.js';
import { seg, ss, mix, clamp, track, aim, backOut } from './rig.js';

// 电脑和手机各排各的机位：[p, 看向 x,y,z, 距离, 俯角, 偏航, 视角, 倾斜]
// 第 0 站：先压低一点看清纸是平躺的，然后镜头钉住不动，让纸自己折起来；弹直以后才低头
const CAM0 = {
  wide: track([
    [0, 1.2, 0, -5.6, 36, 90, 0, 28, 0], [.04, 1.2, 0, -5.6, 36, 90, 0, 28, 0],
    [.16, 1.3, 1.6, -3.9, 35, 63, 7, 29, -2], [.50, 1.3, 2.5, -3.2, 34, 59, 10, 29, -3], [.56, 1.2, 3.0, -2.9, 34, 54, 14, 29, -3],
    [.68, 1.0, 4.6, -2.2, 33, 24, 32, 30, -1], [.82, 1.1, 5.0, -1.4, 30.5, 4, 25, 30, 0], [1, 2.3, 5.15, -1, 27, -4.8, 15, 30, 0]]),
  tall: track([
    [0, .9, 0, -4.9, 38, 90, 0, 31, 0], [.04, .9, 0, -4.9, 38, 90, 0, 31, 0],
    [.16, .9, 1.6, -3.4, 40, 62, 7, 31.5, -2], [.50, .9, 2.4, -2.9, 40, 58, 10, 32, -3], [.56, .8, 2.9, -2.8, 40.5, 53, 14, 32, -3],
    [.68, .6, 4.4, -2.2, 39.5, 24, 30, 32, -1], [.82, .45, 4.9, -1.4, 37, 5, 23, 32, 0], [1, .55, 5.75, -1, 33.5, -5.3, 13, 32.5, 0]]),
};
// 起身的节奏：慢慢折到九成 → 停半拍 → 啪一下弹直 → 余下的小东西跟着站好
export const SNAP = .478;
const rise = (a) => a < .40 ? .470 * ss(a, .09, .40) : a < .462 ? .470 + .010 * seg(a, .40, .462) : a < SNAP ? mix(.480, .63, seg(a, .462, SNAP)) : mix(.63, 1, seg(a, SNAP, .62));
// 第 1 站两段：WIPE 之前在街上仰拍；一条大纸条横扫挡满一瞬，扫过以后人已经在漏斗沿上往上看
export const WIPE = .50;
const CAM1 = {
  wide: track([[0, 2.3, 5.15, -1, 27, -4.8, 15, 30, 0], [.24, -2, 13.2, -2, 30.5, -25, -9, 60, -7], [WIPE, -2, 14.4, -2, 30.8, -26.6, 6, 63, 4]]),
  tall: track([[0, .55, 5.75, -1, 33.5, -5.3, 13, 32.5, 0], [.24, 0, 14.5, -2, 34, -24, -8, 72, -8], [WIPE, 0, 15.8, -2, 34.4, -26, 5, 74, 5]]),
};
const CAM1B = {
  wide: track([[WIPE, 0, 12.7, -2.3, 3.0, -30, 20, 84, 8], [.70, 0, 12.8, -2.3, 3.0, -34, 62, 84, -5], [.79, 0, 13.6, -2.3, 5.4, 8, 84, 74, -9], [.89, .05, 11.4, -2.3, 9.5, 74, 104, 58, -4], [1, .12, 8.95, -2.3, .5, 88, 130, 52, 0]]),
  tall: track([[WIPE, 0, 12.9, -2.3, 3.0, -36, 20, 92, 8], [.70, 0, 13.0, -2.3, 3.0, -40, 60, 92, -5], [.79, 0, 13.8, -2.3, 6.4, 8, 80, 82, -9], [.89, .05, 11.4, -2.3, 10.5, 74, 100, 62, -4], [1, .12, 8.95, -2.3, .42, 88, 126, 58, 0]]),
};

export class Street {
  constructor(E, lite) {
    this.E = E; const s = this.scene = new THREE.Scene(), D = E.decal.box;
    const k = this.kit = buildHouse(D);
    const add = (g, m, order, cast) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = order; if (cast) o.layers.enable(1); s.add(o); return o; };
    const ys = []; for (let y = -9; y < 6.4; y += 1.9) ys.push(y); for (let y = 6.6; y < 9.2; y += .2) ys.push(y); for (const y of [12, 18, 26, 36, 48, 70, 100]) ys.push(y);
    const v = [], ix = [], nx = 10; ys.forEach((y) => { for (let i = 0; i <= nx; i++) v.push(-70 + 140 * i / nx, y, 0); });
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; ix.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); pg.setIndex(ix);
    this.page = add(pg, E.page(), 0);
    this.fill = add(k.merged(), E.fill(), 1, true);
    this.hull = add(k.geometry('round'), E.hull(), 2);
    this.line = add(lineGeometry(k.lines), E.line(), 6);
    const f = (o, x, z, r, dl) => { const g = makeFigure(E.figMats(dl, z), D, o); g.home = [x, z, r]; g.root.position.set(x, .02, z); g.root.rotation.y = r; s.add(g.root); g.root.traverse(m => { if (m.isMesh && m.material === g.mats[0]) m.layers.enable(1); }); return g; };
    this.boss = f({ coat: C.dark, trousers: C.woodD, scarf: C.trim }, 2.0, 1.75, .25, 0);
    this.runner = f({ coat: C.mid, trousers: C.dark, glasses: true, apron: C.trim }, -3.3, 2.5, .5, .2);
    // 抱着的一摞报纸
    const pk = new Kit(8); pk.jit = .02; for (let i = 0; i < 5; i++) pk.box(pk.j(0, .03), i * .1, pk.j(0, .03), .66, .1, .5, C.trim, { lw: 1.8, uvT: D.news });
    const pm = this.runner; this.stack = new THREE.Group(); const sf = new THREE.Mesh(pk.merged(), pm.mats[0]), sl = new THREE.Mesh(lineGeometry(pk.lines, { order: false }), pm.lineMat); sf.layers.enable(1); sl.renderOrder = 6; sf.frustumCulled = sl.frustumCulled = false; this.stack.add(sf, sl); pm.body.add(this.stack); this.stack.position.set(0, .6, .52);
    // 猫，蹲在招牌上
    const cat = new Kit(9); cat.lathe(0, 0, 0, [[.02, 0], [.21, .03], [.2, .2], [.11, .4], [.02, .46]], 10, C.ink, { sz: 1.1 }); cat.ball(0, .5, .06, .16, C.ink, { seg: 9, n: 6 }); for (const e of [-1, 1]) { cat.lathe(e * .09, .58, .05, [[.07, 0], [.005, .16]], 5, C.ink); cat.ball(e * .06, .52, .2, .028, C.paper, { seg: 6, n: 4, hull: false, win: 1 }); }
    const cm = E.figMats(.4, .9)(); this.cat = new THREE.Mesh(cat.merged(), cm.solid[0]); this.cat.position.set(-.55, .52, 1.12); this.cat.frustumCulled = false; s.add(this.cat);
    const tail = new Kit(2); tail.tube([[0, .06, 0], [.2, .02, .06], [.32, -.18, .1], [.28, -.42, .12], [.4, -.52, .12]], [.05, .03], C.ink); this.tail = new THREE.Mesh(tail.merged(), cm.solid[0]); this.tail.position.set(-.45, .52, 1.3); this.tail.frustumCulled = false; s.add(this.tail);
    // 烟
    const pg2 = new Kit(4); pg2.ball(0, 0, 0, .5, C.snow, { seg: 10, n: 7 }); const pgeo = pg2.merged(), sm = E.figMats(.5, 0)(); this.smoke = [0, 1, 2, 3, 4].map(() => { const g = new THREE.Group(); sm.solid.forEach(m => { const q = new THREE.Mesh(pgeo, m); q.frustumCulled = false; g.add(q); }); s.add(g); return g; });
    // 雪：没沾墨的纸点子
    const SN = lite ? 110 : 220, sp = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) sp.set([(k.R() - .5) * 40, k.R() * 24, k.R() * 26 - 6], i * 3);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    this.snow = add(sg, E.mat(`uniform float uTime,uPx; uniform vec2 uRes; uniform float uNight; void main(){ vec3 p=position; p.y=mod(p.y-uTime*(.5+fract(p.x*7.)*.5),24.); p.x+=sin(uTime*.5+p.z*3.)*.5; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=uPx*clamp(70./-v.z,1.6,7.)*(.6+fract(p.z*9.)*.7)*uNight; }`, `precision highp float; uniform vec3 uPaper; void main(){ vec2 q=gl_PointCoord-.5; if(length(q)>.46) discard; gl_FragColor=vec4(uPaper*.86,1.); }`), 8);
    this.snow.isPoints = true; s.remove(this.snow); this.snow = new THREE.Points(sg, this.snow.material); this.snow.frustumCulled = false; this.snow.renderOrder = 8; s.add(this.snow);
    // 热搜
    this.strips = new Strips(E, lite ? 900 : 1500, lite ? 9 : 12); s.add(this.strips.mesh); this.first = this.strips.free(0); s.add(this.first);
    this.big = this.strips.big('反转了又反转'); s.add(this.big); this.bm = new THREE.Matrix4(); this.bm2 = new THREE.Matrix4();
    const pop = []; for (const [cx, cz, a0, a1, n] of [[-3.6, .9, 2.5, 4.3, 5], [3.9, .9, -1.1, .5, 5], [0, 1.4, 1.1, 2.05, 4]]) for (let i = 0; i < n; i++) { const an = a0 + (a1 - a0) * i / (n - 1), r0 = .5, r1 = 1.5 + (i % 2) * .8, c = Math.cos(an), q = Math.sin(an); pop.push({ pts: [[cx + c * r0, .1, cz + q * r0], [cx + c * r1, .1, cz + q * r1]], w: 6, delay: 0, zb: 0, chalk: 0, rank: 5 }); }
    this.popU = { uDraw: { value: 0 }, uLineA: { value: 1 }, uRise: { value: 1 } }; this.pop = add(lineGeometry(pop, { order: false }), E.line({}, this.popU), 9);
    this.tgt = new THREE.Vector3(.6, 3, -1); this.lampBase = [[1.7, 1.5, 1.0, 3.5], [-1.0, 1.2, 1.4, 3.1], [-4.4, 4.7, 1.7, 5.6], [3.4, 1.6, -3.3, 2.0]];
    this.key = '';
  }

  update(cam, a, b, t, L, still) {
    this.bg = b > .1 ? 0x17393D : 0x10262A; const u = this.E.u, tick = Math.floor(t * 8), T8 = tick / 8, on = b > 0;
    aim(cam, on ? (b < WIPE ? CAM1 : CAM1B)[L](b) : CAM0[L](a), on ? mix(1, 0, ss(b, .7, .9)) : ss(a, .8, 1), t); { const k = on ? 0 : Math.exp(-Math.max(0, a - SNAP) * 90) * (a >= SNAP ? 1 : 0); if (k > .01) { cam.position.y += Math.sin(a * 2600) * .35 * k; cam.position.x += Math.cos(a * 3100) * .22 * k; cam.updateMatrixWorld(); } } cam.near = on && b >= WIPE ? .08 : 1; cam.far = 220; cam.updateProjectionMatrix();
    // 站起来：先起身，镜头再跟着低下去
    u.uRise.value = rise(a); u.uFold.value = mix(0, 1, backOut(ss(a, .30, .72), .5));
    u.uPaint.value = ss(a, .58, .80); u.uFlood.value = Math.pow(seg(a, .59, .87), 1.5); u.uNight.value = ss(a, .66, .82); u.uHatch.value = ss(a, .12, .34); u.uHullBack.value = .03 + .22 * ss(a, .12, .2) * (1 - ss(a, .38, .45));
    // 灯：天黑了才亮，先闪两下
    const l = seg(a, .82, .925), fl = l <= 0 ? 0 : l < .25 ? 1 : l < .4 ? 0 : l < .55 ? .9 : l < .62 ? .2 : 1, hum = still ? 1 : 1 + (Math.sin(tick * 12.9) > .93 ? -.05 : 0);
    this.lampBase.forEach((q, i) => { const o = clamp(seg(a, .82 + i * .02, .93 + i * .015) * 3); u.uLamp.value[i].set(q[0], q[1], q[2], q[3] * (i === 2 ? fl * hum : backOut(o))); });
    // 小人
    const look = on ? ss(b, .0, .2) : 0, w = Math.sin(T8 * 5), bob = Math.abs(Math.sin(T8 * 5));
    this.boss.pose({ R: [.60 + .05 * w, mix(1.32, 1.6, look) + .07 * w, .12], L: [-.50, .56, .16], hop: .02 * bob + (on ? 0 : .5 * Math.sin(3.14159 * seg(a, SNAP, SNAP + .045))), tilt: -.05 + .03 * w, nod: -.05 - look * .5, turn: -.15 + look * .1, cock: .05 * w });
    const run = on ? 1 : ss(a, .88, .96) * .0, r8 = T8 * 9, rr = this.runner, h = rr.home;
    rr.pose({ L: [-.34, .70, .50], R: [.34, .70, .50], elbow: .2, fl: [-.19, Math.max(0, Math.sin(r8)) * .22 * run, .02 + Math.cos(r8) * .26 * run], fr: [.19, Math.max(0, -Math.sin(r8)) * .22 * run, .02 - Math.cos(r8) * .26 * run], hop: .03 * bob + run * .05 * Math.abs(Math.sin(r8)), lean: .04 + .12 * run, nod: -.04, turn: .22 * Math.sin(T8 * .9), tilt: .03 * w });
    const cyc = (t * .09) % 1, dirx = cyc < .5 ? 1 : -1, px = on ? mix(h[0], mix(-3.6, .6, cyc < .5 ? cyc * 2 : 2 - cyc * 2), ss(b, 0, .08)) : h[0]; rr.root.position.set(px, .02, h[1]); rr.root.rotation.y = on ? dirx * 1.35 : h[2];
    // 横扫以后：他骑在对面沿口上，伸手够纸条
    this.stack.visible = !(on && b >= WIPE);
    if (on && b >= WIPE) {
      const an = 220 * Math.PI / 180, g = 1.55, up = Math.sin(T8 * 6); rr.root.position.set(-.05 + 3.0 * Math.sin(an), 11.02, -2.3 + 3.0 * Math.cos(an)); rr.root.rotation.y = an + Math.PI; rr.root.scale.setScalar(g);
      rr.pose({ L: [-.62 - .06 * up, 1.62 + .10 * up, .22], R: [.58 + .05 * up, 1.70 - .12 * up, .20], elbow: .22, fl: [-.30, .14 + .05 * up, .50], fr: [.30, .14 - .05 * up, .50], flr: -.5, frr: -.5, nod: -.32, turn: .25 * Math.sin(T8 * 1.3), tilt: .07 * Math.sin(T8 * 3) });
      const h2 = rr.root.position; this.strips.u.uFace.value.set(h2.x, h2.y + 1.9, h2.z, 1.9 * (1 - ss(b, .72, .80)));
      u.uLamp.value[3].set(-1.4, 13.6, -3.2, 5.2);
    } else { rr.root.scale.setScalar(1); this.strips.u.uFace.value.w = 0; }
    this.tail.rotation.z = Math.sin(T8 * 2.2) * .22; this.cat.rotation.y = .2 * Math.sin(T8 * .7);
    this.smoke.forEach((g, i) => { const q = ((T8 * .11 + i / 5) % 1), gone = u.uNight.value < .5 ? 0 : 1; g.visible = gone > 0; g.position.set(2.15 + q * q * 2.4 + Math.sin(q * 9 + i) * .15, 8.95 + q * 3.4, -3.7); g.scale.setScalar(Math.max(.001, gone * (.35 + q * 1.0) * (1 - ss(q, .72, 1)))); });
    // 第一条热搜：第 0 站末尾独自飘下来
    const q = on ? 1 + seg(b, .01, .12) : seg(a, .89, 1); const F = this.first; F.visible = q > 0 && q < 1.99;
    const tall = L === 'tall', q1 = clamp(q), q2 = Math.max(0, q - 1), sw = Math.sin(q1 * 4.6 + .4);
    const X1 = tall ? 1.5 : 5.6, Y1 = tall ? 13.1 : 10.9, x1 = X1 + (1 - q1) * (sw * 3.2 + 1.5), y1 = mix(tall ? 19 : 17.5, Y1, Math.pow(q1, .85));
    F.position.set(mix(x1, .1, ss(q2, 0, .7)) + Math.sin(t * .9) * .12 * (1 - q2), mix(y1 + Math.sin(q2 * 3.1) * 1.2, 9.6, ss(q2, .35, 1)) + Math.sin(t * 1.3) * .08, mix(1.6, -2.3, ss(q2, 0, .8)));
    F.rotation.set(-.1 + Math.sin(t * .8) * .10, .15 + Math.sin(t * .6) * .16, .10 + .28 * Math.cos(q1 * 4.6 + .4) * (1 - q1 * .6) + Math.sin(t * .9) * .06 + q2 * 1.5); F.scale.setScalar((tall ? 4.6 : 5.0) * (1 - ss(q2, .5, 1) * .75)); F.curl.set(.7, .55, T8 * 3, 0);
    // 横扫的那一条：贴着镜头，从右往左，中段把画面整个挡住
    const wq = on ? seg(b, WIPE - .06, WIPE + .06) : 0, B = this.big; B.visible = wq > 0 && wq < 1;
    if (B.visible) { const asp = cam.aspect, d = 2.2, hh = Math.tan(cam.fov * Math.PI / 360) * d, ww = hh * asp, len = Math.max(15, ww * 5), tilt = L === 'tall' ? .16 : .11, wid = (hh * Math.cos(tilt) + ww * Math.sin(tilt)) * 2.5 / .17;
      const x = mix(ww + len / 2 + .5, -ww - len / 2 - .5, wq); B.matrixAutoUpdate = false; B.matrix.copy(cam.matrixWorld).multiply(this.bm.makeTranslation(x * Math.cos(tilt), x * Math.sin(tilt) * -1, -d)).multiply(this.bm2.makeRotationZ(-tilt)).multiply(this.bm2.makeScale(len, wid, 1)); B.curl.set(.02, .010, wq * 9, 0); }
    // 弹直那一下，地上蹦出几道短线
    const pk = on ? 1 : seg(a, SNAP - .004, SNAP + .055); this.pop.visible = pk > 0 && pk < 1; this.popU.uDraw.value = backOut(clamp(pk * 2.2), .5); this.popU.uLineA.value = 1 - ss(pk, .45, 1);
    // 风暴
    const S = this.strips.u; S.uTick.value = tick; S.uRain.value = on ? Math.pow(ss(b, .02, .32), 1.3) : 0; S.uSuck.value = b * 1.3; const B2 = on && b >= WIPE; S.uBig.value = B2 ? mix(1.35, 1.7, ss(b, .74, .86)) : L === 'tall' ? 2.3 : 1.9; B2 ? S.uClear.value.set(mix(1.6, .6, ss(b, .76, .90)), mix(5.5, 1.6, ss(b, .76, .90))) : S.uClear.value.set(0, 0); S.uSpread.value = L === 'tall' ? 1 : 1.45; S.uHeroA.value = on ? ss(b, .16, .30) * (1 - ss(b, .66, .76)) : 0; S.uHalf.value = Math.tan(cam.fov * Math.PI / 360); S.uCamW.value.copy(cam.matrixWorld);
    this.strips.mesh.visible = on; this.snow.visible = u.uNight.value > .3;
    this.scene.updateMatrixWorld(true);
    const key = u.uRise.value.toFixed(4) + (b < .75 ? tick : 'x'); if (key !== this.key && !(u.uHatch.value <= 0)) { this.key = key; this.E.shadow(this.scene, this.tgt, 15); }
  }
}
