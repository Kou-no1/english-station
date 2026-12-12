import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function fixture(saved = null, denied = false, workspaceSaved = null) {
  const nodes = new Map();
  const listeners = {};
  const timers = new Map();
  const utterances = [];
  let nextTimer = 0;
  const storage = new Map();
  if (saved !== null) storage.set('interstellar_english_progress_v1', saved);
  if (workspaceSaved !== null) storage.set('interstellar_english_workspace_v1', workspaceSaved);
  const node = id => {
    if (!nodes.has(id)) nodes.set(id, { innerHTML: '', textContent: '', hidden: false, style: { setProperty() {} }, classList: { toggle() {}, add() {}, remove() {} }, querySelector: selector => node(selector), focus() {} });
    return nodes.get(id);
  };
  const context = vm.createContext({
    console, Date, Math, Set, Map, JSON, Object, Array, Number, String, URL, URLSearchParams,
    Audio: class { play() { return Promise.resolve(); } pause() {} },
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => { if (denied) throw new Error('QuotaExceededError'); storage.set(key, value); } },
    document: { getElementById: node, querySelector: node, querySelectorAll: () => [], addEventListener: (type, fn) => { listeners[type] = fn; } },
    window: {
      speechSynthesis: { cancel() {}, getVoices: () => [], speak: utterance => utterances.push(utterance) },
      setTimeout: (fn, delay) => { timers.set(++nextTimer, { fn, delay }); return nextTimer; },
      clearTimeout: id => timers.delete(id), confirm: () => true
    }
  });
  vm.runInContext(source, context);
  return {
    run: code => vm.runInContext(code, context), node, timers, utterances, storage,
    click(dataset = {}, attributes = []) {
      listeners.click({ target: { closest: () => ({ dataset, hasAttribute: name => attributes.includes(name) }) } });
    },
    change(dataset, value) { return listeners.change({target:{dataset,value}}); }
  };
}

test('invalid storage is normalized and unavailable storage does not interrupt learning', () => {
  const f = fixture(JSON.stringify({ gradeMode: 'bad', phonics: { mastered: null }, vocab: { streaks: { num_one: '2' } } }));
  assert.equal(f.run('state.gradeMode'), '5-6');
  assert.equal(f.run('state.phonics.mastered.length'), 0);
  assert.equal(f.run('state.vocab.streaks.num_one'), undefined);
  const blocked = fixture(null, true);
  assert.doesNotThrow(() => blocked.run('markWord("num_one", true)'));
  assert.match(blocked.run('storageIssue'), /記録できません/);
});

test('one quiz answer cannot be counted twice', () => {
  const f = fixture();
  f.run('ui.activeView="vocab";ui.vocabMode="quiz";renderVocab()');
  const answer = f.run('ui.vocabQuiz.answer');
  f.click({ vocabChoice: answer });
  f.click({ vocabChoice: answer });
  assert.equal(f.run(`state.vocab.streaks[${JSON.stringify(answer)}]`), 1);
  assert.equal(f.run('state.vocab.mastered.length'), 0);
});

test('flash self-check needs a reveal and records only one attempt', () => {
  const f = fixture();
  f.click({}, ['data-vocab-known']);
  assert.equal(f.run('state.vocab.streaks.num_one'), undefined);
  f.click({}, ['data-vocab-reveal']);
  f.click({}, ['data-vocab-known']);
  f.click({}, ['data-vocab-known']);
  assert.equal(f.run('state.vocab.streaks.num_one'), 1);
});

test('two missed words cannot trap vocabulary practice', () => {
  const f = fixture();
  f.run('state.vocab.misses.num_one=2;state.vocab.misses.num_two=2');
  const seen = new Set();
  for (let index = 0; index < 30; index++) { f.run('nextVocabWord()'); seen.add(f.run('ui.vocabIndex')); }
  assert.ok(seen.size > 2);
});

test('phonics quizzes have unique labels and sounds and do not reveal their answer', () => {
  const f = fixture();
  f.run('ui.activeView="phonics";ui.phonicsLevel=3;renderPhonics()');
  const count = f.run('ui.phonicsQuiz.choices.length');
  assert.equal(f.run('new Set(ui.phonicsQuiz.choices.map(c=>c.pattern)).size'), count);
  assert.equal(f.run('new Set(ui.phonicsQuiz.choices.map(c=>c.ipa)).size'), count);
  assert.match(f.node('view-phonics').innerHTML, /signal-pattern[^>]*>\?<\/div>/);
});

test('invalid replies are rejected and a valid reply stays visible', () => {
  const f = fixture();
  f.run('ui.activeView="smalltalk";ui.smallTalkTopic="can_do";ui.selectedBlocks={answer:"No, I can\'t.",detail:"I can swim well."};sendTalk(smallTalkTopics.find(t=>t.id==="can_do"))');
  assert.equal(f.run('state.smalltalk.completedTopics.length'), 0);
  f.run('ui.selectedBlocks.detail="I can\'t swim yet.";sendTalk(smallTalkTopics.find(t=>t.id==="can_do"))');
  assert.equal(f.run('state.smalltalk.completedTopics.includes("can_do")'), false);
  f.run('ui.selectedBlocks={reaction:"Really?"};sendTalk(smallTalkTopics.find(t=>t.id==="can_do"));ui.selectedBlocks={followup:"Can you play soccer?"};sendTalk(smallTalkTopics.find(t=>t.id==="can_do"))');
  assert.equal(f.run('state.smalltalk.completedTopics.includes("can_do")'), true);
  assert.match(f.run('ui.feedback["smalltalk:main"].message'), /成功/);
  assert.equal(f.timers.size, 0);
});

test('dialogue waits for completion and stopping prevents later utterances', async () => {
  const f = fixture();
  const playing = f.run('playDialogue(smallTalkTopics[0])');
  assert.equal(f.utterances.length, 1);
  f.utterances[0].onend();
  await Promise.resolve();
  assert.equal(f.utterances.length, 2);
  f.run('stopAudio()');
  await playing;
  assert.equal(f.timers.size, 0);
});

test('warp is single flight and reset cancels the pending award', () => {
  const f = fixture();
  f.run('ui.activeView="gacha";renderGacha()');
  f.click({}, ['data-gacha-draw']);
  f.click({}, ['data-gacha-draw']);
  assert.equal(f.timers.size, 1);
  const stale = [...f.timers.values()][0].fn;
  f.run('resetAll()');
  stale();
  assert.equal(f.run('state.gacha.collected.length'), 0);
  assert.equal(f.run('ui.gachaSpinning'), false);
});

test('grade restriction also applies to the last discovered card', () => {
  const f = fixture();
  f.run('ui.activeView="gacha";ui.gachaLast=expressions.find(e=>e.rarity==="super")');
  f.click({ grade: '3-4' });
  assert.doesNotMatch(f.node('view-gacha').innerHTML, /looking forward/);
});

test('letter tiles cannot be reused and stay in the same positions', () => {
  const f = fixture();
  f.run('ui.activeView="phonics";ui.phonicsLevel=3;ui.phonicsMode="practice";renderPhonics()');
  const letters = f.run('ui.buildTiles.join("")');
  const letter = f.run('ui.buildTiles[0]');
  f.click({ letter, tileIndex: '0' });
  f.click({ letter, tileIndex: '0' });
  assert.equal(f.run('ui.buildAnswer'), letter);
  assert.equal(f.run('ui.buildTiles.join("")'), letters);
});

test('all phonics items have nonempty embedded RIFF audio', () => {
  const f = fixture();
  const ids = f.run('phonicsItems.map(item=>item.id)');
  for (const id of ids) {
    const bytes = Buffer.from(f.run(`phonicsAudio[${JSON.stringify(id)}]`), 'base64');
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.ok(bytes.length > 1000);
  }
});

test('review intervals grow on success and a miss retains the earned star', () => {
  const f = fixture();
  f.run('markWord("num_one",true);markWord("num_one",true)');
  assert.equal(f.run('state.vocab.records.num_one.box'), 2);
  assert.equal(f.run('state.vocab.mastered.includes("num_one")'), true);
  f.run('markWord("num_one",false)');
  assert.equal(f.run('state.vocab.records.num_one.box'), 0);
  assert.equal(f.run('state.vocab.mastered.includes("num_one")'), true);
  assert.equal(f.run('dueWords(Date.now()+600001).some(word=>word.id==="num_one")'), true);
});

test('scheduler covers the category before starting a new cycle', () => {
  const f = fixture();
  f.run('state.vocab.misses.num_one=10;state.vocab.misses.num_two=10');
  const length = f.run('vocabCategories[0].words.length');
  const seen = new Set([0]);
  for (let index = 1; index < length; index++) { f.run('nextVocabWord()'); seen.add(f.run('ui.vocabIndex')); }
  assert.equal(seen.size, length);
});

test('earned rank never drops when the grade mode changes', () => {
  const f = fixture();
  f.run('state.gradeMode="3-4";state.phonics.mastered=availablePhonics().map(x=>x.id);state.vocab.mastered=availableWords().map(x=>x.id);state.smalltalk.completedTopics=availableSmallTalk().map(x=>x.id);state.gacha.collected=availableExpressions().map(x=>x.id);state.gacha.practiced=[...state.gacha.collected];updateStatus()');
  assert.equal(f.run('rankName(state.rankHighWater)'), '星間大使');
  f.click({ grade: '5-6' });
  assert.equal(f.run('rankName(state.rankHighWater)'), '星間大使');
});

test('every Small Talk topic completes a multi-turn exchange in both roles', () => {
  const f = fixture();
  const ids = f.run('smallTalkTopics.map(topic=>topic.id)');
  for (const id of ids) for (const role of ['A', 'B']) {
    f.run(`ui.activeView="smalltalk";ui.talkRole=${JSON.stringify(role)};resetTalk(${JSON.stringify(id)})`);
    for (let turn = 0; turn < 3 && !f.run('ui.talkFinished'); turn++) {
      f.run('(()=>{const topic=smallTalkTopics.find(t=>t.id===ui.smallTalkTopic);const round=talkRound(topic);for(const group of Object.keys(round.blocks))ui.selectedBlocks[group]=blockOptions(round,group)[0];sendTalk(topic)})()');
    }
    assert.equal(f.run('ui.talkFinished'), true, `${id}, ${role}`);
    assert.ok(f.run('ui.talkLog.length') >= 4);
  }
});

test('constellation positions are distinct and stay fixed across grade modes', () => {
  const f = fixture();
  const before = f.run('JSON.stringify(constellationPoints(vocabCategories.find(c=>c.id==="actions_feelings")))');
  f.run('state.gradeMode="3-4"');
  assert.equal(f.run('JSON.stringify(constellationPoints(vocabCategories.find(c=>c.id==="actions_feelings")))'), before);
  for (const category of f.run('vocabCategories.map(c=>c.id)')) {
    assert.equal(f.run(`new Set(constellationPoints(vocabCategories.find(c=>c.id===${JSON.stringify(category)})).map(p=>p.join(","))).size`), f.run(`vocabCategories.find(c=>c.id===${JSON.stringify(category)}).words.length`));
  }
});

test('drawing alone is not mastery and scene practice awards a badge', () => {
  const f = fixture();
  f.run('state.gacha.collected=["expr_hello"];ensureSceneQuiz("expr_hello")');
  assert.equal(f.run('getProgress().byDept.gacha'), 0);
  f.click({ sceneChoice: 'expr_hello' });
  f.click({ sceneChoice: 'expr_hello' });
  assert.equal(f.run('state.gacha.practiced.length'), 1);
  assert.equal(f.run('state.gacha.badges.includes("greeting")'), false);
  f.run('for(const expr of expressions.filter(e=>e.scene==="greeting")){uniquePush(state.gacha.collected,expr.id);recordExpressionPractice(expr.id)}');
  assert.equal(f.run('state.gacha.badges.includes("greeting")'), true);
});

test('export and import preserve learning records and reject unrelated files', () => {
  const f = fixture();
  f.run('markWord("num_one",true);state.gacha.collected=["expr_hello"];recordExpressionPractice("expr_hello");state.settings.rate=0.7');
  const exported = f.run('exportProgress()');
  const restored = f.run(`parseProgressImport(${JSON.stringify(exported)})`);
  assert.equal(restored.vocab.records.num_one.correct, 1);
  assert.equal(restored.settings.rate, 0.7);
  assert.deepEqual(Array.from(restored.gacha.practiced), ['expr_hello']);
  assert.throws(() => f.run(`parseProgressImport(${JSON.stringify(JSON.stringify({ app: 'other' }))})`), /別のアプリ/);
  assert.throws(() => f.run(`parseProgressImport(${JSON.stringify(JSON.stringify({ app: 'interstellar-english', formatVersion: 4 }))})`), /形式には対応/);
  assert.throws(() => f.run('parseProgressImport("[]")'));
  assert.throws(() => f.run('parseProgressImport("{}")'));
  assert.throws(() => f.run('parseProgressImport("not json")'));
});

test('progress replacement clears in-flight exercises and pending awards', () => {
  const f = fixture();
  f.run('ui.activeView="gacha";renderGacha()');
  f.click({}, ['data-gacha-draw']);
  const stale = [...f.timers.values()][0].fn;
  f.run('replaceProgress(freshState())');
  stale();
  assert.equal(f.run('state.gacha.collected.length'), 0);
  assert.equal(f.run('ui.talkTurn'), 0);
  assert.equal(f.run('ui.vocabQuiz'), null);
});

test('course content covers the promised scope and has stable unique identifiers', () => {
  const f = fixture();
  assert.equal(f.run('vocabCategories.length'), 60);
  assert.equal(f.run('vocabCategories.flatMap(c=>c.words).length'), 600);
  assert.equal(f.run('phonicsItems.filter(p=>p.level===1).length'), 26);
  assert.equal(f.run('phonicsItems.length'), 44);
  assert.equal(f.run('smallTalkTopics.length'), 9);
  assert.equal(f.run('expressions.length'), 24);
  assert.equal(f.run('smallTalkTopics.every(topic=>talkPractice[topic.id])'), true);
  for (const data of ['vocabCategories.flatMap(c=>c.words)', 'phonicsItems', 'smallTalkTopics', 'expressions']) {
    assert.equal(f.run(`new Set((${data}).map(item=>item.id)).size`), f.run(`(${data}).length`));
  }
  assert.equal(f.run('availableWords().every(word=>word.unit&&word.tags.length&&word.icon)'), true);
});

test('all phonics questions offer four distinguishable choices', () => {
  const f = fixture();
  f.run('ui.activeView="phonics"');
  for (const id of f.run('phonicsItems.map(item=>item.id)')) {
    f.run(`(()=>{const item=phonicsItems.find(p=>p.id===${JSON.stringify(id)});createPhonicsQuiz(item,phonicsItems.filter(p=>p.level===item.level))})()`);
    assert.equal(f.run('ui.phonicsQuiz.choices.length'), 4, id);
    assert.equal(f.run('new Set(ui.phonicsQuiz.choices.map(c=>c.pattern)).size'), 4, id);
    assert.equal(f.run('new Set(ui.phonicsQuiz.choices.map(c=>c.ipa)).size'), 4, id);
  }
});

test('legacy stars and earned badges survive course expansion', () => {
  const f = fixture(JSON.stringify({ gradeMode: '3-4', rankHighWater: 100, vocab: { mastered: ['animal_dog', 'animal_cat'], categoriesComplete: ['animals'] }, gacha: { collected: ['expr_hello'], practiced: ['expr_hello'], badges: ['greeting'] } }));
  assert.equal(f.run('state.vocab.mastered.includes("animal_dog")'), true);
  assert.equal(f.run('state.vocab.badges.includes("animals")'), true);
  assert.equal(f.run('state.gacha.badges.includes("greeting")'), true);
  assert.equal(f.run('state.rankHighWater'), 100);
});

test('retention needs correct answers on different days and errors keep earned rewards', () => {
  const f = fixture();
  f.run('const yesterday=Date.now()-86400000;recordRetention("phonics","ph_a",true,yesterday);recordRetention("phonics","ph_a",true,yesterday);uniquePush(state.phonics.mastered,"ph_a")');
  assert.equal(f.run('state.retention["phonics:ph_a"].box'), 1);
  assert.equal(f.run('state.retention["phonics:ph_a"].settled'), false);
  f.run('recordRetention("phonics","ph_a",true)');
  assert.equal(f.run('state.retention["phonics:ph_a"].settled'), true);
  f.run('recordRetention("phonics","ph_a",false)');
  assert.equal(f.run('state.retention["phonics:ph_a"].settled'), false);
  assert.equal(f.run('state.phonics.mastered.includes("ph_a")'), true);
  assert.equal(f.run('state.retention["phonics:ph_a"].dueAt>Date.now()'), true);
});

