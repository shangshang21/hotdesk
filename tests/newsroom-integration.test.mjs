import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { Store, STAGES } from '../src/store.mjs';
import { createApp } from '../src/server.mjs';
import { callTool } from '../src/tools.mjs';
import { examples } from '../src/pipeline.mjs';
import { addConceptSource, enrichResearch, addConceptIncrement } from './depth-fixture.mjs';
import { projectStage } from '../public/newsroom/live-projection.js';

// All test data is synthetic, generated in a disposable SQLite directory.
// No external calls, no configured model, no publication.
async function withApp(run, film = false) {
  const temp = mkdtempSync(join(tmpdir(), 'hotdesk-newsroom-test-'));
  const dir = film ? join(temp, 'demo-data-film-qa') : temp;
  const store = new Store(dir);
  const app = createApp(store);
  try {
    await new Promise((resolve, reject) => {
      app.once('error', reject);
      app.listen(0, '127.0.0.1', resolve);
    });
    const base = `http://127.0.0.1:${app.address().port}`;
    const get = (path, options) => fetch(base + path, options);
    const json = async (path, options) => {
      const res = await get(path, options);
      assert.equal(res.status, 200, path);
      return res.json();
    };
    const { token } = await json('/api/session');
    assert.match(token, /^[a-f0-9]{64}$/);
    const post = (path, data, { sendToken = true, origin = base } = {}) => get(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin, ...(sendToken ? { 'x-hotdesk-token': token } : {}) },
      body: JSON.stringify(data),
    });
    await run({ store, get, json, post });
  } finally {
    if (app.listening) await new Promise((resolve, reject) => app.close(e => e ? reject(e) : resolve()));
    store.close();
    rmSync(temp, { recursive: true, force: true });
  }
}

async function advanceWithFixture(store, id, source, concept, only, variant = null) {
  const actor = '[TEST] 报馆验收';
  for (const stage of STAGES.slice(1)) {
    if (store.latest(id, stage)) continue;
    const c = structuredClone(examples[stage]);
    if (stage === 'research') {
      c.facts = [{ id: 'F1', claim: '测试公告称十月一日起开放至晚上九点。', status: 'confirmed',
        evidence: [{ source_id: source.id, quote: '延长开放至晚上九点' }], reason: '合成公告原文' }];
      enrichResearch(c, concept);
    }
    if (stage === 'opinion') Object.assign(c, { status: 'insufficient', focus: [], support: [], oppose: [], questions: [], keywords: [], platform_differences: [] });
    if (stage === 'benchmark') Object.assign(c, { status: 'none_found', items: [], gaps: [], consensus: [] });
    if (stage === 'angles') c.angles[0].opinion_ids = [];
    if (stage === 'write') {
      c.drafts[0].blocks = c.drafts[0].blocks.filter(b => b.kind !== 'opinion');
      c.drafts[0].increments = [
        { type: 'background', block_index: 1, note: '合成开放时间公告' },
        { type: 'impact', block_index: 0, note: '合成读者使用场景' },
      ];
      c.drafts = c.drafts.map(addConceptIncrement);
    }
    // A second independent synthetic topic uses different stored evidence and
    // valid editorial summaries. Existing test cases retain their exact fixture.
    if(variant){
      if(stage==='editor'){
        c.reason=variant.reason;
        c.reader_entry={new_information:variant.quote,target_reader:'合成验收读者',stake:variant.hook,evidence_source_ids:[source.id],missing_questions:[]};
      }
      if(stage==='research'){
        c.facts[0].claim=variant.claim;
        c.facts[0].evidence=[{source_id:source.id,quote:variant.quote},{source_id:concept.id,quote:variant.quote}];
      }
      if(stage==='angles')Object.assign(c.angles[0],{name:variant.angle,hook:variant.hook,titles:[variant.draft]});
      if(stage==='write'){
        c.drafts[0].title=variant.draft;
        c.drafts[0].blocks.find(b=>b.kind==='fact').text=variant.factBlock;
      }
      if(stage==='review')c.summary=variant.summary;
    }
    const claim = await callTool(store, 'claim_task', { topic_id: id, actor });
    await callTool(store, 'submit_result', { topic_id: id, stage, actor, basis: claim.basis, claim_id: claim.claim_id, content: c });
    if (stage === only) return;
  }
}

