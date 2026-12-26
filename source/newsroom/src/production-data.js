// This module only exposes data actually delivered by the production controller.
// The ordinary scroll story uses its authored illustrations unchanged.
export const production = typeof document !== 'undefined' && (new URLSearchParams(location.search).get('production') === '1' || document.body?.dataset.production === 'true');
const clean = (v, n=120) => typeof v === 'string' ? [...v.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim()].slice(0,n).join('') : '';
const arr=x=>Array.isArray(x)?x:[];
const rows=(x,fn)=>arr(x).slice(0,28).map(fn);
const count=x=>Number.isInteger(x)&&x>=0?x:arr(x).length;
export const story={title:'',sources:[],facts:[],drafts:[],sourceCount:0,factCount:0,confirmed:0,synthetic:false,article:null,editor:null,opinion:null,angle:null,review:null,version:0};
let signature='';
const textOf=d=>clean(d?.body || arr(d?.blocks).map(x=>x?.text).filter(Boolean).join('\n'),500);
const draftOf=x=>({title:clean(x?.title),platform:clean(x?.platform,24),body:textOf(x)});
export function updateStory(input={}){
  const sources=rows(input.sourceTitles??input.sources,x=>({title:clean(x?.title??x),platform:clean(x?.platform,14),kind:clean(x?.kind,16)})).filter(x=>x.title);
  const facts=rows(input.factLines??input.facts,x=>({claim:clean(x?.claim??x),status:clean(x?.status,24)})).filter(x=>x.claim);
  const drafts=rows(input.draftList??input.drafts,draftOf).filter(x=>x.title);
  const article=input.article&&typeof input.article==='object'?draftOf(input.article):null;
  const e=input.editor,o=input.opinion,a=input.angle,r=input.review;
  const editor=e&&typeof e==='object'?{recommendation:clean(e.recommendation,20),readerQuestion:clean(e.readerQuestion,160),summary:clean(e.summary,160)}:null;
  const opinion=o&&typeof o==='object'?{status:clean(o.status,20),summary:clean(o.summary,160),focus:arr(o.focus).slice(0,2).map(v=>clean(v,100)).filter(Boolean)}:null;
  const angle=a&&typeof a==='object'?{selected:a.selected===true,title:a.selected===true?clean(a.title,160):'',summary:clean(a.summary,160)}:null;
  const review=r&&typeof r==='object'?{verdict:clean(r.verdict,24),issueCount:Number.isInteger(r.issueCount)&&r.issueCount>=0?r.issueCount:null,summary:clean(r.summary,160)}:null;
  const data={title:clean(input.title),sources,facts,drafts,editor,opinion,angle,review,sourceCount:count(input.sourceCount??input.sources??sources),factCount:count(input.factCount??input.facts??facts),confirmed:Number.isInteger(input.confirmed)&&input.confirmed>=0?input.confirmed:facts.filter(x=>x.status==='confirmed').length,synthetic:input.synthetic===true,article};
  const key=JSON.stringify(data);
  if(key===signature)return false;
  signature=key;Object.assign(story,data);story.version++;return true;
}
export const splitText=(s,size,limit=3)=>{const chars=[...clean(s,120)];const out=[];for(let i=0;i<chars.length&&out.length<limit;i+=size)out.push(chars.slice(i,i+size).join(''));if(chars.length>size*limit&&out.length)out[out.length-1]=[...out.at(-1)].slice(0,-1).join('')+'…';return out};
export const prodFont=(name='Bao')=>name+', "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif';
