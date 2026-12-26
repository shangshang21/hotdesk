// A clean, one-topic DB to demonstrate the movie starting from 0/8 real stages.
// Separate from the older workbench fixtures and from every production directory.
import assert from 'node:assert/strict';
import {existsSync, lstatSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync} from 'node:fs';
import {basename, dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Store} from '../src/store.mjs';
import {callTool} from '../src/tools.mjs';
const root=resolve(fileURLToPath(new URL('../../',import.meta.url)));
const dest=resolve(process.argv[2]||join(root,'demo-data-film-local'));
const marker='NEWSROOM_SYNTHETIC_CASES.json';
assert.equal(dirname(dest),root,'电影演示数据目录只能位于仓库上一级');
assert.match(basename(dest),/^demo-data-film-[a-z0-9]+(?:-[a-z0-9]+)*$/,'须使用 demo-data-film-xxx');
if(existsSync(dest)){
  assert.ok(!lstatSync(dest).isSymbolicLink(),'拒绝符号链接路径');
  const data=JSON.parse(readFileSync(join(dest,marker),'utf8'));
  assert.equal(data.synthetic,true);assert.ok(data.film);
  console.log(JSON.stringify(data));
} else {
  const temporary=mkdtempSync(join(root,'.film-seed-'));
  try{
    const s=new Store(temporary);let data;
    try{
      const t=await callTool(s,'create_topic',{title:'【合成演示】梧桐阅览室试行夜间开放'});
      assert.equal(s.next(t.id),'collect');
      assert.equal(s.sources(t.id).length,0);
      assert.equal(s.artifacts(t.id).length,0);
      data={schema:1,synthetic:true,film:t.id,failOnce:process.argv.includes('--fail-once'),description:'从零开始的离线合成电影演练，真实SQLite、真实claim校验；非真实新闻，不发布。'};
    }finally{s.close();}
    writeFileSync(join(temporary,marker),JSON.stringify(data,null,2)+'\n');
    renameSync(temporary,dest);
    console.log(JSON.stringify(data));
  }catch(e){rmSync(temporary,{recursive:true,force:true});throw e;}
}
