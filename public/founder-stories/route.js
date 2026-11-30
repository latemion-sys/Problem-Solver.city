"use strict";

const founderStoryPreferences = {
  공격적:["duel","middle"], 신중함:["ring","thumb"], 헌신:["lake","middle"],
  냉소:["thumb","ring"], 충동적:["duel","lake"], 침착함:["lake","ring"],
  집요함:["ring","thumb"], 낙천적:["lake","duel"], 비관적:["thumb","lake"],
  오만함:["duel","ring"], 소심함:["thumb","lake"], 정의감:["middle","duel"],
  탐욕:["thumb","middle"], 다정함:["lake","middle"], 무심함:["thumb","ring"],
  광기:["ring","duel"]
};

const founderFieldChecks = {
  duel:{controls:["차단선 위치","주심 시야 틈"], checks:["흥행꾼 차단","두 선수의 손이 보임"], target:[2,1]},
  ring:{controls:["받침 기울기","조명 높이"], checks:["조각상이 흔들리지 않음","안쪽 이빨 자국이 보임"], target:[1,2]},
  lake:{controls:["지지대 높이","점검등 각도"], checks:["선저판이 받침에 고정됨","번호와 부식이 보임"], target:[2,2]},
  middle:{controls:["의자 위치","거울 각도"], checks:["팔걸이가 제자리에 있음","손님의 자리에서 팔이 보임"], target:[1,1]},
  thumb:{controls:["안감 여유","접는 폭"], checks:["양쪽 소매 길이가 같음","겉에서 수선 자국이 보이지 않음"], target:[2,1]}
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
  const {controls,checks,target}=founderFieldChecks[id];
  const hint=founderStoryText(script.question,name)+" "+founderStoryText(script.answers[0],name);
  const settings=[0,0];
  const readings=()=>[settings[0]-target[0],settings[0]+settings[1]-target[0]-target[1]];
  for(let attempt=0;attempt<2;attempt++){
    const submitted=await modal(esc(script.title)+" · 현장 점검",
      `<p>${esc(script.request)}</p>
      <p>${attempt?"두 조건이 맞는지 다시 확인하세요.":"두 조절값을 바꿔 아래 조건 두 가지를 동시에 충족시키세요. 첫 번째 조절값은 두 번째 조건에도 영향을 줍니다."}</p>
      <div data-field-controls style="display:grid;gap:10px;margin:12px 0">${controls.map((label,i)=>`
        <label>${esc(label)} <output data-level="${i}"></output><input aria-label="${esc(label)}" data-field-setting="${i}" type="range" min="0" max="3" step="1" value="${settings[i]}" style="width:100%"></label>`).join("")}</div>
      <ul aria-live="polite">${checks.map((label,i)=>`<li>${esc(label)} · <strong data-field-reading="${i}"></strong></li>`).join("")}</ul>
      <details${attempt?" open":""}><summary>현장 단서</summary><p>${esc(hint)}</p><p>첫 번째 조건을 맞춘 뒤, 두 번째 조절값으로 남은 조건을 맞추세요.</p></details>`,
      [{t:"나중에",v:false},{t:"점검 완료",primary:true}],false,root=>{
        const draw=()=>{
          readings().forEach((value,i)=>{
            root.querySelector(`[data-field-reading="${i}"]`).textContent=value===0?"충족":value<0?"부족":"과함";
            root.querySelector(`[data-level="${i}"]`).textContent=settings[i];
          });
        };
        root.querySelectorAll("[data-field-setting]").forEach((input,i)=>input.oninput=()=>{
          settings[i]=Number(input.value);
          draw();
        });
        draw();
      });
    if(!submitted) return null;
    if(readings().every(value=>value===0)) return true;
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
      story.result=story.id==="thumb"?1:2;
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
      const choices=script.choices.flatMap((text,i)=>text?[{t:line(text),k:i}]:[]);
      const choice=await vnPlay(title,founderStoryMeeting(script.development,game,name),"어떻게 할까?",choices);
      if(!choice || S!==game) return;
      story.choice=choice.k;
    }else if(story.stage===2){
      await vnPlay(title,[["",line(script.climax)]]);
      if(S!==game) return;
      if(story.choice===1 && script.choices[1]){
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
