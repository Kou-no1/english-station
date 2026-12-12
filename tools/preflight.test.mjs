import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {test} from 'node:test';
const source=fs.readFileSync(new URL('../preflight.js',import.meta.url),'utf8');
const c=vm.createContext({URL});
vm.runInContext(source,c);
const P=c.StationPreflight;
const plain=x=>JSON.parse(JSON.stringify(x));
const scope='https://example.test/english-station/';
const manifest=['index.html','activities.html','offline-assets.json','preflight.html','preflight.js','preflight.css'];
test('A38 starts with eight unconfirmed human observations and rejects unknown values',()=>{
 const state=P.createObservations();
 assert.deepEqual(plain(P.summarize(state)),{pending:8,pass:0,issue:0});
 assert.equal(P.setObservation(state,'voice','pass'),true);
 assert.equal(P.setObservation(state,'offline','issue'),true);
 assert.equal(P.setObservation(state,'constructor','pass'),false);
 assert.equal(P.setObservation(state,'voice','invalid'),false);
 assert.deepEqual(plain(P.summarize(state)),{pending:6,pass:1,issue:1});
});
test('A38 only accepts bounded, scoped, unique manifest paths',()=>{
 assert.equal(P.validManifest(manifest),true);
 for(const invalid of [null,[],[...manifest,'../secret'],[...manifest,'/index.html'],[...manifest,'https://example.test/x'],[...manifest,'a//b'],[...manifest,'a/%2e%2e/b'],[...manifest,'index.html'],['index.html']])assert.equal(P.validManifest(invalid),false);
});
test('A38 distinguishes partial, complete and unverified caches without writing',async()=>{
 const calls=[];
 const store={keys:async()=>['other-cache','english-station-v49','english-station-v48','english-station-bad'],match:async(url,opts)=>{
  calls.push([url,opts.cacheName]);
  if(opts.cacheName.endsWith('bad'))return null;
  if(url.endsWith('offline-assets.json'))return {ok:true,json:async()=>manifest};
  if(opts.cacheName.endsWith('48')&&url.endsWith('preflight.css'))return null;
  return {ok:true};
 },open(){throw Error('must not open or create caches')},delete(){throw Error('must not delete caches')}};
 const r=await P.inspectCaches(store,scope);
 assert.equal(r.status,'available');
 assert.equal(r.caches.find(x=>x.name.endsWith('49')).status,'complete');
 const partial=r.caches.find(x=>x.name.endsWith('48'));
 assert.equal(partial.status,'partial');
 assert.deepEqual(plain(partial.missing),['preflight.css']);
 assert.equal(r.caches.find(x=>x.name.endsWith('bad')).status,'unknown');
 assert.ok(calls.every(([url,name])=>url.startsWith(scope)&&name.startsWith('english-station-')));
 assert.equal((await P.inspectCaches(null,scope)).status,'unsupported');
 assert.equal((await P.inspectCaches({keys:async()=>{throw Error('denied')},match(){}},scope)).status,'error');
});
test('A38 reports automatic evidence separately and never silently passes manual checks',()=>{
 const state=P.createObservations();
 const report=P.reportText(state,{viewport:'390 × 900 CSS px',online:false,controlled:true,voiceStatus:'ready'},{status:'available',caches:[{name:'english-station-v49',status:'complete',present:64,total:64,missing:[]}]});
 assert.match(report,/確認できた 0 \/ 8、要対応 0、未確認 8/);
 assert.match(report,/Service Worker の制御：あり/);
 assert.match(report,/一覧の全ファイルあり/);
 assert.match(report,/保証しません/);
 assert.deepEqual(plain(P.summarize(state)),{pending:8,pass:0,issue:0});
});