test('unified review includes all four departments and cannot double count an answer', () => {
  const f = fixture();
  f.run('state.vocab.mastered=["num_one"];state.phonics.mastered=["ph_a"];state.gacha.collected=["expr_hello"];state.gacha.practiced=["expr_hello"];state.smalltalk.completedTopics=["likes"];startUnifiedReview()');
  assert.equal(f.run('new Set(ui.unifiedReview.queue.map(item=>item.kind)).size'), 4);
  f.run('renderReview();const entry=ui.unifiedReview.queue[0];answerReview(entry.id);answerReview(entry.id)');
  assert.equal(f.run('state.retention["vocab:num_one"].attempts'), 1);
  assert.equal(f.run('ui.unifiedReview.correct'), 1);
});

test('missions finish all four steps and award completion once', () => {
  const f = fixture();
  f.run('startMission()');
  for (let turn = 0; turn < 4; turn++) {
    f.run('renderMission();ui.mission.checked.talk=true;answerMission(ui.mission.steps[ui.mission.index].id);nextMission()');
  }
  f.run('nextMission()');
  assert.equal(f.run('state.missions.completed'), 1);
  assert.equal(f.run('ui.mission.correct'), 4);
  assert.equal(f.run('new Set(Object.keys(state.retention).map(key=>key.split(":")[0])).size'), 4);
});

test('pair work uses personal facts and requires a complete reflection', () => {
  const f = fixture();
  f.run('state.personal.name="Ren";state.personal.like="curry";state.personal.wake="06:15";startPair();ui.pair.topic="likes";completePair()');
  assert.equal(f.run('personalAnswer("likes")'), 'I like curry.');
  assert.equal(f.run('personalAnswer("daily_routine")'), 'I get up at 6:15.');
  assert.equal(f.run('state.pairSessions.likes'), undefined);
  f.run('ui.pair.stage=4;ui.pair.checked={0:true,1:true,2:true};completePair();completePair()');
  assert.equal(f.run('state.pairSessions.likes'), 1);
  assert.equal(f.run('state.smalltalk.completedTopics.includes("likes")'), true);
  assert.equal(f.run('normalizeState({personal:{name:"<script>",wake:"99:00",like:"<svg>"}}).personal.name'), 'Sora');
});

test('profiles isolate records, cancel pending awards, and survive reload', () => {
  const f = fixture();
  const initial = f.run('workspace.activeId');
  f.run('markWord("num_one",true);markWord("num_one",true);ui.activeView="gacha";renderGacha()');
  f.click({}, ['data-gacha-draw']);
  const stale = [...f.timers.values()][0].fn;
  const second = f.run('addProfile("通信士2")');
  f.run(`switchProfile(${JSON.stringify(second)})`);
  stale();
  assert.equal(f.run('state.vocab.mastered.length'), 0);
  assert.equal(f.run('state.gacha.collected.length'), 0);
  f.run('markWord("animal_dog",true);markWord("animal_dog",true)');
  f.run(`switchProfile(${JSON.stringify(initial)})`);
  assert.equal(f.run('state.vocab.mastered.includes("num_one")'), true);
  assert.equal(f.run('state.vocab.mastered.includes("animal_dog")'), false);
  const reloaded = fixture(null, false, f.storage.get('interstellar_english_workspace_v1'));
  assert.equal(reloaded.run('workspace.activeId'), initial);
  assert.equal(reloaded.run('Object.keys(workspace.profiles).length'), 2);
  assert.equal(reloaded.run('state.vocab.mastered.includes("num_one")'), true);
});

test('each device gets a distinct initial student identity', () => {
  assert.notEqual(fixture().run('workspace.activeId'), fixture().run('workspace.activeId'));
});

test('reset only affects the active profile and deleting the last profile is blocked', () => {
  const f = fixture();
  const first = f.run('workspace.activeId');
  f.run('markWord("num_one",true);markWord("num_one",true)');
  const second = f.run('addProfile("別の通信士")');
  f.run(`switchProfile(${JSON.stringify(second)});resetAll();switchProfile(${JSON.stringify(first)})`);
  assert.equal(f.run('state.vocab.mastered.includes("num_one")'), true);
  f.run(`deleteProfile(${JSON.stringify(second)})`);
  assert.equal(f.run(`deleteProfile(${JSON.stringify(first)})`), false);
});

test('lesson packs validate grade boundaries and never inflate rank', () => {
  const f = fixture();
  f.run('applyPack({...defaultPack("3-4"),category:"animals",count:5})');
  assert.equal(f.run('availableCategories().length'), 1);
  assert.equal(f.run('availablePhonics().every(item=>item.level===1)'), true);
  assert.equal(f.run('getProgress().totals.vocab[1]>10'), true);
  assert.throws(() => f.run('validatePack({...defaultPack("3-4"),level:3})'));
  assert.throws(() => f.run('validatePack({...defaultPack("3-4"),category:"months"})'));
  assert.throws(() => f.run('validatePack({...defaultPack("3-4"),scene:"shopping"})'));
  assert.throws(() => f.run('validatePack({...defaultPack(),count:10000})'));
  const link = f.run('packLink(defaultPack(),"https://example.test/english-station/")');
  const restored = JSON.parse(new URL(link).hash.slice('#lesson='.length) && decodeURIComponent(new URL(link).hash.slice('#lesson='.length)));
  assert.equal(restored.count, 10);
});

test('lesson answer quota rejects further answers and exiting restores free navigation', () => {
  const f = fixture();
  f.run('applyPack({...defaultPack(),count:5});ui.packAnswered=5;ui.activeView="vocab";ui.vocabMode="quiz";renderVocab()');
  f.click({ vocabChoice: f.run('ui.vocabQuiz.answer') });
  assert.equal(f.run('Object.keys(state.retention).length'), 0);
  f.click({}, ['data-exit-pack']);
  assert.equal(f.run('ui.pack'), null);
  assert.equal(f.run('availableCategories().length'), 60);
});

test('classroom snapshots deduplicate identities, reject stale imports, and do not replace active learning', () => {
  const f = fixture();
  f.run('markWord("num_one",true)');
  const exported = f.run('exportProgress()');
  f.run(`importClassSnapshot(${JSON.stringify(exported)})`);
  f.run(`importClassSnapshot(${JSON.stringify(exported)})`);
  assert.equal(f.run('workspace.snapshots.length'), 1);
  const older = JSON.parse(exported); older.exportedAt = '2000-01-01T00:00:00.000Z'; older.progress.vocab.records = {};
  assert.equal(f.run(`importClassSnapshot(${JSON.stringify(JSON.stringify(older))})`), false);
  assert.equal(f.run('state.vocab.records.num_one.correct'), 1);
  assert.equal(f.run('workspace.snapshots[0].progress.vocab.records.num_one.correct'), 1);
  assert.throws(() => f.run('importClassSnapshot("{}")'));
});

test('CSV output escapes formulas and quotations and quiz rows match template columns', () => {
  const f = fixture();
  const csv = f.run('csvText([["=1+1","@SUM(A1)","A\\\"B","safe"]])');
  assert.ok(csv.includes("'=1+1"));
  assert.ok(csv.includes("'@SUM(A1)"));
  assert.ok(csv.includes('A""B'));
  const rows = f.run('quizExportRows(vocabCategories.flatMap(category=>category.words))');
  assert.equal(rows.length, 600);
  for (const row of rows) {
    assert.equal(row.length, 7);
    assert.equal(row[5], 20);
    assert.ok(row[6] >= 1 && row[6] <= 4);
    assert.equal(new Set(row.slice(1, 5)).size, 4);
  }
});

test('every vocabulary quiz has four distinct picture cues', () => {
  const f = fixture();
  for (const id of f.run('availableWords().map(word=>word.id)')) {
    f.run(`createVocabQuiz(availableWords().find(word=>word.id===${JSON.stringify(id)}))`);
    assert.equal(f.run('new Set(ui.vocabQuiz.choices.map(pictureKey)).size'), 4, id);
    assert.equal(f.run('new Set(ui.vocabQuiz.choices.map(word=>word.en.toLowerCase())).size'), 4, id);
    const exercise = f.run(`exerciseFor({kind:"vocab",id:${JSON.stringify(id)}})`);
    assert.equal(new Set(exercise.choices.map(word => word.en.toLowerCase())).size, 4, id);
    assert.equal(new Set(exercise.choices.map(word => word.art || `${word.icon}:${word.color || ''}`)).size, 4, id);
  }
  for (const category of f.run('vocabCategories.map(category=>({id:category.id,grade:category.grade}))')) {
    f.run(`applyPack({...defaultPack(${JSON.stringify(category.grade[0])}),category:${JSON.stringify(category.id)}})`);
    for (const id of f.run('availableWords().map(word=>word.id)')) {
      f.run(`createVocabQuiz(availableWords().find(word=>word.id===${JSON.stringify(id)}))`);
      assert.equal(f.run('new Set(ui.vocabQuiz.choices.map(pictureKey)).size'), 4, `${category.id}/${id}`);
      assert.equal(f.run('new Set(ui.vocabQuiz.choices.map(word=>word.en.toLowerCase())).size'), 4, `${category.id}/${id}`);
    }
  }
});

test('new progress fields round trip and invalid retention keys are discarded', () => {
  const f = fixture();
  f.run('recordRetention("phonics","ph_a",true);state.personal.like="pizza";state.missions.completed=3;state.pairSessions.likes=2');
  const exported = f.run('exportProgress()');
  const restored = f.run(`parseProgressImport(${JSON.stringify(exported)})`);
  assert.equal(restored.personal.like, 'pizza');
  assert.equal(restored.missions.completed, 3);
  assert.equal(restored.pairSessions.likes, 2);
  assert.equal(restored.retention['phonics:ph_a'].correct, 1);
  assert.equal(f.run('Object.keys(normalizeState({retention:{"unknown:bad":{settled:true,successDays:["bad"]}}}).retention).length'), 0);
});

test('transferring progress preserves student identity for classroom deduplication', () => {
  const original = fixture();
  const id = original.run('state.studentId');
  const exported = original.run('exportProgress()');
  const otherDevice = fixture();
  assert.notEqual(otherDevice.run('state.studentId'), id);
  otherDevice.run(`replaceProgress(parseProgressImport(${JSON.stringify(exported)}))`);
  assert.equal(JSON.parse(otherDevice.run('exportProgress()')).student.id, id);
  otherDevice.run('resetAll()');
  assert.equal(otherDevice.run('state.studentId'), id);
});

test('personal text is never sent to a remote-only speech voice', async () => {
  const f = fixture();
  f.run('window.speechSynthesis.getVoices=()=>[{name:"Remote",lang:"en-US",localService:false}]');
  assert.equal(await f.run('speak("Hello. I am Ren.","en-US","A",false,true)'), false);
  assert.equal(f.utterances.length, 0);
});

test('lesson links omit existing URL query identifiers', () => {
  const f = fixture();
  const link = f.run('packLink(defaultPack(),"https://example.test/english-station/?student_id=private&name=Ren")');
  assert.equal(new URL(link).search, '');
  assert.ok(!link.includes('private'));
});

test('learner controls disclose the answer and self-check in separate stages', () => {
  const f = fixture();
  f.run('ui.activeView="vocab";renderVocab()');
  assert.ok(f.node('view-vocab').innerHTML.includes('data-vocab-reveal'));
  assert.ok(!f.node('view-vocab').innerHTML.includes('data-vocab-known'));
  f.click({}, ['data-vocab-reveal']);
  assert.ok(f.node('view-vocab').innerHTML.includes('data-vocab-known'));
  assert.ok(!f.node('view-vocab').innerHTML.includes('data-vocab-reveal'));
  assert.ok(f.node('view-vocab').innerHTML.includes('data-topic-select="vocab"'));
});

test('topic selectors reset exercise state and reject unavailable topics', async () => {
  const f = fixture();
  f.run('ui.vocabRevealed=true;ui.vocabAnswered=true;ui.vocabIndex=3');
  await f.change({topicSelect:'vocab'}, 'animals');
  assert.equal(f.run('ui.vocabCategory'), 'animals');
  assert.equal(f.run('ui.vocabIndex'), 0);
  assert.equal(f.run('ui.vocabRevealed'), false);
  assert.equal(f.run('ui.vocabAnswered'), false);
  await f.change({topicSelect:'talk'}, 'shopping');
  assert.equal(f.run('ui.smallTalkTopic'), 'shopping');
  await f.change({topicSelect:'pair'}, 'shopping');
  assert.notEqual(f.run('ui.pair.topic'), 'shopping');
  await f.change({topicSelect:'sky'}, 'months');
  assert.equal(f.run('ui.skyCategory'), 'months');
  f.run('state.gradeMode="3-4";ui.vocabCategory="animals"');
  await f.change({topicSelect:'vocab'}, 'months');
  assert.equal(f.run('ui.vocabCategory'), 'animals');
});

test('all local UI assets and Lucide icons are bundled for offline use', () => {
  const f = fixture();
  assert.ok(f.run('icon("headphones")').includes('<path'));
  for (const file of ['station.css','assets/guide.webp','assets/lucide-LICENSE']) assert.ok(fs.statSync(new URL(`../${file}`, import.meta.url)).size > 0);
  const worker = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.ok(worker.includes('station.css'));
  assert.ok(worker.includes('assets/guide.webp'));
  assert.ok(!html.includes('<style>'));
});


test('grade navigation starts unselected and preserves legacy grade mode and progress', () => {
  const f = fixture(JSON.stringify({gradeMode:"3-4",vocab:{mastered:["num_one"]}}));
  assert.equal(f.run('state.learningNav.grade'), null);
  assert.equal(f.run('state.gradeMode'), '3-4');
  assert.equal(f.run('state.vocab.mastered.includes("num_one")'), true);
  assert.match(f.node('view-home').innerHTML,/data-learning-grade="3"/);
  assert.match(f.node('view-home').innerHTML,/data-learning-free/);
});

test('all 22 learning routes point to available content for their recommended grade', () => {
  const f = fixture();
  assert.equal(f.run('learningUnits.length'),22);
  assert.equal(f.run('new Set(learningUnits.map(u=>u.id)).size'),22);
  assert.equal(f.run('learningUnits.every(u=>{selectLearningGrade(u.grade);return startLearningUnit(u.id)&&ui.activeView===u.kind&&(u.kind==="vocab"?ui.vocabCategory===u.target:u.kind==="phonics"?ui.phonicsLevel===u.target:ui.smallTalkTopic===u.target)})'), true);
});

test('grade cards open an actionable learning route without destroying previous records', () => {
  const f = fixture();
  f.run('markWord("num_one",true);markWord("num_one",true)');
  f.click({learningGrade:"3"});
  assert.equal(f.run('state.learningNav.grade'),3);
  assert.equal(f.run('state.gradeMode'),'3-4');
  f.click({learningUnit:"g3-number"});
  assert.equal(f.run('ui.activeView'),'vocab');
  assert.equal(f.run('ui.vocabCategory'),'numbers_colors');
  assert.equal(f.run('state.learningNav.lastUnit'),'g3-number');
  f.click({learningGrade:"6"});
  assert.equal(f.run('state.vocab.mastered.includes("num_one")'),true);
  assert.equal(f.run('state.learningNav.lastUnit'),'');
  assert.equal(f.run('state.gradeMode'),'5-6');
});

test('resume targets are normalized, exported and profile isolated', () => {
  const f = fixture();
  f.run('selectLearningGrade(5);startLearningUnit("g5-school")');
  const original = f.run('workspace.activeId');
  const snapshot = f.run('exportProgress()');
  assert.equal(f.run('normalizeState({learningNav:{grade:5,lastUnit:"g6-shop"}}).learningNav.lastUnit'),'');
  assert.equal(f.run('normalizeState({learningNav:{grade:8,lastUnit:"g6-shop"}}).learningNav.grade'),null);
  assert.equal(f.run('parseProgressImport('+JSON.stringify(snapshot)+').learningNav.lastUnit'),'g5-school');
  const second = f.run('addProfile("another")');
  f.run('switchProfile('+JSON.stringify(second)+')');
  assert.equal(f.run('state.learningNav.grade'),null);
  f.run('selectLearningGrade(3);startLearningUnit("g3-hello");switchProfile('+JSON.stringify(original)+')');
  assert.equal(f.run('state.learningNav.lastUnit'),'g5-school');
  const reloaded = fixture(f.storage.get('interstellar_english_progress_v1'),false,f.storage.get('interstellar_english_workspace_v1'));
  assert.equal(reloaded.run('state.learningNav.lastUnit'),'g5-school');
});

test('recommendations use real progress without treating unanswered items as weak', () => {
  const f = fixture();
  f.run('selectLearningGrade(3)');
  assert.equal(f.run('recommendedUnit(3).id'),'g3-hello');
  assert.equal(f.run('unitStatus(learningUnits.find(u=>u.id==="g3-number"))'),'これから');
  f.run('markWord("num_one",true)');
  assert.equal(f.run('recommendedUnit(3).id'),'g3-number');
  f.run('state.smalltalk.completedTopics.push("greeting")');
  assert.equal(f.run('unitStatus(learningUnits.find(u=>u.id==="g3-hello"))'),'練習済み');
});

