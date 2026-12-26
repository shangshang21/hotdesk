// 公用画风：平涂 + 排线 + 沸腾的墨线。整条街共用这一套，房子只管给形状和颜色。
//
// 做法来源（只学做法，代码自己写）：
//   色阶边界叠笔触噪声、暗部不压黑——AI-All-Round-Bench《秋庭观星画室》
//   反壳描边——threejsresources.com/guides/toon-shading-outlines
// 线稿和实体共用同一个 rise()：同一个顶点，躺着时在纸上，站起来就在街上。

export const COMMON = /* glsl */`
precision highp float;
uniform float uRise;      // 0 躺在纸上，1 站起来
uniform float uFrame;     // 沸腾帧号，一秒跳八次
uniform vec2  uRes;       // 画布像素
uniform float uPx;        // 一个“设计像素”等于多少画布像素
const float KX = .36, KY = .27;   // 纸上斜画法：越靠后越往右上
float backOut(float t){ t = clamp(t,0.,1.); float s = 1.35; float u = t-1.; return 1. + (s+1.)*u*u*u + s*u*u; }
// k.x 起身先后（0 先 1 后），zb 这件东西脚下那条折线的 z
vec3 rise(vec3 p, float delay, float zb){
  float r0 = uRise*1.7 - delay*.7, r = clamp(r0, 0., 1.);
  float e = r*r*(3.-2.*r);
  float ov = max(r0-1.,0.); float a = (e + .085*sin(ov*24.)*exp(-ov*7.5))*1.5707963;   // 立直以后像弹簧片一样晃两下
  float d = backOut(clamp((r-.26)/.50, 0., 1.));                      // 折到一半，厚度才撑开
  float bz = smoothstep(0.,1.,r);
  vec3 Y = vec3(0., sin(a), -cos(a));
  vec3 N = vec3(0., cos(a),  sin(a));
  float z = p.z - zb;
  vec3 Z = (1.-d)*(vec3(-KX,0.,0.) - KY*Y) + mix(.05, 1., d)*N;
  vec3 base = vec3(p.x - KX*zb*(1.-bz), 0., mix(KY*zb, zb, bz));
  return base + p.y*Y + z*Z + N*(1.-d)*(.32+.05*max(zb,0.));   // 躺着时靠前的压在上面
}
`;

export const NOISE = /* glsl */`
uniform sampler2D uNoise;   // R 云状  G 笔触  B 纸粒  A 细点
`;

// ---------- 实体 ----------
export const fillVS = /* glsl */`
${COMMON}
uniform mat4 uShadowM;
#ifdef DYN
uniform vec2 uObj;          // 起身先后、折线 z
#endif
attribute vec3 color;
attribute vec4 aK;          // 起身先后、折线 z、手绘暗处、亮窗
attribute vec2 aUv;
varying vec3 vC, vN, vW, vL;
varying vec4 vK, vS;
varying vec2 vUv2;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vL = w.xyz;
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj; vL = position*1.6;
  #endif
  w.xyz = rise(w.xyz, o.x, o.y);
  vW = w.xyz; vC = color; vK = aK; vUv2 = aUv;
  vN = normalize(mat3(modelMatrix)*normal);
  vS = uShadowM*w;
  gl_Position = projectionMatrix*viewMatrix*w;
}`;

