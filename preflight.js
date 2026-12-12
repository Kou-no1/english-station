/* A38: classroom preflight. Manual observations stay in memory; no learner record or telemetry access. */
(function(global){
 "use strict";
 const TASKS=Object.freeze([
  {id:"voice",title:"英文が聞こえる",detail:"4つのお手本を実際に聞き、音量・明瞭さを確認する。"},
  {id:"stop",title:"音声を止められる",detail:"再生中に停止し、別の英文へ切り替えて重ならないことを確認する。"},
  {id:"touch",title:"タップ・ドラッグ",detail:"下の選択練習とピザ工房で、実際に指またはマウスを使う。"},
  {id:"keyboard",title:"キーボード操作",detail:"TabとEnterでボタンを選び、フォーカスが見えることを確認する。"},
  {id:"display",title:"表示・投影",detail:"実際に使う縦横・拡大表示・投影で、文字や絵を読めるか確認する。"},
  {id:"offline",title:"オフラインで再読み込み",detail:"保存済みの教材を機内モードで開き直す。音声も別に確認する。"},
  {id:"qr",title:"QR・紙教材",detail:"必要な資料を試し刷りし、実端末でQRから教材を開く。"},
  {id:"pair",title:"ふたりで伝える",detail:"架空の作品で役割を交代し、相手に答えが見えないことを確かめる。"}
 ].map(Object.freeze));
 const SAMPLES=Object.freeze([
  ["greeting","Hello. Let's learn English together."],
  ["food","It has two tomato slices."],
  ["position","There is a chair in the center."],
  ["parts","It has three eyes. One more time, please."]
 ].map(Object.freeze));
 const LABELS=Object.freeze({pending:"未確認",pass:"確認できた",issue:"要対応"});
 const CACHE_LABELS=Object.freeze({complete:"一覧の全ファイルあり",partial:"不足あり",unknown:"一覧を確認できない",error:"確認エラー"});
 function createObservations(){return Object.fromEntries(TASKS.map(t=>[t.id,"pending"]));}
 function setObservation(state,id,value){
  if(!state||!TASKS.some(t=>t.id===id)||!Object.hasOwn(LABELS,value))return false;
  state[id]=value;return true;
 }
 function summarize(state){
  const totals={pending:0,pass:0,issue:0};
  for(const t of TASKS){const value=state?.[t.id];totals[Object.hasOwn(LABELS,value)?value:"pending"]++;}
  return totals;
 }
 function validManifest(list){
  return Array.isArray(list)&&list.length>0&&list.length<=500&&new Set(list).size===list.length&&list.every(x=>typeof x==="string"&&/^[A-Za-z0-9_./-]+$/.test(x)&&!x.startsWith("/")&&!x.split("/").some(s=>s===".."||s==="."||!s))&&["index.html","activities.html","offline-assets.json"].every(x=>list.includes(x));
 }
 async function inspectCaches(store,scope){
  if(!store||typeof store.keys!=="function"||typeof store.match!=="function")return {status:"unsupported",caches:[]};
  try{
   const names=(await store.keys()).filter(n=>typeof n==="string"&&n.startsWith("english-station-")).sort().reverse();
   const results=[];
   for(const name of names.slice(0,8)){
    try{
     const response=await store.match(new URL("offline-assets.json",scope).href,{cacheName:name});
     if(!response?.ok){results.push({name,status:"unknown",total:0,present:0,missing:[]});continue;}
     const list=await response.json();
     if(!validManifest(list)){results.push({name,status:"unknown",total:0,present:0,missing:[]});continue;}
     const found=await Promise.all(list.map(async relative=>{
      const saved=await store.match(new URL(relative,scope).href,{cacheName:name});
      return saved?.ok===true;
     }));
     const missing=list.filter((_,i)=>!found[i]);
     results.push({name,status:missing.length?"partial":"complete",total:list.length,present:list.length-missing.length,missing});
    }catch{results.push({name,status:"error",total:0,present:0,missing:[]});}
   }
   return {status:results.length?"available":"none",caches:results,truncated:names.length>8};
  }catch{return {status:"error",caches:[]};}
 }
 function reportText(state,info,cacheReport){
  const totals=summarize(state);
  const lines=["# 星間通信局 授業前確認（A38）","",
   "自動取得は実機で音を聞いた・授業を実施した・専門家が確認したことを意味しません。",
   "チェックは利用者の申告です。児童の氏名・学習記録・端末識別子は含めません。","",
   "## 人が確認した結果",
   "確認できた "+totals.pass+" / "+TASKS.length+"、要対応 "+totals.issue+"、未確認 "+totals.pending,
   ...TASKS.map(t=>"- "+t.title+"："+LABELS[Object.hasOwn(LABELS,state?.[t.id])?state[t.id]:"pending"]),"",
   "## 自動で取得した参考情報",
   "- 表示領域："+(info?.viewport||"未取得"),
   "- ネット接続のブラウザ表示："+(info?.online===true?"オンライン":info?.online===false?"オフライン":"不明"),
   "- Service Worker の制御："+(info?.controlled===true?"あり":info?.controlled===false?"なし":"不明"),
   "- 端末内英語音声："+(info?.voiceStatus||"未取得"),
   "- 保存一覧の確認："+(cacheReport?.status||"未実施")];
  for(const row of cacheReport?.caches||[]){
   lines.push("- "+row.name+"："+(CACHE_LABELS[row.status]||"不明")+"（"+row.present+" / "+row.total+"）");
   for(const path of row.missing||[])lines.push("  - 不足："+path);
  }
  lines.push("","保存一覧の存在は、現在の制御版やオフライン実動作、ファイル内容の完全性を保証しません。");
  return lines.join("\n")+"\n";
 }
 global.StationPreflight=Object.freeze({TASKS,SAMPLES,LABELS,CACHE_LABELS,createObservations,setObservation,summarize,validManifest,inspectCaches,reportText});
 if(!global.document)return;
 const doc=global.document,$=id=>doc.getElementById(id);
 if(!$("preflight"))return;
 const state=createObservations();
 let cacheReport=null,cacheBusy=false,selection=0,speechToken=0;
 const info=()=>{
  const readiness=global.StationTools?.getReadiness();
  return {viewport:Math.round(global.innerWidth)+" × "+Math.round(global.innerHeight)+" CSS px",online:global.navigator.onLine,controlled:Boolean(global.navigator.serviceWorker?.controller),voiceStatus:readiness?.voiceStatus||"未取得"};
 };
 function refreshInfo(){
  const i=info();
  $("pf-viewport").textContent=i.viewport;
  $("pf-network").textContent=i.online?"オンライン":"オフライン";
  $("pf-worker").textContent=i.controlled?"制御あり":"制御なし";
  $("pf-voice").textContent=({ready:"端末内英語音声あり",pending:"準備中",unavailable:"見つからない",unsupported:"非対応"})[i.voiceStatus]||"未取得";
 }
 function renderSummary(){
  const count=summarize(state);
  $("pf-summary").textContent="確認できた "+count.pass+" / "+TASKS.length+"　要対応 "+count.issue+"　未確認 "+count.pending;
  for(const button of $("pf-checks").querySelectorAll("button[data-observation]"))button.setAttribute("aria-pressed",String(state[button.dataset.observation]===button.dataset.value));
 }
 function renderChecks(){
  for(const item of TASKS){
   const article=doc.createElement("article");article.className="pf-task";
   const h=doc.createElement("h3");h.textContent=item.title;article.append(h);
   const p=doc.createElement("p");p.textContent=item.detail;article.append(p);
   const group=doc.createElement("div");group.className="pf-options";group.setAttribute("role","group");group.setAttribute("aria-label",item.title);
   for(const [value,label] of Object.entries(LABELS)){
    const button=doc.createElement("button");button.type="button";button.dataset.observation=item.id;button.dataset.value=value;button.textContent=label;button.setAttribute("aria-pressed",String(value==="pending"));group.append(button);
   }
   article.append(group);$("pf-checks").append(article);
  }
 }
 function renderCache(){
  const box=$("pf-cache-result");box.replaceChildren();
  const p=doc.createElement("p");p.textContent=({available:"見つかったキャッシュ（現在制御している版とは限りません）",none:"教材キャッシュは見つかりませんでした。",unsupported:"このブラウザでは確認できません。",error:"キャッシュ一覧を取得できませんでした。"})[cacheReport.status];box.append(p);
  for(const item of cacheReport.caches){
   const section=doc.createElement("section");section.className="pf-cache-row";
   const h=doc.createElement("h3");h.textContent=item.name;section.append(h);
   const status=doc.createElement("p");status.textContent=CACHE_LABELS[item.status]+"　"+item.present+" / "+item.total;section.append(status);
   if(item.missing.length){const details=doc.createElement("details");const summary=doc.createElement("summary");summary.textContent="不足ファイル "+item.missing.length+"件";details.append(summary);const ul=doc.createElement("ul");for(const path of item.missing){const li=doc.createElement("li");li.textContent=path;ul.append(li);}details.append(ul);section.append(details);}
   box.append(section);
  }
  if(cacheReport.truncated){const p=doc.createElement("p");p.textContent="表示は最大8キャッシュです。";box.append(p);}
 }
 async function checkCache(){
  if(cacheBusy)return;
  cacheBusy=true;$("pf-check-cache").disabled=true;$("pf-cache-result").textContent="一覧を確認しています。";
  try{cacheReport=await inspectCaches(global.caches,new URL("./",global.location.href));renderCache();}
  catch{$("pf-cache-result").textContent="一覧を確認できませんでした。";}
  finally{cacheBusy=false;$("pf-check-cache").disabled=false;refreshInfo();}
 }
 async function listen(id){
  const sample=SAMPLES.find(s=>s[0]===id);if(!sample)return;
  const token=++speechToken;$("pf-speech").textContent="再生を確認しています。";
  let result;
  try{result=await global.StationTools?.speak(sample[1]);}catch{}
  if(token!==speechToken)return;
  $("pf-speech").textContent=result?.status==="ended"?"再生終了の通知を受けました。実際に聞こえたかは人が確認してください。":result?.status==="cancelled"?"音声を停止しました。":"最後まで再生できませんでした。文字の支援や端末設定を確認してください。";
 }
 function exportReport(){
  const url=global.URL.createObjectURL(new Blob([reportText(state,info(),cacheReport)],{type:"text/markdown;charset=utf-8"}));
  const a=doc.createElement("a");a.href=url;a.download="english-station-classroom-preflight.md";doc.body.append(a);a.click();a.remove();global.setTimeout(()=>global.URL.revokeObjectURL(url),1000);
 }
 $("preflight").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.observation){setObservation(state,b.dataset.observation,b.dataset.value);renderSummary();}
  else if(b.dataset.sample)listen(b.dataset.sample);
  else if(b.id==="pf-stop"){speechToken++;global.StationTools?.stopSpeech();$("pf-speech").textContent="停止操作を行いました。";}
  else if(b.id==="pf-check-cache")checkCache();
  else if(b.dataset.practice!==undefined){selection=Number(b.dataset.practice);$("pf-practice-count").textContent=(selection+1)+" / 3";for(const p of $("pf-practice").querySelectorAll("button"))p.setAttribute("aria-pressed",String(p===b));}
  else if(b.id==="pf-reset"){if(global.confirm("この画面の確認結果だけを未確認に戻しますか？")){Object.assign(state,createObservations());renderSummary();}}
  else if(b.id==="pf-export")exportReport();
  else if(b.id==="pf-print")global.print();
 });
 renderChecks();renderSummary();refreshInfo();
 global.StationTools?.mount({page:"preflight"});
 global.StationTools?.subscribe(refreshInfo);
 for(const event of ["resize","online","offline"])global.addEventListener(event,refreshInfo);
})(typeof window!=="undefined"?window:globalThis);
