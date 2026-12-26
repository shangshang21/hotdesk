// 《一夜报馆》导演层。后台产物是唯一进度依据，镜头只负责叙事。
// 原作 THREE 渲染保持同一 DOM；仅向 window.__bao.productionScene 发状态。
import {projectStage} from './live-projection.js';
const $=s=>document.querySelector(s);
const q=new URLSearchParams(location.search), explicitDemo=q.get('demo')==='1';
const P={station:0,lastSlipKey:'',started:false,filmPaused:false,snapshot:null,topic:null,index:null,token:null,entered:performance.now(),selectionEpoch:0,busy:false,pollTicket:null,failed:false,article:null,articleKey:null,lastFrameKey:'',timer:null};
const scenes=[0,1,2,3,4,5,6,8];
const minimum={0:6500,1:7000,2:6500,3:10000,4:9000,5:10000,6:8000,8:6000};
const captions={
  0:'夜深了，报馆还亮着灯。',
  1:'线索开始汇入漏斗。',
  2:'先判断，再决定写不写。',
  3:'让每一句事实都有出处。',
  4:'从不同角度理解同一件事。',
  5:'把不同的读者放在心上。',
  6:'成稿必须经过检查。',
  8:'把今晚的文章交到你手中。'
};
const stageStation={collect:1,editor:2,research:3,opinion:4,benchmark:4,angles:4,write:5,review:6,done:6};
const stageWords={collect:'收集线索',editor:'选择题目',research:'核实事实',opinion:'梳理讨论',benchmark:'查看同题报道',angles:'选择角度',write:'撰写稿件',review:'审核成稿',done:'工序结束'};
const reasonWords={
 needs_sources:'等一份可核实的新闻来源。',no_worker:'等待外部 Agent 领取；自动模型尚未配置。',skipped:'这条选题建议跳过，未推进。',observation:'这条选题还需观察，未推进。',needs_revision:'审稿未通过，需返修。',paused:'后台任务已暂停。',interrupted:'后台运行已中断，可手动继续。',worker_error:'工序失败。保留已验证的产物，可重试。'
};
const platformNames={toutiao:'今日头条',penguin:'企鹅号',baijiahao:'百家号',weitoutiao:'微头条',video60:'口播'};
const root=document.createElement('div');
root.id='nr-production';
root.innerHTML='<div class="nr-brand"><small id="nr-demo-tag" hidden>离线合成演练 · 非真实新闻</small></div><button type="button" class="nr-workshop" id="nr-workshop" title="打开内部工作站">工作站 ↗</button><button type="button" class="nr-sound" id="nr-sound" aria-pressed="false" hidden>声音 · 关</button><section class="nr-opening" id="nr-opening"><div class="nr-paper"><p class="nr-kicker">今夜 · 稿签</p><label for="nr-topic">这篇写什么</label><select id="nr-topic" aria-label="选择今晚的选题" disabled><option>正在连接报馆…</option></select><label class="nr-new-label" id="nr-new-label" hidden>新的选题<input id="nr-new" maxlength="280" placeholder="写一句你关心的新闻"></label><p id="nr-opening-note" class="nr-small" role="status">正在确认本地服务。</p><button id="nr-start" type="button" disabled>今晚开馆 <span aria-hidden="true">→</span></button></div></section><section class="nr-floor" id="nr-floor" hidden><div class="nr-copy"><p class="nr-chapter" id="nr-chapter"></p><h2 id="nr-line"></h2><p class="nr-status" id="nr-status" role="status" aria-live="polite"></p><aside id="nr-live-slip" class="nr-live-slip" aria-label="本次后台实况稿签" aria-live="polite" hidden><header><span id="nr-live-label"></span><span id="nr-live-topic"></span></header><div id="nr-live-lines"></div></aside><div class="nr-foot-note"><span id="nr-counts"></span><span id="nr-wait"></span></div></div><div class="nr-controls"><button id="nr-film-pause" type="button">暂停画面</button><button id="nr-jump" type="button">到实际工位</button><button id="nr-retry" type="button" hidden>继续后台</button><button id="nr-open-article" type="button" hidden>阅读成稿</button><details class="nr-tools"><summary aria-label="其他操作" title="其他操作">···</summary><div class="nr-tools-menu"><button id="nr-task" type="button">暂停后台</button><button id="nr-back" type="button">回到门口</button><button id="nr-legacy-studio" type="button">原版工作站 ↗</button></div></details></div></section><section class="nr-article" id="nr-article" hidden role="region" aria-label="文章交付"><article class="nr-article-sheet"><header><div class="nr-kicker">夜报 · 编辑成稿</div><button id="nr-close-article" type="button">返回镜头 ×</button></header><div id="nr-article-body"></div></article></section>';
document.body.append(root);
document.documentElement.classList.add('night-production');