test('teacher packs take precedence over self-study navigation and restore grade preference', () => {
  const f = fixture();
  f.run('selectLearningGrade(6);startLearningUnit("g6-shop");applyPack(defaultPack("3-4"))');
  assert.equal(f.run('renderLearningNav()'),'');
  assert.equal(f.run('selectLearningGrade(5)'),false);
  assert.equal(f.run('startLearningUnit("g6-shop")'),false);
  assert.equal(f.run('state.gradeMode'),'3-4');
  f.click({},['data-exit-pack']);
  assert.equal(f.run('state.gradeMode'),'5-6');
  assert.equal(f.run('state.learningNav.lastUnit'),'g6-shop');
});

test('free selection and legacy grade controls still work', () => {
  const f = fixture();
  f.run('selectLearningGrade(6);startLearningUnit("g6-shop")');
  f.click({},['data-learning-free']);
  assert.equal(f.run('state.learningNav.grade'),null);
  f.click({go:"phonics"});
  assert.equal(f.run('ui.activeView'),'phonics');
  f.run('selectLearningGrade(6)');
  f.click({grade:"3-4"});
  assert.equal(f.run('state.learningNav.grade'),null);
  assert.equal(f.run('state.gradeMode'),'3-4');
});


test('field missions are accessible without a grade selection and do not modify stored progress', () => {
  const f = fixture();
  const before = f.run('JSON.stringify(state)');
  const savedBefore = f.storage.get('interstellar_english_workspace_v1');
  assert.match(f.node('view-home').innerHTML,/data-situation-start="shop"/);
  f.click({situationStart:'shop'});
  assert.equal(f.run('ui.activeView'),'situation');
  f.click({situationProduct:'apple'});
  f.click({situationCount:'2'});
  f.click({},['data-situation-check']);
  assert.equal(f.run('ui.situation.correct'),true);
  f.click({},['data-situation-next']);
  assert.equal(f.run('ui.situation.index'),1);
  assert.equal(f.run('JSON.stringify(state)'),before);
  assert.equal(f.storage.get('interstellar_english_workspace_v1'),savedBefore);
});

test('shop orders use appropriate singular and plural articles and all products have valid quantities', () => {
  const f = fixture();
  assert.equal(f.run('shopOrders.length'),6);
  assert.equal(f.run('sceneOrderText({product:"egg",count:1})'),"I'd like an egg, please.");
  assert.equal(f.run('sceneOrderText({product:"banana",count:1})'),"I'd like a banana, please.");
  assert.equal(f.run('sceneOrderText({product:"sandwich",count:3})'),"I'd like three sandwiches, please.");
  assert.equal(f.run('shopOrders.every(o=>sceneProducts.some(p=>p.id===o.product)&&[1,2,3].includes(o.count))'),true);
});

test('shop requires both selections, gives specific feedback, and does not accept repeat confirmation', () => {
  const f = fixture();
  f.run('startSituation("shop")');
  assert.equal(f.run('checkShopOrder()'),false);
  assert.equal(f.run('nextSituation()'),false);
  assert.equal(f.run('situationSelect("product","nonexistent")'),false);
  assert.equal(f.run('situationSelect("count",4)'),false);
  f.run('situationSelect("product","apple");situationSelect("count",1)');
  assert.equal(f.run('checkShopOrder()'),false);
  assert.match(f.run('ui.situation.message'),/品物は合っている/);
  assert.equal(f.run('ui.situation.mistakes'),1);
  f.run('situationSelect("count",2)');
  assert.equal(f.run('checkShopOrder()'),true);
  assert.equal(f.run('checkShopOrder()'),false);
  assert.equal(f.run('situationSelect("count",3)'),false);
  assert.equal(f.run('ui.situation.index'),0);
  assert.equal(f.run('nextSituation()'),true);
  assert.equal(f.run('nextSituation()'),false);
});

test('all six orders can be completed and replayed with no persisted score', () => {
  const f=fixture();
  f.run('startSituation("shop")');
  const ok=f.run('shopOrders.every(o=>situationSelect("product",o.product)&&situationSelect("count",o.count)&&checkShopOrder()&&nextSituation())');
  assert.equal(ok,true);
  assert.equal(f.run('ui.situation.finished'),true);
  assert.match(f.node('view-situation').innerHTML,/ミッション完了/);
  assert.equal(f.run('nextSituation()'),false);
  f.run('startSituation("shop")');
  assert.equal(f.run('ui.situation.index'),0);
  assert.equal(f.run('ui.situation.finished'),false);
});

test('every route stays in bounds, turns in place, and arrives at its named destination', () => {
  const f=fixture();
  assert.equal(f.run('routeCourses.length'),3);
  assert.equal(f.run('routeCourses.every(c=>{let p={...c.start};for(const m of c.moves){const q=routeMove(p,m);if(!q||((m==="left"||m==="right")&&(q.x!==p.x||q.y!==p.y)))return false;p=q;}return routePlaces[p.y*3+p.x].id===c.goal;})'),true);
  assert.equal(f.run('routeMove({x:0,y:0,heading:0},"straight")'),null);
  assert.equal(f.run('routeMove({x:1,y:1,heading:0},"left").heading'),3);
  assert.equal(f.run('routeMove({x:1,y:1,heading:3},"right").heading'),0);
});

test('wrong route movement does not move the robot and a correct move is applied only once', () => {
  const f=fixture();
  f.run('startSituation("route")');
  const before=f.run('JSON.stringify(ui.situation.position)');
  f.click({situationMove:"right"});
  assert.equal(f.run('JSON.stringify(ui.situation.position)'),before);
  assert.equal(f.run('ui.situation.mistakes'),1);
  f.click({situationMove:"straight"});
  assert.equal(f.run('ui.situation.position.y'),1);
  assert.equal(f.run('ui.situation.position.heading'),0);
  f.click({situationMove:"straight"});
  assert.equal(f.run('ui.situation.position.y'),1);
  f.click({},['data-situation-next']);
  f.click({situationMove:"right"});
  assert.equal(f.run('ui.situation.position.heading'),1);
  assert.equal(f.run('ui.situation.position.y'),1);
});

test('all route courses can be played to completion without modifying grade or progress', () => {
  const f=fixture();
  f.run('selectLearningGrade(3)');
  const before=f.run('JSON.stringify(state)');
  f.run('startSituation("route")');
  assert.equal(f.run('routeCourses.every(c=>c.moves.every(m=>checkRouteMove(m)&&nextSituation()))'),true);
  assert.equal(f.run('ui.situation.finished'),true);
  assert.equal(f.run('JSON.stringify(state)'),before);
});

test('audio prompt follows the current command and optional subtitles work with audio unavailable', () => {
  const f=fixture();
  f.run('state.settings.subtitles=false;startSituation("route")');
  assert.match(f.node('view-situation').innerHTML,/Listen!/);
  f.click({},['data-situation-hint']);
  assert.match(f.node('view-situation').innerHTML,/Go straight\./);
  f.click({},['data-situation-audio']);
  assert.equal(f.utterances.at(-1).text,"Go straight.");
  f.run('checkRouteMove("straight");nextSituation()');
  assert.equal(f.run('ui.situation.hint'),false);
  f.click({},['data-situation-audio']);
  assert.equal(f.utterances.at(-1).text,"Turn right.");
});

test('field missions do not bypass teacher packs and clear transient data on exit or profile change', () => {
  const f=fixture();
  f.run('startSituation("shop");situationSelect("product","apple");setView("home")');
  assert.equal(f.run('ui.situation'),null);
  f.run('startSituation("route");applyPack(defaultPack("3-4"))');
  assert.equal(f.run('ui.situation'),null);
  assert.equal(f.run('startSituation("route")'),false);
  assert.equal(f.run('renderSituationEntrance()'),'');
  f.run('setView("situation")');
  assert.equal(f.run('ui.activeView'),'home');
  f.click({},['data-exit-pack']);
  f.run('startSituation("shop")');
  const next=f.run('addProfile("別の通信士")');
  f.run('switchProfile('+JSON.stringify(next)+')');
  assert.equal(f.run('ui.situation'),null);
  assert.equal(f.run('state.learningNav.grade'),null);
});


test('direct phrase practice covers all 24 existing expressions in 13 scenes without a collection prerequisite',()=>{
  const f=fixture();
  f.run('openPhrasePractice()');
  assert.equal(f.run('phraseScenes.length'),13);
  assert.equal(f.run('phrasePool().length'),24);
  assert.equal(f.run('phrasePool().every(e=>phraseScenes.some(s=>s.id===e.scene))'),true);
  assert.equal(f.run('state.gacha.collected.length'),0);
  assert.equal(f.run('startPhrasePractice("shopping")'),true);
  assert.equal(f.run('ui.phrasePractice.ids.length'),3);
  assert.equal(f.run('activePhrase().id'),'expr_have');
});
test('phrase choices avoid same-scene ambiguity and lock correct answers',()=>{
  const f=fixture();
  f.run('openPhrasePractice();startPhrasePractice("greeting")');
  assert.equal(f.run('startPhraseQuiz()'),true);
  assert.equal(f.run('ui.phrasePractice.choices.length'),3);
  assert.equal(f.run('ui.phrasePractice.choices.filter(id=>phrasePool().find(e=>e.id===id).scene==="greeting").length'),1);
  assert.equal(f.run('nextPhrase()'),false);
  assert.equal(f.run('answerPhrase(ui.phrasePractice.choices.find(id=>id!==activePhrase().id))'),false);
  assert.equal(f.run('ui.phrasePractice.mistakes'),1);
  assert.equal(f.run('answerPhrase(activePhrase().id)'),true);
  assert.equal(f.run('answerPhrase(activePhrase().id)'),false);
  assert.equal(f.run('nextPhrase()'),true);
  assert.equal(f.run('ui.phrasePractice.phase'),'study');
});
test('all expressions can be practiced without altering existing state or storage',()=>{
  const f=fixture();
  const before=f.run('JSON.stringify(state)'), saved=f.storage.get('interstellar_english_workspace_v1');
  f.run('openPhrasePractice()');
  assert.equal(f.run('phraseScenes.every(scene=>{if(!startPhrasePractice(scene.id))return false;return ui.phrasePractice.ids.every(id=>startPhraseQuiz()&&answerPhrase(id)&&nextPhrase())&&ui.phrasePractice.phase==="done";})'),true);
  assert.equal(f.run('JSON.stringify(state)'),before);
  assert.equal(f.storage.get('interstellar_english_workspace_v1'),saved);
});
test('younger grade has only available scenes and optional text hints',()=>{
  const f=fixture();
  f.run('selectLearningGrade(3);openPhrasePractice()');
  assert.equal(f.run('startPhrasePractice("shopping")'),false);
  assert.equal(f.run('startPhrasePractice("greeting")'),true);
  assert.match(f.node('view-phrases').innerHTML,/Listen!/);
  f.click({},['data-phrase-hint']);
  assert.match(f.node('view-phrases').innerHTML,/Hello!/);
  f.click({},['data-phrase-listen']);
  assert.equal(f.utterances.at(-1).text,'Hello!');
});
test('phrase practice is unavailable during teacher packs and clears temporary sessions',()=>{
  const f=fixture();
  f.run('openPhrasePractice();startPhrasePractice("school");applyPack(defaultPack("3-4"))');
  assert.equal(f.run('ui.phrasePractice'),null);
  assert.equal(f.run('openPhrasePractice()'),false);
  assert.equal(f.run('startPhrasePractice("greeting")'),false);
  f.run('setView("phrases")');
  assert.equal(f.run('ui.activeView'),'home');
  f.click({},['data-exit-pack']);
  f.run('openPhrasePractice();startPhrasePractice("greeting");setView("home")');
  assert.equal(f.run('ui.phrasePractice'),null);
});


test('vocabulary expansion appends 400 new entries without colliding with the original 200',()=>{
  const f=fixture();
  assert.equal(f.run('vocabCategories.slice(0,20).flatMap(c=>c.words).length'),200);
  assert.equal(f.run('vocabCategories.slice(20).length'),40);
  assert.equal(f.run('vocabCategories.slice(20).every(c=>c.id.startsWith("plus_")&&c.words.length===10&&c.words.every(w=>w.id.startsWith(c.id+"_")&&w.textCue&&w.ja))'),true);
  assert.equal(f.run('new Set(vocabCategories.flatMap(c=>c.words.map(w=>w.en.toLowerCase()))).size'),599);
  assert.equal(f.run('Object.keys(vocabularyGroups).length'),8);
  assert.equal(f.run('vocabCategories.every(c=>Object.hasOwn(vocabularyGroups,vocabularyGroup(c)))'),true);
});
test('legacy words, acquired stars, badges, records and rank survive the expansion',()=>{
  const f=fixture();
  const old=f.run('vocabCategories.find(c=>c.id==="animals").words.map(w=>w.id)');
  f.run('for(const w of vocabCategories.find(c=>c.id==="animals").words){markWord(w.id,true);markWord(w.id,true)}');
  assert.equal(f.run('state.vocab.categoriesComplete.includes("animals")'),true);
  const raw=f.run('exportProgress()');
  const resumed=fixture(JSON.stringify(JSON.parse(raw).progress));
  assert.equal(resumed.run('state.vocab.categoriesComplete.includes("animals")'),true);
  assert.equal(resumed.run('state.vocab.badges.includes("animals")'),true);
  assert.equal(resumed.run('state.vocab.mastered.length'),old.length);
  assert.equal(resumed.run('state.vocab.records.animal_dog.correct'),2);
  assert.equal(resumed.run('state.vocab.mastered.some(id=>id.startsWith("plus_"))'),false);
  assert.equal(f.run('JSON.stringify(state.vocab.mastered)'),JSON.stringify(old));
});
test('group catalog finds new words, starts the matching theme, and honors grade and pack restrictions',()=>{
  const f=fixture();
  f.run('setView("word-catalog")');
  assert.match(f.node('view-word-catalog').innerHTML,/data-catalog-group="nature"/);
  f.click({catalogGroup:"nature"});
  assert.match(f.node('view-word-catalog').innerHTML,/data-catalog-category="plus_animal_wild"/);
  f.click({catalogCategory:"plus_animal_wild"});
  assert.equal(f.run('ui.activeView'),'vocab');
  assert.equal(f.run('ui.vocabCategory'),'plus_animal_wild');
  assert.match(f.node('view-vocab').innerHTML,/word-art-text/);
  f.run('selectLearningGrade(3);setView("word-catalog");ui.catalogGroup="world";renderWordCatalog()');
  assert.equal(f.run('startCatalogCategory("plus_countries_more")'),false);
  f.run('applyPack(defaultPack("3-4"))');
  assert.equal(f.run('startCatalogCategory("plus_animal_wild")'),false);
  f.run('setView("word-catalog")');
  assert.equal(f.run('ui.activeView'),'home');
});
test('new vocabulary saves and exports through the existing version 3 format',()=>{
  const f=fixture();
  f.run('startCatalogCategory("plus_animal_wild");markWord("plus_animal_wild_wolf",true);markWord("plus_animal_wild_wolf",true)');
  assert.equal(f.run('state.vocab.mastered.includes("plus_animal_wild_wolf")'),true);
  const json=f.run('exportProgress()');
  assert.equal(JSON.parse(json).formatVersion,3);
  assert.equal(f.run('parseProgressImport('+JSON.stringify(json)+').vocab.mastered.includes("plus_animal_wild_wolf")'),true);
});
test('new listening alternatives avoid known same-sounding words and duplicate meanings',()=>{
  const f=fixture();
  assert.equal(f.run('vocabularySoundKey("right")===vocabularySoundKey("write")'),true);
  assert.equal(f.run('vocabularySoundKey("flower")===vocabularySoundKey("flour")'),true);
  assert.equal(f.run('availableWords().every(w=>{const a=[w,...vocabAlternatives(w)];return a.length===4&&new Set(a.map(x=>vocabularySoundKey(x.en))).size===4&&new Set(a.map(x=>x.ja)).size===4})'),true);
});

