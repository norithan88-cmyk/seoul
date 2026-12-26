const assert=require("node:assert/strict"),fs=require("fs"),vm=require("vm");const t={};vm.runInNewContext(fs.readFileSync(__dirname+"/index.html","utf8").match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:()=>({dataset:{}})},__TPE_TEST__:t});
const a=t.solve("인천공항1터미널","명동");assert.equal(a[0].fare[0],17000);assert.ok(a.some(x=>x.legs[0].line.id==="X"));assert.ok(a.some(x=>x.legs[0].line.id==="A"));assert.ok(a.find(x=>x.legs[0].line.id==="X").fare===null);
const b=t.solve("인천공항2터미널","서울역");assert.ok(b.some(x=>x.fare?.[0]===5350));assert.ok(b.some(x=>x.fare?.[0]===13000));assert.ok(b.some(x=>x.fare?.[0]===17000));
assert.equal(t.solve("김포공항","홍대입구")[0].fare[0],1650);assert.equal(t.solve("시청","충정로")[0].stops,1);
assert.equal(t.solve("인천공항1터미널","명동","rail").some(x=>x.legs.some(y=>y.line.type==="bus")),false);
assert.ok(t.solve("인천공항1터미널","명동","mixed").every(x=>x.legs.some(y=>y.line.type==="bus")));
assert.equal(t.solve("인천공항1터미널","명동","ride").length,0);for(const l of t.lines)for(const id of l.st)assert.ok(t.nodes[id]);console.log("PASS: AREX fare matrix, express + metro, bus, circular line, filters and station references");
