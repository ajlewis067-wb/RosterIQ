const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const defaults={people:Array.from({length:9},(_,i)=>({id:'D'+(i+1),quals:['LC','GC','CD','CIC'],trainer:i<3,active:true,start:'07:00',end:'15:00'})),positions:'LC,GC,CD,CIC',max:90,break:30,pre:15,post:30};let data;let storageIssue093='';try{let raw=localStorage.getItem('rosteriq-v6');if(raw){try{if(!localStorage.getItem('rosteriq-pre093'))localStorage.setItem('rosteriq-pre093',raw)}catch(e){storageIssue093='Migration backup unavailable';}data=JSON.parse(raw);if(!data||!Array.isArray(data.people))throw Error('Invalid database')}else data=defaults}catch(e){storageIssue093='Database could not be read; original storage will not be overwritten.';data=defaults} data.people.forEach(p=>{p.training=p.training||[];p.ojt=p.ojt||[]});if(!data.priorities){data.priorities=[];if(data===defaults){data.people[0].ojt=['LC'];data.people[8].quals=['GC','CD'];data.people[8].training=['LC'];data.priorities=[{trainer:'D1',trainee:'D9',position:'LC'}]}}data.library=data.library||[];data.profile=data.profile||'Generic';data.preferred=data.preferred||60;data.tasks=data.tasks||false;data.events=data.events||[];data.shifts=data.shifts||[];data.cover=data.cover||{open:'07:15',close:'20:30'};data.osRules||={target:85,rest:30,post:15};data.mealRules=normalizeMeal(data.mealRules);let page='Home',result=data.result?.version950?data.result:null;const save=()=>{data.result=result;try{if(storageIssue093.startsWith('Database could'))return;let raw=localStorage.getItem('rosteriq-v6'),next=JSON.stringify(data);if(raw&&raw!==next){try{let b=JSON.parse(localStorage.getItem('rosteriq-backups093')||'[]');if(!b.length||b[0].raw!==raw){b.unshift({at:new Date().toISOString(),raw});localStorage.setItem('rosteriq-backups093',JSON.stringify(b.slice(0,5)))}}catch(e){storageIssue093='Rolling backup unavailable'}}localStorage.setItem('rosteriq-v6',next)}catch(e){alert('Local storage unavailable. Changes may not survive refresh.')}};const invalidate=()=>{result=null;save()};const positions=()=>data.positions.split(',').map(x=>x.trim()).filter(Boolean);const mins=s=>{let [h,m]=s.split(':').map(Number);return h*60+m};const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
function go(p){page=p;render()}function inherit(p){if(data.profile!=='HOU')return;if(p.training.includes('GC'))p.quals=[...new Set([...p.quals,'CD'])];if(p.training.includes('CIC'))p.quals=[...new Set([...p.quals,'LC','GC','CD'])];if(p.training.includes('LC'))p.quals=[...new Set([...p.quals,'GC','CD'])];if(p.quals.includes('CIC'))p.quals=[...new Set([...p.quals,'LC','GC','CD'])];if(p.quals.includes('LC'))p.quals=[...new Set([...p.quals,'GC','CD'])];p.quals=p.quals.filter(q=>q!=='HC');p.training=p.training.filter(q=>q!=='HC');if(p.quals.includes('LC'))p.quals.push('HC');else if(p.training.includes('LC'))p.training.push('HC');p.ojt=p.trainer&&!p.os?p.quals.filter(q=>q!=='CIC'):[]}
function update(i,k,v){data.people[i][k]=v;if(['quals','training','trainer','os'].includes(k))inherit(data.people[i]);invalidate();render()}function setting(k,v){data[k]=v;invalidate();render()}function render(){ $('nav').innerHTML=['Home','Personnel','Staffing','Shifts','Watch Schedule','Positions','Events','Training','Rules','Library','Assistant','Rotation','Audit'].map(p=>`<button class="${p===page?'active':''}" onclick="go('${p}')">${p}</button>`).join('');let h='';if(page==='Home')h=`<div class="card"><h2>Daily operations</h2><div class="grid"><div><small>On duty</small><h2>${data.people.filter(p=>p.active).length}</h2></div><div><small>Trainers</small><h2>${data.people.filter(p=>p.active&&p.trainer&&!p.os).length}</h2></div><div><small>Positions</small><h2>${positions().length}</h2></div></div></div><div class="grid">${[['Staffing','Select today’s team'],['Personnel','Manage qualifications'],['Training','Set OJT priorities'],['Rules','Configure constraints'],['Library','Track rule sources'],['Rotation','Build daily assignments'],['Audit','Review schedule checks']].map(([p,d])=>`<button class="tile" onclick="go('${p}')"><strong>${p}</strong><small>${d}</small></button>`).join('')}</div>`;
if(page==='Personnel')h=quickHTML()+`<div class="card"><h2>Personnel</h2><p class="muted">Use fictional identifiers. Manage permanent employee records.</p>${data.people.map((p,i)=>`<div class="person"><div class="row"><input aria-label="Identifier" value="${esc(p.id)}" size="6" onchange="update(${i},'id',this.value)">${roleTag(p)}<button onclick="data.people.splice(${i},1);invalidate();render()">Remove</button></div><div class="row">${positions().map((q,j)=>`<label><input type="checkbox" ${p.quals.includes(q)?'checked':''} onchange="toggleQual(${i},${j},this.checked)">${esc(q)}</label>`).join('')}<label><input type="checkbox" ${p.trainer?'checked':''} onchange="update(${i},'trainer',this.checked)">Trainer</label><label><input type="checkbox" ${p.os?'checked':''} onchange="update(${i},'os',this.checked)">OS</label></div><div class="row"><small>Training on:</small>${positions().map((q,j)=>`<label><input type="checkbox" ${p.training?.includes(q)?'checked':''} onchange="toggleList(${i},'training',${j},this.checked)">${esc(q)}</label>`).join('')}</div><div class="row"><small>Authorized to train on:</small>${positions().map((q,j)=>`<label><input type="checkbox" ${p.ojt?.includes(q)?'checked':''} onchange="toggleList(${i},'ojt',${j},this.checked)">${esc(q)}</label>`).join('')}</div></div>`).join('')}<button onclick="data.people.push({id:'D'+Date.now().toString().slice(-5),quals:[],trainer:false,training:[],ojt:[],active:false,start:'07:00',end:'15:00'});save();render()">+ Add employee</button></div>`;

if(page==='Staffing')h=staff09();
if(page==='Shifts')h=shift09()+shiftHTML();
if(page==='Watch Schedule')h=watch09();
if(page==='Positions')h=pos09();
if(page==='Events')h=eventsHTML();
if(page==='Training')h=`<div class="card"><h2>Training priorities</h2><p>Choose desired trainer / trainee / position combinations. Select a trainer and trainee authorized for the same position. Requested trainee objectives may use any authorized instructor. Training is optional when coverage requires independent staffing.</p><div class="row"><select id="tr">${data.people.filter(p=>p.active&&p.trainer&&!p.os).map(p=>`<option>${esc(p.id)}</option>`).join('')}</select><select id="te">${data.people.filter(p=>p.active&&p.training?.length).map(p=>`<option>${esc(p.id)}</option>`).join('')}</select><select id="tp">${positions().map(q=>`<option>${esc(q)}</option>`).join('')}</select><button onclick="addPair()">Add priority</button></div>${data.priorities.map((p,i)=>`<div class="person row">${esc(p.trainer)} / ${esc(p.trainee)} · ${esc(p.position)} <button onclick="data.priorities.splice(${i},1);invalidate();render()">Remove</button></div>`).join('')}</div>`;
if(page==='Library')h=`<div class="card"><h2>Regulatory library</h2><p class="danger">Research register only. No external regulatory provisions have been verified or activated.</p>${['2016 NATCA Slate Book','2024 Fatigue MOU and subsequent changes','FAA Order 7210.3','FAA Order 3120.4','Local SOPs and MOUs'].map(n=>`<div class="person"><strong>${n}</strong><p class="muted">Pending source review</p></div>`).join('')}<h3>Research notes</h3><input id="source" placeholder="Source / section"><input id="note" placeholder="Candidate rule or question"><button onclick="addNote()">Add note</button>${data.library.map((r,i)=>`<div class="person"><strong>${esc(r.source)}</strong><p>${esc(r.note)}</p><small>Unverified · inactive</small> <button onclick="data.library.splice(${i},1);save();render()">Remove</button></div>`).join('')}</div>`;
if(page==='Assistant')h=`<div class="card work996"><h2>Rotation assistant</h2>
<p>Review a suggested change before applying it. Runs on this device.</p>
<div class="row"><button class="secondary" onclick="explainAssistant105()">Explain rotation</button></div>
<label for="instruction">Staffing instruction</label>
<textarea id="instruction" rows="3" style="width:100%" placeholder="TX stays until 2300"></textarea>
<p class="muted">Examples: TX stays until 2300 · TX called out · Handoff at 2230. Enter one instruction per line.</p>
<button onclick="parseInstructions()">Preview changes</button><div id="proposal" aria-live="polite"></div></div>`;
if(page==='Rules')h=`<div class="card"><h2>Scheduling rules</h2><p class="danger">Custom prototype rules only. No Slate Book provisions have been verified or activated.</p><label>Facility profile <select onchange="changeProfile(this.value)"><option ${data.profile==='Generic'?'selected':''}>Generic</option><option ${data.profile==='HOU'?'selected':''}>HOU</option></select></label><label>Preferred assignment minutes <input type="number" min="15" max="90" step="15" value="${data.preferred}" onchange="setting('preferred',Number(this.value))"></label><label><input type="checkbox" ${data.tasks?'checked':''} onchange="setting('tasks',this.checked)">Assign excess eligible staff eLMS after required break</label><label>Positions (comma separated) <input value="${esc(data.positions)}" onchange="setting('positions',this.value)"></label>${[['max','Maximum consecutive duty'],['break','Minimum break'],['pre','Pre-duty buffer'],['post','End-of-shift buffer']].map(([k,n])=>`<label>${n} (minutes) <input type="number" min="0" max="240" step="15" value="${data[k]}" onchange="setting('${k}',Number(this.value))"></label>`).join('')}<small>15-minute scheduling intervals; same-day shifts only.</small></div><div class="card"><h2>Meal period settings</h2><p>Targets only; coverage, qualifications and recovery limits take precedence.</p><label>Minimum planned lunch <select onchange="mealSetting('min',Number(this.value))">${[30,45,60].map(n=>`<option value="${n}" ${data.mealRules.min===n?'selected':''}>${n} min</option>`).join('')}</select></label><label>Preferred lunch <select onchange="mealSetting('preferred',Number(this.value))">${[30,45,60,75,90].filter(n=>n>=data.mealRules.min).map(n=>`<option value="${n}" ${data.mealRules.preferred===n?'selected':''}>${n} min</option>`).join('')}</select></label><label><input type="checkbox" ${data.mealRules.maximize?'checked':''} onchange="mealSetting('maximize',this.checked)"> Maximize lunch when staffing permits (up to 90 minutes)</label><small>Normal recovery is configured separately above. Provisional meal window: fourth through sixth shift hours.</small></div><div class="card"><h2>Operations Supervisor rules</h2><p>120-minute OS operational maximum, separate from controller limit. Target is aspirational.</p>${[['target','Watch supervision target (%)',50,90,5],['rest','OS recovery minutes',15,45,15],['post','OS end buffer minutes',15,30,15]].map(([k,n,a,b,step])=>`<label>${n} <input type="number" min="${a}" max="${b}" step="${step}" value="${data.osRules[k]}" onchange="osSetting('${k}',Number(this.value))"></label>`).join('')}<p>OJT pairs remain intact during a continuous assignment. Evaluation: 15 minutes, separate from recovery.</p></div>`;
if(page==='Rotation')h=`<div class="card"><h2>Daily rotation</h2><p class="muted">Training assignments are marked OJT. Saved rotations survive refresh; staffing or rule changes invalidate them.</p><div class="row no-print"><button onclick="generate()">Generate rotation</button><button onclick="window.print()">Print / Save PDF</button></div>${result?result.error?`<p class="danger">${esc(result.error)}</p>`:`${result.rules.profile==='HOU'?'<p>Combined positions are identified in the rotation cards.</p>':''}<p>Generated candidate • ${result.rows.length} intervals</p><div class="scroll rotation-grid097"><table><tr><th>Time</th>${rotationColumns103(result.pos).map(j=>`<th>${j===null?'Breaks':esc(result.pos[j])}</th>`).join('')}</tr>${result.rows.map(r=>`<tr><td>${clock(r.t)}</td>${rotationColumns103(result.pos).map(j=>{if(j===null)return `<td class="break-cell103">${breakBadges103(breakStaff103(r))}</td>`;const x=r.a[j];return `<td class="${Array.isArray(x)?'ojtcell':''}">${Array.isArray(x)?esc(x.join(" / "))+" <small>OJT</small>":esc(x)}</td>`}).join('')}</tr>`).join('')}</table></div>${dynamicStats(result)}${mealHTML(result)}${summaryHTML(result)}`:'<p class="muted">Select personnel and generate a candidate rotation.</p>'}</div>`;
if(page==='Audit')h=`<div class="card"><h2>Independent checks</h2>${result&&!result.error?validate941(result).map(x=>`<p>${esc(x)}</p>`).join(''):'<p>No complete candidate to audit.</p>'}<p class="danger">Prototype checks are limited to configured coverage, eligibility, duty and break rules. No regulatory compliance claim.</p></div>`;$('view').innerHTML=h}
function toggleList(i,k,j,on){let q=positions()[j],a=data.people[i][k]||[];update(i,k,on?[...new Set([...a,q])]:a.filter(x=>x!==q))}
function addPair(){let trainer=$('tr').value,trainee=$('te').value,position=$('tp').value,a=data.people.find(p=>p.id===trainer),b=data.people.find(p=>p.id===trainee);if(!a||!b||a===b||!canInstruct996(data,a,position)||!b.training.includes(position)){alert('Trainer must be certified and checked under Authorized to train on this position; trainee must be checked under Training on this position.');return}data.priorities.push({trainer,trainee,position});invalidate();render()}
function addNote(){let source=$('source').value.trim(),note=$('note').value.trim();if(source&&note){data.library.push({source,note});save();render()}}
function toggleQual(i,j,on){let q=positions()[j],a=data.people[i].quals;update(i,'quals',on?[...new Set([...a,q])]:a.filter(x=>x!==q))}
function showPeople(){if(!result||result.error)return;let r=result;let html='<div class="card scroll"><h2>Personnel assignments</h2><table><tr><th>Time</th>'+r.people.map(p=>'<th>'+esc(p.id)+'</th>').join('')+'</tr>'+r.rows.map(row=>'<tr><td>'+clock(row.t)+'</td>'+r.people.map(p=>{let j=row.a.findIndex(a=>Array.isArray(a)?a.includes(p.id):a===p.id);return '<td>'+esc(j>=0?r.pos[j]+(Array.isArray(row.a[j])?' OJT':''):(row.off?.[p.id]||'Off position'))+'</td>'}).join('')+'</tr>').join('')+'</table></div>';$('view').insertAdjacentHTML('beforeend',html)}
function changeProfile(v){if(!confirm('Apply profile to existing personnel? Review every qualification afterward.')){render();return}data.profile=v;data.people.forEach(inherit);invalidate();render()}
let proposal=null;
function parseInstructions(){
  proposal=null;
  try{
    const draft=assistantProposal105(data,$('instruction').value);
    proposal={...draft,source:JSON.stringify(data),input:$('instruction').value};
    $('proposal').innerHTML=`<ul>${draft.notes.map(note=>`<li>${esc(note)}</li>`).join('')}</ul>
      <button onclick="applyProposal()">Apply and generate</button>`;
  }catch(error){
    $('proposal').innerHTML=`<p class="danger">${esc(error.message)}</p>`;
  }
}
function applyProposal(){
  if(!proposal||proposal.source!==JSON.stringify(data)||proposal.input!==$('instruction')?.value){
    proposal=null;
    alert('Preview the current instructions before applying.');
    return;
  }
  if(typeof busy091!=='undefined'&&(busy091||liveBusy098))return;
  if(!confirm('Apply these staffing changes and generate a new rotation?'))return;
  data=proposal.next;
  proposal=null;
  invalidate();
  page='Staffing';
  generate();
}
function explainAssistant105(){
  proposal=null;
  $('proposal').innerHTML=assistantReport105(result).map(note=>`<p>${esc(note)}</p>`).join('');
}

