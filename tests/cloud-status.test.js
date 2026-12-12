import test from 'node:test';
import assert from 'node:assert/strict';
import {cloudPresentation} from '../public/cloud-status.js';
test('a failed connection never reports synced, including with unsaved edits',()=>{
 for(const dirty of [false,true])assert.equal(cloudPresentation({ready:true,error:'Network unavailable',dirty}).kind,'offline');
});
test('conflicts require review even when a connection error is also present',()=>{
 assert.equal(cloudPresentation({ready:true,error:'Conflict',conflict:{}}).kind,'attention');
});
test('cloud reports saved only after pending writes finish',()=>{
 assert.equal(cloudPresentation({ready:true,dirty:true}).kind,'saving');
 assert.equal(cloudPresentation({ready:true,saving:true}).kind,'saving');
 assert.equal(cloudPresentation({ready:true}).kind,'synced');
});
