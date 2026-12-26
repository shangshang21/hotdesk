// 声音。Score 只管“什么时候该响什么”，跟谁来放无关：网页里交给 Player，录视频时交给记录器离线混。
// 规矩：默认静音；打开开关才下载；一次性的只在往前走时响，同一个触发点 1.5 秒内不重复；循环的慢慢进出。
import { clamp, ss } from './rig.js';

import { VT } from './verify.js';
import { SNAP, WIPE } from './street.js';
import { SP, ST2 } from './sieve.js';
import { QT } from './city.js';
import { DT } from './depart.js';
import { PT, HIT } from './press.js';
import { ROW, BALLS, TT } from './table.js';

const LEAD = { fold: .33, gulp: .17, stitch: .11, tear: .6, rush: 2.1, press: .36, lever: .2 };       // 起音不在 0 秒的，提前这么多放
const N = 23, stitchAt = (i) => .36 + .26 * (i + 1) / N;
// [站, 站内进度, 声音, 选第几条, 音量]
const CUES = [
  [0, SNAP, 'fold', null, .8], [0, .595, 'ink', null, 1], [0, .822, 'lamp-on', null, .9],
  [1, .105, 'gulp', 0, .8], [1, .20, 'slip', null, .6], [1, .28, 'slip', null, .8], [1, .36, 'slip', null, .7], [1, WIPE - .035, 'slip', 0, 1.6], [1, WIPE + .01, 'slip', 2, 1.3], [1, .63, 'slip', null, .6], [1, .70, 'slip', null, .7], [1, .985, 'rush', null, 1],
  [2, .035, 'slip', null, 1], [2, .13, 'slip', null, .6],
  [2, ST2.slam, 'sieve', 0, 1.3], ...[.224, .230, .236, .243, .250].map((q) => [2, q, 'slip', null, 1.1]), ...[.275, .287, .300, .315].map((q) => [2, q, 'fall', null, .9]), [2, ST2.hero + .012, 'pass', 0, 1],   // 第一道：网先砸，纸条再撞上来，褪色往下掉，它钻过来
  ...[[.417, .46], [.602, .65]].flatMap(([a, q], i) => [[2, a, 'sieve', i + 1, 1], [2, q + .012, 'pass', i + 1, .9], ...[.02, .04, .06].slice(0, 3 - i).map((d) => [2, q + d, 'fall', null, .65])]), [2, ST2.lamp, 'lamp-on', null, 1], [2, .90, 'slip', null, 1],
  [3, .29, 'tear', null, 1],
  ...Array.from({ length: N }, (_, i) => [3, stitchAt(i), 'stitch', i, .8]),
  [3, VT.hit, 'stamp', null, .5], [3, VT.burn - .012, 'burn', null, 1],
  ...ROW.map(([q, w], i) => [4, q, w ? 'shouter' : 'scholar', null, .35 + .0125 * i]), [4, .155, 'crumple', null, .35], [4, .27, 'crumple', null, .35], [4, .385, 'crumple', null, .35],
  ...BALLS.map(([q]) => [4, q + .012, 'toss', null, .28]), [4, TT.hmm, 'hmm', null, 1], [4, .668, 'slip', null, .6], [4, .76, 'merge', null, 1],
  [8, .67, 'draw', 0, .7], [8, .80, 'draw', 1, .6],
  [7, QT.hit, 'coin', null, 1],                      // 这一站从头到尾只有这一声
  ...DT.b.map((q) => [6, q, 'bundle', null, 1]),
  [5, PT.same + .004, 'slip', null, .7], [5, PT.spit, 'spit', null, 1.1], [5, PT.done, 'slip', null, .6], [5, .93, 'slip', null, .8],
].map((c, id) => ({ id, s: c[0], p: c[1], k: c[2], i: c[3], g: c[4], last: -9, armed: true }));
// 画线：跟着笔画走，先长后短。d 是画到哪了
const PEN = [[.02, 0], [.14, 1], [.23, 0], [.35, 1], [.43, 2], [.50, 1], [.58, 2], [.64, 2], [.71, 1], [.78, 2], [.84, 2], [.90, 2]].map(([d, i]) => ({ d, i, last: -9 }));
export const USED = [...new Set(['press', 'engine', 'horn', 'lever', 'press-loop', 'draw', 'night', 'fire', ...CUES.map((c) => c.k)])];

