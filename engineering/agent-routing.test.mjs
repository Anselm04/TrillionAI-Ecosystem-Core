import test from 'node:test';
import assert from 'node:assert/strict';
import {selectAgent} from './agent-routing.mjs';
const task={tenant:'a', capabilities:['code'],approvedProviders:['grok','codex']};
const agent={tenant:'a',provider:'grok',available:true,capabilities:['code'],reservationMicros:10,checkpointFormats:['portable-v1']};
test('routes approved capability within budget',()=>assert.equal(selectAgent(task,[agent],10),agent));
test('fails closed on unavailable, cross tenant, unknown cost and unapproved provider',()=>{
 for(const change of [{available:false},{tenant:'b'},{reservationMicros:undefined},{provider:'other'}]) assert.equal(selectAgent(task,[{...agent,...change}],10),null);
});
test('budget and checkpoint compatibility enforced',()=>{
 assert.equal(selectAgent(task,[agent],9),null);
 assert.equal(selectAgent({...task,checkpoint:{format:'native'}},[agent],10),null);
});
test('invalid budget rejected',()=>assert.throws(()=>selectAgent(task,[agent],NaN)));
