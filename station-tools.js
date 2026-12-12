/* Shared, local-only assistance. Learning records are deliberately not read here. */
(function (global) {
  "use strict";
  if (global.StationTools) return;

  const PREF_KEY = "station_tools_preferences_v1";
  const doc = global.document;
  const synth = global.speechSynthesis;
  const supported = Boolean(synth && global.SpeechSynthesisUtterance);
  const preferenceKeys = ["largeType", "highContrast", "reducedMotion", "slowSpeech"];
  const defaults = { largeType: false, highContrast: false, reducedMotion: false, slowSpeech: false };
  let preferences = { ...defaults };
  let preferencesSaved = true;
  try {
    const saved = JSON.parse(global.localStorage?.getItem(PREF_KEY) || "null");
    if (saved && typeof saved === "object") {
      for (const key of preferenceKeys) if (typeof saved[key] === "boolean") preferences[key] = saved[key];
    }
  } catch { preferencesSaved = false; }

  let root = null;
  let mountOptions = {};
  let localVoices = [];
  let voicesSettled = false;
  let voiceStatus = supported ? "pending" : "unsupported";
  let currentSpeech = null;
  let stoppingSpeech = false;
  let speech = { status: "idle", reason: "" };
  let registration = null;
  let updateRequested = false;
  let offline = { status: "not-started", active: false, waiting: false, message: "" };
  const listeners = new Set();
  const observedWorkers = new WeakSet();
  const deviceLabels = { ipad: "iPad / Safari", android: "Android / Chrome", windows: "Windows / Edge または Chrome" };
  const checkLabels = {
    localVoice: "端末内の英語音声で、テスト英文を最後まではっきり聞けた",
    phonics: "フォニックス44音を人が聞き、教材の音と照合した",
    offline: "機内モードでホームとアクティビティを別々に開き直せた",
    controls: "大きい文字・濃い表示・タップとキーボード操作を確認した",
    stop: "音声停止、別ページへの移動、画面を隠したときの停止を確認した"
  };
  const deviceChecks = Object.fromEntries(Object.keys(deviceLabels).map(key => [key, { model: "", browser: "", reviewer: "", checks: {} }]));
  let selectedDevice = "";

  function getReadiness() {
    return {
      supported, voiceStatus, canSpeak: voiceStatus === "ready",
      localEnglishVoices: localVoices.map(voice => ({ name: voice.name, lang: voice.lang, voiceURI: voice.voiceURI || voice.name })),
      online: global.navigator?.onLine !== false,
      speech: { ...speech }, offline: { ...offline }, preferences: { ...preferences }, preferencesSaved
    };
  }

  function notify() {
    renderStatus();
    const snapshot = getReadiness();
    for (const listener of listeners) { try { listener(snapshot); } catch { /* One view cannot interrupt another. */ } }
    if (global.CustomEvent && global.dispatchEvent) global.dispatchEvent(new global.CustomEvent("stationtools:change", { detail: snapshot }));
  }

  function refreshVoices(settled = false) {
    if (!supported) { voiceStatus = "unsupported"; return; }
    let voices = [];
    try { voices = Array.from(synth.getVoices() || []); } catch { /* Some browsers populate voices later. */ }
    localVoices = voices.filter(voice => /^en(?:[-_]|$)/i.test(voice.lang || "") && voice.localService === true);
    if (settled) voicesSettled = true;
    voiceStatus = localVoices.length ? "ready" : voicesSettled ? "unavailable" : "pending";
  }

  function subscribe(listener) {
    if (typeof listener !== "function") return () => {};
    listeners.add(listener);
    listener(getReadiness());
    return () => listeners.delete(listener);
  }

  function applyPreferences() {
    const classes = { largeType: "st-large-type", highContrast: "st-high-contrast", reducedMotion: "st-reduced-motion", slowSpeech: "st-slow-speech" };
    for (const key of preferenceKeys) doc?.documentElement?.classList.toggle(classes[key], preferences[key]);
  }

  function setPreferences(next) {
    if (!next || typeof next !== "object") return { ...preferences };
    for (const key of preferenceKeys) if (typeof next[key] === "boolean") preferences[key] = next[key];
    applyPreferences();
    try { global.localStorage.setItem(PREF_KEY, JSON.stringify(preferences)); preferencesSaved = true; }
    catch { preferencesSaved = false; }
    notify();
    return { ...preferences };
  }

  function finishSpeech(request, status, reason = "") {
    if (request.finished) return;
    request.finished = true;
    global.clearTimeout(request.timer);
    if (currentSpeech === request) { currentSpeech = null; speech = { status, reason }; }
    request.resolve({ status, reason, voice: request.voice });
    notify();
  }

  function stopSpeech(reason = "user", options = {}) {
    const request = currentSpeech;
    const fromLegacy = options?.fromLegacy === true;
    // Legacy audio owns its own cancellation. Only clear a shared request here;
    // calling its onStop callback again would re-enter that same legacy function.
    if (stoppingSpeech || (fromLegacy && !request)) return { status: "cancelled", reason };
    stoppingSpeech = true;
    try {
      if (request) finishSpeech(request, "cancelled", reason);
      try { synth?.cancel(); } catch { /* The returned promise is already settled. */ }
      if (!fromLegacy) { try { mountOptions.onStop?.(); } catch { /* Legacy media stopping must not block the controls. */ } }
      if (!request) { speech = { status: "cancelled", reason }; notify(); }
    } finally { stoppingSpeech = false; }
    return { status: "cancelled", reason };
  }

  function speak(text, config = {}) {
    stopSpeech("replaced");
    refreshVoices();
    const unavailable = reason => {
      speech = { status: "unavailable", reason }; notify();
      return Promise.resolve({ status: "unavailable", reason });
    };
    if (typeof text !== "string" || !text.trim() || text.length > 3000) return unavailable("invalid-text");
    if (!supported) return unavailable("unsupported");
    if (doc?.hidden) return unavailable("page-hidden");
    if (!localVoices.length) return unavailable(voiceStatus === "pending" ? "voices-pending" : "no-local-english-voice");
    const options = config && typeof config === "object" ? config : {};
    const voice = localVoices.find(item => (options.voiceURI && item.voiceURI === options.voiceURI) || (options.voiceName && item.name === options.voiceName)) || localVoices.find(item => /^en-US$/i.test(item.lang)) || localVoices[0];
    const bounded = (value, fallback, min, max) => Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
    const rate = bounded(options.rate, 0.86, 0.5, 1.25);
    let utterance;
    try { utterance = new global.SpeechSynthesisUtterance(text.trim()); }
    catch { speech = { status: "error", reason: "speech-error" }; notify(); return Promise.resolve({ status: "error", reason: "speech-error" }); }
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = preferences.slowSpeech ? Math.min(rate, 0.7) : rate;
    utterance.pitch = bounded(options.pitch, 1, 0.6, 1.4);
    utterance.volume = bounded(options.volume, 1, 0, 1);
    return new Promise(resolve => {
      const request = { resolve, finished: false, timer: null, voice: voice.name };
      currentSpeech = request;
      speech = { status: "starting", reason: "" };
      utterance.onstart = () => { if (!request.finished) { speech = { status: "speaking", reason: "" }; notify(); } };
      utterance.onend = () => finishSpeech(request, "ended");
      utterance.onerror = event => finishSpeech(request, ["canceled", "interrupted"].includes(event?.error) ? "cancelled" : "error", event?.error || "speech-error");
      request.timer = global.setTimeout(() => {
        if (request.finished) return;
        finishSpeech(request, "error", "speech-timeout");
        try { synth.cancel(); } catch { /* The pending result was already settled. */ }
      }, Math.max(15000, Math.min(120000, text.length * 220 / utterance.rate)));
      notify();
      try { synth.speak(utterance); } catch { finishSpeech(request, "error", "speech-error"); }
    });
  }

  function refreshOffline() {
    const service = global.navigator?.serviceWorker;
    offline.active = Boolean(service?.controller);
    offline.waiting = Boolean(registration?.waiting && registration.waiting.state !== "redundant");
    if (offline.waiting) offline.status = "waiting";
    else if (offline.active) offline.status = "ready";
    else if ((registration?.installing && registration.installing.state !== "redundant") || (registration?.active && registration.active.state !== "redundant")) offline.status = "installing";
    else if (registration) offline.status = "error";
    notify();
  }

  function observeWorker(worker) {
    if (!worker || observedWorkers.has(worker)) return;
    observedWorkers.add(worker);
    worker.addEventListener?.("statechange", () => {
      if (worker.state === "redundant") {
        updateRequested = false;
        offline.message = global.navigator?.serviceWorker?.controller
          ? "新しい教材を保存できませんでした。以前の教材は引き続き使えます。接続後に更新を確認してください。"
          : "教材の保存が完了しませんでした。接続を確かめて「教材の更新を確認」からもう一度お試しください。";
      }
      refreshOffline();
    });
  }

  async function initializeOffline() {
    const service = global.navigator?.serviceWorker;
    if (!service || !/^https?:$/.test(global.location?.protocol || "")) {
      offline = { status: "unsupported", active: false, waiting: false, message: "オフライン保存は HTTPS または localhost で開いたときに使えます。" };
      notify(); return;
    }
    offline.status = "installing"; notify();
    service.addEventListener?.("controllerchange", () => {
      refreshOffline();
      // An update in another tab never reloads this page or interrupts an exercise.
      if (updateRequested) { updateRequested = false; global.location.reload(); }
    });
    try {
      registration = await service.register("./sw.js", { scope: "./" });
      observeWorker(registration.installing);
      observeWorker(registration.waiting);
      registration.addEventListener?.("updatefound", () => { offline.message = ""; observeWorker(registration.installing); refreshOffline(); });
      refreshOffline();
    } catch {
      offline.active = Boolean(service.controller);
      offline.status = offline.active ? "ready" : "error";
      offline.message = "教材の保存・更新を確認できませんでした。接続後にもう一度確認できます。";
      notify();
    }
  }

  async function checkForUpdate() {
    if (!registration) { await initializeOffline(); return getReadiness().offline; }
    try { await registration.update(); offline.message = "更新を確認しました。"; refreshOffline(); }
    catch { offline.message = "更新を確認できません。接続を確かめてからもう一度お試しください。"; notify(); }
    return getReadiness().offline;
  }

  function requestUpdate() {
    const waiting = registration?.waiting;
    if (!waiting || waiting.state === "redundant") return false;
    if (!global.confirm("新しい教材を開き直します。途中の操作は終了します。保存済みの学習記録は残ります。更新しますか？")) return false;
    stopSpeech("update");
    updateRequested = true;
    offline.message = "新しい教材へ切り替えています。";
    notify();
    try { waiting.postMessage({ type: "SKIP_WAITING" }); }
    catch { updateRequested = false; offline.message = "更新できませんでした。もう一度お試しください。"; notify(); return false; }
    return true;
  }

  function voiceMessage() {
    return {
      pending: "英語音声の準備を待っています。少し待って「音声を確認」を押してください。",
      ready: "端末内の英語音声を使えます。音が実際に聞こえるかはテストで確かめてください。",
      unavailable: "端末内の英語音声が見つかりません。文字で練習するか、端末に英語音声を追加してください。",
      unsupported: "このブラウザでは英語の読み上げを使えません。文字で練習できます。"
    }[voiceStatus];
  }

  function offlineMessage() {
    const connection = global.navigator?.onLine === false ? "オフライン。" : "";
    return connection + ({
      "not-started": "教材の保存状態を確認します。",
      unsupported: "この開き方ではオフライン保存を使えません。",
      installing: "オフライン用の教材を保存中です。",
      ready: "保存した教材をオフラインで使えます。音声は端末の準備が必要です。",
      waiting: "新しい教材があります。区切りのよいところで更新できます。",
      error: "教材をオフライン用に保存できませんでした。"
    }[offline.status] || "教材の保存状態を確認しています。") + (offline.message ? " " + offline.message : "");
  }

  function speechMessage() {
    if (speech.status === "unavailable") {
      if (speech.reason === "page-hidden") return "この画面を開いてから、音声ボタンを押してください。";
      if (speech.reason === "invalid-text") return "読み上げる英文を確認してください。";
      return voiceMessage();
    }
    return {
      idle: "音はボタンを押したときだけ再生します。",
      starting: "音声を準備しています。",
      speaking: "英語を再生しています。",
      ended: "再生が終わりました。聞こえたかを自分で確かめてください。",
      cancelled: "音声を止めました。",
      error: "音声を最後まで再生できませんでした。もう一度聞くか、文字を使ってください。"
    }[speech.status] || "";
  }

  function renderStatus() {
    if (!root) return;
    const text = (selector, value) => { const node = root.querySelector(selector); if (node) node.textContent = value; };
    text("[data-st-offline]", offlineMessage());
    text("[data-st-voice]", voiceMessage());
    text("[data-st-speech]", speechMessage());
    text("[data-st-voices]", localVoices.length ? localVoices.map(voice => voice.name + "（" + voice.lang + "）").join(" / ") : "利用できる端末内英語音声：まだありません。");
    text("[data-st-pref-note]", preferencesSaved ? "表示の設定だけをこのブラウザに保存します。学習記録は変わりません。" : "このブラウザには設定を保存できません。今開いている画面には反映しています。");
    const update = root.querySelector("[data-st-update]");
    if (update) { update.hidden = !offline.waiting; update.disabled = updateRequested; }
    for (const button of root.querySelectorAll("[data-st-pref]")) button.setAttribute("aria-pressed", String(preferences[button.dataset.stPref]));
  }

  function exportChecksheet() {
    const snapshot = getReadiness();
    const lines = ["# English Station 端末・音声確認シート", "", "作成日時: " + new Date().toISOString(), "", "## 自動取得した参考情報", "", "- ページ: " + String(mountOptions.page || "未指定"), "- 端末内英語音声の状態: " + snapshot.voiceStatus, "- 音声: " + (snapshot.localEnglishVoices.map(voice => voice.name + " (" + voice.lang + ")").join(", ") || "未検出"), "- 教材保存状態: " + snapshot.offline.status, "- 通信状態: " + (snapshot.online ? "オンライン" : "オフライン"), "", "自動取得は、人による音質・発音・実端末操作の確認を意味しません。", "フォニックス44音は Microsoft Zira Desktop で IPA を指定して作った埋め込み合成音声です。人による録音・専門家監修済み素材ではありません。", "このシートのチェックは確認者の申告であり、認証ではありません。未実施の項目は空欄のまま残します。", ""];
    for (const [key, label] of Object.entries(deviceLabels)) {
      const device = deviceChecks[key];
      const clean = value => String(value || "未記入").replace(/[\r\n]/g, " ");
      lines.push("## " + label, "", "- 機種 / OS: " + clean(device.model), "- ブラウザ / バージョン: " + clean(device.browser), "- 確認者・確認日（任意）: " + clean(device.reviewer), "");
      for (const [id, labelText] of Object.entries(checkLabels)) lines.push("- [" + (device.checks[id] ? "x" : " ") + "] " + labelText);
      lines.push("");
    }
    return lines.join("\n");
  }

  function downloadChecksheet() {
    const url = global.URL.createObjectURL(new global.Blob([exportChecksheet()], { type: "text/markdown;charset=utf-8" }));
    const link = doc.createElement("a");
    link.href = url; link.download = "english-station-device-check-" + new Date().toISOString().slice(0, 10) + ".md";
    doc.body.append(link); link.click(); link.remove();
    global.setTimeout(() => global.URL.revokeObjectURL(url), 1000);
  }

  function printChecksheet() {
    let sheet = doc.querySelector(".st-checksheet-print");
    if (!sheet) { sheet = doc.createElement("section"); sheet.className = "st-checksheet-print"; doc.body.append(sheet); }
    sheet.textContent = exportChecksheet();
    doc.body.classList.add("st-printing-checksheet");
    const cleanup = () => doc.body.classList.remove("st-printing-checksheet");
    global.addEventListener?.("afterprint", cleanup, { once: true });
    try { global.print(); } catch { cleanup(); }
  }

  function renderDeviceForm() {
    const form = root.querySelector("[data-st-device-form]");
    const device = deviceChecks[selectedDevice];
    form.hidden = !device;
    for (const button of root.querySelectorAll("[data-st-device]")) button.setAttribute("aria-pressed", String(button.dataset.stDevice === selectedDevice));
    if (!device) return;
    root.querySelector("[data-st-device-title]").textContent = deviceLabels[selectedDevice];
    for (const input of root.querySelectorAll("[data-st-device-field]")) input.value = device[input.dataset.stDeviceField];
    for (const input of root.querySelectorAll("[data-st-check]")) input.checked = Boolean(device.checks[input.dataset.stCheck]);
  }

  function mount(options = {}) {
    if (root) return root;
    if (!doc?.body) { doc?.addEventListener("DOMContentLoaded", () => mount(options), { once: true }); return null; }
    mountOptions = options && typeof options === "object" ? options : {};
    root = doc.createElement("section");
    root.className = "station-tools";
    root.setAttribute("aria-label", "音・表示・オフラインのサポート");
    root.innerHTML = `<div class="st-top"><button type="button" data-st-toggle aria-expanded="false" aria-controls="station-tools-panel">音と表示のサポート</button><p data-st-offline role="status"></p><button type="button" data-st-update hidden>新しい教材に更新</button></div>
      <div id="station-tools-panel" class="st-panel" hidden><h2>音と表示のサポート</h2>
      <div class="st-columns"><section><h3>英語の音をたしかめる</h3><p data-st-voice role="status"></p><p class="st-muted" data-st-voices></p><div class="st-actions"><button type="button" data-st-refresh>音声を確認</button><button type="button" data-st-listen>英語の音をためす</button><button type="button" data-st-stop>音を止める</button></div><p lang="en">Hello. Let's learn English together.</p><p data-st-speech role="status"></p><p class="st-muted">音が出ないときは音量・消音設定も確認してください。マイクは使いません。</p></section>
      <section><h3>見やすさをえらぶ</h3><div class="st-preferences"><button type="button" data-st-pref="largeType" aria-pressed="false">文字を大きく</button><button type="button" data-st-pref="highContrast" aria-pressed="false">くっきり表示</button><button type="button" data-st-pref="reducedMotion" aria-pressed="false">動きを少なく</button><button type="button" data-st-pref="slowSpeech" aria-pressed="false">サポート音声をゆっくり</button></div><p class="st-muted" data-st-pref-note></p><button type="button" data-st-check-update>教材の更新を確認</button></section></div>
      <details class="st-checksheet"><summary>先生・保護者：端末と音声の確認シート</summary><p>実際に使う端末を選び、人が確かめた項目だけにチェックを付けます。画面を閉じると入力は消えます。必要なときは保存・印刷してください。</p><p>フォニックス44音は埋め込み合成音声です。音声の専門家による確認済みを意味しません。</p><div class="st-devices">${Object.entries(deviceLabels).map(([id, label]) => `<button type="button" data-st-device="${id}" aria-pressed="false">${label}</button>`).join("")}</div><section data-st-device-form hidden><h3 data-st-device-title></h3><div class="st-fields"><label>機種 / OS<input type="text" data-st-device-field="model" maxlength="100" autocomplete="off"></label><label>ブラウザ / バージョン<input type="text" data-st-device-field="browser" maxlength="100" autocomplete="off"></label><label>確認者・確認日（任意）<input type="text" data-st-device-field="reviewer" maxlength="100" autocomplete="off"></label></div><div class="st-checks">${Object.entries(checkLabels).map(([id, label]) => `<label><input type="checkbox" data-st-check="${id}"><span>${label}</span></label>`).join("")}</div></section><div class="st-actions"><button type="button" data-st-download>確認シートを保存</button><button type="button" data-st-print>確認シートを印刷</button></div></details></div>`;
    (mountOptions.target || doc.body).append(root);
    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || !root.contains(button)) return;
      const has = name => button.hasAttribute(name);
      if (has("data-st-toggle")) {
        const panel = root.querySelector("#station-tools-panel"); panel.hidden = !panel.hidden;
        button.setAttribute("aria-expanded", String(!panel.hidden));
      } else if (button.dataset.stPref) setPreferences({ [button.dataset.stPref]: !preferences[button.dataset.stPref] });
      else if (has("data-st-refresh")) { refreshVoices(); notify(); }
      else if (has("data-st-listen")) speak("Hello. Let's learn English together.");
      else if (has("data-st-stop")) stopSpeech();
      else if (has("data-st-update")) requestUpdate();
      else if (has("data-st-check-update")) checkForUpdate();
      else if (button.dataset.stDevice && deviceChecks[button.dataset.stDevice]) { selectedDevice = button.dataset.stDevice; renderDeviceForm(); }
      else if (has("data-st-download")) downloadChecksheet();
      else if (has("data-st-print")) printChecksheet();
    });
    root.addEventListener("change", event => {
      const device = deviceChecks[selectedDevice]; if (!device) return;
      const input = event.target;
      if (["model", "browser", "reviewer"].includes(input.dataset.stDeviceField)) device[input.dataset.stDeviceField] = input.value.slice(0, 100);
      if (Object.hasOwn(checkLabels, input.dataset.stCheck)) device.checks[input.dataset.stCheck] = input.checked;
    });
    applyPreferences(); renderStatus();
    if (mountOptions.register !== false) initializeOffline();
    return root;
  }

  refreshVoices(); applyPreferences();
  if (supported) {
    const changed = () => { refreshVoices(true); notify(); };
    if (synth.addEventListener) synth.addEventListener("voiceschanged", changed);
    else {
      const previous = synth.onvoiceschanged;
      synth.onvoiceschanged = event => { if (typeof previous === "function") previous.call(synth, event); changed(); };
    }
    global.setTimeout(() => { refreshVoices(true); notify(); }, 2500);
  }
  doc?.addEventListener("visibilitychange", () => { if (doc.hidden) stopSpeech("hidden"); });
  global.addEventListener?.("pagehide", () => stopSpeech("navigation"));
  global.addEventListener?.("offline", notify);
  global.addEventListener?.("online", notify);
  global.StationTools = Object.freeze({ mount, speak, stopSpeech, getReadiness, subscribe, setPreferences, checkForUpdate, requestUpdate, exportChecksheet });
})(typeof window !== "undefined" ? window : globalThis);
