import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {run} from '../src/logic.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/input.json',import.meta.url),'utf8'));
test('synthetic business rules and failure cases',()=>{ const out=run(fixture); assert.equal(out.properties.email,'alex@example.com'); assert.equal(run({body:{email:'bad'}}).status,400); assert.equal(out.writes,0); });
