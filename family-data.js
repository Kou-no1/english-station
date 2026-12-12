(function(root){
 'use strict';
 const KEY='english_station_family_notes_v1';
 const labels=Object.freeze({heard:'耳をすませた',said:'声に出した',asked:'聞き返した・言い直した'});
 const routes=Object.freeze({
  3:{listen:['food-listener','shape-signal','alphabet-finder'],studios:['pizza','parfait','monster'],question:'What do you like?',answer:'I like pizza.',hint:'好きなものをひとつ伝えよう。答えのpizzaは、好きなものにかえていいよ。'},
  4:{listen:['clock-listener','weekday-signal','weather-signal'],studios:['room','dress','pizza'],question:'What time is it?',answer:"It's three o'clock.",hint:'身のまわりの時計を見て、時刻をひとつ伝えよう。まずはちょうどの時刻から。'},
  5:{listen:['month-signal','school-picture','food-listener'],studios:['bento','robot','room'],question:'What would you like?',answer:"I'd like an apple, please.",hint:'お店の人とお客さんになって、ほしいものをひとつ伝えよう。'},
  6:{listen:['animal-clues','weather-signal','month-signal'],studios:['pet','room','bento'],question:'What do you want to be?',answer:'I want to be a teacher.',hint:'なってみたい仕事をひとつ伝えよう。今の気持ちで、自由に考えて大丈夫。'}
 });
 function validDate(date){if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;const t=Date.parse(date+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===date;}
 function plan(grade,date){
  if(!Object.hasOwn(routes,grade)||!validDate(date))return null;
  const route=routes[grade],day=Math.floor(Date.parse(date+'T00:00:00Z')/86400000),i=day%route.listen.length;
  return {grade:Number(grade),date,question:route.question,answer:route.answer,hint:route.hint,steps:[
   {id:'listen',title:'耳をすませる',minutes:1,text:'英語を聞いて、絵やことばを選ぼう。音声が使えないときは文字でも練習できるよ。',href:'activities.html?activity='+route.listen[i],label:'聞いてえらぶ'},
   {id:'create',title:'つくって伝える',minutes:3,text:'すきな作品をつくって、紹介の英語をひとこと言ってみよう。',href:'activities.html?studio='+route.studios[i],label:'工房をひらく'},
   {id:'talk',title:'ひとこと話す',minutes:1,text:'下の親子カードを使って、おうちの人と話そう。ひとりで言ってみても大丈夫。',href:'#talk-title',label:'親子カードへ'}
  ]};
 }
 function read(storage){
  try{const raw=storage.getItem(KEY);if(raw===null)return {ok:true,records:[]};const data=JSON.parse(raw);
   if(!data||data.version!==1||!Array.isArray(data.records)||data.records.length>30)throw new Error('format');
   const seen=new Set();const records=data.records.map(item=>{
    if(!item||!validDate(item.date)||!Object.hasOwn(routes,item.grade)||!Array.isArray(item.checks)||item.checks.length>3||!item.checks.every(c=>Object.hasOwn(labels,c))||new Set(item.checks).size!==item.checks.length)throw new Error('item');
    const id=item.date+':'+item.grade;if(seen.has(id))throw new Error('duplicate');seen.add(id);
    return {date:item.date,grade:Number(item.grade),checks:item.checks.slice()};
   });return {ok:true,records};
  }catch{return {ok:false,records:[],message:'振り返りを読み込めませんでした。保存済みの内容はそのままです。'};}
 }
 function save(storage,grade,date,checks){
  const old=read(storage);if(!old.ok)return old;
  if(!plan(grade,date)||!Array.isArray(checks)||!checks.length||checks.length>3||!checks.every(c=>Object.hasOwn(labels,c)))return {ok:false,message:'やってみたことをひとつ選んでください。'};
  const record={grade:Number(grade),date,checks:[...new Set(checks)]};
  const records=[record,...old.records.filter(r=>r.grade!==record.grade||r.date!==date)].slice(0,30);
  try{storage.setItem(KEY,JSON.stringify({version:1,records}));return {ok:true,records,message:'この端末に、きょうの振り返りを残しました。'};}catch{return {ok:false,message:'この端末には保存できませんでした。振り返りは画面で確認できます。'};}
 }
 root.StationFamily=Object.freeze({KEY,labels,routes,validDate,plan,read,save});
})(globalThis);