function generate(){result=solve(data);save();render()}
function osSetting(k,v){let allowed={target:[50,55,60,65,70,75,80,85,90],rest:[15,30,45],post:[15,30]};if(!allowed[k].includes(v)){render();return}data.osRules[k]=v;invalidate();render()}
function pre991(d,p){return d.profile==='HOU'&&mins(p.start)===1350&&mins(p.end)>1440?0:d.pre}
function closing0981(d,p){return d.profile==='HOU'&&d.closing0981===true&&mins(p.end)===1380&&mins(p.start)<=1230&&mins(d.cover?.close||'20:30')===1230}
function limit(d,p,t,run){
  if(p.os)return supervisorLimit102(d.osRules);
  const baseline=Math.min(d.max,120);
  const closing=closing0981(d,p)&&Number.isFinite(t)&&t>=1230&&t<1365&&t+15-run>=1230;
  return closing?Math.min(120,Math.max(baseline,d.closingLimit0983??120)):baseline;
}
function supervisorLimit102(rules){
  return rules?.extendedDuty===true&&[135,150,165,180].includes(rules.extendedMax)?rules.extendedMax:120;
}
function recovery(d,p){return p.os?(d.osRules?.rest??30):d.break}function postBuffer(d,p){return closing0981(d,p)?(d.closingPost0983??15):p.os?(d.osRules?.post??15):d.post}
function solveCore094(d){let ps=d.people.filter(p=>p.active),pos=d.positions.split(',').map(x=>x.trim()).filter(Boolean);const fail=error=>({error});if(!ps.length||!pos.length||new Set(pos).size!==pos.length||new Set(ps.map(p=>p.id)).size!==ps.length||ps.some(p=>!p.id||!Number.isFinite(mins(p.start))||mins(p.end)<=mins(p.start))||[d.max,d.break,d.pre,d.post].some(n=>!Number.isFinite(n)||n<0||n%15)||d.max<15)return fail('Check unique identifiers, positions, shift times and 15-minute rule increments.');let pairs=(d.priorities||[]).map(p=>({...p,a:ps.findIndex(x=>x.id===p.trainer),b:ps.findIndex(x=>x.id===p.trainee)})).filter(p=>p.a>=0&&p.b>=0&&p.a!==p.b&&canInstruct996(d,ps[p.a],p.position)&&ps[p.b].training.includes(p.position));if((d.events||[]).some(e=>!ps.some(p=>p.id===e.id)||mins(e.start)%15||mins(e.end)%15||mins(e.end)<=mins(e.start)))return fail('Check event employees and times; events require active staff and same-day 15-minute boundaries.');let start=Math.min(...ps.map(p=>mins(p.start)+pre991(d,p))),end=planningEnd0984(d,ps);if(start%15||end%15||end<=start||ps.some(p=>mins(p.start)%15||mins(p.end)%15))return fail('Use 15-minute shift boundaries and a positive coverage window.');// Expand requested trainee/position objectives to every authorized instructor.
let objectives=new Set(pairs.map(p=>p.b+'|'+p.position)); if(d.autoOJT!==false)ps.forEach((p,i)=>p.training.forEach(q=>{if(pos.includes(q))objectives.add(i+'|'+q)}));
for(const p of d.priorities||[]){let i=ps.findIndex(x=>x.id===p.trainee);if(i>=0&&ps[i].training.includes(p.position))objectives.add(i+'|'+p.position)}
pairs=[];for(let b=0;b<ps.length;b++)for(let q of pos)if(objectives.has(b+'|'+q))for(let a=0;a<ps.length;a++)if(a!==b&&canInstruct996(d,ps[a],q))pairs.push({a,b,position:q});
for(let t=start;!d.allowVacancies100&&t<end;t+=15){let req=coverageAt(d,t,pos).map((q,j)=>({q,j})).filter(x=>x.q&&!optionalAt(d,pos[x.j],t));let available=ps.filter(p=>t>=mins(p.start)+pre991(d,p)&&t+15<=mins(p.end)-postBuffer(d,p)&&!eventAt(d,p.id,t));let match=new Map();function augment(x,seen){for(let p of available){if(seen.has(p.id)||!x.q.every(q=>p.quals.includes(q)))continue;seen.add(p.id);if(!match.has(p.id)||augment(match.get(p.id),seen)){match.set(p.id,x);return true}}return false}for(let x of req)if(!augment(x,new Set()))return fail('Coverage conflict at '+clock(t)+': cannot simultaneously staff '+req.map(y=>y.q.join('/')).join(', ')+' with '+available.length+' available employees. Check qualifications, events and shift buffers.');}
const deadline=Date.now()+(d.searchBudget995??25000);let attemptDeadline=deadline,attemptNodes=0,seed=d.searchSeed995??1;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};let nodes=0,deep=start,best=null,bestScore=-Infinity,completeCandidates=0;
const initial=ps.map(()=>({run:0,rest:999,total:0,last:null,block:0,slid:false,meal:false,mealRun:0,mealBest:0,ojt:0,partner:null,evalPending:false,preferredPartner:null,lastTrainer:null,switches:0,watch:0}));
function search(t,state,rows,mode){if(Date.now()>attemptDeadline||attemptNodes++>4500)return false;nodes++;if(t===end){if(state.some((s,i)=>s.evalPending||needsContinuation101(s)||(mealEligible941(ps[i])&&s.mealBest<d.mealRules.min)))return false;let score=state.reduce((v,s,i)=>v+(objectives.size?Math.min(s.ojt,180)*4:0)-s.total*s.total/300+mealValue(d,s.mealBest)-s.switches*120,0);let rank=rank094(d,ps,state,rows,pos,score);if(!best||better094(rank,bestScore)){bestScore=rank;best=rows.slice()}completeCandidates++;return completeCandidates>=(d.completeCandidateLimit109??1)}deep=Math.max(deep,t);
let eligible=i=>{let p=ps[i],s=state[i];return (!s.evalPending||s.partner!==null)&&!(s.didInstruct&&endWork996(d,p,t))&&!eventAt(d,p.id,t)&&t>=mins(p.start)+pre991(d,p)&&t+15<=mins(p.end)-postBuffer(d,p)&&(s.last!==null?s.run+15<=limit(d,p,t,s.run+15):s.rest>=recovery(d,p))};
let required=coverageAt(d,t,pos);let options=pos.map((q,j)=>required[j]===null?[[]]:[...(d.allowVacancies100||optionalAt(d,q,t)?[[]]:[]),...ps.map((p,i)=>i).filter(i=>eligible(i)&&required[j].every(k=>ps[i].quals.includes(k))).map(i=>[i]),...pairs.filter(p=>!d.baseline991&&required[j].length===1&&p.position===q&&eligible(p.a)&&eligible(p.b)&&instructorTime996(d,ps[p.a],t,end)).map(p=>[p.a,p.b])]);options=options.map((opts,j)=>opts.filter(g=>(!d.baseline991||!optionalAt(d,pos[j],t)||!g.length)&&g.every((i,k)=>{let st=state[i];if(g.length===2&&!trainingOption101(d,ps,state,g,pos[j],t,end))return false;if(st.last!==null&&st.last!==pos[j]&&(st.block<30||st.slid))return false;if(st.partner!==null)return g.length===2&&g[1-k]===st.partner&&st.last===pos[j];if(st.last!==null&&st.last!==pos[j]&&(st.block<30||st.slid))return false;return true})));if(options.some(o=>!o.length))return false;
let jitter=ps.map(()=>random()*55);
const requiredContinuation = state.map((s,i)=>needsContinuation101(s)?i:-1).filter(i=>i>=0);
const order=pos.map((_,i)=>i).sort((a,b)=>options[a].length-options[b].length);
const chosen=[],used=new Set(),combos=[];
function score(g,j){return (d.allowVacancies100&&g.length&&!optionalAt(d,pos[j],t)?10000:0)+(g.length&&optionalAt(d,pos[j],t)?(d.philosophy094==='coverage'?160:d.philosophy094==='balanced'?30:-90):0)+g.reduce((v,i)=>{let s=state[i];return v+jitter[i]+(s.last===pos[j]&&s.block<d.preferred?120:0)-(s.last!==null&&s.last!==pos[j]?90:0)-(ps[i].os?0:s.total/15)*3+(ps[i].os?(pos[j]==='CIC'?160+Math.max(0,(d.osRules?.target??85)* (mins(ps[i].end)-mins(ps[i].start))/100-s.watch)/10:-100):0)-(s.run/15)*mode-(mealDue(ps[i],t,s,d)?(s.mealRun>0?90:45):0)},0)+(g.length===2?trainingScore995(d,ps,state,g,pos[j],t,mode):0)}
const ranked=order.map(j=>options[j].map(group=>({group,value:score(group,j)})).sort((a,b)=>b.value-a.value));
const upper=Array(order.length+1).fill(0);
for(let k=order.length-1;k>=0;k--) upper[k]=upper[k+1]+ranked[k][0].value;
const width=mode===0?12:24;
function enumerate(k,value){
  if(Date.now()>attemptDeadline||combos.length===width&&value+upper[k]<=combos.at(-1).value)return;
  if(k===order.length){
    if(requiredContinuation.some(i=>!used.has(i)))return;
    const candidate={groups:chosen.slice(),value};
    const at=combos.findIndex(c=>c.value<value);
    if(at<0)combos.push(candidate);else combos.splice(at,0,candidate);
    if(combos.length>width)combos.pop();
    return;
  }
  for(const {group,value:local} of ranked[k]){
    if(group.some(i=>used.has(i)))continue;
    group.forEach(i=>used.add(i));chosen[order[k]]=group;
    enumerate(k+1,value+local);
    group.forEach(i=>used.delete(i));
  }
}
enumerate(0,0);for(let c of combos){let active=new Set(c.groups.flat());let row={t,a:c.groups.map(g=>g.length===0?'—':g.length===1?ps[g[0]].id:g.map(i=>ps[i].id)),off:{}};let next=state.map((s,i)=>{s={...s};let p=ps[i];if(active.has(i)){let j=c.groups.findIndex(g=>g.includes(i)),q=pos[j];s.slid=s.last!==null&&s.last!==q?true:s.slid;s.block=s.last===q?s.block+15:15;s.last=q;s.run+=15;s.rest=0;s.total+=15;s.mealRun=0;let g=c.groups[j];s.slideOJT=g.length===2&&(s.slideOJT||
  (state[g[1]].last!==null&&state[g[1]].last!==q));
s.partner=g.length===2?g.find(x=>x!==i):null;if(g.length===2){s.preferredPartner??=s.partner;}if(g[0]===i&&g.length===2){s.didInstruct=true;s.evalPending=d.trainingWork996!=='end';}if(q==='CIC'&&g[0]===i)s.watch+=15;if(g[1]===i){if(state[i].partner===null)s.sessions=(s.sessions||0)+1;s.ojt+=15;if(s.lastTrainer!==null&&s.lastTrainer!==g[0])s.switches++;s.lastTrainer=g[0]}}else{let duty=t>=mins(p.start)+pre991(d,p)&&t+15<=mins(p.end)-postBuffer(d,p),ev=eventAt(d,p.id,t),task=duty&&!ev&&d.tasks&&s.rest>=recovery(d,p)&&s.total>0&&i%2===0&&!mealDue(p,t,s,d);row.off[p.id]=ev?ev.type:s.didInstruct&&endWork996(d,p,t)?'OJT debrief & forms':s.evalPending&&t>=mins(p.start)&&t+15<=mins(p.end)?'OJT evaluation':!duty?'Unavailable':task?'eLMS':'Break';if(row.off[p.id]==='OJT evaluation')s.evalPending=false;s.partner=null;s.last=null;s.block=0;s.slid=false;s.slideOJT=false;if(row.off[p.id]==='Break'){s.rest+=15;if(s.rest>=recovery(d,p))s.run=0;if(inMealWindow(p,t)){s.mealRun+=15;s.mealBest=Math.max(s.mealBest,s.mealRun);s.meal=s.mealBest>=d.mealRules.min}else s.mealRun=0}else{s.mealRun=0;if(s.rest<recovery(d,p))s.rest=0}}return s});
// A partial recovery cannot authorize a return to duty.
if(next.some((s,i)=>state[i].evalPending&&state[i].last!==null&&s.last===null&&s.evalPending))continue;
if(next.some((s,i)=>{let p=ps[i];if(!mealEligible941(p)||s.mealBest>=d.mealRules.min)return false;let left=Math.max(0,Math.min(mins(p.end),mins(p.start)+360)-(t+15));return s.mealRun+left<d.mealRules.min}))continue;if(search(t+15,next,rows.concat(row),mode))return true;if(Date.now()>attemptDeadline||attemptNodes>4500)return false}return false}
for(let attempt=0;attempt<60&&Date.now()<deadline;attempt++){attemptDeadline=Math.min(deadline,Date.now()+900);attemptNodes=0;search(start,initial,[],[8,15,4,22,0][attempt%5]);if(completeCandidates>=(d.completeCandidateLimit109??1))break}if(!best)return fail('Search limit reached; no complete candidate found. Furthest explored: '+clock(deep)+'. This does not prove infeasibility. Check staffing, events and qualifications.');let r={rows:best,pos,completeCandidates109:completeCandidates,...(d.allowVacancies100?{partial998:{end}}:{}),events:structuredClone(d.events||[]),people:structuredClone(ps),rules:{trainingSlide101:true,allowVacancies100:d.allowVacancies100===true,trainingWork996:d.trainingWork996==='end'?'end':'after',planningEnd0984:d.planningEnd0984||null,closingPost0983:d.closingPost0983??15,closingLimit0983:d.closingLimit0983??135,closing0981:d.closing0981===true,closingPositions0981:['LC','GC','CD','CIC'].every(q=>pos.includes(q)),max:d.max,break:d.break,pre:d.pre,post:d.post,profile:d.profile,osRules:structuredClone(d.osRules||{target:85,rest:30,post:15}),cover:structuredClone(d.cover),dynamic:structuredClone(d.dynamic||{}),overrides:structuredClone(d.overrides||{}),mealRules:structuredClone(d.mealRules)}};let checks=validate941(r);if(!checks[0].startsWith('No violations'))return fail('Independent audit rejected candidate: '+checks.join('; '));return r}
function audit(r){let errors=[],history=new Map(r.people.map(p=>[p.id,{run:0,rest:999,active:false,partner:null,position:null,pending:false}]));for(let row of r.rows){let ids=row.a.flat().filter(x=>x!=='—');let required=coverageAt({...r.rules,events:r.events},row.t,r.pos,r.people);if(row.a.length!==r.pos.length||new Set(ids).size!==ids.length)errors.push('Coverage/overlap '+clock(row.t));row.a.forEach((entry,j)=>{if(required[j]===null){if(entry!=='—')errors.push('Inactive slot assigned '+clock(row.t));return}let q=r.pos[j];if(entry==='—'&&(optionalAt(r.rules,q,row.t)||r.partial998&&r.rules.allowVacancies100===true))return;let group=Array.isArray(entry)?entry:[entry];group.forEach((id,k)=>{let p=r.people.find(p=>p.id===id);if(!p||!(k===0?required[j].every(k=>p.quals.includes(k)):required[j].length===1&&p.training.includes(q))||row.t<mins(p.start)+pre991(r.rules,p)||row.t+15>mins(p.end)-postBuffer(r.rules,p))errors.push('Eligibility '+id+' '+clock(row.t));if(group.length===2&&k===0&&(!canInstruct996(r.rules,p,q)))errors.push('Trainer authorization '+id+' '+clock(row.t))});if(group.length<1||group.length>2)errors.push('Invalid assignment '+clock(row.t))});for(let [id,s] of history){if(ids.includes(id)){if(eventAt(r,id,row.t))errors.push('Event overlap '+id+' '+clock(row.t));let p=r.people.find(p=>p.id===id);let j=row.a.findIndex(a=>Array.isArray(a)?a.includes(id):a===id),g=row.a[j],partner=Array.isArray(g)?g.find(x=>x!==id):null;if(s.active&&s.partner!==null&&(partner!==s.partner||s.position!==j)&&!(row.t===r.rules.liveBoundary120&&interruptionAllowed120(r,id,s.partner,row.t)))errors.push('OJT continuity '+id+' '+clock(row.t));if(!s.active&&s.pending)errors.push('Missing OJT evaluation '+id+' '+clock(row.t));if(Array.isArray(g)&&g[0]===id&&r.rules.trainingWork996!=='end')s.pending=true;s.partner=partner;s.position=j;if(!s.active&&s.rest<recovery(r.rules,p))errors.push('Break '+id+' '+clock(row.t));s.active=true;s.run+=15;s.rest=0;if(s.run>limit(r.rules,p,row.t,s.run))errors.push('Duty '+id+' '+clock(row.t))}else{if(row.t===r.rules.liveBoundary120&&s.active&&row.off?.[id]==='Sick leave'&&liveSick120(r.events,id,id,row.t))s.pending=false;if(r.rules.trainingWork996==='after'&&s.active&&s.pending&&row.off?.[id]!=='OJT evaluation')errors.push('Missing immediate OJT debrief '+id+' '+clock(row.t));s.active=false;s.partner=null;if(row.off?.[id]==='OJT evaluation')s.pending=false;if(row.off?.[id]==='Break'){s.rest+=15;if(s.rest>=recovery(r.rules,r.people.find(p=>p.id===id)))s.run=0}else if(s.rest<recovery(r.rules,r.people.find(p=>p.id===id)))s.rest=0}}}for(let [id,s] of history)if(s.pending)errors.push('Missing final OJT evaluation '+id);errors.push(...trainingWorkErrors996(r));return errors.length?errors:['No violations detected by the implemented prototype checks.']}

function eventAt(d,id,t){return (d.events||[]).find(e=>e.id===id&&t<mins(e.end)&&t+15>mins(e.start))}
function normalizeMeal(m){let min=[30,45,60].includes(m?.min)?m.min:30;return {min,preferred:Math.max(min,[30,45,60,75,90].includes(m?.preferred)?m.preferred:60),maximize:m?.maximize!==false}}
function mealSetting(k,v){data.mealRules=normalizeMeal({...data.mealRules,[k]:v});invalidate();render()}
function inMealWindow(p,t){return t>=mins(p.start)+180&&t+15<=Math.min(mins(p.end),mins(p.start)+360)}
function mealDue(p,t,s,d){let m=d.mealRules,goal=m.preferred;return inMealWindow(p,t)&&(s.mealBest<m.preferred||(s.mealRun>0&&s.mealRun<goal))}
function mealValue(d,n){let m=d.mealRules;return (n>=m.min?180:0)+(n>=m.preferred?100:0)+Math.min(n,m.preferred)*3}
function mealBlock(r,p){let best=null,run=null;for(let row of r.rows){if(inMealWindow(p,row.t)&&row.off[p.id]==='Break'){if(run&&run.end===row.t)run.end+=15;else run={start:row.t,end:row.t+15};if(!best||run.end-run.start>best.end-best.start)best={...run}}else run=null}return best}
function eventsHTML(){return `<div class="card"><h2>Daily events</h2><p>Events block operational assignments and never count as genuine breaks. Changes invalidate the candidate.</p><div class="row"><select id="eid">${data.people.filter(p=>p.active).map(p=>`<option>${esc(p.id)}</option>`).join('')}</select><select id="etype">${['Sick leave','Annual leave','Meeting','Training team meeting','eLMS','Self-study','Administrative duties','Unavailable'].map(x=>`<option>${x}</option>`).join('')}</select><input id="es" type="time" value="10:00"><input id="ee" type="time" value="11:00"><button onclick="addEvent()">Add event</button></div>${data.events.map((e,i)=>`<div class="person row">${esc(e.id)} · ${esc(e.type)} · ${esc(e.start)}–${esc(e.end)} <button onclick="data.events.splice(${i},1);invalidate();render()">Remove</button></div>`).join('')}</div>`}
function addEvent(){let e={id:$('eid').value,type:$('etype').value,start:$('es').value,end:$('ee').value},p=data.people.find(p=>p.id===e.id&&p.active);if(!p||!e.start||!e.end||mins(e.start)%15||mins(e.end)%15||mins(e.start)<mins(p.start)||mins(e.end)>mins(p.end)||e.start>=e.end||data.events.some(x=>x.id===e.id&&x.start<e.end&&x.end>e.start)){alert('Select active employee, non-overlapping event within shift, on 15-minute boundaries.');return}data.events.push(e);invalidate();render()}
function mealHTMLLegacy094(r){let rules=normalizeMeal(r.rules.mealRules);return `<h3>Meal & break management</h3><p><span style="background:#cce5d5;padding:4px">Preferred window</span> <span style="background:#216e46;color:white;padding:4px">Candidate meal</span></p><p>Minimum target ${rules.min}m · Preferred ${rules.preferred}m · ${rules.maximize?'Maximize up to 90m':'Preferred duration only'}</p><p class="muted">Longest uninterrupted scheduled break inside provisional window; not confirmed actual meal. Shortfalls are flagged, not hidden.</p>${r.people.map(p=>{let a=mins(p.start),b=mins(p.end),w=a+180,z=Math.min(b,a+360),m=mealBlock(r,p),n=m?m.end-m.start:0,pct=v=>100*v/(b-a);return `<div class="person"><strong>${esc(p.id)}</strong> · ${m?clock(m.start)+'–'+clock(m.end)+' ('+n+'m)':'No candidate meal'} ${n<rules.min?'<strong class="danger">Below minimum target</strong>':n<rules.preferred?'· Below preferred target':''}<div style="position:relative;height:24px;background:#e2e8f0;border-radius:4px;overflow:hidden;margin:6px 0">${z>w?`<div style="position:absolute;left:${pct(w-a)}%;width:${pct(z-w)}%;height:100%;background:#cce5d5"></div>`:''}${m?`<div style="position:absolute;left:${pct(m.start-a)}%;width:${pct(n)}%;height:100%;background:#216e46"></div>`:''}</div><small>${clock(a)} – ${clock(b)}</small></div>`}).join('')}`}
function summaryHTML(r){return `<h3>Workload summary</h3><div class="scroll"><table><tr><th>Employee</th><th>Position min</th><th>Watch supervision %</th><th>Break min</th><th>Other / unavailable min</th></tr>${r.people.map(p=>{let rows=r.rows.filter(x=>x.t>=mins(p.start)&&x.t<mins(p.end)),op=rows.filter(x=>x.a.flat().includes(p.id)).length*15,br=rows.filter(x=>x.off[p.id]==='Break').length*15;return `<tr><td>${esc(p.id)}</td><td>${op}</td><td>${p.os?Math.round(100*rows.filter(x=>{let a=x.a[r.pos.indexOf('CIC')];return Array.isArray(a)?a[0]===p.id:a===p.id}).length*15/(mins(p.end)-mins(p.start)))+'%':'—'}</td><td>${br}</td><td>${mins(p.end)-mins(p.start)-op-br}</td></tr>`}).join('')}</table></div>`}

