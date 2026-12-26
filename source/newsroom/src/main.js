import * as THREE from 'three';
import { Engine } from './engine.js';
import { Street } from './street.js';
import { Sieve } from './sieve.js';
import { Table } from './table.js';
import { Press, slam } from './press.js';
import { Score, Player } from './sound.js';
import { Depart, DT } from './depart.js';
import { City, QT } from './city.js';
import { Spread, HTML } from './spread.js';
import { Verify } from './verify.js';
import { ST } from './stations.js';
import { clamp, seg, ss } from './rig.js';
import { production, story, updateStory } from './production-data.js';
import { refreshStripAtlas } from './strips.js';

const Q = new URLSearchParams(location.search), $ = (s) => document.querySelector(s), root = document.documentElement;
const workbench = Q.has('workbench') && !production;
if(production)root.classList.add('production-scene');
if (workbench) root.classList.add('workbench-scene');
const still = Q.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- 页面 ----------
const phr = (t) => t.replace(/[^、，。？]+[、，。？]?/g, (m) => `<span>${m}</span>`);
const main = $('main'), nav = $('nav');
const productionSpread='<div class="spread"><div class="next" aria-hidden="true"></div><article class="sheet production-sheet"><header><b>报馆 · 校样</b><span id="production-edition">今日校样 · 未发布</span></header><div class="fig" aria-hidden="true"></div><h2 id="production-paper-title"></h2><div class="production-paper-copy"><p id="production-paper-excerpt"></p><div class="production-paper-rule" aria-hidden="true"></div><button id="production-paper-open" type="button">展开这张报纸 ↗</button></div></article></div>';

for (const s of ST) {
  const el = document.createElement('section'); el.id = 's' + s.id; el.className = 'stage'; el.style.setProperty('--n', still ? s.pose.length * 1.1 : s.len); el.setAttribute('aria-label', s.alt);
  el.innerHTML = s.id === 8 ? production?productionSpread:HTML : `<div class="cap cap${s.id}">${s.id === 0 ? '<h1>' : '<p>'}${phr(s.cap)}${s.id === 0 ? '</h1>' : '</p>'}</div>`;
  main.append(el); s.el = el; const a = document.createElement('a'); a.href = '#s' + s.id; a.setAttribute('aria-label', '第 ' + s.id + ' 站：' + s.cap); a.innerHTML = '<i></i>'; nav.append(a); s.a = a;
}
if(production)$('#production-paper-open').addEventListener('click',()=>window.dispatchEvent(new CustomEvent('newsroom:open-article')));
$('main').insertAdjacentHTML('beforeend', '<div class="hint" aria-hidden="true"><svg viewBox="0 0 40 60"><path d="M20 4 C18 20 22 34 20 52 M8 40 C13 45 17 50 20 54 C24 49 28 45 33 41"/></svg></div>');

let vh = innerHeight, vw = innerWidth, tops = [];
const measure = () => { const H = main.offsetHeight; tops = ST.map(s => s.el.offsetHeight ? s.el.offsetTop : H); tops.push(H); const sp = $('.spread'); sp.style.top = Math.min(0, innerHeight - sp.offsetHeight) + 'px'; };

// 声音：默认静音，点开才下载。跟着画面进度响，不代表后台进度。
let score=null,player=null;
async function productionSound(on){
  if(on&&!player){const next=new Player();player=next;try{await next.start(new URL('sound/',import.meta.url).href)}catch(err){player=null;score=null;throw err}}
  player?.set(on);score=on?new Score(player):null;return !!on
}
function productionScore(i,p,t){score?.update({p:ST.map((_,k)=>k===i?p:k<i?1:0),on:i,slam:9,black:false,d:1},t)}
document.addEventListener('visibilitychange',()=>{if(!player?.c||!score)return;document.hidden?player.c.suspend():player.c.resume()});

// ---------- 画面 ----------
let E, st, cam, cur = -1, dprMax, dpr;
// Production is an externally driven visual director, never a timed workflow.
// A real backend scene change is the only way to enter another station.
let productionCurrent=null,productionRenderer='webgl',productionFramePending=false,productionRAF=0;
let productionClipStation=-1,productionClipLoaded=false,productionClipFailed=false,productionClipSource='',productionClipSeek=0,productionClipVariant='wide',productionClipPortraitUnavailable=new Set();
const fpsHint=Number(Q.get('fps'));
// Default to a genuinely smooth 30 Hz motion budget on capable devices.
 // Explicit ?fps=... remains a low-power capture/debug mode, not a workflow clock.
