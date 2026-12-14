(function(g){"use strict";
const items=["説明を聞いて活動を始められた","英語で伝える機会があった","聞き返し・言い直しができる場面があった","役割交代または個人活動が進んだ","絵・文字・音声の支援が役立った","予定時間内に振り返りができた"];
const labels=["未観察","観察できた","改善が必要","対象外"];
function summary(values){return labels.map((_,i)=>items.filter((_,j)=>values[j]===i).length);}
function report(plan,values){return ["# 星間通信局 授業試行メモ","教材："+plan.lesson.title,"時間："+plan.minutes+"分","形態："+plan.modeTitle,"","※授業改善の観察であり、児童の成績ではありません。",...items.map((s,i)=>"- "+s+"："+(labels[values[i]]||labels[0])),"","次回の改善案は印刷後に記入してください。"].join("\n");}
g.StationTrial=Object.freeze({items:Object.freeze(items),labels:Object.freeze(labels),summary,report});
if(!g.document)return;
const d=g.document,$=id=>d.getElementById(id),data=g.StationLessons,values=items.map(()=>0);
let plan;
function render(){plan=data.buildPlan($("trial-lesson").value,Number($("trial-time").value),$("trial-mode").value);$("trial-link").href="teach.html?"+new URLSearchParams({lesson:plan.lesson.id,minutes:plan.minutes,mode:plan.mode});$("trial-summary").textContent=summary(values).map((n,i)=>labels[i]+" "+n+"件").join(" / ");$("trial-report").textContent=report(plan,values);}
for(const l of data.lessons){const o=d.createElement("option");o.value=l.id;o.textContent=l.title;$("trial-lesson").append(o);}
const q=new URLSearchParams(g.location.search);if(data.lessons.some(l=>l.id===q.get("lesson")))$("trial-lesson").value=q.get("lesson");
for(const [id,key] of [["trial-time","minutes"],["trial-mode","mode"]])if([...$(id).options].some(o=>o.value===q.get(key)))$(id).value=q.get(key);
items.forEach((item,i)=>{const field=d.createElement("fieldset");field.className="pf-task";const legend=d.createElement("legend");legend.textContent=item;field.append(legend);const group=d.createElement("div");group.className="pf-options";labels.forEach((label,j)=>{const b=d.createElement("button");b.type="button";b.textContent=label;b.setAttribute("aria-pressed",String(j===0));b.onclick=()=>{values[i]=j;for(const x of group.children)x.setAttribute("aria-pressed",String(x===b));render();};group.append(b);});field.append(group);$("trial-items").append(field);});
for(const id of ["trial-lesson","trial-time","trial-mode"])$(id).onchange=()=>{values.fill(0);for(const group of $("trial-items").querySelectorAll(".pf-options"))[...group.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===0)));render();};
$("trial-print").onclick=()=>g.print();$("trial-save").onclick=()=>{const url=URL.createObjectURL(new Blob([report(plan,values)],{type:"text/plain;charset=utf-8"}));const a=d.createElement("a");a.href=url;a.download="english-station-trial.md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};g.StationTools?.mount({page:"trial"});render();
})(globalThis);
