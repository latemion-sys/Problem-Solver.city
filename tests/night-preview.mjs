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
test('세 방향의 대응 구간이 겹치거나 화면을 벗어나지 않는다',()=>{
 const script=readFileSync(new URL('../public/night-shift/play.js',import.meta.url),'utf8');
 const windows=vm.runInNewContext(src+script.slice(script.indexOf('function windowsFor'),script.indexOf('function play('))+';windowsFor');
 for(const agi of [0,25,100])for(const type of [0,1,2]){
  let end=0;
  for(const [l,r] of windows({f:{stats:{agi}}},type)){
   assert.ok(l>end&&r>l&&r<=1);
   end=r;
  }
 }
 assert.ok(!script.includes('mgCombat('));
});
