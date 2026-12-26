// Read-only projection: the illustrated newsroom does not interpret raw artifact JSON
// as animation events. Every count derives from current valid persisted artifacts.
import {STAGES, now, normalize} from './store.mjs';
import {newsroomRunView,demoTopic} from './newsroom-run.mjs';
const stationFor={collect:1,editor:2,research:3,opinion:4,benchmark:4,angles:4,write:5,review:6,done:6};
// The scene projection is intentionally short. No raw source bodies, draft
// paragraphs, provider responses or historical artifacts leave this endpoint.
const short=(value,max=120)=>typeof value==='string'?[...value.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim()].slice(0,max).join('')||null:null;
const rows=value=>Array.isArray(value)?value:[];
export function newsroomVisual(store,id){
  const d=store.topic(id);
  const valid=new Map(store.db.prepare('SELECT id,stage,version FROM artifacts WHERE topic_id=? AND valid=1 ORDER BY version').all(id).map(a=>[a.stage,a]));
  const historical=new Set(store.db.prepare('SELECT DISTINCT stage FROM artifacts WHERE topic_id=? AND valid=0').all(id).map(a=>a.stage));
  const sources=store.db.prepare('SELECT kind,body,title,platform FROM sources WHERE topic_id=? ORDER BY observed_at DESC').all(id);
  const images=store.setting('images:'+id,[]);
  const latestEvent=store.db.prepare('SELECT id,kind,at FROM events WHERE topic_id=? ORDER BY id DESC LIMIT 1').get(id)??null;
  const entry=store.latest(id,'editor')?.content, facts=store.latest(id,'research')?.content?.facts??[];
  const opinion=store.latest(id,'opinion')?.content, angles=store.latest(id,'angles')?.content;
  const chosen=rows(angles?.angles).find(x=>x.id===d.selected_angle);
  const write=store.latest(id,'write'), review=store.latest(id,'review');
  const verdict=review?.content?.verdict??null;
  const approved=!!(write&&d.approved_artifact===write.id&&verdict==='pass');
  const claim=store.db.prepare("SELECT stage,actor,expires_at FROM claims WHERE topic_id=? AND status='active' AND expires_at>? ORDER BY expires_at DESC LIMIT 1").get(id,now())??null;
  const job=store.db.prepare("SELECT kind,status,updated_at,error FROM jobs WHERE topic_id=? AND status='running' ORDER BY updated_at DESC LIMIT 1").get(id)??null;
  const invalid=STAGES.slice(1).find(stage=>!valid.has(stage)&&historical.has(stage));
  const hasSource=sources.some(s=>!['hotlist','benchmark'].includes(s.kind)&&normalize(s.body).length>=5);
  const stage=!hasSource?'collect':STAGES.slice(1).find(s=>!valid.has(s))??'done';
  const phase=d.paused?'paused':approved?'approved':verdict==='revise'||verdict==='blocked'?'needs_revision':verdict==='pass'?'awaiting_human':entry?.recommendation==='skip'?'skipped':(claim||job)?'running':invalid?'rework':stage==='collect'?'collecting':'awaiting_agent';
  const scene=approved?8:(phase==='skipped'||(phase==='paused'&&entry?.recommendation==='skip'))?2:(stationFor[stage]??0);
  const observed=sources.length;
  const completed=Number(hasSource)+STAGES.slice(1).filter(s=>valid.has(s)).length;
  return {
    topicId:id,revision:d.revision,updatedAt:d.updated_at,scene,phase,stage,
    story:{
      title:short(d.title,280),
      sourceTitles:sources.filter(s=>short(s.title)).slice(0,8).map(s=>({title:short(s.title,100),platform:short(s.platform,40),kind:s.kind})),
      editor:entry?{recommendation:entry.recommendation,readerQuestion:short(entry.reader_entry?.stake),summary:short(entry.reason)}:null,
      factLines:facts.filter(f=>short(f.claim)).slice(0,6).map(f=>({claim:short(f.claim),status:f.status})),
      opinion:opinion?{status:opinion.status,summary:short(opinion.sample_note),focus:rows(opinion.focus).map(x=>short(x.text)).filter(Boolean).slice(0,2)}:null,
      // A proposed angle is not a selected angle. Do not infer selection from
      // list order, language in the recommendation or an older invalid draft.
      angle:angles?{selected:!!chosen,title:short(chosen?.name),summary:short(chosen?.reader_promise??chosen?.hook??angles.recommendation)}:null,
      draftTitles:rows(write?.content?.drafts).filter(d=>short(d.title)).slice(0,5).map(d=>({title:short(d.title),platform:short(String(d.platform??''),30)})),
      review:review?{verdict,issueCount:rows(review.content.issues).length,summary:short(review.content.summary)}:null
    },
    progress:{completed,total:STAGES.length,stages:STAGES.map(s=>({stage:s,status:s==='collect'?(hasSource?'complete':'pending'):valid.has(s)?'complete':s===stage?(claim?.stage===s?'running':d.paused?'paused':'waiting'):'pending',version:valid.get(s)?.version??null}))},
    counts:{sources:observed,facts:facts.length,confirmed:facts.filter(x=>x.status==='confirmed').length,disputed:facts.filter(x=>x.status==='disputed').length,unknown:facts.filter(x=>x.status==='unknown').length,drafts:write?.content?.drafts?.length??0,images:images.length},
    review:{verdict,approved,writeId:write?.id??null,reviewId:review?.id??null,issues:review?.content?.issues?.length??0},
    waiting:{claim,job}, latestEvent,
    metrics:{impressions:null,reads:null,revenue:null,published:null},
    run:newsroomRunView(store,id),
  };
}

// Small workbench index for polling. No draft bodies, source snapshots, job results,
// video paths, or full historical artifacts are serialized in this frequent request.
export function newsroomIndex(store){
  const rows=store.db.prepare('SELECT id,title,revision,updated_at,paused,approved_artifact FROM topics WHERE merged_into IS NULL ORDER BY updated_at DESC LIMIT 300').all();
  const sourceQuery=store.db.prepare('SELECT kind,body FROM sources WHERE topic_id=?');
  const artifactQuery=store.db.prepare('SELECT DISTINCT stage FROM artifacts WHERE topic_id=? AND valid=1');
  const topics=rows.map(t=>{
    const sources=sourceQuery.all(t.id), valid=new Set(artifactQuery.all(t.id).map(a=>a.stage));
    const hasSource=sources.some(s=>!['hotlist','benchmark'].includes(s.kind)&&normalize(s.body).length>=5);
    const next=t.paused?'paused':!hasSource?'collect':STAGES.slice(1).find(s=>!valid.has(s))??'done';
    return {...t,next,source_count:sources.length};
  });
  const jobs=store.db.prepare('SELECT id,topic_id,kind,status,updated_at,error FROM jobs ORDER BY created_at DESC LIMIT 50').all().map(j=>({...j,input:{topic_id:j.topic_id}}));
  const claims=store.db.prepare("SELECT topic_id,stage,actor,expires_at FROM claims WHERE status='active' AND expires_at>?").all(now());
  const demo_topic_id=demoTopic(store)||null;
  return {topics,jobs,claims,demo_enabled:!!demo_topic_id,demo_topic_id,config:{feeds:store.setting('feeds',[]).map(x=>({id:x.id,name:x.name}))}};
}
