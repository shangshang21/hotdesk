// 公用引擎：渲染器、公用参数、材质工厂、一张影子图。
import * as THREE from 'three';
import * as S from './shaders.js';
import { C } from './palette.js';
import { noiseTexture, decalAtlas } from './textures.js';

THREE.ColorManagement.enabled = false;
const V3 = (c) => new THREE.Vector3(...c);

export class Engine {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false });
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false;
    this.decal = decalAtlas();
    const N = 1024;
    this.shadowRT = new THREE.WebGLRenderTarget(N, N, { depthTexture: new THREE.DepthTexture(N, N, THREE.UnsignedIntType), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.shadowCam = new THREE.OrthographicCamera(-15, 15, 15, -9, 1, 60);
    this.moon = new THREE.Vector3(-.52, .62, .60).normalize();
    this.u = {
      uRise: { value: 1 }, uFrame: { value: 0 }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uPx: { value: 1 },
      uNoise: { value: noiseTexture() }, uDecal: { value: this.decal.tex }, uShadow: { value: this.shadowRT.depthTexture }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 1 },
      uInk: { value: V3(C.ink) }, uPaper: { value: V3(C.paper) }, uChalk: { value: new THREE.Vector3(.55, .68, .64) },
      uPaint: { value: 1 }, uNight: { value: 1 }, uHatch: { value: 1 }, uFlash: { value: 0 }, uMoon: { value: this.moon },
      uLamp: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) },
      uDraw: { value: 1 }, uDrawn: { value: 1 }, uBoil: { value: 1 }, uMis: { value: 1 }, uWide: { value: 1 }, uBias: { value: .07 }, uLineA: { value: 1 }, uHullPx: { value: 2.5 }, uHullShow: { value: 1 }, uHullBack: { value: .03 },
      uSky: { value: V3(C.sky) }, uSky2: { value: V3(C.sky2) }, uSnow: { value: V3(C.snow) }, uFold: { value: 1 }, uCrease: { value: 7 }, uFlood: { value: 1 }, uSwirl: { value: 1 }, uEdge: { value: new THREE.Vector4(-68, 68, 6.0, 98) },
    };
  }
  mat(vs, fs, o = {}, extra = {}) { return new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...this.u, ...extra }, ...o }); }
  fill(o, x) { return this.mat(S.fillVS, S.fillFS, { polygonOffset: true, polygonOffsetFactor: 1.2, polygonOffsetUnits: 2, ...o }, x); }
  hull(o, x) { return this.mat(S.hullVS, S.hullFS, { side: THREE.BackSide, ...o }, x); }
  line(o, x) { return this.mat(S.lineVS, S.lineFS, { transparent: true, depthWrite: false, side: THREE.DoubleSide, ...o }, x); }
  page() { return this.mat(S.pageVS, S.pageFS, { side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 6 }); }
  // 小人一套材质：共用公用参数，自带起身先后和折线位置
  figMats(delay, zb) {
    const x = { uObj: { value: new THREE.Vector2(delay, zb) } }, d = { defines: { DYN: 1 } };
    return () => ({ solid: [this.fill(d, x), this.hull(d, x)], line: this.line(d, x), u: x });
  }
  size(w, h, dpr) {
    this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); const W = Math.round(w * dpr), H = Math.round(h * dpr);
    this.u.uRes.value.set(W, H); this.u.uPx.value = Math.max(.75, Math.min(W / 620, H / 860) * (w < h ? 1.18 : 1.0)); this.w = w; this.h = h; this.dpr = dpr;
  }
  shadow(scene, target, ext = 15) {
    const c = this.shadowCam; c.left = -ext; c.right = ext; c.top = ext; c.bottom = -ext * .7; c.updateProjectionMatrix();
    c.position.copy(target).addScaledVector(this.moon, 32); c.lookAt(target); c.updateMatrixWorld();
    this.u.uShadowM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    const r = this.r, save = this.u.uShadowOn.value, tex = this.u.uShadow.value; this.u.uShadowOn.value = 0; this.u.uShadow.value = null;
    c.layers.set(1); r.setRenderTarget(this.shadowRT); r.clear(true, true, false); r.render(scene, c); r.setRenderTarget(null);
    this.u.uShadowOn.value = save; this.u.uShadow.value = tex;
  }
}
