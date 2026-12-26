// 第 4 站：圆桌，正上方往下看。两位写稿的吵，吵到最密的时候全场静一秒；
// 主编把两份半截的字叠在灯前，光透过来，才是完整的一篇。
import * as THREE from 'three';
import { Kit } from './kit.js';
import { Stage } from './stage.js';
import { COMMON, NOISE } from './shaders.js';
import { rng } from './textures.js';
import { production, story, splitText, prodFont } from './production-data.js';
import { C } from './palette.js';
import { seg, ss, mix, clamp, track, aim, backOut } from './rig.js';

// 吵架的谱子：[时刻, 谁, 第几张]。间隔越来越短，最后叠在一起
export const ROW = (() => { const o = []; let t = .13, d = .058; for (let i = 0; i < 15; i++) { o.push([t, i % 2]); t += d; d = Math.max(.0105, d * .82); } return o; })();
export const TT = { hush: ROW[ROW.length - 1][0] + .035, hmm: .635, merge: .80, dark: .955 };
// 纸团：[扔出的时刻, 从谁那儿]
export const BALLS = [.17, .235, .29, .335, .37, .40, .425, .445, .46].map((t, i) => [t, i % 2 ? 0 : 1]);
const CAM = {
  tall: track([[0, 0, 0, 0, 3.4, 90, 0, 40, -14], [.10, 0, 0, 0, 17.5, 82, 0, 40, -8], [.30, 0, 0, .1, 17.2, 74, -7, 40, 4], [TT.hush, 0, 0, .1, 15.8, 76, 8, 40, -5], [.60, 0, 0, 0, 17.4, 88, 0, 40, 0], [.70, 0, 0, 0, 15, 90, 0, 40, 0], [TT.merge, 0, 0, .3, 11.2, 90, 0, 40, 0], [.93, 0, 0, .3, 10.6, 90, 0, 40, 0], [1, 0, 0, .3, 10.6, 90, 0, 40, 0]]),
  wide: track([[0, 0, 0, 0, 3.4, 90, 0, 40, -14], [.10, 0, 0, .3, 13.2, 78, 0, 40, -8], [.30, 0, 0, .4, 13, 66, -9, 40, 4], [TT.hush, 0, 0, .4, 12, 70, 9, 40, -5], [.60, 0, 0, 0, 13.4, 88, 0, 40, 0], [.70, 0, 0, 0, 12, 90, 0, 40, 0], [TT.merge, 0, 0, 0, 8.4, 90, 0, 40, 0], [.93, 0, 0, 0, 7.6, 90, 0, 40, 0], [1, 0, 0, 0, 7.6, 90, 0, 40, 0]]),
};
// In the working report, the reader sits just above shoulder height.  The arc
// keeps the lamp and manuscript at the center rather than looking only at hats.
const EDITOR_CAM={
  wide:track([[.12,0,-.30,-.65,15.0,39,-12,40,-1],[.24,-.32,.03,-.9,13.65,41,-15,39,0],[.46,.15,.18,-1.25,12.65,45,-8,39,1],[.76,.12,.02,-1.05,13.2,40,-3,39,0]]),
  tall:track([[.12,-1.94,-.20,-1.20,18,42,0,42,-1],[.28,-1.85,-.07,-1.30,17.8,43,-3,42,0],[.39,.20,.02,-1.50,18,45,1,42,0],[.53,2.32,-.13,-1.25,18,41,4,42,0],[.76,2.38,-.10,-1.35,17.8,43,3,42,0]])
};

