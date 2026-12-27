import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const preview = read('../public/preview.html');
const production = read('../public/index.html');
const engine = read('../public/lake-preview/voyage.js');

function loadLake(){
  let seed = 814;
  const math = Object.create(Math);
  math.random = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
  const window = {};
  const document = {createElement:()=>({}),head:{appendChild(){}}};
  vm.runInNewContext(engine,{window,document,Math:math});
  return window.OfficeLake;
}

test('운영과 미리보기에서 대호수 항해, 업데이트 내역, 시험 버튼을 연결한다',()=>{
  for(const html of [production,preview]){
    assert.match(html,/\["v\.a5\.1\.3",/);
    assert.match(html,/웰치어스에서 보라색 캔을 마실 시 전용 이벤트 및 관련 업적이 추가됩니다\./);
    assert.match(html,/src="\/lake-preview\/voyage\.js"/);
    assert.match(html,/data-ab="purple-can">보라색 캔 받아 마시기/);
  }
});

test('한 항해에는 다른 호수 세 곳을 배치하고 50곳 모두에서 장면과 규칙을 읽을 수 있다',()=>{
  const lake=loadLake(), seen=new Set();
  for(let i=0;i<300;i++){
    const route=lake.createRoute();
    assert.equal(route.length,3);
    assert.equal(new Set(route).size,3);
    route.forEach(id=>seen.add(id));
  }
  assert.equal(seen.size,50);
  for(let id=1;id<=50;id++){
    lake.start(id);
    const {text,choices,law,limit}=lake.scene();
    assert.ok(text && law && choices.length>=1,id);
    assert.doesNotMatch([text,...choices].join(' '),/\{[^}]+\}/);
    assert.ok(limit>=3 && limit<=6,id);
  }
});

test('이름 없는 물길은 네 번 기다려야 통과하고 금기를 어기면 실패한다',()=>{
  const lake=loadLake();
  const choose=label=>lake.choose(lake.scene().choices.findIndex(choice=>choice===label));
  lake.start(8);
  assert.equal(choose('등불을 끈다'),'failed');
  lake.start(8);
  for(let i=0;i<4;i++) assert.equal(choose('등불을 그대로 지키며 기다린다.'),null);
  assert.equal(choose('젓는다'),'passed');
});

test('대항해는 고유 호수만 세고 콜 미 이스마엘은 대호수 업적 전체를 요구한다',()=>{
  const starts=preview.indexOf('const lakeUniqueCount =');
  const ends=preview.indexOf('ACH_RAW.push(...bfAchievements(), ...Araya.achievements());',starts);
  const ACH_RAW=[], lt={set:{lakeUnique:[1,1,2,51]}};
  vm.runInNewContext(preview.slice(starts,ends),{ACH_RAW,ltLoad:()=>lt});
  assert.equal(ACH_RAW.length,17);
  const great=ACH_RAW.find(row=>row[2]==='대항해');
  const final=ACH_RAW.find(row=>row[2]==='콜 미 이스마엘');
  assert.equal(great[5](),'2/50');
  const ids=Array.from({length:50},(_,i)=>i+1);
  const X={L:{lakeArrival:20,lakeCrossed:50,lakeReturn:0},L$set:{lakeUnique:ids,lakeLaws:ids}};
  assert.equal(great[4](X),true);
  assert.equal(final[4](X),false);
  X.L.lakeReturn=1;
  assert.equal(final[4](X),true);
});