const productionTargetBudget=Number.isFinite(fpsHint)&&fpsHint>=1&&fpsHint<=60?1000/fpsHint:1000/30;
let productionWall=0,productionSlow=0,productionBudget=productionTargetBudget,productionPaused=false;
let performanceWindow=0,performanceFrames=0,productionHealthy=0;
const allowedProductionStation=i=>Number.isInteger(i)&&i>=0&&i<=8&&i!==7;
const prodOpen=[.86,.05,.12,.15,.12,.19,.18,0,.01];
const prodEnd=[.93,.31,.70,.67,.72,.36,.85,0,.995];
const prodLength=[5000,8500,9000,8500,9500,8500,7500,0,7000];
function prodTarget(i){if(i===3&&story.confirmed===0)return .53;return prodEnd[i]}
const prodStillPath=(i)=>new URL('stills/'+i+'.jpg',import.meta.url).href;
function productionPaper(i){
  const stage=ST[8].el,a=story.article||story.drafts[0];const open=i===8&&!!a?.title&&!!a?.body;
  stage.classList.toggle('production-finish',open);
  if(!open)return;
  const title=$('#production-paper-title'),lead=$('#production-paper-excerpt'),edition=$('#production-edition');
  title.textContent=a.title;lead.textContent=[...a.body].slice(0,180).join('')+(a.body.length>180?'…':'');
  edition.textContent=(story.synthetic?'合成演示 · 非真实新闻':'今日校样')+' · 未发布';
}
function showProductionData(data){
  const changed=data.snapshot?updateStory(data.snapshot):false;
  if(changed&&productionRenderer==='webgl'){refreshStripAtlas();if(st)st.strips.updateBig(st.big)}
  return changed
}
function prodRender(i,p,t){if(productionRenderer!=='webgl'||!E)return;E.u.uTime.value=t;E.u.uFrame.value=still?0:Math.floor(t*6)%3;E.u.uBoil.value=still?0:1;drawT=99;show(i,p,t,layout());root.dataset.tone=i===8?'ink':'chip'}
function setPhase(phase){const val=typeof phase==='string'?phase:'waiting';root.dataset.productionPhase=val;productionPaused=val==='paused';}
function prodTransition(){if(still)return;let wipe=$('#production-wipe');if(!wipe){wipe=document.createElement('div');wipe.id='production-wipe';wipe.setAttribute('aria-hidden','true');document.body.append(wipe)}
  wipe.getAnimations().forEach(a=>a.cancel());
  wipe.animate([{transform:'translateX(-115%) rotate(-3deg)',opacity:0},{transform:'translateX(-15%) rotate(-3deg)',opacity:.92,offset:.38},{transform:'translateX(220%) rotate(-3deg)',opacity:0}],{duration:1050,easing:'ease-in-out'});}
