import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const model = vm.createContext({});
vm.runInContext(read('activities-data.js'), model);
vm.runInContext(read('lessons-data.js'), model);
vm.runInContext(read('curriculum-data.js'), model);
const lessons = model.StationLessons.lessons;
const curriculum = model.StationCurriculum;
const buildPlan = model.StationLessons.buildPlan;
const plain = value => JSON.parse(JSON.stringify(value));
const catalog = plain(vm.runInContext('ACTIVITY_CATALOG.map(item => ({id:item.id,kind:item.kind}))', model));
const studioIds = plain(vm.runInContext('Object.keys(STUDIO_SPECS)', model));
const publicBase = 'https://manabitane.jp/english-station/';
const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[character]));

test('teacher hub covers all eight actual studios and eight existing internal activities', () => {
  assert.equal(lessons.length, 16);
  assert.equal(new Set(lessons.map(item => item.id)).size, 16);
  assert.deepEqual(plain(lessons.filter(item => item.kind === 'studio').map(item => item.studioId)).sort(), studioIds.sort());
  assert.equal(lessons.filter(item => item.kind === 'activity').length, 8);
  for (const lesson of lessons) {
    const target = new URL(lesson.href, publicBase);
    assert.equal(target.origin, new URL(publicBase).origin);
    assert.equal(target.pathname, '/english-station/activities.html');
    assert.equal([...target.searchParams].length, 1, lesson.id);
    if (lesson.kind === 'studio') {
      assert.equal(target.searchParams.get('studio'), lesson.studioId);
      assert.equal(lesson.id, 'studio-' + lesson.studioId);
    } else {
      const activity = catalog.find(item => item.id === lesson.activityId);
      assert.ok(activity, lesson.id);
      assert.notEqual(activity.kind, 'external');
      assert.notEqual(activity.kind, 'guide');
      assert.equal(target.searchParams.get('activity'), lesson.activityId);
      assert.equal(lesson.id, 'activity-' + lesson.activityId);
    }
  }
});

test('all 96 time and device plans have continuous intervals, correct totals, and usable adaptations', () => {
  let count = 0;
  for (const lesson of lessons) for (const minutes of [5,15,45]) for (const mode of ['pair','projection']) {
    const plan = buildPlan(lesson.id, minutes, mode);
    assert.ok(plan, `${lesson.id} ${minutes} ${mode}`);
    assert.equal(plan.total, minutes);
    assert.equal(plan.steps.reduce((sum, step) => sum + step.minutes, 0), minutes);
    assert.equal(plan.steps[0].start, 0);
    assert.equal(plan.steps.at(-1).end, minutes);
    for (const [index, step] of plan.steps.entries()) {
      assert.ok(Number.isInteger(step.minutes) && step.minutes > 0);
      assert.equal(step.end - step.start, step.minutes);
      if (index) assert.equal(step.start, plan.steps[index-1].end);
      assert.ok(step.action.length > 15, lesson.id);
      assert.ok(step.title.length > 0);
    }
    const activitySteps = plan.steps.filter(step => step.adaptation);
    assert.ok(activitySteps.length >= 1);
    if (mode === 'projection') assert.ok(activitySteps.every(step => step.adaptation === lesson.projection));
    assert.match(plan.setup, mode === 'pair' ? /A\/B/ : /紙/);
    count += 1;
  }
  assert.equal(count, 96);
  for (const args of [['missing',15,'pair'],['studio-pizza',0,'pair'],['studio-pizza',10,'pair'],['studio-pizza',45,'solo'],['studio-pizza',NaN,'pair'],['studio-pizza',15,'__proto__']]) assert.equal(buildPlan(...args), null);
});

