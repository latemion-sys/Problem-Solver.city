"use strict";

const cityEncounterRanks = {
  엄지:["솔다토","카포","언더보스"],
  검지:["수행자","대행자","신탁 대행자"],
  중지:["작은 아우","작은 형님","큰 형님"],
  약지:["스튜던트","도슨트","마에스트로"],
  조직:["조직원","간부","우두머리"],
  날개:["현장 직원","부서 책임자","임원"]
};
function cityEncounter(faction,game,ceiling=2){
  const grades=[game?.officeGrade,game?.fixers?.find(f=>f.isLeader)?.grade]
    .filter(g=>Number.isInteger(g) && g>=0 && g<=9);
  const grade=Math.min(9,...grades);
  const tier=Math.min(ceiling,grade<=1?2:grade<=(faction==="검지"?4:5)?1:0);
  return {tier,rank:cityEncounterRanks[faction][tier]};
}
const caseContacts={
  stamp:{group:"약지",lines:["이 깨진 데까지 가지고 가서 보여 드리죠. 근데 누가 깼다고 해야 해요?","내가 설명하면 본인 작품이 아니게 되겠죠. 사람들이 듣게 직접 말해 봐요. 누구 이빨입니까?","다들 겉에서부터 보더군. 오늘은 내가 안에서 볼 테니 그쪽에서 먼저 돌려 봐요."]},
  wage:{group:"중지",lines:["우리 애 꿰맨 값 여기 있어요. 거슬러 주지 마세요. 형님한테 누가 꿰매 줬는지까지 말씀드릴 거니까.","같은 식구끼리 치료비 걷자고 할 때 모자란 적 없어. 돈은 댁이 받고, 나한텐 그날 누가 있었는지나 얘기해.","내가 자리 비웠을 때 얻어맞은 애야. 아우들 시켜서 삼촌까지 끌고 오게 생겼길래 내 발로 왔어. 장부 펴는 건 내 몫이고."]},
  bridge:{group:"엄지",lines:["위에 올릴 옷이야. 질문은 내가 받는다. 자네는 내가 물을 때 소매를 펴.","납품을 받은 건 내 부하다. 내 앞에서 그자를 건너뛰고 변명부터 할 셈인가?","내가 입을 옷이니 내가 묻겠다. 치수를 잰 사람, 재단사가 맞나? 이제 대답하게."]},
  bell:{group:"검지",lines:["전령은 벌써 다음 집에 갔습니다. 제게 같은 걸 물으셔도 쪽지에 없는 말은 못 보태요.","오늘 이 골목에서 수행할 내 지령은 따로 있습니다. 당신 그릇에 손대라는 말은 거기 없어요.","내게 온 신탁을 이분 지령과 바꿔 드릴 순 없습니다. 밥을 지으신 분에게 돌아가세요."]},
  room:{group:"조직",name:"꿀꿀이네",lines:["첫 끼 재료를 나한테 물어 뭐 해요. 난 받아 온 걸 달아 줬을 뿐이에요. 저울은 보실래요?","좋은 부위 주문해 놓고 도로 내놓으면 내가 손해죠. 돌려받을 거면 고기 고른 쪽을 데려오세요.","이 집하고 거래를 틀 사람은 나예요. 뜯기 전 한 덩이면 내가 받아 갑니다. 벌써 접시에 올렸습니까?"]},
  keys:{group:"날개",name:"P사",lines:["짐은 올려 드려요. 거주 허가에 동생 이름을 보태는 일까지 제가 해 드릴 순 없어요.","짐은 보관해 드리죠. 퇴근한 직원이 경계 밖에서 받을 수 있게. 아이를 기숙사 거주자로 올릴 권한은 제게 없고요.","직원 숙소 한 층을 더 배정하는 건 내 결재로 됩니다. 그걸로 뒷골목 아이가 둥지 거주민이 되지는 않아요. 누나를 오늘 먼저 퇴근시키죠."]}
};
function caseMeeting(key,game){
  const contact=caseContacts[key];
  if(!contact) return null;
  const {rank,tier}=cityEncounter(contact.group,game);
  return [`${contact.name||contact.group} ${rank}`,contact.lines[tier]];
}

