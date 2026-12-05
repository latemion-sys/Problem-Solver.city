"use strict";
const bloodWeapon = spec => ({...spec,metal:"#730905",glow:"#bf190d"});
const activeBloodWeapons = new WeakMap();
function rollBloodWeapon(grade){
  const kinds=Object.keys(WEAPON_KINDS).filter(kind=>kind!=="gun");
  const kind=pick(kinds);
  return {name:"혈류 모방 무기",slot:"weapon",wtype:kind,dur:1,durMax:1,
    attack:Math.max(4,13-grade),look:bloodWeapon({...defaultSpec(kind),v:rnd(0,WEAPON_KINDS[kind].vars.length-1)})};
}
async function bloodCombat(ctx){
  const {q,team}=ctx;
  const type=bloodEncounterType(q);
  if(type)bfEncounter(q);
  if(type && q.kind==="일반"){
    const rank=q.foe?.match(/^(\d+)권속/)?.[1];
    const intro=type==="kin" || type==="family"
      ? ["", "“"+(q.bloodFamily&&q.bloodFamily!=="떠돌이"?q.bloodFamily+" 가문, ":"")+(rank?"제"+rank+"권속 ":"")+"혈귀다.” 상대는 그렇게 자신을 소개했다."]
      : type==="stray" ? ["","“혈귀야. 지금은 어느 집안에도 돌아갈 데가 없고.”"] : null;
    await vnPlay("현장 조우",[q.story?.[1] ? ["",q.story[1]] : null,intro].filter(Boolean),null,null);
  }
  if(type&&type!=="bag"){const kin=team.find(f=>f.bloodkin&&f.bloodKnown);if(kin&&q.bloodFamily!=="떠돌이"&&bfState(kin,S.day).family!==q.bloodFamily&&Math.random()<.12){const a=await vnPlay("친척",[[q.foe,"네 집안 이야기는 들었어. 오늘은 그냥 돌아가렴."]],"어떻게 할까?",[{k:"leave",t:"무기를 거둔다."},{k:"fight",t:"의뢰를 계속한다."}]);if(a?.k==="leave"){bfMark("relative");if(q.bloodRank===1)bfMark("elderSurvive");return {win:false,score:.1,outcome:null,battle:[],bloodPeace:true};}}}
  const armed=team.filter(f=>f.bloodkin && !egoHasWeapon(f.ego));
  armed.forEach(f=>activeBloodWeapons.set(f,rollBloodWeapon(f.grade)));
  try{return await mgCombat({...ctx,bloodPrepared:true});}
  finally{armed.forEach(f=>{activeBloodWeapons.get(f).dur=0;activeBloodWeapons.delete(f);});}
}
function bloodCondition(f){
  if(!f.bloodkin)return "";
  const count=f.wither||0;
  if(f.bloodKnown)return "시듦 "+count+"/3 · "+(count===2?"다음 미납 시 사망":"혈액팩 하루 10,000안");
  return count===1?"얼굴이 창백하다":count>=2?"얼굴에 핏기가 없어졌다":"";
}
function clearRuinsBloodHunt(q){
  if(!q.bloodHuntType && !q.bloodfiend)return;
  for(const key of ["bloodHuntType","bloodfiend","foe","storyAuth","sourceText"])delete q[key];
}
const BLOOD_HUNT_CASES = {
  bag:[
    ["야간 배식소 조리장","앞치마를 두른 피주머니","배식소 뒷주방에 가둬 둔 직원 한 명의 처치를 부탁합니다. 오늘 아침부터 다른 직원들을 물어뜯고 있습니다. 아직 식당에 손님이 남아 있으니 그쪽으로 나오지 않게 해 주십시오.",["“어제 밤에 돌아왔을 때만 해도 자기 입으로 다쳤다고 했어요. 아침엔 이름을 불러도 못 알아듣더라고요.” 조리장이 주방 열쇠를 내밀었다.","피주머니는 쓰러진 배식 수레를 밀어젖혔다. 낯선 얼굴 아래로 출근할 때마다 달던 명찰이 보였다."]],
    ["여인숙 주인","잠옷 차림의 피주머니","307호 투숙객이 옆방 손님을 물어뜯었습니다. 말려도 소용이 없어 객실 안에 가둬 두었습니다. 다른 손님들까지 방을 빼기 전에 처리 바랍니다.",["“같이 들어온 손님이 하나 있었는데, 그쪽은 진작 나갔습니다. 둘이 부부인 줄 알았어요.”","주인이 방을 열었다. 침대 밑에서 기어나온 투숙객의 얼굴에는 핏줄이 불거져 있었다. 주인이 손에 든 숙박비 봉투를 떨어뜨렸다."]],
    ["철거 현장 반장","작업복 차림의 피주머니","지하 철거 현장에서 인부 한 명이 동료들에게 쇠지렛대를 휘두르고 있습니다. 현장 출입이 막혀 작업이 지연되는 중이니 금일 교대 전까지 처치 바랍니다.",["반장은 인부의 출근표를 보여 주었다. “어제 퇴근길에 무슨 일을 당했는지는 우리도 모르오. 오늘 일당은 일단 빼 놨소.”","피주머니가 쇠지렛대를 뽑아 들었다. 좁은 작업장에 익숙한 듯 자재 더미를 넘어 곧장 해결사에게 다가왔다."]],
    ["폐업한 사무소의 대표","해결사 출신 피주머니","저희 사무소 소속이었던 해결사의 토벌을 의뢰합니다. 목에 물린 자국을 숨긴 채 복귀한 뒤 동료들을 공격했습니다. 해당 해결사의 장비는 회수하지 않으셔도 됩니다.",["의뢰인은 문패를 떼어 낸 사무소 앞에서 기다리고 있었다. “다른 애들은 전부 그만뒀습니다. 제가 남아서 마무리해야죠.”","피주머니가 검을 빼 들었다. 의뢰인은 그 모습을 보고 뒤로 물러났다.","“조심하십시오. 저 자세로 시작하면 세 번째에 반드시 찌릅니다. 같이 일할 때 수도 없이 봤습니다.”"]],
    ["공동 세탁장 주인","세탁장에 남겨진 피주머니","세탁장 뒤편에 웬 손님이 사람 하나를 묶어 놓고 갔습니다. 줄이 풀렸는지 지금은 그 사람이 손님들을 물어뜯고 있습니다. 먼저 온 손님은 며칠째 나타나지 않고 있으니 남겨진 사람의 처치를 부탁합니다.",["“자리를 빌려 주는 대신 돈을 받았습니다. 저 사람이 아직 말을 할 줄 알았을 때는 그만두라고도 했어요. 돈을 내던 손님 쪽에서 듣질 않더군요.”","핏줄이 드러난 피주머니는 빨랫감 사이에 쓰러져 있었다. 주인이 가까이 오자 갑자기 몸을 일으켰다."]]
  ],
  kin:[
    ["수혈소 야간 기사",null,"병동으로 향하던 수혈차가 습격당했습니다. 운송원 한 명이 끌려갔으며 범인은 다음 운송분까지 내놓으라고 했습니다. 다음 차량이 출발하기 전에 범인을 처치해 주십시오.",["기사는 운송표의 빈칸을 가리켰다. “지난번엔 혈액팩만 가져갔어요. 이번에는 동료까지 데려갔습니다.”","적재함 앞에 선 혈귀가 입을 열었다. “어머니께서 사람을 모셔 오라고 하셨네. 저번처럼 팩만 들고 돌아갈 수는 없어.”"]],
    ["혈액 가공업체 구매 담당자",null,"혈액 납품 계약을 맺었던 거래처에서 계약 종료 후에도 납품을 강요하고 있습니다. 지난 방문 당시 상대 측 직원이 저희 직원을 물어 피를 빨았습니다. 다시 찾아오겠다고 하니 해당 인물의 토벌을 의뢰합니다.",["담당자가 거래서를 펼쳤다. “돈은 꼬박꼬박 받았습니다. 하지만 이번에 주문한 건 혈액이 아니라 채혈 담당자들이더군요.”","“아버지께서 직접 손님을 맞겠다고 하셨네. 저 양반을 보내 주게. 내가 빈손으로 가면 형제들까지 꾸중을 듣는다고.”"]],
    ["뒷골목 의원 원장",null,"입원 환자를 내놓으라는 협박을 받고 있습니다. 혈액 보관실을 이미 두 차례 내주었으나 요구가 그치지 않습니다. 의원에 찾아오는 협박범을 처치해 주십시오.",["원장은 환자들을 다른 병실로 옮긴 뒤 접수대에 앉았다. “돈으로 해결해 보려고 했는데, 저희가 아무리 내줘도 부족한 모양입니다.”","혈귀는 병실 명단을 손가락으로 짚었다. “누워 있는 사람이 많군. 어머니께 드릴 분은 걸을 수 있는 사람이었으면 좋겠는데.”"]],
    ["채혈 작업장 감독",null,"외부인이 채혈 작업장에 들어와 인부 한 명의 목을 물었습니다. 그 뒤로 해당 인부를 작업에 투입할 수 없는 상태입니다. 추가 인력 손실을 막기 위해 가해자의 처치를 의뢰합니다.",["감독이 피주머니로 변한 인부의 근로계약서를 접었다. “채혈하는 것까지는 저희가 허용했소. 인력을 통째로 가져가라는 말은 안 했지.”","혈귀는 작업장에 나타나자마자 주변을 둘러보았다. “지난번에 데려간 사람은 아우에게 줬네. 오늘은 내 몫을 찾으러 왔어.”"]],
    ["야간 경비 교대조",null,"야간 경비원 한 명이 괴한에게 끌려갔습니다. 다음 교대 때도 사람을 내놓으라는 요구를 받았습니다. 회사에서 경비 인력의 교체만 승인해 의뢰금은 직접 모았습니다.",["“사람을 더 뽑겠대요. 그러면 다음엔 새로 들어온 사람이 잡혀가겠죠.” 경비원이 교대 일지를 덮었다.","혈귀가 철문 앞에서 걸음을 멈췄다. “이번에는 둘이네. 아버지께서 한 분으론 부족하다고 하셨어.”"]]
  ],
  stray:[
    ["수혈소 야간 기사",null,"수혈차 운송로에서 운송원을 습격한 인물의 토벌을 요청합니다. 본래 혈액을 사 가던 손님이었으나 최근에는 대금도 내지 않고 차량을 덮치고 있습니다.",["“처음엔 돈도 넉넉하게 줬어요. 그러다 며칠 전부터 피가 든 팩을 들고도 자꾸 사람을 쳐다보더군요.”","혈귀는 도로 가장자리에서 가방을 끌어안고 있었다. 안에는 비어 있는 혈액팩만 들어 있었다. “한 팩만 더 주면 안 되겠나. 아니… 한 사람만.”"]],
    ["골목 식료품점 주인",null,"밤마다 가게 앞을 찾아오는 사람을 잡아 주세요. 어제는 손님을 물어뜯더니 오늘도 문 앞을 떠나지 않습니다.",["주인은 손도 대지 않은 식료품을 내다 놓았다. “배고프다기에 남은 걸 줬어요. 한참 씹다가 그냥 내려놓더군요.”","“나도 이걸 먹고 살 수 있으면 좋겠어.” 혈귀가 빵을 돌려주었다. 그러고는 주인의 팔에서 눈을 떼지 못했다."]],
    ["임시 거처 운영인",null,"임시 숙소에 묵고 있던 손님이 다른 투숙객의 목을 물었습니다. 퇴거 요구에도 응하지 않고 있습니다. 건물 안에서 해당 인물을 처치해 주십시오.",["“갈 곳이 없다고 했어요. 가족 이야기를 물었더니 다들 죽었다더군요.” 운영인이 방 열쇠를 건넸다.","문 너머에서 혈귀가 말했다. “좀 더 있다 가면 안 되나. 밖에 나가면 또 혼자잖아.” 문 아래로 붉은 것이 스며 나오고 있었다."]],
    ["심부름꾼 조합 회계원",null,"배달원 세 명이 같은 골목에서 실종되었습니다. 조합원 한 명이 그곳에서 동료의 목을 물고 있는 사람을 목격했습니다. 해당 인물의 토벌을 의뢰합니다.",["회계원이 배달료 봉투 세 개를 책상에 놓았다. “가족이 없어서 찾아올 사람도 없어요. 그렇다고 결근으로 처리할 수는 없잖습니까.”","골목에는 배달 가방 세 개가 나란히 놓여 있었다. 혈귀가 그 옆에서 중얼거렸다. “셋이 왔어. 셋이었는데. 왜 아직도 이러지?”"]],
    ["혈액팩 판매 노점상",null,"외상으로 혈액팩을 가져가던 손님이 제 목을 물려고 했습니다. 더 이상 거래할 생각이 없습니다. 다시 노점에 나타나면 처치해 주십시오.",["“돈을 못 갚겠으면 그만 오라고 했어요. 그랬더니 피를 직접 주면 되지 않느냐고 하더군요.”","노점 앞에 돌아온 혈귀는 지갑을 내밀었다. 안에는 동전 몇 닢이 전부였다. “이걸로 살 수 있는 만큼만. 아니면….” 그는 말을 끝내지 못하고 노점상의 목을 바라봤다."]]
  ],
  family:[
    ["합숙소 생존자 일동",null,"기숙사 세 동을 돌며 사람을 데려가는 징수원의 토벌을 부탁합니다. 본인들이 누구의 지시를 받고 오는지는 밝히지 않았습니다. 다음 방문에 앞서 야간조 전원이 의뢰금을 마련했습니다.",["“처음에는 한 동에 한 명이었습니다. 지난번에는 빈방 몫도 내라고 했고요. 남은 사람은 갈수록 줄어드는데 말입니다.”","계단 아래서 징수인이 손짓했다. 벽에 붙어 있던 피주머니들이 일제히 움직였다. “어버이께 드릴 몫부터 챙겨라.”"]],
    ["구역 상인회 총무",null,"매주 상인회에 찾아와 주민을 내놓으라고 요구하는 자의 토벌을 의뢰합니다. 혈액팩으로 대신 납부하던 기존 합의는 상대 측에서 파기했습니다.",["총무가 점포별 징수 명단을 보여 주었다. “이번에는 우리 가게에서 한 명을 데려가겠답니다. 저까지 합쳐서 세 명밖에 없는데요.”","“우리 쪽 사정도 좋지는 않습니다.” 징수인이 명단에 손을 얹었다. “어른들이 굶고 계시는데 제가 또 빈손으로 돌아갈 수는 없지 않습니까.”"]],
    ["폐쇄된 채혈소의 전직 관리자",null,"채혈소를 점거한 자들의 대표를 토벌해 주십시오. 남아 있는 직원들은 이름을 불러도 대답하지 않고 외부인을 공격합니다. 시설 운영은 이미 중단했습니다.",["관리자는 채혈소 열쇠를 놓았다. “제가 계약했습니다. 좋은 거래처라고 생각했죠. 나중에는 혈액 대신 직원 수부터 세더군요.”","혈귀가 채혈실 안의 피주머니를 불렀다. 피주머니들은 자기 차례라도 기다리듯 한쪽 벽에 늘어섰다. “저것들은 손대지 말게. 어른께 드릴 것들이야.”"]],
    ["임대주택 주민 대표",null,"임대주택의 새 소유주가 거주자들에게 혈액을 요구하고 있습니다. 계약 해지를 요구한 세입자도 끌려갔습니다. 건물을 찾아오는 징수인의 토벌을 요청합니다.",["주민 대표가 새 임대계약서를 건넸다. “월세가 오른 건 참을 수 있습니다. 그런데 이번부터는 사람을 내놓으라고 하니….”","징수인이 현관에서 입주 명단을 살폈다. “이전 계약은 혈액으로 충분했지요. 어버이께서 이제 그걸로는 안 된다고 하셨습니다.”"]],
    ["운송조합 전 대표",null,"운송 계약을 맺었던 거래처에서 운전원들을 돌려보내지 않고 있습니다. 돌아온 기사 한 명도 동료의 얼굴을 알아보지 못한 채 달려들었습니다. 계약 종료 통보에 응하지 않는 상대 측 담당자의 토벌을 의뢰합니다.",["전 대표가 비어 있는 차고를 열었다. “화물을 운반하라고 해서 운반했을 뿐입니다. 기사들이 돌아오지 않자 새 사람을 보내라고 하더군요.”","운전석에 앉은 피주머니가 시동을 걸었다. 징수인이 차창을 두드렸다. “가족들 식사 때마다 차를 내야 하네. 운전수 때문에 더는 지체할 수 없어.”"]]
  ]
};
function bloodHunt(q, variant){
  if(q.kind!=="일반" || q.attrs[0]!=="str" || !["도시 질병","도시 악몽","도시의 별"].includes(q.threat) || (!variant && Math.random()>=.18))return;
  let type,foe;
  if(q.threat==="도시 질병")type="bag";
  else if(q.threat==="도시 악몽"){
    type=(variant ? variant==="stray" : Math.random()<.4)?"stray":"kin";
    foe=type==="stray"?"떠돌이 혈귀":rnd(4,9)+"권속 혈귀";
  }else{
    type="family"; foe=(Math.random()<.015?1:rnd(2,3))+"권속 가문의 징수인";
  }
  const pool=BLOOD_HUNT_CASES[type];
  const [client,caseFoe,text,story]=pool[Math.floor(Math.random()*pool.length)];
  Object.assign(q,{client,foe:caseFoe||foe,text,story:story.slice(),storyAuth:true,goal:"사살",bloodfiend:type!=="bag",bloodHuntType:type});
  if(type!=="bag"){q.bloodFamily=type==="stray"?"떠돌이":pick(BF_FAMILIES);q.bloodRank=Number(foe?.match(/^(\d+)권속/)?.[1])||rnd(4,8);}
}
function bloodEncounterType(q){
  if(q.kind!=="일반")return null;
  return q.bloodHuntType || bloodOfferType(q) || (q.goal==="사살" && q.foe?.includes("피주머니") ? "bag" : null);
}
function bloodOfferType(q){
  if(!q?.bloodfiend || q.kind!=="일반")return null;
  if(["kin","stray","family"].includes(q.bloodHuntType))return q.bloodHuntType;
  // 기존 저장에 남은 의뢰도 지원한다.
  if(q.foe==="떠돌이 혈귀")return "stray";
  if(/^\d+권속 혈귀$/.test(q.foe||""))return "kin";
  if(/^\d+권속 가문의 징수인$/.test(q.foe||""))return "family";
  return null;
}
function bloodOfferCandidate(q, combat, team, roll=Math.random){
  const type=bloodOfferType(q), result=combat?.battle;
  if(!type || combat.win!==false || combat.bloodDefeat!==true || !Array.isArray(result) || !team.length || result.length!==team.length || !team.every(f=>result.some(b=>b.f===f&&b.hp===0)))return null;
  const progress=Math.max(0,Math.min(1,Number(combat.bloodProgress)||0)), turns=Math.max(0,Number(combat.bloodTurns)||0);
  const candidates=result.filter(b=>team.includes(b.f)&&!b.f.bloodkin&&!b.death&&b.fought&&b.frontline).map(b=>{
    const f=b.f, peak=Math.max(0,Number(b.peakAttackDamage)||0), wil=Math.max(0,Number(f.stats?.wil)||0), str=Math.max(0,Number(f.stats?.str)||0), grade=Math.max(0,Math.min(9,Number(f.grade)||0));
    let score=0;
    if(type==="kin")score=progress*50+Math.min(25,peak)+Math.min(15,turns*2)+Math.min(10,str/4);
    else if(type==="stray")score=progress*25+Math.min(20,peak)+Math.min(30,turns*3)+Math.min(25,wil/2);
    else score=progress*45+Math.min(25,peak)+Math.min(20,(9-grade)*3)+Math.min(10,str/4);
    return {f,score};
  }).filter(x=>x.score>=35).sort((a,b)=>b.score-a.score||Number(a.f.id)-Number(b.f.id));
  if(!candidates.length || roll()>=.05)return null;
  return {type,f:candidates[0].f,score:candidates[0].score};
}
async function bloodDefeatOffer(q,combat,team,roll=Math.random){
  const offer=bloodOfferCandidate(q,combat,team,roll);
  if(!offer)return null;
  if(q.bloodRank===1){if(q.bloodElderSlots==null)q.bloodElderSlots=Math.random()<.2?1:0;if(q.bloodElderSlots<=0)return null;}
  const f=offer.f, speaker="???";
  const scenes={
    kin:[
      ["","마지막으로 버티던 해결사마저 쓰러졌다. 상대는 "+f.name+"의 손에서 무기를 빼내 곁에 내려놓았다."],
      [speaker,"이만큼 다쳤는데도 계속 일어나더군. 우리 집에 너 같은 아이가 있었으면 좋겠어."],
      [speaker,"나는 혈귀란다. 어떠니? 내 자식이 되면 오늘은 여기서 죽지 않아."]
    ],
    stray:[
      ["","상대는 쓰러진 사람들 사이를 한동안 서성였다. 그러다 "+f.name+"의 곁에 앉았다."],
      [speaker,"몇 번이나 일어나던 네가 기억에 남는군. 나도 꽤 오래 혼자였는데."],
      [speaker,"혈귀의 자식으로 살아갈 생각은 없나? 서로 부를 이름이라도 있으면 좋을 것 같아서."]
    ],
    family:[
      ["","싸움이 끝나자 상대는 옷에 묻은 피를 닦고 "+f.name+"에게 다가왔다."],
      [speaker,"우리 집안에 들어와도 제 몫은 하겠군. 죽여 버리기에는 아까운 재주야."],
      [speaker,"내 자식이 되겠나? 네가 지금껏 먹던 것들은 포기해야겠지만, 목숨은 건질 수 있지."]
    ]
  };
  const familyLine=BF_FAMILY_LINES[BF_FAMILIES.indexOf(q.bloodFamily)];if(familyLine)scenes[offer.type].splice(1,0,[speaker,familyLine]);
  const answer=await vnPlay("새 식구",scenes[offer.type],jo(f.name,"은")+" 어떻게 답할까?",[
    {k:"accept",t:"제안을 받아들인다.",after:[["","상대가 몸을 숙였다. "+jo(f.name,"은")+" 잠시 의식을 잃었다. 눈을 떴을 때 입안에 남은 피의 맛이 이전과 달랐다."],[speaker,"이제 우리 식구야. 굶지 말고 다녀."]]},
    {k:"refuse",t:"제안을 거절한다.",after:[[speaker,"그래. 강요할 생각은 없었네."],["","상대는 더 이상 말을 걸지 않았다. 발소리가 멀어졌다."]]}
  ]);
  if(answer?.k==="accept"&&q.bloodRank===1)q.bloodElderSlots--;
  return answer?.k==="accept"?f:null;
}
function turnFixerBloodkin(f,q=null,parent=null){
  if(!f||f.bloodkin)return false;
  f.bloodkin=true; f.bloodKnown=true; f.wither=0; f.bloodTurnedDay=S.day; bfAssign(f,q,parent);
  f.look={...f.look,eyeL:"선홍빛",eyeR:"선홍빛"};
  f.stats=Object.fromEntries(Object.entries(f.stats).map(([a,v])=>[a,Math.round(v*1.2)]));
  syncStatVitals(f);
  f.hp=Math.max(f.hp,Math.ceil(f.hpMax*.25)); f.mp=Math.max(f.mp,Math.ceil(f.mpMax*.25));
  S.records.push({day:S.day,name:f.name,what:"혈귀",note:"혈귀의 제안을 받아들여 권속이 되었다."});
  addLog(f.name+" · 혈귀로 변했다. 매일 혈액팩 10,000안");
  return true;
}
async function bloodDay(){
  const notes=[];
  for(const f of S.fixers.slice()){
    if(!f.bloodkin)continue;
    const paid=S.money>=10000;
    if(paid){
      S.money-=10000;
      if(f.bloodKnown)bfMark("paid");
      f.wither=0;
      notes.push(f.name+" · "+(f.bloodKnown?"혈액팩":"개인 의료비")+" −10,000안");
    }else{
      f.wither=(f.wither||0)+1;
      if(f.wither>=3){
        const cause=f.bloodKnown?"혈액팩을 구하지 못해 시들었다.":"얼굴에 핏기가 사라진 채 숨을 거뒀다.";
        if(f.isLeader){await gameOver("대표 사망",esc(jo(f.name,"은"))+" "+cause);return notes;}
        removeFixer(f,"사망",cause);
        notes.push(f.name+" · "+cause);
        continue;
      }
      notes.push(f.name+" · "+bloodCondition(f));
    }
    const tick=bfTick(f,S.day,paid);
    if(tick.brought){bfMark("delivery");if(f.bloodKnown)notes.push(f.name+" · 피주머니가 혈액을 가져왔다. 갈증 −"+tick.brought);}
    if(tick.expired&&f.bloodKnown)notes.push(f.name+" · 피주머니 "+tick.expired+"마리 소멸 (14일)");
    if(!f.bloodKnown && Math.random()<.01)await revealBloodkin(f);
    if(S.fixers.includes(f)&&f.bloodKnown)await bfDailyEvent(f,bfState(f,S.day));
  }
  notes.forEach(note=>addLog(note));
  return notes;
}
async function revealBloodkin(f){
  const answer=await vnPlay("이번 달 의료비",[
    ["","정산표를 확인하던 대표가 동료를 불렀다. 매일 만 안씩 나간 개인 의료비에 대해 이번에는 영수증을 받아 두어야 했다."],
    [f.name,"그게… 병원에 낸 돈은 아닙니다."],
    ["","동료가 가방에서 혈액팩 하나를 꺼냈다. 미처 뜯지 않은 팩이었다."],
    [f.name,"제가 혈귀입니다. 면접 때 말씀드리지 않았습니다."],
    ["","대표가 정산표에서 눈을 들었다. 동료는 책상 위에 놓인 혈액팩을 다시 가방에 넣었다."],
    [f.name,"여기 들어온 뒤에는 살아 있는 사람을 문 적이 없습니다. 한 번 물면 그 사람은 저처럼 되는 게 아니라 피주머니가 되니까요."],
    [f.name,"이걸 먹어도 갈증이 없어지진 않습니다. 그래도 출근해서 일하고, 저녁에 돌아올 곳이 있으니까 버틸 만했습니다."],
    ["","동료가 사무소 열쇠를 꺼냈다. 잠시 쥐고 있다가 정산표 옆에 놓았다."],
    [f.name,"채용할 때 알았으면 안 뽑으셨겠죠. 오늘까지 일한 돈은 받을 수 있겠습니까? 나가게 되면 내일 먹을 것부터 사야 합니다."]
  ],"대표는 어떻게 답할까?",[{k:"stay",t:"열쇠 챙겨. 내일도 출근하고. 의료비는 계속 지급하지."},{k:"leave",t:"오늘 일당은 정산해 주지. 내일부터는 나오지 마."}]);
  if(answer?.k==="leave")removeFixer(f,"이탈","정체를 밝힌 뒤 사무소를 떠났다.");
  else if(answer){f.bloodKnown=true;bfState(f,S.day).knownDay=S.day;bfMark("keep");}
}

