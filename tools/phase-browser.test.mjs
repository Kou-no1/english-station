// A30–A37 integration only. The legacy browser suite remains tools/browser.test.mjs.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repository = fileURLToPath(new URL('../', import.meta.url));
const chromePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const phases = new Set((process.env.PHASE_BROWSER_SCOPE || 'activities,family,teach,guide,skills,preflight,trial,offline').split(',').map(value => value.trim()));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'english-a37-profile-'));
const artifacts = fs.mkdtempSync(path.join(os.tmpdir(), 'english-a37-'));
const downloads = path.join(artifacts, 'downloads'); fs.mkdirSync(downloads);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const widths = [320, 390, 768, 1280];
const legacyKeys = ['interstellar_english_progress_v1', 'interstellar_english_workspace_v1'];
const seededLegacy = [JSON.stringify({ fixture: 'A37 legacy progress, unchanged', version: 3 }), JSON.stringify({ fixture: 'A37 legacy workspace, unchanged', version: 1 })];
const evidence = { phases: [...phases], layouts: [], works: [], flows: [], errors: [], failures: [], artifacts };
let stage = 'launch', socket, call, server, chrome;
let historical = phases.has('upgrade');
const historicalFiles = new Map();
const upgradeBase = process.env.PHASE_BROWSER_UPGRADE_BASE || '791266604cb7abafe8f0b56b7500aac712f53794';

