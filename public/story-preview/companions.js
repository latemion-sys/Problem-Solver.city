"use strict";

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
    title: "모델료는 왼손 몫",
    lead: "석고 손 하나가 밥상 위에서 뒤집혔다. 손바닥에 밥풀이 붙었다. 내 동료는 미안하다는 소리를 그 손한테 했다.",
    opening: "약지 학생 때 동기 손을 떴어요. 동기는 한 번 앉아 줬는데 저는 그걸 스물네 번 팔았죠. 오늘 스물다섯 번째 주문이 왔어요. 이번엔 진짜 손으로 달래요.",
    pressure: "모델이 찾아왔다. 제 손보다 석고 손이 더 유명해졌다고 웃었다. 그러곤 제작비를 갚아 줄 테니 제발 거푸집 하나만 내놓으라고 했다.",
    witness: ["모델", "망치는 제가 가져왔어요. 본을 깰 때 그 사람도 옆에 있었으면 해요."],
    help: "작업실에서 원형을 찾아올게. 네가 빌린 얼굴로 들어가자.",
    decline: "내가 네 사과까지 사 줄 순 없어. 둘이 얘기해.",
    other: "네 손으로 다시 떠. 모델한테는 자기 손을 깨뜨릴 권리가 있어.",
    cue: "망치 자루에 둘둘 감아 온 천을 모델이 제 왼손으로 풀었다.",
    request: "주문자가 도착하기 전에 작업실에서 복제에 쓰인 원형을 찾는다.",
    question: "원형을 뜬 사람은 왼손잡이였고 엄지 지문까지 남겼다. 어느 본인가?",
    answers: ["왼 엄지에 골이 팬 본", "오른 엄지가 매끈한 본", "양손을 포갠 본"],
    win: "모델은 망치를 한 번만 썼다. 자기 손가락 사이사이에 낀 흰 가루는 옛 친구에게 털어 달라고 했다.",
    loss: "원형은 팔린 뒤였다. 모델은 자기 손을 외투 속에 넣고 돌아갔다.",
    alternate: "새 본에 동료가 자기 이름을 팠다. 값을 듣고 싶다면 이 손 주인부터 만나라고 했다.",
    refused: "둘은 밤새 싸웠다. 아침에 모델이 가져간 건 모델료 스물네 번 중 첫 회분이었다.",
    echo: "모델이 밥 먹으러 왔다. 석고 묻은 손으로 집어 먹어야 맛있던 토마토가 있었다며 둘이서 한 접시를 비웠다.",
    unfinished: "작업실 전단의 손을 알아본 동료가 제 몫의 전단만 접어 버렸다.",
    voice: "저 손을 한 번 더 팔면 이번엔 제대로 나눠 줄 수 있대요. 제가 스물세 번이나 했던 소리예요.",
    onSite: true
  },
  medicine: {
    title: "등에 밴 소금",
    lead: "아침 내내 국에서 쇠 맛이 났다. 솥이 아니라 국자를 쥔 손이 문제였다. 동료가 밤새 21구에서 크랲게 등짐을 벗기고 온 손이었다.",
    opening: "누나 배가 기울었어요. 바닥에 땜질한 고철이 죄다 같은 날 삭았대요. 그날 고철 골라 준 사람이 저예요. 딴 배들도 아직 떠 있고요.",
    pressure: "누나는 배를 뭍에 올리면 오늘 품삯은 누가 대느냐고 했다. 그러면서 제일 어린 잠수부부터 집에 보냈다.",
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
    title: "동생의 욕값",
    lead: "벽 너머에서 처음 듣는 욕이 날아왔다. 내 옆에 있던 동료가 반사적으로 “엄마 앞에서는 쓰지 마!” 하고 받았다. 그제야 둘이 한집 식구인 줄 알았다.",
    opening: "남동생이 중지 형님 욕을 통역했대요. 근데 그 말은 우리 동네서 친한 놈 등 두드릴 때 해요. 뜻을 바꾼 놈이 따로 있는데 원한은 얘 앞으로 적혔어요.",
    pressure: "중지의 작은 아우가 국밥을 얻어먹으며 기다렸다. 자기도 같은 말 쓰는 이웃이 셋이면 들어 보겠다고 했다. 남동생은 숟갈을 놓았다. 셋째가 제일 싫어하는 친아버지란다.",
    witness: ["작은 아우", "나도 욕이면 갚아야 하고 인사면 받아야지. 어느 쪽이든 알려는 줘야 할 거 아냐."],
    help: "우리 둘이 이웃을 찾아올게. 네 동생도 데려가자.",
    decline: "가족끼리 할 말은 너희가 해. 내가 통역인 척할 순 없어.",
    other: "그 아버지한테 전화하자. 얼굴 마주치란 소린 안 할게.",
    cue: "국밥 식는 동안 작은 아우가 자리를 안 떴다. 처음 뱉은 욕을 누구 입으로 다시 들려줄지가 남았다.",
    request: "통역을 듣고 있던 일꾼들을 찾아 그날의 말을 각자 재현하게 한다.",
    question: "세 사람 다 그 말을 언제 들었다고 했나? 아이가 아비 어깨에 올라탔을 때, 동생이 형을 끌어안았을 때, 친구가 돌아왔을 때.",
    answers: ["반가운 사람을 맞을 때", "외상을 독촉할 때", "시비를 걸 때"],
    win: "셋째가 그 욕을 하자 남동생이 먼저 웃었다. 작은 아우는 어느 대목이 그렇게 웃기냐고 물어 두 번이나 더 들었다.",
    loss: "증언 둘로는 모자랐다. 둘은 아버지 집에 며칠 누워 있기로 했다.",
    alternate: "수화기에서 욕이 터졌다. 작은 아우가 듣는 앞에서 남동생은 십 년 만에 아버지한테 같은 욕을 돌려줬다.",
    refused: "중지는 답을 기다렸다. 남동생은 짐을 꾸리면서도 손위 형제한테는 인사를 안 했다.",
    echo: "친정에서 반찬을 부쳤다. 욕 한 줄도 없이 와서 동생이 상한 건 아닌지 뚜껑을 열어 봤다.",
    unfinished: "옆집에서 욕하는 소리가 그쳤다. 벽이 원래 그렇게 두꺼웠나 싶었다.",
    voice: "남의 말을 좀 더 험하게 옮기면 우리 애 이름은 지워 준대요."
  },
  bridge: {
    title: "내가 벗으면 네가 입어",
    lead: "낡은 공방제 코트를 잘라 보니 안감 밑에서 소매가 또 나왔다. 안쪽 소매는 내 손목에도 안 맞았다. 어린애 옷이었다.",
    opening: "우리 재봉반은 막내한테 완성품을 입혀서 납품했어요. 칼이 안 들어간다고 몸으로 보여 주면 값을 잘 쳐줬거든요. 저게 제가 열셋에 입었던 거예요.",
    pressure: "공방 주인이 시연용 칼을 내밀었다. 막내는 소매 안에서 팔짱을 끼고 있었다. 칼날 앞에서 손이 떨리면 공임을 깎는다기에 배운 자세였다.",
    witness: ["재봉반 막내", "칼자국 난 옷은 제가 가져도 돼요? 작년에 입던 건 손목이 이만큼 나와요."],
    help: "그 옷 벗겨. 우리가 섬유부터 감정받을게.",
    decline: "칼 쥔 손부터 내려놓으라고 해. 우리는 거래를 중개하지 않겠다.",
    other: "헌 옷에 솜을 채우자. 사람이 입어야 돈 준다는 손님만 골라 돌려보내.",
    cue: "막내가 코트를 반쯤 벗었다. 안감 아래 맨팔에 소름이 돋아 있었다.",
    request: "납품분의 방호 섬유를 조사해 시연 없이 값을 매길 수 있는 견본을 확보한다.",
    question: "실밥을 당기자 겉감만 풀렸다. 어디에서 방호 성능을 검사할까?",
    answers: ["잘라 낸 안감 견본", "상표의 금박", "소매 끝 단추"],
    win: "막내가 처음으로 시연을 객석에서 봤다. 품에 안은 옷을 자꾸 벗어 주려 해서 이제 네 외투라고 세 번 말해 줬다.",
    loss: "감정 맡긴 곳이 안감을 통째로 달랬다. 공방은 막내 몫의 옷값부터 빼겠다고 했다.",
    alternate: "솜이 바닥에 쏟아졌다. 그걸 본 손님이 자기가 사려던 게 옷이 맞느냐고 혼잣말했다.",
    refused: "그날 거래는 엎어졌다. 막내는 다음 납품 때도 자기 치수를 쓰느냐고 물었다.",
    echo: "우리 옷 안감마다 조그만 주머니가 생겼다. 막내가 단추값으로 사탕을 받는단다.",
    unfinished: "막내 치수가 적힌 천 조각을 동료가 아직 갖고 다닌다.",
    voice: "제가 도로 입으면 돼요. 열셋짜리 옷인데도 어깨가 들어갈 것 같아요."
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
    opening: "전신의체로 바꾸신 아버지한테 고향 사투리 음성 부품을 보내요. 제뱌찌에 맡길 돈이 모자라 제가 반쯤 업고 왔죠. 샘플 음성은 제가 어릴 때 아버지가 한 말이에요.",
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
    pressure: "주방에선 일할 사람한테 첫 끼를 공짜로 줬다. 동생은 재료 이름을 물었다가 다들 젓가락을 놓는 바람에 덩달아 굶었다고 했다.",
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
    opening: "언니는 색을 누릴 돈이 없어요. 그래도 딸 생일에 한 번은 빨간 양말을 신겨 주겠다고, 둥지 밖 세탁집에 애 양말을 맡겼어요. 사장은 색 구경값까지 받아 놓고 검은 짝을 끼워 보냈고요.",
    pressure: "조카가 양말을 짝짝이로 신고 골목을 뛰었다. 어느 쪽이 빨간지는 몰라도 어느 쪽을 더 좋아하는지는 알겠단다. 발뒤꿈치가 한쪽만 까끌거렸다.",
    witness: ["조카", "내가 두 발로 서면 안 보이는데, 한 발로 이러고 서면 엄마한테는 보이잖아."],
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
    opening: "옛 G사 병사였던 삼촌이 더듬이 때문에 방을 못 얻었어요. 근데 소리는 잘 듣는다고 철거반에서 데려갔죠. 무너질 집에 남은 사람 소리 들으라고. 오늘은 삼촌 소리가 안 들려요.",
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
    pressure: "목발 짚은 애가 훈련장에 나타났다. 한번 누우면 뒤에서 오는 열 명 얼굴은 못 본다며 오늘은 자기가 뒤에서 걸어 보겠단다.",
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
    opening: "어머니가 의안 맞춘 뒤로 돌아가신 분들 염을 맡아요. 둥지 손님들은 생전 얼굴대로 해 달라는데, 오늘 온 사람은 얼굴뿐이고 데리러 올 사람들은 전부 초면이래요.",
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
    opening: "둥지에 취직한 누나가 동생 짐을 먼저 보내랬어요. 애는 제뱌찌가 자기까지 데려가는 줄 알아요. 누나는 아직 같이 살 방을 못 구했고요. 제가 그걸 알고도 끈을 묶어 줬어요.",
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
    title: "감상이 끝난 뒤에",
    lead: "박수 치는 연습을 하다 손바닥이 갈라진 사람이 왔다. 약지 전시에서 일했다길래 연주자인가 했는데 관객이란다. 동료가 제 손을 등 뒤로 감췄다.",
    opening: "제가 저분을 대타로 앉혔어요. 손님들이 작가 눈치를 보니까 먼저 박수 쳐 줄 품을 사거든요. 근데 마지막 작품 앞에선 혼자 안 쳤대요. 바닥에서 누가 손등을 긁더래요.",
    pressure: "폐관 뒤 무대 아래에서 마른기침이 났다. 전시대 받치는 사람이 산 채로 누워 있었다. 관객은 박수를 끝까지 치면 그 기침이 묻혀서 퇴근할 수 있었다고 했다.",
    witness: ["관객", "어제 제가 한 번 덜 쳤어요. 아래서도 그걸 들었을까요?"],
    help: "받침을 들 사람부터 모아. 밑에 누운 사람을 꺼내자.",
    decline: "둘이서 못 들어. 여기서 기침이 계속 들리는지 확인해 줘.",
    other: "관객을 다시 앉히자. 오늘은 다 같이 들어 보자고 해.",
    cue: "일당 봉투가 다 빠지고 난 매대 밑에서 기침이 딱 한 번 났다. 전시장은 벌써 조명을 절반 꺼 둔 뒤였다.",
    request: "폐관한 전시장에서 하중이 걸린 받침을 찾아 사람을 빼낼 지점을 확보한다.",
    question: "기침할 때 가운데 판만 떨리고 양옆은 기둥이 받친다. 어디부터 받칠까?",
    answers: ["사람 바로 위의 가운데 판", "전시장 안내판", "빈 관객석"],
    win: "판을 들자 밑에 누웠던 사람이 하품을 했다. 제일 먼저 나온 말은 일당 주는 놈 갔느냐는 거였다. 관객이 자기 품삯부터 반으로 나눴다.",
    loss: "전시가 이사 갔다. 비어 있는 자리에 귀를 댔지만 이번엔 옆 가게 소리밖에 안 들렸다.",
    alternate: "관객 하나가 기침에 맞춰 바닥을 두드렸다. 대답이 돌아왔다. 그날 박수가 터진 건 사람이 일어선 뒤였다.",
    refused: "밤새 기침 소리를 센 동료가 아침에 목이 쉬었다. 중간부터 혼자 대답을 해 줬다고 했다.",
    echo: "사무소에서 또 손바닥 소리가 났다. 이번엔 두 사람이 일당 놓고 딱지 치는 소리였다.",
    unfinished: "관객은 새 일감을 받을 때마다 바닥부터 발로 두드려 본다.",
    voice: "한 번만 박수 치고 일어나면 밑에 누운 사람이 저 대신 남아 준대요.",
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
  stamp: {question:"모델이 지금 얘기할 상대는 누구인가?", answers:["손을 뜬 옛 동기", "다음 구매자", "좌대 제작자"]},
  medicine: {question:"배를 띄우지 않기로 했다. 헛걸음하기 전에 누구에게 알릴까?", answers:["다음 물때에 들어갈 잠수부", "지난해 은퇴한 선주", "뭍의 고철 수집상"]},
  wage: {question:"두 사람이 직접 얘기하고 싶다. 누가 통화해야 본뜻을 들을 수 있을까?", answers:["그 말을 쓰는 아버지", "말을 바꾼 통역", "그 집을 모르는 손님"]},
  bridge: {question:"시연을 멈춰 달라는 연락이다. 가장 먼저 부탁할 일은?", answers:["시연용 칼을 내려놓기", "새 손님 모으기", "막내 치수 다시 재기"]},
  clock: {question:"식사 때 어르신이 부탁한 한 가지. 아들한테 어디까지 전할까?", answers:["어르신이 말해도 좋다고 한 데까지", "손을 판 값까지", "모르는 사정도 짐작해서"]},
  locker: {question:"아이가 공개해 달라고 한 적 없는 것은?", answers:["아이의 이름", "이미 낭독한 시구", "시장 낭독회 시간"]},
  booth: {question:"새 목이 없어도 오늘 들려드릴 수 있는 건?", answers:["가족이 직접 부르는 별명", "아직 오지 않은 합성 음성", "분실한 부품의 진동"]},
  room: {question:"동생이 직접 그만두겠단 말을 하려 한다. 누구에게 연결할까?", answers:["일을 맡긴 주방장", "광고판 화가", "옆 가게 단골"]},
  credit: {question:"생일에 일 얘기를 접기로 했다. 아이가 원하는 놀이는?", answers:["짝짝이 양말로 뛰는 공기놀이", "빨래 분류", "세탁비 계산"]},
  ticket: {question:"구조반이 올 때까지 아래에서 보낸 두드림에 답하는 방법은?", answers:["들었음을 같은 박자로 돌려준다", "아무 대답도 하지 않는다", "기둥을 당겨 본다"]},
  ledger: {question:"훈련에 들어가지 않고 확인할 수 있는 건?", answers:["맨 뒤에서 앞사람 팔이 보이는지", "목발로 넘어졌을 때 얼마나 아픈지", "달려오는 열 명을 혼자 막는 힘"]},
  coin: {question:"어른들 대답은 들었다. 마지막으로 누구에게 승선 의사를 물을까?", answers:["줄을 맨 아이", "줄을 건 선장", "구경꾼"]},
  coat: {question:"각자 따로 작별하도록 해 달랬다. 조문 순서를 어떻게 잡을까?", answers:["한 사람씩 스스로 나올 때까지 기다린다", "세 사람을 나란히 세운다", "눈썹을 그린 순서로 재촉한다"]},
  keys: {question:"아이한테 솔직히 말해 달라는 부탁이다. 오늘 확실한 사실은?", answers:["누나 숙소엔 아직 함께 잘 방이 없다", "짐에 올라타면 둥지에 간다", "내일이면 방이 반드시 난다"]},
  bell: {question:"직접 판을 들 수 없을 때, 기다리는 동안 기록할 소리는?", answers:["무대 밑에서 돌아오는 기침", "박수 소리 크기", "무대 조명 소리"]}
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
    if(!story.cityEdition2){
      story.cityEdition2=true;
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
      ["","간판을 가지러 갔더니 페인트가 덜 말랐다. 셋이 하나씩 손자국을 냈다. 하나 협회에 등록한 이름 가운데 석 자가 졸지에 지문이 됐다."],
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
    const choice=await vnPlay(c.title+" · 전개",[["",c.pressure],[c.witness[0]==="동료"?f.name:c.witness[0],c.witness[1]]],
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
      ["","백반집에서 수육을 삶았다. 딱 백 일 됐다고 했다. 우리 개업일을 어떻게 기억하냐니까, 첫날 세 사람이 먹고 한 사람 값만 냈는데 그걸 잊겠느냐고 했다."],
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
