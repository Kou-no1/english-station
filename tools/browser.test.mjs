import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';

const chromePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = fileURLToPath(new URL('../index.html', import.meta.url));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'english-browser-'));
const screenshots = fs.mkdtempSync(path.join(os.tmpdir(), 'english-screens-'));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const chrome = spawn(chromePath, ['--headless=new', '--no-first-run', '--disable-extensions', '--disable-background-networking', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { windowsHide: true, stdio: ['ignore','ignore','pipe'] });
let chromeLaunchError=null,chromeStderr="";
chrome.on('error',error=>{chromeLaunchError=error;});
chrome.stderr.on('data',chunk=>{chromeStderr=(chromeStderr+String(chunk)).slice(-4000);});
let socket;
let server;
let closeBrowser;
try {
  let port;
  for (let index = 0; index < 300; index++) {
    if(chromeLaunchError||chrome.exitCode!==null)break;
    try { const candidate=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0].trim();if(/^\d+$/.test(candidate)){port=candidate;break;} } catch {}
    await sleep(100);
  }
  if (!port) throw new Error('Chrome did not start. Set CHROME_PATH to the browser executable. Path: '+chromePath+'; exit: '+chrome.exitCode+'; launch: '+(chromeLaunchError?.message||'none')+'; stderr: '+chromeStderr);
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  let nextId = 0;
  const pending = new Map();
  const errors = [];
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    const request = pending.get(message.id);
    if (request) { clearTimeout(request.timer); pending.delete(message.id); message.error ? request.reject(new Error(message.error.message)) : request.resolve(message.result); }
  });
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timeout: ${method}`)); }, method === 'Runtime.evaluate' ? 30000 : 10000);
    pending.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
  closeBrowser = () => call('Browser.close');
  const evaluate = async expression => {
    let result;
    try { result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); }
    catch (error) { throw new Error(`${error.message}: ${expression.slice(0, 180)}`); }
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result?.value;
  };
  const until = async expression => { for (let index = 0; index < 100; index++) { if (await evaluate(expression)) return; await sleep(50); } const state = await evaluate('({url:location.href,ready:document.readyState,notice:document.getElementById("save-notice")?.textContent,pending:typeof ui!=="undefined"?ui.pendingPack:null})'); throw new Error(`Did not complete: ${expression}\n${JSON.stringify(state)}\n${errors.join("\n")}`); };
  await call('Runtime.enable');
  await call('Page.enable');
  await call('Page.navigate', { url: pathToFileURL(htmlPath).href });
  for (let index = 0; index < 60; index++) { if (await evaluate('document.readyState === "complete" && typeof ui !== "undefined"')) break; await sleep(100); }
  const layouts = [];
  for (const [width, height] of [[1280, 900], [768, 1024], [390, 844]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 620 });
    for (const view of ['home', 'vocab', 'phonics', 'smalltalk', 'gacha', 'review', 'mission', 'pair', 'teacher']) {
      await evaluate(`setView(${JSON.stringify(view)})`);
      await sleep(220);
      const layout = await evaluate('({view:ui.activeView,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,contentY:document.querySelector(".view.active").getBoundingClientRect().top,overflowing:[...document.querySelectorAll(".view.active button")].filter(b=>b.getBoundingClientRect().right>innerWidth+1||b.getBoundingClientRect().left<0).map(b=>b.textContent.trim())})');
      if (layout.scrollWidth > width) {
        const elements = await evaluate('[...document.querySelectorAll(".app-shell *")].filter(element=>element.getClientRects().length&&(element.getBoundingClientRect().right>innerWidth+1||element.getBoundingClientRect().left<0)).slice(0,20).map(element=>({tag:element.tagName,class:element.className.baseVal??element.className,text:element.textContent.trim().slice(0,100),right:element.getBoundingClientRect().right}))');
        throw new Error(`${view} overflows at ${width}px: ${JSON.stringify({layout,elements})}`);
      }
      assert.deepEqual(layout.overflowing, [], `${view} buttons overflow at ${width}px`);
      if (width === 390) assert.ok(layout.contentY < 370, `${view} content starts too far down: ${layout.contentY}`);
      layouts.push(layout);
      if (['home', 'vocab', 'phonics', 'smalltalk', 'gacha', 'pair', 'teacher'].includes(view)) {
        const capture = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
        fs.writeFileSync(path.join(screenshots, `${view}-${width}.png`), Buffer.from(capture.data, 'base64'));
      }
    }
  }

  // Exercise the new self-study entry at each supported viewport, then clear it for legacy flow tests.
  for (const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]) {
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setView("home");document.querySelector("[data-learning-grade=\\"3\\"]").click()');
    assert.equal(await evaluate('state.learningNav.grade===3 && document.querySelector("[data-learning-grade=\\"3\\"]").getAttribute("aria-pressed")==="true"'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    assert.equal(await evaluate('[...document.querySelectorAll(".learning-grade,.learning-unit")].every(b=>b.getBoundingClientRect().height>=48 && b.getBoundingClientRect().width>=48)'),true);
    const capture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'learning-route-'+width+'.png'),Buffer.from(capture.data,'base64'));
    await evaluate('document.querySelector("[data-learning-unit=g3-hello]").click()');
    assert.equal(await evaluate('ui.activeView==="smalltalk" && ui.smallTalkTopic==="greeting" && state.learningNav.lastUnit==="g3-hello"'),true);
    await evaluate('setView("home");document.querySelector("[data-learning-free]").click()');
    assert.equal(await evaluate('state.learningNav.grade===null'),true);
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate('document.getElementById("grade-56").click();setView("home")');


  // Field missions: real DOM interaction, all 4 target widths, and state isolation.
  for (const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]) {
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setView("home");document.querySelector("[data-situation-start=shop]").click()');
    assert.equal(await evaluate('ui.activeView==="situation" && ui.situation.kind==="shop"'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'shop overflow at '+width);
    assert.equal(await evaluate('[...document.querySelectorAll(".view.active button")].every(b=>b.getBoundingClientRect().height>=48 && b.getBoundingClientRect().width>=48)'),true,'shop target size at '+width);
    const snapshot=await evaluate('JSON.stringify(state)');
    await evaluate('document.querySelector("[data-situation-product=apple]").click();document.querySelector("[data-situation-count=\\"1\\"]").click();document.querySelector("[data-situation-check]").click()');
    assert.equal(await evaluate('ui.situation.correct===false && ui.situation.mistakes===1'),true);
    await evaluate('document.querySelector("[data-situation-count=\\"2\\"]").click();document.querySelector("[data-situation-check]").click()');
    assert.equal(await evaluate('ui.situation.correct'),true);
    const shopCapture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'field-shop-'+width+'.png'),Buffer.from(shopCapture.data,'base64'));
    await evaluate('document.querySelector("[data-situation-next]").click();setView("home");document.querySelector("[data-situation-start=route]").click()');
    assert.equal(await evaluate('ui.situation.kind==="route" && ui.situation.position.y===2'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'route overflow at '+width);
    assert.equal(await evaluate('[...document.querySelectorAll(".view.active button")].every(b=>b.getBoundingClientRect().height>=48 && b.getBoundingClientRect().width>=48)'),true,'route target size at '+width);
    await evaluate('document.querySelector("[data-situation-move=right]").click()');
    assert.equal(await evaluate('ui.situation.position.heading===0 && ui.situation.mistakes===1'),true);
    await evaluate('document.querySelector("[data-situation-move=straight]").click();document.querySelector("[data-situation-next]").click();document.querySelector("[data-situation-move=right]").click()');
    assert.equal(await evaluate('ui.situation.position.heading===1 && ui.situation.position.y===1'),true);
    const routeCapture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'field-route-'+width+'.png'),Buffer.from(routeCapture.data,'base64'));
    await evaluate('document.querySelector("[data-situation-next]").click();document.querySelector("[data-situation-move=straight]").click();document.querySelector("[data-situation-next]").click();setView("home")');
    assert.equal(await evaluate('JSON.stringify(state)'),snapshot);
    assert.equal(await evaluate('ui.situation===null'),true);
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});



  // Sentence lab real controls and 4 viewport widths.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
    await evaluate('setView("home");document.querySelector("[data-go=sentences]").click();document.querySelector("[data-sentence-mode=build]").click()');
    assert.equal(await evaluate('ui.activeView==="sentences" && document.querySelectorAll("[data-sentence-tile]").length===3'),true);
    const snapshot=await evaluate('JSON.stringify(state)');
    await evaluate('document.querySelector("[data-sentence-tile]").click();document.querySelector("[data-sentence-undo]").click();activeSentence().tokens.forEach((_,i)=>[...document.querySelectorAll("[data-sentence-tile]")].find(b=>Number(b.dataset.sentenceTile)===i).click());document.querySelector("[data-sentence-check]").click()');
    assert.equal(await evaluate('ui.sentencePractice.correct&&document.querySelectorAll(".sentence-roles span").length===3'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    const capture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'sentence-lab-'+width+'.png'),Buffer.from(capture.data,'base64'));
    await evaluate('document.querySelector("[data-sentence-menu]").click();document.querySelector("[data-sentence-mode=read]").click();[...document.querySelectorAll("[data-sentence-choice]")].find(b=>Number(b.dataset.sentenceChoice)===0).click()');
    assert.equal(await evaluate('ui.sentencePractice.correct'),true);
    assert.equal(await evaluate('JSON.stringify(state)'),snapshot);
    await evaluate('setView("home")');
  }


  // Visual grammar time and position movement at all target widths.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
    await evaluate('setView("home");document.querySelector("[data-go=visual-lab]").click();document.querySelector("[data-visual-mode=time]").click()');
    await evaluate('document.querySelector("[data-visual-zone=now]").click();document.querySelector("[data-visual-check]").click()');
    assert.equal(await evaluate('ui.visualPractice.mistakes===1&&!ui.visualPractice.correct'),true);
    await evaluate('document.querySelector("[data-visual-zone=past]").click();document.querySelector("[data-visual-check]").click()');
    assert.equal(await evaluate('ui.visualPractice.correct && document.querySelector("[data-visual-zone=past] .visual-time-card").textContent===activeVisual().en'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    const timeCapture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'visual-time-'+width+'.png'),Buffer.from(timeCapture.data,'base64'));
    await evaluate('document.querySelector("[data-visual-menu]").click();document.querySelector("[data-visual-mode=place]").click();document.querySelector("[data-visual-zone=under]").click()');
    const before=await evaluate('document.querySelector(".visual-ball").getBoundingClientRect().top');
    await evaluate('document.querySelector("[data-visual-zone=on]").click()');
    await until('document.querySelector(".visual-ball").getBoundingClientRect().top < document.querySelector(".visual-object").getBoundingClientRect().top');
    assert.ok(await evaluate('document.querySelector(".visual-ball").getBoundingClientRect().top')<before);
    await evaluate('document.querySelector("[data-visual-check]").click()');
    assert.equal(await evaluate('ui.visualPractice.correct'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    const placeCapture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'visual-place-'+width+'.png'),Buffer.from(placeCapture.data,'base64'));
    await evaluate('setView("home")');
  }


  // Junior bridge at all four target widths, including a wrong answer, learning card and completed explanation.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
    await evaluate('setView("home");document.querySelector("[data-go=junior]").click()');
    assert.equal(await evaluate('document.querySelectorAll("#view-junior [data-junior-unit]").length===18'),true);
    const before=await evaluate('JSON.stringify(state)');
    await evaluate('document.querySelector("[data-junior-unit=be]").click();document.querySelector("[data-junior-start=be]").click()');
    await evaluate('[...document.querySelectorAll("[data-junior-answer]")].find(b=>b.dataset.juniorAnswer==="is").click();document.querySelector("[data-junior-check]").click()');
    assert.equal(await evaluate('ui.juniorPractice.mistakes===1&&!ui.juniorPractice.correct'),true);
    await evaluate('[...document.querySelectorAll("[data-junior-answer]")].find(b=>b.dataset.juniorAnswer==="am").click();document.querySelector("[data-junior-check]").click()');
    assert.equal(await evaluate('ui.juniorPractice.correct && document.querySelector("#view-junior .sentence-explanation").textContent.includes("I am a student.")'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    const capture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'junior-grammar-'+width+'.png'),Buffer.from(capture.data,'base64'));
    await evaluate('document.querySelector("[data-junior-next]").click();document.querySelector("[data-junior-menu]").click();document.querySelector("[data-junior-unit=article]").click();document.querySelector("[data-junior-start=article]").click()');
    await evaluate('[...document.querySelectorAll("#view-junior [data-junior-answer]")].find(b=>b.dataset.juniorAnswer==="an").click();document.querySelector("#view-junior [data-junior-check]").click()');
    assert.equal(await evaluate('ui.juniorPractice.correct && document.querySelector("#view-junior .sentence-explanation").textContent.includes("I have an apple.")'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('setView("home")');
    assert.equal(await evaluate('ui.juniorPractice===null && ui.activeView==="home"'),true);
    assert.equal(await evaluate('JSON.stringify(state)'),before);
  }

  // Eiken goal navigation and four-choice practice.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
    await evaluate('setView("home");document.querySelector("#view-home [data-go=eiken]").click();document.querySelectorAll("#view-eiken [data-eiken-level]")[2].click()');
    assert.equal(await evaluate('ui.eikenGoal==="3" && document.querySelectorAll("#view-eiken [data-eiken-unit]").length===8'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    const before=await evaluate('JSON.stringify(state)');
    await evaluate('document.querySelector("#view-eiken [data-eiken-start]").click()');
    assert.equal(await evaluate('ui.juniorPractice.unit==="eiken3" && document.querySelectorAll("#view-junior [data-junior-answer]").length===4'),true);
    await evaluate('[...document.querySelectorAll("#view-junior [data-junior-answer]")].find(b=>b.dataset.juniorAnswer==="built").click();document.querySelector("#view-junior [data-junior-check]").click()');
    assert.equal(await evaluate('ui.juniorPractice.correct && document.querySelector("#view-junior .sentence-explanation").textContent.includes("関連単元：受動態")'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('setView("home")');assert.equal(await evaluate('JSON.stringify(state)'),before);
  }
  // Direct phrase practice with no collection prerequisite.
  for (const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]) {
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setView("gacha");document.querySelector("[data-phrase-open]").click()');
    assert.equal(await evaluate('ui.activeView==="phrases" && document.querySelectorAll("[data-phrase-scene]").length===13'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    const snap=await evaluate('JSON.stringify(state)');
    await evaluate('document.querySelector("[data-phrase-scene=shopping]").click()');
    assert.equal(await evaluate('ui.phrasePractice.phase==="study" && activePhrase().id==="expr_have"'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("[data-phrase-quiz]").click()');
    assert.equal(await evaluate('ui.phrasePractice.phase==="quiz" && ui.phrasePractice.choices.length===3'),true);
    assert.equal(await evaluate('[...document.querySelectorAll(".view.active button")].every(b=>b.getBoundingClientRect().height>=48&&b.getBoundingClientRect().width>=48)'),true);
    await evaluate('document.querySelector("[data-phrase-answer="+ui.phrasePractice.choices.find(id=>id!==activePhrase().id)+"]").click()');
    assert.equal(await evaluate('ui.phrasePractice.mistakes===1&&!ui.phrasePractice.correct'),true);
    await evaluate('document.querySelector("[data-phrase-answer="+activePhrase().id+"]").click()');
    assert.equal(await evaluate('ui.phrasePractice.correct'),true);
    const capture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'phrase-practice-'+width+'.png'),Buffer.from(capture.data,'base64'));
    await evaluate('document.querySelector("[data-phrase-next]").click();setView("home")');
    assert.equal(await evaluate('JSON.stringify(state)'),snap);
    assert.equal(await evaluate('ui.phrasePractice===null'),true);
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});


  // Atlas: category choice, text cue, quiz and viewport checks.
  for (const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]) {
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('document.getElementById("grade-56").click();setView("home");document.querySelector("[data-go=word-catalog]").click()');
    assert.equal(await evaluate('ui.activeView==="word-catalog" && document.querySelectorAll("[data-catalog-group]").length===8'),true);
    await evaluate('document.querySelector("[data-catalog-group=nature]").click()');
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'atlas overflow at '+width);
    assert.equal(await evaluate('[...document.querySelectorAll(".view.active button")].every(b=>b.getBoundingClientRect().height>=48&&b.getBoundingClientRect().width>=48)'),true);
    const capture=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'vocabulary-atlas-'+width+'.png'),Buffer.from(capture.data,'base64'));
    await evaluate('document.querySelector("[data-catalog-category=plus_animal_wild]").click()');
    assert.equal(await evaluate('ui.vocabCategory==="plus_animal_wild" && document.querySelector(".view.active .word-art-text").textContent==="オオカミ"'),true);
    await evaluate('document.querySelector("[data-vocab-mode=quiz]").click()');
    assert.equal(await evaluate('ui.vocabQuiz.choices.length===4&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('setView("home")');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});

  const colors = [];
  for (const id of ['color_red', 'color_blue']) {
    await evaluate(`ui.vocabMode="flash";setView("vocab");ui.vocabCategory="numbers_colors";ui.vocabIndex=vocabCategories[0].words.findIndex(w=>w.id===${JSON.stringify(id)});renderVocab()`);
    colors.push(await evaluate('getComputedStyle(document.querySelector(".view.active .big-icon .word-art")).color'));
  }
  assert.notEqual(colors[0], colors[1]);
  const audio = await evaluate('(async()=>{const context=new AudioContext();const results=[];for(const item of phonicsItems){const data=Uint8Array.from(atob(phonicsAudio[item.id]),char=>char.charCodeAt(0));const sample=await context.decodeAudioData(data.buffer);let peak=0;for(const point of sample.getChannelData(0))peak=Math.max(peak,Math.abs(point));if(peak<0.001||sample.duration<0.05)throw new Error("Empty sound "+item.id);results.push({id:item.id,duration:sample.duration})}await context.close();return results})()');
  await evaluate('window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{cancel(){},getVoices(){return [{name:"Test A",lang:"en-US",localService:true},{name:"Test B",lang:"en-US",localService:true}]},speak(utterance){setTimeout(()=>utterance.onend?.(),0)}}});true');
  await evaluate('setView("smalltalk");resetTalk("can_do");renderSmallTalk();document.querySelector("[data-block-group=answer]").focus();document.querySelector("[data-block-group=answer]").click()');
  assert.equal(await evaluate('document.activeElement.dataset.blockGroup'), 'answer', 'Focus was lost after selecting a block');
  await evaluate('resetTalk("shopping");renderSmallTalk()');
  for (let turn = 0; turn < 3; turn++) {
    await evaluate('(()=>{const topic=smallTalkTopics.find(t=>t.id===ui.smallTalkTopic);const round=talkRound(topic);for(const group of Object.keys(round.blocks)){const option=blockOptions(round,group)[0];[...document.querySelectorAll(".view.active [data-block-group]")].find(b=>b.dataset.blockGroup===group&&b.dataset.blockValue===option).click()}document.querySelector(".view.active [data-send-talk]").click()})()');
  }
  assert.equal(await evaluate('ui.talkFinished && state.smalltalk.completedTopics.includes("shopping")'), true);
  await evaluate('setView("home");document.querySelector("a[data-sky-word=animal_dog]").dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}))');
  assert.equal(await evaluate('document.getElementById("word-dialog").open'), true);
  await evaluate('document.querySelector("[data-close-dialog=word-dialog]").click();document.getElementById("teacher-button").click()');
  assert.equal(await evaluate('document.getElementById("teacher-dialog").open'), true);
  await evaluate('(()=>{const slider=document.getElementById("speech-speed");slider.value="0";slider.dispatchEvent(new Event("input",{bubbles:true}));const projection=document.querySelector("[data-setting=projection]");projection.checked=true;projection.dispatchEvent(new Event("change",{bubbles:true}))})()');
  assert.equal(await evaluate('state.settings.rate===0.7 && document.body.classList.contains("projection")'), true);
  await evaluate('(()=>{const projection=document.querySelector("[data-setting=projection]");projection.checked=false;projection.dispatchEvent(new Event("change",{bubbles:true}));const transfer=new DataTransfer();transfer.items.add(new File([exportProgress()],"progress.json",{type:"application/json"}));const input=document.getElementById("progress-file");input.files=transfer.files;input.dispatchEvent(new Event("change",{bubbles:true}))})()');
  await until('document.getElementById("import-dialog").open');
  assert.equal(await evaluate('ui.pendingImport.smalltalk.completedTopics.includes("shopping")'), true);
  await evaluate('document.querySelector("[data-confirm-import]").click()');
  assert.equal(await evaluate('state.smalltalk.completedTopics.includes("shopping") && document.getElementById("teacher-dialog").open'), true);
  await evaluate('(()=>{const transfer=new DataTransfer();transfer.items.add(new File(["{}"],"wrong.json",{type:"application/json"}));const input=document.getElementById("progress-file");input.files=transfer.files;input.dispatchEvent(new Event("change",{bubbles:true}))})()');
  await until('document.getElementById("teacher-status").textContent.includes("学年")');
  assert.equal(await evaluate('state.smalltalk.completedTopics.includes("shopping")'), true);
  const teacherCapture = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(path.join(screenshots, 'teacher-mobile.png'), Buffer.from(teacherCapture.data, 'base64'));
  await evaluate('document.querySelector("[data-close-dialog=teacher-dialog]").click();setView("gacha");document.querySelector("[data-gacha-draw]").click();document.querySelector("[data-gacha-draw]").click()');
  assert.equal(await evaluate('ui.gachaSpinning && document.querySelector("[data-gacha-draw]").disabled'), true);
  await until('!ui.gachaSpinning');
  assert.equal(await evaluate('state.gacha.collected.length'), 1);
  await evaluate('[...document.querySelectorAll(".view.active [data-scene-choice]")].find(button=>button.dataset.sceneChoice===ui.sceneQuiz.answer).click()');
  assert.equal(await evaluate('state.gacha.practiced.length'), 1);
  assert.notEqual(await evaluate('document.querySelector("[data-feedback=scene]").textContent'), '');
  const persisted = await evaluate('JSON.stringify({talk:state.smalltalk.completedTopics,cards:state.gacha.practiced,rate:state.settings.rate})');
  const previousNavigation = await evaluate('performance.timeOrigin');
  await call('Page.reload');
  await until(`performance.timeOrigin>${previousNavigation} && document.readyState==="complete" && typeof ui!=="undefined"`);
  assert.equal(await evaluate('JSON.stringify({talk:state.smalltalk.completedTopics,cards:state.gacha.practiced,rate:state.settings.rate})'), persisted);
  await evaluate('document.getElementById("grade-34").click();setView("vocab");ui.vocabMode="quiz";renderVocab()');
  assert.equal(await evaluate('state.settings.subtitles'), false);
  assert.equal(await evaluate('document.querySelector(".view.active [data-vocab-choice]").textContent.trim().length>0'), true);
  await evaluate('document.getElementById("grade-56").click();startMission()');
  for (let step = 0; step < 4; step++) {
    if (step < 3) await evaluate('[...document.querySelectorAll("[data-mission-choice]")].find(button=>button.dataset.missionChoice===ui.mission.steps[ui.mission.index].id).click()');
    else {
      await evaluate('(()=>{const check=document.querySelector("[data-mission-talk]");check.checked=true;check.dispatchEvent(new Event("change",{bubbles:true}))})()');
      await until('!document.querySelector("[data-mission-send]").disabled');
      await evaluate('document.querySelector("[data-mission-send]").click()');
    }
    await evaluate('document.querySelector("[data-mission-next]").click()');
  }
  await evaluate('setView("vocab");document.querySelector("[data-vocab-mode=flash]").click();const themeSelect=document.querySelector("[data-topic-select=vocab]");themeSelect.value="animals";themeSelect.dispatchEvent(new Event("change",{bubbles:true}));true');
  assert.equal(await evaluate('ui.vocabCategory'), 'animals');
  assert.equal(await evaluate('document.querySelector("[data-vocab-known]")===null'), true);
  await evaluate('document.querySelector("[data-vocab-reveal]").click()');
  assert.equal(await evaluate('document.querySelector("[data-vocab-known]")!==null && document.querySelector("[data-vocab-reveal]")===null'), true);
  assert.equal(await evaluate('document.querySelector("[data-vocab-known]").getBoundingClientRect().bottom<=innerHeight'), true, 'The vocabulary self-check should be visible on mobile without scrolling');
  const revealCapture = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(path.join(screenshots, 'vocab-revealed-mobile.png'), Buffer.from(revealCapture.data, 'base64'));
  await evaluate('document.querySelector("[data-vocab-next]").click()');
  assert.equal(await evaluate('ui.vocabRevealed'), false);
  await evaluate('setView("smalltalk");const talkSelect=document.querySelector("[data-topic-select=talk]");talkSelect.value="shopping";talkSelect.dispatchEvent(new Event("change",{bubbles:true}));true');
  assert.equal(await evaluate('ui.smallTalkTopic'), 'shopping');
  assert.equal(await evaluate('state.missions.completed'), 1);
  await evaluate('startPair();ui.pair.topic="likes";renderPair();document.querySelector(".view.active details").open=true;const field=document.querySelector("[data-personal=like]");field.value="curry";field.dispatchEvent(new Event("change",{bubbles:true}))');
  await until('state.personal.like==="curry"');
  for (let turn = 0; turn < 4; turn++) await evaluate('document.querySelector("[data-pair-next]").click()');
  for (let index = 0; index < 3; index++) {
    await evaluate(`(()=>{const input=[...document.querySelectorAll("[data-pair-check]")].find(input=>input.dataset.pairCheck===${JSON.stringify(String(index))});input.checked=true;input.dispatchEvent(new Event("change",{bubbles:true}))})()`);
  }
  await until('!document.querySelector("[data-pair-complete]").disabled');
  await evaluate('document.querySelector("[data-pair-complete]").click()');
  assert.equal(await evaluate('state.pairSessions.likes'), 1);
  await evaluate('state.phonics.mastered=[...new Set([...state.phonics.mastered,"ph_b"])];if(state.retention["phonics:ph_b"])state.retention["phonics:ph_b"].dueAt=0;startUnifiedReview()');
  assert.ok(await evaluate('ui.unifiedReview.queue.some(item=>item.kind==="phonics")'));
  await evaluate('setView("teacher");ui.teacherTab="packs";renderTeacher();document.getElementById("pack-title").value="テスト授業";document.getElementById("pack-textbook").value="学校の教材";document.getElementById("pack-unit").value="好きなもの";document.querySelector("[data-pack-save]").click();document.querySelector("[data-pack-share]").click()');
  assert.equal(await evaluate('workspace.packs.length'), 1);
  assert.equal(await evaluate('workspace.packs[0].unit'), '好きなもの');
  assert.ok((await evaluate('document.getElementById("share-link").value')).includes('#lesson='));
  await evaluate('document.querySelector("[data-pack-apply]").click()');
  assert.equal(await evaluate('ui.pack.title==="テスト授業"&&availableCategories().length===1&&!document.getElementById("session-bar").hidden'), true);
  await evaluate('document.querySelector("[data-exit-pack]").click();document.getElementById("profile-button").click();document.getElementById("new-profile-label").value="通信士テスト";document.querySelector("[data-profile-add]").click()');
  assert.equal(await evaluate('Object.keys(workspace.profiles).length'), 2);
  assert.equal(await evaluate('state.missions.completed'), 0);
  await evaluate('document.querySelector("[data-close-dialog=profile-dialog]").click();setView("teacher");ui.teacherTab="classroom";renderTeacher();document.querySelector("[data-class-current]").click()');
  assert.equal(await evaluate('workspace.snapshots.length'), 1);
  await evaluate('(()=>{const existing=JSON.parse(exportProgress());existing.student.id="p_imported_test";existing.student.label="読み込み通信士";const transfer=new DataTransfer();transfer.items.add(new File([JSON.stringify(existing)],"student.json",{type:"application/json"}));transfer.items.add(new File(["{}"],"wrong.json",{type:"application/json"}));const input=document.getElementById("class-files");input.files=transfer.files;input.dispatchEvent(new Event("change",{bubbles:true}))})()');
  await until('workspace.snapshots.length===2 && ui.teacherNotice.includes("wrong.json")');
  await evaluate('ui.teacherTab="materials";renderTeacher();window.print=()=>{window.printCalled=true};document.querySelector("[data-material-print]").click()');
  assert.equal(await evaluate('window.printCalled && document.querySelectorAll(".print-card").length===10'), true);
  await call('Emulation.setEmulatedMedia', { media: 'print' });
  assert.equal(await evaluate('getComputedStyle(document.getElementById("print-area")).display'), 'block');
  const printCapture = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(path.join(screenshots, 'print-cards.png'), Buffer.from(printCapture.data, 'base64'));
  await call('Emulation.setEmulatedMedia', { media: '' });
  for (const tab of ['profiles', 'classroom', 'materials']) {
    await evaluate(`ui.teacherTab=${JSON.stringify(tab)};renderTeacher()`);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'), true, `${tab} overflows`);
    const capture = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    fs.writeFileSync(path.join(screenshots, `teacher-${tab}-mobile.png`), Buffer.from(capture.data, 'base64'));
  }
  await evaluate('(()=>{const data=Uint8Array.from(atob(phonicsAudio.ph_a),char=>char.charCodeAt(0));const file=new File([data],"a.wav",{type:"audio/wav"});return importSignalAudio(file,"ph_a")})()');
  assert.equal(await evaluate('audioOverrides.has("ph_a")'), true);
  await evaluate('ui.audioTarget="ph_a";renderTeacher();const check=document.getElementById("audio-checked");check.checked=true;check.dispatchEvent(new Event("change",{bubbles:true}))');
  assert.equal(await evaluate('workspace.audioChecks.includes("ph_a")'), true);
  const advancedPersistence = await evaluate('JSON.stringify({profiles:Object.keys(workspace.profiles),snapshots:workspace.snapshots.length,packs:workspace.packs.length,checks:workspace.audioChecks})');
  const advancedNavigation = await evaluate('performance.timeOrigin');
  await call('Page.reload');
  await until(`performance.timeOrigin>${advancedNavigation} && document.readyState==="complete" && typeof ui!=="undefined"`);
  await until('audioOverrides.has("ph_a")');
  assert.equal(await evaluate('JSON.stringify({profiles:Object.keys(workspace.profiles),snapshots:workspace.snapshots.length,packs:workspace.packs.length,checks:workspace.audioChecks})'), advancedPersistence);
  const directory = path.dirname(htmlPath);
  const allowedAssets = new Set(['sw.js', ...JSON.parse(fs.readFileSync(new URL('../offline-assets.json', import.meta.url), 'utf8'))]);
  server = http.createServer((request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const filename = pathname === '/english-station/' ? 'index.html' : pathname.slice('/english-station/'.length);
    if (!pathname.startsWith('/english-station/') || !allowedAssets.has(filename)) { response.writeHead(404); response.end(); return; }
    const mime = filename.endsWith('.js') ? 'application/javascript' : filename.endsWith('.css') ? 'text/css' : filename.endsWith('.webp') ? 'image/webp' : filename.endsWith('.svg') ? 'image/svg+xml' : filename.endsWith('.webmanifest') ? 'application/manifest+json' : filename.endsWith('.json') ? 'application/json' : filename.endsWith('.png') ? 'image/png' : filename.endsWith('.pdf') ? 'application/pdf' : filename.endsWith('.md') ? 'text/markdown' : 'text/html';
    response.writeHead(200, { 'Content-Type': `${mime};charset=utf-8` });
    response.end(fs.readFileSync(path.join(directory, filename)));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const siteUrl = `http://127.0.0.1:${server.address().port}/english-station/`;
  await call('Page.navigate', { url: siteUrl });
  await until('location.protocol==="http:" && typeof ui!=="undefined" && ui.offlineStatus.includes("保存しました") && navigator.serviceWorker.controller!==null');
  const shared = await evaluate('packLink({...defaultPack("3-4"),title:"共有テスト"})');
  await call('Page.navigate', { url: shared });
  await until('document.getElementById("pack-dialog")?.open');
  await evaluate('document.querySelector("[data-confirm-pack]").click()');
  assert.equal(await evaluate('ui.pack.title==="共有テスト"&&state.gradeMode==="3-4"'), true);
  await call('Network.enable');
  await call('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  const offlineNavigation = await evaluate('performance.timeOrigin');
  await call('Page.reload');
  await until(`performance.timeOrigin>${offlineNavigation} && document.readyState==="complete" && typeof ui!=="undefined" && document.getElementById("pack-dialog")?.open`);
  assert.equal(await evaluate('document.querySelector("h1").textContent'), '星間通信局');
  assert.equal(await evaluate('vocabCategories.flatMap(category=>category.words).length'), 600);
  assert.equal(await evaluate('getComputedStyle(document.body).backgroundColor'), 'rgb(247, 249, 251)');
  assert.equal(await evaluate('document.querySelector(".guide-header img").complete && document.querySelector(".guide-header img").naturalWidth>0'), true);
  // Offline classroom navigation is separate from the cached main app.
  await call('Page.navigate',{url:siteUrl+'activities.html'});
  await until('document.readyState==="complete" && typeof ACTIVITY_CATALOG!=="undefined" && document.querySelector("#theme-grid [data-theme=craft]")');
  assert.equal(await evaluate('document.getElementById("activity-results").hidden && document.querySelectorAll("#cards [data-open]").length===0'),true);
  await evaluate('document.querySelector("[data-play-type=all]").click()');
  assert.equal(await evaluate('document.querySelectorAll("#cards [data-open]").length'),38);
  assert.equal(await evaluate('navigator.serviceWorker.controller!==null'),true);
  await call('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("teacher");document.getElementById("query").value="食べ物";document.getElementById("query").dispatchEvent(new Event("input"))');
    assert.equal(await evaluate('!!document.querySelector("#cards [data-open=salad]") && document.querySelectorAll("#cards [data-open]").length<58'),true);
    await evaluate('setLibraryMode("child");document.querySelector("#theme-grid [data-theme=craft]").click();document.querySelector("#cards [data-open=badge]").click()');
    assert.equal(await evaluate('exchange.stage==="send" && document.querySelectorAll("[data-choice]").length===4 && document.querySelector("[data-action=advance]").disabled'),true);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll("[data-choice]")].every(b=>b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48)'),true);
    const capture=await call('Page.captureScreenshot',{format:"png",captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'activity-badge-'+width+'.png'),Buffer.from(capture.data,'base64'));
    for(let i=0;i<3;i++){
      await evaluate('document.querySelector("[data-choice=\\"1\\"]").click();document.querySelector("[data-action=advance]").click()');
      assert.equal(await evaluate('exchange.stage==="handoff" && !document.querySelector("[data-choice]") && !document.querySelector("[data-say]") && !document.querySelector("#detail [data-creation]")'),true);
      await evaluate('document.querySelector("[data-action=advance]").click()');
      assert.equal(await evaluate('exchange.stage==="receive" && !document.querySelector("[data-choice][aria-pressed=true]") && !document.querySelector(".selection-model") && !!document.querySelector("[data-creation][data-owner=receiver]") && !document.querySelector("[data-creation][data-owner=sender]")'),true);
      await evaluate('document.querySelector("[data-choice=\\"0\\"]").click();document.querySelector("[data-action=advance]").click()');
      if(i<2){assert.equal(await evaluate('exchange.stage==="passback"'),true);await evaluate('document.querySelector("[data-action=advance]").click()');}
    }
    assert.equal(await evaluate('exchange.stage==="done" && document.querySelectorAll(".compare").length===3 && document.querySelectorAll(".creation-compare [data-creation=badge]").length===2 && document.querySelector(".creation-compare [data-owner=sender] .badge-base").dataset.badgeColor==="blue" && document.querySelector(".creation-compare [data-owner=sender] .badge-base").dataset.badgeShape==="circle" && document.querySelectorAll(".creation-compare [data-owner=sender] .badge-shape").length===2 && document.querySelectorAll(".creation-compare [data-owner=receiver] .badge-shape").length===1 && document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("[data-action=swap]").click()');
    assert.equal(await evaluate('exchange.swapped && exchange.stage==="send" && exchange.sent.every(v=>v===null)'),true);
    await evaluate('document.querySelector("[data-action=back]").click()');
  }
  // Check all additional construction previews and the smallest two-result layout.
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:740,deviceScaleFactor:1,mobile:true});
  for(const id of ["smoothie","outfit","lunch"]){
    await evaluate('openCard('+JSON.stringify(id)+')');
    assert.equal(await evaluate('!!document.querySelector("#detail [data-creation="+current.id+"]") && !document.querySelector("#detail [data-owner=receiver]")'),true);
    for(let i=0;i<3;i++){
      await evaluate('document.querySelector("[data-choice=\\"1\\"]").click();document.querySelector("[data-action=advance]").click()');
      assert.equal(await evaluate('!document.querySelector("#detail [data-creation]")'),true);
      await evaluate('document.querySelector("[data-action=advance]").click();document.querySelector("[data-choice=\\"0\\"]").click();document.querySelector("[data-action=advance]").click()');
      if(i<2)await evaluate('document.querySelector("[data-action=advance]").click()');
    }
    assert.equal(await evaluate('exchange.stage==="done" && document.querySelectorAll(".creation-compare [data-creation]").length===2 && document.documentElement.scrollWidth<=innerWidth'),true);
    if(id==="smoothie")assert.equal(await evaluate('document.querySelectorAll(".creation-compare [data-owner=sender] .fruit-piece").length===2 && document.querySelectorAll(".creation-compare [data-owner=receiver] .fruit-piece").length===1'),true);
    if(id==="outfit")assert.equal(await evaluate('document.querySelector(".creation-compare [data-owner=sender] .garment").dataset.garment==="jacket" && document.querySelector(".creation-compare [data-owner=sender] .garment").dataset.color==="blue"'),true);
    if(id==="lunch")assert.equal(await evaluate('document.querySelectorAll(".creation-compare .meal-part").length===6'),true);
    const capture=await call('Page.captureScreenshot',{format:"png",captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'creation-'+id+'-320.png'),Buffer.from(capture.data,'base64'));
    await evaluate('back()');
  }
  // Location choices are visual, their positions match the completed boards, and secrets remain hidden.
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("teacher");document.getElementById("query").value="前置詞";document.getElementById("query").dispatchEvent(new Event("input"))');
    assert.equal(await evaluate('!!document.querySelector("#cards [data-open=room-designer]")'),true);
    await evaluate('setLibraryMode("child");document.querySelector("[data-play-type=all]").click();document.querySelector("#cards [data-open=room-designer]").click()');
    assert.equal(await evaluate('document.querySelectorAll("#detail [data-choice] .room-scene").length===3 && document.querySelector("#detail .room-layout .room-object")===null && document.documentElement.scrollWidth<=innerWidth'),true);
    assert.equal(await evaluate('[...document.querySelectorAll("#detail [data-choice]")].every(b=>b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48)'),true);
    assert.equal(await evaluate('(()=>{const scenes=[...document.querySelectorAll("#detail [data-choice] .room-scene")];const rect=e=>e.getBoundingClientRect();if(!scenes.every(s=>rect(s).width>20&&rect(s).height>15&&rect(s.querySelector(".room-object")).height>2))return false;const [on,under,next]=scenes;return rect(on.querySelector(".room-object")).bottom<=rect(on.querySelector(".room-table-top")).top+2&&rect(under.querySelector(".room-object")).top>=rect(under.querySelector(".room-table-top")).bottom-2&&rect(next.querySelector(".room-object")).left>rect(next.querySelector(".room-table-top")).right;})()'),true);
    for(let i=0;i<3;i++){
      await evaluate('document.querySelector("#detail [data-choice=\\"0\\"]").click()');
      assert.equal(await evaluate('document.querySelectorAll("#detail [data-owner=sender] .room-object").length===exchange.step+1'),true);
      await evaluate('document.querySelector("#detail [data-action=advance]").click()');
      assert.equal(await evaluate('!document.querySelector("#detail .room-scene")'),true);
      await evaluate('document.querySelector("#detail [data-action=advance]").click()');
      assert.equal(await evaluate('!document.querySelector("#detail [data-owner=sender]") && document.querySelectorAll("#detail [data-owner=receiver] .room-object").length===exchange.step'),true);
      await evaluate('document.querySelector("#detail [data-choice=\\"1\\"]").click();document.querySelector("#detail [data-action=advance]").click()');
      if(i<2)await evaluate('document.querySelector("#detail [data-action=advance]").click()');
    }
    assert.deepEqual(await evaluate('[...document.querySelectorAll(".creation-compare [data-owner=sender] .room-scene")].map(e=>e.dataset.position)'),["on","on","in"]);
    assert.deepEqual(await evaluate('[...document.querySelectorAll(".creation-compare [data-owner=receiver] .room-scene")].map(e=>e.dataset.position)'),["under","under","left"]);
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll(".creation-compare .room-object").length===6'),true);
    const capture=await call('Page.captureScreenshot',{format:"png",captureBeyondViewport:false});
    fs.writeFileSync(path.join(screenshots,'room-result-'+width+'.png'),Buffer.from(capture.data,'base64'));
    await evaluate('document.querySelector("#detail [data-action=swap]").click()');
    assert.equal(await evaluate('exchange.swapped && document.querySelector("#detail .room-layout .room-object")===null'),true);
    await evaluate('back()');
  }
  // Three original food construction missions: exact recipe, secrecy and responsive result comparison.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["parfait-shop","pizza-shop","bento-maker"]){
      await evaluate('document.querySelector("#cards [data-open="+ '+JSON.stringify(id)+' +"]").click()');
      assert.equal(await evaluate('!!document.querySelector("#detail [data-owner=sender]") && document.querySelectorAll("#detail [data-choice] .food-art").length===3 && document.documentElement.scrollWidth<=innerWidth'),true);
      for(let i=0;i<3;i++){
        const a=id==="pizza-shop"&&i===2?3:1;
        await evaluate('document.querySelector("#detail [data-choice=\\"'+a+'\\"]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-action=advance]").disabled && document.documentElement.scrollWidth<=innerWidth'),true);
        if(id==="pizza-shop"&&i===2)assert.equal(await evaluate('document.querySelectorAll("#detail [data-owner=sender] .topping").length===4'),true);
        await evaluate('document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-creation]")'),true);
        await evaluate('document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-owner=sender]") && !!document.querySelector("#detail [data-owner=receiver]")'),true);
        await evaluate('document.querySelector("#detail [data-choice=\\"0\\"]").click();document.querySelector("#detail [data-action=advance]").click()');
        if(i<2)await evaluate('document.querySelector("#detail [data-action=advance]").click()');
      }
      assert.equal(await evaluate('exchange.stage==="done" && document.querySelectorAll(".creation-compare [data-creation]").length===2 && document.documentElement.scrollWidth<=innerWidth'),true);
      if(id==="pizza-shop")assert.equal(await evaluate('document.querySelectorAll(".creation-compare [data-owner=sender] .topping").length===4 && document.querySelectorAll(".creation-compare [data-owner=receiver] .topping").length===1'),true);
      if(id==="parfait-shop")assert.equal(await evaluate('document.querySelector(".creation-compare [data-owner=sender] .parfait-build").dataset.fruit==="strawberry" && document.querySelector(".creation-compare [data-owner=receiver] .parfait-build").dataset.fruit==="banana"'),true);
      if(id==="bento-maker")assert.equal(await evaluate('[...document.querySelectorAll(".creation-compare [data-owner=sender] .bento-cell [data-food-art]")].map(e=>e.dataset.foodArt).join(",")==="rice,chicken,carrot"'),true);
      if(width===320||width===768){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"food-"+id+"-"+width+".png"),Buffer.from(capture.data,"base64"));}
      await evaluate('back()');
    }
  }
  // Real route controls, relative turns, secret review, blocked edges and result comparison.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["town-guide","space-treasure"]){
      await evaluate('openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('routeGame.stage==="choose" && document.querySelectorAll("#detail [data-route-target]").length===3 && document.querySelector("#detail [data-route-action=hide]").disabled && document.documentElement.scrollWidth<=innerWidth'),true);
      await evaluate('document.querySelector("#detail [data-route-target]").click()');
      assert.equal(await evaluate('!!document.querySelector("#detail .destination") && !!document.querySelector("#detail [data-secret-plan]")'),true);
      await evaluate('document.querySelector("#detail [data-route-action=hide]").click()');
      assert.equal(await evaluate('routeGame.stage==="handoff" && !document.querySelector("#detail .route-board") && !document.querySelector("#detail [data-secret-guide]")'),true);
      await evaluate('document.querySelector("#detail [data-route-action=pass]").click()');
      assert.equal(await evaluate('routeGame.stage==="drive" && !document.querySelector("#detail .destination") && !document.querySelector("#detail [data-secret-guide]") && document.querySelector("#detail [data-route-action=finish]").disabled && [...document.querySelectorAll("#detail [data-route-command]")].every(b=>b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48)'),true);
      await evaluate('document.querySelector("#detail [data-route-command=left]").click()');
      assert.equal(await evaluate('routeGame.p.dir===3 && routeGame.p.x===2 && routeGame.p.y===4'),true);
      await evaluate('document.querySelector("#detail [data-route-action=review-request]").click()');
      assert.equal(await evaluate('!document.querySelector("#detail .route-board")'),true);
      await evaluate('document.querySelector("#detail [data-route-action=pass]").click()');
      assert.equal(await evaluate('routeGame.stage==="review" && !!document.querySelector("#detail [data-secret-guide]")'),true);
      await evaluate('document.querySelector("#detail [data-route-action=review-hide]").click();document.querySelector("#detail [data-route-action=pass]").click()');
      assert.equal(await evaluate('routeGame.stage==="drive" && !document.querySelector("#detail .destination") && routeGame.p.dir===3'),true);
      const commands=await evaluate('routePlan(ROUTE_MAPS[current.id],routeGame.p,routeTarget(ROUTE_MAPS[current.id],routeGame)).commands');
      for(const cmd of commands)await evaluate('document.querySelector("#detail [data-route-command='+cmd+']").click()');
      await evaluate('document.querySelector("#detail [data-route-action=finish]").click()');
      assert.equal(await evaluate('routeGame.stage==="done" && routeSame(routeArrival(ROUTE_MAPS[current.id],routeGame),routeTarget(ROUTE_MAPS[current.id],routeGame)) && document.querySelectorAll("#detail .route-result>div").length===2 && document.documentElement.scrollWidth<=innerWidth'),true);
      if(width===320||width===768){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"route-"+id+"-"+width+".png"),Buffer.from(capture.data,"base64"));}
      await evaluate('document.querySelector("#detail [data-route-action=swap]").click()');
      assert.equal(await evaluate('routeGame.swapped && routeGame.stage==="choose" && routeGame.targetId===null'),true);
      await evaluate('back()');
    }
  }
  // Shopping: private clerk prices, retry, exact budget, purchase and role swap.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["fruit-market","space-shop"]){
      await evaluate('openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('shopGame.stage==="browse" && document.querySelectorAll("#detail [data-shop-item]").length===6 && document.querySelector("#detail [data-shop-action=finish]").disabled && document.documentElement.scrollWidth<=innerWidth'),true);
      for(let i=0;i<2;i++){
        await evaluate('document.querySelector("#detail [data-shop-item]:not(:disabled)").click();document.querySelector("#detail [data-shop-action=to-clerk]").click()');
        assert.equal(await evaluate('shopGame.stage==="clerk-handoff" && !document.querySelector("#detail [data-shop-price]") && !document.querySelector("#detail [data-secret-price]")'),true);
        await evaluate('document.querySelector("#detail [data-shop-action=pass]").click();document.querySelector("#detail [data-shop-price=\\"200\\"]").click()');
        assert.equal(await evaluate('document.querySelector("#detail [data-secret-price]").dataset.secretPrice==="200"'),true);
        await evaluate('document.querySelector("#detail [data-shop-action=hide]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-secret-price]") && !document.querySelector("#detail [data-shop-price]") && !document.querySelector("#detail [data-say]")'),true);
        await evaluate('document.querySelector("#detail [data-shop-action=pass]").click()');
        assert.equal(await evaluate('shopGame.stage==="listen" && !document.querySelector("#detail [data-secret-price]") && !document.querySelector("#detail [data-shop-guess][aria-pressed=true]") && document.querySelector("#detail [data-shop-action=check]").disabled && [...document.querySelectorAll("#detail [data-shop-guess]")].every(b=>b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48)'),true);
        if(i===0){
          await evaluate('document.querySelector("#detail [data-shop-guess=\\"100\\"]").click();document.querySelector("#detail [data-shop-action=check]").click()');
          assert.equal(await evaluate('shopGame.stage==="checked" && !document.querySelector("#detail [data-shop-action=buy]") && shopSpent(shopGame)===0'),true);
          await evaluate('document.querySelector("#detail [data-shop-action=review]").click();document.querySelector("#detail [data-shop-action=pass]").click()');
          assert.equal(await evaluate('shopGame.stage==="review" && !!document.querySelector("#detail [data-secret-price]")'),true);
          await evaluate('document.querySelector("#detail [data-shop-action=hide]").click();document.querySelector("#detail [data-shop-action=pass]").click()');
        }
        await evaluate('document.querySelector("#detail [data-shop-guess=\\"200\\"]").click();document.querySelector("#detail [data-shop-action=check]").click();document.querySelector("#detail [data-shop-action=buy]").click()');
        assert.equal(await evaluate('shopGame.stage==="browse" && shopSpent(shopGame)==='+((i+1)*200)+' && document.querySelectorAll("#detail [data-basket-item]").length==='+ (i+1)+' && document.documentElement.scrollWidth<=innerWidth'),true);
      }
      await evaluate('document.querySelector("#detail [data-shop-action=finish]").click()');
      assert.equal(await evaluate('shopGame.stage==="done" && document.querySelector("#detail [data-wallet-remaining]").dataset.walletRemaining===String(SHOP_MAPS[current.id].budget-400) && document.documentElement.scrollWidth<=innerWidth'),true);
      if(width===320||width===768){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"shop-"+id+"-"+width+".png"),Buffer.from(capture.data,"base64"));}
      await evaluate('document.querySelector("#detail [data-shop-action=swap]").click()');
      assert.equal(await evaluate('shopGame.swapped && shopGame.stage==="browse" && shopGame.basket.length===0 && Object.keys(shopGame.quotes).length===0'),true);
      await evaluate('back()');
    }
  }
  // Solo games: child filter, text fallback, retry, six-item progress and a new set.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('document.querySelector("[data-play-type=solo]").click()');
    assert.equal(await evaluate('document.querySelectorAll("#cards [data-open]").length===11 && !!document.querySelector("#cards [data-open=food-listener]")'),true);
    for(const id of ["food-listener","shape-signal","school-picture"]){
      await evaluate('openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('soloGame.stage==="play" && document.querySelectorAll("#detail [data-solo-choice]").length===4 && document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll("#detail [data-solo-choice]")].every(b=>b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48)'),true);
      if(id!=="school-picture"){
        assert.equal(await evaluate('!document.querySelector("#detail .solo-word") && [...document.querySelectorAll("#detail [data-solo-choice]")].every(b=>b.disabled)'),true);
        // Force an unavailable local voice without invoking any external service.
        await evaluate('window.__oldGetVoices=speechSynthesis.getVoices;speechSynthesis.getVoices=()=>[];document.querySelector("#detail [data-solo-action=listen]").click();speechSynthesis.getVoices=window.__oldGetVoices');
        assert.equal(await evaluate('soloGame.audioFallback&&soloGame.hint&&soloGame.ready&&!!document.querySelector("#detail .solo-word")&&!!document.querySelector("#detail .solo-note")'),true);
      }else assert.equal(await evaluate('soloGame.ready && !!document.querySelector("#detail .solo-word")'),true);
      for(let i=0;i<6;i++){
        if(id!=="school-picture"&&i>0)await evaluate('document.querySelector("#detail [data-solo-action=hint]").click()');
        if(i===0){
          await evaluate('document.querySelector("#detail [data-solo-choice="+soloChoices(SOLO_GAMES[current.id],soloGame).find(x=>x.id!==soloCurrent(SOLO_GAMES[current.id],soloGame).id).id+"]").click()');
          assert.equal(await evaluate('!soloGame.correct && !!document.querySelector("#detail .solo-retry") && !document.querySelector("#detail [data-solo-action=next]")'),true);
        }
        await evaluate('document.querySelector("#detail [data-solo-choice="+soloCurrent(SOLO_GAMES[current.id],soloGame).id+"]").click()');
        assert.equal(await evaluate('soloGame.correct && !!document.querySelector("#detail .solo-match") && !!document.querySelector("#detail [data-solo-action=next]")'),true);
        if(i===0&&(width===320||width===768)){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"solo-"+id+"-"+width+".png"),Buffer.from(capture.data,"base64"));}
        await evaluate('document.querySelector("#detail [data-solo-action=next]").click()');
      }
      assert.equal(await evaluate('soloGame.stage==="done" && soloGame.index===6 && !!document.querySelector("#detail [data-solo-action=review]")'),true);
      await evaluate('document.querySelector("#detail [data-solo-action=repeat]").click()');
      assert.equal(await evaluate('soloGame.stage==="play" && soloGame.offset===6 && soloGame.index===0 && soloGame.missed.length===0'),true);
      await evaluate('back()');
    }
    await evaluate('document.querySelector("[data-play-type=pair]").click()');
    assert.equal(await evaluate('document.querySelectorAll("#cards [data-open]").length===27 && !document.querySelector("#cards [data-open=food-listener]")'),true);
    await evaluate('document.querySelector("[data-play-type=all]").click()');
  }
  // New mini-games: full bingo and all six memory pairs at each supported width.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('document.querySelector("[data-play-type=solo]").click();document.querySelector("#cards [data-open=animal-bingo]").click()');
    assert.equal(await evaluate('document.querySelectorAll("#detail [data-bingo-cell]").length===9 && [...document.querySelectorAll("#detail [data-bingo-cell]")].every(b=>b.disabled&&b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48) && !document.querySelector("#detail .solo-word") && document.documentElement.scrollWidth<=innerWidth'),true);
    assert.equal(await evaluate('document.querySelector("#detail .listen-flow-step[data-active=true]").textContent.includes("聞く")'),true);
    await evaluate('window.__oldGetVoices=speechSynthesis.getVoices;speechSynthesis.getVoices=()=>[];document.querySelector("#detail [data-mini-action=listen]").click();speechSynthesis.getVoices=window.__oldGetVoices');
    assert.equal(await evaluate('document.querySelector("#detail .listen-flow-step[data-active=true]").textContent.includes("えらぶ")'),true);
    assert.equal(await evaluate('miniGame.audioFallback&&miniGame.hint&&!!document.querySelector("#detail .solo-word")'),true);
    await evaluate('document.querySelectorAll("#detail [data-bingo-cell]")[(miniGame.board.indexOf(bingoCurrent(MINI_GAMES[current.id],miniGame).id)+1)%9].click()');
    assert.equal(await evaluate('miniGame.marked.length===0 && !!document.querySelector("#detail .try-again")'),true);
    for(let step=0;step<9;step++){
      if(await evaluate('miniGame.stage==="done"'))break;
      if(step>0)await evaluate('document.querySelector("#detail [data-mini-action=hint]").click()');
      await evaluate('document.querySelectorAll("#detail [data-bingo-cell]")[miniGame.board.indexOf(bingoCurrent(MINI_GAMES[current.id],miniGame).id)].click();document.querySelector("#detail [data-mini-action=next]").click()');
    }
    assert.equal(await evaluate('miniGame.stage==="done" && bingoLines(miniGame).length>0 && document.querySelectorAll("#detail .bingo-grid .line").length>=3 && document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("#detail [data-mini-action=repeat]").click()');
    assert.equal(await evaluate('miniGame.round===1 && miniGame.marked.length===0 && !miniGame.ready'),true);
    await evaluate('back();openCard("vehicle-memory")');
    assert.equal(await evaluate('document.querySelectorAll("#detail .memory-board").length===2&&document.querySelectorAll("#detail .memory-pairs span").length===6&&getComputedStyle(document.querySelector("#detail .memory-area")).gridTemplateColumns.split(" ").length===(innerWidth>=700?2:1)'),true);
    assert.equal(await evaluate('document.querySelectorAll("#detail .memory-back").length===12 && !document.querySelector("#detail .word-face") && document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll("#detail [data-memory-index]")].every(b=>b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48)'),true);
    await evaluate('document.querySelectorAll("#detail [data-memory-kind=word]")[0].click();document.querySelectorAll("#detail [data-memory-kind=picture]")[miniGame.pictures.findIndex(x=>x!==miniGame.words[0])].click()');
    assert.equal(await evaluate('miniGame.mismatch && miniGame.matched.length===0 && document.querySelectorAll("#detail .memory-front").length===2'),true);
    await evaluate('document.querySelector("#detail [data-mini-action=close]").click()');
    assert.equal(await evaluate('!miniGame.mismatch && document.querySelectorAll("#detail .memory-back").length===12'),true);
    for(let i=0;i<6;i++){
      await evaluate('document.querySelectorAll("#detail [data-memory-kind=word]")['+i+'].click();document.querySelectorAll("#detail [data-memory-kind=picture]")[miniGame.pictures.indexOf(miniGame.words['+i+'])].click()');
      assert.equal(await evaluate('miniGame.matched.length==='+ (i+1)+' && document.querySelectorAll("#detail .memory-matched").length==='+ (2*(i+1))+' && document.querySelectorAll("#detail .memory-pairs [data-matched=true]").length==='+ (i+1)),true);
    }
    assert.equal(await evaluate('miniGame.stage==="done" && document.documentElement.scrollWidth<=innerWidth'),true);
    if(width===320||width===768){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"memory-"+width+".png"),Buffer.from(capture.data,"base64"));}
    await evaluate('document.querySelector("#detail [data-mini-action=repeat]").click()');
    assert.equal(await evaluate('miniGame.round===1 && miniGame.matched.length===0 && document.querySelectorAll("#detail .memory-back").length===12'),true);
    await evaluate('back();document.querySelector("[data-play-type=all]").click()');
  }
  // Three new listening games, including the exact clock face and final alphabet round.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["clock-listener","alphabet-finder","animal-clues"]){
      await evaluate('openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('soloGame.stage==="play" && document.querySelectorAll("#detail [data-solo-choice]").length===4 && !document.querySelector("#detail .solo-word") && document.documentElement.scrollWidth<=innerWidth'),true);
      if(id==="clock-listener")assert.equal(await evaluate('[...document.querySelectorAll("#detail .solo-options .clock-face")].every(c=>c.querySelectorAll(".clock-num").length===12&&Number(c.querySelector(".clock-hour").dataset.angle)===Number(c.dataset.clockHour)%12*30&&c.querySelector(".clock-minute").dataset.angle==="0"&&c.getBoundingClientRect().width>=70)&&!document.querySelector("#detail .solo-options button small")'),true);
      for(let i=0;i<6;i++){
        await evaluate('document.querySelector("#detail [data-solo-action=hint]").click()');
        assert.equal(await evaluate('document.querySelector("#detail .solo-word").textContent===soloPrompt(soloCurrent(SOLO_GAMES[current.id],soloGame))'),true);
        await evaluate('[...document.querySelectorAll("#detail [data-solo-choice]")].find(b=>b.dataset.soloChoice===soloCurrent(SOLO_GAMES[current.id],soloGame).id).click()');
        if(id==="animal-clues")assert.equal(await evaluate('!!document.querySelector("#detail .solo-explanation")'),true);
        if(i===0&&(width===320||width===768)){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"new-solo-"+id+"-"+width+".png"),Buffer.from(capture.data,"base64"));}
        await evaluate('document.querySelector("#detail [data-solo-action=next]").click()');
      }
      assert.equal(await evaluate('soloGame.stage==="done" && soloGame.index===6 && document.documentElement.scrollWidth<=innerWidth'),true);
      if(id==="alphabet-finder"){
        await evaluate('soloGame=createSoloGame(SOLO_GAMES[current.id],24);renderDetail()');
        assert.equal(await evaluate('soloGame.ids.length===2 && soloGame.ids.join(",")==="letter-y,letter-z"'),true);
        for(let i=0;i<2;i++)await evaluate('document.querySelector("#detail [data-solo-action=hint]").click();[...document.querySelectorAll("#detail [data-solo-choice]")].find(b=>b.dataset.soloChoice===soloCurrent(SOLO_GAMES[current.id],soloGame).id).click();document.querySelector("#detail [data-solo-action=next]").click()');
        await evaluate('document.querySelector("#detail [data-solo-action=repeat]").click()');
        assert.equal(await evaluate('soloGame.offset===0 && soloGame.ids[0]==="letter-a"'),true);
      }
      await evaluate('back()');
    }
  }
  // Calendar/weather games and the two new information-gap creation activities.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["weekday-signal","month-signal","weather-signal"]){
      await evaluate('openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('soloGame.stage==="play" && document.querySelectorAll("#detail [data-solo-choice]").length===4 && document.documentElement.scrollWidth<=innerWidth'),true);
      for(let i=0;i<6;i++){
        await evaluate('document.querySelector("#detail [data-solo-action=hint]").click();[...document.querySelectorAll("#detail [data-solo-choice]")].find(b=>b.dataset.soloChoice===soloCurrent(SOLO_GAMES[current.id],soloGame).id).click();document.querySelector("#detail [data-solo-action=next]").click()');
      }
      assert.equal(await evaluate('soloGame.stage==="done"'),true);
      await evaluate('document.querySelector("#detail [data-solo-action=repeat]").click()');
      assert.equal(await evaluate('soloGame.ids.length==='+ (id==="weekday-signal"?1:6)+' && document.documentElement.scrollWidth<=innerWidth'),true);
      await evaluate('back()');
    }
    for(const id of ["birthday-card-maker","daily-life-card"]){
      await evaluate('openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('!!document.querySelector("#detail [data-owner=sender]") && document.documentElement.scrollWidth<=innerWidth'),true);
      for(let i=0;i<3;i++){
        await evaluate('document.querySelector("#detail [data-choice=\\"1\\"]").click();document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-creation]")'),true);
        await evaluate('document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-owner=sender]") && !!document.querySelector("#detail [data-owner=receiver]")'),true);
        await evaluate('document.querySelector("#detail [data-choice=\\"0\\"]").click();document.querySelector("#detail [data-action=advance]").click()');
        if(i<2)await evaluate('document.querySelector("#detail [data-action=advance]").click()');
      }
      assert.equal(await evaluate('exchange.stage==="done" && document.querySelectorAll(".creation-compare [data-creation]").length===2 && document.documentElement.scrollWidth<=innerWidth'),true);
      if(id==="birthday-card-maker")assert.equal(await evaluate('document.querySelector(".creation-compare [data-owner=sender] .birthday-build").dataset.month==="4" && document.querySelector(".creation-compare [data-owner=sender] .birthday-build").dataset.day==="8" && document.querySelector(".creation-compare [data-owner=receiver] .birthday-build").dataset.month==="1"'),true);
      if(id==="daily-life-card")assert.equal(await evaluate('[...document.querySelectorAll(".creation-compare [data-owner=sender] .routine-panel")].map(e=>e.dataset.activity).join(",")==="brush my teeth,do my homework,take a bath"'),true);
      if(width===320||width===768){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"calendar-pair-"+id+"-"+width+".png"),Buffer.from(capture.data,"base64"));}
      await evaluate('back()');
    }
  }
  // Four communication creations, role separation, comparison and keyboard-sized cards.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["hello-profile","sports-team-card","job-interview-card","travel-ticket"]){
      await evaluate('openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('!!document.querySelector("#detail [data-owner=sender] .conversation-build") && document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll("#detail [data-choice]")].every(b=>b.getBoundingClientRect().width>=48&&b.getBoundingClientRect().height>=48)'),true);
      for(let i=0;i<3;i++){
        await evaluate('document.querySelector("#detail [data-choice=\\"1\\"]").click();document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-creation]") && !document.querySelector("#detail [data-say]")'),true);
        await evaluate('document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail [data-owner=sender]") && !!document.querySelector("#detail [data-owner=receiver] .conversation-build")'),true);
        await evaluate('document.querySelector("#detail [data-choice=\\"0\\"]").click();document.querySelector("#detail [data-action=advance]").click()');
        if(i<2)await evaluate('document.querySelector("#detail [data-action=advance]").click()');
      }
      assert.equal(await evaluate('exchange.stage==="done" && document.querySelectorAll(".creation-compare .conversation-build").length===2 && [...document.querySelectorAll(".creation-compare [data-owner=sender] .conversation-part")].every((e,i)=>e.dataset.value===current.slots[i].options[1].en) && [...document.querySelectorAll(".creation-compare [data-owner=receiver] .conversation-part")].every((e,i)=>e.dataset.value===current.slots[i].options[0].en) && document.documentElement.scrollWidth<=innerWidth'),true);
      if(width===320||width===768){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"conversation-"+id+"-"+width+".png"),Buffer.from(capture.data,"base64"));}
      await evaluate('document.querySelector("#detail [data-action=swap]").click()');
      assert.equal(await evaluate('exchange.swapped && exchange.stage==="send" && exchange.sent.every(v=>v===null)&&!document.querySelector("#detail .conversation-value")'),true);
      await evaluate('back()');
    }
  }
  // Theme-first navigation: filter counts, empty result recovery, preserved selection and teacher search.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");resetLibraryFilters()');
    assert.equal(await evaluate('document.querySelectorAll("#theme-grid [data-theme]").length===8 && !document.getElementById("theme-grid").hidden && document.getElementById("activity-results").hidden && document.getElementById("grade-filter").hidden && [...document.querySelectorAll("#theme-grid button")].every(b=>b.getBoundingClientRect().width>=100&&b.getBoundingClientRect().height>=110&&parseFloat(getComputedStyle(b.querySelector(".theme-name")).fontSize)>=17) && document.documentElement.scrollWidth<=innerWidth'),true);
    if(width===390||width===768){const capture=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"theme-entry-"+width+".png"),Buffer.from(capture.data,"base64"));}
    await evaluate('document.querySelector("#theme-grid [data-theme=food]").click()');
    assert.equal(await evaluate('selectedTheme==="food" && document.getElementById("theme-grid").hidden && !document.getElementById("theme-current").hidden && document.querySelectorAll("#cards [data-open]").length===libraryActivities({},"child","all","food").length && !!document.querySelector("#cards [data-open=pizza-shop]") && !document.querySelector("#cards [data-open=badge]")'),true);
    await evaluate('document.querySelector("#cards [data-open=pizza-shop]").click();back()');
    assert.equal(await evaluate('selectedTheme==="food" && document.activeElement.dataset.open==="pizza-shop" && !document.getElementById("library").hidden'),true);
    await evaluate('document.querySelector("[data-theme-action=expand]").click()');
    assert.equal(await evaluate('selectedTheme==="" && !document.getElementById("theme-grid").hidden && document.getElementById("activity-results").hidden && document.querySelectorAll("#cards [data-open]").length===0'),true);
    await evaluate('document.querySelector("#theme-grid [data-theme=adventure]").click();document.querySelector("[data-play-type=solo]").click();document.getElementById("grade-filter").open=true;document.querySelector("#grades [data-val=\\"3\\"]").click()');
    assert.equal(await evaluate('!!document.querySelector("#cards .activity-empty") && !document.querySelector("#cards [data-open]")'),true);
    await evaluate('document.querySelector("#cards [data-theme-action=reset]").click()');
    assert.equal(await evaluate('selectedTheme==="" && playType==="all" && filters.grade==="" && document.querySelectorAll("#cards [data-open]").length===38'),true);
    await evaluate('setLibraryMode("teacher");document.querySelector("#teacher-themes [data-theme=food]").click();document.querySelector("#grades [data-val=\\"4\\"]").click();document.getElementById("query").value="注文";document.getElementById("query").dispatchEvent(new Event("input"))');
    assert.equal(await evaluate('document.getElementById("child-themes").hidden && !document.getElementById("teacher-filters").hidden && selectedTheme==="food" && [...document.querySelectorAll("#cards [data-open]")].every(b=>activityTheme(b.dataset.open).id==="food") && !!document.querySelector("#cards [data-open=salad]") && document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.getElementById("clear").click()');
    assert.equal(await evaluate('selectedTheme==="" && filters.grade==="" && filters.query==="" && document.querySelectorAll("#cards [data-open]").length===58'),true);
    await evaluate('setLibraryMode("child")');
  }
  // Child hero coverage: no miniature previews, and the full set stays playable.
  await evaluate('setLibraryMode("child");document.querySelector("[data-play-type=all]").click()');
  assert.equal(await evaluate('document.querySelectorAll("#cards .activity-tile").length===38 && [...document.querySelectorAll("#cards .activity-tile")].every(b=>Object.hasOwn(CHILD_TILE_HEROES,b.dataset.open)&&!!b.querySelector(".tile-hero")&&!b.querySelector(".card-preview"))'),true);
  // Child visual-first checks: no result wall at entry, all-tile launch, no duplicate instructions, larger primary controls.
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");resetLibraryFilters()');
    assert.equal(await evaluate('document.getElementById("activity-results").hidden && document.getElementById("grade-filter").hidden && document.querySelectorAll("#cards [data-open]").length===0'),true);
    await evaluate('document.querySelector("#theme-grid [data-theme=food]").click()');
    assert.equal(await evaluate('!document.getElementById("activity-results").hidden && [...document.querySelectorAll("#cards .activity-tile")].every(b=>b.getBoundingClientRect().height>=140 && parseFloat(getComputedStyle(b.querySelector(".tile-title")).fontSize)>=18 && !!b.querySelector(".tile-hero") && !b.querySelector(".card-preview") && !b.querySelector(".tags")) && !document.getElementById("grade-filter").open && document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("#cards [data-open=pizza-shop]").click()');
    assert.equal(await evaluate('getComputedStyle(document.querySelector("main>header")).display==="none" && document.body.dataset.playing==="true" && !document.querySelector("#detail .task .help-line") && parseFloat(getComputedStyle(document.querySelector("#detail .pair-question .phrase")).fontSize)>=20 && [...document.querySelectorAll("#detail [data-choice]")].every(b=>b.getBoundingClientRect().height>=100&&parseFloat(getComputedStyle(b.querySelector("strong")).fontSize)>=18&&parseFloat(getComputedStyle(b.querySelector("small")).fontSize)>=16) && document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("#detail [data-choice=\\"1\\"]").click()');
    assert.equal(await evaluate('document.querySelector("#detail [data-action=advance]").getBoundingClientRect().height>=60 && !document.querySelector("#detail [data-action=advance]").disabled && !!(document.querySelector("#detail [data-owner=sender]").compareDocumentPosition(document.querySelector("#detail .selection-model")) & Node.DOCUMENT_POSITION_FOLLOWING)'),true);
    if(width===320||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"child-visual-"+width+".png"),Buffer.from(shot.data,"base64"));}
    await evaluate('back()');
    assert.equal(await evaluate('document.body.dataset.playing==="false"&&selectedTheme==="food"&&document.activeElement.dataset.open==="pizza-shop"'),true);
    await evaluate('document.querySelector("[data-theme-action=expand]").click();document.querySelector("[data-play-type=solo]").click();document.querySelector("#cards [data-open=food-listener]").click()');
    assert.equal(await evaluate('document.querySelector("#detail .solo-listen").getBoundingClientRect().height>=60 && parseFloat(getComputedStyle(document.querySelector("#detail .solo-listen")).fontSize)>=20 && [...document.querySelectorAll("#detail [data-solo-choice]")].every(b=>b.getBoundingClientRect().height>=100) && document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('back();setLibraryMode("teacher")');
    assert.equal(await evaluate('!document.getElementById("activity-results").hidden && document.getElementById("grade-filter").open && !document.getElementById("teacher-filters").hidden && document.querySelectorAll("#cards [data-open]").length===58'),true);
    await evaluate('setLibraryMode("child")');
  }
  // Play docks: keep the next button and speaking model visible, preserve secrets and allow scrolling to all content.
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1280,900],[390,480]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    const fixed=width<=620&&height>=520;
    await evaluate('setLibraryMode("child");openCard("job-interview-card")');
    assert.equal(await evaluate('document.querySelector("#detail .play-dock [data-action=advance]").disabled && (getComputedStyle(document.querySelector("#detail .play-dock")).position==="fixed")==='+fixed),true);
    await evaluate('document.querySelector("#detail [data-choice=\\"1\\"]").click()');
    assert.equal(await evaluate('!!document.querySelector("#detail .play-dock .selection-model [data-say]")&&!document.querySelector("#detail .play-dock [data-action=advance]").disabled&&document.documentElement.scrollWidth<=innerWidth'),true);
    if(fixed){
      assert.equal(await evaluate('(()=>{const d=document.querySelector("#detail .play-dock"),r=d.getBoundingClientRect(),b=d.querySelector("[data-action=advance]").getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+2&&b.height>=60&&b.bottom<=innerHeight+2&&document.documentElement.dataset.playDock==="true"&&parseFloat(document.documentElement.style.getPropertyValue("--play-dock-height"))>=r.height-1;})()'),true);
      await evaluate('window.scrollTo(0,document.documentElement.scrollHeight)');
      assert.equal(await evaluate('(()=>{const d=document.querySelector("#detail .play-dock").getBoundingClientRect(),last=document.querySelector("#detail .teacher-detail").getBoundingClientRect();return last.bottom<=d.top+2;})()'),true);
      const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"play-dock-"+width+".png"),Buffer.from(shot.data,"base64"));
    }else assert.equal(await evaluate('document.documentElement.dataset.playDock==="false"'),true);
    await evaluate('document.querySelector("#detail [data-action=advance]").click()');
    assert.equal(await evaluate('exchange.stage==="handoff"&&!document.querySelector("#detail .play-dock")&&!document.querySelector("#detail .selection-model")&&!document.querySelector("#detail [data-owner=sender]")&&document.documentElement.dataset.playDock==="false"'),true);
    await evaluate('document.querySelector("#detail [data-action=advance]").click()');
    assert.equal(await evaluate('exchange.stage==="receive"&&!document.querySelector("#detail .selection-model")&&document.querySelector("#detail .play-dock [data-action=advance]").disabled'),true);
    await evaluate('back();openCard("food-listener");document.querySelector("#detail [data-solo-action=hint]").click();[...document.querySelectorAll("#detail [data-solo-choice]")].find(b=>b.dataset.soloChoice===soloCurrent(SOLO_GAMES[current.id],soloGame).id).click()');
    assert.equal(await evaluate('!!document.querySelector("#detail .play-dock .solo-feedback")&&!!document.querySelector("#detail .play-dock [data-solo-action=next]")&&document.documentElement.scrollWidth<=innerWidth'),true);
    if(fixed)assert.equal(await evaluate('document.querySelector("#detail .play-dock [data-solo-action=next]").getBoundingClientRect().bottom<=innerHeight+2'),true);
    await evaluate('document.querySelector("#detail [data-solo-action=next]").click()');
    assert.equal(await evaluate('soloGame.index===1&&!document.querySelector("#detail .play-dock")&&document.documentElement.dataset.playDock==="false"'),true);
    await evaluate('back();openCard("town-guide");document.querySelector("#detail [data-route-target]").click();document.querySelector("#detail [data-route-action=hide]").click();document.querySelector("#detail [data-route-action=pass]").click()');
    assert.equal(await evaluate('routeGame.stage==="drive"&&!!document.querySelector("#detail .play-dock [data-route-action=finish]")&&!document.querySelector("#detail .destination")'),true);
    await evaluate('back();openCard("fruit-market")');
    assert.equal(await evaluate('!!document.querySelector("#detail .play-dock [data-shop-action=finish]")&&document.querySelector("#detail [data-shop-action=finish]").disabled'),true);
    await evaluate('back()');
    assert.equal(await evaluate('document.documentElement.dataset.playDock==="false"&&document.documentElement.style.getPropertyValue("--play-dock-height")==="0px"&&!document.querySelector("#detail .play-dock")'),true);
  }
  // Every pair choice has a real visual; role and transfer graphics change consistently when swapped.
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");openCard("travel")');
    assert.equal(await evaluate('document.querySelector("#detail .turn-badge").dataset.person==="A"&&document.querySelector("#detail .dock-cue").textContent.includes("絵")&&[...document.querySelectorAll("#detail [data-choice]")].every(b=>!!b.querySelector(".visual")&&b.querySelector(".visual").textContent.length>0)&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("#detail [data-choice=\\"1\\"]").click();document.querySelector("#detail [data-action=advance]").click()');
    assert.equal(await evaluate('exchange.stage==="handoff"&&document.querySelector("#detail .handoff-visual").dataset.handoffTo==="B"&&document.querySelectorAll("#detail .handoff-person").length===2&&!document.querySelector("#detail [data-say]")&&!document.querySelector("#detail [data-choice]")&&!document.querySelector("#detail [data-owner=sender]")&&document.documentElement.scrollWidth<=innerWidth'),true);
    if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"role-handoff-"+width+".png"),Buffer.from(shot.data,"base64"));}
    await evaluate('document.querySelector("#detail [data-action=advance]").click()');
    assert.equal(await evaluate('exchange.stage==="receive"&&document.querySelector("#detail .turn-badge").dataset.person==="B"&&!document.querySelector("#detail .selection-model")'),true);
    await evaluate('document.querySelector("#detail .play-help").open=true;document.querySelector("#detail [data-action=review-pass]").click()');
    assert.equal(await evaluate('exchange.stage==="reviewpass"&&document.querySelector("#detail .handoff-visual").dataset.handoffTo==="A"&&!document.querySelector("#detail [data-choice]")'),true);
    await evaluate('document.querySelector("#detail [data-action=review-confirm]").click()');
    assert.equal(await evaluate('exchange.stage==="send"&&document.querySelector("#detail .turn-badge").dataset.person==="A"&&document.querySelector("#detail [data-choice=\\"1\\"]").getAttribute("aria-pressed")==="true"'),true);
    await evaluate('back();openCard("town-guide");document.querySelector("#detail [data-route-target]").click();document.querySelector("#detail [data-route-action=hide]").click()');
    assert.equal(await evaluate('routeGame.stage==="handoff"&&document.querySelector("#detail .handoff-visual").dataset.handoffTo==="B"&&!document.querySelector("#detail .route-board")'),true);
    await evaluate('back();openCard("fruit-market");document.querySelector("#detail [data-shop-item]").click();document.querySelector("#detail [data-shop-action=to-clerk]").click()');
    assert.equal(await evaluate('shopGame.stage==="clerk-handoff"&&document.querySelector("#detail .handoff-visual").dataset.handoffTo==="B"&&!document.querySelector("#detail [data-secret-price]")'),true);
    await evaluate('back()');
  }
  // Ingredient illustrations decode offline, preserve the exact topping model, and are large enough to identify.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");openCard("food-listener")');
    await until('[...document.querySelectorAll("#detail .solo-options .illustrated-food img")].length===4&&[...document.querySelectorAll("#detail .solo-options .illustrated-food img")].every(i=>i.complete&&i.naturalWidth===128)');
    assert.equal(await evaluate('[...document.querySelectorAll("#detail .solo-options .illustrated-food")].every(e=>e.getBoundingClientRect().width>=80)&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('soloGame=createSoloGame(SOLO_GAMES[current.id],6,["tomato","cucumber"]);renderDetail()');
    await until('document.querySelector("#detail [data-food-card=tomato-whole] img")?.naturalWidth===128');
    assert.equal(await evaluate('!!document.querySelector("#detail [data-food-card=tomato-whole]")&&!document.querySelector("#detail [data-food-card=tomato]")'),true);
    if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"food-cards-"+width+".png"),Buffer.from(shot.data,"base64"));}
    await evaluate('back();openCard("fruit-market")');
    await until('document.querySelectorAll("#detail .shop-shelf .illustrated-food img").length===6&&[...document.querySelectorAll("#detail .shop-shelf .illustrated-food img")].every(i=>i.complete&&i.naturalWidth===128)');
    assert.equal(await evaluate('new Set([...document.querySelectorAll("#detail .shop-shelf [data-food-card]")].map(e=>e.dataset.foodCard)).size===6&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('back();openCard("pizza-shop");document.querySelector("#detail [data-choice=\\"0\\"]").click();document.querySelector("#detail [data-action=advance]").click();document.querySelector("#detail [data-action=advance]").click();document.querySelector("#detail [data-choice=\\"0\\"]").click();document.querySelector("#detail [data-action=advance]").click();document.querySelector("#detail [data-action=advance]").click()');
    await until('document.querySelector("#detail [data-food-card=tomato] img")?.naturalWidth===128');
    assert.equal(await evaluate('!!document.querySelector("#detail [data-food-card=tomato]")&&!document.querySelector("#detail [data-food-card=tomato-whole]")'),true);
    await evaluate('back()');
  }
  // Validate image decoding, layout and all picture IDs without relying on platform emoji.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");openCard("school-picture")');
    await until('document.querySelectorAll("#detail .solo-options .picture-art img").length===4&&[...document.querySelectorAll("#detail .solo-options .picture-art img")].every(i=>i.complete&&i.naturalWidth===128)');
    assert.equal(await evaluate('[...document.querySelectorAll("#detail .solo-options .picture-art")].every(i=>i.getBoundingClientRect().width>=80)&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('back();openCard("animal-clues")');
    await until('document.querySelectorAll("#detail .solo-options .picture-art img").length===4&&[...document.querySelectorAll("#detail .solo-options .picture-art img")].every(i=>i.complete&&i.naturalWidth===128)');
    assert.equal(await evaluate('!!document.querySelector("#detail [data-picture-card=\\"animal:giraffe\\"]")&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('back();openCard("animal-bingo")');
    await until('document.querySelectorAll("#detail .bingo-grid .picture-art img").length===9&&[...document.querySelectorAll("#detail .bingo-grid .picture-art img")].every(i=>i.complete&&i.naturalWidth===128)');
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll("#detail .bingo-grid .picture-art")].every(i=>i.getBoundingClientRect().width>=50)'),true);
    await evaluate('back();openCard("vehicle-memory")');
    assert.equal(await evaluate('!document.querySelector("#detail .memory-grid [data-picture-card]")'),true);
    await evaluate('document.querySelector("#detail [data-memory-kind=picture]").click()');
    await until('document.querySelector("#detail .memory-grid .picture-art img")?.naturalWidth===128');
    assert.equal(await evaluate('document.querySelectorAll("#detail .memory-grid [data-picture-card]").length===1&&document.documentElement.scrollWidth<=innerWidth'),true);
    if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"picture-card-"+width+".png"),Buffer.from(shot.data,"base64"));}
    await evaluate('back()');
  }
  // Decode all 42 SVG images; fail on invalid XML or any missing drawing.
  assert.equal(await evaluate('(async()=>{const ids=Object.entries(PICTURE_CARD_GROUPS).flatMap(([g,v])=>Object.keys(v).map(k=>g+":"+k));const ok=await Promise.all(ids.map(async id=>{const img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(pictureCardSource(id));try{await img.decode();return img.naturalWidth===128&&img.naturalHeight===128;}catch{return false;}}));return ids.length===42&&ok.every(Boolean);})()'),true);
  // Live workbench: all three food creations update immediately, reveal only the current role, and keep exact topping count.
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1280,900]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["pizza-shop","parfait-shop","bento-maker"]){
      await evaluate('setLibraryMode("child");openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('document.querySelector("#detail .creation-workbench .pair-preview").dataset.liveParts==="0" && document.querySelector("#detail .creation-workbench").contains(document.querySelector("#detail .options"))&&document.querySelector("#detail .pair-preview").getBoundingClientRect().top<=document.querySelector("#detail .options").getBoundingClientRect().top+2&&document.documentElement.scrollWidth<=innerWidth'),true);
      for(let i=0;i<3;i++){
        const choice=id==="pizza-shop"&&i===2?3:1;
        await evaluate('document.querySelectorAll("#detail [data-choice]")['+choice+'].click()');
        assert.equal(await evaluate('document.querySelector("#detail .pair-preview").dataset.liveParts==="'+(i+1)+'" && document.querySelectorAll("#detail .live-progress-dots .filled").length==='+ (i+1)+' && !!document.querySelector("#detail [data-new-part=true]")&&document.querySelector("#detail .pair-preview").dataset.liveComplete==="'+String(i===2)+'"'),true);
        if(id==="pizza-shop"&&i===1)assert.equal(await evaluate('!!document.querySelector("#detail [data-pending-count]")&&!document.querySelector("#detail .pizza-build .topping")'),true);
        if(id==="pizza-shop"&&i===2){
          await until('document.querySelectorAll("#detail .pizza-build .topping img").length===4&&[...document.querySelectorAll("#detail .pizza-build .topping img")].every(e=>e.complete&&e.naturalWidth===128)');
          assert.equal(await evaluate('!document.querySelector("#detail [data-pending-count]")&&document.querySelector("#detail .pizza-build").dataset.count==="4"'),true);
        }
        if(i===2&&(width===390||width===768)){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"live-workbench-"+id+"-"+width+".png"),Buffer.from(shot.data,"base64"));}
        await evaluate('document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('!document.querySelector("#detail .creation-workbench")&&!document.querySelector("#detail [data-new-part]")&&!document.querySelector("#detail [data-owner=sender]")'),true);
        await evaluate('document.querySelector("#detail [data-action=advance]").click()');
        assert.equal(await evaluate('document.querySelector("#detail .pair-preview").dataset.liveParts==="'+i+'"&&!!document.querySelector("#detail [data-owner=receiver]")&&!document.querySelector("#detail [data-owner=sender]")&&!document.querySelector("#detail [data-new-part]")'),true);
        await evaluate('document.querySelectorAll("#detail [data-choice]")[0].click();document.querySelector("#detail [data-action=advance]").click()');
        if(i<2)await evaluate('document.querySelector("#detail [data-action=advance]").click()');
      }
      assert.equal(await evaluate('exchange.stage==="done"&&document.querySelectorAll("#detail .creation-compare .creation").length===2&&!document.querySelector("#detail .creation-workbench")&&document.documentElement.scrollWidth<=innerWidth'),true);
      await evaluate('back()');
    }
  }
  await call("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  await evaluate('openCard("pizza-shop");document.querySelector("#detail [data-choice=\\"1\\"]").click()');
  assert.equal(await evaluate('getComputedStyle(document.querySelector("#detail [data-new-part=true]")).animationName==="none"'),true);
  await evaluate('back()');
  await call("Emulation.setEmulatedMedia",{features:[]});
  // A22: drag and tap share exactly one selection model; rejected drags and handoff leave no residue.
  for(const [width,height] of [[320,844],[390,844],[768,1024],[1280,900]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<620});
    for(const id of ["pizza-shop","parfait-shop","bento-maker","outfit","room-designer"]){
      await evaluate('setLibraryMode("child");openCard('+JSON.stringify(id)+')');
      assert.equal(await evaluate('!!document.querySelector("#detail [data-creation-grip]")&&getComputedStyle(document.querySelector("#detail [data-creation-grip]")).touchAction==="none"&&document.documentElement.scrollWidth<=innerWidth'),true);
      // Synthetic pointer events cover cancellation and the non-advancing choice semantics at all widths.
      const perform=(mode,kind="mouse")=>evaluate('(()=>{const b=document.querySelector("#detail [data-choice=\\\"1\\\"]"),grip=b.querySelector("[data-creation-grip]"),p=document.querySelector("#detail .pair-preview"),a=grip.getBoundingClientRect(),r=p.getBoundingClientRect(),x=a.left+a.width/2,y=a.top+a.height/2,send=(el,type,px,py)=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerId:97,isPrimary:true,pointerType:'+JSON.stringify(kind)+',button:0,clientX:px,clientY:py}));send(grip,"pointerdown",x,y);send(b,"pointermove",r.left+r.width/2,r.top+r.height/2);const visual=!!document.querySelector(".creation-drag-ghost")&&p.dataset.dropOver==="true";const mode='+JSON.stringify(mode)+';if(mode==="cancel")send(b,"pointercancel",x,y);else if(mode==="outside"){send(b,"pointerup",r.right+20,r.bottom+20);b.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,detail:1}));}else send(b,"pointerup",r.left+r.width/2,r.top+r.height/2);return visual&&!document.querySelector(".creation-drag-ghost")&&!document.querySelector("[data-drop-ready]");})()');
      assert.equal(await perform("cancel"),true);
      assert.equal(await evaluate('exchange.sent[0]===null&&exchange.step===0&&exchange.stage==="send"'),true);
      assert.equal(await perform("outside"),true);
      assert.equal(await evaluate('exchange.sent[0]===null'),true);
      assert.equal(await perform("accept",width<620?"touch":"mouse"),true);
      assert.equal(await evaluate('exchange.sent[0]===1&&exchange.step===0&&exchange.stage==="send"&&document.querySelector("#detail .pair-preview").dataset.liveParts==="1"'),true);
      await evaluate('document.querySelector("#detail [data-action=advance]").click()');
      assert.equal(await evaluate('exchange.stage==="handoff"&&!document.querySelector("[data-creation-grip]")&&!document.querySelector(".creation-drag-ghost")&&!document.querySelector("[data-owner=sender]")'),true);
      await evaluate('document.querySelector("#detail [data-action=advance]").click();document.querySelectorAll("#detail [data-choice]")[0].click()');
      assert.equal(await evaluate('exchange.received[0]===0&&exchange.sent[0]===1&&!!document.querySelector("[data-owner=receiver]")&&!document.querySelector("[data-owner=sender]")'),true);
      await evaluate('back()');
    }
  }
  // Real browser mouse input exercises pointer capture rather than only synthetic events.
  await call('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate('openCard("pizza-shop")');
  const dragPoints=await evaluate('(()=>{const a=document.querySelector("#detail [data-choice=\\\"1\\\"] [data-creation-grip]").getBoundingClientRect(),b=document.querySelector("#detail .pair-preview").getBoundingClientRect();return {x:Math.round(a.left+a.width/2),y:Math.round(a.top+a.height/2),tx:Math.round(b.left+b.width/2),ty:Math.round(b.top+b.height/2)};})()');
  await call('Input.dispatchMouseEvent',{type:'mousePressed',x:dragPoints.x,y:dragPoints.y,button:'left',buttons:1,clickCount:1});
  await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:dragPoints.tx,y:dragPoints.ty,button:'left',buttons:1});
  assert.equal(await evaluate('!!document.querySelector(".creation-drag-ghost")&&document.querySelector("#detail .pair-preview").dataset.dropOver==="true"'),true);
  await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:dragPoints.tx,y:dragPoints.ty,button:'left',buttons:0,clickCount:1});
  assert.equal(await evaluate('exchange.sent[0]===1&&exchange.stage==="send"&&!document.querySelector(".creation-drag-ghost")'),true);
  await evaluate('back()');
  // A23: independent free pizza studio; choose, place, replace, undo, finish and return.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");document.getElementById("studio-entry").click()');
    assert.equal(await evaluate('pizzaStudio!==null&&current===null&&document.querySelectorAll("#detail [data-studio-slot]").length===9&&document.querySelectorAll("#detail [data-studio-topping]").length===6&&document.documentElement.scrollWidth<=innerWidth&&document.querySelector("[data-studio-action=finish]").disabled'),true);
    await evaluate('document.querySelector("[data-studio-action=voice]").click();document.querySelector("[data-studio-value=basil-sauce]").click();document.querySelector("[data-studio-value=tomato]").click();document.querySelector("[data-studio-slot=\\\"0\\\"]").click();document.querySelector("[data-studio-slot=\\\"1\\\"]").click();document.querySelector("[data-studio-value=mushroom]").click();document.querySelector("[data-studio-slot=\\\"4\\\"]").click()');
    assert.equal(await evaluate('pizzaStudio.slots.filter(Boolean).length===3&&document.querySelectorAll("#detail [data-filled=true]").length===3&&document.querySelector("#detail .studio-pizza").dataset.sauce==="basil-sauce"'),true);
    await evaluate('document.querySelector("[data-studio-action=erase]").click();document.querySelector("[data-studio-slot=\\\"4\\\"]").click();document.querySelector("[data-studio-action=undo]").click();document.querySelector("[data-studio-action=finish]").click()');
    assert.equal(await evaluate('pizzaStudio.done&&document.querySelector("#detail .studio-summary").textContent.includes("two tomato slices and one mushroom")&&document.querySelectorAll("#detail .studio-spot:disabled").length===9&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("[data-studio-action=edit]").click();document.querySelector("[data-studio-action=clear]").click();document.querySelector("[data-studio-action=undo]").click()');
    assert.equal(await evaluate('!pizzaStudio.done&&pizzaStudio.slots.filter(Boolean).length===3'),true);
    if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"free-pizza-"+width+".png"),Buffer.from(shot.data,"base64"));}
    await evaluate('document.querySelector("[data-studio-action=exit]").click()');
    assert.equal(await evaluate('pizzaStudio===null&&document.activeElement.id==="studio-entry"&&!document.querySelector(".creation-drag-ghost")'),true);
  }
  // Real mouse drag onto one exact slot in the free studio.
  await call('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate('openPizzaStudio();document.querySelector("[data-studio-action=voice]").click()');
  const studioPoints=await evaluate('(()=>{const a=document.querySelector("[data-studio-topping=olive] .studio-grip").getBoundingClientRect(),b=document.querySelector("[data-studio-slot=\\\"4\\\"]").getBoundingClientRect();return {x:Math.round(a.left+a.width/2),y:Math.round(a.top+a.height/2),tx:Math.round(b.left+b.width/2),ty:Math.round(b.top+b.height/2)};})()');
  await call('Input.dispatchMouseEvent',{type:'mousePressed',x:studioPoints.x,y:studioPoints.y,button:'left',buttons:1,clickCount:1});
  await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:studioPoints.tx,y:studioPoints.ty,button:'left',buttons:1});
  assert.equal(await evaluate('!!document.querySelector(".creation-drag-ghost")&&document.querySelector("[data-studio-slot=\\\"4\\\"]").dataset.over==="true"'),true);
  await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:studioPoints.tx,y:studioPoints.ty,button:'left',buttons:0,clickCount:1});
  assert.equal(await evaluate('pizzaStudio.slots[4]==="olive"&&pizzaStudio.slots.filter(Boolean).length===1&&!document.querySelector(".creation-drag-ghost")'),true);
  await evaluate('exitPizzaStudio()');
  // A24: new independent studio modes and source-exact speech, four widths.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const [kind,first,second,expected,count] of [["parfait","vanilla","strawberry","two scoops of vanilla ice cream and one strawberry",6],["bento","riceball","chicken","two rice balls and one piece of chicken",9]]){
      await evaluate('setLibraryMode("child");document.getElementById("studio-entry-'+kind+'").click()');
      assert.equal(await evaluate('pizzaStudio.kind==="'+kind+'"&&document.querySelectorAll("#detail [data-studio-slot]").length===6&&document.querySelectorAll("#detail [data-studio-topping]").length==='+count+'&&document.querySelectorAll("#detail [data-studio-action=sauce]").length==='+ (kind==="parfait"?3:0)+'&&document.documentElement.scrollWidth<=innerWidth'),true);
      await evaluate('document.querySelector("[data-studio-action=voice]").click();document.querySelector("[data-studio-value='+first+']").click();document.querySelector("[data-studio-slot=\\\"0\\\"]").click();document.querySelector("[data-studio-slot=\\\"1\\\"]").click();document.querySelector("[data-studio-value='+second+']").click();document.querySelector("[data-studio-slot=\\\"5\\\"]").click()');
      assert.equal(await evaluate('pizzaStudio.slots.filter(Boolean).length===3&&document.querySelectorAll("#detail [data-filled=true]").length===3'),true);
      if(kind==="parfait")await evaluate('document.querySelector("[data-studio-value=berry-sauce]").click()');
      await evaluate('document.querySelector("[data-studio-action=finish]").click()');
      assert.equal(await evaluate('pizzaStudio.done&&document.querySelector("#detail .studio-summary").textContent.includes('+JSON.stringify(expected)+')&&document.querySelectorAll("#detail .studio-spot:disabled").length===6&&document.documentElement.scrollWidth<=innerWidth'),true);
      if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"free-"+kind+"-"+width+".png"),Buffer.from(shot.data,"base64"));}
      await evaluate('document.querySelector("[data-studio-action=new]").click()');
      assert.equal(await evaluate('pizzaStudio.kind==="'+kind+'"&&pizzaStudio.slots.every(x=>x===null)&&pizzaStudio.voice===false'),true);
      await evaluate('document.querySelector("[data-studio-action=exit]").click()');
      assert.equal(await evaluate('pizzaStudio===null&&document.activeElement.id==="studio-entry-'+kind+'"'),true);
    }
  }
  // A25: clothing category restrictions and room placement remain readable at all four widths.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");document.getElementById("studio-entry-dress").click()');
    assert.equal(await evaluate('pizzaStudio.kind==="dress"&&document.querySelectorAll("[data-studio-slot]").length===4&&document.querySelectorAll("[data-studio-topping]").length===12&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("[data-studio-action=voice]").click();document.querySelector("[data-studio-value=shirt-red]").click();document.querySelector("[data-studio-slot=\\\"0\\\"]").click()');
    assert.equal(await evaluate('pizzaStudio.slots.every(x=>x===null)&&document.querySelector("[data-studio-slot=\\\"0\\\"]").dataset.invalid==="true"'),true);
    await evaluate('document.querySelector("[data-studio-slot=\\\"1\\\"]").click();document.querySelector("[data-studio-value=jeans]").click();document.querySelector("[data-studio-slot=\\\"2\\\"]").click();document.querySelector("[data-studio-value=sneakers]").click();document.querySelector("[data-studio-slot=\\\"3\\\"]").click();document.querySelector("[data-studio-action=finish]").click()');
    assert.equal(await evaluate('pizzaStudio.done&&document.querySelector("#detail .studio-summary").textContent.includes("My character is wearing a red T-shirt.")&&document.querySelector("#detail .studio-summary").textContent.includes("My character is wearing jeans.")&&document.querySelectorAll("#detail [data-filled=true]").length===3&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('exitPizzaStudio();document.getElementById("studio-entry-room").click();document.querySelector("[data-studio-action=voice]").click();document.querySelector("[data-studio-slot=\\\"0\\\"]").click();document.querySelector("[data-studio-value=chair]").click();document.querySelector("[data-studio-slot=\\\"4\\\"]").click();document.querySelector("[data-studio-action=finish]").click()');
    assert.equal(await evaluate('pizzaStudio.kind==="room"&&pizzaStudio.done&&document.querySelectorAll("[data-studio-slot]").length===9&&document.querySelectorAll("[data-filled=true]").length===2&&document.querySelector("#detail .studio-summary").textContent.includes("There is a bed in the top left corner.")&&document.querySelector("#detail .studio-summary").textContent.includes("There is a chair in the center.")&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('exitPizzaStudio()');
    assert.equal(await evaluate('pizzaStudio===null&&document.activeElement.id==="studio-entry-room"'),true);
  }
  // A26: direct visual controls and exact character parts for each type at all four widths.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const kind of ["robot","monster","pet"]){
      await evaluate('setLibraryMode("child");document.getElementById("studio-entry-'+kind+'").click()');
      assert.equal(await evaluate('pizzaStudio.kind==="'+kind+'"&&document.querySelectorAll(".character-group").length===5&&document.querySelector("[data-studio-action=finish]").disabled&&document.documentElement.scrollWidth<=innerWidth'),true);
      await evaluate('document.querySelector("[data-studio-action=voice]").click()');
      for(const id of ["color-blue","shape-square","eye-3",kind==="pet"?"ear-2":"arm-4","leg-4"]){
        await evaluate('document.querySelector("[data-studio-value='+id+']").click()');
      }
      assert.equal(await evaluate('studioReady(pizzaStudio)&&document.querySelector(".character-stage").dataset.color==="blue"&&document.querySelector(".character-body").dataset.shape==="square"&&document.querySelectorAll("[data-character-part=eye]").length===3&&document.querySelectorAll("[data-character-part=leg]").length===4&&document.querySelectorAll("[data-character-part='+(kind==="pet"?"ear":"arm")+']").length==='+ (kind==="pet"?2:4)+'&&document.querySelectorAll(".character-progress [data-selected=true]").length===5&&document.documentElement.scrollWidth<=innerWidth'),true);
      await evaluate('document.querySelector("[data-studio-action=finish]").click()');
      assert.equal(await evaluate('pizzaStudio.done&&document.querySelector(".studio-summary").textContent.includes("It has three eyes.")&&document.querySelector(".studio-summary").textContent.includes("It has four legs.")&&document.querySelector(".studio-summary").textContent.includes('+JSON.stringify(kind==="pet"?"It has two ears.":"It has four arms.")+')'),true);
      if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"character-"+kind+"-"+width+".png"),Buffer.from(shot.data,"base64"));}
      await evaluate('document.querySelector("[data-studio-action=edit]").click();document.querySelector("[data-studio-action=undo]").click()');
      assert.equal(await evaluate('!pizzaStudio.done&&!studioReady(pizzaStudio)&&document.querySelectorAll("[data-character-part=leg]").length===0&&document.querySelector("[data-studio-action=finish]").disabled'),true);
      await evaluate('exitPizzaStudio()');
      assert.equal(await evaluate('pizzaStudio===null&&document.activeElement.id==="studio-entry-'+kind+'"'),true);
    }
  }
  // A27: categorized entrance, live preview and read-only presentation for all eight studios.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child")');
    assert.equal(await evaluate('document.querySelectorAll(".studio-gallery-group").length===3&&document.querySelectorAll(".studio-gallery-grid [data-studio-action=open]").length===8&&document.documentElement.scrollWidth<=innerWidth'),true);
    for(const kind of Object.keys({pizza:1,parfait:1,bento:1,dress:1,room:1,robot:1,monster:1,pet:1})){
      await evaluate('openPizzaStudio('+JSON.stringify(kind)+');pizzaStudio.voice=false;(()=>{const p27Spec=studioSpec(pizzaStudio.kind);for(let i=0;i<p27Spec.count;i++){const o=p27Spec.toppings.find(o=>!Number.isInteger(o.slot)||o.slot===i);pizzaStudioEdit(pizzaStudio,"select",o.id);pizzaStudioEdit(pizzaStudio,"place",i);}pizzaStudioEdit(pizzaStudio,"finish");renderPizzaStudio(true);window.p27Snapshot=JSON.stringify(pizzaStudio);})()');
      await evaluate('document.querySelector("[data-studio-action=present]").click()');
      assert.equal(await evaluate('document.querySelector(".presentation-line").textContent===pizzaStudioSpeech(pizzaStudio)[0]&&document.querySelector("[data-studio-action=present-prev]").disabled&&document.querySelector(".studio-board-panel")!==null&&document.documentElement.scrollWidth<=innerWidth'),true);
      await evaluate('document.querySelector("[data-studio-action=present-hide]").click()');
      assert.equal(await evaluate('document.querySelector(".presentation-line").dataset.hidden==="true"&&!document.querySelector(".presentation-line").textContent.includes(pizzaStudioSpeech(pizzaStudio)[0])&&document.querySelector(".presentation-controls [data-say]").dataset.say===pizzaStudioSpeech(pizzaStudio)[0]'),true);
      await evaluate('document.querySelector("[data-studio-action=present-next]").click()');
      assert.equal(await evaluate('studioPresentation.index===1&&document.querySelector(".presentation-line").dataset.hidden==="true"&&document.querySelector(".presentation-controls [data-say]").dataset.say===pizzaStudioSpeech(pizzaStudio)[1]'),true);
      await evaluate('document.querySelector("[data-studio-action=present-hide]").click();document.querySelector("[data-studio-action=present-prev]").click()');
      assert.equal(await evaluate('document.querySelector(".presentation-line").textContent===pizzaStudioSpeech(pizzaStudio)[0]&&JSON.stringify(pizzaStudio)===window.p27Snapshot'),true);
      if(kind==="robot"&&(width===390||width===768)){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"studio-presentation-"+width+".png"),Buffer.from(shot.data,"base64"));}
      await evaluate('document.querySelector(".presentation-back").click()');
      assert.equal(await evaluate('studioPresentation===null&&document.querySelector("[data-studio-action=present]")&&JSON.stringify(pizzaStudio)===window.p27Snapshot'),true);
      await evaluate('exitPizzaStudio()');
    }
    await evaluate('setLibraryMode("teacher")');
    assert.equal(await evaluate('getComputedStyle(document.querySelector(".studio-entries")).display==="none"'),true);
  }
  await evaluate('setLibraryMode("child");openPizzaStudio("robot");pizzaStudio.voice=false;document.querySelector("[data-studio-value=color-blue]").click()');
  assert.equal(await evaluate('document.querySelector(".character-figure").dataset.reaction==="true"'),true);
  await call('Emulation.setEmulatedMedia',{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".character-figure")).animationName==="none"'),true);
  await call('Emulation.setEmulatedMedia',{features:[]});
  await evaluate('exitPizzaStudio()');
  // A28: private handoffs and oral reconstruction use only the listener's editor.
  const exchangeFixtures={
    pizza:{slots:['tomato','mushroom',null,null,null,null,null,null,'tomato'],sauce:'basil-sauce'},
    parfait:{slots:['vanilla',null,'chocolate',null,null,'strawberry'],sauce:'berry-sauce'},
    bento:{slots:['riceball','chicken',null,'chicken',null,'broccoli']},
    dress:{slots:['cap','shirt-red',null,'sneakers']},
    room:{slots:['bed',null,null,null,'chair',null,null,null,'lamp']},
    robot:{slots:['color-blue','shape-square','eye-3','arm-0','leg-0']},
    monster:{slots:['color-green','shape-oval','eye-1','arm-4','leg-2']},
    pet:{slots:['color-purple','shape-circle','eye-2','ear-3','leg-4']}
  };
  const exchangeClick=async action=>evaluate('document.querySelector('+JSON.stringify('#detail [data-studio-action="'+action+'"]')+').click()');
  const exchangeStage=async stage=>{
    assert.equal(await evaluate('studioExchange.stage==='+JSON.stringify(stage)+'&&document.querySelector("#detail [data-studio-exchange]").dataset.studioExchange==='+JSON.stringify(stage)+'&&JSON.stringify(pizzaStudio)===window.a28Source&&JSON.stringify([Object.entries(localStorage).sort(),Object.entries(sessionStorage).sort()])===window.a28Storage&&document.documentElement.scrollWidth<=innerWidth'),true,'exchange stage '+stage);
  };
  const exchangePrivate=async()=>{
    assert.equal(await evaluate('!document.querySelector("#detail [data-exchange-work=target], #detail .studio-summary, #detail .studio-sentence, #detail .studio-presentation, #detail .studio-exchange-cue, #detail .studio-exchange-review")&&[...document.querySelectorAll("#detail [data-say]")].every(b=>b.dataset.say==="One more time, please.")'),true,'target is absent from listener DOM and audio');
  };
  const exchangeHandoff=async stage=>{
    await exchangeStage(stage);
    assert.equal(await evaluate('!document.querySelector("#detail [data-exchange-work], #detail .studio-board-panel, #detail [data-studio-slot], #detail [data-studio-topping], #detail [data-say], #detail .studio-summary, #detail .studio-sentence, #detail .studio-presentation, #detail .studio-exchange-cue, #detail .studio-exchange-review")'),true,'handoff contains no work, choices or target audio');
  };
  const exchangeScreenshot=async(kind,stage,width)=>{
    if(['pizza','robot'].includes(kind)&&[390,768].includes(width)){
      const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
      fs.writeFileSync(path.join(screenshots,'studio-exchange-'+kind+'-'+stage+'-'+width+'.png'),Buffer.from(shot.data,'base64'));
    }
  };
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const [kind,fixture] of Object.entries(exchangeFixtures)){
      // Only prepare the sender fixture through the model. Every listener change uses actual controls.
      await evaluate('setLibraryMode("child");openPizzaStudio('+JSON.stringify(kind)+');pizzaStudio.voice=false;(()=>{const fixture='+JSON.stringify(fixture)+';fixture.slots.forEach((id,index)=>{if(id!==null){pizzaStudioEdit(pizzaStudio,"select",id);pizzaStudioEdit(pizzaStudio,"place",index);}});if(fixture.sauce)pizzaStudioEdit(pizzaStudio,"sauce",fixture.sauce);pizzaStudioEdit(pizzaStudio,"finish");renderPizzaStudio(true);window.a28Source=JSON.stringify(pizzaStudio);window.a28Storage=JSON.stringify([Object.entries(localStorage).sort(),Object.entries(sessionStorage).sort()]);})()');
      await exchangeClick('exchange-start');
      await exchangeStage('sender');
      assert.equal(await evaluate('studioExchange.target!==pizzaStudio&&studioExchange.target.slots!==pizzaStudio.slots&&studioExchange.receiver.slots.every(id=>id===null)&&!!document.querySelector("#detail [data-exchange-work=target]")&&!document.querySelector("#detail [data-exchange-work=receiver]")'),true,'independent sender target and empty receiver');
      // Closing the sender view returns the untouched completed work, then starts a new exchange.
      await exchangeClick('exchange-close');
      assert.equal(await evaluate('studioExchange===null&&studioExchangeReading===null&&JSON.stringify(pizzaStudio)===window.a28Source&&!!document.querySelector("#detail [data-studio-action=exchange-start]")'),true,'sender close restores source');
      await exchangeClick('exchange-start');
      // A29: each cue is one immutable statement, with bounded navigation and no autoplay.
      assert.equal(await evaluate('studioExchangeReading.state===studioExchange&&studioExchangeReading.cueIndex===0&&studioExchangeReading.hideEnglish===false'),true,'new exchange resets reading state');
      const cueTotal=await evaluate('studioExchangePrompt(studioExchange,0).total');
      const readingSnapshot=await evaluate('JSON.stringify([pizzaStudio,studioExchange.target,studioExchange.receiver,Object.entries(localStorage).sort(),Object.entries(sessionStorage).sort()])');
      for(let cueIndex=0;cueIndex<cueTotal;cueIndex++){
        assert.equal(await evaluate('(()=>{const p=studioExchangePrompt(studioExchange,'+cueIndex+');return document.querySelector(".studio-exchange-cue").dataset.cueKey===p.key&&document.querySelector(".studio-cue-line").textContent===p.line&&document.querySelector(".studio-cue-label").textContent===p.label&&document.querySelector(".studio-cue-count").textContent.includes(String(p.index+1))&&document.querySelector(".studio-cue-count").textContent.includes(String(p.total))&&document.querySelector("[data-studio-action=exchange-cue-prev]").disabled===!p.hasPrevious&&document.querySelector("[data-studio-action=exchange-cue-next]").disabled===!p.hasNext&&document.querySelector("[data-cue-audio]").dataset.say===p.line&&document.querySelectorAll("[data-cue-audio]").length===1&&document.documentElement.scrollWidth<=innerWidth;})()'),true,'cue content '+kind+' '+cueIndex+' at '+width);
        if(cueIndex+1<cueTotal){await exchangeClick('exchange-cue-next');assert.equal(await evaluate('document.activeElement===document.querySelector(".studio-cue-line")'),true,'next focuses current statement');}
      }
      for(let cueIndex=cueTotal-1;cueIndex>1;cueIndex--)await exchangeClick('exchange-cue-prev');
      assert.equal(await evaluate('studioExchangeReading.cueIndex===1'),true);
      await exchangeClick('exchange-cue-toggle');
      assert.equal(await evaluate('(()=>{const p=studioExchangePrompt(studioExchange,1),line=document.querySelector(".studio-cue-line"),audio=document.querySelector("[data-cue-audio]");return line.dataset.hidden==="true"&&!line.textContent.includes(p.line)&&!line.hasAttribute("lang")&&audio.dataset.say===p.line&&!audio.getAttribute("aria-label").includes(p.line)&&document.activeElement===document.querySelector("[data-studio-action=exchange-cue-toggle]");})()'),true,'hidden cue keeps optional model sound without exposing English in text/aria');
      await exchangeClick('exchange-cue-prev');
      assert.equal(await evaluate('studioExchangeReading.cueIndex===0&&document.querySelector(".studio-cue-line").dataset.hidden==="true"&&document.querySelector("[data-studio-action=exchange-cue-prev]").disabled'),true);
      // One native keyboard activation also uses the same action path.
      await evaluate('document.querySelector("[data-studio-action=exchange-cue-next]").focus()');
      await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
      await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
      assert.equal(await evaluate('studioExchangeReading.cueIndex===1&&document.activeElement===document.querySelector(".studio-cue-line")'),true,'keyboard advances cue');
      assert.equal(await evaluate('JSON.stringify([pizzaStudio,studioExchange.target,studioExchange.receiver,Object.entries(localStorage).sort(),Object.entries(sessionStorage).sort()])'),readingSnapshot,'cue navigation and visibility do not change works or storage');
      if(['pizza','robot'].includes(kind)&&[390,768].includes(width)){
        await exchangeClick('exchange-cue-toggle');
        await evaluate('document.querySelector(".studio-exchange-cue").scrollIntoView({block:"center"})');
        const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
        fs.writeFileSync(path.join(screenshots,'studio-cue-'+kind+'-'+width+'.png'),Buffer.from(shot.data,'base64'));
        await exchangeClick('exchange-cue-toggle');
      }
      await exchangeScreenshot(kind,'sender',width);
      await exchangeClick('exchange-hide');
      await exchangeHandoff('handoff-listener');
      await exchangeClick('exchange-ready-listener');
      await exchangeStage('listener');
      await exchangePrivate();
      assert.equal(await evaluate('!!document.querySelector("#detail [data-exchange-work=receiver]")&&document.querySelector("#detail [data-studio-action=exchange-check]").disabled'),true,'incomplete listener cannot reveal');
      // Asking again passes the device through a second private handoff before showing the target.
      await exchangeClick('exchange-sender');
      await exchangeHandoff('handoff-sender');
      await exchangeClick('exchange-ready-sender');
      await exchangeStage('sender');
      assert.equal(await evaluate('!!document.querySelector("#detail [data-exchange-work=target]")&&studioExchange.receiver.slots.every(id=>id===null)'),true);
      assert.equal(await evaluate('studioExchangeReading.state===studioExchange&&studioExchangeReading.cueIndex===1&&studioExchangeReading.hideEnglish===true&&document.querySelector(".studio-cue-line").dataset.hidden==="true"&&document.querySelector("[data-cue-audio]").dataset.say===studioExchangePrompt(studioExchange,1).line'),true,'sender resumes the same cue after asking again');
      await exchangeClick('exchange-hide');
      await exchangeHandoff('handoff-listener');
      await exchangeClick('exchange-ready-listener');
      await evaluate('if(studioExchange.receiver.voice)document.querySelector("#detail [data-studio-action=voice]").click()');
      if(fixture.sauce)await evaluate('document.querySelector('+JSON.stringify('#detail [data-studio-action="sauce"][data-studio-value="'+fixture.sauce+'"]')+').click()');
      const listenerSlots=['pizza','parfait','bento'].includes(kind)?fixture.slots.slice().reverse():fixture.slots.slice();
      if(kind==='room'){listenerSlots[2]=listenerSlots[0];listenerSlots[0]=null;}
      for(const [index,id] of listenerSlots.entries()){
        if(id===null)continue;
        if(['robot','monster','pet'].includes(kind)){
          await evaluate('document.querySelector('+JSON.stringify('#detail [data-studio-action="character"][data-studio-value="'+id+'"]')+').click()');
        }else{
          await evaluate('document.querySelector('+JSON.stringify('#detail [data-studio-action="select"][data-studio-value="'+id+'"]')+').click();[...document.querySelectorAll("#detail [data-studio-slot]")].find(b=>Number(b.dataset.studioSlot)==='+index+').click()');
        }
      }
      await exchangeStage('listener');
      await exchangePrivate();
      assert.deepEqual(await evaluate('studioExchange.receiver.slots'),listenerSlots,'listener controls build the intended work');
      assert.equal(await evaluate('!document.querySelector("#detail [data-studio-action=exchange-check]").disabled&&JSON.stringify(pizzaStudio)===window.a28Source'),true);
      if(kind==='robot')assert.equal(await evaluate('document.querySelectorAll("#detail [data-character-part=arm], #detail [data-character-part=leg]").length===0&&studioReady(studioExchange.receiver)'),true,'zero parts are complete selections');
      await exchangeScreenshot(kind,'listener',width);
      await exchangeClick('exchange-check');
      await exchangeStage('result');
      assert.equal(await evaluate('document.querySelector("#detail .studio-exchange-result").dataset.equal'),String(kind!=='room'),'semantic comparison for '+kind);
      assert.equal(await evaluate('document.querySelectorAll("#detail [data-exchange-work=target]").length===1&&document.querySelectorAll("#detail [data-exchange-work=receiver]").length===1'),true,'both works are revealed once');
      // A29: comparison lines describe each side and filters keep the review open/focused.
      assert.equal(await evaluate('studioExchangeReading.reviewFilter==='+(kind==='room'?'"differences"':'"all"')+'&&document.querySelector(".studio-exchange-details").open==='+String(kind==='room')),true,'review starts on the useful result state');
      await evaluate('if(!document.querySelector(".studio-exchange-details").open)document.querySelector(".studio-exchange-details>summary").click()');
      const reviewSnapshot=await evaluate('JSON.stringify([pizzaStudio,studioExchange.target,studioExchange.receiver,Object.entries(localStorage).sort(),Object.entries(sessionStorage).sort()])');
      await exchangeClick('exchange-review-all');
      assert.equal(await evaluate('document.querySelector(".studio-exchange-details").open&&document.querySelector("[data-studio-action=exchange-review-all]").getAttribute("aria-pressed")==="true"&&document.activeElement===document.querySelector("[data-studio-action=exchange-review-all]")&&document.querySelectorAll(".studio-exchange-checks [data-review-key]").length===studioExchangeReview(studioExchange,false).length'),true,'all filter preserves open review and focus');
      assert.equal(await evaluate('studioExchangeReview(studioExchange,false).every(item=>{const row=[...document.querySelectorAll(".studio-exchange-checks [data-review-key]")].find(r=>r.dataset.reviewKey===item.key);return row&&["expected","actual"].every(side=>{const area=row.querySelector("[data-review-side="+side+"]"),line=item[side+"Line"],text=area?.querySelector(".studio-review-sentence"),audio=area?.querySelector("[data-say]");return line?text?.textContent===line&&text.lang==="en"&&audio?.dataset.say===line:!!area?.querySelector(".studio-review-empty")&&!text&&!audio;});})'),true,'review English/audio correspond to actual work and empty sides have no invented audio');
      await exchangeClick('exchange-review-differences');
      assert.equal(await evaluate('document.querySelector(".studio-exchange-details").open&&document.querySelector("[data-studio-action=exchange-review-differences]").getAttribute("aria-pressed")==="true"&&document.activeElement===document.querySelector("[data-studio-action=exchange-review-differences]")&&document.querySelectorAll(".studio-exchange-checks [data-review-key]").length===studioExchangeReview(studioExchange,true).length&&document.documentElement.scrollWidth<=innerWidth'),true,'differences filter is accessible and bounded');
      if(kind!=='room')assert.equal(await evaluate('!!document.querySelector(".studio-review-empty-state")&&document.querySelector(".studio-review-empty-state").getAttribute("role")==="status"'),true,'equal works show a clear no-differences state');
      assert.equal(await evaluate('JSON.stringify([pizzaStudio,studioExchange.target,studioExchange.receiver,Object.entries(localStorage).sort(),Object.entries(sessionStorage).sort()])'),reviewSnapshot,'review filtering does not mutate works or storage');
      if(['pizza','robot','room'].includes(kind)&&[390,768].includes(width)){
        if(kind!=='room')await exchangeClick('exchange-review-all');
        await evaluate('document.querySelector(".studio-exchange-review").scrollIntoView({block:"start"})');
        const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
        fs.writeFileSync(path.join(screenshots,'studio-review-'+kind+'-'+width+'.png'),Buffer.from(shot.data,'base64'));
      }
      await exchangeClick('exchange-review-all');
      if(kind==='room'){
        assert.equal(await evaluate('document.querySelectorAll("#detail [data-match=false]").length===2'),true,'room mismatch is position-sensitive');
        await exchangeClick('exchange-retry');
        await exchangeHandoff('handoff-listener');
        assert.deepEqual(await evaluate('studioExchange.receiver.slots'),listenerSlots,'retry keeps listener work');
        await exchangeClick('exchange-ready-listener');
        await exchangePrivate();
        await exchangeClick('erase');
        await evaluate('[...document.querySelectorAll("#detail [data-studio-slot]")].find(b=>Number(b.dataset.studioSlot)===2).click();document.querySelector("#detail [data-studio-action=select][data-studio-value=bed]").click();[...document.querySelectorAll("#detail [data-studio-slot]")].find(b=>Number(b.dataset.studioSlot)===0).click()');
        await exchangeClick('exchange-check');
        await exchangeStage('result');
      }
      assert.equal(await evaluate('document.querySelector("#detail .studio-exchange-result").dataset.equal==="true"&&document.querySelectorAll("#detail [data-match=false]").length===0&&document.querySelectorAll("#detail [data-match=true]").length>0'),true,'all stated features match');
      await exchangeScreenshot(kind,'result',width);
      await exchangeClick('exchange-close');
      assert.equal(await evaluate('studioExchange===null&&studioExchangeReading===null&&JSON.stringify(pizzaStudio)===window.a28Source&&!!document.querySelector("#detail [data-studio-action=exchange-start]")&&JSON.stringify([Object.entries(localStorage).sort(),Object.entries(sessionStorage).sort()])===window.a28Storage'),true,'exchange leaves source and saved records unchanged');
      await exchangeClick('exchange-start');
      await exchangeClick('exchange-hide');
      await exchangeClick('exit');
      assert.equal(await evaluate('studioExchange===null&&studioExchangeReading===null&&pizzaStudio===null&&document.getElementById("detail").innerHTML===""&&document.activeElement.id==='+JSON.stringify(kind==='pizza'?'studio-entry':'studio-entry-'+kind)),true,'exit clears exchange and restores gallery focus');
    }
  }
  // A29: mismatches teach the specific difference, including absence and character zero.
  const reviewCases=[
    {kind:'pizza',receiver:['mushroom','olive',null,null,null,null,null,null,null],lines:{tomato:['It has two tomato slices.','It has no tomato slices.'],olive:['It has no olives.','It has one olive.'],sauce:['It has basil sauce.','It has tomato sauce.']}},
    {kind:'robot',receiver:['color-blue','shape-square','eye-3','arm-2','leg-2'],lines:{'slot-3':['It has no arms.','It has two arms.'],'slot-4':['It has no legs.','It has two legs.']}},
    {kind:'dress',receiver:['cap','shirt-red','jeans',null],lines:{'slot-2':[null,'My character is wearing jeans.'],'slot-3':['My character is wearing sneakers.',null]}}
  ];
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    for(const sample of reviewCases){
      await evaluate('openPizzaStudio('+JSON.stringify(sample.kind)+');pizzaStudio.voice=false;(()=>{const fixture='+JSON.stringify(exchangeFixtures[sample.kind])+';fixture.slots.forEach((id,index)=>{if(id!==null){pizzaStudioEdit(pizzaStudio,"select",id);pizzaStudioEdit(pizzaStudio,"place",index);}});if(fixture.sauce)pizzaStudioEdit(pizzaStudio,"sauce",fixture.sauce);pizzaStudioEdit(pizzaStudio,"finish");renderPizzaStudio(true);})()');
      await exchangeClick('exchange-start');
      await exchangeClick('exchange-hide');
      await exchangeClick('exchange-ready-listener');
      await evaluate('(()=>{const slots='+JSON.stringify(sample.receiver)+';slots.forEach((id,index)=>{if(id!==null){studioExchangeEdit(studioExchange,"select",id);studioExchangeEdit(studioExchange,"place",index);}});renderPizzaStudio();})()');
      await exchangeClick('exchange-check');
      assert.equal(await evaluate('document.querySelector(".studio-exchange-details").open&&studioExchangeReading.reviewFilter==="differences"&&document.querySelectorAll(".studio-exchange-checks [data-match=true]").length===0&&document.documentElement.scrollWidth<=innerWidth'),true,'mismatch review is open and focused on differences');
      for(const [key,lines] of Object.entries(sample.lines)){
        assert.equal(await evaluate('(()=>{const row=[...document.querySelectorAll("[data-review-key]")].find(r=>r.dataset.reviewKey==='+JSON.stringify(key)+'),lines='+JSON.stringify(lines)+';return !!row&&["expected","actual"].every((side,index)=>{const area=row.querySelector("[data-review-side="+side+"]"),line=area.querySelector(".studio-review-sentence"),audio=area.querySelector("[data-say]");return lines[index]===null?!!area.querySelector(".studio-review-empty")&&!line&&!audio:line?.textContent===lines[index]&&audio?.dataset.say===lines[index];});})()'),true,'specific spoken contrast '+sample.kind+' '+key);
      }
      if(sample.kind==='pizza'&&[390,768].includes(width)){
        await evaluate('document.querySelector(".studio-exchange-review").scrollIntoView({block:"start"})');
        const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
        fs.writeFileSync(path.join(screenshots,'studio-review-differences-'+width+'.png'),Buffer.from(shot.data,'base64'));
      }
      await evaluate('openCard("town-guide")');
      assert.equal(await evaluate('studioExchange===null&&studioExchangeReading===null&&!document.querySelector(".studio-exchange-cue, .studio-exchange-review")'),true,'opening a different activity clears reading state');
      await evaluate('back()');
    }
  }
  // Visible robot motion, blocked moves and shop basket updates at four widths.
  for(const width of [320,390,768,1280]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<620});
    await evaluate('setLibraryMode("child");openCard("town-guide");document.querySelector("#detail [data-route-target]").click();document.querySelector("#detail [data-route-action=hide]").click();document.querySelector("#detail [data-route-action=pass]").click()');
    await evaluate('document.querySelector("#detail [data-route-command=straight]").click()');
    assert.equal(await evaluate('routeGame.p.x===2&&routeGame.p.y===3&&document.querySelector("#detail .route-robot").dataset.motion==="move"&&document.querySelector("#detail .route-cell.occupied").dataset.routeCell===routeKey(routeGame.p)&&document.querySelector("#detail [data-last-command]").dataset.lastCommand==="straight"&&!document.querySelector("#detail [data-secret-guide]")'),true);
    await evaluate('document.querySelector("#detail [data-route-command=right]").click();document.querySelector("#detail [data-route-command=straight]").click()');
    assert.equal(await evaluate('routeGame.p.x===3&&routeGame.p.y===3&&routeGame.p.dir===1'),true);
    await evaluate('document.querySelector("#detail [data-route-command=straight]").click()');
    assert.equal(await evaluate('routeGame.p.x===3&&routeGame.p.y===3&&!!document.querySelector("#detail [data-route-blocked=true]")&&document.querySelector("#detail .route-robot").dataset.motion==="blocked"&&document.documentElement.scrollWidth<=innerWidth'),true);
    await evaluate('document.querySelector("#detail [data-route-command=left]").click()');
    assert.equal(await evaluate('routeGame.p.dir===0&&document.querySelector("#detail .route-robot").dataset.motion==="turn"&&document.querySelector("#detail .route-robot").dataset.heading==="0"'),true);
    if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"route-motion-"+width+".png"),Buffer.from(shot.data,"base64"));}
    await evaluate('back();openCard("fruit-market")');
    assert.equal(await evaluate('document.querySelectorAll("#detail .basket-empty-slot").length===2&&document.querySelector("#detail .wallet-meter").value===500&&document.querySelector("#detail .shop-dashboard").getBoundingClientRect().top<document.querySelector("#detail .shop-shelf").getBoundingClientRect().top'),true);
    for(let i=0;i<2;i++){
      await evaluate('document.querySelector("#detail [data-shop-item]:not(:disabled)").click();document.querySelector("#detail [data-shop-action=to-clerk]").click();document.querySelector("#detail [data-shop-action=pass]").click();document.querySelector("#detail [data-shop-price=\\"200\\"]").click();document.querySelector("#detail [data-shop-action=hide]").click();document.querySelector("#detail [data-shop-action=pass]").click();document.querySelector("#detail [data-shop-guess=\\"200\\"]").click();document.querySelector("#detail [data-shop-action=check]").click();document.querySelector("#detail [data-shop-action=buy]").click()');
      assert.equal(await evaluate('document.querySelectorAll("#detail [data-basket-item]").length==='+ (i+1)+'&&document.querySelectorAll("#detail .basket-empty-slot").length==='+ (1-i)+'&&document.querySelector("#detail .wallet-meter").value==='+ (500-200*(i+1))+'&&document.querySelectorAll("#detail [data-just-added=true]").length===1&&document.documentElement.scrollWidth<=innerWidth'),true);
    }
    if(width===390||width===768){const shot=await call("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(path.join(screenshots,"shop-basket-"+width+".png"),Buffer.from(shot.data,"base64"));}
    await evaluate('document.querySelector("#detail [data-shop-action=finish]").click();document.querySelector("#detail [data-shop-action=swap]").click()');
    assert.equal(await evaluate('shopGame.basket.length===0&&document.querySelectorAll("#detail .basket-empty-slot").length===2&&document.querySelector("#detail .wallet-meter").value===500&&!document.querySelector("#detail [data-just-added]")'),true);
    await evaluate('back()');
  }
  await call("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  await evaluate('openCard("town-guide");document.querySelector("#detail [data-route-target]").click();document.querySelector("#detail [data-route-action=hide]").click();document.querySelector("#detail [data-route-action=pass]").click();document.querySelector("#detail [data-route-command=straight]").click()');
  assert.equal(await evaluate('routeGame.p.y===3&&document.querySelector("#detail .route-robot").getAnimations().length===0'),true);
  await evaluate('back()');
  await call("Emulation.setEmulatedMedia",{features:[]});
  await call('Page.navigate',{url:siteUrl});
  await until('document.readyState==="complete" && typeof ui!=="undefined"');
  assert.equal(await evaluate('document.querySelector("h1").textContent'), '星間通信局');
  assert.equal(errors.length, 0, errors.join('\n'));
  console.log(JSON.stringify({ passed: true, layouts, decodedAudio: audio.length, flows: ['keyboard focus', 'shopping conversation', 'star dialog', 'teacher settings', 'import preview and validation', 'single-flight gacha', 'scene mastery', 'reload persistence', 'younger grade', 'four-department mission', 'personal pair conversation', 'unified review', 'lesson pack save and share', 'profile switching', 'classroom batch import', 'print cards', 'audio replacement and persistence', 'shared lesson confirmation', 'offline reload'], screenshots }, null, 2));
} finally {
  if (socket?.readyState === WebSocket.OPEN) await closeBrowser?.().catch(() => {});
  socket?.close();
  if (chrome.exitCode === null) chrome.kill();
  if (server) await new Promise(resolve => server.close(resolve));
}
