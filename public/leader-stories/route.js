"use strict";
// 각 사건 ID는 최초 사건과 이전 선택을 보존한다. 성패는 ID에 영향을 주지 않는다.
const leaderStoryRows = [...leaderStories8,...leaderStories7,...leaderStories6a,...leaderStories6b];
const leaderStoryBook = Object.fromEntries(leaderStoryRows.map(row=>{
  const [id,title,client,lead,voice,first,second,...choices]=row;
  const options=[0,1].map(i=>{
    const [text,code,ok,fail]=choices.slice(i*4,i*4+4);
    const attrMap={s:"str",a:"agi",t:"tec",w:"wil",g:"agi"};
    const attrs=[...new Set([...code].map(c=>attrMap[c]).filter(Boolean))];
    const kind=code.endsWith("H")?"호위":code.endsWith("S")?"수색":"일반";
    return {text,attrs,kind,ok,fail};
  });
  return [id,{id,title,client,lead,voice,first,second,grade:8-id.split("-").length+1,options}];
}));
const leaderStoryRoots=leaderStoryRows.filter(r=>r[0].length===2).map(r=>r[0]);
// 대표 이야기만 적용. 기존 팀 전력(능력치와 장비 보정)을 이용하며 피로 등의 보정으로도 60% 미만이 되지 않는다.
function leaderStoryChance(p,req){
  const ratio=Math.max(0,Number(p)||0)/Math.max(1,Number(req)||1);
  return Math.min(100,60+Math.floor(20*ratio));
}
function createLeaderStories({beginStory,addStoryLog}){
  const currentMembers=()=>S.fixers.filter(f=>!f.isLeader&&f.hp>0);
  function next(d){
    if(!S||S.over||S.ending||S.day<4) return null;
    const leader=S.fixers.find(f=>f.isLeader&&f.hp>0);
    if(!leader || leader.grade>8) return null;
    if(!d.leaderStory){
      d.leaderStory={id:pick(leaderStoryRoots),phase:"offer",due:S.day,history:[]};
      save();
    }
    const a=d.leaderStory;
    if(a.phase==="done") return null;
    if(a.phase==="field"){
      if(S.requests.some(q=>q.leaderStory?.id===a.id && q.leaderStory.choice===a.choice)) return null;
      a.result="failure"; a.phase="epilogue"; a.due=S.day+1; save(); return null;
    }
    if(S.day<(a.due||0)) return null;
    const c=leaderStoryBook[a.id];
    if(!c || (a.phase==="offer"&&leader.grade>c.grade)) return null;
    if(typeof forgottenPending==="function" && forgottenPending()) return null;
    return {kind:"leaderStory"};
  }
  function finish(d,q,result,team){
    const a=d?.leaderStory;
    if(!a || a.phase!=="field" || !q?.leaderStory || a.id!==q.leaderStory.id || a.choice!==q.leaderStory.choice) return false;
    a.result=result==="success"?"success":"failure";
    a.participants=(team||[]).filter(f=>!f.isLeader).map(f=>f.id);
    a.phase="epilogue"; a.due=S.day+1;
    return true;
  }
  async function show(d){
    const game=S,a=d.leaderStory,c=leaderStoryBook[a?.id];
    if(!c||!a||!["offer","epilogue"].includes(a.phase)) return;
    const members=currentMembers(), leader=game.fixers.find(f=>f.isLeader);
    if(!leader) return;
    if(a.phase==="epilogue"){
      const o=c.options[a.choice];
      if(!o) return;
      const success=a.result==="success";
      const speaker=members.find(f=>(a.participants||[]).includes(f.id)) || members[0];
      const lines=[["",success?o.ok:o.fail]];
      if(speaker) lines.push([speaker.name,success?"대표, 의뢰인한테 마지막 연락까지 했어요. 이제 사무소로 돌아가죠.":"대표. 그 사람, 다시 연락해 올까요? 전화번호는 아직 지우지 말죠."]);
      beginStory(d);
      await vnPlay("대표 이야기 · "+c.title+" · 후일담",lines,null,null);
      if(S!==game || d.leaderStory!==a) return;
      a.history.push({id:c.id,title:c.title,grade:c.grade,choice:a.choice+1,result:a.result,day:game.day});
      addStoryLog("대표 이야기 · "+c.title+" · 후일담",success?"의뢰 성공":"의뢰 실패");
      const nextId=c.id+"-"+(a.choice+1);
      a.lastChoice=a.choice+1;
      delete a.choice; delete a.result; delete a.participants;
      if(leaderStoryBook[nextId]){
        a.id=nextId; a.phase="offer"; a.due=game.day+3;
      }else{
        // 6급까지의 선택을 보존한다. 5급 분기는 후속 업데이트에서 이어 붙일 수 있다.
        a.nextId=nextId; a.phase="done"; a.due=null;
      }
      save(); render(); return;
    }
    const first=members[0],second=members[1]||first;
    const lines=[["",c.lead],[c.client,c.voice]];
    if(first) lines.push([first.name,c.first]);
    if(second) lines.push([second.name,c.second]);
    const choices=c.options.map((o,i)=>({k:i,t:o.text+" ("+o.attrs.map(k=>ATTR_NAME[k]).join("·")+")"}));
    choices.push({k:"later",t:"나중에 의뢰 내용을 다시 확인한다."});
    beginStory(d);
    const choice=await vnPlay("대표 이야기 · "+c.title,lines,"어느 쪽의 의뢰를 맡을까?",choices);
    if(S!==game || d.leaderStory!==a || !choice) return;
    if(choice.k==="later"){
      a.due=game.day+3; save(); render(); return;
    }
    if(!Number.isInteger(choice.k)||!c.options[choice.k]) return;
    const o=c.options[choice.k], grade=c.grade, [base,req,threat]=REQ_BASE[grade];
    // 별도 사건 표시만 추가하고 출동·성장·보수·부상·신뢰도는 기존 계약 정산을 사용한다.
    const t=officeTrustTier();
    const q={
      id:game.nextId++,clientOfficeGrade:game.officeGrade,kind:o.kind,attrs:o.attrs.slice(),
      grade,threat,risk:null,abno:null,hazard:false,goal:null,foe:null,chase:null,
      client:c.client,text:o.text,story:[c.lead,o.text,"대표가 반드시 동행하는 개인 의뢰입니다. 능력치 판정의 최소 성공률은 60%입니다."],
      storyAuth:true,reward:Math.round(base*(1+0.1*t)/100)*100,req,deadline:7,loot:null,special:true,accepted:false,
      leaderStory:{id:c.id,choice:choice.k,title:c.title}
    };
    if(t) q.trustBonus=t;
    a.choice=choice.k; a.phase="field";
    game.requests.unshift(q);
    addStoryLog("대표 이야기 · "+c.title,"의뢰 게시판 등록: "+o.text);
    save(); render();
  }
  return {next,show,finish};
}
