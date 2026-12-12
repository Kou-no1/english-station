import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = name => fs.readFileSync(new URL('../'+name,import.meta.url),'utf8');
const dataContext=vm.createContext({});
for(const file of ['skills-data.js','curriculum-data.js','skills.js'])vm.runInContext(read(file),dataContext,{filename:file});
const data=dataContext.StationSkillsData,core=dataContext.StationSkills,curriculum=dataContext.StationCurriculum;
const activityContext=vm.createContext({});vm.runInContext(read('activities-data.js'),activityContext);
const actual=JSON.parse(vm.runInContext('JSON.stringify({activities:ACTIVITY_CATALOG,studioIds:Object.keys(STUDIO_SPECS)})',activityContext));
const all=['listening','reading','writing','speaking'].flatMap(kind=>Array.from(data[kind]));
const json=value=>JSON.parse(JSON.stringify(value));
const isEnglish=text=>typeof text==='string'&&/[A-Za-z]/.test(text)&&!/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text);

test('first collection has all three levels and the declared distinct skill routes',()=>{
  for(const grade of ['5','4','3']){
    assert.equal(core.tasksFor('listening',grade).length,6);
    assert.equal(core.tasksFor('reading',grade).length,3);
    assert.equal(core.tasksFor('speaking',grade).length,2);
  }
  assert.equal(data.writing.length,4);assert.equal(data.writing.filter(t=>t.type==='email').length,2);assert.equal(data.writing.filter(t=>t.type==='opinion').length,2);
  assert.ok(data.writing.every(t=>t.grade==='3'));
  assert.equal(all.length,37);assert.equal(new Set(all.map(t=>t.id)).size,37);
  assert.equal(core.tasksFor('unknown','3').length,0);assert.equal(core.findTask('<script>'),null);
});

test('listening questions have independent transcripts, a bounded answer, and reviewed explanation',()=>{
  assert.equal(new Set(data.listening.map(core.audioText)).size,18);
  for(const task of data.listening){
    assert.ok(task.lines.length>0);assert.ok(task.lines.every(line=>isEnglish(line.text)));
    assert.ok(isEnglish(task.question));assert.ok(task.explanation.length>20);
    assert.ok(task.choices.length>=3&&task.choices.length<=4);assert.equal(new Set(task.choices).size,task.choices.length);
    assert.ok(task.choices.every(isEnglish));assert.ok(Number.isInteger(task.answer)&&task.answer>=0&&task.answer<task.choices.length);
    assert.ok(core.audioText(task).includes(task.question));assert.ok(task.glossary.length);
    for(let index=0;index<task.choices.length;index++)assert.equal(core.isAnswer(task,index),index===task.answer);
    for(const bad of [-1,task.choices.length,1.5,NaN,undefined,null,String(task.answer)])assert.equal(core.isAnswer(task,bad),false);
  }
});

test('reading includes nine distinct passages, each with two bounded content questions',()=>{
  assert.equal(new Set(data.reading.map(t=>t.passage)).size,9);
  for(const task of data.reading){
    assert.ok(isEnglish(task.passage));assert.equal(task.questions.length,2);
    assert.ok(core.countWords(task.passage)>20);
    for(const question of task.questions){
      assert.ok(isEnglish(question.question));assert.ok(question.choices.every(isEnglish));assert.equal(new Set(question.choices).size,question.choices.length);
      assert.ok(Number.isInteger(question.answer)&&question.answer>=0&&question.answer<question.choices.length);
      assert.ok(question.explanation.length>15);
    }
  }
});

test('writing models meet the verified word-range guidance and have content-specific checklists',()=>{
  for(const task of data.writing){
    assert.deepEqual(json(task.range),task.type==='email'?[15,25]:[25,35]);assert.ok(isEnglish(task.prompt));assert.ok(isEnglish(task.model));
    assert.ok(core.wordStatus(task.model,task.range).inRange,task.id);assert.equal(task.plans.length,task.type==='email'?2:3);
    assert.ok(task.checklist.length>=4);assert.ok(task.sourceIds.includes('eiken3-words'));
  }
  assert.deepEqual(data.writing.map(task=>core.countWords(task.model)).join(','),'20,18,27,27');
});

test('word counter distinguishes empty text, contractions, hyphenated words, and Japanese notes',()=>{
  assert.equal(core.countWords(''),0);assert.equal(core.countWords('考えを日本語でメモする'),0);
  assert.equal(core.countWords("I don't need twenty-one pens."),5);
  assert.equal(core.countWords('We’re ready.\nBring 2 books!'),5);
  assert.equal(core.countWords('Hello, world! —\nNew idea.'),4);
  assert.equal(core.wordStatus('a b c',[2,3]).inRange,true);
  assert.equal(core.wordStatus('a',[2,3]).below,true);
  assert.equal(core.wordStatus('a b c d',[2,3]).above,true);
});

test('speaking cards contain staged prompts, optional models, and human self-checks',()=>{
  for(const task of data.speaking){
    assert.ok(isEnglish(task.passage));assert.ok(task.stages.length>=3);
    assert.equal(task.stages[0].model,task.passage);
    for(const stage of task.stages){assert.ok(isEnglish(stage.prompt));assert.ok(isEnglish(stage.model));assert.ok(stage.support);}
    assert.ok(task.checklist.length>=3);
  }
});

