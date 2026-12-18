import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=s=>readFileSync(new URL('../public/'+s,import.meta.url),'utf8');
const {C,E}=runInNewContext(['chain-life-preview.js','ego-memory-preview.js','weapon-arts-preview.js'].map(read).join('\n')+'\n;({C:ChainLife,E:EgoMemory})',{defaultSpec:kind=>({kind})});
test('사슬낫 후보는 첫 징조에서 시작하고, 관리와 구조로 설계가 달라진다',()=>{
 for(const isLeader of [true,false])for(const type of ['weapon','both']){
  const f={life:{hunt:3,solo:3},isLeader};
  C.update(f);assert.equal(f.chainDraft,undefined);
  f.omenFirst=7;C.update(f);
  assert.equal(f.chainDraft.plan.type,0);
  f.life.managed=8;f.life.rescue=3;C.update(f);
  assert.equal(f.chainDraft.plan.type,2);
  const key=f.chainDraft.plan.key;
  f.ego={name:'내가 지은 이름',type,look:E.spec('chain')};
  assert.equal(E.art(f).chainKey,key);
  assert.equal(f.chainDraft,undefined);
  const save=JSON.parse(JSON.stringify(f));save.life.kill=500;save.life.grief=2;
  assert.equal(E.art(save).chainKey,key);
  assert.equal(save.ego.name,'내가 지은 이름');
 }
});
test('장례종에는 이전 사무소의 유일한 생존자 이력이 필요하다',()=>{
 const f={life:{grief:10},ego:{type:'weapon',name:'',look:E.spec('chain')}};
 assert.notEqual(E.ensure(f).chain.type,1);
 const prior=C.example(1,2);
 assert.equal(E.ensure(prior).chain.type,1);
 assert.ok(E.describe(prior).includes('이전 사무소'));
 assert.equal(prior.ego.name,'');
});
test('사슬낫 행적 시험 세 경로와 의복 및 운영 사이트 분리',()=>{
 for(let i=0;i<3;i++){
  const keys=[0,1,2].map(j=>E.art(C.example(i,j)).chainKey);
  assert.equal(new Set(keys).size,3);assert.equal(+keys[2][0],i);
 }
 assert.equal(E.art({ego:{type:'armor'}}),null);
 assert.doesNotMatch(read('index.html'),/ChainLife|chain-life-preview/);
});
