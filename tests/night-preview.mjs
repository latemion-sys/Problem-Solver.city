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
const {route,formation,nightUnit,chanceFor,resolveAction,resolveTurn,outcome,dangerLevel,crossing,nightScene}=vm.runInNewContext(src+script.slice(script.indexOf('const W='),script.indexOf('function play('))+';({route,formation,nightUnit,chanceFor,resolveAction,resolveTurn,outcome,dangerLevel,crossing,nightScene})',{esc:s=>s});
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
test('각 파도의 추가 휩쓸림은 세 행동의 성공과 실패에 한 번씩 적용된다',()=>{
 for(let wave=0;wave<3;wave++)for(const [i,pair] of [[0,[0,10]],[1,[3,10]],[2,[5,9]]]){
  for(const [fail,base] of pair.entries()){
   const p=nightUnit({grade:1});
   resolveTurn([p],i,()=>fail?.99:0,wave);
   assert.equal(p.swept,base+wave*3);
   assert.equal(outcome(i,!fail,wave).sweep,p.swept);
  }
 }
});
test('3파에 걸친 버티기 성공은 27, 실패는 7턴에 85로 사망',()=>{
 for(const success of [true,false]){
  const p=nightUnit({grade:5});
  for(let i=0;i<9;i++)resolveTurn([p],0,()=>success?0:.99,Math.floor(i/3));
  assert.equal(p.swept,success?27:85);
  assert.equal(!!p.death,!success);
 }
});
test('생존자의 휩쓸림 최대치로 장면을 선택하고 지난 경계의 대사는 반복하지 않는다',()=>{
 assert.equal(dangerLevel([{swept:89,death:'휩쓸림 초과'},{swept:40},{swept:24}]),40);
 for(const mark of [20,40,60,75,80]){
  const results=[{before:mark-1,p:{swept:mark}}];
  assert.equal(crossing(results)[0],mark);
  assert.equal(crossing(results,mark),undefined);
 }
 for(const [wave,marks] of [[1,[0,20]],[2,[9,20,40,60]],[3,[27,40,60,75,80]]]){
  assert.equal(new Set(marks.map(v=>JSON.stringify(nightScene(wave,v,false)))).size,marks.length);
 }
 assert.notDeepEqual(nightScene(3,80,true),nightScene(3,80,false));
 assert.ok(nightScene(2,60,false)[1][2]);
 assert.ok(!nightScene(2,39,false)[1][2]);
});
test('경로 봉쇄는 그 파도에만 유지되며 예고한 변화량대로 판정한다',()=>{
 const plan=[0,1,2];
 assert.equal(route(plan,0,0,-1,true).delta,-7);
 assert.equal(route(plan,1,1,-1,true).delta,-5);
 assert.equal(route(plan,2,2,-1,true).closed,-1);
 assert.equal(route(plan,1,0,0,false),null);
 assert.equal(route(plan,1,2,0,true).delta,6);
 for(let wave=0;wave<3;wave++)for(let turn=0;turn<3;turn++)for(let i=0;i<3;i++){
  for(const seal of [true,false])for(const ok of [true,false]){
   const p=nightUnit({grade:5}),{delta,closed}=route(plan,turn,i,-1,seal);
   resolveTurn([p],i,()=>ok?0:.9,wave,delta);
   assert.equal(p.swept,outcome(i,ok,wave,delta).sweep);
   assert.equal(closed,seal&&turn<2?i:-1);
  }
 }
});