async function fetchJSON(path,data) {
  if(data!==undefined&&!P.token)P.token=(await fetchJSON('/api/session')).token;
  const response=await fetch(path,data===undefined?{cache:'no-store',credentials:'same-origin'}:{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Hotdesk-Token':P.token},body:JSON.stringify(data)});
  let out={};
  try{out=await response.json()}catch{}
  if(!response.ok){
    if(response.status===403)P.token=null; // no automatic write replay
    throw Error(out.error||('本地服务错误 '+response.status));
  }
  return out;
}
function setText(id,value){$(id).textContent=value;}
function mode(){return P.index?.demo_enabled&&P.index?.demo_topic_id===P.topic?'demo':'production';}
function actualPosition(s=P.snapshot){
  if(!s)return 0;
  if(s.run?.articleReady&&s.run?.status==='complete'&&s.review?.verdict==='pass'&&s.run.writeId&&s.run.reviewId)return 8;
  if(['skipped','observation'].includes(s.run?.blockReason)||s.phase==='skipped')return 2;
  if(s.run?.blockReason==='needs_revision'||['revise','blocked'].includes(s.review?.verdict))return 6;
  // A paused run retains the true unresolved stage in the outer projection.
  return stageStation[s.stage]??Math.max(1,Math.min(6,Number(s.scene)||1));
}
function realStageDone(station,s=P.snapshot) {
  if(!s)return false;
  const needed={0:[],1:['collect'],2:['editor'],3:['research'],4:['opinion','benchmark','angles'],5:['write'],6:['review'],8:[]}[station]||[];
  if(station===0)return true;
  if(station===6)return actualPosition(s)===8;
  return needed.every(key=>s.progress?.stages?.some(row=>row.stage===key&&row.status==='complete'));
}
function updateFrame(force=false) {
  const s=P.failed?null:P.snapshot,run=s?.run,counts=s?.counts||{};
  const phase=P.filmPaused?'paused':!P.started?'waiting':P.failed?'waiting':
    P.station===8&&run?.status==='complete'?'complete':
    realStageDone(P.station)?'complete':run?.status==='running'?'running':run?.status==='paused'?'paused':'waiting';
  const snapshot={title:P.failed?'':s?.story?.title||P.index?.topics?.find(t=>t.id===P.topic)?.title||'',
    sources:counts.sources||0,facts:counts.facts||0,drafts:counts.drafts||0,sourceCount:counts.sources||0,factCount:counts.facts||0,confirmed:counts.confirmed||0,synthetic:mode()==='demo',sourceTitles:s?.story?.sourceTitles||[],factLines:s?.story?.factLines||[],draftList:s?.story?.draftTitles||[],editor:s?.story?.editor||null,opinion:s?.story?.opinion||null,angle:s?.story?.angle||null,review:s?.story?.review||null,
    article:P.station===8&&P.article&&!P.failed?{title:P.article.drafts[0]?.title||P.article.title,blocks:P.article.drafts[0]?.blocks||[],platform:P.article.drafts[0]?.platform}:null};
  const key=JSON.stringify([P.station,phase,snapshot.title,snapshot.sources,snapshot.facts,snapshot.confirmed,snapshot.drafts,snapshot.synthetic,snapshot.sourceTitles,snapshot.factLines,snapshot.draftList,snapshot.editor,snapshot.opinion,snapshot.angle,snapshot.review,snapshot.article?.title,snapshot.article?.blocks]);
  if(!force&&key===P.lastFrameKey)return;
  const scene=window.__bao?.productionScene;
  if(typeof scene==='function'){
    scene({station:P.station,phase,snapshot});
    P.lastFrameKey=key;
  }else if(typeof window.__bao?.goto==='function'){
    const pose=[.93,.25,.65,.72,.78,.56,.85,0,.98][P.station];
    window.__bao.goto(P.station,pose,3);
    P.lastFrameKey=key;
  }
}
function renderLiveProjection(){
  const slip=$('#nr-live-slip');
  // The actual finished sheet already projects the current verified article.
  slip.hidden=!P.started||(P.station===8&&!!P.article&&!P.failed&&actualPosition()===8);
  if(slip.hidden){P.lastSlipKey='';slip.dataset.topicId='';slip.dataset.revision='';setText('#nr-live-label','');const topic=$('#nr-live-topic');topic.textContent='';topic.title='';topic.hidden=true;$('#nr-live-lines').replaceChildren();return;}
  const s=P.failed?null:P.snapshot;
  const model=projectStage(P.station,{story:s?.story,counts:s?.counts,review:s?.review,topicTitle:P.failed?'':P.index?.topics?.find(t=>t.id===P.topic)?.title,synthetic:mode()==='demo',stale:P.failed,articleReady:!!P.article&&actualPosition()===8,articleTitle:P.article?.drafts?.[0]?.title});
  const key=JSON.stringify([P.topic,s?.revision,P.station,model]);if(key===P.lastSlipKey)return;P.lastSlipKey=key;
  slip.dataset.kind=model.kind;slip.dataset.topicId=P.failed?'':P.topic||'';slip.dataset.revision=s?.revision==null?'':String(s.revision);slip.dataset.stale=String(model.stale);
  setText('#nr-live-label',(model.synthetic?'演练稿签 · ':'实况稿签 · ')+model.label);
  const topic=$('#nr-live-topic');topic.textContent=model.topic;topic.title=model.topic;topic.hidden=!model.topic;
  const holder=$('#nr-live-lines');holder.replaceChildren();for(const line of model.lines){const p=document.createElement('p');p.textContent=line;p.title=line;holder.append(p);}
}
function clearArticle(){
  P.article=null;P.articleKey=null;P.articleSeen=false;
  $('#nr-article').hidden=true;$('#nr-article-body').replaceChildren();$('#nr-open-article').hidden=true;
}
function resetPresentation(){
  // Old in-flight reads may finish later; they no longer own this presentation.
  P.pollTicket=null;P.busy=false;P.snapshot=null;P.failed=false;P.filmPaused=false;
  P.station=0;P.entered=performance.now();P.lastFrameKey='';P.lastSlipKey='';clearArticle();
  const slip=$('#nr-live-slip');slip.hidden=true;slip.dataset.topicId='';slip.dataset.revision='';setText('#nr-live-label','');
  const topic=$('#nr-live-topic');topic.textContent='';topic.title='';topic.hidden=true;$('#nr-live-lines').replaceChildren();
  $('#nr-jump').hidden=true;$('#nr-jump').disabled=true;$('#nr-retry').hidden=true;$('#nr-task').disabled=true;
}
function enter(station) {
  if(P.station!==station){P.station=station;P.entered=performance.now();}
  updateFrame(true);renderingStatus();
}
function chooseUI(){
  const select=$('#nr-topic');
  const rows=P.index?.topics||[];
  const old=P.topic;
  select.replaceChildren();
  const add=(value,label)=>{const choice=document.createElement('option');choice.value=value;choice.textContent=label;select.append(choice);};
  for(const t of rows)add(t.id,t.title+(P.index.demo_enabled&&P.index.demo_topic_id===t.id?' · 合成演练':''));
  if(!explicitDemo)add('__new__','＋ 新建选题');
  if(!rows.length&&explicitDemo)add('','未找到隔离演练');
  const d=P.index?.demo_enabled?P.index.demo_topic_id:null;
  const preferred=rows.some(t=>t.id===old)?old:d&&rows.some(t=>t.id===d)?d:rows[0]?.id||'__new__';
  select.value=preferred;
  P.topic=select.value||null;
  $('#nr-new-label').hidden=P.topic!=='__new__';
  $('#nr-demo-tag').hidden=mode()!=='demo';
  select.disabled=false;
  $('#nr-start').disabled=!P.topic||(explicitDemo&&mode()!=='demo');
  setText('#nr-opening-note',mode()==='demo'?'演练稿 · 流程实跑，非真实新闻。':explicitDemo?'今晚未开启演练。':'未配置模型时，等待外部 Agent。');
  if(!P.started)updateFrame(true);
}
async function loadIndex(){
  const epoch=P.selectionEpoch;
  try{const index=await fetchJSON('/api/newsroom/state');if(epoch!==P.selectionEpoch||P.started)return;P.index=index;chooseUI();}
  catch(e){if(epoch!==P.selectionEpoch||P.started)return;setText('#nr-opening-note','未能连接本地服务：'+e.message);$('#nr-start').disabled=true;$('#nr-workshop').hidden=false;}
}
$('#nr-topic').addEventListener('change',e=>{
  P.selectionEpoch++;P.launching=null;P.started=false;P.topic=e.target.value;resetPresentation();$('#nr-floor').hidden=true;$('#nr-opening').hidden=false;
  $('#nr-new-label').hidden=P.topic!=='__new__';$('#nr-demo-tag').hidden=mode()!=='demo';
  $('#nr-start').disabled=!P.topic||(explicitDemo&&mode()!=='demo');
  if(mode()==='demo')setText('#nr-opening-note','演练稿 · 流程实跑，非真实新闻。');
  else setText('#nr-opening-note','未配置模型时，等待外部 Agent。');
  renderingStatus();updateFrame(true);
});
function renderingStatus() {
  const s=P.snapshot,r=s?.run,scene=P.station,blocked=r?.blockReason;
  setText('#nr-chapter','第 '+(['一','二','三','四','五','六','七','八'][scenes.indexOf(scene)]||'一')+' 幕');
  setText('#nr-line',captions[scene]);
  const label=stageWords[s?.stage]||'准备';
  let line='';
  if(P.failed)line='连接中断，停在最后确认的画面。';
  else if(!s)line='正在读取后台真实状态。';
  else if(blocked)line=reasonWords[blocked]||'尚未具备推进条件。';
  else if(r?.status==='failed')line='后台处理失败，暂不继续。';
  else if(r?.status==='running'||r?.status==='preparing')line='后台正在处理：'+label+'。';
  else if(r?.status==='complete')line='后台：有效稿件已完成审核，尚未发布。';
  else if(r?.status==='paused')line='后台任务已暂停。';
  else line='后台当前工位：'+label+'，等待实际结果。';
  if(P.filmPaused)line='画面暂停 · '+line;
  else if(scene>0&&scene<actualPosition()&&realStageDone(scene))line='已完成工序回放 · '+line;
  setText('#nr-status',line);
  // 一切正常时只留大字和这一幕的成果；等待、暂停、出错才把状态亮出来。
  $('#nr-floor').dataset.quiet=String(!P.failed&&!P.filmPaused&&!blocked&&['running','preparing','complete'].includes(r?.status)&&(scene<actualPosition()||r?.status==='complete'));
  const c=s?.counts;
  const stats=[];
  if(c&&scene>=1)stats.push(c.sources+'份素材');
  if(c&&scene>=3)stats.push(c.facts+'条事实主张');
  if(c&&scene>=5)stats.push(c.drafts+'份稿件');
  setText('#nr-counts',stats.join(' · '));
  setText('#nr-wait',!P.failed&&!P.filmPaused&&scene===actualPosition()&&!realStageDone(scene)&&!blocked?'在本幕 '+Math.max(0,Math.floor((performance.now()-P.entered)/1000))+'秒':'');
  $('#nr-film-pause').textContent=P.filmPaused?'继续画面':'暂停画面';
  $('#nr-task').textContent=r?.status==='paused'?'继续后台':'暂停后台';
  $('#nr-task').disabled=!s||r?.status==='complete'||P.failed;
  $('#nr-retry').hidden=!(r&&r.status!=='running'&&r.status!=='preparing'&&r.status!=='complete');
  $('#nr-retry').textContent=blocked==='needs_sources'?'补充素材 ↗':blocked==='needs_revision'?'返修稿件 ↗':['skipped','observation'].includes(blocked)?'查看选题 ↗':r?.status==='paused'?'继续后台':r?.status==='failed'?'重试后台':'继续后台';
  $('#nr-open-article').hidden=!(P.article&&actualPosition()===8&&P.station===8);
  $('#nr-jump').hidden=!(s&&!P.failed&&P.station<actualPosition()&&realStageDone(P.station));
  $('#nr-jump').disabled=!s||P.failed;
  $('#nr-demo-tag').hidden=mode()!=='demo';
  renderLiveProjection();
}
async function poll(){
  if(!P.started||!P.topic||P.pollTicket)return;
  const epoch=P.selectionEpoch,id=P.topic,ticket={epoch,id};
  const current=()=>P.pollTicket===ticket&&epoch===P.selectionEpoch&&id===P.topic&&P.started;
  P.pollTicket=ticket;P.busy=true;
  try{
    const v=await fetchJSON('/api/newsroom/visual/'+encodeURIComponent(id));
    if(!current())return;
    if(v.topicId!==id)throw Error('返回选题不匹配');
    P.snapshot=v;P.failed=false;
    if(actualPosition(v)!==8){
      if(P.article||P.articleKey||!$('#nr-open-article').hidden)clearArticle();
    }else {
      const key=v.run.writeId+':'+v.run.reviewId;
      if(key!==P.articleKey){
        clearArticle();
        const detail=await fetchJSON('/api/topic/'+encodeURIComponent(id));
        if(!current())return;
        const w=(detail.artifacts||[]).find(a=>a.valid&&a.id===v.run.writeId&&a.stage==='write');
        const r=(detail.artifacts||[]).find(a=>a.valid&&a.id===v.run.reviewId&&a.stage==='review');
        const research=(detail.artifacts||[]).find(a=>a.valid&&a.stage==='research');
        if(w&&r?.content?.verdict==='pass'&&w.content?.drafts?.length){
          P.article={title:detail.title,drafts:w.content.drafts,review:r.content,research:research?.content?.facts||[],sources:detail.sources||[],writeId:w.id,reviewId:r.id};
          P.articleKey=key;
        }else clearArticle();
      }
    }
  }catch(e){if(current()){P.failed=true;P.snapshot=null;clearArticle();}}
  finally{if(current()){P.pollTicket=null;P.busy=false;renderingStatus();updateFrame();}}
}
function autoAdvance() {
  if(!P.started||P.failed||P.filmPaused||!P.snapshot)return;
  const now=performance.now(), target=actualPosition();
  // Input changes or a rejected review can invalidate earlier completed stages.
  if(P.station>target){enter(target);return;}
  if(now-P.entered<(minimum[P.station]||6000))return;
  // In the explicit pre-rendered mode, allow the actual current clip to finish
  // at its native authored speed. The backend artifact gate below still controls
  // entering the next station; media time can only hold the picture, never claim
  // work was done. A failed clip remains a clearly labeled static fallback.
  const clip=$('#production-video');
  if(clip&&!clip.error&&clip.currentSrc.endsWith('/'+P.station+'.mp4')&&
     clip.readyState>=2&&Number.isFinite(clip.duration)&&!clip.ended&&
     clip.currentTime<clip.duration-.04)return;
  if(P.station===8){if(P.article&&!P.articleSeen){P.articleSeen=true;showArticle();}return;}
  if(P.station<target&&realStageDone(P.station)){
    const next=scenes[scenes.indexOf(P.station)+1]||target;
    if(next<=target)enter(next);
  }
}
async function showArticle(which=0){
  if(!P.article||P.station!==8||actualPosition()!==8||P.failed)return;
  // Verify the exact effective artifact IDs again immediately before revealing
  // the paper. A late edit must never make a previously read result look current.
  const id=P.topic,key=P.articleKey,epoch=P.selectionEpoch;
  try{
    const actual=await fetchJSON('/api/newsroom/visual/'+encodeURIComponent(id));
    if(epoch!==P.selectionEpoch||id!==P.topic||P.station!==8)return;
    const latest=actual.run?.writeId+':'+actual.run?.reviewId;
    if(actual.topicId!==id)throw Error('返回选题不匹配');
    P.snapshot=actual;
    if(actualPosition(actual)!==8||actual.review?.verdict!=='pass'||latest!==key||P.articleKey!==key){
      clearArticle();renderingStatus();updateFrame(true);return;
    }
  }catch(e){if(epoch!==P.selectionEpoch||id!==P.topic||P.station!==8)return;P.failed=true;P.snapshot=null;clearArticle();renderingStatus();updateFrame(true);return;}
  if(!P.article||P.articleKey!==key)return;
  const data=P.article,draft=data.drafts[which]||data.drafts[0],container=$('#nr-article-body');
  container.replaceChildren();
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
  container.append(el('p',(mode()==='demo'?'合成演练稿 · ':'')+'审稿通过 · '+(P.snapshot.review?.approved?'已人工确认':'仍待人工决定')+' · 未发布','nr-article-mark'));
  const tabs=el('nav',undefined,'nr-article-tabs');
  data.drafts.forEach((d,i)=>{const b=el('button',platformNames[d.platform]||d.platform);b.type='button';b.setAttribute('aria-current',String(d===draft));b.addEventListener('click',()=>showArticle(i));tabs.append(b);});
  container.append(tabs,el('h1',draft.title),el('p',draft.reader_question||'','nr-article-deck'));
  for(const block of draft.blocks||[]){
    const p=el('p',block.text,'nr-article-copy');if(block.refs?.length)p.append(el('small',' '+block.refs.join(' · '),'nr-ref'));container.append(p);
  }
  const refs=el('details',undefined,'nr-reference');refs.append(el('summary','事实与来源（'+data.research.length+'条主张）'));
  for(const fact of data.research){
    const item=el('section',undefined,'nr-fact');
    item.append(el('strong',fact.id+' · '+fact.claim),el('small',({confirmed:'有证据',disputed:'有争议',unknown:'待核实'})[fact.status]||fact.status));
    for(const e of fact.evidence||[]){
      const source=data.sources.find(s=>s.id===e.source_id);
      const p=el('p',e.quote||'');
      if(source){let safe=null;try{const u=new URL(source.url);if(['http:','https:'].includes(u.protocol))safe=u.href;}catch{}
        if(safe){const a=el('a',source.title||'原文');a.href=safe;a.target='_blank';a.rel='noopener noreferrer';p.append(' ',a);}
        else p.append(' '+(source.title||source.id));
      }item.append(p);
    }refs.append(item);
  }
  container.append(refs);
  const download=el('a','下载审核稿 ↗','nr-download');download.href='/api/export/'+encodeURIComponent(P.topic);download.download='';container.append(download);
  $('#nr-article').hidden=false;
  $('#nr-article').scrollTop=0;
}
$('#nr-close-article').addEventListener('click',()=>{$('#nr-article').hidden=true;});
$('#nr-open-article').addEventListener('click',()=>{P.articleSeen=true;showArticle();});
async function startRun(resume=false){
  if(!P.topic||P.launching)return;
  const launch={epoch:P.selectionEpoch,topic:P.topic};P.launching=launch;
  const current=()=>P.launching===launch&&P.selectionEpoch===launch.epoch&&P.topic===launch.topic;
  $('#nr-start').disabled=true;$('#nr-retry').disabled=true;$('#nr-task').disabled=true;
  try{
    if(launch.topic==='__new__'){
      const title=$('#nr-new').value.trim();
      if(!title)throw Error('请输入一个选题。');
      const t=await fetchJSON('/api/tool/create_topic',{title});if(!current())return;
      P.topic=t.id;launch.topic=t.id;P.index.topics=[t,...(P.index.topics||[])];
    }
    if(explicitDemo&&mode()!=='demo')throw Error('此任务不是已授权的离线合成演练。');
    await fetchJSON('/api/newsroom/start',{topic_id:launch.topic,mode:mode(),resume});if(!current())return;
    if(!P.started){
      P.selectionEpoch++;launch.epoch=P.selectionEpoch;P.started=true;resetPresentation();
      // Do not reveal the controls until the new topic has synchronously reset
      // every stale reader, CTA, paper slip and scene projection.
      renderingStatus();updateFrame(true);$('#nr-opening').hidden=true;$('#nr-floor').hidden=false;
    }
    await poll();
  }catch(e){
    if(!current())return;
    if(!P.started)setText('#nr-opening-note','未能启动：'+e.message+'；没有声称任务已开始。');
    else setText('#nr-status','未能继续：'+e.message+'。请核对后重试。');
  }finally{if(current()){P.launching=null;$('#nr-start').disabled=false;$('#nr-retry').disabled=false;renderingStatus();}}
}
$('#nr-start').addEventListener('click',()=>startRun(false));
$('#nr-retry').addEventListener('click',()=>{if(['needs_sources','needs_revision','skipped','observation'].includes(P.snapshot?.run?.blockReason))window.open('/newsroom/workbench/','_blank','noopener,noreferrer');else startRun(true);});
$('#nr-film-pause').addEventListener('click',()=>{P.filmPaused=!P.filmPaused;if(!P.filmPaused)P.entered=performance.now();renderingStatus();updateFrame(true);});
$('#nr-jump').addEventListener('click',()=>{if(!P.snapshot||P.failed)return;P.filmPaused=false;enter(actualPosition());if(P.station===8&&P.article){P.articleSeen=true;showArticle();}renderingStatus();});
$('#nr-task').addEventListener('click',async()=>{
  if(P.snapshot?.run?.status==='paused'){await startRun(true);return;}
  try{await fetchJSON('/api/pause',{topic_id:P.topic,paused:true});await poll();}
  catch(e){setText('#nr-status','暂停后台失败：'+e.message);}
});
$('#nr-back').addEventListener('click',()=>{
  P.started=false;P.selectionEpoch++;P.launching=null;resetPresentation();
  $('#nr-floor').hidden=true;$('#nr-opening').hidden=false;$('#nr-start').disabled=false;
  renderingStatus();updateFrame(true);loadIndex();
});
$('#nr-workshop').addEventListener('click',()=>window.open('/newsroom/workbench/','_blank','noopener,noreferrer'));
$('#nr-legacy-studio').addEventListener('click',()=>window.open('/studio/','_blank','noopener,noreferrer'));
window.addEventListener('newsroom:open-article',()=>{if(P.article&&actualPosition()===8){P.articleSeen=true;showArticle();}});
window.addEventListener('newsroom:production-ready',()=>{updateFrame(true);$('#nr-sound').hidden=!window.__bao?.sound;});
$('#nr-sound').addEventListener('click',async()=>{
  const b=$('#nr-sound'),on=b.getAttribute('aria-pressed')!=='true';b.disabled=true;if(on)b.textContent='声音 · 取';
  try{await window.__bao.sound(on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'声音 · 开':'声音 · 关';}
  catch{b.setAttribute('aria-pressed','false');b.textContent='声音 · 没取到';}
  finally{b.disabled=false;}
});
document.addEventListener('newsroom:production-ready',()=>updateFrame(true));
loadIndex();
const beat=setInterval(()=>{if(!P.started){if(!P.lastFrameKey)updateFrame();return;}autoAdvance();renderingStatus();updateFrame();},500);
const backendClock=setInterval(()=>{if(P.started&&!document.hidden)poll();},1600);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&P.started)poll();});
window.addEventListener('pagehide',()=>{clearInterval(beat);clearInterval(backendClock);});
