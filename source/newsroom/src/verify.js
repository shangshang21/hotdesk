// 第 3 站：核事实。一张大纸条斜着撕成两半，左边是说法，右边是原件。
// 对得上的一针一针缝回去（23 针），对不上的盖章、掉进炉子。
import * as THREE from 'three';
import { COMMON, NOISE } from './shaders.js';
import { Kit, lineGeometry } from './kit.js';
import { makeFigure } from './figure.js';
import { rng } from './textures.js';
import { production, story, splitText, prodFont } from './production-data.js';
import { C } from './palette.js';
import { seg, ss, mix, clamp, track, aim, backOut } from './rig.js';
import { archiveLayout, archiveSheetTexture, makeArchive, updateArchive, archiveConfirmed } from './verify-art.js';

const LAY = {
  tall: { px: -1.05, x0: -6.4, x1: 6.4, y0: -3.75, y1: 7.6, m: -.32, c: .35, fy: -1.22, fm: .10, W: 1476, H: 1310, fig: 1.12, stove: [1.75, .80],
    rows: [['隔壁的', 3.78, 1.72, 0], ['仙人掌', 2.02, 1.72, 0], ['开花了', .26, 1.72, 0]], claim: [['一夜', -1.88, .9, -1.6], ['三十朵', -2.92, .95, -1.15]], stamp: [-.95, -2.45, 2.5], cactus: [2.0, -1.17, 1.0], say: ['查到 1 朵', 2.0, -2.0, .37], sy: [6.0, -1.05],
    cam: track([[0, -.2, 1.6, 0, 14.5, 1, -7, 35, -5], [.10, -.1, 1.5, 0, 14.5, 1, -4, 35, -3], [.34, 0, -.62, 0, 20, 2, 5, 35, 0], [.60, 0, -.7, 0, 20, 2, 3, 35, 0], [.685, -.45, -1.35, .6, 17.6, 5, 32, 35, -3], [.775, -.35, -1.35, .6, 17.2, 5, 29, 35, -2], [.86, 0, -.9, 0, 19.2, 3, 12, 35, 0], [1, 0, -.62, 0, 20, 2, 5, 35, 0]]) },
  wide: { px: -5, x0: -13, x1: 13, y0: -3.75, y1: 7.8, m: -.80, c: .55, fy: -1.62, fm: .04, W: 2048, H: 910, fig: 1.25, stove: [1.9, 1.05],
    rows: [['隔壁的仙人掌', 2.95, 2.8, 0], ['开花了', -.02, 2.8, .4]], claim: [['一夜三十朵', -2.68, 1.5, -5.6]], stamp: [-4.2, -2.65, 3.2], cactus: [6.9, -1.35, 2.35], say: ['查到 1 朵', 6.9, -3.12, .72], sy: [6.2, -1.4],
    cam: track([[0, 0, 2.0, 0, 13, 1, -8, 35, -5], [.10, 0, 1.9, 0, 13, 1, -5, 35, -3], [.34, 0, -.4, 0, 20, 2, 6, 35, 0], [.60, 0, -.5, 0, 20, 2, 3, 35, 0], [.685, -1.2, -1.5, .4, 15.0, 5, 34, 35, -3], [.775, -1.2, -1.5, .4, 14.6, 5, 31, 35, -2], [.86, -.2, -.7, 0, 18.8, 3, 12, 35, 0], [1, 0, -.4, 0, 20, 2, 6, 35, 0]]) },
};

const SHEET = /* glsl */`
uniform vec4 uBox; uniform vec4 uCut;       // 纸的范围；撕口斜率、偏移，掉落线高度、斜率
uniform float uTearY, uGap, uSewY, uSlit;
uniform sampler2D uNoise2;
float jag(float y){ return (textureLod(uNoise2,vec2(y*.043,.31),0.).r-.5)*1.5+(textureLod(uNoise2,vec2(y*.23,.77),0.).r-.5)*.34+(textureLod(uNoise2,vec2(y*1.1,.13),0.).r-.5)*.10; }
float tearX(float y){ return uCut.x*y+uCut.y+jag(y); }
float flapY(float x){ return uCut.z+uCut.w*x+(textureLod(uNoise2,vec2(x*.09,.55),0.).r-.5)*.7+(textureLod(uNoise2,vec2(x*.6,.2),0.).r-.5)*.16; }
float opened(float y){ return smoothstep(0.,1.,clamp((y-uTearY)/3.4,0.,1.)); }
float gapAt(float y){ float s=smoothstep(0.,1.,clamp((y-uSewY)/1.3,0.,1.)); return opened(y)*mix(uGap, uSlit, s); }
`;
const VS = /* glsl */`
${COMMON}
${SHEET}
uniform float uSide, uPeel, uTick, uTime; uniform float uShrink, uFoldW; uniform vec4 uFall; uniform vec3 uPivot;  // 面：-1 左 1 右；掉落：旋转、x、y、z
varying vec2 vQ; varying float vD, vCurl, vO, vBack; varying vec3 vN;
void main(){
  float y=position.y, tx=tearX(y), far=uSide<0.?uBox.x:uBox.y;
  float x=mix(tx, far, position.x), dT=abs(x-tx);
  vQ=vec2(x,y); vD=dT; float o=opened(y), g=gapAt(y);
  vec3 p=vec3(x+uSide*g*.5*(1.-.9*smoothstep(0.,uFoldW,dT)), y, 0.), n=vec3(0.,0.,1.); vCurl=0.; vBack=0.;
  float lift=o*exp(-dT*1.15)*(g/max(uGap,.01))*min(1.,uGap*.75);
  p.z+=lift*.95; p.x+=uSide*lift*.25; n=normalize(vec3(-uSide*-lift*1.1,0.,1.)); vCurl=lift;
  p.z+=.10*sin(x*.7+y*.5+uTime*.8)*(.4+o*.6)*smoothstep(0.,1.5,dT);
  if(uPeel>.0001){                                   // 右半张黄的整片卷走
    float W=uBox.y-uBox.x, k=clamp(uPeel*1.5-(uBox.w-y)/(uBox.w-uBox.z)*.5,0.,1.); float c=k*k*W*1.15, R=mix(.5,1.5,k), a=c-dT;
    p=vec3(x,y,.06); n=vec3(0.,0.,1.);
    if(a>0.){ float th=min(a/R,3.14159); p.x=tx+c-R*sin(th)+max(a-3.14159*R,0.); p.z=R*(1.-cos(th))+.06; n=vec3(sin(th),0.,cos(th)); vCurl=th; vBack=step(1.5708,th); }
  }
  if(uFall.w>-90.){ vec3 q=p-uPivot; float c=cos(uFall.x), s=sin(uFall.x); float b=uFall.w*.5; q.z+=b*q.x*q.x*.10; q=vec3(c*q.x-s*q.y, s*q.x+c*q.y, q.z); float c2=cos(b),s2=sin(b); q=vec3(q.x,c2*q.y-s2*q.z,s2*q.y+c2*q.z); q.z+=sin(q.x*2.3+q.y)*.35*b; q*=1.-uShrink*smoothstep(.05,.80,uFall.w); p=uPivot+q+vec3(uFall.y,uFall.z,smoothstep(0.,.4,uFall.w)*1.7); vCurl=b*.4; }
  vN=n; vO=o;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const FS = /* glsl */`
