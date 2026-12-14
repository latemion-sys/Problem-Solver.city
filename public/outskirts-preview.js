/* 외곽 미발견 유적. 미리보기에서만 불러온다. */
const Outskirts = (() => {
  const village = [
    [8, "약 상자를 든 귀갓길", "호위", ["str","agi"], "약을 받아 돌아가는 주민을 도시 외벽 바깥의 합류 지점까지 호위한다.", "접수대에 놓인 약 상자에는 환자 이름이 셋이나 적혀 있었다. “해 지기 전에 저기까지만 데려다주십시오. 그 다음부터는 우리 애들이 마중 나올 겁니다.”"],
    [7, "끊어진 식수관", "수색", ["agi","tec"], "폐자재에 파묻힌 공동 식수관의 분기점을 찾는다.", "사내는 대강 그린 배관도를 펼쳤다. 종이 끝에 그려진 세모는 집이 아니라 모두가 물을 길어 가는 곳이라고 했다."],
    [5, "경계의 짐수레", "일반", ["str"], "마을에서 보낸 짐수레를 가로막는 약탈꾼을 제압한다.", "“고철은 줄 테니 바퀴만 달라고 했는데, 그것도 싫답니다. 수레가 없으면 이번 겨울에 땔감도 못 실어요.”"],
    [3, "돌무더기 아래의 연락책", "수색", ["agi","tec"], "무너진 외벽 아래에서 마을과 도시를 오가던 연락책을 찾아낸다.", "의뢰인은 연락책이 마지막으로 남긴 종이를 꺼냈다. 주소 대신 돌에 난 자국을 그려 둔 쪽지였다. “길을 잃을 사람이 아닙니다. 길이 없어진 거예요.”"],
  ];
  // 유적 수호자의 네 문답과 스무고개. 공식 작품에 등장한 대상만 사용한다.
  const quizTopics=["도시","인물","로보토미","라오루","림버스"];
  const quizStories={
    "도시":"“도시의 법을 안다고 했느냐. 그렇다면 답해 보아라.”",
    "인물":"“이름만 외워 온 것인지, 그들이 무엇을 했는지 아는 것인지 보겠다.”",
    "로보토미":"“사라진 날개 아래에서 무슨 일이 있었는지 알고 있느냐?”",
    "라오루":"“책 속에 남은 이름과 그 행적을 구분해 보아라.”",
    "림버스":"“그 버스가 어디를 지나 무엇을 마주했는지 말해 보아라.”"
  };
  const quizBank=[
  [
    [
      "도시",
      "법칙",
      "도시의 3개 계열 기관을 가리키는 머리·눈·발톱에 대응하는 날개는 순서대로?",
      "A사 / B사 / C사",
      "A사 / C사 / B사",
      "B사 / A사 / C사",
      "C사 / B사 / A사"
    ],
    [
      "인물",
      "관계",
      "도서관에서 책이 된 지령의 전달자와 리우 협회 남부 1과 부장을 순서대로 일컬으면?",
      "얀 / 샤오",
      "샤오 / 얀",
      "얀 / 로웰",
      "로웰 / 샤오"
    ],
    [
      "로보토미",
      "식별",
      "환상체 O-02-62와 O-06-20의 이름을 순서대로 고르면?",
      "심판 새 / 아무 것도 없는",
      "큰 새 / 아무 것도 없는",
      "심판 새 / 종말새",
      "종말새 / 아무 것도 없는",
      "징벌 새 / 심판 새"
    ],
    [
      "라오루",
      "접대",
      "도서관의 종교·철학·언어의 층에서 각각 전작의 어느 부서를 담당한 세피라가 지정사서로 있는가?",
      "기록 / 추출 / 징계",
      "추출 / 기록 / 징계",
      "기록 / 징계 / 추출",
      "징계 / 추출 / 기록"
    ],
    [
      "림버스",
      "사건",
      "칼프 마을에서 이단심문관과 충돌한 장의 중심 수감자와 사건에 얽힌 날개는?",
      "싱클레어 / N사",
      "싱클레어 / K사",
      "로쟈 / N사",
      "그레고르 / G사"
    ],
    [
      "도시",
      "연결",
      "공명 굽쇠, 시간 거래, 워프 열차, 엔케팔린 생산을 각각 담당한 날개의 순서는?",
      "U / T / W / L",
      "U / W / T / L",
      "T / U / W / L",
      "U / T / L / W"
    ],
    [
      "도시",
      "오류",
      "두 협회와 전문 업무를 연결한 다음 표 중 두 쌍이 모두 틀린 것은?",
      "츠바이 — 정보 조사, 세븐 — 경호",
      "츠바이 — 경호, 시 — 암살",
      "세븐 — 정보 조사, 시 — 암살",
      "하나 — 해결사 급수 관리, 츠바이 — 경호"
    ],
    [
      "인물",
      "연결",
      "보라눈물·노란작살·붉은시선·푸른잔향의 본명을 순서대로 고르면?",
      "이오리 / 베스파 / 베르길리우스 / 아르갈리아",
      "베스파 / 이오리 / 베르길리우스 / 아르갈리아",
      "이오리 / 베르길리우스 / 베스파 / 아르갈리아",
      "이오리 / 베스파 / 아르갈리아 / 베르길리우스"
    ],
    [
      "인물",
      "관계",
      "푸른잔향, 그의 여동생, 여동생의 남편, 붉은안개의 본명을 그 순서대로 고르면?",
      "아르갈리아 / 안젤리카 / 롤랑 / 칼리",
      "아르갈리아 / 앤젤라 / 롤랑 / 칼리",
      "아르갈리아 / 안젤리카 / 칼리 / 롤랑",
      "베르길리우스 / 안젤리카 / 롤랑 / 칼리"
    ],
    [
      "로보토미",
      "분류",
      "직원의 체력·정신력·작업 성공률·공격 속도를 키우는 작업을 순서대로 고르면?",
      "본능 / 통찰 / 애착 / 억압",
      "본능 / 애착 / 통찰 / 억압",
      "통찰 / 본능 / 애착 / 억압",
      "본능 / 통찰 / 억압 / 애착"
    ],
    [
      "라오루",
      "연결",
      "L사 정보팀·교육팀·징계팀·추출팀의 세피라가 도서관에서 맡는 층을 순서대로 고르면?",
      "기술과학 / 문학 / 언어 / 철학",
      "기술과학 / 예술 / 언어 / 철학",
      "문학 / 기술과학 / 언어 / 철학",
      "기술과학 / 문학 / 철학 / 언어"
    ],
    [
      "라오루",
      "판별",
      "지정사서와 층의 연결이 세 쌍 모두 맞는 것은?",
      "티페리트—자연과학 / 헤세드—사회과학 / 호크마—종교",
      "티페리트—사회과학 / 헤세드—자연과학 / 호크마—종교",
      "티페리트—자연과학 / 헤세드—종교 / 호크마—사회과학",
      "티페리트—자연과학 / 비나—종교 / 호크마—철학"
    ],
    [
      "림버스",
      "순서",
      "지옥편 2장·4장·6장·8장의 중심 수감자는?",
      "로쟈 / 이상 / 히스클리프 / 홍루",
      "로쟈 / 이스마엘 / 히스클리프 / 홍루",
      "싱클레어 / 이상 / 히스클리프 / 홍루",
      "로쟈 / 이상 / 돈키호테 / 홍루"
    ]
  ],
  [
    [
      "도시",
      "사건",
      "구 L사가 날개의 자리를 잃은 전쟁과 신 L사가 몰락한 사건의 이름을 시간 순으로 고르면?",
      "연기 전쟁 / 백야, 흑주",
      "백야, 흑주 / 연기 전쟁",
      "연기 전쟁 / 피아니스트 사건",
      "피아니스트 사건 / 백야, 흑주"
    ],
    [
      "인물",
      "소속",
      "잔향악단 소속 혈귀와 생각톱니의 교주를 순서대로 고르면?",
      "엘레나 / 에일린",
      "에일린 / 엘레나",
      "타냐 / 에일린",
      "엘레나 / 플루토"
    ],
    [
      "로보토미",
      "환상체",
      "종말새 제압에 필요한 세 알을 원래 새와 연결한 것 중 모두 맞는 것은?",
      "긴 팔—심판 새 / 큰 눈—큰 새 / 작은 부리—징벌 새",
      "긴 팔—큰 새 / 큰 눈—심판 새 / 작은 부리—징벌 새",
      "긴 팔—심판 새 / 큰 눈—징벌 새 / 작은 부리—큰 새",
      "긴 팔—징벌 새 / 큰 눈—큰 새 / 작은 부리—심판 새"
    ],
    [
      "라오루",
      "접대",
      "쐐기 사무소 대표와 새벽 사무소 대표의 이름을 각각 고르면?",
      "오스카 / 살바도르",
      "살바도르 / 오스카",
      "필립 / 살바도르",
      "오스카 / 필립",
      "로웰 / 살바도르"
    ],
    [
      "림버스",
      "사건",
      "지옥편 4장과 6장의 주요 배경을 순서대로 고르면?",
      "K사 연구소 / 워더링하이츠",
      "칼프 마을 / 워더링하이츠",
      "K사 연구소 / 라만차랜드",
      "대호수 / 워더링하이츠"
    ],
    [
      "도시",
      "판별",
      "경호·암살·정보 조사에 관련된 협회, 해결사 급수를 관리하는 협회를 차례로 쓰고 시간 거래 관련 날개를 덧붙인 것은?",
      "츠바이 / 시 / 세븐 / 하나 / T사",
      "츠바이 / 세븐 / 시 / 하나 / T사",
      "츠바이 / 시 / 하나 / 세븐 / T사",
      "츠바이 / 시 / 세븐 / 하나 / W사",
      "시 / 츠바이 / 세븐 / 하나 / T사"
    ],
    [
      "인물",
      "오류",
      "다섯 특색의 연결 중 정확히 한 쌍만 잘못된 줄은?",
      "이오리—보라눈물 / 베스파—노란작살 / 칼리—붉은안개 / 아르갈리아—붉은시선 / 안젤리카—검은침묵",
      "이오리—보라눈물 / 베스파—노란작살 / 칼리—붉은안개 / 아르갈리아—푸른잔향 / 안젤리카—검은침묵",
      "이오리—노란작살 / 베스파—보라눈물 / 칼리—붉은안개 / 아르갈리아—푸른잔향 / 안젤리카—검은침묵",
      "이오리—보라눈물 / 베스파—붉은안개 / 칼리—노란작살 / 아르갈리아—푸른잔향 / 안젤리카—검은침묵",
      "이오리—보라눈물 / 베스파—노란작살 / 칼리—푸른잔향 / 아르갈리아—붉은안개 / 안젤리카—검은침묵"
    ],
    [
      "로보토미",
      "연결",
      "본능·통찰·애착·억압의 가치관과 위험 등급 HE 바로 위 등급을 순서대로 고르면?",
      "용기 / 지혜 / 절제 / 정의 / WAW",
      "용기 / 절제 / 지혜 / 정의 / WAW",
      "용기 / 지혜 / 정의 / 절제 / WAW",
      "용기 / 지혜 / 절제 / 정의 / TETH",
      "지혜 / 용기 / 절제 / 정의 / WAW"
    ],
    [
      "라오루",
      "복합",
      "L사의 지휘·정보·교육·안전·복지팀 세피라가 도서관에서 맡는 층을 순서대로 나열한 것은?",
      "역사 / 기술과학 / 문학 / 예술 / 사회과학",
      "역사 / 문학 / 기술과학 / 예술 / 사회과학",
      "역사 / 기술과학 / 예술 / 문학 / 사회과학",
      "역사 / 기술과학 / 문학 / 예술 / 자연과학",
      "기술과학 / 역사 / 문학 / 예술 / 사회과학"
    ],
    [
      "라오루",
      "오류",
      "다음 중 세피라의 과거 부서와 현재 담당 층을 모두 올바르게 연결한 줄은?",
      "호크마—기록팀—종교 / 비나—추출팀—철학 / 게부라—징계팀—언어",
      "호크마—추출팀—종교 / 비나—기록팀—철학 / 게부라—징계팀—언어",
      "호크마—기록팀—철학 / 비나—추출팀—종교 / 게부라—징계팀—언어",
      "호크마—기록팀—종교 / 비나—추출팀—언어 / 게부라—징계팀—철학",
      "호크마—기록팀—종교 / 비나—징계팀—철학 / 게부라—추출팀—언어"
    ],
    [
      "림버스",
      "순서",
      "지옥편 1장부터 5장까지의 중심 수감자 중 짝수 장을 먼저(오름차순), 홀수 장을 나중에(내림차순) 적으면?",
      "로쟈 / 이상 / 이스마엘 / 싱클레어 / 그레고르",
      "이상 / 로쟈 / 이스마엘 / 싱클레어 / 그레고르",
      "로쟈 / 이상 / 그레고르 / 싱클레어 / 이스마엘",
      "로쟈 / 싱클레어 / 이스마엘 / 이상 / 그레고르",
      "로쟈 / 이상 / 이스마엘 / 그레고르 / 싱클레어"
    ]
  ],
  [
    [
      "도시",
      "연표",
      "백야, 흑주 이후 공식적으로 처음 관측된 뒤틀림이 일어난 구역과 이름을 함께 고르면?",
      "9구 / 피아니스트",
      "12구 / 피아니스트",
      "9구 / 고요한 오케스트라",
      "12구 / 고요한 오케스트라",
      "23구 / 피아니스트"
    ],
    [
      "인물",
      "역할",
      "도서관을 외곽으로 내쫓으러 온 머리의 인물 가운데 응시자와 처형자는 누구인가?",
      "루다 / 바랄",
      "바랄 / 루다",
      "제나 / 바랄",
      "루다 / 제나",
      "제나 / 루다"
    ],
    [
      "로보토미",
      "복합",
      "세 새 가운데 가장 낮은 위험 등급을 가진 개체와 가장 높은 위험 등급을 가진 합체 개체를 순서대로 고르면?",
      "징벌 새 / 종말새",
      "큰 새 / 종말새",
      "심판 새 / 종말새",
      "징벌 새 / 백야",
      "심판 새 / 백야"
    ],
    [
      "라오루",
      "접대",
      "종말새와 백야가 각각 등장하는 완전개방의 층은?",
      "철학 / 종교",
      "종교 / 철학",
      "철학 / 사회과학",
      "언어 / 종교",
      "자연과학 / 철학"
    ],
    [
      "림버스",
      "순서",
      "칼프 마을, K사 연구소, 워더링하이츠, 라만차랜드에 대응하는 중심 수감자를 순서대로 고르면?",
      "싱클레어 / 이상 / 히스클리프 / 돈키호테",
      "싱클레어 / 이상 / 홍루 / 돈키호테",
      "로쟈 / 이상 / 히스클리프 / 돈키호테",
      "싱클레어 / 이스마엘 / 히스클리프 / 돈키호테",
      "싱클레어 / 이상 / 히스클리프 / 홍루"
    ],
    [
      "도시",
      "판별",
      "의뢰 분류표에 ① 츠바이—경호 ② 시—정보 조사 ③ 세븐—암살 ④ 하나—급수 관리 ⑤ U사—공명 굽쇠 ⑥ T사—워프 열차가 적혀 있다. 잘못된 항목만 고르면?",
      "②·③·⑥",
      "②·⑤·⑥",
      "③·④·⑥",
      "①·③·⑥",
      "②·③·⑤"
    ],
    [
      "인물",
      "오류",
      "① 칼리—붉은안개—징계팀 ② 아르갈리아—푸른잔향—롤랑의 형 ③ 안젤리카—검은침묵—롤랑의 배우자 ④ 비나—조율자 출신—종교의 층 ⑤ 이오리—보라눈물 ⑥ 베스파—붉은시선. 틀린 항목만 고르면?",
      "②·④·⑥",
      "②·③·⑥",
      "①·④·⑥",
      "②·④·⑤",
      "③·④·⑥"
    ],
    [
      "인물",
      "복합",
      "특색 칼리, 검은침묵의 오빠, 노란작살, 보라눈물, 붉은시선을 각각 A~E라 한다. 이 중 D→B→E→A→C 순으로 본명을 나열한 것은?",
      "이오리 / 아르갈리아 / 베르길리우스 / 칼리 / 베스파",
      "이오리 / 롤랑 / 베르길리우스 / 칼리 / 베스파",
      "이오리 / 아르갈리아 / 베스파 / 칼리 / 베르길리우스",
      "베스파 / 아르갈리아 / 베르길리우스 / 칼리 / 이오리",
      "이오리 / 아르갈리아 / 베르길리우스 / 안젤리카 / 베스파"
    ],
    [
      "로보토미",
      "판별",
      "① 본능—용기 ② 통찰—절제 ③ 애착—지혜 ④ 억압—정의 ⑤ 정보팀—예소드 ⑥ 기록팀—비나 ⑦ 추출팀—호크마. 잘못된 연결만 모두 고르면?",
      "②·③·⑥·⑦",
      "②·④·⑥·⑦",
      "②·③·⑤·⑦",
      "①·③·⑥·⑦",
      "②·③·⑤·⑥"
    ],
    [
      "라오루",
      "연결",
      "L사 안전팀, 추출팀, 지휘팀, 기록팀, 징계팀의 세피라를 도서관에서 담당하는 층으로 바꾼 뒤 세 번째와 다섯 번째를 서로 바꾸면?",
      "예술 / 철학 / 언어 / 종교 / 역사",
      "예술 / 종교 / 언어 / 철학 / 역사",
      "문학 / 철학 / 언어 / 종교 / 역사",
      "예술 / 철학 / 역사 / 종교 / 언어",
      "예술 / 철학 / 언어 / 역사 / 종교"
    ],
    [
      "라오루",
      "판별",
      "다음 대조표 중 ① 교육팀—호드—문학 ② 정보팀—예소드—예술 ③ 복지팀—헤세드—사회과학 ④ 기록팀—비나—종교 ⑤ 추출팀—비나—철학 ⑥ 징계팀—게부라—언어. 부서·이름·층이 모두 맞는 항목만 고르면?",
      "①·③·⑤·⑥",
      "①·②·⑤·⑥",
      "①·③·④·⑥",
      "②·③·⑤·⑥",
      "①·③·④·⑤"
    ],
    [
      "림버스",
      "순서",
      "지옥편 3장·8장·5장·1장·7장·4장의 중심 수감자를 주어진 순서대로 고르면?",
      "싱클레어 / 홍루 / 이스마엘 / 그레고르 / 돈키호테 / 이상",
      "싱클레어 / 돈키호테 / 이스마엘 / 그레고르 / 홍루 / 이상",
      "싱클레어 / 홍루 / 이상 / 그레고르 / 돈키호테 / 이스마엘",
      "로쟈 / 홍루 / 이스마엘 / 그레고르 / 돈키호테 / 이상",
      "싱클레어 / 홍루 / 이스마엘 / 로쟈 / 돈키호테 / 이상"
    ]
  ],
  [
    [
      "도시",
      "복합",
      "연기 전쟁 이후 날개가 된 회사, 백야·흑주 이후 그 회사의 본사 자리에 생긴 시설, 그 시설을 축출한 세력의 순서는?",
      "로보토미 코퍼레이션 / 도서관 / 머리",
      "로보토미 코퍼레이션 / 도서관 / 하나 협회",
      "구 L사 / 도서관 / 머리",
      "로보토미 코퍼레이션 / 검은 숲 / 머리",
      "구 L사 / 도서관 / 잔향악단"
    ],
    [
      "인물",
      "복합",
      "잔향악단에서 생각톱니를 이끈 사람, 혈귀, 새벽 사무소 출신 인물을 순서대로 고르면?",
      "에일린 / 엘레나 / 필립",
      "에일린 / 타냐 / 필립",
      "엘레나 / 에일린 / 필립",
      "에일린 / 엘레나 / 얀",
      "플루토 / 엘레나 / 필립"
    ],
    [
      "로보토미",
      "계산",
      "최대 체력 180, 현재 체력 160인 직원이 RED 32(내성 0.5), PALE 30(내성 0.8), RED 24(내성 1.5)를 차례대로 받는다. 이후 17 회복하고 PALE 10(내성 1.0)을 받는다. PALE은 최대 체력의 백분율이며 소수점을 버리지 않을 때 남은 체력은?",
      "63.8",
      "81.8",
      "59",
      "67.2",
      "45.8"
    ],
    [
      "라오루",
      "복합",
      "사무소 대표 오스카와 살바도르, 리우 남부 2과 부장 로웰, 검지 전달자 얀이 속했던 조직의 순서는?",
      "쐐기 / 새벽 / 리우 / 검지",
      "새벽 / 쐐기 / 리우 / 검지",
      "쐐기 / 새벽 / 검지 / 리우",
      "쐐기 / 지팡이 / 리우 / 검지",
      "쐐기 / 새벽 / 리우 / 엄지"
    ],
    [
      "림버스",
      "복합",
      "지옥편에서 칼프 마을과 K사 연구소, 대호수, 워더링하이츠를 방문한 장의 순서를 장 번호와 중심 수감자로 올바르게 적은 것은?",
      "3—싱클레어 / 4—이상 / 5—이스마엘 / 6—히스클리프",
      "3—싱클레어 / 4—이상 / 5—히스클리프 / 6—이스마엘",
      "3—로쟈 / 4—이상 / 5—이스마엘 / 6—히스클리프",
      "3—싱클레어 / 4—이스마엘 / 5—이상 / 6—히스클리프",
      "3—싱클레어 / 4—이상 / 5—이스마엘 / 6—돈키호테"
    ],
    [
      "도시",
      "복합",
      "서류 ① 시간 거래—T사 ② 공명 굽쇠—W사 ③ 워프 열차—U사 ④ 엔케팔린—L사 ⑤ 암살—세븐 ⑥ 정보 조사—시 ⑦ 경호—츠바이 ⑧ 급수 관리—하나. 잘못 연결된 서류만 번호순으로 고치면?",
      "U사 / W사 / 시 / 세븐",
      "W사 / U사 / 시 / 세븐",
      "U사 / W사 / 세븐 / 시",
      "U사 / T사 / 시 / 하나",
      "T사 / W사 / 츠바이 / 세븐"
    ],
    [
      "도시",
      "오류",
      "조율자·응시자·처형자와 관련된 인물을 A~C, 정보 조사·암살·경호 전문 협회를 D~F라 한다. B와 E, A와 F, C와 D를 각각 한 쌍으로 묶은 올바른 배열은?",
      "루다—시 / 제나—츠바이 / 바랄—세븐",
      "루다—세븐 / 제나—츠바이 / 바랄—시",
      "바랄—시 / 제나—츠바이 / 루다—세븐",
      "루다—시 / 바랄—츠바이 / 제나—세븐",
      "루다—츠바이 / 제나—시 / 바랄—세븐"
    ],
    [
      "인물",
      "판별",
      "① 보라눈물—이오리 ② 노란작살—베르길리우스 ③ 푸른잔향—아르갈리아 ④ 붉은시선—베스파 ⑤ 검은침묵—안젤리카 ⑥ 붉은안개—칼리. 틀린 본명만 바로잡은 뒤 ④→⑤의 오빠→②→⑥→① 순으로 인물을 적으면?",
      "베르길리우스 / 아르갈리아 / 베스파 / 칼리 / 이오리",
      "베스파 / 아르갈리아 / 베르길리우스 / 칼리 / 이오리",
      "베르길리우스 / 롤랑 / 베스파 / 칼리 / 이오리",
      "베르길리우스 / 아르갈리아 / 베스파 / 이오리 / 칼리",
      "베르길리우스 / 아르갈리아 / 베스파 / 안젤리카 / 이오리"
    ],
    [
      "인물",
      "관계",
      "A는 검은침묵의 배우자, B는 A의 배우자의 오빠, C는 L사 징계팀을 맡았던 붉은안개의 본명, D는 조율자 출신 지정사서다. B의 특색명 / D의 층 / A의 이름 / C의 이름 / B의 여동생 순으로 고르면?",
      "푸른잔향 / 철학 / 롤랑 / 칼리 / 안젤리카",
      "푸른잔향 / 종교 / 롤랑 / 칼리 / 안젤리카",
      "붉은시선 / 철학 / 롤랑 / 칼리 / 안젤리카",
      "푸른잔향 / 철학 / 안젤리카 / 칼리 / 롤랑",
      "푸른잔향 / 철학 / 롤랑 / 게부라 / 안젤리카"
    ],
    [
      "로보토미",
      "복합",
      "① 애착—절제 ② 통찰—용기 ③ 본능—지혜 ④ 억압—정의 ⑤ 안전팀—호드 ⑥ 교육팀—네짜흐 ⑦ 징계팀—게부라 ⑧ 추출팀—호크마. 오류를 바로잡은 뒤 ③→⑧→②→⑤→⑥ 순으로 대응하는 가치관 또는 세피라를 적으면?",
      "용기 / 비나 / 지혜 / 네짜흐 / 호드",
      "지혜 / 비나 / 용기 / 네짜흐 / 호드",
      "용기 / 호크마 / 지혜 / 네짜흐 / 호드",
      "용기 / 비나 / 지혜 / 호드 / 네짜흐",
      "용기 / 비나 / 절제 / 네짜흐 / 호드"
    ],
    [
      "라오루",
      "복합",
      "L사에서 정보·교육·안전·징계·복지·추출·기록팀을 담당했던 세피라를 A~G라 한다. G→D→B→F→C→A→E 순서로 도서관의 담당 층을 배열하면?",
      "종교 / 언어 / 문학 / 철학 / 예술 / 기술과학 / 사회과학",
      "종교 / 언어 / 예술 / 철학 / 문학 / 기술과학 / 사회과학",
      "철학 / 언어 / 문학 / 종교 / 예술 / 기술과학 / 사회과학",
      "종교 / 철학 / 문학 / 언어 / 예술 / 기술과학 / 사회과학",
      "종교 / 언어 / 문학 / 철학 / 예술 / 사회과학 / 기술과학"
    ],
    [
      "라오루",
      "오류",
      "① 말쿠트—지휘—역사 ② 예소드—정보—기술과학 ③ 호드—안전—문학 ④ 네짜흐—교육—예술 ⑤ 게부라—추출—언어 ⑥ 헤세드—복지—사회과학 ⑦ 비나—징계—철학 ⑧ 호크마—기록—종교. 이름과 층은 맞으나 과거 부서가 틀린 항목의 부서만 번호순으로 고치면?",
      "교육 / 안전 / 징계 / 추출",
      "안전 / 교육 / 징계 / 추출",
      "교육 / 안전 / 추출 / 징계",
      "교육 / 정보 / 징계 / 기록",
      "지휘 / 안전 / 징계 / 추출"
    ],
    [
      "림버스",
      "판별",
      "지옥편 1~9장의 중심 수감자 명단 중 ① 그레고르 ② 로쟈 ③ 이상 ④ 싱클레어 ⑤ 이스마엘 ⑥ 히스클리프 ⑦ 홍루 ⑧ 돈키호테 ⑨ 료슈가 적혀 있다. 잘못 적힌 항목을 모두 고친 뒤 ⑧→③→⑦→④→⑨→② 순으로 읽으면?",
      "홍루 / 싱클레어 / 돈키호테 / 이상 / 료슈 / 로쟈",
      "돈키호테 / 싱클레어 / 홍루 / 이상 / 료슈 / 로쟈",
      "홍루 / 이상 / 돈키호테 / 싱클레어 / 료슈 / 로쟈",
      "홍루 / 싱클레어 / 돈키호테 / 이상 / 로쟈 / 료슈",
      "홍루 / 싱클레어 / 료슈 / 이상 / 돈키호테 / 로쟈"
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
  const riddleQuestions=[
  ["organization","조직입니까?"],
  ["finger","다섯 손가락 중 하나입니까?"],
  ["prescript","지령과 직접 관계합니까?"],
  ["researchFounder","영혼 치료 연구소를 설립한 인물입니까?"],
  ["female","여성 인물입니까?"],
  ["male","남성 인물입니까?"],
  ["fixer","해결사였거나 해결사입니까?"],
  ["arbiter","조율자 출신입니까?"],
  ["indexMember","검지 소속이었던 인물입니까?"],
  ["indexRelation","검지와 직접 관계합니까?"],
  ["researcher","연구원으로 활동했습니까?"],
  ["district","도시의 구역입니까?"],
  [
    "person",
    "인물입니까?"
  ],
  [
    "item",
    "물건이나 장비입니까?"
  ],
  [
    "event",
    "실제로 일어난 사건입니까?"
  ],
  [
    "place",
    "장소입니까?"
  ],
  [
    "lob",
    "로보토미 코퍼레이션의 작중 사건과 직접 관계합니까?"
  ],
  [
    "ruina",
    "도서관의 접대 또는 도서관 자체와 직접 관계합니까?"
  ],
  [
    "limbus",
    "림버스 컴퍼니의 본편 회수 임무와 직접 관계합니까?"
  ],
  [
    "ensemble",
    "잔향악단의 구성원입니까?"
  ],
  [
    "wing",
    "특이점 또는 날개의 지위와 직접 관련됩니까?"
  ],
  [
    "lcorp",
    "신 L사 또는 그 본사와 직접 관계합니까?"
  ],
  [
    "blood",
    "혈귀와 직접 관계합니까?"
  ],
  [
    "ego",
    "작중 인물의 E.G.O 발현 또는 환상체의 E.G.O 장비와 직접 관계합니까?"
  ],
  [
    "threebirds",
    "검은 숲의 세 새와 직접 관계합니까?"
  ],
  [
    "ncorp",
    "N사의 이단심문관과 직접 관계합니까?"
  ],
  [
    "kcorp",
    "K사의 연구 또는 회복 기술과 직접 관계합니까?"
  ],
  [
    "ucorp",
    "U사의 기술 또는 대호수와 직접 관계합니까?"
  ],
  [
    "head",
    "머리의 파견 또는 규제와 직접 관계합니까?"
  ],
  [
    "twelve",
    "12구 또는 그 둥지가 주요 배경입니까?"
  ],
  [
    "nine",
    "9구에서 발생한 뒤틀림이 직접 관련됩니까?"
  ],
  [
    "c3",
    "지옥편 3장의 중심 사건과 직접 관계합니까?"
  ],
  [
    "c4",
    "지옥편 4장의 중심 사건과 직접 관계합니까?"
  ],
  [
    "c5",
    "지옥편 5장의 중심 사건과 직접 관계합니까?"
  ],
  [
    "c6",
    "지옥편 6장의 중심 사건과 직접 관계합니까?"
  ],
  [
    "c7",
    "지옥편 7장의 중심 사건과 직접 관계합니까?"
  ],
  [
    "book",
    "도서관 입장이나 책의 획득에 쓰이는 물건입니까?"
  ],
  [
    "gear",
    "사람이 직접 착용하는 장비입니까?"
  ],
  [
    "smoke",
    "구 L사의 연기와 날개 교체에 직접 관계합니까?"
  ],
  [
    "light",
    "백야·흑주 때 도시를 비춘 빛과 직접 관계합니까?"
  ],
  [
    "distort",
    "뒤틀림의 발현이 핵심입니까?"
  ],
  [
    "church",
    "생각톱니와 직접 관계합니까?"
  ],
  [
    "liu",
    "리우 협회 소속 인물입니까?"
  ],
  [
    "index",
    "검지 소속 인물입니까?"
  ],
  [
    "needle",
    "새벽 사무소 소속이었던 인물입니까?"
  ],
  [
    "mansion",
    "저택이나 그 영지입니까?"
  ],
  [
    "park",
    "놀이공원입니까?"
  ],
  [
    "forest",
    "숲입니까?"
  ],
  [
    "village",
    "마을입니까?"
  ],
  [
    "healing",
    "신체를 회복시키는 용도의 물건입니까?"
  ],
  [
    "resonance",
    "분리된 것을 하나로 이어 주는 특이점의 물건입니까?"
  ],
  [
    "mirror",
    "다른 가능성의 세계를 관측하는 기술과 직접 관계합니까?"
  ],
  [
    "silence",
    "소리를 차단하는 장비와 직접 관계합니까?"
  ],
  [
    "sinner",
    "수감자의 신분이나 정체와 직접 관계합니까?"
  ],
  [
    "contract",
    "특정 계약서를 통해 타인을 구속하는 뒤틀림과 직접 관계합니까?"
  ],
  [
    "wolf",
    "늑대와 같은 외형의 뒤틀림입니까?"
  ],
  [
    "dawnLeader",
    "새벽 사무소의 대표였습니까?"
  ],
  [
    "wedgeLeader",
    "쐐기 사무소의 대표였습니까?"
  ],
  [
    "liuTwo",
    "리우 협회 남부 2과의 부장이었습니까?"
  ],
  [
    "hcorp",
    "홍원 또는 H사의 주요 사건에 직접 관계합니까?"
  ],
  [
    "c8",
    "지옥편 8장의 중심 사건과 직접 관계합니까?"
  ],
  [
    "twilight",
    "검은 숲의 세 새의 합체 개체에게서 얻는 장비입니까?"
  ],
  [
    "egolob",
    "로보토미 코퍼레이션에서 획득 가능한 환상체 장비입니까?"
  ],
  [
    "palegear",
    "천칭을 든 환상체로부터 추출한 장비입니까?"
  ],
  [
    "invitation",
    "도서관의 초대를 받아 이동하는 데 쓰입니까?"
  ],
  [
    "gcorp",
    "구 G사와 연기 전쟁에 직접 관련된 인물입니까?"
  ],
  [
    "music",
    "연주가 사건의 주요 소재입니까?"
  ],
  [
    "ocean",
    "물 위를 항해하는 선박입니까?"
  ],
  [
    "whale",
    "고래를 추적하는 선박입니까?"
  ]
];
  const riddleTargets=[
  ["카르멘",["person","lob","ruina","limbus","lcorp","light","researchFounder","female","researcher","distort"]],
  ["검지",["organization","ruina","finger","prescript","indexRelation"]],
  [
    "에일린",
    ["female",
      "person",
      "ruina",
      "ensemble",
      "church",
      "distort"
    ]
  ],
  [
    "엘레나",
    ["female",
      "person",
      "ruina",
      "ensemble",
      "blood"
    ]
  ],
  [
    "필립",
    ["male","fixer",
      "person",
      "ruina",
      "ensemble",
      "ego",
      "distort",
      "needle"
    ]
  ],
  [
    "얀",
    ["male","indexMember","indexRelation","prescript",
      "person",
      "ruina",
      "index",
      "distort"
    ]
  ],
  [
    "샤오",
    ["female","fixer",
      "person",
      "ruina",
      "ego",
      "liu"
    ]
  ],
  [
    "동백",
    ["female","researcher",
      "person",
      "limbus",
      "kcorp",
      "c4",
      "ego"
    ]
  ],
  [
    "동랑",
    ["male","researcher",
      "person",
      "limbus",
      "kcorp",
      "c4",
      "ego",
      "distort"
    ]
  ],
  [
    "비나",
    ["female","arbiter",
      "person",
      "lob",
      "ruina",
      "head",
      "lcorp"
    ]
  ],
  [
    "공명 굽쇠",
    [
      "item",
      "limbus",
      "wing",
      "ucorp",
      "c5",
      "resonance"
    ],
    [
      "공명굽쇠"
    ]
  ],
  [
    "K사 회복 앰플",
    [
      "item",
      "limbus",
      "wing",
      "kcorp",
      "c4",
      "healing",
      "c3"
    ],
    [
      "K사 앰플",
      "회복 앰플",
      "K사 혈청",
      "K사 회복 혈청"
    ]
  ],
  [
    "로시난테",
    [
      "item",
      "limbus",
      "blood",
      "gear",
      "c7",
      "sinner"
    ],
    [
      "로시난테 신발"
    ]
  ],
  [
    "검은침묵의 장갑",
    [
      "item",
      "ruina",
      "gear",
      "silence"
    ],
    [
      "검은침묵 장갑",
      "검은 침묵의 장갑"
    ]
  ],
  [
    "도서관 초대장",
    [
      "item",
      "ruina",
      "book",
      "invitation"
    ],
    [
      "초대장",
      "도서관의 초대장"
    ]
  ],
  [
    "거울 기술",
    [
      "item",
      "limbus",
      "c4",
      "mirror"
    ],
    [
      "거울",
      "거울 세계 관측 장치"
    ]
  ],
  [
    "황금가지",
    [
      "item",
      "limbus",
      "lcorp",
      "c3",
      "c4",
      "c5",
      "c6",
      "c7"
    ],
    [
      "황금 가지"
    ]
  ],
  [
    "연기 전쟁",
    [
      "event",
      "lob",
      "wing",
      "lcorp",
      "smoke"
    ],
    [
      "연기전쟁"
    ]
  ],
  [
    "백야, 흑주",
    [
      "event",
      "lob",
      "ruina",
      "wing",
      "lcorp",
      "twelve",
      "light"
    ],
    [
      "백야 흑주",
      "백야흑주"
    ]
  ],
  [
    "피아니스트 사건",
    [
      "event",
      "ruina",
      "nine",
      "distort",
      "music"
    ],
    [
      "피아니스트의 뒤틀림",
      "피아니스트"
    ]
  ],
  [
    "도서관 외곽 축출",
    [
      "event",
      "ruina",
      "head",
      "lcorp",
      "twelve"
    ],
    [
      "도서관 축출",
      "도서관 추방",
      "도서관 외곽 추방"
    ]
  ],
  [
    "종말새 출현",
    [
      "event",
      "lob",
      "threebirds",
      "lcorp"
    ],
    [
      "종말새 등장",
      "종말새 출현 사건",
      "종말새"
    ]
  ],
  [
    "칼프 마을 이단심문 사건",
    [
      "event",
      "limbus",
      "ncorp",
      "c3"
    ],
    [
      "칼프 마을 사건",
      "칼프 마을 학살",
      "칼프 마을 이단심문"
    ]
  ],
  [
    "검은 숲",
    [
      "place",
      "lob",
      "threebirds",
      "forest"
    ],
    [
      "검은숲"
    ]
  ],
  [
    "칼프 마을",
    [
      "place",
      "limbus",
      "ncorp",
      "c3",
      "village"
    ],
    [
      "칼프마을"
    ]
  ],
  [
    "워더링하이츠",
    [
      "place",
      "limbus",
      "c6",
      "mansion"
    ],
    [
      "워더링 하이츠",
      "워더링 하이츠 저택",
      "워더링하이츠 저택"
    ]
  ],
  [
    "라만차랜드",
    [
      "place",
      "limbus",
      "blood",
      "c7",
      "park"
    ],
    [
      "라 만차 랜드",
      "라만차 랜드"
    ]
  ],
  [
    "대호수",
    [
      "place",
      "limbus",
      "ucorp",
      "c5"
    ],
    [
      "대 호수"
    ]
  ],
  [
    "도서관",
    [
      "place",
      "ruina",
      "lcorp",
      "head",
      "twelve",
      "light"
    ],
    [
      "외곽의 도서관"
    ]
  ],
  [
    "플루토",
    ["male",
      "person",
      "ruina",
      "ensemble",
      "distort",
      "contract"
    ],
    [
      "어제의 약속"
    ]
  ],
  [
    "타냐",
    ["female",
      "person",
      "ruina",
      "ensemble",
      "distort",
      "wolf"
    ]
  ],
  [
    "살바도르",
    ["male","fixer",
      "person",
      "ruina",
      "needle",
      "dawnLeader"
    ]
  ],
  [
    "오스카",
    ["male","fixer",
      "person",
      "ruina",
      "wedgeLeader"
    ]
  ],
  [
    "로웰",
    ["male","fixer",
      "person",
      "ruina",
      "liu",
      "liuTwo"
    ]
  ],
  [
    "그레고르",
    ["male",
      "person",
      "limbus",
      "sinner",
      "gcorp"
    ]
  ],
  [
    "홍원",
    ["district",
      "place",
      "limbus",
      "hcorp",
      "c8"
    ],
    [
      "홍원생명공학그룹의 둥지",
      "홍원 둥지"
    ]
  ],
  [
    "황혼",
    [
      "item",
      "lob",
      "threebirds",
      "ego",
      "gear",
      "twilight",
      "egolob"
    ],
    [
      "황혼 에고",
      "황혼 E.G.O"
    ]
  ],
  [
    "유스티티아",
    [
      "item",
      "lob",
      "threebirds",
      "ego",
      "gear",
      "egolob",
      "palegear"
    ],
    [
      "유스티티아 에고",
      "유스티티아 E.G.O"
    ]
  ],
  [
    "피쿼드호",
    [
      "item",
      "limbus",
      "ucorp",
      "c5",
      "ocean",
      "whale"
    ],
    [
      "피쿼드",
      "피쿼드 호"
    ]
  ]
];

  // Guardian fact catalogue: independent properties and aliases, shared by every target.
  const extendedRiddlePatterns=[["abnormal","환상체(?:입니까|인가요|인가|이냐|이야|맞|가맞|입니|냐|아닙|아니|가아니)|환상체자체|환상체로분류"],["egoObject","(?:ego|에고)(?:장비|무기|방어구)?(?:입니까|인가요|인가|이냐|맞|아닙|아니)|에고그자체"],["egoManifest","(?:자신|스스로|고유|개인|독자|자력).*?(?:ego|에고)|(?:ego|에고).*?(?:발현|각성|개화)"],["zayin","zayin|자인"],["teth","teth|테트"],["he","(?:^|등급|위험도|환상체)he|he(?:급|등급|인가|입니까|위험)|헤등급|헤급"],["waw","waw|와우"],["aleph","aleph|알레프"],["red","(?:red|레드|적색|붉은색|신체).*?(?:피해|데미지|대미지)|(?:피해|데미지|대미지).*?(?:red|레드|적색)"],["white","(?:white|화이트|백색|정신).*?(?:피해|데미지|대미지)|(?:피해|데미지|대미지).*?(?:white|화이트|백색)"],["black","(?:black|블랙|흑색).*?(?:피해|데미지|대미지)|(?:피해|데미지|대미지).*?(?:black|블랙|흑색)"],["pale","(?:pale|페일|창백|영혼).*?(?:피해|데미지|대미지)|(?:피해|데미지|대미지).*?(?:pale|페일|창백)"],["escape","탈출|격리실.*(?:벗어나|나오)|격리.*위반"],["nonEscape","탈출하지않는|탈출불가"],["toolAbno","도구형|도구환상체"],["humanShape","인간형|사람형|사람(?:과|같은|처럼).*?(?:외형|모습)|인간(?:과|같은|처럼).*?(?:외형|모습)"],["animalShape","동물형|동물.*(?:외형|모습)"],["birdShape","새(?:의|같은|처럼|모양|형태|모습|입니까)|조류"],["dogShape","개(?:의|같은|처럼|모양|형태|모습|입니까)|강아지|반려견"],["plantShape","식물형|식물.*(?:외형|모습)|나무.*(?:형태|외형|모습)"],["machineShape","기계형|기계.*(?:외형|모습)|로봇.*(?:외형|모습)"],["weapon","(?:무기|병기)(?:입니까|인가요|인가|이냐|맞|아닙|아니)|공격용장비"],["armor","방어구|갑옷|보호복"],["gift","(?:ego|에고)?기프트"],["sword","검(?:의|을|형태|모양|입니까|인가)|칼(?:의|을|형태|모양|입니까|인가)|도검"],["gun","총기|총을|총의|총입니까|화기|사격"],["ranged","원거리|장거리공격"],["melee","근거리|근접"],["extraction","추출|제작.*환상체|환상체.*제작"],["core","세피라|세피로트"],["librarian","사서|지정사서"],["manager","관리자|관리직"],["ai","인공지능|안드로이드|ai(?:입니까|인가|와|에)|기계인간"],["color","특색|색을부여|색깔을부여"],["hana","하나협회"],["zwei","츠바이협회|쯔바이협회"],["shi","시협회"],["seven","세븐협회"],["devyat","데뱌트협회"],["association","협회(?:입니까|인가|이냐|소속|의|와)"],["thumb","엄지(?:와|의|에|랑|소속|관련|출신|입니까|인가)"],["middle","중지(?:와|의|에|랑|소속|관련|출신|입니까|인가)"],["ring","약지(?:와|의|에|랑|소속|관련|출신|입니까|인가)"],["swordOrg","검계"],["rats","쥐(?:조직|들)"],["syndicate","뒷골목조직|범죄조직|조직폭력배"],["office","사무소(?:소속|출신|대표|의|와|에|입니까|인가)"],["director","대표|소장|수장|단장"],["boss","부장|팀장"],["tcorp","t사|티사"],["wcorp","w사|더블유사|워프열차"],["rcorp","r사|알사|토끼팀"],["jcorp","j사|제이사"],["pcorp","p사|피사"],["fcorp","f사|에프사"],["scorp","s사|에스사"],["ycorp","y사|와이사"],["nest","둥지(?:입니까|인가|에서|에위치)"],["backstreet","뒷골목"],["outskirts","외곽"],["ruins","유적"],["lake","호수(?:입니까|인가|에위치)|물로이루"],["train","열차|기차"],["bus","버스"],["ship","선박|배(?:입니까|인가)"],["branch","지부|분점"],["lab","연구소|연구시설"],["time","시간(?:을|의|이|조작|가속|정지|여행|과)"],["space","공간(?:을|의|조작|이동|절단)"],["corpTech","특이점(?:입니까|인가|기술|자체)"],["goldBough","황금가지"],["mirrorWorld","거울세계|인격(?:을|의|추출)"],["limbusStaff","림버스컴퍼니.*(?:직원|소속|일원)|(?:직원|소속).*림버스컴퍼니"],["guide","안내자|가이드"],["driver","운전기사|운전수"],["clock","시계"],["amnesia","기억상실|기억을잃|기억이없"],["family","가문|가족"],["warVeteran","(?:연기전쟁|전쟁).*(?:참전|참가|군인)|참전용사"],["prosthetic","의체|신체개조|기계팔"],["claw","발톱(?:의|소속|입니까|인가|집행)"],["beholder","응시자"],["sweep","청소부"],["canto1","(?:제|지옥편)?1장|일장"],["canto2","(?:제|지옥편)?2장|이장"],["lunar","달|월광"],["fire","불꽃|화염|불을|불타"],["ice","얼음|빙결|차가운"],["electric","전기|전류|번개"],["bloodUse","피(?:를|의|로|가)|혈액"],["eyes","눈(?:이|을|의)|안구"],["wingsBody","날개(?:가|를|를가진|달린)|날개달"],["skeleton","해골|뼈|백골"],["cross","십자가|십자형"],["religion","종교|신앙|교단|사도"],["angel","천사"],["queen","여왕"],["king","왕(?:의|입니까|인가)|국왕"],["child","어린아이|어린이|아이(?:의|같은|입니까)|아동"],["clown","광대|삐에로"],["death","사망했|죽었|사망한|죽은인물"],["revive","부활|되살|소생"],["transform","변신|변형|형태.*변"],["copy","모방|복제|흉내"],["contain","격리|수용"],["energy","엔케팔린|에너지생산"],["work","작업(?:을|에|으로|시|과)"],["breach","진압|제압"],["birdApoc","종말새.*(?:합체|구성|결합)|(?:합체|구성|결합).*종말새"],["threeTogether","세.*(?:합체|결합)|합체.*세"],["scale","천칭|저울"],["lantern","등불|랜턴"],["punishment","처벌|벌을주|심판"],["sacrifice","희생|제물"],["apostle","사도"],["apple","사과"],["butterfly","나비"],["coffin","관(?:을|의|모양|형태)|장례|영안"],["star","별(?:의|모양|형태|입니까|인가)|별빛"],["mountain","산(?:의|모양|형태|입니까|인가)|시체더미"],["smile","웃는|미소|웃음"],["censorship","검열|모자이크"],["trainTicket","승차권|표를끊|열차표"],["clockTool","시계(?:형|모양|도구)"],["button","버튼|누르면"],["mirrorTool","거울(?:형|모양|도구)"],["portrait","초상화|그림액자"],["giftBox","선물상자"],["spider","거미"],["wolfShape","늑대(?:의|같은|처럼|모양|형태|모습|입니까)"],["fairy","요정"],["magicalGirl","마법소녀"],["snow","눈(?:의여왕|이내리)|눈보라"],["rose","장미"],["fungus","버섯|포자"],["shark","상어"],["whaleShape","고래(?:의|같은|처럼|모양|형태|모습|입니까)"],["lobEgo","로보토미.*(?:ego|에고).*장비|(?:ego|에고).*로보토미"],["limbusEgo","림버스.*(?:ego|에고)|(?:ego|에고).*림버스"],["ruinaEgo","도서관.*(?:ego|에고)|(?:ego|에고).*도서관"],["gold","금빛|황금색|금색"],["blackColor","검은색|흑색|검정"],["whiteColor","흰색|백색|하얀색"],["redColor","붉은색|빨간색|적색"]].map(([key,source])=>[key,new RegExp(source)]);
  const extendedRiddleTargets=[["아인","person male lob lcorp light researcher researchFounder manager",["A","에이"]],["안젤라","person female lob ruina lcorp light ai librarian"],["롤랑","person male ruina fixer librarian silence office family",["검은침묵의 롤랑"]],["게부라","person female lob ruina lcorp core librarian fixer color ego egoManifest sword",["칼리","붉은안개"]],["호크마","person male lob ruina lcorp core librarian researcher",["벤자민"]],["말쿠트","person female lob ruina lcorp core librarian",["엘리야"]],["예소드","person male lob ruina lcorp core librarian",["가브리엘"]],["호드","person female lob ruina lcorp core librarian",["미셸"]],["네짜흐","person male lob ruina lcorp core librarian",["지오반니"]],["티페리트","person lob ruina lcorp core librarian"],["헤세드","person male lob ruina lcorp core librarian",["다니엘"]],["케테르","place ruina"],["아르갈리아","person male ruina fixer color ensemble director family",["푸른잔향"]],["베르길리우스","person male limbus fixer color guide limbusStaff ego egoManifest",["붉은시선"]],["카론","person female limbus limbusStaff driver"],["단테","person limbus limbusStaff manager clock amnesia revive time"],["이상","person male limbus sinner limbusStaff researcher mirror mirrorWorld c4 ego egoManifest"],["파우스트","person female limbus sinner limbusStaff researcher mirror mirrorWorld ego egoManifest"],["돈키호테","person female limbus sinner limbusStaff blood c7 family ego egoManifest",["수감자 돈키호테","산초"]],["료슈","person female limbus sinner limbusStaff sword ego egoManifest"],["뫼르소","person male limbus sinner limbusStaff ego egoManifest"],["홍루","person male limbus sinner limbusStaff hcorp c8 family ego egoManifest"],["히스클리프","person male limbus sinner limbusStaff c6 mansion ego egoManifest"],["이스마엘","person female limbus sinner limbusStaff c5 ucorp ocean whale ego egoManifest"],["로쟈","person female limbus sinner limbusStaff canto2 ego egoManifest",["로디온"]],["싱클레어","person male limbus sinner limbusStaff ncorp c3 ego egoManifest"],["오티스","person female limbus sinner limbusStaff ego egoManifest"],["크로머","person female limbus ncorp c3 distort religion director"],["에이해브","person female limbus c5 ucorp ocean whale director ego egoManifest"],["캐서린","person female limbus c6 mansion mirrorWorld family"],["리카르도","person male limbus c5 middle syndicate"],["유진","person female ruina fixer shi association boss"],["월터","person male ruina fixer zwei association boss"],["엄지","organization ruina finger thumb syndicate"],["중지","organization limbus finger middle syndicate"],["약지","organization ruina limbus finger ring syndicate"],["하나 협회","organization ruina hana association fixer"],["시 협회","organization ruina shi association fixer"],["츠바이 협회","organization ruina zwei association fixer"],["리우 협회","organization ruina liu association fixer"],["W사","organization ruina limbus wing wcorp space corpTech"],["T사","organization limbus wing tcorp time corpTech"],["R사","organization ruina wing rcorp"],["K사","organization limbus wing kcorp"],["N사","organization limbus wing ncorp"],["머리","organization ruina head"],["메피스토펠레스","item limbus bus mirror mirrorWorld limbusStaff",["메피스토"]],["워프 열차","item ruina limbus wcorp train time space",["워프열차"]],["시간 징수","event limbus tcorp time"],["외곽","place outskirts ruina lob"],["뒷골목","place backstreet"],["둥지","place nest"],["구인회","organization limbus researcher mirror c4"],["종말새","abnormal lob ruina lcorp aleph escape black threebirds birdShape threeTogether birdApoc wingsBody eyes"],["큰 새","abnormal lob ruina lcorp waw escape threebirds birdShape birdApoc lantern eyes black",["큰새"]],["징벌새","abnormal lob ruina lcorp teth escape threebirds birdShape birdApoc punishment red",["징벌 새"]],["심판새","abnormal lob ruina lcorp waw escape threebirds birdShape birdApoc scale punishment pale",["심판 새"]],["백야","abnormal lob lcorp aleph escape angel wingsBody religion apostle transform pale",["백야 환상체"]],["역병 의사","abnormal lob lcorp zayin white nonEscape humanShape religion transform healing",["역병의사"]],["아무것도 없는","abnormal lob lcorp aleph escape red copy transform",["아무것도없는"]],["푸른 별","abnormal lob lcorp aleph escape white star religion"],["검열삭제","abnormal lob lcorp aleph escape black censorship",["검열 삭제"]],["웃는 시체들의 산","abnormal lob lcorp aleph escape black mountain smile transform",["웃는시체들의산"]],["단 한번의 악과 수백 가지의 선행","abnormal lob lcorp zayin white skeleton cross religion nonEscape",["한 죄와 수백 가지의 선행","한죄수선","단 한 번의 악과 수백 가지의 선행"]],["뽀대","abnormal lob lcorp teth escape red animalShape dogShape"],["버려진 살인마","abnormal lob lcorp teth escape red humanShape"],["거미봉오리","abnormal lob lcorp teth red spider nonEscape",[]],["요정의 축제","abnormal lob lcorp zayin red fairy nonEscape"],["불타버린 소녀","abnormal lob ruina lcorp teth escape red humanShape child fire"],["행복한 테디","abnormal lob lcorp he nonEscape white",["행복한 테디 베어"]],["죽은 나비들의 장례","abnormal lob ruina lcorp he escape white butterfly coffin gun",["죽은 나비들의 장례식"]],["미녀와 야수","abnormal lob lcorp teth nonEscape white transform"],["커다랗고 나쁠 늑대","abnormal lob ruina lcorp waw escape red wolfShape animalShape",["크고 나쁜 늑대"]],["붉은 두건의 용병","abnormal lob ruina lcorp waw escape red humanShape gun",["빨간 두건의 용병"]],["증오의 여왕","abnormal lob ruina lcorp waw escape black queen magicalGirl transform"],["절망의 기사","abnormal lob ruina lcorp waw escape white magicalGirl sword"],["탐욕의 왕","abnormal lob ruina lcorp waw escape red king magicalGirl transform"],["분노의 시종","abnormal lob ruina lcorp magicalGirl humanShape"],["마탄의 사수","abnormal lob ruina lcorp he black humanShape gun ranged nonEscape"],["노래하는 기계","abnormal lob lcorp he nonEscape music machineShape",[]],["눈의 여왕","abnormal lob ruina lcorp he white queen ice snow humanShape nonEscape"],["지혜를 구하는 허수아비","abnormal lob ruina lcorp he escape white humanShape"],["따뜻한 마음의 나무꾼","abnormal lob ruina lcorp he escape red machineShape"],["백설공주의 사과","abnormal lob ruina lcorp waw escape black apple plantShape"],["장미 표지판","abnormal limbus rose"],["열망하는 심장","abnormal lob lcorp teth toolAbno nonEscape"],["조정의 거울","abnormal lob lcorp zayin toolAbno mirrorTool nonEscape",[]],["거꾸로 가는 시계","abnormal lob lcorp waw toolAbno clockTool time nonEscape",[]],["다른 세계의 초상","abnormal lob lcorp he toolAbno portrait nonEscape",["다른 세계의 초상화"]],["지옥행 급행열차","abnormal lob lcorp waw toolAbno train trainTicket nonEscape"],["만지지마","abnormal lob lcorp zayin button nonEscape",["만지지 마"]],["실낙원","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction aleph pale angel wingsBody religion",["실낙원 에고"]],["미미크리","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction aleph red sword melee copy",["미미크리 에고"]],["푸른 흉터","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction waw red wolfShape",["푸른 흉터 에고"]],["엄숙한 애도","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction he gun ranged butterfly coffin",["엄숙한 애도 에고"]],["마탄","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction he waw black gun ranged",["마탄 에고"]],["참회","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction zayin white cross religion",["참회 에고"]],["눈물로 벼려낸 검","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction waw pale sword melee magicalGirl",["눈물로 벼려낸 검 에고"]],["사랑과 증오의 이름으로","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction waw magicalGirl",["사랑과 증오의 이름으로 에고"]],["별의 소리","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction aleph white star",["별의 소리 에고"]],["웃음","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction aleph black smile mountain",["웃음 에고"]],["검열삭제 장비","item ego egoObject egolob lobEgo lob lcorp gear weapon armor extraction aleph black censorship",["검열삭제 에고","검열삭제 E.G.O"]],["샤덴프로이데","abnormal lob lcorp he red escape eyes machineShape"],["녹아내리는 사랑","abnormal lob lcorp aleph black escape transform"],["검은 군단","abnormal lob lcorp aleph white escape"],["달의 울음","abnormal lob lcorp waw white lunar"],["기생수","abnormal lob lcorp waw white plantShape"],["어린 왕자","abnormal lob lcorp waw black fungus"],["여왕벌","abnormal lob lcorp waw red queen"],["꿈꾸는 해류","abnormal lob lcorp waw white escape shark"],["파고드는 천국","abnormal lob lcorp waw black escape eyes"],["래티씨아","abnormal lob lcorp he black child giftBox"],["은하수의 아이","abnormal lob lcorp he black nonEscape child star"],["부서져 가는 갑옷","abnormal lob lcorp teth red nonEscape armor"],["무엇이든 도와드립니다","abnormal lob lcorp he red escape machineShape"],["고기 초롱","abnormal lob lcorp teth white escape plantShape"],["우주 속의 조각","abnormal lob lcorp teth black escape star"],["미쳐버린 연구원의 수첩","abnormal lob lcorp he toolAbno nonEscape"],["살점 우상","abnormal lob lcorp waw toolAbno nonEscape"],["거목수액","abnormal lob lcorp he toolAbno nonEscape"],["3월 27일의 방공호","abnormal lob lcorp he toolAbno nonEscape"],["무엇이든 바꿔드립니다","abnormal lob lcorp zayin toolAbno nonEscape"],["붉은 흉터","item ego egoObject lobEgo egolob lob lcorp gear weapon armor extraction waw red gun"],["골드러시","item ego egoObject lobEgo egolob lob lcorp gear weapon armor extraction waw red melee gold"],["시선","item ego egoObject lobEgo egolob lob lcorp gear weapon armor extraction he red eyes"],["4번째 성냥불","item ego egoObject lobEgo egolob lob lcorp gear weapon armor extraction teth red fire",["네 번째 성냥불"]]].map(([name,tags,aliases])=>[name,tags.split(" "),aliases||[]]);
  const extendedRiddleFacts={"카르멘":"researchFounder lab death","검지":"syndicate","에일린":"religion director","엘레나":"bloodUse","필립":"egoManifest office fire","얀":"prescript","샤오":"egoManifest association boss fire","동백":"egoManifest lab","동랑":"egoManifest lab","비나":"core librarian","그레고르":"limbusStaff canto1 warVeteran prosthetic ego egoManifest","살바도르":"office director","오스카":"office director","로웰":"association boss","황혼":"egoObject lobEgo weapon armor extraction aleph sword melee wingsBody birdApoc","유스티티아":"egoObject lobEgo weapon armor extraction waw pale sword melee scale","공명 굽쇠":"corpTech","K사 회복 앰플":"corpTech","거울 기술":"mirrorWorld","황금가지":"goldBough gold","연기 전쟁":"warVeteran","도서관 외곽 축출":"outskirts","도서관":"outskirts","피쿼드호":"ship","대호수":"lake","홍원":"nest","라만차랜드":"family","워더링하이츠":"family","로시난테":"gear"};
  for(const target of riddleTargets){
    target[1]=[...new Set([...target[1],...(extendedRiddleFacts[target[0]]||"").split(" ").filter(Boolean)])];
    if(target[0]==="종말새 출현")target[2]=target[2].filter(x=>x!=="종말새");
    if(target[0]==="얀")target[1].push("indexMember");
    if(target[0]==="검지")target[1].push("prescript");
    if(target[0]==="황혼")target[1].push("red","white","black","pale");
    if(target[0]==="연기 전쟁")target[1]=target[1].filter(k=>k!=="warVeteran");
    if(target[0]==="비나")target[2]=[...(target[2]||[]),"가리온"];
  }
  riddleTargets.push(...extendedRiddleTargets);

  const normalizeAnswer=value=>String(value??"").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]/gu,"");
  function matchesRiddle(target,value){
    const normalized=normalizeAnswer(value);
    return !!normalized&&[target[0],...(target[2]||[])].some(answer=>normalizeAnswer(answer)===normalized);
  }
  function riddleAnswer(target,key){
    if(key==="indexMember"||key==="index")return target[1].includes("indexMember")||target[1].includes("index");
    if(key==="egoObject")return target[1].includes("egoObject");
    if(key==="nonEscape")return target[1].includes("nonEscape");
    if(key==="abnormal")return target[1].includes("abnormal");
    return target[1].includes(key);
  }

  // 자유 입력은 작품 설정을 정리한 속성으로 판정한다. 해석하지 못한 질문을 거짓으로 처리하지 않는다.
  const riddlePatterns=[
    ["lcorp",/(?:로보토미코퍼레이션|신l사|l사|엘사)(?:와|과|에|의|랑|하고|관련|연관|직접|소속|출신|이|가|는|를)/],
    ["lob",/로보토미(?:에|에서|의|작품|본편|등장|관련|연관)/],
    ["ruina",/라이브러리오브루이나|라오루|도서관/],
    ["limbus",/림버스컴퍼니|림버스|회수임무/],
    ["organization",/조직|단체|세력|집단/],
    ["finger",/다섯손가락|5개손가락|손가락(?:중|에|의|인가|입니까|이냐)/],
    ["researchFounder",/영혼치료연구소.*(?:설립|창립|세운|만든)|(?:설립|창립).*영혼치료연구소/],
    ["researcher",/연구원|연구자|과학자/],
    ["female",/여성|여자/],["male",/남성|남자/],
    ["fixer",/해결사/],["arbiter",/조율자/],
    ["indexMember",/검지.*(?:소속|조직원|전령|전달자|수행자|출신)/],
    ["indexRelation",/검지/],["prescript",/지령/],
    ["ensemble",/잔향악단/],["wing",/특이점|날개/],
    ["blood",/혈귀|흡혈귀/],["ego",/ego|에고/],
    ["threebirds",/세새|3마리새|종말새|검은숲.*새/],
    ["ncorp",/n사|엔사|이단심문/],["kcorp",/k사|케이사/],["ucorp",/u사|유사(?:와|의|에|가|는)|대호수/],
    ["head",/머리(?:의|와|에|가|는|랑)|응시자|처형자/],
    ["twelve",/12구|십이구/],["nine",/9구|구구/],
    ["c3",/(?:지옥편)?(?:제)?3장|칼프마을/],["c4",/(?:지옥편)?(?:제)?4장/],
    ["c5",/(?:지옥편)?(?:제)?5장/],["c6",/(?:지옥편)?(?:제)?6장/],["c7",/(?:지옥편)?(?:제)?7장/],["c8",/(?:지옥편)?(?:제)?8장/],
    ["book",/책(?:의|을|에|과|과정)|책획득/],["gear",/착용|입는장비|장착/],
    ["smoke",/연기전쟁|구l사/],["light",/백야흑주|빛의씨앗|도시를비춘빛/],
    ["distort",/뒤틀림|뒤틀렸|뒤틀린/],["church",/생각톱니/],
    ["liuTwo",/리우.*(?:2과|이과).*부장/],["liu",/리우협회|리우소속/],
    ["dawnLeader",/새벽사무소.*(?:대표|소장)/],["needle",/새벽사무소/],
    ["wedgeLeader",/쐐기사무소.*(?:대표|소장)/],
    ["mansion",/저택|영지/],["park",/놀이공원|유원지/],["forest",/숲/],["village",/마을/],
    ["healing",/회복시키|치료하는|회복용|회복기술|치유/],
    ["resonance",/공명굽쇠|분리된.*이어|합치는특이점/],
    ["mirror",/거울기술|거울세계|다른가능성/],["silence",/소리.*(?:차단|막)|검은침묵/],
    ["sinner",/수감자/],["contract",/계약서|계약.*구속/],["wolf",/늑대/],
    ["hcorp",/h사|홍원/],["twilight",/종말새.*(?:장비|추출)|합체개체.*장비/],
    ["egolob",/환상체.*(?:장비|에고|ego)/],["palegear",/천칭|심판새.*장비/],
    ["invitation",/초대장|초대를받아/],["gcorp",/g사|지사.*연기전쟁/],
    ["music",/연주|음악|피아니스트/],["whale",/고래.*(?:추적|사냥)/],["ocean",/선박|배입니까|항해/],
    ["district",/도시의구역|행정구역|둥지입니까/],
    ["person",/인물|사람|인간|캐릭터/],["item",/물건|장비|아이템|도구|사물|무기/],
    ["event",/사건|사고|전쟁/],["place",/장소|지역|시설|위치/]
  ];
  function interpretRiddleQuestion(value){
    const q=normalizeAnswer(value);
    if(!q||q.length>180||/[?？].+[?？]/.test(value))return null;
    // 정답을 직접 묻는 우회 질문과 열린 질문은 판정하지 않는다.
    if(/(?:정답|답|이름)(?:을|이|은|는|좀)?(?:알려|말해|뭐|무엇|가르쳐)|누구(?:인가|입니까|냐)|어디(?:인가|입니까|냐)|(?:무슨|어떤|몇명|몇개|몇살|왜|어떻게)/.test(q))return null;
    // Reject exact target guesses in the question box; names are submitted once, separately.
    if(riddleTargets.some(t=>[t[0],...(t[2]||[])].some(n=>{
      const name=normalizeAnswer(n);
      return name&&new RegExp("^"+name.replace(/[.*+?^$(){}|[\\]\\\\]/g,"\\const exact=riddleQuestions.find")+"(?:입니까|인가요|인가|이냐|이야|맞습니까|맞나요|맞아|아닙니까)$").test(q);
    })))return null;
    const exact=riddleQuestions.find(([,prompt])=>normalizeAnswer(prompt)===q);
    if(exact)return {key:exact[0],negative:false};
    if(!/(?:습니까|입니까|니까|나요|가요|인가|이냐|하냐|했냐|맞아|맞나|있어|이야|인가요|일까|맞지|아닌가|아니야|아니지|했어)$/.test(q)&&!/[?？]\s*$/.test(value))return null;
    // 'A 또는 B'처럼 여러 조건을 한꺼번에 묻는 문장은 재질문을 요청한다.
    if(/또는|혹은|그리고|동시에|둘다|아니면/.test(q))return null;
    if(/(?:소속|출신|직원|근무|입사)/.test(q)&&/(?:로보토미코퍼레이션|l사|엘사)/.test(q))return null;
    if(/(?:카르멘|검지)(?:인가|입니까|이냐|맞나|맞아|이야|맞습니까)$/.test(q))return null;
    const negative=/(?:아닙니까|아닌가요|아닌가|아니냐|아니야|아니지|아니었습니까|없습니까|없나요|없는가|없어|않습니까|않나요|않았습니까|않았나요|않는가|않았나|안했습니까|안했나요)$/.test(q);
    // 우선순위가 높은 복합 속성이 일반 분류어보다 앞선다.
    const special=[
      ["researchFounder",/영혼치료연구소.*(?:설립|창립|세운|만든)/],
      ["twilight",/종말새.*(?:장비|추출)|합체개체.*장비/],
      ["egolob",/환상체.*(?:장비|에고|ego)/],
      ["palegear",/심판새.*장비|천칭.*장비/],
      ["indexMember",/검지.*(?:소속|조직원|전령|전달자|수행자|출신)/],
      ["liuTwo",/리우.*(?:2과|이과).*부장/],
      ["dawnLeader",/새벽사무소.*(?:대표|소장)/],
      ["wedgeLeader",/쐐기사무소.*(?:대표|소장)/],
      ["smoke",/구l사|연기전쟁/],
      ["invitation",/도서관.*초대장/],
      ["silence",/검은침묵.*장갑|소리.*차단/],
      ["whale",/고래.*(?:추적|사냥)/]
    ];
    // Specific facts precede broad keywords (e.g. an E.G.O weapon is not a character).
    // Questions with unknown numeric conditions are not reduced to a broad category.
    if(/(?:cm|mm|kg|살|키가|나이가|몸무게|몇|이상|이하|초과|미만)/.test(q)&&!/(?:등급|손가락|[0-9]+구|[0-9]+장)/.test(q))return null;
    const high=extendedRiddlePatterns.filter(([key])=>["abnormal","egoObject","egoManifest","zayin","teth","he","waw","aleph","red","white","black","pale","toolAbno","humanShape","animalShape","birdShape","dogShape","plantShape","machineShape","weapon","armor","gift","lobEgo","limbusEgo","ruinaEgo"].includes(key));
    const precise=extendedRiddlePatterns.filter(([key])=>!high.some(([k])=>k===key));
    const directType=high.find(([key,pattern])=>["abnormal","egoObject"].includes(key)&&pattern.test(q));
    const negativeEscape=extendedRiddlePatterns.find(([key,pattern])=>key==="nonEscape"&&pattern.test(q));
    const match=directType||negativeEscape||special.find(([,pattern])=>pattern.test(q))||high.find(([,pattern])=>pattern.test(q))||precise.find(([,pattern])=>pattern.test(q))||riddlePatterns.find(([,pattern])=>pattern.test(q));
    return match?{key:match[0],negative:match[0]==="nonEscape"?false:negative}:null;
  }
  function answerRiddleQuestion(target,value){
    const parsed=interpretRiddleQuestion(value);
    if(!parsed)return null;
    // Unrecorded danger/damage/escape properties are unknown, not invented negatives.
    const keys=target[1];
    if(["escape","nonEscape"].includes(parsed.key)&&!keys.includes("abnormal"))return {key:parsed.key,negative:parsed.negative,yes:parsed.negative};
    if(["zayin","teth","he","waw","aleph"].includes(parsed.key)&&(keys.includes("abnormal")||keys.includes("egoObject"))&&!keys.some(k=>["zayin","teth","he","waw","aleph"].includes(k)))return null;
    if(["red","white","black","pale"].includes(parsed.key)&&(keys.includes("abnormal")||keys.includes("egoObject"))&&!keys.some(k=>["red","white","black","pale"].includes(k)))return null;
    if(["escape","nonEscape"].includes(parsed.key)&&keys.includes("abnormal")&&!keys.some(k=>["escape","nonEscape"].includes(k)))return null;
    const yes=riddleAnswer(target,parsed.key);
    return {key:parsed.key,negative:parsed.negative,yes:parsed.negative?!yes:yes};
  }

  const riddleChance=solved=>solved ? .04 : 0;
  async function guardianQuiz(game){
    let correct=0;
    for(const [index,question] of surveyQuestions().entries()){
      const [story,prompt,answer,...wrong]=question;
      const choices=searchShuffle([answer,...wrong]).map(t=>({t,v:t}));
      const picked=await modal("유적 수호자",`<small>문답 ${index+1}/4</small><p>${esc(story)}</p><p><b>${esc(prompt)}</b></p>`,choices,false,root=>{
        foreground(root);
        if(choices.length>=4)root.classList.add("outskirts-many-choices");
      });
      if(!picked||S!==game)return null;
      if(picked===answer)correct++;
    }
    return {chance:discoveryChance(correct),summary:`문답 ${correct}/4`};
  }
  async function guardianRiddle(game){
    const target=pick(riddleTargets), history=[], used=new Set();
    let notice="";
    const log=()=>history.length?`<details open><summary>지금까지의 문답 (${history.length})</summary><div style="max-height:220px;overflow:auto">${history.map(([q,a])=>`<div style="margin:.35em 0">${esc(q)} <b>${a?"그렇다.":"아니다."}</b></div>`).join("")}</div></details>`:"";
    while(history.length<20){
      let questionField;
      const selected=await modal("유적 수호자 · 스무고개",`<small>질문 ${history.length}/20 · 남은 질문 ${20-history.length}회 · 정답 기회 1회</small><p>“인물, 물건, 사건, 지역, 조직, 환상체, E.G.O. 무엇이든 될 수 있다. 네가 묻고 내가 답하겠다. 한 번에 하나씩 물어라.”</p>${log()}${notice?`<p role="status"><b>${esc(notice)}</b></p>`:""}<label for="outskirts-riddle-question">수호자에게 물을 질문</label><input id="outskirts-riddle-question" maxlength="180" autocomplete="off" style="width:100%;box-sizing:border-box" placeholder="질문을 직접 입력하세요.">`,[{t:"질문한다",v:"__ask",primary:true},{t:"정답을 말한다",v:"__guess"}],false,root=>{
        foreground(root);
        questionField=root.querySelector("#outskirts-riddle-question");
        const button=root.querySelector(".mf .primary");
        button.disabled=!questionField.value.trim();
        questionField.addEventListener("input",()=>{button.disabled=!questionField.value.trim();});
        questionField.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.isComposing&&!button.disabled){event.preventDefault();button.click();}});
        questionField.focus();
      });
      if(!selected||S!==game)return null;
      if(selected==="__guess")break;
      const question=questionField?.value.trim()||"";
      const answer=answerRiddleQuestion(target,question);
      if(!answer){notice="“그 물음에는 확실히 답할 수 없구나. 다른 말로 하나만 물어라.” (질문 횟수 유지)";continue;}
      if(used.has(answer.key)){notice="“이미 답한 물음이다.” (질문 횟수 유지)";continue;}
      used.add(answer.key);
      history.push([question,answer.yes]);
      notice=answer.yes?"그렇다.":"아니다.";
    }
    let field;
    const decision=await modal("유적 수호자 · 마지막 대답",`<p>“그 이름을 말해라. 기회는 한 번뿐이다.”</p>${log()}<label for="outskirts-riddle-answer">정답 (단답형)</label><input id="outskirts-riddle-answer" maxlength="100" autocomplete="off" style="width:100%" placeholder="인물, 물건, 사건, 지역, 조직, 환상체 또는 E.G.O의 이름">`,[{t:"정답 제출",v:"submit",primary:true},{t:"포기한다",v:"giveup"}],false,root=>{
      foreground(root);field=root.querySelector("#outskirts-riddle-answer");
      const button=root.querySelector(".mf .primary");
      button.disabled=true;
      field.addEventListener("input",()=>{button.disabled=!field.value.trim();});
      field.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.isComposing&&!button.disabled)button.click();});
      field.focus();
    });
    if(!decision||S!==game)return null;
    const solved=decision==="submit"&&matchesRiddle(target,field?.value);
    return {chance:riddleChance(solved),summary:`스무고개 ${history.length}/20 · ${solved?"정답":"실패"} · 정답: ${target[0]}`};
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
    {id:"gjallarhorn",name:"갈라르호른",slot:"acc",minFit:20,seals:0, art:"horn",model3d:true,
      origin:"두 겹의 금속 고리를 둘러 맨 뿔피리",d:"입구가 넓게 벌어진 흰 뿔에 청동 고리를 씌웠다. 불면 소리가 손에 쥔 사람보다 먼저 먼 곳에 닿는다.",
      effect:"전투 시작 시 일행 전원에게 보호막 8, 전투 정신력 +5."},
    {id:"ikutama",name:"생옥",slot:"acc",minFit:30,seals:0,art:"bead",model3d:true,
      origin:"붉은 끈으로 꿴 연녹색 구슬",d:"오래된 목걸이 한가운데 작은 옥알이 달려 있다. 한 손으로 쥐면 몸에 아직 맥이 뛰는 자리부터 따뜻해진다.",
      effect:"장착 중 치명적인 피해·즉사와 환상체에 의한 치명적 실종에서 살아남는다. 발동할 때마다 현재 근력·민첩·재주·의지가 각각 5% 감소한다."},
    {id:"laevateinn",name:"레바테인",slot:"weapon",kind:"long",power:30,look:{v:0,len:1.06,metal:"#a84c39",glow:"#ff852b"},
      origin:"가장자리가 불그스름하게 달아오른 외날검",minFit:30,seals:2,model3d:true,d:"날을 아래로 향하게 들어도 재가 자루 쪽으로 날아오른다. 불씨가 지나간 자리에는 옅은 금이 남는다.",effect:"약공·보통·강공 적중 화상 1/3/5. 강공 3회 명중마다 봉인 1겹 해제. 풀린 봉인 1겹당 명중 화상 +3·최종 피해 +3. 원본을 든 선봉은 턴 종료 시 적에게 화상 5, 자신과 모든 동료에게 각각 화상 2 부여. 원본 고유 기술 수르트의 검."},
    {id:"gungnir",name:"궁니르",slot:"weapon",kind:"spear",power:30,look:{v:0,len:.85,metal:"#ab9c75",glow:"#efda9f"},
      origin:"검은 자루에 금빛 창날을 단 작살",minFit:35,seals:1,model3d:true,d:"검은 자루에 금속 띠가 감겨 있다. 창끝이 한번 박히면 다시 맞을 때마다 벌 날개처럼 떨리는 소리가 난다.",effect:"약공·보통·강공 명중 시 진동 1/3/6 부여. 공격 합 앞면 확률 +8%p, 명중 고정 피해 4."},
    {id:"odinseye",name:"오딘의 눈 · 예지안",slot:"acc",minFit:35,seals:0,art:"eye",model3d:true,
      origin:"찰나의 움직임을 읽는 녹색 의안",d:"금속 테 안에 녹색 렌즈를 겹쳐 끼웠다. 오래 들여다보면 내부에서 조그만 구동음이 나고 눈알이 뜨거워진다.",effect:"위험 예고가 없는 턴에도 적의 기술명을 볼 수 있다. 첫 공격 합에서 기본 위력 +2."},
  ].map(r=>({...r,outskirts:true}));
  const state = game => game.outskirts ||= {visits:0, village:0};
  const unlocked = game => game.officeGrade != null && game.officeGrade<=1;
  const discoveryChance = correct => Math.min(4,Math.max(0,correct))/100;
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
      const mode=Math.random()<.5?"quiz":"riddle";
      const entered=await modal("외곽 미발견 유적",`<p>바닥에 박힌 철판을 밟자 맞은편 벽이 벌어졌다. 그 안에서 몸을 일으킨 수호자가 일행을 내려다보았다.</p><p>“이곳의 물건을 찾으러 왔느냐? 그렇다면 먼저 내 물음에 답해라. ${mode==="quiz"?"네 번 묻겠다.":"오늘은 네가 묻는 차례다."}”</p>`,[{t:"수호자의 시험을 받는다",v:true,primary:true}],false,foreground);
      if(!entered||S!==game)return;
      const result=mode==="quiz"?await guardianQuiz(game):await guardianRiddle(game);
      if(!result||S!==game)return;
      state(game).visits++;
      team.forEach(f=>{f.lastDispatch=game.day;});
      game.requests=game.requests.filter(x=>x!==q);
      delete teamSel[q.id];
      openQ=null;
      save();render();
      const chance=result.chance;
      const found=Math.random()<chance && await relicTry(team,{outskirts:true});
      if(!found)await modal("외곽 탐사 종료",`<p>수호자는 다시 자리에 앉았다. “오늘 너희가 가져갈 물건은 없다.”</p><p>유적 입구를 표시하고 마을로 돌아왔다.</p><small>${esc(result.summary)} · 발견 확률 ${Math.round(chance*100)}%</small>`,[{t:"확인",primary:true}],false,foreground);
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
    if(active?.hp>0&&foe.hp>0){const w=wGear(active.f);if(w?.id==="relic-laevateinn"&&!w.seal){for(const p of party){if(p.hp>0)keywordAdd(p,"burn",2);}keywordAdd(foe,"burn",5);notes.push("레바테인 원본 — 적 화상 +5 · 자신과 모든 생존 동료 화상 +2");}}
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
  return {relics,state,villageRequest,post,survey,discoveryChance,riddleChance,equipped,life,preserve,newWeapon,basicKeyword,clearMuspel,shot,magicBonus,hit,endTurn,accessoryArt,foreground};
})();
