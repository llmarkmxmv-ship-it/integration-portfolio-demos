import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {run} from '../src/logic.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/input.json',import.meta.url),'utf8'));
test('synthetic business rules and failure cases',()=>{ const out=run(fixture); assert.equal(out.subscriptions.s1.mrr.EUR,15); assert.equal(out.payments.length,1); assert.equal(out.uniqueEvents,3); assert.equal(out.warnings.length,1); });