test('sentence lab original corpus and 36 fixed-answer exercises',()=>{
  const f=fixture();f.run('setView("sentences")');
  assert.equal(f.run('sentenceItems.length'),18);
  assert.equal(f.run('new Set(sentenceItems.map(e=>e.id)).size'),18);
  assert.equal(f.run('sentenceItems.every(e=>e.tokens.length===e.roles.length&&new Set([e.ja,...e.alternatives]).size===3)'),true);
  const before=f.run('JSON.stringify(state)');
  for(const level of ['1','2','3'])for(const mode of ['build','read']){
    assert.equal(f.run('startSentencePractice('+JSON.stringify(level)+','+JSON.stringify(mode)+')'),true);
    for(let i=0;i<6;i++){
      if(mode==='build'){
        assert.equal(f.run('ui.sentencePractice.order.some((v,i)=>v!==i)'),true);
        assert.equal(f.run('activeSentence().tokens.every((_,i)=>selectSentenceTile(i))'),true);
        assert.equal(f.run('checkSentence()'),true);
      }else assert.equal(f.run('checkSentence(0)'),true);
      assert.equal(f.run('checkSentence(0)'),false);
      assert.equal(f.run('nextSentence()'),true);
    }
    assert.equal(f.run('ui.sentencePractice.done'),true);
    assert.equal(f.run('ui.sentencePractice.mistakes'),0);
  }
  assert.equal(f.run('JSON.stringify(state)'),before);
});
test('sentence lab guards incomplete answers, retry, undo and grade changes',()=>{
  const f=fixture();f.run('setView("sentences");startSentencePractice("1","build")');
  assert.equal(f.run('checkSentence()'),false);
  assert.equal(f.run('selectSentenceTile(-1)'),false);
  assert.equal(f.run('selectSentenceTile(1)'),true);
  assert.equal(f.run('selectSentenceTile(1)'),false);
  assert.equal(f.run('undoSentenceTile()'),true);
  f.run('activeSentence().tokens.map((_,i)=>i).reverse().forEach(selectSentenceTile)');
  assert.equal(f.run('checkSentence()'),false);
  assert.equal(f.run('ui.sentencePractice.mistakes'),1);
  f.click({},['data-sentence-clear']);
  assert.equal(f.run('ui.sentencePractice.used.length'),0);
  for(let i=0;i<6;i++)f.run('activeSentence().tokens.forEach((_,i)=>selectSentenceTile(i));checkSentence();nextSentence()');
  f.click({},['data-sentence-retry']);
  assert.equal(f.run('ui.sentencePractice.ids.length'),1);
  assert.equal(f.run('ui.sentencePractice.ids[0]'),"like");
  f.run('changeGradeMode("3-4")');
  assert.equal(f.run('ui.sentencePractice'),null);
  f.run('startSentencePractice("1","build");setView("home")');
  assert.equal(f.run('ui.sentencePractice'),null);
});
test('sentence reading gives hints and never skips wrong answers; teacher pack takes precedence',()=>{
  const f=fixture();f.run('setView("sentences");startSentencePractice("2","read")');
  assert.equal(f.run('nextSentence()'),false);
  assert.equal(f.run('checkSentence(99)'),false);
  f.click({sentenceChoice:'1'});
  assert.equal(f.run('ui.sentencePractice.correct'),false);
  f.click({},['data-sentence-hint']);
  assert.match(f.node('view-sentences').innerHTML,/sentence-hint/);
  f.click({sentenceChoice:'0'});
  assert.match(f.node('view-sentences').innerHTML,/文のしくみ/);
  f.run('applyPack(defaultPack("5-6"));setView("sentences")');
  assert.equal(f.run('ui.activeView'),"home");
  assert.equal(f.run('startSentencePractice("1","build")'),false);
  assert.doesNotMatch(f.node('view-home').innerHTML,/data-go="sentences"/);
});

test('visual grammar corpus and accepted zones are valid',()=>{
  const f=fixture();
  assert.equal(f.run('visualTimeItems.length'),9);
  assert.equal(f.run('visualPositionItems.length'),12);
  assert.equal(f.run('new Set([...visualTimeItems,...visualPositionItems].map(e=>e.id)).size'),21);
  assert.equal(f.run('[...visualTimeItems,...visualPositionItems].every(e=>e.accepted.length&&e.accepted.every(z=>visualZones(e).includes(z)))'),true);
  assert.equal(f.run('visualPositionItems.filter(e=>e.en.includes("next to")).every(e=>e.accepted.includes("left")&&e.accepted.includes("right"))'),true);
});
test('visual grammar completes all 21 examples without changing saved state',()=>{
  const f=fixture();f.run('setView("visual-lab")');const before=f.run('JSON.stringify(state)');
  for(const mode of ['time','place']){
    assert.equal(f.run('startVisual('+JSON.stringify(mode)+')'),true);
    const total=f.run('ui.visualPractice.ids.length');
    for(let i=0;i<total;i++){
      assert.equal(f.run('checkVisual()'),false);
      assert.equal(f.run('nextVisual()'),false);
      assert.equal(f.run('selectVisual("bogus")'),false);
      assert.equal(f.run('selectVisual(activeVisual().accepted[0])'),true);
      assert.equal(f.run('checkVisual()'),true);
      assert.equal(f.run('checkVisual()'),false);
      assert.equal(f.run('nextVisual()'),true);
    }
    assert.equal(f.run('ui.visualPractice.done'),true);
  }
  assert.equal(f.run('JSON.stringify(state)'),before);
});
test('visual positions allow both sides, correct errors and preserve lesson restrictions',()=>{
  const f=fixture();f.run('setView("visual-lab");startVisual("place",["p4"])');
  f.click({visualZone:'on'});f.click({},['data-visual-check']);
  assert.equal(f.run('ui.visualPractice.mistakes'),1);
  f.click({visualZone:'right'});f.click({},['data-visual-check']);
  assert.equal(f.run('ui.visualPractice.correct'),true);
  f.click({},['data-visual-next']);f.click({},['data-visual-retry']);
  assert.equal(f.run('ui.visualPractice.ids.join()'),"p4");
  assert.equal(f.run('selectVisual("left");checkVisual()'),true);
  f.run('changeGradeMode("3-4")');
  assert.equal(f.run('ui.visualPractice'),null);
  f.run('startVisual("time");setView("home")');
  assert.equal(f.run('ui.visualPractice'),null);
  f.run('setView("visual-lab");startVisual("place");switchProfile(addProfile("別の通信士"))');
  assert.equal(f.run('ui.visualPractice'),null);
  f.run('applyPack(defaultPack("5-6"));setView("visual-lab")');
  assert.equal(f.run('ui.activeView'),"home");
  assert.equal(f.run('startVisual("time")'),false);
  assert.doesNotMatch(f.node('view-home').innerHTML,/data-go="visual-lab"/);
});

test('junior bridge has eighteen ordered units with 108 unique fixed-answer items',()=>{
  const f=fixture();
  assert.equal(f.run('juniorLessons.length'),18);
  assert.equal(f.run('juniorItems.length'),108);
  assert.equal(f.run('new Set(juniorItems.map(e=>e.id)).size'),108);
  assert.equal(f.run('juniorLessons.every(l=>juniorItems.filter(e=>e.unit===l.id).length===6)'),true);
  assert.equal(f.run('juniorItems.every(e=>e.frame.split("|").length===2&&new Set(e.options).size===3&&e.options.includes(e.answer)&&!juniorSentence(e,e.answer).includes("|"))'),true);
});
test('all 108 junior questions finish without changing elementary progress or grade',()=>{
  const f=fixture();f.run('selectLearningGrade(3);setView("junior")');const before=f.run('JSON.stringify(state)');
  for(const id of ['be','verb','third','negative','question','past','pronoun','article','plural','progressive','modal','comparison','infinitive','gerund','conjunction','passive','perfect','relative']){
    assert.equal(f.run('openJuniorLesson('+JSON.stringify(id)+')'),true);
    assert.equal(f.run('ui.juniorPractice.phase'),"learn");
    assert.equal(f.run('startJunior('+JSON.stringify(id)+')'),true);
    for(let i=0;i<6;i++){
      assert.equal(f.run('checkJunior()'),false);
      assert.equal(f.run('nextJunior()'),false);
      assert.equal(f.run('selectJunior("invalid")'),false);
      assert.equal(f.run('selectJunior(activeJunior().answer)'),true);
      assert.equal(f.run('checkJunior()'),true);
      assert.equal(f.run('checkJunior()'),false);
      assert.equal(f.run('nextJunior()'),true);
    }
    assert.equal(f.run('ui.juniorPractice.phase'),"done");
  }
  assert.equal(f.run('JSON.stringify(state)'),before);
});
test('junior practice supports mistakes-only review and session isolation',()=>{
  const f=fixture();assert.match(f.node('view-home').innerHTML,/data-go="junior"/);
  f.run('setView("junior");openJuniorLesson("be");startJunior("be",["j01"])');
  f.click({juniorAnswer:'is'});f.click({},['data-junior-check']);
  assert.equal(f.run('ui.juniorPractice.mistakes'),1);
  f.click({},['data-junior-hint']);assert.match(f.node('view-junior').innerHTML,/sentence-hint/);
  f.click({juniorAnswer:'am'});f.click({},['data-junior-check']);f.click({},['data-junior-next']);
  f.click({},['data-junior-retry']);assert.equal(f.run('ui.juniorPractice.ids.join()'),"j01");
  f.run('changeGradeMode("5-6")');assert.equal(f.run('ui.juniorPractice'),null);
  f.run('startJunior("be");setView("home")');assert.equal(f.run('ui.juniorPractice'),null);
  f.run('setView("junior");startJunior("be");switchProfile(addProfile("別の通信士"))');
  assert.equal(f.run('ui.juniorPractice'),null);
  f.run('applyPack(defaultPack("5-6"));setView("junior")');assert.equal(f.run('ui.activeView'),"home");
  assert.equal(f.run('startJunior("be")'),false);assert.doesNotMatch(f.node('view-home').innerHTML,/data-go="junior"/);
});

test('expanded junior catalogue groups all eighteen units and preserves original question IDs',()=>{
  const f=fixture();f.run('setView("junior")');
  assert.equal((f.node('view-junior').innerHTML.match(/data-junior-unit=/g)||[]).length,18);
  assert.equal((f.node('view-junior').innerHTML.match(/junior-group-title/g)||[]).length,3);
  assert.equal(f.run('juniorItems[0].id==="j01"&&juniorItems[35].id==="j36"&&juniorItems[36].id==="j37"&&juniorItems[71].id==="j72"'),true);
  assert.equal(f.run('juniorItems.find(e=>e.unit==="article"&&e.frame.includes("hour")).answer'),"an");
  assert.equal(f.run('juniorItems.find(e=>e.unit==="article"&&e.frame.includes("uniform")).answer'),"a");
});

test('Eiken goal routes use valid existing units and 36 unique original four-choice questions',()=>{
 const f=fixture();
 assert.equal(f.run('eikenRoutes.length'),3);
 assert.equal(f.run('eikenItems.length'),36);
 assert.equal(f.run('new Set(allJuniorItems.map(e=>e.id)).size'),144);
 assert.equal(f.run('eikenRoutes.every(r=>r.units.every(id=>juniorLessons.some(l=>l.id===id))&&eikenItems.filter(e=>e.unit==="eiken"+r.id).length===12)'),true);
 assert.equal(f.run('eikenItems.every(e=>e.options.length===4&&new Set(e.options).size===4&&juniorOptions(e).includes(e.answer)&&juniorLessons.some(l=>l.id===e.topic))'),true);
 assert.equal(f.run('juniorItems[72].id==="j73"&&juniorItems[107].id==="j108"'),true);
});
test('Eiken mixed practice completes all grades without changing elementary progress',()=>{
 const f=fixture();f.run('selectLearningGrade(3);setView("eiken")');const before=f.run('JSON.stringify(state)');
 assert.equal(f.run('selectEiken("2")'),false);
 for(const level of ["5","4","3"]){
  f.run('setView("eiken")');assert.equal(f.run('selectEiken('+JSON.stringify(level)+')'),true);
  f.click({eikenStart:level});assert.equal(f.run('ui.activeView'),"junior");
  for(let i=0;i<12;i++){
   assert.equal(f.run('juniorOptions(activeJunior()).length'),4);
   assert.equal(f.run('selectJunior(activeJunior().answer);checkJunior()'),true);
   assert.match(f.node('view-junior').innerHTML,/関連単元/);
   assert.equal(f.run('nextJunior()'),true);
  }
  assert.equal(f.run('ui.juniorPractice.phase'),"done");
  assert.match(f.node('view-junior').innerHTML,/英検ルートへ戻る/);
 }
 assert.equal(f.run('JSON.stringify(state)'),before);
});
test('Eiken routes reject unrelated units and respect profile and pack isolation',()=>{
 const f=fixture();f.run('setView("eiken");selectEiken("5")');
 f.click({eikenStart:"3"});assert.equal(f.run('ui.activeView'),"eiken");
 f.click({eikenUnit:"relative"});assert.equal(f.run('ui.activeView'),"eiken");
 f.click({eikenUnit:"be"});assert.equal(f.run('ui.juniorPractice.unit'),"be");
 f.run('setView("eiken");selectEiken("3");switchProfile(addProfile("別の通信士"))');
 assert.equal(f.run('ui.eikenGoal'),null);
 f.run('applyPack(defaultPack("5-6"));setView("eiken")');
 assert.equal(f.run('ui.activeView'),"home");assert.equal(f.run('selectEiken("5")'),false);
 assert.doesNotMatch(f.node('view-home').innerHTML,/data-go="eiken"/);
});


test('Eiken dialogue additions retain original IDs and use contextual hints with mistakes-only retry',()=>{
 const f=fixture();
 assert.equal(f.run('eikenItems.slice(0,18).every((e,i)=>e.id==="e"+String(i+1).padStart(2,"0"))'),true);
 assert.equal(f.run('eikenItems.slice(18).every((e,i)=>e.id==="e"+(i+19)&&e.kind==="dialogue"&&e.cue&&e.frame.split("|").length===2)'),true);
 assert.equal(f.run('eikenRoutes.every(r=>eikenItems.filter(e=>e.unit==="eiken"+r.id&&e.kind==="dialogue").length===6)'),true);
 f.run('setView("eiken");selectEiken("5")');assert.match(f.node('view-eiken').innerHTML,/12問/);
 f.run('setView("junior");startJunior("eiken5",["e19"])');const before=f.run('JSON.stringify(state)');
 f.run('selectJunior(activeJunior().options[1]);checkJunior()');assert.match(f.node('view-junior').innerHTML,/相手の質問と答え/);
 f.click({},['data-junior-hint']);assert.match(f.node('view-junior').innerHTML,/人、曜日、時刻/);
 f.run('selectJunior(activeJunior().answer);checkJunior()');assert.match(f.node('view-junior').innerHTML,/なぜこの答えになる/);
 f.run('nextJunior()');f.click({},['data-junior-retry']);assert.equal(f.run('ui.juniorPractice.ids.join()'),"e19");
 assert.equal(f.run('JSON.stringify(state)'),before);
});

test('classroom catalog has 58 unique original guide/link/pair/route/shop/solo/mini entries with useful filters',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('ACTIVITY_CATALOG.length'),58);
 assert.equal(run('new Set(ACTIVITY_CATALOG.map(x=>x.id)).size'),58);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="pair").length'),22);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="route").length'),2);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="shop").length'),2);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="solo").length'),9);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="mini").length'),2);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="guide").length'),20);
 assert.equal(run('findActivities({grade:4,query:"食べ物",mode:"ペア端末",time:10}).some(x=>x.id==="salad")'),true);
 assert.equal(run('findActivities({query:"Ｗｈａｔ do you want"}).some(x=>x.id==="salad")'),true);
 assert.equal(run('findActivities({query:"never-found"}).length'),0);
 assert.equal(run('findActivities({grade:6,skill:"書く"}).some(x=>x.id==="future-card")'),true);
 assert.equal(run('findActivities({time:5}).every(x=>x.minutes<=5)'),true);
 assert.equal(run('ACTIVITY_CATALOG.every(x=>x.goal&&x.steps.length>=3&&x.prep&&x.support&&x.skills.length)'),true);
});
test('all classroom pair missions reject incomplete/out-of-range selections and compare each slot',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 assert.equal(vm.runInContext('ACTIVITY_CATALOG.filter(x=>x.kind==="pair").every(x=>{const first=x.slots.map(()=>0),last=x.slots.map(s=>s.options.length-1);return readyActivity(x,first)&&!readyActivity(x,[null,0,0])&&!readyActivity(x,[999,0,0])&&compareActivity(x,first,first).every(r=>r.same)&&compareActivity(x,first,last).every(r=>!r.same)&&x.slots.every(s=>new Set(s.options.map(o=>o.en)).size===s.options.length&&s.pattern.includes("{x}")&&s.options.every((o,i)=>answerActivity(s,i).includes(o.en)));})',c),true);
 const f=fixture();assert.match(f.node('view-home').innerHTML,/href="activities.html"/);
 f.run('applyPack(defaultPack("5-6"))');assert.doesNotMatch(f.node('view-home').innerHTML,/href="activities.html"/);
});
test('classroom page parses and cache separates catalog from main navigation',()=>{
 const page=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 new vm.Script(page.match(/<script>([\s\S]*?)<\/script>/)[1]);
 const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/activities\.html/);assert.match(sw,/activities-data\.js/);assert.match(sw,/cache\.put\(entry/);assert.match(sw,/caches\.match\(entry/);
});


test('child exchange moves one secret at a time, blocks incomplete answers, and swaps without persistence',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="pair").every(x=>x.slots.every(s=>typeof s.cue==="string"&&s.cue.length>0))'),true);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="pair").every(x=>{const st=createExchange(x);for(let i=0;i<x.slots.length;i++){if(st.step!==i||advanceExchange(x,st)||selectExchange(x,st,-1)||!selectExchange(x,st,0)||!advanceExchange(x,st)||st.stage!=="handoff"||selectExchange(x,st,1)||!advanceExchange(x,st)||st.stage!=="receive"||advanceExchange(x,st)||!selectExchange(x,st,1)||!advanceExchange(x,st))return false;if(i<x.slots.length-1&&(!advanceExchange(x,st)||st.stage!=="send"))return false;}return st.stage==="done"&&compareActivity(x,st.sent,st.received).every(r=>!r.same)&&createExchange(x,true).sent.every(v=>v===null);})'),true);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(x=>x.id==="badge"),st=createExchange(x);selectExchange(x,st,0);advanceExchange(x,st);advanceExchange(x,st);selectExchange(x,st,1);return reviewExchange(st)&&st.stage==="send"&&st.received[0]===null&&st.sent[0]===0;})()'),true);
 const page=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');assert.match(page,/data-mode="child"/);assert.match(page,/id="teacher-filters"[^>]*hidden/);
});


