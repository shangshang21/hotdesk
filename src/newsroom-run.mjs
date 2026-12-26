// One bounded, explicitly requested production run per local topic. The active
// process set supplies liveness during work between claims; SQLite supplies
// authoritative persisted draft/review state. No approval or publish path here.
import { existsSync, readFileSync, lstatSync } from 'node:fs';
import { basename, join } from 'node:path';
import { now, uid } from './store.mjs';
import { modelConfigured, runPipeline } from './worker.mjs';
const active = new Set();
const runKey = id => 'newsroom_run:' + id;
const liveKey = (store,id) => store.dir + '\0' + id;

export function demoTopic(store){
  if(process.env.HOTDESK_NEWSROOM_DEMO!=='1'||!/^demo-data-film-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(basename(store.dir)))return false;
  try {
    const file=join(store.dir,'NEWSROOM_SYNTHETIC_CASES.json');
    if(!existsSync(file)||lstatSync(store.dir).isSymbolicLink()||!lstatSync(file).isFile())return false;
    const m=JSON.parse(readFileSync(file,'utf8'));
    return m.synthetic===true&&typeof m.film==='string'&&!store.topic(m.film).merged_into&&store.topic(m.film).title.startsWith('【合成演示】')?m.film:null;
  } catch{return false;}
}
export const demoAllowed=(store,id)=>demoTopic(store)===id;
function shape(store,id){
  const topic=store.topic(id), stage=store.next(id), write=store.latest(id,'write'),review=store.latest(id,'review');
  const decision=store.latest(id,'editor')?.content?.recommendation??null;
  const claim=store.db.prepare("SELECT stage FROM claims WHERE topic_id=? AND status='active' AND expires_at>? LIMIT 1").get(id,now());
  const job=store.db.prepare("SELECT kind FROM jobs WHERE topic_id=? AND status='running' LIMIT 1").get(id);
  return {topic,stage,write,review,decision,claim,job};
}
export function newsroomRunView(store,id){
  const d=shape(store,id),r=store.setting(runKey(id),null);
  const verdict=d.review?.content?.verdict;
  const articleReady=!!(d.write&&d.review&&verdict==='pass');
  const isLive=active.has(liveKey(store,id));
  let status='waiting',blockReason=null,error=null;
  if(d.topic.paused){status='paused';blockReason='paused';}
  else if(articleReady){status='complete';}
  else if(verdict==='revise'||verdict==='blocked'){blockReason='needs_revision';}
  else if(isLive){status=r?.status==='preparing'?'preparing':'running';}
  else if(d.claim||d.job){status='running';}
  else if(r?.status==='failed'){status='failed';blockReason='worker_error';error=r.error??'处理未完成';}
  else if(['preparing','running'].includes(r?.status)){blockReason='interrupted';}
  else if(d.decision==='skip'&&d.stage==='research'){blockReason='skipped';}
  else if(d.decision==='observe'&&d.stage==='research'){blockReason='observation';}
  else if(d.stage==='collect'){blockReason='needs_sources';}
  else if(r?.mode!=='demo'&&!modelConfigured()){blockReason='no_worker';}
  else if(r?.status==='waiting'&&r?.blockReason){blockReason=r.blockReason;}
  return {id:r?.id??null,status,mode:r?.mode??null,started_at:r?.started_at??null,
    error,blockReason,articleReady,terminal:status==='complete'||['needs_revision','skipped','observation'].includes(blockReason),
    modelConfigured:modelConfigured(),demoAvailable:demoAllowed(store,id),stage:d.stage,
    writeId:d.write?.id??null,reviewId:d.review?.id??null};
}
const payload = (store,id,message) => { const run=newsroomRunView(store,id);return {run_id:run.id,status:run.status,message,run}; };
export function startNewsroomRun(store,{topic_id:id,mode, resume=false}){
  if(typeof id!=='string'||!id)throw new Error('请选择一个话题。');
  if(!['demo','production'].includes(mode)||typeof resume!=='boolean')throw new Error('请选择有效的运行模式。');
  // No user-controlled marker path; demo is available only in an explicit isolated test launch.
  if(mode==='demo'&&!demoAllowed(store,id))throw new Error('此话题未启用隔离合成演示。');
  let d=shape(store,id);
  if(d.topic.merged_into)throw new Error('该话题已合并，请选择有效话题。');
  const key=liveKey(store,id);
  if(active.has(key)||d.claim||d.job){
    if(!store.setting(runKey(id),null))store.setSetting(runKey(id),{id:uid('nr'),mode,started_at:now(),status:'waiting',error:null,blockReason:null});
    return payload(store,id,'此话题已有处理者，继续读取真实进度。');
  }
  if(d.topic.paused&&resume){store.pause(id,false);d=shape(store,id);}
  const previous=store.setting(runKey(id),null);
  const current={id:uid('nr'),mode,started_at:now(),status:'waiting',error:null,blockReason:null};
  // Repeated starts without progress keep the same run ID. Explicit retries are
  // accepted for interrupted or failed runs and never reset valid artifacts.
  if(previous?.mode===mode&&!resume&&previous.status==='waiting')current.id=previous.id,current.started_at=previous.started_at;
  const save=(patch)=>{Object.assign(current,patch);store.setSetting(runKey(id),current);};
  save({});
  if(d.topic.paused){save({status:'paused',blockReason:'paused'});return payload(store,id,'任务已暂停。显式继续后才能运行。');}
  if(d.write&&d.review?.content?.verdict==='pass'){save({status:'complete'});return payload(store,id,'已有通过审稿的有效稿件，待人工确认。');}
  const verdict=d.review?.content?.verdict;
  const reason=verdict==='revise'||verdict==='blocked'?'needs_revision':
    d.stage==='research'&&d.decision==='skip'?'skipped':
    d.stage==='research'&&d.decision==='observe'?'observation':
    mode==='production'&&d.stage==='collect'?'needs_sources':
    mode==='production'&&!modelConfigured()?'no_worker':null;
  if(reason){save({blockReason:reason});return payload(store,id,({needs_revision:'审稿要求返修，请先处理有效工序。',skipped:'初筛建议跳过，未自动推进。',observation:'初筛建议观察，未自动推进。',needs_sources:'请先提供真实素材；目前没有来源。',no_worker:'没有配置自动模型；等待外部 Agent 通过 MCP/CLI 领取工序。'})[reason]);}
  save({status:'preparing'});active.add(key);
  // Promise scheduling keeps the HTTP response fast; active is locked synchronously
  // before any await, and every real mutation is through claim/submit validation.
  Promise.resolve().then(async()=>{
    save({status:'running'});
    if(mode==='demo'){
      const {runDemoPipeline}=await import('./newsroom-demo.mjs');
      await runDemoPipeline(store,id);
    }else await runPipeline(store,id);
    const next=shape(store,id);
    if(next.topic.paused)save({status:'paused',blockReason:'paused'});
    else if(next.write&&next.review?.content?.verdict==='pass')save({status:'complete',blockReason:null});
    else save({status:'waiting',blockReason:null});
  }).catch(e=>{
    // Avoid showing provider responses, secrets, or stack traces in the browser.
    const paused=store.topic(id).paused;
    save({status:paused?'paused':'failed',blockReason:paused?'paused':'worker_error',error:paused?null:'处理失败，未完成工序。请查看任务诊断后再重试。'});
    store.event(id,'newsroom_run_error',{run_id:current.id,kind:paused?'paused':'worker_error'});
  }).finally(()=>active.delete(key));
  return payload(store,id,'任务已开始准备。动画由实际工序更新驱动。');
}
