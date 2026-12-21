import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const s=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
function section(a,b){
  const start=s.indexOf(a),end=s.indexOf(b,start);
  assert.ok(start>=0 && end>start,a);
  return s.slice(start,end);
}
const cx=vm.createContext({PF:()=>({}),CARDS:{none:[{},{},{}]},clamp:(n,a,b)=>Math.min(b,Math.max(n,a))});
vm.runInContext(section('function capAttackCoins','function weaponGuardCard')+
  section('const ABNO_CLASH_LIMITS','function coinDamage')+
  section('function forgottenCoinBonus','const FORGOTTEN_END')+
  section('const KEYWORD_RULES=','function validKeywordPlan')+
  section('function keywordCap','const GUNGNIR_WOUND')+
  section('function keywordDecay','function keywordSnapshot'),cx);
test('양손검 1코인과 명중 보너스, 총기 2코인, 다른 1코인 강공 위력 +1',()=>{
  for(const kind of ['long','gun']){
    const c=cx.normalAttackCards(kind)[2];
    assert.deepEqual([c.a,c.normalCoins,c.normalCp,c.removedCoins,c.normalMul,c.hitBonus],kind==='long'?[12,1,5,0,1.3,5]:[8,2,6,0,1.3,0]);
    assert.equal(cx.normalAttackCards(kind,{ego:true})[2].normalCp,12);
  }
  assert.equal(cx.normalAttackCards('fist')[2].normalCoins,2);
  assert.equal(cx.normalAttackCards('fist')[2].normalCp,4);
  for(const [kind,cp] of Object.entries({none:11,great:10,blunt:11,tool:15,lance:13,axe:13,stiletto:11,scythe:13})){
    const c=cx.normalAttackCards(kind)[2];
    assert.deepEqual([c.normalCoins,c.normalCp],[1,cp],kind);
    assert.equal(cx.normalAttackCards(kind,{unique:true})[2].normalCp,cp-1);
  }
  assert.equal(cx.normalAttackCards('lance',undefined,false)[2].normalCp,12);
  assert.equal(cx.normalAttackCards('great')[0].normalCp,4);
});
test('위험 등급 보정 후 공격 카드의 최대 합과 코인 수를 보존한다',()=>{
  const abs=vm.runInContext(section('const ABNOS = [','\n];')+'\n];ABNOS',cx);
  const finish=vm.runInContext('(AB,foeSkill)=>{'+section('const normalized=Boolean(ABNO_CLASH_LIMITS','const fb=foeLivePow()')+'return foeSkill}',cx);
  let count=0,four=0;
  for(const a of abs){
    const limits=vm.runInContext('ABNO_CLASH_LIMITS',cx)[a.risk];
    if(!limits||a.noFight)continue;
    for(const c of a.cards||[]){
      if(c.def)continue;
      const sk=finish(a,cx.abnormalityClashSkill(cx.clashCardSkill(c),c,a.risk));
      assert.ok(sk.base+sk.coins*sk.cp<=limits[1],c.n);
      if(sk.coins===4)four++;
      count++;
    }
  }
  assert.ok(count>=99 && four>=2);
  assert.equal(finish(null,{coins:4,cp:2}).coins,3);
});
test('양측 일반 출혈 감소, 혈우병 유지, 침잠 및 진동 부여 턴 예외 유지',()=>{
  const party=[{}],foe={};
  const end=vm.runInContext('(party,foe,heldFoe)=>{'+section('keywordDecay(foe,heldFoe);','hanaMarkDecay(foe)')+'}',cx);
  for(let i=0;i<5;i++){
    for(const x of [...party,foe]){
      for(const key of ['bleed','sink','tremor'])cx.keywordAdd(x,key,3);
      assert.equal(x.bleed,3);
    }
    end(party,foe,null);
    for(const x of [...party,foe])assert.deepEqual([x.bleed,x.sink,x.tremor],[0,3*(i+1),3*(i+1)]);
  }
  foe.bleed=6;end(party,foe,['bleed']);assert.equal(foe.bleed,6);
});
test('귀환 횟수를 보존하면서 6회 이후 두 번마다 위력 증가',()=>{
  assert.deepEqual([1,5,6,7,8,9,10,20].map(cx.forgottenCoinBonus),[1,5,6,6,7,7,8,13]);
});
