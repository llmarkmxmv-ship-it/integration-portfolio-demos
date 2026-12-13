import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../projects/',import.meta.url);
for(const slug of fs.readdirSync(root)) {
 test(`${slug}: embedded workflow code matches expected output`,()=>{
  const base=new URL(`${slug}/`,root);const load=p=>JSON.parse(fs.readFileSync(new URL(p,base),'utf8'));
  const w=load('workflows/offline-demo.json');const fixture=load('fixtures/input.json');const expected=load('fixtures/expected.json');
  assert.equal(w.active,false);assert.deepEqual(w.pinData,{});
  const input=new Function(w.nodes.find(n=>n.name==='Synthetic input').parameters.jsCode)();assert.deepEqual(input,[{json:fixture}]);
  const logic=w.nodes.find(n=>n.name==='Dry-run business logic').parameters.jsCode;
  assert.deepEqual(new Function('$input',logic)({first:()=>input[0]}),[{json:expected}]);
 });
}
