import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=name=>readFileSync(new URL('../public/'+name,import.meta.url),'utf8');
const {EgoMemory,EGO_MOTIFS}=runInNewContext(['ego-motifs-preview.js','ego-memory-preview.js','weapon-arts-preview.js'].map(read).join('\n')+'\n;({EgoMemory,EGO_MOTIFS})');
test('대표와 동료의 행적별 개화 장식 키가 실제 메시로 이어진다',()=>{
 for(const [k,id] of Object.entries({escort:'shelter',crew:'shelter',spare:'shelter',grief:'vigil',search:'watch',abno:'watch',kill:'thorn',hunt:'thorn',solo:'wake',chase:'wake',heavy:'mend',fail:'mend'})){
  for(const isLeader of [true,false]){
   const f={isLeader,life:{[k]:10},ego:{type:isLeader?'weapon':'both'}};
   const a=EgoMemory.art(f);
   assert.equal(a.motif,id,k);
   assert.ok(EGO_MOTIFS.mesh['memory_'+id]);
   assert.match(EgoMemory.describe(f),/10회/);
   f.life={grief:15,heavy:10};
   assert.deepEqual(EgoMemory.art(JSON.parse(JSON.stringify(f))),a);
  }
 }
});
test('무기 꾸밈을 유지하며 의복과 일반 장비를 건드리지 않는다',()=>{
 for(const f of [{},{ego:{type:'armor'}}]){
  const old=JSON.stringify(f);
  assert.equal(EgoMemory.art(f),null);
  assert.equal(JSON.stringify(f),old);
 }
 const f={ego:{type:'both',art:{pigment:'lime',profile:'needle',motif:'none'}}};
 assert.equal(EgoMemory.art(f).motif,'none');
 assert.equal(EgoMemory.art(f).pigment,'lime');
 assert.equal(EgoMemory.art(f).profile,'needle');
 assert.equal(EgoMemory.automatic(f).motif,'mend');
 assert.ok(!read('index.html').includes('ego-memory-preview'));
});
