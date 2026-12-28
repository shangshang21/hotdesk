// 报馆最后那份报纸。没盖章是清样；人按住印章压到底，后台确认收下，才算付印、才有期号、才上架。
const $=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const names={toutiao:'今日头条',penguin:'企鹅号',baijiahao:'百家号',weitoutiao:'微头条',video60:'口播'};
const D='〇一二三四五六七八九';
export function cn(n){if(n<10)return D[n];if(n<20)return '十'+(n%10?D[n%10]:'');if(n<100)return D[n/10|0]+'十'+(n%10?D[n%10]:'');if(n<1000)return D[n/100|0]+'百'+(n%100?(n%100<10?'〇':n%100<20?'一':'')+cn(n%100):'');return [...String(n)].map(x=>D[x]).join('');}
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// 裁得不齐的纸边
function edge(seed){const r=rnd(seed*97+11),P=[],n=26,j=()=>r()*3.2;for(let i=0;i<n;i++)P.push(`${i/n*100}% ${j()}px`);for(let i=0;i<n;i++)P.push(`calc(100% - ${j()}px) ${i/n*100}%`);for(let i=n;i>0;i--)P.push(`${i/n*100}% calc(100% - ${j()}px)`);for(let i=n;i>0;i--)P.push(`${j()}px ${i/n*100}%`);return `polygon(${P.join(',')})`;}
const NS='http://www.w3.org/2000/svg';
const svg=(html,box,cls)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',box);if(cls)s.setAttribute('class',cls);s.setAttribute('aria-hidden','true');s.innerHTML=html;return s;};
// 油墨不匀：每一期的斑驳都不一样，同一期每次打开都一样
function ink(no){let s=document.getElementById('np-ink');if(!s){s=svg('','0 0 1 1');s.id='np-ink';s.style.cssText='position:absolute;width:0;height:0';document.body.append(s);}
 s.innerHTML=`<filter id="np-worn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".34" numOctaves="2" seed="${no*7+3}" result="t"/><feColorMatrix in="t" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 6.2" result="m"/><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="1" seed="${no*5+1}" result="b"/><feColorMatrix in="b" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 5 -1.35" result="c"/><feComposite in="SourceGraphic" in2="m" operator="in" result="g"/><feComposite in="g" in2="c" operator="in" result="h"/><feComponentTransfer in="g" result="f"><feFuncA type="linear" slope=".62"/></feComponentTransfer><feMerge><feMergeNode in="f"/><feMergeNode in="h"/></feMerge></filter><filter id="np-duo" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues=".04 .30 .937"/><feFuncG type="table" tableValues=".13 .44 .902"/><feFuncB type="table" tableValues=".15 .43 .824"/></feComponentTransfer></filter>`;}
const pageName=i=>['头版','二版','三版','四版','五版'][i]||'增刊';
function lead(p){                                     // 有配图用配图；没有就挑一句带数字的原话
 if(p.image){const f=$('figure','np-pic'),i=$('img');i.alt='';i.src=`/api/images/${encodeURIComponent(p.image.topic)}/${encodeURIComponent(p.image.id)}`;i.onerror=()=>{const q=quote(p);q?f.replaceWith(q):f.remove();};f.append(i);return f;}
 return quote(p);}
function quote(p){const L=p.facts.filter(f=>f.status==='confirmed').flatMap(f=>f.evidence.map(e=>({...e,id:f.id}))).filter(e=>e.quote.length>=12&&e.quote.length<=46&&!/^[^\u4e00-\u9fff]*[\d占同较其]/.test(e.quote));L.sort((a,b)=>(/\d/.test(b.quote)-/\d/.test(a.quote)));const e=L[0];if(!e)return null;
 const f=$('figure','np-quote');f.append($('b','','原话'),$('p','',e.quote.replace(/^【[^】]*】/,'')),$('figcaption','',e.source));return f;}