function showProductionScene(data={}){
  const i=Number(data.station);if(!allowedProductionStation(i))return false;
  const changed=showProductionData(data),now=performance.now(),previous=productionCurrent,switched=previous?.i!==i;
  setPhase(data.phase||'waiting');root.dataset.productionScene=String(i);
  if(switched){const from=still?prodTarget(i):prodOpen[i];productionCurrent={i,p:from,from,target:prodTarget(i),elapsed:0,time:3,last:now};productionSlow=0;if(previous)prodTransition();if(i===5)setTimeout(()=>{if(productionCurrent?.i===5&&!productionPaused)score?.sink.shot('press',0,1,1,0,true)},450)}
  else {productionCurrent.target=prodTarget(i);productionCurrent.last=now}
  productionPaper(i);if(i===8&&productionCurrent.p>.5)ST[8].el.classList.add('production-unfolded');else if(switched)ST[8].el.classList.remove('production-unfolded');
  if(productionRenderer==='clips'){productionClipScene(i);if(i===8)ST[8].el.classList.add('production-unfolded');return true}
  if(productionRenderer==='stills'){let img=$('#production-still');if(img&&!img.src.endsWith('/'+i+'.jpg'))img.src=prodStillPath(i);if(i===8)ST[8].el.classList.add('production-unfolded');return true}
  if(switched||changed||!productionRAF){
    slam.set(productionCurrent.time,9);pull.k=0;productionFramePending=true
  }
  if(!productionRAF)productionRAF=requestAnimationFrame(prodAnimate);
  return true
}
function prodAnimate(ts){
  productionRAF=requestAnimationFrame(prodAnimate);
  const cur=productionCurrent;if(!cur||productionRenderer!=='webgl'||document.hidden)return;
  const dt=Math.min(1800,Math.max(0,ts-cur.last));cur.last=ts;
  if((productionPaused||still)&&!productionFramePending)return;
  if(!productionPaused){cur.elapsed+=dt;cur.time+=dt/1000}
  const interval=ts-productionWall;if(!productionFramePending&&interval+1.6<productionBudget)return;
  const start=performance.now();productionWall=ts;
  const alpha=still?1:clamp(cur.elapsed/prodLength[cur.i]),ease=alpha*alpha*(3-2*alpha);
  cur.p=cur.from+(cur.target-cur.from)*ease;
  try{prodRender(cur.i,cur.p,cur.time);productionScore(cur.i,cur.p,cur.time)}catch(err){console.error('Production scene render failed; using original stills.',err);productionFallback();return}productionFramePending=false;
  if(cur.i===8&&cur.p>.75)ST[8].el.classList.add('production-unfolded');
  const cost=performance.now()-start;
  // Ignore the initial scene compilation; assess actual completed draws.
  if(!performanceWindow)performanceWindow=ts;
  if(!productionPaused){performanceFrames++;
    if(ts-performanceWindow>=1600){window.__fps=performanceFrames*1000/(ts-performanceWindow);performanceFrames=0;performanceWindow=ts}
  }
  const stressed=cost>Math.max(25,productionBudget*.9)||interval>Math.max(70,productionBudget*2.25);
  productionSlow=stressed?productionSlow+1:Math.max(0,productionSlow-1);
  productionHealthy=stressed?0:productionHealthy+1;
  if(productionSlow>=5&&dpr>.65){
    dpr=Math.max(.65,dpr-.15);E.size(vw,vh,dpr);productionSlow=0;productionHealthy=0
  }else if(productionSlow>=7){
    // Scale rendering rate only after pixel ratio is already at its floor.
    productionBudget=Math.min(1000,Math.max(productionTargetBudget,productionBudget*1.25));productionSlow=0;productionHealthy=0
  }else if(productionHealthy>=100&&productionBudget>productionTargetBudget){
    productionBudget=Math.max(productionTargetBudget,productionBudget*.92);productionHealthy=0
  }
}
const portraitClipStations=new Set([3,4,5]);
const preferredClipVariant=i=>innerWidth/Math.max(1,innerHeight)<=.82&&portraitClipStations.has(i)&&!productionClipPortraitUnavailable.has(i)?'portrait':'wide';
const prodClipPath=(i,variant='wide')=>new URL('clips/'+(variant==='portrait'?'portrait/':'')+i+'.mp4',import.meta.url).href;
const previewPath=(i,variant='wide')=>variant==='portrait'?new URL('stills/portrait/'+i+'.jpg',import.meta.url).href:prodStillPath(i);
function clipBadge(status){
  const label=$('#production-clip-label'),img=$('#production-clip-still');
  if(status==='ready'){label.textContent='原作3D预渲染 · 场景仅示意，稿签为本次数据';img.hidden=true;root.dataset.productionRender='clips'}
  else{label.textContent=status==='failed'?'原作示意静帧 · 本次内容见实况稿签':'原作示意静帧 · 正在载入3D片段';img.hidden=false;root.dataset.productionRender='stills'}
}
function productionClipScene(i){
  const video=$('#production-video'),img=$('#production-clip-still');if(!video||!img)return;
  const variant=preferredClipVariant(i),source=prodClipPath(i,variant);
  if(productionClipSource!==source){
    // Rotating a phone selects the authored vertical camera without
    // resetting the workflow or rewatching time already presented.
    productionClipSeek=productionClipStation===i&&Number.isFinite(video.currentTime)?video.currentTime:0;
    productionClipStation=i;productionClipSource=source;productionClipVariant=variant;
    productionClipLoaded=false;productionClipFailed=false;
    root.dataset.productionClipVariant=variant;
    img.src=previewPath(i,variant);clipBadge('loading');video.pause();video.src=source;video.playbackRate=1;video.load();
  }
  // Camera speed is authored in the new high-frame-rate source clips. Slowing
  // decoded playback would reduce the number of actual visual updates per second.
  video.playbackRate=1;
  if(productionPaused||still)video.pause();else if(!video.ended&&!productionClipFailed)video.play().catch(()=>{});
}
function installProductionClips(){
  productionRenderer='clips';root.classList.add('production-clips');root.dataset.tone='chip';
  frozen=true;fixed=true;
  const video=document.createElement('video');video.id='production-video';video.muted=true;video.defaultMuted=true;video.playsInline=true;video.preload='auto';video.setAttribute('aria-label','原作真实3D预渲染无声片段');
  const img=document.createElement('img');img.id='production-clip-still';img.alt='原作示意静帧';img.src=prodStillPath(0);
  const label=document.createElement('span');label.id='production-clip-label';label.textContent='原作示意静帧 · 正在载入3D片段';
  document.body.prepend(video,img);document.body.append(label);
  const current=()=>productionCurrent&&productionClipStation===productionCurrent.i&&video.src===productionClipSource&&(!video.currentSrc||video.currentSrc===video.src);
  const ready=()=>{if(current()&&video.readyState>=2&&!video.error){productionClipLoaded=true;productionClipFailed=false;clipBadge('ready');if(productionPaused||still)video.pause()}};
  video.addEventListener('loadedmetadata',()=>{if(current()&&productionClipSeek>0&&Number.isFinite(video.duration)){video.currentTime=Math.min(productionClipSeek,video.duration);productionClipSeek=0}});
  video.addEventListener('loadeddata',ready);video.addEventListener('playing',ready);
  img.addEventListener('error',()=>{if(productionClipVariant==='portrait'&&img.src!==prodStillPath(productionClipStation))img.src=prodStillPath(productionClipStation)});
  video.addEventListener('error',()=>{
    if(productionRenderer!=='clips'||!current()||!video.error)return;
    if(productionClipVariant==='portrait'){productionClipPortraitUnavailable.add(productionClipStation);productionClipScene(productionClipStation);return}
    productionClipFailed=true;productionClipLoaded=false;clipBadge('failed');
  });
  addEventListener('resize',()=>{if(productionCurrent)productionClipScene(productionCurrent.i)});
  // Media is purely visual; no ended/timeupdate handler can advance production.
  window.__bao={productionScene:showProductionScene,goto:(i)=>showProductionScene({station:i,phase:root.dataset.productionPhase})};
  showProductionScene({station:0,phase:'idle',snapshot:{}});
  announceProduction('clips');if(!productionClipLoaded)clipBadge('loading');
}
function announceProduction(mode){
  productionRenderer=mode;root.dataset.productionRender=mode;
  window.__ready=mode==='webgl'?'ok':mode==='clips'?'clips':'flat';
  window.dispatchEvent(new CustomEvent('newsroom:production-ready',{detail:{mode}}));
}
function productionFallback(){
  const data=productionCurrent,station=data?.i??0;
  productionRenderer='stills';cancelAnimationFrame(productionRAF);productionRAF=0;
  root.classList.add('production-fallback');
  let img=$('#production-still');if(!img){img=document.createElement('img');img.id='production-still';img.alt='原作示意静帧；实时内容以本次选题数据为准';document.body.prepend(img)}
  img.src=prodStillPath(station);
  let badge=$('#production-fallback-label');if(!badge){badge=document.createElement('span');badge.id='production-fallback-label';badge.textContent='原作示意静帧 · 本次内容见实况稿签';document.body.append(badge)}
  window.__bao={...(window.__bao||{}),productionScene:showProductionScene,goto:(i)=>showProductionScene({station:i,phase:root.dataset.productionPhase,snapshot:{...story}})};
  root.dataset.productionScene=String(station);productionPaper(station);if(station===8)ST[8].el.classList.add('production-unfolded');announceProduction('stills')
}
// 画不了三维：九张静帧加原来的字，话照样讲完
const fail = () => { if(production){productionFallback();return} if (root.classList.contains('flat')) return;
  if(workbench){
    root.classList.add('flat','workbench-fallback'); frozen = true;
    const img=document.createElement('img');img.className='workbench-still';img.alt='报馆原作静帧（WebGL不可用时的降级）';document.body.append(img);
    const change=(i)=>{if(Number.isInteger(i)&&i>=0&&i<=8){img.src='stills/'+i+'.jpg';}};
    change(+Q.get('s')||0);
    window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='newsroom:scene')change(Number(e.data.station));});
    window.__ready='flat';parent.postMessage({type:'newsroom:scene-ready',mode:'stills'},location.origin);return;
  }
 root.classList.add('flat'); frozen = true; release(); for (const s of ST) if (s.id < 8) s.el.insertAdjacentHTML('afterbegin', `<img src="stills/${s.id}.jpg" alt="${s.alt}" width="1280" height="800" loading="lazy">`); else s.el.querySelector('.fig').innerHTML = `<img src="stills/8.jpg" alt="" width="640" height="720" loading="lazy">`; root.dataset.tone = 'ink'; window.__ready = 'flat'; };
