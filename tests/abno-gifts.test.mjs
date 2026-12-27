import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

for (const file of ['index.html','preview.html']) {
  test(file+' 환상체마다 기프트 하나를 지급하고 같은 환상체의 보상은 중복하지 않는다',async()=>{
    const html=readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
    const start=html.indexOf('const CHOICE_GIFTS'), end=html.indexOf('const overGift',start);
    assert.ok(start>=0&&end>start);
    const f1={id:1,name:'A',gear:{}}, f2={id:2,name:'B',gear:{acc:{name:'old'}}};
    const S={fixers:[f1,f2],inventory:[],abrec:{giftPick:{a:'a'}}};
    const cx={S,FXTEST:true,window:{},roll:0,Math:Object.assign(Object.create(Math),{random:()=>cx.roll}),esc:x=>x,threatOf:()=>'',relicLocked:()=>false,ac:()=>{},addLog:()=>{}};
    vm.createContext(cx); vm.runInContext(html.slice(start,end),cx);
    const a={id:'a',vid:'a',n:'시험',risk:'HE',gifts:{a:{n:'시험'},b:{n:'시험'}}}, q={grade:3};
    cx.roll=.02; assert.equal(cx.grantAbnoGift(a,'ctrl',q,f1,.02),false);
    cx.roll=.019; assert.equal(cx.grantAbnoGift(a,'ctrl',q,f1,.02),true);
    assert.equal(f1.gear.giftBrooch.gift.recipientId,1);
    cx.roll=0;
    cx.awardAbnoCompletion(a,JSON.parse(JSON.stringify(q)),S.fixers,{win:true,how:'ctrl'});
    assert.equal(S.inventory.length,0);
    assert.equal(f2.gear.acc.name,'old');
    const expedition={grade:3,ruins:{floor:3}};
    const b={...a,id:'b',vid:'b',gifts:{a:{n:'두 번째 기프트'},b:{n:'두 번째 기프트'}}};
    const c={...a,id:'c',vid:'c',gifts:{a:{n:'세 번째 기프트'},b:{n:'세 번째 기프트'}}};
    const control={win:true,how:'ctrl'};
    cx.awardAbnoCompletion(a,{grade:3},[f2,f1],{win:true,how:'sup',rage:true,battle:[{f:f2,fought:true}]},undefined,expedition);
    cx.awardAbnoCompletion(a,{grade:3},[f1],{win:true,how:'sup'},undefined,expedition);
    cx.awardAbnoCompletion(b,{grade:3},[f2,f1],control,undefined,expedition);
    const resumed=JSON.parse(JSON.stringify(expedition));
    cx.awardAbnoCompletion(b,{grade:3},[f1],control,undefined,resumed);
    cx.awardAbnoCompletion(c,{grade:3},[f2,f1],control,undefined,resumed);
    assert.deepEqual(Array.from(resumed.abnoGiftsByMode.sup),['a']);
    assert.deepEqual(Array.from(resumed.abnoGiftsByMode.ctrl),['b','c']);
    assert.deepEqual(S.inventory.map(g=>g.gift.recipientId),[2,2]);
    assert.deepEqual(S.inventory.map(g=>g.name),['시험','두 번째 기프트']);
    assert.equal(f2.gear.giftBrooch.name,'세 번째 기프트');
    cx.awardAbnoCompletion({...a,risk:'죄종'},q,S.fixers,{win:true,how:'sup'});
    cx.awardAbnoCompletion(a,q,S.fixers,{win:false,how:'ctrl'});
    assert.equal(cx.grantAbnoGift(a,'ctrl',{grade:3,abnoGiftAwarded:true},f1,1),false);
    assert.equal(S.inventory.length,2);
    // 실제 폐지부 탐사 루프에서 방마다 상대 의뢰가 새로 생성된다.
    const encounters=[a,b,a,c];
    let visited=0;
    const expeditionStart=html.indexOf('async function ruinsAbnormality(');
    const expeditionEnd=html.indexOf('function ruinsReward(',expeditionStart);
    Object.assign(cx,{
      RUINS_AREAS:{3:['시험','시험']},PreviewManagement:{rules:{}},
      makeRuinsMap:()=>encounters.map(()=>[{kind:'abno',n:'격리실',sub:''}]),
      ruinsEnemy:()=>({grade:3,req:25,foe:'격리실',risk:'HE',abnoFoe:encounters[visited++]}),
      abnoOf:foe=>foe.abnoFoe,codexMeet:()=>1,noteAbnoDispatch:()=>{},
      modal:async(title,_body,options)=>title==='폐쇄 L사 지부 탐사'?true:options[0].v,
      alertBox:async()=>{},
      runPreviewAbnormalityCombat:async()=>({win:true,battle:[]}),
    });
    Object.assign(f2,{hp:100,hpMax:100,mp:100,mpMax:100});
    vm.runInContext(html.slice(expeditionStart,expeditionEnd),cx);
    S.inventory=[];
    f2.gear.giftBrooch=null;
    const route={grade:3,ruins:{floor:3}};
    const result=await cx.mgRuins({q:route,team:[f2]});
    assert.equal(result.win,true);
    assert.equal(visited,4);
    assert.deepEqual(S.inventory.map(g=>g.gift.abno),['a','b']);
    assert.equal(f2.gear.giftBrooch.gift.abno,'c');

    const encounter=readFileSync(new URL('../public/abnormality-management-preview/encounter.js',import.meta.url),'utf8');
    assert.match(encounter,/grantAbnoGift\(a,"ctrl",q,f,AB_GIFT_RATE\.action,say\)/);
    assert.match(html,/runMinigames\(q, team\)/);
    assert.match(html,/awardAbnoCompletion\(abnoOf\(q\),q,team,result/);
    assert.doesNotMatch(html,/const GIFT_P =/);
  });
}

for (const file of ['index.html','preview.html']) {
  test(file+' 선택 기프트 50% 판정과 상위 등급 기프트 이전',()=>{
    const html=readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
    const slice=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
    const f={id:1,name:'시험',gear:{}};
    const S={fixers:[f],inventory:[]};
    let roll=.50;
    const lines=[];
    const cx=vm.createContext({S, window:{__forceGift:true}, pick:items=>items[0], PF:()=>({}), FXTEST:true, Math:Object.assign(Object.create(Math),{random:()=>roll}), esc:x=>x, addLog:()=>{}, ac:()=>{}});
    vm.runInContext(
      slice('const ABNOS = [','\n];')+'\n];\nconst ABNO_BY=Object.fromEntries(ABNOS.map(a=>[a.id,a]));\n'+
      slice('const CHOICE_GIFTS','const overGift'),cx
    );
    vm.runInContext(`for(const a of ABNOS){
      const source={...a,vid:a.id};
      if(makeGift(source,"ctrl",1)?.name!==a.gifts?.a?.n)throw Error(a.id+" control");
      if(makeGift(source,"sup",1)?.name!==(a.noFight?undefined:a.gifts?.b?.n))throw Error(a.id+" suppression");
      if(makeGift(source,"choice",1)!==null)throw Error(a.id+" choice");
    }
    if(!choiceGiftsFor("nothing").some(g=>g.n==="모방 심안"))throw Error("Nothing There choice");`,cx);
    const jade=vm.runInContext('({...ABNO_BY.jade,vid:"jade~v"})',cx);
    const q={grade:2};
    cx.grantChoiceGift(jade,q,f,line=>lines.push(line));
    assert.equal(S.inventory.length,0);
    assert.match(lines.at(-1),/얻지 못했다/);
    roll=.4999;
    cx.grantChoiceGift(jade,q,f,line=>lines.push(line));
    assert.equal(S.inventory.length,0);
    assert.equal(f.gear.giftHand.name,'꿈 밖의 옥가루');
    assert.equal(cx.pendingChoiceGifts(jade).length,1);
    const other={id:2,name:"동료",gear:{}};
    S.fixers.push(other);
    assert.equal(cx.grantAbnoGift(jade,"ctrl",q,other,1),true);
    assert.equal(cx.grantAbnoGift(jade,"ctrl",q,f,1),false);
    assert.equal(f.gear.giftHand.gift.kind,'선택 기프트');
    const count=S.inventory.length;
    cx.grantChoiceGift(jade,q,f,line=>lines.push(line));
    assert.equal(S.inventory.length,count);
    f.gear.acc={slot:'acc',name:'침묵의 박자',mpRed:.08,giftV2:3,gift:{abno:'orchestra',kind:'선택 기프트'}};
    cx.pruneOldGifts(S);
    const slot='giftEye';
    assert.equal(f.gear[slot].hpRed,.14);
    assert.ok(f.gear[slot].mpRed>.08);
    const oldJade=f.gear.giftHand;
    oldJade.giftV2=5;
    oldJade.hpRed=.12;
    oldJade.mpRed=.12;
    cx.pruneOldGifts(S);
    assert.equal(oldJade.hpRed,undefined);
    assert.equal(oldJade.mpRed,undefined);
    assert.equal(oldJade.giftV2,7);
    const migrated=JSON.stringify(f.gear[slot]);
    cx.pruneOldGifts(S);
    assert.equal(JSON.stringify(f.gear[slot]),migrated);
    const high=vm.runInContext('ABNOS.filter(a=>a.risk!=="죄종")',cx);
    for(const a of high) for(const definition of [a.gifts?.a,a.gifts?.b,...cx.choiceGiftsFor(a.id)].filter(Boolean)){
      const stats=cx.giftStats(a,definition);
      if(a.risk==='ALEPH')assert.ok(stats.hpRed>=.14 && stats.mpRed>=.14,definition.n);
      else{
        const max={ZAYIN:3,TETH:6,HE:9,WAW:12}[a.risk];
        const entries=Object.entries(stats.bonus);
        assert.equal(entries.length,1,definition.n);
        const [[attr,value]]=entries;
        assert.ok(['str','agi','tec','wil'].includes(attr),definition.n);
        assert.ok(value>=max-2 && value<=max,definition.n);
        if(definition.bonus?.[attr]>0)
          assert.equal(definition.bonus[attr],Math.max(...Object.values(definition.bonus)));
        assert.equal(stats.hpRed,undefined);
        assert.equal(stats.mpRed,undefined);
      }
    }
    vm.runInContext(slice('function abHigh','function abRate'),cx);
    for(const risk of ['WAW','ALEPH']) assert.equal(cx.abDamage({risk},50),42);
    assert.equal(cx.abDamage({risk:'HE'},50),35);
    assert.equal(cx.abDamage({risk:'TETH'},50),50);
    assert.equal(cx.abDamage(null,50),50);
  });
}

test('미리보기 기프트 부위·잠금·지급 대기·저장 변환',()=>{
  const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
  const start=html.indexOf('const GIFT_SLOTS'),end=html.indexOf('function choiceGiftsFor',start);
  const api=vm.runInNewContext(html.slice(start,end)+';({giftSlot,equippedGifts,receiveGift,equipStoredGift,migrateGiftSlots,canEquipStoredGift})');
  const gift=(name,id=1)=>({slot:'acc',name,gift:{recipientId:id,recipientName:'시험'}});
  let f={id:1,name:'시험',gear:{acc:{name:'일반 장신구'}}}, other={id:2,gear:{}}, d={fixers:[f,other],inventory:[]};
  assert.equal(api.receiveGift(d,f,gift('가시 면류관')),true);
  assert.equal(api.receiveGift(d,f,gift('요정날개')),true);
  assert.equal(api.equippedGifts(f).length,2);
  assert.equal(f.gear.acc.name,'일반 장신구');
  f.gear.giftHead.giftLocked=true;
  assert.equal(api.receiveGift(d,f,gift('왕관')),false);
  assert.equal(d.inventory[0].pendingGift,true);
  assert.equal(api.equipStoredGift(d,f,0),false);
  assert.equal(api.equipStoredGift(d,other,0),false);
  d=JSON.parse(JSON.stringify(d));f=d.fixers[0];api.migrateGiftSlots(d);
  assert.equal(f.gear.giftHead.giftLocked,true);
  assert.equal(d.inventory[0].pendingGift,true);
  f.gear.giftHead.giftLocked=false;
  assert.equal(api.equipStoredGift(d,f,0),true);
  assert.equal(f.gear.giftHead.name,'왕관');
  assert.equal(d.inventory[0].name,'가시 면류관');
  assert.equal(f.gear.giftBack.name,'요정날개');
  const legacy={fixers:[{id:2,gear:{acc:gift('적안',2)}}],inventory:[]};
  api.migrateGiftSlots(legacy);api.migrateGiftSlots(legacy);
  assert.equal(legacy.fixers[0].gear.acc,null);
  assert.equal(legacy.fixers[0].gear.giftEye.name,'적안');
  assert.equal(legacy.inventory.length,0);
});


test('미리보기 원작/아종 기프트 부위와 기존 장착품 이전',()=>{
 const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
 const start=html.indexOf('const GIFT_SLOTS'),end=html.indexOf('function choiceGiftsFor',start);
 const api=vm.runInNewContext(html.slice(start,end)+';({giftSlot,migrateGiftSlots,GIFT_SLOT_BY_ABNO,GIFT_SLOTS})');
 for(const [id,n,slot] of [['pbird','부리','giftBrooch'],['fairy','요정날개','giftHand'],['armor','필사즉생','giftHead'],['knight','눈물로 벼린 검','giftCheek'],['nothing','미미크리','giftCheek'],['orchestra','다카포','giftEye'],['freischutz','마탄','giftMouth'],['porccubus','쾌락','giftBrooch'],['blackwater','노란 눈썹','giftMouth']])assert.equal(api.giftSlot({name:n,slot:'giftHand',gift:{abno:id}}),slot);
 const creative=["tornmail","twotail","apple","frozenbible","bari","carousel","biik","skel","erlking","dosan","bloodtear","jade","nails","sun","eternity","ashfly"], count={};
 for(const id of creative)for(const slot of Object.values(api.GIFT_SLOT_BY_ABNO[id]))count[slot]=(count[slot]||0)+1;
 assert.equal(Object.keys(count).length,Object.keys(api.GIFT_SLOTS).length);
 assert.ok(Math.max(...Object.values(count))-Math.min(...Object.values(count))<=2);
 const a={slot:'giftBack',name:'미미크리',gift:{abno:'nothing'},giftLocked:true}, b={slot:'giftHand',name:'눈물로 벼린 검',gift:{abno:'knight'}};
 const d={inventory:[],fixers:[{id:1,name:'시험',gear:{giftBack:a,giftHand:b,acc:{name:'일반 장신구'}}}]};
 api.migrateGiftSlots(d);assert.equal(d.fixers[0].gear.giftCheek,a);assert.equal(d.inventory[0],b);assert.equal(b.pendingGift,true);assert.equal(a.giftLocked,true);assert.equal(d.fixers[0].gear.acc.name,'일반 장신구');
 const before=JSON.stringify(d);api.migrateGiftSlots(d);assert.equal(JSON.stringify(d),before);
});
