const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const c=vm.createContext({structuredClone,localStorage:{getItem:()=>null,setItem:()=>{}}});
vm.runInContext(fs.readFileSync('app.js','utf8'),c);
const run=code=>vm.runInContext(code,c);
const employee=(id,start,end)=>({id,start,end,active:true,quals:['Expo'],training:[],ojt:[]});
c.fixture={profile:'Generic',positions:'Expo',pre:0,post:0,max:90,break:30,
  planningEnd0984:'10:00',priorities:[],events:[],mealRules:{min:30,preferred:30},
  people:[employee('AM','07:00','08:00'),employee('PM','09:00','10:00')]};
test('verified call-in covers an interior gap where holdover exceeds position duty',()=>{
  const r=run('solve(fixture)');
  assert.ok(r.partial998);
  assert.equal(r.relief998.holdover,null);
  assert.equal(r.relief998.callIn.start,480);
  assert.equal(r.relief998.callIn.end,540);
  assert.equal(r.relief998.callIn.duration,60);
  assert.equal(JSON.stringify(r.relief998.callIn.qualifications),'["Expo"]');
  assert.equal(c.fixture.people.length,2);
  assert.equal(r.rows.find(row=>row.t===540).a[0],'PM');
});
test('a multi-position vacancy is not advertised as a single checked call-in',()=>{
  assert.equal(run("callIn104(expand950(fixture),{start:480,end:540,unfilled:['Expo','Grill']})"),null);
});
