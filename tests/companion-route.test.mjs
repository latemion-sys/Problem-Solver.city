import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const script=readFileSync(new URL('../public/story-preview/companions.js',import.meta.url),'utf8');

function setup(){
  let answer='aid', nextId=1;
  const scenes=[];
  const lead={id:1,name:'대표',isLeader:true,hp:100};
  const member={id:2,name:'이담',personality:'공격적',hp:100,hpMax:100,mp:100,mpMax:100,trust:78,grade:8,hiredDay:1};
  const S={day:10,officeName:'서편 사무소',officeGrade:8,fixers:[lead,member],requests:[],records:[]};
  const cx=vm.createContext({
    S, fixerTrust:f=>f.trust, pick:items=>items[0], jo:(name,particle)=>name+particle,
    vnPlay:async (title,lines,ask,options)=>{ scenes.push({title,lines,ask,options}); return options?.find(o=>o.k===answer); },
    makeRequest:(grade,options)=>({id:nextId++,grade,...options}), save:()=>{}, render:()=>{},
    changeFixerTrust:(f,delta)=>{f.trust+=delta;}, changeOfficeTrust:()=>{},
    removeFixer:f=>{S.fixers=S.fixers.filter(x=>x!==f);},
    bloomEgo:async f=>{f.ego={type:'weapon'};}, beginStory:()=>{}, addStoryLog:()=>{}
  });
  vm.runInContext(script,cx);
  const route=vm.runInContext('createCompanionRoute({beginStory,addStoryLog})',cx);
  const d={companions:{arcs:{},route:'companions',nextCase:10}};
  return {S,member,d,route,scenes,answer:value=>{answer=value;}};
}

test('동료의 사연은 성격과 겪은 일에 따라 달라지고 직접 개입에 실패하면 사망할 수 있다',async()=>{
  const {S,member,d,route,scenes}=setup();
  assert.equal(route.next(d).actor,member);
  await route.startCase(d,member);
  assert.equal(d.companions.arcs[member.id].caseKey,'gate');
  assert.equal(S.requests[0].companionDirect,true);
  assert.equal(scenes[0].options.length,3);
  assert.match(scenes[0].ask,/목숨/);
  member.hp=35;
  route.settle(d,S.requests.shift(),'failure',[member]);
  assert.equal(route.next(d),null);
  S.day=11;
  const event=route.next(d);
  await route.outcome(d,event.arc);
  assert.equal(S.fixers.length,1);
  assert.equal(event.arc.ending,'lost');

  const seasoned=setup();
  seasoned.member.done=10;
  await seasoned.route.startCase(seasoned.d,seasoned.member);
  assert.equal(seasoned.d.companions.arcs[seasoned.member.id].caseKey,'credit');
});

test('현장 결말과 이후의 선택으로 동료가 개화하고 100일차 결말 후에도 이야기가 이어진다',async()=>{
  const {S,member,d,route,answer}=setup();
  await route.startCase(d,member);
  route.settle(d,S.requests.shift(),'success',[member]);
  S.day=11;
  await route.outcome(d,route.next(d).arc);
  const arc=d.companions.arcs[member.id];
  assert.equal(arc.ending,'success');

  S.day=38;
  Object.assign(member,{grade:3,done:18,mp:32});
  assert.equal(route.next(d).kind,'companionRevisit');
  answer('hear');
  await route.revisit(d,arc);
  assert.equal(member.ego.type,'weapon');
  assert.equal(arc.ending,'ego');
  assert.equal(route.next(d),null);

  S.day=100;
  assert.equal(route.next(d).kind,'companionEnding');
  answer('keys');
  await route.ending(d);
  assert.equal(d.companions.ended.day,100);
  assert.equal(S.records[0].what,'루트 엔딩');
  S.day=101;
  assert.equal(route.next(d).kind,'companionEcho');
  await route.echo(d,arc);
  assert.equal(arc.echo,true);
});
