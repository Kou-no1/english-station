(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 let grade=3;const checks=new Set();
 function storage(){try{return window.localStorage;}catch{return {getItem(){throw new Error('denied');},setItem(){throw new Error('denied');}};}}
 function render(){
  const p=StationFamily.plan(grade,date);
  $('plan-date').textContent=date.replaceAll('-',' / ');
  document.querySelectorAll('[data-family-grade]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.familyGrade)===grade)));
  $('daily-plan').innerHTML=p.steps.map((step,i)=>'<article class="plan-card"><span class="plan-number">'+(i+1)+'</span><span class="plan-minutes">めやす '+step.minutes+'分</span><h3>'+esc(step.title)+'</h3><p>'+esc(step.text)+'</p><a class="action" href="'+esc(step.href)+'"'+(step.href.startsWith('#')?'':' target="_blank" rel="noopener"')+'>'+esc(step.label)+'</a></article>').join('');
  $('family-talk').innerHTML='<h2 id="talk-title" tabindex="-1">親子でひとこと</h2><p>'+esc(p.hint)+'</p><div class="talk-phrase"><p lang="en">'+esc(p.question)+'</p><p lang="en">'+esc(p.answer)+'</p></div><button type="button" id="hear-family-phrase">英語のお手本を聞く</button><p class="muted">おうちの方へ：言い終わるまで待ち、伝わった内容に答えてみてください。</p>';
  $('hear-family-phrase').addEventListener('click',()=>window.StationTools?.speak(p.question+' '+p.answer));
  renderChecks();
 }
 function renderChecks(){document.querySelectorAll('[data-reflect]').forEach(b=>b.setAttribute('aria-pressed',String(checks.has(b.dataset.reflect))));$('reflection-feedback').textContent=checks.size?'やってみたことが見つかったね。また、好きなときに話そう。':'ひとつの言葉から、やってみよう。';}
 function showNotes(){const result=StationFamily.read(storage());$('family-status').textContent=result.ok?'':result.message;$('family-notes').innerHTML=result.ok?(result.records.length?'<ul>'+result.records.map(r=>'<li>'+esc(r.date)+' · 小'+r.grade+'：'+r.checks.map(c=>esc(StationFamily.labels[c])).join('、')+'</li>').join('')+'</ul>':'<p>保存した振り返りはまだありません。</p>'):'';return result;}
 document.querySelectorAll('[data-family-grade]').forEach(b=>b.addEventListener('click',()=>{grade=Number(b.dataset.familyGrade);checks.clear();window.StationTools?.stopSpeech();render();$('family-status').textContent='';}));
 document.querySelectorAll('[data-reflect]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.reflect;checks.has(key)?checks.delete(key):checks.add(key);renderChecks();}));
 $('save-family-note').addEventListener('click',()=>{$('family-status').textContent=StationFamily.save(storage(),grade,date,[...checks]).message;});
 $('show-family-notes').addEventListener('click',showNotes);
 $('export-family-notes').addEventListener('click',()=>{const result=showNotes();if(!result.ok)return;const blob=new Blob([JSON.stringify({format:'english-station-family-notes',version:1,records:result.records},null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='english-station-family-notes.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 const supplied=new URLSearchParams(location.search).get('grade');if(Object.hasOwn(StationFamily.routes,supplied))grade=Number(supplied);
 render();window.StationTools?.mount({page:'family'});
})();
