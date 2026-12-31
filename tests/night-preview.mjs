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
  const team=[{hpMax:100,hp:100},{hpMax:100,hp:90}], state={};
  let choice=1;
  const event=vm.runInNewContext(src+';backstreetNight',{
    S:{day:21,fixers:team},Araya:{state:()=>state},ac(){},achCheck(){},
    addLog(){},teamPower:()=>10,esc:s=>s,checkCollapse:async()=>{},
    NightShift:{play:async()=>({choice,win:true,party:team.map((f,i)=>({f,hp:i?0:80,max:100}))})}
  });
  await event({id:2},team);
  assert.deepEqual(team.map(f=>f.exhaustedOn),[22,22]);
  choice=2;await event({id:3},team);
  assert.deepEqual(state,{rule:5,due:22,tabooEvent:3});
  choice=3;await event({id:4},team);
  assert.deepEqual(team.map(f=>f.liquidTank),[true,undefined]);
});
test('휩쓸림은 개인별로 유지되고 회피 실패로 5를 넘겨도 사망한다',()=>{
  const {nightShift,nightVitals,nightEvasion}=vm.runInNewContext(src+';({nightShift,nightVitals,nightEvasion})');
  const a={hp:100,f:{stats:{agi:22}}}, b={hp:100};
  [a,b].forEach(nightVitals);
  assert.equal(nightEvasion(a),57);
  assert.equal(nightShift(a,'evade',false),2);
  assert.equal(nightShift(b,'attack',true),0);
  assert.equal(nightShift(a,'guard',true),2);
  assert.equal(nightShift(a,'evade',true),1);
  assert.equal(nightShift(a,'guard',false),2);
  assert.equal(nightShift(a,'evade',false),4);
  assert.equal(nightShift(a,'evade',false),5);
  assert.equal(a.hp,0);
  assert.equal(b.hp,100);
  b.hp--; b.hp++;
  assert.ok(b.nightHurt);
});
const script=readFileSync(new URL('../public/night-shift/play.js',import.meta.url),'utf8');
const rules=vm.runInNewContext(src+script.slice(script.indexOf('const W='),script.indexOf('function play('))+';({formation,optionsFor,resolveTurn})',{esc:s=>s});
const unit=()=>({hp:105,max:105,swept:0,f:{stats:{str:10,agi:10,tec:10}}});
test('공세는 세 턴 동안 중복되지 않으며 대기 시간으로 판정하지 않는다',()=>{
 for(const r of [0,.33,.99])assert.equal(new Set(rules.formation(()=>r)).size,3);
 assert.doesNotMatch(script,/mgCombat\(|windowsFor|strike\(-1\)/);
 assert.doesNotMatch(script.slice(script.indexOf('function loop(')),/advance\(|strike\(/);
});
test('교대 후에도 엄호와 연속 선택 보정이 표시된 확률대로 적용된다',()=>{
 const a=unit(),b=unit(),party=[a,b];
 const guard=rules.optionsFor(a,0,0,false,-1)[0];
 const {cover}=rules.resolveTurn(party,a,0,guard,0);
 assert.equal(cover,true);
 const before=rules.optionsFor(b,3,0,false,-1);
 const after=rules.optionsFor(b,3,0,cover,0);
 assert.deepEqual(Array.from(after,(v,i)=>v.chance-before[i].chance),[-20,12,12]);
 assert.equal(rules.resolveTurn(party,b,2,after[2],.99).ok,false);
 assert.equal(b.hp,105-after[2].damage);assert.equal(b.swept,2);assert.equal(a.swept,0);
 rules.resolveTurn(party,b,1,after[1],0);
 assert.equal(b.swept,1);
});
test('세 대응 모두 상황에 따라 가장 높은 성공률을 갖는다',()=>{
 for(let wave=0;wave<3;wave++)for(let type=0;type<3;type++){
  const values=rules.optionsFor(unit(),type,wave,false,-1).map(o=>o.chance);
  assert.equal(values.indexOf(Math.max(...values)),type);
 }
});
