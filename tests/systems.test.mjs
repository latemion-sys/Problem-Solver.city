import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const production=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const preview=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
const inlineScripts=html=>[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const game=inlineScripts(production).find(script=>script.includes('const VERSION ='));
function section(before,after){
  const a=game.indexOf(before),b=game.indexOf(after,a+before.length);
  assert.ok(a>=0&&b>a,`검사 대상 코드 누락: ${before} → ${after}`);
  return game.slice(a,b);
}
test('운영 버전과 업데이트 내역의 버전 형식',()=>{
  assert.match(game,/const VERSION = "v\.a\d+(?:\.\d+)+";/i);
  const current=game.match(/const VERSION = "([^"]+)";/)[1];
  assert.equal(game.match(/const CHANGELOG = \[\s*\["([^"]+)"/i)[1],current);
});
for(const [file,html] of [['index.html',production],['preview.html',preview]]){
  test(`${file} 인라인 자바스크립트 문법`,()=>{
    const scripts=inlineScripts(html);
    assert.ok(scripts.some(script=>script.includes('const VERSION =')));
    scripts.forEach((script,i)=>new vm.Script(script,{filename:`${file}:${i}`}));
  });
}
test('기존 저장 키와 저장 파일 호환',()=>{
  assert.match(game,/const SAVE_KEY = "problem-solver-office-save-v1"/);
  for(const word of ['problem-solver-backup','data-x="download"','data-x="file"','S.rentArrears','S.scarWeekDue'])assert.ok(game.includes(word),word);
});
test('사건 목격담은 획득일에서 이틀 후 다시 나올 수 있고 기존 저장은 일지 날짜를 따른다',()=>{
  const S={day:10,officeGrade:9,requests:[],log:[],arcs:{i:0,ch:0}};
  let roll=0;
  const lines=[];
  const ctx={S, ARCS:[{id:'gloves',grade:9}], arcState:()=>S.arcs, esc:x=>x,
    isSpecialReq:q=>q.special, addLog:t=>S.log.unshift({t,d:S.day}), Math:{random:()=>roll,max:Math.max}};
  const run=vm.runInNewContext(section('const ARC_CLUE_NEED =','function arcReq(A, ci)')+'\narcClueTick',ctx);
  const succeed=()=>run({},[],true,lines);
  succeed();
  succeed();
  S.day=11;
  succeed();
  assert.equal(S.arcs.clue,1);
  assert.equal(S.arcs.lastClueDay,10);
  S.day=12;
  roll=0.9;
  succeed();
  assert.equal(S.arcs.lastClueDay,10);
  roll=0;
  succeed();
  assert.equal(S.arcs.clue,2);
  assert.equal(S.arcs.lastClueDay,12);
  S.arcs=JSON.parse(JSON.stringify(S.arcs));
  S.log=[];
  S.day=13;
  succeed();
  assert.equal(S.arcs.clue,2);
  delete S.arcs.lastClueDay;
  S.log=[{d:13,t:'일반 의뢰 성공'},{d:12,t:'목격담 — 기존 저장 기록'}];
  succeed();
  assert.equal(S.arcs.clue,2);
  S.day=14;
  succeed();
  assert.equal(S.arcs.clue,3);
  assert.match(lines.at(-1),/곧 누군가/);
});
test('전기톱 기본 길이와 공방에서 조절한 길이가 실제 3D 메시에 연결된다',()=>{
  const IDX=JSON.parse(readFileSync(new URL('../public/spr/rt.json',import.meta.url),'utf8'));
  const modelKey=vm.runInNewContext(section('function modelKey(s){','function frameOf(ph)')+'\nmodelKey',{IDX,BloomIntent:{supported:[]},BloomSculpt:{sockets:{}}});
  for(const [len,key] of [[undefined,'1.0'],[0.8,'0.75'],[1.28,'1.25'],[1.5,'1.5']]){
    const model=modelKey({id:'m10',kind:'tool',v:1,len});
    assert.equal(model,'tool_v1@'+key);
    assert.ok(IDX.mesh[model]);
  }
});
test('사무소 이야기는 하루에 한 편만 열리고 참여 동료가 바뀐다',async()=>{
  const timers=[], scenes=[];
  const members=[
    {id:1,name:'대표',isLeader:true,hp:100},
    {id:2,name:'민준',personality:'신중함',hp:100},
    {id:3,name:'유나',personality:'다정함',hp:100},
    {id:4,name:'부상자',personality:'냉소',hp:0}
  ];
  let pickIndex=0;
  const cx={
    S:{day:60,fixers:members,requests:[],records:[],officeStory:{leaderStory:{phase:'done'},seen:{intro:true},companions:{rumor:true,route:'companions'},dialoguePending:['emptyRoster','tollReceipt']}},
    save(){}, render(){}, addLog(){}, changeFixerTrust(){}, signatureStudents:()=>[], modalStack:[],
    FXTEST:false, previewExpansion:{nextFactionStory:()=>null}, createCompanionRoute:()=>({state:d=>d.companions,next:()=>null}),
    document:{querySelector:()=>null,body:{classList:{contains:()=>false}}},
    setTimeout(fn){ return timers.push(fn); },
    pick(list){ assert.deepEqual(Array.from(list),members.slice(1,3)); return list[pickIndex]; },
    async vnPlay(title,lines,ask,options){ scenes.push({title,lines}); return options[0]; }
  };
  vm.createContext(cx);
  const schedule=()=>vm.runInContext('officeStoryModule.schedule()',cx);
  for(const file of ['scripts.js','route.js']) vm.runInContext(readFileSync(new URL('../public/founder-stories/'+file,import.meta.url),'utf8'),cx);
  for(const file of ["grade8.js","grade7.js","grade6-a.js","grade6-b.js","route.js"]) vm.runInContext(readFileSync(new URL("../public/leader-stories/"+file,import.meta.url),"utf8"),cx);
  vm.runInContext(section('const officeStoryModule =','/* ================= 의뢰 생성'),cx);
  schedule();
  schedule();
  assert.equal(timers.length,1);
  await timers.shift()();
  assert.equal(cx.S.officeStory.lastStoryDay,60);
  assert.equal(timers.length,0);
  assert.deepEqual(Array.from(cx.S.officeStory.dialoguePending),['tollReceipt']);
  assert.ok(scenes[0].lines.some(([name,line])=>name==='민준' && line.length>0));

  cx.S=JSON.parse(JSON.stringify(cx.S));
  schedule();
  assert.equal(timers.length,0);
  cx.S.day++;
  pickIndex=1;
  schedule();
  await timers.shift()();
  assert.equal(scenes[1].title,'장 마감 전 한 시간');
  assert.ok(scenes[1].lines.some(([name,line])=>name==='유나' && line.length>0));
  assert.equal(timers.length,0);
  cx.S.day++;
  schedule();
  await timers.shift()();
  assert.equal(scenes[2].title,'가판대 밑 영수증');
  assert.equal(timers.length,0);
});
test('사무소 심사는 대표 해결사 급수보다 앞서갈 수 없다',()=>{
  const cx={Math,gName:n=>n+'급',OFFICE_DIRECT_NEED:5,OFFICE_ROSTER_NEED:2,OFFICE_FALLBACK_OK:2};
  vm.createContext(cx);vm.runInContext(section('function officeReviewStatus(','function reviewProgressHtml('),cx);
  const w={n:6,ok:6,hi:6,sc:6};
  assert.equal(cx.officeReviewStatus(w,8,[{isLeader:true,grade:8}]).ok,false);
  assert.equal(cx.officeReviewStatus(w,8,[{isLeader:true,grade:7}]).ok,true);
});
test('해결사 심사는 실제 성공 건수까지만 반영한다',()=>{
  const cx={Math,clamp:(n,min,max)=>Math.min(max,Math.max(min,n))};
  vm.createContext(cx);vm.runInContext(section('const REVIEW_NEED','// 사무소 심사:'),cx);
  assert.equal(cx.reviewOf({n:4,ok:5,hi:4,sc:3.6},9).ok,true);
  assert.equal(cx.reviewOf({n:5,ok:2,hi:4,sc:4},9).ok,false);
  assert.equal(cx.reviewOf({n:4,ok:4,sc:4},9).ok,false);
  assert.equal(cx.reviewOf({n:4,ok:4,hi:4},9).ok,false);
  assert.equal(cx.reviewOf({n:4,ok:5,hi:5,sc:4},9,5).ok,false);
});
test('지명 및 고난도 조건 중복 충족 시 고난도 실적은 1건',()=>{
  const code=section('const sc = mode==="play"','S.wk = S.wk ||');
  const m=code.match(/add\s*=\s*\(w,\s*hard\)\s*=>\s*\{([\s\S]*?)\}\s*;/);
  assert.ok(m,'집계 함수');
  const cx={w:{n:0,ok:0,hi:0,sc:0}};
  vm.createContext(cx);
  vm.runInContext(`const success=true, q={nom:true}, sc=0.9;const add=(w,hard)=>{${m[1]}}; add(w,true)`,cx);
  assert.equal(cx.w.n,1);assert.equal(cx.w.ok,1);assert.equal(cx.w.hi,1);
});
test('의체 정비비를 못 내면 자금은 음수가 되지 않고 출동 차단',()=>{
  const f={name:'시험',hp:100,lastDispatch:0,unavailUntil:0,body:{full:{upkeep:8000}}};
  const cx={Math,S:{money:1000,day:8,fixers:[f]},FULL_BODY:{upkeep:8000},won:n=>n,addLog:()=>{},toast:()=>{}};
  vm.createContext(cx);vm.runInContext(section('function bodyServiceCost(','/* ---- 고유 무기:'),cx);
  vm.runInContext(section('function canGo(','/* 강행군:'),cx);
  vm.runInContext(section('function canMarch(','const canSend ='),cx);
  cx.bodyUpkeep();
  assert.equal(cx.S.money,1000);assert.equal(f.body.upkeepDue,8000);
  assert.equal(cx.canGo(f),false);assert.equal(cx.canMarch({...f,lastDispatch:8}),false);
  cx.S.money=8000;assert.equal(cx.payBodyService(f),true);
  assert.equal(cx.S.money,0);assert.equal(cx.canGo(f),true);
});
test('주급 미납액 이월 및 잔액 음수 방지',()=>{
  const f={isLeader:false,grade:8,mp:100,mpMax:100};
  const cx={Math,S:{money:1000,moved:false,fixers:[f]},accFx:()=>false,INJ_COST:500,
    won:n=>n,addLog:()=>{},ac:()=>{},changeFixerTrust:()=>{},RENT_DAYS:28,rentForecast:()=>({total:0,base:0}),RENT_SALES:0.1};
  vm.createContext(cx);vm.runInContext(section('const WAGE_BY_GRADE','const TECH_BASE_PLUS'),cx);
  vm.runInContext(section('function officeFees(','async function review('),cx);
  cx.officeFees(7);assert.equal(cx.S.money,0);assert.equal(f.wageDue,1500);
  cx.S.money=5000;cx.officeFees(14);assert.equal(cx.S.money,1000);assert.equal(f.wageDue,0);
});
test('미리보기 시험 업적과 실제 성과 분리',()=>{
  for(const expr of [/function ltSave\(\)\{ if\(FXTEST\) return;/,
    /function achSave\(d\)\{ if\(FXTEST\)/,
    /function codexSave\(d\)\{ if\(FXTEST\)/,
    /function citySave\(d\)\{ if\(FXTEST\)/])assert.match(game,expr);
});
test('5인 미니게임 시험 및 마탄 설명',()=>{
  assert.match(game,/for\(let n=S\.fixers\.length;n<5;n\+\+\)/);
  assert.ok(production.includes('마탄 2발(6·7번째 탄환)'));
});
test('세계관: 죄종과 환상체의 의뢰 표시 분리',()=>{
  assert.match(game,/const requestDisplayKind = q =>/);
  const encounter=readFileSync(new URL("../public/abnormality-management-preview/encounter.js",import.meta.url),"utf8");
  assert.match(encounter,/a\.risk==="죄종"\?"죄종 조우":"환상체 의뢰"/);
});
test('자동 출동과 의뢰 카드 성공률 동일',()=>{
  assert.match(game,/function autoRate\(team, q\)\{ return rate\(team,q\)/);
  assert.match(game,/const base = rate\(team,q\)/);
});
test('목표 달성 시 의뢰 확정 성공',()=>assert.match(game,/else if\(r\.decisive===true[^\n]*\{ mgScore = r\.score; decisive = true;/));
test('피해 예측과 실제 정산 공통 계산 함수 사용',()=>{
  assert.match(game,/(?:const|let) pct = damagePercent\(f,q,success,w,mental,march/);
  assert.match(game,/mx\*damagePercent\(f,q,success,w,mental,march\)/);
});


test('고용 해결사의 신뢰 기본값과 창립 동료',()=>{
  assert.match(game,/hp:100, hpMax:100, mp:100, mpMax:100, trust:50, personality:/);
  assert.match(game,/S\.fixers\.push\(L,P\)/);
  assert.match(game,/const P2 = newFixer.*9, genStats\(9\)/);
  assert.match(game,/S\.fixers\.push\(P2\)/);
  assert.match(game,/P\.trust = P2\.trust = 65;/);
  assert.match(game,/L\.founder = P\.founder = P2\.founder = true/);
  assert.match(game,/if\(!f\.isLeader && !Number\.isFinite\(f\.trust\)\) f\.trust=f\.founder\?65:50/);
});
test('개인 신뢰는 0~100 범위, 대표는 제외',()=>{
  const cx={Math,toast:()=>{},S:{day:1,records:[],log:[]},addLog:()=>{},ac:()=>{}};vm.createContext(cx);
  vm.runInContext(section('function fixerTrust(','function initSurroundings('),cx);
  const f={name:'직원',trust:50,isLeader:false};
  cx.changeFixerTrust(f,4,'성공');assert.equal(f.trust,54);
  cx.changeFixerTrust(f,-3,'미납');assert.equal(f.trust,51);
  assert.match(f.lastTrustLoss,/신뢰 -3 · 미납/);assert.equal(cx.S.records.length,1);
  cx.changeFixerTrust(f,200,'상승');assert.equal(f.trust,100);
  cx.changeFixerTrust(f,-200,'하락');assert.equal(f.trust,0);
  const lead={isLeader:true,trust:60};cx.changeFixerTrust(lead,-3,'미납');assert.equal(lead.trust,60);
});
test('버전 변경 후 의뢰 보수를 반복 삭감하지 않음',()=>{
  const cx={VERSION:'v.a3.1.5.3',fixGrade1Threat:()=>{},Math,EARLY_DL_DAYS:14,REQ_BASE:{8:[20000]},migrateEgoStory169:()=>{},stripInvalidPromoExams:()=>{}};vm.createContext(cx);
  vm.runInContext(section('function repairRequestDeadline(','const NOM_P ='),cx);
  const d={v:'1.2.5.7',fixPay127:true,requests:[{grade:8,reward:10000,accepted:false}]};
  cx.migrate1247(d);cx.migrate1247(d);
  assert.equal(d.requests[0].reward,10000);assert.equal(d.v,cx.VERSION);
});
test('주변 사무소 초기 급수와 주간 폐업 확률',()=>{
  const cx={S:{day:1,officeGrade:8,log:[]},Math,gName:n=>n+'급',ac:()=>{},FINGER_NEWS:['손가락'],CITY_NEWS:['도시']};
  vm.createContext(cx);vm.runInContext(section('function jo(w, type){','/* 하루 마감'),cx);vm.runInContext(section('function initSurroundings(','const FINGER_NEWS='),cx);
  const D=cx.initSurroundings();
  assert.deepEqual(Array.from(D.offices.map(o=>o.grade)),[8,8,6]);
  assert.deepEqual(Array.from(D.offices.map(o=>o.p)),[.04,.04,.005]);
  cx.surroundingsHandOff({id:1,grade:8,client:'주민',text:'수색'});
  assert.equal(D.jobs.length,1);
  cx.S.day=5;cx.surroundingsTick();assert.notEqual(D.jobs[0].status,'수행 중');
});
test('폐지부는 12구 6%, 다른 구역 1%로 등장하고 지하 1~5층까지 구성된다',()=>{
  const floors=JSON.parse(game.match(/const RUINS_FLOORS=({[^;\n]+});/)[1]);
  const areas=JSON.parse(game.match(/const RUINS_AREAS=({[^;\n]+});/)[1]);
  assert.deepEqual(Array.from(Object.values(floors)),[1,2,3,4,5]);
  const m=Object.create(Math);m.random=()=>.0099;
  const cx={S:{day:10},Math:m,RUINS_FLOORS:floors,RUINS_AREAS:areas,threatOf:q=>q.threat};
  vm.createContext(cx);
  vm.runInContext(readFileSync(new URL('../public/bloodfiend-preview/contracts.js',import.meta.url),'utf8'),cx);
  vm.runInContext(section('function maybeRuinsRequest(','function ruinsPickNode('),cx);
  const q={kind:'일반',grade:8,threat:'도시 괴담',req:8};
  assert.equal(cx.maybeRuinsRequest({...q}).ruins.floor,1);
  const blood={...q,bloodfiend:true,bloodHuntType:'kin',foe:'4권속 혈귀'};
  assert.equal(cx.maybeRuinsRequest({...blood}).ruins,undefined);
  assert.equal(cx.maybeRuinsRequest({...blood},1).bloodfiend,undefined);
  m.random=()=>.01;assert.equal(cx.maybeRuinsRequest({...q}).ruins,undefined);
  cx.S.district={n:12};
  m.random=()=>.0599;assert.equal(cx.maybeRuinsRequest({...q}).ruins.floor,1);
  m.random=()=>.06;assert.equal(cx.maybeRuinsRequest({...q}).ruins,undefined);
});
test('폐지부 5층에도 휴식과 정보 수집 경로 가능',()=>{
  const rooms=JSON.parse(game.match(/const RUINS_ROOMS=({[^;\n]+});/)[1]);
  const m=Object.create(Math);m.random=()=>.5;
  const cx={RUINS_ROOMS:rooms,Math:m};vm.createContext(cx);
  vm.runInContext(section('function ruinsPickNode(','function makeRuinsMap('),cx);
  m.random=()=>.88;assert.equal(cx.ruinsPickNode(5,2).kind,'rest');
  m.random=()=>.99;assert.equal(cx.ruinsPickNode(5,2).kind,'intel');
});
test('엔케팔린 통 보상 및 매각 가격',()=>{
  const m=Object.create(Math);m.random=()=>0;
  const cx={S:{day:9,inventory:[]},Math:m,ac:()=>{},acSet:()=>{},won:n=>n};vm.createContext(cx);
  vm.runInContext(section('function ruinsReward(','const RUINS_FLOORS='),cx);
  cx.ruinsReward({id:1,ruins:{floor:5},ruinsResult:{cans:9,intel:2,won:4}},[]);
  const enk=cx.S.inventory.filter(x=>x.name==='엔케팔린 통');
  assert.equal(enk.length,5);assert.ok(enk.every(x=>x.pawnFixed===50000));
  assert.equal(cx.S.inventory.filter(x=>x.ruinsRare).length,1);
});
test('미확정 메인 스토리 미반영, 기존 연속 사건 유지',()=>{
  for(const phrase of ['function mainlineState()','mainlineSpawn()','const MAINLINE=','검은 출근부'])
    assert.equal(game.includes(phrase),false,phrase);
  assert.ok(game.includes('const ARCS = ['));
});

test('간직한 것의 기억은 소중한 대상과 분실 여부에 따라 달라진다',()=>{
  const cx=vm.createContext({S:{day:4}});
  vm.runInContext(section('const keepsakeMemories =','async function keepsakeScene('),cx);
  const before=[];
  for(const kind of ['사람','동료','물건']){
    const f={precious:{kind,text:'소중한 것'}};
    cx.rememberKeepsake(f,false);
    cx.rememberKeepsake(f,false);
    cx.rememberKeepsake(f,true);
    assert.equal(f.diary.length,2);
    assert.notEqual(f.diary[0],f.diary[1]);
    before.push(f.diary[0]);
  }
  assert.equal(new Set(before).size,3);
});
test('사무소 1~3차 확장: 대표 제외 2·5·7·10명 및 등급 조건',()=>{
  const cx={S:{officeExpansion:0,officeGrade:8,money:1200000,fixers:[{isLeader:true},{isLeader:false},{isLeader:false}]}};
  vm.createContext(cx);
  vm.runInContext(readFileSync(new URL('../public/story-preview/office-expansion.js',import.meta.url),'utf8'),cx);
  vm.runInContext(section('const OFFICE_EXTENSIONS = [','async function openRecruit(){'),cx);
  const cap=()=>vm.runInContext('officeCompanionMax()',cx);
  const can=()=>vm.runInContext('officeExpansionAllowed(officeExpansionNext())',cx);
  assert.equal(cap(),2); assert.equal(can(),true);
  cx.S.money=99999; assert.equal(can(),false);
  cx.S.money=1200000;
  cx.S.officeExpansion=1; assert.equal(cap(),5); assert.equal(can(),false);
  cx.S.officeGrade=5; assert.equal(can(),true);
  cx.S.officeExpansion=2; assert.equal(cap(),7); assert.equal(can(),false);
  cx.S.officeGrade=3; assert.equal(can(),true);
  cx.S.officeExpansion=3; assert.equal(cap(),10); assert.equal(can(),false);
  vm.runInContext('previewExpansion.state().wins.escort=5; S.day=2;',cx);
  assert.equal(cap(),10);
  cx.S=JSON.parse(JSON.stringify(cx.S));
  vm.runInContext('restoreOfficeExpansion(S)',cx);
  assert.equal(cap(),10);
  cx.S={money:5000,officeExpansion:{wins:{escort:9}},records:[
    {what:'사무소 확장',note:'1차 확장 · 동료 최대 5명 · 비용 100,000안'},
    {what:'사무소 확장',note:'1차 확장 · 동료 최대 5명 · 비용 100,000안'}
  ]};
  vm.runInContext('restoreOfficeExpansion(S); restoreOfficeExpansion(S)',cx);
  assert.equal(cap(),5);
  assert.equal(cx.S.officeOperations.wins.escort,9);
  assert.equal(cx.S.money,5000);

});
test('출동 인원: 일반 3명, 도시 악몽과 도시의 별 4명',()=>{
  const cx={threatOf:q=>q.threat||({9:'뜬소문',8:'도시 괴담',7:'도시 전설',6:'도시 전설',5:'도시 질병',4:'도시 질병',3:'도시 악몽',2:'도시 악몽',1:'도시의 별'})[q.grade]};
  vm.createContext(cx);
  vm.runInContext(section('const PARTY = {','function gearList('),cx);
  for(const [grade,cap] of [[9,3],[8,3],[7,3],[6,3],[5,3],[4,3],[3,4],[2,4],[1,4]]){
    assert.equal(vm.runInContext('partyMax({grade:'+grade+'})',cx),cap);
  }
  assert.equal(vm.runInContext('partyMax({grade:9,threat:"도시의 별"})',cx),4);
  assert.equal(vm.runInContext('partyMax({grade:1,threat:"도시 질병"})',cx),3);
  assert.equal(vm.runInContext('partyMax({grade:1,kind:"특색 심사"})',cx),1);
  assert.match(game,/team.length>partyMax\(q\)/);
  assert.match(game,/else if\(sel.length < partyMax\(q\)\)/);
});

test('동료 루트, 혈귀 전투와 공통 수색을 두 사이트에 유지한다',()=>{
  const previewGame=inlineScripts(preview).find(script=>script.includes('const VERSION ='));
  for(const [first,last] of [
    ['function mgSearch(ctx)','const WORK_GAIN']
  ]){
    assert.ok(previewGame.includes(section(first,last)),first);
  }
  // The preview layers relic effects onto the shared combat and management rules.
  for(const marker of ['function mgCombat(ctx)', 'async function resolveClash(si,option)', 'runPreviewAbnormalityCombat(', 'function ruinsWorkBase(', 'PreviewManagement.step(', 'PreviewRuinsCombat.prepare(']){
    assert.ok(game.includes(marker),marker);
    assert.ok(previewGame.includes(marker),marker);
  }
  assert.match(preview,/src="\/outskirts-preview\.js/);
  assert.match(production,/src="\/outskirts-preview\.js/);
  assert.match(production,/Araya\.night\(\)/);
  assert.match(preview,/src="\/preview-render\.js\?v=/);
  const renderer=readFileSync(new URL('../public/preview-render.js',import.meta.url),'utf8');
  assert.ok(renderer.includes(readFileSync(new URL('../public/araya-preview.js',import.meta.url),'utf8').trim()));
  for(const asset of ['data','engine','battle','encounter']){
    const path='/abnormality-management-preview/'+asset+'.js';
    const script=production.match(new RegExp('<script src="('+path+'[^"]*)"></script>'));
    assert.ok(script,asset);
    assert.ok(preview.includes(script[0]),asset);
  }
  assert.match(preview,/const VERSION = "v.a6.10.4";/);
  assert.match(production,/const VERSION = "v.a9.8.3";/);
  assert.match(production,/const SAVE_KEY = "problem-solver-office-save-v1";/);
  assert.match(preview,/const SAVE_KEY = "problem-solver-office-save-v1-preview";/);
  assert.match(production,/const FXTEST = false;/);
  for(const html of [production,preview]){
    assert.match(html,/<script src="\/story-preview\/companions.js\?[^"]+"><\/script>/);
    assert.match(html,/<script src="\/bloodfiend-preview\/(?:preview-)?contracts.js\?[^"]+"><\/script>/);
  }
  assert.match(preview,/bloodfiend-preview\/preview-rules\.js/);
  assert.match(production,/bloodfiend-preview\/preview-rules\.js/);
  assert.match(production,/createLeaderStories\(/);
});

test('공격 손패와 고유 기술 고정 칸이 분리되고 기존 장착은 안전하게 이관된다',()=>{
  const cx=vm.createContext({TECHS:{brace:{def:true},old:{},allout:{}},Math,document:{addEventListener(){}}});
  vm.runInContext(readFileSync(new URL("../public/bloodfiend-preview/preview-rules.js",import.meta.url),"utf8"),cx);
  vm.runInContext(section('const KEYWORD_NAMES=','function keywordCap('),cx);
  vm.runInContext(section('const SIGNATURE_TECHS =','function signatureLink('),cx);
  vm.runInContext(section('const MAX_BASIC_TECHS =','function syncAllStatVitals('),cx);
  const result=vm.runInContext(`(()=>{
    const keywordPlan={keys:["bleed","burn","tremor"],order:[0,1,2]};
    const leader={hp:100,grade:8,keywordPlan,tech:"allout",techs:["old","brace"],guardTech:"brace"};
    const partner={hp:100,grade:8,keywordPlan,tech:"old",techs:["old"]};
    const absent={hp:0};
    const office={fixers:[leader,partner,absent]};
    limitBasicTechs(leader);
    limitBasicTechs(partner);
    const initial=[leader.tech,leader.guardTech,partner.tech];
    const initialChoices=signatureCandidates(leader);
    const plan=signatureStudents(office).map(f=>[f,signatureCandidates(f)[0]]);
    if(office.fixers.some(f=>f.tech) || office.signatureTechs) throw new Error("장면 종료 전에 기술 지급");
    const taught=learnOfficeSignatures(office,plan);
    const earned=taught.map(([f])=>f.tech);
    const reloaded=JSON.parse(JSON.stringify(office));
    reloaded.fixers.forEach(limitBasicTechs);
    const stays=signatureStudents(reloaded).length;
    const before=reloaded.signatureTechs.slice();
    const veteran=limitBasicTechs({hp:100,grade:4,keywordPlan,tech:"sig_step"});
    const canRelearn=signatureCanRelearn(veteran);
    const veteranChoices=signatureCandidates(veteran);
    learnOfficeSignatures(reloaded,[[veteran,"sig_ember"]]);
    return {initial,earned,stays,before,after:reloaded.signatureTechs,initialChoices,canRelearn,veteranChoices,
      signatureCount:Object.keys(SIGNATURE_TECHS).length,deck:NORMAL_ATTACK_DECK};
  })()`,cx);
  const json=JSON.parse(JSON.stringify(result));
  assert.deepEqual(json.initial,[null,'brace',null]);
  assert.deepEqual(json.earned,['sig_seam','sig_seam']);
  assert.equal(json.stays,0);
  assert.deepEqual(json.initialChoices,['sig_seam','sig_stitch']);
  assert.ok(json.canRelearn);
  assert.ok(json.veteranChoices.includes('sig_ember'));
  assert.ok(!json.veteranChoices.includes('sig_echo'));
  assert.deepEqual(json.after.slice(0,json.before.length),json.before);
  assert.equal(json.signatureCount,15);
  assert.equal(json.deck.length,10);
  assert.ok(json.deck.every(card=>[0,6,7].includes(card)));
  assert.match(game,/data-combat-defense[\s\S]{0,450}data-signature-slot/);
});

test('화상은 턴 종료에 한 번 피해를 주고 진동은 부여한 턴에 유지된다',()=>{
  const cx=vm.createContext({esc:x=>x,document:{addEventListener(){}}});
  vm.runInContext(section('const KEYWORD_NAMES=','// 네 능력치의'),cx);
  const result=vm.runInContext(`(()=>{
    const enemy={hp:50,shield:2,name:"적"}, notes=[];
    keywordAdd(enemy,"burn",30);
    keywordAdd(enemy,"tremor",3);
    const immediate=keywordImpact(enemy,keywordSnapshot(enemy),1,notes);
    keywordBurn(enemy,notes);
    keywordDecay(enemy);
    const first=[enemy.hp,enemy.shield,enemy.burn,enemy.tremor];
    keywordDecay(enemy);
    return {immediate,first,later:enemy.tremor};
  })()`,cx);
  assert.deepEqual(JSON.parse(JSON.stringify(result)),{immediate:0,first:[40,0,9,3],later:1});
});

test('궁니르 금호봉은 다음 진동 공격에서 광란으로 바뀌고 기존 진동 발동을 대체한다',()=>{
  const cx=vm.createContext({esc:x=>x,document:{addEventListener(){}}});
  const start=preview.indexOf('const KEYWORD_NAMES=');
  vm.runInContext(preview.slice(start,preview.indexOf('// 네 능력치의',start)),cx);
  const result=vm.runInContext(`(()=>{
    const foe={}, notes=[];
    const planted=plantGungnir(foe,notes);
    activateGungnirFrenzy(foe,0,notes);
    const first=[planted,foe.tremor,foe.gungnirWound,!!foe.tremorFrenzy];
    keywordAdd(foe,"burn",1);
    activateGungnirFrenzy(foe,0,notes);
    const unrelated=foe.gungnirWound;
    keywordAdd(foe,"tremor",6);
    activateGungnirFrenzy(foe,0,notes);
    const converted=[foe.tremor,!!foe.gungnirWound,foe.tremorFrenzy];
    keywordAdd(foe,"tremor",50);
    const firstHit=keywordImpact(foe,keywordSnapshot(foe),1,notes);
    const secondHit=keywordImpact(foe,keywordSnapshot(foe),1,notes);
    return {first,unrelated,converted,firstHit,secondHit,clashCut:!!foe.stagger?.clash,remaining:foe.tremor};
  })()`,cx);
  assert.deepEqual(JSON.parse(JSON.stringify(result)),{
    first:[true,10,true,false],unrelated:true,converted:[6,false,true],
    firstHit:30,secondHit:30,clashCut:true,remaining:30
  });
});

test('침잠은 일반 대상에 추가 피해를 주고 보호막 대상에 더 강하다',()=>{
  const cx=vm.createContext({esc:x=>x,document:{addEventListener(){}}});
  vm.runInContext(section('const KEYWORD_NAMES=','// 네 능력치의'),cx);
  const result=vm.runInContext(`(()=>{
    const bare={hp:50,sink:8,shield:0}, shielded={hp:50,sink:8,shield:10};
    const first=keywordImpact(bare,keywordSnapshot(bare),1,[]);
    const second=keywordImpact(shielded,keywordSnapshot(shielded),1,[]);
    const intact=shielded.shield;
    const hpDamage=keywordShield(shielded,second,[]);
    return [first,second,intact,hpDamage,shielded.shield];
  })()`,cx);
  assert.deepEqual(Array.from(result),[8,12,10,2,0]);
});

test('고유 특수 키워드 12종의 발동·소멸·상한',()=>{
  const cx=vm.createContext({
    TECHS:{}, esc:String, document:{addEventListener(){}},
    foeDefenseDamage:(foe,dmg)=>Math.max(0,dmg-(foe.defense||0))
  });
  vm.runInContext(section('const KEYWORD_NAMES=','// 네 능력치의'),cx);
  vm.runInContext(section('const SIGNATURE_MARKS=','function knownSignature('),cx);
  const results=vm.runInContext(`(()=>{
    const notes=[], actor=()=>({name:"대상",hp:100});
    const T=id=>SIGNATURE_TECHS[id];
    const me=actor();
    const scar={...actor(),bleed:5};
    prepareSignatureMark(T("sig_seam"),scar,notes);
    signatureMarkTurnEnd(scar,notes);
    const scarFirst=scar.hp;
    signatureMarkTurnEnd(scar,notes);
    const blood={...actor(),bleed:7};
    prepareSignatureMark(T("sig_stitch"),blood,notes);
    keywordDecay(blood,signatureMarkTurnEnd(blood,notes));
    const flames=[["sig_ember",22,0],["sig_spark",17,3]].map(([id,cap,defense])=>{
      const foe={...actor(),defense};
      prepareSignatureMark(T(id),foe,notes);
      const raised=keywordCap("burn",foe);
      keywordAdd(foe,"burn",99);
      const hit=finishSignatureMark(T(id),me,foe,1,notes);
      return [raised,hit,foe.burn,keywordCap("burn",foe)];
    });
    const sink={...actor(),sink:8};
    const triple=id=>[1,2,3].map(()=>{
      prepareSignatureMark(T(id),sink,notes);
      return finishSignatureMark(T(id),me,sink,1,notes);
    });
    const panic=triple("sig_lamp"), shield=me.shield;
    me.shield=0;
    const submerge=triple("sig_rope"), self=me.hp;
    const echo={...actor(),tremor:9};
    prepareSignatureMark(T("sig_echo"),echo,notes);
    signatureMarkTurnEnd(echo,notes);
    const echoFirst=echo.hp;
    signatureMarkClashStart(echo,notes);
    keywordDecay(echo,signatureMarkTurnEnd(echo,notes));
    const axis={...actor(),tremor:9};
    prepareSignatureMark(T("sig_latch"),axis,notes);
    const axisFirst=finishSignatureMark(T("sig_latch"),me,axis,1,notes);
    prepareSignatureMark(T("sig_latch"),axis,notes);
    const axisSecond=finishSignatureMark(T("sig_latch"),me,axis,1,notes);
    const explosive={...actor(),charge:8};
    const primer=beginSignatureMark(T("sig_step"),explosive,actor(),false,notes);
    const primerCap=keywordCap("charge",explosive);
    const discharge=actor(), victim=actor();
    for(let i=0;i<3;i++){discharge.charge=10;beginSignatureMark(T("sig_handoff"),discharge,victim,false,notes);}
    const spirit=actor();
    beginSignatureMark(T("sig_palm"),spirit,victim,false,notes);
    for(let i=0;i<3;i++)beginSignatureMark(T("sig_turn"),spirit,victim,false,notes);
    return {effects:[...new Set(Object.values(SIGNATURE_TECHS).map(t=>t.mark))].length,scar:[scarFirst,scar.hp],blood:[blood.hp,blood.bleed],flames,
      panic:[...panic,shield],submerge:[...submerge,self],echo:[echoFirst,echo.hp,echo.tremor],axis:[axisFirst,axisSecond,axis.tremor,axis.coinDown],
      primer:[primer,primerCap,explosive.charge],discharge:[victim.hp,keywordCap("charge",discharge),discharge.charge],
      spirit:[spirit.signatureMarks.clear,spirit.signatureMarks.flash]};
  })()`,cx);
  assert.deepEqual(JSON.parse(JSON.stringify(results)),{
    effects:12,scar:[92,88],blood:[93,7],flames:[[22,33,12,12],[17,31,12,12]],panic:[0,0,8,8],submerge:[0,0,16,96],
    echo:[92,88,9],axis:[0,18,4,2],primer:[10,30,3],discharge:[85,15,0],spirit:[1,3]
  });
});

test('공방 무기는 구형 저장에서도 공격력이 적용되고 탄약 가격은 기존 가격의 90%다',()=>{
  const cx=vm.createContext({SHOP:[],Math});
  vm.runInContext(section('const WORKSHOP_ATTACK_CLASS=','const A_ ='),cx);
  vm.runInContext(section('const isUniqueWeapon','function combatFixedDamage'),cx);
  vm.runInContext(section('const AMMO_RULES =','const ammoCap ='),cx);
  const actual=vm.runInContext(`(()=>{
    const near={id:"m13",slot:"weapon",wtype:"great",power:13,tier:1,attack:workshopWeaponAttack(1,"great",13)};
    const gun={id:"n7",slot:"weapon",wtype:"gun",price:5000,power:4,attack:0};
    SHOP.push(near,gun);
    return [weaponAttack({id:near.id,power:13}),weaponAttack(gun),weaponAttack(gun,AMMO_BY.normal),weaponAttack(gun,AMMO_BY.logic),
      ammoUnitPrice(gun,"normal"),ammoUnitPrice(gun,"logic"),workshopWeaponAttack(2,"great",24),workshopWeaponAttack(1,"fist",13)];
  })()`,cx);
  assert.deepEqual(Array.from(actual),[14,0,4,9,720,7200,24,12]);
});

test('일반 장비는 해제와 재장착이 가능하고 고유 장비는 저장 후에도 소유자에게 귀속된다',()=>{
  const store=vm.runInNewContext(section('function isPersonalEquipment','function stowEgoEquipment')+`
    ;({unequipEquipment,equipStoredEquipment})`,{
    egoOccupies:(f,slot)=>f.ego===slot,
    relicLocked:(f,slot)=>!!f.gear[slot]?.relic,
  });
  const weapon={slot:'weapon',unique:true,owner:'1',mag:3,look:{add:['fixture']}};
  const armor={slot:'armor',unique:true,look:{type:2}};
  const fixer={id:1,gear:{weapon,armor}};
  const other={id:2,gear:{}};
  const state={inventory:[]};
  assert.equal(store.unequipEquipment(state,fixer,'weapon'),weapon);
  assert.equal(store.unequipEquipment(state,fixer,'armor'),armor);
  assert.equal(store.unequipEquipment(state,fixer,'weapon'),null);
  const saved=JSON.parse(JSON.stringify({state,fixer}));
  assert.match(store.equipStoredEquipment(saved.state,other,0),/소유자/);
  assert.match(store.equipStoredEquipment(saved.state,other,1),/소유자/);
  saved.fixer.gear.weapon={slot:'weapon',name:'교체 무기'};
  assert.equal(store.equipStoredEquipment(saved.state,saved.fixer,0),'');
  saved.fixer.ego='armor';
  assert.match(store.equipStoredEquipment(saved.state,saved.fixer,0),/E.G.O./);
  saved.fixer.ego=null;
  assert.equal(store.equipStoredEquipment(saved.state,saved.fixer,0),'');
  assert.deepEqual(saved.fixer.gear.weapon,weapon);
  assert.deepEqual(saved.fixer.gear.armor,{...armor,owner:1});
  assert.equal(saved.state.inventory.length,1);
  assert.equal(saved.state.inventory[0].name,'교체 무기');
  const accessory={slot:'acc',name:'공방 장신구'};
  const bound={slot:'armor',relic:true,bound:3,boundName:'귀속자',seal:1,sealFree:false};
  const wearer={id:3,name:'귀속자',bloodkin:true,gear:{acc:accessory,armor:bound}};
  assert.equal(store.unequipEquipment(saved.state,wearer,'armor'),bound);
  assert.equal(wearer.gear.armor,null);
  assert.match(store.equipStoredEquipment(saved.state,other,1),/귀속/);
  wearer.ego='armor';
  assert.match(store.equipStoredEquipment(saved.state,wearer,1),/E.G.O./);
  wearer.ego=null;
  const reloaded=JSON.parse(JSON.stringify(saved.state));
  assert.equal(store.equipStoredEquipment(reloaded,wearer,1),'');
  assert.deepEqual(wearer.gear.armor,bound);
  assert.equal(store.unequipEquipment(reloaded,wearer,'acc'),accessory);
  assert.equal(wearer.gear.acc,null);
  assert.equal(store.equipStoredEquipment(reloaded,other,1),'');
  assert.equal(other.gear.acc,accessory);
});

test('고유 무기와 개화 무기형·일체형의 공격력·합 위력·고정 피해를 적용한다',()=>{
  const cx=vm.createContext({SHOP:[],wGear:f=>f.gear.weapon,clamp:(n,lo,hi)=>Math.min(hi,Math.max(lo,n))});
  vm.runInContext(section('const egoHasWeapon','function egoStatBonus')+
    section('const egoExtraDamage','const egoShieldBase')+
    section('const MANG_EFFECTS','const shinOn')+
    section('const AMMO_RULES =','const ammoKey =')+
    section('const sealScale =','const sealPct =')+
    section('function weaponTierBonus','function normalAttackCards'),cx);
  const actual=vm.runInContext(`(()=>{
    const old={slot:"weapon",id:"m12",wtype:"blade",unique:true,power:10};
    const gun={slot:"weapon",id:"s4",wtype:"gun",unique:true,power:20};
    const workshop={slot:"weapon",wtype:"great",tier:2,attack:24};
    const relic={slot:"weapon",wtype:"blade",power:27,relic:true};
    const f={gear:{weapon:old}};
    const egos=["weapon","both"].map(type=>{
      const e={type};
      const w={ego:true,egoType:type,power:egoWeaponPower(e),tier:EGO_WORKSHOP_TIER};
      return [weaponAttack(w),weaponClashBonus(w),combatFixedDamage({ego:e,gear:{weapon:w}})];
    });
    return {
      unique:[weaponAttack(old),weaponClashBonus(old),combatFixedDamage(f)],
      egos,
      workshop:[weaponAttack(workshop),weaponClashBonus(workshop)],
      gun:[weaponAttack(gun),weaponAttack(gun,AMMO_BY.normal),weaponAttack(gun,AMMO_BY.logic)],
      relic:[weaponAttack(relic),weaponAttack({...relic,seal:1}),weaponAttack({...relic,seal:2}),weaponAttack({...relic,slot:"armor",power:undefined})]
    };
  })()`,cx);
  assert.deepEqual(JSON.parse(JSON.stringify(actual)),{
    unique:[25,5,3],egos:[[30,6,6],[27,4,4]],workshop:[24,4],gun:[0,25,30],relic:[31,23,16,0]
  });
});

test('의뢰 급수 보정은 공격에만 적용되며 다코인 감소는 3급부터다',()=>{
  const cx=vm.createContext({});
  vm.runInContext(section('function missionEnemySkill(','function coinDamage('),cx);
  const original={base:8,cp:3,coins:5};
  const results=[7,6,4,3,1].map(g=>cx.missionEnemySkill(original,g)).map(s=>[s.base,s.cp,s.coins]);
  assert.deepEqual(results,[[8,3,5],[9,4,5],[9,4,5],[10,4,4],[10,4,4]]);
  assert.equal(cx.missionEnemySkill({...original,coins:3},3).coins,3);
  const guard={...original,def:true};
  assert.equal(cx.missionEnemySkill(guard,3),guard);
});

test('고유 기술이 없는 인원이 있을 때만 첫 만남과 재등장 확률을 적용한다',()=>{
  const cx=vm.createContext({save(){},Math,NAMELESS_P:.035});
  vm.runInContext(section('function rescueDue(','const rescueVoices'),cx);
  assert.equal(vm.runInContext('rescueDue({},1,1,()=>0)',cx),false);
  assert.equal(vm.runInContext('rescueDue({},5,1,()=>.0874)',cx),true);
  assert.equal(vm.runInContext('rescueDue({},5,1,()=>.0876)',cx),false);
  assert.equal(vm.runInContext('rescueDue({},7,1,()=>1)',cx),true);
  assert.equal(vm.runInContext('rescueDue({},7,0,()=>0)',cx),false);
  assert.equal(vm.runInContext('rescueDue({namelessSeen:true},7,1,()=>1)',cx),false);
  assert.equal(vm.runInContext('rescueDue({namelessPending:true},7,1,()=>1)',cx),true);
  assert.equal(vm.runInContext(`(()=>{
    const d={};
    rescueDue(d,5,1,()=>1);
    return rescueDue(d,5,1,()=>0);
  })()`,cx),false);
});

test('미리보기는 위험한 수만 예고하며 인간형 적의 강공 뒤에는 일반 행동이 이어진다',()=>{
  const start=preview.indexOf('function nextHumanIntent('), end=preview.indexOf('function mgCombat(',start);
  assert.ok(start>=0&&end>start);
  const cx=vm.createContext({});
  vm.runInContext(preview.slice(start,end),cx);
  const intent=cx.nextHumanIntent;
  assert.equal(intent('probe',.1),'heavy');
  assert.equal(intent('probe',.7),'feint');
  assert.equal(intent('probe',.9),'probe');
  assert.equal(intent('feint',.9),'heavy');
  assert.equal(intent('heavy',.1),'guard');
  assert.equal(intent('heavy',.9),'probe');
  assert.equal(intent('guard',.1),'probe');
  assert.equal(cx.dangerousFoeSkill({heavy:true}),true);
  assert.equal(cx.dangerousFoeSkill({bossSig:'bark'}),true);
  assert.equal(cx.dangerousFoeSkill({danger:true}),true);
  assert.equal(cx.dangerousFoeSkill({}),false);
  assert.equal(cx.dangerousFoeSkill({def:true,danger:true}),false);
});

test('미리보기 문답 수색은 16개 장소를 제한 안에 구분한다',()=>{
  const start=preview.indexOf('const SEARCH_LOCATIONS ='), end=preview.indexOf('function mgSearch(',start);
  assert.ok(start>=0&&end>start);
  const cx=vm.createContext({});
  vm.runInContext(preview.slice(start,end),cx);
  vm.runInContext(`(()=>{
    if(SEARCH_LOCATIONS.length!==16 || Object.keys(SEARCH_QUESTIONS).length!==23) throw Error('수색 데이터 수');
    if(new Set(SEARCH_LOCATIONS.map(x=>x.tags.slice().sort().join())).size!==16) throw Error('구별되지 않는 후보');
    for(const location of SEARCH_LOCATIONS){
      for(const tag of location.tags) if(!Object.hasOwn(SEARCH_QUESTIONS,tag)) throw Error('질문이 없는 태그');
    }
    for(let seed=1;seed<=12;seed++) for(const goal of SEARCH_LOCATIONS){
      let state=seed, possible=SEARCH_LOCATIONS;
      const rng=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32);
      const asked=new Set();
      for(let left=7;possible.length>1 && left>0;left--){
        const options=searchQuestionOptions(possible,asked,left,rng);
        if(!options.length) throw Error('다음 질문 없음');
        const {id}=options[Math.floor(rng()*options.length)];
        const yes=goal.tags.includes(id);
        if(asked.has(id)) throw Error('중복 질문');
        asked.add(id);
        const remaining=possible.filter(place=>place.tags.includes(id)===yes);
        if(!remaining.includes(goal) || remaining.length>=possible.length) throw Error('잘못된 답변');
        possible=remaining;
      }
      if(possible.length!==1 || possible[0]!==goal) throw Error('질문 한도 내 미해결');
    }
  })()`,cx);
});

test('미리보기의 인간형 키워드, 환상체 압박, 죄종 및 뒤틀림 규칙이 분리된다',()=>{
  const cx=vm.createContext({
    clamp:(n,min,max)=>Math.min(max,Math.max(min,n)),
    isDistContract:q=>q.kind==='뒤틀림 토벌',
    threatOf:q=>q.threat
  });
  const sectionOf=(a,b)=>preview.slice(preview.indexOf(a),preview.indexOf(b,preview.indexOf(a)));
  vm.runInContext(sectionOf('const DIST_TIER =','const DIST_PLACES')+sectionOf('function combatDistortion(','function distAfter('),cx);
  vm.runInContext(sectionOf('function foeBalanceGrade(','function foeDefenseDamage('),cx);
  assert.equal(cx.foeBalance({},null,null,7).kw,0);
  assert.equal(cx.foeBalance({},null,null,6).kw,1);
  assert.equal(cx.foeBalance({},null,null,5).kw,2);
  assert.equal(cx.foeBalance({},null,null,4).kw,3);
  assert.equal(cx.foeBalance({},{risk:'ALEPH'},null,1).kw,0);
  assert.equal(cx.foeBalance({},{kill:true},null,9).hp,0);
  assert.ok(vm.runInContext('!AB_COMBAT_PRESSURE.ZAYIN && AB_COMBAT_PRESSURE.TETH.sp>0',cx));
  for(const [th,coins,fixedHit] of [['도시 질병',4,3],['도시 악몽',5,4],['도시의 별',6,5]]){
    const old={distFoe:{th,mp:25,cards:[{n:'찌르기',a:4,b:8},{n:'방패',a:4,b:7,def:true}]}};
    const foe=cx.combatDistortion(old);
    assert.equal(foe.fixedHit,fixedHit);
    assert.equal(foe.cards.length,1);
    assert.equal(foe.cards[0].normalCoins,coins);
    assert.equal(cx.foeBalance({},null,foe,1).kw,0);
    assert.equal(cx.foeBalance({},null,foe,1).def,0);
    assert.ok(cx.combatDistortion({kind:'뒤틀림 토벌',threat:th}).cards.every(card=>card.normalCoins===coins));
  }
});

for(const [file,html] of [['index.html',production],['preview.html',preview]]){
  test(file+' 이름이 잊혀진 자는 100일차부터 14일마다 등장하고 기존 기록을 유지한다',()=>{
    const source=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
    const state=(day,forgotten)=>({day,forgotten,requests:[],records:[]});
    const cx=vm.createContext({
      S:state(99), BOSS_DEF:{}, clamp:(n,lo,hi)=>Math.min(hi,Math.max(lo,n)),
      addLog:()=>{}, save:()=>{}, makeRequest:()=>({reward:1})
    });
    vm.runInContext(source('BOSS_DEF.forgotten=','const BOSS_ORDER')+
      source('function bossReq(','function bossSpawn(')+
      source('function bossAfter(','/* ================= 보스 이야기'),cx);
    const resolve=(success)=>{
      cx.bossAfter(cx.S.requests.shift(),success,[]);
    };
    cx.forgottenTick();
    assert.equal(cx.S.requests.length,0);
    cx.S.day=100;
    cx.forgottenTick();
    cx.forgottenTick();
    assert.equal(cx.S.requests.length,1);
    assert.equal(cx.S.requests[0].forgottenCount,1);
    assert.equal(cx.S.requests[0].deadline,null);
    assert.equal(cx.S.requests[0].accepted,true);
    assert.equal(cx.forgottenAllowed({boss:'rat'}),false);
    resolve(true);
    assert.equal(cx.forgottenAllowed({boss:'rat'}),true);
    assert.equal(cx.S.forgotten.next,114);
    cx.S.day=113;
    cx.forgottenTick();
    assert.equal(cx.S.requests.length,0);
    cx.S.day=114;
    cx.forgottenTick();
    assert.equal(cx.S.requests[0].forgottenCount,2);
    cx.S.day=140;
    cx.forgottenTick();
    assert.equal(cx.S.requests.length,1);
    resolve(false);
    assert.equal(cx.S.forgotten.next,154);
    assert.equal(cx.forgottenChances(),2);

    cx.S=state(170,{next:290,count:0});
    cx.forgottenTick();
    assert.equal(cx.S.requests[0].forgottenCount,1);
    assert.equal(cx.S.forgotten.next,184);
    cx.S=state(225,{next:360,count:2,failures:2});
    cx.forgottenTick();
    assert.equal(cx.S.requests.length,0);
    assert.equal(cx.S.forgotten.next,234);
    cx.S.day=234;
    cx.forgottenTick();
    assert.equal(cx.S.requests[0].forgottenCount,3);
    resolve(false);
    cx.S.day=255;
    cx.forgottenTick();
    assert.equal(cx.forgottenChances(),0);
    assert.equal(cx.S.requests.length,0);
  });
}


test('개업 능력치의 총합을 유지하면서 네 능력치 모두 주 능력치가 될 수 있다',()=>{
  const cx=vm.createContext({ATTRS:['str','agi','tec','wil'],rnd:()=>0});
  vm.runInContext(section('function founderStats','function newGame'),cx);
  for(const values of [[15,13,12,11],[11,9,8,7]]){
    const leaders=new Set();
    for(let i=0;i<4;i++){
      let draw=0;
      cx.rnd=(_low,high)=>draw++<i?high:0;
      cx.values=values;
      const stats=vm.runInContext('founderStats(values)',cx);
      assert.deepEqual(Object.values(stats).sort((a,b)=>b-a),values);
      leaders.add(Object.keys(stats).find(key=>stats[key]===values[0]));
    }
    assert.equal(leaders.size,4);
  }
});

test('4코인 이상인 공격은 3코인으로 줄고 경상부터 신이 피해 12를 막는다',()=>{
  const cx=vm.createContext({});
  vm.runInContext(section('function capAttackCoins','function clashCardSkill')+
    section('const SHIN_RATE','const shinRate'),cx);
  const results=vm.runInContext(`(()=>{
    const f={shin:true,hp:100,hpMax:100,mp:37,shinOff:true};
    const p={f,hp:76,max:100,sp:-20};
    trackBattleSpirit(p);
    const before=shinDamage(p,19);
    p.hp=75;
    const after=shinDamage(p,19);
    const activated=p.sp; p.sp=31; p.sp-=50;
    const attack=capAttackCoins({coins:5,cp:2,def:false});
    const defense=capAttackCoins({coins:4,cp:2,def:true});
    return [before,after,shinDamage(p,8),p.shinUsed,f.mp,attack.coins,attack.cp,defense.coins,activated,p.sp];
  })()`,cx);
  assert.deepEqual(Array.from(results),[19,7,0,true,37,3,3,4,15,15]);
});

test('망은 첫 세 겹을 실적으로 확정하고 마지막 두 겹은 적격 전투에서만 판정한다',()=>{
  const start=preview.indexOf('const mangPending =');
  const end=preview.indexOf('/* 성격별 전문 분야',start);
  assert.equal(section('const mangPending =','/* 성격별 전문 분야'),preview.slice(start,end));
  const context=vm.createContext({
    MANG_MAX:5,THREAT_GRADES:{뜬소문:[9],"도시 괴담":[8],"도시 전설":[7],"도시 질병":[5],"도시 악몽":[3],"도시의 별":[1]},
    threatOf:q=>q.threat,esc:x=>x,addLog(){}
  });
  vm.runInContext(preview.slice(start,end),context);
  vm.runInContext(`(()=>{
    for(const [layer,wins,threat,peak] of [[1,5,"뜬소문",0],[2,8,"도시 전설",1],[3,12,"도시 질병",2]]){
      const f={name:"해결사",mang:layer-1}, lines=[];
      const trial={q:{threat},battle:{frontline:true,hp:1,mangPeak:peak}};
      Math.random=()=>{throw Error("확정 수련에서 확률 판정");};
      countShinUse(f,lines);
      countShinUse(f,lines,{...trial,battle:{...trial.battle,hp:0}});
      countShinUse(f,lines,{...trial,battle:{...trial.battle,frontline:false}});
      if(peak)countShinUse(f,lines,{...trial,battle:{...trial.battle,mangPeak:peak-1}});
      for(let i=1;i<wins;i++)countShinUse(f,lines,trial);
      if(mangPending(f)||f.mangTraining.wins!==wins-1)throw Error("확정 실적 과다 적립");
      countShinUse(f,lines,trial);
      countShinUse(f,lines,trial);
      if(mangPending(f)!==1||lines.length!==1)throw Error("확정 획득 혹은 중복 지급");
    }
    for(const [layer,threat,chance] of [[4,"도시 질병",.01],[5,"도시 악몽",.0035]]){
      const f={name:"해결사",mang:layer-1},lines=[];
      const trial={q:{threat},battle:{frontline:true,hp:1,mangPeak:layer-1}};
      Math.random=()=>{throw Error("하위 의뢰에서 확률 판정");};
      countShinUse(f,lines,{...trial,q:{threat:layer===4?"도시 전설":"도시 질병"}});
      Math.random=()=>chance;
      countShinUse(f,lines,trial);
      if(mangPending(f))throw Error("확률 경계");
      Math.random=()=>chance/2;
      countShinUse(f,lines,trial);
      if(mangPending(f)!==1)throw Error("희귀 획득");
    }
    const saved={name:"기존 해결사",mang:2,mangPending:2,shinUses:95};
    countShinUse(saved,[],{q:{threat:"도시의 별"},battle:{frontline:true,hp:1,mangPeak:2}});
    if(mangPending(saved)!==2||saved.shinUses!==96)throw Error("기존 해금 손실");
  })()`,context);
});

test('망 단계는 효과가 누적되지 않고 망의 정신력 소모만 신의 하한을 통과한다',()=>{
  const cx=vm.createContext({});
  const effects=section('const SHIN_RATE','const shinRate');
  assert.ok(preview.includes(effects));
  vm.runInContext(effects,cx);
  const result=vm.runInContext(`(()=>{
    const out=[1,2,3,4,5].map(i=>Object.values(mangEffects(i)));
    const p={sp:20,shinLive:true};
    trackBattleSpirit(p);
    p.sp-=20;
    const normal=p.sp;
    const first=p.payMangSpirit(mangEffects(4).upkeep);
    p.sp-=5;
    const afterNonMang=p.sp;
    const second=p.payMangSpirit(mangEffects(5).upkeep);
    return {out,normal,first,afterNonMang,second,final:p.sp};
  })()`,cx);
  assert.deepEqual(JSON.parse(JSON.stringify(result)),{
    out:[[0,0,5,2],[0,0,10,4],[1,0,10,8],[1,0,15,14],[2,0,20,20]],
    normal:15,first:14,afterNonMang:1,second:1,final:0
  });
});

test('망으로 정신력이 소진되면 신과 망이 해당 전투에서 해제된다',()=>{
  const cx=vm.createContext({});
  vm.runInContext(section('const SHIN_RATE','const shinRate'),cx);
  const result=vm.runInContext(`(()=>{
    const member={f:{shin:true,mp:50},hp:60,max:100,sp:8,mangLive:0};
    trackBattleSpirit(member);
    activateBattleShin(member);
    member.mangLive=3;
    member.sp-=30;
    const protectedSp=member.sp;
    member.payMangSpirit(15);
    const exhaustedSp=member.sp;
    member.sp+=20;
    const damageAfterExhaustion=shinDamage(member,19);
    const canReactivate=activateBattleShin(member);
    const outOfReserve={f:{shin:true,mp:0},hp:50,max:100,sp:25,mangLive:1,shinLive:true};
    trackBattleSpirit(outOfReserve);
    outOfReserve.payMangSpirit(5);
    return [protectedSp,exhaustedSp,member.shinUsed,member.shinLive,member.mangLive,
      damageAfterExhaustion,canReactivate,outOfReserve.shinLive,outOfReserve.mangLive];
  })()`,cx);
  assert.deepEqual(Array.from(result),[15,0,true,false,0,19,false,false,0]);
});


test('대표는 장착품과 귀속 보관품을 합쳐 종류별로 유물 하나만 신규 획득한다',()=>{
  const env={egoOccupies:()=>false};
  const allowed=vm.runInNewContext(section('function ownedRelicSlots','function relicFit')+'\nrelicEligible',env);
  const leader={id:1,isLeader:true,gear:{weapon:{slot:'weapon',relic:true,bound:1}}};
  const colleague={id:2,gear:{armor:{slot:'armor',relic:true,bound:2}}};
  const office={fixers:[leader,colleague],inventory:[{slot:'acc',relic:true,bound:'1'}]};
  const available=f=>['weapon','armor','acc'].filter(slot=>allowed(office,f,slot));
  assert.deepEqual(available(leader),['armor']);
  assert.deepEqual(available(colleague),['weapon','acc']);
  office.inventory.push({slot:'armor',relic:true,bound:1});
  assert.deepEqual(available(leader),[]);
});
