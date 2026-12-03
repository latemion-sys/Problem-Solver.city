import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const scripts=['data','engine'].map(name=>readFileSync(new URL(`../public/abnormality-management-preview/${name}.js`,import.meta.url),'utf8'));
const {data,engine}=vm.runInNewContext(scripts.join('\n')+';({data:PreviewAbnoData,engine:PreviewManagement})');

function trial(id,k){
  const worker={id:1,grade:7,hp:100,mp:100,hpMax:100,mpMax:100};
  const partner={...worker,id:2};
  const G={mood:20,ctr:data[id].ctr,max:data[id].ctr,turn:1,bench:[],out:{},frost:{},flowers:[],gaze:{},swallowed:[],kisses:{},spores:{},infection:{},sac:0};
  return {id,G,f:worker,k,prev:null,day:1,team:[worker,partner],sign:true,passed:true,repeat:false,req:100,stat:()=>100,armored:false,level:'보통',gain:14};
}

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
