/* A36: opt-in studio files. Independent of all legacy learning/profile storage. */
(function (root) {
  'use strict';
  const KEY = 'english_station_creations_v1';
  const FORMAT = 'english-station-studio-work';
  const MAX_WORKS = 12;
  const MAX_BYTES = 102400;
  const isObject = value => !!value && typeof value === 'object' && !Array.isArray(value);
  function title(value, kind) {
    if (value !== undefined && (typeof value !== 'string' || value.length > 80)) throw new Error('作品名を40文字以内で入力してください。');
    return (value || studioSpec(kind)?.title || 'わたしの作品').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 40);
  }
  function normalizeWork(input) {
    if (!isObject(input) || !validStudioWork(input)) throw new Error('作品の種類・部品・置き場所を確認できません。');
    const work = createPizzaStudio(input.kind);
    work.sauce = input.sauce;
    work.slots = input.slots.slice();
    work.done = input.done === true && studioReady(work);
    work.voice = false;
    return work;
  }
  function snapshot(work) {
    const safe = normalizeWork(work);
    return { kind: safe.kind, sauce: safe.sauce, slots: safe.slots.slice(), done: safe.done };
  }
  function encode(work, label) {
    const safe = snapshot(work);
    return JSON.stringify({ format: FORMAT, version: 1, title: title(label, safe.kind), work: safe }, null, 2);
  }
  function decode(text) {
    if (typeof text !== 'string' || text.length > MAX_BYTES) throw new Error('100KB以下の作品ファイルを選んでください。');
    let data;
    try { data = JSON.parse(text); } catch { throw new Error('作品ファイルを読めませんでした。JSON形式を確認してください。'); }
    if (!isObject(data) || data.format !== FORMAT || data.version !== 1) throw new Error('この版で開ける星間通信局の作品ファイルを選んでください。');
    const work = normalizeWork(data.work);
    return { title: title(data.title, work.kind), work };
  }
  function read(storage) {
    let text;
    try { text = storage.getItem(KEY); } catch { return { ok: false, works: [], message: 'この端末の作品置き場を開けません。作品ファイルを使えます。' }; }
    if (text === null) return { ok: true, works: [] };
    try {
      if (text.length > MAX_BYTES * MAX_WORKS) throw new Error('size');
      const data = JSON.parse(text);
      if (!isObject(data) || data.version !== 1 || !Array.isArray(data.works) || data.works.length > MAX_WORKS) throw new Error('format');
      const ids = new Set();
      const works = data.works.map(entry => {
        if (!isObject(entry) || typeof entry.id !== 'string' || !/^w-[a-z0-9-]{1,90}$/.test(entry.id) || ids.has(entry.id)) throw new Error('id');
        if (typeof entry.createdAt !== 'string' || entry.createdAt.length > 30 || !Number.isFinite(Date.parse(entry.createdAt))) throw new Error('date');
        ids.add(entry.id);
        const work = snapshot(entry.work);
        return { id: entry.id, title: title(entry.title, work.kind), createdAt: entry.createdAt, work };
      });
      return { ok: true, works };
    } catch {
      return { ok: false, works: [], message: '作品置き場の形式を確認できません。保存済みの内容はそのままです。新しい作品はファイルに残せます。' };
    }
  }
  function save(storage, work, label, now = new Date(), random = Math.random) {
    const previous = read(storage);
    if (!previous.ok) return previous;
    if (previous.works.length >= MAX_WORKS) return { ...previous, ok: false, message: '作品置き場は12こまでです。作品ファイルに残すか、不要な作品を選んで整理してください。' };
    try {
      const safe = snapshot(work);
      if (!safe.slots.some(Boolean)) return { ok: false, message: '部品を置いた作品を保存できます。' };
      let id = 'w-' + now.getTime().toString(36) + '-' + random().toString(36).slice(2, 10);
      while (previous.works.some(entry => entry.id === id)) id += '-x';
      const entry = { id, title: title(label, safe.kind), createdAt: now.toISOString(), work: safe };
      const works = [entry, ...previous.works];
      storage.setItem(KEY, JSON.stringify({ version: 1, works }));
      return { ok: true, entry, works, message: '作品をこの端末に残しました。' };
    } catch { return { ok: false, message: '作品を保存できませんでした。作品ファイルに残せます。' }; }
  }
  function remove(storage, id) {
    const previous = read(storage);
    if (!previous.ok) return previous;
    if (!previous.works.some(entry => entry.id === id)) return { ok: false, message: '作品が見つかりません。' };
    try {
      const works = previous.works.filter(entry => entry.id !== id);
      storage.setItem(KEY, JSON.stringify({ version: 1, works }));
      return { ok: true, works };
    } catch { return { ok: false, message: '作品を整理できませんでした。元の内容はそのままです。' }; }
  }
  function browserStorage() {
    try { return root.localStorage; } catch { return { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } }; }
  }
  function download(work, label) {
    const blob = new Blob([encode(work, label)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url;
    link.download = 'english-station-' + work.kind + '-work.json';
    document.body.append(link); link.click(); link.remove();
    root.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  root.StationCreations = Object.freeze({ KEY, FORMAT, MAX_WORKS, MAX_BYTES, normalizeWork, snapshot, encode, decode, read, save, remove,
    readLocal: () => read(browserStorage()),
    saveLocal: (work, label) => save(browserStorage(), work, label),
    removeLocal: id => remove(browserStorage(), id),
    download
  });
})(globalThis);
