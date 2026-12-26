// Only for explicit synthetic film rehearsal, never for real article jobs.
// Calls the same Store/Hotdesk ingestion, claim and submit validators as an external agent.
import assert from 'node:assert/strict';
import {readFileSync, lstatSync} from 'node:fs';
import {basename, join} from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';
import {now} from './store.mjs';
import {callTool} from './tools.mjs';
import {examples} from './pipeline.mjs';

const actor='报馆电影演练（合成夹具，无模型调用）';
const materials = [
  ['梧桐阅览室试行通知', 'https://example.org/newsroom/library-notice', '试行期为十四天。开放时间由晚上六点延至晚上九点。延时段借还书服务照常。周一闭馆安排不变。'],
  ['夜间开放便民手册', 'https://example.net/newsroom/library-guide', '夜间开放到晚上九点。持读者证可入馆。不设夜间活动报名，借还书照常。'],
];
const pieces = [
  { platform: 'toutiao', title: '下班还能借书，阅览室试开到晚九点', reader_question: '下班赶不上借书，试行能解决什么？', sections: [
    ['transition', '从前六点收门，等你下班，书架早熄灯了。这一次，时钟会往后拨三个小时。', []],
    ['fact', '演示通知里，梧桐阅览室会从晚六点关门改到晚九点，延长时段照样能借书、还书。', ['F1','F2']],
    ['analysis', '最大的变化不是书架多了几排，而是想借书的人不必再为关门时间提前请假。', ['F1','F2']],
    ['transition', '这是合成演示，不是真实通知。给你选，延长工作日开放还是周末多开半天？', []],
  ] },
  { platform: 'penguin', title: '从刷卡到借还，一次晚间进馆路线', reader_question: '晚上到门口，要带什么、能办什么？', sections: [
    ['transition', '别忙着空手出门。傍晚走到阅览室门口，你最先要找的不是预约码。', []],
    ['fact', '梧桐阅览室的演示便民手册写的是读者证入馆，不需要另报夜场活动；借阅柜台继续办理业务。', ['F2','F3']],
    ['analysis', '进门条件和服务流程都没换，改的是办理时间。把时间挪到晚饭后，原来的卡仍然有用。', ['F2','F3']],
    ['transition', '这是用于走查的虚构场景。要是你负责安排，宁可先开放阅览区，还是把服务柜台也留住？', []],
  ] },
  { platform: 'baijiahao', title: '试开到九点，是每天都能晚去吗？', reader_question: '试行时段、闭馆日和长期安排怎么区分？', sections: [
    ['transition', '看到“晚九点”，先别把它抄成永久时间表。决定出不出门的还有两行小字。', []],
    ['fact', '这份虚构公告仅安排了两周试开，周一照旧不开放；其他试行开放日晚九点关门。', ['F1','F4']],
    ['analysis', '试行把短期排班和长期承诺拆开。九点是本轮结束时刻，不是未来每个星期的固定答案。', ['F1','F4']],
    ['transition', '这篇是虚构的演示稿。遇到类似试行，你会等正式时间表，还是先找一个工作日晚去试试？', []],
  ] },
];
const fact = (id, claim, pairs, reason) => ({id, claim, status:'confirmed', evidence:pairs.map(([source_id,quote])=>({source_id,quote})), reason});
const draft = x => ({
  platform:x.platform, title:x.title, title_refs:x.sections[1][2], reader_question:x.reader_question,
  blocks:x.sections.map(([kind,text,refs])=>({kind,text,refs})),
  increments:[
    {type:'background',block_index:1,note:'交代演示材料中的试行信息'},
    {type:'concept',block_index:2,note:'说明这一版读者关心的实际变化'},
    {type:'impact',block_index:2,note:'把时间调整转换成到馆决策'},
  ],
});
async function importFixtures(s,t,rows) {
  const r=await callTool(s,'import_sources',{topic_id:t.id,sources:rows.map(([title,url,body,kind='article'])=>({
    kind, platform:'web', title:'【合成素材】'+title, url, body:'【虚构演示，非真实通知】'+body,
    metadata:{synthetic:true,fixture:true,label:'离线合成样例，不代表真实报道或联网核验'},
  }))},{origin:'web'});
  return r.sources.map(o=>o.id);
}
function stageContents(notice,guide){return {
    editor:{
    ...structuredClone(examples.editor), grade:'A', reason:'两份离线合成来源的时间口径一致，值得走查下班后的借阅安排。',
    recommendation:'research', missing:['实际到访量没有观测'],
    reader_entry:{new_information:'试行的开放时段后移三小时',target_reader:'下班后想借还图书的人',stake:'晚饭后能否借书',evidence_source_ids:[notice,guide],missing_questions:['哪些日期例外？']},
  },
    research:{
    facts:[
      fact('F1','演示材料称原晚六点闭馆，试行开放至晚九点。',[[notice,'晚上六点延至晚上九点'],[guide,'夜间开放到晚上九点']],'两份合成资料中的结束时刻相符'),
      fact('F2','模拟延时段仍办理借还。',[[notice,'延时段借还书服务照常'],[guide,'借还书照常']],'两页样本都明确借还业务'),
      fact('F3','虚构便民手册写明以读者证入馆。',[[guide,'持读者证可入馆']],'说明入馆条件'),
      fact('F4','模拟试行是十四天，周一闭馆不变。',[[notice,'试行期为十四天'],[notice,'周一闭馆安排不变']],'说明试行和闭馆的边界'),
      {id:'F5',claim:'试行后实际到访人数是否增加？',status:'unknown',evidence:[],reason:'没有实际到访统计；不得写成增长。'},
    ],
    gaps:['没有真实到访人数','无长期排班承诺'],
    as_of:now(),
    search_log:['阅览室 夜间开放','梧桐 试行通知','借还服务 晚间','开放日 周一','读者证 入馆','library pilot evening hours'].map((query,i)=>({query,lang:i===5?'en':'zh'})),
    essence:[{id:'E1',insight:'推迟关门时刻让原来赶不上的人多一段可用时间',plain:'书还是那些书，变的是下班后还有没有门可进。',fact_ids:['F1','F2'],boundary:'仅演示试行安排，不推断永久开放或客流变化。'}],
    causal_chains:[{from:'结束时刻推迟',to:'晚间可办理借还',mechanism:'既延长开放，也继续保留借还服务',fact_ids:['F1','F2'],uncertainty:'没有观测读者到访量'}],
    scenarios:[{premise:'在试行开放日到达',result:'持证可入馆办理借还',fact_ids:['F1','F2','F3'],watch_for:['有效期','闭馆日'],invalidators:['试行结束','闭馆日']}],
  },
    opinion:{status:'insufficient',sample_note:'这是离线演示，没有真实网友评论。',focus:[],support:[],oppose:[],questions:[],keywords:[],platform_differences:[],limitations:['无平台采样，不能推测舆情。']},
    benchmark:{status:'none_found',searched:['合成演示：夜间开放怎么写','合成演示：如何区分排班和试行'],items:[],consensus:[],gaps:[]},
    angles:{
    angles:[{id:'A1',name:'下班后能否借书',hook:'晚六点关门时人还在路上',audience_value:'按试行时间规划一次阅读',fact_ids:['F1','F2','F3','F4'],opinion_ids:[],titles:pieces.map(d=>d.title),gaps:['没有真实客流'],reader_promise:'交代开放时间、办事范围和例外',core_contrast:'下班后赶不上与晚间可借',template:'explanation',fulfillment:'每版回答不同到馆问题'}],
    recommendation:'采用 A1。只介绍规则，不猜客流。',
  },
    write:{angle_id:'A1',drafts:pieces.map(draft),notes:['三版来自虚构离线素材，不发布。']},
    review:{
    ...structuredClone(examples.review), verdict:'pass',
    issues:[{severity:'warning',platform:'all',text:'三版文字审查通过；未提供真实来源配图，交付包将标为待补全。',refs:[]}],
    summary:'三平台分别核对时刻、到馆要求与试行边界。合成演示，无发布授权；仍待人工确认。',
  },
};}

