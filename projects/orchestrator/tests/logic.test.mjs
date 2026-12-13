import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {run} from '../src/logic.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/input.json',import.meta.url),'utf8'));
test('synthetic business rules and failure cases',()=>{ const out=run(fixture); assert.equal(out.states.a,'confirmed'); assert.equal(out.states.b,'reserved'); assert.equal(out.results[2].action,'skip'); });
