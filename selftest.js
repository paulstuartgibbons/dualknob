'use strict';
const assert=require('node:assert/strict'),p=require('./protocol.js');
const original=new Map(p.IDS.map(id=>[id,p.packet(0xfa,id,1,1,1,1,0,0,0x04+id)]));
function fakeRead(write){const r=write.slice();r[0]=0xfa;if(r[3]===2){r[4]=0;r[5]=2;r[10]=0x32;}return r;}
for(const id of p.TARGET)original.set(id,fakeRead(p.encode(id,p.PRESETS.daily.bindings[id])));
assert(p.complete(original));assert.equal(p.plan(original,p.PRESETS.daily).length,0);
const b=p.encode(6,{action:'next',steps:1}),m=new Map(original);m.set(6,p.packet(0xfa,6,1,1,0,1,0,0,5));
assert.equal(p.plan(m,p.PRESETS.daily).length,1);assert.equal(p.plan(m,p.PRESETS.daily)[0][1],6);assert(p.verifyOne(m,original,b));
const unexpected=new Map(original);unexpected.set(1,p.packet(0xfa,1,1,1,1,1,0,0,8));assert.throws(()=>p.verifyOne(m,unexpected,b));
for(const a of p.actions.filter(a=>a.kind!=='keep')){const binding={action:a.id,steps:a.kind==='wheel'?2:1};const packet=p.encode(5,binding);assert.equal(packet.length,64);assert.deepEqual(p.decode(fakeRead(packet)),binding);assert(p.matches(fakeRead(packet),packet));}
assert.deepEqual([...p.validateBackup(p.snapshot(original))].map(([id,a])=>[id,[...a]]),[...original].map(([id,a])=>[id,[...a]]));
assert.throws(()=>p.encode(1,{action:'next',steps:1}));assert.throws(()=>p.encode(6,{action:'scrollUp',steps:11}));assert.throws(()=>p.validateProfile({...p.PRESETS.daily,layer:2}));
const j=p.snapshot(original);j.records[1]=j.records[0];assert.throws(()=>p.validateBackup(j));
console.log('PASS: all action round-trips, normalised media header, unchanged-slot guard, profile/backup validation and targeted writes.');