const companionCasebook = {
  gate: {
    title: "첫 피",
    lead: "자기 뺨에 면도날을 댄 놈은 처음 봤다. 피 한 방울이 턱을 타고 내려오자 녀석이 거울 속의 나한테 물었다. “이만하면 뒤에서도 보이겠죠?”",
    opening: "오늘 제 동생이 섕크에 대리인을 맡겼어요. 첫 피를 본 쪽이 진다고 둘이 합의했는데, 구경꾼한테는 죽을 때까지 싸운다고 돈을 걷었대요.",
    pressure: "동생은 관중 몫까지 선수들에게 사과하겠다고 결투장에 갔다. 흥행꾼은 한술 더 떴다. 피가 나면 관중석에서 모래를 뿌리란다. 내 옆에 선 꼬마 손에도 벌써 한 줌 들려 있었다.",
    witness: ["주심", "관중이 아무리 떠들어도 난 선수 둘만 보면 돼요. 그런데 자꾸 누가 내 앞에 서네요."],
    help: "흥행꾼을 끌어내자. 심판 곁은 네가 지켜.",
    decline: "동생이 직접 기권할 수 있어. 우리가 싸움까지 맡지는 말자.",
    other: "주심한테 나를 붙여 줘. 외우피가 공증한 조건대로 끝내게.",
    cue: "주심의 호각이 첫 번 울렸다. 관중석에서 돈을 받던 놈이 두 손으로 모자를 눌러썼다.",
    request: "심판석을 차지한 흥행꾼을 제압하고 합의한 시점에 결투를 중단시킨다.",
    question: "외우피 공증본에는 ‘먼저 상처를 낸 쪽의 승리’라고 적혀 있다. 어느 순간에 멈출까?",
    answers: ["소매 아래로 피가 처음 배어날 때", "레이피어가 바닥에 닿을 때", "한 사람이 무릎을 꿇을 때"],
    win: "승자가 제일 먼저 상대의 소매를 걷어 주었다. 상처는 손톱만 했다. 동생은 울다 웃더니 대리인한테 제 면도날보다 얕게 베었다고 했다.",
    loss: "모래가 가신 뒤에는 두 사람 다 피를 흘리고 있었다. 아무도 첫 상처를 본 사람이 없었다.",
    alternate: "주심이 손을 들자 동생 혼자 박수를 쳤다. 야유가 그치고 나서도 손바닥이 벌겋도록.",
    refused: "기권한 동생이 관중한테 값어치를 하라며 얻어맞았다. 그날 저녁엔 면도고 뭐고 찬 수건부터 찾았다.",
    echo: "동생이 결투장에 다시 갔다. 이번엔 의무석에서 소매를 걷어 주는 일로 돈을 받았다.",
    unfinished: "흥행꾼이 떠난 자리에 다른 놈이 자릿세를 받았다. 동생은 관중석을 빙 돌아갔다.",
    voice: "한 번 더 찌르면 박수가 나온대요. 그 소리를 제가 듣고 싶었나 봐요.",
    foe: "결투를 망치러 온 흥행꾼",
    fatal: true
  },
  stamp: {
    title: "깎아 낸 쪽이 얼굴이다",
    lead: "손님은 앞니로 제 뺨 안쪽을 깨물고 있었다. 웃지 않으려고 그러는 줄 알았다. 동료가 손님의 조각상을 돌려놓자 안쪽이 보였다. 속이 빈 뺨에 잇자국이 줄줄이 찍혀 있었다.",
    opening: "이 사람하고 약지 구역에서 자랐어요. 첫 심사 때 제 걸 대신 냈다가 낙제했어요. 두 번째엔 제가 기를 쓰고 고쳐 줬는데 또 떨어졌고요. 어제 살던 데서 짐을 털렸대요. 이젠 약지 보호가 끊겼으니까.",
    pressure: "세 번째 낙제면 심사장에서 살아서 못 나온다. 손님은 그걸 알고도 조각을 들고 왔다. 갤러리에서 온 사람이 웃는 얼굴을 한 바퀴 돌려 봤다. 같은 얼굴을 왜 또 빚었느냐고 했다. 나는 대신 대답하려다 입을 다물었다. 손님은 석고 가루 묻은 손가락을 제 입안에 넣고 있었다.",
    witness: ["출품자", "밖은 이 친구가 자꾸 고쳐 줘서 저렇게 됐어요. 안쪽은 제가 했는데. 선생님, 여기서 깨 봐도 됩니까?"],
    help: "네가 깎고 싶은 데를 짚어 줘. 내가 받칠게.",
    decline: "전시대까지만 들어다 줄게. 이번에는 네가 내 손을 놓아 줘.",
    other: "겉에 손댄 사람이 나라고 말해. 속은 네가 심사받자.",
    cue: "조각대에 수건을 폈다. 심사석에서 온 질문이 전달됐다. 다 하고 나면 어느 쪽에서 보면 되느냐고. 손님이 처음으로 석고상의 뒤통수를 손님들 쪽으로 돌렸다.",
    request: "겉을 고친 손과 안에서 누른 자국이 함께 보이게 작품을 받친다.",
    question: "겉의 웃음과 안의 잇자국을 한자리에서 보려면 어느 면을 돌릴까?",
    answers: ["뺨 한쪽을 떼어 낸 단면", "매끈하게 다듬은 뒤통수", "받침대 밑면"],
    win: "석고 뺨이 떨어졌다. 반대편까지 깨 보라는 말에 손님이 고개를 저었다. “그러면 내가 웃고 있었는지 누가 알아요.” 저녁에 돌아온 평에는 그 말이 그대로 적혀 있었다. 이번엔 통과였다.",
    loss: "떨어진 뺨이 가루가 됐다. 세 번째 낙제였다. 동료는 한참 뒤 빈 수건만 들고 나왔다. 나는 둘이서 갈 줄 알고 산 저녁거리를 그대로 들고 걸었다.",
    alternate: "동료가 자기가 다듬은 데를 하나씩 짚었다. 손님은 그 손가락을 피해서 입꼬리 한쪽을 남겼다. 그날 밤, 손님한테서 쪽지가 왔다. 합격했다는 말 밑에 이번에는 자기 이름을 크게 썼다.",
    refused: "혼자 들고 간 조각상이 단면을 드러냈다. 손님이 떨어진 입술을 주머니에 넣었다. 심사를 마친 뒤에도 누구에게 몇 점을 받았는지 말해 주지 않았다.",
    echo: "손님네 집에서 국수를 얻어먹었다. 동료가 깨진 그릇을 붙여 주겠다니까 주인이 냉큼 제 등 뒤로 감췄다. 둘이 그제야 마주 보고 웃었다.",
    unfinished: "빈 작업대에 엎어 놓은 수건이 굳었다. 빨아서 돌려주려다, 그날 받아 내지 못한 모양까지 없어질 것 같아 그만뒀다.",
    voice: "제가 예쁘게만 고쳐 주면 저 사람은 살 수 있다고 했어요. 두 번이나 제 말을 믿었어요.",
    onSite: true
  },
  medicine: {
    title: "등에 밴 소금",
    lead: "아침 내내 국에서 쇠 맛이 났다. 솥이 아니라 국자를 쥔 손이 문제였다. 동료가 밤새 21구에서 크랲게 등짐을 벗기고 온 손이었다.",
    opening: "누나 배가 기울었어요. 바닥에 땜질한 고철이 죄다 같은 날 삭았대요. 그날 고철 골라 준 사람이 저예요. 딴 배들도 아직 떠 있고요.",
    pressure: "누나는 부두 공방에서 U사 공명 굽쇠 값을 듣고 그냥 돌아왔다. 서로 딴 배에서 뜯은 자재를 한 몸처럼 붙여 주는 데 드는 돈이 자기 배 한 척 값이란다. 배를 뭍에 올리면 오늘 품삯은 또 누가 대느냐고 했다. 그러면서 제일 어린 잠수부부터 집에 보냈다.",
    witness: ["누나", "고철 잘못 샀다고 밥까지 거르면 배가 저절로 고쳐지니? 주먹밥 저기 있다."],
    help: "선저부터 훑자. 같은 고철을 쓴 데는 전부 표시해.",
    decline: "선주한테 먼저 말해. 우리가 수리비까지 떠안을 순 없어.",
    other: "뱃일 쉬게 할 돈은 없어. 물에 들어갈 사람 발밑부터 갈자.",
    cue: "물이 빠졌다. 누운 배 밑바닥이 마른 데부터 벌겋게 일어났다.",
    request: "21구 선착장에서 크랲게 등짐을 재활용한 선저판의 부식 범위를 조사한다.",
    question: "긁어 보니 소금 밑에서 얇은 쇳조각이 들뜬다. 무엇을 먼저 걷을까?",
    answers: ["겹겹이 부푸는 선저판", "매끈한 새 용접 자국", "선실 안 마른 받침대"],
    win: "누나는 배를 눕혀 두고 그 옆에서 생선을 튀겼다. “그렇게 서 있을 거면 기름이나 빼.” 동료 손에 다시 국자가 쥐어졌다.",
    loss: "누나는 남은 배에 짐을 두 번 나눠 실었다. 저녁 물때는 놓쳤다.",
    alternate: "잠수부가 맨발로 새 판을 한 번 밟아 봤다. 안 꺼진다며 그제야 짐을 풀었다.",
    refused: "배는 묶어 뒀다. 선주는 사람을 하나 줄였고 누나는 그 애 몫까지 그물을 빨았다.",
    echo: "고철 한 장이 소포로 왔다. 모서리를 둥글게 갈아 만든 생선 뒤집개였다.",
    unfinished: "부두 식당 외상값에 우리 사무소 이름이 하나 더 붙었다.",
    voice: "배가 가라앉으면 잘못 고른 판도 바닥에 묻힌대요. 어쩜 그렇게 제 속을 잘 알죠?"
  },
  wage: {
    title: "아우 몫까지",
    lead: "이발소에서 웬 손님이 남의 의자에 흰 수건을 펴고 있었다. 오늘 다친 식구가 여기서 머리를 마저 깎을 거라고 했다. 아우 자리는 그렇게 챙기면서 주인도 없는 가게에서 요금 낼 생각은 없어 보였다.",
    opening: "우리 삼촌 가게에서 중지 애가 다쳤어요. 삼촌은 팔을 꿰매 주고 무슨 일인지 보려고 나갔다가 아직 안 돌아왔어요. 다친 애가 제 식구한테 한 첫마디가 우리 가게 이름이었대요.",
    pressure: "다친 아우가 가게를 알려 준 건 고맙다는 뜻이었다. 장부를 든 식구가 삼촌한테 치료비를 갚으러 왔다. 반대쪽 손엔 장부를 들었다. 때린 놈한테도 갚아 줄 게 있어서다. 칼을 쥐었던 애는 삼촌이 데리고 먹이던 견습이었다.",
    witness: ["상대", "저 수건 치우지 마세요. 애가 머리를 반쪽만 깎았잖아요. 오늘은 마저 깎고 가야지."],
    help: "삼촌이 돌아오기 전에 피신시킬 사람부터 찾자.",
    decline: "이름은 안 팔아요. 약값은 여기 놓고 가세요.",
    other: "아우한테 직접 물어봐요. 시다가 왜 그 칼을 잡았는지.",
    cue: "장부 주인은 시다의 빈 의자까지 자기 쪽으로 돌려놓았다. 맞은 아우는 그 사람이 베어 준 사과를 한 손으로 먹었다. 우리한테도 한 조각 내밀었다.",
    request: "앙갚음하러 온 이들보다 먼저 이발소 시다가 몸을 숨긴 곳을 찾는다.",
    question: "아우는 견습이 면도칼을 놓치고 자기를 붙잡았다고 한다. 그때 팔이 베였다. 누구 이야기를 들으면 두 사람의 손을 모두 봤을까?",
    answers: ["그때 정면 거울을 보고 이발하던 손님", "가게 바깥의 과일 장수", "사건 뒤 도착한 식구"],
    win: "시다가 떠난 뒤 빈 의자에 새 수건을 걸었다. 중지 사람은 삼촌 돈을 한 푼도 깎지 않았다. 나갈 때 장부도 덮지 않았다. 다음번에 찾을 때는 어디로 편지를 써야 할지 우리끼리만 정했다.",
    loss: "그 사람이 먼저 시다를 찾았다. 아우는 병원으로 보냈다. 제 식구한테 보여 줄 꼴은 아니라면서. 그날 밤 삼촌은 의자를 하나 내다 버렸다.",
    alternate: "손님 말까지 들은 그 사람이 장부를 다시 폈다. 작정하고 덤빈 놈한테 쓰는 대목은 지나갔다. 아우가 대신 용서해 달랬지만 중지 사람은 다음 대목을 찾을 때까지 책장을 넘겼다. 삼촌은 그 옆에 끝까지 남았다.",
    refused: "약값은 수건 밑에 있었다. 동료는 그 돈을 병원에 보냈다. 돌아온 삼촌은 사람부터 챙기지 왜 돈을 챙겼느냐고 했다.",
    echo: "삼촌이 먼 데로 보낼 이발 가위를 싸 왔다. 받을 사람 이름을 묻지 않고 우편료만 받았다. 동료가 기름종이를 한 겹 더 둘렀다.",
    unfinished: "가게에선 여전히 머리를 깎는다. 다만 견습을 구한다는 글은 삼촌이 제 손으로 떼었다.",
    voice: "고맙다면서 준 그 약값으로 시다까지 고쳐 놓으면 다 끝나는 거래요. 대체 누가 끝났다는 건데."
  },
  bridge: {
    title: "소매 한 치",
    lead: "흑운회가 걷어 간 건 비단 한 필까지 적혀 있었다. 바느질한 품만 빠졌다. 동료가 아버지 손등에 남은 바늘구멍을 짚었다. 이건 몇 땀으로 쳐 주느냐고 했다.",
    opening: "아버지가 흑운회 옷을 줄여 주면 그 품으로 우리 골목 보호비를 메웠어요. 이번엔 엄지에 올릴 옷을 맡았는데, 아버지 앓아누운 새 제가 오른쪽을 한 치 더 잘랐어요.",
    pressure: "흑운회 심부름꾼이 옷을 펼쳤다. 엄지에서 온 사람은 그 애에게 어디가 잘못됐느냐고 물었다. 아버지는 풀어 낼 솔기를 벌써 찾아 놓고도 입을 다물었다. 대답을 허락받은 건 옷을 들고 선 애였다.",
    witness: ["재단사", "다시 댈 천이 저 안에 있어요. 나한테 물어보기만 하면 어디 있는지 말할 수 있는데."],
    help: "천부터 찾자. 납품한 쪽에서 올리게.",
    decline: "내가 아버지 모시고 나갈게. 오늘 공임은 받지 말자.",
    other: "저 아이가 먼저 여쭤보게 하죠. 재단사가 직접 보여 드려도 되겠느냐고.",
    cue: "수금하러 올 때는 우리 애만 하던 심부름꾼이 덩치가 산만 해 보였다. 지금은 옷 한 벌 뒤에 쏙 가려졌다. 바늘땀이 터진 데로 손가락 두 마디가 비쳤다.",
    request: "엄지로 납품할 옷과 같은 필에서 잘라 둔 천을 찾아 흑운회 심부름꾼에게 돌려준다.",
    question: "엄지에서 흑운회 심부름꾼에게 경위를 물었다. 원단 위치를 아는 재단사는 아직 호명을 받지 못했다. 누가 먼저 답할까?",
    answers: ["질문을 받은 심부름꾼", "재단사", "견습"],
    win: "새 천은 안쪽을 향했다. 옷이 엄지에 넘어가고 나서야 동료가 아버지에게 소매를 잘못 잘랐다고 털어놨다. “그러니까 내가 가봉하고 자르랬지.” 야단은 그 한마디로 끝났다.",
    loss: "천을 찾는 동안 옷이 반송됐다. 흑운회는 그달 보호비를 다 받아 갔다. 아버지는 미싱을 내다 팔았다.",
    alternate: "심부름꾼이 허락을 청했다. 늙은 재단사가 직접 말해도 좋다는 답이 떨어졌다. 아버지는 두 마디로 끝냈다. 그 말을 하자고 방 안에 있던 사람들이 꼼짝 않고 기다렸다.",
    refused: "재단대를 비웠다. 돌아가는 길에 아버지가 동료 소매를 붙들고 재 보더니, 너도 양팔 길이가 다르다고 했다.",
    echo: "미싱 밟는 소리가 다시 났다. 이번에 맡긴 건 동네 사람의 평상복이었다. 아버지는 소매부터 접어 올려 양쪽 팔을 따로 쟀다.",
    unfinished: "빈 실패가 발에 밟혔다. 재단대가 있던 자리에는 보호비 받으러 오는 날만 의자를 내놨다.",
    voice: "제가 아버지보다 높은 자리에 앉으면 아무 말이나 하게 해 드릴 수 있대요. 우리 아버지가 입 열 때마다 나부터 봐야 하는 거잖아요."
  },
  clock: {
    title: "한 숟갈 모자라서",
    lead: "은퇴한 해결사가 우리 식탁에서 수프를 세 번 엎었다. 동료는 말없이 식탁보를 갈았다. 네 번째에 노인이 제 의수를 잡아 빼고 울었다.",
    opening: "저분 의수엔 전투할 때 쓰던 힘만 남았어요. 그걸 제가 샀거든요. 고철값으로 넘겼다는 걸 아들한텐 말 못 했대요.",
    pressure: "공방 선반에 노인의 옛 손이 걸려 있었다. 손등엔 화상 자국이 세 줄 났다. 국자로 남의 손등을 때리던 양반이냐니까 뜨거운 솥뚜껑을 늘 먼저 들어 주던 양반이란다.",
    witness: ["노인", "이 양반들아. 내 손값 물어내기 전에 저 냄비 불이나 줄여. 다 눌어붙네."],
    help: "원래 손을 찾자. 수리한 자국이 남았을 거야.",
    decline: "결정은 어르신이 해요. 아들한테 말하라고 재촉하진 않을게요.",
    other: "새 손을 밥 먹는 힘에 맞춰 보죠. 수프 한 그릇이면 되겠어요?",
    cue: "노인은 식탁보 대신 신문지를 깔았다. 오늘은 몇 번 엎어도 좋단 소리였다.",
    request: "폐부품 공방에서 노인이 쓰던 식사용 의수를 찾아 작동 상태를 확인한다.",
    question: "숟갈이 휘면 너무 세고, 미끄러지면 너무 약하다. 어느 손으로 식사할까?",
    answers: ["국물 한 술을 그대로 들어 올린 손", "숟갈 자루를 납작하게 만든 손", "국물이 닿기 전에 풀리는 손"],
    win: "노인이 수프를 내 입에 먼저 밀어 넣었다. 짜다고 했더니 “내가 간 본 지 몇 년인데” 하며 소금을 치웠다.",
    loss: "옛 손은 관절까지 나눠 팔렸다. 노인은 오늘만 국 대신 주먹밥을 달라 했다.",
    alternate: "해 지기 전에 그릇 하나를 다 비웠다. 저녁은 아들과 먹겠다며 숟갈만 빌려 갔다.",
    refused: "노인은 식탁보를 빨아 돌려줬다. 다음번엔 배불러서 못 온다고 했다.",
    echo: "아들이 수프 끓이는 법을 물으러 왔다. 노인이 직접 가르치다가 결국 소금통을 또 숨겼다.",
    unfinished: "국자 옆에 새 숟갈이 말라 갔다. 처음 산 날 그대로였다.",
    voice: "다시 싸울 힘만 세면 밥은 누가 떠 줄 거래요. 누가요?",
    onSite: true
  },
  locker: {
    title: "없던 아이의 독후감",
    lead: "양파 껍질에 동시가 적혀 있었다. 덕분에 찌개를 끓이다 말고 마지막 행을 찾아 음식물 통을 뒤졌다.",
    opening: "디에치에서 책을 빌려 읽던 동생이 시장 애들한테 글을 가르쳐요. 종이가 비싸서 장 보고 남은 데다 쓰고요. 누가 그걸 주워서 자기 시집에 실었어요.",
    pressure: "시 낭독회 날, 아이는 맨 앞줄에 앉았다. 작가라는 사람이 마지막 행을 틀리게 읽었다. 아이 손이 번쩍 올라갔다가 어른들 눈에 눌려 내려왔다.",
    witness: ["아이", "끝에 한 글자 바꿨거든요. 우리 엄마가 들으면 왜 바꿨는지 아는데."],
    help: "아이 글을 먼저 읽은 좌판들을 찾아가자.",
    decline: "아이 이름을 멋대로 내면 우리도 똑같아. 오늘은 듣기만 하자.",
    other: "마지막 행은 비워 두라고 해. 마저 읽을 사람은 여기 있어.",
    cue: "사회자가 다음 순서를 부르기 전에 양파 장수가 앞치마로 빈 의자를 털었다. 아이가 올라서면 뒤에서도 보일 높이였다.",
    request: "시장이 파하기 전에 초고를 나눠 읽은 좌판 주인들을 찾아 증언을 모은다.",
    question: "‘껍질을 벗겨도’ 다음에 아이는 뭘 썼을까? 첫 장엔 자기 엄마가 양파 장수라고 적혀 있다. 아이가 가리킨 손끝은 엄마 앞치마에 닿았다.",
    answers: ["아이에게 뒷행을 직접 읽게 한다", "시집에 실린 대로 읽는다", "사회자에게 운을 맞춰 달란다"],
    win: "좌판마다 서로 다른 행을 외우고 있었다. 아이는 제 시를 끝까지 듣느라 자기 차례에야 울었다.",
    loss: "남은 껍질은 이미 퇴비로 팔렸다. 시집엔 작가 이름이 하나만 남았다.",
    alternate: "“우리 엄마 손은 계속 맵다.” 아이가 읽었다. 앞줄에서 양파 장수가 코를 팽 풀었다.",
    refused: "아이는 작가 사인을 받았다. 그 밑에 빨간 연필로 틀린 곳을 고쳐 돌려줬다.",
    echo: "새 시에는 우리 집 찌개 얘기도 있었다. 싱겁단다.",
    unfinished: "동료가 종이 한 묶음을 샀다. 애가 뭐라도 쓰면 이번에는 제일 먼저 읽겠다고 했다.",
    voice: "남의 애가 쓴 글에 제 이름 하나 올리는 게 뭐 어렵냐고 그래요. 읽어 준 사람도 저자라면서.",
    onSite: true
  },
  booth: {
    title: "배달은 혀끝까지",
    lead: "소포가 배고프다고 했다. 내 배에서 난 소린 줄 알고 허리띠를 풀었는데, 옆에서 누가 “많이 늦었죠, 어르신” 했다.",
    opening: "아버지가 S사 떠나면서 끝까지 가져온 게 고향 말씨였어요. 19구에서 그물 당길 땐 끝소리를 올려야 아랫배까지 들린대요. 전신의체로 바꾼 뒤엔 그 소리가 안 올라가요. 제뱌찌에 맡길 돈이 모자라 제가 반쯤 업고 왔죠. 샘플 음성은 제가 어릴 때 아버지가 한 말이에요.",
    pressure: "같은 규격 상자 셋이 섞였다. 받는 이는 자기 목소리를 잊은 지 오래란다. 그런데 시장기가 도느냐는 말엔 단박에 우리 집 강아지 이름이라고 답했다.",
    witness: ["아버지", "아유, 그건 개 이름이야. 내가 설마 자식한테 밥그릇 물고 오랬겠어?"],
    help: "중간 집하장에 가자. 소리 나는 짐부터 찾아.",
    decline: "부품 없이도 들으실 수 있잖아. 오늘은 네 목소리로 해 드려.",
    other: "아버지가 고르게 하자. 우리보다 귀가 좋으시네.",
    cue: "포장마다 손가락 한 마디만 한 스피커가 달렸다. 셋 중 하나에선 벌써부터 개 부르는 소리가 샜다.",
    request: "집하장에서 시험 음성을 대조해 가족이 주문한 발성 부품을 찾아낸다.",
    question: "호출어 ‘시장기’에 대답하는 샘플은?",
    answers: ["“이놈아, 밥그릇 물어 와!”", "“오늘 시세 알려 드립니다.”", "“식사는 두 분이십니까?”"],
    win: "아버지가 새 목으로 욕을 했다. 자꾸만 점잖게 나와서 세 번쯤 더 했다. 동료가 바닥에 주저앉아 웃었다.",
    loss: "마감 뒤 남은 건 표준 발음 하나였다. 아버지는 그 목소리로 자식 이름을 조심조심 불렀다.",
    alternate: "부품을 고른 아버지가 옛날 개 부르듯 휘파람을 불었다. 동료 입에서 먼저 ‘멍’ 소리가 났다.",
    refused: "동료는 저녁 내내 아버지 몫까지 떠들었다. 쉰 목으로 돌아와 물을 두 사발 마셨다.",
    echo: "훈련용 음성에 새 말이 하나 붙었다. 우리 대표도 밥 먹고 가란다.",
    unfinished: "빈 포장 상자만큼은 개 밥그릇 크기라며 들고 갔다.",
    voice: "아버지 목소리로 시키면 다들 제 말을 들을 거래요.",
    onSite: true
  },
  room: {
    title: "내 이빨로 웃는 놈",
    lead: "동료가 웃다 말고 맞은편 광고판에 돌을 던졌다. “저거 내 앞니예요.” 돌은 한참 못 미쳤다. 광고 속 남자는 계속 웃었다.",
    opening: "23구 뜨기 전에 치아 본을 팔았어요. 식당 광고에 쓴댔는데 씹는 감촉 좋다며 손님한테 같은 이빨을 달아 주더라고요. 어제 동생이 그 집 면접을 봤대요. 제 얼굴인 줄 알고.",
    pressure: "주방 저울에 꿀꿀이네 물건이 올라왔다. 23구에서 사람 고기를 부위별로 쳐 주는 납품처였다. 주방에선 일할 사람한테 첫 끼를 공짜로 줬다. 동생은 재료 이름을 물었다가 다들 젓가락을 놓는 바람에 덩달아 굶었다고 했다.",
    witness: ["동생", "굶어 봐서 아는데요. 배고플 때 물으면 먹겠다고 하죠. 그래서 지금 물어보는 거예요."],
    help: "재료 들어오는 데부터 알아보자. 동생이 알고 먹을 수 있게.",
    decline: "동생더러 나오라고만 하자. 저 집 단골까지 우리가 설득할 수는 없어.",
    other: "우리끼리 밥부터 먹자. 동생한테 저 집에서 뭐가 제일 싫었는지 물어봐.",
    cue: "점심 손님이 오기 전, 동생이 그릇을 하나 챙겨 들었다. 오늘은 자기가 먹을 걸 자기가 고를 참이었다.",
    request: "23구 식당의 납품처에서 첫 끼에 쓰인 재료의 출처를 확인한다.",
    question: "동생은 재료를 모르고 먹는 게 싫었다. 어떤 말을 먼저 전할까?",
    answers: ["납품처에서 직접 확인한 재료 이름", "손님들이 접시를 비웠다는 말", "주방장이 자기도 먹는다는 말"],
    win: "동생은 재료를 듣고 젓가락을 놨다. 옆 사람이 그 접시를 가져갔다. 누가 더 달라고 할까 봐 겁났는데 자기는 그저 안 먹어도 됐다며 울었다.",
    loss: "재료상이 대답 대신 시식 접시를 내왔다. 우린 굶은 채 돌아갔다.",
    alternate: "“저 사진, 웃을 때 꼭 우리 집 사람 같아서 싫어.” 그제야 동료가 입을 꾹 다물었다. 동생이 먼저 웃었다.",
    refused: "동생은 일을 그만뒀다. 막차 삯이 없어 주방 앞에 앉아 날 밝기를 기다렸다.",
    echo: "사무소에 무 한 단이 왔다. 광고 찍을 돈 없어도 잘 팔린다는 동생네 첫 수확이었다.",
    unfinished: "동료는 여전히 광고판 있는 길을 돌아간다. 동생한테는 운동 삼아서라고 했다.",
    voice: "남이 씹어 주면 나는 삼키기만 하면 된대요. 그 입이 제 입인데."
  },
  credit: {
    title: "그늘에선 누가 보나",
    lead: "둥지 밖에서 빨랫줄을 걸다가 양말 한 짝만 새빨간 걸 봤다. 동료가 허겁지겁 걷어 들였다. T사 둥지에서 일하는 언니가 부친 빨래였다.",
    opening: "언니가 딸 생일에 둥지 밖까지 데려갔어요. T사에 색값을 낼 돈은 없어도 밖에선 제 양말이 빨갛다는 걸 볼 수 있잖아요. 근데 거기서 보니 한 짝만 빨갛대요. 애한테 세탁집을 골라 준 게 저예요.",
    pressure: "조카가 양말을 짝짝이로 신고 골목을 뛰었다. 어느 쪽이 빨간지는 몰라도 어느 쪽을 더 좋아하는지는 알겠단다. 발뒤꿈치가 한쪽만 까끌거렸다.",
    witness: ["조카", "내가 두 발로 서면 안 보이는데, 한 발로 이러고 서면 여기선 엄마한테도 보이잖아."],
    help: "세탁집에 가서 아이 짝을 찾아오자.",
    decline: "오늘은 아이하고 놀아 주자. 빨래는 생일 지나고 해.",
    other: "색을 못 봐도 알아볼 수 있게 발목에 수를 놓아 주자.",
    cue: "조카가 두 짝을 벗어 나란히 놓았다. 발바닥에 똑같이 묻은 흙은 제 손으로 털었다.",
    request: "둥지 밖 세탁집에서 아이 치수에 맞는 원래 짝을 찾아낸다.",
    question: "아이가 마음에 든 짝을 만져 보랬다. 어떻게 맞춰 줄까?",
    answers: ["발뒤꿈치가 부드러운 짝을 고른다", "선명한 색만 보고 고른다", "새 상표가 붙은 짝을 고른다"],
    win: "새 양말로 골목을 세 바퀴 돈 아이가 엄마한테 와서 발을 내밀었다. “이게 빨강이야. 만져 봐.”",
    loss: "빨래는 이미 다른 구로 나갔다. 한 짝은 아기 때 옷이랑 같이 넣어 두기로 했다.",
    alternate: "수놓은 딸기를 아이가 엄지로 문질렀다. 잎사귀까지 세어 보고 이번엔 자기가 엄마 것에 놓겠다고 했다.",
    refused: "공기놀이를 하다 짝짝이 양말이 둘 다 새까매졌다. 그게 그렇게 신나는 일인 줄 처음 알았다.",
    echo: "언니가 실을 한 타래 사 달라고 했다. 무슨 색이냐고 물었더니 부드러운 걸로, 했다.",
    unfinished: "아이 신발이 작아졌다. 엄마는 아직 색이 보이는 데서 신겨 본 적이 없단다.",
    voice: "저 애한테 색을 보여 주려면 다른 애 생일을 팔면 된대요. 애들은 매년 생일이 온다고."
  },
  ticket: {
    title: "귀는 두 짝",
    lead: "가게 주인이 동료한테 귓속말을 했다. 왼쪽으로 듣고 오른쪽으로 돌아보는 걸 보더니 값을 절반으로 깎았다. 남의 몸에 붙은 귀를 흥정하는 데 십 초도 안 걸렸다.",
    opening: "전쟁 끝나면 둥지에서 살 줄 알았대요. I사도 K사도 참전자는 못 받는다는데, 삼촌은 종전 뒤에야 알았고요. 4구 철거반은 받아 줬죠. 더듬이로 사람 찾으라고. 오늘 무너진 데 남은 사람이 그 삼촌이에요.",
    pressure: "작업반장은 대피가 끝났다고 했다. 바닥에 귀를 대자 탁, 탁탁. 어릴 때 삼촌이 귀 밝은 조카랑 둘만 있을 때 하던 끝말잇기였다.",
    witness: ["동료", "들어 봐요. 두 번. 아직 성질 안 죽었네. 제가 늦으면 늘 두 번 두드렸거든요."],
    help: "잔해 밑 소리를 좇아가자. 조카가 앞장서.",
    decline: "지지대 없는 데는 들어가지 마. 구조반 도착할 때까지 대답만 해 줘.",
    other: "삼촌한테 위치를 물어보자. 어릴 때 하던 방식으로.",
    cue: "철거반이 기계를 껐다. 그 큰 게 멎고 나니 손톱 마주치는 소리까지 들렸다.",
    request: "철거 현장에 남은 노동자의 두드림을 따라 안전한 구조 지점을 찾는다.",
    question: "한 번 치면 아니오, 두 번이면 예. 동쪽 기둥을 짚자 두 번, 서쪽은 한 번 울렸다.",
    answers: ["동쪽 기둥 옆을 보강한다", "서쪽 바닥을 먼저 뜯는다", "두 기둥을 함께 뽑는다"],
    win: "삼촌은 자길 꺼내자마자 땅에 귀를 댔다. 끝말잇기 상대가 하나 더 있었다. 아무도 듣지 못한 개 끙끙대는 소리였다.",
    loss: "두드림이 끊겼다. 구조반이 들것을 갖고 오는 동안 조카는 바닥에서 귀를 떼지 않았다.",
    alternate: "구조반이 두 번째 대답을 받아 적었다. 반장이 개 짖는 소릴 들은 건 삼촌 손이 나온 뒤였다.",
    refused: "잔해가 식을 때까지 조카가 두드렸다. 돌아오는 소리 없이 손가락 마디만 부었다.",
    echo: "삼촌이 개한테 ‘기둥’이란 이름을 붙였다. 부르면 사람보다 반 박자 먼저 달려왔다.",
    unfinished: "반장이 철거 일을 또 주겠다고 했다. 조카는 어느 집인지 듣기도 전에 전화를 끊었다.",
    voice: "안 들었다고 하면 먼저 집에 가도 된대요. 삼촌도 그랬을까요?",
    onSite: true
  },
  ledger: {
    title: "누가 네 항복을 받니",
    lead: "남부 리우 쪽에서 돌아온 친구가 불 꺼진 화로에 고기를 얹었다. 익을 때까지 기다리겠다는 얼굴이라 내가 숯을 사 왔다.",
    opening: "같이 일하던 애가 단체전에선 항복을 누구한테 해야 하냐고 물었거든요. 알아서 엎드리라고 했죠. 진짜로 엎드렸다가 뒤에서 오는 우리 편한테 밟혔어요.",
    pressure: "퇴역한 선배가 리우 제복 소매를 걷었다. 월광석을 박은 자수가 희미하게 탁했다. 두려워도 대열을 지키게 해 준 옷이었는데, 옆에서 넘어진 애 소매를 잡아 주진 못했다. 목발 짚은 애가 그 자리를 손끝으로 눌러 봤다. 한번 누우면 뒤에서 오는 열 명 얼굴은 못 본다며 오늘은 자기가 뒤에서 걸어 보겠단다.",
    witness: ["훈련생", "눕는 건 혼자 해요. 일어날 자리는 뒤에 오던 사람이 비워 줘야 생겨요. 그걸 한 번 보여 주고 싶어서요."],
    help: "대열 끝에 서자. 쓰러진 사람이 어디서 보이는지 찾게.",
    decline: "그 다리로 대열에 들어가게는 못 해. 여기서 우리가 걸어 보자.",
    other: "목소리 대신 팔로 전해 보자. 맨 뒤에선 무슨 소릴 해도 안 들려.",
    cue: "열 명이 어깨를 맞대자 목발 끝이 가려졌다. 바로 옆에서 보던 나도 어느 줄인지 놓쳤다.",
    request: "훈련장 대열을 따라 부상자가 보이지 않는 구간을 찾고 정지 신호를 시험한다.",
    question: "앞사람은 못 듣고 옆사람의 팔은 보인다. 정지 신호를 어떻게 전할까?",
    answers: ["한 줄씩 팔을 펴서 뒤로 보낸다", "맨 앞에서만 외친다", "마지막 사람이 혼자 앉는다"],
    win: "대열이 섰다. 애가 바닥에 누워 천장을 한참 보더니 말했다. “이제 발바닥 말고 다른 것도 보이네.”",
    loss: "마지막 줄은 신호를 못 봤다. 목발에 묻은 운동장 흙을 저녁 내내 털었다.",
    alternate: "팔이 열 번 펴졌다. 대열 끝에서 목발 하나가 번쩍 올라갔다. 그게 제일 잘 보였다.",
    refused: "둘이서만 걸으니 서로 놓칠 일은 없었다. 셋째부터 어쩌느냐는 물음에는 아무도 답을 못 했다.",
    echo: "고기 먹는 날 목발 주인이 불판을 맡았다. 열 명이 고기를 집으려다 그 애 팔 하나에 멈췄다.",
    unfinished: "훈련장이 바뀌어도 맨 뒤 사람 얼굴은 끝내 외우지 못했다.",
    voice: "쓰러진 놈 하나만 밟고 가면 대열은 안 끊긴대요. 앞에서는 참 그럴듯하게 들렸어요.",
    onSite: true
  },
  coin: {
    title: "미끼가 먼저 먹는다",
    lead: "낚시꾼이 미끼한테 도시락을 줬다. 미끼는 열여섯 살이고 동료를 어릴 적 별명으로 불렀다. 달걀 노른자는 잘도 골라냈다.",
    opening: "우린 대호수에서 고래가 덤빌 만한 소릴 대신 냈어요. 작살 쏘는 쪽은 삯이 셌고, 소리 지르는 쪽은 하루치 밥을 줬죠. 저 애 엄마랑 저도 저렇게 먹었고요.",
    pressure: "작살잡이가 아이 허리에 줄을 걸었다. 애는 달걀 반쪽을 동료 주머니에 넣었다. 멀미하면 돌아와서 못 먹는다고 했다.",
    witness: ["아이", "배에 안 타도 달걀값은 안 물죠? 벌써 반 먹었는데."],
    help: "줄 풀어. 오늘 우리 의뢰인은 그 애야.",
    decline: "배를 못 막아도 육지에 남을지는 물어볼 수 있지. 네가 물어봐.",
    other: "빈 통을 띄워 소리를 내자. 밥값은 내가 낼게.",
    cue: "젖은 줄이 쓸릴 때마다 아이 발목에 하얀 소금기가 떨어졌다. 배가 나갈 물이 차올랐다.",
    request: "미끼 품삯을 빌미로 아이를 배에 태우려는 작살잡이를 저지한다.",
    question: "빈 통 한쪽에서만 배 밖으로 소리가 울린다. 어느 쪽을 쓸까?",
    answers: ["물이 새지 않고 속이 빈 통", "젖은 밧줄로 가득한 통", "바닥이 떨어진 통"],
    win: "아이가 줄을 제 손으로 감았다. 배에 오를 딴 애 발에도 걸리지 않게 끝에 매듭까지 지었다.",
    loss: "배가 나갔다. 동료는 노른자를 먹지 않고 부두에 앉아 있었다.",
    alternate: "통을 띄우자 아이가 입으로 기막힌 고래 소리를 냈다. 배가 멀어지자 이번엔 선장 흉내를 냈다.",
    refused: "아이는 안 타면 내일도 굶느냐고 물었다. 동료가 남은 밥을 열어 반씩 덜었다.",
    echo: "노른자 두 개 든 도시락이 배달됐다. 이번엔 흰자가 싹 비었다.",
    unfinished: "바다 쪽에서 소리가 날 때마다 동료가 점심을 싸다 말고 고개를 들었다.",
    voice: "내가 잘 먹어야 애를 살린다고, 노른자까지 먹으래요. 애는 아직 부두에 있는데.",
    foe: "미끼를 회수하러 온 작살잡이",
    fatal: true
  },
  coat: {
    title: "하루치 얼굴",
    lead: "의자에 앉은 여자가 눈을 감았다. 동료가 눈썹을 한 올 그릴 때마다 한 사람씩 이름을 댔다. 여섯 번째는 자기도 누군지 모르겠다고 했다.",
    opening: "V사 둥지에서 우는 아이 때문에 온 동네가 타던 날부터 어머니가 염을 맡았어요. 오늘 온 사람들은 장례를 이미 치렀대요. 그땐 얼굴 없이 치렀고, 이번에야 남겨 뒀던 얼굴을 가지고 왔어요.",
    pressure: "조문객 셋이 서로 다른 눈썹을 그려 왔다. 셋 다 한 집에서 살았다. 한 사람은 잠든 얼굴만, 하나는 출근할 때 찡그린 얼굴만, 막내는 올려다본 턱만 기억했다.",
    witness: ["막내", "엄마는 여기 앉으면 안 보여요. 내가 늘 여기쯤 있었거든요. 엄마가 서 있을 때."],
    help: "집에 가 보자. 셋이 본 얼굴을 한자리에서 맞춰 보게.",
    decline: "누구 기억이 맞는지는 안 정할게. 셋이 따로 인사하도록 해.",
    other: "막내 키에 맞춰 자리를 낮추죠. 그 애가 먼저 볼 수 있게.",
    cue: "조문객들이 신을 벗었다. 막내는 까치발로 서려다가 양말째 미끄러져 내 손을 잡았다.",
    request: "유족이 기억하는 각도에서 고인의 얼굴을 확인해 장례를 준비한다.",
    question: "막내가 엄마를 알아보던 자리는 어디였을까?",
    answers: ["턱 밑에서 올려다보는 자리", "정수리 위쪽", "벽에 비친 뒷모습"],
    win: "막내가 턱 아래 점을 짚었다. 어머니는 눈썹 한 올을 덜 그리고 붓을 씻었다. 더 그리면 남이 되겠다고.",
    loss: "조문객이 돌아간 뒤 얼굴에는 눈썹이 세 겹 남았다. 어머니 혼자 물수건을 빨았다.",
    alternate: "막내가 발돋움을 그만했다. 어른 둘도 쪼그려 앉았다. 누구도 눈썹 얘길 다시 안 했다.",
    refused: "세 차례 곡을 치렀다. 막내 차례가 제일 짧았다. 엄마한테 귓속말만 하고 나왔다.",
    echo: "어머니가 내 얼굴도 그려 봤다. 사무소 애들이 다 다른 데를 고쳐 달라고 해서 산 사람 값이 더 비싸단다.",
    unfinished: "붓통 맨 안쪽에 가는 솔 하나가 끝내 마르지 않았다.",
    voice: "다들 좋아하는 얼굴만 남기면 아무도 안 울 거라네요. 그게 누구 얼굴인데요.",
    onSite: true
  },
  keys: {
    title: "너는 어디까지 배달이니",
    lead: "아이가 소포 위에 앉아 배달원을 기다렸다. 엉덩이 밑에는 제 키만 한 돗자리 하나. 이사를 이렇게 가는 거라며 신발끈까지 두 번 묶었다.",
    opening: "16구 둥지에서 방을 얻은 누나가 동생 짐을 먼저 보내랬어요. 애는 제뱌찌가 자기까지 데려가는 줄 알아요. 방은 P사 기술 덕에 밖에서 보는 것보다 훨씬 넓대요. 그래도 동생한테 거주 허가가 나는 건 아니잖아요. 제가 그걸 알고도 끈을 묶어 줬어요.",
    pressure: "배달원은 물건 무게만 쟀다. 아이가 내려서자 돗자리가 가벼워졌다. “그럼 내가 들면 짐이 없는 거잖아요?” 배달원이 난처해서 나를 봤다.",
    witness: ["배달원", "얘야, 물건 보냈다가 돌려받으면 돈을 두 번 내. 너는 그러면 안 되잖아."],
    help: "누나 일터로 가 보자. 오늘 누가 어디서 잘지 정하고 오게.",
    decline: "애한테 사실대로 말해. 끈 풀 때까진 옆에 있을게.",
    other: "서로 한 가지씩만 보내자. 누나도 오늘 쓰던 걸 하나 보내 달라고 해.",
    cue: "돗자리 한쪽이 다 풀렸다. 아이는 떨어져 나온 잔풀을 입술에 붙여 콧수염을 만들고 누나 흉내를 냈다.",
    request: "둥지 하청 숙소에서 남매가 직접 만날 장소와 귀가할 사람을 확인한다.",
    question: "누나는 숙소에 외부인이 못 잔다고 했고, 오늘 퇴근 뒤엔 나올 수 있다. 어디서 둘을 만나게 할까?",
    answers: ["둘 다 갈 수 있는 뒷골목 식당", "누나만 들어가는 숙소", "운송짐을 쌓는 창고"],
    win: "퇴근한 누나가 돗자리를 깔았다. 둘이 발을 뻗자 비좁았다. “너 언제 이렇게 컸어?” 그 말에야 아이가 울었다.",
    loss: "누나는 야근을 받았다. 아이는 돗자리를 다시 펴서 처음 잤던 자리 길이로 접었다.",
    alternate: "누나는 베개를 보냈다. 애가 침 냄새 난다고 투덜거리면서도 베갯잇은 못 빨게 했다.",
    refused: "아이는 한쪽 신발끈만 풀었다. 누나가 왔을 때 오래 기다렸다는 걸 알게 하려고.",
    echo: "사무소 소풍에 남매가 돗자리를 가져왔다. 둘이 눕기엔 좁던 게 여럿이 앉기엔 넓었다.",
    unfinished: "돗자리 끈이 늘어졌다. 짐을 싼 횟수에 비해 간 곳은 별로 없었다.",
    voice: "짐이라고 부르면 애 하나쯤 실어 준대요. 받는 사람이 뜯을 때까지 조용히만 있으면."
  },
  bell: {
    title: "남은 한 술",
    lead: "집집마다 손님 밥을 한 술씩 덜어 놓은 동네였다. 우리는 그 밥을 제일 늦게 들어온 짐꾼 몫으로 알았다. 오늘은 아무도 수저를 안 들었다. 밥 한 그릇 가운데 검지의 인장이 박힌 쪽지가 서 있었다.",
    opening: "동네 밥 짓는 분이 제 유모였어요. 거긴 지령을 받아 살아서 다른 데처럼 보호비 낼 걱정은 안 했죠. 오늘 지령에는 자기 밥을 다 먹은 뒤에 첫 손님 밥그릇을 엎으래요. 마침 그 손님이 저고요.",
    pressure: "유모는 제 몫을 끝까지 먹었다. 어린애 키울 땐 한 번도 못 해 본 호강이라며. 쪽지를 전한 사람은 벌써 자리를 떴다. 점심을 얻으러 왔던 검지 사람에게 유모가 밥을 남겨도 되느냐고 묻자, 밥을 짓던 이웃들이 일제히 숟갈을 놓았다.",
    witness: ["유모", "여기 적힌 대로 살았더니 젖먹이 하나 해결사 될 때까지 키웠지. 이제 와서 네가 착한 일 가르치러 왔니? 국 식어. 먹어."],
    help: "내가 첫 손님 밥을 덜어 줄게. 유모 손은 비워 두자.",
    decline: "뭘 할지는 아주머니가 정하세요. 그동안 아이들은 제가 먹일게요.",
    other: "그릇 비워도 엎을 수 있지. 우리부터 밥 좀 먹자.",
    cue: "유모의 숟갈이 밥상 위에 놓였다. 마당에서 짐을 메고 온 아이들이 서서 기다렸다. 엎으면 누구 밥이 땅에 닿는지 모두 알았다.",
    request: "첫 손님의 밥을 나눈 뒤 유모가 지령을 직접 수행할 수 있도록 상을 차린다.",
    question: "‘네 밥을 다 먹고 첫 손님의 밥그릇을 엎어라.’ 아직 지시받은 사람이 해야 할 일은?",
    answers: ["유모가 첫 손님의 빈 그릇을 엎는다", "대표가 유모 대신 엎는다", "첫 손님이 제 그릇을 깨뜨린다"],
    win: "짐꾼들 손에 밥이 한 덩이씩 돌아갔다. 유모가 엎은 사기그릇에선 흰 김만 났다. 검지 사람은 어느새 자리를 떴다. 오늘 저녁도 여기서 먹어도 되겠느냐고 묻는 아이가 남았다.",
    loss: "밥상이 넘어갔다. 흙 묻은 쌀을 골라내던 동료가 멈췄다. 자기가 준 밥인데 자기가 버리면 어떡하느냐고 유모가 야단을 쳤다.",
    alternate: "동료가 밥풀 하나까지 핥았다. 유모는 그 빈 그릇을 뒤집어 놓더니 손바닥으로 등을 한 대 쳤다. “그러고도 내일 또 얻어먹으러 올 거지?”",
    refused: "유모는 밥째로 엎었다. 아이들을 먹이는 동안 동료는 쳐다보지 않았다. 밤에 둘이 마당에서 흙 묻은 쌀을 한 줌씩 씻었다.",
    echo: "다음번에는 짐꾼들이 쌀을 조금씩 싸 왔다. 유모는 밥 한 술 덜던 버릇대로 제일 늦게 온 아이에게 누룽지를 돌렸다.",
    unfinished: "상에 밥이 모자란 날이면 유모는 여전히 제 몫을 한 술 덜었다. 그날 일은 지령이 내려오지 않아도 몸이 먼저 기억했다.",
    voice: "또 종이 하나만 오면 잘못한 게 제 뜻은 아니었다고 해도 된대요. 그날 밥 먹던 애들 얼굴을 보고도요.",
    onSite: true
  }
};