function roleTag(p){return `<span class="tag ${p.os?'os':p.trainer?'trainer':p.training?.length?'trainee':''}">${p.os?(data.profile==='HOU'?'OS':'Supervisor'):p.trainer?(data.profile==='HOU'?'OJTI':'Trainer'):p.training?.length?'Trainee':'Employee'}</span>`}
function baseCoverage(d,t,pos){t=t%1440;let c=d.cover;if(d.profile!=='HOU'||!c||!['LC','GC','CD','CIC'].every(q=>pos.includes(q))||t>=mins(c.open)&&t<mins(c.close))return pos.map(q=>[q]);return pos.map(q=>q==='LC'?['LC','GC']:q==='CIC'?['CD','CIC']:q==='GC'||q==='CD'?null:[q])}
function assignShift(i,v){if(v==='')data.people[i].shift=null;else{let s=data.shifts[Number(v)];Object.assign(data.people[i],{shift:s.id,start:s.start,end:s.end})}invalidate();render()}
function shiftHTML(){return `<div class="card"><h2>Shift templates</h2><p>Saved templates; overnight shifts end on the following day.</p>${data.shifts.map((s,i)=>`<div class="person row"><input value="${esc(s.name)}" onchange="editShift(${i},'name',this.value)"><input type="time" value="${esc(s.start)}" onchange="editShift(${i},'start',this.value)"><input type="time" value="${esc(s.end)}" onchange="editShift(${i},'end',this.value)"><button onclick="data.shifts.splice(${i},1);invalidate();render()">Remove</button></div>`).join('')}<button onclick="data.shifts.push({id:String(Date.now()),name:'New shift',start:'07:00',end:'15:00'});invalidate();render()">+ Add shift</button></div><div class="card"><h2>HOU coverage</h2><p>Applies only with HOU profile. Combined assignments require both qualifications. Confirm locally authorized coverage.</p><label>Separate positions from <input type="time" value="${esc(data.cover.open)}" onchange="editCover('open',this.value)"></label><label>Combine positions from <input type="time" value="${esc(data.cover.close)}" onchange="editCover('close',this.value)"></label></div><div class="card"><h2>Backup</h2><button onclick="backup()">Export local data</button><label>Restore backup <input type="file" accept=".json" onchange="restore(this.files[0])"></label></div>`}
function editShift(i,k,v){let s=data.shifts[i];s[k]=v;data.people.filter(p=>p.shift===s.id).forEach(p=>{p.start=s.start;p.end=s.end});invalidate();render()}
function editCover(k,v){if(!v||mins(v)%15|| (k==='open'?mins(v)>=mins(data.cover.close):mins(v)<=mins(data.cover.open))){alert('Use ordered 15-minute boundaries');render();return}data.cover[k]=v;invalidate();render()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='rosteriq-local-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function restore(file){
  if(!file)return;
  try{restoreBackup999(await file.text())}
  catch(error){alert('Backup import stopped. '+error.message)}
}

function prepareBackup999(raw){
  const d=JSON.parse(raw);
  const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
  const labels=value=>Array.isArray(value)&&value.every(v=>typeof v==='string'&&v.trim());
  const time=value=>typeof value==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)&&mins(value)%15===0;
  const range=value=>record(value)&&time(value.start)&&time(value.end)&&value.start!==value.end;
  if(!record(d)||!Array.isArray(d.people)||typeof d.positions!=='string'){
    throw Error('A RosterIQ backup must contain personnel and position settings.');
  }
  if(d.backupSchema999!=null&&d.backupSchema999!==1)throw Error('Unsupported backup version.');
  d.backupSchema999=1;
  const positions=d.positions.split(',').map(q=>q.trim());
  if(positions.some(q=>!q)||new Set(positions).size!==positions.length)throw Error('Invalid position list.');
  const ids=new Set();
  for(const person of d.people){
    if(!range(person)||typeof person.id!=='string'||!person.id.trim()||
      ids.has(person.id.trim().toUpperCase())||!labels(person.quals)||
      (person.training!=null&&!labels(person.training))||(person.ojt!=null&&!labels(person.ojt))||
      (person.extra950!=null&&(!Array.isArray(person.extra950)||!person.extra950.every(range)))){
      throw Error('An employee has an invalid or duplicate identifier, qualification list, or shift.');
    }
    ids.add(person.id.trim().toUpperCase());
    person.training??=[];
    person.ojt??=[];
  }
  for(const key of ['max','break','pre','post']){
    if(!Number.isInteger(d[key])||d[key]<0||d[key]%15)throw Error('Invalid scheduling rule: '+key);
  }
  if(d.max<60)throw Error('Invalid maximum position-duty rule.');
  for(const key of ['events','shifts','priorities','library','dailyTargets993']){
    if(d[key]!=null&&(!Array.isArray(d[key])||!d[key].every(record)))throw Error('Invalid '+key+' section.');
    d[key]??=[];
  }
  if(!d.shifts.every(v=>range(v)&&typeof v.name==='string'))throw Error('Invalid shift template.');
  if(!d.events.every(v=>range(v)&&typeof v.id==='string'&&typeof v.type==='string'))throw Error('Invalid staffing event.');
  for(const key of ['dynamic','overrides','watch','ui','osRules','cover']){
    if(d[key]!=null&&!record(d[key]))throw Error('Invalid '+key+' settings.');
  }
  d.dynamic??={}; d.overrides??={}; d.watch??={}; d.watchDate??=''; d.watchCycle??=7; d.watchAnchor??='';
  if(![7,14].includes(d.watchCycle)||!Object.values(d.watch).every(days=>
    Array.isArray(days)&&days.length===d.watchCycle&&days.every(day=>day===null||range(day)))){
    throw Error('Invalid saved watch schedule.');
  }
  d.profile??='Generic'; d.preferred??=60; d.version091=true;
  d.mealRules=normalizeMeal(d.mealRules);
  d.osRules??={target:85,rest:30,post:15};
  d.cover??={open:'07:15',close:'20:30'};
  if(!time(d.cover.open)||!time(d.cover.close)||!Object.values(d.dynamic).every(v=>record(v)&&
    Array.isArray(v.windows)&&v.windows.every(w=>Array.isArray(w)&&w.length===2&&w.every(time)))){
    throw Error('Invalid operating windows.');
  }
  if(d.result?.version950&&!d.result.error){
    if(!validate941(d.result)[0].startsWith('No violations'))throw Error('The saved rotation failed validation.');
  }else d.result=null;
  return d;
}

function restoreBackup999(raw){
  const incoming=prepareBackup999(raw);
  if(!confirm('Restore workspace? '+incoming.people.length+' employees, '+incoming.shifts.length+
    ' shift templates, and '+(incoming.result?'one saved rotation':'no saved rotation')+'.'))return false;
  const prior=localStorage.getItem('rosteriq-v6');
  if(prior){
    const history=JSON.parse(localStorage.getItem('rosteriq-backups093')||'[]');
    const snapshot={at:new Date().toISOString(),raw:prior};
    localStorage.setItem('rosteriq-backups093',JSON.stringify([snapshot,...history].slice(0,5)));
  }
  localStorage.setItem('rosteriq-v6',JSON.stringify(incoming));
  data=incoming;
  result=incoming.result;
  storageIssue093='';
  render();
  return true;
}
function quickHTML(){return `<div class="card"><h2>Quick roster entry</h2><p>One employee per line. ${data.profile==='HOU'?'Use CPC, OJTI, OS, or explicit qualifications and TRAINING.':'Enter the employee ID followed by position qualifications. Use TRAINING before positions they are learning.'} Review before saving. Existing shift assignments are preserved.</p><textarea id="quickInput" rows="7" style="width:100%;font:inherit" placeholder="AB CPC\nCD OJTI\nEF OS\nGH CD GC; training LC\nJK CD; training GC"></textarea><div class="row"><button onclick="reviewQuick()">Preview roster</button></div><div id="quickPreview"></div></div>`}
function parseQuick(raw){const rows=[],errors=[],seen=new Set(),pos=positions();const lookup=new Map(pos.map(q=>[q.toUpperCase(),q]));if(lookup.has('CD'))lookup.set('FD',lookup.get('CD'));for(const [i,line] of raw.split(/\n/).entries()){if(!line.trim())continue;try{let m=line.trim().toUpperCase().match(/^([A-Z0-9_-]+)[\s,:]+(.+)$/);if(!m)throw Error('Use initials followed by qualifications');let id=m[1];if(seen.has(id))throw Error('Duplicate identifier');seen.add(id);let matches=data.people.filter(p=>p.id.toUpperCase()===id);if(matches.length>1)throw Error('Duplicate existing records');let old=matches[0],p={...(old||{id,active:false,start:'07:00',end:'15:00'}),quals:[],training:[],ojt:[],trainer:false,os:false};let tokens=m[2].replace(/FULLY CERTIFIED/g,'CPC').replace(/TRAINING ON|TRAINING|TRAINEE/g,'TRAINING').replace(/CERTIFIED ON|CERTIFIED|QUALS/g,'QUALS').split(/[\s,;:/]+/).filter(Boolean),mode='quals';for(let t of tokens){if(t==='TRAINING'){mode='training';continue}if(t==='QUALS'){mode='quals';continue}if(['CPC','OJTI','OS'].includes(t)){if(mode!=='quals')throw Error('Role must precede training');p.quals.push(...pos.filter(q=>!data.dynamic?.[q]));if(t!=='CPC')p.trainer=true;if(t==='OS')p.os=true;continue}if(t==='DEV'||t==='DEVELOPMENTAL')continue;if(!lookup.has(t))throw Error('Unknown token: '+t);p[mode].push(lookup.get(t))}p.quals=[...new Set(p.quals)];p.training=[...new Set(p.training)];if(!p.quals.length&&!p.training.length)throw Error('No qualifications or training specified');inherit(p);if(data.profile!=='HOU'&&p.trainer)throw Error('Use HOU profile for OJTI/OS shorthand; generic instructor authorizations require manual review');if(p.training.some(q=>p.quals.includes(q)))throw Error('Position both certified and in training');rows.push({p,old:!!old})}catch(e){errors.push('Line '+(i+1)+': '+e.message)}}return {rows,errors}}
function reviewQuick(){let raw=$('quickInput').value,r=parseQuick(raw);$('quickPreview').innerHTML=(r.errors.length?`<p class="danger">${esc(r.errors.join(' | '))}</p>`:'')+ (r.rows.length?`<div class="scroll"><table><tr><th>ID</th><th>Action</th><th>Certified</th><th>Training</th><th>Instructor</th></tr>${r.rows.map(({p,old})=>`<tr><td>${esc(p.id)}</td><td>${old?'Update':'Add'} ${p.os?'OS':p.trainer?'OJTI':''}</td><td>${esc(p.quals.join(', '))}</td><td>${esc(p.training.join(', '))}</td><td>${esc(p.ojt.join(', '))}</td></tr>`).join('')}</table></div>`:'')+(!r.errors.length&&r.rows.length?'<p>Updates replace qualifications and roles for listed employees only.</p><button onclick="commitQuick()">Save reviewed roster</button>':'');quickReviewed=raw}
let quickReviewed=null;function commitQuick(){let raw=$('quickInput').value;if(raw!==quickReviewed){reviewQuick();return}let r=parseQuick(raw);if(r.errors.length||!r.rows.length)return;for(let {p} of r.rows){let i=data.people.findIndex(x=>x.id.toUpperCase()===p.id.toUpperCase());if(i<0)data.people.push(p);else data.people[i]=p}invalidate();render();alert('Saved '+r.rows.length+' employee records locally. Review qualifications before scheduling.')}


function init09(){data.dynamic||={};data.overrides||={};data.watch||={};data.watchDate||='';data.watchCycle||=7;data.watchAnchor||='';}
function military(v){let m=String(v).trim().match(/^(\d{2}):?(\d{2})$/);if(!m||+m[1]>23||+m[2]>59||+m[2]%15)throw Error('Use HHMM on 15-minute boundaries');return m[1]+':'+m[2]}
function shiftEnd(s,h){return clock((mins(s)+h*60)%1440)}
function shiftDuration(s,e){return ((mins(e)-mins(s)+1440)%1440)/60}
function parseShift(v){let raw=v.trim().replace(/[—−]/g,'-'),named=data.shifts.filter(s=>s.name.toUpperCase()===raw.toUpperCase());if(named.length===1)return {...named[0],shift:named[0].id};if(named.length>1)throw Error('Ambiguous shift name');let m=raw.match(/^(\d{2}:?\d{2})(?:\s*[-–]\s*(\d{2}:?\d{2}))?$/);if(!m)throw Error('Enter HHMM, HHMM-HHMM or a saved shift name');let start=military(m[1]);if(!m[2]){let matches=data.shifts.filter(s=>s.start===start);if(matches.length===1)return {...matches[0],shift:matches[0].id};if(matches.length>1)throw Error('Multiple shifts start here; use full range or name');}let end=m[2]?military(m[2]):shiftEnd(start,8);if(!shiftDuration(start,end))throw Error('Zero-length shift');return {start,end,shift:null}}
function setShift09(i,v){try{let s=parseShift(v);Object.assign(data.people[i],{start:s.start,end:s.end,shift:s.shift});invalidate()}catch(e){alert(e.message)}render()}
function editTime09(i,k,v){try{let p=data.people[i],t=military(v);if(k==='start'){p.start=t;p.end=shiftEnd(t,8)}else{if(t===p.start)throw Error('Zero-length shift');p.end=t}p.shift=null;invalidate()}catch(e){alert(e.message)}render()}
function staff09(){return `<div class="card"><h2>Today's staffing</h2><p>Type a saved shift name, 0700, or 0700-1600. Unmatched start times default to 8 hours. Start and end can be edited separately.</p><label>Date <input type="date" id="staffDate" value="${esc(data.watchDate)}"></label><button onclick="loadWatch09($('staffDate').value)">Load watch schedule</button><label><input type="checkbox" ${data.people.every(p=>p.active)?'checked':''} onchange="data.people.forEach(p=>p.active=this.checked);invalidate();render()"> Select all</label><datalist id="shiftOptions">${data.shifts.map(s=>`<option value="${esc(s.name)}">${esc(s.start+'–'+s.end)}</option>`).join('')}</datalist>${data.people.map((p,i)=>`<div class="person row"><label><input type="checkbox" ${p.active?'checked':''} onchange="update(${i},'active',this.checked)"> <strong>${esc(p.id)}</strong></label>${roleTag(p)}<input aria-label="Shift" list="shiftOptions" placeholder="Type shift" size="12" onchange="setShift09(${i},this.value)"><label>Start <input size="5" inputmode="numeric" value="${esc(p.start.replace(':',''))}" onchange="editTime09(${i},'start',this.value)"></label><label>End <input size="5" inputmode="numeric" value="${esc(p.end.replace(':',''))}" onchange="editTime09(${i},'end',this.value)"></label><small>${shiftDuration(p.start,p.end)}h ${p.end<p.start?'overnight':''}</small></div>`).join('')}<h3>Daily position overrides</h3>${Object.entries(data.dynamic).map(([q,c])=>`<label>${esc(q)} <select onchange="override09('${q}',this.value)">${['default','off','preferred','required'].map(v=>`<option ${ (data.overrides[q]||'default')===v?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}<button onclick="go('Rotation')">Rotation</button></div>`}
function shift09(){return `<div class="card"><h2>Quick shift library</h2><p>One range per line, optionally named: DAY 0700-1500. Overnight ranges are stored, not yet supported by the solver.</p><textarea id="bulkShift" rows="5" placeholder="0530-1230\n0700-1500\nLATE 1400-2300"></textarea><button onclick="bulk09()">Save shifts</button><div class="row"><input id="newStart" inputmode="numeric" placeholder="0700"><select id="newHours">${[7,8,9,10].map(h=>`<option ${h===8?'selected':''}>${h}</option>`).join('')}</select><button onclick="addDuration09()">Add shift by duration</button></div></div>`}
function bulk09(){try{let rows=$('bulkShift').value.split(/\n/).filter(x=>x.trim()).map(x=>{let m=x.trim().match(/^(?:(.*?)\s+)?(\d{2}:?\d{2})[-–](\d{2}:?\d{2})$/);if(!m)throw Error('Invalid shift: '+x);let start=military(m[2]),end=military(m[3]);if(start===end)throw Error('Zero-length shift');return {name:m[1]||m[2].replace(':','')+'-'+m[3].replace(':',''),start,end}});for(let s of rows)putShift09(s);invalidate();render()}catch(e){alert(e.message)}}
function putShift09(s){let old=data.shifts.find(x=>x.name===s.name);if(old)Object.assign(old,s);else data.shifts.push({...s,id:crypto.randomUUID?.()||String(Date.now()+Math.random())})}
function addDuration09(){try{let start=military($('newStart').value),h=+$('newHours').value,end=shiftEnd(start,h);putShift09({name:start.replace(':','')+'-'+end.replace(':',''),start,end});invalidate();render()}catch(e){alert(e.message)}}
function watch09(){return `<div class="card"><h2>Basic watch schedule</h2><p>Paste comma-separated rows: ID,SUN,MON,TUE,WED,THU,FRI,SAT (or 14 days starting on anchor date). Use RDO or saved shift names / ranges. Import replaces the watch schedule, not personnel.</p><label>Cycle <select id="cycle09"><option ${data.watchCycle===7?'selected':''}>7</option><option ${data.watchCycle===14?'selected':''}>14</option></select></label><label>14-day anchor <input type="date" id="anchor09" value="${esc(data.watchAnchor)}"></label><textarea id="watchText" rows="9" style="width:100%" placeholder="CB,0700,0700,RDO,RDO,1300,1300,0700">${esc(Object.entries(data.watch).map(([id,a])=>[id,...a.map(s=>s? s.start+'-'+s.end:'RDO')].join(',')).join('\n'))}</textarea><input type="file" accept=".csv,.txt" onchange="this.files[0]?.text().then(t=>$('watchText').value=t)"><button onclick="saveWatch09()">Validate and save schedule</button><p>${Object.keys(data.watch).length} employees in saved schedule.</p></div>`}
function parseWatch09(raw,n){let out={};for(let line of raw.split(/\r?\n/)){if(!line.trim())continue;let a=line.split(',').map(x=>x.trim());if(a[0].toUpperCase()==='ID')continue;let p=data.people.find(p=>p.id.toUpperCase()===a[0].toUpperCase());if(!p||a.length!==n+1||Object.hasOwn(out,p.id))throw Error('Unknown/duplicate ID or incorrect day count: '+a[0]);out[p.id]=a.slice(1).map(v=>/^RDO$/i.test(v)?null:parseShift(v))}if(!Object.keys(out).length)throw Error('No schedule rows');return out}
function saveWatch09(){try{let n=+$('cycle09').value,anchor=$('anchor09').value;if(n===14&&!anchor)throw Error('Choose cycle anchor');let out=parseWatch09($('watchText').value,n);if(!confirm('Replace saved watch schedule for '+Object.keys(out).length+' employees?'))return;data.watch=out;data.watchCycle=n;data.watchAnchor=anchor;save();render()}catch(e){alert(e.message)}}
function loadWatch09(date){try{if(!date||!Object.keys(data.watch).length)throw Error('Select date and save a watch schedule first');let t=new Date(date+'T00:00:00Z'),i=data.watchCycle===14?((Math.round((t-new Date(data.watchAnchor+'T00:00:00Z'))/86400000)%14)+14)%14:t.getUTCDay();if(!Number.isFinite(i))throw Error('Invalid cycle anchor');if(!confirm('Replace daily staffing and clear daily events and position overrides?'))return;for(let p of data.people){p.extra950=[];let s=data.watch[p.id]?.[i];p.active=!!s;if(s)Object.assign(p,{start:s.start,end:s.end,shift:s.shift})}data.watchDate=date;data.events=[];data.overrides={};invalidate();render()}catch(e){alert(e.message)}}
function pos09(){return `<div class="card"><h2>Dynamic positions</h2><p>Specialty qualifications must be explicitly assigned. Preferred coverage is optional; mandatory coverage is audited. Windows use 15-minute boundaries, same-day only.</p>${Object.entries(data.dynamic).map(([q,c])=>`<div class="person"><strong>${esc(q)}</strong> <label><input type="checkbox" ${c.enabled?'checked':''} onchange="editDynamic09('${q}','enabled',this.checked)"> Enabled</label><select onchange="editDynamic09('${q}','mode',this.value)">${['preferred','required','manual'].map(v=>`<option ${c.mode===v?'selected':''}>${v}</option>`).join('')}</select><label>Windows <input value="${esc(c.windows.map(w=>w.join('-')).join(', '))}" onchange="editDynamic09('${q}','windows',this.value)"></label></div>`).join('')}<input id="newPos" placeholder="HC" maxlength="12"><button onclick="addDynamic09()">Add specialty position</button><p>Use Personnel to assign explicit qualifications. Manual mode is off until daily override.</p></div>`}
function addDynamic09(){let q=$('newPos').value.trim().toUpperCase();if(!/^[A-Z][A-Z0-9]{0,11}$/.test(q)||positions().includes(q)){alert('Enter unique position identifier');return}data.positions+=','+q;data.dynamic[q]={enabled:true,mode:'preferred',windows:[['10:00','15:00']]};invalidate();render()}
function editDynamic09(q,k,v){try{if(k==='windows'){v=v.split(',').map(x=>{let a=x.trim().split('-').map(military);if(a.length!==2||a[0]>=a[1])throw Error('Use ordered same-day ranges');return a})}data.dynamic[q][k]=v;invalidate()}catch(e){alert(e.message)}render()}
function override09(q,v){data.overrides[q]=v;invalidate();render()}
function dynamicMode(d,q,t){t=t%1440;let c=d.dynamic?.[q];if(!c)return null;let o=d.overrides?.[q];let mode=o&&o!=='default'?o:c.enabled?c.mode:'off';if(mode==='manual'||mode==='off'||!c.windows.some(([a,b])=>t>=mins(a)&&t+15<=mins(b)))return 'off';return mode}
function optionalAt(d,q,t){return dynamicMode(d,q,t)==='preferred'}
function coverageAt(d,t,pos,people=d.people||[]){let base=baseCoverage(d,t,pos);let c=d.cover, local=t%1440;if(d.profile==='HOU'&&c&&local>=mins(c.close)&&local<1440&&['LC','GC','CD','CIC'].every(q=>pos.includes(q))){let available=people.filter(p=>p.active!==false&&t>=mins(p.start)+pre991(d,p)&&t+15<=mins(p.end)-postBuffer(d,p)&&!eventAt(d,p.id,t));let three=[['LC'],['GC','CD'],['CIC']];if(matching096(three,available)===3)base=pos.map(q=>q==='LC'?['LC']:q==='GC'?['GC','CD']:q==='CD'?null:q==='CIC'?['CIC']:[q]);}return base.map((a,j)=>dynamicMode(d,pos[j],t)==='off'?null:a)}
function dynamicStats(r){return Object.keys(r.rules.dynamic||{}).map(q=>{let j=r.pos.indexOf(q),rows=r.rows.filter(x=>['preferred','required'].includes(dynamicMode(r.rules,q,x.t)));return `<p>${esc(q)} coverage: ${rows.filter(x=>x.a[j]!=='—').length*15} / ${rows.length*15} minutes in planned window</p>`}).join('')}

// Separate structural and assignment verification, in addition to existing duty audit.
function validate092(r){let errors=[];if(!r||!Array.isArray(r.rows)||!r.rows.length)return ['Missing rotation'];let start=r.people.length?Math.min(...r.people.map(p=>mins(p.start)+pre991(r.rules,p))):0,end=planningEnd0984(r.rules,r.people);if(r.rows.length!==(end-start)/15)errors.push('Incomplete coverage window');let people=new Map(r.people.map(p=>[p.id,p]));r.rows.forEach((row,i)=>{if(row.t!==start+i*15)errors.push('Missing or unordered interval '+i);if(!Array.isArray(row.a)||row.a.length!==r.pos.length){errors.push('Invalid row '+i);return}let seen=new Set();row.a.forEach((entry,j)=>{let req=coverageAt({...r.rules,events:r.events},row.t,r.pos,r.people)[j];if(entry==='—'){if(req&&!optionalAt(r.rules,r.pos[j],row.t)&&!(r.partial998&&r.rules.allowVacancies100===true))errors.push('Missing mandatory coverage '+clock(row.t));return}let group=Array.isArray(entry)?entry:[entry];if(!req||group.length<1||group.length>2)errors.push('Invalid position assignment '+clock(row.t));group.forEach(id=>{let p=people.get(id);if(!p||seen.has(id))errors.push('Unknown or duplicate assignment '+id);seen.add(id);if(row.off?.[id])errors.push('Conflicting off-position assignment '+id);if(p&&(row.t<mins(p.start)+pre991(r.rules,p)||row.t+15>mins(p.end)-postBuffer(r.rules,p)||eventAt(r,id,row.t)))errors.push('Unavailable '+id+' '+clock(row.t));});});});if(errors.length)return errors;return audit(r)}

// Separate policy layer: bounded heuristic candidates, not a proof of optimality.
function better094(a,b){for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]>b[i]}return false}
function rank094(d,ps,state,rows,pos,score){let meals=state.filter((s,i)=>mealEligible941(ps[i])).map(s=>s.mealBest),common=Math.min(d.mealRules.preferred,...meals),ojt=state.reduce((v,s)=>v+s.ojt,0),optional=rows.reduce((v,r)=>v+r.a.filter((a,j)=>a!=='—'&&optionalAt(d,pos[j],r.t)).length,0);return [Math.min(common,d.mealRules.min),d.philosophy094==='coverage'?optional:d.philosophy094==='balanced'?ojt+optional*15:ojt,common,score,optional]}
function solve950base(d){let preferred=d.break;let r=solveCore094(d);if(r.error&&r.error.startsWith('Search limit')&&d.adaptive094===true&&preferred>30){r=solveCore094({...d,break:30});if(!r.error)r.adaptiveNote='Preferred recovery '+preferred+'m; candidate uses explicitly permitted 30m minimum throughout.'}if(!r.error){r.version941=true;r.philosophy094=d.philosophy094||'training';let eligible=r.people.filter(p=>mealEligible941(p));let common=Math.min(r.rules.mealRules.preferred,...eligible.map(p=>{let m=mealBlock(r,p);return m?m.end-m.start:0}));r.commonMeal094=Number.isFinite(common)?common:0;}return r}

