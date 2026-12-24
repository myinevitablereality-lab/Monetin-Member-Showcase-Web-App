import {chromium} from 'playwright-core';import {build} from 'esbuild';import fs from 'fs';import path from 'path';import {pathToFileURL} from 'url';
const [,,list,w='480',h='600',n='60',out='test']=process.argv;fs.mkdirSync(out,{recursive:true});
await build({entryPoints:['main.js'],bundle:true,outfile:'bundle.js',format:'iife',logLevel:'error'});
fs.writeFileSync('p.html','<meta charset=utf-8><link rel=stylesheet href="node_modules/@fontsource-variable/newsreader/index.css"><link rel=stylesheet href="node_modules/@fontsource-variable/newsreader/wght-italic.css"><link rel=stylesheet href="node_modules/@fontsource-variable/figtree/index.css"><script src=bundle.js></script>');
const url=pathToFileURL(path.resolve('p.html')).href;let b,p,c=0;
const open=async()=>{await b?.close().catch(()=>{});b=await chromium.launchPersistentContext(path.resolve('prof'),{channel:'msedge',args:['--allow-file-access-from-files','--force_high_performance_gpu','--ignore-gpu-blocklist','--use-angle=d3d11']});p=await b.newPage();p.setDefaultTimeout(0);p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(url);await p.evaluate(()=>window.ready);c=0};
await open();const all=await p.evaluate(()=>window.names);const names=list==='all'?all:list==='thumb'?all.slice(0,12):list.split(',');
for(const k of names)for(let t=0;t<3;t++){try{if(c>=5)await open();c++;const r=await p.evaluate(([k,w,h,n])=>window.shot(k,w,h,n),[k,+w,+h,+n]);const B=Buffer.from(r.u.split(',')[1],'base64');if(!r.ok)throw new Error('kosong '+r.px+' lost='+r.lost+' '+Math.round(r.dt));fs.writeFileSync(out+'/'+k+'.png',B);console.log(k,Math.round(r.dt)+'ms',r.h);break}catch(e){console.log(k,'ulang',e.message.slice(0,200));await open()}}
await b.close();