${COMMON}
${NOISE}
${SHEET}
uniform sampler2D uText; uniform vec3 uHot, uInk, uPaper; uniform float uSide, uPeel, uKind, uFlap, uStamp, uBurn; uniform float uTime, uPrint, uArchive;
varying vec2 vQ; varying float vD, vCurl, vO, vBack; varying vec3 vN;
void main(){
  // uKind: 0 左半黄纸  1 右半原件  2 卷走的那半黄纸  3 掉下去的一条
  float fl=vQ.y-flapY(vQ.x); float bottom=vQ.y-uBox.z-(texture2D(uNoise,vec2(vQ.x*.08,.4)).r-.5)*.5-.2; if(bottom<0.) discard;
  float fe=1e3;
  if(uKind<.5){ if(fl<0.) discard; fe=mix(1e3,fl,uFlap); } if(uKind>2.5){ if(fl>0.) discard; fe=mix(1e3,-fl,uFlap); }
  float n1=texture2D(uNoise,vQ*.33).r-.5, n2=texture2D(uNoise,vQ*1.1+uFrame*.07).g-.5;
  float open=smoothstep(0.,.05,vO);
  float ed=mix(1e3,vD,open); float e=min(ed,fe);
  bool doc=uKind>.5&&uKind<1.5;
  vec3 c=doc?uPaper:uHot;
  vec2 uv=(vQ-uBox.xz)/(uBox.yw-uBox.xz);
  vec4 tx=texture2D(uText,uv);
  float fw=fwidth(vQ.y);
  if(uArchive>.5){
    // Real paper stock, subtle registration and graphite. Only an explicit
    // disputed claim uses cinnabar; all other marks remain graphite/ink.
    c=doc?mix(uPaper,vec3(.88,.84,.73),.22):mix(uPaper,uHot,.48);
    float soft=exp(-dot((vQ-vec2(-1.8,3.6))*.17,(vQ-vec2(-1.8,3.6))*.17));
    float grain=(texture2D(uNoise,vQ*.79).b-.5)*.10+(texture2D(uNoise,vQ*.11).r-.5)*.065;
    float fiber=texture2D(uNoise,vec2(vQ.x*1.15,vQ.y*.065)).g-.5;
    float edgeDist=min(min(vQ.x-uBox.x,uBox.y-vQ.x),uBox.w-vQ.y);
    c*=.88+.12*soft+grain+fiber*.032;
    c=mix(c,uInk,(1.-smoothstep(.025,.19,edgeDist+n1*.08))*.15);
    float reveal=smoothstep(0.,.1,uPrint*1.35-(uBox.w-vQ.y)/(uBox.w-uBox.z)+n1*.2);
    if(vBack<.5){
      c=mix(c,uInk,smoothstep(.24,.59,tx.g)*.67*reveal);
      c=mix(c,uInk,smoothstep(.25,.62,tx.r)*(.95+grain*.25)*reveal);
      float hueMask=smoothstep(.3,.64,tx.b)*reveal;
      if(!doc)c=mix(c,vec3(.53,.24,.19),hueMask*.94);
      else c=mix(c,uInk,hueMask*uStamp*(.72+.26*step(-.3,n1+n2*.4)));
    }else c*=vec3(.92,.91,.85);
  }else{
    if(vBack<.5) c=mix(c,uInk,smoothstep(.35,.6,tx.r)*(doc?.93:1.)*smoothstep(0.,.1,uPrint*1.35-(uBox.w-vQ.y)/(uBox.w-uBox.z)+n1*.2)); else c*=vec3(.90,.93,.72);
    if(uKind>2.5&&uStamp>.5){ float wear=step(-.36,n2+n1*.35); c=mix(c,uInk,smoothstep(.35,.6,tx.g)*wear); c=mix(c,uHot,smoothstep(.35,.6,tx.b)); }
  }
  // 起翘处的排线
  float s=(vQ.x*.75+vQ.y*.66)*7.5; float ln=1.-smoothstep(.16,.24,abs(fract(s+n1*.7)-.5));
  float sh=0.;
  if(uPeel>0.) sh=smoothstep(.5,.62,abs(sin(vCurl))*step(.01,vCurl)*.9+n1*.2)*step(vCurl,2.9);
  else sh=smoothstep(.30,.36,vCurl*1.0+n1*.22);
  if(doc) sh=max(sh, open*smoothstep(1.5,1.2,vD+n1*1.2)*smoothstep(.5,1.1,gapAt(vQ.y)));
  c=mix(c,uInk,sh*ln*.8);
  // 撕口：白芯和一道墨边
  float rim=.13+.10*(texture2D(uNoise,vQ*.9).r)+n2*.05;
  if(doc) rim*=.5;
  c=mix(c,uPaper*1.02,smoothstep(rim+fw,rim-fw,e));
  float lw=uPx*2.3*fw; c=mix(c,uInk,smoothstep(lw+fw*.6,lw-fw*.6,abs(e-lw*.4)));
  c=mix(c,uInk,smoothstep(lw+fw*.6,lw-fw*.6,bottom));
  if(uArchive>.5){
    float de=min(min(vQ.x-uBox.x,uBox.y-vQ.x),uBox.w-vQ.y);
    c=mix(c,uInk,.55*(1.-smoothstep(lw*.30,lw+fw,abs(de+fw*(n1+.1)))));
    c=mix(c,uInk,.18*(1.-smoothstep(.02,.15,bottom)));
  }
  if(!doc) c=mix(c,uInk,.55*smoothstep(uPx*1.1*fw,uPx*.5*fw,abs(e-rim))*step(-.1,n2));
  if(uBurn>0.){ float b=uBurn*1.4-.2-(vQ.y-uBox.z)*.12+n1*.8; if(b>.5) discard; c=mix(c,uInk,smoothstep(.2,.45,b)); }
  vec2 g=gl_FragCoord.xy/uPx; if(doc) c*=1.-(texture2D(uNoise,g/300.).b-.5)*.11;
  gl_FragColor=vec4(c,1.);
}`;

function sheetTexture(L, hot) {
  if(production)return archiveSheetTexture(L,hot);
  const c = document.createElement('canvas'); c.width = L.W; c.height = L.H; const g = c.getContext('2d'), R = rng(hot ? 3 : 4);
  const sx = L.W / (L.x1 - L.x0), sy = L.H / (L.y1 - L.y0), X = (x) => (x - L.x0) * sx, Y = (y) => (L.y1 - y) * sy;
  g.fillStyle = '#000'; g.fillRect(0, 0, L.W, L.H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineCap = 'round';
  const ch = (t, x, y, s, font, rot = 0) => { g.save(); g.translate(X(x), Y(y)); g.scale(sx / sy, 1); g.rotate(rot); g.font = `${s * sy}px ${production?prodFont(font):font}`; g.fillText(t, 0, s * sy * .04); g.restore(); };
  const wob = (x0, y0, x1, y1, w) => { g.lineWidth = w * sy; g.beginPath(); for (let i = 0; i <= 8; i++) { const t = i / 8; g[i ? 'lineTo' : 'moveTo'](X(x0 + (x1 - x0) * t + (R() - .5) * .05), Y(y0 + (y1 - y0) * t + (R() - .5) * .05)); } g.stroke(); };
  g.fillStyle = g.strokeStyle = '#f00';
  const put = (rows, font) => rows.forEach(([t, y, s, cx]) => [...t].forEach((q, i) => ch(q, cx + (i - (t.length - 1) / 2) * s, y + (hot ? (R() - .5) * .12 : 0), s * (hot ? 1.03 : 1.06), font, hot ? (R() - .5) * .08 : 0)));
  put(L.rows, hot ? 'Shou' : 'Bao');
  if (hot) {
    put(L.claim, 'Shou'); L.claim.forEach(([t, y, s, cx]) => wob(cx - t.length * s * .52, y - s * .60, cx + t.length * s * .5, y - s * .56, .07));
    // 章印在绿通道
    const [x, y, s] = L.stamp; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = g.strokeStyle = '#0f0'; g.translate(X(x), Y(y)); g.scale(sx / sy, 1); g.rotate(-.16); const w = s * sy, h = w * .46; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = g.strokeStyle = '#00f'; g.lineWidth = w * .016; g.strokeRect(-w / 2 + w * .045, -h / 2 + w * .045, w * .91, h - w * .09); g.font = `${w * .29}px ${production?prodFont():'Bao'}`; g.fillText(production?(story.facts.some(x=>x.status==='disputed')?'有争议':'待核对'):'对不上', 0, w * .012); g.restore();
  } else {
    // 原件：版心线、几栏灰字、一盆只开了一朵的仙人掌
    L.rows.forEach(([, y, s]) => { for (let x = L.x0; x < L.x1; x += 3.2) wob(x, y - s * .53, x + 3.2, y - s * .53, .035); });
    const [cx, cy, s] = L.cactus, st = (P, w) => { g.lineWidth = w * sy; g.beginPath(); P.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](X(cx + a * s), Y(cy + b * s))); g.stroke(); }, lw = .045 * Math.sqrt(s);
    const arc = (x, y, rx, ry, a0, a1) => { const P = []; for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * i / 14; P.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } return P; };
    if(production){st([[-.45,-.4],[-.45,.46],[.38,.46],[.38,-.4],[-.45,-.4]],lw*1.4);for(let j=0;j<4;j++)st([[-.29,.24-j*.16],[.22-(j===3?.18:0),.24-j*.16]],lw)}else{
    st([[-.17, -.25], ...arc(0, .42, .17, .14, Math.PI, 0), [.17, -.25]], lw * 1.3); st([[-.17, .0], [-.34, .02], ...arc(-.38, .22, .07, .08, 0, Math.PI).reverse().reverse(), [-.47, .0], [-.38, -.12], [-.17, -.13]], lw * 1.2); st([[.17, .12], [.30, .14], [.30, .28], ...arc(.36, .3, .06, .07, Math.PI, 0), [.43, .08], [.34, .0], [.17, .0]], lw * 1.2);
    st([[-.28, -.26], [.28, -.26], [.2, -.55], [-.2, -.55], [-.28, -.26]], lw * 1.4); for (let i = 0; i < 9; i++) { const x = -.1 + (i % 3) * .1, y = -.12 + (i / 3 | 0) * .19; st([[x, y], [x + .02, y + .07]], lw * .8); } for (let i = 0; i < 6; i++) st([[-.2 + i * .07, -.5], [-.16 + i * .07, -.32]], lw * .6);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; st(arc(Math.cos(a) * .07, .63 + Math.sin(a) * .07, .05, .05, 0, 6.283), lw); }
    }
    const [t, x, y, q] = L.say; g.font = `${q * sy}px ${production?prodFont():'Bao'}`; g.save(); g.translate(X(x), Y(y)); g.scale(sx / sy, 1); const tw = g.measureText(t).width / sy; g.fillText(t, 0, 0); g.restore(); wob(x - tw / 2, y - q * .62, x + tw / 2, y - q * .62, .05);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t;
}

// 声音也按这几个时间点来
export const VT = { hit: .705, fall: .815, burn: .915 };
export class Verify {
  constructor(E) {
    this.E = E; this.scene = new THREE.Scene(); this.cache = {}; const D = E.decal.box, s = this.scene;
    this.N = 23;
    // CPU 上要算同一条撕口：把噪声那几行照抄一遍
    const img = E.u.uNoise.value.image; this.nz = (x, y) => { const N = img.width; x = ((x % 1) + 1) % 1 * N - .5; y = ((y % 1) + 1) % 1 * N - .5; const ix = Math.floor(x), iy = Math.floor(y), u = x - ix, v = y - iy, g = (a, b) => img.data[(((b + N) % N) * N + (a + N) % N) * 4] / 255; return (g(ix, iy) * (1 - u) + g(ix + 1, iy) * u) * (1 - v) + (g(ix, iy + 1) * (1 - u) + g(ix + 1, iy + 1) * u) * v; };
    const HIT0 = 0;
    this.fig = makeFigure(E.figMats(0, 0), D, { coat: C.mid, trousers: C.dark, glasses: true, apron: C.trim }); this.sew = new THREE.Group(); this.sew.add(this.fig.root); s.add(this.sew);
    this.boss = makeFigure(E.figMats(0, 0), D, { coat: C.dark, trousers: C.woodD, scarf: C.trim });
    if(production){this.inspector=makeFigure(E.figMats(0,0),D,{coat:C.mid,trousers:C.dark,glasses:true,apron:C.trim});s.add(this.inspector.root);this.inspector.root.traverse(m=>{if(m.isMesh)m.renderOrder=m.material===this.inspector.lineMat?12:10});}
    this.sew.traverse(m => { if (m.isMesh) m.renderOrder = m.material === this.fig.lineMat ? 12 : 10; });
    // 坐板、针
    const kg = new Kit(6); kg.jit = .02; kg.box(0, -.06, .02, .95, .09, .42, C.wood, { lw: 2.2 }); this.addKit(kg, this.sew, this.fig, 10);
    const nd = new Kit(7); nd.lathe(0, 0, 0, [[.004, -1.05], [.055, -.2], [.06, .55], [.075, .8], [.05, .95], [.005, 1.0]], 8, C.trim, {}); nd.line([[0, .72, .075], [0, .86, .07]], 3); this.needle = new THREE.Group(); this.addKit(nd, this.needle, this.fig, 11); s.add(this.needle);
    // 章：木柄加方块，主编抱着柄
    const sk = new Kit(12); sk.jit = .03; sk.box(0, 0, 0, 2.5, .5, 1.3, C.kraft, { lw: 3.4 }); sk.box(0, -.12, 0, 2.6, .13, 1.4, C.ink, { lw: 2 }); sk.lathe(0, .5, 0, [[.52, 0], [.30, .25], [.24, .9], [.42, 1.3], [.46, 1.6], [.30, 1.86], [.02, 1.9]], 14, C.wall2, { rings: [[0, 2.4], [3, 1.8]] });
    this.stamp = new THREE.Group(); this.addKit(sk, this.stamp, this.boss, 14); s.add(this.stamp); this.boss.root.position.set(0, 1.45, .12); this.boss.root.scale.setScalar(1.15); this.boss.root.visible=!production; this.stamp.add(this.boss.root); this.stamp.traverse(m => { if (m.isMesh) m.renderOrder = 14; });
    // 线
    const th = []; for (let i = 0; i < this.N; i++) th.push({ pts: [[0, 0, 0], [0, 0, 0]], w: production?2.8:4.4, delay: 0, zb: 0, chalk: 0, rank: 0 }); for (let i = 0; i < 14; i++) th.push({ pts: [[0, 0, 0], [0, 0, 0]], w: 2.6, delay: 0, zb: 0, chalk: 0, rank: 0 });
    this.tg = lineGeometry(th, { order: false }); this.thread = new THREE.Mesh(this.tg, E.line({ defines: { CORD: 1 } }, { uDraw: { value: 1 }, uMis: { value: 0 }, uBias: { value: .05 } })); this.thread.frustumCulled = false; this.thread.renderOrder = 9; s.add(this.thread);
  }
  addKit(k, to, fig, ro) { const a = new THREE.Mesh(k.merged(), fig.mats[0]); to.add(a); a.frustumCulled = false; a.renderOrder = ro; if (k.round.p.length) { const h = new THREE.Mesh(k.geometry('round'), fig.mats[1]); h.frustumCulled = false; h.renderOrder = ro; to.add(h); } if (k.lines.length) { const l = new THREE.Mesh(lineGeometry(k.lines, { order: false }), fig.lineMat); l.frustumCulled = false; l.renderOrder = ro + 1; to.add(l); } }

  build(name) {
    if (this.cache[name]) return this.cache[name];
    const L = production?archiveLayout(LAY[name],name):LAY[name], E = this.E, g = new THREE.Group(), w = { L, g };
    const geo = new THREE.BufferGeometry(), v = [], ix = [], nx = 18, ny = 80; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const t = i / nx; v.push(t * t * .6 + t * .4, mix(L.y0, L.y1, j / ny), 0); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; ix.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1); } geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setIndex(ix);
    const hot = sheetTexture(L, true), doc = sheetTexture(L, false);
    w.u = { uBox: { value: new THREE.Vector4(L.x0, L.x1, L.y0, L.y1) }, uCut: { value: new THREE.Vector4(L.m, L.c, L.fy, L.fm) }, uTearY: { value: 20 }, uGap: { value: 1.5 }, uSewY: { value: 20 }, uSlit: { value: -.12 }, uNoise2: { value: E.u.uNoise.value }, uHot: { value: new THREE.Vector3(...C.HOT) }, uFlap: { value: 0 }, uPrint: { value: 1 }, uArchive: {value:production?1:0}, uFoldW: { value: name === 'wide' ? 5.5 : 3.2 }, uShrink: { value: name === 'wide' ? .92 : .86 }, uStamp: { value: 0 }, uBurn: { value: 0 }, uPivot: { value: new THREE.Vector3(L.px, (L.fy + L.y0) / 2, 0) } };
    const mk = (side, kind, tex, x = {}) => { const u = { ...w.u, uSide: { value: side }, uKind: { value: kind }, uText: { value: tex }, uPeel: { value: 0 }, uFall: { value: new THREE.Vector4(0, 0, 0, -99) }, uBurn: { value: 0 }, ...x }; const m = new THREE.Mesh(geo, E.mat(VS, FS, { side: THREE.DoubleSide }, u)); m.frustumCulled = false; m.renderOrder = 3; g.add(m); m.u = u; return m; };
    w.doc = mk(1, 1, doc); w.left = mk(-1, 0, hot); w.flap = mk(-1, 3, hot); w.peel = mk(1, 2, hot);
    // 屋里：地板、柜子、炉子
    const k = new Kit(31), fl = -4.15, fz=production?5.8:3.2, W = name === 'wide' ? 13 : 8, D = E.decal.box; k.jit = .05;
    k.quad([-W, fl, fz], [W, fl, fz], [W, fl, -5], [-W, fl, -5], C.snow); k.quad([-W, fl - .32, fz], [W, fl - .32, fz], [W, fl, fz], [-W, fl, fz], C.stone, { dark: .3 });
    k.line([[-W, fl, fz], [-W / 3, fl + .03, fz], [W / 3, fl - .02, fz], [W, fl, fz]], 3); k.line([[-W, fl - .32, fz], [W / 4, fl - .29, fz], [W, fl - .33, fz]], 2.4); for (let i = 0; i < 9; i++) { const x = -W + (i + .5) * W * 2 / 9; k.line([[x, fl + .01, fz], [x * .98, fl + .01, -4.6]], 1.3); }
    k.quad([-W * 1.5, fl, -5], [W * 1.5, fl, -5], [W * 1.5, 11, -5], [-W * 1.5, 11, -5], C.far2);
    for (let i = 0; i < 12; i++) { const x = -W * 1.2 + i * W * .2; k.line([[x, fl, -4.95], [x + .1, 11, -4.95]], 1.6); }
    for (let r = 0; r < 5; r++) for (let q = 0; q < (name === 'wide' ? 9 : 6); q++) { const n = name === 'wide' ? 9 : 6, x = (q - (n - 1) / 2) * 1.75, y = fl + .2 + r * 1.5; k.box(x, y, -4.3, 1.6, 1.36, .7, C.far, { lw: 1.8 }); k.box(x, y + .55, -3.9, .5, .2, .12, C.mid, { lw: 1.4 }); }
    // 炉子
    const [sx, sc] = L.stove, sz = 2.2, Z1 = sz + .62 * sc, X = [1, 0, 0], Y = [0, 1, 0]; k.jit = .025;
    for (const [a, c] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) k.tube([[sx + a * .58 * sc, fl + .42 * sc, sz + c * .42 * sc], [sx + a * .74 * sc, fl, sz + c * .55 * sc]], [.09 * sc, .06 * sc], C.dark);
    k.box(sx, fl + .34 * sc, sz, 1.62 * sc, 1.36 * sc, 1.24 * sc, C.door, { lw: 3.6, top: .94 }); k.box(sx, fl + 1.70 * sc, sz, 1.86 * sc, .15 * sc, 1.46 * sc, C.roof, { lw: 3.2 }); k.box(sx, fl + .26 * sc, sz, 1.78 * sc, .12 * sc, 1.38 * sc, C.dark, { lw: 2.6 });
    // 炉门敞着，门扇往左甩开；里头透亮
    k.panel([sx + .06 * sc, fl + 1.0 * sc, Z1], X, Y, .98 * sc, .92 * sc, C.dark, { lw: 3 }); k.panel([sx + .06 * sc, fl + 1.0 * sc, Z1], X, Y, .80 * sc, .74 * sc, C.mid, { win: 1, off: .04, lw: 2.4 });
    { const hx = sx - .45 * sc, dx = -.52 * sc, dz = .60 * sc, y0 = fl + .54 * sc, y1 = fl + 1.46 * sc, P = [[hx, y0, Z1 + .03], [hx + dx, y0, Z1 + dz], [hx + dx, y1, Z1 + dz], [hx, y1, Z1 + .03]]; k.poly(P, C.roof, { lw: 3 }); k.poly([...P].reverse(), C.roof, {}); for (let i = 1; i < 4; i++) { const t = i / 4; k.line([[hx + dx * t, y0 + .2 * sc, Z1 + dz * t + .02], [hx + dx * t, y1 - .2 * sc, Z1 + dz * t + .02]], 2.6); } }
    for (const q of [-.62, .74]) for (const h of [.52, 1.5]) k.ball(sx + q * sc, fl + h * sc, Z1 - .02, .045 * sc, C.stone, { seg: 6, n: 4 });
    // 烟囱：一截直的，一个弯，戴顶小帽
    { const cx = sx - .40 * sc, y = fl + 1.85 * sc, z = sz - .25 * sc; k.lathe(cx, y, z, [[.30 * sc, 0], [.30 * sc, .10 * sc], [.20 * sc, .12 * sc], [.20 * sc, .86 * sc]], 12, C.roof, { rings: [[1, 2.4]] }); k.lathe(cx, y + .5 * sc, z, [[.235 * sc, 0], [.235 * sc, .1 * sc]], 12, C.stone, { rings: [[0, 2], [1, 2]] }); k.lathe(cx, y + .98 * sc, z, [[.38 * sc, 0], [.02, .22 * sc]], 12, C.dark, { rings: [[0, 2.6]] }); k.tube([[cx, y + .8 * sc, z], [cx, y + 1.0 * sc, z]], .05 * sc, C.dark); w.chim = [cx, y + 1.25 * sc, z]; }
    w.mouth = [sx + .06 * sc, fl + .95 * sc, Z1 + .1]; w.fl = fl;
    const add = (ge, m, o) => { const e = new THREE.Mesh(ge, m); e.frustumCulled = false; e.renderOrder = o; g.add(e); return e; };
    const x = { uRise: { value: 1 }, uDraw: { value: 1 } }; add(k.merged(), E.fill(), 1); add(k.geometry('round'), E.hull(), 2); add(lineGeometry(k.lines, { order: false }), E.line({}, { uDraw: { value: 1 } }), 6);
    // 火苗三张，抽帧换
    w.fire = [0, 1, 2].map((q) => { const f = new Kit(50 + q), n = 5, G = new THREE.Group(); f.jit = 0; for (let i = 0; i < n; i++) { const a = (i - 2) * .155 * sc, h = (.40 + f.R() * .38 - Math.abs(i - 2) * .07) * sc, b = .105 * sc, lean = (f.R() - .5) * .16 * sc; if (i) continue; const top = []; for (let j = 0; j <= 8; j++) top.push([(j / 4 - 1) * .33 * sc + (j % 2 ? (f.R() - .5) * .08 * sc : 0), (j % 2 ? .40 + f.R() * .24 - Math.abs(j - 4) * .05 : .15 + .05 * f.R()) * sc, .04]); for (let j = 0; j < 8; j++) f.quad([top[j][0], 0, .04], [top[j + 1][0], 0, .04], top[j + 1], top[j], C.paper, { win: 1 }); f.line([[-.33 * sc, 0, .05], ...top, [.33 * sc, 0, .05]], 3); f.line([[-.1 * sc, .06 * sc, .06], [-.03 * sc, .2 * sc, .06], [.04 * sc, .07 * sc, .06]], 1.8); } this.addKit(f, G, this.fig, 12); G.position.set(sx + .06 * sc, fl + .66 * sc, Z1 + .09); g.add(G); return G; });
    const pf = new Kit(4); pf.ball(0, 0, 0, .5, C.snow, { seg: 10, n: 7 }); w.puff = [0, 1, 2, 3].map(() => { const G = new THREE.Group(); this.addKit(pf, G, this.fig, 6); g.add(G); return G; });
    // 九个来源：钉在柜子上，平时被黄纸条挡着；假的那条掉了才露出来
    const src = new Kit(61); src.jit = .04; const wd = name === 'wide', cw = wd ? 2.0 : 1.12, chh = wd ? 1.28 : .80;
    const nCards=production?0:9;
    for (let i = 0; i < nCards; i++) {
      const q = wd ? i % 5 : i % 3, r = wd ? i / 5 | 0 : i / 3 | 0, X = wd ? -9.6 + q * 2.35 + r * 1.1 : -2.75 + q * 1.42, Y = wd ? -2.2 - r * 1.5 : -1.60 - r * .94, a = (src.R() - .5) * .22, U = [Math.cos(a), Math.sin(a), 0], V = [-Math.sin(a), Math.cos(a), 0], z = -3.0 + i * .02;
      src.panel([X, Y, z], U, V, cw, chh, C.paper, { lw: 2.6, win: 1 });
      const at = (u, v) => [X + U[0] * u * cw + V[0] * v * chh, Y + U[1] * u * cw + V[1] * v * chh, z + .05]; src.line([at(-.36, .24), at(.1, .25)], 5); for (let l = 0; l < 3; l++) src.line([at(-.36, .02 - l * .17), at(.36 - (l === 2 ? .3 : 0), .03 - l * .17)], 1.7);
      if(!production)src.line([at(.14, -.24), at(.24, -.38), at(.46, -.04)], 4.4); src.line([at(0, .60), at(.02, .42)], 5);
    }
    w.srcG = new THREE.Group(); if(nCards>0)this.addKit(src, w.srcG, this.fig, 1); g.add(w.srcG);
    if(production)w.archive=makeArchive(E,L,name,g);
    return this.cache[name] = w;
  }
  jag(y) { return (this.nz(y * .043, .31) - .5) * 1.5 + (this.nz(y * .23, .77) - .5) * .34 + (this.nz(y * 1.1, .13) - .5) * .10; }

  update(cam, p, t, name) {
    const w = this.build(name), L = w.L, u = w.u, E = this.E, G = E.u, tick = Math.floor(t * 8), T8 = tick / 8;
    if(production)updateArchive(w.archive,p,t);
    if(production&&w.storyVersion!==story.version){const oldHot=w.left.u.uText.value,oldDoc=w.doc.u.uText.value,h=sheetTexture(L,true),d=sheetTexture(L,false);w.left.u.uText.value=w.flap.u.uText.value=w.peel.u.uText.value=h;w.doc.u.uText.value=d;oldHot.dispose();oldDoc.dispose();w.storyVersion=story.version;}
    if (this.on !== w) { if (this.on) this.scene.remove(this.on.g); this.scene.add(w.g); this.on = w; }
    G.uRise.value = 1; G.uPaint.value = 1; G.uNight.value = 1; G.uHatch.value = 1; G.uShadowOn.value = 0; G.uDraw.value = 1; G.uDrawn.value = 1; G.uHullShow.value = 1; G.uHullBack.value = .03; G.uFlood.value = 1;
    const flare0 = ss(p, VT.burn - .012, VT.burn + .008) * (1 - ss(p, .945, .99)), flick = 1 + (tick % 3) * .03; G.uLamp.value[0].set(w.mouth[0], w.mouth[1] + .8, 3.4, (production?2.55:4.6 + 3 * flare0) * flick); G.uLamp.value[1].set(-1.5, 7, 6, production?8.2:11); G.uLamp.value[2].w = G.uLamp.value[3].w = 0;
    if(production){const [x,y,z]=w.archive.lamp;G.uLamp.value[2].set(x,y-.38,z+1.2,5.5);const [dx,dy,dz]=w.archive.desk;G.uLamp.value[3].set(dx,dy+2.1,dz+1.15,4.7);G.uLamp.value[1].set(-.5,6.4,4.8,6.9);
      const f=this.inspector,wide=name==='wide',peek=story.sources.length?ss(p,.23,.34)*(1-ss(p,.50,.58)):0;
      f.root.position.set(dx+(wide?1.62:.95),-4.10,dz+1.0);f.root.rotation.set(0,-2.31,0);f.root.scale.setScalar(wide?.99:.80);
      const phase=Math.sin(t*1.15)*.035;f.pose({L:[-.28,.84,.39],R:[.22,.80+.28*peek,.42+.06*peek],turn:.06+.06*Math.sin(t*.55),nod:.21+.19*peek+.045*Math.sin(t*.90),cock:.06*peek,lean:.11+.09*peek,tilt:phase,fl:[-.20,.025,.07],fr:[.21,.03,.10]});
      f.root.updateMatrixWorld(true);const hand=f.hR.getWorldPosition(new THREE.Vector3()),[lx,ly,lz]=w.archive.loupeRest;
      w.archive.loupe.position.set(mix(lx,hand.x,peek),mix(ly,hand.y,peek),mix(lz,hand.z,peek));
      w.archive.loupe.rotation.set(mix(-Math.PI/2,-.48,peek),-2.28*peek,mix(-.2,-.22,peek));w.archive.loupe.scale.setScalar(wide?.70:.58);
    }
    // 撕：前沿从顶上走到底
    const tear = seg(p, production?.155:.13, production?.32:.31); u.uTearY.value = mix(L.y1 + .2, L.y0 - 4.2, tear * tear * .35 + tear * .65); u.uGap.value = production?(name==='wide'?1.42:1.02):name === 'wide' ? 2.1 : mix(1.35, .55, ss(p, .52, .64));
    const pl = seg(p, production?.235:.19, production?.39:.40); w.peel.u.uPeel.value = pl; w.peel.visible = pl < 1; w.srcG.visible = p > (production?.48:.66);
    u.uPrint.value = seg(p, .004, .05);
    // 缝：23 针
    const HIT = production?.602:VT.hit, N = this.N, actual=production?Math.min(N,archiveConfirmed()):N;
    // One physical stitch per confirmed claim (bounded to the visible span).
    // A partially checked dossier cannot show the whole torn seam as repaired.
    const portion=production?(story.factCount>0?archiveConfirmed()/story.factCount:0):1, bottom=mix(L.sy[0],L.sy[1],portion);
    const st=seg(p, .36, production?.57:.62)*actual,done=Math.floor(st),fr=st-done;
    const yk=i=>mix(L.sy[0],bottom,production?(i+.5)/Math.max(1,actual):i/Math.max(1,actual-1));
    const front=st<=0?30:mix(L.sy[0]+1.2,bottom-.3,clamp(st/Math.max(1,actual))); u.uSewY.value=front-.3;
    const o = (y) => { const q = clamp((y - u.uTearY.value) / 3.4); return q * q * (3 - 2 * q); }, gap = (y) => { const s = clamp((y - u.uSewY.value) / 1.3), z = s * s * (3 - 2 * s); return o(y) * mix(u.uGap.value, u.uSlit.value, z); }, tx = (y) => L.m * y + L.c + this.jag(y);
    const A = this.tg.attributes.iA.array, B = this.tg.attributes.iB.array, P = this.tg.attributes.iP.array, put = (i, a, b) => { A.set(a, i * 3); B.set(b, i * 3); const l = Math.max(.001, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); P[i * 4] = 0; P[i * 4 + 1] = l; P[i * 4 + 2] = l; }, hid = [0, 0, -400];
    const h = production?(name==='wide'?.32:.24):name === 'wide' ? .52 : .33;
    for (let i = 0; i < N; i++) { const y = yk(i); if (i >= done) { put(i, hid, hid); continue; } const x = tx(y), g = gap(y) / 2, z = .22 + .75 * (g / u.uGap.value), sl = (i % 2 ? .13 : -.10); put(i, [x - g - h, y + sl, z], [x + g + h, y - sl, z]); }
    // 吊着坐板的小人跟着针往下走
    const sy = clamp(front - .2, L.sy[1] - .5, production?L.sy[0]+.7:7.4), inn = ss(p, .30, .38), back = name === 'wide' ? ss(p, .90, .97) : 0, out = ss(p, production?.565:.63, production?.596:.72) * (1 - back), ry = back > 0 ? mix(11, name === 'wide' ? -1.75 : -1.95, backOut(back, .6)) : mix(sy + 6 * (1 - inn), 11, out), rx = back > 0 ? (name === 'wide' ? 3.7 : 1.0) : tx(clamp(ry, -3, 7)) + (name === 'wide' ? .1 : 0) + Math.sin(T8 * 1.7) * .06, side = (done % 2 ? 1 : -1), sw = side * mix(-1, 1, clamp(fr * 1.6));
    this.sew.position.set(rx, ry - .55 * L.fig, 1.55); this.sew.scale.setScalar(L.fig); this.sew.rotation.z = Math.sin(T8 * 2.1) * .05; this.sew.visible = this.needle.visible = actual>0 && inn > 0 && out < 1;
    const hx = sw * .42; this.fig.root.position.set(0, -.44, 0); this.fig.pose({ L: [hx - .30, .86, .48], R: [hx + .26, .98, .46], elbow: .12, fl: [-.2, .10, .42], fr: [.2, .10 + .05 * Math.sin(T8 * 6), .42], flr: -.3, frr: -.3, turn: sw * .35, nod: .12, tilt: -sw * .06, hop: 0 });
    this.needle.position.set(rx + hx * L.fig, ry + (-.55 + .50) * L.fig, 2.12); this.needle.rotation.set(.1, 0, -1.35 * 1 + sw * .22 + Math.PI * (side < 0 ? 1 : 0) * 0); this.needle.scale.setScalar(L.fig * .82);
    if(production){this.sew.visible=false;this.needle.visible=false;}
    // 吊绳两根，尾线一根
    const n0 = N; put(n0, [rx - .42 * L.fig, ry - .55 * L.fig, 1.55], [rx - .1, ry + 9, 1.4]); put(n0 + 1, [rx + .42 * L.fig, ry - .55 * L.fig, 1.55], [rx + .1, ry + 9, 1.4]);
    const li = Math.max(0, done - 1), ly = yk(li), e0 = [tx(ly) + (li % 2 ? -1 : 1) * 0 + gap(ly) / 2 + h, ly - (li % 2 ? .13 : -.10), .3], e1 = [rx + (hx - .75) * L.fig, ry - .1, 2.1]; let pv = e0; for (let i = 1; i <= 10; i++) { const q = i / 10, a = [mix(e0[0], e1[0], q), mix(e0[1], e1[1], q) - Math.sin(q * Math.PI) * .55, mix(e0[2], e1[2], q)]; done > 0 && this.sew.visible && out < .02 && !back ? put(n0 + 1 + i, pv, a) : put(n0 + 1 + i, hid, hid); pv = a; }
    if (!this.sew.visible||actual===0) { put(n0, hid, hid); put(n0 + 1, hid, hid); } put(n0 + 12, hid, hid); put(n0 + 13, hid, hid);
    for (const a of ['iA', 'iB', 'iP']) this.tg.attributes[a].needsUpdate = true;
    // 盖章：从左下跳起来，抱着章，全身压上去；抬起来停一下让人读字，再跳开
    const [px, py] = L.stamp, S = L.stamp[2] / 2.6, dn = seg(p, production?.565:.632, HIT), lift = backOut(seg(p, HIT + .008, HIT + .028), 1.2), off = seg(p, HIT + (production?.038:.062), HIT + (production?.064:.10)), hit = p >= HIT;
    const validStamp=!production||actual>0;u.uStamp.value = validStamp&&hit ? 1 : 0;
    const d3 = Math.pow(dn, 3.2), wide = name === 'wide'; this.stamp.visible = validStamp && dn > 0 && (production||off < 1);
    const hx2 = wide ? 4.6 : 2.6, sx2 = hit ? px - lift * (wide ? 1.5 : .72) * S - off * hx2 * 1.4 : px - (1 - dn) * hx2, sy2 = hit ? py + lift * .35 * S + Math.sin(off * 2.4) * 1.2 - off * off * 4.5 : py - (1 - dn) * 2.4 + Math.sin(dn * Math.PI) * 3.4, sz2 = hit ? .30 + lift * 1.7 * S + off * 2 : .30 + (1 - d3) * 4.2 * S;
    const cock = hit ? lift * .30 : (1 - d3) * .8, sq = hit && lift < .4 ? 1 - lift * 2.5 : 0; this.stamp.position.set(sx2, sy2, sz2); this.stamp.rotation.set(Math.PI / 2 - cock, 0, .16 * (1 - (hit ? off : 1 - d3)), 'ZXY'); this.stamp.scale.set(S, S * (1 - .16 * sq), S);
    if(production){
      // The inspector's wood stamp descends onto the physical desk. A match
      // adds an ink-impression to the dossier; no miniature flies onto paper.
      const [dx,dy,dz]=w.archive.desk,travel=1-dn;
      this.stamp.position.set(dx-.26,dy+.19+.193*S+(hit?.14*lift*(1-off):.46*travel),dz-.25);
      this.stamp.rotation.set(0,0,.07*travel);this.boss.root.visible=false;
    }
    // 他挂在章柄后头：身子横着，脚朝外甩
    const kick = hit ? .25 * Math.sin(T8 * 11) * (1 - sq) : 0, bo = this.boss; bo.root.position.set(0, 1.55, -.30 + .1 * sq); bo.root.rotation.set(-1.18 + .38 * sq - cock * .4, 0, 0); bo.root.scale.setScalar(1.5);
    bo.pose({ L: [-.24, .92, .62], R: [.24, .92, .62], elbow: .34, ez: .1, fl: [-.24, -.05 + kick, -.55 - .2 * sq], fr: [.24, .10 - kick, -.40 - .3 * sq], flr: 1.0, frr: .8, hop: 0, nod: -.55 + .3 * sq, turn: .75, sq: .22 * sq });
    // 掉下去
    const fa = seg(p, VT.fall, VT.burn), f2 = fa * fa; u.uFlap.value = ss(p, VT.fall - .04, VT.fall - .005); const pv3 = u.uPivot.value; w.flap.u.uFall.value.set(-f2 * 2.3 - .10 * ss(p, VT.fall - .04, VT.fall), (w.mouth[0] - pv3.x) * (1 - (1 - fa) * (1 - fa)), Math.sin(fa * Math.PI) * 1.1 + (w.mouth[1] - pv3.y) * f2, p > VT.fall - .04 ? Math.max(.0001, fa) : -99); w.flap.u.uBurn.value = seg(p, VT.burn - .02, VT.burn + .012); w.flap.visible = !production && p < VT.burn + .012; w.flap.renderOrder = fa > 0 ? 11 : 3;
    const flare = production?0:ss(p, VT.burn - .012, VT.burn + .008) * (1 - ss(p, .945, .99)); w.fire.forEach((f, i) => { f.visible = i === tick % 3; f.scale.set(1 + flare * .7, .95 + flare * 1.9, 1); });
    const ck = L.cam(p); if (!production&&name === 'tall') { const q = Math.max(0, cam.aspect - .46) * ss(p, .2, .34); ck[1] += q * .6; ck[3] *= 1 + q * 1.25; }
    w.puff.forEach((q, i) => { const v = (T8 * .16 + i / 4) % 1; q.position.set(w.chim[0] + v * v * .9 * L.stove[1], w.chim[1] + v * 1.5 * L.stove[1], w.chim[2]); q.scale.setScalar(L.stove[1] * (.18 + v * .5 + flare * .35) * (1 - ss(v, .7, 1)) + .001); });
    aim(cam, ck, .6, t); cam.near = 1; cam.far = 80;
    const sk = !production&&hit ? Math.max(0, 1 - (p - HIT) / .03) : 0; if (sk > 0) { cam.position.x += Math.sin(p * 4000) * .16 * sk; cam.position.y += Math.cos(p * 5300) * .14 * sk; cam.updateMatrixWorld(); } cam.updateProjectionMatrix();
    this.scene.updateMatrixWorld(true);
  }
}
