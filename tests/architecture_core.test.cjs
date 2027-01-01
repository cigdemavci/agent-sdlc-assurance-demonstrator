'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function fn(src,name,indent){const start=src.search(new RegExp('^ {'+indent+'}function '+name+'\\(','m'));assert.ok(start>=0,'source function '+name);const end=src.indexOf('\n'+' '.repeat(indent)+'}',start);assert.ok(end>start,'source function closing '+name);return src.slice(start,end+indent+2)}
function block(src,label,indent){const start=src.indexOf(label);assert.ok(start>=0,label);const end=src.indexOf('\n'+' '.repeat(indent)+'};',start);assert.ok(end>start,label);return src.slice(start,end+indent+3)}
function sandbox(){const nodes=new Map();return vm.createContext({console,document:{getElementById(id){if(!nodes.has(id))nodes.set(id,{textContent:'',innerHTML:'',value:'',checked:false,className:''});return nodes.get(id)}},T:(tr,en)=>en,lang:'en',addLog(){},setScenarioBadge(){},triggerNewGossipWave(){},autoHealCooldown:0})}
function run(ctx,source){return vm.runInContext(source,ctx,{timeout:2000})}
function setup(){const s=read('index.html'),ctx=sandbox();run(ctx,block(s,'const state = {',6)+'\n'+block(s,'const TOOL_INFO = {',6)+'\n'+fn(s,'recompute',6));return ctx}
test('QA-01 risk escalates for protected change',()=>{let c=setup();run(c,'recompute()');assert.equal(run(c,'state.riskLevel'),'low');run(c,'state.criticalPath=true; recompute()');assert.equal(run(c,'state.riskLevel'),'high');assert.match(run(c,"document.getElementById('kpiMode').textContent"),/2 approvals/)});
test('QA-02 open defeater blocks and closes correctly',()=>{let c=setup();run(c,'state.defeaters.D2=false; recompute()');assert.equal(run(c,'state.blockedStage'),3);run(c,'state.defeaters.D2=true; recompute()');assert.equal(run(c,'state.blockedStage'),-1)});
test('QA-02 binding CI lock dominates other apparent pass evidence',()=>{let c=setup();run(c,'state.sedBypass=true; recompute()');assert.equal(run(c,'state.blockedStage'),2);assert.match(run(c,"document.getElementById('kpiMerge').textContent"),/MERGE BLOCKED/)});