function front(p,which,on){const d=p.drafts[which]||p.drafts[0],F=$('div','np-front'),t=new Date(p.printed_at||Date.now()),n=d.title.length;
 const slip=$('p','np-slip');slip.append($('small','','捞上来的那一条'),document.createTextNode(p.slip));
 const top=$('div','np-top'),h=$('div'),H=$('h1');for(const x of d.title.match(/[^，：；。？！,:;?!]+[，：；。？！,:;?!”]*|.+/g)||[d.title])H.append($('span','',x));H.dataset.len=n<=11?'s':n<=20?'m':n<=28?'l':'xl';h.append(H);if(d.reader_question)h.append($('h2','',d.reader_question));
 const m=$('div','np-mast');m.append($('b','','报馆'));for(const x of [[...String(t.getFullYear())].map(c=>D[c]).join('')+'年',cn(t.getMonth()+1)+'月',cn(t.getDate())+'日','星期'+'日一二三四五六'[t.getDay()]])m.append($('span','',x));m.append($('span','np-no',p.no?`第${cn(p.no)}号`:'第＿号'),$('span','',pageName(which)));top.append(h,m);
 F.append(slip,top);if(p.synthetic)F.append($('p','np-demo','离线合成演练 · 非真实新闻'));const L=lead(p);if(L)F.append(L);
 const body=$('div','np-body');for(const b of d.blocks){const q=$('p','',b.text);if(b.refs.length){const s=$('sup','',b.refs.map(r=>r.replace(/^F/,'')).join(' '));s.title='背面第 '+b.refs.join('、')+' 条';q.append(s);}body.append(q);}F.append(body);
 const o=p.drafts.map((x,i)=>[x,i]).filter(([,i])=>i!==which);if(o.length){const g=$('nav','np-more');g.setAttribute('aria-label','其他版面');for(const [x,i] of o){const b=$('button');b.type='button';b.append($('span','',`${pageName(i)} · ${names[x.platform]||x.platform}`),$('b','',x.title));b.onclick=()=>on(i);g.append(b);}F.append(g);}
 return F;}
function back(p){const B=$('div','np-back');B.append($('h1','','每句话从哪来'));for(const f of p.facts){const s=$('section');s.append($('b','',f.id.replace(/^F/,'')),$('p','',f.claim));if(f.status!=='confirmed')s.append($('em','',f.status==='disputed'?'有争议':'待核实'));for(const e of f.evidence){const q=$('blockquote','',e.quote?`“${e.quote}”`:'');if(e.url){const a=$('a','',e.source+' ↗');a.href=e.url;a.target='_blank';a.rel='noopener noreferrer';q.append(a);}else q.append($('cite','',e.source));s.append(q);}B.append(s);}
 return B;}
const TOOL='<path d="M100 14c30 0 40 26 30 50-7 18-9 32-7 48h43c13 0 20 8 20 20v30H14v-30c0-12 7-20 20-20h43c2-16 0-30-7-48-10-24 0-50 30-50Z" fill="#8C8B78"/><path d="M70 40c-3 14 2 26 5 40M128 118H60M30 140H170" stroke="#10262A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M128 30c6 14-1 34-6 54M150 122l-12 32M166 122l-12 32" stroke="#10262A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M100 14c30 0 40 26 30 50-7 18-9 32-7 48h43c13 0 20 8 20 20v30H14v-30c0-12 7-20 20-20h43c2-16 0-30-7-48-10-24 0-50 30-50Z" fill="none" stroke="#10262A" stroke-width="7" stroke-linejoin="round"/><path d="M20 162H180V176H20Z" fill="#17494C" stroke="#10262A" stroke-width="6"/>';
// 那一声：纸底下是木桌。自己取，跟着页面的声音开关走
let AC=null;const bufs={},soundOn=()=>document.getElementById('nr-sound')?.getAttribute('aria-pressed')==='true';
async function ready(){if(!soundOn())return;try{AC||=new (window.AudioContext||window.webkitAudioContext)();void AC.resume();await Promise.all(['seal','fold','bundle','slip1'].map(async n=>{bufs[n]||=await AC.decodeAudioData(await (await fetch(`/newsroom/scene/sound/${n}.m4a`)).arrayBuffer());}));}catch{}}
function play(n,v=1){if(!soundOn()||!AC||!bufs[n])return;const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=v;s.buffer=bufs[n];s.connect(g).connect(AC.destination);s.start();}
function thud(){play('seal');try{navigator.vibrate?.(35);}catch{}}

