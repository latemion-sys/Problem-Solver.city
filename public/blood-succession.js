const BloodSuccession = (() => {
  const stories = [
    ["닫힌 관", "가문의 문지기가 열쇠를 건넸다. “그분은 오늘부터 긴 잠에 드셨습니다. 언제 깨실지 여쭙지 말라셨지요.” 관 너머로 들리던 심장 소리가 멎자, 내 피가 그 박자를 이어받았다."],
    ["빈 사냥터", "봉투 안에 부러진 송곳니 하나가 들었다. 혈귀 사냥꾼이 그분을 죽였다고 했다. 밤이 깊자 그분의 이름으로 도착하던 전갈이 내 앞으로 오기 시작했다."],
    ["시든 잔", "그분이 마지막으로 입을 댄 잔에는 붉은 가루만 남았다. 오랜 갈증 끝에 몸이 시들어 흩어진 것이다. 식탁의 빈자리에 누군가 내 잔을 올려두었다."]
  ];
  function promote(f,b,title){
    const previous=b.rank;
    b.rank--;
    bfMark("rank"+b.rank);
    const note=title+" · 제"+previous+"권속 → 제"+b.rank+"권속";
    S.records.push({day:S.day,name:f.name,what:"권속 계승",note});
    addLog(f.name+" · "+note);
    return note;
  }
  async function night(){
    for(const f of S.fixers.slice()){
      if(!f.bloodkin || f.hp<=0)continue;
      const b=bfState(f,S.day);
      const parent=S.fixers.find(p=>p.id===b.parentId&&p.isLeader&&p.bloodOrigin==="가문없는 떠돌이 혈귀");
      if(parent&&b.rank<=bfState(parent,S.day).rank+1)continue;
      if(b.rank<3 || b.successionDay===S.day)continue;
      b.successionDay=S.day;
      if(Math.random()>=.005)continue;
      const [title,story]=pick(stories);
      const note=promote(f,b,title);
      f.bloodKnown=true;
      b.knownDay??=S.day;
      await modal(title,"<p>"+story+"</p><b>"+esc(f.name)+" · "+note+"</b>",[{t:"피를 잇는다"}]);
      if(!S||S.over)return;
    }
  }
  function surveyReward(game,team){
    if(!team.some(f=>f.bloodkin&&f.hp>0)||Math.random()>=.05)return false;
    game.mambrino=(game.mambrino||0)+1;
    addLog("외곽 탐사 · 맘브리노의 투구 획득");
    return true;
  }
  function panel(f){
    if(!f.bloodkin||!f.bloodKnown)return "";
    const rank=f.bloodData.rank;
    const action=rank===2?'<button data-succession>제1권속 계승에 도전</button>':rank>2?"매일 0.5% 확률로 한 단계 상승 · 제2권속까지":"계승 완료";
    return '<span>계승</span><b>'+action+'<br>맘브리노의 투구 · 사무소 보유 '+(S.mambrino||0)+'개<br><small>혈귀가 외곽 탐사를 마치면 5% 확률로 획득 · 일회용</small></b>';
  }
  let busy=false;
  async function challenge(f){
    if(busy||!f.bloodKnown||!f.bloodkin||f.bloodData.rank!==2)return;
    if(!canGo(f))return toast("출동 가능한 날 도전할 수 있습니다.");
    busy=true;
    try{
      const game=S,b=f.bloodData;
      const parent=b.parentKey&&b.parentName&&/^1권속/.test(b.parentName);
      const foe=parent?b.parentName:"장로 혈귀";
      const choices=[{t:"물러난다",v:false},{t:"인정을 구한다 · 제압",v:"trial"},{t:"암습한다 · 사살",v:"ambush"}];
      if(game.mambrino>0)choices.push({t:"투구를 씌운다 · 대등한 결투",v:"helm"});
      const route=await modal("피의 계승 · "+esc(foe),
        "<p>“내 피뿐 아니라 내가 남긴 모든 것을 짊어질 수 있겠느냐?”</p><p>인정은 상대를 제압해 얻습니다. 암습은 피의 거부감으로 중상에서 시작하며 모든 공격의 기본 위력이 2 감소합니다.</p><p>맘브리노의 투구를 씌우면 상대가 당신을 동등하게 여깁니다. 전투 시작 시 투구 1개를 소모합니다.</p>하루 출동 1회 소모 · 패배 시 다음 출동 가능일에 재도전",choices);
      if(!route||game!==S||!game.fixers.includes(f)||!canGo(f)||b.rank!==2)return;
      if(route==="helm"){
        if(!(game.mambrino>0))return;
        game.mambrino--;
      }
      f.lastDispatch=game.day;
      closeAll();save();render();
      const q={kind:"혈귀 계승",goal:route==="ambush"?"사살":"제압",foe,client:"피의 계승",grade:1,req:100,
        attrs:["str"],bloodfiend:true,bloodRank:1,bloodFamily:b.family,succession:route};
      const result=await mgCombat({q,team:[f],idx:1,total:1});
      if(S!==game||game.over||!game.fixers.includes(f))return;
      let story="피의 부름이 잦아들었다. 아직 그 자리를 이을 수 없다.";
      if(result.win&&result.outcome===q.goal&&b.rank===2){
        const endings={
          trial:["인정","“네가 나를 넘어섰구나. 내 이름과 권속, 그리고 모든 빚을 네게 맡긴다.”"],
          ambush:["끊어진 혈맥","떨리는 손을 붙든 채 마지막 일격을 내리쳤다. 더 이상 그 피의 명령이 들리지 않는다."],
          helm:["동등한 피","투구가 갈라졌다. “우리는 대등한 적수였고, 그대가 이겼다.” 장로의 인장이 내 손에 놓였다."]
        };
        const [title,text]=endings[route];
        if(parent&&route==="ambush")bfMark("patricide");
        story=text+"<br>"+promote(f,b,title);
      }
      save();render();
      await modal("피의 계승 · "+esc(f.name),story,[{t:"확인"}]);
      if(S===game&&!game.over)await maybeEndDay();
    }finally{busy=false;}
  }
  return {night,surveyReward,panel,challenge};
})();
