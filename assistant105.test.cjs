const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const c=vm.createContext({structuredClone,localStorage:{getItem:()=>null,setItem:()=>{}}});
vm.runInContext(fs.readFileSync('app.js','utf8'),c);
const run=code=>vm.runInContext(code,c);
c.roster={people:[{id:'TX',active:true,start:'14:00',end:'22:00'},{id:'XX',active:true,start:'13:00',end:'21:00'}],
  events:[{id:'XX',type:'Meeting'}],max:90};
test('preview drafts a whole-hour holdover, callout and handoff without changing the roster',()=>{
  const result=run("assistantProposal105(roster,'TX stays until 2300; XX called out; Handoff at 2230')");
  assert.equal(result.next.people[0].end,'23:00');
  assert.equal(result.next.people[1].active,false);
  assert.equal(result.next.events.length,0);
  assert.equal(result.next.planningEnd0984,'22:30');
  assert.equal(c.roster.people[0].end,'22:00');
  assert.equal(c.roster.events.length,1);
});
test('preview rejects fractional overtime, duplicate changes and recovery edits',()=>{
  assert.throws(()=>run("assistantProposal105(roster,'TX stays until 2230')"),/whole hours/);
  assert.throws(()=>run("assistantProposal105(roster,'TX stays until 2300; TX called out')"),/one staffing change/);
  assert.throws(()=>run("assistantProposal105(roster,'15 minutes off')"),/Facility rules/);
  assert.throws(()=>run("assistantProposal105(roster,'TX stays until 2300; ZZ called out')"),/active employee/);
});
test('assistant distinguishes a checked call-in from an uncovered period',()=>{
  c.rotation={partial998:{},relief998:{gap:{start:480,end:540,unfilled:['Expo']},
    callIn:{qualifications:['Expo'],start:480,end:540}}};
  const report=run('assistantReport105(rotation)').join(' ');
  assert.match(report,/Partial rotation/);
  assert.match(report,/Checked call-in profile: Expo from 08:00 to 09:00/);
  assert.match(report,/First reported gap/);
});
test('apply rejects a changed preview and generates only after confirmation',()=>{
  const fields={instruction:{value:'TX stays until 2300'},proposal:{innerHTML:''}};
  c.document={getElementById:id=>fields[id]};
  c.alert=()=>{};
  c.confirm=()=>false;
  run('data=structuredClone(roster);var generated=0;generate=()=>generated++;parseInstructions()');
  assert.match(fields.proposal.innerHTML,/Apply and generate/);
  run('applyProposal()');
  assert.equal(run('generated'),0);
  fields.instruction.value='TX called out';
  c.confirm=()=>true;
  run('applyProposal()');
  assert.equal(run('generated'),0);
  fields.instruction.value='TX stays until 2300';
  run('parseInstructions();applyProposal()');
  assert.equal(run('generated'),1);
  assert.equal(run('data.people[0].end'),'23:00');
});
