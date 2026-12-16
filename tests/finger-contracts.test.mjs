import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const src=readFileSync(new URL("../public/story-preview/office-expansion.js",import.meta.url),"utf8");
function setup({day=40,grade=4,rolls=[],choice=1}={}){
  const S={day,officeGrade:grade,requests:[],fixers:[{id:1,grade:4,hp:100}],nextId:1};
  const math=Object.create(Math);math.random=()=>rolls.length?rolls.shift():0;
  const calls=[],notes=[];
  const ctx=vm.createContext({S,ac(k){S[k]=(S[k]||0)+1},achCheck(){},Math:math,FXTEST:true,
    makeRequest:(g,opts)=>({id:S.nextId++,grade:g,...opts,reward:5000}),
    vnPlay:async(t,l,a,opts)=>opts?{k:choice}:null,save(){},render(){},addLog:n=>notes.push(n),
    canGo:()=>true,forgottenAllowed:()=>true,dispatch:async(...args)=>calls.push(args),partyMax:()=>3,esc:s=>s,toast(){}});
  vm.runInContext(src+"\nthis.api=previewExpansion;",ctx);
  return {S,api:ctx.api,calls,notes};
}
test("four factions with four distinct authored jobs each; risk differs by etiquette and school",()=>{
  const {api}=setup();
  assert.equal(Object.values(api.fingerJobs).flat().length,16);
  assert.equal(new Set(Object.values(api.fingerJobs).flat().map(j=>j.id)).size,16);
  assert.equal(api.fingerRisk("thumb",{}),.7);assert.equal(api.fingerRisk("thumb",{},true),1);
  assert.equal(api.fingerRisk("index",{}),0);assert.equal(api.fingerRisk("middle",{}),.95);
  assert.equal(api.fingerRisk("ring",{human:true}),.2);assert.equal(api.fingerRisk("ring",{}),0);
});
test("posted job denial queues a single non-expiring direct combat and settlement clears it",async()=>{
  const {api,S,calls}=setup();
  await api.testFinger("thumb","late-interest");
  const q=S.requests[0];assert.equal(q.officeExpansion.type,"fingerJob");assert.equal(q.foe,"채무자가 고용한 해결사");
  api.finish(q,"decline");api.finish(q,"decline");S.requests=[];
  assert.equal(api.nextFactionStory().key,"fingerDefense");
  await api.startFaction("fingerDefense");
  const defense=S.requests[0];assert.equal(defense.fingerDefense,true);assert.equal(defense.accepted,true);
  assert.equal(defense.deadline,null);assert.equal(defense.reward,0);assert.equal(calls[0][2],"play");
  api.finish(defense,"success");assert.equal(api.fingerState().reprisal,undefined);
});
test("Index refusal never triggers the prescript punishment; ordinary Ring materials never trigger reprisal",async()=>{
  for(const [key,job] of [["index","blue-bell"],["ring","rust-pigment"]]){
    const {api,S,calls}=setup({choice:0});
    await api.testFinger(key,job);assert.equal(api.fingerState().reprisal,undefined);assert.equal(S.requests.length,0);assert.equal(calls.length,0);
  }
});
test("human-material Ring and Middle refusal can trigger a defense",async()=>{
  for(const [key,job] of [["ring","wild-frame"],["middle","smashed-table"]]){
    const {api,S,calls}=setup({choice:0,rolls:[0,0,0]});
    await api.testFinger(key,job);assert.equal(S.requests[0].fingerDefense,true);assert.equal(calls.length,1);
  }
});
test("test mode bypasses rank and time, but normal scheduling respects both",async()=>{
  const {api,S}=setup({day:1,grade:9});
  assert.equal(api.nextFactionStory(),null);await api.testFinger("index","left-shoe");assert.equal(S.requests[0].client,"검지 수행자");
});
test("successful job records its ending without reprisal; following offer observes cooldown",async()=>{
  const {api,S,notes}=setup();
  await api.testFinger("ring","glass-voice");const q=S.requests[0];
  api.finish(q,"success");assert.equal(api.fingerState().pending,undefined);assert.equal(api.fingerState().reprisal,undefined);
  assert.ok(notes.some(n=>n.includes("마지막 판까지 확인")));assert.equal(api.fingerState().nextDay,46);
});
test("검지 제안과 의뢰 완료의 업적 기록은 정산을 반복해도 한 번만 증가한다",async()=>{
  const {api,S}=setup();
  await api.testFinger("index","left-shoe");
  assert.equal(S.idxGot,1);
  const q=S.requests[0];
  api.record(q,S.fixers,true,[]);api.record(q,S.fixers,true,[]);
  assert.equal(S.idxDone,1);assert.equal(S.finger_index,1);
});