function mealHTML094(r){let common=r.commonMeal094;if(common===undefined)return mealHTMLLegacy094(r);return `<h3>Equitable lunch plan</h3><p>Common designated lunch: ${common} minutes. Remaining off-position time stays classified as break, not lunch.</p>${common<r.rules.mealRules.min?'<p class="danger">Meal target not met. Candidate requires review; no compliant meal plan established.</p>':''}${r.people.map(p=>{let m=mealBlock(r,p),eligible=mealEligible941(p),n=eligible?common:Math.min(r.rules.mealRules.preferred,m?m.end-m.start:0);return `<div class="person">${esc(p.id)} · ${n&&m?clock(m.start)+'–'+clock(m.start+n)+' ('+n+'m)':'No designated lunch'}${eligible?'':' · separate availability group'}</div>`}).join('')}` }

function mealEligible941(p){return p.quals.length>0&&(p.sickDeparture120??mins(p.end))-mins(p.start)>=360&&(!p.planEnd0984||p.planEnd0984>=mins(p.start)+360)}
function validate941(r){let errors=validate092(r);if(!errors[0].startsWith('No violations'))return errors;errors=[];for(let p of r.people){let blocks=[],last=null;for(let row of r.rows){let j=row.a.findIndex(a=>Array.isArray(a)?a.includes(p.id):a===p.id);if(j<0){last=null;continue}if(last&&last.j===j&&last.end===row.t)last.end+=15;else{last={j,start:row.t,end:row.t+15};blocks.push(last)}}for(let i=0;i<blocks.length;i++){let b=blocks[i],n=b.end-b.start;if(i>=2&&blocks[i-2].end===blocks[i-1].start&&blocks[i-1].end===b.start)errors.push("Multiple slides "+p.id+" "+clock(b.start));let slide=(blocks[i-1]?.end===b.start)||(blocks[i+1]?.start===b.end);const cutoff=rowInterrupts120(r,p,b);if(!cutoff&&(n<30||(!slide&&n<60&&!shortTrainerBlock101(r,p,b))))errors.push('Short assignment '+p.id+' '+clock(b.start))}if(mealEligible941(p)){let m=mealBlock(r,p);if(!m||m.end-m.start<r.rules.mealRules.min)errors.push('Missing minimum lunch '+p.id)}}if(r.rules.trainingSlide101&&!completeTraining995(r))errors.push('OJT duration or slide duty limit');return errors.length?errors:['No violations detected by the implemented prototype checks.']}
function mealHTML(r){let common=r.commonMeal094??0;return `<h3>Equitable lunch plan</h3><p>Common designated lunch: ${common}m · light green: eligible window · dark green: designated lunch</p>${r.people.map(p=>{let a=mins(p.start),b=mins(p.end),w=a+180,z=Math.min(b,a+360),m=mealBlock(r,p),n=mealEligible941(p)?common:0,pct=v=>100*v/(b-a);return `<div class="person"><strong>${esc(p.id)}</strong> · ${n&&m?clock(m.start)+'–'+clock(m.start+n)+' ('+n+'m)':'No designated lunch'}<div style="position:relative;height:24px;background:var(--line);border-radius:6px;overflow:hidden;margin:6px 0">${z>w?`<div style="position:absolute;left:${pct(w-a)}%;width:${pct(z-w)}%;height:100%;background:#bbf7d0"></div>`:''}${n&&m?`<div title="${clock(m.start)}–${clock(m.start+n)}" style="position:absolute;left:${pct(m.start-a)}%;width:${pct(n)}%;height:100%;background:#166534;color:white;text-align:center">${n}m</div>`:''}</div><small>${clock(a)} – ${clock(b)}</small></div>`}).join('')}`}

// Normalize daily shift instances without duplicating persistent personnel.
function time950(v){if(typeof v!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(v))throw Error('Invalid clock time: '+v);let n=mins(v);if(n%15)throw Error('Time must use 15-minute boundaries: '+v);return n}
function expand950(d){let x=structuredClone(d),seen=new Set(),people=[],map=new Map();for(let p of x.people.filter(p=>p.active)){if(!p.id||seen.has(p.id))throw Error('Duplicate or empty personnel identifier: '+p.id);seen.add(p.id);let ranges=[{start:p.start,end:p.end},...(p.extra950||[])].map(v=>{let a=time950(v.start),b=time950(v.end);if(a===b)throw Error(p.id+': zero-length shift');if(b<a)b+=1440;return {a,b}}).sort((a,b)=>a.a-b.a);for(let i=0;i<ranges.length;i++){let {a,b}=ranges[i];if(i&&a<ranges[i-1].b)throw Error(p.id+': overlapping shifts');if(i&&a-ranges[i-1].b<600)throw Error(p.id+': less than configured prototype 10-hour intershift rest');if(b-a<=x.pre+postBuffer(x,p))throw Error(p.id+': shift too short for buffers');let id=i?p.id+' [shift '+(i+1)+']':p.id;if(i&&x.people.some(z=>z.id===id))throw Error('Reserved shift identifier: '+id);people.push({...p,id,start:clock(a),end:clock(b),planEnd0984:x.planningEnd0984?mins(x.planningEnd0984):null});if(!map.has(p.id))map.set(p.id,[]);map.get(p.id).push({id,a,b})}}if(!people.length)throw Error('No active employees');for(let k of ['max','break','pre','post'])if(!Number.isFinite(x[k])||x[k]<0||x[k]%15)throw Error('Invalid '+k+' rule: '+x[k]);if(x.max<60)throw Error('Controller maximum must be at least 60 minutes');let pos=x.positions.split(',').map(v=>v.trim()).filter(Boolean);if(!pos.length||new Set(pos).size!==pos.length)throw Error('Missing or duplicate positions');x.people=people;x.events=(x.events||[]).map(e=>{let rawStart=time950(e.start),rawEnd=time950(e.end);let a,b;const m=(map.get(e.id)||[]).find(v=>{a=rawStart;b=rawEnd;if(v.b>1440&&a<v.a)a+=1440;if(b<a)b+=1440;return b>a&&a>=v.a&&b<=v.b});if(!m)throw Error(e.id+': event outside scheduled shift');return {...e,id:m.id,start:clock(a),end:clock(b)}});for(const p of x.people){delete p.sickDeparture120;const sick=x.events.find(e=>e.id===p.id&&e.type==='Sick leave'&&e.end===p.end);if(sick)p.sickDeparture120=mins(sick.start)}x.priorities=(x.priorities||[]).flatMap(p=>(map.get(p.trainer)||[]).flatMap(a=>(map.get(p.trainee)||[]).filter(b=>a.a<b.b&&b.a<a.b).map(b=>({...p,trainer:a.id,trainee:b.id}))));return x}
function solve(d){try{let r=solve950base(expand950(d));if(!r.error)r.version950=true;return r}catch(e){return {error:e.message}}}
// 0.9.6 capacity screening; not a regulatory staffing minimum.
function baseline096(p,d,b){return Math.ceil(p*(d+b)/d)}
function coverageMatching997(requirements,people){
  const assignments=new Map();
  function visit(requirement,seen){
    for(const person of people){
      if(seen.has(person.id)||!requirement.every(q=>person.quals.includes(q)))continue;
      seen.add(person.id);
      if(!assignments.has(person.id)||visit(assignments.get(person.id),seen)){
        assignments.set(person.id,requirement);
        return true;
      }
    }
    return false;
  }
  for(const requirement of requirements)visit(requirement,new Set());
  return assignments;
}
function matching096(req,people){return coverageMatching997(req,people).size}
function forecast096(d){let x=expand950(d),pos=x.positions.split(',').map(s=>s.trim()).filter(Boolean),ps=x.people,rows=[];let start=Math.min(...ps.map(p=>mins(p.start)+pre991(x,p))),end=planningEnd0984(x,ps);for(let t=start;t<end;t+=15){let req=coverageAt(x,t,pos).filter((q,j)=>q&&!optionalAt(x,pos[j],t)),available=ps.filter(p=>t>=mins(p.start)+pre991(x,p)&&t+15<=mins(p.end)-postBuffer(x,p)&&!eventAt(x,p.id,t)),usable=available.filter(p=>req.some(q=>q.every(k=>p.quals.includes(k)))),matched=matching096(req,usable),base=baseline096(req.length,x.max,x.break),preferred=baseline096(req.length,60,60),status=matched<req.length?'Coverage conflict':usable.length<base?'Constrained':usable.length<preferred?'Baseline met':'Preferred met';let row={start:t,end:t+15,positions:req.length,available:available.length,usable:usable.length,matched,base,preferred,status};let prev=rows.at(-1);if(prev&&Object.keys(row).filter(k=>!['start','end'].includes(k)).every(k=>row[k]===prev[k]))prev.end=t+15;else rows.push(row)}return rows}
const solve096previous=solve;solve=function(d){let forecast;try{forecast=forecast096(d)}catch(e){return {error:e.message}}let conflict=forecast.find(r=>r.matched<r.positions);if(conflict)return {error:'Mandatory qualification coverage conflict '+clock(conflict.start)+'–'+clock(conflict.end)+': '+conflict.matched+' of '+conflict.positions+' positions can be matched.',forecast096:forecast};let r=solve096previous(d);r.forecast096=forecast;return r};

