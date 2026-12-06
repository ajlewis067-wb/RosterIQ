const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const c=vm.createContext({structuredClone,localStorage:{getItem:()=>null,setItem:()=>{}}});
vm.runInContext(fs.readFileSync('app.js','utf8'),c);
const run=code=>vm.runInContext(code,c);
const person={id:'OS',active:true,os:true,quals:['CIC'],training:[],ojt:[],start:'07:00',end:'09:15'};
const fixture={people:[person],positions:'CIC',profile:'Generic',pre:0,post:0,max:90,break:30,preferred:60,
  events:[],priorities:[],mealRules:{min:30,preferred:30},osRules:{target:85,rest:30,post:0}};
c.fixture=fixture;
test('closing exceptions and imported rules never raise a controller above 120 minutes',()=>{
  assert.equal(run("limit({max:180,profile:'HOU',closing0981:true,closingLimit0983:135},{start:'14:00',end:'23:00'},1350,135)"),120);
  assert.equal(run("limit({max:90},{os:false},480,90)"),90);
});
test('supervisor extension is opt-in and highlighted only when used',()=>{
  assert.ok(run('solve(fixture).partial998'));
  const full=run("var withExtension=solve({...fixture,osRules:{...fixture.osRules,extendedDuty:true,extendedMax:135}});withExtension");
  assert.ok(!full.error&&!full.partial998);
  assert.match(run('validate941(withExtension)[0]'),/^No violations/);
  assert.equal(run('supervisorExtensions102(withExtension)[0].end'),555);
  const normal=run("solve({...fixture,planningEnd0984:'09:00',osRules:{...fixture.osRules,extendedDuty:true,extendedMax:135}})");
  assert.ok(!normal.error&&!normal.partial998);
  assert.equal(normal.rules.osRules.extendedDuty,false);
});
