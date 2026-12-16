import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=name=>readFileSync(new URL('../public/'+name,import.meta.url),'utf8');
const {EgoMemory:E,EGO_FORMS:models}=runInNewContext(
  ['ego-forms-preview.js','ego-memory-preview.js'].map(read).join('\n')+'\n;({EgoMemory,EGO_FORMS})',
  {defaultSpec:kind=>({kind,add:[]})});
test('24개 추천 형상이 대표와 동료의 무기 및 일체형에 연결되고 저장된다',()=>{
 const entries=Object.entries(E.bodies);
 assert.equal(entries.length,24);
 const ranges=new Set();
 for(const [id,[name,kind,v,life,personality]] of entries){
   const [pack,offset,length]=models.mesh['bloom_'+id];
   assert.ok(offset+length<=models.packs[pack].reduce((w,h)=>w*h)*3);
   ranges.add(offset);
   for(const type of ['weapon','both'])for(const isLeader of [true,false]){
     const f={isLeader,ego:{type},life,personality};
     const w=E.look(f);
     assert.equal(w.bloom,id);
     assert.equal(w.kind,kind);
     assert.equal(w.v,v);
     assert.equal(w.formName,name);
     f.life={spare:80,abno:12};
     assert.equal(E.look(JSON.parse(JSON.stringify(f))).bloom,id);
   }
 }
 assert.equal(ranges.size,24);
});
test('확정된 외형과 의복은 변경하지 않고 구형 행적 기록은 보완한다',()=>{
 const look={kind:'twin',v:1};
 const f={ego:{type:'weapon',memory:{id:'watch'},look},life:{hunt:8}};
 assert.equal(E.look(f),look);
 assert.equal(f.ego.memory.id,'watch');
 assert.ok(f.ego.memory.body);
 assert.equal(E.look({ego:{type:'armor'}}),null);
 assert.equal(E.look({}),null);
 assert.ok(!read('index.html').includes('ego-forms-preview'));
});
test('같은 행적에서도 주로 쓰던 무기 종류를 반영한다',()=>{
 const choose=kind=>E.look({life:{solo:8,search:5,kill:4},wuse:{[kind]:75},ego:{type:'weapon'}}).kind;
 assert.equal(choose('gun'),'gun');
 assert.equal(choose('long'),'long');
});
