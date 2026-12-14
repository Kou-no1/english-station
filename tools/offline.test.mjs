import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {test} from 'node:test';
const source=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const assets=JSON.parse(fs.readFileSync(new URL('../offline-assets.json',import.meta.url),'utf8'));
function worker(redirectTo=null){
 const listeners={},data=new Map(),scope='https://example.test/english-station/';let online=true;
 const cache={addAll:async urls=>{for(const u of urls)data.set(u,new Response('cached:'+new URL(u).pathname,{headers:{'Content-Type':u.endsWith('.html')?'text/html':'text/plain'}}));},put:async(k,response)=>data.set(k,response)};
 const ctx=vm.createContext({URL,Set,Response,console,self:{location:{href:scope+'sw.js'},clients:{claim:async()=>{}},addEventListener:(type,fn)=>listeners[type]=fn,skipWaiting:()=>{}},caches:{open:async()=>cache,keys:async()=>[],delete:async()=>true,match:async key=>data.get(key)?.clone()},fetch:async request=>{if(!online)throw new Error('offline');const u=typeof request==='string'?request:request.url;const response=new Response('live:'+new URL(u).pathname,{headers:{'Content-Type':new URL(u).pathname.endsWith('.html')||new URL(u).pathname.endsWith('/')?'text/html':'text/plain'}});if(redirectTo)Object.defineProperty(response,'url',{value:new URL(redirectTo,scope).href});return response;}});
 vm.runInContext(source,ctx);
 return {scope,data,offline:()=>{online=false;},online:()=>{online=true;},install:async()=>{let done;listeners.install({waitUntil:p=>done=p});await done;},request:async(url,mode='navigate',method='GET')=>{let response;listeners.fetch({request:{url:new URL(url,scope).href,method,mode},respondWith:p=>response=p});return response?await response:null;}};
}
test('offline manifest includes all new app entry points and points only to existing local files',()=>{
 for(const name of ['index.html','activities.html','skills.html','teach.html','guide.html','family.html','preflight.html','trial.html','resources/teacher-pack.html','resources/family-cards.html','studio-library.js','station-tools.js','station-tools.css'])assert.ok(assets.includes(name),name);
 assert.equal(new Set(assets).size,assets.length);
 for(const name of assets){assert.equal(name.startsWith('/')||name.includes('..')||name.includes('://'),false,name);assert.ok(fs.statSync(new URL('../'+name,import.meta.url)).isFile(),name);}
 const embedded=JSON.parse(source.match(/OFFLINE_ASSETS_START \*\/([\s\S]+?)\/\* OFFLINE_ASSETS_END/)[1]);assert.deepEqual(embedded,assets);
});
test('all eight app pages retain independent offline content and preserve query-driven routing',async()=>{
 const w=worker();await w.install();
 for(const page of ['index.html','activities.html','skills.html','teach.html','guide.html','family.html','preflight.html','trial.html'])await w.request(page+'?unit=anything');
 w.offline();
 for(const page of ['index.html','activities.html','skills.html','teach.html','guide.html','family.html','preflight.html','trial.html'])assert.equal(await(await w.request(page+'?studio=pizza')).text(),'live:/english-station/'+page);
 assert.equal(await(await w.request('./')).text(),'live:/english-station/index.html');
});
test('unknown offline pages never display another page, and foreign/outside/post requests remain untouched',async()=>{
 const w=worker();await w.install();w.offline();
 const missing=await w.request('unknown.html');assert.equal(missing.status,503);assert.match(await missing.text(),/保存されていません/);
 assert.equal(await w.request('https://outside.test/english-station/index.html'),null);
 assert.equal(await w.request('https://example.test/unrelated/index.html'),null);
 assert.equal(await w.request('index.html','navigate','POST'),null);
});
test('print handouts and optional downloads are cached by their own path',async()=>{
 const w=worker();await w.install();w.offline();
 for(const name of assets.filter(x=>x.startsWith('resources/'))){const response=await w.request(name);assert.equal(response.status,200,name);assert.equal(await response.text(),'cached:/english-station/'+name);}
 const css=await w.request('station-tools.css?v=48','cors');assert.equal(css.status,200);
});
test('redirected navigation cannot replace another page in the offline cache',async()=>{
 for(const destination of ['index.html','./','https://outside.test/english-station/family.html']){
  const w=worker(destination);await w.install();await w.request('family.html');w.offline();
  assert.equal(await(await w.request('family.html')).text(),'cached:/english-station/family.html',destination);
 }
 const w=worker('family.html?updated=1');await w.install();await w.request('family.html');w.offline();
 assert.equal(await(await w.request('family.html')).text(),'live:/english-station/family.html');
});
