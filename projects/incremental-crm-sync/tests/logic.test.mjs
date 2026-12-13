import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {run} from '../src/logic.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/input.json',import.meta.url),'utf8'));
test('synthetic business rules and failure cases',()=>{ const out=run(fixture); assert.equal(out.records.length,1); assert.equal(out.records[0].status,'complete'); assert.equal(out.records[0].birthYear,1988); assert.equal(out.checkpoint,'2026-01-03T00:00:00Z'); assert.equal(run({...fixture,accepted:false}).checkpoint,fixture.cursor); assert.equal(run({...fixture,responses:[...fixture.responses,{id:'bad',modified:'2026-01-04T00:00:00Z',email:'',status:'partial'}]}).checkpoint,fixture.cursor); });
