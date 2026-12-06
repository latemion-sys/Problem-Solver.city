import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read=path=>readFileSync(new URL('../public/'+path,import.meta.url),'utf8');
const html=read('preview.html');
const path='abnormality-management-preview/';
const battle=read(path+'battle.js');
const scripts=['data','engine'].map(name=>read(path+name+'.js')).join('\n')+battle+
  html.slice(html.indexOf('function ruinsWorkBase('),html.indexOf('function ruinsInjury('));
const keys=['str','agi','tec','wil'];
function fixture(id,plan,{wins=true,people=3}={}){
  const lost=[],entered=[],alerts=[],codex=[];
  const stats=[{str:140,agi:80,tec:125,wil:100},{str:100,agi:130,tec:100,wil:140},{str:95,agi:90,tec:90,wil:85}];
  const team=Array.from({length:people},(_,i)=>({id:i+1,name:'해결사 '+(i+1),stats:stats[i],hp:100,hpMax:100,mp:70,mpMax:100}));
  const originals=team.slice();
  let a;
  const env={S:{day:12,fixers:originals},Math:{...Math,max:Math.max,min:Math.min,round:Math.round,floor:Math.floor,random:()=>1},esc:String,
    WORKS:keys.map(k=>({k,n:k})),WORK_LEVEL:['보통'],WORK_PCT:{보통:50},WORK_GAIN:{보통:20},
    clamp:(v,min,max)=>Math.min(max,Math.max(min,v)),power:(f,attrs)=>f.stats[attrs[0]],aGear:()=>null,abnoOf:()=>a,
    toast:()=>{},codexMeet:()=>1,codexNote:(...args)=>codex.push(args),
    awardAbnoCompletion:()=>{},alertBox:async t=>alerts.push(t),
    modal:async (title,_,options)=>{
      const [choice,roll]=plan.shift()||[false,1];
      env.Math.random=()=>roll;
      if(title==="투입구로 향하는 해결사")return choice;
      return options.find(o=>o.v===choice||o.v?.k===choice)?.v;
    },
    abnoLose:async(f,kind)=>lost.push([f.id,kind]),
    mgCombat:async({q,team})=>{entered.push({q,team:[...team]});return {win:wins,battle:[]};}
  };
  const api=vm.runInNewContext(scripts+';({ruinsAbnormality,data:PreviewAbnoData,engine:PreviewManagement,combat:PreviewRuinsCombat})',env);
  a={id,vid:id,n:api.data[id].name,look:'격리실의 징후',ctr:api.data[id].ctr,ruinsWork:{},noFight:api.data[id]['구분'].includes('비탈출형'),pref:{}};
  const q={req:100,foe:a.n};
  return {...api,env,entered,lost,alerts,codex,team,originals,run:()=>api.ruinsAbnormality(q,team)};
}

test('노래하는 기계: 매혹 → 동료 의지 구출 또는 단독 저항 → 생존·사망',async()=>{
  const saved=fixture('ruin-singmachine',[['str',0],[true,0],[false,1]]);
  await saved.run();
  assert.ok(saved.alerts.includes('투입 저지'));
  assert.deepEqual(saved.lost,[]);
  assert.equal(saved.entered.length,0);
  const lost=fixture('ruin-singmachine',[['str',0],[true,1]],{people:1});
  assert.equal((await lost.run()).win,false);
  assert.deepEqual(lost.lost,[[1,'사망']]);
  assert.equal(lost.entered.length,0);
});

test('웰치어스: 첫 보라색 캔은 회복, 다음 음용 후 수면과 귀환 대상 등록',()=>{
  const {engine}=fixture('wellcheers',[]);
  const G={bench:[],out:{}}, a={id:1,hp:70,mp:70,hpMax:100,mpMax:100},b={...a,id:2};
  assert.equal(engine.drinkSoda(G,a,'포도').sleep,false);
  assert.equal(a.hp,78);
  assert.equal(a.mp,78);
  assert.equal(engine.drinkSoda(G,b,'포도').sleep,true);
  assert.equal(G.bench[0],2);
  assert.equal(G.out.lakeSleepers[0],b);
  assert.equal(b.hp,70);
});

test('늑대: 삼킴 → 구조용 근력 작업 또는 제압 → 구출·실종',async()=>{
  const rescued=fixture('ruin-badwolf',[['agi',1],['str',0],[false,1]]);
  await rescued.run();
  assert.equal(rescued.entered.length,0);
  assert.deepEqual(rescued.lost,[]);
  for(const win of [true,false]){
    const run=fixture('ruin-badwolf',[['str',1],['agi',1]],{wins:win});
    assert.equal((await run.run()).win,win);
    assert.deepEqual(run.entered[0].team.map(f=>f.id),[3]);
    assert.deepEqual(run.lost,win?[]:[[1,'실종'],[2,'실종']]);
  }
  const solo=fixture('ruin-badwolf',[['agi',1]],{people:1});
  assert.equal((await solo.run()).win,false);
  assert.deepEqual(solo.lost,[[1,'실종']]);
  assert.equal(solo.entered.length,0);
});

