import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

test('개화 추천은 사용 기록을 고정하고 외형에 공방 능력치를 복사하지 않는다',()=>{
  const studio=readFileSync(new URL('../public/bloom-studio.js',import.meta.url),'utf8');
  const m={kind:'blade',chain:{intent:{profile:'11234'}}};
  const f={patternUse:{bow:9},ego:{}};
  const ctx={f,WEAPON_KINDS:{blade:{n:'검',vars:['환도']},gun:{n:'총',vars:['장총']}},
    SHOP:[{slot:'weapon',wtype:'gun',name:'활',id:'bow',power:99}],
    weaponSpecOf:()=>({kind:'gun',v:2,len:1,wid:1}),defaultSpec:kind=>({kind,len:1,wid:1}),
    WeaponArts:{choices:{finish:{},pigment:{}},colors:{}},BloomIntent:{},
    EgoMemory:{ensure:()=>m,automatic:()=>({})}};
  const api=vm.runInNewContext(studio+';BloomStudio',ctx);
  assert.equal(api.models().size,3);
  const art=api.proposal(f);
  assert.equal(art.model,'bow');
  assert.equal(art.finish,'line');
  f.patternUse['blade-0']=200;
  assert.equal(api.proposal(f).model,'bow');
  const spec=api.visual({kind:'blade',egoArt:art});
  assert.equal(spec.kind,'gun');
  assert.equal(spec.power,undefined);
  assert.equal(api.visual({kind:'blade',egoArt:{model:'missing'}}).kind,'blade');
});
