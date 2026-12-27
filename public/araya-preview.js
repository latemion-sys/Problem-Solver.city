// The preview owns its story state. Keep timers on the run and combat effects on the fighter.
const Araya=(()=>{
  const relic={id:"araya",name:"천살성도(天殺星刀) 아라야시키",slot:"weapon",kind:"long",power:30,seals:1,
    model3d:true,origin:"자신을 지운 흉살성",look:{v:1,metal:"#f4f4ff"},
    d:"칼집에 새긴 네 글자는 칼을 뽑자마자 읽을 수 없게 됐다. 다시 밀어 넣으니 획이 하나씩 돌아온다."};
  const state=()=>S.littleFinger??={refused:[]};
  const member=()=>S.fixers.find(f=>f.littleFinger);
  const is=g=>g?.id==="relic-araya";
  const open=g=>is(g)&&!g.seal;
  const forms=["검집 해방","검집 봉인"];
  const art=seal=>`<img width="260" style="max-width:100%;display:block;margin:auto;background:radial-gradient(ellipse,#454247,#111016);border:1px solid #71644c" src="/spr/araya${seal}.png?v=4" alt="${forms[seal]}">`;
  const images=forms.map((_,i)=>{const img=new Image();img.src="/spr/araya"+i+".png?v=4";return img});
  function refuse(key){
    const x=state();
    if(member()||x.letter)return;
    if(!x.refused.includes(key))x.refused.push(key);
    if(["thumb","index","middle","ring"].every(k=>x.refused.includes(k))&&Math.random()<.1)x.letter=true;
  }
  function burnLetter(root){
    const paper=root.querySelector(".modal"),footer=root.querySelector(".mf");
    paper.style.cssText+=";background:linear-gradient(120deg,#24242c,#08080c 67%,#171720);color:#f9f5ea;border:1px solid #77737b";
    footer.style.cssText="overflow:auto;max-height:36dvh";
    footer.addEventListener("click",e=>{
      const button=e.target.closest("button");if(!button)return;
      e.stopImmediatePropagation();
      if(paper.inert)return;
      paper.inert=true;
      const rect=paper.getBoundingClientRect(),canvas=document.createElement("canvas");
      canvas.width=rect.width;canvas.height=rect.height+90;
      canvas.style.cssText=`position:fixed;pointer-events:none;left:${rect.left}px;top:${rect.top-90}px;z-index:20`;
      root.append(canvas);
      const g=canvas.getContext("2d"),start=performance.now(),w=canvas.width,h=rect.height;
      function frame(now){
        const p=Math.min(1,(now-start)/1340),t=p*15,edge=[];
        g.clearRect(0,0,w,h+90);
        for(let x=0;x<=w+3;x+=3){
          const y=h+40-(h+90)*p-30*Math.sin(x/w*Math.PI)+9*Math.sin(x*.044+t)+6*Math.cos(x*.107-t*2);
          edge.push(x+"px "+y+"px");
          const flame=18+26*Math.pow(Math.sin(x*.08+t*2),4)+14*Math.cos(x*.13+t);
          const hot=g.createLinearGradient(0,y+90-flame,0,y+98);
          hot.addColorStop(0,"#ff390000");hot.addColorStop(.68,"#ff5100ae");hot.addColorStop(.86,"#fff7a8");hot.addColorStop(1,"#9e1f0000");
          g.fillStyle=hot;g.fillRect(x,y+90-flame,4,flame+8);
          if(x%21===0){g.fillStyle="#ffbf66";g.fillRect(x+Math.sin(t+x)*7,y+70-((t*16+x)%92),1.6,2.8);}
        }
        paper.style.clipPath="polygon(0 0,"+edge.join(",")+",100% 0)";
        canvas.style.opacity=Math.min(1,(1-p)*8);
        if(p<1)requestAnimationFrame(frame);else button.onclick();
      }
      requestAnimationFrame(frame);
    },true);
  }
  async function letter(){
    window.scrollTo({top:0,behavior:"smooth"});
    await playScene("편지",{name:S.officeName,little:true});
    const x=state();
    const buttons=S.fixers.map((f,i)=>({t:"수락 · "+f.name+" 입단",v:i}));
    const i=await modal("발신인이 없는 편지",`<p>봉투 안에서 종이 네 장이 떨어졌다. 우리가 돌려보낸 의뢰서였다. 맨 밑장 뒷면에 잉크가 채 마르지 않았다.</p>
      <p class="ledger-q">엄지에겐 고개를 숙이고도 끝내 도장을 안 찍었더군. 검지가 시킨 일도, 중지의 집안일도, 약지의 심사도 마찬가지고.<br><br>덕분에 자네 사무소를 찾기가 아주 쉬웠어. 네 군데 명단을 겹쳐 봤더니 딱 한 줄이 비더라고.<br><br>거기다 이름 하나만 적어 주게. 내일부터는 우리 소지의 식구야.</p><p>입단한 사람에게 흉살성이 찾아올 수 있다.</p>`,[...buttons,{t:"거절한다",v:-1}],false,burnLetter);
    if(i==null)return;
    x.letter=false;x.refused=[];
    if(i>=0){S.fixers[i].littleFinger=true;addLog(S.fixers[i].name+" · 소지 입단");}
    save();render();
  }
  // Keep indices 0–2 compatible with visits already scheduled in older saves.
  const incidents=[
    ["일곱째 날","약속 장소에 의뢰인이 두 명 나왔다. 얼굴도, 오른손 새끼손가락이 반 토막 난 것도 똑같았다. 한쪽이 손목을 슬쩍 내밀었다. A사 표준시로 열두 분 뒤면 둘이 된 지 꼭 이레였다.","“그때까지만 저 녀석을 외곽으로 내보내면 되는데…… 아직 애가 아빠한테 인사를 못 했대요. 내일 아침까지만 둘 다 여기 있게 해 줍시다.”","둘 다 사무소에서 재운다.","지금 떠나야 해. 아이한텐 내 전화로 걸어."],
    ["교대 시간","의뢰인이 가져온 짐에서 자꾸만 퇴근 시간을 묻는 소리가 났다. 뚜껑을 열어 보니 작은 스피커와 연산 장치가 전부였다.","“사람의 뇌를 쓴 건 아닙니다. 제가 처음부터 만들었어요. 저 녀석은 자기가 우리 공방에서 십 년 일한 줄 알아요. 오늘로 딱 십 년째거든요.”\n\n스피커 너머로 한숨이 들렸다. “소장님. 야근 수당 얘기만 나오면 꼭 그 소리시네.”","같이 제작한 걸로 서명하고 우리 사무소에 들인다.","손대지 말고 나와. 인공지능 윤리 개정안 위반으로 신고한다."],
    ["장례를 치른 집","의뢰인은 내게 사망확인서를 보여 주고는 옆방으로 들어갔다. 한참 뒤에야 낡은 실내화를 질질 끌며 돌아왔다. 뒤꿈치에 수놓은 이름이 확인서에 적힌 것과 같았다.","“죽기 전으로 시간을 돌리는 건 안 된대요. 그럼 그동안 나랑 애들이 산 세월은요? 그 사람만 죽던 날 모습 그대로, 정신도 그대로 살려 준다는데…… 저걸 좀 눌러 주실래요?”","의뢰인 대신 부활 장치를 작동한다.","손 떼세요. 저 장치부터 신고하겠습니다."],
    ["품속의 손님","검문소 앞에서 의뢰인의 외투가 꿈틀거렸다. 그러더니 안주머니 틈으로 가느다란 손이 불쑥 나와 내 소매를 잡았다. 마디가 일곱 개였다.","“나도 내 몫은 냈어요. 이 사람한테 물어봐요.”\n\n의뢰인이 황급히 옷깃을 여몄다. “외곽에서 따라온 녀석입니다. 도시 안으로만 데려다주시면 그 뒤로는 제가 알아서 할게요.”","내 짐에 숨어. 들어가고 나면 둘이서 알아서 해.","인간이 아닌 지성체를 들이겠다고? 검문소에 알린다."],
    ["세 시 십삼 분","뒷골목 건너편 간판이 꺼졌다. 새벽 세 시 십삼 분. 의뢰인은 내 손에 녹음기를 쥐여 줬다. 건물 아래로 익숙한 목소리 둘이 지나갔다.","“저 둘이 오늘 밤 우리 애를 어디다 팔았는지 얘기할 겁니다. 나중에 딴소리 못 하게 목소리 좀 따 주세요.”","녹음기를 켜고 둘을 뒤쫓는다.","녹취는 안 돼요. 내가 직접 듣고 증인으로 서죠."],
    ["잠긴 빗장","새벽 네 시. 청소부들이 골목 어귀를 돌아 들어왔다. 의뢰인이 불 꺼진 주택의 빗장을 잡아 흔들었다. 안에서 어린애가 우는 소리가 났다.","“아까 그 힘이면 이거 하나쯤은 부술 수 있잖아요! 설마 여기서 나랑 같이 죽고 싶어요?”","빗장을 부수고 민가로 들어간다.","거긴 사람 사는 집이야. 저쪽 빈 점포로 뛰어!"],
    ["손금","공방 주인이 새로 만든 의수를 내 손 옆에 내려놨다. 상처며 잔털은 물론이고 손톱 밑 거스러미까지 똑같았다. 안쪽엔 모터가 돌아가고 있었다.","“살을 복제한 건 아니고 전부 합성이에요. 이음매만 덮어 주면 아무도 모를 겁니다. 마지막 마감은 사무소 명의로 해 주실 거죠?”","이음매를 덮어 맨손과 구별할 수 없게 만든다.","의체인 줄은 알아보게 해 둬. 마감은 거절하지."],
    ["지워진 공방 이름","납품서 한가운데 칼로 긁어낸 자국이 있었다. 종이를 뒤집어 연필로 문지르자 어제 찾아갔던 공방의 특허 번호가 떠올랐다.","“사용료 내고 나면 이번 달 애들 주급도 안 나와요. 설계도 봤으니 저희도 똑같이 만들 수 있는데, 한 번만 눈감아 주시면 안 될까요?”","사무소 이름으로 무단 복제 생산을 발주한다.","특허권자한테 연락해. 사용료를 나눠 내든가 해야지."]
  ];
  const rules=["복제 인간 공존 기한 초과","인공지능 윤리 개정안 위반","사망자의 생전 모습과 자아를 그대로 복원","인간 이외의 지성체 반입","뒷골목의 밤 녹취","뒷골목의 밤 거주구역 침입 및 파괴","인간의 신체와 구별할 수 없는 의체 제작","특허권 침해"];
  // Use stable event keys so replaying a saved result cannot count it again.
  function recordAchievement(key, event){
    if(!FXTEST && S.runKey)acSet("head:"+key, S.runKey+":"+event);
  }

  function achievements(){
    const count = (X,key) => (X.L$set["head:"+key] || []).length;
    const threshold = (tier,name,description,key,total) =>
      [3,tier,name,description,X=>count(X,key)>=total];
    const groups = [
      ["hunter","금기 사냥꾼 격퇴",[
        ["희귀","첫 집행을 막은 자",1],
      ]],
      ["hunterSeries","금기 사냥꾼 4연전 승리",[
        ["영웅","네 번째 통지의 끝",1],["전설","집행 기록 말소",5],
        ["신화","돌아온 통지서",15],["신화","서른 번 닫힌 사건",30]
      ]],
      ["tabooKept","금기를 지키는 선택",[
        ["영웅","선을 지키는 사무소",5],["신화","도시의 경계선",50]
      ]],
      ["tabooBroken","금기 위반 선택",[
        ["희귀","넘어선 선",1],["전설","붉은 줄 네 개",4],["신화","금기의 장부",25]
      ]],
      ["claw","발톱 격퇴",[
        ["희귀","부러진 발톱",1],["영웅","사흘의 습격",3],["전설","세 혈청의 끝",10],
        ["신화","투구가 쌓인 자리",30],["신화","일흔다섯 번째 발톱",75]
      ]],
      ["arbiter","조율자 격퇴",[
        ["희귀","무너진 조율",1],["영웅","세 번 끊긴 명령",3],["전설","기둥 너머로",10],
        ["신화","서른 번의 판결",30],["신화","도시 밖의 승전보",75]
      ]]
    ];
    const entries = groups.flatMap(([key,action,tiers]) => tiers.map(([tier,name,total]) =>
      threshold(tier,name,`여러 회차에 걸쳐 ${action} ${total}회.`,key,total)));
    entries.push([3,"유일","beyond The Head","발톱과 조율자를 각각 100번씩 쓰러뜨린다.",
      X=>count(X,"claw")>=100 && count(X,"arbiter")>=100,undefined,true]);
    return entries;
  }

  async function incident(q){
    if(q.tabooChecked||q.boss||q.fingerDefense||q.outskirts||q.prescript||q.officeExpansion||q.bloodfiend||!["일반","수색","호위"].includes(q.kind))return;
    const x=state();
    q.tabooChecked=true;
    if(x.pursuit||x.due!=null||x.battle||Math.random()>=.03)return;
    const pool=incidents.map((_,i)=>i).filter(i=>i!==x.lastIncident);
    const i=pool[rnd(0,pool.length-1)], [title,intro,line,yes,no]=incidents[i];
    x.lastIncident=i;
    const choice=await modal(title,`<p>${esc(intro)}</p><p class="ledger-q" style="white-space:pre-line">${esc(line)}</p><p style="color:#ff998a">도시의 금기 · ${rules[i]}<br>위반 시 3일 안에 금기 사냥꾼과 4연전이 시작됩니다. 승리하면 발톱과 조율자가 추격하며 전용 엔딩으로 이어집니다.</p>`,[
      {t:yes+" [금기 위반]",v:true,danger:true},{t:no+" [위반 없음]",v:false}]);
    if(choice===true || choice===false){
      recordAchievement(choice?"tabooBroken":"tabooKept",q.id);
    }
    if(choice===true){
      x.rule=i;
      x.tabooEvent=q.id;x.due=S.day+rnd(1,3);
      addLog(title+" · 도시의 금기를 어겼다. "+rules[i]);
    }else addLog(title+" · 금기를 지켰다.");
  }
  const hunters=["금기 사냥꾼 · 현장 기록원","금기 사냥꾼 · 집행 요원","금기 사냥꾼 · 선임 집행관","노란 브릿지의 1급 해결사 · 궁니르"];
  function encounter(boss,n){
    const last=!boss&&n===3;
    return {kind:"일반",attrs:["str"],client:"머리",goal:"사살",grade:boss?1:[6,4,2,1][n],req:boss?125:50+n*23,
      foe:boss?"자신을 지운 흉살성":hunters[n],arayaBoss:boss,hunt:boss?0:n+1,foeShin:last,noRelic:true};
  }
  function grant(f,seal){
    const it=relicItem(relic,f,seal);
    (S.inventory??=[]).push(it);
    if(!f.gear.weapon&&!egoOccupies(f,"weapon"))equipStoredEquipment(S,f,S.inventory.length-1);
    addLog(f.name+" · "+it.name+" 획득 ("+forms[seal]+")");
  }
  const endings={
    claw:["도시의 무력에게 꺾인 사무소","책상 아래로 녹색 약액 한 방울이 떨어졌다. 금속 발톱이 마지막으로 움직이자 사무소의 불이 꺼졌다.<br><br>다음 날 아침, 이웃들은 부서진 문 앞에 놓인 납부 고지서를 보았다. 이젠 그걸 받아 줄 사람이 없었다.","#c08369"],
    arbiter:["머리의 최고 무력이 나선 사무소","세 벌의 외투가 바닥에 남아 있었다. 조율자는 금빛 소매를 걷고 그 곁을 지나왔다.<br><br>“이만하면 충분히 들었습니다.”<br><br>그 말이 끝나자, 사무소가 있던 층의 창문이 일제히 검게 물들었다. 도시의 장부에서 주소 한 줄이 지워졌다.","#dcb265"],
    exile:["외곽으로 축출된 사무소","조율자가 무릎을 꿇었다. 날이 밝도록 다음 집행관은 오지 않았다. 대신 창밖에서 도시가 멀어지고 있었다.<br><br>수화기엔 신호가 없었다. 현관을 열자 잿빛 모래가 밀려들었다. 살아남은 이들은 기울어진 간판을 다시 세웠다.<br><br>그날, 도시 밖에서 첫 의뢰를 기다렸다.","#b8cfcb"]
  };
  // Defenders share one weapon prompt in the preview pursuit.
  async function prepareDefenders(ctx){
    const participants=ctx.team.slice(0,typeof Head983==="undefined"?7:8).filter(f=>f.bloodkin);
    const choices=participants.filter(f=>f.bloodKnown && wGear(f));
    const mimic=new Set(participants.filter(f=>!wGear(f)));
    if(choices.length){
      const rows=choices.map((f,i)=>`<label for="blood-weapon-${i}">${esc(f.name)}</label>
        <select id="blood-weapon-${i}" data-blood-weapon="${i}">
          <option value="equipped">장착 무기 · ${esc(wGear(f).name)}</option>
          <option value="mimic">혈류 모방 무기</option>
        </select>`).join("");
      await modal("전투 무기 선택",`<p>이번 전투에서 사용할 무기를 고르세요.</p><div class="kv">${rows}</div>`,
        [{t:"전투 시작",primary:true}],false,root=>{
          root.addEventListener("change",event=>{
            const i=event.target.dataset.bloodWeapon;
            if(i===undefined)return;
            const f=choices[Number(i)];
            if(event.target.value==="mimic")mimic.add(f);
            else mimic.delete(f);
          });
        });
    }
    const temporary=new Map([...mimic].map(f=>[f,rollBloodWeapon(f.grade,f)]));
    for(const [f,weapon] of temporary)activeBloodWeapons.set(f,weapon);
    try{return await mgCombat({...ctx,bloodPrepared:true});}
    finally{
      for(const [f,weapon] of temporary){
        weapon.dur=0;
        if(activeBloodWeapons.get(f)===weapon)activeBloodWeapons.delete(f);
      }
    }
  }
  function headRequest(unit){
    return {headUnit:unit,kind:"일반",attrs:["str"],client:"머리",goal:"사살",grade:0,req:150,noRelic:true,foe:unit==="claw"?"발톱":"조율자"};
  }
  const profiles={
    claw:{unit:"claw",hp:430,power:37,armor:{name:"C사 특제 의체",type:"견딤",direct:8,keyword:4},base:3,coin:0},
    arbiter:{unit:"arbiter",hp:780,power:54,armor:{name:"A사 헥사고니아 코트",type:"내성",direct:14,keyword:7},base:4,coin:0}
  };
  function defenders(){
    return S.fixers.filter(f=>f.hp>0 && (f.unavailUntil||0)<S.day && (typeof bodyServiceReady!=="function"||bodyServiceReady(f)))
      .sort((a,b)=>a.grade-b.grade || Number(b.isLeader)-Number(a.isLeader) || b.hp-a.hp).slice(0,typeof Head983==="undefined"?7:8);
  }
  async function pursuit(){
    const h=state().pursuit;
    while(h.active){
      if(h.end){
        const [title,story,color]=endings[h.end];
        await endingClose(title,story,color,null,true);
        return;
      }
      const arb=h.kills===3,unit=arb?"arbiter":"claw",q=headRequest(unit);
      const team=defenders();
      const intro=arb?"세 번째 투구가 바닥에 구른다. 문턱을 넘은 검은 망토의 금실이 벌집처럼 빛났다.<br>“이곳을 도시에 남겨 둘 이유가 있습니까?”":
        ["마지막 사냥꾼이 물러나자 문틀에 쇠갈퀴가 박혔다. 투구 뒤에서 세 가지 빛이 차례로 켜졌다.",
         "불을 끌 무렵, 어제 부서진 문을 누군가 두드렸다. 문틈으로 푸른 약액이 흘렀다.",
         "이번에는 노크가 없었다. 천장을 뚫고 내려온 금속 손이 사무소 간판을 움켜쥐었다."][h.kills];
      await modal(arb?"머리의 조율자":"발톱 · "+(h.kills+1)+"/3",intro+"<br><br>권장 전력 · "+(arb?(typeof Head983==="undefined"?"특색 3명과 1급 4명":"특색 3명과 1급 5명 · 충격파 명중 시 즉사 · H사 환 또는 K사 앰플 자동 소모"):"특색 1명과 1급 1명")+"<br>방어 인원 · "+(team.map(f=>esc(f.name)).join(", ")||"없음")+"<br>퇴각할 수 없습니다. 전멸하면 사무소의 이야기가 끝납니다.",[{t:team.length?"맞선다":"문이 열린다"}]);
      let result;
      if(typeof headBattleSavingLocked!=="undefined")headBattleSavingLocked=true;
      try{result=team.length?await mgCombat({q,team,idx:1,total:1}):{win:false};}
      finally{if(typeof headBattleSavingLocked!=="undefined")headBattleSavingLocked=false;}
      for(const b of result.battle||[])if(b.death==="shock"){
        if(b.f.isLeader){h.end=unit;break;}
        removeFixer(b.f,"사망","조율자의 충격파");
      }
      if(h.end){save();continue;}
      if(result.warp){h.active=false;h.night=S.day+1;save();render();return;}
      if(result.win)recordAchievement(unit,arb?0:h.kills);
      if(!result.win || arb)h.end=result.win?"exile":unit;
      else{
        h.kills++;
        if(h.kills<3){
          h.active=false;h.night=S.day+1;
          addLog("발톱 "+h.kills+"/3 격퇴 · "+h.night+"일차 밤에 다음 발톱이 온다.");
        }else addLog("발톱 3/3 격퇴 · 조율자가 문 앞에 섰다.");
      }
      save();render();
    }
    await modal("발톱 "+h.kills+"/3 격퇴",h.night+"일차 밤, 하루를 마치기 전에 다음 발톱이 찾아옵니다."+(h.kills===2?" 세 번째 발톱을 쓰러뜨리면 곧바로 조율자가 나섭니다.":""),[{t:"확인"}]);
  }
  async function night(){
    const h=S?.littleFinger?.pursuit;
    if(!h||h.active||!(h.night<=S.day))return;
    delete h.night;h.active=true;save();
    await pursuit();
  }
  async function fight(boss){
    const x=state(),owner=member(),last=boss?1:4;
    if(!boss&&x.pursuit)return;
    if(boss&&!owner)return;
    if(!x.battle){
      const order=[...S.fixers].sort((a,b)=>Number(b.isLeader)-Number(a.isLeader));
      if(boss)order.unshift(...order.splice(order.indexOf(owner),1));
      x.battle={boss,n:0,team:order.filter(f=>f.hp>0).slice(0,5).map(f=>({id:f.id}))};
      save();
    }
    const b=x.battle;
    if(!b.n)await modal(boss?"자신을 지운 흉살성":"머리에서 보낸 통지",boss?
      "간판에서 사무소 이름이 떨어졌다. 다음엔 우편함에서 "+esc(jo(owner.name,"의"))+" 이름이 사라졌다. 흰 칼날 너머로 입술이 움직였다.<br><br>“내 이름이 어디까지 남았는지 몰라서. 미안하지만 네가 기억하는 것도 좀 베어 가야겠다.”<br><br>합에서 지면 해당 해결사의 다음 공격 코인이 1개 줄어든다. 최소 1개.":
      "“위반 사항을 읽어 드리겠습니다.”<br>"+rules[x.rule]+"<br>종이를 접은 해결사가 뒤로 손을 내밀었다. 복도에서 세 사람이 더 들어왔다. 마지막 사람은 노란 머리칼을 귀 뒤로 넘기고 짧은 창을 벽에 기대 놓았다.<br><br>“내 차례까지 오면 깨워.”",[{t:"맞선다"}]);
    while(b.n<last){
      const prev=b.team.map(row=>({...row,f:S.fixers.find(f=>f.id===row.id)})).filter(r=>r.f&&r.hp!==0);
      if(!prev.length)break;
      const r=await mgCombat({q:encounter(boss,b.n),team:prev.map(r=>r.f),idx:b.n+1,total:last,previousBattle:b.n?prev:undefined});
      if(r.warp){delete x.battle;if(!boss)x.due=S.day+1;save();render();return;}
      for(const p of r.battle||[]){
        const row=b.team.find(v=>v.id===p.f.id);
        Object.assign(row,{hp:p.hp,sp:p.sp});
        p.f.hp=Math.max(1,Math.min(p.f.hp,Math.round(p.f.hpMax*p.hp/100)));
        if(!p.hp)p.f.unavailUntil=Math.max(S.day+1,p.f.unavailUntil||0);
      }
      if(!r.win)break;
      if(!boss)recordAchievement("hunter", (x.tabooEvent ?? "legacy")+":"+b.n);
      b.n++; if(b.n<last)save();
    }
    const won=b.n===last;
    delete x.battle;
    if(!boss)delete x.due;
    if(boss&&won)x.returnDay=S.day+30;
    const line=(boss?"흉살성":"금기 사냥꾼 "+b.n+"/4")+" · "+(won?"격퇴":"패배");
    addLog(line);
    if(!boss&&won){recordAchievement("hunterSeries",x.tabooEvent ?? "legacy");x.pursuit={kills:0,active:true};save();render();return pursuit();}
    const seal=boss&&won&&member()===owner&&Math.random()<.2?rnd(0,1):null;
    if(seal!=null)grant(owner,seal);
    save();render();
    await modal(line,seal!=null?art(seal)+esc(owner.name)+" · "+relic.name+" 획득 · "+forms[seal]+"<br>관리에서 검집을 자유롭게 바꿀 수 있다.":boss&&won?"흰 칼날이 땅에 떨어져 녹았다. 다시 찾아오기까지 30일이 남았다.":won?"마지막 사냥꾼이 물러갔다.":"전투가 끝났다. 쓰러진 해결사는 내일까지 출동할 수 없다.",[{t:"확인"}]);
  }
  let busy=false;
  async function dawn(){
    if(busy||!S||S.over)return;
    busy=true;
    try{
      const x=state();
      if(x.pursuit?.active)return await pursuit();
      if(x.battle){await fight(x.battle.boss);return;}
      if(x.day===S.day)return;
      x.day=S.day;
      if(x.due<=S.day){await fight(false);if(!S||S.over||x.pursuit)return;}
      if(x.letter&&!member())await letter();
      if(member()&&(x.returnDay?S.day>=x.returnDay:Math.random()<.05)){
        delete x.returnDay;await fight(true);
      }
      save();
    }finally{busy=false}
  }
  function gain(me,i){me.mua=Math.min(40,(me.mua||0)+3+i)}
  const damage=me=>5*Math.floor((me.mua||0)/10);
  const cost=f=>Math.min(10,3+(f.arayaUses||0));
  async function pay(me){
    const f=me.f;
    if(!open(wGear(f))||me.mua!==40)return false;
    const n=cost(f);
    const opts=ATTRS.filter(k=>f.stats[k]>=n).map(k=>({t:ATTR_NAME[k]+" "+f.stats[k]+" → "+(f.stats[k]-n),v:k,danger:true}));
    const k=await modal("천지인살(天地人殺)","무아 40과 선택한 기본 능력치 "+n+"만큼을 영구 소모해 대상을 제거한다.",[...opts,{t:"취소",v:false}]);
    if(!k||!ATTRS.includes(k)||f.stats[k]<n)return false;
    f.stats[k]-=n;f.arayaUses=(f.arayaUses||0)+1;me.mua=0;syncStatVitals(f);me.frontline=me.fought=true;return true;
  }
  // Render the actual target on an isolated surface. Source-atop keeps the white wash inside its silhouette.
  function erase(c,pos,foe,paint){
    const t=performance.now()-foe.eraseAt;if(t>=1770)return;
    const {x,gy,h}=pos;
    const layer=foe.eraseCanvas??=document.createElement("canvas");
    if(layer.width!==c.canvas.width||layer.height!==c.canvas.height){layer.width=c.canvas.width;layer.height=c.canvas.height;}
    const g=layer.getContext("2d");g.resetTransform();g.clearRect(0,0,layer.width,layer.height);g.globalCompositeOperation="source-over";g.setTransform(c.getTransform());paint(g);
    g.globalCompositeOperation="source-atop";g.fillStyle="rgba(255,255,255,"+Math.min(1,Math.max(0,(t-390)/860))+")";g.fillRect(x-h*2,gy-2*h,h*4,h*3);
    c.save();c.resetTransform();c.globalAlpha=Math.min(1,(1770-t)/440);c.drawImage(layer,0,0);c.restore();
    for(let i=0;i<49;i++){
      const a=(t-135-Math.floor(i/7)*235-(i%7)*10)/300;if(a<0||a>1)continue;
      c.save();c.translate(x+Math.sin(i*17)*h*.26,gy-h*(.52+.36*Math.cos(i*41)));c.rotate(i*2.4);
      const r=h*1.7; c.globalAlpha=Math.sin(a*Math.PI);
      const grad=c.createLinearGradient(-r,0,r,0);grad.addColorStop(0,"#fff0");grad.addColorStop(.5,"#fff");grad.addColorStop(1,"#fff0");c.fillStyle=grad;
      c.shadowColor="#d7edff";c.shadowBlur=8;c.fillRect(-r,0,2*r*Math.min(1,a*3),h*(i%4===0?.029:.009));c.restore();
    }
  }
  return {achievements,prepareDefenders,night,profiles,headRequest,state,member,refuse,letter,incident,cost,dawn,fight,encounter,relic,is,open,forms,art,images,grant,gain,damage,pay,erase};
})();
