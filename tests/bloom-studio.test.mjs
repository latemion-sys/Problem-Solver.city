import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const studio=readFileSync(new URL('../public/bloom-workbench.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
test('형상 선택은 공방 능력치와 장식을 가져오지 않는다',()=>{
  const ctx={esc:String,WEAPON_KINDS:{blade:{n:'검',vars:['환도']},gun:{n:'총',vars:['장총']}},
    SHOP:[{slot:'weapon',wtype:'gun',name:'활',id:'bow',power:99,look:{formName:'활'}}],
    weaponSpecOf:g=>({id:g.id,kind:'gun',v:2,range:'bow',quality:0,glow:'#ffffff'}),defaultSpec:kind=>({kind,len:1,wid:1}),
    WeaponArts:{choices:{finish:{},pigment:{}},colors:{}},EgoMemory:{}};
  const api=vm.runInNewContext(studio+';BloomStudio',ctx);
  assert.equal(api.bases().length,3);
  assert.equal(api.base('bow').power,undefined);
  assert.equal(api.base('bow').glow,undefined);
  assert.equal(ctx.EgoMemory.art({ego:{}}).motif,'none');
  assert.equal(api.plain().finish,'none');
  assert.doesNotMatch(api.gallery(),/추천|행적|data-bloom/);
});
test('같은 상실이라도 행적에 따라 목소리와 응답이 달라진다',()=>{
  const run=vm.runInNewContext(html.slice(html.indexOf('function warmExchange'),html.indexOf('/* 대표 뒤틀림 엔딩:'))+';warmExchange',{josa:x=>x,HeartFx:{ahya:x=>x},givenName:x=>x});
  const f={name:'하늘',precious:{kind:'사람',text:'윤',lost:true}};
  const a=run({...f,life:{rescue:5}}),b=run({...f,life:{precision:5}});
  assert.match(a.lines.join(' '),/윤/);
  assert.notEqual(a.answer,b.answer);
  assert.notEqual(a.lines.at(-1),b.lines.at(-1));
});