const companionProfiles = {
  공격적:["gate","credit"], 신중함:["stamp","clock"], 헌신:["medicine","gate"], 냉소:["wage","room"],
  충동적:["bridge","bell"], 침착함:["clock","keys"], 집요함:["locker","stamp"], 낙천적:["booth","coin"],
  비관적:["room","wage"], 오만함:["credit","locker"], 소심함:["ticket","bridge"], 정의감:["ledger","ticket"],
  탐욕:["coin","ledger"], 다정함:["coat","medicine"], 무심함:["keys","coat"], 광기:["bell","booth"]
};

const deskTasks={
  gate: {question:"동생이 기권할 뜻을 전했다. 누구에게 먼저 연결할까?", answers:["경기를 멈출 주심", "배당을 올린 흥행꾼", "늦게 온 관객"]},
  stamp: {question:"심사 중 누구에게 작품을 어떻게 놓을지 물어야 할까?", answers:["작품을 들고 온 출품자", "먼저 겉을 고친 동료", "다음 구매자"]},
  medicine: {question:"배를 띄우지 않기로 했다. 헛걸음하기 전에 누구에게 알릴까?", answers:["다음 물때에 들어갈 잠수부", "지난해 은퇴한 선주", "뭍의 고철 수집상"]},
  wage: {question:"삼촌이 맡긴 약값은 누구 몫인가?", answers:["중지의 아우를 꿰맨 이발사", "범인을 본 손님", "장부를 들고 온 식구"]},
  bridge: {question:"수선을 물리고 나올 때 누가 아직 공임을 못 받았나?", answers:["보호비에 품을 보태던 재단사", "흑운회 심부름꾼", "엄지의 손님"]},
  clock: {question:"식사 때 어르신이 부탁한 한 가지. 아들한테 어디까지 전할까?", answers:["어르신이 말해도 좋다고 한 데까지", "손을 판 값까지", "모르는 사정도 짐작해서"]},
  locker: {question:"아이가 공개해 달라고 한 적 없는 것은?", answers:["아이의 이름", "이미 낭독한 시구", "시장 낭독회 시간"]},
  booth: {question:"새 목이 없어도 오늘 들려드릴 수 있는 건?", answers:["가족이 직접 부르는 별명", "아직 오지 않은 합성 음성", "분실한 부품의 진동"]},
  room: {question:"동생이 직접 그만두겠단 말을 하려 한다. 누구에게 연결할까?", answers:["일을 맡긴 주방장", "광고판 화가", "옆 가게 단골"]},
  credit: {question:"생일에 일 얘기를 접기로 했다. 아이가 원하는 놀이는?", answers:["짝짝이 양말로 뛰는 공기놀이", "빨래 분류", "세탁비 계산"]},
  ticket: {question:"구조반이 올 때까지 아래에서 보낸 두드림에 답하는 방법은?", answers:["들었음을 같은 박자로 돌려준다", "아무 대답도 하지 않는다", "기둥을 당겨 본다"]},
  ledger: {question:"훈련에 들어가지 않고 확인할 수 있는 건?", answers:["맨 뒤에서 앞사람 팔이 보이는지", "목발로 넘어졌을 때 얼마나 아픈지", "달려오는 열 명을 혼자 막는 힘"]},
  coin: {question:"어른들 대답은 들었다. 마지막으로 누구에게 승선 의사를 물을까?", answers:["줄을 맨 아이", "줄을 건 선장", "구경꾼"]},
  coat: {question:"각자 따로 작별하도록 해 달랬다. 조문 순서를 어떻게 잡을까?", answers:["한 사람씩 스스로 나올 때까지 기다린다", "세 사람을 나란히 세운다", "눈썹을 그린 순서로 재촉한다"]},
  keys: {question:"아이한테 솔직히 말해 달라는 부탁이다. 오늘 확실한 사실은?", answers:["동생에게 둥지 거주 허가가 없다", "짐에 올라타면 둥지에 간다", "내일이면 방이 반드시 난다"]},
  bell: {question:"유모가 자기 뜻으로 정할 수 있는 일은?", answers:["아이들에게 먼저 반찬을 나누는 일", "쪽지의 수신인을 바꾸는 일", "대표 이름으로 지령을 끝내는 일"]}
};

