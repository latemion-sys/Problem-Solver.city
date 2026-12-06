import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const scripts=['data','engine'].map(name=>readFileSync(new URL(`../public/abnormality-management-preview/${name}.js`,import.meta.url),'utf8'));
const {data,engine,abnoFixerConditions,abnoWorkDanger,noteAbnoDispatch,expireIdleAbnoEffects}=vm.runInNewContext(
  scripts.join('\n')+';({data:PreviewAbnoData,engine:PreviewManagement,abnoFixerConditions,abnoWorkDanger,noteAbnoDispatch,expireIdleAbnoEffects})'
);

test('해결사 카드에는 즉사 표식과 남은 피해가 표시되고 만료된 상태는 숨긴다',()=>{
  const fixer={ab:{feast:9,giftMark:true,flame:{lv:2},catDebt:20,catSplit:{left:9,days:2},echo:8,wing:{mate:2,until:10}}};
  const rows=Array.from(abnoFixerConditions(fixer,9,[{id:2,name:"유나"}]));
  assert.deepEqual(rows.filter(row=>row.fatal).map(row=>row.name),["요정의 축제","래티씨아의 선물","주황 용기의 불꽃"]);
  assert.ok(rows.some(row=>row.name==="고양이가 남긴 빚"&&row.detail.includes("20")));
  assert.ok(rows.some(row=>row.name==="고양이가 남긴 울음"&&row.detail.includes("2밤")));
  assert.ok(rows.some(row=>row.name==="비익조의 짝: 유나"));
  assert.ok(!rows.some(row=>row.name==="머릿속 울림"));
});

test('추가 즉사 경고는 작업과 표식이 실제 발동 조건을 만족할 때만 반환한다',()=>{
  const feast={ab:{feast:4}};
  assert.match(abnoWorkDanger(feast,4,"apple","wil"),/요정의 축제/);
  assert.equal(abnoWorkDanger(feast,5,"apple","wil"),"");
  assert.equal(abnoWorkDanger(feast,4,"fairy","wil"),"");
  assert.match(abnoWorkDanger(feast,4,"ruin-icequeen","wil",true),/요정의 축제/);
  const gift={ab:{giftMark:true}};
  assert.match(abnoWorkDanger(gift,4,"ruin-icequeen","tec",true),/래티씨아/);
  assert.equal(abnoWorkDanger(gift,4,"ruin-laetitia","tec",true),"");
  const flame={ab:{flame:{lv:1}}};
  assert.match(abnoWorkDanger(flame,4,"apple","tec"),/용기의 불꽃/);
  assert.equal(abnoWorkDanger(flame,4,"apple","str"),"");
  assert.equal(abnoWorkDanger(flame,4,"ruin-icequeen","tec",true),"");
});

function trial(id,k){
  const worker={id:1,grade:7,hp:100,mp:100,hpMax:100,mpMax:100};
  const partner={...worker,id:2};
  const G={mood:20,ctr:data[id].ctr,max:data[id].ctr,turn:1,bench:[],out:{},frost:{},flowers:[],gaze:{},swallowed:[],kisses:{},spores:{},infection:{},sac:0};
  return {id,G,f:worker,k,prev:null,day:1,team:[worker,partner],sign:true,passed:true,repeat:false,req:100,stat:()=>100,armored:false,level:'보통',gain:14};
}

test('거미봉오리에서 재주 기준 경계와 일반 실패, 즉사 경고가 일치한다',()=>{
  const passing={...trial('spiderbud','str'),stat:k=>k==='tec'?50:100};
  assert.equal(engine.fatalWorkWarning(passing),'');
  assert.equal(engine.step(passing).valid,true);
  assert.equal(passing.G.ctr,2);
  const missed=engine.step({...passing,k:'tec',passed:false});
  assert.equal(missed.fatal,'');
  assert.equal(passing.G.ctr,1);
  assert.equal(passing.f.hp,90);

  const below={...trial('spiderbud','tec'),stat:()=>49};
  assert.match(engine.fatalWorkWarning(below),/재주가 49.*50 미만/);
  assert.match(engine.step({...below,passed:false}).fatal,/고치/);
  const forbidden=trial('spiderbud','agi');
  assert.match(engine.fatalWorkWarning(forbidden),/민첩 행동.*즉사/);
  assert.match(engine.step(forbidden).fatal,/고치/);
});