const PV = /* glsl */`
${COMMON}
uniform float uBend; varying vec2 vUv; varying vec3 vW; varying float vB;
void main(){ vUv=uv; vec3 p=position; vB=uBend*(p.x*p.x*.9); p.z+=vB*.5; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
// 稿纸：灯在底下照，字从背面也透得出来
const PF = /* glsl */`
${COMMON}
${NOISE}
uniform sampler2D uText, uText2; uniform vec3 uInk, uPaper, uHot; uniform float uMark; uniform vec4 uGlow; uniform mat4 uAinv; uniform float uA, uShow, uNight, uDim; varying vec2 vUv; varying vec3 vW; varying float vB;
void main(){
  float n=texture2D(uNoise,vUv*.35).r-.5, n2=texture2D(uNoise,vUv*1.7+uFrame*.06).g-.5; vec2 q=min(vUv,1.-vUv); float e=min(q.x*.9,q.y*1.2)+n*.012+n2*.004; if(e<.006) discard;
  float t=texture2D(uText,vUv).r, r=length(vW.xz-uGlow.xy)+n*.9; float lit=(1.-smoothstep(uGlow.z-.06,uGlow.z+.02,r))*uGlow.w;
  vec3 c=mix(uPaper*vec3(.60,.76,.74), uPaper*1.04, max(lit,uDim)); float al=1.; c=mix(c,uHot,texture2D(uText,vUv).g*smoothstep(0.,.06,uMark-vUv.x*.9+n*.05)*step(.5,uA));
  if(uA>.5){ vec2 a=(uAinv*vec4(vW,1.)).xz; vec2 ua=vec2(a.x+.5,.5-a.y); float in1=step(.012,min(min(ua.x,1.-ua.x),min(ua.y,1.-ua.y)));   // 压着另一份：对面的字透过来
    c*=1.-.05*in1; c=mix(c,uInk,in1*smoothstep(.35,.6,texture2D(uText2,ua).r)*mix(.38,1.,lit)); al=mix(.86,1.,in1); }
  c=mix(c,uInk,smoothstep(.35,.6,t)*uShow);
  float fw=fwidth(vUv.x)*.9; c=mix(c,uInk,smoothstep(uPx*2.4*fw,uPx*1.2*fw,e-.006));
  vec2 g=gl_FragCoord.xy/uPx; c*=1.-(texture2D(uNoise,g/300.).b-.5)*.11; gl_FragColor=vec4(c,al);
}`;

// 两份稿子各写了一半笔画：左边留每个字的左上，右边留右下，叠起来才认得出
function drafts() {
  // Real topic and actual fact snippets, never a fabricated lead or finished
  // article. The underlying renderer receives these only from the server story.
  if(production){
    const note=(side)=>{
      const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');
      const R=rng(870+side);g.fillStyle='#000';g.fillRect(0,0,1024,1024);
      g.fillStyle=g.strokeStyle='#f00';g.textAlign='left';g.textBaseline='top';g.lineCap='round';
      const confirmed=story.facts.find(f=>f.status==='confirmed'),claim=confirmed||story.facts[0];
      const sideLabel=confirmed?'已核实要点':claim?'待核实主张':'核实要点';
      const angle=story.angle?.selected&&story.angle.title,question=story.editor?.readerQuestion;
      g.font=`66px ${prodFont('Shou')}`;g.fillText(side?sideLabel:angle?'选定角度':question?'读者问题':'选题',86,64);
      g.lineWidth=9;g.beginPath();g.moveTo(84,164);g.quadraticCurveTo(460,151,937,166);g.stroke();
      const value=side?claim?.claim:angle||question||story.title;
      const lines=splitText(value|| (side?'等待核实':'等待选题'),9,4);
      g.font=`86px ${prodFont('Song')}`;lines.forEach((text,i)=>g.fillText(text,88,212+i*116,848));
      g.lineWidth=5;for(let i=0;i<3;i++){const y=716+i*65;g.beginPath();g.moveTo(90,y);g.quadraticCurveTo(474,y+(R()-.5)*13,926,y+(R()-.5)*7);g.stroke();}
      g.font=`47px ${prodFont('Shou')}`;g.fillText(side?`已确认 ${story.confirmed} / ${story.factCount}`:`素材 ${story.sourceCount} 份`,91,930);
      const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;return t;
    };return[note(0),note(1)];
  }
  const W = 1024, H = 1024, T = production?splitText(story.title||'今晚的稿签',7,3).map((t,i)=>[t,170+i*235,Math.min(165,920/Math.max(1,[...t].length))]):[['隔壁仙人掌', 170, 184], ['开花了', 420, 250], ['一朵，刚刚好', 640, 150]];
  const mk = (side) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), R = rng(side + 3); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = g.strokeStyle = '#f00'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineCap = 'round';
    for (const [t, y, s] of T) { const n = t.length, x0 = W / 2 - (n - 1) * s / 2; [...t].forEach((ch, i) => { const x = x0 + i * s, h = s * .62; g.save(); g.beginPath(); // 一道斜口把字劈开
      side ? (g.moveTo(x + h, y - h - 3), g.lineTo(x + h, y + h), g.lineTo(x - h - 3, y + h)) : (g.moveTo(x - h, y + h + 3), g.lineTo(x - h, y - h), g.lineTo(x + h + 3, y - h)); g.closePath(); g.clip(); g.font = `${s}px ${production?prodFont():'Bao'}`; g.fillText(ch, x, y + s * .03); g.restore(); }); }
    g.fillStyle = '#0f0'; g.globalCompositeOperation = 'lighter'; g.beginPath(); [[62, 578], [220, 566], [372, 574], [366, 700], [210, 712], [70, 702]].forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fill(); g.globalCompositeOperation = 'source-over'; g.lineWidth = 11; for (let i = 0; i < 7; i++) if (i % 2 === side) { const y = 770 + i * 32, x1 = i === 6 ? 520 : 930; g.beginPath(); for (let q = 0; q <= 14; q++) g.lineTo(94 + (x1 - 94) * q / 14, y + (R() - .5) * 5); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t;
  }; return [mk(0), mk(1)];
}

export class Table extends Stage {
  constructor(E) {
    super(E); const D = E.decal.box, R = rng(8);
    this.kit(51, (k) => {
      // 地板、地毯、圆桌（中间掏空，主编坐在里头）
      k.quad([-16, -3, 16], [16, -3, 16], [16, -3, -16], [-16, -3, -16], C.far); for (let i = -15; i < 16; i += 1.6) k.line([[i, -2.98, 16], [i + k.j(0, .1), -2.98, 0], [i, -2.98, -16]], 1.6);
      const disc = (r0, r1, y, col, n = 40, o = {}) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28319, b = (i + 1) / n * 6.28319, P = (r, t) => [Math.cos(t) * r, y, Math.sin(t) * r]; k.quad(P(r0, a), P(r0, b), P(r1, b), P(r1, a), col, { n: [0, 1, 0], ...o }); } };
      const ring = (r, y, w, a0 = 0, a1 = 6.4) => { const P = []; const n = Math.ceil((a1 - a0) * 6); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; P.push([Math.cos(a) * (r + k.j(0, .02)), y, Math.sin(a) * (r + k.j(0, .02))]); } k.line(P, w); };
      disc(0, 7.2, -2.96, C.door); ring(7.2, -2.94, 3.4); ring(6.8, -2.94, 1.6);
      k.lathe(0, -.28, 0, [[3.92, 0], [4.02, .12], [3.98, .26]], 44, C.woodD); disc(production?0:1.42, 3.98, 0, production?C.wall2:C.wall); ring(3.98, .02, 5); if(!production)ring(1.42, .02, 4); ring(3.72, .01, 1.6, .4, 5.6);
      for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283 + k.j(0, .06), r0 = 1.55 + k.R() * .7, r1 = r0 + .5 + k.R() * 1.2; k.line([[Math.cos(a) * r0, .01, Math.sin(a) * r0], [Math.cos(a) * Math.min(3.6, r1), .01, Math.sin(a) * Math.min(3.6, r1)]], 1.3); }
      if(!production)disc(0, 1.42, -1.6, C.dark, 24);
      // 讲道理那位：书垒成一圈；讲人话那位：桌上只有一个茶缸和一堆纸
      const book = (x, y, z, w, d, r, c) => { k.box(x, y, z, w, .16, d, c, { lw: 2.2, rot: r, jit: .02 }); };
      const stack = (x, z, n, r) => { let rr = r; for (let i = 0; i < n; i++) { rr += k.j(0, .22); book(x + k.j(0, .06), .01 + i * .17, z + k.j(0, .06), .95 - k.R() * .15, .68, rr, [C.mid, C.trim, C.kraft, C.roof, C.wall2, C.stone][k.R() * 6 | 0]); } };
      if(production){
        // Fewer, heavier objects: the books occupy the rim, leaving a clear
        // working surface for the manuscript and editor's hands.
        stack(-2.75,.85,3,.32);stack(2.60,1.48,2,-.32);book(-1.98,0,2.4,.88,.64,-.15,C.mid);
        // The lower camera can finally see depth: a dark receding wall and
        // wainscot ground the tiny room without wallpaper or another focal prop.
        k.quad([-10,-3,-6.75],[10,-3,-6.75],[10,4.35,-6.75],[-10,4.35,-6.75],C.dark);
        k.box(0,-2.92,-6.67,20,.22,.14,C.woodD,{lw:1.5,jit:.008});
        k.box(0,-.7,-6.67,20,.12,.12,C.roofD,{lw:1.1,jit:.009});
        for(let j=-8;j<=8;j+=2.3)k.line([[j,-2.68,-6.625],[j+.025,-.76,-6.625]],1.3);
        for(const a of [-2.48,-.51,.57,2.45]){
          const x=Math.cos(a)*3.23,z=Math.sin(a)*3.23;
          k.box(x,-2.94,z,.31,2.68,.34,C.woodD,{rot:a,lw:2.6,jit:.025});
          k.box(x,-.50,z,.42,.24,.45,C.wood,{rot:a,lw:1.9});
        }
        // Staggered inlaid boards and their tiny nails give the edge weight.
        for(let i=0;i<26;i++){const a=i/26*6.283;const x=3.83*Math.cos(a),z=3.83*Math.sin(a);k.line([[x,-.18,z],[3.97*Math.cos(a+.016),-.06,3.97*Math.sin(a+.016)]],1.6);if(i%3===0)k.ball(3.52*Math.cos(a),.027,3.52*Math.sin(a),.032,C.woodD,{seg:5,n:3,hull:false});}
        for(const [x,z] of [[-3.62,-2.22],[4.12,-.72],[.18,-4.29]]){k.lathe(x,-2.92,z,[[.48,0],[.44,.08],[.23,.18],[.18,1.24],[.60,1.33],[.62,1.48],[.04,1.49]],16,C.wood,{rings:[[5,2.4]]});}
        // A shaded, warm lamp over the documents, on a bent metal support.
        const lx=.48,lz=1.1;
        k.lathe(lx,0,lz,[[.38,0],[.40,.05],[.30,.12],[.12,.16]],16,C.woodD,{rings:[[2,2.1]]});
        k.tube([[lx,.09,lz],[lx,.85,lz],[lx-.07,1.22,lz],[lx-.31,1.57,lz]],.075,C.woodD,{seg:8});
        k.lathe(lx-.35,1.13,lz,[[.59,0],[.40,.34],[.16,.46],[.11,.50]],18,C.roof,{rings:[[0,3],[2,1.5]]});
        k.lathe(lx-.35,1.13,lz,[[.52,.015],[.03,.035]],18,C.lamp,{hull:false,flip:true,win:1});
        k.ball(lx-.35,1.13,lz,.14,C.lamp,{seg:8,n:6,win:1,hull:false});
        k.line([[lx-.68,1.433,lz-.22],[lx-.57,1.47,lz-.20],[lx-.48,1.49,lz-.17]],1.8,{chalk:1});
        // A single open notebook, a slim inkwell, and the teacup belong to
        // the characters, not to a wall of decorative inventory.
        k.box(-2.08,.014,.83,.72,.095,1.06,C.kraft,{rot:-.2,lw:1.9});
        k.box(-2.08,.111,.83,.67,.021,.99,C.trim,{rot:-.2,lw:1.5,jit:.012});
        for(let j=0;j<5;j++)k.line([[-2.3,.145,.50+j*.12],[-2.06,.145,.51+j*.12],[-1.84,.145,.57+j*.12]],.85);
        k.lathe(-2.73,0,1.15,[[.15,0],[.18,.08],[.17,.26],[.065,.31],[.07,.39]],12,C.woodD,{rings:[[2,1.7]]});
        k.lathe(-2.73,.39,1.15,[[.08,0],[.09,.07],[.02,.08]],12,C.mid);
      }else{stack(-1.75, -2.75, 6, .5); stack(1.7, -2.85, 5, -.4); stack(-.62, -3.15, 3, .1); stack(-2.75, -1.75, 4, .9); stack(2.72, -1.8, 3, -.8); book(.5, .01, -2.15, .9, .62, .3, C.trim);}
      k.lathe(2.55, 0, 2.1, [[.26, 0], [.28, .42], [.24, .44]], 12, C.trim, { rings: [[1, 3], [2, 2]] }); k.lathe(2.55, 0, 2.1, [[.22, .40], [.01, .40]], 12, C.woodD, { hull: false, flip: true });
      if(production){k.tube([[2.80,.30,2.1],[2.99,.34,2.1],[3.06,.22,2.1],[2.84,.11,2.1]],.052,C.trim,{seg:6});k.line([[2.39,.442,2.08],[2.50,.445,1.95],[2.67,.445,1.99]],1.2);}
      else for (let i = 0; i < 5; i++) { const a = 1.1 + i * .32, r = 2.7 + k.j(0, .4); k.box(Math.cos(a) * r - 1.4, .01, Math.sin(a) * r * .9, .62, .02, .84, C.trim, { lw: 1.8, rot: k.j(0, 1.2), uvT: D.news }); }
      // 围着桌子的三把空凳子
      for (const a of (production?[2.95]:[2.95,.1,3.7])) { const x = Math.cos(a) * 5.2, z = Math.sin(a) * 5.2; k.lathe(x, -2.9, z, [[.12, 0], [.12, 1.3], [.62, 1.35], [.64, 1.5], [.02, 1.52]], 16, C.wood, { rings: [[2, 2.6]] }); }
      // 灯座在正中，光往上打
      if(!production){k.lathe(0, -.55, 0, [[.55, 0], [.6, .2], [.5, .5]], 18, C.dark, { rings: [[2, 3]] }); disc(0, .5, -.06, C.lamp, 18, { win: 1 });}
    });
    if(production){
      // A real, open-sided seating arrangement: the two side profiles plus
      // the editor-in-chief looking toward the reader from the far rim.
      this.sch=this.fig('scholar',-3.62,-1.43,-2.22,1.03,1.91);
      this.sho=this.fig('shouter',4.12,-1.43,-.72,-1.40,1.91);
      this.boss=this.fig('boss',.18,-1.43,-4.29,.12,1.91);
      // Properly held pencil. It follows the same local wrist as the figure,
      // so gesture, paper contact, and pen never drift apart during a seek.
      this.pencil=this.kit(868,k=>{
        k.tube([[-.02,.045,-.15],[.015,-.028,.19]],.034,C.kraft,{seg:6});
        k.tube([[.015,-.028,.19],[.023,-.046,.26]],[.034,.006],C.trim,{seg:6});
        k.tube([[.023,-.046,.26],[.028,-.061,.306]],[.012,.003],C.ink,{seg:5});
        k.tube([[-.021,.046,-.157],[-.027,.059,-.193]],.035,C.mid,{seg:6});
      },{dyn:true,to:this.sch.hR,o:9});
    }else{this.sch = this.fig('scholar', 0, -1.35, -4.15, 0, 2.0); this.sho = this.fig('shouter', .1, 0, 2.75, Math.PI, 1.75); this.boss = this.fig('boss', 0, -1.55, .72, Math.PI, 1.55);}
    // 两种嗓门：一种是写满小字的方块，带脚注；一种是炸开的大星星
    this.says = (production?[]:ROW).map(([, who], i) => {
      const g = this.kit(70 + i, (k) => {
        k.jit = .05;
        if (!who) { const w = 1.9 + k.R() * .5, h = 1.15 + k.R() * .3, P = [[-w / 2, 0, h / 2], [w / 2, 0, h / 2], [w / 2, 0, -h / 2], [-w / 2, 0, -h / 2]].map(p => [k.j(p[0]), 0, k.j(p[2])]); k.poly(P, C.trim, { lw: 3.2, win: 1 }); for (let q = 0; q < 5; q++) { const z = -h * .34 + q * h * .165; k.line([[-w * .4, .02, z], [0, .02, z + k.j(0, .02)], [w * (q === 4 ? -.05 : .4), .02, z]], 2); } k.line([[w * .2, .02, h * .32], [w * .4, .02, h * .32]], 1.4); }
        else { const n = 11, P = [], r = 1.15 + k.R() * .25; for (let q = 0; q < n * 2; q++) { const a = q / (n * 2) * 6.283, m = q % 2 ? r * .62 : r * (1 + k.j(0, .16)); P.push([Math.cos(a) * m * 1.15, 0, -Math.sin(a) * m * .85]); } for (let q = 0; q < P.length; q++) k.tri([0, 0, 0], P[q], P[(q + 1) % P.length], C.dark, { win: 1, n: [0, 1, 0] }); k.loop(P, 3.4); k.with({ chalk: 1 }, () => { const s = r * .42; for (let q = 0; q < 3; q++) k.line([[-s + q * s * .8, .03, -s * .7 + k.j(0, .1)], [-s + q * s * .8 + .1, .03, s * .22]], 9); for (let q = 0; q < 3; q++) k.line([[-s + q * s * .8 + .1, .03, s * .62], [-s + q * s * .8 + .16, .03, s * .72]], 9); }); }
      }, { dyn: true, o: 14 }); g.children.forEach(c => { c.renderOrder += i * .1; }); return g;
    });
    const bk = new Kit(90); bk.jit = .07; { const V = [], n = 9; bk.ball(0, 0, 0, .27, C.trim, { seg: 7, n: 5 }); for (let i = 0; i < 6; i++) { const a = i * 1.1, b = a + 1.4; bk.line([[Math.cos(a) * .24, .12, Math.sin(a) * .24], [.04, .28, .02], [Math.cos(b) * .25, .06, Math.sin(b) * .25]], 1.8); } }
    this.balls = (production?[]:BALLS).map(() => this.put(bk, { dyn: true, o: 9 }));
    // 两份稿子
    const [ta, tb] = drafts(), pl = new THREE.PlaneGeometry(1, 1, 10, 1); pl.rotateX(-Math.PI / 2); const glow = this.glow = { value: new THREE.Vector4(0, 0, 0, 0) }; this.show = { value: 0 }; this.mark = { value: 0 }; this.dim = { value: 1 };
    this.ainv = { value: new THREE.Matrix4() }; const sheet = (t, a) => { const u = { uHot: { value: new THREE.Vector3(...C.HOT) }, uMark: this.mark, uAinv: this.ainv, uText: { value: t }, uText2: { value: ta }, uGlow: glow, uA: { value: production?0:a }, uShow: this.show, uDim: this.dim, uBend: { value: 0 } }, m = new THREE.Mesh(pl, E.mat(production?PV.replace('p.z+=vB*.5','p.y+=vB*.5'):PV, PF, { side: THREE.DoubleSide, transparent: !production, depthWrite: production||a < .5 }, u)); m.frustumCulled = false; m.renderOrder = 30 + a; m.u = u; this.scene.add(m); return m; };
    this.A = sheet(ta, 0); this.B = sheet(tb, 1);
    if(production){
      // Real thickness, deliberately offset edges like a small stack of used
      // slips. These stay attached to the corresponding manuscript mesh.
      this.folios=[0,1].map(i=>this.kit(900+i,k=>{
        k.box(0,-.063,0,.99,.025,.99,C.kraft,{lw:1.7,jit:.005});
        k.box(.012,-.038,-.009,.97,.020,.98,C.trim,{lw:1.2,jit:.005,rot:.027});
        for(let n=0;n<4;n++)k.line([[-.45,-.025+n*.005,.495],[-.09,-.025+n*.005,.49],[.46,-.025+n*.005,.50]],.65);
      },{dyn:true,o:13}));
      this.fold=this.kit(913,k=>{
        k.poly([[.49,.008,.49],[.34,.025,.49],[.49,.108,.34]],C.kraft,{lw:1.4,win:.5});
        k.line([[.34,.025,.49],[.49,.108,.34]],1.3);
      },{dyn:true,o:31});
    }
  }
  updateProduction(cam,p,t,L){
    // The choreography loops gently during a genuine backend wait. None of
    // these gestures creates a fact, review, claim or actual article.
    // The first 8.2 seconds begin at the same t=3 as the scene director:
    // pencil, question, page-turn, transfer, inspect, then pass it back.
    const q=(((t-3)%8.2+8.2)%8.2)/8.2,ask=ss(q,.16,.30)*(1-ss(q,.36,.48)),pass=ss(q,.40,.65)*(1-ss(q,.78,.98)),flip=Math.sin(Math.PI*seg(q,.25,.43)),listen=ss(q,.53,.67)*(1-ss(q,.78,.94));
    const work=1-ss(q,.17,.30)*(1-ss(q,.82,1));
    const writeX=-2.43+.55*(.5+.5*Math.sin(t*2.5)),writeZ=-.86+.06*Math.sin(t*2.8),lift=.20*(1-work);
    // Convert world-space points on the paper to the original figure's hand
    // parameters. Hand targets remain on the actual desk through every seek.
    const wrist=(f,x,y,z)=>{f.root.updateMatrixWorld(true);return f.root.worldToLocal(new THREE.Vector3(x,y,z)).toArray()};
    this.sch.pose({L:wrist(this.sch,-2.78,.20,-2.03),R:wrist(this.sch,writeX-.529,.24+lift,writeZ-.256),elbow:.12,lean:.025*work,nod:.14*work-.11*ask,turn:-.45*ask,tilt:-.025+.018*Math.sin(t*1.7),ez:.025});
    const bx=mix(2.35,1.28,pass),bz=mix(-.60,-1.92,pass),by=.105+flip*.31;
    const grasp=clamp(1-ss(q,.56,.68)+ss(q,.81,.96)),take=ss(q,.46,.65)*(1-ss(q,.81,.96));
    // The nearer page edge belongs to the right editor until it has arrived
    // at the chief. Release that wrist as the chief's hand closes on the far edge.
    this.sho.pose({L:wrist(this.sho,3.18-.30*ask,.24+.42*ask,-1.28-.45*ask),R:wrist(this.sho,mix(3.35,bx+.62,grasp),mix(.26,by+.16+.24*flip,grasp),mix(-.09,bz+.04,grasp)),elbow:.09,lean:.025+.035*pass,nod:-.09*ask+.14*listen,turn:-.36*ask,tilt:.035*ask,ez:.025});
    this.boss.pose({L:wrist(this.boss,-.57,.25,-3.22),R:wrist(this.boss,mix(.95,bx-.18,take),mix(.21,by+.17,take),mix(-3.13,bz-.62,take)),elbow:.11,lean:.04*take,nod:.15*listen-.09*ask,turn:mix(-.54,.48,ss(q,.23,.53))+ .04*Math.sin(t*1.1),tilt:.025*Math.sin(t*.7)});
    this.boss.root.visible=true;
    const place=(m,body,x,y,z,rx,ry,rz,sx,sz,bend)=>{
      m.visible=true;m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(sx,1,sz);m.u.uBend.value=bend;
      body.position.copy(m.position);body.rotation.copy(m.rotation);body.scale.copy(m.scale);body.updateMatrixWorld(true);
    };
    this.mark.value=0;this.show.value=1;this.dim.value=.88;this.glow.value.set(0,0,0,0);
    place(this.A,this.folios[0],-2.05,.115,-1.45,0,.05,.01,1.82,1.65,0);
    place(this.B,this.folios[1],bx,by,bz,-.06*flip,mix(.09,-.13,pass),.44*flip,1.50,1.48,.38*flip);
    // The lower sheets stay on the desk while the top page turns. The page
    // hinge rises from the far edge, not the entire stack floating at once.
    this.folios[1].position.y=.105;this.folios[1].rotation.x=this.folios[1].rotation.z=0;
    this.fold.position.copy(this.B.position);this.fold.rotation.copy(this.B.rotation);this.fold.scale.copy(this.B.scale);
    // A small focus pool on the lamp and working sheets, with the rest of the
    // room gently sinking into ink as the storyboard leans in.
    this.indoor([[.15,2.5,1.1,4.8],[0,5.0,-1.25,6.5],[-1.75,2.4,-1.2,3.1]],1);this.bg=0x10262A;
    aim(cam,EDITOR_CAM[L](p),.32,t);cam.near=.3;cam.far=65;cam.updateProjectionMatrix();
    this.black=false;this.scene.visible=true;this.scene.updateMatrixWorld(true);
  }
  update(cam, p, t, L) {
    if(production&&this.storyVersion!==story.version){const [ta,tb]=drafts(),oldA=this.A.u.uText.value,oldB=this.B.u.uText.value;this.A.u.uText.value=this.A.u.uText2.value=this.B.u.uText2.value=ta;this.B.u.uText.value=tb;oldA.dispose();oldB.dispose();this.storyVersion=story.version;}

    if(production){this.updateProduction(cam,p,t,L);return;}

    const hush = p >= TT.hush && p < TT.hmm, tick = hush ? 0 : Math.floor(t * 8), T8 = tick / 8, wide = L === 'wide'; if (hush) this.E.u.uFrame.value = 0;   // 静一秒：连线都不抖
    const calm = ss(p, TT.hush - .01, TT.hush + .02), off = p >= TT.dark, glowK = ss(p, .72, .80);
    this.indoor(off ? [] : [[0, 5.5, 0, mix(7.6, 5.4, glowK)], [0, 1.4, 0, 2.2]]); this.bg = 0x10262A;
    // 谁在说
    let last = -1; ROW.forEach(([q], i) => { if (p >= q) last = i; }); const who = last < 0 || p > TT.hush ? -1 : ROW[last][1], heat = seg(p, .13, TT.hush), jab = (w) => who === w ? backOut(seg(p, ROW[last][0], ROW[last][0] + .012), 3) : 0, a = jab(0), b = jab(1), sh = Math.sin(T8 * 26) * .05 * (.4 + heat);
    this.sch.pose({ L: [-.5 - .1 * a, mix(.75, 1.25, a), .42], R: [mix(.42, .50, a), mix(.8, 1.62, a) + sh * a, mix(.45, .35, a)], elbow: .2, hop: .10 * a, lean: mix(.05, .28, a), nod: mix(.1, -.22, a), tilt: -.04 + sh * a, turn: .1 });
    this.sho.pose({ L: [mix(-.5, -.95, b), mix(.6, 1.35, b) + sh, .2], R: [mix(.5, .95, b), mix(.6, 1.35, b) - sh, .2], elbow: .1, hop: .34 * b * (1 - calm), lean: mix(0, .22, b), nod: mix(.05, -.3, b), tilt: sh * b * 1.5, fl: [-.26, .28 * b * (1 - calm), .05], fr: [.26, .28 * b * (1 - calm), -.05], sq: .08 * b });
    // 主编：先捂耳朵缩着，静下来以后抬头，伸手去拿两份稿子
    const reach = ss(p, TT.hmm + .02, .70); this.boss.pose({ L: [mix(-.46, -1.05, reach), mix(1.38, .92, reach), mix(.02, .25, reach)], R: [mix(.46, 1.05, reach), mix(1.38, .92, reach), mix(.02, .25, reach)], elbow: mix(.34, .1, reach), nod: mix(.30, -.35, ss(p, TT.hmm - .005, TT.hmm + .02)), sway: calm ? 0 : sh * heat, sq: .12 * (1 - calm) * heat, turn: calm ? 0 : .25 * Math.sin(T8 * 5) }); this.boss.root.visible = p < .775;
    // 嗓门牌子：弹出来，一张压一张；静下来的一瞬全掉没
    this.says.forEach((g, i) => { const [q, w] = ROW[i], k = seg(p, q, q + .014), gone = seg(p, TT.hush, TT.hush + .012), life = seg(p, q + mix(.17, .10, heat), q + mix(.21, .14, heat)); const s = backOut(k, 2.4) * (1 - gone) * (1 - life); g.visible = s > .01; if (!g.visible) return; const n = (i / 2 | 0), sx = ((n * 7 % 5) / 4 - .5) * (wide ? 6.0 : 2.0), sz = w ? 1.55 + (n % 3) * .55 : -1.35 - (n % 3) * .55; const xx = wide ? sx * 1.15 + (w ? 1.2 : -1.2) : sx, grow = mix(.8, 1.35, heat) * (wide ? .95 : .92); g.position.set(xx, 2.2 + i * .07, w ? sz - .25 : sz + .25); g.rotation.set(0, (w ? -.2 : .15) + ((n * 3 % 5) / 4 - .5) * .7 + sh * .8, 0); g.scale.setScalar(s * grow); });
    this.balls.forEach((g, i) => { const [q, w] = BALLS[i], k = seg(p, q, q + .055), gone = p > .985; g.visible = p >= q && !gone; const z0 = w ? 2.4 : -3.6, z1 = w ? -4.6 - (i % 3) * .7 : 4.7 + (i % 3) * .6, x1 = ((i * 5 % 7) / 6 - .5) * (wide ? 9 : 4.6), e = k; g.position.set(mix(w ? .8 : -.7, x1, e), mix(1.6, -2.7, e * e) + Math.sin(e * Math.PI) * 2.6, mix(z0, z1, e)); g.rotation.set(e * 9 + i, e * 6, i); g.scale.setScalar(1.15); });
    // 稿子：先贴满镜头（从上一站接过来），再放回两边；最后往中间一合
    const open = ss(p, .0, .09), take = ss(p, .665, .725), mg = ss(p, .735, TT.merge), lift = ss(p, .66, .74), S = wide ? 3.4 : 2.95; this.show.value = ss(p, .60, .66); this.dim.value = off ? 0 : 1 - ss(p, .02, .08) * .0 - .55 * ss(p, .70, .76) * (1 - glowK * .0);
    this.mark.value = seg(p, .825, .87) * .5;
    this.glow.value.set(0, 0, mix(.4, wide ? 2.9 : 2.75, glowK), off ? 0 : glowK); const put = (m, s) => { const w = s < 0 ? 0 : 1; m.material.depthTest = p > .12; if (p < .12) { const o2 = ss(p, .06, .11); m.visible = s < 0 && o2 < 1; m.position.set(mix(0, -1.3, open), mix(2.4, .3, open), mix(0, -2.2, open)); m.rotation.set(0, mix(.1, 1.0, open), 0); const q = mix(6, .9, open) * (1 - o2); m.scale.set(q, 1, q); return; }
      m.visible = p > .655; const x0 = s * (wide ? 3.3 : 2.05), z0 = w ? 1.9 : -2.1, x1 = s * (wide ? 2.05 : 1.15) * (1 - mg), z1 = (w ? .9 : -.9) * (1 - mg) * (wide ? .25 : 1); m.position.set(mix(x0, x1, take), mix(.3, 1.6 + (w ? .12 : 0), lift), mix(z0, z1, take)); m.rotation.set(0, s * mix(-.8, -.16, take) * (1 - mg), 0); const q = S * mix(.35, mix(.82, 1.12, mg), lift); m.scale.set(q, 1, q); m.u.uBend.value = .5 * (1 - lift); }; put(this.A, -1); put(this.B, 1); this.A.updateMatrixWorld(); this.ainv.value.copy(this.A.matrixWorld).invert();
    aim(cam, CAM[L](p), calm * (1 - glowK) ? 0 : 1, t); cam.near = .3; cam.far = 60; cam.updateProjectionMatrix(); this.scene.updateMatrixWorld(true);
    this.black = off; this.scene.visible = !off;
  }
}
