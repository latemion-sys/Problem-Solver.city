import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const section=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
test('귀속 유물과 일체형 개화 장비 교체 및 저장 복구',()=>{
  const api=vm.runInNewContext(section('const egoOccupies','const egoLabel')+
    section('function ownedRelicSlots','function relicFit')+
    ';({stowEgoEquipment,detachBloom,restoreBloom,relicEligible,equipStoredEquipment})',{
      egoHasWeapon:e=>!!e,egoHasArmor:e=>!!e,syncEgoForm(){},EgoMemory:{ensure(){}},
      weaponTypeOf:()=> 'spear',addLog(){},relicLocked:()=>false
    });
  let f={id:1,mp:10,ego:{name:'보존',type:'both',attackNames:['첫 수']},gear:{}};
  let state={inventory:[],fixers:[f]};
  assert.ok(api.relicEligible(state,f,'weapon'));
  f.gear.weapon={slot:'weapon',relic:true,name:'궁니르',seal:1};
  api.stowEgoEquipment(f,state);
  assert.equal(api.relicEligible(state,f,'weapon'),false);
  assert.ok(api.detachBloom(f));
  assert.equal(api.detachBloom(f),false);
  assert.equal(f.mp,5);
  assert.equal(api.equipStoredEquipment(state,f,0),'');
  state=JSON.parse(JSON.stringify(state));f=state.fixers[0];
  api.restoreBloom(state,f);api.restoreBloom(state,f);
  assert.equal(f.ego.attackNames[0],'첫 수');
  assert.equal(state.inventory.length,1);
  assert.equal(state.inventory[0].seal,1);
  assert.equal(state.inventory[0].bound,1);
  api.detachBloom(f);assert.equal(f.mp,1);
});
test('도감은 이야기 해금 후 실제 부위와 기프트 경로를 표시한다',()=>{
  const entry={id:'test',vid:'test~v',n:'예시',noFight:true,gifts:{a:{n:'물방울'},b:{n:'선물'}}};
  const data={met:[entry],cx:{'test~v':{seen:4,gifts:[]}}};
  const draw=vm.runInNewContext(section('function codexGiftGuide','function achievementFiltersHtml')+';codexRecordHtml',{
    codexRecordData:()=>data,choiceGiftsFor:()=>[entry.gifts.b],giftSlot:g=>g.gift.abno===entry.vid?'eye':null,
    GIFT_SLOTS:{eye:'눈가'},ABNO_FIELD_CHOICES:{test:['agi','손을 뻗는다']},PreviewManagement:{choices:{}},
    AB_GIFT_RATE:{action:.04,control:.1,choice:.5},esc:String,RISK_COL:{},WORKS:[],codexManagementRows:()=>''
  });
  assert.doesNotMatch(draw(),/물방울|손을 뻗는다/);
  data.cx[entry.vid].seen=5;
  assert.match(draw(),/물방울.*눈가.*통제.*선물.*손을 뻗는다.*50%/s);
  assert.doesNotMatch(draw(),/제압 · 전투 승리/);
});