export const TONE = /* glsl */`
uniform sampler2D uShadow;
uniform sampler2D uDecal;
uniform vec3 uInk, uPaper;
uniform float uPaint;       // 上色：0 白纸，1 画完
uniform float uNight;       // 夜色
uniform vec4 uLamp[4];      // 灯：位置、半径（0 不亮）
uniform vec3 uMoon;
uniform float uHatch, uFlash;
uniform float uShadowOn, uDrawn;
float nz(vec2 p){ return texture2D(uNoise, p).r; }

// 排线：沿固定斜面切物体，线就粘在物体上；间距按屏幕像素挑档，远近一样密
float hatch(vec3 p, vec3 dir, float dens, float amt){
  float s = dot(p, dir);
  float fw = max(fwidth(s), 1e-5);
  float want = uPx*dens*fw;
  float lv = log2(want); float f0 = exp2(floor(lv)); float bl = fract(lv);
  vec2 q = vec2(dot(p, vec3(dir.y,-dir.x,dir.z*.3)), s);
  float wob = (nz(q*.045 + uFrame*.37)-.5)*.9;
  float brk = texture2D(uNoise, vec2(q.x*.12, q.y*.021) + uFrame*.113).g;
  float a = abs(fract(s/(f0*2.)+wob*.35)-.5)*2.*(f0*2.)/fw*.5;
  float b = abs(fract(s/(f0*2.)+wob*.35+.5)-.5)*2.*(f0*2.)/fw*.5;
  float w = uPx*(.55+amt*1.5)*(.55+brk*.95);
  float la = 1.-smoothstep(w-.8, w+.8, a);
  float lb = (1.-smoothstep(w-.8, w+.8, b))*(1.-smoothstep(.35,.95,bl));
  return max(la, lb)*step(.2,brk+amt*.35);
}
float shadowAt(vec4 s, float bias){
  if(uShadowOn<.5) return 0.;
  vec3 q = s.xyz/s.w*.5+.5;
  if(q.x<.002||q.y<.002||q.x>.998||q.y>.998||q.z>1.) return 0.;
  vec2 j = (vec2(nz(q.xy*3.1+uFrame*.21), nz(q.yx*3.7+uFrame*.17))-.5)*.006;
  float v = 0.; vec2 e = vec2(.0007,0.);
  v += step(texture2D(uShadow,q.xy+j+e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j+e.yx).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.yx).r+bias, q.z);
  return smoothstep(.3,.7,v*.25);
}
float lampAt(vec3 w, vec3 n, float j){
  float m = 0.;
  for(int i=0;i<4;i++){
    vec4 L = uLamp[i]; if(L.w<.01) continue;
    vec3 d = L.xyz-w; float r = length(d);
    float f = 1.-smoothstep(L.w-.12, L.w+.02, r + j*.9);
    m = max(m, f*smoothstep(-.12,.02,dot(n,d/r)));
  }
  return m;
}
vec3 grain(vec3 c){
  vec2 g = gl_FragCoord.xy/uPx;
  float a = texture2D(uNoise, g/300.).b, b = texture2D(uNoise, g/900.).r;
  return c*(1.-(a-.5)*.11-(b-.5)*.07);
}
vec3 nightTint(vec3 c){ float l = dot(c,vec3(.3,.55,.15)); return mix(c, mix(vec3(l),c,.7)*vec3(.44,.64,.65)+vec3(.0,.012,.016), uNight); }
`;

export const fillFS = /* glsl */`
${COMMON}
${NOISE}
${TONE}
varying vec3 vC, vN, vW, vL;
varying vec4 vK, vS;
varying vec2 vUv2;
#ifdef CLIP
uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vW.y>uClipY) discard;
  #endif
  vec3 n = normalize(vN);
  float j = nz(vL.xy*.16+vL.z*.11+uFrame*.07)-.5;
  float j2 = texture2D(uNoise, vec2(vL.x+vL.z,vL.y)*.11).g-.5;
  float ndl = dot(n, uMoon);
  float up = smoothstep(.55,1.,uRise);
  float sh = shadowAt(vS, .0022);
  float lit = smoothstep(.0,.09, ndl + (j+j2)*.16)*(1.-sh);
  float lamp = lampAt(vW, n, j)*uNight;
  float D = max((1.-lit)*.62*mix(.55,1.,up), 0.) + vK.z*.75;
  D *= mix(1.,.45,lamp);
  vec3 base = vC;
  // 印在表面上的字和图
  float dc = 0.;
  if(vUv2.x>-.5){ dc = texture2D(uDecal, vUv2).r*smoothstep(0.,.08,(uDrawn-.72)*3.6-(vL.x*.05+.3)+(nz(vL.xy*.9)-.5)*.3); }
  vec3 c = nightTint(base);
  c = mix(c, base, lamp*.96);
  c = mix(c, base, vK.w);
  c *= mix(1., .80, smoothstep(.42,.5,D+j*.1)*(1.-vK.w));
  // 上色像水彩漫上来，边上积一道深的
  float front = uPaint*21. - (vL.y + 5.) + (nz(vL.xz*.09+vL.y*.07)-.5)*5.;
  #ifdef DYN
  front = uPaint*17.-2.;
  #endif
  float pm = smoothstep(0.,.12,front);
  c = mix(uPaper, c, pm);
  c = mix(c, uInk, .35*pm*(1.-smoothstep(0.,.5,front)));
  c = mix(c, uInk, dc);
  float h1 = hatch(vL, vec3(.62,.70,.35), 6.2, smoothstep(.3,1.,D)*.8)*smoothstep(.34,.40,D+j*.16);
  float h2 = hatch(vL, vec3(-.55,.72,.42), 7.0, .35)*smoothstep(.80,.86,D+j*.16);
  float hk = max(h1,h2)*uHatch*(1.-vK.w);
  c = mix(c, uInk, hk*.86);
  if(uFlash>.5) c = mix(uPaper*1.06, uInk, max(dc, hk*.86));
  gl_FragColor = vec4(grain(c),1.);
}`;