const touch = matchMedia('(pointer: coarse)').matches || Math.min(vw, vh) < 600;

function resize(force) {
  const w = innerWidth, h = Math.max(innerHeight, $('#c').clientHeight || 0); if (!force && w === vw && Math.abs(h - vh) < 130) return;
  vw = w; vh = h; E.size(w, h, dpr); cam.aspect = w / h; measure();
}
const layout = () => vw / vh > .82 ? 'wide' : 'tall';

// 唯一的进度：滚动位置，折成“第几站、站内 0 到 1”
function where(y) {
  let i = 0; const n = root.classList.contains('held') ? 6 : 8; while (i < n && y >= tops[i + 1]) i++;
  const s = ST[i], h = tops[i + 1] - tops[i];
  return [i, clamp((y - tops[i]) / h)];
}
// 站内进度。九站首尾相接，直接剪过去
const span = (i, y) => clamp((y - tops[i]) / Math.max(1, tops[i + 1] - tops[i]));
const yOf = (i, p) => tops[i] + (tops[i + 1] - tops[i]) * p;

let P = null, t0 = performance.now(), last = t0, frozen = null, drawT = 0;
const make = [0, 0, () => new Sieve(E, touch), () => new Verify(E), () => new Table(E), () => new Press(E), () => new Depart(E), () => new City(E, touch), () => new Spread(E)], sc = [];
const scene = (i) => sc[i] ||= make[i] && make[i]();
const draw = (s) => { E.r.setClearColor(s.bg ?? 0x10262A, 1); E.r.info.reset(); E.r.setRenderTarget(null); E.r.clear(); E.r.render(s.scene, cam); };
function show(i, p, t, L) {
  const u = E.u;
  if (i <= 1) {
    st ||= new Street(E, touch);
    const a = i ? 1 : p, b = i ? Math.max(1e-4, p) : 0, d = still ? 1 : clamp(Math.max(drawT / 6.2, a / .09));
    if (street !== 0) { street = 0; u.uShadowOn.value = 1; st.key = ''; u.uLineA.value = 1; }
    u.uDraw.value = d < 1 ? 1 - Math.pow(1 - d, 1.15) : 1; u.uDrawn.value = d; u.uHullShow.value = d; st.update(cam, a, b, t, L, still); draw(st);
  } else { street = 1; const s = scene(i); if (s) { s.update(cam, p, t, L, still, i === 6 ? { k: pullK(t), auto: pull.auto } : undefined); draw(s); if (i === 6) grip(s, p, pullK(t)); } }
}
let street = 0, fixed = false;
// ---------- 第 6 站的拉杆 ----------
// 没拉之前，后面两站不存在，页面就到这儿为止；拉了（或 8 秒没人动，主编来拉），路才接着往下。
const pull = { on: false, at: 0, auto: false, k: null }, PULL = 5.2; let idle = 0, honk = 0;
const pullK = (t) => pull.k ?? (pull.on ? still ? 1 : clamp((t - pull.at) / PULL) : 0);
function release(anim, auto) { if (pull.on) return; pull.on = true; pull.auto = !!auto; pull.at = anim ? clock() : -99; root.classList.remove('held'); measure(); btn.setAttribute('aria-pressed', 'true'); if (anim) { say(auto ? '主编替你拉了。车开走了，往下还有两站。' : '车开走了，往下还有两站。'); } }
const clock = () => (performance.now() - t0) / 1000, say = (x) => { $('#say').textContent = x; };
const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'lever'; btn.innerHTML = '<span>拉一下<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 2C11 12 13 20 12 31M4 22C7 25 10 28 12 31C14 28 17 25 21 21"/></svg></span>'; btn.setAttribute('aria-pressed', 'false'); ST[6].el.append(btn); btn.addEventListener('click', () => release(true));
const gv = new THREE.Vector3();
function grip(s, p, k) { const v = gv.copy(s.hand).project(cam); btn.style.transform = `translate(${((v.x + 1) / 2 * vw).toFixed(1)}px,${((1 - v.y) / 2 * vh).toFixed(1)}px)`; btn.classList.toggle('on', p > DT.wait - .02 && !k && !still); }
function waiting(dt, y) { // 到了门口、车响着、没人动
  const [i, p] = where(y); if (pull.on || i !== 6 || p < DT.wait) { idle = 0; honk = 0; return; } idle += dt; if (idle > 4.2 && honk < 1) { honk = 1; } if (idle > 8) release(true, true); }
