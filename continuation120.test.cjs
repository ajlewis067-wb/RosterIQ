const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({structuredClone,localStorage:{getItem:()=>null,setItem(){}}});
vm.runInContext(fs.readFileSync('app.js','utf8'),context);
const {solve,liveSolve098,expand950,validate941}=vm.runInContext('({solve,liveSolve098,expand950,validate941})',context);
const employee=(id,quals,start,end,extra={})=>({id,quals,start,end,active:true,training:[],ojt:[],...extra});
const fixture=(positions,people,end)=>({positions,people,planningEnd0984:end,profile:'Generic',max:90,break:30,pre:0,post:0,preferred:60,events:[],priorities:[],mealRules:{min:30,preferred:60},philosophy094:'training'});
test('two concurrent qualification gaps produce a checked two-person call-in repair',()=>{
  const config=fixture('LC,GC',[
    employee('LC1',['LC'],'07:00','08:00'),employee('GC1',['GC'],'07:00','08:00'),
    employee('LC2',['LC'],'09:00','10:00'),employee('GC2',['GC'],'09:00','10:00')
  ],'10:00');
  const result=solve(config);
  const repair=result.outcome120?.repair;
  assert.equal(repair?.callIns.length,2);
  assert.deepEqual(Array.from(repair.callIns).map(p=>p.qualifications.join('/')).sort(),['GC','LC']);
  assert.equal(repair.totalMinutes,120);
  assert.ok(!repair.rotation.partial998);
  assert.match(validate941(repair.rotation)[0],/^No violations/);
});
test('live sick departure preserves the prefix and returns a checked vacancy if needed',()=>{
  const config=fixture('LC',[employee('A',['LC'],'07:00','08:00'),employee('B',['LC'],'08:00','09:00')],'09:00');
  const old=solve(config);
  const next={...config,events:[{id:'B',type:'Sick leave',start:'08:00',end:'09:00'}]};
  const result=liveSolve098(next,old,480);
  assert.ok(result.partial998,result.error);
  assert.equal(JSON.stringify(result.rows.slice(0,4)),JSON.stringify(old.rows.slice(0,4)));
  assert.ok(result.rows.slice(4).every(r=>r.a[0]==='—'));
  assert.match(validate941(result)[0],/^No violations/);
  assert.equal(result.outcome120.gaps[0].start,480);
});
test('after-midnight sick leave belongs to the originating overnight shift',()=>{
 const config=fixture('LC',[employee('Mid',['LC'],'22:30','06:30')],null);
 config.events=[{id:'Mid',type:'Sick leave',start:'00:45',end:'06:30'}];
 const updated=expand950(config);
 assert.equal(updated.events[0].start,'24:45');
 assert.equal(updated.events[0].end,'30:30');
 assert.equal(updated.people[0].sickDeparture120,1485);
});
test('coverage can interrupt one active OJT pair after a sick departure',()=>{
  const config=fixture('LC,GC',[
    employee('Instructor',['LC'],'07:00','08:15',{trainer:true,ojt:['LC']}),
    employee('Learner',['GC'],'07:00','08:15',{training:['LC']}),
    employee('Early GC',['GC'],'07:00','08:15'),
    employee('Late LC',['LC'],'08:00','09:15'),
    employee('Late GC',['GC'],'08:15','09:15')
  ],'09:15');
  const old=solve(config);
  assert.ok(Array.isArray(old.rows?.[0]?.a[0]),JSON.stringify(old));
  const next={...config,events:[{id:'Early GC',type:'Sick leave',start:'07:30',end:'08:15'}]};
  const result=liveSolve098(next,old,450);
  assert.ok(!result.error&&!result.partial998,result.error||JSON.stringify(result.partial998));
  assert.equal(JSON.stringify(result.rows.slice(0,2)),JSON.stringify(old.rows.slice(0,2)));
  assert.deepEqual(Array.from(result.rows[2].a),['Instructor','Learner']);
  assert.equal(result.interruptedOjt120.length,1);
  assert.match(validate941(result)[0],/^No violations/);
});