test('construction models use exact selections for all fourteen activities and do not expose the secret in the receiving role',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.keys(CREATION_KINDS).length'),14);
 assert.equal(run('Object.keys(CREATION_KINDS).every(id=>{const x=ACTIVITY_CATALOG.find(y=>y.id===id);let checked=0;for(let i=0;i<x.slots[0].options.length;i++)for(let j=0;j<x.slots[1].options.length;j++)for(let k=0;k<x.slots[2].options.length;k++){const values=[i,j,k],m=creationModel(x,values);if(!m.complete||m.parts.some((p,n)=>p.option!==x.slots[n].options[values[n]]))return false;if(id==="badge"&&m.count!==Number(x.slots[2].options[k].ja))return false;if(id==="smoothie"&&m.count!==Number(x.slots[1].options[j].ja))return false;checked++;}return checked>0;})'),true);
 assert.equal(run('Object.keys(CREATION_KINDS).every(id=>{const x=ACTIVITY_CATALOG.find(y=>y.id===id),st=createExchange(x);selectExchange(x,st,1);if(activeCreation(x,st).parts[0].option!==x.slots[0].options[1])return false;advanceExchange(x,st);if(activeCreation(x,st)!==null)return false;advanceExchange(x,st);if(activeCreation(x,st).parts.some(p=>p.option!==null))return false;selectExchange(x,st,0);return activeCreation(x,st).parts[0].option===x.slots[0].options[0]&&st.sent[0]===1;})'),true);
 assert.equal(run('Object.keys(CREATION_KINDS).every(id=>{const x=ACTIVITY_CATALOG.find(y=>y.id===id);return creationModel(x,CREATION_SAMPLES[id]).complete&&!creationModel(x,[null,null,null]).complete&&creationModel(x,[99,null,null]).parts[0].option===null;})'),true);
});


test('room designer uses nine distinct valid spatial choices with exact coordinates and labels',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('findActivities({grade:5,query:"位置 前置詞",skill:"聞く",time:10}).some(x=>x.id==="room-designer")'),true);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(x=>x.id==="room-designer");const expected=[["table:on","table:under","table:next"],["chair:on","chair:under","chair:next"],["box:in","box:left","box:right"]];return x.slots.every((s,i)=>s.options.every((o,j)=>o.visual.value===expected[i][j]&&roomPosition(o.visual.value)&&answerActivity(s,j)==="It\\u0027s "+o.en+"."));})()'),true);
 assert.equal(run('(()=>{const t=roomPosition("table:on"),u=roomPosition("table:under"),n=roomPosition("table:next"),c=roomPosition("chair:on"),d=roomPosition("chair:under"),e=roomPosition("chair:next"),b=roomPosition("box:in"),l=roomPosition("box:left"),r=roomPosition("box:right");return t.y<46&&u.y>53&&n.x>76&&c.y<50&&d.y>56&&e.x>68&&b.x>29&&b.x<71&&b.y>=39&&b.y<58&&l.x<29&&r.x>71;})()'),true);
 assert.equal(run('roomPosition("table:in")===null&&roomPosition("constructor:on")===null&&roomPosition("box:in:extra")===null'),true);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(x=>x.id==="room-designer");let total=0;for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){const m=creationModel(x,[a,b,c]);if(!m.complete||m.parts.some(p=>!roomPosition(p.option.visual.value)))return false;total++;}return total===27;})()'),true);
});


test('three food missions have distinct artwork, 90 valid recipes, and pizza quantity equals rendered topping data',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('new Set(FOOD_ART_IDS).size'),24);
 assert.equal(run('["parfait-shop","pizza-shop","bento-maker"].every(id=>findActivities({query:"食べ物 注文",skill:"聞く",mode:"ペア端末"}).some(x=>x.id===id))'),true);
 assert.equal(run('(()=>{let combinations=0;for(const id of ["parfait-shop","pizza-shop","bento-maker"]){const x=ACTIVITY_CATALOG.find(a=>a.id===id);for(const s of x.slots)if(!s.options.every(o=>o.visual.kind==="number"||FOOD_ART_IDS.includes(o.visual.value)))return false;for(let i=0;i<x.slots[0].options.length;i++)for(let j=0;j<x.slots[1].options.length;j++)for(let k=0;k<x.slots[2].options.length;k++){const m=creationModel(x,[i,j,k]);if(!m.complete)return false;if(id==="pizza-shop"){const p=pizzaToppings(m);if(p.length!==k+1||p.some(o=>o.item!==x.slots[1].options[j].visual.value)||new Set(p.map(o=>o.x+","+o.y)).size!==p.length)return false;}combinations++;}}return combinations===90;})()'),true);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(a=>a.id==="pizza-shop");return pizzaToppings(creationModel(x,[0,1,null])).length===0&&pizzaToppings(creationModel(x,[0,null,2])).length===0&&pizzaToppings(creationModel(x,[0,1,3])).length===4;})()'),true);
});


test('route learning uses the same deterministic movement and shortest safe directions for six destinations',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.keys(ROUTE_MAPS).length'),2);
 assert.equal(run('Object.keys(ROUTE_MAPS).every(id=>findActivities({query:"道案内",skill:"聞く",mode:"ペア端末"}).some(x=>x.id===id))'),true);
 assert.equal(run('Object.values(ROUTE_MAPS).every(map=>{let count=0;for(const t of map.targets){const plan=routePlan(map,map.start,t);if(!plan||!plan.commands.length||plan.commands.length>14)return false;let p={...map.start};for(const cmd of plan.commands){p=routeStep(map,p,cmd);if(!p)return false;}if(!routeSame(p,t))return false;count++;}return count===3;})'),true);
 assert.equal(run('(()=>{const m=ROUTE_MAPS["town-guide"],p={x:2,y:4,dir:0};return routeStep(m,p,"left").dir===3&&routeStep(m,p,"right").dir===1&&routeStep(m,p,"straight").y===3&&routeStep(m,{x:0,y:0,dir:0},"straight")===null&&routeStep(m,{x:1,y:2,dir:0},"straight")===null&&routeStep(m,p,"up")===null;})()'),true);
 assert.equal(run('Object.values(ROUTE_MAPS).every(map=>map.targets.every(t=>{const g=createRouteGame(map);if(hideRoute(map,g)||driveRoute(map,g,"straight")||!chooseRoute(map,g,t.id)||!hideRoute(map,g)||publicRouteView(map,g).target!==null||!beginRouteDrive(g)||publicRouteView(map,g).plan!==null||finishRoute(map,g))return false;const plan=routePlan(map,g.p,t);for(const cmd of plan.commands)if(!driveRoute(map,g,cmd))return false;return finishRoute(map,g)&&publicRouteView(map,g).target.id===t.id&&routeSame(routeArrival(map,g),t)&&resetRouteDrive(map,g)&&publicRouteView(map,g).target===null&&routeSame(g.p,map.start)&&g.moves.length===0;}))'),true);
 assert.equal(run('(()=>{const m=ROUTE_MAPS["town-guide"],g=createRouteGame(m);chooseRoute(m,g,"school");hideRoute(m,g);beginRouteDrive(g);for(const cmd of routePlan(m,g.p,m.targets[1]).commands)driveRoute(m,g,cmd);return finishRoute(m,g)&&routeArrival(m,g).id==="library"&&publicRouteView(m,g).target.id==="school";})()'),true);
});


test('shop activities use valid prices, guaranteed affordable options, and the same wallet model throughout',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.keys(SHOP_MAPS).every(id=>findActivities({query:"買い物 値段",skill:"聞く",mode:"ペア端末"}).some(x=>x.id===id))'),true);
 assert.equal(run('Object.values(SHOP_MAPS).every(m=>m.items.length===6&&new Set(m.items.map(x=>x.id)).size===6&&m.items.every(x=>x.prices.length===3&&new Set(x.prices).size===3&&x.prices.every(p=>Number.isInteger(p)&&p>0&&shopPriceText(p)))&&m.items.map(x=>Math.max(...x.prices)).sort((a,b)=>a-b).slice(0,m.goal).reduce((a,b)=>a+b,0)<=m.budget)'),true);
 assert.equal(run('Object.values(SHOP_MAPS).every(m=>{const g=createShopGame(m),buy=(item,p)=>shopSelect(m,g,item.id)&&shopPassToClerk(g)&&shopEnterClerk(g)&&shopSetPrice(m,g,p)&&shopHidePrice(m,g)&&shopEnterCustomer(g)&&shopGuess(m,g,p)&&shopCheck(g)&&shopBuy(m,g);return !shopFinish(g)&&buy(m.items[0],200)&&!shopSelect(m,g,m.items[0].id)&&buy(m.items[1],200)&&shopSpent(g)===400&&shopRemaining(m,g)===m.budget-400&&shopFinish(g)&&g.stage==="done"&&g.basket.length===2;})'),true);
 assert.equal(run('(()=>{const m=SHOP_MAPS["fruit-market"],g=createShopGame(m);shopSelect(m,g,"apple");shopPassToClerk(g);shopEnterClerk(g);if(shopSetPrice(m,g,999)||!shopSetPrice(m,g,150)||shopView(m,g).price!==150)return false;shopHidePrice(m,g);if(shopView(m,g).price!==null)return false;shopEnterCustomer(g);if(shopView(m,g).price!==null||shopCheck(g)||shopGuess(m,g,999))return false;shopGuess(m,g,100);shopCheck(g);if(shopBuy(m,g)||shopSpent(g)!==0||!shopReview(g)||shopView(m,g).price!==null)return false;shopEnterClerk(g);if(shopView(m,g).price!==150||shopSetPrice(m,g,200))return false;shopHidePrice(m,g);shopEnterCustomer(g);shopGuess(m,g,150);shopCheck(g);return shopBrowse(g)&&shopSelect(m,g,"apple")&&shopPassToClerk(g)&&shopEnterClerk(g)&&!shopSetPrice(m,g,100)&&shopView(m,g).price===150;})()'),true);
 assert.equal(run('(()=>{const m=SHOP_MAPS["fruit-market"],g=createShopGame(m);const buy=(id,p)=>shopSelect(m,g,id)&&shopPassToClerk(g)&&shopEnterClerk(g)&&shopSetPrice(m,g,p)&&shopHidePrice(m,g)&&shopEnterCustomer(g)&&shopGuess(m,g,p)&&shopCheck(g)&&shopBuy(m,g);if(!buy("orange",300)||!buy("apple",200)||shopRemaining(m,g)!==0)return false;return shopSelect(m,g,"peach")&&shopPassToClerk(g)&&shopEnterClerk(g)&&shopSetPrice(m,g,150)&&shopHidePrice(m,g)&&shopEnterCustomer(g)&&shopGuess(m,g,150)&&shopCheck(g)&&!shopBuy(m,g)&&shopSpent(g)===500&&shopBrowse(g)&&shopFinish(g);})()'),true);
});


test('nine short solo activities have 111 items, distinct pictures, fair answer choices and complementary six-item rounds',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.values(SOLO_GAMES).reduce((n,s)=>n+s.items.length,0)'),111);
 assert.equal(run('Object.keys(SOLO_GAMES).every(id=>findActivities({mode:"個人"}).some(x=>x.id===id))'),true);
 assert.equal(run('Object.values(SOLO_GAMES).every(s=>{const a=createSoloGame(s),b=createSoloGame(s,soloNextOffset(s,a));return a.ids.length===Math.min(6,s.items.length)&&b.ids.length===(s.items.length<=6?s.items.length:Math.min(6,s.items.length-6))&&new Set([...a.ids,...b.ids]).size===Math.min(12,s.items.length)&&new Set(s.items.map(o=>JSON.stringify(o.visual))).size===s.items.length&&s.items.every(item=>{const g=createSoloGame(s,0,[item.id]);const opts=soloChoices(s,g);return opts.length===4&&new Set(opts.map(o=>o.id)).size===4&&opts.filter(o=>o.id===item.id).length===1;});})'),true);
 assert.equal(run('(()=>{const s=SOLO_GAMES["shape-signal"];return s.items.every(item=>{const g=createSoloGame(s,0,[item.id]),v=item.visual,others=soloChoices(s,g).filter(x=>x.id!==item.id);return others.some(x=>x.visual.color===v.color&&x.visual.shape!==v.shape)&&others.some(x=>x.visual.color!==v.color&&x.visual.shape===v.shape);});})()'),true);
 assert.equal(run('Object.values(SOLO_GAMES).every(s=>{const g=createSoloGame(s);for(let i=0;i<g.ids.length;i++){const item=soloCurrent(s,g);if(!g.ready&&selectSolo(s,g,item.id))return false;if(nextSolo(s,g)||!soloReady(g))return false;const wrong=soloChoices(s,g).find(x=>x.id!==item.id);if(selectSolo(s,g,wrong.id)||g.correct||!g.missed.includes(item.id)||selectSolo(s,g,"missing")||!selectSolo(s,g,item.id)||selectSolo(s,g,wrong.id)||!nextSolo(s,g))return false;}return g.stage==="done"&&g.missed.length===6&&createSoloGame(s,0,g.missed).ids.length===6;})'),true);
 assert.equal(run('(()=>{const s=SOLO_GAMES["food-listener"],g=createSoloGame(s);return !g.ready&&soloHint(g,true)&&g.ready&&g.hint&&g.audioFallback&&selectSolo(s,g,g.ids[0])&&nextSolo(s,g)&&!g.ready&&!g.hint&&!g.audioFallback;})()'),true);
});


test('each six-item solo round distributes correct choices across all four positions',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 assert.equal(vm.runInContext('Object.values(SOLO_GAMES).every(s=>[0,6].filter(offset=>offset<s.items.length).every(offset=>{const g=createSoloGame(s,offset),positions=[];for(let i=0;i<g.ids.length;i++){positions.push(soloChoices(s,g).findIndex(x=>x.id===soloCurrent(s,g).id));soloReady(g);selectSolo(s,g,soloCurrent(s,g).id);nextSolo(s,g);}return new Set(positions).size===Math.min(4,g.ids.length);}))',c),true);
});