test('포큐버스는 가시에 닿는 작업에만 즉사를 판정하고 고기 초롱은 민첩만 진전시킨다',()=>{
  const safe={...trial('porccubus','wil'),stat:()=>69};
  assert.equal(engine.fatalWorkWarning(safe),'');
  const rejected=engine.step(safe);
  assert.equal(rejected.valid,false);
  assert.equal(rejected.fatal,'');
  const risky={...trial('porccubus','str'),stat:()=>69};
  assert.match(engine.fatalWorkWarning(risky),/70.*성공하는 순간 즉사/);
  assert.match(engine.step(risky).fatal,/쾌감/);
  const lantern=trial('lantern','str');
  assert.equal(engine.step({...lantern,sign:false}).valid,false);
  assert.equal(lantern.G.ctr,0);
});

test('단독 기수와 테디는 적절한 행동으로 통제를 이어 갈 수 있다',()=>{
  const lance=trial('brokenlance','wil');
  lance.team=[lance.f];
  assert.equal(engine.step(lance).valid,true);
  assert.equal(lance.G.protege,lance.f.id);
  assert.equal(engine.step({...lance,prev:lance.f.id,repeat:true}).valid,true);
  const teddy=trial('teddy','tec');
  teddy.team=[teddy.f];
  assert.equal(engine.step(teddy).valid,true);
  assert.equal(engine.step({...teddy,k:'agi',prev:teddy.f.id}).valid,true);
  const repeat=engine.step({...teddy,prev:teddy.f.id,repeat:true});
  assert.equal(repeat.valid,false);
  assert.equal(repeat.fatal,'');
});

test('정답 확률 실패, 못의 금기, 피눈물 대상의 카운터 판정을 구분한다',()=>{
  const hat={...trial('ruin-witchhat','tec'),passed:false};
  assert.equal(engine.step(hat).valid,false);
  assert.equal(hat.G.lostWorker,undefined);
  engine.step({...hat,k:'agi'});
  assert.equal(hat.G.lostWorker,hat.f.id);

  const nothing={...trial('nothing','str'),passed:false};
  assert.equal(engine.step(nothing).fatal,'');
  assert.equal(nothing.G.ctr,1);
  assert.match(engine.step({...nothing,k:'tec',passed:true}).fatal,/가죽/);

  const star={...trial('bluestar','wil'),stat:k=>({tec:60,wil:70,agi:10})[k]};
  assert.equal(engine.step(star).valid,true);
  const nails=trial('nails','agi');
  nails.G.nail=2;
  assert.equal(engine.step(nails).valid,false);
  assert.equal(engine.step({...nails,k:'wil'}).valid,true);
  nails.G.nail=4;
  assert.equal(engine.step({...nails,k:'tec'}).valid,false);
  const blood=trial('bloodtear','wil');
  assert.equal(engine.step(blood).valid,true);
  engine.step({...blood,passed:false});
  assert.equal(blood.G.ctr,0);
});

test('래티씨아의 선물과 지속 효과는 조우당 대표 작업자 한 명에게 남긴다',()=>{
  for(const [id,k,key] of [
    ['ruin-laetitia','str','giftMark'],['armor','wil','flame'],
    ['fairy','str','feast'],['porccubus','tec','prick'],['confession','tec','mark'],
  ]){
    const c=trial(id,k);
    const other=c.team[1];
    engine.step(c);
    engine.step({...c,f:other,prev:c.f.id});
    assert.ok(c.f.ab?.[key],id);
    assert.equal(other.ab?.[key],undefined,id);
    assert.equal(c.G.out.primaryWorker,c.f.id);
  }
  const c=trial('ruin-laetitia','str');
  engine.step(c);
  engine.step({...c,k:'tec'});
  engine.step({...c,f:c.team[1]});
  assert.equal(c.f.ab.giftMark,undefined);
  assert.equal(c.team[1].ab?.giftMark,undefined);
});