export class Score {
  constructor(sink) { this.sink = sink; this.prev = null; this.kind = {}; this.idle = 2; }
  hit(k, i, g, t) { if (t - (this.kind[k] ?? -9) < .06) return; this.kind[k] = t; this.sink.shot(k, i, g * Math.pow(10, (Math.random() * 3 - 1.5) / 20), 1 + (Math.random() * .06 - .03), t); }
  now(k, g, t) { this.hit(k, null, g, t); }
  pull(auto, t) { this.pulled = t; setTimeout(() => this.hit('lever', null, .6, t), 0); this.away = t; }
  // 印刷机第一下不跟滚动走，跟 slam 的时刻走：声音里落下的那一声在 0.36 秒，提前放
  first(S, t) {
    this.sink.duck(S.black, t); const d = S.slam; if (d < -LEAD.press - .05) this.arm = true;
    if (this.arm && d >= -LEAD.press && d < .1) { this.arm = false; this.sink.shot('press', 0, 1, 1, t, true); }
  }
  // S: { p:[…各站进度], on:第几站在画, d:画线进度 }
  update(S, t) {
    const a = this.prev; this.prev = { p: [...S.p], d: S.d, t };
    // 循环的：远近慢慢进出
    const n = S.on <= 1 ? (.22 + .78 * ss(S.p[0], .5, .8)) * (1 - .75 * ss(S.p[1], .86, 1)) : S.on === 6 ? .5 : S.on >= 7 ? 0 : .16;
    const q50 = S.p[5], q4 = S.p[4], hush = S.on === 4 && (q4 > TT.hush && q4 < TT.hmm + .01 || q4 > .93);   // 主编开口之前、机器砸下来之前，什么都不留
    this.sink.loop('night', hush || S.on === 5 && q50 < PT.slam ? 0 : n, t, S.on > 1 && S.on < 6 || S.p[1] > .9); this.sink.loop('fire', S.on === 3 ? .30 * ss(S.p[3], .08, .3) + .25 * ss(S.p[3], .6, .78) + .45 * ss(S.p[3], VT.burn - .02, VT.burn + .01) * (1 - ss(S.p[3], .94, 1)) : 0, t);
    const q5 = S.p[5]; this.sink.loop('press-loop', S.on === 5 && S.slam > HIT.ring ? .72 * ss(S.slam, HIT.ring, HIT.ring + .5) * (1 - .55 * ss(q5, PT.same - .02, PT.same)) * (1 + .9 * ss(q5, PT.again - .02, PT.again)) * (1 - ss(q5, .90, .98)) : 0, t);
    const gone = this.away ? clamp((t - this.away - 1) / 4) : 0; this.sink.loop('engine', S.on === 6 ? .8 * ss(S.p[6], DT.engine, DT.engine + .04) * (1 - gone) : 0, t);
    this.first(S, t); if (!a) return; const dt = Math.max(1e-3, t - a.t);
    for (const c of PEN) if (S.on === 0 && a.d < c.d && S.d >= c.d && S.d - a.d < .2 && t - c.last > 1.5) { c.last = t; this.hit('draw', c.i, .8, t); }
    for (const c of CUES) {
      const p0 = a.p[c.s], p1 = S.p[c.s], v = (p1 - p0) / dt; if (p1 < c.p - .02) c.armed = true;
      if (v <= 0 || p1 - p0 > .12) { if (p1 >= c.p) c.armed = false; continue; }             // 往回走、一下跳很远，都不响
      if (c.armed && p1 + Math.min(v, .6) * (LEAD[c.k] || 0) >= c.p) { c.armed = false; if (p1 <= c.p + .05 && t - c.last > 1.5) { c.last = t; this.hit(c.k, c.i, c.g, t); } }
    }
    // 停下来不滚的时候，风暴里还是偶尔有一条擦过去、漏斗咽一口
    if (S.on === 1 && S.p[1] > .22 && S.p[1] < .78) { this.idle -= dt; if (this.idle < 0) { this.idle = 1.6 + Math.random() * 2.2; this.hit(Math.random() < .72 ? 'slip' : 'gulp', null, .45, t); } }
  }
}