// Each setting is a dial on the prop in this scene. The player can test before committing.
const fieldDials = {
  clock:{label:"손가락 힘",values:["놓친다","들린다","찌그러진다"],goal:1,readings:["숟갈이 손가락 사이로 빠졌다.","국물이 한 방울도 쏟아지지 않았다.","손잡이가 안쪽으로 휘었다."],prompt:"숟갈이 구부러지지 않고 국물 한 술을 뜰 수 있게 힘을 맞춘다."},
  ticket:{label:"청음 위치",values:["서쪽","중앙","동쪽"],goal:2,readings:["한 번. 아니라는 대답이다.","긁히는 쇳소리에 대답이 묻힌다.","탁, 탁. 조카가 바닥에 귀를 댄다."],prompt:"두 번 두드리는 곳을 찾아 구조반에 알려 준다."},
  coat:{label:"받침 높이",values:["아이 눈높이","어른 눈높이","선반 높이"],goal:0,readings:["아이가 발을 땅에 붙인 채 턱 아래 점을 짚었다.","아이가 뒤꿈치를 들었다. 아직 턱이 안 보인다.","어른도 고개를 젖혀야 한다."],prompt:"아이가 발돋움하지 않고 기억 속 얼굴을 볼 수 있게 자리를 맞춘다."}
};
async function adjustFieldDial(title,dial){
  let index=(dial.goal+1)%dial.values.length;
  for(let attempt=0;attempt<2;attempt++){
    const result=await modal(esc(title),`<p>${esc(dial.prompt)}</p><label>${esc(dial.label)} <output></output><input style="width:100%" type="range" min="0" max="2" step="1" value="${index}"></label><p aria-live="polite" data-reading></p>`,[{t:"이대로 진행",v:true}],false,root=>{
      const slider=root.querySelector("input");
      const read=()=>{index=Number(slider.value);root.querySelector("output").textContent=dial.values[index];root.querySelector("[data-reading]").textContent=dial.readings[index];};
      slider.oninput=read;read();
    });
    if(result===null) return null;
    if(index===dial.goal) return true;
  }
  return false;
}
const companionRumorVoices = {
  공격적:"사람들 얘기 중에 칼이 몇 번 왔다 갔다 했는지는 일치해요. 움직이는 건 다들 봤나 보죠.",
  신중함:"그럼 계약서에 쓰인 이름부터 확인해 봐야죠. 얼굴은 그다음이고.",
  헌신:"그 사람, 다쳐서 맡겨지면 면허에 적힌 데로 연락할 수나 있을까요?",
  냉소:"우리라면 얼굴 한 번 잊어 달라고 해도 빚쟁이들이 거절할 텐데.",
  충동적:"뒤쫓아 봤다는 애가 세븐 쪽 일을 받았대요. 나중에 꼭 어떻게 됐는지 물어볼래요.",
  침착함:"두 건 다 해결한 사람은 있어요. 같은 사람이라는 증거는 아직 없고요.",
  집요함:"보수 받아 간 창구는 한 군데입니다. 누가 돈을 줬는지는 알아낼 수 있을 텐데.",
  낙천적:"우리한테 와서 딱 한 사람한테만 자기 이름 알려 주면 재밌겠네요.",
  비관적:"돈 받으러 안 돌아와도 그 사람이 죽었는지 모른다는 얘기잖아요.",
  오만함:"저라면 면허만 내놓고 다닐래요. 비싼 일은 이름부터 외워야 또 주니까요.",
  소심함:"그분이 우리한테 먼저 아는 척하시면요? 못 알아봤다고 하면 실례일까 봐.",
  정의감:"잘못 찾았다는 걸 알면서도 현상금이 걸려 있으면 머무는 사람부터 잡겠죠.",
  탐욕:"그 사람이 걸친 공방 물건을 누가 만들었는지 알면 그쪽에 물어보면 되겠네요. 대신 값이 좀 들겠죠.",
  다정함:"부릴 때만 이름 없이 불렀을 수도 있죠. 우리한테 오면 뭐라고 부를지는 물어봐요.",
  무심함:"이름 들었다는 사람도 발소리 하나는 기억하던데요. 저는 그 사람부터 믿겠어요.",
  광기:"한 명은 목소리가 가늘다 하고 하나는 아예 말 안 했다네요. 둘이 같은 일을 봤냐고는 아무도 안 물었고."
};