// ---------- 圆东西的外轮廓：反壳 ----------
export const hullVS = /* glsl */`
${COMMON}
${NOISE}
#ifdef DYN
uniform vec2 uObj;
#endif
uniform float uHullPx, uHullBack;
attribute vec4 aK;
varying vec3 vL;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vec3 n = normalize(mat3(modelMatrix)*normal);
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj;
  #endif
  vL = w.xyz;
  vec3 a = rise(w.xyz, o.x, o.y), b = rise(w.xyz+n*.02, o.x, o.y);
  vec4 ca = projectionMatrix*viewMatrix*vec4(a,1.), cb = projectionMatrix*viewMatrix*vec4(b,1.);
  vec2 d = cb.xy/cb.w-ca.xy/ca.w; d *= uRes; float l = length(d); d = l>1e-6? d/l : vec2(0.);
  float nn = textureLod(uNoise, w.xy*.31+w.z*.17+uFrame*.23, 0.).r;
  float px = uHullPx*uPx*(.55+nn*.95)*clamp(pow(13./ca.w,.35),.55,1.9);
  ca.xy += d*px*2./uRes*ca.w;
  float hb=uHullBack;
  #ifdef DYN
  hb=min(hb,.04);
  #endif
  float ew=ca.w+hb; ca.z=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*ca.w;
  gl_Position = ca;
}`;
export const hullFS = /* glsl */`
precision highp float;
uniform vec3 uInk; uniform float uHullShow;
varying vec3 vL;
void main(){ if(uHullShow<.01) discard; gl_FragColor = vec4(uInk,1.); }`;

