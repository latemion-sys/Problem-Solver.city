import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const names=['grade8.js','grade7.js','grade6-a.js','grade6-b.js','route.js'];
function setup(){
  const members=[{id:1,isLeader:true,grade:8,hp:100,name:'대표'},{id:2,hp:100,name:'한별'},{id:3,hp:100,name:'여울'}];
  const S={day:4,officeGrade:8,fixers:members,nextId:1,requests:[]};
  const scenes=[];let root=0,choice=0;
  const cx=vm.createContext({S,pick:a=>a[root],save(){},render(){},officeTrustTier:()=>0,forgottenPending:()=>false,
    ATTR_NAME:{str:'근력',agi:'민첩',tec:'재주',wil:'의지'},
    REQ_BASE:{8:[6750,15,'도시 괴담'],7:[10125,21,'도시 전설'],6:[20250,26,'도시 전설']},
    vnPlay:async(title,lines,ask,opts)=>{scenes.push({title,lines});return opts?.[choice];},
    beginStory(){},addStoryLog(){}});
  for(const file of names)vm.runInContext(readFileSync(new URL('../public/leader-stories/'+file,import.meta.url),'utf8'),cx);
  const route=vm.runInContext('createLeaderStories({beginStory,addStoryLog})',cx);
  return {S,scenes,route,cx,root:i=>{root=i;},choice:i=>{choice=i;}};
}
test('15개 시작 사건과 30개 7급, 60개 6급 사건 및 모든 선택지 연결',()=>{
  const {cx}=setup();
  const counts=vm.runInContext('[8,7,6].map(g=>Object.values(leaderStoryBook).filter(c=>c.grade===g).length)',cx);
  assert.deepEqual(Array.from(counts),[15,30,60]);
  assert.equal(vm.runInContext('Object.values(leaderStoryBook).every(c=>c.options.length===2 && c.options.every(o=>o.attrs.length && o.ok && o.fail) && (c.grade===6 || c.options.every((_,i)=>leaderStoryBook[c.id+"-"+(i+1)])))',cx),true);
});
test('성공률은 최소 60%, 능력치 보정은 최대 100%',()=>{
  const {cx}=setup();const chance=vm.runInContext('leaderStoryChance',cx);
  assert.equal(chance(-100,15),60);assert.equal(chance(0,15),60);
  assert.equal(chance(15,15),80);assert.equal(chance(30,15),100);assert.equal(chance(999,15),100);
});
test('모든 초기 사건·선택·성패 조합에서 후속 경로와 동료 이름 보존',async()=>{
  for(let root=0;root<15;root++)for(let bits=0;bits<8;bits++)for(let results=0;results<8;results++){
    const h=setup();h.root(root);let d={},id=String(root+1).padStart(2,'0');
    for(let stage=0;stage<3;stage++){
      const choice=(bits>>stage)&1,success=(results>>stage)&1;
      assert.equal(h.route.next(d).kind,'leaderStory');h.choice(choice);await h.route.show(d);
      const q=h.S.requests[0];assert.equal(q.leaderStory.id,id);assert.equal(q.leaderStory.choice,choice);assert.equal(q.grade,8-stage);
      assert.equal(h.scenes.at(-1).lines[2][0],stage?'새별':'한별');
      assert.equal(h.scenes.at(-1).lines[3][0],'여울');
      assert.equal(h.route.next(d),null);d=JSON.parse(JSON.stringify(d));assert.equal(h.route.next(d),null);
      h.S.requests=[];assert.equal(h.route.finish(d,q,success?'success':'failure',h.S.fixers),true);
      assert.equal(h.route.finish(d,q,'failure',[]),false);
      h.S.day++;assert.equal(h.route.next(d).kind,'leaderStory');await h.route.show(d);
      assert.equal(d.leaderStory.history.at(-1).result,success?'success':'failure');
      id+='-'+(choice+1);
      if(stage<2){assert.equal(d.leaderStory.id,id);h.S.day+=3;assert.equal(h.route.next(d),null);h.S.fixers[0].grade--;h.S.fixers[1].name='새별';}
      else {assert.equal(d.leaderStory.nextId,id);assert.equal(d.leaderStory.phase,'done');}
    }
    assert.equal(d.leaderStory.history.length,3);
  }
});
test('보류와 의뢰 소멸 및 동료가 없는 경우에도 막히지 않음',async()=>{
  const h=setup(),d={};h.S.fixers.splice(1);h.route.next(d);h.choice(2);await h.route.show(d);
  assert.equal(d.leaderStory.phase,'offer');assert.equal(h.S.requests.length,0);
  h.S.day+=3;h.choice(0);await h.route.show(d);assert.equal(h.scenes.at(-1).lines.length,2);
  h.S.requests=[];assert.equal(h.route.next(d),null);h.S.day++;await h.route.show(d);
  assert.equal(d.leaderStory.id,'01-1');assert.equal(d.leaderStory.history[0].result,'failure');
});