test('animal bingo has unique cards/calls, exact eight line rules and no repeated or premature marks',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.values(MINI_GAMES).every(s=>s.items.length===12&&new Set(s.items.map(x=>x.id)).size===12&&new Set(s.items.map(x=>x.visual.value)).size===12)'),true);
 assert.equal(run('findActivities({query:"動物 ビンゴ",mode:"個人"}).some(x=>x.id==="animal-bingo")'),true);
 assert.equal(run('(()=>{const s=MINI_GAMES["animal-bingo"];for(let n=0;n<100;n++){const g=createBingo(s,n);if(g.board.length!==9||new Set(g.board).size!==9||new Set(g.calls).size!==9||g.calls.some(id=>!g.board.includes(id)))return false;let count=0;while(g.stage==="play"){const i=g.board.indexOf(bingoCurrent(s,g).id);if(bingoMark(s,g,i)||bingoNext(g)||!bingoReady(g,true)||!bingoMark(s,g,i)||bingoMark(s,g,i)||!bingoNext(g))return false;count++;if(count>9)return false;}if(!bingoLines(g).length||count!==g.marked.length||count<3)return false;}return true;})()'),true);
 assert.equal(run('(()=>{const s=MINI_GAMES["animal-bingo"],g=createBingo(s);return BINGO_LINES.length===8&&BINGO_LINES.every(line=>{g.marked=line.map(i=>g.board[i]);return bingoLines(g).length===1;})&&(g.marked=[g.board[0],g.board[1]],bingoLines(g).length===0);})()'),true);
 assert.equal(run('(()=>{const s=MINI_GAMES["animal-bingo"],g=createBingo(s),i=g.board.indexOf(bingoCurrent(s,g).id);bingoReady(g,true,true);return g.audioFallback&&g.hint&& !bingoMark(s,g,(i+1)%9)&&g.marked.length===0&&g.lastChoice===(i+1)%9&&bingoMark(s,g,i)&&bingoNext(g)&&!g.hint&&!g.audioFallback;})()'),true);
});
test('vehicle memory hides faces, retains matches, permits mismatch recovery and completes six different pairs',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('findActivities({query:"乗り物 神経衰弱",mode:"個人"}).some(x=>x.id==="vehicle-memory")'),true);
 assert.equal(run('(()=>{const s=MINI_GAMES["vehicle-memory"];for(let n=0;n<100;n++){const g=createMemory(s,n);if(g.words.length!==6||new Set(g.words).size!==6||new Set(g.pictures).size!==6||g.words.some(id=>!g.pictures.includes(id))||g.words.every((id,i)=>id===g.pictures[i]))return false;for(const kind of ["word","picture"])for(let i=0;i<6;i++)if(memoryVisible(g,kind,i)!==null)return false;const wrong=g.pictures.findIndex(id=>id!==g.words[0]);if(!memoryFlip(g,"word",0)||memoryFlip(g,"word",1)||!memoryFlip(g,"picture",wrong)||!g.mismatch||g.matched.length||memoryFlip(g,"picture",0)||!memoryClose(g)||memoryVisible(g,"word",0)!==null)return false;for(let i=0;i<6;i++){const j=g.pictures.indexOf(g.words[i]);if(!memoryFlip(g,"picture",j)||!memoryFlip(g,"word",i)||memoryVisible(g,"word",i)!==g.words[i]||memoryVisible(g,"picture",j)!==g.words[i])return false;}if(g.stage!=="done"||g.matched.length!==6||memoryFlip(g,"word",0))return false;}return new Set([...createMemory(s,0).words,...createMemory(s,1).words]).size===12;})()'),true);
});


test('clock, alphabet and animal-clue games cover 50 items with unique options and exact whole-hour diagrams',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('["clock-listener","alphabet-finder","animal-clues"].reduce((n,id)=>n+SOLO_GAMES[id].items.length,0)'),50);
 assert.equal(run('(()=>{const s=SOLO_GAMES["clock-listener"];return s.items.every((o,i)=>{const h=clockFaceModel(i+1);return o.visual.value===i+1&&o.ja===(i+1)+"時"&&h.hour===i+1&&h.hourAngle===((i+1)%12)*30&&h.minuteAngle===0&&h.numbers.length===12&&Math.abs(h.numbers[11].x-50)<1e-9&&Math.abs(h.numbers[11].y-12)<1e-9;})&&clockFaceModel(0)===null&&clockFaceModel(13)===null&&clockFaceModel(3.5)===null;})()'),true);
 assert.equal(run('(()=>{const s=SOLO_GAMES["alphabet-finder"];let offset=0,all=[];const sizes=[];for(let i=0;i<5;i++){const g=createSoloGame(s,offset);all.push(...g.ids);sizes.push(g.ids.length);offset=soloNextOffset(s,g);}return sizes.join(",")==="6,6,6,6,2"&&offset===0&&new Set(all).size===26&&s.items.map(o=>o.en).join("")==="ABCDEFGHIJKLMNOPQRSTUVWXYZ"&&s.items.every(o=>soloPrompt(o)==="Find the letter "+o.en+".");})()'),true);
 assert.equal(run('(()=>{const s=SOLO_GAMES["animal-clues"];return s.items.every(item=>{const g=createSoloGame(s,0,[item.id]),choices=soloChoices(s,g);return choices.length===4&&new Set(choices.map(o=>o.id)).size===4&&choices.some(o=>o.id===item.id)&&item.distractors.every(id=>id!==item.id&&choices.some(o=>o.id===id))&&soloPrompt(item)===item.prompt&&item.explanation.length>0;});})()'),true);
 assert.equal(run('["clock-listener","alphabet-finder","animal-clues"].every(id=>findActivities({mode:"個人",skill:"聞く",time:5}).some(x=>x.id===id))'),true);
});


test('calendar and weather activities cover all seven days, twelve months and six weather states without repeated distractors',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('["weekday-signal","month-signal","weather-signal"].every(id=>{const s=SOLO_GAMES[id];let off=0;const seen=[];do{const g=createSoloGame(s,off);seen.push(...g.ids);off=soloNextOffset(s,g);}while(off!==0);return seen.length===s.items.length&&new Set(seen).size===s.items.length&&s.items.every(item=>{const g=createSoloGame(s,0,[item.id]),options=soloChoices(s,g);return options.length===4&&new Set(options.map(x=>x.id)).size===4&&options.some(x=>x.id===item.id);});})'),true);
 assert.equal(run('SOLO_GAMES["weekday-signal"].items.map(x=>x.en).join(",")==="Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday" && SOLO_GAMES["month-signal"].items.map(x=>x.visual.value).join(",")==="1,2,3,4,5,6,7,8,9,10,11,12" && SOLO_GAMES["weather-signal"].items.length===6'),true);
 assert.equal(run('(()=>{const s=SOLO_GAMES["weekday-signal"],g=createSoloGame(s,6);return g.ids.length===1&&g.ids[0]==="weekday-6"&&soloNextOffset(s,g)===0;})()'),true);
});
test('birthday and routine creation data support every combination without invalid dates or sharing personal records',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(x=>x.id==="birthday-card-maker");let n=0;for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let d=0;d<3;d++){const m=creationModel(x,[a,b,d]);if(!m.complete||m.parts[0].option.visual.value<1||m.parts[0].option.visual.value>12||m.parts[1].option.visual.value<1||m.parts[1].option.visual.value>28)return false;n++;}return n===48;})()'),true);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(x=>x.id==="daily-life-card");return x.slots.length===3&&x.slots.every(s=>s.options.length===3&&s.options.every((o,i)=>answerActivity(s,i)==="I "+o.en+"."));})()'),true);
});


test('four fictional conversation creation activities have 89 combinations and complete model answers',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('(()=>{const ids=["hello-profile","sports-team-card","job-interview-card","travel-ticket"];let total=0;for(const id of ids){const x=ACTIVITY_CATALOG.find(y=>y.id===id);if(typeof x.grade!=="number"||x.slots.length!==3||!x.support.includes("架空")||!x.slots.every(s=>s.options.every((o,i)=>o.visual&&answerActivity(s,i).includes(o.en))))return false;const a=x.slots[0].options.length,b=x.slots[1].options.length,d=x.slots[2].options.length;for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k=0;k<d;k++){const m=creationModel(x,[i,j,k]);if(!m.complete||m.parts.some((p,n)=>p.option!==x.slots[n].options[[i,j,k][n]]))return false;total++;}}return total===89;})()'),true);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(x=>x.id==="sports-team-card");return x.slots.every(s=>s.q.startsWith("Can you ")&&answerActivity(s,0)==="Yes, I can."&&answerActivity(s,1)==="No, I can\\u0027t.");})()'),true);
 assert.equal(run('findActivities({query:"自己紹介",grade:3,mode:"ペア端末"}).some(x=>x.id==="hello-profile")&&findActivities({query:"旅行",grade:6,mode:"ペア端末"}).some(x=>x.id==="travel-ticket")&&findActivities({query:"職業",grade:6,mode:"ペア端末"}).some(x=>x.id==="job-interview-card")'),true);
});


test('eight themes classify every catalog item exactly once and combine with grade, skill, mode and time filters',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('ACTIVITY_THEMES.length'),8);
 assert.equal(run('ACTIVITY_THEMES.flatMap(t=>t.ids).length===58&&new Set(ACTIVITY_THEMES.flatMap(t=>t.ids)).size===58&&ACTIVITY_CATALOG.every(x=>activityTheme(x.id))'),true);
 assert.equal(run('libraryActivities({},"child","all").length===38&&libraryActivities({},"child","solo").length===11&&libraryActivities({},"child","pair").length===27&&libraryActivities({},"teacher","all").length===58'),true);
 assert.equal(run('ACTIVITY_THEMES.every(t=>{const child=libraryActivities({},"child","all",t.id),solo=libraryActivities({},"child","solo",t.id),pair=libraryActivities({},"child","pair",t.id),teacher=libraryActivities({},"teacher","all",t.id);return child.length>0&&teacher.length===t.ids.length&&child.length===solo.length+pair.length&&child.every(x=>x.kind!=="guide")&&solo.every(x=>x.mode==="個人")&&pair.every(x=>x.mode!=="個人");})'),true);
 assert.equal(run('(()=>{const list=libraryActivities({grade:4,mode:"ペア端末",skill:"聞く",time:10,query:"注文"},"teacher","all","food");return list.some(x=>x.id==="salad")&&list.every(x=>x.grade===4&&x.mode==="ペア端末"&&x.skills.includes("聞く")&&x.minutes<=10&&activityTheme(x.id).id==="food");})()'),true);
 assert.equal(run('libraryActivities({grade:3},"child","solo","adventure").length===0&&findActivities({theme:"food",query:"ピザ"}).some(x=>x.id==="pizza-shop")&&findActivities({theme:"animals",query:"どうぶつ・しぜん"}).length===4'),true);
});


test('child visual-first layout retains teacher search while deferring large activity lists',()=>{
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/id="activity-results" hidden/);
 assert.match(html,/id="grade-filter" hidden/);
 assert.match(html,/class="activity-tile"/);
 assert.match(html,/libraryMode==="child"&&themeExpanded\)\{\$\("cards"\)\.innerHTML="";return;/);
 assert.match(html,/class="pair-question"/);
 assert.match(html,/font-size:clamp\(20px,4\.2vw,27px\)/);
 assert.match(html,/\.exchange-actions \.primary\{min-height:60px;font-size:21px/);
});


test('child hero tiles map every playable activity and creation comparison is optional detail',()=>{
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 const match=html.match(/const CHILD_TILE_HEROES=Object\.freeze\((\{[^\n]+\})\);/);
 assert.ok(match);
 const heroes=JSON.parse(match[1]);
 assert.equal(Object.keys(heroes).length,38);
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const ids=vm.runInContext('ACTIVITY_CATALOG.filter(x=>x.kind!=="guide").map(x=>x.id)',c);
 assert.ok(ids.every(id=>Object.hasOwn(heroes,id)));
 assert.match(html,/class="result-detail"><summary>こまかく見くらべる/);
});


test('mobile play dock reserves measured space, keeps English model and next together and cleans up on exit',()=>{
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function syncPlayDock\(\)/);
 assert.match(html,/getBoundingClientRect\(\)\.height/);
 assert.match(html,/scroll-padding-bottom:calc\(var\(--play-dock-height/);
 assert.match(html,/position:fixed;z-index:10;bottom:0/);
 assert.match(html,/new ResizeObserver\(syncPlayDock\)/);
 assert.match(html,/function back\(\)\{const id=current\?\.id;clearPlayDock\(\)/);
 assert.match(html,/class="play-dock" aria-label="つぎの操作">/);
 assert.match(html,/window\.scrollTo\(0,0\)/);
});


test('all card-pair options have a visual and role handoff uses only participant labels',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="pair").flatMap(x=>x.slots.flatMap(s=>s.options)).length'),203);
 assert.equal(run('ACTIVITY_CATALOG.filter(x=>x.kind==="pair").every(x=>x.slots.every(s=>s.options.every(o=>o.visual&&o.visual.kind)))'),true);
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function handoffVisual\(to\)/);
 assert.match(html,/data-handoff-to=/);
 assert.match(html,/class="turn-badge" data-person=/);
 assert.match(html,/dock-cue">↑ 絵をえらぼう/);
});


test('standalone food illustrations cover every original ingredient and whole produce is distinct from cut toppings',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.keys(FOOD_CARD_DRAWINGS).length'),29);
 assert.equal(run('FOOD_ART_IDS.every(id=>foodCardSource(id).startsWith("<svg"))'),true);
 assert.equal(run('Object.keys(FOOD_CARD_DRAWINGS).every(id=>foodCardSource(id).includes("128 128")&&!FOOD_CARD_DRAWINGS[id].includes("<script")&&!FOOD_CARD_DRAWINGS[id].includes("<image")&&!FOOD_CARD_DRAWINGS[id].includes("http"))'),true);
 assert.equal(run('new Set(Object.values(FOOD_CARD_DRAWINGS)).size===29&&foodCardSource("missing")===""&&foodCardSource("tomato-whole")!==foodCardSource("tomato")&&foodCardSource("cucumber-whole")!==foodCardSource("cucumber")'),true);
 assert.equal(run('SOLO_GAMES["food-listener"].items.every(o=>!!foodCardSource(o.visual.value))'),true);
 assert.equal(run('SOLO_GAMES["food-listener"].items.find(o=>o.id==="tomato").visual.value==="tomato-whole"&&SOLO_GAMES["food-listener"].items.find(o=>o.id==="cucumber").visual.value==="cucumber-whole"'),true);
 assert.equal(run('SHOP_MAPS["fruit-market"].items.every(o=>!!foodCardSource(o.id))'),true);
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function foodCardArt\(id,extra=/);
 assert.match(html,/data:image\/svg\+xml/);
 assert.match(html,/illustrated-food img/);
 assert.match(html,/pizzaToppings\(model\)/);
});


test('school, animal and vehicle drawings cover 42 distinct semantic IDs, all 48 game items and no external resources',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.keys(SCHOOL_CARD_DRAWINGS).length'),12);
 assert.equal(run('Object.keys(ANIMAL_CARD_DRAWINGS).length'),18);
 assert.equal(run('Object.keys(VEHICLE_CARD_DRAWINGS).length'),12);
 assert.equal(run('new Set(Object.values(PICTURE_CARD_GROUPS).flatMap(g=>Object.values(g))).size'),42);
 assert.equal(run('[SOLO_GAMES["school-picture"],SOLO_GAMES["animal-clues"],MINI_GAMES["animal-bingo"],MINI_GAMES["vehicle-memory"]].flatMap(s=>s.items).length'),48);
 assert.equal(run('[SOLO_GAMES["school-picture"],SOLO_GAMES["animal-clues"],MINI_GAMES["animal-bingo"],MINI_GAMES["vehicle-memory"]].every(s=>s.items.every(o=>o.visual.kind==="picture-card"&&pictureCardSource(o.visual.value).includes("128 128")))'),true);
 assert.equal(run('Object.values(PICTURE_CARD_GROUPS).every(g=>Object.values(g).every(v=>!v.includes("<script")&&!v.includes("<image")&&!v.includes("http")))'),true);
 assert.equal(run('pictureCardSource("animal:missing")===""&&pictureCardSource("animal:panda:extra")===""&&pictureCardSource("constructor:constructor")===""'),true);
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function pictureCardArt\(id\)/);
 assert.match(html,/v\.kind==="picture-card"/);
});


test('live creation progress is a projection of the active role and does not infer an unknown quantity',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.keys(CREATION_KINDS).every(id=>{const x=ACTIVITY_CATALOG.find(y=>y.id===id),g=createExchange(x);let q=creationProgress(activeCreation(x,g));if(q.picked!==0||q.total!==3||q.complete)return false;for(let i=0;i<3;i++){selectExchange(x,g,0);q=creationProgress(activeCreation(x,g));if(q.picked!==i+1||q.complete!==(i===2))return false;advanceExchange(x,g);if(activeCreation(x,g)!==null||creationProgress(activeCreation(x,g)).picked!==0)return false;advanceExchange(x,g);q=creationProgress(activeCreation(x,g));if(q.picked!==i||q.complete)return false;selectExchange(x,g,1);q=creationProgress(activeCreation(x,g));if(q.picked!==i+1)return false;advanceExchange(x,g);if(i<2)advanceExchange(x,g);}return g.stage==="done"&&activeCreation(x,g)===null;})'),true);
 assert.equal(run('(()=>{const x=ACTIVITY_CATALOG.find(y=>y.id==="pizza-shop"),m=creationModel(x,[0,1,null]);return m.count===null&&creationProgress(m).picked===2&&pizzaToppings(m).length===0&&pizzaToppings(creationModel(x,[0,1,3])).length===4;})()'),true);
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function renderCreationWorkbench/);
 assert.match(html,/function animateCreationChoice/);
 assert.match(html,/prefers-reduced-motion:reduce/);
 assert.match(html,/data-pending-count="true"/);
});


