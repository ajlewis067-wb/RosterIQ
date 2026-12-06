const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const view={innerHTML:''};
const c=vm.createContext({structuredClone,document:{getElementById:()=>view},
  localStorage:{getItem:()=>null,setItem:()=>{}}});
const run=code=>vm.runInContext(code,c);
run(fs.readFileSync('app.js','utf8'));
const ui=fs.readFileSync('ui.js','utf8');
run(ui.slice(ui.indexOf('function cards094('),ui.indexOf('\nfunction ',ui.indexOf('function cards094(')+1)));
c.fixture={
  pos:['LC','HC','CIC'],rules:{profile:'Generic'},people:[],events:[],
  rows:[
    {t:420,a:['AB','CD','EF'],off:{'GH [shift 2]':'Break',IJ:'Meeting',AB:'Break'}},
    {t:435,a:['AB','CD','EF'],off:{KL:'Break',GH:'OJT evaluation',IJ:'Standby'}},
    {t:450,a:['AB','CD','EF'],off:{KL:'Break',GH:'Training documentation',IJ:'eLMS'}}
  ]
};
test('rotation puts breaks immediately after HC and separates rows when break staff change',()=>{
  const html=run('cards094(fixture)');
  assert.match(html,/HC<\/span><\/th><th[^>]+>Breaks<\/th><th[^>]+><span[^>]+>CIC/);
  assert.match(html,/07:00<small>–07:15/);
  assert.match(html,/07:15<small>–07:45/);
  assert.match(html,/<span>GH<\/span>/);
  assert.match(html,/<span>KL<\/span>/);
  assert.doesNotMatch(html,/<span>(AB|IJ)<\/span>/);
});
test('without HC the Breaks column follows the final position',()=>{
  assert.equal(run("JSON.stringify(rotationColumns103(['Grill','Expo']))"),'[0,1,null]');
});
