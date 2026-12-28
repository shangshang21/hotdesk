import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, createReadStream, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';
import {join,resolve,sep,extname} from 'node:path';
import { Store, now } from './store.mjs';
import { callTool } from './tools.mjs';
import { exportMarkdown,validate } from './pipeline.mjs';
import { modelConfigured } from './worker.mjs';
import {startNewsroomRun} from './newsroom-run.mjs';
import {imageFile} from './publish-pack.mjs';
import {newsroomVisual,newsroomIndex} from './newsroom-visual.mjs';
import {proof,print,shelf,issue} from './issues.mjs';

export function createApp(store=new Store()){
  const token=randomBytes(32).toString('hex');
  const server=createServer(async(req,res)=>{
    const host=req.headers.host||'';if(!/^(127\.0\.0\.1|localhost):\d+$/.test(host)){res.writeHead(403);return res.end('Local access only');}
    const origin=`http://${host}`,url=new URL(req.url,origin);
    res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','no-store');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; media-src 'self' data: blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    const send=(status,data,type='application/json; charset=utf-8')=>{res.writeHead(status,{'Content-Type':type});res.end(typeof data==='string'?data:JSON.stringify(data));};
    try{
      if(req.headers.origin&&req.headers.origin!==origin)return send(403,{error:'不允许跨站请求'});
      if(req.method==='GET'){
        // The cinematic newsroom is now the default entry. Keep the complete
        // original article/video studio at a stable, explicit same-origin URL.
        if(url.pathname==='/') {res.writeHead(302,{Location:'/newsroom/'+url.search});return res.end();}
        if(url.pathname==='/studio') {res.writeHead(302,{Location:'/studio/'+url.search});return res.end();}
        // Private, same-origin workbench. Only bundled assets under its directory are served.
        if(url.pathname==='/newsroom') {res.writeHead(302,{Location:'/newsroom/'+url.search});return res.end();}
        if(url.pathname==='/newsroom/scene') {res.writeHead(302,{Location:'/newsroom/scene/'+url.search});return res.end();}
        if(url.pathname==='/newsroom/workbench'){res.writeHead(302,{Location:'/newsroom/workbench/'+url.search});return res.end();}
        if(url.pathname.startsWith('/newsroom/')){
          const root=fileURLToPath(new URL('../public/newsroom/',import.meta.url));
          const requested=decodeURIComponent(url.pathname.slice('/newsroom/'.length));
          const rel=requested==='workbench/'?'index.html':requested==='scene/'?'scene/index.html':requested||'production.html';
          const asset=resolve(root,rel);
          const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4','.m4a':'audio/mp4','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8'};
          const mime=types[extname(asset)];
          if(!mime||!asset.startsWith(resolve(root)+sep)||!existsSync(asset)||!statSync(asset).isFile()||!realpathSync(asset).startsWith(realpathSync(root)+sep))return send(404,{error:'不存在'});
          if(rel.startsWith('scene/')&&mime.startsWith('text/html'))res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; media-src 'none'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'");
          // Video is a bundled, non-user-controlled illustration only. Support
          // byte ranges for mobile/Safari playback without loading every clip
          // in memory. All path realpath checks above still apply.
          if(mime==='video/mp4'){
            if(!/^scene\/clips\/(?:[0-8]|portrait\/[345])\.mp4$/.test(rel))return send(404,{error:'不存在'});
            const size=statSync(asset).size,header=req.headers.range;
            const headers={'Content-Type':mime,'Accept-Ranges':'bytes','Cache-Control':'private, max-age=600'};
            let start=0,end=size-1,status=200;
            if(header){
              const m=/^bytes=(\d*)-(\d*)$/.exec(header);
              if(!m||(!m[1]&&!m[2])){res.writeHead(416,{...headers,'Content-Range':'bytes */'+size});return res.end();}
              if(!m[1]){const suffix=Number(m[2]);if(!Number.isSafeInteger(suffix)||suffix<=0){res.writeHead(416,{...headers,'Content-Range':'bytes */'+size});return res.end();}start=Math.max(0,size-suffix);}
              else{start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),size-1):size-1;}
              if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||start>end){res.writeHead(416,{...headers,'Content-Range':'bytes */'+size});return res.end();}
              status=206;headers['Content-Range']=`bytes ${start}-${end}/${size}`;
            }
            headers['Content-Length']=end-start+1;
            res.writeHead(status,headers);return createReadStream(asset,{start,end}).pipe(res);
          }
          res.writeHead(200,{'Content-Type':mime});return res.end(readFileSync(asset));
        }

        if(url.pathname==='/api/health')return send(200,{app:'hotdesk-local',version:'0.4.0',data_dir:store.dir});
        if(url.pathname==='/api/session')return send(200,{token});
        if(url.pathname==='/api/state')return send(200,{topics:store.list(),video_projects:store.listVideoProjects(),jobs:store.jobs(),model_configured:modelConfigured(),config:{feeds:store.setting('feeds',[]),trendradar_path:store.setting('trendradar_path',''),newsnow_base:store.setting('newsnow_base','http://127.0.0.1:4444/api/s')},claims:store.db.prepare("SELECT topic_id,stage,actor,expires_at FROM claims WHERE status='active' AND expires_at>?").all(now())});
        if(url.pathname==='/api/newsroom/state')return send(200,{...newsroomIndex(store),model_configured:modelConfigured()});
        if(url.pathname==='/api/newsroom/issues')return send(200,{issues:shelf(store)});
        if(url.pathname.startsWith('/api/newsroom/issue/'))return send(200,issue(store,url.pathname.split('/').at(-1)));
        if(url.pathname.startsWith('/api/newsroom/proof/'))return send(200,proof(store,url.pathname.split('/').at(-1)));
        if(url.pathname.startsWith('/api/newsroom/visual/'))return send(200,newsroomVisual(store,url.pathname.split('/').at(-1)));
        if(url.pathname==='/api/video_projects')return send(200,{projects:store.listVideoProjects()});
        if(url.pathname.startsWith('/api/video_project/'))return send(200,store.getVideoProject(url.pathname.split('/').at(-1)));
        if(url.pathname.startsWith('/api/video_asset/')){
          const [, , , projectId, filename] = url.pathname.split('/');
          const safeName = (filename || '').replace(/[^a-zA-Z0-9_.-]/g, '');
          let filePath = join(store.dir, 'videos', projectId, safeName);
          if(!existsSync(filePath)) {
            const fallbackDemucs = join(store.dir, 'videos', projectId, 'demucs', 'htdemucs', 'raw_audio', safeName);
            if(existsSync(fallbackDemucs)) filePath = fallbackDemucs;
          }
          if(!existsSync(filePath)) return send(404, { error: '文件不存在' });
          const ext = safeName.split('.').at(-1);
          const mimeTypes = { mp4: 'video/mp4', wav: 'audio/wav', mp3: 'audio/mpeg', ass: 'text/plain; charset=utf-8', srt: 'text/plain; charset=utf-8', json: 'application/json; charset=utf-8' };
          const contentType = mimeTypes[ext] || 'application/octet-stream';
          const stat = statSync(filePath);
          const range = req.headers.range;
          if (range) {
            const parts = range.replace(/bytes=/, "").split("-");
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
            res.writeHead(206, {
              'Content-Range': `bytes ${start}-${end}/${stat.size}`,
              'Accept-Ranges': 'bytes',
              'Content-Length': (end - start) + 1,
              'Content-Type': contentType,
            });
            return createReadStream(filePath, { start, end }).pipe(res);
          } else {
            res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': contentType, 'Accept-Ranges': 'bytes' });
            return createReadStream(filePath).pipe(res);
          }
        }
        if(url.pathname.startsWith('/api/topic/'))return send(200,store.detail(url.pathname.split('/').at(-1)));
        if(url.pathname.startsWith('/api/raw/'))return send(200,store.readRaw(url.pathname.split('/').at(-1)),'text/plain; charset=utf-8');
        if(url.pathname.startsWith('/api/packs/')){
          const filename=url.pathname.split('/').at(-1);
          if(!/^t_[a-f0-9-]+_[a-f0-9]{16}\.zip$/.test(filename))throw new Error('无效交付包地址');
          const bytes=readFileSync(join(store.dir,'publish-packs',filename));
          res.writeHead(200,{'Content-Type':'application/zip','Content-Disposition':`attachment; filename="${filename}"`});
          return res.end(bytes);
        }
        if(url.pathname.startsWith('/api/images/')){
          const [, , ,topicId,imageId]=url.pathname.split('/');
          const image=store.setting(`images:${topicId}`,[]).find(i=>i.id===imageId);
          if(!image)throw new Error('图片不存在');
          const extension=image.filename.split('.').at(-1),bytes=readFileSync(imageFile(store,image));
          res.writeHead(200,{'Content-Type':`image/${extension==='jpg'?'jpeg':extension}`});return res.end(bytes);
        }
        if(url.pathname.startsWith('/api/export/')){res.setHeader('Content-Disposition','attachment; filename="hotdesk-review.md"');return send(200,exportMarkdown(store,url.pathname.split('/').at(-1)),'text/markdown; charset=utf-8');}
        const assets={'/studio/':'index.html','/studio/index.html':'index.html','/studio/app.js':'app.js','/studio/style.css':'style.css','/app.js':'app.js','/style.css':'style.css'};if(assets[url.pathname])return send(200,readFileSync(fileURLToPath(new URL(`../public/${assets[url.pathname]}`,import.meta.url)),'utf8'),url.pathname.endsWith('.js')?'text/javascript; charset=utf-8':url.pathname.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8');
        return send(404,{error:'不存在'});
      }
      if(req.method!=='POST')return send(405,{error:'不支持此方法'});
      if(req.headers['x-hotdesk-token']!==token)return send(403,{error:'会话失效，请刷新页面'});
      if(!req.headers['content-type']?.startsWith('application/json'))return send(415,{error:'请使用 JSON'});
      let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>2*1024*1024)return send(413,{error:'请求超过 2MB'});}
      const a=JSON.parse(body||'{}');
      if(url.pathname==='/api/config'){
        if(!Array.isArray(a.feeds)||a.feeds.length>20)throw new Error('RSS 源需为数组，最多 20 条');
        const ids=new Set();for(const f of a.feeds){if(!/^[a-zA-Z0-9_-]{1,40}$/.test(f.id)||ids.has(f.id))throw new Error('RSS ID 需唯一且只用字母/数字/下划线');ids.add(f.id);if(!['http:','https:'].includes(new URL(f.url).protocol))throw new Error('RSS URL 必须是 HTTP(S)');}
        store.setSetting('feeds',a.feeds.map(f=>({id:f.id,name:String(f.name||f.id),url:f.url,allowLocal:f.allowLocal===true})));
        if(a.trendradar_path!==undefined)store.setSetting('trendradar_path',String(a.trendradar_path));
        if(a.newsnow_base){const u=new URL(a.newsnow_base);if(!['https:','http:'].includes(u.protocol))throw new Error('无效热榜接口地址');store.setSetting('newsnow_base',u.href);}
        store.event(null,'config_updated',{feed_ids:[...ids]});return send(200,{saved:true});
      }
      if(url.pathname==='/api/pause'){store.pause(a.topic_id,a.paused);return send(200,{ok:true});}
      if(url.pathname==='/api/approve'){
        if(a.expected_write_id!==undefined||a.expected_review_id!==undefined){
          const w=store.latest(a.topic_id,'write'),r=store.latest(a.topic_id,'review');
          if(!w||!r||w.id!==a.expected_write_id||r.id!==a.expected_review_id)return send(409,{error:'稿件或审查已变更，请重新核对最新版本'});
        }
        return send(200,{approved_artifact:store.approve(a.topic_id)});
      }
      if(url.pathname==='/api/edit'){
        const old=store.latest(a.topic_id,a.stage);if(!old||old.id!==a.artifact_id)throw new Error('结果已被更新，请刷新后再编辑');
        const content=validate(store,a.topic_id,a.stage,a.content);
        return send(200,store.saveArtifact(a.topic_id,a.stage,content,'human-editor',store.basis(a.topic_id,a.stage),null));
      }
      if(url.pathname==='/api/newsroom/print')return send(200,print(store,a));
      if(url.pathname==='/api/newsroom/start'){
        const result=startNewsroomRun(store,a);return send(['preparing','running'].includes(result.status)?202:200,result);
      }
      if(url.pathname==='/api/generate'){
        if(!modelConfigured())throw new Error('请通过 Agent 接口领取工序，或按 README 配置独立模型。');
        const result=startNewsroomRun(store,{topic_id:a.topic_id,mode:'production'});
        return send(['preparing','running'].includes(result.status)?202:200,{queued:['preparing','running'].includes(result.status),...result});
      }
      if(url.pathname.startsWith('/api/tool/')){
        const name=url.pathname.split('/').at(-1);
        if(url.searchParams.get('background')==='1'&&['discover','collect_url'].includes(name)){
          callTool(store,name,a,{origin:'web'}).catch(e=>store.event(a.topic_id||null,'adapter_error',{tool:name,error:e.message}));return send(202,{queued:true});
        }
        return send(200,await callTool(store,name,a,{origin:'web'}));
      }
      return send(404,{error:'不存在'});
    }catch(e){return send(e.status===409?409:400,{error:e.message});}
  });
  return server;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const store=new Store();store.db.prepare("UPDATE jobs SET status='interrupted',error='服务重启，任务未完成，可重新运行',updated_at=? WHERE status='running'").run(now());
  const port=Number(process.env.HOTDESK_PORT||4317);const server=createApp(store);
  server.listen(port,'127.0.0.1',()=>console.log(`Hotdesk → http://127.0.0.1:${port}\nData: ${store.dir}\nAgent: node src/mcp.mjs`));
  server.on('error',e=>{console.error(e.message);process.exitCode=1;store.close();});
  process.on('SIGINT',()=>server.close(()=>{store.close();process.exit(0);}));
}