// ---------- 墨线：每段一个实例，屏幕上铺成一条带子 ----------
export const lineVS = /* glsl */`
${COMMON}
${NOISE}
uniform float uDraw;        // 0..1 画到哪了
uniform float uBoil, uMis, uWide, uBias;
#ifdef DYN
uniform vec2 uObj;
#endif
attribute vec3 iA, iB;
attribute vec4 iP;          // 笔画内起止长度、总长、种子
attribute vec4 iQ;          // 粗细、起身先后、折线 z、夜里变白
attribute vec3 iT;          // 起笔、收笔、另一头的起身先后
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy;
#endif
float n1(float x, float s){ return textureLod(uNoise, vec2(x*.071, s), 0.).r-.5; }
void main(){
  float q = clamp((uDraw-iT.x)/max(iT.y-iT.x,1e-5),0.,1.);
  vec4 bad = vec4(2.,2.,2.,1.);
  float lim = q*iP.z;
  if(q<=0.||iP.x>lim){ gl_Position = bad; return; }
  #ifdef DYN
  vec4 a = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iA,1.)).xyz,uObj.x,uObj.y),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iB,1.)).xyz,uObj.x,uObj.y),1.);
  #else
  vec4 a = projectionMatrix*viewMatrix*vec4(rise(iA,iQ.y,iQ.z),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise(iB,iT.z,iQ.z),1.);
  #endif
  float nr = .12;
  if(a.w<nr&&b.w<nr){ gl_Position = bad; return; }
  float ta=0., tb=1.;
  if(a.w<nr) ta=(nr-a.w)/(b.w-a.w); if(b.w<nr) tb=(nr-a.w)/(b.w-a.w);
  vec4 a2=mix(a,b,ta), b2=mix(a,b,tb);
  vec2 sa=a2.xy/a2.w*uRes*.5, sb=b2.xy/b2.w*uRes*.5;
  vec2 d=sb-sa; float L=max(length(d),.001); d/=L; vec2 nn=vec2(-d.y,d.x);
  float seed=iP.w;
  // 起笔收笔都多出去一点，像手快画过了头
  float os=0.,oe=0.;
  if(iP.x<=.0001) os=uPx*(1.5+5.*fract(seed*7.31));
  if(iP.y>=iP.z-.0001) oe=uPx*(1.5+6.*fract(seed*3.17));
  float len01=(iP.y-iP.x)/iP.z;
  float t=position.x;
  float tEnd=min(1., (lim-iP.x)/max(iP.y-iP.x,1e-5));
  t=mix(-os/L, tEnd<1.?tEnd:1.+oe/L, t);
  float u=mix(iP.x,iP.y,clamp(mix(ta,tb,t),-.2,1.2));
  float amp=min(uPx*2.6, L/len01*.022+uPx*.25);
  float wob=n1(u*1.6+seed*31., seed*5.7)*2.2 + n1(u*4.3+seed*11., seed*9.1+uFrame*.173)*uBoil*1.5;
  float e=u/iP.z;
  float press=.38+.62*smoothstep(-.02,.10,e)*(1.-smoothstep(.86,1.04,e));
  #ifdef CORD
  press=1.;
  #endif
  press*=.72+.75*(n1(u*2.1+seed*3., seed*2.3+uFrame*.091)+.5);
  float s2=mix(a2.w,b2.w,.5);
  float wd=iQ.x*uWide*uPx*press*clamp(pow(13./s2,.38),.45,2.2);
  wd=max(wd,.9);
  float pad=1.;
  vec2 p=mix(sa,sb,t)+nn*(wob*amp+position.y*(wd*.5+pad))+vec2(1.5,-1.2)*uPx*uMis;
  float tc=t*a2.w/max(b2.w+t*(a2.w-b2.w),1e-4);
  vec4 c=mix(a2,b2,clamp(tc,0.,1.));
  // 往镜头方向挪几厘米（世界单位），线就压在自己的面上，又不会穿到前面的东西外头
  float ew=max(c.w-uBias,.05); float zz=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*c.w;
  gl_Position=vec4(p/(uRes*.5)*c.w,zz,c.w);
  #ifdef CLIP
  vWy=(modelMatrix*vec4(mix(iA,iB,clamp(t,0.,1.)),1.)).y;
  #endif
  vS=position.y*(wd*.5+pad); vPxW=wd*.5; vU=u; vChalk=iQ.w; vSeed=seed;
}`;
export const lineFS = /* glsl */`
precision highp float;
uniform vec3 uInk, uChalk; uniform float uNight, uFrame, uLineA; uniform sampler2D uNoise;
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy; uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vWy>uClipY) discard;
  #endif
  float g=texture2D(uNoise, vec2(vU*.35+vSeed, vS*.03+uFrame*.13)).g;
  float r=vPxW*(.82+g*.36);
  float a=1.-smoothstep(r-.7,r+.7,abs(vS));
  gl_FragColor=vec4(mix(uInk,uChalk,vChalk*uNight), a*uLineA);
}`;

