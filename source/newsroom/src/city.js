// 第 7 站：一座城。窗户一共 356,000 扇，一扇不少地画；划过去以后还亮着的正好 2,965 盏。
// 然后镜头一直往里推，从一座城推到门口的铁盒，掉进来一枚硬币。
import * as THREE from 'three';
import { Stage } from './stage.js';
import { rng } from './textures.js';
import { buildHouse } from './house.js';
import { C } from './palette.js';
import { seg, ss, mix, clamp, aim, backOut } from './rig.js';
import { NOISE } from './shaders.js';

export const ALL = 356000, KEEP = 2965, QT = { on: [.03, .20], off: [.31, .50], push: [.50, .885], drop: .895, hit: .93 };
const LAY = {
  tall: { X: 150, z0: 120, z1: -520, far: [0, 6, -150], d0: 640, d1: 560, pitch: [21, 21, 9], yaw: [15, 11, -13], fov: 42, end: 5.6 },
  wide: { X: 300, z0: 100, z1: -300, far: [0, 14, -80], d0: 470, d1: 410, pitch: [20, 20, 7], yaw: [15, 11, -17], fov: 42, end: 4.3 },
};
const BOX = [2.9, .95, 3.1], STEP = 12.4;

const HEAD = `precision highp float; uniform vec3 uInk,uPaper; uniform float uPx,uFrame; uniform vec2 uRes; ${NOISE}
vec3 grain(vec3 c){ vec2 g=gl_FragCoord.xy/uPx; return c*(1.-(texture2D(uNoise,g/300.).b-.5)*.11-(texture2D(uNoise,g/900.).r-.5)*.07); }`;
const boxVS = `uniform float uSink; attribute vec4 iA; attribute vec4 iB; varying vec3 vP,vN; varying vec2 vU,vS; varying float vT,vD;
void main(){ vec3 s=vec3(iA.z,iB.x,iA.w); vec3 p=vec3(position.x*s.x,position.y*s.y,position.z*s.z);
 vN=normal; vS=abs(normal.x)>.5?vec2(s.z,s.y):abs(normal.y)>.5?vec2(s.x,s.z):vec2(s.x,s.y); vU=uv*vS; vT=iB.y; vec4 v=viewMatrix*vec4(p.x+iA.x,p.y,p.z+iA.y,1.); vD=-v.z; vP=p; gl_Position=projectionMatrix*v; }`;
const boxFS = `${HEAD} uniform float uFar; varying vec3 vP,vN; varying vec2 vU,vS; varying float vT,vD;
uniform vec3 uA,uB,uC2,uH;
void main(){ vec3 c = vN.y>.5 ? uC2 : vN.z>.5 ? uA : uB; c*=.86+vT*.28;
 vec2 fw=max(fwidth(vU),vec2(1e-5)), e=min(vU,vS-vU)/fw; float wob=texture2D(uNoise,vU*.09+vT+uFrame*.13).r; float px=min(vS.x/fw.x,vS.y/fw.y);
 float lw=uPx*(.5+1.5*smoothstep(10.,90.,px))*(.55+wob); float ed=1.-smoothstep(lw-.6,lw+.6,min(e.x,e.y));
 float h=abs(fract((gl_FragCoord.x*.62+gl_FragCoord.y*.78)/(uPx*6.5)+wob*.25)-.5)*2.; float ht=(1.-smoothstep(.22,.36,h))*step(.5,-vN.z*0.+vN.x)*smoothstep(14.,40.,px);
 c=mix(c,uInk,max(ed*smoothstep(3.,14.,px),ht*.75));
 float f=floor(clamp((vD-uFar*.55)/(uFar*.9),0.,1.)*5.)/5.; c=mix(c,uH,f*.72);
 gl_FragColor=vec4(grain(c),1.); }`;
// 窗：一扇一个点。s 每扇自己的随机数，k 是不是留到最后的那 2,965 扇之一
const winVS = `uniform float uOn,uOff,uFar,uPx,uBigW; uniform vec2 uRes; uniform vec4 uExt; attribute float iS; attribute float iK; varying float vLit,vK,vR,vPz;
void main(){ vec4 iW=vec4(position,iS); vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; float pz=projectionMatrix[1][1]*uRes.y*.5/gl_Position.w; float s=iW.w;
 float r=length(iW.xz)/uExt.x+(s-.5)*.16; float on=step(r,uOn*1.25-.08);
 float q=(iW.x*uExt.y+iW.z*uExt.z)+uExt.w+(fract(s*7.31)-.5)*.10; float off=(1.-iK)*step(q,uOff*1.24-.10);
 vLit=on*(1.-off); vK=iK*uOff; vR=fract(s*13.7);
 float sz=pz*.86; float mn=mix(1.15,max(2.4,uBigW*uPx),iK*smoothstep(.0,.6,uOff)); vPz=max(sz,mn); gl_PointSize=vPz*(1.+iK*uOff*.12); gl_Position.z-=.0006*gl_Position.w;
 if(vLit<.5&&sz<2.2) gl_Position=vec4(2.,2.,2.,1.); }`;
