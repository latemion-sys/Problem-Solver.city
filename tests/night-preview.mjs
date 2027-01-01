import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
const src=html.slice(html.indexOf('const tankDescription='),html.indexOf('function mgCombat(ctx)'));
test('남겨진 액화통은 교대해도 3회까지만 회복하고 쓰러진 해결사를 살리지 않는다',()=>{
  const {equipTank,tickTank}=vm.runInNewContext(src+';({equipTank,tickTank})',{esc:s=>s});
  const party=[true,false,true].map(liquidTank=>({f:{liquidTank},max:100,hp:65,shownHp:65}));
  party.forEach(equipTank);
  assert.deepEqual(party.map(p=>p.max),[120,100,120]);
  party[2].hp=0;
  const holder=party[0],log=[];
  for(let i=0;i<6;i++){party.push(party.shift());party.forEach(p=>tickTank(p,log));}
  assert.equal(holder.hp,100);
  assert.equal(log.length,3);
  assert.equal(party[1].hp,65);
  assert.equal(party[2].hp,0);
  assert.ok(src.includes('해결사 교체 후에도 회복 횟수 초기화 불가'));
});
test('야간 의뢰 도주, 문 파괴, 생존 전리품 분기',async()=>{
  const team=[{hpMax:100,hp:100,mp:100,mpMax:100},{hpMax:100,hp:90,mp:100,mpMax:100}], state={};
  let choice=1;
  const event=vm.runInNewContext(src+';backstreetNight',{
    S:{day:21,fixers:team},Araya:{state:()=>state},ac(){},achCheck(){},
    addLog(){},teamPower:()=>10,esc:s=>s,checkCollapse:async()=>{},
    NightShift:{play:async()=>({choice,win:true,party:team.map((f,i)=>({f,hp:80,mp:65,death:i?"휩쓸림 초과":null}))})}
  });
  await event({id:2},team);
  assert.deepEqual(team.map(f=>f.exhaustedOn),[22,22]);
  choice=2;await event({id:3},team);
  assert.deepEqual(state,{rule:5,due:22,tabooEvent:3});
  choice=3;await event({id:4},team);
  assert.deepEqual(team.map(f=>f.liquidTank),[true,undefined]);
  assert.deepEqual(team.map(f=>[f.hp,f.mp]),[[80,65],[0,65]]);
});
const script=readFileSync(new URL('../public/night-shift/play.js',import.meta.url),'utf8');
const {formation,nightUnit,chanceFor,resolveAction,resolveTurn}=vm.runInNewContext(src+script.slice(script.indexOf('const W='),script.indexOf('function play('))+';({formation,nightUnit,chanceFor,resolveAction,resolveTurn})',{esc:s=>s});
test('세 턴마다 다른 공세가 나오며 대기 시간은 판정에 영향이 없다',()=>{
 for(const r of [0,.33,.99])assert.equal(new Set(formation(()=>r)).size,3);
 assert.doesNotMatch(script,/mgCombat\(|windowsFor|strike\(-1\)/);
 assert.doesNotMatch(script.slice(script.indexOf('function loop(')),/advance\(|strike\(/);
});
test('세 행동은 등급별 확률만 쓰며 체력과 정신력은 100에서 시작한다',()=>{
 [50,50,45,40,30,20,1,1,1,1].forEach((chance,grade)=>{
  assert.equal(chanceFor(grade),chance);
  for(let i=0;i<3;i++){
   const p=nightUnit({grade});
   assert.deepEqual([p.hp,p.mp,p.swept],[100,100,0]);
   assert.equal(resolveAction(p,i,(chance-.01)/100).ok,true);
   assert.equal(resolveAction(p,i,chance/100).ok,false);
  }
 });
});
test('행동별 성공·실패의 체력, 정신력, 기본 증가 포함 휩쓸림',()=>{
 [[0,0],[0,10],[-10,3],[-15,10],[5,5],[-10,9]].forEach(([v,s],i)=>{
  const p={...nightUnit({grade:1}),hp:60,mp:50,swept:21};
  resolveAction(p,i>>1,i%2);
  assert.deepEqual([p.hp,p.mp,p.swept],[60+v,50+v,21+s]);
 });
});
test('80 생존, 81 사망, 90 상한과 활력 소진은 턴 종료 회복보다 먼저 판정한다',()=>{
 for(const [old,expected] of [[71,80],[72,81],[80,89]]){
  const p={...nightUnit({grade:2}),swept:old};
  resolveAction(p,2,.99);
  assert.equal(p.swept,expected);assert.equal(!!p.death,expected>80);
 }
 const q={...nightUnit({grade:3}),swept:80};
 resolveAction(q,1,.99);assert.equal(q.swept,90);
 for(const stat of ['hp','mp']){
  const p={...nightUnit({grade:1,liquidTank:true}),[stat]:10};
  resolveAction(p,1,0);assert.ok(p.death);assert.equal(p[stat],0);
 }
});
test('출동 인원 모두 같은 행동을 등급에 따라 각각 판정하며 회복은 턴당 한 번이다',()=>{
 const a=nightUnit({grade:5,liquidTank:true}),b=nightUnit({grade:6});
 const results=resolveTurn([a,b],1,()=>.1);
 assert.deepEqual(Array.from(results,r=>r.ok),[true,false]);
 assert.deepEqual([a.swept,b.swept,a.tankTurns,a.hp,a.mp],[3,10,2,95,90]);
 b.swept=80;
 resolveTurn([a,b],0,()=>.9);
 assert.ok(b.death);
 assert.equal(resolveTurn([a,b],2,()=>0).length,1);
 assert.equal(b.hp,85);
 assert.equal(a.tankTurns,0);
 assert.doesNotMatch(script,/party\[active\]|findIndex|교대/);
});
test('버티기 연속 실패 시 두 사람 모두 9턴에 사망한다',()=>{
 const party=[nightUnit({grade:6}),nightUnit({grade:7})];
 for(let t=0;t<9;t++)resolveTurn(party,0,()=>.9);
 assert.ok(party.every(p=>p.swept===90&&p.death));
});
test('버티기는 기존 휩쓸림과 두 자원을 보전하고 실패 시 기본 증가만 받는다',()=>{
 const p={...nightUnit({grade:5}),hp:36,mp:8,swept:70};
 resolveAction(p,0,.19);
 assert.deepEqual([p.hp,p.mp,p.swept,p.nightHurt],[36,8,70,undefined]);
 resolveAction(p,0,.2);
 assert.deepEqual([p.hp,p.mp,p.swept,p.death],[36,8,80,undefined]);
 resolveAction(p,0,.99);
 assert.equal(p.swept,90);assert.ok(p.death);
});
test('뒷골목의 밤은 배경만 불러오고 턴 판정은 선택할 때만 진행한다',()=>{
 assert.deepEqual([...script.matchAll(/\/night-shift\/[\w.-]+\.webp/g)].map(m=>m[0]),['/night-shift/passage.webp']);
 const loop=script.slice(script.indexOf('function loop('));
 assert.doesNotMatch(loop,/resolveTurn\(|resolveAction\(|strike\(|\bn\+\+/);
 assert.match(script,/if\(mode!=='run'\)return;\s*mode='impact'/);
});