for (const e of ['wheel', 'touchstart', 'pointermove', 'keydown']) addEventListener(e, () => { idle = Math.min(idle, 0); }, { passive: true });
const slamAt = (y, t) => { const [i] = where(y); return slam.step(i, span(4, y), span(5, y), t); };
const state = (y, d, t) => { const [i] = where(y), p = ST.map((_, k) => span(k, y)); if (t !== undefined) slamAt(y, t); if (i === 5) p[5] = slam.pe; return { p, on: i, slam: slam.dt, black: slam.black !== null && slam.dt < 0, d: clamp(Math.max(d, span(0, y) / .09)) }; };
function frame(y, t, dt) {
  E.u.uTime.value = t; E.u.uFrame.value = (still ? 0 : Math.floor(t * 8)) % 3; // 三张来回换，一秒八次
  let [i, p] = where(y); if (still && !fixed) { const q = ST[i].pose; p = q[Math.min(q.length - 1, p * q.length | 0)]; t = 3; const k = i + '|' + p + '|' + vw + '|' + vh; if (k === held) return; held = k; } // 关掉动画：一站停几格，不沸腾
  if (!fixed) slamAt(y, t); if (i === 5 && !fixed && !still) p = slam.pe;
  if (i !== 6) btn.classList.remove('on');
  show(i, p, t, layout()); dom(y, p);
}
let held = '';
// 每站那句话：什么时候出来、什么时候收
const CAP = { 7: [.05, .07, 2, 3], 6: [.54, .60, 2, 3], 5: [.19, .23, .90, .94], 4: [.12, .16, .92, .95], 0: [.90, .95, 2, 3], 1: [.22, .28, .40, .44], 2: [.10, .16, .78, .84], 3: [.30, .35, .97, 1] };
function dom(y, pq) {
  const [n] = where(Math.min(y + (still ? 0 : vh * .5), tops[9] - 1)), [i, p0] = where(y), p = still ? pq : i === 5 && !fixed ? slam.pe : p0;
  if (cur !== n) { ST[cur]?.a.removeAttribute('aria-current'); ST[n].a.setAttribute('aria-current', 'true'); cur = n; }
  for (const k in CAP) { const c = CAP[k], e = ST[k].cap$ ||= ST[k].el.querySelector('.cap'); if (!e) continue; const v = still ? +(+k === i) : +k === i ? ss(p, c[0], c[1]) * (1 - ss(p, c[2], c[3])) : +k === 0 && i === 1 ? 1 - ss(p, .02, .08) : 0; e.style.opacity = v.toFixed(3); e.style.visibility = v < .01 ? 'hidden' : 'visible'; }
  if (i === 7) { const e = ST[7].span$ ||= ST[7].el.querySelectorAll('.cap span'); [.05, .10, .40, .80, QT.hit + .012].forEach((q, n) => { e[n].style.opacity = ss(p, q, q + .02).toFixed(3); }); }   // 一句一句出
  { const v = i === 8 ? '' : '0', q = ST[8].sp$ ||= $('.spread'); if (q.style.opacity !== v) q.style.opacity = v; }
  if (i === 8) { const e = ST[8].in$ ||= ST[8].el.querySelectorAll('header,h2 span,li'); e.forEach((x, n) => { const v = still ? 1 : ss(p, .36 + n * .038, .42 + n * .038); x.style.opacity = v.toFixed(3); x.style.visibility = v < .02 ? 'hidden' : 'visible'; x.style.transform = v < 1 ? `translateY(${((1 - v) * 14).toFixed(1)}px)` : ''; }); }
  root.dataset.tone = i === 8 ? 'chip' : i === 0 ? (p < .72 ? 'ink' : 'chalk') : i === 1 && p < .14 ? 'chalk' : 'chip';
  root.classList.toggle('started', y > vh * .06);
}