test('only local English voices qualify, including regional English but excluding cloud and unrelated locales',()=>{
  const voices=[{name:'cloud',lang:'en-US',localService:false},{name:'Japanese',lang:'ja-JP',localService:true},{name:'UK',lang:'en-GB',localService:true}];
  assert.equal(core.englishVoice(voices).name,'UK');assert.equal(core.englishVoice(voices.slice(0,2)),null);
  assert.equal(core.englishVoice([{lang:'english',localService:true}]),null);
  assert.equal(core.englishVoice([{lang:'en-AU'}]),null);assert.equal(core.englishVoice(null),null);
});

test('all 18 foundation links point to real existing junior grammar lessons',()=>{
  const match=read('index.html').match(/const juniorLessons=(\[.*?\]);/);assert.ok(match);
  const lessons=JSON.parse(match[1]);assert.equal(data.foundations.length,18);
  assert.deepEqual(json(data.foundations.map(t=>t.id)),lessons.map(t=>t.id));
  for(const unit of data.foundations){const actualUnit=lessons.find(item=>item.id===unit.id);assert.equal(unit.title,actualUnit.title);assert.equal(unit.example,actualUnit.after);assert.equal(unit.href,'index.html?view=junior&unit='+unit.id);}
  for(const task of all)for(const id of task.foundationIds)assert.ok(lessons.some(unit=>unit.id===id),task.id+': '+id);
});

test('source references use official primary sources, check dates, and no claimed human review',()=>{
  const allowed=new Set(['www.eiken.or.jp']);
  for(const source of data.sources){assert.equal(new URL(source.url).protocol,'https:');assert.ok(allowed.has(new URL(source.url).hostname));assert.equal(source.checkedAt,'2026-12-12');}
  for(const task of all){assert.equal(task.reviewedStatus.editorial,'agent-reviewed');assert.equal(task.reviewedStatus.human,'pending');for(const id of task.sourceIds)assert.ok(data.sources.some(source=>source.id===id));}
  assert.match(data.notice,/独自/);assert.match(data.notice,/異なります/);
});

test('curriculum ledger covers all eight studios and every non-guide child-facing activity exactly once',()=>{
  assert.equal(curriculum.entries.length,46);assert.equal(new Set(curriculum.entries.map(t=>t.id)).size,46);
  const studios=curriculum.entries.filter(t=>t.kind==='studio'),activities=curriculum.entries.filter(t=>t.kind==='activity');
  assert.deepEqual(json(studios.map(t=>t.studioId)).sort(),actual.studioIds.sort());
  assert.deepEqual(json(activities.map(t=>t.activityId)).sort(),actual.activities.filter(t=>t.kind!=='guide').map(t=>t.id).sort());
  for(const entry of activities){const real=actual.activities.find(t=>t.id===entry.activityId);assert.equal(entry.title,real.title);assert.equal(entry.activityKind,real.kind);assert.deepEqual(json(entry.gradeSuggestions),[real.grade]);assert.equal(entry.href,'activities.html?activity='+real.id);}
  for(const entry of studios)assert.equal(entry.href,'activities.html?studio='+entry.studioId);
});

test('every learning-goal entry separates suggestions, automated review, and unverified textbook mapping',()=>{
  for(const entry of curriculum.entries){
    assert.ok(entry.canDo.length>10);assert.ok(entry.goals.length>0);assert.ok(entry.skills.length>0);assert.ok(entry.englishSample.length>0);assert.ok(entry.englishSample.every(isEnglish));
    assert.ok(entry.gradeSuggestions.every(grade=>[3,4,5,6].includes(grade)));assert.equal(entry.textbookMapping.status,'unverified');assert.equal(entry.reviewedStatus.human,'pending');
    for(const id of entry.sourceIds)assert.ok(curriculum.sources.some(source=>source.id===id));
  }
  assert.equal(curriculum.entries.find(t=>t.activityId==='salad').reviewedStatus.editorial,'link-metadata-only');
});

test('data is deeply immutable and skills code has no learner storage or network collection capability',()=>{
  assert.ok(Object.isFrozen(data));assert.ok(Object.isFrozen(data.writing[0]));assert.ok(Object.isFrozen(curriculum.entries[0].textbookMapping));
  const script=read('skills.js');
  assert.doesNotMatch(script,/\b(?:localStorage|sessionStorage|indexedDB|XMLHttpRequest|fetch|getUserMedia|SpeechRecognition)\b/);
  assert.doesNotMatch(script,/interstellar_english_(?:progress|workspace)/);
  const html=read('skills.html');assert.doesNotMatch(html,/<script[^>]+src=["']https?:/i);
});

test('all standalone page resources and declared foundation links are local and present',()=>{
  const html=read('skills.html');
  for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
    const target=match[1].split('?')[0];if(/^[a-z]+:/i.test(target))continue;
    assert.ok(fs.existsSync(new URL('../'+target,import.meta.url)),target);
  }
});