// 混音台：网页和录视频共用。平常的声音都走限幅，峰值压在 -8 分贝上下；机器第一下单走一条，不压，它是全场最响的
export function rack(C) {
  const out = C.createGain(), duck = C.createGain(), lim = C.createDynamicsCompressor(), low = C.createGain(), top = C.createGain(); lim.threshold.value = -12; lim.ratio.value = 12; lim.attack.value = .002; lim.release.value = .16; low.gain.value = .76; top.gain.value = 1.08;
  duck.connect(lim).connect(low).connect(out); top.connect(out); out.connect(C.destination); return { out, duck, top };
}
export class Player {
  constructor() { this.buf = {}; this.loops = {}; this.lastI = {}; }
  async start(base = 'sound/') {
    const C = window.AudioContext || window.webkitAudioContext; this.c = new C(); this.c.resume(); { const m = rack(this.c); this.out = m.out; this.duckN = m.duck; this.top = m.top; } this.out.gain.value = 0;
    this.ix = await (await fetch(base + 'index.json')).json();
    await Promise.all(USED.map(async (k) => { this.buf[k] = await Promise.all(this.ix[k].files.map(async (f) => { const b = await (await fetch(base + f)).arrayBuffer(); return new Promise((ok, no) => this.c.decodeAudioData(b, ok, no)); })); }));
    this.ready = true;
  }
  set(on) { if (!this.c) return; this.c.resume(); this.out.gain.setTargetAtTime(on ? 1 : 0, this.c.currentTime, .12); this.on = on; if (!on) setTimeout(() => { if (!this.on) this.c.suspend(); }, 700); }
  duck(q, t) { if (!this.c || q === this.dk) return; this.dk = q; this.duckN?.gain.setTargetAtTime(q ? 0 : 1, this.c.currentTime, q ? .025 : .01); }
  shot(k, i, g, r, t, top) {
    if (!this.ready || !this.on) return; const B = this.buf[k]; if (i == null) { do i = Math.random() * B.length | 0; while (B.length > 1 && i === this.lastI[k]); this.lastI[k] = i; }
    const s = this.c.createBufferSource(), v = this.c.createGain(); s.buffer = B[i % B.length]; s.playbackRate.value = r; v.gain.value = g; s.connect(v).connect(top ? this.top : this.duckN); s.start();
  }
  loop(k, g, t, dull) {
    if (!this.ready || !this.on) return; let L = this.loops[k];
    if (!L) { if (g <= 0) return; const s = this.c.createBufferSource(), v = this.c.createGain(), f = this.c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 18000; s.buffer = this.buf[k][0]; s.loop = true; s.loopStart = this.ix[k].loopStart; s.loopEnd = this.ix[k].loopEnd; v.gain.value = 0; s.connect(f).connect(v).connect(top ? this.top : this.duckN); const len = s.loopEnd - s.loopStart; s.start(0, s.loopStart + (k === 'press-loop' ? t % len : 0)); L = this.loops[k] = { v, f, s, skew: t - this.c.currentTime }; }
    if (k === 'press-loop' && Math.abs(t - this.c.currentTime - L.skew) > .06) { L.s.stop(); L.v.disconnect(); delete this.loops[k]; return; }
    L.v.gain.setTargetAtTime(g, this.c.currentTime, .5); L.f.frequency.setTargetAtTime(dull ? 700 : 18000, this.c.currentTime, .4);
  }
}