// 后面的站趁空备好：建模型、过一遍着色器，同一拍里马上被正式那一帧盖掉。人停住了就备，不停的话走到半路也得备
let calm = 0;
function ahead(dt, v) {
  const [i, p] = where(P); let n = -1; for (let k = 2; k <= Math.min(root.classList.contains('held') ? 7 : 8, i + 2); k++) if (!sc[k]) { n = k; break; } if (n < 0) return;
  calm = v < 1 ? calm + dt : 0; if (calm < .35 && !(n <= i + 1 && p > .3)) return; calm = 0;
  const s = scene(n), L = layout(); for (const q of ST[n].pose) { s.update(cam, q, 1, L, true, { k: 0 }); draw(s); } held = '';
}
function loop(now) {
  requestAnimationFrame(loop); if (frozen) return;
  const dt = Math.min(.1, (now - last) / 1000); last = now; drawT += dt;
  const y = scrollY; P = P === null || still ? y : Math.abs(y - P) > vh * 6 ? y : P + (y - P) * (1 - Math.exp(-dt * 7)); if (Math.abs(y - P) < .3) P = y;
  if (cur >= 0) ahead(dt, Math.abs(y - P)); frame(P, (now - t0) / 1000, dt); waiting(dt, P); fps(dt);
}
// 跑不动就先降像素比，再降描边
let acc = 0, cnt = 0, bad = 0;
function fps(dt) { acc += dt; if (++cnt < 45) return; const f = cnt / acc; window.__fps = f; acc = cnt = 0; if (document.hidden) return; if (f < 42) bad++; else bad = Math.max(0, bad - .5); if (bad >= 2 && dpr > 1) { dpr = Math.max(1, dpr - .25); E.size(vw, vh, dpr); bad = 0; } else if (bad >= 3) { E.u.uHullPx.value = 0.001; bad = 0; } }

