import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

test('두 창립 동료만 서로 다른 사연을 받아 간격을 두고 진행한다',async()=>{
  const members=[
    {id:1,isLeader:true,founder:true},
    {id:2,name:'유나',founder:true,personality:'정의감',hp:100},
    {id:3,name:'서진',founder:true,personality:'정의감',hp:100},
    {id:4,name:'새 동료',personality:'공격적',hp:100}
  ];
  const S={day:11,officeGrade:8,fixers:members};
  const d={}, scenes=[];
  const cx=vm.createContext({S,pick:items=>items[0],save(){},render(){},esc:x=>x,jo:(n,p)=>n+p,
    beginStory(){},addStoryLog(){},changeFixerTrust(){},
    vnPlay:async(title,lines,ask,options)=>{scenes.push({title,lines});return options?.[1];},
    modal:async()=>0});
  for(const file of ['scripts.js','route.js']) vm.runInContext(readFileSync(new URL('../public/founder-stories/'+file,import.meta.url),'utf8'),cx);
  const route=vm.runInContext('createFounderStories({beginStory,addStoryLog})',cx);
  assert.equal(route.next(d,members),null);
  S.day=12;
  const opening=route.next(d,members);
  assert.deepEqual(Array.from(d.founderStories,s=>[s.actor,s.id]),[[2,'middle'],[3,'duel']]);
  await route.show(d,opening.story);
  assert.equal(scenes[0].title,'앙갚음 · 발단');
  assert.equal(route.next(d,members),null);
  for(const day of [16,20,23,30]){
    S.day=day;
    await route.show(d,route.next(d,members).story);
  }
  assert.equal(scenes.at(-1).title,'앙갚음 · 후일담');
  S.day=37;
  assert.equal(route.next(d,members),null);
  S.day=38;
  assert.equal(route.next(d,members).story.actor,3);
});