test('every plan includes preparation, two roles, phrase cues, pupil notes and non-scoring observation', () => {
  for (const lesson of lessons) {
    assert.ok(lesson.prep.length >= 2, lesson.id);
    assert.ok(lesson.phrases.length >= 3, lesson.id);
    assert.ok(lesson.words.length >= 3, lesson.id);
    for (const phrase of lesson.phrases) {
      assert.match(phrase.en, /[A-Za-z]/);
      assert.ok(phrase.ja.length > 1);
    }
    for (const field of ['canDo','roleA','roleB','warmup','demo','brief','first','change','improve','reflection','support','projection','notePrompt']) assert.ok(typeof lesson[field] === 'string' && lesson[field].length > 10, `${lesson.id}: ${field}`);
    assert.ok(lesson.observation.length >= 2);
    assert.ok(lesson.gradeSuggestions.every(grade => [3,4,5,6].includes(grade)));
    assert.ok(model.StationLessons.themes.some(theme => theme.id === lesson.theme));
    assert.ok(lesson.goals.every(id => model.StationLessons.goals.some(goal => goal.id === id)));
  }
  assert.match(read('teach.js'), /児童の能力・発音・速さを採点する欄ではありません/);
  assert.match(read('resources/teaching-guide.md'), /児童の氏名や本当の個人情報は記入しなくても/);
});

test('studio sentence examples agree with the actual completed-work speech model', () => {
  const selections = {
    pizza: ['tomato','tomato'], parfait: ['strawberry','strawberry'], bento: ['riceball','riceball','fish'],
    dress: [null,'shirt-red',null,'sneakers'], room: [null,null,null,'bed','chair'],
    robot: ['color-blue','shape-circle','eye-2','arm-2','leg-2'],
    monster: ['color-purple','shape-circle','eye-3','arm-2','leg-2'],
    pet: ['color-green','shape-circle','eye-2','ear-2','leg-4']
  };
  for (const lesson of lessons.filter(item => item.kind === 'studio')) {
    const slots = selections[lesson.studioId];
    const lines = plain(vm.runInContext(`(() => { const work=createPizzaStudio(${JSON.stringify(lesson.studioId)}); const selected=${JSON.stringify(slots)}; selected.forEach((id,index)=>{work.slots[index]=id;}); if(!pizzaStudioEdit(work,'finish')) throw new Error('Sample cannot finish'); return studioExchangeSpeechCards(work).map(item=>item.line); })()`, model));
    for (const phrase of lesson.phrases) {
      if (phrase.en === 'One more time, please.') continue;
      assert.ok(lines.includes(phrase.en), `${lesson.id}: ${phrase.en}\n${lines.join('\n')}`);
    }
  }
});

test('shared learning-goal entries align with every teacher lesson and its route', () => {
  for (const lesson of lessons) {
    const entry = curriculum.entries.find(item => item.id === lesson.id);
    assert.ok(entry, lesson.id);
    assert.equal(entry.kind, lesson.kind);
    assert.equal(entry.href, lesson.href);
    assert.ok(entry.canDo.length > 0);
    assert.ok(entry.gradeSuggestions.every(grade => [3,4,5,6].includes(grade)));
    assert.equal(entry.textbookMapping.status, 'unverified');
  }
  assert.match(read('teach.js'), /StationCurriculum/);
});

test('QR targets match teacher routes and each embedded printable image matches its local PNG', () => {
  const manifest = JSON.parse(read('assets/qr/manifest.json'));
  const teacher = read('resources/teacher-pack.html');
  const family = read('resources/family-cards.html');
  for (const lesson of lessons) {
    const qr = manifest.targets.find(item => item.id === lesson.id);
    assert.ok(qr, lesson.id);
    assert.equal(qr.url, new URL(lesson.href, publicBase).href);
    const png = fs.readFileSync(path.join(root, qr.file));
    assert.deepEqual([...png.subarray(0,8)], [137,80,78,71,13,10,26,10]);
    assert.ok(teacher.includes('data:image/png;base64,' + png.toString('base64')), lesson.id);
    assert.ok(teacher.includes(escape(qr.url)), lesson.id);
    if (family.includes(`data-family-lesson="${lesson.id}"`)) assert.ok(family.includes('data:image/png;base64,' + png.toString('base64')), lesson.id);
  }
});

