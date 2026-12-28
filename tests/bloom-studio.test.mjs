import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
const studio=html.split('<script id="bloom-workbench">')[1].split('</script>')[0];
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
test('따스한 목소리는 원래 순서로 상실과 행적 한 건, 성격 대사를 재생한다',()=>{
  const ctx={HeartFx:{ahya:x=>x},givenName:x=>x,pick:a=>a[0],josa:x=>x};
  const run=vm.runInNewContext(html.slice(html.indexOf('const CARMEN_LOST ='),html.indexOf('/* 대표 뒤틀림 엔딩:'))+';carmenLines',ctx);
  const f={name:'하늘',personality:'헌신',precious:{kind:'사람',text:'윤',lost:true}};
  const a=run({...f,life:{grief:1,heavy:3}}),b=run({...f,life:{heavy:3}});
  assert.equal(a.length,7);
  assert.match(a[1],/윤/);
  assert.notEqual(a[2],b[2]);
  assert.equal(a[3],b[3]);
  assert.equal(run({name:'하늘'}).length,5);
  assert.match(html,/await HeartFx\.voice\(f\);\s+await HeartFx\.bloom\(f,!!f\.ego\?\.unstable\)/);
});
test('미리보기 적용은 대표의 장비를 바꾸고 실제 허수아비 전투로 연결한다',()=>{
  assert.doesNotMatch(studio,/시험 마치기/);
  assert.match(studio,/f\.ego=\{type:"weapon",name:"",look:previewBase,formLocked:true,art:draft\}/);
  assert.match(html,/if\(next==="fight"\)el\.querySelector\('\[data-mg="dummy"\]'\)\.click/);
});