function solveDeep096(d, budget=12000){let ps=d.people.filter(p=>p.active),pos=d.positions.split(',').map(x=>x.trim()).filter(Boolean);const fail=error=>({error});if(!ps.length||!pos.length||new Set(pos).size!==pos.length||new Set(ps.map(p=>p.id)).size!==ps.length||ps.some(p=>!p.id||!Number.isFinite(mins(p.start))||mins(p.end)<=mins(p.start))||[d.max,d.break,d.pre,d.post].some(n=>!Number.isFinite(n)||n<0||n%15)||d.max<15)return fail('Check unique identifiers, positions, shift times and 15-minute rule increments.');let pairs=(d.priorities||[]).map(p=>({...p,a:ps.findIndex(x=>x.id===p.trainer),b:ps.findIndex(x=>x.id===p.trainee)})).filter(p=>p.a>=0&&p.b>=0&&p.a!==p.b&&canInstruct996(d,ps[p.a],p.position)&&ps[p.b].training.includes(p.position));if((d.events||[]).some(e=>!ps.some(p=>p.id===e.id)||mins(e.start)%15||mins(e.end)%15||mins(e.end)<=mins(e.start)))return fail('Check event employees and times; events require active staff and same-day 15-minute boundaries.');let start=Math.min(...ps.map(p=>mins(p.start)+pre991(d,p))),end=planningEnd0984(d,ps);if(start%15||end%15||end<=start||ps.some(p=>mins(p.start)%15||mins(p.end)%15))return fail('Use 15-minute shift boundaries and a positive coverage window.');// Expand requested trainee/position objectives to every authorized instructor.
let objectives=new Set(pairs.map(p=>p.b+'|'+p.position)); if(d.autoOJT!==false)ps.forEach((p,i)=>p.training.forEach(q=>{if(pos.includes(q))objectives.add(i+'|'+q)}));
for(const p of d.priorities||[]){let i=ps.findIndex(x=>x.id===p.trainee);if(i>=0&&ps[i].training.includes(p.position))objectives.add(i+'|'+p.position)}
pairs=[];for(let b=0;b<ps.length;b++)for(let q of pos)if(objectives.has(b+'|'+q))for(let a=0;a<ps.length;a++)if(a!==b&&canInstruct996(d,ps[a],q))pairs.push({a,b,position:q});
for(let t=d.live098?.from??start;!d.allowVacancies100&&t<end;t+=15){let req=coverageAt(d,t,pos).map((q,j)=>({q,j})).filter(x=>x.q&&!optionalAt(d,pos[x.j],t));let available=ps.filter(p=>t>=mins(p.start)+pre991(d,p)&&t+15<=mins(p.end)-postBuffer(d,p)&&!eventAt(d,p.id,t));let match=new Map();function augment(x,seen){for(let p of available){if(seen.has(p.id)||!x.q.every(q=>p.quals.includes(q)))continue;seen.add(p.id);if(!match.has(p.id)||augment(match.get(p.id),seen)){match.set(p.id,x);return true}}return false}for(let x of req)if(!augment(x,new Set()))return fail('Coverage conflict at '+clock(t)+': cannot simultaneously staff '+req.map(y=>y.q.join('/')).join(', ')+' with '+available.length+' available employees. Check qualifications, events and shift buffers.');}
const deadline=Date.now()+budget;let attemptDeadline=deadline,attemptNodes=0,seed=1;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};let nodes=0,deep=start,best=null,bestScore=-Infinity;
const initial=ps.map(()=>({run:0,rest:999,total:0,last:null,block:0,slid:false,meal:false,mealRun:0,mealBest:0,ojt:0,partner:null,evalPending:false,preferredPartner:null,lastTrainer:null,switches:0,watch:0}));
function search(t,state,rows,mode){if(Date.now()>attemptDeadline||attemptNodes++>100000000)return false;nodes++;if(t===end){if(state.some((s,i)=>s.evalPending||needsContinuation101(s)||(mealEligible941(ps[i])&&s.mealBest<d.mealRules.min)))return false;let score=state.reduce((v,s,i)=>v+(objectives.size?Math.min(s.ojt,180)*4:0)-s.total*s.total/300+mealValue(d,s.mealBest)-s.switches*120,0);let rank=rank094(d,ps,state,rows,pos,score);if(!best||better094(rank,bestScore)){bestScore=rank;best=rows.slice()}return true}deep=Math.max(deep,t);
const boundary=d.live098?.from===t;const interrupted=(i,s)=>boundary&&s.partner!==null&&(d.allowInterrupt120||liveSick120(d.events,ps[i].id,ps[s.partner].id,t));
let eligible=i=>{let p=ps[i],s=state[i];return (!s.evalPending||s.partner!==null||s.last!==null)&&!(s.didInstruct&&endWork996(d,p,t))&&!eventAt(d,p.id,t)&&t>=mins(p.start)+pre991(d,p)&&t+15<=mins(p.end)-postBuffer(d,p)&&(s.last!==null?s.run+15<=limit(d,p,t,s.run+15):s.rest>=recovery(d,p))};
let fixed=d.live098?.rows.find(r=>r.t===t&&t<d.live098.from);let required=coverageAt(d,t,pos);let options=pos.map((q,j)=>required[j]===null?[[]]:[...(d.allowVacancies100||optionalAt(d,q,t)?[[]]:[]),...ps.map((p,i)=>i).filter(i=>eligible(i)&&required[j].every(k=>ps[i].quals.includes(k))).map(i=>[i]),...pairs.filter(p=>(!d.baseline991||fixed||state[p.b].partner===p.a)&&required[j].length===1&&p.position===q&&eligible(p.a)&&eligible(p.b)&&instructorTime996(d,ps[p.a],t,end)).map(p=>[p.a,p.b])]);options=options.map((opts,j)=>opts.filter(g=>(!d.baseline991||!optionalAt(d,pos[j],t)||!g.length)&&g.every((i,k)=>{let st=state[i];if(g.length===2&&!trainingOption101(d,ps,state,g,pos[j],t,end))return false;if(st.last!==null&&st.last!==pos[j]&&(st.block<30||st.slid))return false;if(st.partner!==null&&!interrupted(i,st))return g.length===2&&g[1-k]===st.partner&&st.last===pos[j];if(st.last!==null&&st.last!==pos[j]&&(st.block<30||st.slid))return false;return true})));if(fixed)options=fixed.a.map(entry=>[entry==='—'?[]:[entry].flat().map(id=>ps.findIndex(p=>p.id===id))]);if(options.some(o=>!o.length))return false;
let jitter=ps.map(()=>random()*55);let order=pos.map((_,i)=>i).sort((a,b)=>options[a].length-options[b].length);
function score(g,j){return (d.allowVacancies100&&g.length&&required[j]&&!optionalAt(d,pos[j],t)?10000:0)+(g.length&&optionalAt(d,pos[j],t)?(d.philosophy094==='coverage'?160:d.philosophy094==='balanced'?30:-90):0)+g.reduce((v,i)=>{let s=state[i];return v+jitter[i]+(s.last===pos[j]&&s.block<d.preferred?120:0)-(s.last!==null&&s.last!==pos[j]?90:0)-(ps[i].os?0:s.total/15)*3+(ps[i].os?(pos[j]==='CIC'?160+Math.max(0,(d.osRules?.target??85)* (mins(ps[i].end)-mins(ps[i].start))/100-s.watch)/10:-100):0)-(s.run/15)*mode-(mealDue(ps[i],t,s,d)?(s.mealRun>0?90:45):0)},0)+(g.length===2?350+Math.max(0,targetMinutes993(d,ps[g[1]])-state[g[1]].ojt)+Math.max(5,85-state[g[1]].ojt/3)-mode*8+(state[g[1]].lastTrainer===g[0]?150:state[g[1]].lastTrainer===null?0:-150)+Math.min(60,Math.max(0,Math.min(mins(ps[g[0]].end),mins(ps[g[1]].end))-Math.max(mins(ps[g[0]].start),mins(ps[g[1]].start)))/8)+(d.priorities||[]).some(p=>p.trainer===ps[g[0]].id&&p.trainee===ps[g[1]].id&&p.position===pos[j])*40:0)}
const comboLimit=d.fast120?64:Infinity;
let frontier=[{groups:[],used:new Set(),value:0}];
const ordered=options.map((choices,j)=>choices.map(g=>({g,score:score(g,j)})).sort((a,b)=>b.score-a.score));
for(const j of order){
  const next=[];
  for(const item of frontier){
    if(Date.now()>attemptDeadline)return false;
    for(const choice of ordered[j]){
      if(choice.g.some(i=>item.used.has(i)))continue;
      const groups=item.groups.slice();
      groups[j]=choice.g;
      next.push({groups,used:new Set([...item.used,...choice.g]),value:item.value+choice.score});
    }
  }
  frontier=next.sort((a,b)=>b.value-a.value).slice(0,comboLimit);
}
for(const c of frontier){const active=c.used;if(!fixed&&state.some((s,i)=>!active.has(i)&&needsContinuation101(s)&&!interrupted(i,s)&&!(boundary&&liveSick120(d.events,ps[i].id,ps[i].id,t))))continue;let row={t,a:c.groups.map(g=>g.length===0?'—':g.length===1?ps[g[0]].id:g.map(i=>ps[i].id)),off:{}};let next=state.map((s,i)=>{s={...s};let p=ps[i];if(active.has(i)){let j=c.groups.findIndex(g=>g.includes(i)),q=pos[j];s.slid=s.last!==null&&s.last!==q?true:s.slid;s.block=s.last===q?s.block+15:15;s.last=q;s.run+=15;s.rest=0;s.total+=15;s.mealRun=0;let g=c.groups[j];s.slideOJT=g.length===2&&(s.slideOJT||
  (state[g[1]].last!==null&&state[g[1]].last!==q));
s.partner=g.length===2?g.find(x=>x!==i):null;if(g.length===2){s.preferredPartner??=s.partner;}if(g[0]===i&&g.length===2){s.didInstruct=true;s.evalPending=d.trainingWork996!=='end';}if(q==='CIC'&&g[0]===i)s.watch+=15;if(g[1]===i){s.ojt+=15;if(s.lastTrainer!==null&&s.lastTrainer!==g[0])s.switches++;s.lastTrainer=g[0]}}else{let duty=t>=mins(p.start)+pre991(d,p)&&t+15<=mins(p.end)-postBuffer(d,p),ev=eventAt(d,p.id,t),task=duty&&!ev&&d.tasks&&s.rest>=recovery(d,p)&&s.total>0&&i%2===0&&!mealDue(p,t,s,d);row.off[p.id]=ev?ev.type:s.didInstruct&&endWork996(d,p,t)?'OJT debrief & forms':s.evalPending&&t>=mins(p.start)&&t+15<=mins(p.end)?'OJT evaluation':!duty?'Unavailable':task?'eLMS':'Break';if(fixed)row.off[p.id]=fixed.off?.[p.id]||'Unavailable';if(row.off[p.id]==='OJT evaluation'||interrupted(i,state[i])&&ev?.type==='Sick leave')s.evalPending=false;s.partner=null;s.last=null;s.block=0;s.slid=false;s.slideOJT=false;if(row.off[p.id]==='Break'){s.rest+=15;if(s.rest>=recovery(d,p))s.run=0;if(inMealWindow(p,t)){s.mealRun+=15;s.mealBest=Math.max(s.mealBest,s.mealRun);s.meal=s.mealBest>=d.mealRules.min}else s.mealRun=0}else{s.mealRun=0;if(s.rest<recovery(d,p))s.rest=0}}return s});
if(fixed)row.off={...fixed.off};
// A partial recovery cannot authorize a return to duty.
if(next.some((s,i)=>state[i].evalPending&&state[i].last!==null&&s.last===null&&s.evalPending))continue;
if(next.some((s,i)=>{let p=ps[i];if(!mealEligible941(p)||s.mealBest>=d.mealRules.min)return false;let left=Math.max(0,Math.min(mins(p.end),mins(p.start)+360)-(t+15));return s.mealRun+left<d.mealRules.min}))continue;if(search(t+15,next,rows.concat(row),mode))return true;if(Date.now()>attemptDeadline||attemptNodes>100000000)return false}return false}
attemptDeadline=deadline;search(start,initial,[],8);if(!best)return fail('Search limit reached; no complete candidate found. Furthest explored: '+clock(deep)+'. This does not prove infeasibility. Check staffing, events and qualifications.');let r={rows:best,pos,...(d.allowVacancies100?{partial998:{end,vacancies:[]}}:{}),events:structuredClone(d.events||[]),people:structuredClone(ps),rules:{allowVacancies100:!!d.allowVacancies100,liveBoundary120:d.live098?.from??null,allowInterrupt120:!!d.allowInterrupt120,trainingSlide101:true,trainingWork996:d.trainingWork996==='end'?'end':'after',planningEnd0984:d.planningEnd0984||null,closingPost0983:d.closingPost0983??15,closingLimit0983:d.closingLimit0983??135,closing0981:d.closing0981===true,closingPositions0981:['LC','GC','CD','CIC'].every(q=>pos.includes(q)),max:d.max,break:d.break,pre:d.pre,post:d.post,profile:d.profile,osRules:structuredClone(d.osRules||{target:85,rest:30,post:15}),cover:structuredClone(d.cover),dynamic:structuredClone(d.dynamic||{}),overrides:structuredClone(d.overrides||{}),mealRules:structuredClone(d.mealRules)}};let checks=validate941(r);if(!checks[0].startsWith('No violations'))return fail('Independent audit rejected candidate: '+checks.join('; '));return r}

// Candidate portfolio: preserve the original rapid engine, then wider search.
function candidate096(d,r){if(r.error)return null;let checks=validate941(r);if(!checks[0].startsWith('No violations')||!completeTraining995(r))return null;let eligible=r.people.filter(mealEligible941);r.commonMeal094=eligible.length?Math.min(d.mealRules.preferred,...eligible.map(p=>{let m=mealBlock(r,p);return m?m.end-m.start:0})):0;r.version950=true;r.version941=true;return r}
function quality096(r){let ojt=r.rows.reduce((n,row)=>n+row.a.filter(Array.isArray).length*15,0),optional=r.rows.reduce((n,row)=>n+row.a.filter((a,j)=>a!=='—'&&optionalAt(r.rules,r.pos[j],row.t)).length*15,0);return [ojt,r.commonMeal094,optional]}
const alphaSolve096=solve;
solve=function(d){let started=Date.now(),forecast,x;try{forecast=forecast096(d);x=expand950(d)}catch(e){return {error:e.message}}let conflict=forecast.find(r=>r.matched<r.positions);if(conflict)return {error:diagnose0984(x,conflict),forecast096:forecast};let reports=[],best=null;function consider(name,r){let valid=candidate096(x,r);reports.push({engine:name,valid:!!valid,error:r.error||(!valid?'Validation rejected candidate':null),elapsedMs:Date.now()-started,completeCandidates:r.completeCandidates109});if(valid&&(!best||better094(rotationQuality995(x,valid),rotationQuality995(x,best))))best=valid}consider('Coverage-first baseline',solve950base({...x,baseline991:true,searchBudget995:3000}));if(best&&x.philosophy094!=='coverage'&&x.trainingWork996!=='end'){let enhanced=optimizeOJT992(best,x);consider('Baseline OJT insertion',enhanced);}const training=x.philosophy094!=='coverage'&&x.people.some(p=>p.training.some(q=>x.autoOJT!==false||x.priorities.some(o=>o.trainee===p.id&&o.position===q)));
if(x.philosophy094==='coverage')consider('Optional coverage search',solve950base({...x,autoOJT:false,priorities:[],searchBudget995:2200}));
if(training){
  for(const [seed,urgency,disableSlides101] of [[1,2,false],[109,2,false],[1,2,true],[109,2,true],[5,0,true],[3,1,true]]) {
    consider('Integrated OJT search',solve950base({...x,searchSeed995:seed,trainingUrgency995:urgency,disableSlides101,searchBudget995:2200}));
  }
  if(x.philosophy094!=='balanced'&&x.people.some(p=>p.trainer&&!p.os&&p.ojt.length)){
    for(const [seed,cap] of [[29,60],[113,75]]){
      consider('Extended OJT search',solve950base({...x,searchSeed995:seed,
        draftTrainingCap106:cap,completeCandidateLimit109:20,searchBudget995:1400}));
    }
  }
}let target=x.mealRules.preferred; if(!best||best.commonMeal094<target){let trial=structuredClone(x);trial.mealRules.min=target;consider('Wider search / preferred lunch',solveDeep096(trial,best?700:4000));}if(!best)consider('Wider search / configured minimum',solveDeep096(x,5000));if(!best)consider('Extended coverage search',solve950base({...x,baseline991:true,searchBudget995:8500}));
if(!best)return {error:'Search incomplete: no validated rotation found. Feasibility remains undetermined. '+reports.map(r=>r.engine+': '+(r.error||'no accepted candidate')).join(' | '),forecast096:forecast,engineReports096:reports};best.forecast096=forecast;best.engineReports096=reports;if(x.planningEnd0984){let t=mins(x.planningEnd0984),pos=x.positions.split(',').map(v=>v.trim()),req=coverageAt(x,t,pos).filter((q,j)=>q&&!optionalAt(x,pos[j],t)),available=x.people.filter(p=>t>=mins(p.start)+pre991(x,p)&&t+15<=mins(p.end)-postBuffer(x,p)&&!eventAt(x,p.id,t));best.handoff0984={time:t,required:req.length,matched:matching096(req,available)};}return best};

function liveSolve098(d,old,from){try{if(old?.partial998)throw Error('Generate a complete rotation before live replanning');let x=expand950(d);if(!old?.rows?.length||!Number.isFinite(from)||from%15||from<old.rows[0].t||from>old.rows.at(-1).t)throw Error('Choose a time within the existing rotation on a 15-minute boundary');if(JSON.stringify(old.pos)!==JSON.stringify(x.positions.split(',').map(v=>v.trim()).filter(Boolean)))throw Error('Position list changed; live recalculation unavailable');if(JSON.stringify(old.people.map(p=>[p.id,p.start,p.end]))!==JSON.stringify(x.people.map(p=>[p.id,p.start,p.end])))throw Error('Live recalculation currently requires unchanged shift roster; use a leave event instead');x.live098={rows:old.rows,from};let r=solveDeep096(x,20000);if(r.error)return r;for(let row of old.rows.filter(v=>v.t<from)){let n=r.rows.find(v=>v.t===row.t);if(JSON.stringify(n?.a)!==JSON.stringify(row.a)||JSON.stringify(n?.off)!==JSON.stringify(row.off))throw Error('Historical assignments changed');}r.version950=true;r.version941=true;return r}catch(e){return {error:e.message}}}
function activityEdit098(r,id,start,end,type){let x=structuredClone(r);if(!['Break','Administrative duties','eLMS','Self-study','Meeting','Standby','Training documentation','Position certification','Monthly performance assessment'].includes(type)||!Number.isFinite(start)||!Number.isFinite(end)||start%15||end%15||end<=start)throw Error('Invalid activity or time');let rows=x.rows.filter(v=>v.t>=start&&v.t<end);if(rows.length!==(end-start)/15)throw Error('Outside rotation');for(let row of rows){if(row.a.flat().includes(id)||!['Break','Administrative duties','eLMS','Self-study','Meeting','Standby','Training documentation','Position certification','Monthly performance assessment'].includes(row.off?.[id])||eventAt(x,id,row.t))throw Error('Assignment, evaluation or event conflict at '+clock(row.t));row.off[id]=type;}let checks=validate941(x);if(!checks[0].startsWith('No violations'))throw Error(checks.join('; '));return x}

function planningEnd0984(d,ps){let natural=Math.max(...ps.map(p=>mins(p.end)-postBuffer(d,p)));return d.planningEnd0984?mins(d.planningEnd0984):natural}
function diagnose0984(d,r){let t=r.start,pos=d.positions.split(',').map(s=>s.trim()),req=coverageAt(d,t,pos).filter((q,j)=>q&&!optionalAt(d,pos[j],t));let reasons=d.people.filter(p=>mins(p.start)<=t&&mins(p.end)>t).map(p=>p.id+': '+(t<mins(p.start)+pre991(d,p)?'pre-duty':t+15>mins(p.end)-postBuffer(d,p)?'post-duty ('+postBuffer(d,p)+'m)':eventAt(d,p.id,t)?'event': 'eligible ['+p.quals.join('/')+']'));return 'Coverage conflict '+clock(t)+'–'+clock(r.end)+': '+r.matched+'/'+r.positions+' positions ('+req.map(q=>q.join('/')).join(', ')+'). Closing profile '+(d.closing0981?'ON':'OFF')+'. '+reasons.join('; ')}

function forced991(x){let pos=x.positions.split(',').map(v=>v.trim()),ps=x.people,start=Math.min(...ps.map(p=>mins(p.start)+pre991(x,p))),end=planningEnd0984(x,ps),runs=new Map();for(let t=start;t<end;t+=15){let req=coverageAt(x,t,pos).filter((q,j)=>q&&!optionalAt(x,pos[j],t)),eligible=ps.filter(p=>t>=mins(p.start)+pre991(x,p)&&t+15<=mins(p.end)-postBuffer(x,p)&&!eventAt(x,p.id,t)&&req.some(q=>q.every(k=>p.quals.includes(k))));let forced=req.length>0&&eligible.length===req.length?eligible:[];let next=new Map();for(let p of forced){let n=(runs.get(p.id)||0)+15;next.set(p.id,n);if(n>limit(x,p,t,n))return 'Proven duty/relief conflict '+clock(t)+'–'+clock(t+15)+': '+p.id+' must cover '+n+' consecutive minutes, exceeding the configured '+limit(x,p,t,n)+' minute limit. No qualified relief is available in this forced interval. Review staffing or explicitly select a daytime planning end; no rule was relaxed.'}runs=next;}return null;}
const solveBefore991=solve;solve=function(d){try{let x=expand950(d),f=forced991(x);if(f)return {error:f,forecast096:forecast096(d)};return solveBefore991(d)}catch(e){return {error:e.message}}};

