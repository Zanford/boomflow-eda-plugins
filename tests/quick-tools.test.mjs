import test from "node:test";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {planChanges,makeBaseline,selectedChanges,valueReview,parseRenameLog} from "../plugins/zanford.capture-quick-drc/ui/mapping.js";
const require=createRequire(import.meta.url);
const {plan}=require("../plugins/zanford.capture-quick-drc/src/refs.js");
const checks=require("../plugins/zanford.capture-quick-drc/src/index.js");
const fixture=require("../plugins/zanford.capture-quick-drc/tests/fixtures/rename.fixture.json");
function pair(){
 const parts=["C1","C2","R1"].map((ref,i)=>({
   ref,occId:String(i+1),value:i===0?"100nF":i===1?"1uF":"10k",footprint:"0402",pins:[{number:"1",net:"VS",state:"connected"},{number:"2",net:"0",state:"connected"}]
 }));
 return [{path:"sample.dsn",sheets:[{rawPageName:"Demo",parts}]},{board:"test",parts:parts.map(p=>({
   ref:p.ref,uid:"id"+p.occId,footprint:p.footprint,value:p.value,pins:p.pins.map(n=>[n.number,n.net]).reverse()
 }))}];
}
test("pin order and prefix, then value, break ties",()=>{
 const [a,b]=pair();b.parts[0].ref="C91";b.parts[0].value="0.1uF";
 const row=planChanges(a,b,"infer")[0];
 assert.equal(row.newRefdes,"C91");assert.equal(row.review,"");
 assert.deepEqual(row.candidates,["C2","C91"]);
 a.sheets[0].parts[1].value="100nF";b.parts[1].value="100nF";
 assert.ok(planChanges(a,b,"infer")[0].conflict);
 assert.equal(planChanges(a,b,"infer",undefined,"",{"occ:1":"C91"})[0].conflict,"");
});
test("ratings, NC and missing values are distinct",()=>{
 assert.equal(valueReview("C1","0.1µF/10V","100nF/10V"),"");
 assert.equal(valueReview("R1","4K7/5%","4700Ω/5%"),"");
 assert.ok(valueReview("R1","1m","1M"));
 assert.ok(valueReview("C1","100nF/10V","0.1uF/25V"));
 assert.equal(valueReview("D1","TVS/NC","TVS"),"装配标记不同");
 assert.equal(valueReview("U1","IC",""),"Value 未提供");
});
test("package and connectivity are hard gates",()=>{
 const [a,b]=pair();b.parts[2].footprint="0805";
 const row=planChanges(a,b,"infer").at(-1);
 assert.equal(row.conflict,"封装不一致");
 assert.throws(()=>selectedChanges([row],new Set([row.objectKey])));
 assert.throws(()=>makeBaseline(a,b));
 b.parts[2].footprint="0402";b.parts[2].pins[0][1]="OTHER";
 assert.ok(planChanges(a,b,"infer").at(-1).conflict);
});
test("snapshot and explicit log protect partial swaps",()=>{
 const [a,b]=pair(),base=makeBaseline(a,b);
 b.parts[0].ref="C2";b.parts[1].ref="C1";
 for(const rows of [planChanges(a,b,"baseline",base),planChanges(a,b,"log",undefined,"OLD C1 NEW C2\nCHANGEREF C2 C1")]){
   assert.throws(()=>selectedChanges(rows,new Set(["occ:1"])));
   assert.equal(selectedChanges(rows,new Set(["occ:1","occ:2"])).length,2);
 }
 assert.throws(()=>parseRenameLog("C1 C2\nC3 C2"));
 assert.throws(()=>parseRenameLog("PINSWAP X1 1 2"));
 assert.throws(()=>planChanges(a,{...b,board:"wrong"},"baseline",base));
 b.parts[2].uid="id1";assert.throws(()=>planChanges(a,b,"baseline",base));
});
test("managed operations guard scope, stale values and duplicate targets",()=>{
 const ctx=structuredClone(fixture);
 const op=plan(ctx).operations[0];assert.equal(op.targetScope,"occurrence");assert.equal(op.expectValue,"R1");
 ctx.ir.parts.push({objectKey:"part/occ/99",refdes:"R101"});assert.throws(()=>plan(ctx));
 ctx.ir.parts.pop();ctx.args.changes[0].value="wrong";assert.throws(()=>plan(ctx));
 assert.throws(()=>checks.plan({ir:{complete:false,parts:[]}}));
});
test("QA keeps issue identity and omits DNP",()=>{
 const f=require("../plugins/zanford.capture-quick-drc/tests/fixtures/sample_schematic.fixture.json");
 const issues=checks.hook(f).findings;
 assert.ok(issues.length>0);assert.ok(issues.every(r=>r.objectKey&&!r.ruleId.includes("dnp")));
});
