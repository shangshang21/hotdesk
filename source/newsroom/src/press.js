// 第 5 站：三台印刷机。先黑，再一声巨响；之后全跟着 108 拍走。
// 中间那台印得跟左边一样，机器自己把它吐回去，重印一版。
import * as THREE from 'three';
import { Kit } from './kit.js';
import { Stage } from './stage.js';
import { rng } from './textures.js';
import { production, story, splitText, prodFont } from './production-data.js';
import { C } from './palette.js';
import { TT } from './table.js';
import { seg, ss, mix, clamp, track, aim, backOut } from './rig.js';
import { PRINT_CAM, toothedGear, feedRoller, applyInkReveal, preparePaper, foldPaper, paperFeed } from './press-art.js';

export const PT = { slam: .075, same: .40, stop: .475, spit: .505, again: .66, done: .76 }, BPM = 108;
// 第一下按时间走，不按滚动走：黑满一秒，铁板落下，反白一帧，震三下，板子抬起来，镜头才许往后退。
// at 是砸到纸上的时刻；滚得再快，pe（这一站真正用的进度）也会等它。
export const HIT = { gap: 1.42, hold: .46, lift: .22, ring: 1.55 };
export const slam = {
  at: null, black: null, pe: 0,
  step(on, p4, p5, t) {
    if (on === 5) { this.black ??= t; if (this.at === null) this.at = this.keep ? -99 : Math.max(t + .42, this.black + HIT.gap); } else { this.at = null; this.black = on === 4 && p4 >= TT.dark ? this.black ?? t : null; }
    this.keep = on > 5; const d = this.at === null ? -9 : t - this.at; this.dt = d; return this.pe = on === 5 ? Math.min(p5, d < 0 ? 0 : PT.slam + Math.max(0, d - .8) * .34) : p5;
  },
  set(t, d) { this.at = d === null ? null : t - d; this.dt = d ?? -9; },
};
const LAY = {
  tall: { W: 3.6, H: 13, bed: 5.4, pw: 2.2, ph: 3.1, dy: [2.1, 0, -1.2], dz: [-.9, 0, -.9], plate: [4.2, 6.4], fly: .86, cam: track([[0, 0, 3.0, .9, 3.35, 0, 0, 46, -3], [PT.slam, 0, 3.0, .9, 3.35, 0, 0, 46, -3], [.115, 0, 2.95, .8, 4.3, 0, 2, 46, -4], [.205, 0, 5.5, 0, 16.2, -7, -9, 46, 4], [.36, 0, 5.4, 0, 15.6, -6, 7, 46, -3], [.435, -1.8, 4.2, 0, 15.8, 0, -3, 46, -5], [PT.spit, -.3, 4.4, 0, 13.6, 0, 4, 46, -3], [.61, 0, 5.2, 0, 15.6, -5, 5, 46, 3], [.75, 0, 5.2, 0, 15.2, -5, -5, 46, -2], [.86, 0, 3.7, 0, 12.6, 0, 0, 46, 0], [.93, 0, 3.6, 0, 11.6, 0, 0, 46, 0], [1, 0, 3.72, 1.4, 1.2, 0, 0, 46, 0]]) },
  wide: { W: 5.6, H: 10.6, bed: 5.0, pw: 2.6, ph: 3.4, dy: [.8, 0, -.6], dz: [-.9, 0, -.9], plate: [6.4, 4.6], fly: .90, cam: track([[0, 0, 3.55, .9, 1.95, 0, 0, 46, -3], [PT.slam, 0, 3.55, .9, 1.95, 0, 0, 46, -3], [.115, 0, 3.4, .8, 2.8, 0, 2, 46, -4], [.205, 0, 4.7, 0, 13.2, -8, -13, 46, 4], [.36, 0, 4.6, 0, 12.8, -7, 11, 46, -3], [.435, -2.8, 3.8, 0, 9.6, 0, -4, 46, -4], [PT.spit, -.6, 3.9, 0, 10.4, 0, 6, 46, -3], [.61, 0, 4.6, 0, 12.8, -6, 9, 46, 3], [.75, 0, 4.6, 0, 12.6, -6, -9, 46, -2], [.86, 0, 3.4, 0, 11, 0, 0, 46, 0], [.93, 0, 3.4, 0, 10.4, 0, 0, 46, 0], [1, 0, 3.4, 1.4, 1.2, 0, 0, 46, 0]]) },
};
// 三版各长各的样：一版大标题，一版大图，一版密字
function pages() {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), R = rng(77); g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.fillStyle = g.strokeStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineCap = 'round';
  const ln = (x0, y0, x1, y1, w) => { g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 8; i++) { const t = i / 8; g.lineTo(x0 + (x1 - x0) * t + (R() - .5) * 3, y0 + (y1 - y0) * t + (R() - .5) * 3); } g.stroke(); };
  const cactus = (x, y, s) => { g.lineWidth = s * .055; const st = (P) => { g.beginPath(); P.forEach(([a, b]) => g.lineTo(x + a * s, y - b * s)); g.stroke(); }; st([[-.16, -.2], [-.16, .4], [-.08, .52], [.08, .52], [.16, .4], [.16, -.2]]); st([[-.16, .02], [-.34, .04], [-.36, .26]]); st([[.16, .12], [.32, .14], [.33, .34]]); st([[-.26, -.2], [.26, -.2], [.18, -.5], [-.18, -.5], [-.26, -.2]]); };
  const cell = (cx, fn) => { g.save(); g.translate(cx * 341, 0); fn(341, 470); g.restore(); };
  if(production){
    const names=['penguin','toutiao','baijiahao'],platforms=['企鹅号','今日头条','百家号'];
    names.forEach((n,i)=>cell(i,w=>{
      const actual=story.drafts.find(d=>d.platform===n)||((story.article?.platform===n)?story.article:null);
      const title=actual?.title||'排版中';g.font='26px '+prodFont();g.fillText(platforms[i],w/2,34,w-36);ln(22,57,w-22,57,4);
      splitText(title,8,4).forEach((line,j)=>{g.font='52px '+prodFont();g.fillText(line,w/2,102+j*60,w-36)});
      for(let j=0;j<6;j++)ln(26,338+j*19,j===5?176:w-26,338+j*19,4)
    }));
    g.fillRect(8,520,420,210);g.globalCompositeOperation='destination-out';g.lineWidth=9;g.strokeRect(28,540,380,170);g.font='100px '+prodFont();g.fillText('校样',218,632,338);g.globalCompositeOperation='source-over';
    g.save();g.translate(740,0);g.scale(-1,1);g.font='105px '+prodFont();g.fillText('报馆',0,645,440);g.fillText('排印',0,780,440);g.restore()
  }else {
  cell(0, (w) => { g.font = '92px Bao'; g.fillText('只开了', w / 2, 84, w - 40); g.fillText('一朵', w / 2, 180); ln(24, 244, w - 24, 244, 7); for (let i = 0; i < 7; i++) ln(26, 280 + i * 26, i % 4 === 3 ? 190 : w - 26, 280 + i * 26, 7); });
  cell(1, (w) => { g.lineWidth = 8; g.strokeRect(24, 24, w - 48, 262); cactus(w / 2, 186, 230); g.font = '58px Bao'; g.fillText('浇水的人', w / 2, 334, w - 50); for (let i = 0; i < 3; i++) ln(26, 384 + i * 26, i === 2 ? 170 : w - 26, 384 + i * 26, 7); });
  cell(2, (w) => { g.font = '50px Bao'; g.fillText('为什么是夜里', w / 2, 50, w - 44); ln(24, 88, w - 24, 88, 6); for (let q = 0; q < 2; q++) for (let i = 0; i < 13; i++) { if (q && i > 2 && i < 8) continue; ln(26 + q * 152, 118 + i * 26, 26 + q * 152 + (i % 5 === 4 ? 80 : 134), 118 + i * 26, 7); } g.lineWidth = 6; g.strokeRect(184, 186, 128, 122); cactus(248, 252, 104); });
  g.fillRect(8, 520, 420, 210); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 9; g.strokeRect(28, 540, 380, 170); g.font = '150px Bao'; g.fillText('一样', 218, 632, 340); for (let i = 0; i < 90; i++) { g.beginPath(); g.arc(8 + R() * 420, 520 + R() * 210, 1 + R() * 3.4, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over';
  g.save(); g.translate(740, 0); g.scale(-1, 1); g.font = '150px Bao'; g.fillText('只开了', 0, 610, 470); g.fillText('一朵', 0, 780); g.restore(); // 铅版上的字是反的
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
  const box = (x0, y0, x1, y1) => [x0 / S, 1 - y1 / S, x1 / S, 1 - y0 / S];
  return { t, same: box(6, 518, 430, 732), type: box(490, 520, 990, 870), uv: [0, 1, 2].map((i) => [(i * 341 + 3) / S, 1 - 467 / S, (i * 341 + 338) / S, 1 - 3 / S]) };
}

export class Press extends Stage {
  constructor(E) { super(E); this.pg = pages(); this.cache = {}; const x = E.figMats(0, 0)(), y = { ...x.u, uDecal: { value: this.pg.t } }, d = { defines: { DYN: 1 } }; const dc = { defines: { DYN: 1, CLIP: 1 } }; this.PC = [0, 1, 2].map(() => { const clip = { value: 99 }, yc = { ...y, uClipY: clip }, ink = { value: 0 }, fill=E.fill({ ...dc, side: THREE.DoubleSide }, yc); if(production)applyInkReveal(fill,ink); return { clip, ink, fill, hull: x.solid[1], line: E.line(dc, yc) }; }); this.PM = { fill: E.fill({ ...d, side: THREE.DoubleSide }, y), hull: x.solid[1], line: x.line }; }
  build(name) {
    if (this.cache[name]) return this.cache[name]; const Ly = LAY[name], { W, H, bed, pw, ph } = Ly, G = new THREE.Group(), w = { L: Ly, G, m: [] }, wide = name === 'wide', X = [1, 0, 0], Y = [0, 1, 0], D = this.E.decal.box, D2 = 2.6;
    const { dy, dz } = Ly, q0 = Math.sqrt(W / 2.6);
    // 粗排线：沿暗边一侧，手画的斜道，越往下越短
    const rough = (k, x0, x1, y0, y1, z, n, lw = 5) => { for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * (i + .5) / n, a = (x1 - x0) * (.55 + .45 * Math.abs(Math.sin(i * 1.7 + x0))); k.line([[x1, y + a * .5, z], [x1 - a * .5, y + a * .22, z], [x1 - a, y, z]], lw * (.8 + .4 * k.R())); } };
    this.kit(81, (k) => {
      k.quad([-40, 0, 7], [40, 0, 7], [40, 0, -7], [-40, 0, -7], C.stone); k.quad([-40, -.5, 7], [40, -.5, 7], [40, 0, 7], [-40, 0, 7], C.dark); k.line([[-40, 0, 7], [-9, .03, 7], [9, -.02, 7], [40, 0, 7]], 3.6);
      k.quad([-44, -1, -6], [44, -1, -6], [44, 30, -6], [-44, 30, -6], C.dark, { win: 1 }); for (let i = 0; i < 8; i++) k.tube([[-40, 2 + i * 2.7, -5.4], [40, 2.3 + i * 2.7, -5.4]], .2 + (i % 3) * .12, i % 2 ? C.far2 : C.sky);
    }, { to: G });
    // 招牌从左到右：企鹅、头条、百家。中间那台是主角，被退稿又重写的是头条
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(), u = { g, x: (i - 1) * W }, cw = W * .15, fz = -.6 + D2 / 2; g.position.set(u.x, dy[i], dz[i]); G.add(g);
      this.kit(82 + i, (k) => {
        k.jit = .02; const y0 = -Math.max(0, dy[i]) - .01;
        // 里头是黑的，外头是亮的
        k.box(0, y0, -.9, W * .86, H * .84 - y0, D2 * .6, C.dark, { lw: 2.4, cols: { f: C.dark } });
        for (const s of [-1, 1]) { const X0 = s * (W / 2 - cw / 2 - .05); k.box(X0, y0, -.6, cw, H * .9 - y0, D2, C.paper, { lw: 5, cols: { r: C.mid, l: C.mid } }); for (const y of s < 0 ? [.06, .34, .60] : [.18, .46, .70]) rough(k, X0 - cw * .42, X0 + cw * .47, H * y, H * (y + .14), fz + .02, 5, 8); for (let q = 0; q < 6; q++) k.ball(X0 - cw * .2, 1 + q * H * .145, fz + .04, .085 * q0, C.mid, { seg: 7, n: 4 }); }
        k.box(0, bed - .62, -.45, W * .84, .74, D2 * 1.16, C.wall2, { lw: 5, cols: { r: C.mid, l: C.mid } }); rough(k, W * .24, W * .41, bed - .58, bed + .02, -.45 + D2 * .58 + .02, 4, 5); k.panel([0, bed - .78, fz - .1], X, Y, W * .68, .36, C.ink, { lw: 3, win: 1 });
        k.panel([-W * .06, bed - .25, -.45 + D2 * .58], X, Y, wide ? 1.9 : 1.45, wide ? .82 : .66, C.ink, { lw: 3, off: .03 }); k.panel([-W * .06, bed - .25, -.40 + D2 * .58], X, Y, wide ? 1.7 : 1.3, wide ? .70 : .56, C.paper, { lw: 2, win: 1, uv: D['pf' + [1, 0, 2][i]], off: .04 });
        k.box(0, H * .79, -.6, W * .98, H * .15, D2 * 1.1, C.paper, { lw: 5, cols: { r: C.mid, l: C.mid } }); const bz = -.6 + D2 * .55 + .02; rough(k, W * .22, W * .47, H * .80, H * .92, bz, 7, 6); for (let q = 0; q < 6; q++) k.ball(-W * .43 + q * W * .1, H * .805, bz, .07 * q0, C.mid, { seg: 6, n: 4 });
        k.box(0, H * .94, -.6, W * .6, H * .09, D2 * .8, C.wall2, { lw: 5 }); rough(k, W * .12, W * .29, H * .95, H * 1.02, -.6 + D2 * .4 + .02, 5, 5);
        // 表盘和一根粗管子
        const dx = -W * .22, dyy = H * .865; k.lathe(dx, dyy, bz, [[.02, 0], [.44 * q0, 0], [.44 * q0, .14], [.02, .14]], 16, C.tin, { win: 1, flip: true, m: (p) => [p[0], p[2], p[1]], rings: [[1, 4], [2, 3]] }); for (let q = 0; q < 7; q++) { const a = -.6 + q * .73; k.line([[dx + Math.cos(a) * .33 * q0, dyy + Math.sin(a) * .33 * q0, bz + .17], [dx + Math.cos(a) * .40 * q0, dyy + Math.sin(a) * .40 * q0, bz + .17]], 3); }
        k.tube([[W * .36, H * .80, .85], [W * .36, H * .70, 1.05], [W * .30, H * .64, 1.05], [W * .30, bed + .1, .95]], .13 * q0, C.wallR);
        if(production){
          // Flush cast-metal roller supports and a restrained letterpress ink tray.
          // These stay close to the bed; the hand-drawn machine towers retain their silhouette.
          const hw=pw*.53, y=bed-1.03;
          k.box(0, y-.18, .77, pw*1.25, .23*q0, .56*q0, C.roofD, {lw:3,cols:{r:C.mid,l:C.mid}});
          for(const s of [-1,1]){
            k.box(s*hw,y-.18,.96,.25*q0,.49*q0,.64*q0,C.tin,{lw:2.5,cols:{r:C.mid,l:C.mid}});
            for(const j of [-1,1])k.ball(s*hw,y+j*.13*q0,1.31,.057*q0,C.mid,{seg:7,n:3});
            k.tube([[s*(pw*.52),y-.22,.99],[s*(pw*.55),y-.57,1.1],[s*(pw*.55),y-1.37,1.35]],.055*q0,C.wallR,{seg:7});
          }
          k.box(0,bed+.25,-.14,W*.51,.14*q0,.62*q0,C.roofD,{lw:2.3});
          k.line([[-W*.22,bed+.40,.17],[0,bed+.42,.18],[W*.22,bed+.40,.17]],2.1);
          for(let j=0;j<5;j++)k.line([[-W*.2+j*W*.09,bed+.40,.19],[-W*.175+j*W*.09,bed+.48,.12]],1.7);
        }
      }, { to: g, dyn: true, o: 1 });
      u.head = this.kit(86 + i, (k) => { k.jit = .02; const hw = W * .66, z = D2 * .5; k.box(0, 0, 0, hw, 1.7, D2 * .98, C.wall2, { lw: 5.5, cols: { r: C.mid, l: C.mid } }); k.box(0, -.22, 0, hw + .16, .28, D2 * 1.04, C.ink, { lw: 3 }); rough(k, hw * .06, hw * .48, .1, 1.5, z, 8, 7); k.box(0, 1.7, 0, W * .46, .5, D2 * .6, C.mid, { lw: 4 }); for (const s of [-1, 1]) k.tube([[s * W * .17, 2.1, 0], [s * W * .17, H * .5, 0]], .2 * q0, C.tin, { seg: 9 }); }, { dyn: true, to: g, o: 2 });
      u.head.position.set(0, bed, -.45);
      u.needle = this.kit(90 + i, (k) => { k.line([[0, 0, 0], [.02, .3 * q0, 0]], 6); }, { dyn: true, to: g, o: 6 }); u.needle.position.set(-W * .22, H * .865, -.6 + D2 * .55 + .22);
      if(production){
        const hero=i===1,s=i===2?1:-1, r=W*(hero?.205:.188), sr=r*10/16, cx=s*W*.105, cy=H*.665;
        u.wheel=toothedGear(this,g,930+i,r,16,q0,true,hero);u.wheel.position.set(cx,cy,1.05);
        u.pinion=toothedGear(this,g,940+i,sr,10,q0,false,hero);
        const distance=r+sr;
        u.pinion.position.set(cx+s*distance*.72,cy-distance*Math.sqrt(1-.72*.72),1.055);
        u.gearR=r;u.gearSign=s;
        // Slender eccentric connecting rod, animated below from gear pin to
        // reciprocating pressure head. It sits on the far side of the paper feed.
        u.rod=this.kit(945+i,k=>{
          k.tube([[0,-.5,0],[.018,0,0],[0,.5,0]],(hero?.058:.043)*q0,hero?C.wallR:C.mid,{seg:8});
          for(const y of [-.5,.5])k.ball(0,y,0,(hero?.105:.075)*q0,hero?C.tin:C.wallR,{seg:8,n:4});
        },{to:g,dyn:true,o:5});
        u.rollers=[feedRoller(this,g,960+i*2,pw*1.08,.16*q0,q0,true),feedRoller(this,g,961+i*2,pw*1.09,.118*q0,q0,false)];
        u.rollers[0].position.set(0,bed-.96,.94);u.rollers[1].position.set(0,bed-1.24,.84);
      }else{
        u.wheel = this.kit(93 + i, (k) => { const R0 = W * .24; k.lathe(0, 0, 0, [[R0 * .80, -.16], [R0, -.16], [R0, .16], [R0 * .80, .16], [R0 * .80, -.16]], 24, C.paper, { flip: true, m: (p) => [p[0], p[2], p[1]] }); k.lathe(0, 0, 0, [[.02, .24], [R0 * .24, .24], [R0 * .24, -.2]], 10, C.mid, { m: (p) => [p[0], p[2], p[1]], flip: true }); for (let q = 0; q < 5; q++) { const a = q / 5 * 6.283; k.tube([[Math.cos(a) * R0 * .15, Math.sin(a) * R0 * .15, 0], [Math.cos(a) * R0 * .86, Math.sin(a) * R0 * .86, 0]], .11 * q0, C.tin); } }, { dyn: true, to: g, o: 3 });
        u.wheel.position.set((i === 1 ? -1 : 1) * W * .10, H * .665, 1.05);
      }
      u.page = [0, 1, 2].map((q) => { const P = this.page(q, pw, ph, false, this.PC[i]); g.add(P); return P; }); this.PC[i].clip.value = dy[i] + bed - .96;
      w.m.push(u);
    }
    // 砸下来的那块铁板：铅字是反的，螺丝有拳头大
    w.plate = this.kit(98, (k) => { const [a, b] = Ly.plate; k.jit = .01; k.box(0, 0, 0, a, b, .5, C.mid, { lw: 6 }); k.box(0, -.16, .02, a + .1, .2, .62, C.paper, { lw: 6 }); const z = .27, yy = wide ? 1.05 : 2.25, vw = wide ? 1.12 : 1.02, u = wide ? .64 : .40, v = wide ? .36 : .86; k.panel([wide ? -.03 : 0, yy + (wide ? 0 : .08), z], X, Y, vw, vw * (wide ? .7 : .98), C.mid, { lw: 0, uv: this.pg.type });
      for (const s of [-1, 1]) for (const n of [-1, 1]) { k.lathe(s * u, yy + n * v, z, [[.001, .06], [.062, .06], [.062, 0]], 6, C.paper, { flip: true, m: (p) => [p[0], p[2], p[1]], rings: [[1, 5]] }); k.line([[s * u - .035, yy + n * v - .015, z + .075], [s * u + .035, yy + n * v + .02, z + .075]], 6); }
      // 铁板的暗角，粗排线
      for (let i = 0; i < 16; i++) { const l = .10 + .30 * k.R(), y = yy - v * 1.35 + i * (wide ? .032 : .052), x = wide ? .86 : .56; k.line([[x, y + l * .5, z + .01], [x - l * .5, y + l * .22, z + .01], [x - l, y, z + .01]], 9); }
      for (let i = 0; i < 9; i++) { const l = .08 + .2 * k.R(), y = yy + v * .62 + i * (wide ? .032 : .055), x = wide ? -.86 : -.56; k.line([[x, y - l * .5, z + .01], [x + l * .5, y - l * .22, z + .01], [x + l, y, z + .01]], 9); } }, { dyn: true, to: this.scene, o: 20, M: this.PM });
    // 出纸口的遮罩：纸从缝里往下走，缝上头那截藏在台面后面
    w.fly = this.page(0, pw, ph, true); G.add(w.fly);
    w.eq = this.kit(95, (k) => { k.lathe(0, 0, 0, [[.001, 0], [.62, 0], [.62, .1], [.001, .1]], 18, C.paper, { win: 1, flip: true, m: (p) => [p[0], p[2], p[1]], rings: [[1, 4], [2, 2.4]] }); k.line([[-.28, .14, .16], [.28, .16, .16]], 9); k.line([[-.27, -.13, .16], [.29, -.11, .16]], 9); }, { dyn: true, to: G, o: 16 });
    w.fA = this.fig('runner', -W * .52, 0, 3.4, .3, wide ? 1.1 : .92, G); w.fB = this.fig('shouter', W * .54, 0, 3.6, -.4, wide ? 1.1 : .92, G);
    w.pile = [0, 1, 2].map((i) => { const g = this.kit(100 + i, (k) => { k.jit = .03; for (let q = 0; q < 6; q++) k.box(k.j(0, .04), q * .1, k.j(0, .04), pw * .8, .1, .9, production?C.paper:C.trim, { lw: 1.8, uvT: production?undefined:D.news }); }, { dyn: true, to: G, o: 4 }); g.position.set((i - 1) * W + (wide ? 2.4 : 1.5), 0, 2.1); return g; });
    this.scene.add(G); return this.cache[name] = w;
  }
  page(q, pw, ph, bend, M) {
    const g = new THREE.Group(), k = new Kit(120 + q), uv = this.pg.uv[q], N = production&&!bend ? 19 : bend ? 7 : 5; k.jit = 0;
    const at = (i) => { const v = i / N; return [ph * (.5 - v), bend ? Math.sin(v * 5.2) * .17 : -Math.pow(1 - v, 3) * .22 + v * v * .16]; };
    for (let i = 0; i < N; i++) { const [y0, z0] = at(i), [y1, z1] = at(i + 1), v0 = uv[3] + (uv[1] - uv[3]) * i / N, v1 = uv[3] + (uv[1] - uv[3]) * (i + 1) / N; k.quad([-pw / 2, y1, z1], [pw / 2, y1, z1], [pw / 2, y0, z0], [-pw / 2, y0, z0], C.paper, { win: 1, uv: [uv[0], v1, uv[2], v0] }); }
    // 每一版只剩一小块黄：那朵花
    if(!production){const [fx, fy, r] = [[.24, .115, .075], [.035, .345, .055], [.225, .03, .036]][q], fz = at(N * (.5 - fy))[1] + .03; const P = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, rr = r * (i % 2 ? .62 : 1.1) * pw; P.push([fx * pw + Math.cos(a) * rr, fy * ph + Math.sin(a) * rr, fz + .02]); } for (let i = 0; i < 10; i++) k.tri([fx * pw, fy * ph, fz + .02], P[i], P[(i + 1) % 10], C.HOT, { win: 1, n: [0, 0, 1] }); k.loop(P, 1.8);}
    const S = [], T = []; for (let i = 0; i <= N; i++) { const [y, z] = at(i); S.push([-pw / 2, y, z + .01]); T.push([pw / 2, y, z + .01]); } k.line(S, 2.8); k.line(T, 2.8); k.line([S[0], T[0]], 2.8); k.line([S[N], T[N]], 2.8);
    if (bend) { const c = Math.cos(.21), n = Math.sin(.21), sw = pw * .78; k.panel([-.04 * pw, -.17 * ph, .30], [c, n, 0], [-n, c, 0], sw, sw * .5, C.paper, { win: 1, lw: 0.01, uv: this.pg.same }); }
    this.put(k, { to: g, o: bend ? 14 : 6, M: bend ? this.PM : M }); return production&&!bend?preparePaper(g):g;
  }
  update(cam, p, t, L, still) {
    if(production&&this.storyVersion!==story.version){const next=pages();this.pg.t.image=next.t.image;this.pg.t.needsUpdate=true;next.t.dispose();this.storyVersion=story.version;}

    const w = this.build(L), Ly = w.L, { W, H, bed, pw, ph, dy } = Ly, wide = L === 'wide'; if (this.on !== w) { if (this.on) this.on.G.visible = false; w.G.visible = true; this.on = w; }
    const d = still ? 9 : slam.dt, tick = Math.floor(t * 8), T8 = tick / 8; this.bg = 0x10262A; for (const q in this.cache) this.cache[q].plate.visible = this.cache[q] === w && d > -.17 && d < HIT.hold + HIT.lift; w.G.visible = d >= 0;
    // 整屏反白：保证至少画到一帧，快机器上也不超过 0.045 秒
    if (d < 0) this.flashed = false; const fl = d >= 0 && d < .5 && (!this.flashed || d < .045); if (d >= 0) this.flashed = true; this.E.u.uFlash.value = fl ? 1 : 0;
    { const lift = ss(d, HIT.hold, HIT.hold + HIT.lift), fall = Math.pow(clamp(-d / .17), .62), [, b] = Ly.plate; w.plate.position.set(0, (wide ? 2.5 : .75) + fall * b * (wide ? .55 : .75) + lift * b * 1.05, 1.5); w.plate.rotation.z = -.02 + .03 * fall; }
    this.indoor(production?[[0,bed+1,7,25],[-W*.72,bed+.35,5,14],[W*.8,bed+.35,5,14]]:[[0, bed, 7, 40]], production?.24:.14);
    const beat = t * BPM / 60, run = ss(p, .15, .19), up = 2.0 + (wide ? 0 : .5);
    let shake = 0; if (d >= 0 && d < .7) for (let i = 0; i < 3; i++) { const e = d - i * .135; if (e >= 0) shake = Math.max(shake, [1, .62, .34][i] * Math.exp(-e * 17)); } const big = shake;
    w.m.forEach((u, i) => {
      let f = ((beat - i) % 4 + 4) % 4; // 离自己上一次砸下来几拍
      const midOff = !production && i === 1 ? ss(p, PT.stop - .01, PT.stop) * (1 - ss(p, PT.again - .02, PT.again)) : 0, y0 = f < 3.72 ? smoothUp(f) : 1 - Math.pow((f - 3.72) / .28, 2.4);
      let y = mix(y0 * run, 1, midOff);
      u.head.position.y = bed + .14 + y * up; if (f < .18 && !midOff && run > .5) shake = Math.max(shake, (production?.045:.16) * (1 - f / .18));
      const jit = !production && i === 1 ? ss(p, PT.stop, PT.stop + .01) * (1 - ss(p, PT.spit + .03, PT.spit + .05)) : 0; u.needle.rotation.z = -1.1 + 1.9 * Math.exp(-f * 1.6) * run - (midOff ? 1.0 + .1 * Math.sin(t * 50) : 0); u.head.position.x = jit * Math.sin(t * 60) * .05; u.wheel.rotation.z = (i === 1 ? -1 : 1) * (midOff ? .3 * Math.sin(t * 40) : beat * .52) * (i === 1 ? 1 : 1);
      if(production){
        // External 16:10 gears mesh with opposed angular velocity and phase.
        // The eccentric pin drives a vertical slider through a fixed-length rod:
        // its actual geometric solution controls the moving press head.
        const a=u.gearSign*(beat-i)*Math.PI/2-Math.PI/2, centre=Math.atan2(u.pinion.position.y-u.wheel.position.y,u.pinion.position.x-u.wheel.position.x), b=-a*16/10+2.6*centre+Math.PI+Math.PI/10;
        u.wheel.rotation.z=a;u.pinion.rotation.z=b;
        const wheel=u.wheel.position,r=u.gearR*.49,pinX=wheel.x+Math.cos(a)*r,pinY=wheel.y+Math.sin(a)*r;
        const headX=u.gearSign*W*.12,lower=bed+.14+.56,rodLength=Math.hypot(headX-wheel.x,wheel.y-r-lower),dx=headX-pinX;
        const slider=pinY-Math.sqrt(Math.max(.001,rodLength*rodLength-dx*dx));
        u.head.position.y=Math.max(bed+.12,slider-.56);
        const headY=u.head.position.y+.56,dy=headY-pinY;
        u.rod.position.set((pinX+headX)*.5,(pinY+headY)*.5,1.17);
        u.rod.rotation.set(0,0,Math.atan2(-dx,dy));u.rod.scale.set(1,Math.max(.1,Math.hypot(dx,dy)),1);
        u.needle.rotation.z=-1.14+1.38*(1-clamp((u.head.position.y-bed-.14)/(2*r)))*run;
      }
      // 纸往外走
      const step = (a, b) => { const n = 5, q = clamp((p - a) / (b - a)) * n, z = Math.floor(q); return (z + ss(q - z, .0, .45)) / n; };
      const yT = bed - 1.02 - ph / 2, show = (q, k, back) => { u.page.forEach((P, j) => { if (j !== q) return; P.visible = k > .01; P.position.set(0, yT + (1 - k) * ph + .0, mix(.40, .86, k)); P.rotation.set(-.05 - .03 * Math.sin(T8 * 5 + i), 0, .02 * Math.sin(T8 * 4 + i * 2)); }); };
      u.page.forEach(P => P.visible = false); if(production){
        const k=paperFeed(p,i),P=u.page[i];
        P.visible=k>.002;
        // Lead edge meets the metal nip, then the body hangs forward. The
        // paper's translation and the drive rollers are coupled by travel length.
        P.position.set(0,yT+(1-k)*ph,mix(.63,.93,k));
        P.rotation.set(-.055-.045*ss(k,.12,.7),0,.016*Math.sin(Math.PI*k)*(i===1?-1:1));
        u.rollers[0].rotation.x=k*ph/(.16*Math.sqrt(W/2.6));u.rollers[1].rotation.x=-k*ph/(.118*Math.sqrt(W/2.6));
        this.PC[i].ink.value=clamp(k*1.12+.025);
        if(P.visible)foldPaper(P,pw,ph,k,t,i);
      }else if (i !== 1) show(i === 0 ? 0 : 2, step(.19, .37)); else if (p < PT.spit + .012) show(0, 1 * (1 - ss(p, PT.stop + .006, PT.spit))); else show(1, step(PT.again + .005, PT.done));
    });
    // 等号：弹出来，停一停
    const eq = backOut(seg(p, PT.same, PT.same + .022), 2.6) * (1 - ss(p, PT.stop + .01, PT.stop + .025)); w.eq.visible = !production && eq > .01; w.eq.position.set(-W / 2, bed - 2.4 + dy[0] / 2, 1.5); w.eq.scale.setScalar(eq * (wide ? 1.35 : 1.15)); w.eq.rotation.z = .05 * Math.sin(T8 * 6);
    const bb = Math.abs(Math.sin(beat * Math.PI / 2)), sc = p > PT.stop && p < PT.again; w.fA.pose({ L: [-.5, 1.0 + .5 * bb, .2], R: [.5, 1.0 + .5 * bb, .2], hop: .10 * bb, nod: -.35, turn: sc ? .5 : -.1, tilt: .05 * Math.sin(T8 * 6) }); w.fB.pose(sc ? { L: [-.36, 1.36, .1], R: [.36, 1.36, .1], elbow: .3, nod: -.1, sq: .12, turn: -.4 } : { L: [-.5, .7, .3], R: [.55, 1.5 + .1 * bb, .2], hop: .08 * bb, nod: -.3, turn: -.3 });
    if(production){const ready=paperFeed(p,1),n=.06*Math.sin(beat*.9);w.fA.pose({L:[-.40,1.12+n,.22],R:[.38,.82+.34*ready,.22],hop:0,nod:-.2-.17*ready,turn:.18,tilt:-.025});w.fB.pose({L:[-.44,.88+.28*ready,.25],R:[.38,1.06+n,.24],hop:0,nod:-.14-.17*ready,turn:-.22,tilt:.025});}
    w.fA.root.rotation.y = 2.7; w.fB.root.rotation.y = -2.5;
    const c = production?PRINT_CAM[L](p):Ly.cam(p); aim(cam, c, production?.22:.7, t); if (shake > .01) { const k = shake * c[3] * (big > .3 ? .085 : .02); cam.position.x += Math.sin(t * 91) * k * .5; cam.position.y += (big > .02 ? Math.cos(d * 46.5) : Math.cos(t * 83)) * k; cam.updateMatrixWorld(); }
    // 退稿：从纸口喷出来，直冲镜头，贴着脸停一停让人看清那枚“一样”，再翻着跟头出画
    const fk = seg(p, PT.spit, PT.spit + .125); w.fly.visible = !production && fk > 0 && fk < 1; if (w.fly.visible) {
      const a = 1 - Math.pow(1 - seg(fk, 0, .26), 2.2), o = Math.pow(seg(fk, .74, 1), 2), T = Math.tan(c[6] * Math.PI / 360), ds = wide ? ph / Ly.fly / 2 / T : pw / Ly.fly / 2 / T / cam.aspect;
      V.set((wide ? .06 : 0) * ds + o * ds * 1.5, (wide ? 0 : .02) * ds + o * ds * .7, -ds * (1.10 - .12 * seg(fk, .2, .8) - .35 * o)).applyMatrix4(cam.matrixWorld); w.fly.position.set(0, bed - 1.4, 1.2).lerp(V, a); w.fly.position.y += Math.sin(a * Math.PI) * .9; w.fly.quaternion.copy(cam.quaternion); w.fly.rotateZ(-.06 + (1 - a) * 5.2 + .03 * Math.sin(T8 * 9) - o * 1.4); w.fly.rotateX((1 - a) * 1.2 - o * 1.1); w.fly.rotateY(.10 * Math.sin(T8 * 5) + o * 1.2); w.fly.scale.setScalar(1);
    }
    cam.near = .2; cam.far = 80; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); this.scene.updateMatrixWorld(true);
  }
}
const V = new THREE.Vector3(), smoothUp = (f) => f < .12 ? 0 : 1 - Math.pow(1 - clamp((f - .12) / 1.6), 2);