// 0.9.9.2: augment a validated baseline with complete OJT sessions.
function optimizeOJT992(input,d){
 if(input.error||input.rules.trainingWork996==='end'||d.autoOJT===false&&!(d.priorities||[]).length)return input;
 let r=structuredClone(input), count=0, deadline=Date.now()+3500;
 const minutes=(v,id)=>v.rows.reduce((n,row)=>n+row.a.filter(a=>Array.isArray(a)&&a[1]===id).length*15,0);
 const valid=v=>validate941(v)[0].startsWith('No violations');
 const allowed=(p,q)=>d.autoOJT!==false||(d.priorities||[]).some(x=>x.trainee===(p.originalId||p.id)&&x.position===q);
 let candidates=[];
 for(let j=0;j<r.pos.length;j++)for(let i=0;i<r.rows.length;){let id=r.rows[i].a[j],k=i+1;while(k<r.rows.length&&r.rows[k].a[j]===id)k++;
 let p=r.people.find(x=>x.id===id),q=r.pos[j];
 if(typeof id==='string'&&canInstruct996(r.rules,p,q)&&k-i>=4&&k-i<=6&&k<r.rows.length){
 let before=r.rows[i-1],after=r.rows[k];
 if(!before?.a.flat().includes(id)&&after.off?.[id]==='Break'&&!eventAt(r,id,after.t)&&after.t+15<=mins(p.end))candidates.push({i,k,j,id,q});}
 i=k;}
 for(let c of candidates){if(Date.now()>deadline)break;let {i,k,j,id,q}=c;
 let eligible=r.people.filter(p=>p.id!==id&&p.training.includes(q)&&allowed(p,q)).sort((a,b)=>targetDeficit993(d,r,b)-targetDeficit993(d,r,a)||minutes(r,a.id)-minutes(r,b.id));
 // Prefer the same instructor when a trainee has already trained today.
 eligible.sort((a,b)=>{const continuity=p=>r.rows.some(row=>row.a.some(g=>Array.isArray(g)&&g[0]===id&&g[1]===p.id))?1:0;return (targetDeficit993(d,r,b)>0)-(targetDeficit993(d,r,a)>0)||continuity(b)-continuity(a)});
 for(let p of eligible){if(Date.now()>deadline)break;
 if(r.rows.slice(i,k).some(row=>row.a[j]!==id||row.off?.[p.id]!=='Break'||eventAt(r,p.id,row.t)||coverageAt({...r.rules,events:r.events},row.t,r.pos,r.people)[j]?.length!==1))continue;
 if(r.rows[i-1]?.a.flat().includes(p.id)||r.rows[k].a.flat().includes(p.id)||r.rows[k].off?.[id]!=='Break')continue;
 let v=structuredClone(r);for(let z=i;z<k;z++){v.rows[z].a[j]=[id,p.id];delete v.rows[z].off[p.id];}v.rows[k].off[id]='OJT evaluation';
 if(valid(v)){r=v;count++;break;}
 }}
 r.ojt992={addedSessions:count,totalMinutes:r.rows.reduce((n,row)=>n+row.a.filter(Array.isArray).length*15,0),unserved:r.people.filter(p=>p.training.some(q=>allowed(p,q))&&!minutes(r,p.id)).map(p=>p.id)};return r;
}
const solveBefore992=solve;solve=function(d){let r=solveBefore992(d);if(r.error)return r;try{
  if(d.philosophy094==='coverage')return r;
  const enhanced=optimizeOJT992(r,d);
  return better094(rotationQuality995(d,enhanced),rotationQuality995(d,r))?enhanced:r;
}catch(e){r.ojt992={error:'OJT enhancement unavailable: '+e.message};return r}};

// Daily goals are soft objectives, stored by date and original employee ID.
function targetId993(p){return p.originalId||p.id.replace(/ \[shift \d+\]$/,'')}
function targetDate993(d){let n=new Date();return d.watchDate||`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`}
function targetMinutes993(d,p){let v=(d.dailyTargets993||[]).find(x=>x.date===targetDate993(d)&&x.id===targetId993(p))?.minutes;return Number.isFinite(v)&&v>=0&&v<=1440?v:180}
function scheduled993(r,p){let id=targetId993(p);return r.rows.reduce((n,row)=>n+row.a.filter(a=>Array.isArray(a)&&targetId993({id:a[1]})===id).length*15,0)}
function targetDeficit993(d,r,p){return Math.max(0,targetMinutes993(d,p)-scheduled993(r,p))}
function trainingTargets993(d,r){let seen=new Set(),sessions=sessionCounts995(r);return r.people.filter(p=>p.training?.length&&r.rows.some(row=>row.t>=mins(p.start)&&row.t<mins(p.end))&&!seen.has(targetId993(p))&&seen.add(targetId993(p))).map(p=>{let id=targetId993(p),target=targetMinutes993(d,p),scheduled=scheduled993(r,p),instructors={};for(let row of r.rows)for(let a of row.a)if(Array.isArray(a)&&targetId993({id:a[1]})===id){let k=targetId993({id:a[0]});instructors[k]=(instructors[k]||0)+15}return {id,target,scheduled,sessions:sessions.get(id)||0,shortfall:Math.max(0,target-scheduled),continuity:scheduled?Math.max(...Object.values(instructors))/scheduled:null}})}
const solveBefore993=solve;solve=function(d){let r=solveBefore993(d);if(!r.error){r.dailyTargets993=trainingTargets993(d,r);r.targetDate993=targetDate993(d)}return r};

// 0.9.9.4: reserve profile-selected OJT pairs and rematch the entire session.
function reserveOJT994(input,d,budget=4500){
 if(input.error||input.rules.trainingWork996==='end')return input;
 let r=structuredClone(input),deadline=Date.now()+budget,added=0,attempts=0;
 const valid=v=>validate941(v)[0].startsWith('No violations');
 const allowed=(p,q)=>d.autoOJT!==false||(d.priorities||[]).some(x=>x.trainee===targetId993(p)&&x.position===q);
 const free=(p,row)=>row.t>=mins(p.start)+pre991(r.rules,p)&&row.t+15<=mins(p.end)-postBuffer(r.rules,p)&&!eventAt(r,p.id,row.t)&&(!row.off?.[p.id]||row.off[p.id]==='Break');
 const pairs=[];for(let p of r.people)for(let q of p.training||[])if(allowed(p,q)&&r.pos.includes(q))for(let a of r.people)if(a.id!==p.id&&canInstruct996(r.rules,a,q))pairs.push({p,a,j:r.pos.indexOf(q),q});
 for(let pass=0;pass<3&&Date.now()<deadline;pass++){
 let changed=false; pairs.sort((x,y)=>targetDeficit993(d,r,y.p)-targetDeficit993(d,r,x.p));
 for(let i=0;i<r.rows.length-4&&Date.now()<deadline;i++)for(let {p,a,j,q} of pairs){if(Date.now()>=deadline)break;
 for(let len of [4,6,5]){let k=i+len;if(k>=r.rows.length)continue;let rows=r.rows.slice(i,k),ids=[a.id,p.id];
 if(rows.some(row=>!free(p,row)||!free(a,row)||coverageAt({...r.rules,events:r.events},row.t,r.pos,r.people)[j]?.length!==1||row.a.some(g=>Array.isArray(g)&&g.some(id=>ids.includes(id)))||Array.isArray(row.a[j])))continue;
 if(r.rows[k].a.flat().includes(a.id)||r.rows[k].off?.[a.id]!=='Break')continue;
 let v=structuredClone(r),ok=true;
 for(let z=i;z<k&&ok;z++){let row=v.rows[z],old=r.rows[z],req=coverageAt({...r.rules,events:r.events},row.t,r.pos,r.people),used=new Set(ids);row.a[j]=ids.slice();
 // Preserve unaffected assignments; displaced slots get a qualified replacement.
 let holes=[];for(let h=0;h<row.a.length;h++){if(h===j)continue;let g=old.a[h];if(g==='—')continue;if((Array.isArray(g)?g:[g]).some(id=>used.has(id))){if(Array.isArray(g)){ok=false;break}holes.push(h)}else for(let id of (Array.isArray(g)?g:[g]))used.add(id)}
 if(!ok)break;
 for(let h of holes){let choices=r.people.filter(b=>!used.has(b.id)&&free(b,old)&&req[h]?.every(q=>b.quals.includes(q)));let prev=v.rows[z-1]?.a[h];choices.sort((b,c)=>(c.id===prev)-(b.id===prev));let b=choices[0];if(!b){ok=false;break}row.a[h]=b.id;used.add(b.id)}
 if(!ok)break;for(let b of r.people){if(used.has(b.id))delete row.off[b.id];else if(old.a.flat().includes(b.id))row.off[b.id]='Break'}
 }
 if(!ok)continue;v.rows[k].off[a.id]='OJT evaluation';attempts++;if(valid(v)){r=v;added++;changed=true;break}
 }
 }if(!changed)break;
 }
 r.ojt992={addedSessions:(input.ojt992?.addedSessions||0)+added,totalMinutes:r.rows.reduce((n,row)=>n+row.a.filter(Array.isArray).length*15,0),unserved:r.people.filter(p=>p.training?.length&&!scheduled993(r,p)).map(p=>p.id)};
 r.ojt994={attempts,added,eligiblePairs:pairs.length,diagnostics:r.people.filter(p=>p.training?.length).map(p=>({id:p.id,positions:p.training,eligible:pairs.filter(x=>x.p.id===p.id).map(x=>x.a.id+' / '+x.q),scheduled:scheduled993(r,p)}))};return r;
}
const solveBefore994=solve;solve=function(d){let r=solveBefore994(d);if(r.error)return r;if(d.philosophy094!=='coverage'&&d.trainingWork996!=='end'){
  const enhanced=reserveOJT994(r,d,1400);
  if(better094(rotationQuality995(d,enhanced),rotationQuality995(d,r)))r=enhanced;
  else if(enhanced.ojt994){
    r.ojt994={...enhanced.ojt994,added:0,diagnostics:enhanced.ojt994.diagnostics.map(p=>({
      ...p,scheduled:scheduled993(r,{id:p.id})
    }))};
  }
}r.dailyTargets993=trainingTargets993(d,r);
r.ojt992={
  ...r.ojt992,
  addedSessions:r.ojt992?.addedSessions||0,
  totalMinutes:r.dailyTargets993.reduce((sum,p)=>sum+p.scheduled,0),
  unserved:r.dailyTargets993.filter(p=>!p.scheduled).map(p=>p.id)
};
return r};

// Rank OJT starts by individual target progress and remaining eligible time.
function trainingScore995(d, people, state, group, position, time, mode) {
  if(d.philosophy094==='coverage')return -200;
  const [instructor,learner]=group;
  const person=people[learner], progress=state[learner];
  const remaining=mins(person.end)-postBuffer(d,person)-time;
  const target=Math.max(0,targetMinutes993(d,person)-progress.ojt);
  const repeat=Math.max(0,2-(progress.sessions||0));
  const continuity=progress.lastTrainer===instructor?110:progress.lastTrainer===null?0:-110;
  const preferred=(d.priorities||[]).some(p=>p.trainer===people[instructor].id&&p.trainee===person.id&&p.position===position);
  return 180+target+repeat*100+Math.max(0,300-remaining)*(d.trainingUrgency995??2)+continuity+Number(preferred)*40-mode*4;
}

function sessionCounts995(r){
  const sessions=new Map(), previous=[];
  for(const row of r.rows)row.a.forEach((entry,j)=>{
    const key=Array.isArray(entry)?JSON.stringify(entry):null;
    if(key&&key!==previous[j]){
      const id=targetId993({id:entry[1]});
      sessions.set(id,(sessions.get(id)||0)+1);
    }
    previous[j]=key;
  });
  return sessions;
}

function rotationQuality995(d,r){
  const targets=trainingTargets993(d,r), [minutes,meal,optional]=quality096(r);
  if(d.philosophy094==='coverage')return [optional,meal,minutes];
  const served=targets.filter(p=>p.scheduled>0).length;
  const repeated=targets.filter(p=>p.sessions>=2).length;
  const targetMinutes=targets.reduce((sum,p)=>sum+Math.min(p.scheduled,p.target),0);
  const consistentMinutes=targets.reduce((sum,p)=>sum+p.scheduled*(p.continuity||0),0);
  const consistent=targets.filter(p=>p.scheduled>0&&p.continuity>=0.9).length;
  if(d.philosophy094==='balanced')return [served,repeated,consistent,targetMinutes,minutes+optional,consistentMinutes,meal,optional];
  return [minutes,served,repeated,consistent,targetMinutes,consistentMinutes,meal,optional];
}

// Check OJT block length separately from the solo position blocks in the audit.
function needsContinuation101(state){
  if(state.last===null)return false;
  const minimum=state.slideOJT?45:state.slid?30:60;
  return state.block<minimum;
}

function trainingOption101(rules,people,state,group,position,time,end){
  const [trainer,learner]=group;
  const a=state[trainer],b=state[learner];
  if(b.partner!==null){
    if(rules.draftTrainingCap106&&b.block>=rules.draftTrainingCap106)return false;
    return !b.slideOJT||(a.run+15<=90&&b.run+15<=90);
  }
  if(rules.disableSlides101)return a.last===null&&b.last===null;
  if(a.last!==null||b.last===position)return false;
  const slide=b.last!==null;
  if(slide&&(b.slid||b.block<30||b.run+45>90))return false;
  const duration=slide?45:60;
  const finish=time+duration;
  return finish<=end&&group.every(i=>{
    const p=people[i],duty=state[i].run+duration;
    if(finish>mins(p.end)-postBuffer(rules,p)||duty>limit(rules,p,finish-15,duty))return false;
    for(let t=time;t<finish;t+=15)if(eventAt(rules,p.id,t))return false;
    return true;
  });
}

function startsWithSlide101(rotation,index,column,learner){
  const current=rotation.rows[index],prior=rotation.rows[index-1];
  return Boolean(prior&&prior.t+15===current.t&&
    prior.a.some((value,j)=>j!==column&&!Array.isArray(value)&&value===learner));
}

function shortTrainerBlock101(rotation,person,block){
  if(block.end-block.start!==45)return false;
  const start=rotation.rows.findIndex(row=>row.t===block.start);
  const pair=rotation.rows[start]?.a[block.j];
  return Array.isArray(pair)&&pair[0]===person.id&&startsWithSlide101(rotation,start,block.j,pair[1])&&
    rotation.rows.slice(start,start+3).every(row=>JSON.stringify(row.a[block.j])===JSON.stringify(pair));
}

function completeTraining995(rotation){
  for(let j=0;j<rotation.pos.length;j++){
    for(let i=0;i<rotation.rows.length;){
      const pair=rotation.rows[i].a[j];
      if(!Array.isArray(pair)){i++;continue;}
      let end=i+1;
      while(end<rotation.rows.length&&JSON.stringify(rotation.rows[end].a[j])===JSON.stringify(pair))end++;
      const slide=startsWithSlide101(rotation,i,j,pair[1]);
      if((end-i)*15<(slide?45:60)&&!(rotation.rows[end]&&rotation.rows[end].t===rotation.rules.liveBoundary120&&interruptionAllowed120(rotation,...pair,rotation.rows[end].t)))return false;
      if(slide){
        for(const id of pair){
          let first=i,last=end;
          while(first>0&&rotation.rows[first-1].a.flat().includes(id))first--;
          while(last<rotation.rows.length&&rotation.rows[last].a.flat().includes(id))last++;
          if((last-first)*15>90)return false;
        }
      }
      i=end;
    }
  }
  return true;
}

function canInstruct996(rules,person,position){
  return Boolean(person?.trainer&&!person.os&&person.quals.includes(position)&&person.ojt?.includes(position)
    &&(rules.profile!=='HOU'||position!=='CIC'));
}

function endWork996(rules,person,time){
  const end=mins(person.end);
  return rules.trainingWork996==='end'&&time>=end-45&&time<end;
}

function instructorTime996(rules,person,time,rotationEnd){
  if(rules.trainingWork996!=='end')return time+15<rotationEnd&&time+30<=mins(person.end);
  const end=mins(person.end);
  return time+15<=end-45&&![end-45,end-30,end-15].some(t=>eventAt(rules,person.id,t));
}

function trainingWorkBlocks996(rotation){
  if(rotation.rules.trainingWork996!=='end')return [];
  const instructors=new Set(rotation.rows.flatMap(row=>row.a.filter(Array.isArray).map(pair=>pair[0])));
  return rotation.people.filter(p=>instructors.has(p.id)).map(p=>({
    id:p.id,start:mins(p.end)-45,end:mins(p.end)
  }));
}

function trainingWorkErrors996(rotation){
  const errors=[];
  for(const {id,start,end} of trainingWorkBlocks996(rotation)){
    for(let t=start;t<end;t+=15){
      if(eventAt(rotation,id,t))errors.push('Shift-end OJT work conflicts with event: '+id+' '+clock(t));
    }
    for(const row of rotation.rows){
      if(row.t>=start&&row.t<end&&(row.a.flat().includes(id)||row.off?.[id]!=='OJT debrief & forms')){
        errors.push('Missing protected OJT work: '+id+' '+clock(row.t));
      }
    }
  }
  return errors;
}

function powerDown997(rules,people){
  return people.flatMap(p=>{
    const end=mins(p.end),duration=postBuffer(rules,p);
    return duration>0?[{id:p.id,start:end-duration,end}]:[];
  }).sort((a,b)=>a.start-b.start||a.id.localeCompare(b.id));
}

function staffingGaps997(d,expanded=false){
  const x=expanded?d:expand950(d);
  const positions=x.positions.split(',').map(v=>v.trim()).filter(Boolean);
  const start=Math.min(...x.people.map(p=>mins(p.start)+pre991(x,p)));
  const end=planningEnd0984(x,x.people);
  const buffers=powerDown997(x,x.people);
  const gaps=[];
  for(let t=start;t<end;t+=15){
    const required=coverageAt(x,t,positions).filter((q,j)=>q&&!optionalAt(x,positions[j],t));
    const available=x.people.filter(p=>t>=mins(p.start)+pre991(x,p)&&t+15<=mins(p.end)-postBuffer(x,p)&&!eventAt(x,p.id,t));
    const matched=coverageMatching997(required,available);
    if(matched.size===required.length)continue;
    const covered=new Set(matched.values());
    const unfilled=required.filter(q=>!covered.has(q)).map(q=>q.join('/'));
    const poweringDown=buffers.filter(b=>t>=b.start&&t<b.end&&
      required.some(q=>q.every(k=>x.people.find(p=>p.id===b.id).quals.includes(k)))).map(b=>b.id);
    const key=JSON.stringify([required,unfilled,poweringDown]);
    const previous=gaps.at(-1);
    if(previous?.end===t&&previous.key===key)previous.end=t+15;
    else gaps.push({start:t,end:t+15,unfilled,poweringDown,key});
  }
  return gaps.map(({key,...gap})=>gap);
}

const solveBefore997=solve;
solve=function(d){
  const result=solveBefore997(d);
  if(result.error&&result.forecast096)result.staffingGaps997=staffingGaps997(d);
  return result;
};

function coverageRotation998(d,budget){
  const candidate=solve950base({...d,baseline991:true,adaptive094:false,searchBudget995:budget});
  return candidate096(d,candidate);
}

function partialRotation998(d,failure){
  const start=Math.min(...d.people.map(p=>mins(p.start)+pre991(d,p)));
  const end=planningEnd0984(d,d.people);
  const forced=failure.error.match(/Proven duty\/relief conflict (\d+:\d+)/);
  const boundary=failure.staffingGaps997?.[0]?.start??(forced?mins(forced[1]):end);
  const cutoffs=[boundary,boundary-15,boundary-30,boundary-60,boundary-90];
  for(const cutoff of cutoffs){
    if(cutoff>=end||cutoff-start<60)continue;
    const trial={...d,planningEnd0984:clock(cutoff),
      people:d.people.map(p=>({...p,planEnd0984:cutoff}))};
    const candidate=coverageRotation998(trial,1100);
    if(candidate)return {...candidate,
      partial998:{end,reason:failure.error,gaps:failure.staffingGaps997||[]}};
  }
  return null;
}