test('complete printable packs contain all intended lessons and paper-only writing areas', () => {
  const teacher = read('resources/teacher-pack.html');
  const family = read('resources/family-cards.html');
  const lessonIds = [...teacher.matchAll(/data-lesson="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(lessonIds.sort(), plain(lessons.map(item => item.id)).sort());
  for (const lesson of lessons) {
    assert.ok(teacher.includes(escape(lesson.title)));
    for (const phrase of lesson.phrases) assert.ok(teacher.includes(escape(phrase.en)), lesson.id + ': ' + phrase.en);
  }
  const familyIds = [...family.matchAll(/data-family-lesson="([^"]+)"/g)].map(match => match[1]);
  assert.equal(familyIds.length, 12);
  assert.equal(new Set(familyIds).size, 12);
  for (const lesson of lessons.filter(item => item.kind === 'studio')) assert.ok(familyIds.includes(lesson.id));
  for (const html of [teacher,family]) {
    assert.match(html, /@page\{size:A4/);
    assert.match(html, /break-after:page/);
    assert.match(html, /<style>/);
    assert.match(html, /lang="ja"/);
    assert.doesNotMatch(html, /<(?:input|textarea|form)\b/i);
    assert.doesNotMatch(html, /<script\b/i);
    assert.doesNotMatch(html, /<link[^>]+stylesheet/i);
    assert.doesNotMatch(html, /(?:src|url)\s*[:=(]\s*["']?https?:\/\//i);
  }
  assert.match(teacher, /id="roles"/);
  assert.match(teacher, /id="notes"/);
  assert.match(teacher, /見えた場面/);
  assert.match(teacher, /次回変えて/);
  assert.match(family, /全部できなくても/);
});

test('guide and teaching downloads point to real files and local page anchors exist', () => {
  for (const name of ['teach.html','guide.html']) {
    const html = read(name);
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const ref = match[1];
      if (/^(https?:|data:|mailto:)/.test(ref)) continue;
      const [pathname, anchor] = ref.split('#');
      const filename = pathname.split('?')[0];
      if (filename) assert.ok(fs.existsSync(path.join(root, filename)), `${name} → ${ref}`);
      if (anchor) {
        const target = filename ? read(filename) : html;
        // plan-title is rendered by teach.js rather than being a static source anchor.
        assert.ok(target.includes(`id="${anchor}"`) || anchor === 'plan-title', `${name} → ${ref}`);
      }
    }
    assert.match(html, /station-tools\.js/);
    assert.match(html, /resources\/teacher-pack\.html/);
    assert.match(html, /resources\/family-cards\.html/);
  }
  for (const file of ['teaching-guide.md','source-and-updates.md','privacy.md','support.md']) assert.ok(read('resources/' + file).length > 1200, file);
});

test('teacher selection stays separate from pupil storage and guide states remaining human review', () => {
  const source = read('teach.js');
  assert.doesNotMatch(source, /localStorage|sessionStorage|indexedDB|fetch\(/);
  assert.doesNotMatch(source, /getUserMedia|MediaRecorder/);
  assert.match(source, /readonly/);
  assert.match(read('guide.html'), /実教室での試行/);
  assert.match(read('guide.html'), /第三者の英語校閲/);
  assert.match(read('guide.html'), /端末間の自動同期はありません/);
  assert.match(read('guide.html'), /最大12作品/);
  assert.match(read('guide.html'), /最新30件/);
  assert.match(read('resources/source-and-updates.md'), /価格、決済、販売ページ、外部問い合わせ先を設けていません/);
});

test('downloadable PDF editions are actual complete PDF files and both adult entry points link them', () => {
  for (const name of ['teacher-pack','family-cards']) {
    const buffer = fs.readFileSync(path.join(root, 'resources', name + '.pdf'));
    assert.equal(buffer.subarray(0,5).toString('ascii'), '%PDF-');
    assert.match(buffer.subarray(-32).toString('ascii'), /%%EOF/);
    assert.ok(buffer.length > 100000, name);
    for (const page of ['teach.html','guide.html']) assert.ok(read(page).includes(`href="resources/${name}.pdf"`), `${page}: ${name}`);
  }
});