// ---------- 纸：近处是街，折起来的那半是夜空 ----------
export const pageVS = /* glsl */`
${COMMON}
uniform mat4 uShadowM; uniform float uFold, uCrease;
varying vec3 vW; varying vec2 vP; varying vec4 vS;
void main(){
  vec2 p=position.xy;          // x 横向，y 沿纸往上（街面处等于 -z）
  float a=uFold*1.5707963;
  float over=p.y-uCrease, R=.9;
  vec3 w=vec3(p.x,0.,-p.y);
  if(over>0.){
    float arc=min(over, R*a), th=a>1e-4?arc/R:0.;
    vec3 c=vec3(p.x, a>1e-4?R*(1.-cos(th)):0., -uCrease-(a>1e-4?R*sin(th):over));
    float rest=a>1e-4?max(over-R*a,0.):0.;
    w=c+rest*vec3(0.,sin(a),-cos(a));
  }
  vW=w; vP=p; vS=uShadowM*vec4(w,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
export const pageFS = /* glsl */`
${COMMON}
${NOISE}
${TONE}
uniform vec3 uSky, uSky2, uSnow;
uniform float uFold, uCrease, uFlood, uSwirl, uTime;
uniform vec4 uEdge;     // 左 右 近边 上边
varying vec3 vW; varying vec2 vP; varying vec4 vS;
void main(){
  // 撕过的纸边
  float en=(nz(vP*.05)-.5)*1.1+(nz(vP*.31)-.5)*.28;
  float e=min(min(vP.x-uEdge.x,uEdge.y-vP.x),min(vP.y+uEdge.z,uEdge.w-vP.y))+en;
  if(e<0.) discard;
  float j=nz(vP*.13+uFrame*.05)-.5;
  bool sky=vP.y>uCrease+.7;
  float sh=shadowAt(vS,.003);
  vec3 c=uPaper;
  // 墨从折痕往两头漫
  float dist=sky? (vP.y-uCrease)*.55 : (uCrease-vP.y)*1.35;
  float fr=uFlood*(sky?124.:50.)-11.-dist-abs(vP.x)*.12+(nz(vP*.035)-.5)*9.+(nz(vP*.16)-.5)*2.4;
  float fm=smoothstep(0.,.10,fr);
  float rim=fm*(1.-smoothstep(0.,.9,fr));
  if(sky){
    // 夜空：大笔排线绕着屋顶的漏斗转
    vec2 q=vP-vec2(0.,uCrease+13.); float r=length(q)+1e-3, an=atan(q.y,q.x);
    float band=textureLod(uNoise,vec2(an*.31830988+r*.012, r*.021)+uTime*.0012*uSwirl,0.).r+ .35*textureLod(uNoise,vec2(an*.6366197, r*.06),1.).r;
    band=mix(nz(q*.028+3.)*1.0+.18, band, smoothstep(4.,15.,r));
    vec3 s=mix(uSky,uSky2,smoothstep(.70,.715,band+(nz(vP*.4)-.5)*.05));
    float fw=max(fwidth(r),1e-4); float per=.95; float ln=abs(fract((r+an*.45359)/per+ (nz(q*.03)-.5)*1.3)-.5)*per/fw;
    float bk=textureLod(uNoise, vec2(an*2.2281692, r*.043)+uFrame*.05,1.).g;
    float hl=(1.-smoothstep(uPx*.6,uPx*1.7,ln))*step(.56,bk)*smoothstep(2.,9.,r)*smoothstep(1.2,.4,fw*per*4.);
    s=mix(s,uSky2*1.24,hl*.75*uNight);
    // 月亮：一块没沾墨的纸
    vec2 mq=vP-vec2(11.9,uCrease+9.6); float mr=length(mq)+(nz(mq*.13+uFrame*.03)-.5)*.35, mw=fwidth(vP.x)*1.2;
    float md=length(mq-vec2(.75,.45))+(nz(mq*.2)-.5)*.3;
    vec3 mc=mix(uPaper,uPaper*vec3(.62,.76,.74),smoothstep(1.75,1.75+mw,md));
    mc=mix(mc,uInk,.8*smoothstep(1.7,1.8,md)*hatch(vec3(vP,0.),vec3(.62,.70,0.),6.,.4));
    s=mix(s,mc,smoothstep(1.95+mw,1.95-mw,mr)); s=mix(s,uInk,smoothstep(uPx*1.6*mw,uPx*.6*mw,abs(mr-1.95)));
    c=mix(c,s,fm);
  } else {
    float lamp=lampAt(vW,vec3(0.,1.,0.),j*1.2)*uNight;
    vec3 g=mix(uSnow, uSnow*vec3(.52,.70,.70), uNight);
    g=mix(g,uPaper,lamp);
    c=mix(c,g,fm);
    float far=smoothstep(3.,-9.,vW.z+j*3.);
    float D=sh*.62*uHatch+far*.12*uNight*(1.-lamp);
    D*=1.-lamp*.25;
    c*=1.-.16*step(.4,D)*fm;
    vec3 hp=vec3(vP.x,vP.y,0.);
    float h=hatch(hp,vec3(.80,.52,0.),6.4,.45)*smoothstep(.34,.4,D+j*.12);
    c=mix(c,uInk,h*.82*uHatch);
  }
  // 折痕
  float cr=1.-smoothstep(.0,.55,abs(vP.y-uCrease-.45)); c*=1.-.14*cr*smoothstep(0.,.15,uFold)*(1.-uNight*.4);
  if(sky) c*=1.-.07*sin(uFold*3.14159)*(1.-fm);
  c=mix(c,uInk,rim*.45);
  // 纸边露出白芯
  c=mix(c,uPaper*1.03,(1.-smoothstep(.10,.16,e))*.95);
  gl_FragColor=vec4(grain(c),1.);
}`;

export const depthFS = `precision highp float; void main(){ gl_FragColor=vec4(1.); }`;
