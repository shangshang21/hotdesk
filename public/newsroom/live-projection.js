// Read-only, stage-specific paper slip. Never substitute pre-rendered example
// text for today's topic or use historical/non-current artifacts.
const clean=(v,n=160)=>typeof v==='string'?[...v.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim()].slice(0,n).join(''):'';
const list=x=>Array.isArray(x)?x:[];
const number=x=>Number.isInteger(x)&&x>=0?x:null;
const platform={toutiao:'头条',penguin:'企鹅',baijiahao:'百家',weitoutiao:'微头条',video60:'口播'};
const status={confirmed:'已确认',disputed:'有争议',unknown:'待核对',unverified:'待核对'};
const recommendation={research:'继续核查',observe:'暂留观察',skip:'跳过选题'};
const verdicts={pass:'审稿通过',revise:'需要返修',blocked:'审稿阻断'};
export function projectStage(station,{story={},counts={},review={},topicTitle='',synthetic=false,stale=false,articleReady=false,articleTitle=''}={}){
  const topic=stale?'':clean(story?.title||topicTitle,180),rows=(xs,key,max=3)=>list(xs).map(x=>({...x,value:clean(x?.[key],180)})).filter(x=>x.value).slice(0,max);
  const result=(kind,label,lines=[])=>({kind,label,topic,synthetic:!!synthetic,stale:!!stale,lines:lines.map(v=>clean(v,180)).filter(Boolean)});
  if(stale)return result('offline','连接中断',['等后台重新连接；旧稿签已隐藏。']);
  if(station===0)return result('topic','本次选题',[topic?'开馆，等待后台实际工序。':'尚未收到选题。']);
  if(station===1){
    const sources=rows(story?.sourceTitles,'title',2),total=number(counts?.sources);
    return result('sources','本次线索'+(total===null?'':` · ${total}份记录`),sources.length?sources.map(x=>(clean(x.platform,24)||'来源')+'｜'+x.value):['等待实际来源。']);
  }
  if(station===2){
    const ed=story?.editor,decision=recommendation[ed?.recommendation];
    return result('editor','初筛结论'+(decision?' · '+decision:''),decision?[clean(ed.readerQuestion)||clean(ed.summary)||decision]:['等待当前初筛结论。']);
  }
  if(station===3){
    const facts=rows(story?.factLines,'claim',8),first=facts.find(f=>f.status==='disputed')||facts.find(f=>f.status!=='confirmed')||facts[0];
    const confirmed=number(counts?.confirmed),total=number(counts?.facts);
    return result('facts','核验主张'+(confirmed!==null&&total!==null?` · ${confirmed}/${total} 已确认`:''),first?[`${status[first.status]||'待核对'}｜${first.value}`]:['等待本次事实主张与证据。']);
  }
  if(station===4){
    const angle=story?.angle,opinion=story?.opinion;
    if(angle?.selected===true&&clean(angle.title))return result('angle','已选写作角度',[angle.title]);
    if(angle&&clean(angle.summary))return result('angle-suggestion','采编角度建议 · 未选定',[angle.summary]);
    if(opinion&&opinion.status==='insufficient')return result('opinion','网友讨论 · 素材不足',[clean(opinion.summary)||'暂无可信网友讨论。']);
    if(opinion&&(clean(opinion.summary)||list(opinion.focus).some(x=>clean(x))))return result('opinion','本次讨论摘要 · 非事实',[clean(opinion.summary)||list(opinion.focus).find(x=>clean(x))]);
    return result('angle','写作角度',['等待当前采编角度。']);
  }
  if(station===5){
    const ds=rows(story?.draftTitles,'title',3);return result('drafts','本次平台稿件',ds.length?ds.map(d=>(platform[d.platform]||clean(d.platform,20)||'稿件')+'｜'+d.value):['等待本次有效稿件。']);
  }
  if(station===6){
    const rd=story?.review,verdict=rd?.verdict||review?.verdict,word=verdicts[verdict],issueCount=number(rd?.issueCount)??number(review?.issues);
    if(!word)return result('review','审稿状态',['等待本次审查，尚未发布。']);
    const state=word+(issueCount===null?'':` · ${issueCount}项意见`)+(verdict==='pass'?(review?.approved?' · 已人工确认':' · 待人工确认'):'');
    return result('review','本次'+state,[clean(rd?.summary)||'审稿结果来自当前有效产物。','未发布。']);
  }
  if(station===8)return result('article','当前校样',[articleReady&&clean(articleTitle)?clean(articleTitle):'等待本次有效成稿。']);
  return result('waiting','本次记录',['等待实际工序。']);
}