async function boot() {
  if(production&&Q.get('film')==='clips'){installProductionClips();return}
  try { const c = document.createElement('canvas'); if (Q.has('flat') || !c.getContext('webgl2')) return fail(); } catch { return fail(); }
  await Promise.all([document.fonts.load('40px Bao', '报馆'), document.fonts.load('40px Shou', '热搜'), document.fonts.load('800 24px Song', '报馆')]).catch(() => {});
  dprMax = dpr = +(Q.get('dpr') || Math.min(devicePixelRatio || 1, touch ? 1.75 : 2));
  $('#c').addEventListener('webglcontextlost', () => fail());
  E = new Engine($('#c')); cam = new THREE.PerspectiveCamera(30, 1, 1, 220);
  if(!workbench&&!production) st = new Street(E, touch); resize(true);
  // 预热：开场是张白纸，趁还没落笔，把三站的着色器和贴图都先过一遍，后面滚动就不卡
  if(!workbench&&!production) { const L = layout(), go = (sc) => { E.r.clear(); E.r.render(sc, cam); }; // 直接画在画布上，管线状态才跟正式的一样；同一拍里会被第一帧盖掉
    st.update(cam, 1, .3, 1, L, still); go(st.scene); st.big.visible = true; go(st.scene); st.update(cam, 1, 0, 1, L, still); st.first.visible = true; go(st.scene); st.key = '';
for (const i of [2, 3]) { // 后面几站等有空再备
      const s = scene(i); s.update(cam, .5, 1, L); go(s.scene); s.update(cam, .74, 1, L); go(s.scene); } E.u.uShadowOn.value = 1; frame(scrollY, 0, 0); E.r.getContext().finish(); }
  // 定点复现：?s=站&p=站内进度&t=秒，画面停住
  const goto = (i, p, t = 3) => { frozen = fixed = true; slam.set(t, Q.has('hit') ? +Q.get('hit') : i === 5 && p < .01 ? null : 9); if (i > 6) release(); if (Q.has('pull')) pull.k = +Q.get('pull'); const y = yOf(i, Math.min(p, .99999)); root.style.scrollBehavior = 'auto'; scrollTo(0, y); drawT = Q.has('draw') ? +Q.get('draw') * 6.2 : 99; frame(y, t, 0); };
  window.__bao = { slam, rec: (y, t, d) => { frozen = true; fixed = false; root.style.scrollBehavior = 'auto'; scrollTo(0, y); drawT = d * 6.2; frame(y, t, 0); }, state, pullAt: (t) => { release(); Object.assign(pull, { on: true, at: t, k: null, auto: false }); }, pull: (k, auto) => { release(); pull.k = k; pull.auto = !!auto; }, goto, play: () => { frozen = null; fixed = false; }, E, info: () => ({ ...E.r.info.render, dpr, fps: window.__fps }), tops: () => tops, yOf, draw: (d) => { drawT = d * 6.2; }, frame: (y, t, d = 99) => { frozen = true; drawT = d; frame(y, t, 0); } };
  if(production){
    window.__bao.productionScene=showProductionScene;
    window.__bao.sound=productionSound;
    window.__bao.goto=(i,p,t=3)=>{if(!allowedProductionStation(i))return false;p=Number.isFinite(p)?clamp(p):prodTarget(i);productionCurrent={i,p,from:p,target:p,elapsed:prodLength[i],time:t,last:performance.now()};root.dataset.productionScene=String(i);productionPaper(i);slam.set(t,9);pull.k=0;prodRender(i,p,t);return true};
    window.__bao.play=()=>{if(!productionRAF)productionRAF=requestAnimationFrame(prodAnimate)};
    frozen=true;fixed=true;
    showProductionScene({station:0,phase:'idle',snapshot:{}});
    addEventListener('resize',()=>{resize(true);productionFramePending=true});
    document.fonts.ready.then(()=>{measure();productionFramePending=true});
    announceProduction('webgl');
    return;
  }
  if (workbench) {
    // Render-only child. The parent's real server state controls the illustration.
    // Never invoke workbench mutations here; even release() is visual only.
    let selected = null, lastDraw=0, slow=0, animationBudget=68, stopped=false;
    // These are cinematic camera poses, not production percentages. A server
    // station change is the ONLY way to enter another scene. Within a scene,
    // glide to a bounded working pose, then hold with ambient motion.
    const opener = [.58,.06,.12,.17,.16,.20,.23,.25,.46];
    const poses = [.93,.31,.70,.77,.72,.36,.85,.50,.99];
    const motionMs = [4200,4200,4300,4000,4300,4300,3600,4200,4000];
    const renderAt = (p,t) => {
      E.u.uTime.value=t; E.u.uFrame.value=Math.floor(t*8)%3;
      show(selected.i,p,t,layout());
    };
    const showStation = (i,progress,animate=true) => {
      const target=Number.isFinite(progress)
        ? opener[i]+clamp(progress)*(poses[i]-opener[i]) : poses[i];
      if(selected?.i===i && Math.abs(selected.target-target)<.002)return;
      const from = selected?.i===i ? selected.p : animate&&!still ? opener[i] : target;
      selected = {i,p:from,from,target,at:performance.now()};
      stopped=false; slow=0; lastDraw=performance.now();
      // goto also initializes the original scene's press and lever animation
      // state. Never trigger the source site's auto-release.
      goto(i,from,3);
      parent.postMessage({type:'newsroom:scene-rendered',station:i},location.origin);
    };
    window.addEventListener('message', e => {
      if(e.origin !== location.origin || e.source !== parent || e.data?.type !== 'newsroom:scene') return;
      const i=Number(e.data.station); if(!Number.isInteger(i)||i<0||i>8)return;
      showStation(i,typeof e.data.progress==='number'?e.data.progress:undefined);
    });
    const initial=Number(Q.get('s')||0);
    showStation(Number.isInteger(initial)&&initial>=0&&initial<=8?initial:0,undefined,false);
    addEventListener('resize',()=>{resize(true);if(selected){goto(selected.i,selected.p,3);}});
    // At most ~15 draws per second, adapt to the observed cadence as well as
    // CPU submit cost. GPU work can be slow even if render() returns quickly.
    const animate=(ts)=>{
      requestAnimationFrame(animate);
      if(!selected||stopped||document.hidden||ts-lastDraw<animationBudget)return;
      const interval=ts-lastDraw,start=performance.now(); lastDraw=ts;
      const a=clamp((ts-selected.at)/motionMs[selected.i]), ease=a*a*(3-2*a);
      selected.p=selected.from+(selected.target-selected.from)*ease;
      renderAt(selected.p,3+(ts-selected.at)/1000);
      const elapsed=performance.now()-start;
      slow=elapsed>100||interval>250?slow+1:Math.max(0,slow-1);
      if(slow>=2&&dpr>.6){dpr=Math.max(.6,dpr-.2);E.size(vw,vh,dpr);slow=0;animationBudget=Math.max(110,animationBudget);}
      else if(slow>=3){selected.p=selected.target;renderAt(selected.p,3);stopped=true;parent.postMessage({type:'newsroom:scene-performance',mode:'pose'},location.origin);}
    };
    if(!still&&!Q.has('capture')) requestAnimationFrame(animate);
    parent.postMessage({type:'newsroom:scene-ready',mode:'webgl'},location.origin);
  }
  else if (Q.has('s')) { goto(+Q.get('s'), +(Q.get('p') || 0), +(Q.get('t') || 3)); if (!Q.has('t') && Q.has('live')) { frozen = null; fixed = false; } }
  else drawT = 0;
  addEventListener('resize', () => resize()); document.fonts.ready.then(measure);
  window.__ready = 'ok'; t0 = last = performance.now(); requestAnimationFrame(loop);
}
addEventListener('keydown', (e) => { // 左右键一站一站走
  if (production || workbench || e.altKey || e.metaKey || e.ctrlKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
  const [i] = where(scrollY + 4), j = clamp(i + (e.key === 'ArrowRight' ? 1 : -1), 0, 8); e.preventDefault(); if (j > 6) release(); ST[j].el.scrollIntoView({ behavior: 'auto' });
});
for (const j of [7, 8]) ST[j].a.addEventListener('click', () => release());
if(!production){if (/^#s[78]$/.test(location.hash) || still) release(); else root.classList.add('held')}
measure(); boot().catch(()=>fail());
