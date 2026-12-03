import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

for (const file of ['index.html','preview.html']) {
  test(file+' 환상체 기프트 개인별 지급',()=>{
    const html=readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
    const start=html.indexOf('const CHOICE_GIFTS'), end=html.indexOf('const overGift',start);
    assert.ok(start>=0&&end>start);
    const f1={id:1,name:'A',gear:{}}, f2={id:2,name:'B',gear:{acc:{name:'old'}}};
    const S={fixers:[f1,f2],inventory:[],abrec:{giftPick:{a:'a'}}};
    const cx={S,FXTEST:true,window:{},roll:0,Math:{random:()=>cx.roll},esc:x=>x,threatOf:()=>'',relicLocked:()=>false,ac:()=>{},addLog:()=>{}};
    vm.createContext(cx); vm.runInContext(html.slice(start,end),cx);
    const a={id:'a',vid:'a',n:'시험',risk:'HE',gifts:{a:{n:'시험'}}}, q={grade:3};
    const recipients=new Set();
    cx.roll=.02; assert.equal(cx.grantAbnoGift(a,'ctrl',q,f1,.02,recipients),false);
    cx.roll=.019; assert.equal(cx.grantAbnoGift(a,'ctrl',q,f1,.02,recipients),true);
    assert.equal(f1.gear.acc.gift.recipientId,1);
    if(file==='preview.html'){
      cx.roll=0;
      cx.awardAbnoCompletion(a,q,S.fixers,{win:true,how:'ctrl'},recipients);
      assert.equal(S.inventory.length,0);
      assert.equal(f2.gear.acc.name,'old');
      const fresh=new Set();
      cx.awardAbnoCompletion(a,q,[f2,f1],{win:true,how:'sup',rage:true,battle:[{f:f2,fought:true}]},fresh);
      assert.deepEqual([...fresh],[2]);
      assert.deepEqual(S.inventory.map(g=>g.gift.recipientId),[2]);
      const encounter=readFileSync(new URL('../public/abnormality-management-preview/encounter.js',import.meta.url),'utf8');
      assert.match(encounter,/grantAbnoGift\(a,"ctrl",q,f,AB_GIFT_RATE\.action,giftRecipients,say\)/);
      return;
    }
    assert.equal(cx.grantAbnoGift(a,'ctrl',q,f1,.02,recipients),false);
    const control={win:true,how:'ctrl'};
    cx.roll=.10; cx.awardAbnoCompletion(a,q,S.fixers,control,recipients);
    assert.equal(S.inventory.length,0);
    cx.roll=.099; cx.awardAbnoCompletion(a,q,S.fixers,control,recipients);
    assert.deepEqual(S.inventory.map(g=>g.gift.recipientId),[2]);
    assert.equal(S.inventory[0].name,f1.gear.acc.name);
    const suppression={win:true,how:'sup',rage:true,battle:[{f:f1,fought:true},{f:f2,fought:false}]};
    cx.roll=.01; cx.awardAbnoCompletion(a,q,[f1],suppression,new Set());
    assert.deepEqual(S.inventory.map(g=>g.gift.recipientId),[2,1]);
    cx.awardAbnoCompletion(a,q,S.fixers,suppression,new Set());
    assert.deepEqual(S.inventory.map(g=>g.gift.recipientId),[2,1,1,2]);
    const rolls=[.10,.039];
    cx.Math.random=()=>rolls.shift();
    cx.awardAbnoCompletion(a,q,[f1],suppression,new Set());
    assert.equal(S.inventory.at(-1).gift.recipientId,1);
    assert.equal(rolls.length,0);
    cx.Math.random=()=>.01;
    cx.awardAbnoCompletion({...a,risk:'죄종'},q,S.fixers,suppression,new Set());
    cx.awardAbnoCompletion(a,q,S.fixers,{win:false,how:'ctrl'},new Set());
    assert.equal(S.inventory.length,5);
    assert.equal(f2.gear.acc.name,'old');
    assert.match(html,/grantAbnoGift\(a,"ctrl",q,f,AB_GIFT_RATE\.action,giftRecipients,say\)/);
    assert.match(html,/runMinigames\(q, team, giftRecipients\)/);
    assert.match(html,/awardAbnoCompletion\(A,q,team,abnoR,giftRecipients/);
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
    const cx=vm.createContext({S, window:{__forceGift:true}, pick:items=>items[0], PF:()=>({}), FXTEST:true, Math:Object.assign(Object.create(Math),{random:()=>roll}), esc:x=>x, addLog:()=>{}});
    vm.runInContext(
      slice('const ABNOS = [','\n];')+'\n];\nconst ABNO_BY=Object.fromEntries(ABNOS.map(a=>[a.id,a]));\n'+
      slice('const CHOICE_GIFTS','const overGift'),cx
    );
    const jade=vm.runInContext('({...ABNO_BY.jade,vid:"jade~v"})',cx);
    const q={grade:2}, recipients=new Set();
    cx.grantChoiceGift(jade,q,f,recipients,line=>lines.push(line));
    assert.equal(S.inventory.length,0);
    assert.match(lines.at(-1),/얻지 못했다/);
    roll=.4999;
    cx.grantChoiceGift(jade,q,f,recipients,line=>lines.push(line));
    assert.equal(S.inventory.length,1);
    assert.equal(cx.pendingChoiceGifts(jade).length,1);
    assert.equal(cx.grantAbnoGift(jade,"ctrl",q,f,1,recipients),false);
    assert.ok(S.inventory.every(g=>g.gift.kind==='선택 기프트' && g.hpRed>0 && g.mpRed>0));
    const count=S.inventory.length;
    cx.grantChoiceGift(jade,q,f,recipients,line=>lines.push(line));
    assert.equal(S.inventory.length,count);
    f.gear.acc={slot:'acc',name:'침묵의 박자',mpRed:.08,giftV2:3,gift:{abno:'orchestra',kind:'선택 기프트'}};
    cx.pruneOldGifts(S);
    assert.equal(f.gear.acc.hpRed,.14);
    assert.ok(f.gear.acc.mpRed>.08);
    const migrated=JSON.stringify(f.gear.acc);
    cx.pruneOldGifts(S);
    assert.equal(JSON.stringify(f.gear.acc),migrated);
    const high=vm.runInContext('ABNOS.filter(a=>["WAW","ALEPH"].includes(a.risk))',cx);
    for(const a of high) for(const definition of [a.gifts?.a,a.gifts?.b,...cx.choiceGiftsFor(a.id)].filter(Boolean)){
      const stats=cx.giftStats(a,definition);
      const floor=a.risk==='WAW' ? .10 : .14;
      assert.ok(stats.hpRed>=floor && stats.mpRed>=floor,definition.n);
    }
    vm.runInContext(slice('function abHigh','function abRate'),cx);
    for(const risk of ['WAW','ALEPH']) assert.equal(cx.abDamage({risk},50),42);
    assert.equal(cx.abDamage({risk:'HE'},50),35);
    assert.equal(cx.abDamage({risk:'TETH'},50),50);
    assert.equal(cx.abDamage(null,50),50);
  });
}
