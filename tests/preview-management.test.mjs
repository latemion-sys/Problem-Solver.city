import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const scripts=['data','engine'].map(name=>readFileSync(new URL(`../public/abnormality-management-preview/${name}.js`,import.meta.url),'utf8'));
const {data,engine,abnoFixerConditions,abnoWorkDanger}=vm.runInNewContext(
  scripts.join('\n')+';({data:PreviewAbnoData,engine:PreviewManagement,abnoFixerConditions,abnoWorkDanger})'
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