export function open(host,{paper,note='',send=null,exportUrl=null,onPrinted=null,onShelf=null}){
 let p=paper,which=0,flipped=false,busy=false;const R=$('div','np');host.replaceChildren(R);
 const draw=()=>{ink(p.no||1);R.dataset.state=p.no?'printed':'proof';const S=$('article','np-sheet');S.style.clipPath=edge(p.no||1);S.append(flipped?back(p):front(p,which,i=>{which=i;flipped=false;draw();host.closest('[id=nr-article]')?.scrollTo({top:0});}));
  if(!flipped)S.querySelector('.np-top>div').append($('i','np-mark',p.no?'付印':'清样'));
  const A=$('div','np-acts'),b=$('button','',flipped?'翻回正面':'翻到背面');b.type='button';b.onclick=async()=>{void ready().then(()=>play('slip1',.5));if(!still()){R.querySelector('.np-sheet').classList.add('turn');await wait(170);}flipped=!flipped;draw();host.closest('#nr-article')?.scrollTo({top:0});};A.append(b);
  if(exportUrl){const a=$('a','','下载审核稿');a.href=exportUrl;a.download='';A.append(a);}if(p.no&&onShelf){const s=$('button','','去架子上看');s.type='button';s.onclick=()=>onShelf(p.no);A.append(s);}
  const wrap=$('div','np-lay');wrap.append(S);R.replaceChildren(wrap,A);const N=$('p','np-note',p.no?`第${cn(p.no)}号已付印。还没有发到任何平台。`:note);N.setAttribute('role','status');R.append(N);if(!p.no&&send&&!flipped)press();};
 function press(){const T=$('button','np-tool');T.type='button';T.setAttribute('aria-label','按住盖章付印');T.append(svg(TOOL,'0 0 200 184'),$('span','','看过了，按住盖章'));R.append(T);
  let q=0,held=false,raf=0,last=0,home=null,to=null;const g=T.querySelector('svg'),say=t=>{const N=R.querySelector('.np-note');if(N)N.textContent=t;T.querySelector('span').textContent=t;};
  const place=()=>{const e=q<.72?(q/.72):1,k=e*e*(3-2*e),z=q>.72?(q-.72)/.28:0,m=to.w/home.w,s=1+(m*1.12-1)*k-.12*m*z;g.style.transform=`translate(${(to.x-home.x)*k}px,${(to.y-home.y)*k-Math.sin(k*Math.PI)*26-(1-z)*k*20}px) scale(${s})`;R.style.setProperty('--near',String(z));};
  const loop=n=>{const d=Math.min(.05,(n-last)/1000);last=n;q=Math.max(0,Math.min(1,q+(held?d/1.15:-d/.4)));place();if(q>=1&&held){hit();return;}if(q<=0&&!held){g.style.transform='';T.classList.remove('up');raf=0;return;}raf=requestAnimationFrame(loop);};
  const down=()=>{if(busy)return;void ready();const M=R.querySelector('.np-mark');M.scrollIntoView({block:'center',behavior:still()?'instant':'smooth'});held=true;T.classList.add('up');const go=()=>{if(!held)return;const a=g.getBoundingClientRect(),b=M.getBoundingClientRect();if(!raf){home={x:a.left+a.width/2,y:a.bottom,w:a.width};to={x:b.left+b.width/2,y:b.top+b.height*.86,w:b.width*1.04};last=performance.now();raf=requestAnimationFrame(loop);}};
   const top=()=>host.closest('#nr-article')?.scrollTop||0;let y=top(),same=0;const settle=()=>{if(!held)return;const n=top();same=Math.abs(n-y)<.5?same+1:0;y=n;same>4?go():requestAnimationFrame(settle);};raf?0:settle();};
  const up=()=>{held=false;};
  async function hit(){busy=true;held=false;raf=0;let done=null;try{done=await send();}catch(e){busy=false;q=.7;last=performance.now();raf=requestAnimationFrame(loop);say('没盖上：'+e.message);return;}
   p=done;ink(p.no);const L=R.querySelector('.np-lay'),M=R.querySelector('.np-mark');M.textContent='付印';R.dataset.state='printed';R.querySelector('.np-no').textContent=`第${cn(p.no)}号`;thud();L.classList.add('hit');g.style.transition='transform .05s';g.style.transform+=' translateY(5px)';await wait(150);
   g.style.transition='transform .5s cubic-bezier(.3,0,.2,1),opacity .3s .25s';g.style.transform=`translate(${to.x-home.x+30}px,${to.y-home.y-170}px) scale(${to.w/home.w}) rotate(7deg)`;g.style.opacity='0';T.querySelector('span').style.opacity='0';await wait(1500);busy=false;onPrinted?.(p,R.querySelector('.np-sheet'));}
  T.addEventListener('pointerdown',e=>{e.preventDefault();try{T.setPointerCapture(e.pointerId);}catch{}down();});for(const k of ['pointerup','pointercancel','lostpointercapture','blur'])T.addEventListener(k,up);
  T.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down();}});T.addEventListener('keyup',up);T.addEventListener('contextmenu',e=>e.preventDefault());}
 draw();return {redraw:draw,paper:()=>p};
}

// 优先用标题中完整的一句做书脊。长句保留首尾，原题仍供悬停、读屏和打开时使用。
export function spineTitle(title) {
  const chars = Array.from(title.trim());
  if (chars.length <= 8) return chars.join('');
  const clauses = title.split(/[，,。！？!?；;：:]/u).map(x => x.trim());
  const fit = clauses.reverse().find(x => {
    const n = Array.from(x).length;
    return n >= 4 && n <= 8;
  });
  return fit || chars.slice(0, 4).join('') + '…' + chars.slice(-3).join('');
}

