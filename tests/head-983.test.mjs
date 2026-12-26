import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const src=name=>readFileSync(new URL('../public/'+name+'.js',import.meta.url),'utf8');
const skills=vm.runInNewContext(src('wing-shop-preview')+'\n'+src('head-983')+'\nHead983',
  {Araya:{profiles:{claw:{},arbiter:{}}}});
test('조율자 자물쇠가 네 장과 고유 기술 중 서로 다른 두 칸을 차단한다',()=>{
  const foe={ready:{fairy:4},max:100,hp:100};
  for(let i=0;i<100;i++){
    const card=skills.plan('arbiter',2,foe,{},2);
    assert.equal(card.id,'lock');
    assert.equal(new Set(card.locked).size,2);
    assert.ok(card.locked.every(k=>k>=0&&k<5));
  }
});
test('요정은 사용 시 누적하고 10중첩에서 고정 피해와 위력 감소를 남긴다',()=>{
  const foe={ready:{}},p={hp:100};
  for(let t=1;t<=4;t+=3)skills.use(foe,{id:'fairy'},t,p,[]);
  assert.equal(p.fairy,5);
  assert.equal(p.hp,80);
  assert.equal(p.fairyPenalty,true);
});
test('충격파가 환 한 개를 먼저 사용하고 앰플의 평생 한도를 지킨다',()=>{
  const p={hp:100,max:100,f:{hp:100,hpMax:100,ampouleUses:2}};
  const s={wingStock:{H2:1,K:2}};
  skills.shock(s,p,[]);
  assert.equal(p.hp,45);
  assert.equal(s.wingStock.K,2);
  skills.shock(s,p,[]);
  assert.equal(p.hp,100);
  assert.equal(p.f.ampouleUses,3);
  skills.shock(s,p,[]);
  assert.equal(p.hp,0);
  assert.equal(s.wingStock.K,1);
});
test('발톱은 위기 때 K를 우선 사용하고 재사용까지 다른 혈청을 선택한다',()=>{
  const foe={hp:40,max:100,ready:{}};
  const card=skills.plan('claw',2,foe,{},2);
  assert.equal(card.id,'K');
  assert.equal(card.def,true);
  skills.use(foe,card,2,{},[]);
  assert.equal(foe.hp,85);
  assert.equal(foe.headSpirit,12);
  assert.equal(foe.ready.K,6);
  assert.equal(skills.plan('claw',3,foe,{},2).id,'W');
});
