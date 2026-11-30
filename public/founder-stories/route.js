"use strict";

const founderStoryPreferences = {
  공격적:["duel","middle"], 신중함:["ring","thumb"], 헌신:["lake","middle"],
  냉소:["thumb","ring"], 충동적:["duel","lake"], 침착함:["lake","ring"],
  집요함:["ring","thumb"], 낙천적:["lake","duel"], 비관적:["thumb","lake"],
  오만함:["duel","ring"], 소심함:["thumb","lake"], 정의감:["middle","duel"],
  탐욕:["thumb","middle"], 다정함:["lake","middle"], 무심함:["thumb","ring"],
  광기:["ring","duel"]
};

const founderFieldSteps = {
  duel:["공증본을 주심에게 전달한다","심판석 앞에서 흥행꾼을 막는다","첫 상처가 나면 주심에게 알린다"],
  ring:["출품자에게 조각상을 돌려준다","조각상의 안쪽을 드러낸다","심사위원에게 이빨 자국을 보여 준다"],
  lake:["떼어 낸 선저판의 번호를 적는다","같은 번호를 쓴 배를 찾아간다","부식된 선저판을 확인하고 선주에게 알린다"],
  middle:["다친 아우에게 당시 상황을 듣는다","맞은편에 앉았던 손님을 찾는다","두 사람의 말을 맞춰 장부 담당자에게 전한다"],
  thumb:["재단대 아래에서 남은 원단을 찾는다","재단사에게 원단을 건네 소매를 맞춘다","흑운회 조직원에게 수선한 옷을 건넨다"]
};

function founderStoryText(line,name){
  return line.replace(/\$\{name\}|\$\{jo\(name,"(이|은|의)"\)\}/g,(_,particle)=>
    particle==="의" ? name+"의" : particle ? jo(name,particle) : name);
}

function founderStoryMeeting(lines,game,name){
  const grade=Math.min(game.officeGrade ?? 9,game.fixers.find(f=>f.isLeader)?.grade ?? 9);
  const ring=grade<=1?"약지 마에스트로":grade<=5?"약지 도슨트":"약지 스튜던트";
  const middle=grade<=1?"중지 큰 형님":grade<=5?"중지 작은 형님":"중지 작은 아우";
  const thumb=grade<=5?"엄지 카포":"엄지 솔다토";
  return lines.filter(([speaker])=>
    (!speaker.startsWith("약지 ") || speaker===ring) &&
    (!speaker.startsWith("중지 ") || speaker===middle) &&
    (!speaker.startsWith("엄지 ") || speaker===thumb)
  ).map(([speaker,line])=>[speaker,founderStoryText(line,name)]);
}

async function founderFieldGame(id,script,name){
  const steps=founderFieldSteps[id];
  const hint=founderStoryText(script.question,name)+" "+founderStoryText(script.answers[0],name);
  const order=[1,2,0];
  if(Math.random()<0.5) order.reverse();
  for(let attempt=0;attempt<2;attempt++){
    let chosen=[];
    const submitted=await modal(esc(script.title)+" · 현장 순서",
      `<p>${esc(script.request)}</p><p>${attempt?"순서가 맞지 않았습니다. 단서를 보고 한 번 더 맞춰 보세요.":"할 일을 먼저 해야 하는 순서대로 눌러 주세요. 순서를 잘못 고르면 다시 놓을 수 있습니다."}</p>
      <details${attempt?" open":""}><summary>현장 단서</summary><p>${esc(hint)}</p><p>${esc(steps[0])}부터 시작합니다.</p></details>
      <div data-steps style="display:grid;gap:6px;margin:12px 0">${order.map(i=>`<button type="button" data-step="${i}">${esc(steps[i])}</button>`).join("")}</div>
      <p aria-live="polite" data-order></p><button type="button" data-reset>다시 놓기</button>`,
      [{t:"나중에",v:false},{t:"이 순서로 진행",primary:true}],false,root=>{
        const buttons=[...root.querySelectorAll("[data-step]")];
        const submit=root.querySelector(".mf .primary");
        const draw=()=>{
          submit.disabled=chosen.length!==steps.length;
          buttons.forEach(button=>{button.disabled=chosen.includes(Number(button.dataset.step));});
          root.querySelector("[data-order]").textContent=chosen.map(i=>steps[i]).join(" → ");
        };
        buttons.forEach(button=>button.onclick=()=>{chosen.push(Number(button.dataset.step));draw();});
        root.querySelector("[data-reset]").onclick=()=>{chosen=[];draw();};
        draw();
      });
    if(!submitted) return null;
    if(chosen.every((value,index)=>value===index)) return true;
  }
  return false;
}

