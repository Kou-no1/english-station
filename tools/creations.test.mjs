import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {test} from 'node:test';
const ctx=vm.createContext({console,Date,Math,JSON,Map,Set,URL});
for(const file of ['activities-data.js','studio-library.js','family-data.js'])vm.runInContext(fs.readFileSync(new URL('../'+file,import.meta.url),'utf8'),ctx);
const run=source=>vm.runInContext(source,ctx);
const plain=x=>JSON.parse(JSON.stringify(x));
const creations=ctx.StationCreations,family=ctx.StationFamily;
function store(initial={}){const map=new Map(Object.entries(initial));return {map,getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value)};}
function filled(kind){return run(`(()=>{const s=createPizzaStudio(${JSON.stringify(kind)});studioSpec(s.kind).toppings.forEach(o=>{if(Number.isInteger(o.slot)){s.selected=o.id;pizzaStudioEdit(s,'place',o.slot);}});if(!s.slots.some(Boolean))pizzaStudioEdit(s,'place',0);pizzaStudioEdit(s,'finish');return s;})()`);}
test('all eight studios round-trip through an independent versioned work file',()=>{
 for(const kind of ['pizza','parfait','bento','dress','room','robot','monster','pet']){
  const work=filled(kind),original=plain(work);
  const restored=creations.decode(creations.encode(work,'作品 '+kind));
  assert.deepEqual(plain(restored.work.slots),original.slots);
  assert.equal(restored.work.sauce,original.sauce);assert.equal(restored.work.kind,kind);
  assert.equal(restored.work.done,true);assert.equal(restored.work.voice,false);assert.equal(restored.work.history.length,0);
  assert.deepEqual(plain(work),original,'export must not mutate original');
 }
});
test('work imports reject future versions, wrong ingredients, misplaced clothes and broken JSON',()=>{
 const valid=JSON.parse(creations.encode(filled('pizza'),'test'));
 assert.throws(()=>creations.decode(JSON.stringify({...valid,version:2})));
 assert.throws(()=>creations.decode('not json'));
 assert.throws(()=>creations.decode(JSON.stringify({...valid,work:{...valid.work,sauce:'unknown'}})));
 assert.throws(()=>creations.decode(JSON.stringify({...valid,work:{...valid.work,slots:['unknown',...valid.work.slots.slice(1)]}})));
 const dress=JSON.parse(creations.encode(filled('dress'),'test'));dress.work.slots.reverse();
 assert.throws(()=>creations.decode(JSON.stringify(dress)));
 assert.throws(()=>creations.decode(' '.repeat(creations.MAX_BYTES+1)));
});
test('explicit saves preserve legacy values and enforce capacity without evicting existing works',()=>{
 const storage=store({interstellar_english_progress_v1:'legacy-progress',interstellar_english_workspace_v1:'legacy-workspace'});
 assert.equal(creations.read(storage).works.length,0);assert.equal(storage.map.size,2);
 for(let i=0;i<12;i++)assert.equal(creations.save(storage,filled('pizza'),'作品'+i,new Date(2026,11,12),()=>0.5).ok,true);
 const before=storage.getItem(creations.KEY);
 assert.equal(creations.save(storage,filled('bento'),'13').ok,false);
 assert.equal(storage.getItem(creations.KEY),before);
 assert.equal(new Set(creations.read(storage).works.map(w=>w.id)).size,12);
 assert.equal(storage.getItem('interstellar_english_progress_v1'),'legacy-progress');
 assert.equal(storage.getItem('interstellar_english_workspace_v1'),'legacy-workspace');
});
test('corrupt and unknown stored archives are preserved rather than repaired destructively',()=>{
 for(const raw of ['{broken',JSON.stringify({version:2,works:[]}),JSON.stringify({version:1,works:[{id:'w-a',work:{}}]})]){
  const storage=store({[creations.KEY]:raw});assert.equal(creations.read(storage).ok,false);
  assert.equal(creations.save(storage,filled('pizza'),'test').ok,false);assert.equal(storage.getItem(creations.KEY),raw);
 }
 const denied={getItem(){return null;},setItem(){throw new Error('quota');}};
 assert.equal(creations.save(denied,filled('pizza'),'test').ok,false);
 assert.doesNotThrow(()=>creations.read({getItem(){throw new Error('denied');}}));
});
test('remove affects only selected work and completed works can be reopened and edited',()=>{
 const storage=store({interstellar_english_progress_v1:'keep'});
 const first=creations.save(storage,filled('pizza'),'one').entry;
 const second=creations.save(storage,filled('pet'),'two').entry;
 assert.equal(creations.remove(storage,first.id).ok,true);
 assert.deepEqual(creations.read(storage).works.map(w=>w.id),[second.id]);
 ctx.opened=creations.normalizeWork(first.work);assert.equal(run("pizzaStudioEdit(opened,'edit')"),true);
 assert.equal(run("pizzaStudioEdit(opened,'place',1)"),true);
 assert.equal(storage.getItem('interstellar_english_progress_v1'),'keep');
});
test('the save button permits saving identical work again after its stored copy is deleted',()=>{
 const source=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 const handler=source.slice(source.indexOf('function handleWorkButton('),source.indexOf('function showStudioDemo('));
 const storage=store(),messages=[];
 const ui=vm.createContext({StationCreations:{encode:creations.encode,readLocal:()=>creations.read(storage),saveLocal:(work,label)=>creations.save(storage,work,label)},pizzaStudio:filled('pizza'),studioExchange:null,lastSavedWork:'',$:()=>({value:'同じピザ'}),workMessage:message=>messages.push(message)});
 vm.runInContext(handler,ui);
 const click=()=>vm.runInContext('handleWorkButton({dataset:{workAction:"save"}})',ui);
 click();click();assert.equal(creations.read(storage).works.length,1);assert.match(messages.at(-1),/すでに残しました/);
 creations.remove(storage,creations.read(storage).works[0].id);
 assert.equal(creations.read(storage).works.length,0);
 click();assert.equal(creations.read(storage).works.length,1);assert.doesNotMatch(messages.at(-1),/すでに残しました/);
});
test('family plans have three steps totaling five minutes and target actual catalog/studios',()=>{
 for(let grade=3;grade<=6;grade++)for(let day=1;day<=28;day++){
  const date='2026-12-'+String(day).padStart(2,'0'),p=family.plan(grade,date);
  assert.equal(p.steps.length,3);assert.equal(p.steps.reduce((sum,s)=>sum+s.minutes,0),5);
  for(const step of p.steps){const params=new URL(step.href,'https://example.test/app/').searchParams;
   if(params.has('activity'))assert.equal(run(`ACTIVITY_CATALOG.some(a=>a.id===${JSON.stringify(params.get('activity'))})`),true);
   if(params.has('studio'))assert.equal(run(`!!studioSpec(${JSON.stringify(params.get('studio'))})`),true);
  }
 }
 assert.equal(family.plan(3,'2026-02-30'),null);assert.equal(family.plan(7,'2026-12-12'),null);
});
test('family reflection is explicit, capped, validated and isolated from learning data',()=>{
 const storage=store({interstellar_english_progress_v1:'keep'});
 family.plan(3,'2026-12-12');assert.equal(storage.map.size,1);
 assert.equal(family.save(storage,3,'2026-12-12',[]).ok,false);
 assert.equal(family.save(storage,3,'2026-12-12',['made-up']).ok,false);
 for(let day=1;day<=31;day++)assert.equal(family.save(storage,3,'2026-12-'+String(day).padStart(2,'0'),['heard']).ok,true);
 assert.equal(family.read(storage).records.length,30);
 assert.equal(family.save(storage,3,'2026-12-31',['said','asked']).ok,true);
 assert.equal(family.read(storage).records.length,30);
 assert.deepEqual(plain(family.read(storage).records[0].checks),['said','asked']);
 assert.equal(storage.getItem('interstellar_english_progress_v1'),'keep');
 const corrupted=store({[family.KEY]:'broken'});assert.equal(family.save(corrupted,3,'2026-12-12',['heard']).ok,false);assert.equal(corrupted.getItem(family.KEY),'broken');
});