// 保留清样原有的排版宽度、字色与付印状态。两半绕同一折痕合拢，最后侧转入架。
function foldToShelf(shelf, target, from, width, height) {
  const {node: sheet, rect} = from;
  const fly = $('div', 'np sh-fly');
  fly.dataset.state = 'printed';
  fly.inert = true;
  const left = rect.left + (rect.width - width) / 2;
  const top = rect.top + (rect.height - height) / 2;
  // 只折可见的头版，避免长文被纵向压扁。
  const cover = Math.min(height, Math.max(innerHeight - top, width * 1.36));
  Object.assign(fly.style, {
    left: left + 'px', top: top + 'px', width: width + 'px', height: cover + 'px',
  });
  fly.style.setProperty('--w', width + 'px');
  const fixed = $('div', 'sh-panel'), flap = $('div', 'sh-panel sh-flap');
  fixed.append(sheet);
  const reverse = $('div', 'sh-reverse');
  flap.append(sheet.cloneNode(true), reverse);
  fly.append(fixed, flap);
  shelf.append(fly);

  const z = target.querySelector('span').getBoundingClientRect();
  target.style.visibility = 'hidden';
  const duration = 1250;
  const hinge = width / 2;
  const scale = Math.min(.55, innerHeight * .49 / cover);
  const move = (x, y, sx, sy = sx) =>
    `translate(${x - left}px,${y - top}px) scale(${sx},${sy})`;
  const land = dy => move(z.left, z.top + dy, z.width / hinge, z.height / cover);
  const ease = 'cubic-bezier(.35,0,.25,1)';
  // 原纸绕中心轻微旋转，飞行层以左上角为原点。对齐两者，长稿也不会在起折时横跳。
  const start = `translate(50%, ${height/2}px) rotate(-.35deg) translate(-50%, ${-height/2}px)`;
  const k = fly.animate([
    {transform:start, offset:0, easing:ease},
    {transform:move((innerWidth - hinge * scale) / 2, Math.max(16, (innerHeight - cover * scale) / 2), scale), offset:.49, easing:ease},
    {transform:land(-60), offset:.81, easing:'cubic-bezier(.45,0,.85,.55)'},
    {transform:land(0), offset:1},
  ], {duration, fill:'forwards'});
  flap.animate([
    {transform:'perspective(1800px) rotateY(0deg)', filter:'brightness(1)'},
    {transform:'perspective(1800px) rotateY(-92deg)', filter:'brightness(.69)'},
    {transform:'perspective(1800px) rotateY(-180deg)', filter:'brightness(1)'},
  ], {duration:duration * .49, easing:ease, fill:'forwards'});
  // 折过中线时露出纸背，隐约透出反面的油墨。
  reverse.animate([{opacity:0}, {opacity:1}], {
    delay:duration * .49 * .33, duration:30, fill:'forwards',
  });
  play('fold', .5);
  const sound = setTimeout(() => {
    if (fly.getClientRects().length) play('bundle', .9);
  }, duration - 150);
  k.onfinish = k.oncancel = () => {
    clearTimeout(sound);
    fly.remove();
    target.style.visibility = '';
    target.classList.add('in');
  };
}

// 档案架。每份报纸一个脊，顶上露着当初那条热搜的一角
export function shelf(host,{issues,fresh=null,from=null,onPick}){
 const width=from?.node.offsetWidth, height=from?.node.offsetHeight;
 const S=$('div','sh'),H=$('div','sh-head');H.append($('h2','','档案架'),$('p','',issues.length?`一共${cn(issues.length)}期，都是你盖过章的。`:'还空着。盖过章的报纸会放到这里。'));const B=$('div','sh-rows');S.append(H,B);host.replaceChildren(S);
 for(const i of issues){const r=rnd(i.no*7919+7),b=$('button','sh-one');b.type='button';b.style.setProperty('--h',(162+r()*14|0)+'px');b.style.setProperty('--w',(28+r()*13|0)+'px');b.style.setProperty('--t',((r()-.5)*2.2).toFixed(2)+'deg');b.dataset.c=(r()*4|0);b.setAttribute('aria-label',`第${cn(i.no)}号，${i.title}`);b.title=i.title===i.slip?i.title:[i.title,i.slip].filter(Boolean).join('\n');b.append($('i'),$('span','',spineTitle(i.title)),$('b','',cn(i.no)));b.onclick=()=>onPick(i.no);if(i.no===fresh)b.classList.add('fresh');B.append(b);}
 const f=fresh&&B.querySelector('.fresh');if(!f)return;f.scrollIntoView({block:'center'});if(!width||!height||still()||!f.animate){return;}
 foldToShelf(S,f,from,width,height);
}