function createFounderStories({beginStory,addStoryLog}){
  function next(d,founders){
    if(S.day<12) return null;
    if(!d.founderStories){
      const assigned=new Set();
      d.founderStories=founders.filter(f=>f && f.founder && !f.isLeader).map(f=>{
        const preferred=(founderStoryPreferences[f.personality]||[]).filter(id=>!assigned.has(id));
        const id=pick(preferred.length?preferred:Object.keys(founderStoryScripts).filter(id=>!assigned.has(id)));
        assigned.add(id);
        return {id,actor:f.id,name:f.name,stage:0,due:S.day};
      });
      save();
    }
    const story=d.founderStories.find(item=>item.stage<5);
    if(!story || story.due>S.day) return null;
    return {kind:"founderStory",story};
  }

  async function show(d,story){
    const game=S, script=founderStoryScripts[story.id];
    const actor=game.fixers.find(f=>f.id===story.actor);
    const name=actor?.name || story.name;
    const line=text=>founderStoryText(text,name);
    const chapter=["발단","전개","절정","결말","후일담"][story.stage];
    if(!actor && story.stage<3){
      story.result=2;
      story.stage=3;
      story.due=game.day+1;
      save();
      return;
    }
    const title=script.title+" · "+chapter;
    beginStory(d);
    if(story.stage===0){
      await vnPlay(title,[["",line(script.lead)],[name,line(script.opening)]]);
    }else if(story.stage===1){
      const choices=script.choices.map((text,i)=>({t:line(text),k:i}));
      const choice=await vnPlay(title,founderStoryMeeting(script.development,game,name),"어떻게 할까?",choices);
      if(!choice || S!==game) return;
      story.choice=choice.k;
    }else if(story.stage===2){
      await vnPlay(title,[["",line(script.climax)]]);
      if(S!==game) return;
      if(story.choice===1){
        const options=script.inquiryAnswers.map((text,i)=>({t:line(text),v:i}));
        options.push(options.shift());
        const reply=await modal(esc(title),`<p>${esc(line(script.inquiry))}</p>`,options);
        if(reply===null || S!==game) return;
        changeFixerTrust(actor,reply===0?1:0,script.title);
        story.result=2;
      }else{
        const solved=await founderFieldGame(story.id,script,name);
        if(solved===null || S!==game) return;
        story.result=solved?(story.choice===2?3:0):1;
      }
    }else if(story.stage===3){
      const lines=[["",line(script.outcomes[story.result])]];
      const ready=actor?.hp>0 && story.result===0 && !actor.ego && !actor.riftDone &&
        actor.rift>=RIFT_BREAK && actor.grade<=3 && fixerTrust(actor)>=75 &&
        actor.mp<=actor.mpMax*.4 && actor.done>=18;
      if(ready) lines.push([name,line(script.voice)],["",line(script.voiceAfter)]);
      const reply=await vnPlay(title,lines,null,ready?[
        {k:"listen",t:"옆에 있을게. 네 이야기를 마저 들려줘."},
        {k:"rest",t:"오늘은 여기까지 하자."}
      ]:null);
      if(S!==game) return;
      if(actor) changeFixerTrust(actor,[6,-2,-4,3][story.result],script.title);
      if(ready && reply?.k==="listen"){
        await bloomEgo(actor,{quiet:true,unstable:fixerTrust(actor)<85});
        if(S!==game) return;
        if(actor.ego) actor.riftDone=true;
      }
    }else{
      await vnPlay(title,[["",line(script.epilogues[story.result===0 || story.result===3?0:1])]]);
    }
    if(S!==game) return;
    story.due=game.day+[4,4,3,7,0][story.stage];
    story.stage++;
    if(story.stage===5){
      const nextStory=d.founderStories.find(item=>item.stage===0);
      if(nextStory) nextStory.due=game.day+8;
    }
    addStoryLog(title);
    save();
    render();
  }

  return {next,show};
}