const winFS = `${HEAD} uniform vec3 uL,uDk; varying float vLit,vK,vR,vPz;
void main(){ vec2 q=gl_PointCoord-.5; if(vPz>3.&&abs(q.x)>.31) discard; if(vPz>14.){ float g=min(abs(q.x),abs(q.y)); if(g*vPz<uPx*.7) { gl_FragColor=vec4(uInk,1.); return; } if((.31-abs(q.x))*vPz<uPx*1.2||(.5-abs(q.y))*vPz<uPx*1.2){ gl_FragColor=vec4(uInk,1.); return; } }
 vec3 c=vLit>.5?uL*(.90+.12*vR):uDk; gl_FragColor=vec4(c,1.); }`;

function plan(L) {
  // 楼：一格一格排，报馆门前留一块空地，正前方只许矮房子
  const R = rng(20261007), B = [], { X, z0, z1 } = L;
  for (let z = z0; z > z1; z -= STEP) for (let x = -X; x <= X; x += STEP) {
    const jx = x + (R() - .5) * 2.6, jz = z + (R() - .5) * 2.6, w = 6.6 + R() * 3.2, d = 6.4 + R() * 3; const e = Math.max(Math.abs(jx) / X, jz > 0 ? jz / z0 : jz / z1); if (e > .80 + R() * .24) continue;
    if (Math.abs(jx - 1) < 14 && jz > -9 && jz < 26) continue;
    const c = Math.exp(-(jx * jx) / (X * X * .30) - Math.pow((jz + (z0 - z1) * .30) / ((z0 - z1) * .26), 2)); let h = 7 + R() * 9 + c * (10 + 46 * Math.pow(R(), 1.7)); if (jz > 0 && Math.abs(jx) < 60) h = Math.min(h, 4.5 + R() * 3 + jz * .05); B.push([jx, jz, w, d, h, R()]);
  }
  // 每栋楼正面和右侧面都有窗。先算一遍总数，把楼高整体拉一拉，直到窗户够数，再随手去掉多出来的几扇
  const grid = (b, k) => { const h = b[4] * k, r = Math.max(1, Math.floor((h - 1.4) / 1.42)); return [Math.max(1, Math.floor((b[2] - .5) / .86)), Math.max(1, Math.floor((b[3] - .5) / .86)), r, h]; };
  const sum = (k) => B.reduce((a, b) => { const [m, n, r] = grid(b, k); return a + (m + n) * r; }, 0); let lo = .2, hi = 8; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; sum(m) >= ALL ? hi = m : lo = m; }
  let left = sum(hi), need = ALL, n = 0, live = KEEP; const W = new Float32Array(ALL * 4), K = new Uint8Array(ALL);
  for (const b of B) { const [m, s, r, h] = grid(b, hi); b[4] = h;
    for (let side = 0; side < 2; side++) { const cols = side ? s : m, span = side ? b[3] : b[2]; for (let i = 0; i < cols; i++) for (let j = 0; j < r; j++) { if (R() * left-- >= need) continue; need--; const u = (i + .5) / cols * (span - .5) - (span - .5) / 2, y = 1.3 + j * 1.42; W[n * 4] = side ? b[0] + b[2] / 2 + .04 : b[0] + u; W[n * 4 + 1] = y; W[n * 4 + 2] = side ? b[1] - u : b[1] + b[3] / 2 + .04; W[n * 4 + 3] = R(); K[n] = R() * (ALL - n) < live ? (live--, 1) : 0; n++; } } }
  return { B, W, K, n, kept: KEEP - live };
}

