// Rebuild the integrated (silent) newsroom renderer in this repository.
// The Hotdesk production shell/controller and pre-rendered media are independent.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import {ST} from '../src/stations.js';
const root=path.resolve(import.meta.dirname,'..');
const args=process.argv.slice(2);
if(args.length&&(args.length!==2||args[0]!=='--outdir'||!args[1]))throw Error('usage: npm run build:newsroom -- [--outdir /path]');
const out=args.length?path.resolve(args[1]):path.join(root,'../../public/newsroom/scene');
fs.mkdirSync(out,{recursive:true});
const r=await build({entryPoints:[path.join(root,'src/main.js')],bundle:true,format:'esm',target:['chrome94','safari15.4','firefox100'],minify:true,sourcemap:false,outfile:path.join(out,'app.js'),metafile:true,legalComments:'linked',loader:{'.glsl':'text'}});
const fallback=`<div class="nojs">${ST.map(s=>`<img src="stills/${s.id}.jpg" alt="${s.alt}" loading="lazy"><p>${s.cap}</p>`).join('')}<p><a href="/newsroom/">进入真实报馆</a> · <a href="/studio/">原版 Hotdesk 工作站</a></p></div>`;
fs.writeFileSync(path.join(out,'index.html'),fs.readFileSync(path.join(root,'src/index.html'),'utf8').replace('<!--九站-->',fallback));
fs.copyFileSync(path.join(root,'src/style.css'),path.join(out,'style.css'));
for(const [k,v] of Object.entries(r.metafile.outputs))console.log(path.basename(k),(v.bytes/1024).toFixed(0)+' KB');
