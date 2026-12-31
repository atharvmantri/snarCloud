import assert from 'node:assert/strict';
import { planResources } from '../src/core.mjs';
assert.deepEqual(planResources([{id:'a'}],[{id:'b'}]),[{action:'create',id:'a'},{action:'review-removal',id:'b'}]);
assert.deepEqual(planResources([{id:'a'}],[{id:'a'}]),[]);
assert.throws(()=>planResources([{id:'a'},{id:'a'}],[]),TypeError);