test('工作台与原报馆场景由同一源加载：入口、脚本、样式、场景资产及 CSP', async () => withApp(async ({ get }) => {
  const route = await get('/newsroom', { redirect: 'manual' });
  assert.equal(route.status, 302);
  assert.equal(route.headers.get('location'), '/newsroom/');

  const page = await get('/newsroom/');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type'), /^text\/html/);
  assert.match(page.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  assert.match(page.headers.get('content-security-policy'), /connect-src 'self'/);
  const html = await page.text();
  assert.match(html, /报馆/);
  assert.match(html, /production\.js/);
  assert.match(html, /production\.css/);
  assert.match(html, /<canvas\b/);
  assert.doesNotMatch(html, /<iframe\b/);
  const desk = await get('/newsroom/workbench/');
  assert.equal(desk.status,200);
  assert.match(await desk.text(), /workbench\.js/);

  const scene = await get('/newsroom/scene/index.html?workbench=1&s=0');
  assert.equal(scene.status, 200);
  assert.match(scene.headers.get('content-security-policy'), /frame-ancestors 'self'/);
  assert.match(scene.headers.get('content-security-policy'), /media-src 'none'/);
  assert.match(await scene.text(), /<canvas\b/);
  for (const [file, mime] of [
    ['workbench.js', /^text\/javascript/], ['workbench.css', /^text\/css/],
    ['scene/app.js', /^text\/javascript/], ['scene/style.css', /^text\/css/],
    ['scene/fonts/song.woff2', /^font\/woff2/], ['scene/sound/press.m4a', /^audio\/mp4/], ['scene/stills/2.jpg', /^image\/jpeg/],
  ]) {
    const res = await get('/newsroom/' + file);
    assert.equal(res.status, 200, file);
    assert.match(res.headers.get('content-type'), mime);
    assert.ok((await res.arrayBuffer()).byteLength, file);
  }
}));

test('新首页默认报馆，查询参数保持；旧完整图文/视频后台和原资产地址仍可访问', async()=>withApp(async({get})=>{
  for(const [path,wanted] of [['/','/newsroom/'],['/?film=clips&demo=1','/newsroom/?film=clips&demo=1'],['/studio?mode=video','/studio/?mode=video']]){
    const r=await get(path,{redirect:'manual'});assert.equal(r.status,302,path);assert.equal(r.headers.get('location'),wanted);
  }
  const current=await get('/');assert.equal(current.status,200);assert.match(current.url,/\/newsroom\/$/);
  const page=await current.text();assert.match(page,/production\.js/);assert.doesNotMatch(page,/id="btn-mode-video"/);
  const studio=await get('/studio/');assert.equal(studio.status,200);const html=await studio.text();
  assert.match(html,/id="btn-mode-article"/);assert.match(html,/id="btn-mode-video"/);assert.match(html,/id="workspace"/);
  assert.match(html,/\/studio\/app\.js/);assert.match(html,/\/studio\/style\.css/);assert.equal(await(await get('/studio/index.html')).text(),html);
  for(const [name,mime] of [['app.js',/^text\/javascript/],['style.css',/^text\/css/]]){
    const alias=await get('/'+name),asset=await get('/studio/'+name);assert.equal(alias.status,200);assert.equal(asset.status,200);assert.match(asset.headers.get('content-type'),mime);assert.equal(await alias.text(),await asset.text());
  }
  const bench=await get('/newsroom/workbench/');assert.match(await bench.text(),/\/studio\//);
  const raw=await get('/newsroom/scene/');assert.equal(raw.status,200);assert.match(await raw.text(),/<canvas\b/);
  for(const path of ['/studio/other.mjs','/studio/'+encodeURIComponent('../src/server.mjs'),'/source/newsroom/package.json','/newsroom/'+encodeURIComponent('../../source/newsroom/package.json')])assert.equal((await get(path)).status,404,path);
}));

const projectDir=fileURLToPath(new URL('../',import.meta.url));
const rendererRoot=join(projectDir,'source/newsroom');
test('原作渲染器随仓库保留源码和锁定依赖，不需要原仓库或联网运行',()=>{
  const pkg=JSON.parse(readFileSync(join(projectDir,'package.json'),'utf8'));
  assert.match(pkg.scripts['build:newsroom'],/source\/newsroom/);
  const lock=JSON.parse(readFileSync(join(rendererRoot,'package-lock.json'),'utf8'));
  assert.ok(lock.packages['node_modules/three']?.integrity);assert.ok(lock.packages['node_modules/esbuild']?.integrity);
  for(const p of ['src/main.js','src/press.js','src/press-art.js','src/table.js','src/verify-art.js','src/production-data.js','tools/build.mjs','PROVENANCE.md'])assert.ok(existsSync(join(rendererRoot,p)),p);
  // 声音随仓库带着，但默认关：页面上的开关初始是关，点开以后才去取文件，而且每个文件都在仓库里。
  const page=readFileSync(join(projectDir,'public/newsroom/production.js'),'utf8');
  assert.match(page,/id="nr-sound" aria-pressed="false" hidden/);
  assert.match(readFileSync(join(rendererRoot,'src/main.js'),'utf8'),/let score=null,player=null;/);
  const sounds=join(projectDir,'public/newsroom/scene/sound');
  for(const item of Object.values(JSON.parse(readFileSync(join(sounds,'index.json'),'utf8'))))for(const f of item.files||[])assert.ok(existsSync(join(sounds,f)),f);
});
test('锁定依赖下的独立目录重建与发布的四项渲染资产逐字节匹配',{
  skip:!existsSync(join(rendererRoot,'node_modules/esbuild/package.json'))?'如需验证可重建性，请先 npm --prefix source/newsroom ci':false,
},()=>{
  const temp=mkdtempSync(join(tmpdir(),'hotdesk-render-rebuild-'));
  try{
    const cmd=spawnSync(process.execPath,[join(rendererRoot,'tools/build.mjs'),'--outdir',temp],{cwd:projectDir,encoding:'utf8',timeout:90000});
    assert.equal(cmd.status,0,cmd.error?.message||cmd.stderr||cmd.stdout);
    const files=['app.js','app.js.LEGAL.txt','index.html','style.css'];assert.deepEqual(readdirSync(temp).sort(),files.sort());
    for(const p of files)assert.deepEqual(readFileSync(join(temp,p)),readFileSync(join(projectDir,'public/newsroom/scene',p)),`重建 ${p} 与已提交资产不一致`);
  }finally{rmSync(temp,{recursive:true,force:true});}
});

test('静态路由只读自己的资产；跨站、有跨站来源的令牌、无令牌均不得改库', async () => withApp(async ({ get, json, post }) => {
  // Request a known sibling asset through an encoded separator, so the browser
  // does not normalize it before the containment check on the server.
  const sibling = await get('/newsroom/' + encodeURIComponent('../index.html'));
  assert.equal(sibling.status, 404);
  assert.doesNotMatch(await sibling.text(), /热点工坊/);
  assert.equal((await get('/newsroom/not-an-asset.mjs')).status, 404);
  const foreign = 'https://origin.invalid';
  assert.equal((await get('/newsroom/', { headers: { origin: foreign } })).status, 403);
  assert.equal((await get('/api/state', { headers: { origin: foreign } })).status, 403);
  const body = { title: '[TEST] 不允许创建' };
  assert.equal((await post('/api/tool/create_topic', body, { sendToken: false })).status, 403);
  assert.equal((await post('/api/tool/create_topic', body, { origin: foreign })).status, 403);
  assert.deepEqual((await json('/api/state')).topics, []);
}));

test('同源写入真实 SQLite：创建、采集状态、有效版本、暂停与恢复皆能回读', async () => withApp(async ({ store, json, post }) => {
  const response = await post('/api/tool/create_topic', { title: '[TEST] 社区阅览室临时延时' });
  assert.equal(response.status, 200);
  const { id } = await response.json();
  const topic = () => json('/api/topic/' + id);
  assert.equal((await topic()).next, 'collect');
  assert.equal((await json('/api/state')).topics[0].id, id);

  const source = store.addSource(id, { kind: 'article', platform: 'web', url: 'https://example.org/notice', title: '[TEST] 合成公告', body: '社区阅览室将于十月一日起延长开放至晚上九点。' });
  const concept = addConceptSource(store, id);
  assert.equal((await topic()).next, 'editor');
  await advanceWithFixture(store, id, source, concept, 'editor');
  const edited = await topic();
  assert.equal(edited.next, 'research');
  assert.equal(edited.artifacts[0].stage, 'editor');
  assert.equal(edited.artifacts[0].version, 1);
  assert.equal((await post('/api/pause', { topic_id: id, paused: true })).status, 200);
  assert.equal((await topic()).next, 'paused');
  assert.equal((await post('/api/pause', { topic_id: id, paused: false })).status, 200);
  assert.equal((await topic()).next, 'research');
}));

test('审稿通过不等于人工确认；真正人工确认后，重跑保留旧版并使原批准失效', async () => withApp(async ({ store, get, json, post }) => {
  const { id } = store.createTopic('[TEST] 本地数字报馆合成验收');
  const source = store.addSource(id, { kind:'article', platform:'web', title:'[TEST] 合成公告', url:'https://example.org/notice', body:'社区阅览室将于十月一日起延长开放至晚上九点。' });
  const concept = addConceptSource(store, id);
  const topic = () => json('/api/topic/' + id);
  const visual = () => json('/api/newsroom/visual/' + id);
  const approve = (options) => post('/api/approve', { topic_id: id }, options);
  assert.equal((await approve()).status, 400, '没有审稿不能批准');
  await advanceWithFixture(store, id, source, concept);
  const before = await topic();
  const write = before.artifacts.find(a => a.stage === 'write' && a.valid);
  const review = before.artifacts.find(a => a.stage === 'review' && a.valid);
  assert.equal(before.next, 'done');
  assert.equal(review.content.verdict, 'pass');
  const atReview = await visual();
  assert.equal(atReview.topicId, id);
  assert.equal(atReview.phase, 'awaiting_human');
  assert.equal(atReview.scene, 6);
  assert.deepEqual(atReview.counts, { sources: 2, facts: 1, confirmed: 1, disputed: 0, unknown: 0, drafts: 1, images: 0 });
  assert.deepEqual(atReview.review, { verdict: 'pass', approved: false, writeId: write.id, reviewId: review.id, issues: review.content.issues.length });
  assert.equal(atReview.progress.completed, atReview.progress.total);
  assert.deepEqual(atReview.metrics, { impressions: null, reads: null, revenue: null, published: null });
  await get('/newsroom/');
  await get('/newsroom/scene/index.html?workbench=1&s=6');
  assert.match(await (await get('/api/export/' + id)).text(), /待人工审核/);
  assert.equal((await topic()).approved_artifact, null);
  assert.equal((await approve({ sendToken: false })).status, 403);
  assert.equal((await approve({ origin: 'https://origin.invalid' })).status, 403);
  assert.equal((await topic()).approved_artifact, null);

  assert.equal((await approve()).status, 200);
  assert.equal((await topic()).approved_artifact, write.id);
  const approved = await visual();
  assert.equal(approved.scene, 8);
  assert.equal(approved.phase, 'approved');
  assert.equal(approved.review.approved, true);
  assert.equal(approved.latestEvent.kind, 'human_approved');
  assert.deepEqual(approved.metrics, atReview.metrics, '人工确认不推断发布和传播数据');
  assert.match(await (await get('/api/export/' + id)).text(), /人工已确认（仍未发布）/);
  assert.equal((await post('/api/tool/rerun_stage', { topic_id: id, stage: 'write' })).status, 200);
  const rerun = await topic();
  assert.equal(rerun.next, 'write');
  assert.equal(rerun.approved_artifact, null);
  for (const old of [write, review]) assert.equal(rerun.artifacts.find(a => a.id === old.id).valid, 0);
  const rework = await visual();
  assert.equal(rework.scene, 5);
  assert.equal(rework.phase, 'rework');
  assert.deepEqual(rework.review, { verdict: null, approved: false, writeId: null, reviewId: null, issues: 0 });
  assert.equal(rework.counts.drafts, 0);
  assert.equal(rework.counts.facts, atReview.counts.facts);
  assert.equal(rework.progress.completed, atReview.progress.completed - 2);
  assert.deepEqual(rework.progress.stages.find(s => s.stage === 'write'), { stage: 'write', status: 'waiting', version: null });
  assert.equal((await approve()).status, 400);
  await advanceWithFixture(store, id, source, concept);
  const rebuilt = await topic();
  assert.equal(rebuilt.next, 'done');
  assert.equal(rebuilt.approved_artifact, null);
  const nextWrite = rebuilt.artifacts.find(a => a.stage === 'write' && a.valid);
  const nextReview = rebuilt.artifacts.find(a => a.stage === 'review' && a.valid);
  assert.equal(nextWrite.version, write.version + 1);
  assert.notEqual(nextReview.id, review.id);
  const approveVersion = (versions) => post('/api/approve', { topic_id: id, ...versions });
  assert.equal((await approveVersion({ expected_write_id: write.id, expected_review_id: review.id })).status, 409);
  assert.equal((await approveVersion({ expected_write_id: nextWrite.id, expected_review_id: review.id })).status, 409);
  assert.equal((await approveVersion({ expected_write_id: nextWrite.id })).status, 409);
  assert.equal((await topic()).approved_artifact, null);
  assert.equal((await approveVersion({ expected_write_id: nextWrite.id, expected_review_id: nextReview.id })).status, 200);
  assert.equal((await topic()).approved_artifact, nextWrite.id);
  assert.match(await (await get('/api/export/' + id)).text(), /仍未发布/);
}));

test('视觉投影从存档读取：素材前暂停 → 线索 → 初筛领取 → 跳过，无虚构传播数字', async () => withApp(async ({ store, json, post }) => {
  const { id } = store.createTopic('[TEST] 仅供视觉投影的虚构选题');
  const visual = () => json('/api/newsroom/visual/' + id);
  const assertEmptyMetrics = d => assert.deepEqual(d.metrics, { impressions: null, reads: null, revenue: null, published: null });
  let projection = await visual();
  assert.equal(projection.stage, 'collect');
  assert.equal(projection.scene, 1);
  assert.equal(projection.phase, 'collecting');
  assert.equal(projection.progress.completed, 0);
  assertEmptyMetrics(projection);

  assert.equal((await post('/api/pause', { topic_id: id, paused: true })).status, 200);
  projection = await visual();
  assert.equal(projection.stage, 'collect', '暂停不能假装已完成采集');
  assert.equal(projection.scene, 1);
  assert.equal(projection.phase, 'paused');
  assert.equal(projection.progress.completed, 0);
  assert.equal((await post('/api/pause', { topic_id: id, paused: false })).status, 200);

  const actor = '[TEST] 初筛回归';
  store.addSource(id, { kind: 'article', platform: 'web', url: 'https://example.org/hypothetical', title: '[TEST] 虚构公告', body: '这是一份用于测试视觉映射的合成样本。' });
  const claim = await callTool(store, 'claim_task', { topic_id: id, actor });
  projection = await visual();
  assert.equal(projection.scene, 2);
  assert.equal(projection.phase, 'running');
  assert.equal(projection.waiting.claim.actor, actor);
  assert.equal(projection.progress.stages.find(s => s.stage === 'editor').status, 'running');
  assert.equal(projection.counts.sources, 1);
  const content = structuredClone(examples.editor);
  content.recommendation = 'skip';
  await callTool(store, 'submit_result', { topic_id: id, stage: 'editor', actor, basis: claim.basis, claim_id: claim.claim_id, content });
  projection = await visual();
  assert.equal(projection.phase, 'skipped');
  assert.equal(projection.scene, 2, '跳过仍留在选题判断工位');
  assert.equal(projection.progress.completed, 2);
  assert.equal(projection.waiting.claim, null);
  assert.deepEqual(projection.progress.stages.find(s => s.stage === 'editor'), { stage: 'editor', status: 'complete', version: 1 });
  assertEmptyMetrics(projection);
}));

test('电影启动：无模型明确等待、无素材不伪写、已有外部租约不重复执行、拒绝越权演示', async () => {
  const modelKeys=['HOTDESK_MODEL_ENDPOINT','HOTDESK_MODEL','HOTDESK_MODEL_KEY','HOTDESK_NEWSROOM_DEMO'];
  const saved=Object.fromEntries(modelKeys.map(k=>[k,process.env[k]]));
  for(const k of modelKeys)delete process.env[k];
  try {
    await withApp(async({store,json,post})=>{
      const {id}=store.createTopic('[TEST] 电影真实任务启动');
      const start=(args,options)=>post('/api/newsroom/start',{topic_id:id,mode:'production',...args},options);
      assert.equal((await start({}, {sendToken:false})).status,403);
      assert.equal((await start({}, {origin:'https://origin.invalid'})).status,403);
      assert.equal((await start({mode:'demo'})).status,400);
      let res=await start();
      assert.equal(res.status,200);
      let r=await res.json();
      assert.ok(r.run_id);
      assert.equal(r.status,'waiting');
      assert.equal(r.run.blockReason,'needs_sources');
      assert.equal(r.run.articleReady,false);
      assert.equal(store.artifacts(id).length,0);
      assert.equal((await start().then(r=>r.json())).run_id,r.run_id);

      store.addSource(id,{kind:'article',platform:'web',title:'合成测试原文',url:'https://example.org/movie-test',body:'这是一个用于验收真实启动状态的合成样本。'});
      r=await start().then(r=>r.json());
      assert.equal(r.status,'waiting');
      assert.equal(r.run.blockReason,'no_worker');
      assert.equal(store.artifacts(id).length,0);
      assert.equal((await json('/api/newsroom/state')).demo_enabled,false);
      assert.equal((await post('/api/pause',{topic_id:id,paused:true})).status,200);
      assert.equal((await start().then(r=>r.json())).status,'paused');
      r=await start({resume:true}).then(r=>r.json());
      assert.equal(r.status,'waiting');
      assert.equal(store.topic(id).paused,0);
      const task=await callTool(store,'claim_task',{topic_id:id,actor:'外部 Agent 测试'});
      res=await start();
      assert.equal(res.status,202);
      r=await res.json();
      assert.equal(r.status,'running');
      assert.equal(store.db.prepare("SELECT COUNT(*) AS n FROM jobs WHERE topic_id=?").get(id).n,0);
      assert.equal((await json('/api/newsroom/visual/'+id)).waiting.claim.actor,'外部 Agent 测试');
      await callTool(store,'release_task',{claim_id:task.claim_id,reason:'本地测试结束'});
      assert.equal((await json('/api/newsroom/visual/'+id)).run.status,'waiting');
    });
  } finally {
    for(const [k,v] of Object.entries(saved))if(v===undefined)delete process.env[k];else process.env[k]=v;
  }
});

test('隔离电影合成演练真实提交全工序，重复启动不重跑，失败保留事实缺口可恢复，不代签', async()=>{
  const keys=['HOTDESK_NEWSROOM_DEMO','HOTDESK_DEMO_FAST_TEST','HOTDESK_MODEL_ENDPOINT','HOTDESK_MODEL','HOTDESK_MODEL_KEY'];
  const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
  for(const k of keys)delete process.env[k];
  process.env.HOTDESK_NEWSROOM_DEMO='1';process.env.HOTDESK_DEMO_FAST_TEST='1';
  try{await withApp(async({store,post,json})=>{
    const {id}=store.createTopic('【合成演示】电影验收');
    writeFileSync(join(store.dir,'NEWSROOM_SYNTHETIC_CASES.json'),JSON.stringify({schema:1,synthetic:true,film:id,failOnce:true}));
    const unrelated=store.createTopic('真实业务中的普通测试标题');
    const start=(args={})=>post('/api/newsroom/start',{topic_id:id,mode:'demo',...args});
    assert.equal((await start({topic_id:unrelated.id})).status,400);
    const list=await json('/api/newsroom/state');
    assert.equal(list.demo_enabled,true);
    assert.equal(list.demo_topic_id,id);
    const visual=()=>json('/api/newsroom/visual/'+id);
    const awaitStatus=async(state)=>{
      const until=Date.now()+12000;
      let last;
      while(Date.now()<until){
        last=await visual();
        if(last.run.status===state)return last;
        await new Promise(resolve=>setTimeout(resolve,30));
      }
      assert.fail('未进入 '+state+'，最后 '+JSON.stringify(last?.run));
    };
    assert.equal((await visual()).progress.completed,0);
    let res=await start();
    assert.equal(res.status,202);
    const first=await res.json();
    assert.ok(first.run_id);
    const duplicate=await start().then(r=>r.json());
    assert.equal(duplicate.run_id,first.run_id);
    let v=await awaitStatus('failed');
    assert.equal(v.run.articleReady,false);
    assert.equal(v.run.blockReason,'worker_error');
    assert.equal(v.stage,'research');
    assert.equal(v.counts.drafts,0);
    assert.equal(store.latest(id,'research'),null);
    assert.equal(store.latest(id,'editor').version,1);
    res=await start({resume:true});
    assert.equal(res.status,202);
    v=await awaitStatus('complete');
    assert.equal(v.run.articleReady,true);
    assert.equal(v.run.terminal,true);
    assert.equal(v.progress.completed,v.progress.total);
    assert.equal(v.counts.sources,3);
    assert.equal(v.counts.facts,5);
    assert.equal(v.counts.confirmed,4);
    assert.equal(v.counts.unknown,1);
    assert.equal(v.counts.drafts,3);
    assert.equal(v.review.verdict,'pass');
    assert.equal(v.review.approved,false);
    assert.equal(store.topic(id).approved_artifact,null);
    assert.equal(store.artifacts(id).length,7);
    assert.deepEqual(v.metrics,{impressions:null,reads:null,revenue:null,published:null});
    const completedAgain=await start().then(r=>r.json());
    assert.equal(completedAgain.status,'complete');
    assert.equal(store.artifacts(id).length,7);
  },true);}finally{
    for(const [k,v] of Object.entries(saved))if(v===undefined)delete process.env[k];else process.env[k]=v;
  }
});

test('newsroom clip playback supports valid byte ranges and rejects invalid paths',async()=>{
  await withApp(async({get})=>{
    const path='/newsroom/scene/clips/1.mp4';
    const res=await get(path,{headers:{range:'bytes=0-15'}});
    assert.equal(res.status,206);
    assert.equal(res.headers.get('content-type'),'video/mp4');
    assert.equal(res.headers.get('accept-ranges'),'bytes');
    assert.match(res.headers.get('content-range'),/^bytes 0-15\/\d+$/);
    const buf=Buffer.from(await res.arrayBuffer());
    assert.equal(buf.length,16);
    assert.equal(buf.subarray(4,8).toString(),'ftyp');
    const tail=await get(path,{headers:{range:'bytes=-16'}});
    assert.equal(tail.status,206);assert.equal((await tail.arrayBuffer()).byteLength,16);
    assert.equal((await get(path,{headers:{range:'bytes=999999999999-'}})).status,416);
    assert.equal((await get('/newsroom/scene/clips/99.mp4')).status,404);
  });
});

test('portrait scenes 3–5 serve authored media and stills; other portrait paths are unavailable',async()=>{
  await withApp(async({get})=>{
    for(const n of [3,4,5]){
      const path=`/newsroom/scene/clips/portrait/${n}.mp4`;
      const first=await get(path,{headers:{range:'bytes=0-15'}});
      assert.equal(first.status,206,path);
      assert.equal(first.headers.get('content-type'),'video/mp4');
      assert.equal(first.headers.get('accept-ranges'),'bytes');
      assert.match(first.headers.get('content-range'),/^bytes 0-15\/\d+$/);
      const bytes=Buffer.from(await first.arrayBuffer());
      assert.equal(bytes.length,16);
      assert.equal(bytes.subarray(4,8).toString(),'ftyp');
      const tail=await get(path,{headers:{range:'bytes=-32'}});
      assert.equal(tail.status,206);
      assert.equal((await tail.arrayBuffer()).byteLength,32);
      assert.equal((await get(path,{headers:{range:'bytes=999999999999-'}})).status,416);
      const still=await get(`/newsroom/scene/stills/portrait/${n}.jpg`);
      assert.equal(still.status,200);assert.equal(still.headers.get('content-type'),'image/jpeg');
      assert.deepEqual([...new Uint8Array(await still.arrayBuffer()).slice(0,3)],[255,216,255]);
    }
    for(const n of [0,1,2,6,7,8,9,99]){
      assert.equal((await get(`/newsroom/scene/clips/portrait/${n}.mp4`,{headers:{range:'bytes=0-15'}})).status,404);
    }
  });
});

test('电影场景仅显示当前话题、来源与已核实记录，不泄露待审正文及历史数据', async () => withApp(async ({store,json}) => {
  const {id}=store.createTopic('[TEST] 场景实料校验');
  const read=()=>json('/api/newsroom/visual/'+id);
  let v=await read();
  assert.equal(v.story.title,'[TEST] 场景实料校验');
  assert.deepEqual(v.story.sourceTitles,[]);
  assert.deepEqual(v.story.factLines,[]);
  assert.equal(v.run.articleReady,false);
  const source=store.addSource(id,{kind:'article',platform:'web',title:'[TEST] 真实存入的素材',url:'https://example.org/visual',body:'社区阅览室将于十月一日起延长开放至晚上九点。'});
  const concept=addConceptSource(store,id);
  await advanceWithFixture(store,id,source,concept,'research');
  v=await read();
  assert.ok(v.story.sourceTitles.some(s=>s.title==='[TEST] 真实存入的素材'));
  assert.ok(v.story.factLines.length>0);
  assert.ok(v.story.factLines.every(f=>typeof f.claim==='string'));
  assert.equal(v.run.articleReady,false);
  assert.equal(v.metrics.impressions,null);
  store.addSource(id,{kind:'article',platform:'web',title:'[TEST] 新增素材',url:'https://example.org/new-visual',body:'新材料导致核实稿必须重新处理。'});
  v=await read();
  assert.deepEqual(v.story.factLines,[]);
  assert.equal(v.run.articleReady,false);
}));

test('两个独立选题的有效摘要不串台：未选角、等待、重采资料和失效稿件均不假装完成',async()=>withApp(async({store,json,post})=>{
  const topics=[
    {title:'【合成测试】银杏阅览室周日晚开放',source:'银杏合成值班公告',concept:'银杏合成读者说明',quote:'周日开到晚九点',claim:'银杏读者周日能借到晚九点。',reason:'银杏周日阅读是本轮范围',angle:'银杏周日晚间安排',hook:'银杏周日如何安排借书',draft:'银杏周日借阅时间有变化',factBlock:'请留意银杏阅览室周日延后关门的演练安排。',summary:'银杏校样核对周日开放边界'},
    {title:'【合成测试】水杉阅览室周三早开放',source:'水杉合成开放便民通知',concept:'水杉合成值班手册',quote:'周三早七点开门',claim:'水杉读者周三早七点即可入馆。',reason:'水杉周三晨读是另一个独立范围',angle:'水杉周三晨读安排',hook:'水杉何时可以晨间阅读',draft:'水杉周三晨读七点起',factBlock:'请留意水杉阅览室星期三提早开放的演练安排。',summary:'水杉校样核对周三开放边界'},
  ];
  const saved=[];
  const visual=id=>json('/api/newsroom/visual/'+id);
  const paper=(n,v)=>projectStage(n,{story:v.story,counts:v.counts,review:v.review,topicTitle:v.story.title});
  const absent=v=>{assert.equal(v.story.editor,null);assert.equal(v.story.opinion,null);assert.equal(v.story.angle,null);assert.equal(v.story.review,null);assert.deepEqual(v.story.factLines,[]);assert.deepEqual(v.story.draftTitles,[]);assert.equal(v.run.articleReady,false)};
  for(const [index,t] of topics.entries()){
    const {id}=store.createTopic(t.title);saved.push(id);
    const empty=await visual(id);assert.equal(empty.story.title,t.title);assert.deepEqual(empty.story.sourceTitles,[]);absent(empty);assert.match(paper(1,empty).lines[0],/等待实际来源/);
    if(index)assert.doesNotMatch(JSON.stringify(empty.story),/银杏/);
    const source=store.addSource(id,{kind:'article',platform:'web',title:t.source,url:`https://example.org/synthetic/${index}/notice`,body:`离线合成公告：${t.quote}。原始素材中不应发送到摘要投影的内容。`});
    const concept=store.addSource(id,{kind:'article',platform:'web',title:t.concept,url:`https://news.example.net/synthetic/${index}/guide`,body:`离线合成手册：${t.quote}，属于公共服务均等化的调整。`});
    const collecting=await visual(id);assert.equal(collecting.story.sourceTitles.length,2);absent(collecting);
    await advanceWithFixture(store,id,source,concept,'angles',t);
    const pending=await visual(id);assert.equal(pending.story.editor.summary,t.reason);assert.equal(pending.story.opinion.status,'insufficient');assert.equal(pending.story.angle.selected,false);assert.equal(pending.story.angle.title,null);assert.deepEqual(pending.story.draftTitles,[]);assert.equal(pending.story.review,null);assert.equal(pending.story.factLines[0].claim,t.claim);
    assert.equal(pending.story.editor.readerQuestion,t.hook);assert.equal(paper(2,pending).lines[0],t.hook);
    assert.match(paper(4,pending).label,/未选定/);assert.equal(paper(3,pending).lines[0],`已确认｜${t.claim}`);assert.match(paper(5,pending).lines[0],/等待本次有效稿件/);
    await callTool(store,'select_angle',{topic_id:id,angle_id:'A1'});
    const chosen=await visual(id);assert.equal(chosen.story.angle.selected,true);assert.equal(chosen.story.angle.title,t.angle);assert.equal(chosen.story.angle.summary,t.hook);
    await advanceWithFixture(store,id,source,concept,undefined,t);
    const done=await visual(id);assert.equal(done.story.draftTitles[0].title,t.draft);assert.equal(done.story.review.summary,t.summary);assert.equal(done.story.review.verdict,'pass');assert.equal(done.run.articleReady,true);
    assert.equal(paper(4,done).lines[0],t.angle);assert.equal(paper(5,done).lines[0],`头条｜${t.draft}`);assert.equal(paper(6,done).lines[0],t.summary);
    assert.equal(projectStage(5,{story:done.story,stale:true}).topic,'');assert.match(projectStage(5,{story:done.story,stale:true}).lines[0],/旧稿签已隐藏/);
    assert.doesNotMatch(JSON.stringify(done.story),/原始素材中不应发送到摘要投影的内容/);assert.ok(!JSON.stringify(done.story).includes(t.factBlock));
  }
  const [a,b]=await Promise.all(saved.map(visual));assert.equal(a.story.title,topics[0].title);assert.equal(b.story.title,topics[1].title);assert.doesNotMatch(JSON.stringify(a.story),/水杉/);assert.doesNotMatch(JSON.stringify(b.story),/银杏/);
  assert.equal((await post('/api/pause',{topic_id:saved[1],paused:true})).status,200);assert.equal((await visual(saved[1])).phase,'paused');assert.deepEqual((await visual(saved[0])).story,a.story);
  // New evidence invalidates prior research and dependent artifacts. It must
  // not leak the old fact, angle or draft into a waiting/paused scene.
  store.addSource(saved[1],{kind:'article',platform:'web',title:'水杉新增待核验合成资料',url:'https://example.org/synthetic/1/revision',body:'虚构调整说明：本周计划待重新核验。'});
  const changed=await visual(saved[1]);assert.ok(changed.story.sourceTitles.some(s=>s.title==='水杉新增待核验合成资料'));assert.deepEqual(changed.story.factLines,[]);assert.equal(changed.story.opinion,null);assert.equal(changed.story.angle,null);assert.equal(changed.story.review,null);assert.deepEqual(changed.story.draftTitles,[]);assert.equal(changed.run.articleReady,false);assert.doesNotMatch(JSON.stringify(changed.story),/水杉周三晨读七点起|水杉校样核对周三开放边界/);assert.deepEqual((await visual(saved[0])).story,a.story);
  assert.match(paper(3,changed).lines[0],/等待本次事实主张/);assert.match(paper(5,changed).lines[0],/等待本次有效稿件/);assert.match(paper(6,changed).lines[0],/等待本次审查/);
}));

async function readyTopic(store, title) {
  const { id } = store.createTopic(title);
  const quote = '延长开放至晚上九点';
  const source = store.addSource(id, { kind: 'article', platform: 'web', title: '合成公告', url: 'https://example.org/synthetic/paper/notice', body: `离线合成公告：测试馆十月一日起${quote}。` });
  const concept = addConceptSource(store, id);
  await advanceWithFixture(store, id, source, concept, 'angles');
  if (!store.topic(id).selected_angle) await callTool(store, 'select_angle', { topic_id: id, angle_id: 'A1' });
  await advanceWithFixture(store, id, source, concept);
  return id;
}
const seal = p => ({ topic_id: p.topic_id, expected_write_id: p.write_id, expected_review_id: p.review_id });

test('盖章成报：看清样不落库；盖章即人工确认并归档一期；同一稿盖两次仍是一期；期号递增', async () => withApp(async ({ store, json, post }) => {
  const a = await readyTopic(store, '合成选题：测试馆延长开放'), b = await readyTopic(store, '合成选题：第二期');
  const draft = await json('/api/newsroom/proof/' + a);
  assert.equal(draft.no, null);
  assert.deepEqual((await json('/api/newsroom/issues')).issues, []);
  assert.equal(store.topic(a).approved_artifact, null);

  const first = await post('/api/newsroom/print', seal(draft));
  assert.equal(first.status, 200);
  assert.equal((await first.json()).no, 1);
  assert.equal(store.topic(a).approved_artifact, draft.write_id);
  assert.equal((await (await post('/api/newsroom/print', seal(draft))).json()).no, 1);
  assert.equal((await json('/api/newsroom/issues')).issues.length, 1);
  assert.equal((await json('/api/newsroom/proof/' + a)).no, 1);

  const second = await post('/api/newsroom/print', seal(await json('/api/newsroom/proof/' + b)));
  assert.equal((await second.json()).no, 2);
  assert.deepEqual((await json('/api/newsroom/issues')).issues.map(x => x.no), [1, 2]);
}));

test('盖章只认刚看过的那一稿：无令牌拒绝、未过审拒绝、稿子换版返回 409，都不印', async () => withApp(async ({ store, get, json, post }) => {
  const id = await readyTopic(store, '合成选题：换版检查'), old = await json('/api/newsroom/proof/' + id);
  assert.equal((await post('/api/newsroom/print', seal(old), { sendToken: false })).status, 403);
  assert.equal((await post('/api/newsroom/print', { ...seal(old), expected_write_id: 'a_other' })).status, 409);
  const { id: raw } = store.createTopic('合成选题：还没写');
  assert.equal((await get('/api/newsroom/proof/' + raw)).status, 400);
  assert.equal((await post('/api/newsroom/print', { ...seal(old), topic_id: raw })).status, 400);
  assert.deepEqual((await json('/api/newsroom/issues')).issues, []);
  assert.equal(store.topic(id).approved_artifact, null);
}));

test('归档的报纸是当时的样子：之后补来源、稿件失效，架上那期一字不变；Agent 工具没有盖章入口', async () => withApp(async ({ store, json, post }) => {
  const id = await readyTopic(store, '合成选题：归档不变');
  await post('/api/newsroom/print', seal(await json('/api/newsroom/proof/' + id)));
  const before = await json('/api/newsroom/issue/1');
  assert.ok(before.drafts[0].blocks.length && before.facts[0].evidence[0].quote);
  store.addSource(id, { kind: 'article', platform: 'web', title: '后来补的合成资料', url: 'https://example.org/synthetic/paper/later', body: '虚构补充说明，内容待核验。' });
  assert.equal(store.latest(id, 'write'), null);
  assert.deepEqual(await json('/api/newsroom/issue/1'), before);
  for (const name of ['print', 'newsroom_print', 'print_issue']) await assert.rejects(callTool(store, name, { topic_id: id }));
}));
