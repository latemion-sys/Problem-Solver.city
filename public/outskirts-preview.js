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
  // 난이도 목표(기존 문항 대비): 2.5 / 3 / 3.5 / 4 / 5. 문항별 복합 조건과 오답 근접도를 높인다.
  const quizBank=[
  [
    [
      "도시",
      "상황",
      "경호·암살·정보 조사 중 정보 조사와 암살을 각각 전문으로 하는 협회는?",
      "세븐 / 시",
      "시 / 세븐",
      "츠바이 / 시",
      "세븐 / 츠바이"
    ],
    [
      "도시",
      "연결",
      "공명 굽쇠와 워프 열차의 관련 날개를 순서대로 고르면?",
      "U사 / W사",
      "W사 / U사",
      "T사 / W사",
      "U사 / T사"
    ],
    [
      "인물",
      "관계",
      "푸른잔향의 여동생과 그 여동생의 남편을 차례로 고르면?",
      "안젤리카 / 롤랑",
      "앤젤라 / 롤랑",
      "안젤리카 / 베르길리우스",
      "카르멘 / 아르갈리아"
    ],
    [
      "인물",
      "단서",
      "머리의 조율자 출신 지정사서와 붉은안개 출신 지정사서를 순서대로 고르면?",
      "비나 / 게부라",
      "게부라 / 비나",
      "호크마 / 게부라",
      "비나 / 헤세드"
    ],
    [
      "로보토미",
      "연결",
      "작업 성공률과 이동·공격 속도를 담당하는 가치관을 차례로 고르면?",
      "절제 / 정의",
      "정의 / 절제",
      "지혜 / 정의",
      "절제 / 용기"
    ],
    [
      "로보토미",
      "분류",
      "L사 교육팀과 안전팀의 세피라는 각각 누구인가?",
      "호드 / 네짜흐",
      "네짜흐 / 호드",
      "예소드 / 네짜흐",
      "호드 / 말쿠트"
    ],
    [
      "라오루",
      "연결",
      "문학의 층과 예술의 층 지정사서를 순서대로 고르면?",
      "호드 / 네짜흐",
      "네짜흐 / 호드",
      "말쿠트 / 네짜흐",
      "호드 / 예소드"
    ],
    [
      "라오루",
      "상황",
      "손님의 책을 얻은 뒤 다른 손님을 부르는 절차와 사서의 기본 피해 내성을 정하는 책장은?",
      "초대장 발송 / 핵심 책장",
      "책 연소 / 전투 책장",
      "초대장 발송 / 환상체 책장",
      "핵심 책장 귀속 / 전투 책장"
    ],
    [
      "림버스",
      "순서",
      "지옥편 4장과 6장의 중심 수감자를 순서대로 고르면?",
      "이상 / 히스클리프",
      "이스마엘 / 히스클리프",
      "이상 / 이스마엘",
      "싱클레어 / 히스클리프"
    ],
    [
      "림버스",
      "상황",
      "파열 위력 9, 횟수 4인 적에게 6회 적중했다. 도중에 파열을 새로 부여하지 않았다면 파열 피해는?",
      "36",
      "54",
      "45",
      "27"
    ]
  ],
  [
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
      "로보토미",
      "계산",
      "최대 체력 120, 현재 체력 100인 직원이 RED 19와 PALE 25를 받는다. 두 내성 배율은 1.0이고 PALE은 최대 체력의 백분율이라면 남는 체력은?",
      "51",
      "56",
      "61",
      "46"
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
    ],
    [
      "림버스",
      "계산",
      "파열 위력 8, 횟수 2에서 첫 타격 후 위력 5·횟수 2를 추가한다. 이후 세 번 더 적중하고 다른 변화가 없다면 총 파열 피해는?",
      "47",
      "52",
      "39",
      "34"
    ]
  ],
  [
    [
      "도시",
      "복합",
      "도서관 축출 당시 파견된 조율자·응시자·처형자와 워프 열차 관련 날개를 순서대로 고르면?",
      "제나 / 루다 / 바랄 / W사",
      "루다 / 제나 / 바랄 / W사",
      "제나 / 바랄 / 루다 / W사",
      "제나 / 루다 / 바랄 / T사",
      "바랄 / 루다 / 제나 / W사"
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
      "인물",
      "단서",
      "검은침묵의 오빠와 남편, 붉은안개의 L사 담당 부서, 조율자 출신 지정사서의 도서관 층을 순서대로 고르면?",
      "아르갈리아 / 롤랑 / 징계팀 / 철학",
      "아르갈리아 / 롤랑 / 추출팀 / 철학",
      "롤랑 / 아르갈리아 / 징계팀 / 철학",
      "아르갈리아 / 롤랑 / 징계팀 / 종교",
      "베르길리우스 / 롤랑 / 징계팀 / 철학"
    ],
    [
      "로보토미",
      "계산",
      "최대 체력 160, 현재 체력 145인 직원이 RED 28(내성 0.5), PALE 25(내성 0.8)를 연달아 받는다. PALE은 최대 체력의 백분율이다. 남는 체력은?",
      "99",
      "111",
      "91",
      "113",
      "85"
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
    ],
    [
      "림버스",
      "계산",
      "파열 위력 12·횟수 3인 적에게 두 번 적중한 뒤 위력 4·횟수 2를 추가한다. 이후 네 번 적중했다면 전체 파열 피해와 마지막 횟수는?",
      "72 / 0",
      "88 / 0",
      "72 / 1",
      "56 / 0",
      "60 / 1"
    ]
  ],
  [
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
      "도시",
      "연결",
      "서류 A~F가 차례로 시간 거래, 공명 굽쇠, 엔케팔린 생산, 워프 열차, 재해 등급 관리, 암살 전문 의뢰를 다룬다. C→A→F→B→E→D 순으로 읽을 때 관련 기관의 배열은?",
      "L사 / T사 / 시 / U사 / 하나 / W사",
      "L사 / T사 / 세븐 / U사 / 하나 / W사",
      "L사 / W사 / 시 / U사 / 하나 / T사",
      "L사 / T사 / 시 / W사 / 하나 / U사",
      "L사 / T사 / 시 / U사 / 츠바이 / W사"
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
      "계산",
      "최대 체력 200, 현재 체력 170. RED 36(0.5), PALE 20(1.2)을 받은 뒤 체력 15 회복, 다시 RED 25(0.8), PALE 10(0.5)을 받았다. PALE은 최대 체력 기준 백분율이다. 남는 체력은?",
      "89",
      "99",
      "79",
      "109",
      "92"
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
    ],
    [
      "림버스",
      "계산",
      "파열 위력 11·횟수 3에서 두 번 적중, 위력 6·횟수 1 추가, 한 번 적중, 횟수 3 추가, 네 번 적중한다. 도중 횟수가 0이 되면 위력도 사라진다. 총 파열 피해는?",
      "107",
      "90",
      "124",
      "96",
      "112"
    ]
  ],
  [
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
      "계산",
      "최대 체력 240, 현재 193. RED 35(0.6), PALE 15(0.5), RED 24(1.5)를 받은 후 체력 19 회복. 이어 PALE 25(0.8), RED 18(0.5)를 받았다. PALE은 최대 체력 백분율이다. 최종 체력과 받은 피해 총합은?",
      "80 / 132",
      "80 / 113",
      "99 / 113",
      "71 / 141",
      "89 / 123"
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
    ],
    [
      "림버스",
      "계산",
      "파열 위력 14·횟수 2에서 두 번 적중한다. 위력 9·횟수 3을 새로 부여하고 한 번 적중, 위력 7·횟수 1 추가 후 두 번 적중, 위력 3·횟수 2 추가 후 네 번 적중한다. 횟수가 0이면 위력도 사라질 때 총 파열 피해는?",
      "126",
      "145",
      "110",
      "119",
      "154"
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
    {id:"gjallarhorn",name:"갈라르호른",slot:"acc",minFit:20,seals:0, art:"horn",model3d:true,
      origin:"두 겹의 금속 고리를 둘러 맨 뿔피리",d:"입구가 넓게 벌어진 흰 뿔에 청동 고리를 씌웠다. 불면 소리가 손에 쥔 사람보다 먼저 먼 곳에 닿는다.",
      effect:"전투 시작 시 일행 전원에게 보호막 8, 전투 정신력 +5."},
    {id:"ikutama",name:"생옥",slot:"acc",minFit:30,seals:0,art:"bead",model3d:true,
      origin:"붉은 끈으로 꿴 연녹색 구슬",d:"오래된 목걸이 한가운데 작은 옥알이 달려 있다. 한 손으로 쥐면 몸에 아직 맥이 뛰는 자리부터 따뜻해진다.",
      effect:"장착 중 치명적인 피해·즉사와 환상체에 의한 치명적 실종에서 살아남는다. 발동할 때마다 현재 근력·민첩·재주·의지가 각각 5% 감소한다."},
    {id:"laevateinn",name:"레바테인",slot:"weapon",kind:"long",power:30,look:{v:0,len:1.06,metal:"#a84c39",glow:"#ff852b"},
      origin:"가장자리가 불그스름하게 달아오른 외날검",minFit:30,seals:2,model3d:true,d:"날을 아래로 향하게 들어도 재가 자루 쪽으로 날아오른다. 불씨가 지나간 자리에는 옅은 금이 남는다.",effect:"약공·보통·강공 적중 화상 1/3/5. 강공 3회 명중마다 봉인 1겹 해제. 풀린 봉인 1겹당 명중 화상 +3·최종 피해 +3. 원본을 든 선봉은 턴 종료 시 자신과 적에게 화상 7. 원본 고유 기술 수르트의 검."},
    {id:"gungnir",name:"궁니르",slot:"weapon",kind:"spear",power:30,look:{v:0,len:.85,metal:"#ab9c75",glow:"#efda9f"},
      origin:"검은 자루에 금빛 창날을 단 작살",minFit:35,seals:1,model3d:true,d:"검은 자루에 금속 띠가 감겨 있다. 창끝이 한번 박히면 다시 맞을 때마다 벌 날개처럼 떨리는 소리가 난다.",effect:"약공·보통·강공 명중 시 진동 1/3/6. 원본 고유 기술은 진동 10과 금호봉을 남긴다. 금호봉은 다음 진동 부여 공격에 진동을 최대 10 소모해 광란으로 전환한다. 공격 합 앞면 확률 +8%p, 명중 고정 피해 4."},
    {id:"odinseye",name:"오딘의 눈 · 예지안",slot:"acc",minFit:35,seals:0,art:"eye",model3d:true,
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
        const picked=await modal("외곽 미발견 유적",`<small>조사 ${index+1}/5</small><p>${esc(story)}</p><p><b>${esc(prompt)}</b></p>`,choices,false,root=>{
          foreground(root);
          if(choices.length>=4)root.classList.add("outskirts-many-choices");
        });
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
