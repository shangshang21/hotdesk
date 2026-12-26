// 每一站的公用底子：屋里的灯、道具的材质、小人、平铺的背景
import * as THREE from 'three';
import { Kit, lineGeometry } from './kit.js';
import { makeFigure } from './figure.js';
import { C } from './palette.js';

export const CREW = {
  boss: { coat: C.dark, trousers: C.woodD, scarf: C.trim },                       // 主编
  runner: { coat: C.mid, trousers: C.dark, glasses: true, apron: C.trim },         // 查资料的
  scholar: { coat: C.stone, trousers: C.dark, glasses: true, scarf: C.dark },      // 写稿的，讲道理
  shouter: { coat: C.wall2, trousers: C.door, apron: C.roof },                     // 写稿的，讲人话
};
export class Stage {
  constructor(E) { this.E = E; this.scene = new THREE.Scene(); this.bg = 0x10262A; this.one = { uDraw: { value: 1 }, uRise: { value: 1 } }; }
  // 进场先把公用参数归位，灯由各站自己摆
  indoor(lamps, night = 1) {
    const G = this.E.u; G.uRise.value = 1; G.uPaint.value = 4; G.uNight.value = night; G.uHatch.value = 1; G.uShadowOn.value = 0; G.uDraw.value = 1; G.uDrawn.value = 1; G.uHullShow.value = 1; G.uHullBack.value = .03; G.uFlood.value = 1; G.uFold.value = 1; G.uMis.value = 1; G.uLineA.value = 1;
    for (let i = 0; i < 4; i++) { const l = lamps[i]; l ? G.uLamp.value[i].set(l[0], l[1], l[2], l[3]) : (G.uLamp.value[i].w = 0); }
  }
  mats() { return this._m ||= { fill: this.E.fill(), hull: this.E.hull(), line: this.E.line({}, this.one) }; }
  // 不动的东西：合成一块；动的：dyn 组，顶点用自己的坐标
  put(k, { dyn = false, to = this.scene, o = 1, order = false, M: MM } = {}) {
    if (dyn && !this._d) { const x = this.E.figMats(0, 0)(); this._d = { fill: x.solid[0], hull: x.solid[1], line: x.line }; }
    const M = MM || (dyn ? this._d  : this.mats()), g = new THREE.Group(), add = (geo, m, r) => { const e = new THREE.Mesh(geo, m); e.frustumCulled = false; e.renderOrder = r; g.add(e); return e; };
    if (k.flat.p.length || k.round.p.length) add(k.merged(), M.fill, o); if (k.round.p.length) add(k.geometry('round'), M.hull, o); if (k.lines.length) add(lineGeometry(k.lines, { order }), M.line, o + 5); to.add(g); return g;
  }
  kit(seed, fn, opt) { const k = new Kit(seed); k.jit = .03; fn(k); return this.put(k, opt); }
  fig(who, x, y, z, r, s = 1, to = this.scene) { const f = makeFigure(this.E.figMats(0, 0), this.E.decal.box, CREW[who]); f.root.position.set(x, y, z); f.root.rotation.y = r; f.root.scale.setScalar(s); to.add(f.root); f.root.traverse(m => { if (m.isMesh) m.renderOrder = m.material === f.lineMat ? 8 : 3; }); return f; }
}
