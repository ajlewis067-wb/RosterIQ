const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const c=vm.createContext({structuredClone,localStorage:{getItem:()=>null,setItem:()=>{}}});
vm.runInContext(fs.readFileSync('app.js','utf8'),c);
const run=code=>vm.runInContext(code,c);
const person=(id,quals,extra={})=>({id,start:'07:00',end:'09:00',active:true,quals,training:[],ojt:[],...extra});
const fixture={profile:'Generic',positions:'LC',pre:0,post:0,max:90,break:30,preferred:60,
  planningEnd0984:'10:00',events:[],priorities:[],mealRules:{min:30,preferred:30},philosophy094:'training',
  people:[person('Trainer',['LC'],{trainer:true,ojt:['LC']}),person('Relief',['LC']),person('Learner',[],{training:['LC']})]};
test('Training First preserves an auditable OJT opportunity in an otherwise incomplete day',()=>{
  c.fixture=fixture;
  const rotation=run('var rotation106=solve(fixture);rotation106');
  assert.ok(rotation.partial998,rotation.error);
  assert.ok(rotation.rows.filter(row=>Array.isArray(row.a[0])).length>=4);
  assert.equal(rotation.partial998.vacancies[0].start,540);
  assert.match(run('validate941(rotation106)[0]'),/^No violations/);
});
test('no OJT gives actionable reasons for disabled automatic pairing and missing instructors',()=>{
  c.fixture={...fixture,autoOJT:false};
  assert.match(run('solve(fixture).ojtStatus106'),/Automatic OJT is off/);
  c.fixture={...fixture,people:fixture.people.map(p=>({...p,trainer:false}))};
  assert.match(run('solve(fixture).ojtStatus106'),/No active authorized instructor/);
});
test('Pause OJT overrides explicit pairings without deleting them',()=>{
  c.fixture={...structuredClone(fixture),trainingPaused107:true,
    priorities:[{trainer:'Trainer',trainee:'Learner',position:'LC'}]};
  const paused=run('solve(fixture)');
  assert.ok(paused.rows.length);
  assert.ok(paused.rows.every(row=>row.a.every(a=>!Array.isArray(a))));
  assert.match(paused.ojtStatus106,/paused/);
  assert.equal(c.fixture.priorities.length,1);
  const resumed=run('solve({...fixture,trainingPaused107:false})');
  assert.ok(resumed.rows.some(row=>row.a.some(Array.isArray)));
});
