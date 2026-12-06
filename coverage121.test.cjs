const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({structuredClone,localStorage:{getItem:()=>null,setItem(){}}});
vm.runInContext(fs.readFileSync('app.js','utf8'),context);
const {solve,expand950,intervals121,wholeDayRepair121,validateIndependent121}=vm.runInContext('({solve,expand950,intervals121,wholeDayRepair121,validateIndependent121})',context);
const person=(id,start,end)=>({id,active:true,quals:['LC'],training:[],ojt:[],start,end});
const fixture=(people,end)=>({profile:'Generic',positions:'LC',people,events:[],priorities:[],
  pre:0,post:0,max:90,break:30,preferred:60,mealRules:{min:30,preferred:60},planningEnd0984:end});
test('proves the posted coverage shortage and checks separate call-ins as a whole-day repair',()=>{
  const d=fixture([person('Fictional A','07:00','08:00'),person('Fictional B','09:00','10:00'),
    person('Fictional C','11:00','12:00')],'12:00');
  const result=solve(d);
  assert.equal(result.review121.status,'VALIDATED — PARTIAL COVERAGE');
  assert.equal(result.review121.postedInfeasible,true);
  assert.equal(result.review121.covered,180);
  assert.equal(result.review121.mandatory,300);
  assert.equal(result.review121.shortages.length,2);
  assert.ok(result.review121.shortages.every(g=>g.minimumAdditional===1));
  const repair=result.outcome120?.repair;
  assert.equal(repair?.totalMinutes,120);
  assert.equal(repair.callIns.length,2);
  assert.equal(repair.rotation.partial998,undefined);
  assert.deepEqual(Array.from(validateIndependent121(repair.rotation)),[]);
});
test('a complete rotation reports validated feasibility and its covered minutes',()=>{
  const result=solve(fixture([person('Fictional A','07:00','08:00')],'08:00'));
  assert.equal(result.review121.status,'VALIDATED — FEASIBLE');
  assert.equal(result.review121.covered,60);
  assert.equal(result.review121.postedInfeasible,false);
});
test('independent check rejects a blocked activity falsely labeled recovery',()=>{
  const d=fixture([person('Fictional A','07:00','08:00'),person('Fictional B','07:00','08:00')],'08:00');
  d.events=[{id:'Fictional B',start:'07:00',end:'08:00',type:'Meeting'}];
  const result=solve(d);
  assert.match(result.review121.status,/FEASIBLE/);
  result.rows[0].off['Fictional B']='Break';
  assert.ok(validateIndependent121(result).some(x=>x.startsWith('Event overlaps recorded recovery')));
});
test('invalid shift input receives a distinct status',()=>{
  const result=solve(fixture([person('Fictional A','07:00','07:00')],'08:00'));
  assert.equal(result.review121.status,'INVALID INPUT OR CONFIGURATION');
});
test('all optimization modes preserve the configured validation',()=>{
  for(const mode121 of ['rapid','balanced','deep']){
    const result=solve({...fixture([person('Fictional A','07:00','08:00')],'08:00'),mode121});
    assert.equal(result.review121.status,'VALIDATED — FEASIBLE');
    assert.equal(result.review121.mode,mode121);
    assert.deepEqual(Array.from(validateIndependent121(result)),[]);
  }
});