const BF_FAMILIES=["아메리아","벨모트","로젠펠트","카르데나","오르비안","베르단","클라벤","에르바스","몬테르","알바레스","세르반","라브네","도르망","헤르몬","아르델","바스텔","니베른","칼데론","레비앙","모르덴","이르벤","페르니에","발테르","가르시아","메르시아"];
const BF_TRAITS=["다정함","거만함","소심함","냉담함","낙천적","헌신적","신경질적","집착적","양심적","비굴함"];
const BF_FAMILY_LINES=["집에서는 밖에서 쓰는 이름이 따로 있단다. 너도 하나 정해 두렴.","네가 살 곳은 알려 주마. 아무에게도 주소를 말하지 않는다고 약속해.","우리 아이들 옷을 고르는 것도 일이지. 네게는 어떤 색이 어울릴까.","아까 네가 휘두른 검 말이다. 누가 가르쳐 주었니?","우리 집에는 낮에 일하는 아이도 있어. 하던 일을 그만둘 필요는 없단다.","어른들 말씀을 잘 듣는 아이였으면 좋겠구나.","우리 집에서 아이가 굶는 일은 없어야지. 그건 내 책임이란다.","이름은 그대로 써도 좋아. 네가 살아온 세월까지 없앨 필요는 없잖니.","우리 집안에 해결사가 여럿 있단다. 네게 일을 가르쳐 줄 아이도 있어.","사람들하고 어울리는 건 나도 좋아해. 식사 때만 좀 곤란하지.","네가 실수하더라도 식구들끼리 해결할 일이야. 밖에 알려지지만 않으면 돼.","처음에는 혼자 돌아다니면 안 돼. 네 형제에게 길을 익히렴.","내가 한참 잠들어 있는 동안 집에 누가 왔는지 궁금하더구나.","네 재주라면 우리 아이들 앞에서 자랑할 만하겠어.","이렇게 다쳤는데도 데리러 오는 사람이 없구나. 우리 집으로 가자.","너도 배가 많이 고프게 되겠지. 처음 식사는 내가 준비해 주마.","우리 집 문 앞에 세워 둔 것들은 걱정 마. 손님을 들이는 일을 맡긴 것들이니.","네가 죽었다고 생각하는 이들이 있겠지. 인사라도 하고 와도 된단다.","우리 집은 멀리서 찾아온 혈귀에게도 자리를 내준단다.","네가 나를 부를 이름부터 정해 두자. 식구끼리 남처럼 지내선 안 되지.","나는 아이를 아무나 데려다 만드는 사람이 아니란다. 한 번 더 생각해 보렴.","네가 출동하고 나면 누가 집을 지키니? 혼자 남는 아이가 없었으면 좋겠어.","지금껏 즐겨 하던 일이 있니? 우리 집에서 계속 해도 좋아.","네가 해결사 일을 하는 건 집안 어른과 먼저 상의해야겠구나.","사람들을 해치지 않고 살겠다는 아이도 있어. 얼마나 어려운 일인지 곧 알게 될 거야."];
const BF_THIRST_LINES=["손 좀 내밀어 봐. 많이 다쳤구나. ……미안해, 오늘은 다른 사람한테 치료받으렴.","오늘은 사람 얼굴을 보고 싶지 않군.","혹시 오늘은 제가 혼자 있어도 될까요?","오늘 출동 명단에서 내 이름을 빼 줘. 이유는 없어.","재미있던 일도 오늘따라 하나도 재미가 없네요.","내 몫은 됐으니 우리 애들 것부터 챙겨 주렴.","누가 다쳤어? 피 냄새가 여기까지 나잖아.","오늘은 어디로 출동하니? 몇 시에 돌아오고?","오늘은 저를 출동 명단에서 빼 주십시오. 부탁드립니다.","집에 가면 한 모금쯤 나눠 주실까요. 아니면 또 혼날 텐데."];
function bfMark(k){acSet("bloodMarks",k);}
function bfNum(x,min,max){return Math.max(min,Math.min(max,Number.isFinite(+x)?Math.floor(+x):min));}
function bfState(f,day){
  if(!f?.bloodkin)return null;
  const b=f.bloodData||(f.bloodData={});
  if(!Number.isInteger(b.rank))b.rank=5+Math.floor(Math.random()*3);
  if(!BF_FAMILIES.includes(b.family)&&b.family!=="떠돌이")b.family=BF_FAMILIES[Math.floor(Math.random()*25)];
  if(!BF_TRAITS.includes(b.trait))b.trait=BF_TRAITS[Math.floor(Math.random()*10)];
  b.since=bfNum(b.since??f.bloodTurnedDay??day,1,day);
  b.thirst=bfNum(b.thirst??20,0,100);
  b.bags=Array.isArray(b.bags)?b.bags.filter(x=>x&&Number.isInteger(x.day)).slice(0,3):[];
  b.children=Array.isArray(b.children)?b.children.filter(x=>x!=null).slice(0,2):[];
  b.bagUsed=bfNum(Math.max(+b.bagUsed||0,b.bags.length),0,3);
  b.childUsed=bfNum(Math.max(+b.childUsed||0,b.children.length),0,2);
  b.wins=bfNum(b.wins||0,0,100000);
  b.together=b.together&&typeof b.together==="object"?b.together:{};
  b.events=b.events&&typeof b.events==="object"?b.events:{};
  return b;
}
function bfLive(f,day){return bfState(f,day)?.bags.filter(x=>day-x.day<14)||[];}
function bfEncounter(q){
  const type=bloodEncounterType(q);if(!type)return;
  if(type==="bag"){bfMark("bagMet");if(q.bloodFormer)bfMark("former");return;}
  bfMark("met");if(!q.bloodFamily)q.bloodFamily=type==="stray"?"떠돌이":pick(BF_FAMILIES);
  if(q.bloodFamily!=="떠돌이")acSet("bloodFamilies",q.bloodFamily);
  if(!q.bloodRank)q.bloodRank=Number(q.foe?.match(/^(\d+)권속/)?.[1])||rnd(4,8);
}
function bfHuman(q){
  return !!(q&&q.kind==="일반"&&q.attrs?.[0]==="str"&&q.foe&&!q.bloodfiend&&!bloodEncounterType(q)&&!q.boss&&!q.abno&&!q.abnoFoe&&!q.distFoe&&!q.distorted&&!q.ruins&&!q.relic&&!q.special&&!q.promoExam&&!q.prescript&&!q.arc&&!q.officeStoryId&&!q.scarJob&&!q.hanaStar&&!q.starNom&&!q.personalNom&&!q.companionCase&&!q.synd&&!q.trio&&!q.crossingRoute);
}
function bfCanBag(f,q,day){return !!(f?.bloodKnown&&bfState(f,day)?.bagUsed<3&&bfHuman(q));}
function bfCreateBag(f,q,day){
  if(!bfCanBag(f,q,day))return false;
  const b=bfState(f,day);b.bagUsed++;b.bags=bfLive(f,day);b.bags.push({day,grade:bfNum(q.grade,0,9),name:String(q.foe||"피주머니")});
  b.thirst=Math.max(0,b.thirst-35);b.fed=true;f.hp=Math.min(f.hpMax,f.hp+Math.ceil(f.hpMax*.2));
  bfMark("bagMade");if(b.bagUsed===3)bfMark("bagThree");return true;
}
function bfSupport(f,day,roll=Math.random){
  if(!f?.bloodKnown)return 0;
  return bfLive(f,day).reduce((n,b)=>n+(roll()<.2?(b.grade===0?10:b.grade<=2?8:b.grade<=4?6:b.grade<=6?4:2):0),0);
}
function bfDefeat(f,day){
  const b=bfState(f,day);if(!b||!bfLive(f,day).length)return 0;
  b.bags=[];const old=f.hp;f.hp=Math.min(f.hpMax,f.hp+Math.ceil(f.hpMax*.2));return f.hp-old;
}
function bfTick(f,day,paid){
  const b=bfState(f,day),live=bfLive(f,day),before=b.bags.length;
  b.bags=live.filter(x=>day+1-x.day<14);
  b.thirst=Math.max(0,Math.min(100,b.thirst+(b.final?(day%2?1:2):3)+(paid?0:7)-live.length));
  return {expired:before-b.bags.length,brought:live.length};
}
function bfAssign(f,q,parent){
  const b=bfState(f,S.day);
  if(parent){const pb=bfState(parent,S.day);b.rank=pb.rank+1;b.family=pb.family;b.parentId=parent.id;b.parentName=parent.name;}
  else if(q){b.rank=(q.bloodRank||Number(q.foe?.match(/^(\d+)권속/)?.[1])||rnd(4,7))+1;b.family=q.bloodFamily||"떠돌이";b.parentKey="blood:"+q.id;b.parentName=q.foe||"상위 권속";}
  b.since=S.day;b.knownDay=S.day;bfMark("rank"+b.rank);
}
function bfManage(f){
  if(!f?.bloodkin||!f.bloodKnown)return "";
  const b=bfState(f,S.day),live=bfLive(f,S.day);
  return '<span>혈귀</span><b>'+esc(b.family)+(b.family==="떠돌이"?"":" 가문")+' · 제'+b.rank+'권속 · '+esc(b.trait)+'</b><span>갈증</span><b>'+b.thirst+'/100</b><span>피주머니</span><b>생존 '+live.length+'마리 · 누적 '+b.bagUsed+'/3'+(live.length?'<br><small>'+live.map(x=>esc(x.name)+' ('+(14-(S.day-x.day))+'일 남음)').join(' · ')+'</small>':'')+'</b><span>권속</span><b>누적 '+b.childUsed+'/2 · '+(b.permit?'허가 있음':'허가 없음')+' <button data-bloodkinmake="1" '+(b.childUsed>=2?'disabled':'')+'>권속 제안</button></b>';
}
async function bfMakeChild(f){
  const b=bfState(f,S.day);if(!b||!f.bloodKnown||b.childUsed>=2)return;
  const candidates=S.fixers.filter(x=>x!==f&&!x.bloodkin&&!x.originBody&&(b.together[x.id]||0)>=5&&(x.isLeader||fixerTrust(x)>=75));
  if(!candidates.length){toast("함께 의뢰를 5회 이상 성공하고 신뢰가 75 이상인 인간 동료가 필요합니다.");return;}
  const chosen=await vnPlay("내 아이",[[f.name,"내 아이가 되면 좋겠구나."]],"누구에게 제안할까?",candidates.map(x=>({k:String(x.id),t:x.name})).concat([{k:"cancel",t:"그만둔다."}]));
  const child=candidates.find(x=>String(x.id)===chosen?.k);if(!child||child.bloodkin)return;
  let illegal=false;
  if(!b.permit&&b.family!=="떠돌이"){
    const a=await vnPlay("부모님의 허락",[[f.name,"아직 집안의 허락을 받지 못했어."]],"어떻게 할까?",[{k:"permit",t:"허락을 구한다."},{k:"illegal",t:"허락 없이 제안한다."},{k:"cancel",t:"그만둔다."}]);
    if(a?.k==="permit"){if((b.permitAfter||0)>S.day){toast("아직 재신청할 수 없습니다.");return;}if(b.recognized&&Math.random()<.65){b.permit=true;}else{b.permitAfter=S.day+7;toast("허가 보류. 7일 후 재신청.");return;}}else if(a?.k==="illegal")illegal=true;else return;
  }
  const a=await vnPlay("새 식구",[[f.name,"내 자식으로 살아 볼 생각이 있니?"],[child.name,"……지금 답을 드려야 합니까?"]],"제안을 받아들일까?",[{k:"yes",t:"받아들인다."},{k:"no",t:"거절한다."}]);
  if(a?.k!=="yes"||!S.fixers.includes(f)||!S.fixers.includes(child)||b.childUsed>=2||child.bloodkin)return;
  if(!turnFixerBloodkin(child,null,f))return;
  b.childUsed++;b.children.push(child.id);b.thirst=Math.max(0,b.thirst-25);b.permit=false;
  bfMark("child");if(b.childUsed===2)bfMark("childTwo");if(b.parentId!=null)bfMark("grandchild");
  if(illegal){b.wanted=S.day;bfMark("illegal");}
}
function bfSuccess(q,team,combat){
  for(const f of team){if(!f.bloodkin||!S.fixers.includes(f))continue;const b=bfState(f,S.day);b.wins++;
    for(const x of team)if(x!==f&&!x.bloodkin)b.together[x.id]=(b.together[x.id]||0)+1;
    if(b.children.length===2&&b.children.every(id=>team.some(x=>x.id===id)))bfMark("familyPhoto");
    if(q.bloodParentId===f.id&&combat?.outcome==="사살")bfMark("patricide");
  }
  if(q.bloodfiend&&BF_FAMILIES.includes(q.bloodFamily)&&combat?.outcome==="사살"&&team.some(f=>f.bloodkin&&BF_FAMILIES.includes(bfState(f,S.day).family)&&bfState(f,S.day).family!==q.bloodFamily))ac("bloodRivalKill");
}
function bfLoss(f,what){
  if(!f.bloodkin||what!=="사망")return;
  for(const x of S.fixers){if(x===f||!x.bloodkin)continue;const b=bfState(x,S.day),fb=bfState(f,S.day);
    if(b.children.includes(f.id)||b.parentId===f.id||fb.parentId===x.id)b.thirst=Math.min(100,b.thirst+20);
    if(b.children.includes(f.id)){b.deadChildren=Array.from(new Set([...(b.deadChildren||[]),f.id]));if(b.children.length===2&&b.children.every(id=>b.deadChildren.includes(id)))b.lossDay=S.day;}
  }
}
async function bfDailyEvent(f,b){
  if(!f.bloodKnown)return;if(!b.knownDay)b.knownDay=S.day;
  if(b.lossDay!=null&&S.day-b.lossDay>=7)bfMark("alone");
  if(b.wanted!=null&&S.day-b.wanted>=30)bfMark("fugitive");
  if(!b.fed&&S.day-b.since>=100)bfMark("abstain");
  if(!b.final&&!b.fed&&S.day-b.since>=100&&S.day-b.knownDay>=30&&b.wins>=50&&S.fixers.some(x=>x!==f&&!x.bloodkin&&(x.isLeader||fixerTrust(x)>=85))){
    await vnPlay("내일",[["",f.name+"이 내일 출동할 의뢰서를 집어 들었다."],[f.name,"내일은 몇 시까지 오면 되니?"],["동료","평소처럼 오시면 돼요."],[f.name,"그래. 늦지 않으마."]],null,null);b.final=true;bfMark("final");return;
  }
  if(!b.events.water&&S.day-b.knownDay>=1){b.events.water=true;await vnPlay("마실 것",[[f.name,"그 컵 좀 치워 줘. 제발."],["","동료가 물컵을 가져가자 겨우 의자에 앉았다."]],null,null);bfMark("water");return;}
  if(!b.events.count&&b.thirst>=25&&Math.random()<.12){b.events.count=true;await vnPlay("머릿수",[[f.name,"하나, 둘, 셋…… 잠깐. 다시 세야겠네."]],null,null);bfMark("count");return;}
  if(!b.recognized&&b.family!=="떠돌이"&&S.day-b.knownDay>=7&&Math.random()<.15){const a=await vnPlay("어디 집안 사람이니?",[["손님","네가 "+b.family+" 집안 아이로구나. 인사하러 왔단다."]],"어떻게 답할까?",[{k:"yes",t:"가문의 일원으로 인사한다."},{k:"no",t:"지금은 사무소 일이 먼저다."}]);if(a?.k==="yes"){b.recognized=true;bfMark("family");}return;}
  if(b.wanted!=null&&!b.events.visitor&&S.day-b.wanted>=3){b.events.visitor=true;const a=await vnPlay("아이를 데리러 왔다.",[["상위 권속","허락도 없이 아이를 만들었다지? 집에 가서 얘기 좀 하자꾸나."]],"어떻게 답할까?",[{k:"sorry",t:"용서를 구한다."},{k:"hide",t:"사무소를 떠나지 않겠다."}]);if(a?.k==="sorry")b.wanted=null;return;}
  if(b.wanted!=null&&b.parentKey&&!b.events.parentFight&&S.day-b.wanted>=7&&b.thirst>=90&&Math.random()<.12){
    const a=await vnPlay("패륜",[[f.name,"나를 집으로 데려가겠다고 하셨습니다."],["","무기를 쥔 손이 떨렸다."]],"어떻게 할까?",[{k:"fight",t:"상위 권속과 맞선다."},{k:"leave",t:"돌아가지 않는다."}]);
    if(a?.k==="fight"){b.events.parentFight=true;f.mp=Math.max(1,f.mp-Math.floor(f.mpMax*.5));const q=makeRequest(Math.max(1,f.grade-1),{kind:"일반",attrs:["str"],goal:"사살",noAnomaly:true,noRelic:true});Object.assign(q,{bloodfiend:true,bloodHuntType:"family",bloodFamily:b.family,bloodRank:Math.max(1,b.rank-1),bloodParentId:f.id,foe:Math.max(1,b.rank-1)+"권속 혈귀",client:"가문의 전갈",text:"가문에서 찾아온 상위 권속과의 대면.",storyAuth:true,story:["상위 권속이 기다리고 있다.","“이리 오렴. 집으로 돌아가자.”"]});S.requests.push(q);}
    return;
  }
  if(b.children.length===2&&b.deadChildren?.length===2&&!b.events.emptyTable){b.events.emptyTable=true;await vnPlay("혼자 남은 식탁",[[f.name,"밥 먹을 시간이야."],["","혈액팩 세 개를 식탁에 올려놓았다. 두 개는 뜯지 않은 채 냉장고로 돌아갔다."]],null,null);return;}
  const hungry=S.fixers.find(x=>b.children.includes(x.id)&&x.bloodkin&&bfState(x,S.day).thirst>=75);
  if(hungry&&(b.childMealDay||0)<=S.day-7&&Math.random()<.1){b.childMealDay=S.day;const cb=bfState(hungry,S.day);const a=await vnPlay("밥은 먹었니?",[[f.name,"이거라도 먹으렴."],[hungry.name,"이걸 먹어 봤자 똑같잖아요."]],"어떻게 할까?",[{k:"talk",t:"곁에 앉아 함께 이야기한다."},{k:"alone",t:"혼자 있을 시간을 준다."}]);if(a?.k==="talk"){b.thirst=Math.max(0,b.thirst-10);cb.thirst=Math.max(0,cb.thirst-10);}else if(a?.k==="alone")cb.thirst=Math.min(100,cb.thirst+5);return;}
  if(b.recognized&&!b.events.meeting&&S.day-b.knownDay>=14&&Math.random()<.1){const a=await vnPlay("가족회의",[["상위 권속","이번에는 네 얼굴도 좀 보자꾸나. 다들 기다린다."]],"소집에 응할까?",[{k:"yes",t:"가족들을 만나러 간다."},{k:"no",t:"다음에 찾아뵙겠다."}]);if(a?.k==="yes"){b.events.meeting=true;bfMark("meeting");b.thirst=Math.max(0,b.thirst-10);}return;}
  if(b.thirst>=75&&(b.reliefDay||0)<=S.day-7){b.reliefDay=S.day;const a=await vnPlay("목이 마르다.",[[f.name,BF_THIRST_LINES[BF_TRAITS.indexOf(b.trait)]||"오늘은 혼자 있고 싶습니다."],["","책상 위에는 아직 뜯지 않은 혈액팩이 놓여 있었다."]],"어떻게 할까?",[{k:"talk",t:"동료와 이야기를 나눈다."},{k:"wish",t:"간직한 것을 떠올린다."},{k:"rest",t:"하루 쉬게 한다."}]);if(a?.k==="talk")b.thirst=Math.max(0,b.thirst-10);else if(a?.k==="wish")b.thirst=Math.max(0,b.thirst-15);else if(a?.k==="rest"){f.unavailUntil=Math.max(f.unavailUntil||0,S.day+1);b.thirst=Math.max(0,b.thirst-30);}}
}
function bfAchievements(){
 const rows=[
 ["희귀","7번째 피","제7권속이 된다.","rank7"],["희귀","6번째 피","제6권속이 된다.","rank6"],["희귀","피주머니","동료나 대표가 혈귀에게 패배해 피주머니가 된다.","becameBag"],["희귀","붉은 괴물","피주머니와 조우한다.","bagMet"],["희귀","피를 탐하는 자","혈귀와 조우한다.","met"],["희귀","난수병","난수병 사건을 목격한다.","water"],["희귀","편식","혈액팩을 지급받는다.","paid"],["희귀","하나, 둘, 셋","숫자를 세는 혈귀를 목격한다.","count"],
 ["영웅","피주머니 생성","쓰러뜨린 적을 피주머니로 만든다.","bagMade"],["영웅","5번째 피","제5권속이 된다.","rank5"],["영웅","4번째 피","제4권속이 된다.","rank4"],["영웅","가문의 피","가문의 일원으로 인정받는다.","family"],["영웅","첫아이","첫 번째 권속을 만든다.","child"],["영웅","친척","다른 가문의 혈귀와 전투 없이 대화한다.","relative"],["영웅","입단속","정체를 알고도 혈귀의 고용을 유지한다.","keep"],["영웅","배달 왔습니다","피주머니가 가져온 혈액으로 갈증을 줄인다.","delivery"],
 ["전설","3번째 피","제3권속이 된다.","rank3"],["전설","두 아이의 부모","두 번째 권속을 만든다.","childTwo"],["전설","세 끼 식사","한 혈귀가 피주머니를 세 번 만든다.","bagThree"],["전설","허락받지 않은 아이","허락 없이 권속을 만든다.","illegal"],["전설","가족회의","가문의 소집에 응한다.","meeting"],["전설","가족사진","두 직계 권속과 함께 의뢰에 성공한다.","familyPhoto"],["전설","낯익은 얼굴","피주머니가 된 옛 동료와 재회한다.","former"],
 ["신화","2번째 피","제2권속이 된다.","rank2"],["신화","패륜아","자신을 권속으로 만든 혈귀를 처치한다.","patricide"],["신화","손주가 생겼다","직계 권속이 새 권속을 만든다.","grandchild"],["신화","가출","가문의 추적을 받으며 30일 생존한다.","fugitive"],["신화","혼자 남은 식탁","두 직계 권속을 잃고 7일 살아남는다.","alone"],["신화","장로 알현","제1권속과 조우하여 살아 돌아온다.","elderSurvive"],["신화","말라 죽을지언정","권속화 이후 직접 흡혈하지 않고 100일 생존한다.","abstain"],["유일","내일도 살아갈 이유","피가 아닌 것을 바라며 살아간다.","final"]].map(([tier,name,desc,k])=>[3,tier,name,desc,X=>(X.L$set.bloodMarks||[]).includes(k)]);
 rows.splice(23,0,[3,"전설","족보","서로 다른 열 가문과 조우한다.",X=>(X.L$set.bloodFamilies||[]).length>=10],[3,"전설","동족상잔","다른 가문의 혈귀를 다섯 명 토벌한다.",X=>X.L.bloodRivalKill>=5]);
 rows.splice(rows.length-3,0,[3,"신화","스물다섯 집안","모든 혈귀 가문과 조우한다.",X=>BF_FAMILIES.every(x=>(X.L$set.bloodFamilies||[]).includes(x))]);return rows;
}
