import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const source = fs.readFileSync(new URL('../station-tools.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const appSource = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const activitiesHtml = fs.readFileSync(new URL('../activities.html', import.meta.url), 'utf8');
const legacyIndexAudio = appSource.slice(appSource.indexOf('    const audioSession ='), appSource.indexOf('    function playSignal('));
const legacyActivityAudio = activitiesHtml.slice(activitiesHtml.indexOf('function sound('), activitiesHtml.indexOf('function phraseButton('));
const plain = value => JSON.parse(JSON.stringify(value));
const english = { name: 'Local English', lang: 'en-US', voiceURI: 'local-en', localService: true };

function emitter(object = {}) {
  const events = new Map();
  object.addEventListener = (name, callback) => { if (!events.has(name)) events.set(name, []); events.get(name).push(callback); };
  object.emit = (name, event = {}) => { for (const callback of events.get(name) || []) callback(event); };
  return object;
}

class NodeStub {
  constructor() {
    this.innerHTML = ''; this.textContent = ''; this.hidden = true; this.children = []; this.nodes = new Map(); this.dataset = {};
    this.style = { setProperty() {} }; this.classes = new Set();
    this.classList = { toggle: (name, value) => value ? this.classes.add(name) : this.classes.delete(name), add: name => this.classes.add(name), remove: name => this.classes.delete(name) };
    emitter(this);
  }
  setAttribute(name, value) { this[name] = value; }
  getAttribute(name) { return this[name]; }
  append(node) { this.children.push(node); }
  contains() { return true; }
  querySelector(selector) { if (!this.nodes.has(selector)) this.nodes.set(selector, new NodeStub()); return this.nodes.get(selector); }
  querySelectorAll() { return []; }
  focus() {}
}

function fixture({ voices = [], denied = false, supported = true, protocol = 'https:' } = {}) {
  const timers = new Map(); let timerId = 0; const utterances = []; let cancelCalls = 0; let reloads = 0;
  const storage = new Map([['interstellar_english_progress_v1', '{"untouched":true}'], ['interstellar_english_workspace_v1', '{"profiles":"untouched"}']]);
  const reads = [], writes = [];
  const document = emitter({ hidden: false, documentElement: new NodeStub(), body: new NodeStub(), createElement: () => new NodeStub() });
  document.querySelector = selector => document.body.querySelector(selector);
  const synthesis = emitter({ getVoices: () => voices, cancel() { cancelCalls++; }, speak(utterance) { utterances.push(utterance); } });
  const posted = [];
  const worker = emitter({ state: 'installed', postMessage: message => posted.push(plain(message)) });
  const registration = emitter({ active: null, waiting: null, installing: worker, async update() {} });
  const serviceWorker = emitter({ controller: null, registerCalls: 0, async register() { this.registerCalls++; return registration; } });
  const window = emitter({
    document, navigator: { onLine: true, serviceWorker },
    location: { protocol, reload() { reloads++; } }, confirm: () => true,
    localStorage: { getItem(key) { reads.push(key); if (denied) throw new Error('blocked'); return storage.get(key) || null; }, setItem(key, value) { writes.push(key); if (denied) throw new Error('blocked'); storage.set(key, value); } },
    setTimeout(callback, delay) { const id = ++timerId; timers.set(id, { callback, delay }); return id; }, clearTimeout(id) { timers.delete(id); },
    speechSynthesis: supported ? synthesis : undefined,
    SpeechSynthesisUtterance: supported ? class { constructor(text) { this.text = text; } } : undefined
  });
  const context = vm.createContext({ window, console, Date, Set, WeakSet, Object, Array, JSON, Number, String, Promise });
  vm.runInContext(source, context);
  Object.assign(context, { navigator: window.navigator, speechSynthesis: synthesis, SpeechSynthesisUtterance: window.SpeechSynthesisUtterance,
    state: { settings: { rate: 0.85, voiceA: '', voiceB: '' } }, setFeedback() {}, notice() {} });
  return {
    api: window.StationTools, window, document, synthesis, utterances, timers, storage, reads, writes, serviceWorker, registration, worker, posted,
    get cancelCalls() { return cancelCalls; }, get reloads() { return reloads; },
    voices(next) { voices = next; synthesis.emit('voiceschanged'); },
    run: code => vm.runInContext(code, context),
    expire(delay) { for (const [id, timer] of [...timers]) if (timer.delay === delay) { timers.delete(id); timer.callback(); } }
  };
}

test('delayed voices are pending, then distinguish no local English voice from a usable voice', async () => {
  const f = fixture();
  assert.equal(f.api.getReadiness().voiceStatus, 'pending');
  assert.deepEqual(plain(await f.api.speak('Hello.')), { status: 'unavailable', reason: 'voices-pending' });
  assert.equal(f.utterances.length, 0);
  f.expire(2500);
  assert.equal(f.api.getReadiness().voiceStatus, 'unavailable');
  f.voices([{ ...english, localService: false }, { name: '日本語', lang: 'ja-JP', localService: true }]);
  assert.deepEqual(plain(await f.api.speak('Hello.', { localOnly: false })), { status: 'unavailable', reason: 'no-local-english-voice' });
  assert.equal(f.utterances.length, 0, 'A cloud voice must never be used as a fallback');
  f.voices([english]);
  assert.equal(f.api.getReadiness().canSpeak, true);
  assert.equal(f.api.getReadiness().localEnglishVoices[0].voiceURI, 'local-en');
});

test('speech resolves only on completion, chooses a local English voice, and caps slow pace', async () => {
  const f = fixture({ voices: [{ ...english, name: 'Cloud', localService: false }, english] });
  f.api.setPreferences({ slowSpeech: true });
  const pending = f.api.speak('Two apples, please.', { rate: 1.2, voiceName: 'Cloud' });
  assert.equal(f.utterances[0].voice.name, 'Local English');
  assert.equal(f.utterances[0].rate, 0.7);
  f.utterances[0].onstart();
  assert.equal(f.api.getReadiness().speech.status, 'speaking');
  f.utterances[0].onend();
  assert.equal((await pending).status, 'ended');
  assert.equal(f.api.getReadiness().speech.status, 'ended');
});

test('stop settles a pending promise even if the browser never emits an utterance event', async () => {
  const f = fixture({ voices: [english] });
  const pending = f.api.speak('Hello.');
  f.api.stopSpeech();
  assert.equal((await pending).status, 'cancelled');
  assert.equal(f.api.getReadiness().speech.status, 'cancelled');
  f.utterances[0].onend();
  assert.equal(f.api.getReadiness().speech.status, 'cancelled', 'Late completion must not claim the cancelled audio was heard');
});

test('replacing audio and hiding the page settle old requests without stale completion', async () => {
  const f = fixture({ voices: [english] });
  const first = f.api.speak('First.');
  const second = f.api.speak('Second.');
  assert.equal((await first).status, 'cancelled');
  f.utterances[0].onend();
  assert.equal(f.api.getReadiness().speech.status, 'starting');
  f.document.hidden = true; f.document.emit('visibilitychange');
  assert.equal((await second).reason, 'hidden');
  assert.equal((await f.api.speak('Do not start in a hidden page.')).reason, 'page-hidden');
  assert.equal(f.utterances.length, 2);
});

test('browser failures and missing completion settle as errors, never as successful listening', async () => {
  const f = fixture({ voices: [english] });
  const failed = f.api.speak('Hello.');
  f.utterances[0].onerror({ error: 'synthesis-failed' });
  assert.equal((await failed).status, 'error');
  const stalled = f.api.speak('Hello.');
  f.expire(15000);
  assert.deepEqual(plain(await stalled), { status: 'error', reason: 'speech-timeout', voice: 'Local English' });
  assert.ok(f.cancelCalls > 0);
});

test('shared to legacy index audio clears the shared timer even when native cancel emits no event', async () => {
  for (const queued of [false, true]) {
    const f = fixture({ voices: [english] }); f.run(legacyIndexAudio);
    f.api.mount({ register: false, onStop: () => f.run('stopAudio()') });
    const shared = f.api.speak('Hello.');
    const legacy = f.run(`speak('The next independent conversation.', 'en-US', 'A', ${queued})`);
    assert.equal((await shared).status, 'cancelled');
    const cancelsAfterLegacyStarted = f.cancelCalls;
    f.expire(15000);
    assert.equal(f.cancelCalls, cancelsAfterLegacyStarted, 'No abandoned shared watchdog may stop the newer legacy audio');
    f.utterances.at(-1).onend();
    assert.equal(await legacy, true);
  }
});

test('legacy to shared audio stops old promises without recursion or a stale end completing the new speech', async () => {
  const f = fixture({ voices: [english] }); f.run(legacyIndexAudio);
  f.api.mount({ register: false, onStop: () => f.run('stopAudio()') });
  const legacy = f.run('speak("An old conversation.")');
  const oldUtterance = f.utterances.at(-1);
  const shared = f.api.speak('Hello.');
  assert.equal(await legacy, false);
  oldUtterance.onend();
  assert.equal(f.api.getReadiness().speech.status, 'starting');
  f.utterances.at(-1).onend();
  assert.equal((await shared).status, 'ended');
});

test('legacy activity start and cancellation settle shared audio before its watchdog can interrupt a new activity', async () => {
  const f = fixture({ voices: [english] }); f.run(legacyActivityAudio);
  const shared = f.api.speak('Hello.');
  assert.equal(f.run('sound("A new activity sentence.")'), true);
  assert.equal((await shared).status, 'cancelled');
  const cancelCount = f.cancelCalls; f.expire(15000);
  assert.equal(f.cancelCalls, cancelCount);
  const secondShared = f.api.speak('Hello again.');
  f.run('cancelSound()');
  assert.equal((await secondShared).status, 'cancelled');
});

test('unsupported speech and empty input cannot create a successful listening event', async () => {
  const f = fixture({ supported: false });
  assert.equal(f.api.getReadiness().voiceStatus, 'unsupported');
  assert.equal((await f.api.speak('Hello.')).reason, 'unsupported');
  assert.equal((await f.api.speak('')).reason, 'invalid-text');
});

test('accessibility settings only use their new namespace and tolerate blocked storage', () => {
  const f = fixture();
  const before = [...f.storage];
  f.api.setPreferences({ highContrast: true, largeType: true, reducedMotion: true, studentId: 'must-not-save' });
  assert.deepEqual(f.reads, ['station_tools_preferences_v1']);
  assert.deepEqual(f.writes, ['station_tools_preferences_v1']);
  for (const [key, value] of before) assert.equal(f.storage.get(key), value);
  assert.equal(f.document.documentElement.classes.has('st-high-contrast'), true);
  assert.equal(f.document.documentElement.classes.has('st-large-type'), true);
  assert.equal(f.document.documentElement.classes.has('st-reduced-motion'), true);
  assert.equal(JSON.parse(f.storage.get('station_tools_preferences_v1')).studentId, undefined);
  const blocked = fixture({ denied: true });
  assert.doesNotThrow(() => blocked.api.setPreferences({ largeType: true }));
  assert.equal(blocked.api.getReadiness().preferences.largeType, true);
  assert.equal(blocked.api.getReadiness().preferencesSaved, false);
});

test('mount is idempotent and an unsolicited worker change never reloads learning', async () => {
  const f = fixture();
  const first = f.api.mount({ page: 'test' });
  assert.equal(f.api.mount({ page: 'test-again' }), first);
  await Promise.resolve();
  assert.equal(f.document.body.children.length, 1);
  assert.equal(f.serviceWorker.registerCalls, 1);
  f.serviceWorker.controller = {}; f.registration.active = { state: 'activated' };
  f.serviceWorker.emit('controllerchange');
  assert.equal(f.api.getReadiness().offline.active, true);
  assert.equal(f.reloads, 0);
});

test('waiting worker updates require a user confirmation and reload only after that request', async () => {
  const f = fixture(); f.api.mount(); await new Promise(resolve => setImmediate(resolve));
  f.registration.waiting = f.worker; f.worker.emit('statechange');
  assert.equal(f.api.getReadiness().offline.waiting, true);
  f.window.confirm = () => false;
  assert.equal(f.api.requestUpdate(), false);
  assert.equal(f.posted.length, 0);
  f.window.confirm = () => true;
  assert.equal(f.api.requestUpdate(), true);
  assert.deepEqual(f.posted, [{ type: 'SKIP_WAITING' }]);
  f.serviceWorker.emit('controllerchange');
  assert.equal(f.reloads, 1);
  f.serviceWorker.emit('controllerchange');
  assert.equal(f.reloads, 1);
});

test('failed worker installation shows an error, while a failed update keeps the old offline controller usable', async () => {
  for (const hasOldController of [false, true]) {
    const f = fixture(); f.api.mount(); await new Promise(resolve => setImmediate(resolve));
    if (hasOldController) f.serviceWorker.controller = { state: 'activated' };
    f.registration.installing = null; f.registration.active = null; f.registration.waiting = null;
    f.worker.state = 'redundant'; f.worker.emit('statechange');
    const offline = f.api.getReadiness().offline;
    assert.equal(offline.status, hasOldController ? 'ready' : 'error');
    assert.equal(offline.active, hasOldController);
    assert.equal(offline.waiting, false);
    assert.match(offline.message, hasOldController ? /以前の教材.*引き続き/ : /もう一度/);
    assert.equal(f.reloads, 0);
  }
});

test('a local file explains unavailable offline saving without attempting registration', () => {
  const f = fixture({ protocol: 'file:' }); f.api.mount();
  assert.equal(f.api.getReadiness().offline.status, 'unsupported');
  assert.equal(f.serviceWorker.registerCalls, 0);
});

test('voice detection never signs off the three-device human audio checks', () => {
  const f = fixture({ voices: [english] });
  const sheet = f.api.exportChecksheet();
  assert.match(sheet, /iPad \/ Safari/);
  assert.match(sheet, /Android \/ Chrome/);
  assert.match(sheet, /Windows \/ Edge/);
  assert.equal((sheet.match(/- \[ \]/g) || []).length, 15);
  assert.doesNotMatch(sheet, /- \[x\]/);
  assert.match(sheet, /Microsoft Zira Desktop/);
  assert.match(sheet, /認証ではありません/);
});

function appFixture() {
  const nodes = new Map(), storage = new Map(), listeners = {};
  const node = id => { if (!nodes.has(id)) nodes.set(id, new NodeStub()); return nodes.get(id); };
  const context = vm.createContext({
    console, Date, Math, Set, Map, JSON, Object, Array, Number, String, URL, URLSearchParams,
    Audio: class { play() { return Promise.resolve(); } pause() {} }, SpeechSynthesisUtterance: class {},
    localStorage: { getItem: key => storage.get(key) || null, setItem: (key, value) => storage.set(key, value) },
    document: { getElementById: node, querySelector: node, querySelectorAll: () => [], addEventListener: (event, callback) => { listeners[event] = callback; } },
    window: { location: { protocol: 'file:', search: '', hash: '' }, speechSynthesis: { cancel() {}, getVoices: () => [], speak() {} }, setTimeout() {}, clearTimeout() {}, confirm: () => true }
  });
  vm.runInContext(appSource, context);
  return { run: code => vm.runInContext(code, context), node, storage };
}

test('all 18 deep links open the existing junior lesson without altering saved progress', () => {
  const f = appFixture();
  const before = [...f.storage];
  for (const id of f.run('juniorLessons.map(lesson=>lesson.id)')) {
    assert.equal(f.run(`initializeEntryRoute('?view=junior&unit=${id}')`), true);
    assert.equal(f.run('ui.juniorPractice.phase'), 'learn');
    assert.equal(f.run('ui.juniorPractice.unit'), id);
  }
  assert.deepEqual([...f.storage], before);
  assert.equal(f.run('initializeEntryRoute("?view=junior&unit=not-a-lesson")'), false);
  assert.equal(f.run('initializeEntryRoute("?view=teacher&unit=be")'), false);
  f.run('ui.pack={id:"teacher-pack"}');
  assert.equal(f.run('initializeEntryRoute("?view=junior&unit=be")'), false, 'A teacher pack must retain its restrictions');
});

test('visible home destinations and constellation cards keep legacy records untouched', () => {
  const f = appFixture();
  const before = [...f.storage];
  for (const page of ['skills.html', 'family.html', 'teach.html', 'guide.html']) assert.ok(f.node('view-home').innerHTML.includes(`href="${page}"`));
  assert.ok(f.node('view-home').innerHTML.includes('data-sky-category="months"'));
  assert.equal(f.run('selectSkyCategory("months")'), true);
  assert.equal(f.run('ui.skyCategory'), 'months');
  assert.equal(f.run('selectSkyCategory("not-a-category")'), false);
  assert.deepEqual([...f.storage], before);
  f.run('ui.activeView="junior"');
  assert.equal(f.run('selectSkyCategory("numbers")'), false);
});