test('route animation model follows accepted moves, turn direction and blocked cells without mutating positions',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.values(ROUTE_MAPS).every(map=>{for(let y=0;y<map.size;y++)for(let x=0;x<map.size;x++)for(let dir=0;dir<4;dir++){if(!routePassable(map,x,y))continue;const p={x,y,dir},before=JSON.stringify(p);for(const cmd of ROUTE_COMMANDS){const dest=routeStep(map,p,cmd.id),m=routeMotion(map,p,dest||p,cmd.id,!!dest);if(!m||JSON.stringify(p)!==before)return false;if(!dest){if(m.kind!=="blocked"||m.dx!==0||m.dy!==0)return false;}else if(cmd.id==="straight"){if(m.kind!=="move"||Math.abs(m.dx)+Math.abs(m.dy)!==1||m.turn!==0)return false;}else if(m.kind!=="turn"||m.dx||m.dy||m.turn!==(cmd.id==="left"?90:-90))return false;}}return true;})'),true);
 assert.equal(run('(()=>{const m=ROUTE_MAPS["town-guide"],p=m.start;return routeMotion(m,p,{...p,dir:2},"left",true)===null&&routeMotion(m,p,p,"unknown",false)===null;})()'),true);
});
test('visual shopping display uses exact budget, purchases and remaining goal slots',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.values(SHOP_MAPS).every(map=>{const g=createShopGame(map),initial=shopDisplay(map,shopView(map,g));if(initial.remaining!==map.budget||initial.emptySlots!==map.goal||initial.count!==0)return false;for(const item of map.items.slice(0,2)){if(!(shopSelect(map,g,item.id)&&shopPassToClerk(g)&&shopEnterClerk(g)&&shopSetPrice(map,g,200)&&shopHidePrice(map,g)&&shopEnterCustomer(g)&&shopGuess(map,g,200)&&shopCheck(g)&&shopBuy(map,g)))return false;const s=shopDisplay(map,shopView(map,g));if(s.remaining+s.spent!==s.budget||s.count!==g.basket.length||s.emptySlots!==Math.max(0,map.goal-g.basket.length))return false;}return shopDisplay(map,shopView(map,g)).emptySlots===0;})'),true);
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function animateRouteCommand/);assert.match(html,/function animateShopPurchase/);assert.match(html,/class="wallet-meter"/);assert.match(html,/prefers-reduced-motion: reduce/);
});


test('A21 listening cues follow ready and correct flags and do not reveal the answer',()=>{
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 const src=html.match(/function listenFlow\(g,reading=false\)\{[\s\S]*?\n\}/)?.[0];
 assert.ok(src);
 const ctx=vm.createContext({esc:String});
 vm.runInContext(src,ctx);
 for(const [ready,correct,phase] of [[false,false,0],[true,false,1],[true,true,2]]){
  const cue=vm.runInContext('listenFlow({ready:'+ready+',correct:'+correct+',answer:"SECRET"})',ctx);
  assert.equal((cue.match(/data-active="true"/g)||[]).length,1);
  assert.equal((cue.match(/data-complete="true"/g)||[]).length,phase);
  assert.ok(!cue.includes("SECRET"));
 }
 assert.match(vm.runInContext('listenFlow({ready:true,correct:false},true)',ctx),/読む/);
 assert.match(html,/class="memory-board" data-active=/);
 assert.match(html,/class="memory-pairs"/);
});


test('A22 drop bounds reject outside, empty, and non-finite coordinates',()=>{
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 const src=html.match(/function creationDropHit\(rect,x,y\)\{[\s\S]*?\n\}/)?.[0];
 assert.ok(src);
 const c=vm.createContext({});vm.runInContext(src,c);
 assert.equal(vm.runInContext('(()=>{const r={left:10,top:20,right:110,bottom:120,width:100,height:100};return [[10,20],[110,120],[60,70]].every(([x,y])=>creationDropHit(r,x,y))&&[[9,20],[111,120],[60,19],[60,121],[NaN,70],[60,Infinity]].every(([x,y])=>!creationDropHit(r,x,y))&&!creationDropHit({...r,width:0},10,20);})()',c),true);
 assert.match(html,/if\(accept\)chooseActivityOption\(d.choice\)/);
 assert.match(html,/if\(b.dataset.choice!==undefined&&current&&exchange\)\{chooseActivityOption/);
 assert.match(html,/exchange\?\.stage===drag.stage&&exchange\?\.step===drag.step/);
 assert.match(html,/document.addEventListener\("pointercancel"/);
});


test('A23 free pizza studio supports nine independent spots, counts, undo and natural English',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('STUDIO_TOPPINGS.length===6&&STUDIO_SAUCES.length===3&&[...STUDIO_TOPPINGS,...STUDIO_SAUCES].every(o=>!!foodCardSource(o.id))'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio();if(pizzaStudioEdit(s,"finish")||pizzaStudioEdit(s,"place",-1)||pizzaStudioEdit(s,"place",9)||pizzaStudioEdit(s,"select","unknown"))return false;pizzaStudioEdit(s,"place",0);pizzaStudioEdit(s,"place",1);pizzaStudioEdit(s,"select","mushroom");pizzaStudioEdit(s,"place",4);pizzaStudioEdit(s,"sauce","basil-sauce");return s.slots[0]==="tomato"&&s.slots[1]==="tomato"&&s.slots[4]==="mushroom"&&pizzaStudioSpeech(s).join(" ")==="This is my pizza. It has basil sauce. It has two tomato slices and one mushroom."&&pizzaStudioCounts(s).reduce((n,o)=>n+o.count,0)===3;})()'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio();for(let i=0;i<9;i++)pizzaStudioEdit(s,"place",i);if(pizzaStudioCounts(s)[0].count!==9)return false;pizzaStudioEdit(s,"select",null);pizzaStudioEdit(s,"place",4);if(s.slots[4]!==null||pizzaStudioCounts(s)[0].count!==8)return false;pizzaStudioEdit(s,"undo");if(s.slots[4]!=="tomato")return false;pizzaStudioEdit(s,"clear");if(s.slots.some(Boolean))return false;pizzaStudioEdit(s,"undo");if(!s.slots.every(x=>x==="tomato"))return false;pizzaStudioEdit(s,"finish");if(!s.done||pizzaStudioEdit(s,"place",0))return false;pizzaStudioEdit(s,"edit");return !s.done&&s.slots.every(x=>x==="tomato");})()'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio(),t=createPizzaStudio();pizzaStudioEdit(s,"place",0);return t.slots.every(v=>v===null)&&t.history.length===0&&ACTIVITY_CATALOG.length===58;})()'),true);
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function openPizzaStudio/);assert.match(html,/function studioSlotAt/);assert.match(html,/if\(handleStudioButton\(b\)\)return/);
});


test('A24 three studio specifications keep ingredient, sauce, slot and speech states isolated',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('["pizza","parfait","bento"].every(kind=>{const p=studioSpec(kind);return [...p.toppings,...p.sauces].every(o=>!!foodCardSource(o.id));})&&studioSpec("constructor")===null&&createPizzaStudio("unknown")===null'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("parfait");if(s.slots.length!==6||pizzaStudioEdit(s,"select","tomato")||pizzaStudioEdit(s,"sauce","basil-sauce"))return false;pizzaStudioEdit(s,"sauce","berry-sauce");pizzaStudioEdit(s,"place",0);pizzaStudioEdit(s,"place",1);pizzaStudioEdit(s,"select","strawberry");pizzaStudioEdit(s,"place",5);return pizzaStudioSpeech(s).join(" ")==="This is my parfait. It has berry sauce. It has two scoops of vanilla ice cream and one strawberry."&&pizzaStudioCounts(s).reduce((n,o)=>n+o.count,0)===3;})()'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("bento"),p=createPizzaStudio("pizza");if(s.slots.length!==6||s.sauce!==null||pizzaStudioEdit(s,"sauce","tomato-sauce")||pizzaStudioEdit(s,"select","vanilla"))return false;pizzaStudioEdit(s,"place",0);pizzaStudioEdit(s,"select","chicken");pizzaStudioEdit(s,"place",1);pizzaStudioEdit(s,"place",2);pizzaStudioEdit(s,"select","broccoli");pizzaStudioEdit(s,"place",5);if(pizzaStudioSpeech(s).join(" ")!=="This is my lunch box. It has one rice ball, two pieces of chicken, and one broccoli floret.")return false;pizzaStudioEdit(s,"undo");pizzaStudioEdit(s,"finish");return s.done&&s.slots[5]===null&&p.slots.every(x=>x===null)&&p.sauce==="tomato-sauce";})()'),true);
 assert.equal(run('["pizza","parfait","bento"].map(studioSpec).every(spec=>{const s=createPizzaStudio(spec.id);for(let i=0;i<spec.count;i++){pizzaStudioEdit(s,"select",spec.toppings[i%spec.toppings.length].id);pizzaStudioEdit(s,"place",i);}return pizzaStudioCounts(s).reduce((n,o)=>n+o.count,0)===spec.count&&pizzaStudioEdit(s,"finish")&&pizzaStudioEdit(s,"edit")&&pizzaStudioEdit(s,"clear")&&pizzaStudioEdit(s,"undo")&&s.slots.every(Boolean);})'),true);
});


test('A25 wardrobe restricts garments to appropriate slots and uses exact wearing phrases',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('STUDIO_CLOTHES.length===12&&STUDIO_CLOTHES_SLOTS.length===4&&STUDIO_CLOTHES.every(o=>Number.isInteger(o.slot)&&o.slot>=0&&o.slot<4&&(o.icon||o.garment))'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("dress");pizzaStudioEdit(s,"select","shirt-red");if(studioCanPlace(s,0)||pizzaStudioEdit(s,"place",0)||s.history.length)return false;if(!studioCanPlace(s,1)||!pizzaStudioEdit(s,"place",1))return false;pizzaStudioEdit(s,"select","jeans");pizzaStudioEdit(s,"place",2);pizzaStudioEdit(s,"select","sneakers");pizzaStudioEdit(s,"place",3);return pizzaStudioSpeech(s).join(" ")==="This is my character. My character is wearing a red T-shirt. My character is wearing jeans. My character is wearing sneakers."&&pizzaStudioCounts(s).length===3;})()'),true);
 assert.equal(run('STUDIO_CLOTHES.every(o=>{const s=createPizzaStudio("dress");pizzaStudioEdit(s,"select",o.id);return s.slots.every((_,i)=>studioCanPlace(s,i)===(i===o.slot));})'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("dress");pizzaStudioEdit(s,"place",0);pizzaStudioEdit(s,"select",null);pizzaStudioEdit(s,"place",0);pizzaStudioEdit(s,"undo");return s.slots[0]==="cap"&&pizzaStudioEdit(s,"finish")&&!studioCanPlace(s,0,"hat");})()'),true);
});

test('A25 room phrases reflect all nine grid positions, replacement and undo',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('STUDIO_FURNITURE.length===6&&new Set(STUDIO_ROOM_POSITIONS).size===9'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("room");for(let i=0;i<9;i++)pizzaStudioEdit(s,"place",i);return pizzaStudioSpeech(s).length===10&&STUDIO_ROOM_POSITIONS.every((p,i)=>pizzaStudioSpeech(s)[i+1]==="There is a bed "+p+".");})()'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("room");pizzaStudioEdit(s,"place",0);pizzaStudioEdit(s,"select","chair");pizzaStudioEdit(s,"place",4);pizzaStudioEdit(s,"select","lamp");pizzaStudioEdit(s,"place",4);pizzaStudioEdit(s,"undo");return pizzaStudioSpeech(s).join(" ")==="This is my room. There is a bed in the top left corner. There is a chair in the center."&&s.slots.filter(Boolean).length===2&&!pizzaStudioEdit(s,"select","shirt-red");})()'),true);
});


test('A26 character studios use validated independent choices and exact visible part counts',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('["robot","monster","pet"].every(kind=>{const s=createPizzaStudio(kind),spec=studioSpec(kind);return s.slots.length===5&&spec.toppings.length===16&&!studioReady(s)&&!pizzaStudioEdit(s,"finish")&&spec.toppings.every(o=>s.slots.every((_,i)=>studioCanPlace(s,i,o.id)===(i===o.slot)));})'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("robot");for(const [i,id] of ["color-blue","shape-square","eye-3","arm-4","leg-0"].entries()){if(!pizzaStudioEdit(s,"select",id)||!pizzaStudioEdit(s,"place",i))return false;}const m=characterModel(s);return studioReady(s)&&m.color==="blue"&&m.shape==="square"&&m.eyes===3&&m.sideCount===4&&m.legs===0&&characterSpeech(s).join(" ")==="This is my robot. It is blue. Its body is square. It has three eyes. It has four arms. It has no legs."&&pizzaStudioEdit(s,"finish")&&!pizzaStudioEdit(s,"place",0)&&pizzaStudioEdit(s,"edit")&&pizzaStudioEdit(s,"undo")&&!studioReady(s);})()'),true);
 assert.equal(run('(()=>{const s=createPizzaStudio("pet");if(pizzaStudioEdit(s,"select","arm-4"))return false;for(const [i,id] of ["color-purple","shape-oval","eye-1","ear-2","leg-4"].entries()){pizzaStudioEdit(s,"select",id);pizzaStudioEdit(s,"place",i);}const m=characterModel(s);return m.sidePart==="ear"&&m.sideCount===2&&m.eyes===1&&m.legs===4&&pizzaStudioSpeech(s).join(" ")==="This is my pet. It is purple. Its body is oval. It has one eye. It has two ears. It has four legs."&&createPizzaStudio("monster").slots.every(x=>x===null);})()'),true);
 assert.equal(run('["robot","monster","pet"].every(kind=>{const s=createPizzaStudio(kind),spec=studioSpec(kind);for(const o of spec.toppings){pizzaStudioEdit(s,"select",o.id);pizzaStudioEdit(s,"place",o.slot);const m=characterModel(s);if(o.part==="eye"&&m.eyes!==o.count||["ear","arm"].includes(o.part)&&m.sideCount!==o.count||o.part==="leg"&&m.legs!==o.count)return false;}return studioReady(s);})'),true);
});


test('A27 presentation slides are bounded read-only views of all eight completed works',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 assert.equal(run('Object.keys(STUDIO_SPECS).length===8&&Object.keys(STUDIO_SPECS).every(kind=>{const s=createPizzaStudio(kind),spec=studioSpec(kind);if(studioPresentationSlide(s,0)!==null)return false;for(let i=0;i<spec.count;i++){const o=spec.toppings.find(o=>!Number.isInteger(o.slot)||o.slot===i);pizzaStudioEdit(s,"select",o.id);pizzaStudioEdit(s,"place",i);}if(!pizzaStudioEdit(s,"finish"))return false;const before=JSON.stringify(s),lines=pizzaStudioSpeech(s);if(studioPresentationSlide(s,-1)!==null||studioPresentationSlide(s,lines.length)!==null||studioPresentationSlide(s,0.5)!==null)return false;for(let i=0;i<lines.length;i++){const p=studioPresentationSlide(s,i);if(p.line!==lines[i]||p.total!==lines.length||p.index!==i||p.hasPrevious!==(i>0)||p.hasNext!==(i+1<lines.length))return false;}return JSON.stringify(s)===before;})'),true);
 const html=fs.readFileSync(new URL('../activities.html',import.meta.url),'utf8');
 assert.match(html,/function renderStudioSummary/);assert.match(html,/class="character-figure"/);assert.match(html,/\.character-figure\[data-reaction=true\]\{animation:none\}/);
});

function studioExchangeFixture(){
 const c=vm.createContext({});
 vm.runInContext(fs.readFileSync(new URL('../activities-data.js',import.meta.url),'utf8'),c);
 vm.runInContext(`
  function finishedStudio(kind,ids){
   const s=createPizzaStudio(kind);
   for(const [i,id] of ids.entries())if(id!==null){pizzaStudioEdit(s,"select",id);pizzaStudioEdit(s,"place",i);}
   pizzaStudioEdit(s,"finish");return s;
  }
  function enterStudioListener(e){return studioExchangeAction(e,"hide")&&studioExchangeAction(e,"ready-listener");}
  function fillStudioListener(e,ids){for(const [i,id] of ids.entries())if(id!==null){studioExchangeEdit(e,"select",id);studioExchangeEdit(e,"place",i);}}
 `,c);
 return s=>vm.runInContext(s,c);
}

test('A28 exchanges snapshot valid finished works without changing or sharing source data',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`(()=>{
  const source=finishedStudio("pizza",["tomato",null,"mushroom"]),before=JSON.stringify(source),e=createStudioExchange(source),other=createStudioExchange(source);
  if(!e||e.stage!=="sender"||e.target===source||e.target.slots===source.slots||e.target.history===source.history||!Object.isFrozen(e.target)||!Object.isFrozen(e.target.slots))return false;
  if(!e.receiver.slots.every(id=>id===null)||e.receiver.history.length||e.target.history.length)return false;
  for(const action of ["edit","voice","clear","undo","finish"])if(pizzaStudioEdit(e.target,action))return false;
  if(!enterStudioListener(e))return false;
  fillStudioListener(e,["chicken"]);
  if(JSON.stringify(source)!==before||other.receiver.slots.some(Boolean)||e.target.slots[0]!=="tomato")return false;
  pizzaStudioEdit(source,"edit");pizzaStudioEdit(source,"select","olive");pizzaStudioEdit(source,"place",0);
  source.history[0].slots[0]="carrot";
  return e.target.slots[0]==="tomato"&&e.receiver.slots[0]==="chicken"&&other.target.slots[0]==="tomato";
 })()`),true);
 assert.equal(run(`(()=>{
  const good=finishedStudio("dress",["cap"]),sparse=Array(4);
  const invalid=[null,undefined,[],{},createPizzaStudio("pizza"),{...good,done:false},{...good,kind:"constructor"},{...good,kind:"__proto__"},{...good,kind:null},{...good,slots:["cap"]},{...good,slots:sparse},{...good,slots:["jeans",null,null,null]},{...good,slots:["unknown",null,null,null]},{...good,sauce:"tomato-sauce"}];
  const pizza=finishedStudio("pizza",["tomato"]);
  return invalid.every(s=>createStudioExchange(s)===null)&&createStudioExchange({...pizza,sauce:"unknown"})===null&&createStudioExchange({...pizza,slots:Array(9).fill(null)})===null;
 })()`),true);
});

