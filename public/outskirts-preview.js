/* 외곽 미발견 유적. 미리보기에서만 불러온다. */
const Outskirts = (() => {
  const village = [
    [8, "약 상자를 든 귀갓길", "호위", ["str","agi"], "약을 받아 돌아가는 주민을 도시 외벽 바깥의 합류 지점까지 호위한다.", "접수대에 놓인 약 상자에는 환자 이름이 셋이나 적혀 있었다. “해 지기 전에 저기까지만 데려다주십시오. 그 다음부터는 우리 애들이 마중 나올 겁니다.”"],
    [7, "끊어진 식수관", "수색", ["agi","tec"], "폐자재에 파묻힌 공동 식수관의 분기점을 찾는다.", "사내는 대강 그린 배관도를 펼쳤다. 종이 끝에 그려진 세모는 집이 아니라 모두가 물을 길어 가는 곳이라고 했다."],
    [5, "경계의 짐수레", "일반", ["str"], "마을에서 보낸 짐수레를 가로막는 약탈꾼을 제압한다.", "“고철은 줄 테니 바퀴만 달라고 했는데, 그것도 싫답니다. 수레가 없으면 이번 겨울에 땔감도 못 실어요.”"],
    [3, "돌무더기 아래의 연락책", "수색", ["agi","tec"], "무너진 외벽 아래에서 마을과 도시를 오가던 연락책을 찾아낸다.", "의뢰인은 연락책이 마지막으로 남긴 종이를 꺼냈다. 주소 대신 돌에 난 자국을 그려 둔 쪽지였다. “길을 잃을 사람이 아닙니다. 길이 없어진 거예요.”"],
  ];
  // 작품·인물·세계관을 함께 출제한다. 한 탐사에서 다섯 분야를 한 번씩 선택.
  const quizTopics=["도시","인물","로보토미","라오루","림버스"];
  const quizStories={
    "도시":"벽에 붙은 도시의 조사 자료에서 일부 글자가 지워져 있다.",
    "인물":"낡은 인물 조사표를 발견했다. 빈칸을 채워야 한다.",
    "로보토미":"L사에서 작성한 것으로 보이는 교육 자료가 남아 있다.",
    "라오루":"도서관에 관한 조사 메모가 책 사이에 끼어 있다.",
    "림버스":"버스를 타고 다니는 회수팀에 관한 보고서가 있다."
  };
  const quizBank=[
  [
    [
      "도시",
      "용어",
      "날개가 직접 관리하는 구역은?",
      "둥지",
      "뒷골목",
      "외곽"
    ],
    [
      "도시",
      "기관",
      "해결사의 급수와 재해 등급을 관리하는 협회는?",
      "하나 협회",
      "츠바이 협회",
      "리우 협회"
    ],
    [
      "인물",
      "단서",
      "붉은시선이라는 이름으로 불리는 특색 해결사는?",
      "베르길리우스",
      "아르갈리아",
      "이오리"
    ],
    [
      "인물",
      "용어",
      "푸른잔향의 본명은?",
      "아르갈리아",
      "칼리",
      "베스파"
    ],
    [
      "로보토미",
      "용어",
      "환상체로부터 추출하여 판매하던 에너지는?",
      "엔케팔린",
      "코기토",
      "황금가지"
    ],
    [
      "로보토미",
      "연결",
      "지휘팀을 담당하는 세피라는?",
      "말쿠트",
      "예소드",
      "호드"
    ],
    [
      "라오루",
      "용어",
      "전투 책장을 사용할 때 소비하는 자원은?",
      "빛",
      "감정 코인",
      "흐트러짐 저항"
    ],
    [
      "라오루",
      "인물",
      "총류의 층 지정사서는?",
      "롤랑",
      "게부라",
      "호크마"
    ],
    [
      "림버스",
      "단서",
      "시계 머리의 수감자 관리자는?",
      "단테",
      "카론",
      "파우스트"
    ],
    [
      "림버스",
      "기관",
      "수감자들이 구 L사 지부에서 회수하려는 물건은?",
      "황금가지",
      "초대장",
      "핵심 책장"
    ]
  ],
  [
    [
      "도시",
      "상황",
      "의뢰인이 사설 경호를 맡길 협회를 찾는다. 가장 적합한 곳은?",
      "츠바이 협회",
      "시 협회",
      "세븐 협회"
    ],
    [
      "도시",
      "오류",
      "날개와 관련 기술을 적은 세 항목 중 잘못 연결된 것은?",
      "T사 — 워프 열차",
      "W사 — 워프 열차",
      "L사 — 엔케팔린 생산"
    ],
    [
      "인물",
      "연결",
      "특색과 본명이 올바르게 연결된 것은?",
      "보라눈물 — 이오리",
      "붉은안개 — 아르갈리아",
      "푸른잔향 — 칼리"
    ],
    [
      "인물",
      "관계",
      "아르갈리아의 여동생은 누구인가?",
      "안젤리카",
      "앤젤라",
      "카르멘"
    ],
    [
      "로보토미",
      "분류",
      "다음 중 직원의 최대 정신력을 성장시키는 작업은?",
      "통찰",
      "본능",
      "억압"
    ],
    [
      "로보토미",
      "오류",
      "부서와 세피라의 연결 중 잘못된 것은?",
      "안전팀 — 호드",
      "교육팀 — 호드",
      "정보팀 — 예소드"
    ],
    [
      "라오루",
      "연결",
      "지정사서와 담당 층이 맞게 연결된 것은?",
      "네짜흐 — 예술",
      "호드 — 역사",
      "말쿠트 — 문학"
    ],
    [
      "라오루",
      "상황",
      "사서의 기본 체력과 피해 내성을 바꾸려면 어느 종류의 책장을 확인해야 하는가?",
      "핵심 책장",
      "전투 책장",
      "환상체 책장"
    ],
    [
      "림버스",
      "관계",
      "메피스토펠레스의 운전 담당자는?",
      "카론",
      "단테",
      "베르길리우스"
    ],
    [
      "림버스",
      "오류",
      "지옥편의 중심 수감자와 장을 잘못 연결한 것은?",
      "4장 — 이스마엘",
      "3장 — 싱클레어",
      "5장 — 이스마엘"
    ]
  ],
  [
    [
      "도시",
      "연결",
      "정보 조사, 암살, 경호 의뢰를 그 순서대로 전문 협회에 배정한다면?",
      "세븐 / 시 / 츠바이",
      "시 / 세븐 / 츠바이",
      "세븐 / 츠바이 / 시"
    ],
    [
      "도시",
      "판별",
      "날개의 관리 구역과 관리하지 않는 도시 뒷골목, 도시 외부 지역을 차례로 적은 것은?",
      "둥지 / 뒷골목 / 외곽",
      "뒷골목 / 둥지 / 외곽",
      "둥지 / 외곽 / 뒷골목"
    ],
    [
      "인물",
      "단서",
      "과거 붉은안개라는 특색으로 활동하고 이후 L사 징계팀을 맡은 인물은?",
      "칼리",
      "이오리",
      "안젤리카"
    ],
    [
      "인물",
      "판별",
      "두 특색의 본명을 모두 맞게 적은 것은?",
      "노란작살 — 베스파, 푸른잔향 — 아르갈리아",
      "노란작살 — 이오리, 푸른잔향 — 아르갈리아",
      "노란작살 — 베스파, 푸른잔향 — 베르길리우스"
    ],
    [
      "로보토미",
      "연결",
      "본능·통찰·억압 작업에 대응하는 가치관의 순서는?",
      "용기 / 지혜 / 정의",
      "용기 / 절제 / 정의",
      "지혜 / 용기 / 절제"
    ],
    [
      "로보토미",
      "분류",
      "징계팀, 복지팀, 추출팀을 맡은 세피라를 순서대로 고르면?",
      "게부라 / 헤세드 / 비나",
      "헤세드 / 게부라 / 비나",
      "게부라 / 비나 / 호크마"
    ],
    [
      "라오루",
      "연결",
      "기술과학, 자연과학, 사회과학의 층 지정사서를 차례로 고르면?",
      "예소드 / 티페리트 / 헤세드",
      "예소드 / 헤세드 / 티페리트",
      "호드 / 티페리트 / 헤세드"
    ],
    [
      "라오루",
      "상황",
      "접대에서 승리하여 손님의 책을 얻었다. 새로운 손님을 부르는 데 책을 쓰려면 어느 절차를 이용하는가?",
      "초대장 발송",
      "핵심 책장 귀속",
      "환상체 제압"
    ],
    [
      "림버스",
      "순서",
      "지옥편 1장부터 3장까지 중심이 되는 수감자 순서는?",
      "그레고르 / 로쟈 / 싱클레어",
      "로쟈 / 그레고르 / 싱클레어",
      "그레고르 / 싱클레어 / 로쟈"
    ],
    [
      "림버스",
      "상황",
      "파열 위력 7, 횟수 3인 적을 4회 적중시켰다. 추가 부여나 다른 효과가 없다면 파열 피해만 얼마인가?",
      "21",
      "28",
      "14"
    ]
  ],
  [
    [
      "도시",
      "오류",
      "도시의 머리가 도서관을 추방하러 파견한 인물과 직책 중 잘못 연결된 것은?",
      "바랄 — 응시자",
      "제나 — 조율자",
      "루다 — 응시자"
    ],
    [
      "도시",
      "상황",
      "공명 굽쇠와 워프 열차, 시간을 거래하는 기술에 관한 서류의 관련 날개를 차례로 고르면?",
      "U사 / W사 / T사",
      "W사 / U사 / T사",
      "U사 / T사 / W사"
    ],
    [
      "인물",
      "관계",
      "아르갈리아와 안젤리카, 롤랑의 관계를 올바르게 설명한 것은?",
      "아르갈리아는 안젤리카의 오빠이며 롤랑은 안젤리카의 남편이다.",
      "아르갈리아는 롤랑의 형이며 안젤리카는 롤랑의 아내다.",
      "아르갈리아는 안젤리카의 남편이며 롤랑은 안젤리카의 오빠다."
    ],
    [
      "인물",
      "오류",
      "특색과 인물의 짝에서 단 하나 틀린 항목이 있다. 무엇인가?",
      "검은침묵 — 이오리",
      "보라눈물 — 이오리",
      "붉은시선 — 베르길리우스"
    ],
    [
      "로보토미",
      "상황",
      "최대 체력 100, 현재 체력 100인 직원이 배율 1.0으로 RED 15와 PALE 20 피해를 받았다. 다른 보정은 없다. 남은 체력은?",
      "65",
      "80",
      "85"
    ],
    [
      "로보토미",
      "판별",
      "직원의 작업 성공률과 이동·공격 속도를 각각 키우려 한다. 관련 가치관의 순서는?",
      "절제 / 정의",
      "정의 / 절제",
      "지혜 / 용기"
    ],
    [
      "라오루",
      "연결",
      "L사 기록팀 세피라와 도서관 종교의 층 지정사서는 각각 누구인가?",
      "호크마 / 호크마",
      "비나 / 호크마",
      "호크마 / 비나"
    ],
    [
      "라오루",
      "오류",
      "지정사서의 과거와 현재를 대조했다. 잘못된 것은?",
      "게부라 — 과거 추출팀, 현재 언어의 층",
      "비나 — 과거 추출팀, 현재 철학의 층",
      "헤세드 — 과거 복지팀, 현재 사회과학의 층"
    ],
    [
      "림버스",
      "단서",
      "워더링하이츠와 캐서린을 둘러싼 사건을 다루는 장과 중심 수감자는?",
      "6장 / 히스클리프",
      "5장 / 이스마엘",
      "7장 / 돈키호테"
    ],
    [
      "림버스",
      "순서",
      "지옥편 4~6장의 중심 수감자를 등장 순서대로 고르면?",
      "이상 / 이스마엘 / 히스클리프",
      "이스마엘 / 이상 / 히스클리프",
      "이상 / 히스클리프 / 이스마엘"
    ]
  ],
  [
    [
      "도시",
      "복합",
      "도서관 축출 당시의 조율자·응시자·처형자를 직책 순서대로 고르면?",
      "제나 / 루다 / 바랄",
      "루다 / 제나 / 바랄",
      "제나 / 바랄 / 루다"
    ],
    [
      "도시",
      "복합",
      "특이점 관련 문서 중 엔케팔린 생산, 승객 현상 복구, 시간 조작을 순서대로 분류하면?",
      "L사 / W사 / T사",
      "L사 / T사 / W사",
      "W사 / L사 / T사"
    ],
    [
      "인물",
      "복합",
      "붉은안개, 검은침묵, 푸른잔향의 실제 칭호 보유자 이름을 순서대로 고르면?",
      "칼리 / 안젤리카 / 아르갈리아",
      "칼리 / 롤랑 / 아르갈리아",
      "아르갈리아 / 안젤리카 / 칼리"
    ],
    [
      "인물",
      "판별",
      "도서관의 지정사서 중 생전 머리의 조율자였던 인물과 과거 붉은안개였던 인물을 순서대로 고르면?",
      "비나 / 게부라",
      "게부라 / 비나",
      "호크마 / 게부라"
    ],
    [
      "로보토미",
      "복합",
      "상층 정보팀·교육팀과 하층 기록팀의 담당 세피라를 순서대로 고르면?",
      "예소드 / 호드 / 호크마",
      "호드 / 예소드 / 호크마",
      "예소드 / 호드 / 비나"
    ],
    [
      "로보토미",
      "순서",
      "위험 등급을 낮은 순서부터 바르게 나열한 것은?",
      "ZAYIN → TETH → HE → WAW → ALEPH",
      "TETH → ZAYIN → HE → WAW → ALEPH",
      "ZAYIN → HE → TETH → WAW → ALEPH"
    ],
    [
      "라오루",
      "복합",
      "L사의 교육팀·안전팀·복지팀 세피라가 도서관에서 담당하는 층은 각각?",
      "문학 / 예술 / 사회과학",
      "예술 / 문학 / 사회과학",
      "문학 / 사회과학 / 예술"
    ],
    [
      "라오루",
      "순서",
      "세 작품의 주요 사건을 세계관 시간순으로 정리한 것은?",
      "L사 본사 사건 → 도서관 접대 → LCB의 황금가지 회수",
      "도서관 접대 → L사 본사 사건 → LCB의 황금가지 회수",
      "LCB의 황금가지 회수 → L사 본사 사건 → 도서관 접대"
    ],
    [
      "림버스",
      "복합",
      "지옥편 1장, 3장, 5장에서 중심이 되는 수감자 순서는?",
      "그레고르 / 싱클레어 / 이스마엘",
      "로쟈 / 싱클레어 / 이스마엘",
      "그레고르 / 이상 / 히스클리프"
    ],
    [
      "림버스",
      "오류",
      "지옥편 7~9장의 중심 수감자 순서에 관한 기록 중 오류가 없는 것은?",
      "돈키호테 / 홍루 / 료슈",
      "홍루 / 돈키호테 / 료슈",
      "돈키호테 / 료슈 / 홍루"
    ]
  ]
];
  function surveyQuestions(){
    const topics=searchShuffle(quizTopics.slice()), usedFormats=new Set();
    return quizBank.map((tier,i)=>{
      const candidates=tier.filter(row=>row[0]===topics[i]);
      const unused=candidates.filter(row=>!usedFormats.has(row[1]));
      const [topic,format,prompt,answer,...wrong]=pick(unused.length?unused:candidates);
      usedFormats.add(format);
      return [quizStories[topic],prompt,answer,...wrong];
    });
  }

  const relics = [
    {id:"mjolnir", name:"묠니르", slot:"weapon", kind:"blunt", power:30, look:{v:0,len:.86,metal:"#7396bc",glow:"#8fcfff"},
      origin:"짧은 자루에 쇠머리를 올린 망치", minFit:45, seals:0, model3d:true, d:"짧은 자루 끝에 무딘 쇠머리를 달았다. 옆면을 도려낸 홈을 따라 파란 불꽃이 번쩍인다.",
      effect:"약공·보통·강공 적중 진동 1/3/5. 명중 시 다음 턴 전류. 전류가 있는 턴에는 상대의 모든 코인 위력이 0이 된다. 턴 종료 시 전류가 정전기 1로 바뀐다. 정전기 3에서 전류를 다시 부여하면 방어 무시 고정 피해 45를 주고 둘 다 지운다."},
    {id:"dainsleif",name:"다인슬레이프",slot:"weapon",kind:"blade",power:30,look:{v:0,len:1.12,metal:"#9a5059",glow:"#aa1436"},
      origin:"검집까지 붉게 물든 마검",minFit:20,seals:1,model3d:true,d:"쇠테를 두른 검집에는 옻칠보다 짙은 자국이 밴다. 날을 뽑으면 코등이까지 이어지는 골에서 붉은 빛이 비친다.",
      effect:"약공·보통·강공 적중 출혈 1/3/5. 명중 시 광혈 1. 출혈 상한 90, 턴 종료 시 자신에게 출혈 2, 자신의 출혈 10당 피해 +2. 광혈 3마다 현재 출혈의 절반만큼 회복하고 실제 회복량의 절반만큼 상대에게 출혈 피해. 한 겹 봉인 시 수치 절반."},
    {id:"magicbullet",name:"마탄",slot:"weapon",kind:"gun",power:30,look:{v:2,len:1.12,metal:"#a02939",glow:"#f7c257"},
      origin:"붉은 개머리판과 금빛 총신의 장총",minFit:30,fitLabel:"보통",seals:0,model3d:true,d:"짧고 가느다란 붉은 개머리판에 금빛 총신이 길게 뻗어 있다. 약실 안쪽에는 일곱 칸이 같은 간격으로 새겨져 있다.",
      effect:"약공·보통·강공 적중 화상 1/2/3, 마탄 소모 없음. 전투 시작 시 7발 자동 장전. 마탄 격발만 탄 소모, 1~3발 기본 피해·정신력 소모 없음, 4~6발 최종 피해 +15/+22/+30, 7발째 적과 자신에게 최대 체력 피해."},
    {id:"gjallarhorn",name:"갈라르호른",slot:"acc",minFit:20,seals:0, art:"horn",
      origin:"두 겹의 금속 고리를 둘러 맨 뿔피리",d:"입구가 넓게 벌어진 흰 뿔에 청동 고리를 씌웠다. 불면 소리가 손에 쥔 사람보다 먼저 먼 곳에 닿는다.",
      effect:"전투 시작 시 일행 전원에게 보호막 8, 전투 정신력 +5."},
    {id:"ikutama",name:"생옥",slot:"acc",minFit:30,seals:0,art:"bead",
      origin:"붉은 끈으로 꿴 연녹색 구슬",d:"오래된 목걸이 한가운데 작은 옥알이 달려 있다. 한 손으로 쥐면 몸에 아직 맥이 뛰는 자리부터 따뜻해진다.",
      effect:"장착 중 치명적인 피해·즉사와 환상체에 의한 치명적 실종에서 살아남는다. 발동할 때마다 현재 근력·민첩·재주·의지가 각각 5% 감소한다."},
    {id:"laevateinn",name:"레바테인",slot:"weapon",kind:"long",power:30,look:{v:0,len:1.06,metal:"#a84c39",glow:"#ff852b"},
      origin:"가장자리가 불그스름하게 달아오른 외날검",minFit:30,seals:2,model3d:true,d:"날을 아래로 향하게 들어도 재가 자루 쪽으로 날아오른다. 불씨가 지나간 자리에는 옅은 금이 남는다.",effect:"약공·보통·강공 적중 화상 1/3/5. 강공 3회 명중마다 봉인 1겹 해제. 풀린 봉인 1겹당 명중 화상 +3·최종 피해 +3. 원본을 든 선봉은 턴 종료 시 자신과 적에게 화상 7. 원본 고유 기술 수르트의 검."},
    {id:"gungnir",name:"궁니르",slot:"weapon",kind:"spear",power:30,look:{v:0,len:1.12,metal:"#ab9c75",glow:"#efda9f"},
      origin:"검은 자루에 금빛 창날을 단 작살",minFit:35,seals:1,model3d:true,d:"검은 자루에 금속 띠가 감겨 있다. 창끝이 한번 박히면 다시 맞을 때마다 벌 날개처럼 떨리는 소리가 난다.",effect:"약공·보통·강공 명중 시 진동 1/3/6. 원본 고유 기술은 진동 10과 금호봉을 남긴다. 금호봉은 다음 진동 부여 공격에 진동을 최대 10 소모해 광란으로 전환한다. 공격 합 앞면 확률 +8%p, 명중 고정 피해 4."},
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
      for(const [index,question] of surveyQuestions().entries()){
        const [story,prompt,answer,...wrong] = question;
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
    if(member.hp<=0)clearMuspel(member);
    if(member.hp>0||!life(member.f,notes))return false;
    member.hp=1;
    member.death=null;
    return true;
  }
  const newWeapon=id=>["relic-laevateinn","relic-magicbullet","relic-mjolnir","relic-dainsleif","relic-gungnir"].includes(id);
  function basicKeyword(weapon,slot){
    if(!Number.isInteger(slot)||slot<0||slot>2)return null;
    const rules={"relic-laevateinn":["burn",1,3,5],"relic-magicbullet":["burn",1,2,3],"relic-mjolnir":["tremor",1,3,5],"relic-dainsleif":["bleed",1,3,5],"relic-gungnir":["tremor",1,3,6]};
    const rule=rules[weapon?.id];
    return rule?{id:rule[0],v:rule[slot+1]}:null;
  }
  function clearMuspel(target){
    if(!target?.muspelFire)return;
    delete target.muspelFire;
    target.burn=Math.min(keywordCap("burn",target),target.burn||0);
  }
  function shot(member) {
    if((member.magicBulletRound||0)>=7)return 0;
    return member.magicBulletRound=(member.magicBulletRound||0)+1;
  }
  const magicBonus=round=>[0,0,0,0,15,22,30,0][round]||0;
  function hit(weapon,me,foe,turn,notes,action={}) {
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
      case "relic-laevateinn": {
        if(action.slot===2&&weapon.seal>0){
          me.laevateinnHits=(me.laevateinnHits||0)+1;
          if(me.laevateinnHits>=3){
            const R=relics.find(r=>r.id==="laevateinn"),seal=weapon.seal-1;
            Object.assign(weapon,relicItem(R,{id:weapon.bound,name:weapon.boundName},seal));
            if(seal===0)weapon.sealFree=true;
            me.spec=weaponSpecOf(weapon);me.laevateinnHits=0;
            notes.push(seal===0?"레바테인 — 마지막 봉인 해제 · 원본":"레바테인 — 봉인 1겹 해제");
          }else notes.push(`봉인 해제 ${me.laevateinnHits}/3`);
        }
        if(action.tech==="r_laevateinn"){
          me.muspelFire=foe.muspelFire=true;
          notes.push("수르트의 검 — 양측 무스펠의 불 부여");
        }
        const bonus=3*(2-(weapon.seal||0));
        if(bonus){keywordAdd(foe,"burn",bonus);notes.push(`봉인 해제 보정 — 화상 +${bonus} · 최종 피해 +${bonus}`);}
        return bonus;
      }
      case "relic-gungnir": notes.push("궁니르 · 방어 무시 피해 4");return 4;
    }
    return 0;
  }
  function endTurn(foe,party,turn,notes,active) {
    if(active?.hp>0&&foe.hp>0){const w=wGear(active.f);if(w?.id==="relic-laevateinn"&&!w.seal){keywordAdd(active,"burn",7);keywordAdd(foe,"burn",7);notes.push("레바테인 원본 — 자신과 적 화상 +7");}}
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
  return {relics,state,villageRequest,post,survey,discoveryChance,equipped,life,preserve,newWeapon,basicKeyword,clearMuspel,shot,magicBonus,hit,endTurn,accessoryArt,foreground};
})();