export class City extends Stage {
  constructor(E, touch) { super(E); this.bg = 0x17393D; this.cache = {};
    const D = E.decal.box, X = [1, 0, 0], Y = [0, 1, 0], v = (c) => ({ value: new THREE.Vector3(...c) });
    this.cu = { uFar: { value: 1 }, uBigW: { value: 2.1 }, uOn: { value: 0 }, uOff: { value: 0 }, uExt: { value: new THREE.Vector4() }, uA: v(C.far), uB: v(C.dark), uC2: v(C.door), uH: v(C.sky2), uL: v(C.lamp), uDk: v(C.sky) };
    this.bm = new THREE.ShaderMaterial({ vertexShader: boxVS, fragmentShader: boxFS, uniforms: { ...E.u, ...this.cu } }); this.wm = new THREE.ShaderMaterial({ vertexShader: winVS, fragmentShader: winFS, uniforms: { ...E.u, ...this.cu } });
    this.house = new THREE.Group(); this.scene.add(this.house); this.hl = { uDraw: { value: 1 }, uRise: { value: 1 }, uLineA: { value: 1 } }; this.hh = { uHullShow: { value: 1 } }; const M = { fill: E.fill(), hull: E.hull({}, this.hh), line: E.line({}, this.hl) };
    this.put(buildHouse(D), { to: this.house, M, o: 3 });
    this.kit(171, (k) => { // 门口：台阶、立柱、铁盒
      k.quad([-700, -.02, 500], [700, -.02, 500], [700, -.02, -1300], [-700, -.02, -1300], C.far); k.poly([[-16, .02, 14], [-9, .02, 20], [6, .02, 22], [17, .02, 15], [18, .02, -4], [-15, .02, -5]], C.snow, { lw: 3 });
      const [x, y, z] = BOX; k.jit = .015; k.box(x, 0, z - .05, .22, y - .5, .22, C.woodD, { lw: 3.4 }); k.box(x, 0, z - .05, .7, .12, .6, C.stone, { lw: 3 });
      const w = 1.25, h = .95, d = .82, b = y - .5; k.box(x, b, z, w, h, d, C.roof, { lw: 5, cols: { t: C.ink } }); k.box(x, b - .06, z, w + .1, .1, d + .1, C.dark, { lw: 3 });
      for (const s of [-1, 1]) k.box(x + s * (w / 4 + .16), b + h, z, w / 2 - .26, .1, d + .06, C.tin, { lw: 4 }); k.box(x, b + h, z + d / 2 - .1, .62, .1, .24, C.tin, { lw: 3 }); k.box(x, b + h, z - d / 2 + .1, .62, .1, .24, C.tin, { lw: 3 });
      k.panel([x, b + h * .48, z + d / 2], X, Y, w * .62, h * .42, C.paper, { lw: 3.4, win: 1, uv: D.sign, off: .03 }); for (const s of [-1, 1]) for (const t of [.12, .88]) k.ball(x + s * w * .43, b + h * t, z + d / 2 + .01, .036, C.trim, { seg: 6, n: 4 });
      for (let i = 0; i < 6; i++) k.line([[x + w * .47, b + .08 + i * .075 + .1, z + d / 2 + .02], [x + w * .47 - .09 - (i % 3) * .05, b + .08 + i * .075, z + d / 2 + .02]], 4.5);
    }, { to: this.house, M, o: 3 });
    this.coin = this.kit(172, (k) => { k.jit = 0; const r = .29; k.lathe(0, 0, 0, [[.001, -.04], [r, -.04], [r, .04], [.001, .04]], 26, C.paper, { win: 1, flip: true, m: (p) => [p[0], p[2], p[1]] }); k.panel([0, 0, .045], X, Y, .40, .36, C.paper, { win: 1, lw: 0, uv: D.coin }); k.panel([0, 0, -.045], [-1, 0, 0], Y, .40, .36, C.paper, { win: 1, lw: 0, uv: D.coin }); const P = (q, z) => Array.from({ length: 22 }, (_, i) => [Math.cos(i / 22 * 6.283) * q, Math.sin(i / 22 * 6.283) * q, z]); for (const s of [-1, 1]) { k.loop(P(r, .05 * s), 6); k.loop(P(r * .84, .07 * s), 2.4); } }, { dyn: true, to: this.scene, o: 12 });
    this.ring = this.kit(173, (k) => { for (let i = 0; i < 9; i++) { const a = .25 + i / 8 * 2.64; k.line([[Math.cos(a) * .52, Math.sin(a) * .40, 0], [Math.cos(a) * (.70 + (i % 2) * .12), Math.sin(a) * (.56 + (i % 2) * .1), 0]], 6, { chalk: 1 }); } }, { dyn: true, to: this.scene, o: 14 });
    // 城外头：矮房子一排一排矮下去，没有灯；再远是山，山脚压着薄云。都是一片一片的剪影，越远越亮
    const out = (near) => (k) => { k.near = near;
      const R = k.R, roofs = (z, y0, h, w, c, lw) => { const P = [[-1500, y0, z]], T = []; P.push([1500, y0, z]); let x = 1500; while (x > -1500) { const ww = w * (.5 + R()), hh = h * (.35 + R() * .8) * (R() > .93 ? 1.9 : 1); if (R() > .55) P.push([x, y0 + hh, z], [x - ww * .5, y0 + hh * 1.25, z], [x - ww, y0 + hh, z]); else P.push([x, y0 + hh, z], [x - ww, y0 + hh, z]); if (R() > .4) T.push(x - ww * .5, hh); x -= ww + (R() > .85 ? w * .6 : 0); } const q = P.slice(2); for (let i = 0; i < q.length - 1; i++) k.quad([q[i + 1][0], y0 - 4, z], [q[i][0], y0 - 4, z], q[i], q[i + 1], c, { win: 1 }); if (lw) k.line(q, lw); };
      if (k.near) { [[-335, 10, 20, C.dark], [-385, 12, 21, C.far2], [-440, 13, 23, C.dark], [-500, 14, 24, C.far2]].forEach(([z, h, w, c]) => roofs(z, 0, h, w, c, 2.8)); return; }
      [[-560, 15, 26, C.dark], [-640, 17, 28, C.far2], [-730, 18, 32, C.far], [-830, 20, 36, C.door], [-930, 21, 40, C.roof]].forEach(([z, h, w, c], i) => roofs(z, 0, h, w, c, 2.6 - i * .3));
      const hill = (z, h, f, c, s) => { const Q = []; for (let i = 0; i <= 60; i++) { const x = -1900 + i * 63.3, u = Math.abs(Math.sin(x * f + s)) * .6 + Math.abs(Math.sin(x * f * 2.3 + s * 2.1)) * .3 + R() * .07; Q.push([x, h * (.25 + u), z]); } for (let i = 0; i < 60; i++) k.quad([Q[i][0], -10, z], [Q[i + 1][0], -10, z], Q[i + 1], Q[i], c, { win: 1 }); k.line(Q, 2.4); for (let i = 3; i < 58; i += 2) if (Q[i][1] > Q[i + 1][1]) for (let j = 0; j < 3; j++) k.line([[Q[i][0] + j * 14, Q[i][1] - 6 - j * 5, z + 2], [Q[i][0] + 26 + j * 16, Q[i][1] - 26 - j * 8, z + 2]], 2); };
      hill(-1120, 92, .0043, C.mid, .4); hill(-1050, 58, .0061, C.roof, 2.2);
      const cloud = (x, y, z, w, c) => { const n = 9, P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([x - w / 2 + u * w, y, z]); } const T = []; for (let i = 0; i <= 18; i++) { const u = i / 18; T.push([x + w / 2 - u * w, y + w * .045 * Math.sin(u * Math.PI) * (1 + .5 * Math.abs(Math.sin(i * 1.9))), z]); } k.poly([...P, ...T], c, { win: 1, lw: 0 }); k.line(T.slice(2, 16), 2.2); };
      [[-420, 34, 520], [260, 26, 620], [-90, 52, 380], [620, 44, 420], [-760, 24, 460]].forEach(([x, y, w], i) => cloud(x, y, -1000 - i * 22, w, i % 2 ? C.wall2 : C.wall));
    }; this.far = this.kit(175, out(false), { to: this.scene, o: 0 }); this.farW = this.kit(176, out(true), { to: this.scene, o: 0 }); // 横屏的城浅，后头再补四排
    // 天边：一层一层亮起来
    this.sky = this.kit(174, (k) => { [[620, C.sky], [330, C.sky2], [210, C.roof], [128, C.mid], [64, C.wallR], [26, C.paper]].forEach(([h, c], q) => { const P = [[-2400, -20, q * 3], [2400, -20, q * 3]]; for (let i = 0; i <= 30; i++) P.push([2400 - i * 160, h * (1 + k.j(0, .10)), q * 3]); k.poly(P, c, { win: 1, lw: 0 }); }); for (let i = 0; i < 12; i++) { const y = 20 + i * 15; k.line([[-900 + k.R() * 300, y, 20], [k.j(0, 200), y + k.j(0, 3), 20], [500 + k.R() * 400, y, 20]], 1.8); } }, { to: this.scene, o: 0 }); this.sky.position.z = -1250; this.sky.updateMatrixWorld();
  }
  build(name) {
    if (this.cache[name]) return this.cache[name]; const L = LAY[name], P = plan(L), g = new THREE.Group();
    const bg = new THREE.InstancedBufferGeometry(), bx = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0); bg.index = bx.index; for (const a of ['position', 'normal', 'uv']) bg.setAttribute(a, bx.attributes[a]);
    const N = P.B.length, A = new Float32Array(N * 4), Bb = new Float32Array(N * 4); P.B.forEach((b, i) => { A.set([b[0], b[1], b[2], b[3]], i * 4); Bb.set([b[4], b[5], 0, 0], i * 4); }); bg.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); bg.setAttribute('iB', new THREE.InstancedBufferAttribute(Bb, 4)); bg.instanceCount = N;
    const wg = new THREE.BufferGeometry(); const ib = new THREE.InterleavedBuffer(P.W, 4); wg.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0)); wg.setAttribute('iS', new THREE.InterleavedBufferAttribute(ib, 1, 3)); wg.setAttribute('iK', new THREE.BufferAttribute(P.K, 1)); wg.setDrawRange(0, P.n);
    const m = new THREE.Mesh(bg, this.bm), w = new THREE.Points(wg, this.wm); m.frustumCulled = w.frustumCulled = false; m.renderOrder = 1; w.renderOrder = 2; g.add(m, w); this.scene.add(g);
    const ex = Math.hypot(L.X, Math.max(L.z0, -L.z1)), sx = .30 / L.X, sz = -.42 / (L.z0 - L.z1) * 2 * .5; return this.cache[name] = { L, g, n: P.n, kept: P.kept, ext: [ex, sx, sz, .5 + (L.z0 + L.z1) / 2 * -sz] };
  }
  update(cam, p, t, Lname, still) {
    const w = this.build(Lname), { L } = w; if (this.on !== w) { if (this.on) this.on.g.visible = false; w.g.visible = true; this.on = w; } const wide = Lname === 'wide', T8 = Math.floor(t * 8) / 8;
    // 距离按指数缩：看上去是一直匀速往里推，从几百米推到一臂远
    const k0 = seg(p, 0, QT.push[0]), kp = seg(p, ...QT.push), kk = mix(kp, ss(p, ...QT.push), .55), d = kp > 0 ? Math.exp(mix(Math.log(L.d1), Math.log(L.end), kk)) : mix(L.d0, L.d1, k0), e = clamp((d - L.end) / (L.d1 - L.end)), f = Math.pow(Math.min(1, e), .80);
    const near = seg(p, QT.push[1], 1), T = [0, 1, 2].map((i) => mix(BOX[i] + (i === 1 ? (wide ? .30 : .55) : 0), L.far[i], f)), lg = kp > 0 ? kk : 0, pi = mix(mix(L.pitch[0], L.pitch[1], k0), L.pitch[2], ss(lg, .1, 1)), yw = mix(mix(L.yaw[0], L.yaw[1], k0), L.yaw[2], ss(lg, .1, 1));
    this.indoor([[1.9, 2.6, 3.4, 5.2], [BOX[0], 2.2, 3.2, 3.6]], .8); this.E.u.uPaint.value = 200;
    this.cu.uBigW.value = wide ? 4.3 : 2.8; this.farW.visible = d > 30 && wide; this.far.visible = d > 30;
    this.cu.uOn.value = seg(p, ...QT.on); this.cu.uOff.value = seg(p, ...QT.off); this.cu.uFar.value = d + 60; this.cu.uExt.value.set(...w.ext);
    this.hl.uLineA.value = 1 - ss(d, 60, 170); this.hh.uHullShow.value = d < 170 ? 1 : 0;
    // 硬币：从画外掉下来，正好落进口子里；盒子一震，三道线，然后什么都没有
    const u = seg(p, QT.drop, QT.hit), [bx, by, bz] = BOX, top = by + .55; const u2 = still && p > .9 ? .62 : u; this.coin.visible = u2 !== u || p > QT.drop - .001 && p < QT.hit + .004; this.coin.position.set(bx, mix(top + (wide ? 1.35 : 2.1), by + .02, u2 * u2 * .8 + u2 * .2), bz); this.coin.rotation.set(0, still ? .3 : (1 - u) * 6.283, (1 - u2) * .5);
    const a = seg(p, QT.hit - .002, QT.hit + .028); this.ring.visible = a > 0 && a < 1 && !still; this.ring.position.set(bx, top, bz + .5); this.ring.scale.setScalar(.8 + .5 * a);
    aim(cam, [...T, d - near * .5, pi, yw, L.fov, mix(-3, 0, lg)], .4 * Math.min(1, 40 / d + .2), t); const z = Math.exp(-Math.max(0, p - QT.hit) * 160) * (p >= QT.hit ? 1 : 0); cam.position.y += z * .03 * Math.sin(t * 60); cam.near = Math.max(.15, d * .02); cam.far = 3600; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); this.scene.updateMatrixWorld(true);
  }
}
