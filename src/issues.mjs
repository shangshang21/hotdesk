// 报馆的档案架：人盖过章的稿子印成一期报纸，存下当时的样子。
// 只有网页上的人工操作能走到这里；Agent 工具和命令行都没有这个入口。
import {now} from './store.mjs';

const sheet=(store,id,w,r)=>{
  const d=store.detail(id),research=d.artifacts.find(a=>a.valid&&a.stage==='research')?.content?.facts||[];
  const src=new Map(d.sources.map(s=>[s.id,s]));
  const web=u=>{try{const x=new URL(u);return ['http:','https:'].includes(x.protocol)?x.href:null;}catch{return null;}};
  return {
    slip:d.title,
    synthetic:d.sources.length>0&&d.sources.every(s=>s.metadata?.synthetic===true),
    drafts:w.content.drafts.map(x=>({platform:x.platform,title:x.title,reader_question:x.reader_question||'',blocks:(x.blocks||[]).map(b=>({text:b.text,refs:b.refs||[]}))})),
    facts:research.map(f=>({id:f.id,claim:f.claim,status:f.status,evidence:(f.evidence||[]).map(e=>({quote:e.quote||'',source:src.get(e.source_id)?.title||e.source_id,url:web(src.get(e.source_id)?.url)}))})),
    image:d.images?.[0]?{topic:id,id:d.images[0].id}:null,
    write_id:w.id,review_id:r.id,
  };
};
const current=(store,id)=>{
  const w=store.latest(id,'write'),r=store.latest(id,'review');
  if(!w||!r||r.content.verdict!=='pass')throw new Error('稿子还没过审，盖不了章');
  return {w,r};
};
const row=x=>({no:x.no,topic_id:x.topic_id,printed_at:x.printed_at,...JSON.parse(x.paper)});

// 还没盖章时给人看的清样；已经印过就把那一期一起带上。
export function proof(store,id){
  store.topic(id);const {w,r}=current(store,id),old=store.db.prepare('SELECT * FROM issues WHERE write_id=?').get(w.id);
  return old?row(old):{no:null,topic_id:id,printed_at:null,...sheet(store,id,w,r)};
}
export function print(store,{topic_id,expected_write_id,expected_review_id}={}){
  store.topic(topic_id);
  return store.transaction(()=>{
    const {w,r}=current(store,topic_id);
    if(w.id!==expected_write_id||r.id!==expected_review_id){const e=new Error('稿子刚刚改过，请看过新的清样再盖章');e.status=409;throw e;}
    const old=store.db.prepare('SELECT * FROM issues WHERE write_id=?').get(w.id);if(old)return row(old);
    const no=(store.db.prepare('SELECT MAX(no) n FROM issues').get().n||0)+1,at=now();
    store.approve(topic_id);
    store.db.prepare('INSERT INTO issues(no,topic_id,write_id,printed_at,paper) VALUES(?,?,?,?,?)').run(no,topic_id,w.id,at,JSON.stringify(sheet(store,topic_id,w,r)));
    store.event(topic_id,'issue_printed',{no,artifact:w.id});
    return row(store.db.prepare('SELECT * FROM issues WHERE no=?').get(no));
  });
}
export const shelf=store=>store.db.prepare('SELECT * FROM issues ORDER BY no').all().map(x=>{const p=JSON.parse(x.paper);return {no:x.no,printed_at:x.printed_at,slip:p.slip,title:p.drafts[0]?.title||p.slip,synthetic:p.synthetic};});
export function issue(store,no){const x=store.db.prepare('SELECT * FROM issues WHERE no=?').get(Number(no));if(!x)throw new Error('架子上没有这一期');return row(x);}
