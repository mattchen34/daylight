import test from 'node:test';
import assert from 'node:assert/strict';
import {animateIn,animateToast,checkMotion,closeDialog} from '../public/ui.js';
test('reduced motion disables movement without disabling interactions',async()=>{
 globalThis.matchMedia=()=>({matches:true});
 const element={animate(){throw Error('Animation must not run when reduced motion is enabled.');}};
 animateIn(element);animateToast(element);await checkMotion(element);
 let closed=false;await closeDialog({...element,dataset:{},close(){closed=true;}});
 assert.equal(closed,true);delete globalThis.matchMedia;
});