function ensureDemo(s,topicId){
  assert.equal(process.env.HOTDESK_NEWSROOM_DEMO,'1','电影演练仅允许明确 demo 环境');
  assert.ok(/^demo-data-film-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(basename(s.dir)),'非电影演练目录，拒绝执行');
  assert.ok(!lstatSync(s.dir).isSymbolicLink(),'禁止符号链接');
  const m=JSON.parse(readFileSync(join(s.dir,'NEWSROOM_SYNTHETIC_CASES.json'),'utf8'));
  assert.equal(m.synthetic,true,'不是合成演示');
  assert.equal(m.film,topicId,'不是隔离的演示话题');
  assert.ok(s.topic(topicId).title.startsWith('【合成演示】'),'演示标识缺失');
  return m;
}
const stopped=(s,id,message)=>({completed:false,next:s.next(id),message});
async function waitWhileCurrent(s,id,stage,ms){
  const until=Date.now()+ms;
  while(Date.now()<until){
    if(s.topic(id).paused||s.next(id)!==stage)return false;
    await sleep(Math.min(200,Math.max(0,until-Date.now())));
  }
  return !s.topic(id).paused&&s.next(id)===stage;
}
const pacing={collect:3500,editor:2800,research:5600,opinion:1900,benchmark:1900,angles:2800,write:4800,review:3300};
export async function runDemoPipeline(s,topicId) {
  const m=ensureDemo(s,topicId), ready=s.topic(topicId), rate=process.env.HOTDESK_DEMO_FAST_TEST==='1'?.01:1;
  const wait=async stage=>waitWhileCurrent(s,topicId,stage,pacing[stage]*rate);
  if(s.topic(topicId).paused)return stopped(s,topicId,'演示已暂停');
  // Real ingestion. One line of synthetic lead is not evidence; the article sources arrive later.
  if(s.next(topicId)==='collect'){
    await importFixtures(s,ready,[['梧桐阅览室夜间开放线索','https://example.org/newsroom/film-headline','待核查试行开放时段（合成演示热榜标题）。','hotlist']]);
    if(!await wait('collect'))return stopped(s,topicId,'收集阶段已暂停或发生变化');
    await importFixtures(s,ready,materials);
  }
  const sources=s.sources(topicId);
  const notice=sources.find(x=>x.url===materials[0][1])?.id;
  const guide=sources.find(x=>x.url===materials[1][1])?.id;
  if(!notice||!guide)return stopped(s,topicId,'缺少预期演示资料');
  const content=stageContents(notice,guide);
  for(;;){
    if(s.topic(topicId).paused)return stopped(s,topicId,'演示已暂停');
    const stage=s.next(topicId);
    if(stage==='done'){
      assert.equal(s.latest(topicId,'review')?.content.verdict,'pass');
      assert.equal(s.latest(topicId,'write')?.content.drafts.length,3);
      return {completed:true,next:stage,message:'三平台合成演示稿件全部通过校验，待人工确认；未发布'};
    }
    if(!content[stage])return stopped(s,topicId,'当前阶段等待人工处理：'+stage);
    const lease=await callTool(s,'claim_task',{topic_id:topicId,actor});
    assert.equal(lease.task.stage,stage);
    const args={topic_id:topicId,stage,actor,basis:lease.basis,claim_id:lease.claim_id,content:content[stage]};
    try{
      if(!await wait(stage)){
        await callTool(s,'release_task',{claim_id:lease.claim_id,reason:'演练暂停或工序变化，释放实际租约'});
        return stopped(s,topicId,'当前工序已暂停或发生变化');
      }
      // Optional deliberately invalid quote: the normal validator MUST reject it.
      // This fixture switch is separate from stage progress; retry once, then proceed normally.
      if(m.failOnce&&stage==='research'&&!s.setting('film_demo_failed_once:'+topicId,false)){
        const invalid=structuredClone(args);invalid.content.facts[0].evidence[0].quote='此句未进入任何演示原文';
        try{await callTool(s,'submit_result',invalid);}
        catch(e){
          s.setSetting('film_demo_failed_once:'+topicId,true);
          await callTool(s,'release_task',{claim_id:lease.claim_id,reason:'离线演练中故意提交不在原文的引句，实际校验拒绝'});
          throw Error('实际事实核验拒绝：'+e.message+'。这是合成演练的失败路径，可重试继续。');
        }
        throw Error('预期非法引文被拒绝，实际却通过；停止演练');
      }
      await callTool(s,'submit_result',args);
    }catch(e){
      await callTool(s,'release_task',{claim_id:lease.claim_id,reason:'演练未提交：'+e.message}).catch(()=>{});
      if(s.topic(topicId).paused||s.next(topicId)!==stage)return stopped(s,topicId,'演练暂停或资料变更，已释放租约');
      throw e;
    }
  }
}