function holdover998(d,gap){
  const end=planningEnd0984(d,d.people);
  const positions=d.positions.split(',').map(q=>q.trim());
  const required=coverageAt(d,gap.start,positions).filter((q,j)=>q&&!optionalAt(d,positions[j],gap.start));
  const options=[];
  for(const person of d.people){
    const release=mins(person.end),start=mins(person.start);
    if(release>end||release<gap.start-120||
       !required.some(q=>q.every(k=>person.quals.includes(k))))continue;
    for(let added=60;release+added-start<=600;added+=60){
      const nextEnd=release+added;
      const nextShift=d.people.find(p=>p.id!==person.id&&targetId993(p)===targetId993(person)&&mins(p.start)>=release);
      if(nextShift&&mins(nextShift.start)-nextEnd<600)break;
      const extended={...person,end:clock(nextEnd)};
      if(gap.start+15>nextEnd-postBuffer(d,extended))continue;
      options.push({id:person.id,previousEnd:release,end:nextEnd,added,extended});
    }
  }
  options.sort((a,b)=>a.added-b.added||a.id.localeCompare(b.id));
  const shortlist=options.slice(0,12);
  const scenarios=shortlist.map(option=>[option]);
  for(const [i,a] of shortlist.entries()){
    for(const b of shortlist.slice(i+1)){
      if(targetId993(a.extended)!==targetId993(b.extended))scenarios.push([a,b]);
    }
  }
  const total=scenario=>scenario.reduce((sum,p)=>sum+p.added,0);
  scenarios.sort((a,b)=>total(a)-total(b)||a.length-b.length);
  let searched=0;
  for(const scenario of scenarios){
    const ends=new Map(scenario.map(o=>[o.id,o.extended]));
    const trial={...d,planningEnd0984:clock(end),
      people:d.people.map(p=>ends.get(p.id)||p)};
    const filled=coverageAt(trial,gap.start,positions).filter((q,j)=>q&&!optionalAt(trial,positions[j],gap.start));
    const available=trial.people.filter(p=>gap.start>=mins(p.start)+pre991(trial,p)&&
      gap.start+15<=mins(p.end)-postBuffer(trial,p)&&!eventAt(trial,p.id,gap.start));
    if(matching096(filled,available)<filled.length)continue;
    if(searched++>=8)break;
    const candidate=coverageRotation998(trial,700);
    if(candidate){
      const people=scenario.map(({id,previousEnd,end,added})=>({id,previousEnd,end,added}));
      return people.length===1?people[0]:{people,added:total(scenario)};
    }
  }
  return null;
}

const solveBefore998=solve;
solve=function(d){
  if(d.people?.length===0||Array.isArray(d.people)&&d.people.every(p=>!p.active)){
    const empty=emptyRosterDraft100(d);
    if(empty)return empty;
  }
  const result=solveBefore998({...d,allowVacancies100:false});
  if(!result.error||!result.forecast096)return result;
  const expanded=expand950(d);
  let partial=allDayDraft100(expanded,result)||partialRotation998(expanded,result);
  if(partial&&d.philosophy094!=='coverage'&&expanded.people.some(p=>p.training.length)){
    partial=recoverDraftOjt106(partial,expanded);
  }
  if(partial&&!partial.partial998){
    partial.dailyTargets993=trainingTargets993(d,partial);
    return partial;
  }
  const firstGap=result.staffingGaps997?.[0];
  const forcedClock=result.error.match(/Proven duty\/relief conflict (\d+:\d+)/)?.[1];
  const holdoverAt=firstGap||(forcedClock?{start:mins(forcedClock)}:partial?.partial998.vacancies?.[0]);
  const holdover=holdoverAt?holdover998(expanded,holdoverAt):null;
  const reviewGap=firstGap||partial?.partial998?.vacancies?.[0];
  const relief=reviewGap||holdover?{gap:reviewGap,holdover,
    callIn:!holdover&&reviewGap?callIn104(expanded,reviewGap):null}:null;
  if(partial){
    partial.staffingGaps997=result.staffingGaps997;
    partial.relief998=relief;
    partial.dailyTargets993=trainingTargets993(d,partial);
    return partial;
  }
  return {...result,relief998:relief};
};

function vacancyRows100(rotation){
  const gaps=[];
  const config={...rotation.rules,events:rotation.events};
  for(const row of rotation.rows){
    const required=coverageAt(config,row.t,rotation.pos,rotation.people);
    const missing=required.flatMap((q,j)=>q&&row.a[j]==='—'&&
      !optionalAt(config,rotation.pos[j],row.t)?[q.join('/')]:[]);
    if(!missing.length)continue;
    const previous=gaps.at(-1);
    if(previous?.end===row.t&&previous.unfilled.join(',')===missing.join(','))previous.end+=15;
    else gaps.push({start:row.t,end:row.t+15,unfilled:missing});
  }
  return gaps;
}

function allDayDraft100(d,failure){
  const candidate=coverageRotation998({...d,allowVacancies100:true,tasks:false},2100);
  if(!candidate)return null;
  const vacancies=vacancyRows100(candidate);
  if(!vacancies.length){
    delete candidate.partial998;
    candidate.rules.allowVacancies100=false;
    return validate941(candidate)[0].startsWith('No violations')?candidate:null;
  }
  candidate.partial998.reason=failure.error;
  candidate.partial998.vacancies=vacancies;
  return candidate;
}

function emptyRosterDraft100(d){
  const pos=d.positions?.split(',').map(q=>q.trim()).filter(Boolean);
  const end=d.planningEnd0984?mins(d.planningEnd0984):1440;
  if(!pos?.length||new Set(pos).size!==pos.length||end<15||end>1440||end%15)return null;
  const rules={
    ...Object.fromEntries(['profile','cover','dynamic','overrides','max','break','pre','post','osRules','mealRules'].map(k=>[k,structuredClone(d[k])])),
    planningEnd0984:clock(end),allowVacancies100:true
  };
  const candidate={pos,people:[],events:[],rules,version950:true,
    rows:Array.from({length:end/15},(_,i)=>({t:15*i,a:pos.map(()=> '—'),off:{}})),
    partial998:{end,reason:'No staff were selected. The board starts at 0000 because there is no posted shift.'}};
  candidate.partial998.vacancies=vacancyRows100(candidate);
  const gap=candidate.partial998.vacancies[0];
  if(gap)candidate.relief998={gap,holdover:null};
  return validate941(candidate)[0].startsWith('No violations')?candidate:null;
}

const solveBefore102=solve;
solve=function(d){
  if(supervisorLimit102(d.osRules)===120)return solveBefore102(d);
  const normal=solveBefore102({...d,osRules:{...d.osRules,extendedDuty:false}});
  if(!normal.error&&!normal.partial998)return normal;
  const extended=solveBefore102(d);
  if(extended.error||extended.partial998)return normal;
  return extended;
};

function supervisorExtensions102(rotation){
  const stretches=[];
  for(const person of rotation.people.filter(p=>p.os)){
    let run=null;
    for(const row of rotation.rows){
      if(row.a.flat().includes(person.id)){
        if(run)run.end=row.t+15;else run={id:person.id,start:row.t,end:row.t+15};
      }else if(run){
        if(run.end-run.start>120)stretches.push(run);
        run=null;
      }
    }
    if(run&&run.end-run.start>120)stretches.push(run);
  }
  return stretches;
}

function displayId103(id){return id.replace(/ \[shift \d+\]$/,'')}

function rotationColumns103(positions){
  const columns=positions.map((_,index)=>index);
  const helicopter=positions.indexOf('HC');
  columns.splice(helicopter<0?columns.length:helicopter+1,0,null);
  return columns;
}

function breakStaff103(row){
  return [...new Set(Object.entries(row.off||{}).filter(([id,activity])=>
    activity==='Break'&&!row.a.flat().includes(id)).map(([id])=>displayId103(id)))].sort((a,b)=>a.localeCompare(b));
}

function breakBadges103(ids){
  return ids.length?`<div class="break-bar103">${ids.map(id=>`<span>${esc(id)}</span>`).join('')}</div>`:
    '<span class="muted" aria-label="No scheduled breaks">—</span>';
}

function callIn104(config,gap){
  const end=planningEnd0984(config,config.people);
  const qualifications=[...new Set(gap.unfilled[0]?.split('/')||[])];
  if(!qualifications.length||gap.unfilled.length!==1)return null;
  const firstDuty=Math.min(...config.people.map(p=>mins(p.start)+pre991(config,p)));
  let id='Call-in candidate';
  while(config.people.some(p=>p.id===id))id+='*';
  const options=[];
  for(const lead of [0,15,30,45,60]){
    const start=gap.start-config.pre-lead;
    if(start<0||start+config.pre<firstDuty)continue;
    for(let duration=60;duration<=600;duration+=60){
      const release=start+duration;
      const dispatch={id,start:clock(start),end:clock(release),active:true,
        quals:qualifications,training:[],ojt:[],planEnd0984:end};
      if(release-postBuffer(config,dispatch)<gap.end)continue;
      options.push({start,end:release,duration,qualifications,dispatch});
      if(release>=end+config.post)break;
    }
  }
  options.sort((a,b)=>a.duration-b.duration||b.start-a.start);
  for(const option of options.slice(0,8)){
    const trial={...config,planningEnd0984:clock(end),people:[...config.people,option.dispatch]};
    if(coverageRotation998(trial,650)){
      const {start,end,duration,qualifications}=option;
      return {start,end,duration,qualifications};
    }
  }
  return null;
}

function assistantProposal105(workspace,input){
  const next=structuredClone(workspace);
  const lines=input.trim().split(/[;\n]+/).map(line=>line.trim()).filter(Boolean);
  const notes=[],changed=new Set();
  if(!lines.length)throw Error('Enter a staffing instruction.');
  for(const line of lines){
    const preferred=line.match(/^(\d+) minutes on$/i);
    if(preferred){
      const minutes=Number(preferred[1]);
      if(minutes<15||minutes%15||minutes>Math.min(next.max,90))throw Error('Choose a valid preferred assignment duration.');
      next.preferred=minutes;
      notes.push('Prefer '+minutes+' minutes on position.');
      continue;
    }
    if(/^\d+ minutes off$/i.test(line))throw Error('Change minimum recovery in Setup → Facility rules.');
    if(/^assign excess staff elms$/i.test(line)){
      next.tasks=true;
      notes.push('Consider eLMS after required recovery.');
      continue;
    }
    const handoff=line.match(/^handoff at (22:?30|22:?45)$/i);
    if(handoff){
      if(changed.has('handoff'))throw Error('Enter one handoff time.');
      changed.add('handoff');
      next.planningEnd0984=handoff[1].replace(':','').replace(/^(..)(..)$/,'$1:$2');
      notes.push('End the position rotation at '+next.planningEnd0984+'.');
      continue;
    }
    const absence=line.match(/^(\S+) called out$/i);
    const holdover=line.match(/^(\S+) stays until ((?:[01]\d|2[0-3]):?[0-5]\d)$/i);
    const id=(absence||holdover)?.[1];
    if(!id)throw Error('Unsupported instruction: '+line);
    const matches=next.people.filter(p=>p.active&&p.id.toLowerCase()===id.toLowerCase());
    if(matches.length!==1)throw Error('Select one active employee matching '+id+'.');
    const [person]=matches;
    if(changed.has(person))throw Error('Enter one staffing change per employee.');
    changed.add(person);
    if(person.extra950?.length)throw Error('Use the shift editor when an employee has multiple shifts.');
    if(absence){
      person.active=false;
      next.events=(next.events||[]).filter(event=>event.id!==person.id);
      notes.push(person.id+' · mark absent for the current roster and remove their daily events.');
      continue;
    }
    const time=holdover[2].replace(':','').replace(/^(..)(..)$/,'$1:$2');
    const start=mins(person.start),prior=mins(person.end),requested=mins(time);
    if(prior<=start||requested<=prior)throw Error('Use the shift editor for overnight changes or earlier releases.');
    if((requested-prior)%60||requested-start>600)throw Error('A holdover must add whole hours and stay within 10 scheduled hours.');
    notes.push(person.id+' · '+person.end+' → '+time+' · '+(requested-prior)/60+'h holdover. Confirm rest and overtime eligibility.');
    person.end=time;
    person.shift=null;
  }
  return {next,notes};
}

function assistantReport105(rotation){
  if(!rotation)return ['Generate a rotation to review its coverage and relief options.'];
  const notes=[];
  if(rotation.error)notes.push(rotation.error);
  else if(rotation.partial998)notes.push('Partial rotation. Review the uncovered periods before using this draft.');
  else notes.push('Complete rotation. The generated assignments passed the configured checks.');
  const {gap,holdover,callIn}=rotation.relief998||{};
  if(holdover)for(const p of holdover.people||[holdover]){
    notes.push('Checked holdover: '+p.id+' until '+clock(p.end)+' (+'+p.added/60+'h). Confirm eligibility and rest.');
  }
  if(callIn)notes.push('Checked call-in profile: '+callIn.qualifications.join(' + ')+' from '+clock(callIn.start)+' to '+clock(callIn.end)+'. Select an eligible employee.');
  if(gap)notes.push('First reported gap: '+clock(gap.start)+'–'+clock(gap.end)+' · '+gap.unfilled.join(', ')+'.');
  if(rotation.partial998&&!gap&&!holdover)notes.push('No relief option was verified. Search limits can leave coverage unresolved.');
  return notes;
}

const solveBefore106=solve;
solve=function(d){
  const input=d.trainingPaused107?{...d,autoOJT:false,priorities:[]}:d;
  const result=solveBefore106(input);
  if(result.rows&&!result.error&&!result.rows.some(row=>row.a.some(Array.isArray))){
    result.ojtStatus106=explainNoOjt106(d,result);
  }
  return result;
};

function explainNoOjt106(config,rotation){
  if(config.trainingPaused107)return 'OJT is paused. Resume it in Today or People → Training.';
  if(config.philosophy094==='coverage')return 'Coverage-first was selected.';
  const trainees=rotation.people.filter(p=>p.training?.length);
  if(!trainees.length)return 'No active employee has a training position selected. Check People → Directory.';
  const priority=(p,q)=>(config.priorities||[]).some(o=>o.trainee===targetId993(p)&&o.position===q);
  const selected=trainees.flatMap(p=>p.training.filter(q=>config.autoOJT!==false||priority(p,q)).map(q=>({p,q})));
  if(!selected.length)return 'Automatic OJT is off and no training priority matches this roster. Check People → Training.';
  const pairs=selected.flatMap(({p,q})=>rotation.people
    .filter(a=>a.id!==p.id&&canInstruct996(rotation.rules,a,q))
    .map(a=>({p,a,q})));
  if(!pairs.length)return 'No active authorized instructor matches the selected training positions. Check instructor authorizations and the active roster.';
  const rules={...rotation.rules,events:rotation.events};
  const available=(p,t)=>t>=mins(p.start)+pre991(rules,p)&&t+15<=mins(p.end)-postBuffer(rules,p)&&!eventAt(rules,p.id,t);
  const hasWindow=pairs.some(({p,a,q})=>{
    const j=rotation.pos.indexOf(q);
    let duration=0;
    for(const row of rotation.rows){
      const req=coverageAt(rules,row.t,rotation.pos,rotation.people)[j];
      duration=req?.length===1&&available(p,row.t)&&available(a,row.t)?duration+15:0;
      if(duration>=45)return true;
    }
    return false;
  });
  if(!hasWindow)return 'No instructor and trainee pair had 45 overlapping minutes on an open, unconsolidated training position.';
  return 'The search found instructor and trainee overlap, but did not verify an OJT session with the configured coverage, duty, recovery and paperwork rules.';
}

function recoverDraftOjt106(draft,expanded){
  const trial={...expanded,people:draft.people,planningEnd0984:draft.rules.planningEnd0984,
    allowVacancies100:draft.rules.allowVacancies100===true,tasks:false,draftTrainingCap106:60,searchBudget995:1200};
  const revised=candidate096(trial,solve950base(trial));
  const safe=candidate=>candidate&&candidate.rows.length===draft.rows.length&&
    draft.rows.every((row,i)=>row.a.every((a,j)=>a==='—'||candidate.rows[i].a[j]!=='—'));
  let best=draft;
  for(const candidate of [revised,reserveOJT994(draft,expanded,800)]){
    if(safe(candidate)&&better094(rotationQuality995(expanded,candidate),rotationQuality995(expanded,best)))best=candidate;
  }
  if(best===draft)return draft;
  if(draft.partial998){
    best.partial998={...draft.partial998};
    if(draft.partial998.vacancies)best.partial998.vacancies=vacancyRows100(best);
  }
  return best;
}

const betaTemplates108={
  restaurant:{name:'Restaurant',description:'Lunch service across three stations',positions:['Grill','Register','Expo'],start:660},
  retail:{name:'Retail',description:'Opening coverage and the next staffing wave',positions:['Checkout','Sales Floor','Pickup'],start:540},
  warehouse:{name:'Warehouse',description:'Receiving, picking and packing coverage',positions:['Receiving','Picking','Packing'],start:420},
  manufacturing:{name:'Manufacturing',description:'Line, inspection and materials coverage',positions:['Assembly','Quality','Materials'],start:480},
  custom:{name:'Custom',description:'A blank roster and editable workstations',positions:['Station A','Station B'],start:480}
};

function betaWorkspace108(key){
  if(!Object.hasOwn(betaTemplates108,key))throw Error('Unknown workplace template.');
  const template=betaTemplates108[key];
  const people=key==='custom'?[]:[0,1].flatMap(wave=>template.positions.map((position,index)=>({
    id:(wave===0?'A':'B')+(index+1),
    start:clock(template.start+wave*60),end:clock(template.start+(wave+1)*60),
    active:true,quals:[position],trainer:false,os:false,training:[],ojt:[]
  })));
  return {industry108:key,profile:'Generic',people,positions:template.positions.join(','),
    max:90,break:30,pre:0,post:0,preferred:60,philosophy094:'coverage',
    autoOJT:false,trainingPaused107:true,mealRules:{min:30,preferred:60},
    events:[],priorities:[],shifts:[],watch:{},dynamic:{},overrides:{},version091:true};
}

// A schedule interruption is an observed departure, rather than a planned short block.
function liveSick120(events, first, second, time){
  return (events||[]).some(e=>e.type==='Sick leave'&&mins(e.start)===time&&[first,second].includes(e.id));
}
function interruptionAllowed120(rotation,first,second,time){
  return time===rotation.rules.liveBoundary120&&(
    liveSick120(rotation.events,first,second,time)||
    rotation.rules.allowInterrupt120===true&&rotation.events.some(e=>e.type==='Sick leave'&&mins(e.start)===time)
  );
}
function rowInterrupts120(rotation,person,block){
  if(block.end!==rotation.rules.liveBoundary120)return false;
  const row=rotation.rows.find(r=>r.t===block.end-15);
  const assignment=row?.a[block.j];
  return Array.isArray(assignment)?interruptionAllowed120(rotation,...assignment,block.end):liveSick120(rotation.events,person.id,person.id,block.end);
}

function checkedDeep120(config,budget){
  const result=solveDeep096({...config,fast120:true},budget);
  if(!result.rows)return null;
  if(result.partial998){
    const vacancies=vacancyRows100(result);
    if(vacancies.length)result.partial998.vacancies=vacancies;
    else{
      delete result.partial998;
      result.rules.allowVacancies100=false;
    }
  }
  return candidate096(config,result);
}

function describeGaps120(config,result,from){
  if(!result.rows)return staffingGaps997(config,true).map(g=>({...g,cause:'qualification or simultaneous availability conflict'}));
  const {rows,pos,people,events,rules}=result;
  const coverage={...rules,events};
  const lines=[];
  for(const row of rows){
    if(row.t<from)continue;
    const required=coverageAt(coverage,row.t,pos,people);
    const needs=required.filter((q,j)=>q&&!optionalAt(rules,pos[j],row.t));
    const available=people.filter(p=>row.t>=mins(p.start)+pre991(rules,p)&&row.t+15<=mins(p.end)-postBuffer(rules,p)&&!eventAt(coverage,p.id,row.t));
    const cause=matching096(needs,available)<needs.length?
      'Insufficient simultaneously available qualified staff':
      'Available qualifications match, but this rotation did not verify relief within duty and break rules';
    const unfilled=required.flatMap((q,j)=>q&&row.a[j]==='—'&&!optionalAt(rules,pos[j],row.t)?[q.join('/')]:[]);
    if(!unfilled.length)continue;
    const previous=lines.at(-1);
    if(previous?.end===row.t&&previous.cause===cause&&previous.unfilled.join(',')===unfilled.join(','))previous.end+=15;
    else lines.push({start:row.t,end:row.t+15,unfilled,cause});
  }
  const reviewedEnd=rows.at(-1).t+15;
  const end=planningEnd0984(config,config.people);
  if(reviewedEnd<end)lines.push({start:reviewedEnd,end,unfilled:[],cause:'No checked assignments for this interval'});
  return lines;
}

