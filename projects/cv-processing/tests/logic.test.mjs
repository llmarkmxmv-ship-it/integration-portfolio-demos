import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {run} from '../src/logic.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/input.json',import.meta.url),'utf8'));
test('synthetic business rules and failure cases',()=>{ const out=run(fixture); assert.equal(out.accepted[0].email,'alex@example.com'); assert.equal(out.review.length,2); assert.equal(out.writes,0); });
