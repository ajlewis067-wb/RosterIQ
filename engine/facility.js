'use strict';
// Area isolation with explicit time-specific ownership. No implicit cross-area transfers.
const {solve,validate}=require('./universal');
function scheduleFacility(f, options={}) {
 const ids=new Set(), areas=new Set(f.areas.map(a=>a.id));
 if(areas.size!==f.areas.length)throw Error('Duplicate area ID');
 for(const p of f.people){if(ids.has(p.id))throw Error('Duplicate employee ID');ids.add(p.id);if(!areas.has(p.homeArea))throw Error('Unknown home area');}
 const T=f.areas[0]?.slots.length||0;
 if(f.areas.some(a=>a.slots.length!==T))throw Error('Mismatched facility horizon');
 const owner=new Map(f.people.map(p=>[p.id,Array(T).fill(p.homeArea)]));
 const detailed=new Set();
 for(const d of f.details||[]){if(!owner.has(d.personId)||!areas.has(d.areaId)||!Number.isInteger(d.start)||!Number.isInteger(d.end)||d.start<0||d.end>T||d.start>=d.end)throw Error('Invalid detail');for(let t=d.start;t<d.end;t++){const k=JSON.stringify([d.personId,t]);if(detailed.has(k))throw Error('Overlapping details');detailed.add(k);owner.get(d.personId)[t]=d.areaId;}}
 const results=f.areas.map(a=>{const people=f.people.filter(p=>owner.get(p.id).includes(a.id)).map(p=>({...p,available:Array.from({length:T},(_,t)=>!!p.available[t]&&owner.get(p.id)[t]===a.id)}));const model={people,slots:a.slots};const result=solve(model,options);return {areaId:a.id,...result,employeeIds:people.map(p=>p.id),rows:result.rows?.map(row=>row.map(i=>people[i].id))};});
 // Independently audit cumulative duty across area boundaries, including recovery.
 const errors=[];if(results.every(r=>r.status==='feasible')){const slots=Array.from({length:T},(_,t)=>f.areas.flatMap(a=>a.slots[t]));const rows=Array.from({length:T},(_,t)=>results.flatMap(r=>r.rows[t].map(id=>f.people.findIndex(p=>p.id===id))));errors.push(...validate({people:f.people,slots},rows));}
 return {status:errors.length?'unknown':results.every(r=>r.status==='feasible')?'feasible':'partial',areas:results,errors};
}
module.exports={scheduleFacility};
