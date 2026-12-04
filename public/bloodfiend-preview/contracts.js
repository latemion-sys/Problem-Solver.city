"use strict";
const bloodWeapon = spec => ({...spec,metal:"#730905",glow:"#bf190d"});
function bloodHunt(q, variant){
  if(q.kind!=="일반" || q.attrs[0]!=="str" || !["도시 질병","도시 악몽","도시의 별"].includes(q.threat) || (!variant && Math.random()>=.18))return;
  let client,foe,text,story;
  if(q.threat==="도시 질병"){
    client="야간 배식소 조리장"; foe="앞치마를 두른 피주머니";
    text="배식소 뒷주방의 피주머니를 토벌해 달라. 식당 쪽에는 아직 손님이 남아 있다.";
    story=["조리장은 식당과 주방 사이에 배식 수레를 가로로 끼워 뒀다. 건너편에서 누가 국자로 수레 밑을 긁었다.","“어제까진 저 친구가 국을 펐어요. 손님들이 이름을 부르니까 자꾸 이쪽으로 와요. 부탁인데 저 사람들부터 내보내 줘요.”"];
  }else if(q.threat==="도시 악몽"){
    client="수혈소 야간 기사"; const stray=variant ? variant==="stray" : Math.random()<.4;
    foe=stray?"떠돌이 혈귀":rnd(4,9)+"권속 혈귀";
    text="수혈차를 덮친 혈귀를 토벌해 달라. 오늘 두 번째 차량도 같은 골목에서 연락이 끊겼다.";
    story=[stray?"기사는 운전석 밑에서 낡은 지폐를 주웠다. “첫날엔 돈 주고 샀어요. 가진 게 떨어지고 나서는 차 앞에 드러눕더라고요.”":"수혈차 뒤에 빈 상자가 가지런히 쌓여 있었다. “집에 가져갈 몫이 모자란대요. 우리 병동 환자들은 어쩌라는 건지.”","냉장칸 안에서 기사가 두드리는 소리가 났다. 적재함 손잡이를 쥔 혈귀가 이쪽을 돌아봤다."];
  }else{
    client="합숙소 생존자 일동"; foe=rnd(2,3)+"권속 가문의 징수인";
    text="기숙사 세 동에서 사람을 걷어 간 혈귀의 토벌을 맡긴다. 의뢰금은 야간조 전원이 모았다.";
    story=["“처음엔 방마다 하나씩이랬어요. 빈방 몫까지 내라는 건 어제부터고요.” 의뢰인은 이층 침대 밑에서 아이를 꺼내 옆방으로 보냈다.","계단에서 구두 소리가 멎었다. 아래층에서 누군가 오늘만은 돌아가자고 애원했다. ‘데리고 와.’ 그 한마디에 빗장이 풀렸다."];
  }
  Object.assign(q,{client,foe,text,story,goal:"사살",bloodfiend:q.threat!=="도시 질병"});
}
async function bloodDay(){
  for(const f of S.fixers.slice()){
    if(!f.bloodkin)continue;
    if(S.money>=10000){S.money-=10000;f.wither=0;addLog(f.name+" · "+(f.bloodKnown?"혈액팩":"개인 의료비")+" 10,000안");}
    else{f.wither=(f.wither||0)+1;addLog(f.name+" · 시듦 "+f.wither+"/3");if(f.wither>=3){removeFixer(f,"사망","혈액팩을 구하지 못해 시들었다.");continue;}}
    if(!f.bloodKnown && Math.random()<.01)await revealBloodkin(f);
  }
}
async function revealBloodkin(f){
  const answer=await vnPlay("냉장고 아래 칸",[["","냉장고 고장으로 얼음이 다 녹았다. 아래 칸의 도시락 통을 들어내자 뚜껑 사이로 피가 샜다."],[f.name,"거꾸로 들지 마. 입구를 접어만 놨어."],["","통 안에 든 건 날짜가 찍힌 수혈팩이었다. 오늘 날짜 밑에 이빨 자국이 두 개 났다."],[f.name,"처음부터 말하면 날 뽑았겠어? 여기 사람한테 손댄 적은 없어. 그게 못 미더우면 지금 짐 쌀게."]],"대표는 어떻게 답할까?",[{k:"stay",t:"통부터 닦자. 내일 것도 넣어 둬야지."},{k:"leave",t:"오늘 몫은 가져가. 같이 일하는 건 여기까지야."}]);
  if(answer?.k==="leave")removeFixer(f,"이탈","정체를 밝힌 뒤 사무소를 떠났다.");
  else if(answer)f.bloodKnown=true;
}