// Generate small bundles for the identified shortage windows, then check the entire window.
function repairBundle120(config,gaps){
  const shortages=gaps.filter(g=>g.unfilled.length);
  if(!shortages.length)return null;
  const planningEnd=planningEnd0984(config,config.people);
  const positions=config.positions.split(',').map(q=>q.trim());
  const optionSets=[];
  for(const gap of shortages.slice(0,4)){
    const options=[];
    for(const p of config.people){
      if((config.events||[]).some(e=>e.id===p.id&&e.type==='Sick leave'))continue;
      const release=mins(p.end);
      if(release>gap.end||!gap.unfilled.some(q=>q.split('/').every(k=>p.quals.includes(k))))continue;
      for(const added of [60,120,180]){
        const end=release+added;
        const nextShift=config.people.find(other=>other.id!==p.id&&targetId993(other)===targetId993(p)&&mins(other.start)>=release);
        if(end-mins(p.start)>600||(nextShift&&mins(nextShift.start)-end<600))break;
        if(gap.end<=end-postBuffer(config,{...p,end:clock(end)})){
          options.push({id:p.id,previousEnd:release,end,added});
          break;
        }
      }
    }
    const start=Math.max(config.live098?.from??0,gap.start-config.pre);
    const duration=Math.max(60,Math.ceil((gap.end+config.post-start)/60)*60);
    const slots=gap.unfilled.map(q=>({start,end:start+duration,duration,qualifications:q.split('/')}));
    const extra=config.people.filter(p=>gap.start>=mins(p.start)+pre991(config,p)&&gap.start+15<=mins(p.end)-postBuffer(config,p)&&!eventAt(config,p.id,gap.start)).length;
    const variants=slots.length===1&&extra>0?[slots,[{...slots[0],qualifications:[...new Set(coverageAt(config,gap.start,positions).filter(Boolean).flat())]}]]:[slots];
    for(const callIns of variants)if(duration<=600)optionSets.push({holdovers:[],callIns});
    for(const a of options){
      optionSets.push({holdovers:[a],callIns:[]});
      if(slots.length>1){
        const employee=config.people.find(p=>p.id===a.id);
        const covered=slots.findIndex(slot=>slot.qualifications.every(q=>employee.quals.includes(q)));
        if(covered>=0)optionSets.push({holdovers:[a],callIns:slots.filter((_,i)=>i!==covered).map(slot=>({...slot}))});
      }
    }
    for(let i=0;i<options.length&&i<4;i++)for(const b of options.slice(i+1,i+4))optionSets.push({holdovers:[options[i],b],callIns:[]});
    // Include a combined shift covering multiple reported windows.
    const last=shortages.at(-1);
    const span=Math.ceil((last.end+config.post-start)/60)*60;
    if(span>duration&&span<=600){
      const quals=[...new Set(shortages.flatMap(g=>g.unfilled.flatMap(q=>q.split('/'))))];
      optionSets.push({holdovers:[],callIns:[{start,end:start+span,duration:span,qualifications:quals}]});
    }
  }
  const cost=plan=>plan.holdovers.reduce((n,p)=>n+p.added,0)+plan.callIns.reduce((n,p)=>n+p.duration,0);
  const seen=new Set();
  for(const plan of optionSets.sort((a,b)=>cost(a)-cost(b))){
    const key=JSON.stringify(plan);
    if(seen.has(key))continue;
    if(seen.size>=7)break;
    seen.add(key);
    const callIns=plan.callIns.map(slot=>({...slot}));
    const people=config.people.map(p=>{
      const extension=plan.holdovers.find(o=>o.id===p.id);
      return extension?{...p,end:clock(extension.end)}:p;
    });
    const ids=new Set(people.map(p=>p.id));
    for(const [i,slot] of callIns.entries()){
      let id='Call-in '+(i+1);
      while(ids.has(id))id+='*';
      ids.add(id);
      people.push({id,active:true,start:clock(slot.start),end:clock(slot.end),quals:slot.qualifications,training:[],ojt:[],planEnd0984:planningEnd});
      slot.id=id;
    }
    const rotation=checkedDeep120({...config,people,planningEnd0984:clock(planningEnd),baseline991:true},375);
    if(rotation&&!rotation.partial998&&(!config.live098||config.live098.rows.filter(row=>row.t<config.live098.from)
      .every(row=>JSON.stringify(row)===JSON.stringify(rotation.rows.find(r=>r.t===row.t))))){
      return {...plan,callIns,totalMinutes:cost(plan),rotation};
    }
  }
  return null;
}

function attachOutcome120(config,result,from=-Infinity){
  if(!result.error&&!result.partial998)return result;
  const gaps=describeGaps120(config,result,from);
  result.outcome120={status:'unresolved',gaps};
  if(!result.relief998?.holdover&&!result.relief998?.callIn){
    const repair=repairBundle120(config,gaps);
    if(repair)result.outcome120={status:'verified-repair',gaps,repair};
  }
  return result;
}

const solveBefore120=solve;
solve=function(config){
  let expanded;
  try{expanded=expand950(config)}catch{return solveBefore120(config)}
  const coverage=checkedDeep120({...expanded,baseline991:true},700);
  const result=solveBefore120(config);
  if(!result.error&&!result.partial998)return result;
  if(coverage){
    const improved=config.trainingPaused107||config.philosophy094==='coverage'?coverage:
      optimizeOJT992(coverage,expanded);
    improved.dailyTargets993=trainingTargets993(config,improved);
    return improved;
  }
  const draft=result.rows?result:checkedDeep120({...expanded,allowVacancies100:true,baseline991:true},1100)||result;
  if(draft.partial998&&!draft.partial998.reason)draft.partial998.reason=result.error||'No complete candidate was verified.';
  if(draft.rows&&!draft.dailyTargets993)draft.dailyTargets993=trainingTargets993(config,draft);
  return attachOutcome120(expanded,draft);
};

liveSolve098=function(config,previous,from){
  try{
    if(!previous?.rows?.length||!Number.isFinite(from)||from%15||from<previous.rows[0].t||from>previous.rows.at(-1).t+15)throw Error('Choose a time in the rotation on a 15-minute boundary.');
    const expanded=expand950(config);
    if(JSON.stringify(previous.pos)!==JSON.stringify(expanded.positions.split(',').map(q=>q.trim())))throw Error('The position list changed.');
    const shifts=people=>JSON.stringify(people.map(p=>[p.id,p.start,p.end]));
    if(shifts(previous.people)!==shifts(expanded.people))throw Error('Use an event to replan an unchanged shift roster.');
    const input={...expanded,live098:{rows:previous.rows,from}};
    const agrees=result=>result&&previous.rows.filter(row=>row.t<from).every(row=>{
      const item=result.rows.find(r=>r.t===row.t);
      return item&&JSON.stringify(item.a)===JSON.stringify(row.a)&&JSON.stringify(item.off)===JSON.stringify(row.off);
    });
    const coverage=checkedDeep120({...input,baseline991:true},2200);
    const enhanced=config.trainingPaused107?null:checkedDeep120(input,2200);
    const needsEmergency=!coverage&&!enhanced&&expanded.events.some(e=>e.type==='Sick leave'&&mins(e.start)===from);
    const emergency=needsEmergency?checkedDeep120({...input,allowInterrupt120:true,baseline991:true},2000):null;
    const partial=coverage||enhanced||emergency?null:checkedDeep120({...input,allowInterrupt120:needsEmergency,allowVacancies100:true,baseline991:true},2800);
    const result=[coverage,enhanced,emergency,partial].filter(agrees).reduce((best,candidate)=>
      !best||better094(rotationQuality995(input,candidate),rotationQuality995(input,best))?candidate:best,null);
    if(!result)return {error:'No checked continuation was found. Feasibility is undetermined.'};
    if(result.partial998)result.partial998.reason='No complete continuation was verified.';
    result.dailyTargets993=trainingTargets993(config,result);
    const preceding=previous.rows.find(row=>row.t===from-15);
    const after=result.rows.find(row=>row.t===from);
    result.interruptedOjt120=preceding?.a.flatMap((pair,j)=>Array.isArray(pair)&&
      JSON.stringify(pair)!==JSON.stringify(after?.a[j])&&
      JSON.stringify(pair)===JSON.stringify(previous.rows.find(row=>row.t===from)?.a[j])?
      [{position:result.pos[j],trainer:pair[0],trainee:pair[1],time:from}]:[])||[];
    return attachOutcome120(input,result,from);
  }catch(error){return {error:error.message}}
};

// Exact bipartite matching certificate for each mandatory coverage interval.
// A deficit proves a whole-rotation impossibility under the posted configuration.
function coverageProof121(requirements,available){
  const matched=new Map();
  function augment(slot,seen){
    for(const p of available){
      if(seen.has(p.id)||!requirements[slot].quals.every(q=>p.quals.includes(q)))continue;
      seen.add(p.id);
      if(!matched.has(p.id)||augment(matched.get(p.id),seen)){
        matched.set(p.id,slot);
        return true;
      }
    }
    return false;
  }
  requirements.forEach((_,slot)=>augment(slot,new Set()));
  const filled=new Set(matched.values());
  const unmatched=requirements.filter((_,slot)=>!filled.has(slot));
  const constrained=new Set(requirements.flatMap((_,slot)=>filled.has(slot)?[]:[slot]));
  const eligible=new Set();
  for(const slot of constrained){
    for(const p of available){
      if(!requirements[slot].quals.every(q=>p.quals.includes(q)))continue;
      eligible.add(p.id);
      if(matched.has(p.id))constrained.add(matched.get(p.id));
    }
  }
  return {matched:matched.size,unmatched,constrained:[...constrained].map(slot=>requirements[slot]),
    eligible:[...eligible].sort(),minimumAdditional:requirements.length-matched.size};
}

function intervals121(config, start){
  const people=config.people;
  if(!people.length)return [];
  const pos=config.positions.split(',').map(q=>q.trim());
  const first=Math.max(start??0,Math.min(...people.map(p=>mins(p.start)+pre991(config,p))));
  const end=planningEnd0984(config,people);
  const rows=[];
  for(let time=first;time<end;time+=15){
    const requirements=coverageAt(config,time,pos,people).flatMap((q,j)=>
      q&&!optionalAt(config,pos[j],time)?[{position:pos[j],quals:q}]:[]);
    const available=[],blocked=[];
    for(const p of people){
      if(!requirements.some(slot=>slot.quals.every(q=>p.quals.includes(q))))continue;
      const event=eventAt(config,p.id,time);
      let reason=null;
      if(time<mins(p.start)||time+15>mins(p.end))reason='Outside shift';
      else if(time<mins(p.start)+pre991(config,p))reason='Pre-duty';
      else if(time+15>mins(p.end)-postBuffer(config,p))reason='Post-duty';
      else if(event)reason=event.type;
      if(reason)blocked.push({id:p.id,reason});
      else available.push(p);
    }
    rows.push({time,requirements,available,blocked,
      proof:coverageProof121(requirements,available)});
  }
  return rows;
}

function shortageWindows121(intervals){
  const windows=[];
  for(const row of intervals){
    const {minimumAdditional,constrained,eligible}=row.proof;
    if(!minimumAdditional)continue;
    const detail={minimumAdditional,positions:constrained.map(slot=>slot.position),
      qualifications:constrained.map(slot=>slot.quals),eligible,blocked:row.blocked};
    const key=JSON.stringify(detail);
    if(windows.at(-1)?.end===row.time&&windows.at(-1).key===key)windows.at(-1).end+=15;
    else windows.push({start:row.time,end:row.time+15,key,...detail});
  }
  return windows.map(({key,...window})=>window);
}

function validateIndependent121(rotation){
  const checks=validate941(rotation);
  if(!checks[0].startsWith('No violations'))return checks;
  const errors=[];
  const events={events:rotation.events};
  for(const row of rotation.rows){
    for(const [id,activity] of Object.entries(row.off||{})){
      if(activity==='Break'&&eventAt(events,id,row.t))errors.push('Event overlaps recorded recovery for '+id+' at '+clock(row.t));
    }
  }
  return errors;
}

function review121(config,result,from,started){
  const intervals=intervals121(config,from);
  const shortages=shortageWindows121(intervals);
  const rows=new Map((result.rows||[]).map(row=>[row.t,row]));
  const positions=config.positions.split(',').map(q=>q.trim());
  const mandatory=intervals.reduce((sum,row)=>sum+row.requirements.length*15,0);
  const covered=intervals.reduce((sum,row)=>sum+15*row.requirements.filter(slot=>{
    const value=rows.get(row.time)?.a[positions.indexOf(slot.position)];
    return value&&value!=='—';
  }).length,0);
  if(result.rows){
    const errors=validateIndependent121(result);
    if(errors.length)return {error:errors.join(' · '),
      review121:{status:'VALIDATION FAILED',durationMs:Date.now()-started}};
  }
  const status=result.rows?(result.partial998?'VALIDATED — PARTIAL COVERAGE':'VALIDATED — FEASIBLE'):
    shortages.length?'PROVEN INFEASIBLE':'SEARCH INCOMPLETE';
  // Report individual overlap as a necessary condition, not a schedulable-hours forecast.
  const targetData=result.rows?trainingTargets993(config,result):[];
  const training=targetData.map(target=>{
    const trainee=config.people.find(p=>p.id===target.id);
    if(!trainee)return target;
    const available=(p,t)=>t>=mins(p.start)+pre991(config,p)&&t+15<=mins(p.end)-postBuffer(config,p)&&!eventAt(config,p.id,t);
    let overlap=0;
    for(const row of intervals)if(available(trainee,row.time)&&row.requirements.some(slot=>
      slot.quals.length===1&&trainee.training.includes(slot.position)&&
      row.available.some(p=>p.id!==trainee.id&&canInstruct996(config,p,slot.position))))overlap+=15;
    const reason=target.shortfall===0?'Target achieved':
      config.trainingPaused107?'Training paused':
      config.philosophy094==='coverage'?'Coverage-first mode':
      !overlap?'No available authorized instructor overlaps an open training position':
      overlap<target.target?'Instructor and position overlap is below the target':
      'Additional OJT was not verified within coverage, duty, recovery and documentation constraints';
    return {...target,overlap,reason};
  });
  result.review121={status,shortages,postedInfeasible:shortages.length>0,mandatory,covered,
    training,durationMs:Date.now()-started,mode:config.mode121||'balanced'};
  return result;
}

// Try a coordinated roster repair across all proven shortages. Individual
// call-in profiles are hypothetical until the supervisor identifies eligible people.
function wholeDayRepair121(config,intervals){
  if(!intervals.some(row=>row.proof.minimumAdditional))return null;
  const increment=config.otRules121?.increment===30?30:60;
  const maximum=Math.min(600,config.otRules121?.maximumMinutes||600);
  const trials=[];
  const deep=config.mode121==='deep';
  for(const extension of (deep?[0,30,60,90,120]:[0,60,120])){
    const slots=[];
    let coveredUntil=-1;
    for(const row of intervals){
      const {minimumAdditional,constrained}=row.proof;
      if(!minimumAdditional||row.time<coveredUntil)continue;
      const skills=[...new Set(constrained.flatMap(x=>x.quals))];
      const start=Math.max(config.live098?.from??intervals[0].time-config.pre,row.time-config.pre);
      let last=row.time+15;
      for(const future of intervals){
        if(future.time<=row.time||future.time>last+extension)continue;
        if(future.proof.minimumAdditional<=minimumAdditional&&future.proof.minimumAdditional>0&&
          future.proof.constrained.every(slot=>slot.quals.every(q=>skills.includes(q))))last=future.time+15;
      }
      const duration=Math.max(increment,Math.ceil((last+config.post-start)/increment)*increment);
      if(duration>maximum)break;
      const end=start+duration;
      coveredUntil=end-config.post;
      for(let i=0;i<minimumAdditional;i++)slots.push({start,end,duration,qualifications:skills});
    }
    if(slots.length&&slots.length<=12)trials.push(slots);
  }
  const cost=slots=>slots.reduce((sum,slot)=>sum+slot.duration,0);
  const seen=new Set();
  for(const slots of trials.sort((a,b)=>cost(a)-cost(b))){
    const key=JSON.stringify(slots);
    if(seen.has(key))continue;
    seen.add(key);
    const ids=new Set(config.people.map(p=>p.id));
    const callIns=slots.map((slot,i)=>{
      let id='Proposed call-in '+(i+1);
      while(ids.has(id))id+='*';
      ids.add(id);
      return {...slot,id};
    });
    const people=config.people.concat(callIns.map(slot=>({id:slot.id,active:true,start:clock(slot.start),
      end:clock(slot.end),quals:slot.qualifications,training:[],ojt:[],planEnd0984:planningEnd0984(config,config.people)})));
    const candidate={...config,people,planningEnd0984:clock(planningEnd0984(config,config.people)),baseline991:true};
    if(intervals121(candidate,config.live098?.from).some(row=>row.proof.minimumAdditional))continue;
    const rotation=checkedDeep120(candidate,deep?1800:650);
    if(!rotation||rotation.partial998||validateIndependent121(rotation).length)continue;
    return {callIns,holdovers:[],rotation,totalMinutes:cost(slots)};
  }
  return null;
}

const solveBefore121=solve;
solve=function(config){
  const started=Date.now();
  let expanded;
  try{
    if(!config?.people?.some(p=>p.active))return solveBefore121(config);
    expanded=expand950(config);
  }catch(error){
    return {error:error.message,review121:{status:'INVALID INPUT OR CONFIGURATION',durationMs:Date.now()-started}};
  }
  try{
    const quick=config.mode121==='rapid'?checkedDeep120({...expanded,baseline991:true},900):null;
    let result=quick||solveBefore121(config);
    if(config.mode121==='deep'&&!result.error&&!result.partial998&&!config.trainingPaused107&&config.philosophy094!=='coverage'){
      const alternative=checkedDeep120(expanded,2800);
      if(alternative&&better094(rotationQuality995(expanded,alternative),rotationQuality995(expanded,result)))result=alternative;
    }
    if(result.rows&&!result.dailyTargets993)result.dailyTargets993=trainingTargets993(config,result);
    const unresolved=result.error||result.partial998;
    if(unresolved){
      const existingCost=Math.min(result.outcome120?.repair?.totalMinutes??Infinity,
        result.relief998?.holdover?.added??Infinity,result.relief998?.callIn?.duration??Infinity);
      if(existingCost>60){
        const repair=wholeDayRepair121(expanded,intervals121(expanded));
        if(repair&&repair.totalMinutes<existingCost){
          result.outcome120={status:'verified-repair',gaps:describeGaps120(expanded,result,-Infinity),repair};
          delete result.relief998;
        }
      }
    }
    return review121(expanded,result,undefined,started);
  }catch(error){
    return {error:error.message,review121:{status:'INTERNAL SOFTWARE ERROR',durationMs:Date.now()-started}};
  }
};

const liveBefore121=liveSolve098;
liveSolve098=function(config,previous,from){
  const started=Date.now();
  const result=liveBefore121(config,previous,from);
  try{return review121(expand950(config),result,undefined,started)}
  catch(error){return {...result,error:result.error||error.message,review121:{status:'INVALID INPUT OR CONFIGURATION',durationMs:Date.now()-started}}}
};