function createCompanionRoute({beginStory, addStoryLog}){
  const living = () => S.fixers.filter(f=>!f.isLeader && f.hp>0);
  function state(d){
    const story=d.companions ||= {arcs:{},nextCase:8,sequence:1};
    if(!story.sequence){
      story.sequence=1;
      const completed=Object.values(story.arcs).some(arc=>arc.echo);
      if(!completed) story.nextCase=8;
      for(const arc of Object.values(story.arcs)){
        if(arc.status==="closed" && !arc.echo) arc.due=Math.min(arc.due||S.day,S.day);
      }
    }
    if(!story.cityEdition3){
      story.cityEdition3=true;
      for(const q of S.requests){
        if(q.companionCase==null) continue;
        const arc=story.arcs[q.companionCase], c=companionCasebook[arc?.caseKey];
        if(!c) continue;
        Object.assign(q,{companionTitle:c.title,text:c.request,story:[c.request,`${jo(arc.name,"이")} 동행한다.`],storyAuth:true});
        Object.assign(q,c.foe?{kind:"일반",attrs:["str"],goal:"제압",foe:c.foe,companionDirect:true}:
          {kind:"수색",attrs:["tec","agi"],goal:null,foe:null,companionDirect:false});

      }
    }
    return story;
  }
  function historyOf(f){
    if(f.ego) return "already";
    if(f.hp<=f.hpMax*.55 || f.mp<=f.mpMax*.35 || f.life?.grief) return "hurt";
    if((f.done||0)>=8 || f.starDone || f.grade<=4) return "veteran";
    if(fixerTrust(f)<45) return "distant";
    return "ordinary";
  }
  function chooseCase(f, arcs){
    const profile=companionProfiles[f.personality] || companionProfiles.침착함;
    const history=historyOf(f);
    const preferred=["hurt","veteran","already"].includes(history) ? [...profile].reverse() : profile;
    const used=new Set(Object.values(arcs).map(a=>a.caseKey));
    const fresh=preferred.find(key=>!used.has(key));
    if(fresh) return fresh;
    const unused=Object.keys(companionCasebook).filter(key=>!used.has(key));
    return unused.length?pick(unused):preferred[0];
  }
  async function intro(d, founders){
    const first=founders[0], second=founders[1], game=S;
    const names=first && second;
    beginStory(d);
    const choice=await vnPlay("개업 신고서",[
      ["","도서관에서 두 번째로 빛이 솟고 난 뒤였다. 건너편 국밥집 딸은 진작 장례까지 치른 단골이 밥을 먹으러 왔다고 했다. 외상을 받을지 조의금을 돌려줄지 몰라 일단 한 그릇 말아 줬단다. 우리도 그날 간판을 찾으러 갔다. 페인트가 덜 말랐다. 셋이 하나씩 손자국을 냈다. 하나 협회에 등록한 이름 가운데 석 자가 졸지에 지문이 됐다."],
      ["대표","우리 셋이 처음 같이 먹은 날 기억해? 수저는 세 벌인데 밥값 낼 돈은 한 그릇 치밖에 없었잖아. 전 대표 그 인간이 들것 잡은 손은 일한 손으로 안 쳐 준다고 해서."],
      ...(names?[
        [first.name,"제가 실려 가는 사람인데도 받침대를 붙들고 있었죠. 한 손이라도 일한 걸로 쳐 주면 그날 밥은 먹겠다 싶어서요."],
        [second.name,"저한테는 저 둘 업고 갈 거면 너도 일당 놓고 가랬어요. 그래서 대표님한테 물었잖아요. 차라리 우리끼리 하면 셋이 한 그릇은 먹겠냐고."],
        ["대표","기억해. 밥집 아주머니가 달걀을 세 개 부쳐 주셨지. 오늘 보수 받으면 거기부터 가자."]
      ]:[]),
      ["","빌린 돈은 사무소 등록과 뒷골목 거주구역의 방값으로 먼저 나갔다. 첫 계약서에는 이제 우리 주소가 쓰여 있다."]
    ],"발주서에 빠지면 안 되는 줄 하나를 덧붙인다.",[
      {k:"return",t:"둥지 안팎 따지지 말고, 돌아오는 데 드는 돈부터 받아.",after:[["","보수에서 귀환 비용을 먼저 쓰자 담당자가 그게 선불이냐고 확인했다. 그렇다고 답했다."]]},
      {k:"wages",t:"나간 이름들 다 적어. 일당은 그 자리에서 갈라 주고.",after:[["","동료 둘이 서로의 이름을 확인했다. 보수란을 보기 전에 면허 번호부터 틀린 데가 없는지 짚었다."]]},
      {k:"veto",t:"조건이 달라지면 현장에서 물러나. 위약금은 내 명의로 받고.",after:[["","안 돌아오면 누가 위약금을 물어 주냐고 하나 쪽 담당자가 물었다. 그 질문은 계약서에 쓰지 않았다."]]}
    ]);
    if(S!==game || !choice) return;
    state(d).promise=choice.k;
    d.seen.intro=true;
    addStoryLog("개업 신고서",choice.t);
    save(); render();
  }
  async function rumor(d){
    const game=S, members=living(), speaker=pick(members), other=pick(members.filter(f=>f!==speaker));
    const name=speaker?.name || "대표", answer=other?.name || name;
    const action=speaker?pick([
      `${jo(name,"이")} 공방에 맡길 의체를 천에 싸다가, 소문 하나가 있다며 매듭을 멈춘다.`,
      `${jo(name,"이")} 옆 사무소가 받을 의뢰를 잘못 물어 왔다며 접수증을 돌려놓는다.`,
      `${jo(name,"이")} 제 밥에서 콩을 골라 내 접시에 옮기다 말고 묻는다.`,
      `${jo(name,"이")} 지령을 기다리는 이웃이 오늘 두고 간 찻잔을 도로 선반에 올려둔다.`
    ]):"하나 협회 공고 한 귀퉁이에 미확인 해결사라는 말이 덧붙어 있다.";
    const explanation=[
      [answer,"이번에 세븐 쪽에서 증인을 둘 불렀대요. 둘 다 출동한 해결사가 한 명 있었다는데 생김새도 이름도 말을 못 해요. 누가 시켜서 덮은 것처럼 진술이 서로 안 맞더라고요."],
      [answer,"인식 저해 장비 쓴 거 아니냐고요. 어디 공방 물건인지까지 맞힌 사람은 아직 없고요."],
      [name,companionRumorVoices[speaker?.personality] || "우리 구역에서도 그 이름을 묻고 다니더군요."],
      ["","저녁을 다 먹고 나서도 다들 그 사람 얘기를 했다."]
    ];
    beginStory(d);
    const choice=await vnPlay("얼굴을 봤다는 사람",[
      ["",action],
      [name,speaker?"대표님, 요 며칠 돌던 얘기 들었어요?":"공고 속 해결사를 봤다는 사람이 근처에도 있다."]
    ],"동료가 얘기를 꺼낸다.",[
      {k:"ask",t:"누가 그러던데? 직접 봤대?",after:explanation},
      {k:"color",t:"설마 또 특색이 하나 죽었다는 얘긴 아니지?",after:[[answer,"죽었다는 얘기는 안 나왔어요. 살아 있는 동안 얼굴 하나 확인 못 한 게 문제죠."],...explanation]},
      {k:"work",t:"지금 당장 밀린 계약 하나도 못 읽었어. 우리 일과 상관 있어?",after:[[answer,"그 사람이 왔을 때 출동 명부에 뭐라고 적을지 정도는요."],...explanation]}
    ]);
    if(S!==game || !choice) return;
    state(d).rumor=choice.k;
    addStoryLog("얼굴을 봤다는 사람",choice.t);
    save(); render();
  }
  async function branch(d){
    const game=S, story=state(d);
    if(story.route) return;
    const f=pick(living());
    const choice=await vnPlay("소매를 잡은 손",[
      ["","낯선 이의 발자국은 기름 자국 위에서 끊겼다. 뒤따라가려고 몸을 일으키자 누가 내 소매 끝을 두 손가락으로 잡았다."],
      [f?.name||"대표",f?"대표님, 오늘 꼭 그 사람 찾아가야 해요? 나 개업할 때부터 할 말 있었는데.":"옛 동료가 다녀갔다는 전갈이었다. 오래 기다리지는 못한다고 했다."]
    ],"접수대를 닫기 전에 어느 쪽부터 확인할까?",[
      {k:"companions",t:"그럼 오늘은 너하고 있지. 우리 처음 만났을 때부터 있었던 일이야?",after:[[f?.name||"대표",f?"차는 안 주셔도 돼요. 중간에 물어보실 게 있으면 그냥 물어보시고요.":"날이 밝으면 여기부터 가 보자."],["","마주 앉자 소매를 잡았던 손이 그제야 풀렸다."]]},
      {k:"nameless",t:"이 얘기, 돌아와서 들어도 될까? 지금 저 사람을 놓치면 못 찾겠어.",after:[["","기름 자국 너머에서 칼집이 허벅지에 부딪치는 소리가 났다. 뛰기 시작하자 두 번째 소리가 조금 더 가까이서 났다."]]}
    ]);
    if(S!==game || !choice) return;
    story.route=choice.k;
    story.nextCase=Math.max(8,S.day+1);
    addStoryLog("소매를 잡은 손",choice.t);
    save(); render();
  }

  function next(d){
    const story=state(d);
    if(story.route!=="companions") return null;
    if(S.day>=100 && !story.ended) return {kind:"companionEnding"};
    const founderIds=d.founderIds||[];
    const order=id=>{ const i=founderIds.indexOf(id); return i<0?founderIds.length:i; };
    const arc=Object.values(story.arcs).filter(a=>!a.echo)
      .sort((a,b)=>order(a.actor)-order(b.actor) || a.started-b.started)[0];
    if(arc){
      const f=living().find(f=>f.id===arc.actor);
      if(arc.status==="field"){
        if(f && S.requests.some(q=>q.companionCase===arc.actor)) return null;
        S.requests=S.requests.filter(q=>q.companionCase!==arc.actor);
        closeField(arc,f?"expired":"decline");
      }else if(!f && ["development","climax"].includes(arc.status)){
        closeField(arc,"decline");
      }
      if(S.day<arc.due) return null;
      const kind={
        development:"companionDevelopment",climax:"companionClimax",outcome:"companionOutcome",closed:"companionEcho"
      }[arc.status];
      return kind ? {kind,arc,actor:f} : null;
    }
    if(!story.ended && S.day>=64 && !story.secondLease && Object.keys(story.arcs).length) return {kind:"companionLease"};
    if(S.day<story.nextCase) return null;
    const roster=living().sort((a,b)=>order(a.id)-order(b.id) || (a.hiredDay||1)-(b.hiredDay||1) || a.id-b.id);
    const actor=roster.find(f=>!story.arcs[f.id]);
    if(!actor || S.day<Math.max(8,(actor.hiredDay||1)+3)) return null;
    return {kind:"companionCase",actor};
  }
  function closeField(arc,result,f){
    arc.status="outcome";
    arc.result=result;
    arc.due=S.day+1;
    if(result==="failure" && f?.hp>0 && f.hp<=f.hpMax*.4 && companionCasebook[arc.caseKey].fatal) arc.fatal=true;
  }
  function settle(d,q,result,team){
    if(q?.companionCase==null) return;
    const arc=state(d).arcs[q.companionCase];
    if(arc?.status!=="field") return;
    closeField(arc,result,team?.find(f=>f.id===arc.actor));
  }
  function sampleArc(f,arcs,caseOverride){
    const caseKey=caseOverride || chooseCase(f,arcs);
    return {actor:f.id,name:f.name,caseKey,started:S.day,status:"development",due:S.day+1};
  }
  async function startCase(d,f,caseOverride){
    const game=S, story=state(d), arc=sampleArc(f,story.arcs,caseOverride), c=companionCasebook[arc.caseKey];
    const history=historyOf(f);
    const lines=[["",c.lead],[f.name,c.opening]];
    if(history==="hurt") lines.push(["","자리에서 일어나려다 아픈 쪽 다리를 도로 접었다. 나는 맞은편 의자를 끌어다 앉았다."]);
    beginStory(d);
    await vnPlay(c.title+" · 발단",lines,null,null);
    if(S!==game || !S.fixers.includes(f)) return;
    story.arcs[f.id]=arc;
    addStoryLog(c.title+" · 발단");
    save(); render();
  }
  async function development(d,arc,f){
    const game=S, c=companionCasebook[arc.caseKey];
    beginStory(d);
    const meeting=caseMeeting(arc.caseKey,S);
    const scene=[["",c.pressure]];
    if(meeting) scene.push(meeting);
    const [speaker,line]=c.witness;
    scene.push([speaker==="동료"?f.name:speaker==="상대"?meeting[0]:speaker,line]);
    const choice=await vnPlay(c.title+" · 전개",scene,
      c.fatal ? `${jo(f.name,"이")} 제압 의뢰를 맡으면 동행한다. 의뢰에 실패해 크게 다치면 목숨을 잃을 수 있다.` : `${jo(f.name,"이")} 접수대 앞에서 대답을 기다린다.`,[
      {k:"aid",t:c.help}, {k:"decline",t:c.decline}, {k:"other",t:c.other}
    ]);
    if(S!==game || !choice) return;
    arc.choice=choice.k;
    arc.status="climax";
    arc.due=S.day+2;
    addStoryLog(c.title+" · 전개",choice.t);
    save(); render();
  }
  async function inspectClue(c,task=c){
    const answers=task.answers.map((t,index)=>({t,v:index}));
    const offset=rnd(0,answers.length-1);
    answers.push(...answers.splice(0,offset));
    let solved=false;
    for(let attempt=0;attempt<2;attempt++){
      const move=await modal(esc(c.title),`<p>${esc(c.pressure)}</p><p><b>${esc(task.question)}</b></p><small>${attempt?"다른 단서를 짚어 보자. 마지막 기회다.":"현장 조사 · 두 번 시도할 수 있다."}</small>`,answers);
      if(move===null) return null;
      if(move===0){ solved=true; break; }
      answers.splice(answers.findIndex(a=>a.v===move),1);
    }
    return solved;
  }
  async function climax(d,arc,f){
    const game=S, c=companionCasebook[arc.caseKey];
    const lines=[["",c.cue]];
    beginStory(d);
    await vnPlay(c.title+" · 절정",lines,null,null);
    if(S!==game) return;
    if(living().includes(f) && (arc.choice==="other" || (arc.choice==="aid" && c.onSite))){
      const dial=fieldDials[arc.caseKey];
      let solved;
      if(dial) solved=await adjustFieldDial(c.title,dial);
      else solved=await inspectClue(c);
      if(solved===null || S!==game) return;
      closeField(arc,solved?(arc.choice==="other"?"other":"success"):"failure");
    }else if(arc.choice==="aid" && living().includes(f)){
      const grade=Math.min(9,Math.max(1,S.officeGrade+1));
      const q=makeRequest(grade,{kind:c.foe?"일반":"수색",attrs:c.foe?["str"]:["tec","agi"],goal:c.foe?"제압":undefined,noRelic:true});
      Object.assign(q,{companionCase:f.id,companionTitle:c.title,client:f.name,text:c.request,
        ...(c.foe?{foe:c.foe,companionDirect:true}:{}),deadline:7,special:true,loot:null,accepted:true,
        story:[c.request,`${jo(f.name,"이")} 동행한다.`],storyAuth:true});
      arc.status="field";
      S.requests.unshift(q);
    }else{
      if(living().includes(f)){
        const relayed=await inspectClue(c,deskTasks[arc.caseKey]);
        if(relayed===null || S!==game) return;
        arc.relayed=relayed;
      }
      closeField(arc,"decline");
    }
    addStoryLog(c.title+" · 절정");
    save(); render();
  }

  function departure(d,f,what){
    const arc=d.companions?.arcs[f.id];
    if(!arc || !["사망","실종","뒤틀림"].includes(what)) return;
    arc.departure=what;
    if(arc.status==="closed") arc.ending="lost";
  }
  function bloomReady(arc,f){
    return Boolean(f && !f.ego && arc.result==="success" && f.grade<=3 &&
      fixerTrust(f)>=75 && f.mp<=f.mpMax*.4 && (f.done||0)>=18);
  }
  async function applyStoryBloom(game,arc,f){
    if(f.ego || !S.fixers.includes(f)) return;
    await bloomEgo(f,{quiet:true,unstable:fixerTrust(f)<85});
    if(S===game && f.ego){ arc.ending="ego"; save(); }
  }
  async function outcome(d,arc){
    const game=S, c=companionCasebook[arc.caseKey], f=living().find(f=>f.id===arc.actor);
    const loss=arc.fatal || Boolean(arc.departure);
    const canBloom=!loss && bloomReady(arc,f);
    const text=arc.result==="success"?c.win:arc.result==="other"?c.alternate:
      arc.result==="decline"?c.refused:c.loss;
    const lines=[["",text]];
    if(arc.relayed===false) lines.push(["","뒤늦게 걸려 온 전화는 내가 받았다. 잘못 전한 말을 바로잡는 데는 처음보다 오래 걸렸다."]);
    if(arc.fatal || arc.departure==="사망") lines.push(["","진료소에서 가져온 손목표에 집 주소가 빠져 있다. 연락할 곳을 묻는 전화를 두 번 더 받았다."]);
    else if(loss) lines.push(["","우편이 돌아왔다. 주소를 다시 물으러 온 사람에겐 대답할 말이 없었다."]);
    else if(!f) lines.push(["","더 전할 말이 있어 이전 연락처로 전화를 걸었다. 받는 사람은 없었다."]);
    else if(canBloom) lines.push([f.name,c.voice]);

    beginStory(d);
    const options=canBloom?[
      {k:"listen",t:"옆에 있을게. 뭐라고 하는지 들려줘.",after:[[f.name,"그 목소리가 제 대답까지 하게 둘 건 아니에요. 잠깐만 여기 있어 주세요."]]},
      {k:"rest",t:"오늘은 여기까지 하자. 의자는 내가 갖다 놓을게.",after:[["","의자에 앉아 있는 동안은 장부도 덮어 두었다."]]},
      {k:"clinic",t:"진료소에 연락부터 해볼게. 원하면 나도 가고.",after:[[f.name,"그럼 같이 가요. 혼자 기다리긴 싫어요."]]}
    ]:null;
    const reply=await vnPlay(c.title+" · 결말",lines,null,options);
    if(S!==game) return;
    arc.status="closed";
    arc.due=S.day+2;
    if(loss){
      arc.ending="lost";
      if(arc.fatal && f){ f.hp=0; removeFixer(f,"사망",`「${c.title}」 의뢰에서 입은 부상으로 숨을 거두었다`); }
    }else if(f){
      const trust={success:6,other:3,decline:-4,failure:-2,expired:-2}[arc.result]||0;
      changeFixerTrust(f,trust+(arc.relayed===true?1:0),c.title);
      arc.ending=arc.result;
      if(reply?.k==="clinic") f.mp=Math.min(f.mpMax,f.mp+Math.round(f.mpMax*.12));
    }else arc.ending="gone";
    addStoryLog(c.title+" · 결말",loss?`${arc.name} · ${arc.departure||"사망"}`:null);
    save();
    if(canBloom && reply?.k==="listen") await applyStoryBloom(game,arc,f);
    if(S===game) render();
  }

  async function lease(d){
    const game=S, story=state(d), f=pick(living());
    beginStory(d);
    const choice=await vnPlay("반찬 당번",[
      ["","우리 단골 백반집 아주머니가 왼팔을 공방에 맡겼다. 밥은 오른손으로도 짓겠는데 무는 혼자 못 잡는다고 했다. 우리 쪽에서 한 명을 빌려 달란다."],
      [f?.name||"대표","대표가 가면 안 돼요? 무 하나 못 썰어서 해결사 둘을 부른 전설의 백반집으로 만들어 주죠."]
    ],"점심에 누가 갈까?",[
      {k:"entry",t:"내가 무 잡을게. 칼질까지 시키면 밖에서 말려 줘."},
      {k:"emergency",t:"한 끼씩 돌아가자. 저녁 당번은 내가 설게."},
      {k:"rent",t:"오늘은 음식을 사 올게요. 아주머니도 한 끼 앉아서 드세요."}
    ]);
    if(S!==game || !choice) return;
    story.secondLease=choice.k;
    addStoryLog("반찬 당번",choice.t);
    save(); render();
  }

  async function ending(d){
    const game=S, story=state(d), f=pick(living());
    const lost=Object.values(story.arcs).filter(a=>a.ending==="lost");
    const present=living().map(f=>f.name).join(", ");
    const promise={
      return:"장부 첫 장에 적은 귀환 교통비 칸에는 아직도 매번 숫자가 들어간다.",
      wages:"일당을 받은 사람 옆에는 대신 챙겨 간 사람이 누구였는지도 적혀 있다.",
      veto:"철수해도 된다고 적었던 계약서에는 실제로 물러났던 날의 날짜가 남아 있다."
    }[story.promise] || "개업일을 쓴 장부는 종이가 벌어져 바인더를 두 번 갈았다.";
    beginStory(d);
    const choice=await vnPlay("백 일째의 외상",[
      ["","죽은 줄 알았던 단골에게도 국밥 한 그릇을 말아 주던 그 집에서 수육을 삶았다. 딱 백 일 됐다고 했다. 우리 개업일을 어떻게 기억하냐니까, 첫날 세 사람이 먹고 한 사람 값만 냈는데 그걸 잊겠느냐고 했다."],
      ["",promise],
      ...(story.secondLease?[["",story.secondLease==="rent"?"아주머니 자리부터 폈다. 저번에 같이 밥을 먹어 보니 식기 전에 앉혀야 했다.":"돌아가면서 무를 썰었다. 내 차례가 되자 아주머니가 칼을 가져갔다. 대표는 잡기나 하란다."]]:[]),
      ...(lost.length?[["",`아주머니는 ${lost.map(a=>a.name).join(", ")} 몫도 덜었다. 이유를 들은 뒤엔 싸 줄까, 여기서 나눠 먹을까 하고 내게만 작게 물었다.`]]:[]),
      ["",present?`오늘 저녁을 같이 먹은 사람들. ${present}. 계산은 내가 했다.`:"남은 고기를 싸 들었다. 다음에 누구랑 나눌지는 돌아가서 생각하기로 했다."],
      [f?.name||"대표",f?"대표님. 그날 우리 셋 중에 밥값 낸 사람, 누군지 기억해요?":"그때 누가 현금을 냈더라."]
    ],"아주머니가 거스름돈을 세는 동안 대답했다.",[
      {k:"keys",t:"그게 너였어? 그럼 첫날 네가 나를 고용한 셈이네.",after:[["","아주머니가 백 일이나 지나서 누가 사장인지 정했냐고 웃었다."]]},
      {k:"door",t:"외상 갚으러 또 올 줄 알았으니까 셋 다 따라온 거지.",after:[["","주방에서 국물 한 봉지가 더 나왔다. 다음번에는 이 통을 갚으러 오란다."]]},
      {k:"book",t:"기억 안 나. 오늘 얻어먹은 사람도 백 일 뒤엔 모른 척해 줘.",after:[["","돌아가는 길에 누군가 다음번엔 자기가 살 거라고 했다. 이번엔 누구 목소리인지 들어 뒀다."]]}
    ]);
    if(S!==game || !choice) return;
    story.ended={day:S.day,choice:choice.k};
    S.records.push({day:S.day,name:S.officeName,what:"루트 엔딩",note:"백 일째의 외상"});
    addStoryLog("백 일째의 외상",choice.t);
    save(); render();
  }
  async function echo(d,arc){
    const game=S, story=state(d), c=companionCasebook[arc.caseKey];
    const complete=["success","other","ego"].includes(arc.ending);
    const absence=arc.ending==="lost"
      ? `${arc.name} 앞으로 온 보수는 수령 서명을 받을 수 없어 남겨 뒀다. 접수 담당은 미수령 사유를 한 줄로 적자고 했다.`
      : arc.ending==="gone" ? `${arc.name}에게 소식을 전해 줄 사람을 찾았다. 마지막으로 본 곳은 다들 다른 주소를 댔다.` : null;
    beginStory(d);
    await vnPlay(c.title+" · 후일담",[
      ["",complete?c.echo:c.unfinished],
      ...(absence?[["",absence]]:[]),
      ...(arc.ending==="ego"?[["",`${jo(arc.name,"이")} 평소 장비를 보관함에 들여놓고 거기에 새 이름을 적어 붙였다.`]]:[])
    ],null,null);
    if(S!==game) return;
    arc.echo=true;
    story.nextCase=S.day+3;
    addStoryLog(c.title+" · 후일담");
    save(); render();
  }
  return {state,intro,rumor,branch,next,settle,departure,sampleArc,startCase,development,climax,outcome,lease,ending,echo};
}
