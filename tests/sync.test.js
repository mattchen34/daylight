import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeChanges,hasConflictingChanges} from '../public/sync-merge.js';
const base={items:[{id:'a',title:'Original'},{id:'b',title:'Second'}],embed:''};
test('independent edits and additions from two devices survive merging',()=>{const local={...base,items:[{id:'a',title:'My edit'},{id:'b',title:'Second'}]};const remote={...base,items:[{id:'a',title:'Original'},{id:'b',title:'Other device edit'},{id:'c',title:'New remote task'}]};assert.equal(hasConflictingChanges(base,local,remote),false);assert.deepEqual(mergeChanges(base,local,remote).items,[{id:'a',title:'My edit'},{id:'b',title:'Other device edit'},{id:'c',title:'New remote task'}]);});
test('conflicting offline edits require a choice',()=>{const local={...base,items:[{id:'a',title:'My edit'},base.items[1]]};const remote={...base,items:[{id:'a',title:'Different remote edit'},base.items[1]]};assert.equal(hasConflictingChanges(base,local,remote),true);});
test('delete versus edit is detected as a conflict',()=>{assert.equal(hasConflictingChanges(base,{...base,items:[base.items[1]]},{...base,items:[{id:'a',title:'Remote edit'},base.items[1]]}),true);});
