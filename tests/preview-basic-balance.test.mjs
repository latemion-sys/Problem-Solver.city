import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
const line=key=>{
  const text=html.split('\n').find(l=>l.trim().startsWith(key));
  assert.ok(text,key);
  return text;
};
const block=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const ctx=vm.createContext({bloodBaseStat:(f,k)=>f[k],clamp:(n,a,b)=>Math.min(b,Math.max(a,n))});
const {hit,guard,post}=vm.runInContext([
  line('const egoGuardCut='),line('const statStep ='),line('const statGuardMinus ='),line('const statClashCoinPlus ='),
  block('const BASIC_GUARD_CAP','function clashStatSkill'),
  block('function recoverCombatSpirit','function canResolveAction'),
  'const skillOf=c=>({base:c.a,cp:c.normalCp});',
  line('const basicTrainingSkill='),
  `({hit:basicTrainingSkill,guard(me,dmg,si,T){
    const hvNote=[];
    ${block('if(si===1 || T?.def){','if(dmg>0 && !(AB')}
    return dmg;
  },post(me,si){
    const tNote=[];
    ${line('if(si===0 && me.hp>0)tNote.push')}
    return me.sp;
  }})`
].join('\n'),ctx);
test('일반 가드는 민첩과 방어구 감소 합계 최대 8, 방어 기술과 재장전은 별도',()=>{
  const me={f:{agi:20,ego:{type:'both'}}};
  assert.equal(guard(me,20,1),13);
  me.f.agi=50;
  assert.equal(guard(me,20,1),12);
  assert.equal(guard(me,5,1),0);
  assert.equal(guard(me,20,8,{def:true}),7);
  for(const id of [0,2,3,6,7])assert.equal(guard(me,20,id),20);
});
test('약공 후 생존 시 정신력 회복, 상한 45, 다른 행동은 제외',()=>{
  for(const [hp,sp,id,expected] of [[1,-45,0,-42],[20,44,0,45],[0,1,0,1],[20,7,6,7],[20,3,7,3]])
    assert.equal(post({hp,sp},id),expected);
});
test('강공에만 재주 15마다 기본 위력 1, 훈련 보정과 별개',()=>{
  for(const tec of [0,14,15,29,30,45,60]){
    for(const normalRole of ['약공','보통 공격','강공']){
      const actual=hit({f:{tec,hanaTraining:{base:2,cp:1}}},{a:8,normalCp:4,normalRole,removedCoins:1});
      assert.equal(actual.base,11+(normalRole==='강공'?Math.floor(tec/15):0));
      assert.equal(actual.cp,5);
    }
  }
});
