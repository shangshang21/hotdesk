// 热搜纸条：全场唯一烫的颜色。一个实例化网格管两千条，位置全在顶点着色器里算，是时间和进度的纯函数。
import * as THREE from 'three';
import { COMMON, NOISE } from './shaders.js';
import { rng } from './textures.js';
import { LINES, PLATFORMS } from './headlines.js';
import { C } from './palette.js';
import { production, story, prodFont } from './production-data.js';

const ROWS = 14, COLS = 2;
function paintAtlas(c) {
  const W = 1024, H = 1288, R = rng(5); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textBaseline = 'middle';
  const lines=production?Array.from({length:28},(_,i)=>i===0?{title:story.title||'待选题',platform:story.synthetic?'演示':'稿签'}:story.sources[i-1]||{title:'',platform:''}):LINES.map((title,i)=>({title,platform:PLATFORMS[i%6]}));
  lines.forEach(({title:t,platform}, i) => {
    const x = (i % COLS) * 512, y = (i / COLS | 0) * 92; g.save(); g.beginPath(); g.rect(x, y, 512, 92); g.clip(); g.translate(x + 256, y + 46); g.rotate((R() - .5) * .025);
    const p = platform || (production&&t?'来源':''); g.font = '30px '+(production?prodFont():'Bao'); const pw = g.measureText(p).width + 18; g.fillRect(-238, -25, pw, 50); g.fillStyle = '#000'; g.textAlign = 'center'; g.fillText(p, -238 + pw / 2, 2); g.fillStyle = '#fff';
    g.font = '50px '+(production?prodFont('Shou'):'Shou'); g.textAlign = 'left'; if(t)g.fillText(t, -238 + pw + 14, 3, 460 - pw);else{g.fillRect(-202,-9,140,2);g.fillRect(-202,7,220,2)} g.restore();
  });
  return c;
}
export function stripAtlas(){
  const c=paintAtlas(document.createElement('canvas'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t;
}

let _atlas; export const sharedAtlas = () => _atlas ||= stripAtlas();
export function refreshStripAtlas(){if(production&&_atlas){paintAtlas(_atlas.image);_atlas.needsUpdate=true}}
const VS = /* glsl */`
${COMMON}
${NOISE}
uniform float uTime, uRain, uSuck, uTick; uniform mat4 uCamW;
#ifndef FREE
attribute vec4 iS; attribute vec2 iH;   // 随机数；x: 第几条字  y: 0 风暴 1 贴着镜头
#else
uniform float uRow; uniform vec4 uCurl;
#endif
varying vec2 vUv; varying float vRow, vF, vBand, vDead, vDim; varying vec3 vN;
mat3 rot(vec3 a, float t){ float c=cos(t),s=sin(t),o=1.-c; return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c); }
void main(){
  vec2 q=position.xy; vUv=uv; vDead=0.; vDim=0.;  // q.x ∈ [-.5,.5]
  #ifdef FREE
  vRow=uRow; float len=1.;
  float th=q.x*uCurl.x+uCurl.y*sin(q.x*6.+uCurl.z);
  vec3 p=vec3(q.x*(1.-abs(uCurl.x)*.04), q.y*.17, (cos(q.x*uCurl.x)-1.)*(-.22)*sign(uCurl.x+.001)*abs(uCurl.x)*.6+uCurl.y*.09*sin(q.x*6.+uCurl.z));
  vec3 n=normalize(vec3(-th*.6,0.,1.));
  vec4 w=modelMatrix*vec4(p,1.); vN=normalize(mat3(modelMatrix)*n); vBand=th;
  #else
  vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w;
  float fl=uTick*.9+k1*40.;            // 抖动抽帧
  float amp=.05+.05*k3, z=amp*sin(q.x*7.+fl)+.10*(k2-.5)*4.*q.x*q.x;
  float dz=amp*7.*cos(q.x*7.+fl)+.8*(k2-.5)*q.x;
  vec3 p=vec3(q.x,q.y*.17,z), n=normalize(vec3(-dz,0.,1.)); vBand=dz;
  vec4 w;
  if(iH.y<.5){
    // 龙卷：上头宽得没边，下头收进漏斗
    float u=fract(k1+uTime*(.018+.02*k4)); float e=1.-pow(1.-u,1.18);
    float R=1.35+pow(1.-e,1.25)*(8.+30.*k2)*uSpread, h=11.3+pow(1.-e,.92)*(14.+34.*k3)+sin(k4*50.+uTime*.7)*.5;
    float in2=smoothstep(.93,1.,u); R=mix(R,.35,in2); h=mix(h,9.4,in2);
    float an=k4*6.2832+e*5.4+uTime*.05;
    vec3 c=vec3(.1+R*cos(an),h,-2.3+R*sin(an));
    float s=(1.5+1.5*k3)*mix(uBig,1.,e*e)*smoothstep(0.,.05,u)*(1.-in2*.65)*smoothstep(0.,.12,uRain*1.12-fract(k1*7.7+k3))*mix(1.,smoothstep(uClear.x,uClear.y,distance(c,cameraPosition)),step(.01,uClear.y));
    if(uFace.w>0.){ vec3 fd=uFace.xyz-cameraPosition; float q2=clamp(dot(c-cameraPosition,fd)/dot(fd,fd),0.,1.); s*=smoothstep(uFace.w*.5,uFace.w,distance(c,cameraPosition+fd*q2)); }   // 别挡住小人的脸
    vec3 ax=normalize(vec3(k2-.5,.9,k3-.5));
    mat3 M=rot(ax,-an+1.5708+(k3-.5)*1.6+sin(fl*.31)*.35)*rot(vec3(1.,0.,0.),(k2-.5)*1.5+uTime*(.2+k3*.5)*.6)*rot(vec3(0.,0.,1.),(k4-.5)*1.1);
    w=vec4(c+M*(p*s),1.); vN=M*n;
  } else {
    // 擦着镜头过去的几条，字能看清
    float asp=uRes.x/uRes.y, d=4.2+k1*7.; float hh=d*uHalf, ww=hh*asp;
    float y=fract(k2+uTime*(.022+.02*k3)+uSuck*(.35+k4*.5));
    float sd=k4<.5?-1.:1.;            // 从上头进，往两边甩出去，不压房子和字
    vec3 c=vec3(sd*(ww*mix(.05+k3*.5,1.0,y*y)+y*y*2.2)+sin(uTime*.4+k1*9.)*.2, mix(hh*1.3,-hh*.28,y), -d);
    mat3 M=rot(vec3(0.,0.,1.),(k3-.5)*1.3+sin(uTime*.5+k2*9.)*.12)*rot(normalize(vec3(.3,1.,0.)),sin(uTime*.45+k1*20.)*.55)*rot(vec3(1.,0.,0.),sin(uTime*.6+k3*20.)*.5);
    float s=(2.0+1.0*k3)*smoothstep(0.,.5,uHeroA*1.5-k1*.5);
    w=uCamW*vec4(c+M*(p*s),1.); vN=mat3(uCamW)*(M*n);
  }
  #endif
  vec4 v=viewMatrix*w; vF=dot(normalize((viewMatrix*vec4(vN,0.)).xyz),normalize(-v.xyz));
  gl_Position=projectionMatrix*v;
}`.replace('uniform mat4 uCamW;', 'uniform mat4 uCamW; uniform float uHalf, uHeroA, uBig, uSpread; uniform vec2 uClear; uniform vec4 uFace;');
// 第 2 站的纸条：跟着主角往右飞，碰上过不去的那层就停住、褪色、掉到地上
const VS2 = VS.slice(0, VS.indexOf('void main(){')) + /* glsl */`
uniform float uHx, uFloor; uniform vec3 uX; attribute vec4 iD;   // 离主角多远、死在哪一层、y、z
void main(){
  vec2 q=position.xy; vUv=uv; vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w;
  float X=iD.y<.5?uX.x:iD.y<1.5?uX.y:uX.z, x=uHx+iD.x+sin(uTime*.5+k1*20.)*.35, d=max(x-X+.35,0.);
  float open=smoothstep(-17.,-8.,x), born=smoothstep(-17.6,-15.5,x);
  vec3 c=vec3(x, iD.z*mix(.35,1.,open)+sin(x*.6+k1*9.)*.3, iD.w*mix(.3,1.,open)+cos(x*.5+k2*9.)*.3);
  float land=uFloor+.12+k3*k3*.9, y0=c.y, bounce=min(d*1.2,.5+k4*.8);
  float fall=.62*max(d-.25*k4,0.)*max(d-.25*k4,0.);
  if(d>0.){ c.x=X-.30-bounce*.9-k1*1.4*smoothstep(0.,3.,d); c.z+=(k2-.5)*1.6*smoothstep(0.,3.,d); c.y=max(y0-fall,land); }
  float down=smoothstep(0.,1.1,d), lie=1.-smoothstep(0.,.6,c.y-land), mv=1.-lie*step(.01,d);
  float fl=uTick*.9*mv+k1*40., amp=(.05+.05*k3)*mix(1.,.5,lie*down), z=amp*sin(q.x*7.+fl)+.4*(k2-.5)*q.x*q.x, dz=amp*7.*cos(q.x*7.+fl)+.8*(k2-.5)*q.x;
  vec3 p=vec3(q.x,q.y*.17,z), n=normalize(vec3(-dz,0.,1.)); vBand=dz;
  float s=(1.7+1.3*k3)*born;
  mat3 F=rot(vec3(0.,1.,0.),-.45+(k2-.5)*1.1+sin(uTime*.6+k1*30.)*.25)*rot(vec3(1.,0.,0.),(k4-.5)*1.4)*rot(vec3(0.,0.,1.),(k3-.5)*.6);
  mat3 G=rot(vec3(0.,1.,0.),(k2-.5)*5.+d*mv*.8)*rot(vec3(1.,0.,0.),mix(d*2.5*(k1-.5),-1.45,lie))*rot(vec3(0.,0.,1.),(k3-.5)*(1.+d*mv));
  vec3 a=F*(p*s), b=G*(p*s); vec4 w=vec4(c+mix(a,b,down),1.); vN=mix(F*n,G*n,down); vDead=smoothstep(.2,2.6,d); vDim=.55+.45*smoothstep(1.,-3.,iD.w);
  vec4 v=viewMatrix*w; vF=dot(normalize((viewMatrix*vec4(vN,0.)).xyz),normalize(-v.xyz)); gl_Position=projectionMatrix*v;
}`;
const FS = /* glsl */`
${COMMON}
${NOISE}
uniform sampler2D uText; uniform vec3 uHot, uInk, uMoon; uniform float uInkIt, uBlank;
varying vec2 vUv; varying float vRow, vF, vBand, vDead, vDim; varying vec3 vN;
void main(){
  vec2 q=vUv; float asp=5.9;
  float nn=texture2D(uNoise, vec2(q.x*.9+vRow*.37,q.y*.13+uFrame*.11)).r-.5;
  vec2 e2=min(q,1.-q)*vec2(asp,1.); float e=min(e2.x+nn*.10,e2.y+nn*.09);
  if(e<.015) discard;
  float fw=fwidth(vUv.y)+1e-5;                // 纸条高度的一个像素
  float wpx=min(uPx*2.1*fw,.13);
  float ed=1.-smoothstep(.015+wpx*.7,.015+wpx*1.3+fw*.6,e);
  vec3 c=uHot;
  // 背光的一段画几道排线
  float sh=(1.-uBlank)*smoothstep(.10,.16,vBand*.28*sign(vF)+nn*.1);
  float s=(q.x*asp+q.y*.8)*5.5; float ln=1.-smoothstep(.10,.2,abs(fract(s+nn*.5)-.5));
  float det=smoothstep(.10,.02,fw);
  c=mix(c,uInk,sh*ln*.75*det); c=mix(c,c*vec3(.86,.90,.6),sh*.7);
  if(vF>0.){ vec2 cell=vec2(mod(vRow,2.),floor(vRow*.5)); vec2 uv=vec2((cell.x+clamp(q.x,.01,.99))/2.,1.-(cell.y+1.-clamp(q.y,.03,.97))/14.);
    #ifdef BIG
    uv=q;
    #endif
    float t=texture2D(uText,uv).r; c=mix(c,uInk,smoothstep(.3,.65,t)*mix(.75,1.,det)*(1.-uBlank)); }
  else c*=vec3(.93,.95,.75);
  c*=mix(vec3(1.),vec3(.70,.79,.62),vDim); c=mix(c, dot(c,vec3(.33))*vec3(.62,.80,.76)*.95, vDead);
  c=mix(c,uInk,ed*(1.-smoothstep(.12,.34,fw)));
  gl_FragColor=vec4(c,1.);
}`;

export class Strips {
  constructor(E, n, heroes) {
    const R = rng(77), tex = this.tex = sharedAtlas(); this.E = E;
    this.u = { uText: { value: tex }, uHot: { value: new THREE.Vector3(...C.HOT) }, uRain: { value: 0 }, uSuck: { value: 0 }, uTick: { value: 0 }, uHeroA: { value: 0 }, uBig: { value: 1.6 }, uSpread: { value: 1 }, uClear: { value: new THREE.Vector2() }, uFace: { value: new THREE.Vector4() }, uHalf: { value: .5 }, uCamW: { value: new THREE.Matrix4() }, uInkIt: { value: 0 } };
    const base = new THREE.PlaneGeometry(1, 1, 12, 1), g = new THREE.InstancedBufferGeometry(); g.index = base.index; g.attributes.position = base.attributes.position; g.attributes.uv = base.attributes.uv;
    const N = n + heroes, S = new Float32Array(N * 4), H = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) { S.set([R(), R(), R(), R()], i * 4); H.set([i % 28, i < n ? 0 : 1], i * 2); if (i >= n) { const j = i - n; S[i * 4] = (j + .5) / heroes; S[i * 4 + 1] = (j * .618) % 1; S[i * 4 + 3] = ((j * .382) % 1); } }
    g.setAttribute('iS', new THREE.InstancedBufferAttribute(S, 4)); g.setAttribute('iH', new THREE.InstancedBufferAttribute(H, 2)); g.instanceCount = N; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    this.mesh = new THREE.Mesh(g, E.mat(VS, FS, { side: THREE.DoubleSide }, this.u)); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7;
    this.base = base;
  }
  // 横扫用的特大一条：字单独画一张大图，贴脸也不糊
  big(text) {
    const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 2048, 512); g.fillStyle = '#fff'; g.font = '300px '+(production?prodFont('Shou'):'Shou'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(production?(story.title||'待核实的稿签'):text, 1024, 270, 1960);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
    const u = { ...this.u, uText: { value: t }, uRow: { value: 0 }, uCurl: { value: new THREE.Vector4() } }, m = new THREE.Mesh(this.base, this.E.mat(VS, FS, { side: THREE.DoubleSide, depthTest: false, transparent: true, defines: { FREE: 1, BIG: 1 } }, u)); m.frustumCulled = false; m.curl = u.uCurl.value; m.renderOrder = 40; m.productionTexture=t; return m;
  }
  updateBig(m){if(!production||!m?.productionTexture)return;const t=m.productionTexture,c=t.image,g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.fillStyle='#fff';g.font='300px '+prodFont('Shou');g.textAlign='center';g.textBaseline='middle';g.fillText(story.title||'待核实的稿签',1024,270,1960);t.needsUpdate=true;}
  // 单独一条，用自己的矩阵走位
  free(row) { const u = { ...this.u, uRow: { value: row }, uCurl: { value: new THREE.Vector4(.6, .5, 0, 0) } }; const m = new THREE.Mesh(this.base, this.E.mat(VS, FS, { side: THREE.DoubleSide, defines: { FREE: 1 } }, u)); m.frustumCulled = false; m.curl = u.uCurl.value; m.renderOrder = 7; return m; }
}

export function sieveStrips(E, n, X, floor) {
  const R = rng(31), tex = sharedAtlas(), u = { uText: { value: tex }, uHot: { value: new THREE.Vector3(...C.HOT) }, uTick: { value: 0 }, uHx: { value: 0 }, uFloor: { value: floor }, uX: { value: new THREE.Vector3(...X) } };
  const base = new THREE.PlaneGeometry(1, 1, 12, 1), g = new THREE.InstancedBufferGeometry(); g.index = base.index; g.attributes.position = base.attributes.position; g.attributes.uv = base.attributes.uv;
  const S = new Float32Array(n * 4), H = new Float32Array(n * 2), D = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { S.set([R(), R(), R(), R()], i * 4); H.set([1 + i % 27, 0], i * 2); const q = i / n, k = q < .74 ? 0 : q < .94 ? 1 : 2; let y, z; do { y = (R() * 2 - 1) * 3.1; z = -3.6 + R() * 6.4; } while (Math.abs(y) < (z > -.5 ? 1.25 : .55)); D.set([(R() * 2 - 1) * (k ? 6 : 11) + (k ? 0 : 1), k, y, z], i * 4); }
  const a = (k, v, s) => g.setAttribute(k, new THREE.InstancedBufferAttribute(v, s)); a('iS', S, 4); a('iH', H, 2); a('iD', D, 4); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const mesh = new THREE.Mesh(g, E.mat(VS2, FS, { side: THREE.DoubleSide }, u)); mesh.frustumCulled = false; mesh.renderOrder = 7;
  const hu = { ...u, uBlank: { value: 0 }, uRow: { value: 0 }, uCurl: { value: new THREE.Vector4(.6, .5, 0, 0) } }, hero = new THREE.Mesh(base, E.mat(VS, FS, { side: THREE.DoubleSide, defines: { FREE: 1 } }, hu)); hero.frustumCulled = false; hero.curl = hu.uCurl.value; hero.renderOrder = 9;
  return { mesh, hero, blank: hu.uBlank, set({ hx, tick }) { u.uHx.value = hx; u.uTick.value = tick; } };
}

// 迎面撞在网上的那一片。go：0 还在远处，1 全糊上了；die：褪色、往下掉、堆在地上
const VS3 = VS.slice(0, VS.indexOf('void main(){')) + /* glsl */`
attribute vec4 iD; uniform float uGo,uDie,uBul,uFloor,uX0;
void main(){
  vec2 q=position.xy; vUv=uv; vDim=0.; vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w, s=iD.z, fl=uTick*.9+k1*40.;
  float a=clamp((uGo-(.56+.34*iD.w))/.20+1.,0.,1.), fly=1.-a, hit=smoothstep(.94,1.,a), late=clamp((uGo-(.56+.34*iD.w))/.10,0.,1.);
  float go2=step(.80,k4), thr=go2*clamp((uDie-(.10+.45*k1))/.34,0.,1.); thr*=thr;   // 五条里放过去一条，跟着主角一起钻
  float d=(1.-go2)*clamp((uDie-(.02+.42*(1.-(iD.x+3.7)/7.4)*.6+.12*k3))/.5,0.,1.), dead=step(.001,d); vDead=smoothstep(0.,.10,d);
  float amp=mix(.22,.028,hit), z=amp*sin(q.x*7.+fl), dz=amp*7.*cos(q.x*7.+fl); vBand=dz*.6; vec3 p=vec3(q.x,q.y*.17,z)*s*(1.+.30*hit*(1.-late)*(1.-dead)); vec3 n=normalize(vec3(-dz,0.,1.));
  vec3 L=rot(vec3(0.,0.,1.),(k2-.5)*1.5)*p, Ln=rot(vec3(0.,0.,1.),(k2-.5)*1.5)*n;
  vec3 ax=normalize(vec3(k2-.5,k3-.3,k4-.5)); mat3 T=rot(ax,fly*(4.+k3*6.)+d*(2.+4.*k4)+thr*(1.2+k3)); L=T*L; Ln=T*Ln;
  vec3 w0=vec3(L.z,L.y,-L.x), wn=vec3(Ln.z,Ln.y,-Ln.x);
  float y=iD.x, zz=iD.y, b=.02+max(0.,cos(y/3.7*1.5708)*cos(zz/4.1*1.5708)); float x=uX0-.62-.10*k1+b*uBul;
  vec3 c=vec3(x-fly*fly*34.-fly*3., mix(y,y*.8+sin(fly*9.+k1*6.)*1.2,fly), mix(zz,zz*.9,fly));
  c.y=max(c.y-d*d*17., uFloor+.05+.5*k2*k3); c.x-=d*(.4+1.6*k1); c.x+=thr*16.; c.yz*=1.+thr*.5;
  if(uGo<=.001) { gl_Position=vec4(2.,2.,2.,1.); return; }
  vN=wn; vec3 w=c+w0; vF=dot(wn,cameraPosition-w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
export function splatStrips(E, n, X0, floor) {
  const R = rng(91), u = { uText: { value: sharedAtlas() }, uHot: { value: new THREE.Vector3(...C.HOT) }, uTick: { value: 0 }, uGo: { value: 0 }, uDie: { value: 0 }, uBul: { value: 0 }, uFloor: { value: floor }, uX0: { value: X0 } }, base = new THREE.PlaneGeometry(1, 1, 12, 1), g = new THREE.InstancedBufferGeometry(); g.index = base.index; g.attributes.position = base.attributes.position; g.attributes.uv = base.attributes.uv;
  const S = new Float32Array(n * 4), H = new Float32Array(n * 2), D = new Float32Array(n * 4); for (let i = 0; i < n; i++) { S.set([R(), R(), R(), R()], i * 4); H.set([1 + i % 27, 0], i * 2); D.set([-3.5 + 7 * ((i * .618) % 1), -3.9 + 7.8 * ((i * .7549 + .3) % 1), 3.4 + R() * 1.8, i / n], i * 4); }
  const a = (k, v, s) => g.setAttribute(k, new THREE.InstancedBufferAttribute(v, s)); a('iS', S, 4); a('iH', H, 2); a('iD', D, 4); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const mesh = new THREE.Mesh(g, E.mat(VS3, FS, { side: THREE.DoubleSide }, u)); mesh.frustumCulled = false; mesh.renderOrder = 7; return { mesh, set(go, die, bul, tick) { u.uGo.value = go; u.uDie.value = die; u.uBul.value = bul; u.uTick.value = tick; } };
}
