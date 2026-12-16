import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const source=readFileSync(new URL("../public/araya-preview.js",import.meta.url),"utf8");
function run(){
  const f={id:1,name:"대표",isLeader:true,hp:100,hpMax:100,gear:{},stats:{str:15}};
  const S={day:1,fixers:[f,{...f,id:2,isLeader:false,name:"동료",gear:{}}]};
  const battles=[],choices=[];
  const math=Object.create(Math);math.random=()=>.01;
  const ctx=vm.createContext({S,window:{scrollTo(){}},playScene:async()=>{},Image:class{},Math:math,save(){},render(){},addLog(){},jo:n=>n,esc:n=>n,
    ATTRS:["str"],ATTR_NAME:{str:"근력"},wGear:p=>p.gear.weapon,syncStatVitals(){},
    rnd:(l,h)=>h,modal:async()=>choices.shift(),confirmBox:async()=>true,
    relicItem:(r,p,seal)=>({id:"relic-"+r.id,seal,bound:p.id}),egoOccupies:()=>false,
    equipStoredEquipment:(s,p,i)=>{p.gear.weapon=s.inventory.splice(i,1)[0]},
    mgCombat:async ctx=>{
      battles.push(ctx);
      return {win:true,battle:ctx.team.map(f=>({f,hp:100-10*ctx.idx,sp:10-ctx.idx}))};
    }});
  const a=vm.runInContext(source+"\nAraya",ctx);
  return {a,S,f,battles,choices,math};
}
test("거절 누적과 소지 동료 귀속, 5% 조우, 20% 드롭, 30일 뒤 재등장",async()=>{
  const {a,S,choices,battles,math}=run();
  for(const k of ["ring","index","thumb","index"])a.refuse(k);
  assert.ok(!a.state().letter);
  a.refuse("middle");assert.ok(a.state().letter);
  choices.push(1);math.random=()=>.05;await a.dawn();
  assert.equal(a.member().id,2);assert.equal(battles.length,0);
  math.random=()=>.049;S.day++;await a.dawn();
  assert.equal(battles.length,1);assert.equal(a.member().gear.weapon.bound,2);
  assert.equal(a.state().returnDay,32);
  S.day=31;await a.dawn();assert.equal(battles.length,1);
  S.day++;math.random=()=>.2;await a.dawn();await a.dawn();
  assert.equal(battles.length,2);assert.equal(S.inventory.length,0);
});
test("금기 위반 후 3일째 4연전, 생명력과 정신력 이월",async()=>{
  const {a,S,battles,choices}=run();
  choices.push(true);await a.incident({kind:"호위"});S.day=3;await a.dawn();
  assert.equal(battles.length,0);S.day++;await a.dawn();
  assert.deepEqual(battles.map(b=>b.q.grade),[6,4,2,1]);
  assert.ok(battles[3].q.foeShin);assert.equal(battles[3].previousBattle[0].hp,70);
  assert.equal(battles[3].previousBattle[0].sp,7);assert.ok(!a.state().due);
});
test("검집 봉인, 무아 상한, 능력치 소모 및 취소",async()=>{
  const {f,a,choices}=run(),me={f};
  a.grant(f,1);
  for(let i=0;i<3;i++)a.gain(me,i);
  assert.equal(me.mua,12);assert.equal(a.damage(me),5);
  for(let i=0;i<8;i++)a.gain(me,2);
  assert.equal(me.mua,40);assert.equal(a.damage(me),20);
  assert.equal(await a.pay(me),false);f.gear.weapon.seal=0;
  choices.push(false,"str");assert.equal(await a.pay(me),false);
  assert.equal(me.mua,40);assert.equal(await a.pay(me),true);
  assert.equal(f.stats.str,12);assert.equal(a.cost(f),4);assert.equal(me.mua,0);assert.equal(await a.pay(me),false);
});
test("의뢰에서 3% 미만만 발동하고 고발·동일 의뢰 재시도·출동 대기 중에는 위반이 추가되지 않는다",async()=>{
  const {a,math,choices}=run();
  math.random=()=>.03;choices.push(false,true);
  await a.incident({kind:"일반"});assert.equal(choices.length,2);
  math.random=()=>.029;const q={kind:"수색"};
  await a.incident(q);assert.equal(choices.length,1);assert.equal(a.state().due,undefined);
  await a.incident(q);assert.equal(choices.length,1);
  await a.incident({kind:"호위"});assert.equal(a.state().due,4);
  choices.push(true);await a.incident({kind:"일반"});assert.equal(choices.length,1);
});
test("천지인살 소모량은 개인별 3~10, 저장과 장비 전환 후에도 유지",async()=>{
  const {a,f,S,choices}=run();a.grant(f,0);f.stats.str=100;
  for(const n of [3,4,5,6,7,8,9,10,10,10]){
    const me={f:JSON.parse(JSON.stringify(f)),mua:40};const before=f.stats.str;
    choices.push("str");assert.equal(await a.pay(me),true);
    Object.assign(f,me.f);
    assert.equal(before-f.stats.str,n);assert.equal(a.cost(S.fixers[1]),3);
    f.gear.weapon={...f.gear.weapon};
  }
});
