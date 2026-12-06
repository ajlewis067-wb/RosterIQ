/* Generic discrete-time feasibility kernel. Times are integer slots. */
(function(root){
'use strict';
function validate(m,rows){const errors=[],state=m.people.map(()=>({run:0,rest:Infinity}));if(rows.length!==m.slots.length)return ['Incomplete horizon'];for(let t=0;t<rows.length;t++){const row=rows[t],req=m.slots[t],used=new Set();if(row.length!==req.length)errors.push('Coverage '+t);for(let j=0;j<req.length;j++){const i=row[j],p=m.people[i];if(!p||used.has(i)||!p.available[t]||!req[j].every(q=>p.qualifications.includes(q)))errors.push('Eligibility '+t+':'+j);used.add(i)}for(let i=0;i<m.people.length;i++){const p=m.people[i],s=state[i];if(used.has(i)){if(!s.run&&s.rest<p.recovery)errors.push('Recovery '+t+':'+i);if(++s.run>p.maxDuty)errors.push('Duty '+t+':'+i);s.rest=0}else{if(s.run&&s.run<(p.minDuty||1))errors.push('Minimum duty '+t+':'+i);s.run=0;s.rest=p.available[t]?s.rest+1:0}}}for(let i=0;i<state.length;i++)if(state[i].run&&state[i].run<(m.people[i].minDuty||1))errors.push('Terminal minimum duty '+i);return errors}
function solve(m,{maxNodes=100000,ms=2000}={}){const start=Date.now(),n=m.people.length,T=m.slots.length;let nodes=0,limited=false;const rows=[],run=Array(n).fill(0),rest=Array(n).fill(Infinity),load=Array(n).fill(0);const eligible=m.slots.map((r,t)=>r.map(q=>m.people.map((p,i)=>p.available[t]&&q.every(k=>p.qualifications.includes(k))?i:-1).filter(i=>i>=0)));// Necessary capacity bound over the whole horizon, including each repeated qualification requirement.
const groups=new Map();for(let t=0;t<T;t++)for(let j=0;j<m.slots[t].length;j++){const key=JSON.stringify([...m.slots[t][j]].sort());if(!groups.has(key))groups.set(key,{q:m.slots[t][j],demand:0});groups.get(key).demand++}
function capacity(p){const d=p.maxDuty,r=p.recovery;return Math.min(p.available.filter(Boolean).length,Math.floor(T/(d+r))*d+Math.min(d,T%(d+r)))}
const total=m.slots.reduce((a,r)=>a+r.length,0);if(m.people.reduce((a,p)=>a+capacity(p),0)<total||[...groups.values()].some(g=>m.people.filter(p=>g.q.every(q=>p.qualifications.includes(q))).reduce((a,p)=>a+capacity(p),0)<g.demand))return {status:'infeasible',reason:'Necessary duty capacity insufficient',nodes,ms:Date.now()-start};
function budget(){if(++nodes>maxNodes||Date.now()-start>=ms){limited=true;return false}return true}// Explicit DFS stack: one frame per assignment, no JS recursion.
function frame(t,k,row,used,order){return {t,k,row,used,order,next:0,candidates:null,undo:null}}
function first(t){const req=eligible[t];return frame(t,0,Array(req.length),new Set(),req.map((_,i)=>i).sort((a,b)=>req[a].length-req[b].length))}
const stack=T?[first(0)]:[];let found=T===0;
function pop(){const f=stack.pop();if(f.undo)f.undo()}
while(stack.length&&!found){if(!budget())break;const f=stack[stack.length-1],{t,k,row,used,order}=f;
if(k===order.length){if(f.next++){pop();continue}if(run.some((v,i)=>v&&v<(m.people[i].minDuty||1)&&!used.has(i)))continue;
const oldRun=run.slice(),oldRest=rest.slice();for(let i=0;i<n;i++){if(used.has(i)){run[i]++;rest[i]=0;load[i]++}else{run[i]=0;rest[i]=m.people[i].available[t]?rest[i]+1:0}}rows.push(row.slice());
const undo=()=>{rows.pop();for(let i=0;i<n;i++){run[i]=oldRun[i];rest[i]=oldRest[i];if(used.has(i))load[i]--}};
if(t+1===T){if(run.every((v,i)=>!v||v>=(m.people[i].minDuty||1))){found=true;break}undo();continue}const child=first(t+1);child.undo=undo;stack.push(child);continue}
const j=order[k];if(!f.candidates)f.candidates=eligible[t][j].filter(i=>!used.has(i)&&run[i]<m.people[i].maxDuty&&(run[i]||rest[i]>=m.people[i].recovery)).sort((a,b)=>Number(run[b]>0)-Number(run[a]>0)||load[a]-load[b]);
if(f.next>=f.candidates.length){pop();continue}const i=f.candidates[f.next++];row[j]=i;used.add(i);const child=frame(t,k+1,row,used,order);child.undo=()=>used.delete(i);stack.push(child);
}
if(found){const errors=validate(m,rows);return {status:errors.length?'invalid':'feasible',rows,errors,nodes,ms:Date.now()-start}}return {status:limited?'unknown':'infeasible',nodes,ms:Date.now()-start}}
const api={solve,validate};if(typeof module!=='undefined')module.exports=api;else root.RosterIQUniversal=api;
})(typeof self!=='undefined'?self:globalThis);