test('환상체 미출동 사흘은 각자 계산하고 출동하면 유예를 갱신한다',()=>{
  const worker={ab:{giftMark:true,flame:{lv:2},metRedRidingHood:9}};
  const mate={ab:{mark:{until:18}}};
  noteAbnoDispatch([worker,mate],10);
  assert.equal(expireIdleAbnoEffects(worker,12),false);
  noteAbnoDispatch([mate],13);
  assert.equal(expireIdleAbnoEffects(worker,13),true);
  assert.equal(worker.ab.giftMark,undefined);
  assert.equal(worker.ab.flame,undefined);
  assert.equal(worker.ab.metRedRidingHood,9);
  assert.equal(expireIdleAbnoEffects(mate,13),false);
  assert.equal(expireIdleAbnoEffects(mate,16),true);
  const oldSave={ab:{giftMark:true}};
  assert.equal(expireIdleAbnoEffects(oldSave,100),false);
  assert.equal(expireIdleAbnoEffects(oldSave,102),true);
});

test('벽을 보는 여인은 재주 연속 행동에서만 비명을 지르고, 담당자 교대는 연속을 끊지 않는다',()=>{
  const c={...trial('wall','tec'),stat:()=>1};
  assert.equal(engine.step(c).valid,true);
  assert.equal(c.G.ctr,c.G.max);
  assert.equal(c.f.mp,100);
  assert.equal(engine.step({...c,k:'agi',passed:false}).valid,false);
  assert.equal(c.G.ctr,c.G.max);
  assert.equal(c.f.mp,100);
  assert.equal(engine.step(c).valid,true);
  const next=engine.step({...c,f:c.team[1],repeat:true,passed:false,sign:false});
  assert.equal(next.wallScream,true);
  assert.equal(next.valid,false);
  assert.equal(c.G.ctr,0);
});

test('차원굴절변이체는 민첩·재주 세 번 성공으로 네 번째 작업 전에 통제된다',()=>{
  const c=trial('ruin-refraction','agi');
  for(const k of ['tec','agi','tec']){
    assert.equal(engine.step({...c,k}).valid,true);
    c.G.turn++;
  }
  assert.equal(c.G.mood,100);
  assert.equal(c.G.ctr,c.G.max);
});

test('74종은 작업 종류와 성공·실패 및 징후 상태를 모두 판정한다',()=>{
  assert.equal(Object.keys(data).length,74);
  assert.deepEqual(Object.keys(engine.rules).sort(),Object.keys(data).sort());
  for(const id of Object.keys(data)){
    for(const key of ['str','agi','tec','wil']){
      for(const passed of [true,false]){
        for(const sign of [true,false]){
          const ctx={...trial(id,key),passed,sign};
          const result=engine.step(ctx);
          assert.equal(typeof result.valid,'boolean',id);
          assert.ok(ctx.G.ctr>=0&&ctx.G.ctr<=data[id].ctr,id);
          assert.ok(ctx.G.mood>=0&&ctx.G.mood<=100,id);
          if(!passed)assert.equal(result.valid,false,id);
          for(const f of ctx.team)assert.ok(f.hp>=0&&f.hp<=100&&f.mp>=0&&f.mp<=100,id);
        }
      }
    }
  }
});

test('마녀모자와 소용돌이는 순차 작업 후 통제 기준에 도달한다',()=>{
  const hat=trial('ruin-witchhat','tec');
  assert.equal(engine.step(hat).valid,true);
  assert.equal(hat.G.exitAligned,true);
  assert.ok(hat.G.mood<100);
  assert.equal(engine.step({...hat,k:'agi'}).valid,true);
  assert.equal(hat.G.mood,100);
  const vortex=trial('ruin-hiddenvortex','str');
  assert.equal(engine.step(vortex).valid,true);
  vortex.G.turn++;
  assert.equal(engine.step({...vortex,k:'agi'}).valid,true);
  assert.equal(vortex.G.mood,100);
});

test('샤덴프로이데는 금지 작업이 성공해도 카운터를 한 번만 내린다',()=>{
  const ctx=trial('ruin-schaden','str');
  assert.equal(engine.step(ctx).valid,false);
  assert.equal(ctx.G.ctr,data[ctx.id].ctr-1);
  assert.equal(ctx.f.hp,92);
});
