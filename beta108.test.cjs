const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const c=vm.createContext({structuredClone,localStorage:{getItem:()=>null,setItem:()=>{}}});
const run=code=>vm.runInContext(code,c);
run(fs.readFileSync('app.js','utf8'));
for(const industry of ['restaurant','retail','warehouse','manufacturing']){
  test(industry+' yields complete coverage and detects a missing second-wave employee',()=>{
    c.industry=industry;
    const full=run('var workspace108=prepareBackup999(JSON.stringify(betaWorkspace108(industry)));var full108=solve(workspace108);full108');
    assert.ok(!full.error&&!full.partial998,full.error||full.partial998?.reason);
    assert.equal(full.rows.length,8);
    assert.equal(full.pos.length,3);
    assert.match(run('validate941(full108)[0]'),/^No violations/);
    const short=run("workspace108.people.find(p=>p.id==='B3').active=false;solve(workspace108)");
    assert.ok(short.partial998,short.error);
    assert.equal(short.partial998.vacancies[0].unfilled[0],full.pos[2]);
    assert.equal(short.partial998.vacancies[0].start,full.rows[4].t);
  });
}
test('Custom starts blank and all templates reject unknown keys',()=>{
  assert.equal(run("prepareBackup999(JSON.stringify(betaWorkspace108('custom'))).people.length"),0);
  assert.throws(()=>run("betaWorkspace108('__proto__')"),/Unknown workplace template/);
});
test('Home opens a demo only after confirmation and reaches Generate Rotation',()=>{
  const field=()=>({innerHTML:'',dataset:{},setAttribute(){},insertAdjacentHTML(_,html){this.innerHTML+=html;},
    querySelector(){return null;},querySelectorAll(){return [];},scrollIntoView(){},appendChild(){},prepend(){}});
  const fields=new Map();
  const storage=new Map();
  let approved=false;
  const browser=vm.createContext({structuredClone,navigator:{},window:{},location:{protocol:'https:'},
    alert:message=>assert.fail(message),confirm:()=>approved,
    localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},
    document:{getElementById(id){if(!fields.has(id))fields.set(id,field());return fields.get(id);},
      documentElement:field(),createElement:field,querySelector(){return null;},querySelectorAll(){return [];},addEventListener(){}}});
  const evaluate=code=>vm.runInContext(code,browser);
  evaluate(fs.readFileSync('app.js','utf8'));
  browser.Worker=class {
    postMessage(value){
      browser.workerInput=value;
      this.onmessage({data:evaluate('solve(workerInput)')});
    }
    terminate(){}
  };
  evaluate(fs.readFileSync('ui.js','utf8'));
  assert.match(fields.get('view').innerHTML,/Workspace templates/);
  evaluate("loadBeta108('retail')");
  assert.equal(evaluate('data.industry108'),undefined);
  approved=true;
  evaluate("loadBeta108('retail')");
  assert.equal(evaluate('data.industry108'),'retail');
  assert.match(fields.get('view').innerHTML,/Generate rotation/i);
  evaluate('generate098()');
  assert.ok(evaluate('Boolean(result?.rows?.length&&!result.partial998&&!result.error)'));
  assert.equal(JSON.parse(storage.get('rosteriq-v6')).industry108,'retail');
});
