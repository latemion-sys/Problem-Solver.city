import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const script=readFileSync(new URL('../public/outskirts-preview.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
const quests=[];
function setup(){
  const visits=[];
  const sandbox={
    S:{officeGrade:1,day:30,requests:[]}, teamSel:{}, openQ:null, Math:Object.create(Math),
    makeRequest:(grade,opts)=>({id:quests.push(opts),grade,...opts}),
    pick:arr=>arr[0], searchShuffle:arr=>arr, esc:t=>t,
    save(){},render(){},maybeEndDay(){},
    relicTry:(team,options)=>{visits.push({team,options});return true;},
    alertBox(){},modal:(_title,_html,buttons)=>buttons[0].v,
    ATTRS:['str','agi','tec','wil'], syncStatVitals(){},addLog(){},
    keywordAdd:(target,key,n)=>{target[key]=(target[key]||0)+n;},
  };
  const context=vm.createContext(sandbox);
  vm.runInContext(readFileSync(new URL('../public/guardian-questions.js',import.meta.url),'utf8'),context);
  const exposed=script.replace('return {relics,state,villageRequest','return {questions,truth,guardianQuizRows,surveyQuestions,riddleTargets,answerRiddleQuestion,matchesRiddle,expert,relics,state,villageRequest');
  const outskirts=vm.runInContext(exposed+'\nOutskirts',context);
  return {outskirts,sandbox,visits,context};
}

test('외곽 마을 의뢰 실적과 사무소 급수에 따라 탐사를 한 번 게시한다',()=>{
  const {outskirts,sandbox:{S}}=setup();
  const route=outskirts.state(S);
  route.village=2;
  assert.equal(outskirts.post(S),false);
  route.village=3;
  S.officeGrade=2;
  assert.equal(outskirts.post(S),false);
  S.officeGrade=1;
  assert.equal(outskirts.post(S),true);
  assert.equal(S.requests[0].outskirts,'survey');
  assert.equal(S.requests[0].deadline,null);
  assert.equal(outskirts.post(S),false);
  S.requests=[];
  route.visits=1;
  assert.equal(outskirts.post(S),false);
  route.village=6;
  assert.equal(outskirts.post(S),true);
});

test('네 문답 점수별 확률과 만점 4%, 오답 무피해 및 유물 판정 1회를 검증한다',async()=>{
  const {outskirts,sandbox,visits}=setup(), {S}=sandbox;
  const f={hp:80,mp:90}, result=[];
  for(const correct of [0,3,4]){
    outskirts.post(S,true);
    let n=0, randomCalls=0;
    sandbox.modal=(title,body,choices,_cancel,onMount)=>{
      if(title==='외곽 탐사 종료'){result.push(body);return true;}
      if(title==='외곽 미발견 유적')return true;
      const classes=new Set();
      onMount({classList:classes});
      assert.equal(classes.has('outskirts-many-choices'),choices.length>=4);
      return choices[n++<correct?0:choices.length-1].v;
    };
    sandbox.Math.random=()=>randomCalls++===0 ? .1 : .039;
    await outskirts.survey(S,S.requests[0],[f]);
    assert.equal(n,4);
    assert.equal(S.requests.length,0);
    assert.equal(f.hp,80);
    assert.equal(f.mp,90);
  }
  assert.equal(visits.length,1);
  assert.equal(visits[0].options.outskirts,true);
  assert.match(result[0],/0\/4.*0%/);
  assert.match(result[1],/3\/4.*3%/);
  assert.equal(outskirts.discoveryChance(4),.04);
  assert.equal(outskirts.discoveryChance(5),.04);
  assert.equal(outskirts.riddleChance(true),.04);
  assert.equal(outskirts.riddleChance(false),0);
});

test('스무고개 자유 입력은 유효한 질문 20개, 중복 및 미판정 무소모, 단답 1회로 끝난다',async()=>{
  const {outskirts,sandbox,visits,context}=setup(), {S}=sandbox;
  const questions=Array.from(outskirts.questions.values(),f=>f.prompt).slice(0,20);
  const inputs=['키가 170cm 이상입니까?',questions[0],questions[0],...questions.slice(1)];
  outskirts.post(S,true);
  let count=0, draws=0, submissions=0;
  sandbox.Math.random=()=>draws++===0?.75:.039;
  sandbox.modal=(title,body,choices,_cancel,onMount)=>{
    if(title==='외곽 미발견 유적')return true;
    const button={disabled:false};
    if(title==='유적 수호자 · 마지막 대답'){
      submissions++;
      assert.match(body,/문답 \(20\)/);
      const field={value:'카르멘',addEventListener(){},focus(){}};
      onMount({classList:new Set(),querySelector:s=>s==='#outskirts-riddle-answer'?field:button});
      return 'submit';
    }
    assert.equal(title,'유적 수호자 · 스무고개');
    assert.match(body,/outskirts-riddle-question/);
    assert.deepEqual(Array.from(choices,x=>x.v),['__ask','__guess']);
    if(count===1||count===3)assert.match(body,/질문 횟수 유지/);
    assert.ok(count<inputs.length);
    const field={value:inputs[count++],addEventListener(){},focus(){}};
    onMount({classList:new Set(),querySelector:s=>s==='#outskirts-riddle-question'?field:button});
    return '__ask';
  };
  await outskirts.survey(S,S.requests[0],[{hp:80,mp:90}]);
  assert.equal(count,22);
  assert.equal(submissions,1);
  assert.equal(visits.length,1);
  assert.equal(S.requests.length,0);
});

test('카르멘과 검지의 L사 관련 자유 질문, 분류, 부정 질문, 단답 판정을 확인한다',()=>{
  const {outskirts:{riddleTargets,answerRiddleQuestion,matchesRiddle}}=setup();
  const carmen=riddleTargets.find(t=>t.name==='카르멘');
  const index={name:'검지',cat:'organization',tags:new Set(),related:[]};
  assert.equal(answerRiddleQuestion(riddleTargets.find(t=>t.name==='카론'),'L사와 관련이 있습니까?').yes,false);
  const q='로보토미 코퍼레이션, L사와 직접적으로 연관이 있습니까?';
  assert.equal(answerRiddleQuestion(carmen,q).yes,true);
  assert.equal(answerRiddleQuestion(index,q).yes,false);
  assert.equal(answerRiddleQuestion(index,'조직인가요?').yes,true);
  assert.equal(answerRiddleQuestion(carmen,'인물이 아닙니까?').yes,false);
  assert.equal(answerRiddleQuestion(carmen,'키가 170cm 이상입니까?'),null);
  assert.equal(answerRiddleQuestion(carmen,'정답을 알려주세요'),null);
  assert.equal(matchesRiddle(carmen,' 카르멘 '),true);
  assert.equal(matchesRiddle(carmen,'카르멘입니다'),false);
});

test('묠니르 연속 적중에서 이전 턴 전류와 다음 턴 전류가 겹쳐도 정전기가 쌓인다',()=>{
  const {outskirts}=setup();
  const weapon={id:'relic-mjolnir'}, foe={}, logs=[];
  for(let turn=1;turn<=4;turn++){
    assert.equal(outskirts.hit(weapon,{},foe,turn,logs),0);
    outskirts.endTurn(foe,[],turn,logs);
    assert.equal(foe.currentTurn,turn+1);
    assert.equal(foe.staticCharge??0,turn-1);
  }
  assert.equal(outskirts.hit(weapon,{},foe,5,logs),45);
  assert.equal(foe.staticCharge,0);
  outskirts.endTurn(foe,[],5,logs);
  assert.equal(foe.currentTurn,null);
});

test('다인슬레이프 3회 적중과 한 겹 봉인, 마탄 7발 제한, 생옥 능력치 비용을 적용한다',()=>{
  const {outskirts}=setup();
  for(const [seal,heal,damage,bleed] of [[0,20,10,2],[1,10,5,1]]){
    const me={hp:50,max:100,bleed:40}, foe={}, logs=[];
    assert.deepEqual([1,2,3].map(t=>outskirts.hit({id:'relic-dainsleif',seal},me,foe,t,logs)),[0,0,damage]);
    assert.equal(me.hp,50+heal);
    outskirts.endTurn(foe,[me],3,logs);
    assert.equal(me.bleed,40+bleed);
  }
  const shooter={};
  assert.deepEqual(Array.from({length:8},()=>outskirts.shot(shooter)),[1,2,3,4,5,6,7,0]);
  const f={name:'시험',hp:0,mp:20,gear:{acc:{id:'relic-ikutama'}},stats:{str:100,agi:80,tec:60,wil:40}};
  const member={f,hp:0,death:'erl'};
  assert.equal(outskirts.preserve(member,[]),true);
  assert.deepEqual(f.stats,{str:95,agi:76,tec:57,wil:38});
  assert.equal(member.hp,1);
  assert.equal(member.death,null);
  assert.equal(outskirts.preserve(member,[]),false);
});

test('일반 의뢰와 외곽 탐사의 유물 풀이 섞이지 않고 발견 후 적합도와 봉인이 적용된다',async()=>{
  const {outskirts,sandbox,context}=setup();
  const f={id:1,name:'시험',gear:{}}, g={id:2,name:'동료',gear:{}}, events=[];
  const ordinary={id:'old',slot:'weapon',name:'기존 유물'};
  const mjolnir=outskirts.relics.find(r=>r.id==='mjolnir');
  const dainsleif=outskirts.relics.find(r=>r.id==='dainsleif');
  sandbox.S.fixers=[f,g];sandbox.S.records=[];sandbox.S.inventory=[];
  Object.assign(sandbox,{
    RELIC_FIT_MIN:20,RELIC_FIND:['chance'],RELIC_FIND_NOTE:{},SEAL_NAME:['원본','한 겹'],
    relicTier:v=>v<=40?2:v<=60?1:0,
    relicFit:()=>({v:44}),egoOccupies:()=>false,relicLocked:()=>false,jo:x=>x,ac(){},
    relicScene:(r,_f,fit,ok)=>events.push([r.id,fit.tier,ok]),
    relicItem:(r,owner,seal)=>({id:r.id,slot:r.slot,relic:true,bound:owner.id,seal}),storeEquipment(){},TECHS:{},RELICS:[mjolnir,ordinary],
  });
  const eligibility=html.indexOf('function ownedRelicSlots(state,f)');
  vm.runInContext(html.slice(eligibility,html.indexOf('function relicFit(f)',eligibility)),context);
  const begin=html.indexOf('async function relicTry(');
  vm.runInContext(html.slice(begin,html.indexOf('/* 유물 연출',begin)),context);
  await sandbox.relicTry([f]);
  await sandbox.relicTry([f],{outskirts:true}); // 동일 해결사의 보유 슬롯은 제외
  await sandbox.relicTry([g],{outskirts:true});
  sandbox.RELICS=[dainsleif];
  sandbox.relicFit=()=>({v:28});
  await sandbox.relicTry([g],{outskirts:true});
  assert.deepEqual(events,[['old',1,true],['mjolnir',-1,false],['dainsleif',1,true]]);
  assert.equal(g.gear.weapon.id,'dainsleif');
  assert.equal(f.gear.weapon.id,'old');
  sandbox.S.inventory.push(g.gear.weapon);g.gear.weapon=null;
  await sandbox.relicTry([g],{outskirts:true});
  assert.equal(events.length,3);
});

test('네 단계에 서로 다른 분야가 출제되고 스무고개 정답의 속성이 중복되지 않는다',()=>{
  const {sandbox,outskirts:inspect}=setup();
  const prompts=new Set();
  assert.equal(new Set(inspect.guardianQuizRows.map(row=>row[0])).size,4);
  for(const row of inspect.guardianQuizRows){
    assert.equal(row.length,6);
    assert.equal(new Set(row.slice(2)).size,4);
    assert.ok(!prompts.has(row[1]));prompts.add(row[1]);
  }
  const signatures=new Set();
  for(const target of inspect.riddleTargets){
    const signature=Array.from(inspect.questions.keys(),key=>Number(inspect.truth(target,key))).join('');
    assert.ok(!signatures.has(signature));signatures.add(signature);
    assert.equal(inspect.matchesRiddle(target,target.name),true);
    assert.equal(inspect.matchesRiddle(target,'무관한 정답'),false);
    for(const alias of target.aliases)assert.equal(inspect.matchesRiddle(target,alias),true);
  }
  for(let trial=0;trial<100;trial++){
    sandbox.searchShuffle=arr=>{for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;};
    sandbox.pick=arr=>arr[Math.floor(Math.random()*arr.length)];
    const questions=inspect.surveyQuestions();
    assert.equal(questions.length,4);
    assert.deepEqual(Array.from(questions,row=>row.length-2),[4,4,8,8]);
    assert.match(questions[2][1],/【가】.*【나】/s);
    assert.match(questions[3][1],/무기 등급.*방어구 등급/);
    assert.equal(questions[2][0],'L사 관찰 기록');
    assert.equal(questions[3][0],'L사 장비 대조');
    assert.match(questions[3][1],/【가】.*【나】/s);
    assert.equal(new Set(questions.map(row=>row[0])).size,4);
    for(const row of questions){
      assert.ok(row.length>=5);
      assert.equal(new Set(row.slice(2)).size,row.length-2);
    }
  }
});

test('수호자가 추출원·등급·피해·소속을 구분하고 모호한 질문은 되묻는다',()=>{
  const {outskirts:{riddleTargets,answerRiddleQuestion,expert}}=setup();
  const check=(name,q,expected)=>assert.equal(answerRiddleQuestion(riddleTargets.find(t=>t.name===name),q)?.yes,expected,q);
  check('엔케팔린','환상체에게서 추출하나요?',true);
  check('미미크리','아무 것도 없는에게서 추출하나요?',true);
  check('미미크리','무기 등급이 WAW 이상인가요?',true);
  check('필사즉생','방어구 등급이 HE 이상인가요?',false);
  check('엄숙한 애도','BLACK 종류의 피해를 가합니까?',true);
  check('엄숙한 애도','RED 피해를 입히나요?',false);
  check('호드','문학의 층 지정사서인가요?',true);
  check('이스마엘','8번 수감자인가요?',true);
  check('호드','작업 피해가 RED이고 도서관 소속인가요?',undefined);
  assert.match(expert.clarify('등급은?'),/무기와 방어구/);
  assert.match(expert.clarify('인물인가요? 그리고 남자인가요?'),/하나씩/);
});

test('직전 질문의 등급과 피해 범위를 이어받고 자료가 없을 때 추측하지 않는다',async()=>{
  const file=name=>readFileSync(new URL('../public/'+name,import.meta.url),'utf8');
  const data=JSON.parse(file('guardian-lore.json'));
  const d=vm.runInNewContext(file('guardian-dialogue.js')+'\nGuardianDialogue',{AbortSignal,fetch:async()=>({ok:true,json:()=>data})});
  assert.equal(d.rephrase('그럼 방어구는?','weaponGrade:aleph'),'방어구 등급이 aleph인가요?');
  assert.equal(d.rephrase('그럼 PALE은?','damage:red'),'무기가 PALE 피해를 입히나요?');
  assert.equal((await d.judge({name:'이스마엘'},'피쿼드호에 탔어?',[])).yes,true);
  assert.equal(await d.judge({name:'이스마엘'},'좋아하는 과일은 사과야?',[]),null);
  assert.equal(d.quiz(data,a=>a[0])[2],'8번');
});

test('한 문제만 맞혀도 1% 미만에서 유물 적합도 판정을 한 번 진행한다',async()=>{
  for(const roll of [.009999,.01]){
    const {outskirts,sandbox,visits}=setup();
    outskirts.post(sandbox.S,true);
    let draws=0, round=0;
    sandbox.Math.random=()=>draws++===0?.1:roll;
    sandbox.modal=(title,body,choices)=>title==='유적 수호자'?choices[round++===0?0:1].v:true;
    await outskirts.survey(sandbox.S,sandbox.S.requests[0],[{hp:80,mp:90}]);
    assert.equal(round,4);
    assert.equal(visits.length,roll<.01?1:0);
  }
});