test('여왕벌: 작업 포자 → 일벌 제압 → 대응 성공과 포자 실패 피해',async()=>{
  const f=fixture('ruin-queenbee',[['str',1],['agi',1]]);
  await f.run();
  const {q,team}=f.entered[0];
  assert.equal(q.foe,'여왕벌의 일벌');
  const state=q.previewRuins;
  assert.equal(state.spores[1],2);
  assert.equal(state.spores[3],1);
  const party=team.map(f=>({f,hp:100,max:100,name:f.name}));
  assert.equal(f.combat.respond('ruin-queenbee',state,party[0],party),true);
  f.combat.turnEnd('ruin-queenbee',state,{hp:60,max:100},party,party[0],2,[]);
  assert.equal(party[0].hp,95);
  f.combat.turnEnd('ruin-queenbee',state,{hp:60,max:100},party,party[0],5,[]);
  assert.equal(state.spores[1],2);
  assert.equal(party[0].hp,85);
  const foe={hp:60,max:100};
  party[0].hp=5;
  f.combat.turnEnd('ruin-queenbee',state,foe,party,party[1],6,[]);
  assert.equal(party[0].death,'spores');
  assert.equal(foe.hp,80);
  f.combat.turnEnd('ruin-queenbee',state,foe,party,party[1],7,[]);
  assert.equal(foe.hp,80);
  assert.equal(team[0].ab?.spores,undefined);
});

test('녹아내리는 사랑: 표식·감염 누적 → 전투 제외 → 승리·실종 정산',async()=>{
  for(const win of [true,false]){
    const f=fixture('ruin-meltinglove',[['str',0],['agi',1],['tec',0],['agi',1]],{wins:win});
    assert.equal((await f.run()).win,win);
    assert.equal(f.originals[0].mp,80);
    const entry=f.entered[0];
    assert.equal(entry.q.previewRuins.infection[2],2);
    assert.deepEqual(entry.team.map(f=>f.id),[1,3]);
    assert.deepEqual(f.lost,win?[]:[[2,'실종']]);
  }
});

test('폐쇄 지부 자동 작업자는 능력치보다 개체별 작업 자격을 먼저 확인한다',()=>{
  const {engine,team}=fixture('ruin-smilingmountain',[]);
  const [a,b,c]=team;
  a.hp=90;
  const actors=(id,k,state={})=>Array.from(engine.ruinsWorkActors(id,state,team,k,(f,key)=>f.stats[key],100));
  assert.deepEqual(actors('ruin-smilingmountain','str'),[b,c]);
  assert.deepEqual(actors('ruin-meltinglove','tec',{marked:b.id}),[b]);
  assert.deepEqual(actors('ruin-meltinglove','wil',{marked:b.id}),[a,c]);
  assert.deepEqual(actors('ruin-singmachine','tec'),[b,c]);
  assert.deepEqual(actors('ruin-cyclopsvillage','tec',{target:b.id}),[a,c]);
  assert.deepEqual(actors('ruin-cyclopsvillage','wil',{target:b.id}),[b]);
  a.ab={giftMark:true};
  assert.deepEqual(Array.from(engine.ruinsWorkActors('ruin-queenbee',{},team,'tec',(f,k)=>f.stats[k],100,12)),[b,c]);
});

test('약공·보통 공격으로 요구된 합에서만 상대 기본 위력이 3 낮아진다',()=>{
  const modify=vm.runInNewContext(battle+';previewAbnoClashSkill');
  const original={name:'환상체 공격',base:15,cp:4,coins:3};
  for(const response of [0,6]){
    const adjusted=modify(original,response,response);
    assert.equal(adjusted.base,12);
    assert.equal(adjusted.cp,4);
    assert.equal(adjusted.coins,3);
    assert.equal(original.base,15);
  }
  for(const [selected,required] of [[0,null],[6,null],[0,6],[6,0],[1,1],[7,7],[2,0]]){
    assert.equal(modify(original,selected,required),original);
  }
});

test('폐지부 비탈출형 관리 실패는 피해·실종 처리 후 우회로 정산된다',async()=>{
  for(const [id,hp,mp,missing] of [
    ['ruin-laetitia',90,70,false],
    ['ruin-cyclopsvillage',60,40,false],
    ['ruin-hiddenvortex',55,70,true],
    ['ruin-typhondragon',55,25,false],
  ]){
    const f=fixture(id,[['str',1],['str',1]]);
    const result=await f.run();
    assert.equal(result.win,false,id);
    assert.equal(result.bypassed,true,id);
    assert.equal(f.entered.length,0,id);
    assert.deepEqual(f.lost,missing?[[1,'실종']]:[],id);
    assert.equal(f.originals[0].hp,hp,id);
    assert.equal(f.originals[0].mp,mp,id);
  }
});