try {
  // Optional local upgrade smoke needs this historic git object; default CI has no history dependency.
  if (historical) {
    for (const relative of ['index.html', 'activities.html', 'activities-data.js', 'station.css', 'sw.js', 'assets/guide.webp', 'manifest.webmanifest', 'station.svg']) {
      historicalFiles.set(relative, execFileSync('git', ['show', upgradeBase + ':' + relative], { cwd: repository, maxBuffer: 12 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }));
    }
  }
  server = http.createServer((request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (!pathname.startsWith('/english-station/')) { response.writeHead(404); response.end(); return; }
    const relative = decodeURIComponent(pathname.slice('/english-station/'.length)) || 'index.html';
    const filename = path.resolve(repository, relative);
    if (!filename.startsWith(repository) || !fs.existsSync(filename) || !fs.statSync(filename).isFile()) { response.writeHead(404); response.end(); return; }
    const data = historical ? historicalFiles.get(relative) : fs.readFileSync(filename);
    if (!data) { response.writeHead(404); response.end(); return; }
    const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.md': 'text/markdown;charset=utf-8' };
    response.writeHead(200, { 'Content-Type': types[path.extname(filename)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(data);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/english-station/`;
  let stderr = '', launchError = null;
  chrome = spawn(chromePath, ['--headless=new', '--no-first-run', '--disable-extensions', '--disable-background-networking', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });
  chrome.on('error', error => { launchError = error; }); chrome.stderr.on('data', data => { stderr = (stderr + String(data)).slice(-4000); });
  let port;
  for (let index = 0; index < 300; index++) {
    if (launchError || chrome.exitCode !== null) break;
    try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); if (port) break; } catch {}
    await sleep(100);
  }
  if (!port) throw new Error(`Chrome did not start. Set CHROME_PATH. ${launchError || stderr}`);
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  let nextId = 0; const pending = new Map();
  call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 30000);
    pending.set(id, { resolve, reject, timer }); socket.send(JSON.stringify({ id, method, params }));
  });
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') evidence.errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (message.method === 'Page.javascriptDialogOpening') call('Page.handleJavaScriptDialog', { accept: true }).catch(() => {});
    const request = pending.get(message.id);
    if (request) { clearTimeout(request.timer); pending.delete(message.id); message.error ? request.reject(new Error(message.error.message)) : request.resolve(message.result); }
  });
  const evaluate = async expression => {
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error((result.exceptionDetails.exception?.description || result.exceptionDetails.text) + '\n' + expression.slice(0, 180));
    return result.result?.value;
  };
  const waitFor = async (predicate, label, timeout = 20000) => {
    const deadline = Date.now() + timeout; let lastError;
    while (Date.now() < deadline) {
      try { if (await predicate()) return; } catch (error) { lastError = error; }
      await sleep(80);
    }
    throw new Error(`Timed out: ${label}; ${lastError?.message || ''}`);
  };
  const until = (expression, timeout) => waitFor(() => evaluate(expression), expression, timeout);
  const navigate = async relative => {
    await call('Page.navigate', { url: new URL(relative, base).href });
    await until('document.readyState==="complete" && !!window.StationTools && !!document.querySelector(".station-tools")');
  };
  const viewport = width => call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 620 });
  const tap = async selector => {
    const point = await evaluate(`(()=>{const node=document.querySelector(${JSON.stringify(selector)});if(!node)throw new Error('Missing control: '+${JSON.stringify(selector)});if(node.disabled)throw new Error('Disabled control: '+${JSON.stringify(selector)});node.scrollIntoView({behavior:'instant',block:'center',inline:'nearest'});const r=node.getBoundingClientRect();if(!r.width||!r.height)throw new Error('Hidden control: '+${JSON.stringify(selector)});return {x:r.x+r.width/2,y:r.y+r.height/2};})()`);
    await call('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button: 'left', clickCount: 1 });
    await call('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button: 'left', clickCount: 1 });
  };
  const type = async (selector, text) => {
    await tap(selector);
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).select()`);
    await call('Input.insertText', { text });
  };
  const openDetails = async selector => { if (!(await evaluate(`document.querySelector(${JSON.stringify(selector)}).open`))) await tap(selector + ' > summary'); };
  const capture = async name => {
    const screenshot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    fs.writeFileSync(path.join(artifacts, name + '.png'), Buffer.from(screenshot.data, 'base64'));
  };
  const checkLayout = async (label, selectedWidths = widths) => {
    for (const width of selectedWidths) {
      await viewport(width);
      const layout = await evaluate(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('button,a,input,select,textarea')].filter(n=>n.getClientRects().length&&(n.getBoundingClientRect().right>innerWidth+1||n.getBoundingClientRect().left < -1)).slice(0,8).map(n=>({tag:n.tagName,text:n.textContent.trim().slice(0,45),right:n.getBoundingClientRect().right,left:n.getBoundingClientRect().left}))})`);
      evidence.layouts.push({ label, ...layout });
      if (layout.scrollWidth > width || layout.overflow.length) evidence.failures.push({ stage, layout: { label, ...layout } });
      if (width === 390) await capture(label + '-390');
    }
  };
  const legacySnapshot = () => evaluate(`JSON.stringify(${JSON.stringify(legacyKeys)}.map(key=>localStorage.getItem(key)))`);
  const assertLegacy = async () => assert.equal(await legacySnapshot(), JSON.stringify(seededLegacy), 'Existing progress/workspace keys must remain byte-for-byte unchanged by the new separate pages');
  const workSnapshot = () => evaluate('({kind:pizzaStudio.kind,sauce:pizzaStudio.sauce,slots:pizzaStudio.slots.slice(),done:pizzaStudio.done})');
  const workCount = () => evaluate('StationCreations.readLocal().works.length');
  await call('Runtime.enable'); await call('Page.enable'); await call('Network.enable');
  await call('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads });
  await call('Page.setInterceptFileChooserDialog', { enabled: true });

  if (phases.has('upgrade')) {
    stage = 'v47 to current worker update';
    const oldCache = historicalFiles.get('sw.js').toString().match(/const CACHE = '([^']+)'/)[1];
    const targetCache = fs.readFileSync(path.join(repository, 'sw.js'), 'utf8').match(/const CACHE = '([^']+)'/)[1];
    await call('Page.navigate', { url: base });
    await until(`document.readyState==='complete'&&typeof ui!=='undefined'&&navigator.serviceWorker.controller!==null&&ui.offlineStatus.includes('保存しました')&&(async()=> (await caches.keys()).includes(${JSON.stringify(oldCache)}))()`, 40000);
    await tap('[data-view=vocab]'); await tap('[data-vocab-reveal]'); await tap('[data-vocab-known]'); await tap('[data-view=home]');
    assert.ok(await evaluate('Object.keys(state.vocab.records).length>0'), 'Old progress is earned through the old UI before upgrading');
    const oldStored = await legacySnapshot();
    const oldRecords = await evaluate('({state,workspace})');
    historical = false;
    await call('Page.reload');
    await until('document.readyState==="complete"&&!!window.StationTools&&StationTools.getReadiness().offline.waiting', 45000);
    assert.equal(await legacySnapshot(), oldStored);
    const waitingOrigin = await evaluate('performance.timeOrigin');
    await tap('[data-st-update]');
    await until(`document.readyState==='complete'&&performance.timeOrigin>${waitingOrigin}&&!!window.StationTools&&navigator.serviceWorker.controller!==null`, 40000);
    await until(`(async()=>{const keys=await caches.keys();return keys.includes(${JSON.stringify(targetCache)})&&!keys.includes(${JSON.stringify(oldCache)});})()`);
    assert.equal(await legacySnapshot(), oldStored, 'The explicit update retains the exact old learning/profile storage');
    assert.deepEqual(await evaluate('({state,workspace})'), oldRecords);
    evidence.upgrade = { baseCommit: upgradeBase, oldCache, targetCache, legacyStoredBytesPreserved: true, legacyRecordsPreserved: true, userTriggeredUpdate: true };
    evidence.flows.push('same-origin v47 update through the shared update button preserves earned old progress');
  }

  if (['activities', 'family', 'teach', 'guide', 'skills'].some(phase => phases.has(phase))) {
    // Fixture setup only: legacy data is never produced or edited by the tested separate-page feature flows.
    await navigate('activities.html');
    await evaluate(`${JSON.stringify(legacyKeys)}.forEach((key,index)=>localStorage.setItem(key,${JSON.stringify(seededLegacy)}[index]))`);
  }

  if (phases.has('activities')) {
    stage = 'activities landing and demonstration';
    await checkLayout('activities-landing');
    assert.equal(await evaluate('document.querySelectorAll("[data-studio-action=open]").length'), 8);
    await openDetails('#studio-howto');
    for (let index = 0; index < 3; index++) {
      await tap(`[data-demo-step="${index}"]`);
      assert.equal(await evaluate(`document.querySelector('[data-demo-step="${index}"]').getAttribute('aria-pressed')`), 'true');
      assert.ok(await evaluate('document.querySelector(".howto-phrase").textContent.length > 10'));
      await checkLayout('demo-' + index);
    }
    await tap('[data-demo-start]'); assert.equal(await evaluate('pizzaStudio.kind'), 'pizza');
    await tap('[data-studio-action=exit]');
    evidence.flows.push('three-step demonstration opens the real pizza editor');

    for (const kind of ['pizza', 'parfait', 'bento', 'dress', 'room', 'robot', 'monster', 'pet']) {
      stage = 'studio ' + kind;
      const countBefore = await workCount();
      await viewport(390); await tap(`[data-studio-action=open][data-studio-value="${kind}"]`);
      if (await evaluate('document.querySelector("[data-studio-action=voice]").getAttribute("aria-pressed")==="true"')) await tap('[data-studio-action=voice]');
      if (await evaluate('!!document.querySelector(".character-group")')) {
        for (let group = 1; group <= 5; group++) await tap(`.character-group:nth-child(${group}) [data-studio-action=character]`);
      } else {
        await tap('[data-studio-action=select]');
        await tap('[data-studio-action=place][data-invalid=false]');
      }
      assert.equal(await workCount(), countBefore, 'Editing must never auto-save');
      await tap('[data-studio-action=finish]');
      const work = await workSnapshot(); assert.equal(work.done, true);
      await openDetails('.work-tools');
      await type('#work-title', 'Browser ' + kind);
      await checkLayout(kind + '-save-controls');
      await tap('[data-work-action=save]');
      assert.equal(await workCount(), countBefore + 1);
      const entryId = await evaluate('StationCreations.readLocal().works[0].id');
      await tap('[data-work-action=save]'); assert.equal(await workCount(), countBefore + 1, 'Repeat save must not duplicate an unchanged work');
      await tap('[data-work-action=download-current]');
      const filename = path.join(downloads, 'english-station-' + kind + '-work.json');
      await waitFor(() => fs.existsSync(filename), 'download for ' + kind);
      const payload = JSON.parse(fs.readFileSync(filename, 'utf8'));
      assert.equal(payload.format, 'english-station-studio-work'); assert.equal(payload.version, 1); assert.deepEqual(payload.work, work);

      // The print dialog is the only replaced UI: capture the real generated sheet and CSS layout.
      await evaluate('window.__phasePrintCalls=0;window.print=()=>{window.__phasePrintCalls++}');
      await tap('[data-work-action=print]');
      assert.equal(await evaluate('window.__phasePrintCalls'), 1);
      await call('Emulation.setEmulatedMedia', { media: 'print' });
      const print = await evaluate(`(()=>{const sheet=document.querySelector('#work-print-sheet'),board=sheet.querySelector('.studio-board-panel'),art=board.querySelector('[data-finished],.character-figure');return {boardWidth:board.getBoundingClientRect().width,boardHeight:board.getBoundingClientRect().height,artWidth:art?.getBoundingClientRect().width||0,artHeight:art?.getBoundingClientRect().height||0,english:[...sheet.querySelectorAll('.work-english [lang=en]')].map(p=>p.textContent),expected:pizzaStudioSpeech(pizzaStudio),buttons:sheet.querySelectorAll('button').length};})()`);
      assert.deepEqual(print.english, print.expected); assert.equal(print.buttons, 0);
      if (print.artHeight < 100 || print.artWidth < 100) evidence.failures.push({ stage, print });
      if (['pizza', 'robot'].includes(kind)) await capture(kind + '-print');
      await call('Emulation.setEmulatedMedia', { media: '' });
      await evaluate('window.dispatchEvent(new Event("afterprint"))');

      // Save/export/print affordances never appear while A or B is playing the secret exchange.
      await tap('[data-studio-action=exchange-start]');
      for (const next of ['exchange-hide', 'exchange-ready-listener']) {
        assert.equal(await evaluate('document.querySelectorAll("#detail [data-work-action],#detail .work-tools,#work-print-sheet").length'), 0);
        await tap('[data-studio-action=' + next + ']');
      }
      assert.equal(await evaluate('document.querySelectorAll("#detail [data-work-action],#detail .work-tools,[data-exchange-role=target],#work-print-sheet").length'), 0);
      assert.equal(await workCount(), countBefore + 1);
      await tap('[data-studio-action=exit]');
      await openDetails('#work-shelf');
      let shelfReady = true;
      try { await until(`!!document.querySelector('[data-work-action=open][data-work-id="${entryId}"]')`, 2000); }
      catch { shelfReady = false; }
      if (!shelfReady) {
        evidence.failures.push({ stage, staleShelf: 'A newly saved work is absent when returning to an already open shelf; explicit refresh recovers it.' });
        await tap('[data-work-action=refresh]');
      }
      await tap(`[data-work-action=open][data-work-id="${entryId}"]`);
      assert.deepEqual(await workSnapshot(), work, 'The saved work must reopen intact');
      await tap('[data-studio-action=exit]'); await openDetails('#work-shelf');
      await tap('[data-work-action=import]');
      const dom = await call('DOM.getDocument'); const fileInput = await call('DOM.querySelector', { nodeId: dom.root.nodeId, selector: '#work-import' });
      await call('DOM.setFileInputFiles', { nodeId: fileInput.nodeId, files: [filename] });
      await until('!document.querySelector("#work-import-preview").hidden');
      await tap('[data-work-action=open-import]');
      assert.deepEqual(await workSnapshot(), work, 'Downloaded work must survive the file import UI');
      assert.equal(await workCount(), countBefore + 1, 'Opening a file does not implicitly save it');
      await assertLegacy();
      evidence.works.push({ kind, roundTrip: true, shelf: true, manualSave: true, hiddenInExchange: true, print });
      await tap('[data-studio-action=exit]');
    }
    stage = 'shelf capacity';
    await navigate('activities.html?works=1');
    assert.equal(await evaluate('document.querySelector("#work-shelf").open'), true);
    await until('document.querySelectorAll("#saved-works .work-card").length===8');
    await checkLayout('saved-works');
    for (let number = 9; number <= 13; number++) {
      await tap('#saved-works [data-work-action=open]'); await openDetails('.work-tools');
      await type('#work-title', 'Shelf capacity ' + number); await tap('[data-work-action=save]');
      assert.equal(await workCount(), Math.min(number, 12));
      if (number === 13) assert.match(await evaluate('document.querySelector("#work-status").textContent'), /12/);
      await tap('[data-studio-action=exit]'); await openDetails('#work-shelf'); await tap('[data-work-action=refresh]');
    }
    await assertLegacy(); evidence.flows.push('eight studio work UI round trips and a 12-work shelf cap');
  }

  if (phases.has('family')) {
    stage = 'family daily route and explicit reflection';
    await navigate('family.html');
    for (const grade of [3, 4, 5, 6]) {
      await tap(`[data-family-grade="${grade}"]`);
      assert.equal(await evaluate('document.querySelectorAll("#daily-plan .plan-card").length'), 3);
      assert.equal(await evaluate('[...document.querySelectorAll(".plan-minutes")].reduce((sum,node)=>sum+Number(node.textContent.match(/[0-9]+/)[0]),0)'), 5);
      await checkLayout('family-grade-' + grade);
    }
    const noteBefore = await evaluate('localStorage.getItem(StationFamily.KEY)');
    await tap('[data-reflect=heard]'); await tap('[data-reflect=asked]');
    assert.equal(await evaluate('localStorage.getItem(StationFamily.KEY)'), noteBefore, 'Choosing reflections must not auto-save');
    await tap('#save-family-note'); assert.match(await evaluate('document.querySelector("#family-status").textContent'), /残しました/);
    const saved = await evaluate('StationFamily.read(localStorage).records');
    assert.equal(saved.length, 1); assert.equal(saved[0].grade, 6); assert.deepEqual(saved[0].checks, ['heard', 'asked']);
    await call('Page.reload'); await until('document.readyState==="complete" && !!window.StationFamily && document.querySelectorAll("#daily-plan .plan-card").length===3');
    await openDetails('details.panel');
    await tap('#show-family-notes');
    assert.match(await evaluate('document.querySelector("#family-notes").textContent'), /小6.*耳をすませた.*聞き返した/);
    await tap('#export-family-notes');
    const filename = path.join(downloads, 'english-station-family-notes.json');
    await waitFor(() => fs.existsSync(filename), 'family reflection export');
    assert.deepEqual(JSON.parse(fs.readFileSync(filename, 'utf8')).records, saved);
    const targets = await evaluate(`[...document.querySelectorAll('#daily-plan a')].filter(a=>a.getAttribute('href').startsWith('activities.html')).map(a=>a.href)`);
    for (const href of targets) {
      await call('Page.navigate', { url: href }); await until('document.readyState==="complete" && typeof current!=="undefined" && !document.querySelector("#detail").hidden');
      assert.ok(await evaluate('!!pizzaStudio || !!current'));
    }
    await assertLegacy(); evidence.flows.push('family four-grade five-minute plans, explicit reflection save, reload, export and real activity links');
  }

  if (phases.has('teach')) {
    stage = 'teacher lesson builder';
    await navigate('teach.html');
    assert.equal(await evaluate('document.querySelectorAll("[data-lesson]").length'), 16);
    for (const minutes of [5, 15, 45]) {
      await tap(`[data-minutes="${minutes}"]`);
      assert.equal(await evaluate('Number(document.querySelector("[data-total-minutes]").dataset.totalMinutes)'), minutes);
    }
    await tap('[data-mode=projection]');
    assert.equal(await evaluate('document.querySelector("[data-mode=projection]").getAttribute("aria-pressed")'), 'true');
    await tap('[data-goal=directions]'); await tap('[data-theme=food]');
    assert.equal(await evaluate('document.querySelectorAll("[data-lesson]").length'), 0);
    await tap('[data-clear-filters]'); assert.equal(await evaluate('document.querySelectorAll("[data-lesson]").length'), 16);
    await tap('[data-lesson=studio-pizza]');
    await checkLayout('teacher-plan');
    const shared = await evaluate('document.querySelector("#plan-link").value');
    const direct = await evaluate('document.querySelector("#direct-link").value');
    assert.equal(new URL(direct).searchParams.get('studio'), 'pizza');
    await evaluate('window.__phasePrintCalls=0;window.print=()=>window.__phasePrintCalls++');
    await tap('[data-print-page]'); assert.equal(await evaluate('window.__phasePrintCalls'), 1);
    await call('Page.navigate', { url: shared }); await until('document.readyState==="complete"&&document.querySelector("[data-total-minutes]")');
    assert.equal(await evaluate('document.querySelector("[data-total-minutes]").dataset.totalMinutes'), '45');
    assert.equal(await evaluate('document.querySelector("[data-mode=projection]").getAttribute("aria-pressed")'), 'true');
    await tap('a[href="activities.html?studio=pizza"]');
    await until('document.readyState==="complete"&&typeof pizzaStudio!=="undefined"&&pizzaStudio?.kind==="pizza"');
    await assertLegacy(); evidence.flows.push('teacher 5/15/45-minute plans, projection, zero-result recovery, share URL and real studio entry');
  }

  if (phases.has('guide')) {
    stage = 'adult guide'; await navigate('guide.html'); await checkLayout('adult-guide');
    assert.ok(await evaluate(`[...document.querySelectorAll('a[href]')].filter(a=>a.getAttribute('href').startsWith('resources/')).length`) > 0);
    await assertLegacy(); evidence.flows.push('guide navigation and four widths');
  }

  if (phases.has('skills')) {
    // Detailed skill exercise behaviour belongs to tools/skills.test.mjs and the focused skill smoke.
    stage = 'skills integration'; await navigate('skills.html');
    await openDetails('#foundations details');
    assert.equal(await evaluate('document.querySelectorAll(".foundation-link").length'), 18);
    assert.ok(await evaluate('!!document.querySelector(".foundation-link")'));
    const grammarLink = await evaluate('document.querySelector(".foundation-link").getAttribute("href")');
    assert.equal(new URL(grammarLink, base).searchParams.get('view'), 'junior');
    // The legacy main application legitimately normalizes its own fixture records; check separation before entering it.
    await assertLegacy();
    await tap('.foundation-link');
    await until('document.readyState==="complete"&&typeof ui!=="undefined"&&ui.activeView==="junior"');
    assert.equal(await evaluate('ui.juniorPractice.phase'), 'learn');
    evidence.flows.push('skills foundation link opens the actual junior lesson');
  }

  if (phases.has('preflight')) {
    stage = 'A38 classroom preflight';
    // The preceding skills scenario enters index.html, which legitimately normalizes its own fixture.
    // Take the real storage baseline before navigation; do not re-seed or clear it.
    const allStorage = () => evaluate('JSON.stringify(Object.keys(localStorage).sort().map(key=>[key,localStorage.getItem(key)]))');
    const beforePreflight = await allStorage();
    await navigate('preflight.html');
    await checkLayout('preflight');
    assert.equal(await evaluate('document.querySelectorAll("#pf-checks .pf-task").length'),8);
    assert.equal(await evaluate('document.querySelectorAll("#pf-checks [data-value=pending][aria-pressed=true]").length'),8);
    await tap('[data-observation=voice][data-value=pass]');
    await tap('[data-observation=offline][data-value=issue]');
    assert.ok(await evaluate('document.getElementById("pf-summary").textContent.includes("確認できた 1 / 8")&&document.getElementById("pf-summary").textContent.includes("要対応 1")'));
    await tap('[data-practice="2"]');
    assert.equal(await evaluate('document.getElementById("pf-practice-count").textContent'),'3 / 3');
    await tap('#pf-check-cache');
    await until('!document.getElementById("pf-check-cache").disabled');
    assert.equal(await evaluate('document.querySelectorAll("#pf-checks [data-value=pass][aria-pressed=true]").length'),1);
    assert.equal(await allStorage(), beforePreflight, 'Preflight observations and cache inspection must not change any existing localStorage entry');
    await navigate('preflight.html');
    assert.equal(await evaluate('document.querySelectorAll("#pf-checks [data-value=pending][aria-pressed=true]").length'),8);
    assert.equal(await allStorage(), beforePreflight, 'Reload must not persist observations or change any existing localStorage entry');
    evidence.flows.push('A38 read-only cache observation, manual check separation and four widths');
  }

  if (phases.has('trial')) {
    stage='A40 trial'; await navigate('trial.html'); await checkLayout('trial');
    assert.equal(await evaluate('document.querySelectorAll("#trial-items fieldset").length'),6);
    await tap('#trial-items fieldset:first-child button:nth-child(2)');
    assert.ok(await evaluate('document.getElementById("trial-summary").textContent.includes("観察できた 1件")'));
  }
  if (phases.has('offline')) {
    stage = 'offline application and resource entries';
    const expectedAssets = JSON.parse(fs.readFileSync(path.join(repository, 'offline-assets.json'), 'utf8'));
    const expectedCache = fs.readFileSync(path.join(repository, 'sw.js'), 'utf8').match(/const CACHE = '([^']+)'/)[1];
    await navigate('family.html');
    await until(`navigator.serviceWorker.controller!==null && StationTools.getReadiness().offline.active && StationTools.getReadiness().offline.status==='ready' && (async()=> (await caches.keys()).includes(${JSON.stringify(expectedCache)}))()`, 40000);
    await call('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    const assets = await evaluate(`Promise.all(${JSON.stringify(expectedAssets)}.map(async relative=>{const response=await fetch(relative);const bytes=await response.arrayBuffer();return {path:relative,ok:response.ok,bytes:bytes.byteLength};}))`);
    assert.ok(assets.every(asset => asset.ok && asset.bytes > 0), 'Every precached asset must be available without network');
    evidence.offlineAssets = assets.length;
    evidence.offlineCache = expectedCache;
    for (const relative of ['activities.html', 'family.html', 'skills.html', 'teach.html', 'guide.html', 'preflight.html', 'trial.html', 'index.html']) {
      const expectedTitle = fs.readFileSync(path.join(repository, relative), 'utf8').match(/<title>([^<]+)<\/title>/)[1];
      await navigate(relative);
      const origin = await evaluate('performance.timeOrigin');
      await call('Page.reload');
      await until(`document.readyState==='complete'&&performance.timeOrigin>${origin}&&!!document.querySelector('.station-tools')`);
      // The teacher page intentionally sets its title to the chosen lesson after loading.
      if (relative !== 'teach.html') assert.equal(await evaluate('document.title'), expectedTitle, relative + ' must not fall back to another HTML entry');
      else assert.ok(await evaluate('!!document.querySelector("#plan-title") && document.body.dataset.page==="teach"'));
      await viewport(390); await capture('offline-' + relative.replace('.html', ''));
    }
    for (const relative of expectedAssets.filter(asset => asset.startsWith('resources/') && asset.endsWith('.html'))) {
      const expectedTitle = fs.readFileSync(path.join(repository, relative), 'utf8').match(/<title>([^<]+)<\/title>/)[1];
      await call('Page.navigate', { url: base + relative });
      await until('document.readyState==="complete"');
      assert.equal(await evaluate('document.title'), expectedTitle, relative + ' keeps its own offline page');
    }
    // Markdown and PDF are fetched as files; they must not be replaced with the home document.
    await navigate('guide.html');
    for (const relative of expectedAssets.filter(asset => asset.startsWith('resources/') && asset.endsWith('.md'))) {
      const text = fs.readFileSync(path.join(repository, relative), 'utf8');
      const received = await evaluate(`fetch(${JSON.stringify(relative)}).then(response=>response.text())`);
      assert.equal(received, text);
    }
    await call('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    evidence.flows.push('eight distinct offline application reloads and individually cached printable HTML and Markdown resources');
  }

  assert.deepEqual(evidence.errors, [], 'No uncaught JavaScript errors');
  evidence.passed = evidence.failures.length === 0;
  fs.writeFileSync(path.join(artifacts, 'evidence.json'), JSON.stringify(evidence, null, 2));
  console.log(JSON.stringify(evidence, null, 2));
  if (!evidence.passed) process.exitCode = 1;
} catch (error) {
  evidence.passed = false; evidence.fatal = { stage, message: error.stack || String(error) };
  try {
    if (call) { const capture = await call('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(artifacts, 'failure.png'), Buffer.from(capture.data, 'base64')); }
  } catch {}
  fs.writeFileSync(path.join(artifacts, 'evidence.json'), JSON.stringify(evidence, null, 2));
  console.error(JSON.stringify(evidence, null, 2)); process.exitCode = 1;
} finally {
  try { if (call) await call('Browser.close'); } catch {}
  socket?.close(); chrome?.kill();
  if (server) await new Promise(resolve => server.close(resolve));
}
