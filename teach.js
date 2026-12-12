/* Teacher hub and adult guide: no pupil input, profile writes, or analytics. */
(function () {
  "use strict";
  const page = document.body.dataset.page || "teach";
  if (window.StationTools?.mount) window.StationTools.mount({ page });
  document.addEventListener("click", event => {
    if (event.target.closest("[data-print-page]")) window.print();
  });
  if (page !== "teach") return;
  const data = window.StationLessons;
  if (!data?.lessons?.length) return;
  const escape = value => String(value).replace(/[&<>"']/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[character]));
  const byId = id => document.getElementById(id);
  const state = { lesson: data.lessons[0].id, minutes: 15, mode: "pair", goal: "", theme: "" };
  let speakToken = 0;

  function readURL() {
    const query = new URLSearchParams(location.search);
    state.lesson = data.lessons.some(item => item.id === query.get("lesson")) ? query.get("lesson") : data.lessons[0].id;
    state.minutes = [5,15,45].includes(Number(query.get("minutes"))) ? Number(query.get("minutes")) : 15;
    state.mode = Object.hasOwn(data.modes, query.get("mode")) ? query.get("mode") : "pair";
    state.goal = data.goals.some(item => item.id === query.get("goal")) ? query.get("goal") : "";
    state.theme = data.themes.some(item => item.id === query.get("theme")) ? query.get("theme") : "";
  }
  function writeURL() {
    const url = new URL(location.href);
    url.search = "";
    for (const key of ["lesson", "minutes", "mode", "goal", "theme"]) {
      if (state[key] !== "") url.searchParams.set(key, state[key]);
    }
    try { history.replaceState(null, "", url); } catch { /* Static file use still renders the full plan. */ }
  }
  function curriculumFor(lesson) {
    const entry = window.StationCurriculum?.entries?.find(item => item.id === lesson.id);
    return entry && entry.kind === lesson.kind ? entry : null;
  }
  function gradesFor(lesson) {
    const curriculum = curriculumFor(lesson);
    const grades = curriculum?.gradeSuggestions?.filter(grade => [3,4,5,6].includes(grade));
    return grades?.length ? grades : lesson.gradeSuggestions;
  }
  function gradeText(lesson) { return gradesFor(lesson).map(grade => "小" + grade).join("・"); }
  function renderFilters() {
    byId("goal-filters").innerHTML = data.goals.map(item => `<button type="button" class="choice-card" data-goal="${escape(item.id)}" aria-pressed="${state.goal === item.id}"><span><strong>${escape(item.title)}</strong><small>${escape(item.text)}</small></span></button>`).join("");
    byId("theme-filters").innerHTML = data.themes.map(item => `<button type="button" class="choice-card" data-theme="${escape(item.id)}" aria-pressed="${state.theme === item.id}"><span class="symbol" aria-hidden="true">${escape(item.symbol)}</span><span><strong>${escape(item.title)}</strong><small>${escape(item.text)}</small></span></button>`).join("");
  }
  function renderCards() {
    const list = data.lessons.filter(lesson => (!state.goal || lesson.goals.includes(state.goal)) && (!state.theme || lesson.theme === state.theme));
    byId("lesson-count").textContent = `${list.length}件 / 全${data.lessons.length}授業`;
    byId("lesson-cards").innerHTML = list.length ? list.map(lesson => {
      const goal = curriculumFor(lesson)?.canDo || lesson.canDo;
      return `<button type="button" class="lesson-card" data-lesson="${escape(lesson.id)}" aria-pressed="${state.lesson === lesson.id}" aria-controls="selected-plan"><span class="card-top"><span class="lesson-symbol" aria-hidden="true">${escape(lesson.symbol)}</span><span class="kind-label">${lesson.kind === "studio" ? "じゆう制作" : "活動"}</span></span><strong>${escape(lesson.title)}</strong><span class="card-goal">${escape(goal)}</span><span class="card-foot"><span>${escape(gradeText(lesson))} 目安</span><span aria-hidden="true">授業案へ →</span></span></button>`;
    }).join("") : `<div class="empty-state"><h3>この組み合わせの授業はありません</h3><p>ねらいかテーマをもう一度押して解除するか、すべての授業を表示してください。</p><button type="button" data-clear-filters>すべての授業を表示</button></div>`;
  }
  function renderControls() {
    document.querySelectorAll("[data-minutes]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.minutes) === state.minutes)));
    document.querySelectorAll("[data-mode]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.mode === state.mode)));
  }
  function renderPlan() {
    const plan = data.buildPlan(state.lesson, state.minutes, state.mode);
    if (!plan) return;
    const lesson = plan.lesson;
    const meta = curriculumFor(lesson);
    const title = `${lesson.title}｜${plan.minutes}分・${plan.modeTitle}`;
    document.title = title + "｜星間通信局";
    const direct = new URL(lesson.href, location.href).href;
    const share = new URL("teach.html", location.href);
    share.searchParams.set("lesson", lesson.id);
    share.searchParams.set("minutes", plan.minutes);
    share.searchParams.set("mode", plan.mode);
    const prep = [...lesson.prep, "授業前に教材を一度開き、英語音声・表示サイズ・オフラインでの再読み込みを使う端末で確認。"];
    byId("plan-content").innerHTML = `<article class="lesson-detail" data-selected-lesson="${escape(lesson.id)}" data-total-minutes="${plan.total}">
      <header class="detail-header"><p class="eyebrow">TODAY'S LESSON</p><div class="detail-title-row"><div><div class="pills"><span class="pill">${plan.minutes}分</span><span class="pill">${escape(plan.modeTitle)}</span><span class="pill">${escape(gradeText(lesson))}目安</span></div><h2 id="plan-title" tabindex="-1">${escape(lesson.title)}</h2></div><span class="lesson-symbol" aria-hidden="true">${escape(lesson.symbol)}</span></div><p><strong>今日のねらい</strong>　${escape(meta?.canDo || lesson.canDo)}</p><div class="actions no-print"><a class="button primary" href="${escape(lesson.href)}">教材を開く <span aria-hidden="true">↗</span></a><button type="button" data-print-page>この授業案を印刷</button><a class="button" href="resources/teacher-pack.html#roles">役割・メモを開く</a></div><div class="print-only print-entry"><img src="assets/qr/${escape(lesson.id)}.png" width="100" height="100" alt="教材直通QRコード"><p>教材：${escape(direct)}</p></div></header>
      <div class="detail-body"><div class="detail-grid"><div>
        <section class="detail-section" aria-labelledby="flow-title"><div class="section-heading"><h3 id="flow-title">授業の流れ</h3><span class="total">合計 ${plan.total}分</span></div><ol class="plan-list">${plan.steps.map(step => `<li class="plan-step"><div class="time-badge"><strong>${step.minutes}分</strong><small>${step.start}–${step.end}分</small></div><div><h4>${escape(step.title)}</h4><p>${escape(step.action)}</p>${step.adaptation ? `<p class="adaptation">${escape(step.adaptation)}</p>` : ""}</div></li>`).join("")}</ol><p class="results-note">時間は目安です。終了まで急がず、途中でも振り返りの時間を確保します。</p></section>
        <section class="detail-section" aria-labelledby="roles-title"><h3 id="roles-title">役割を決めよう</h3><div class="role-grid"><div class="role-card"><span class="role-letter">A</span><p>${escape(lesson.roleA)}</p></div><div class="role-card"><span class="role-letter">B</span><p>${escape(lesson.roleB)}</p></div></div><p class="results-note">一人で声に出すことが難しいときは、指さし・絵・相手との読み上げで参加できます。</p></section>
        <section class="detail-section" aria-labelledby="listen-note-title"><h3 id="listen-note-title">児童の聞き取り・気づきメモ</h3><p>${escape(lesson.notePrompt)}</p><div class="note-box"><p>聞こえたこと・伝えたいこと（絵でもよい）</p><div class="blank-lines" aria-label="印刷して書く空欄"></div></div><div class="note-box"><p>もう一度ためしたい言葉・助かったこと</p><div class="blank-lines" aria-label="印刷して書く空欄"></div></div><p class="results-note">空欄は紙に書くためのものです。名前の記入、アプリへの入力・送信はありません。</p></section>
        <section class="detail-section" aria-labelledby="observation-title"><h3 id="observation-title">先生の観察と授業の振り返り</h3><p class="results-note">児童の能力・発音・速さを採点する欄ではありません。声かけや教材の使い方を見直すためのメモです。</p><ul>${lesson.observation.map(item => `<li>${escape(item)}</li>`).join("")}</ul><div class="note-box"><p>見えた場面／役立った支援／次回変えたいこと</p><div class="blank-lines" aria-label="先生が印刷して書く空欄"></div></div></section>
      </div><aside aria-label="準備とことばの支援">
        <section class="side-panel"><h3>用意するもの</h3><ul>${prep.map(item => `<li>${escape(item)}</li>`).join("")}</ul></section>
        <section class="side-panel"><h3>${escape(plan.modeTitle)}で進める</h3><p>${escape(plan.setup)}</p>${state.mode === "projection" ? `<p>${escape(lesson.projection)}</p>` : ""}</section>
        <section class="side-panel"><h3>ことばの手がかり</h3><div class="phrase-list">${lesson.phrases.map((item, index) => `<div class="phrase-item"><span class="english" lang="en">${escape(item.en)}</span><small>${escape(item.ja)}</small><button type="button" data-say="${index}" aria-label="${escape(item.en)} を聞く">▶ この英語を聞く</button></div>`).join("")}</div><p class="word-bank">ことば：${lesson.words.map(escape).join(" / ")}</p><p class="results-note no-print">音声は端末の英語音声を使います。使えない場合も文字と先生の読み上げで進められます。</p></section>
        <section class="side-panel"><h3>参加しやすくする工夫</h3><p>${escape(lesson.support)}</p><p>声に出す順番、扱う語の数、見本を見られる時間を調整します。途中で休んでも、聞く役だけでも参加できます。</p></section>
        <div class="notice">学年はおすすめです。教科書の単元対応・公式な認定は示していません。実際のクラスや端末での使いやすさは、授業前と授業後に確かめてください。</div>
      </aside></div>
      <section class="share-box no-print" aria-labelledby="share-title"><h3 id="share-title">教材・授業案へ直接入る</h3><figure class="direct-qr"><img src="assets/qr/${escape(lesson.id)}.png" width="152" height="152" alt="${escape(lesson.title)}の教材直通QRコード"><figcaption>教材を直接開くQRコード<br><small>公開サイトの教材へ進みます。URLは下でもコピーできます。</small></figcaption></figure><label for="direct-link">児童に渡す教材のURL</label><div class="share-line"><input id="direct-link" type="url" value="${escape(direct)}" readonly spellcheck="false"><button type="button" data-copy="direct-link">教材URLをコピー</button></div><label for="plan-link">この条件の授業案URL</label><div class="share-line"><input id="plan-link" type="url" value="${escape(share.href)}" readonly spellcheck="false"><button type="button" data-copy="plan-link">授業案URLをコピー</button></div><p class="status" id="copy-status" role="status" aria-live="polite"></p><p class="results-note">URLには授業の種類・時間・端末の使い方だけが入り、児童の記録は含みません。端末への配布は学校で使用している方法を使ってください。${location.protocol === "file:" ? " 保存したHTMLのURLは別端末では開けません。公開サイトを開いてから教材URLを取得してください。" : ""}</p></section>
      </div></article>`;
  }
  function refresh({ focus = false, url = true } = {}) {
    const active = document.activeElement;
    const focusKind = active?.dataset?.goal ? "goal" : active?.dataset?.theme ? "theme" : null;
    const focusValue = focusKind ? active.dataset[focusKind] : null;
    speakToken += 1;
    window.StationTools?.stopSpeech?.();
    if (url) writeURL();
    renderControls(); renderFilters(); renderCards(); renderPlan();
    byId("speech-status").textContent = "";
    if (focus) byId("plan-title").focus({ preventScroll: false });
    else if (focusKind) document.querySelector(`[data-${focusKind}="${focusValue}"]`)?.focus({ preventScroll: true });
  }
  async function copyLink(id) {
    const field = byId(id);
    if (!field) return;
    if (location.protocol === "file:") {
      byId("copy-status").textContent = "公開サイトでこの授業案を開くと、別の端末で使えるURLをコピーできます。";
      return;
    }
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(field.value);
      byId("copy-status").textContent = "URLをコピーしました。";
    } catch {
      field.focus(); field.select();
      byId("copy-status").textContent = "URLを選択しました。端末のコピー操作を使ってください。";
    }
  }
  async function sayPhrase(index) {
    const phrase = data.lessons.find(item => item.id === state.lesson)?.phrases[index];
    if (!phrase) return;
    const token = ++speakToken;
    if (!window.StationTools?.speak) {
      byId("speech-status").textContent = "この環境では音声を使えません。表示されている英文で活動できます。";
      return;
    }
    byId("speech-status").textContent = "英語の音声を準備しています。";
    try {
      const result = await window.StationTools.speak(phrase.en, { rate: .78 });
      if (token !== speakToken) return;
      byId("speech-status").textContent = result?.status === "ended" ? "再生を終えました。聞き直してもよいです。" : result?.status === "cancelled" ? "音声を止めました。" : "音声を再生できませんでした。文字を見たり、先生が読んだりして進めてください。";
    } catch {
      if (token === speakToken) byId("speech-status").textContent = "音声を再生できませんでした。英文はそのまま使えます。";
    }
  }
  document.addEventListener("click", event => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.minutes && [5,15,45].includes(Number(target.dataset.minutes))) { state.minutes = Number(target.dataset.minutes); refresh(); }
    else if (target.dataset.mode && Object.hasOwn(data.modes, target.dataset.mode)) { state.mode = target.dataset.mode; refresh(); }
    else if (target.dataset.goal) { state.goal = state.goal === target.dataset.goal ? "" : target.dataset.goal; refresh(); }
    else if (target.dataset.theme) { state.theme = state.theme === target.dataset.theme ? "" : target.dataset.theme; refresh(); }
    else if (target.dataset.lesson && data.lessons.some(item => item.id === target.dataset.lesson)) { state.lesson = target.dataset.lesson; refresh({ focus: true }); }
    else if (target.id === "reset-filters" || target.hasAttribute("data-clear-filters")) { state.goal = ""; state.theme = ""; refresh(); }
    else if (target.dataset.copy) copyLink(target.dataset.copy);
    else if (target.hasAttribute("data-say")) sayPhrase(Number(target.dataset.say));
  });
  window.addEventListener("popstate", () => { readURL(); refresh({ url: false }); });
  readURL(); refresh({ url: false });
})();