test('A28 handoffs hide comparisons and only listeners can edit or submit a ready work',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`(()=>{
  const e=createStudioExchange(finishedStudio("pizza",["tomato"]));
  if(studioExchangeAction(null,"hide")||studioExchangeEdit({},"clear")||studioExchangeComparison({})!==null)return false;
  if(studioExchangeComparison(e)!==null||studioExchangeAction(e,"check")||studioExchangeEdit(e,"place",0))return false;
  if(!studioExchangeAction(e,"hide")||studioExchangeAction(e,"hide")||studioExchangeEdit(e,"place",0)||studioExchangeComparison(e)!==null)return false;
  if(!studioExchangeAction(e,"ready-listener")||studioExchangeAction(e,"ready-listener")||studioExchangeAction(e,"check"))return false;
  if(studioExchangeEdit(e,"finish")||studioExchangeEdit(e,"edit"))return false;
  fillStudioListener(e,["tomato"]);
  if(!studioExchangeAction(e,"sender")||studioExchangeEdit(e,"clear")||studioExchangeComparison(e)!==null||!studioExchangeAction(e,"ready-sender"))return false;
  if(e.receiver.slots[0]!=="tomato"||!enterStudioListener(e)||!studioExchangeAction(e,"check"))return false;
  if(e.stage!=="result"||!e.receiver.done||!studioExchangeComparison(e).equal||studioExchangeEdit(e,"clear")||studioExchangeAction(e,"check"))return false;
  const snapshot=JSON.stringify(e),result=studioExchangeComparison(e);result.items[0].actual=99;
  if(JSON.stringify(e)!==snapshot||studioExchangeComparison(e).items[0].actual!==1)return false;
  if(!studioExchangeAction(e,"retry")||e.stage!=="handoff-listener"||e.receiver.done||studioExchangeComparison(e)!==null||studioExchangeEdit(e,"clear"))return false;
  if(!studioExchangeAction(e,"ready-listener")||e.receiver.slots[0]!=="tomato"||!studioExchangeEdit(e,"undo"))return false;
  return !studioExchangeAction(e,"check")&&!studioExchangeAction(e,"unknown")&&e.receiver.slots.every(id=>id===null);
 })()`),true);
});

test('A28 food comparisons follow spoken ingredient counts and sauce rather than unspoken positions',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`["pizza","parfait","bento"].every(kind=>{
  const spec=studioSpec(kind),a=spec.toppings[0].id,b=spec.toppings[1].id;
  const source=finishedStudio(kind,[a,a,null,b]),e=createStudioExchange(source);enterStudioListener(e);
  fillStudioListener(e,[null,b,a,a]);studioExchangeAction(e,"check");
  const match=studioExchangeComparison(e);
  if(match.mode!=="counts"||!match.equal||!match.items.every(item=>item.match))return false;
  studioExchangeAction(e,"retry");studioExchangeAction(e,"ready-listener");
  studioExchangeEdit(e,"select",b);studioExchangeEdit(e,"place",3);studioExchangeAction(e,"check");
  const wrong=studioExchangeComparison(e);
  if(wrong.equal||wrong.items.find(item=>item.key===a).actual!==1||wrong.items.find(item=>item.key===b).actual!==2)return false;
  if(!spec.sauces.length)return !wrong.items.some(item=>item.key==="sauce");
  studioExchangeAction(e,"retry");studioExchangeAction(e,"ready-listener");
  studioExchangeEdit(e,"select",a);studioExchangeEdit(e,"place",3);studioExchangeEdit(e,"sauce",spec.sauces[1].id);studioExchangeAction(e,"check");
  const sauce=studioExchangeComparison(e);
  return !sauce.equal&&sauce.items.filter(item=>!item.match).length===1&&sauce.items.find(item=>item.key==="sauce").actual===spec.sauces[1].ja;
 })`),true);
 assert.equal(run(`(()=>{
  const e=createStudioExchange(finishedStudio("bento",["riceball"]));enterStudioListener(e);fillStudioListener(e,["riceball","fish"]);studioExchangeAction(e,"check");
  const extra=studioExchangeComparison(e).items.find(item=>item.key==="fish");
  return !extra.match&&extra.expected===0&&extra.actual===1;
 })()`),true);
});

test('A28 room and clothing comparisons retain each spoken position or clothing slot',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`(()=>{
  const e=createStudioExchange(finishedStudio("room",["bed",null,null,null,"chair"]));enterStudioListener(e);
  fillStudioListener(e,["chair",null,null,null,"bed"]);studioExchangeAction(e,"check");
  const wrong=studioExchangeComparison(e);
  if(wrong.mode!=="slots"||wrong.equal||wrong.items.filter(item=>!item.match).length!==2||wrong.items[0].label!=="左上"||wrong.items[4].label!=="真ん中")return false;
  studioExchangeAction(e,"retry");studioExchangeAction(e,"ready-listener");fillStudioListener(e,["bed",null,null,null,"chair"]);studioExchangeAction(e,"check");
  return studioExchangeComparison(e).equal;
 })()`),true);
 assert.equal(run(`(()=>{
  const e=createStudioExchange(finishedStudio("dress",[null,"shirt-red",null,"sneakers"]));enterStudioListener(e);
  if(studioExchangeEdit(e,"select","jeans")!==true||studioExchangeEdit(e,"place",0)!==false)return false;
  fillStudioListener(e,["cap","shirt-red",null,"sneakers"]);studioExchangeAction(e,"check");
  const wrong=studioExchangeComparison(e);
  if(wrong.equal||wrong.items[0].expected!=="なし"||wrong.items[0].actual!=="キャップ")return false;
  studioExchangeAction(e,"retry");studioExchangeAction(e,"ready-listener");studioExchangeEdit(e,"select",null);studioExchangeEdit(e,"place",0);studioExchangeAction(e,"check");
  return studioExchangeComparison(e).equal;
 })()`),true);
});

test('A28 every character feature is required and zero arms or legs remain valid choices',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`["robot","monster","pet"].every(kind=>{
  const ids=["color-purple","shape-oval","eye-1",kind==="pet"?"ear-3":"arm-0","leg-0"];
  const source=finishedStudio(kind,ids),e=createStudioExchange(source);enterStudioListener(e);
  fillStudioListener(e,ids.slice(0,4));if(studioExchangeAction(e,"check"))return false;
  studioExchangeEdit(e,"select","leg-0");studioExchangeEdit(e,"place",4);studioExchangeAction(e,"check");
  const match=studioExchangeComparison(e);
  if(!match.equal||match.items.length!==5||match.items[4].actual!=="0つ")return false;
  studioExchangeAction(e,"retry");studioExchangeAction(e,"ready-listener");studioExchangeEdit(e,"select","eye-3");studioExchangeEdit(e,"place",2);studioExchangeAction(e,"check");
  const wrong=studioExchangeComparison(e);
  return !wrong.equal&&wrong.items.filter(item=>!item.match).length===1&&wrong.items[2].expected==="1つ"&&wrong.items[2].actual==="3つ";
 })`),true);
});

test('A29 sender prompts cover all studios with stable labels, bounds and read-only stage gating',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`(()=>{
  const cases=[
   ["pizza",["tomato","tomato","mushroom"],["This is my pizza.","It has tomato sauce.","It has two tomato slices.","It has one mushroom."]],
   ["parfait",["vanilla","vanilla","strawberry"],["This is my parfait.","It has chocolate sauce.","It has two scoops of vanilla ice cream.","It has one strawberry."]],
   ["bento",["riceball","chicken","chicken"],["This is my lunch box.","It has one rice ball.","It has two pieces of chicken."]],
   ["dress",[null,"shirt-red",null,"sneakers"],["This is my character.","My character is wearing a red T-shirt.","My character is wearing sneakers."]],
   ["room",["bed",null,null,null,"bed"],["This is my room.","There is a bed in the top left corner.","There is a bed in the center."]],
   ["robot",["color-blue","shape-square","eye-3","arm-0","leg-0"],["This is my robot.","It is blue.","Its body is square.","It has three eyes.","It has no arms.","It has no legs."]],
   ["monster",["color-green","shape-oval","eye-1","arm-2","leg-4"],["This is my monster.","It is green.","Its body is oval.","It has one eye.","It has two arms.","It has four legs."]],
   ["pet",["color-purple","shape-circle","eye-2","ear-1","leg-2"],["This is my pet.","It is purple.","Its body is round.","It has two eyes.","It has one ear.","It has two legs."]]
  ];
  for(const [kind,ids,lines] of cases){
   const source=finishedStudio(kind,ids),e=createStudioExchange(source),snapshot=JSON.stringify([source,e]),keys=[];
   for(let index=0;index<lines.length;index++){
    const prompt=studioExchangePrompt(e,index);
    if(prompt.line!==lines[index]||prompt.index!==index||prompt.total!==lines.length||prompt.hasPrevious!==(index>0)||prompt.hasNext!==(index+1<lines.length)||!prompt.label)return false;
    keys.push(prompt.key);prompt.line="changed";
    if(studioExchangePrompt(e,index).line!==lines[index])return false;
   }
   if(new Set(keys).size!==keys.length||JSON.stringify([source,e])!==snapshot)return false;
   for(const index of [-1,lines.length,0.5,NaN,Infinity,"0",null])if(studioExchangePrompt(e,index)!==null)return false;
   studioExchangeAction(e,"hide");if(studioExchangePrompt(e,0)!==null)return false;
   studioExchangeAction(e,"ready-listener");if(studioExchangePrompt(e,0)!==null)return false;
   fillStudioListener(e,source.slots);studioExchangeAction(e,"sender");if(studioExchangePrompt(e,0)!==null)return false;
   studioExchangeAction(e,"ready-sender");if(studioExchangePrompt(e,1).line!==lines[1])return false;
   enterStudioListener(e);studioExchangeAction(e,"check");if(studioExchangePrompt(e,0)!==null)return false;
  }
  return studioExchangePrompt({},0)===null&&studioExchangePrompt(null,0)===null;
 })()`),true);
});

test('A29 ingredient prompts keep singular, plural and maximum counts in separate short sentences',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`["pizza","parfait","bento"].every(kind=>{
  const spec=studioSpec(kind);
  return spec.toppings.every(item=>[1,2,spec.count].every(count=>{
   const source=finishedStudio(kind,Array(count).fill(item.id)),e=createStudioExchange(source),index=spec.sauces.length?2:1;
   const expected="It has "+({1:"one",2:"two",6:"six",9:"nine"}[count])+" "+(count===1?item.one:item.many)+".";
   return studioExchangePrompt(e,index).line===expected&&studioExchangePrompt(e,0).total===(spec.sauces.length?3:2);
  }));
 })`),true);
 assert.equal(run(`(()=>{
  const source=finishedStudio("pizza",["tomato","mushroom","olive","chicken","broccoli","carrot","tomato","mushroom","olive"]),e=createStudioExchange(source);
  const cards=studioExchangeSpeechCards(e.target);
  return cards.length===8&&cards.slice(2).every(card=>card.line.startsWith("It has ")&&!card.line.includes(" and "))&&pizzaStudioSpeech(source).length===3&&pizzaStudioSpeech(source)[2].includes(", and one carrot slice.");
 })()`),true);
});

test('A29 result English handles missing ingredients and sauce while filtering only actual differences',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`(()=>{
  const source=finishedStudio("pizza",["tomato","tomato","mushroom"]),e=createStudioExchange(source);
  if(studioExchangeReview(e)!==null)return false;
  studioExchangeAction(e,"hide");if(studioExchangeReview(e,true)!==null)return false;
  studioExchangeAction(e,"ready-listener");if(studioExchangeReview(e,true)!==null)return false;
  fillStudioListener(e,["tomato","chicken"]);studioExchangeEdit(e,"sauce","basil-sauce");studioExchangeAction(e,"check");
  const snapshot=JSON.stringify([source,e]),all=studioExchangeReview(e),diff=studioExchangeReview(e,true),byKey=Object.fromEntries(all.map(item=>[item.key,item]));
  if(all.length!==4||diff.length!==4||diff.some(item=>item.match))return false;
  if(byKey.tomato.expectedLine!=="It has two tomato slices."||byKey.tomato.actualLine!=="It has one tomato slice.")return false;
  if(byKey.mushroom.expectedLine!=="It has one mushroom."||byKey.mushroom.actualLine!=="It has no mushrooms.")return false;
  if(byKey.chicken.expectedLine!=="It has no pieces of chicken."||byKey.chicken.actualLine!=="It has one piece of chicken.")return false;
  if(byKey.sauce.expectedLine!=="It has tomato sauce."||byKey.sauce.actualLine!=="It has basil sauce.")return false;
  all[0].expectedLine="changed";diff.reverse();
  if(studioExchangeReview(e)[0].expectedLine!=="It has two tomato slices."||JSON.stringify([source,e])!==snapshot)return false;
  studioExchangeAction(e,"retry");if(studioExchangeReview(e)!==null)return false;
  studioExchangeAction(e,"ready-listener");studioExchangeEdit(e,"clear");fillStudioListener(e,["mushroom","tomato","tomato"]);studioExchangeEdit(e,"sauce","tomato-sauce");studioExchangeAction(e,"check");
  return studioExchangeReview(e,true).length===0&&studioExchangeReview(e).every(item=>item.match&&item.expectedLine===item.actualLine)&&studioExchangeReview({})===null;
 })()`),true);
});

test('A29 result English keeps furniture positions and empty clothing slots unambiguous',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`(()=>{
  const source=finishedStudio("room",["bed",null,null,null,"bed"]),e=createStudioExchange(source);enterStudioListener(e);
  fillStudioListener(e,[null,null,"bed",null,"bed"]);studioExchangeAction(e,"check");
  const rows=studioExchangeReview(e),diff=studioExchangeReview(e,true);
  return rows.length===9&&diff.length===2&&rows[0].label==="左上"&&rows[0].expectedLine==="There is a bed in the top left corner."&&rows[0].actualLine===null&&rows[2].expectedLine===null&&rows[2].actualLine==="There is a bed in the top right corner."&&rows[4].expectedLine==="There is a bed in the center."&&rows[4].actualLine===rows[4].expectedLine&&rows[8].expectedLine===null&&rows[8].actualLine===null;
 })()`),true);
 assert.equal(run(`(()=>{
  const source=finishedStudio("dress",[null,"shirt-red",null,"sneakers"]),e=createStudioExchange(source);enterStudioListener(e);
  fillStudioListener(e,["cap","shirt-red","jeans"]);studioExchangeAction(e,"check");
  const rows=studioExchangeReview(e),diff=studioExchangeReview(e,true);
  return diff.length===3&&rows[0].expectedLine===null&&rows[0].actualLine==="My character is wearing a cap."&&rows[1].match&&rows[1].expectedLine==="My character is wearing a red T-shirt."&&rows[2].expectedLine===null&&rows[2].actualLine==="My character is wearing jeans."&&rows[3].expectedLine==="My character is wearing sneakers."&&rows[3].actualLine===null;
 })()`),true);
});

test('A29 character review follows every feature including singular parts and valid zero choices',()=>{
 const run=studioExchangeFixture();
 assert.equal(run(`["robot","monster","pet"].every(kind=>{
  const source=finishedStudio(kind,["color-purple","shape-circle","eye-1",kind==="pet"?"ear-1":"arm-0","leg-0"]),e=createStudioExchange(source);enterStudioListener(e);
  fillStudioListener(e,["color-blue","shape-oval","eye-3",kind==="pet"?"ear-3":"arm-4","leg-2"]);studioExchangeAction(e,"check");
  const rows=studioExchangeReview(e,true);
  const expected=["It is purple.","Its body is round.","It has one eye.",kind==="pet"?"It has one ear.":"It has no arms.","It has no legs."];
  const actual=["It is blue.","Its body is oval.","It has three eyes.",kind==="pet"?"It has three ears.":"It has four arms.","It has two legs."];
  return rows.length===5&&rows.every((row,index)=>row.key==="slot-"+index&&row.expectedLine===expected[index]&&row.actualLine===actual[index]&&!row.match);
 })`),true);
});
