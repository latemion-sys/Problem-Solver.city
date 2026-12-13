/* 외곽 미발견 유적. 미리보기에서만 불러온다. */
const Outskirts = (() => {
  const village = [
    [8, "약 상자를 든 귀갓길", "호위", ["str","agi"], "약을 받아 돌아가는 주민을 도시 외벽 바깥의 합류 지점까지 호위한다.", "접수대에 놓인 약 상자에는 환자 이름이 셋이나 적혀 있었다. “해 지기 전에 저기까지만 데려다주십시오. 그 다음부터는 우리 애들이 마중 나올 겁니다.”"],
    [7, "끊어진 식수관", "수색", ["agi","tec"], "폐자재에 파묻힌 공동 식수관의 분기점을 찾는다.", "사내는 대강 그린 배관도를 펼쳤다. 종이 끝에 그려진 세모는 집이 아니라 모두가 물을 길어 가는 곳이라고 했다."],
    [5, "경계의 짐수레", "일반", ["str"], "마을에서 보낸 짐수레를 가로막는 약탈꾼을 제압한다.", "“고철은 줄 테니 바퀴만 달라고 했는데, 그것도 싫답니다. 수레가 없으면 이번 겨울에 땔감도 못 실어요.”"],
    [3, "돌무더기 아래의 연락책", "수색", ["agi","tec"], "무너진 외벽 아래에서 마을과 도시를 오가던 연락책을 찾아낸다.", "의뢰인은 연락책이 마지막으로 남긴 종이를 꺼냈다. 주소 대신 돌에 난 자국을 그려 둔 쪽지였다. “길을 잃을 사람이 아닙니다. 길이 없어진 거예요.”"],
  ];
  const basicQuestions = [
    ["마을 사람들이 쓰는 지도에는 날개 이름 대신 ‘둥지’라는 글씨가 남아 있었다. 아이가 그곳이 누구 집이냐고 물었다.", "둥지는 누가 관장하는가?", "해당 구역의 날개", "뒷골목의 사무소", "외곽 마을의 주민"],
    ["갈림길 한쪽에 부러진 표지판이 있었다. 마중 나온 주민이 나무판 자국을 손으로 훑었다. “이 글씨가 있으면 배부터 찾아야 했는데.”", "도시의 21구에서 배를 타고 나가 만나는 곳은?", "대호수", "도서관", "11구의 둥지"],
    ["젖은 소매를 짜던 주민이 옛 의뢰서를 꺼냈다. 난간을 지키는 그림 옆에 협회의 이름만 뭉개져 있었다.", "경호와 치안 의뢰를 주로 맡는 협회는?", "츠바이 협회", "섕크 협회", "리우 협회"],
    ["전에 내려온 사람이 돌바닥에 글을 남겨 둔 모양이었다. ‘백야 뒤 폐쇄된 지부. 옮기지 못한 것들이 남아 있음.’", "이 기록에서 말하는 폐쇄 지부가 속했던 날개는?", "L사", "U사", "K사"],
    ["주민이 돌 틈에서 찢어진 종이를 빼냈다. 무엇을 몇 번 두드리라는 기묘한 명령만 남아 있었다.", "지령을 받아 그대로 수행하는 손가락은?", "검지", "엄지", "약지"],
    ["유적 입구에서 주운 서류 가방에는 상처 하나면 승패가 갈린다는 계약서가 들어 있었다.", "청부 결투를 맡는 협회는?", "섕크 협회", "세븐 협회", "츠바이 협회"],
    ["‘재해 등급은 심사가 끝날 때까지 잠정.’ 누군가 예전 표지판을 주워 조사 기록의 받침으로 쓴 모양이다.", "도시가 쓰는 재해 등급을 심사하는 협회는?", "하나 협회", "리우 협회", "세븐 협회"],
    ["주민이 시내에서 구했다는 응급 키트를 펼쳤다. 누렇게 바랜 사용 설명서 맨 앞에 앰플 그림이 있었다.", "치유 앰플로 알려진 날개는?", "K사", "W사", "T사"],
  ];
  // 탐사마다 난이도별 문제를 하나씩 뽑는다. 각 단계 안에서만 무작위로 선정한다.
  const questionTiers = [basicQuestions,
    [
      ["지도 뒤에 열차 승차권이 붙어 있었다.","차원 이동을 이용하는 워프 열차를 운행하는 날개는?","W사","T사","R사"],
      ["마을의 장부에는 전투 인력을 빌리는 계약이 끼워져 있었다.","토끼팀과 코뿔소팀을 운용하는 날개는?","R사","K사","U사"],
      ["기차역에서 가져온 신문에는 모래시계 그림이 있었다.","시간을 자원으로 다루는 날개는?","T사","W사","L사"],
      ["접힌 의뢰서에는 전면전에서 싸울 해결사를 구한다고 적혀 있었다.","대규모 전투에 특화된 협회는?","리우 협회","세븐 협회","츠바이 협회"]
    ],
    [
      ["유적 벽면에 작업실 네 곳의 표지가 붙어 있다.","로보토미 코퍼레이션의 환상체 작업 중 기본 성공률을 높이는 직원 능력치는?","절제","정의","용기"],
      ["누군가 도서관의 접대에서 쓰던 책장을 분류해 놓았다.","라이브러리 오브 루이나에서 사서의 기본 능력과 피해 내성을 정하는 책장은?","핵심 책장","전투 책장","환상체 책장"],
      ["종이에 같은 숫자가 적힌 두 개의 상태 표시가 그려져 있다.","림버스 컴퍼니에서 공격 스킬의 코인을 직접 판정할 때 자신에게 피해를 주는 상태는?","출혈","파열","침잠"],
      ["책상 위 전투 보고서에는 합에서 진 공격의 붉은 코인이 표시되어 있었다.","림버스 컴퍼니에서 합 패배로 사라지지 않고 공격에 사용될 수 있는 코인은?","파괴 불가 코인","재사용 코인","일반 코인"]
    ],
    [
      ["연습용 전투표에 적의 상태가 기입되어 있다.","림버스 컴퍼니에서 파열 위력 9, 횟수 2인 적에게 상태를 추가로 부여하지 않는 3코인 공격이 모두 적중했다. 파열로만 입힌 고정 피해는?","18","27","9"],
      ["유적 안에서 접대 중 작성한 계산표를 발견했다.","라이브러리 오브 루이나에서 최대 빛 4, 남은 빛 1인 사서가 감정 단계 상승으로 빛 최대치가 증가했다. 직후 남은 빛은?","5","4","2"],
      ["전투 중 주고받은 피해가 적힌 종이가 한 장 남아 있다.","림버스 컴퍼니에서 기본 위력 16, 코인 위력 -4, 코인 3개인 스킬이 합에서 코인 하나를 잃었다. 남은 코인이 모두 앞면이면 보정 없는 위력은?","8","4","12"],
      ["벽에는 이전 조사자가 정신력 피해를 계산한 흔적이 있다.","림버스 컴퍼니에서 정신력이 30인 적에게 침잠 위력 7, 횟수 3이 있다. 침잠을 추가하지 않는 공격이 네 번 적중하면 적의 정신력은? (다른 정신력 변화 없음)","9","2","16"]
    ],
    [
      ["낯선 가문의 전투를 분석한 서류가 발견되었다.","림버스 컴퍼니 연속 전투에서 홍원 군주 홍루가 흑수이조를 실제 사용했다. 대기 인원이 있고, 전투 시작 시 출전한 흑수의 현재/최대 체력은 오 필두 90/180, 사 필두 80/200, 유 필두 70/140이었다. 턴 종료까지 체력이 변하지 않았다면 퇴각하는 인격과 퇴각 직후 체력은?","흑수 사 필두, 100","흑수 유 필두, 84","흑수 오 필두, 108"],
      ["인격별 전투 보고서 사이에 군주의 명령을 분석한 쪽지가 끼어 있다.","림버스 컴퍼니에서 홍원 군주 홍루의 정신력이 5인 상태에서 가씨 가문 소속 아군 인격이 처음 대기 해제되었다. 흑수군주 패시브가 발동하고 다른 정신력 변화가 없다면 홍루의 정신력과 아군에게 명령할 기본 스킬은?","25, 스킬 3","15, 스킬 1","25, 스킬 1"],
      ["두 해결사의 합을 분석하던 사람이 수치만 남겨 두었다.","림버스 컴퍼니에서 공격 레벨 57인 아군의 기본 위력 18, 코인 위력 -4인 3코인 스킬이 공격 레벨 50인 적과 합한다. 아군이 코인 하나를 잃은 뒤 나머지 두 코인이 모두 앞면이라면 다른 보정 없는 아군의 합 위력은?","12","10","14"],
      ["도서관에서 회수한 접대 자료에는 에고 책장의 재사용 조건이 적혀 있었다.","라이브러리 오브 루이나에서 에고 책장을 한 번 사용했다. 재사용에 필요한 감정 코인을 모으기 전에 사서가 두 명 사망해 세 명만 남았다. 생존 사서 수를 기준으로 재사용에 필요한 감정 코인 총량은?","30개","50개","15개"]
    ]
  ];

  const relics = [
    {id:"mjolnir", name:"묠니르", slot:"weapon", kind:"blunt", power:30, look:{v:0,len:.86,metal:"#7396bc",glow:"#8fcfff"},
      origin:"짧은 자루에 쇠머리를 올린 망치", minFit:45, seals:0, model3d:true, d:"짧은 자루 끝에 무딘 쇠머리를 달았다. 옆면을 도려낸 홈을 따라 파란 불꽃이 번쩍인다.",
      effect:"명중 시 다음 턴 전류. 전류가 있는 턴에는 상대의 모든 코인 위력이 0이 된다. 턴 종료 시 전류가 정전기 1로 바뀐다. 정전기 3에서 전류를 다시 부여하면 방어 무시 고정 피해 45를 주고 둘 다 지운다."},
    {id:"dainsleif",name:"다인슬레이프",slot:"weapon",kind:"blade",power:30,look:{v:0,len:1.12,metal:"#9a5059",glow:"#aa1436"},
      origin:"검집까지 붉게 물든 마검",minFit:20,seals:1,model3d:true,d:"쇠테를 두른 검집에는 옻칠보다 짙은 자국이 밴다. 날을 뽑으면 코등이까지 이어지는 골에서 붉은 빛이 비친다.",
      effect:"명중 시 광혈 1. 출혈 상한 90, 턴 종료 시 자신에게 출혈 2, 자신의 출혈 10당 피해 +2. 광혈 3마다 현재 출혈의 절반만큼 회복하고 실제 회복량의 절반만큼 상대에게 출혈 피해. 한 겹 봉인 시 수치 절반."},
    {id:"magicbullet",name:"마탄",slot:"weapon",kind:"gun",power:30,look:{v:2,len:1.12,metal:"#a02939",glow:"#f7c257"},
      origin:"붉은 개머리판과 금빛 총신의 장총",minFit:30,fitLabel:"보통",seals:0,model3d:true,d:"짧고 가느다란 붉은 개머리판에 금빛 총신이 길게 뻗어 있다. 약실 안쪽에는 일곱 칸이 같은 간격으로 새겨져 있다.",
      effect:"탄약 구입 없이 7발씩 자동 장전. 1~6번째 탄의 명중 피해가 발마다 +5씩 올라 최대 +30. 7번째는 적 대신 사용자에게 명중해 체력을 1로 만든다."},
    {id:"gjallarhorn",name:"갈라르호른",slot:"acc",minFit:20,seals:0, art:"horn",
      origin:"두 겹의 금속 고리를 둘러 맨 뿔피리",d:"입구가 넓게 벌어진 흰 뿔에 청동 고리를 씌웠다. 불면 소리가 손에 쥔 사람보다 먼저 먼 곳에 닿는다.",
      effect:"전투 시작 시 일행 전원에게 보호막 8, 전투 정신력 +5."},
    {id:"ikutama",name:"생옥",slot:"acc",minFit:30,seals:0,art:"bead",
      origin:"붉은 끈으로 꿴 연녹색 구슬",d:"오래된 목걸이 한가운데 작은 옥알이 달려 있다. 한 손으로 쥐면 몸에 아직 맥이 뛰는 자리부터 따뜻해진다.",
      effect:"장착 중 치명적인 피해·즉사와 환상체에 의한 치명적 실종에서 살아남는다. 발동할 때마다 현재 근력·민첩·재주·의지가 각각 5% 감소한다."},
    {id:"laevateinn",name:"레바테인",slot:"weapon",kind:"long",power:30,look:{v:0,len:1.06,metal:"#a84c39",glow:"#ff852b"},
      origin:"가장자리가 불그스름하게 달아오른 외날검",minFit:30,seals:2,model3d:true,d:"날을 아래로 향하게 들어도 재가 자루 쪽으로 날아오른다. 불씨가 지나간 자리에는 옅은 금이 남는다.",effect:"명중 시 화상 5. 화상 15 이상인 상대에게 명중하면 추가 피해 6."},
    {id:"gungnir",name:"궁니르",slot:"weapon",kind:"spear",power:30,look:{v:0,len:1.12,metal:"#ab9c75",glow:"#efda9f"},
      origin:"가는 금속 띠가 감긴 장창",minFit:35,seals:0,d:"나무 자루를 따라 감긴 쇠띠가 창촉에서 한 줄로 만난다. 손을 떠나는 순간부터 창끝이 흔들리지 않는다.",effect:"공격 합에서 앞면 확률 +8%p. 명중 시 방어 무시 고정 피해 4."},
    {id:"odinseye",name:"오딘의 눈 · 예지안",slot:"acc",minFit:35,seals:0,art:"eye",
      origin:"찰나의 움직임을 읽는 녹색 의안",d:"금속 테 안에 녹색 렌즈를 겹쳐 끼웠다. 오래 들여다보면 내부에서 조그만 구동음이 나고 눈알이 뜨거워진다.",effect:"위험 예고가 없는 턴에도 적의 기술명을 볼 수 있다. 첫 공격 합에서 기본 위력 +2."},
  ].map(r=>({...r,outskirts:true}));
  const state = game => game.outskirts ||= {visits:0, village:0};
  const unlocked = game => game.officeGrade != null && game.officeGrade<=1;
  const discoveryChance = correct => correct>=5 ? .08 : Math.min(4,Math.max(0,correct))/100;
  function villageRequest() {
    const [grade,title,kind,attrs,text,story] = pick(village);
    const q=makeRequest(grade,{kind,attrs,goal:kind==="일반"?"제압":undefined,noRelic:true});
    return Object.assign(q,{outskirts:"village",outskirtsTitle:title,client:"외곽에서 온 마을 사람",text,foe:kind==="일반"?"수레를 노리는 약탈꾼":null,chase:null,story:[story]});
  }
  function post(game, force=false) {
    const x=state(game);
    if(game.requests.some(q=>q.outskirts==="survey"))return false;
    if(!force&&(!unlocked(game)||x.village<(x.visits+1)*3))return false;
    const q=makeRequest(1,{kind:"탐사",attrs:["tec","wil"],noRelic:true});
    Object.assign(q,{outskirts:"survey",outskirtsTitle:"외곽 미발견 유적 탐사",client:"외곽 마을",special:true,deadline:null,reward:0,loot:null,hazard:false,trustBonus:0,
      text:"마을에서 내준 기록을 들고 외곽의 미발견 유적을 살핀다.",
      story:["낯익은 의뢰인이 마을에서 쓰는 지도 한 장을 가져왔다. 도시 쪽 길은 닳아서 종이에 구멍이 났는데, 산 너머는 접힌 자국 하나 없었다.","“여태 우리 부탁을 들어주셨으니 말하는 겁니다. 마을 어른들도 거기까진 안 내려가요. 가 보실 거면 바깥까진 데려다드리지요.”"]});
    game.requests.unshift(q);
    return true;
  }
  const foreground=root=>root.classList.add("outskirts-modal");
  let surveying=false;
  async function survey(game,q,team) {
    if(surveying)return;
    surveying=true;
    try {
      let correct=0;
      for(const [index,tier] of questionTiers.entries()){
        const [story,prompt,answer,...wrong] = pick(tier);
        const choices=searchShuffle([answer,...wrong]).map(t=>({t,v:t}));
        const picked=await modal("외곽 미발견 유적",`<small>조사 ${index+1}/5</small><p>${esc(story)}</p><p><b>${esc(prompt)}</b></p>`,choices,false,foreground);
        if(!picked||S!==game)return;
        if(picked===answer)correct++;
      }
      state(game).visits++;
      team.forEach(f=>{f.lastDispatch=game.day;});
      game.requests=game.requests.filter(x=>x!==q);
      delete teamSel[q.id];
      openQ=null;
      save();render();
      const chance=discoveryChance(correct);
      const found=Math.random()<chance && await relicTry(team,{outskirts:true});
      if(!found)await modal("외곽 탐사 종료",`유적 입구를 표시해 두고 마을로 돌아왔다. 오늘은 가져갈 만한 물건을 찾지 못했다.<br><small>단서 ${correct}/5 · 발견 확률 ${Math.round(chance*100)}%</small>`,[{t:"확인",primary:true}],false,foreground);
      if(S===game&&!S.over)await maybeEndDay();
    } finally { surveying=false; }
  }
  const equipped=(fighter,id)=>fighter?.gear?.acc?.id==="relic-"+id;
  function life(f,notes) {
    if(!equipped(f,"ikutama"))return false;
    for(const k of ATTRS)f.stats[k]=Math.max(0,Math.floor((Number(f.stats[k])||0)*.95));
    syncStatVitals(f);
    f.hp=Math.max(1,f.hp);f.mp=Math.max(1,f.mp);
    const line=`${f.name}: 생옥이 목숨을 붙잡았다. 네 능력치 각각 5% 감소.`;
    if(notes)notes.push(esc(line));
    else addLog(line);
    return true;
  }
  function preserve(member,notes) {
    if(member.hp>0||!life(member.f,notes))return false;
    member.hp=1;
    member.death=null;
    return true;
  }
  function shot(f) {
    const round=(f.magicBulletRound||0)%7+1;
    f.magicBulletRound=round;
    return round;
  }
  function hit(weapon,me,foe,turn,notes) {
    switch(weapon?.id) {
      case "relic-mjolnir":
        if((foe.staticCharge||0)>=3){
          const damage=foe.staticCharge*15;
          foe.staticCharge=0;foe.currentTurn=null;foe.currentNext=null;
          notes.push(`정전기 방전 — 방어 무시 피해 ${damage}`);
          return damage;
        }
        foe.currentNext=turn+1;notes.push("다음 턴 전류 부여");break;
      case "relic-dainsleif": {
        const scale=weapon.seal===1?.5:1;
        me.frenzyScale=scale;
        me.frenzy=(me.frenzy||0)+1;
        if(me.frenzy===3){
          me.frenzy=0;
          const heal=Math.min(me.max-me.hp,Math.floor((me.bleed||0)*.5*scale));
          me.hp+=heal;
          const damage=Math.floor(heal/2);
          notes.push(`광혈 — 체력 +${heal} · 출혈 피해 ${damage}`);
          return damage;
        }
        notes.push(`광혈 ${me.frenzy}/3`);break;
      }
      case "relic-laevateinn":
        keywordAdd(foe,"burn",5);
        if(foe.burn>=15){notes.push("불씨가 퍼졌다 · 추가 피해 6");return 6;}
        break;
      case "relic-gungnir": notes.push("궁니르 · 방어 무시 피해 4");return 4;
    }
    return 0;
  }
  function endTurn(foe,party,turn,notes) {
    if(foe.currentTurn===turn){
      foe.currentTurn=null;
      foe.staticCharge=Math.min(3,(foe.staticCharge||0)+1);
      notes.push(`전류 소멸 · 정전기 ${foe.staticCharge}/3`);
    }
    if(foe.currentNext===turn+1){foe.currentTurn=foe.currentNext;foe.currentNext=null;}
    for(const p of party){
      if(p.hp<=0||!p.frenzyScale)continue;
      keywordAdd(p,"bleed",2*p.frenzyScale);
      (p.freshKeywords||={}).bleed=true;
      notes.push(`${esc(p.name)} · 광혈 출혈 +${2*p.frenzyScale} (보유 ${p.bleed})`);
    }
  }
  function accessoryArt(ctx,r,w,h) {
    ctx.save();ctx.translate(w/2,h/2);ctx.scale(Math.min(w,h)/180,Math.min(w,h)/180);
    ctx.lineWidth=3;
    if(r.art==="horn"){
      ctx.fillStyle="#dfd0a5";ctx.strokeStyle="#9c722e";ctx.beginPath();
      ctx.moveTo(-62,-6);ctx.bezierCurveTo(-25,36,8,27,57,-38);ctx.lineTo(69,-15);ctx.bezierCurveTo(40,42,-25,62,-72,5);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle="#9b6e35";ctx.beginPath();ctx.ellipse(63,-26,8,14,-.50,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.moveTo(-53,7);ctx.lineTo(-61,18);ctx.moveTo(43,-19);ctx.lineTo(57,0);ctx.stroke();
    }else{
      ctx.strokeStyle=r.art==="bead"?"#9f3541":"#b59458";
      ctx.beginPath();ctx.moveTo(-44,-62);ctx.quadraticCurveTo(0,-18,44,-62);ctx.stroke();
      const light=ctx.createRadialGradient(-12,-23,1,0,0,45);
      light.addColorStop(0,r.art==="bead"?"#d3f4c3":"#c4ff8a");light.addColorStop(.6,r.art==="bead"?"#609a77":"#457b35");light.addColorStop(1,"#24332e");
      ctx.fillStyle=light;ctx.beginPath();ctx.ellipse(0,4,r.art==="bead"?32:42,33,0,0,Math.PI*2);ctx.fill();ctx.stroke();
      if(r.art==="eye"){ctx.fillStyle="#221c20";ctx.beginPath();ctx.ellipse(0,4,7,22,0,0,Math.PI*2);ctx.fill();}
    }
    ctx.restore();
  }
  return {relics,state,villageRequest,post,survey,discoveryChance,equipped,life,preserve,shot,hit,endTurn,accessoryArt,foreground};
})();
