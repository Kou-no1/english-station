/* Standalone A35 skills practice. All answers and drafts stay in memory for this page only. */
(function (root) {
  "use strict";
  const data = root.StationSkillsData;
  if (!data) return;
  const kinds = ["listening", "reading", "writing", "speaking"];
  const labels = {listening:"聞く",reading:"読む",writing:"書く",speaking:"話す"};
  const colors = {listening:["#16636c","#e7f2ee"],reading:["#295f93","#eaf1f8"],writing:["#a34325","#faf0e8"],speaking:["#70478b","#f3edf7"]};
  const descriptions = {listening:"音から大事なことをつかむ",reading:"短い文から情報を探す",writing:"考えを文にして伝える",speaking:"一文から声に出して伝える"};
  const icons = {
    listening:'<path d="M5 17v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="15" width="5" height="10" rx="2"/><rect x="20" y="15" width="5" height="10" rx="2"/><path d="M22 25c0 3-4 3-8 3"/>',
    reading:'<path d="M15 8c-4-3-8-3-12-1v18c4-2 8-2 12 1 4-3 8-3 12-1V7c-4-2-8-2-12 1Z"/><path d="M15 8v18M7 11h4m-4 5h4m8-5h4m-4 5h4"/>',
    writing:'<path d="m20 4 6 6-15 15-8 2 2-8Z"/><path d="m17 7 6 6M5 19l6 6"/>',
    speaking:'<path d="M4 5h22v16H14l-7 6v-6H4Z"/><path d="M9 10h12M9 15h8"/>'
  };
  const countWords = value => (String(value || "").match(/[A-Za-z0-9]+(?:['’\-][A-Za-z0-9]+)*/g) || []).length;
  const isAnswer = (question,index) => Number.isInteger(index) && index >= 0 && index < question.choices.length && index === question.answer;
  const tasksFor = (kind,grade) => kinds.includes(kind) ? data[kind].filter(task => task.grade === String(grade)) : [];
  const findTask = id => kinds.flatMap(kind => data[kind]).find(task => task.id === id) || null;
  const wordStatus = (text,range) => { const count=countWords(text);return {count,inRange:count>=range[0]&&count<=range[1],below:count<range[0],above:count>range[1]}; };
  const englishVoice = voices => Array.from(voices || []).find(voice => voice.localService === true && /^en(?:[-_]|$)/i.test(voice.lang || "")) || null;
  const audioText = task => task.lines ? task.lines.map(line=>line.text).join("\n\n") + "\n\n" + task.question : task.passage || "";
  root.StationSkills = Object.freeze({countWords,isAnswer,tasksFor,findTask,wordStatus,englishVoice,audioText});
  if (!root.document) return;
  const doc = root.document;
  const workspace = doc.getElementById("skill-workspace");
  if (!workspace) return;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const icon = kind => '<svg viewBox="0 0 30 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[kind]+'</svg>';
  const action = (name,text,extra="",classes="") => '<button type="button" data-skills-action="'+name+'" class="'+classes+'" '+extra+'>'+text+'</button>';
  const state = {grade:"5",kind:"listening",taskId:null,progress:Object.create(null),drafts:Object.create(null),speaking:Object.create(null),audio:{status:"idle",message:""},speed:.86,sequence:0};
  let fallbackCancel = null;
  const params = new URLSearchParams(root.location.search);
  if (data.grades.some(grade=>grade.id===params.get("grade"))) state.grade=params.get("grade");
  if (kinds.includes(params.get("skill"))) state.kind=params.get("skill");
  const initialTask=findTask(params.get("task"));
  if(initialTask){state.grade=initialTask.grade;state.kind=initialTask.kind;state.taskId=initialTask.id;}
  if(state.kind==="writing")state.grade="3";

  function readiness() {
    if(root.StationTools?.getReadiness) return root.StationTools.getReadiness();
    if(!root.speechSynthesis || !root.SpeechSynthesisUtterance) return {supported:false,canSpeak:false,voiceStatus:"unsupported"};
    const voice=englishVoice(root.speechSynthesis.getVoices());
    return {supported:true,canSpeak:!!voice,voiceStatus:voice?"ready":"unavailable"};
  }
  function voiceMessage() {
    const ready=readiness();
    if(ready.canSpeak)return "端末の英語音声で再生します。聞こえる音量に調整してください。";
    if(ready.voiceStatus==="pending")return "英語音声の準備を確認しています。少し待って「音声を確認」を押してください。";
    return "端末で使える英語音声がありません。端末の言語・読み上げ設定を確認するか、「文字のサポート」で練習できます。";
  }
  function stopSpeech(update=true) {
    state.sequence++;
    root.StationTools?.stopSpeech?.();
    if(fallbackCancel)fallbackCancel();
    else if(root.speechSynthesis)root.speechSynthesis.cancel();
    if(state.audio.status==="playing")state.audio={status:"cancelled",message:"再生を止めました。最後まで聞くには、もう一度再生してください。"};
    if(update)renderWorkspace();
  }
  function fallbackSpeak(text) {
    return new Promise(resolve=>{
      if(!root.speechSynthesis || !root.SpeechSynthesisUtterance)return resolve({status:"unavailable",reason:"unsupported"});
      const voice=englishVoice(root.speechSynthesis.getVoices());
      if(!voice)return resolve({status:"unavailable",reason:"no-local-english-voice"});
      const utterance=new root.SpeechSynthesisUtterance(text);
      let settled=false;
      const finish=status=>{if(settled)return;settled=true;fallbackCancel=null;resolve({status});};
      fallbackCancel=()=>{root.speechSynthesis.cancel();finish("cancelled");};
      utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=state.speed;
      utterance.onend=()=>finish("ended");utterance.onerror=()=>finish("error");
      try{root.speechSynthesis.cancel();root.speechSynthesis.speak(utterance);}catch{finish("error");}
    });
  }
  async function speak(text,taskForListening=null) {
    stopSpeech(false);
    const sequence=state.sequence;
    const taskId=state.taskId;
    state.audio={status:"playing",message:"再生中です。必要なら止められます。"};
    renderWorkspace();
    let result;
    try { result=root.StationTools?.speak ? await root.StationTools.speak(text,{rate:state.speed}) : await fallbackSpeak(text); }
    catch { result={status:"error"}; }
    if(sequence!==state.sequence || taskId!==state.taskId)return;
    if(result.status==="ended"){
      state.audio={status:"ended",message:"最後まで再生しました。もう一度聞いてもOKです。"};
      if(taskForListening){const progress=questionProgress(taskForListening);progress.hasHeard=true;progress.plays++;}
    }else if(result.status==="unavailable") state.audio={status:"unavailable",message:voiceMessage()};
    else if(result.status==="cancelled")state.audio={status:"cancelled",message:"再生を止めました。最後まで聞くには、もう一度再生してください。"};
    else state.audio={status:"error",message:"音声を再生できませんでした。もう一度試すか、「文字のサポート」を使ってください。"};
    renderWorkspace();
  }
  function questionProgress(task) {
    if(!state.progress[task.id])state.progress[task.id]={selected:Array(task.kind==="reading"?task.questions.length:1).fill(null),checked:false,hasHeard:false,support:false,usedSupport:false,textExposed:false,plays:0};
    return state.progress[task.id];
  }
  function writingDraft(task) {
    return state.drafts[task.id] ||= {text:"",plans:task.plans.map(()=>""),checks:task.checklist.map(()=>false),model:false};
  }
  function speakingProgress(task) {
    return state.speaking[task.id] ||= {stage:0,model:false,support:false,checks:task.checklist.map(()=>false)};
  }
  function updateUrl() {
    try {
      const url=new URL(root.location.href);url.search="";url.searchParams.set("grade",state.grade);url.searchParams.set("skill",state.kind);
      if(state.taskId)url.searchParams.set("task",state.taskId);
      root.history.replaceState(null,"",url);
    } catch { /* Local-file browsers can block history changes; practice still works. */ }
  }
  function currentTask() {return findTask(state.taskId);}
  function sourceLinks(ids) {return data.sources.filter(source=>ids.includes(source.id)).map(source=>'<li><a href="'+escape(source.url)+'" target="_blank" rel="noopener noreferrer">'+escape(source.title)+'</a>（確認日 '+escape(source.checkedAt)+'）</li>').join("");}
  function renderNav() {
    const focused=doc.activeElement;
    const navFocus=focused?.dataset?.skillsAction==="grade"?'[data-skills-action="grade"][data-grade="'+focused.dataset.grade+'"]':focused?.dataset?.skillsAction==="kind"?'[data-skills-action="kind"][data-kind="'+focused.dataset.kind+'"]':null;
    doc.getElementById("grade-nav").innerHTML=data.grades.map(grade=>action("grade",'<strong>'+grade.id+'<small>級</small></strong><span><span>を目指す基礎</span><small>'+escape(grade.level)+'</small></span>','data-grade="'+grade.id+'" aria-pressed="'+(state.grade===grade.id)+'"',"grade-card")).join("");
    doc.getElementById("skill-nav").innerHTML=kinds.map(kind=>action("kind",icon(kind)+'<strong>'+labels[kind]+'</strong><small>'+(kind==="writing"&&state.grade!=="3"?"3級の練習へ":tasksFor(kind,state.grade).length+'つの練習')+'</small>','data-kind="'+kind+'" aria-pressed="'+(state.kind===kind)+'" style="--skill-color:'+colors[kind][0]+';--skill-bg:'+colors[kind][1]+'"',"skill-card")).join("");
    renderFoundations();
    if(navFocus)doc.querySelector(navFocus)?.focus({preventScroll:true});
  }
  function renderFoundations() {
    const grade=data.grades.find(grade=>grade.id===state.grade);
    doc.getElementById("foundations").innerHTML='<h2 id="foundation-heading">文のしくみから確かめたいときは</h2><p>既存の中学英文法18単元へ進めます。枠の色が濃い単元は、'+state.grade+'級を目指すときの独自のおすすめです。</p><details><summary>18の文法ステップを開く</summary><div class="foundation-list">'+data.foundations.map(unit=>'<a class="foundation-link '+(grade.foundationIds.includes(unit.id)?"recommended":"")+'" href="'+escape(unit.href)+'"><strong>'+unit.step+'. '+escape(unit.title)+'</strong><span lang="en">'+escape(unit.example)+'</span></a>').join("")+'</div></details>';
  }
  function related(task) {
    return '<section class="related-links"><h3>文のしくみを確かめる</h3><div>'+task.foundationIds.map(id=>data.foundations.find(unit=>unit.id===id)).filter(Boolean).map(unit=>'<a href="'+escape(unit.href)+'">'+escape(unit.title)+'</a>').join("")+'</div></section>';
  }
  function glossary(task) {
    if(!task.glossary?.length)return "";
    return '<details class="glossary"><summary>ことばのヒント</summary><dl>'+task.glossary.map(word=>'<dt lang="en">'+escape(word.en)+'</dt><dd>'+escape(word.ja)+'</dd>').join("")+'</dl></details>';
  }
  function taskStatus(task) {
    if(task.kind==="writing")return state.drafts[task.id]?.text?"下書きあり":"はじめる →";
    if(task.kind==="speaking")return (state.speaking[task.id]?.stage??0)>=task.stages.length?"振り返りを開く →":"声に出してみる →";
    const progress=state.progress[task.id];
    if(!progress?.checked)return "はじめる →";
    return task.kind==="listening"?(progress.usedSupport?"文字サポートで確認済み":"音声で確認済み"):"答えを確認済み";
  }
  function listView() {
    const items=tasksFor(state.kind,state.grade),grade=data.grades.find(grade=>grade.id===state.grade);
    const count=state.kind==="reading"?items.length+"文・"+items.reduce((sum,t)=>sum+t.questions.length,0)+"問":items.length+"題";
    return '<section><div class="workspace-heading"><div><h2 tabindex="-1" id="workspace-title">'+state.grade+'級の基礎 · '+labels[state.kind]+'</h2><p>'+descriptions[state.kind]+'</p></div><span class="count">'+count+'</span></div><p class="scope-note">'+escape(grade.intro)+' '+escape(grade.scope)+'</p>'+(state.kind==="listening"?'<p class="scope-note">英文は最初は見えません。再生が終わったら答えを選びます。文字サポートを使った練習は区別して表示します。</p>':state.kind==="writing"?'<p class="scope-note">Eメール返信2題・意見を書く練習2題。語数の目安と自分で確かめる項目を使い、先生や家の人と内容を見直そう。</p>':state.kind==="speaking"?'<p class="scope-note">一人でもペアでも。短い段階に分けて話し、必要なときだけお手本を開けます。録音や発音の自動採点はありません。</p>':state.grade==="5"?'<p class="scope-note">5級の基礎として短文を読む練習です。公式5級の出題形式そのものではありません。</p>':"")+'<div class="task-grid">'+items.map((task,index)=>action("open",'<span class="task-number">'+String(index+1).padStart(2,"0")+' / '+(task.kind==="writing"?(task.type==="email"?"E-MAIL":"OPINION"):state.kind.toUpperCase())+'</span><strong>'+escape(task.title)+'</strong><span class="goal">'+escape(task.goal)+'</span><span class="start">'+escape(taskStatus(task))+'</span>','data-task="'+task.id+'"',"task-card"+(state.progress[task.id]?.checked?" complete":""))).join("")+'</div></section>';
  }
  function taskShell(task,content) {
    const items=tasksFor(task.kind,task.grade),index=items.indexOf(task)+1;
    return '<div class="task-top">'+action("back","← 練習を選び直す","","back-button")+'<p>'+task.grade+'級の基礎 · '+labels[task.kind]+'<br>'+index+' / '+items.length+'</p></div><article class="practice-panel"><p class="task-kicker">'+task.kind.toUpperCase()+'</p><h2 tabindex="-1" id="workspace-title">'+escape(task.title)+'</h2><p class="task-goal">'+escape(task.goal)+'</p>'+content+related(task)+'</article>';
  }
  function audioControls(text="音声を聞く",task= currentTask()) {
    const playing=state.audio.status==="playing",message=state.audio.message||voiceMessage();
    return '<div class="audio-actions">'+action("play",text,playing?'disabled':"","primary")+action("stop","止める",playing?"":"disabled","secondary")+'</div><div class="audio-options"><label for="audio-speed">速さ</label><select id="audio-speed"><option value="0.72" '+(state.speed===.72?"selected":"")+'>ゆっくり</option><option value="0.86" '+(state.speed===.86?"selected":"")+'>標準</option><option value="1" '+(state.speed===1?"selected":"")+'>少し速め</option></select>'+action("voice-check","音声を確認","","secondary")+'</div><p id="audio-status" class="audio-message '+(["unavailable","error"].includes(state.audio.status)?"error":"")+'" role="status">'+escape(message)+'</p>';
  }
  function choices(question,progress,qi) {
    return '<div class="choices" role="group" aria-label="質問'+(qi+1)+'の選択肢">'+question.choices.map((choice,index)=>action("choose",'<span class="option-letter" aria-hidden="true">'+String.fromCharCode(65+index)+'</span><span lang="en">'+escape(choice)+'</span>','data-option="'+index+'" data-q="'+qi+'" aria-pressed="'+(progress.selected[qi]===index)+'" '+(progress.checked?"disabled":""),"choice"+(progress.checked?(index===question.answer?" correct":progress.selected[qi]===index?" incorrect":""):""))).join("")+'</div>';
  }
  function questionFeedback(question,selected,heading="確かめよう") {
    const correct=isAnswer(question,selected);
    return '<div class="feedback '+(correct?"":"needs-review")+'"><h3 tabindex="-1" class="feedback-title">'+(correct?"✓ 内容をつかめたね":"答えを確かめよう")+'</h3><p><strong>'+escape(heading)+'：</strong> <span lang="en">'+escape(question.choices[question.answer])+'</span></p><p>'+escape(question.explanation)+'</p></div>';
  }
  function transcript(task) {
    return '<div class="transcript" lang="en">'+task.lines.map(line=>'<p>'+(line.speaker!=="N"?'<span class="speaker">'+line.speaker+'</span>':"")+escape(line.text)+'</p>').join("")+'<p>'+escape(task.question)+'</p></div>';
  }
  function nextActions(task) {
    const list=tasksFor(task.kind,task.grade),next=list[list.indexOf(task)+1];
    return '<div class="button-row left">'+(next?action("open","次の練習へ →",'data-task="'+next.id+'"',"primary"):action("back","練習一覧へ","","primary"))+action("retry","この問題をもう一度","","secondary")+'</div>';
  }
  function listeningView(task) {
    const progress=questionProgress(task),ready=progress.hasHeard||progress.textExposed;
    const q={choices:task.choices,answer:task.answer,explanation:task.explanation};
    let content='<section class="listen-stage">'+icon("listening")+'<h3>会話と質問を聞こう</h3>'+audioControls(progress.plays?"もう一度聞く":"音声を聞く",task)+'</section>';
    content+='<h3 class="question-heading" lang="en">'+escape(task.question)+'</h3>'+choices(q,progress,0);
    content+='<div class="button-row check-row">'+action("check","答えを確かめる",(!ready||progress.selected[0]===null||progress.checked)?"disabled":"","primary")+'</div>';
    if(!ready&&!progress.checked)content+='<p class="help-note">最後まで聞くか、文字サポートを開くと答えを確かめられます。</p>';
    if(progress.checked){
      content+=questionFeedback(q,progress.selected[0],"答え")+'<p class="result-line">'+(progress.usedSupport?"文字サポートを使って練習しました。":"音声を最後まで聞いて、内容を確かめました。")+'</p><section class="support-panel"><h3>聞いた英文</h3>'+transcript(task)+glossary(task)+'</section>'+nextActions(task);
    }else {
      content+=action("support",progress.support?"文字のサポートを閉じる":"文字のサポートを開く",'aria-expanded="'+progress.support+'"',"support-toggle");
      if(progress.support)content+='<section class="support-panel"><span class="support-label">文字を見ながらの練習</span>'+transcript(task)+glossary(task)+'<p class="help-note">文字を閉じても、この問題は「文字サポートを使った練習」として扱います。</p></section>';
    }
    return taskShell(task,content);
  }
  function readingView(task) {
    const progress=questionProgress(task);
    let content='<div class="passage-card" lang="en">'+escape(task.passage)+'</div>'+glossary(task);
    content+='<details class="glossary"><summary>本文を音声でも確かめる</summary>'+audioControls("本文を聞く",task)+'</details>';
    content+=task.questions.map((question,index)=>'<section class="question-block"><h3 class="question-heading" lang="en">'+(index+1)+'. '+escape(question.question)+'</h3>'+choices(question,progress,index)+(progress.checked?questionFeedback(question,progress.selected[index],"答え"):"")+'</section>').join("");
    if(progress.checked)content+='<p class="result-line">'+task.questions.filter((question,index)=>isAnswer(question,progress.selected[index])).length+' / '+task.questions.length+'問で内容が合っていました。解説と本文を見比べよう。</p>'+nextActions(task);
    else content+='<div class="button-row check-row">'+action("check","答えを確かめる",progress.selected.some(index=>index===null)?"disabled":"","primary")+'</div>';
    return taskShell(task,content);
  }
  function checklist(task,values,kind) {
    return '<section class="checklist"><h3>自分で確かめよう</h3>'+task.checklist.map((text,index)=>'<label class="check-item"><input type="checkbox" data-skills-check="'+kind+'" data-check-index="'+index+'" '+(values[index]?"checked":"")+'><span>'+escape(text)+'</span></label>').join("")+'<p class="help-note">チェックは自分の振り返りです。英検の得点・合否・発音の評価には変換しません。</p></section>';
  }
  function wordMarkup(task,draft) {
    const status=wordStatus(draft.text,task.range);
    const message=status.count===0?"まずは一文から書いてみよう。":status.inRange?"語数は目安の範囲です。内容と伝わり方も見直そう。":status.below?"目安より短めです。質問への答えや理由が足りているか確かめよう。":"目安より長めです。必要な内容を残し、短くできる所を探そう。";
    return '<span class="word-count '+(status.inRange?"in-range":"")+'">'+status.count+'語 <small>／ 目安 '+task.range[0]+'〜'+task.range[1]+'語</small></span><span>'+message+'</span>';
  }
  function writingView(task) {
    const draft=writingDraft(task);
    let content='<p>'+escape(task.instruction)+'</p><div class="passage-card" lang="en">'+escape(task.prompt)+'</div><h3>1. 伝えたいことをメモしよう</h3><p class="help-note">日本語でも英語でもOK。メモの文字は語数に入りません。</p><div class="plan-grid">'+task.plans.map((label,index)=>'<label>'+escape(label)+'<textarea id="plan-'+index+'" data-skills-plan="'+index+'" maxlength="500" rows="2">'+escape(draft.plans[index])+'</textarea></label>').join("")+'</div><p class="help-note">使い始めのことば</p><div class="starter-list" lang="en">'+task.starters.map(text=>'<span>'+escape(text)+'</span>').join("")+'</div><label for="writing-draft" class="draft-label">2. 返信・考えを英語で書こう</label><textarea id="writing-draft" lang="en" spellcheck="true" maxlength="3000" rows="7" placeholder="ここに自分の英文を書こう" aria-describedby="word-note draft-lifetime">'+escape(draft.text)+'</textarea><div class="print-only" id="print-draft">'+escape(draft.text)+'</div><div id="draft-meta" class="draft-meta" role="status" aria-live="polite">'+wordMarkup(task,draft)+'</div><p id="word-note" class="help-note">語数は英数字を含むまとまりを数えた目安です。短縮形やハイフンでつないだ語は1語と数えます。語数だけでは内容の良さを判断できません。</p><p id="draft-lifetime" class="help-note">下書きはこのページを開いている間だけ残ります。再読み込み・別ページへの移動で消えるため、必要ならコピーか印刷をしてください。</p><div class="button-row left">'+action("select-draft","下書きを選択","","secondary")+action("print","この練習を印刷","","secondary")+'</div>'+checklist(task,draft.checks,"writing")+action("model",draft.model?"お手本を閉じる":"見直し用のお手本を開く",'aria-expanded="'+draft.model+'"',"support-toggle");
    if(draft.model)content+='<section class="model-box"><h3>答え方の一例</h3><p class="model-text" lang="en">'+escape(task.model)+'</p><p>'+escape(task.modelNote)+'</p><p class="help-note">お手本と同じ文にする必要はありません。自分の文章で伝わるか、先生や家の人と確かめよう。</p>'+action("play-model","お手本を聞く","","secondary")+'<p class="audio-message" role="status">'+escape(state.audio.message||voiceMessage())+'</p></section>';
    return taskShell(task,content);
  }
  function speakingView(task) {
    const progress=speakingProgress(task);
    const track='<div class="stage-track" aria-label="'+task.stages.length+'段階中'+Math.min(progress.stage+1,task.stages.length)+'段階目">'+task.stages.map((_,index)=>'<span class="'+(index<=progress.stage?"done":"")+'"></span>').join("")+'</div>';
    if(progress.stage>=task.stages.length){
      return taskShell(task,'<div class="practice-complete"><h3>声に出す練習、おつかれさま。</h3><p>言えたことを振り返り、もう一度試す文を選ぼう。</p></div>'+checklist(task,progress.checks,"speaking")+'<div class="button-row left">'+action("speaking-retry","もう一度話す","","primary")+action("back","別の練習を選ぶ","","secondary")+'</div>');
    }
    const stage=task.stages[progress.stage];
    let content=track+(progress.stage===0?'<div class="passage-card" lang="en">'+escape(task.passage)+'</div>':'<details class="glossary"><summary>もとの英文を確かめる</summary><p class="transcript" lang="en">'+escape(task.passage)+'</p></details>');
    content+='<section class="speaking-prompt"><p>STEP '+(progress.stage+1)+' / '+task.stages.length+' · '+escape(stage.title)+'</p><h3 lang="en">'+escape(stage.prompt)+'</h3><div class="button-row left">'+action("play-prompt","質問・指示を聞く","","secondary")+action("stop","止める",state.audio.status==="playing"?"":"disabled","secondary")+'</div><p class="audio-message" role="status">'+escape(state.audio.message||"一人なら相手がいるつもりで。ペアなら交代で練習しよう。")+'</p></section><div class="button-row left">'+action("speaking-support",progress.support?"ヒントを閉じる":"答え方のヒント",'aria-expanded="'+progress.support+'"',"secondary")+action("speaking-model",progress.model?"お手本を閉じる":"お手本を見てみる",'aria-expanded="'+progress.model+'"',"secondary")+'</div>';
    if(progress.support)content+='<p class="support-panel">'+escape(stage.support)+'</p>';
    if(progress.model)content+='<section class="model-box"><h3>答え方の一例</h3><p class="model-text" lang="en">'+escape(stage.model)+'</p>'+action("play-model","お手本を聞く","","secondary")+'</section>';
    content+='<p class="help-note">聞き返すときは <span lang="en">One more time, please.</span> でもOK。お手本と違っていても、質問に合う自分のことばで伝えよう。</p><div class="button-row check-row">'+(progress.stage?action("speaking-previous","前の段階へ","","secondary"):"")+action("speaking-next",progress.stage+1===task.stages.length?"話したので振り返る":"話したので次へ →","","primary")+'</div><p class="help-note">話したかどうかは自分で確認します。マイクは使いません。</p>';
    return taskShell(task,content);
  }
  function focusSnapshot() {
    const el=doc.activeElement;if(!workspace.contains(el))return null;
    let selector=el.id?'#'+el.id:el.dataset?.skillsAction?'[data-skills-action="'+el.dataset.skillsAction+'"]'+(el.dataset.option!==undefined?'[data-option="'+el.dataset.option+'"][data-q="'+el.dataset.q+'"]':""):null;
    if(!selector)return null;
    return {selector,start:typeof el.selectionStart==="number"?el.selectionStart:null,end:typeof el.selectionEnd==="number"?el.selectionEnd:null};
  }
  function renderWorkspace(focusHeading=false) {
    const previous=focusHeading?null:focusSnapshot();
    const openDetails=focusHeading?[]:Array.from(workspace.querySelectorAll("details")).flatMap((detail,index)=>detail.open?[index]:[]);
    const task=currentTask();
    workspace.innerHTML=!task?listView():task.kind==="listening"?listeningView(task):task.kind==="reading"?readingView(task):task.kind==="writing"?writingView(task):speakingView(task);
    const details=workspace.querySelectorAll("details");openDetails.forEach(index=>{if(details[index])details[index].open=true;});
    if(focusHeading){doc.getElementById("workspace-title")?.focus({preventScroll:true});workspace.scrollIntoView({block:"start",behavior:"auto"});}
    else if(previous){const target=workspace.querySelector(previous.selector);if(target&&!target.disabled){target.focus({preventScroll:true});if(previous.start!==null&&target.setSelectionRange)target.setSelectionRange(previous.start,previous.end);}}
  }
  function render(focusHeading=false){renderNav();renderWorkspace(focusHeading);updateUrl();}
  function openTask(id){const task=findTask(id);if(!task)return;stopSpeech(false);state.audio={status:"idle",message:""};state.grade=task.grade;state.kind=task.kind;state.taskId=task.id;render(true);}
  function setRoute(grade,kind,focusHeading=false){stopSpeech(false);state.audio={status:"idle",message:""};state.grade=grade;state.kind=kind;state.taskId=null;render(focusHeading);}

  doc.addEventListener("click",event=>{
    const button=event.target.closest("[data-skills-action]");
    if(!button||button.disabled)return;
    const cmd=button.dataset.skillsAction,task=currentTask();
    if(cmd==="grade"){const grade=button.dataset.grade;if(data.grades.some(g=>g.id===grade))setRoute(grade,state.kind==="writing"&&grade!=="3"?"listening":state.kind);return;}
    if(cmd==="kind"){const kind=button.dataset.kind;if(kinds.includes(kind))setRoute(kind==="writing"?"3":state.grade,kind);return;}
    if(cmd==="open"){openTask(button.dataset.task);return;}
    if(cmd==="back"){setRoute(state.grade,state.kind,true);return;}
    if(cmd==="stop"){stopSpeech();return;}
    if(cmd==="voice-check"){stopSpeech(false);state.audio={status:"idle",message:voiceMessage()};renderWorkspace();return;}
    if(!task)return;
    if(cmd==="play"){speak(audioText(task),task.kind==="listening"?task:null);return;}
    if(cmd==="choose"&&(task.kind==="listening"||task.kind==="reading")){
      const progress=questionProgress(task),qi=Number(button.dataset.q),index=Number(button.dataset.option),question=task.kind==="reading"?task.questions[qi]:task;
      if(!progress.checked&&Number.isInteger(qi)&&qi>=0&&qi<progress.selected.length&&question&&Number.isInteger(index)&&index>=0&&index<question.choices.length){progress.selected[qi]=index;renderWorkspace();}return;
    }
    if(cmd==="check"&&(task.kind==="listening"||task.kind==="reading")){
      const progress=questionProgress(task);if(progress.checked||progress.selected.some(index=>index===null))return;
      if(task.kind==="listening"&&!progress.hasHeard&&!progress.textExposed)return;
      stopSpeech(false);progress.checked=true;progress.usedSupport=progress.textExposed||progress.support;progress.textExposed=true;renderWorkspace();workspace.querySelector(".feedback-title")?.focus({preventScroll:true});return;
    }
    if(cmd==="support"&&task.kind==="listening"){
      const progress=questionProgress(task);if(progress.checked)return;progress.support=!progress.support;progress.textExposed=true;renderWorkspace();return;
    }
    if(cmd==="retry"&&(task.kind==="listening"||task.kind==="reading")){
      const progress=questionProgress(task);progress.selected.fill(null);progress.checked=false;progress.usedSupport=false;state.audio={status:"idle",message:""};renderWorkspace(true);return;
    }
    if(cmd==="model"&&task.kind==="writing"){writingDraft(task).model=!writingDraft(task).model;renderWorkspace();return;}
    if(cmd==="select-draft"&&task.kind==="writing"){const textarea=doc.getElementById("writing-draft");textarea.focus();textarea.select();return;}
    if(cmd==="print"&&task.kind==="writing"){stopSpeech(false);root.print();return;}
    if(cmd==="play-model"){
      if(task.kind==="writing"&&writingDraft(task).model)speak(task.model);
      else if(task.kind==="speaking"){const progress=speakingProgress(task);if(progress.model&&progress.stage<task.stages.length)speak(task.stages[progress.stage].model);}return;
    }
    if(task.kind==="speaking"){
      const progress=speakingProgress(task);
      if(cmd==="play-prompt"&&progress.stage<task.stages.length){speak(task.stages[progress.stage].prompt);return;}
      if(cmd==="speaking-model"){progress.model=!progress.model;renderWorkspace();return;}
      if(cmd==="speaking-support"){progress.support=!progress.support;renderWorkspace();return;}
      if(cmd==="speaking-next"&&progress.stage<task.stages.length){stopSpeech(false);progress.stage++;progress.model=false;progress.support=false;state.audio={status:"idle",message:""};renderWorkspace(true);return;}
      if(cmd==="speaking-previous"&&progress.stage>0){stopSpeech(false);progress.stage--;progress.model=false;progress.support=false;state.audio={status:"idle",message:""};renderWorkspace(true);return;}
      if(cmd==="speaking-retry"){stopSpeech(false);progress.stage=0;progress.model=false;progress.support=false;state.audio={status:"idle",message:""};renderWorkspace(true);return;}
    }
  });
  doc.addEventListener("input",event=>{
    const task=currentTask();if(task?.kind!=="writing")return;
    const draft=writingDraft(task);
    if(event.target.id==="writing-draft"){
      draft.text=event.target.value.slice(0,3000);doc.getElementById("draft-meta").innerHTML=wordMarkup(task,draft);doc.getElementById("print-draft").textContent=draft.text;return;
    }
    if(event.target.hasAttribute("data-skills-plan")){const index=Number(event.target.dataset.skillsPlan);if(Number.isInteger(index)&&index>=0&&index<draft.plans.length)draft.plans[index]=event.target.value.slice(0,500);}
  });
  doc.addEventListener("change",event=>{
    if(event.target.id==="audio-speed"){const speed=Number(event.target.value);if([.72,.86,1].includes(speed)){state.speed=speed;stopSpeech(false);state.audio={status:"idle",message:"速さを変えました。もう一度再生してください。"};renderWorkspace();}return;}
    const kind=event.target.dataset?.skillsCheck,task=currentTask();if(!task||!kind||task.kind!==kind)return;
    const progress=kind==="writing"?writingDraft(task):kind==="speaking"?speakingProgress(task):null,index=Number(event.target.dataset.checkIndex);
    if(progress&&Number.isInteger(index)&&index>=0&&index<progress.checks.length)progress.checks[index]=event.target.checked===true;
  });
  doc.addEventListener("click",event=>{if(event.target.closest("a[href]"))stopSpeech(false);});
  root.addEventListener("pagehide",()=>stopSpeech(false));
  doc.getElementById("source-notes").innerHTML='<p>'+escape(data.notice)+'</p><p>公式情報の確認日：'+escape(data.checkedAt)+'。3級の作文は、Eメール返信15〜25語、意見を書く課題25〜35語を練習の目安にしています。音声は端末内で使える英語の合成音声です。</p><ul>'+sourceLinks(data.sources.map(source=>source.id))+'</ul>';
  render();
  if(root.StationTools){root.StationTools.mount({page:"skills"});root.StationTools.subscribe?.(()=>{if(currentTask()&&state.audio.status!=="playing"){if(state.audio.status==="unavailable")state.audio.message=voiceMessage();renderWorkspace();}});}
  else if(root.speechSynthesis?.addEventListener)root.speechSynthesis.addEventListener("voiceschanged",()=>{if(currentTask())renderWorkspace();});
})(globalThis);
