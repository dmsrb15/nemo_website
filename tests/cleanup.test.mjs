import test from 'node:test';
import assert from 'node:assert/strict';
import {extensions} from '../worker/extensions.mjs';

function fixture(){
 const state={queries:0,fail:false};
 const DB={prepare(){state.queries++;const result=()=>{if(state.fail)throw Error('temporary database failure');return {results:[],meta:{changes:0}};};return {bind(){return this;},async all(){return result();},async run(){return result();}};}};
 return {state,env:{DB},cleanup:extensions({}).cleanup};
}
test('public visits share cleanup without caching published content; admin can still force cleanup',async()=>{
 const {state,env,cleanup}=fixture();
 await Promise.all(Array.from({length:20},()=>cleanup(env,true)));
 assert.equal(state.queries,3);
 await cleanup(env,true);assert.equal(state.queries,3);
 await cleanup(env);assert.equal(state.queries,6);
 await cleanup({DB:{...env.DB}},true);assert.equal(state.queries,9);
});
test('cleanup failure does not prevent the next request from retrying',async()=>{
 const {state,env,cleanup}=fixture();state.fail=true;
 await assert.rejects(cleanup(env,true),/temporary database failure/);
 state.fail=false;await cleanup(env,true);assert.equal(state.queries,4);
});
