import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {run} from '../src/logic.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/input.json',import.meta.url),'utf8'));
test('synthetic business rules and failure cases',()=>{ const out=run(fixture); assert.deepEqual(out.data,[{id:1,firstName:'Alex'}]); assert.equal(run({...fixture,request:{...fixture.request,fields:['email']}}).status,403); assert.equal(run({...fixture,request:{...fixture.request,operation:'delete'}}).status,403); });
