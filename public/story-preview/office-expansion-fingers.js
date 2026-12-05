/* 미리보기 전용 사무소 운영 확장. 기존 저장 자료에 선택적 필드만 추가한다. */
const previewExpansion = (function officeExpansionFactory(){
  const disciplines={combat:"전투",escort:"경호",search:"수색",investigation:"조사",anomaly:"이상 현상"};
  const plans=[
    {id:"desk",name:"의뢰 접수실",cost:60000,grade:7,desc:"조사·수색 의뢰 보수 5% 가산",k:["search","investigation"],bonus:.05},
    {id:"locker",name:"현장 장비실",cost:140000,grade:6,desc:"전투·경호 의뢰 보수 5% 가산",k:["combat","escort"],bonus:.05},
    {id:"broker",name:"공방 거래처 계약",cost:320000,grade:5,desc:"일반 의뢰 보수 5% 가산",k:Object.keys(disciplines),bonus:.05},
    {id:"branch",name:"두 번째 의뢰 접수처",cost:800000,grade:3,desc:"일반 의뢰 보수 10% 가산",k:Object.keys(disciplines),bonus:.10}
  ];
  const personal=[
    {title:"반납하지 못한 열쇠",past:"폐업한 사무소 출신",goal:"옛 동료에게 맡겨 둔 물건을 돌려주고 싶다.",intro:"전에 일하던 사무소 건물에 새 세입자가 들어온대요. 제 책상 서랍에 동료가 맡긴 열쇠가 하나 있었는데, 주인이 이사 가기 전에 돌려주고 싶습니다.",jobs:[["옛 사무소 방문","폐업한 사무소의 짐을 정리하고 열쇠를 찾아 달라.","수색",["agi","tec"],"건물주"],["열쇠의 주인","열쇠의 주인이 일하는 운송 창고까지 동행한다.","호위",["str","agi"],"옛 사무소 직원"]],end:"열쇠를 받은 사람은 잠시 말이 없었다. 다음에 그 집에 들를 때는 먼저 전화를 해 달라고 했다.",fail:"짐은 다른 사람에게 넘어갔다. 동료는 건물주에게 연락처만 남기고 돌아왔다."},
    {title:"월급날",past:"공방 배달원 출신",goal:"전 직장의 밀린 임금을 받아 가족에게 보내고 싶다.",intro:"그만둔 공방에서 연락이 왔습니다. 마지막 달 월급을 찾아가라는데, 저 말고도 못 받은 사람이 여럿 있거든요. 다들 오면 문을 닫을까 봐 걱정입니다.",jobs:[["미지급 급여 조사","공방의 지급 명세와 실제 수령 내역을 대조한다.","일반",["tec"],"전직 배달원"],["급여 수령","임금을 지급하는 날 노동자들의 귀갓길을 지킨다.","호위",["str","agi"],"공방 직원들"]],end:"봉투를 받은 동료는 그 자리에서 돈을 세지 않았다. 우체국부터 다녀오겠다고 했다.",fail:"공방 주인은 나머지 지급일을 정하지 않았다. 동료는 빈 봉투를 접어 주머니에 넣었다."},
    {title:"다음 환자",past:"병원 보조원 출신",goal:"예전 근무지의 환자 한 명을 안전하게 옮기고 싶다.",intro:"병동에서 같이 일하던 분이 환자를 다른 병원에 옮겨야 한답니다. 돈을 떼일 수도 있다고 미리 말하더군요. 그분은 그런 부탁을 함부로 하는 사람이 아닙니다.",jobs:[["환자 이송","환자와 의료 담당자를 새 병원까지 호위한다.","호위",["str","agi"],"병동 직원"],["약품 인수","이송 환자에게 필요한 약품의 행방을 확인한다.","수색",["agi","tec"],"병원 약제실"]],end:"동료는 환자가 자는 것을 확인한 뒤 간호사에게 연락처를 적어 주었다. 이번에는 돈을 받았는지부터 물어보라며 웃었다.",fail:"이송 일정을 다시 잡아야 했다. 동료는 병원 연락이 올 때까지 전화기를 책상 위에 두었다."},
    {title:"보증인",past:"채무자의 보증을 섰던 해결사",goal:"채무를 둘러싼 오해를 풀고 싶다.",intro:"제 이름으로 온 독촉장인데 제가 빌린 돈은 아닙니다. 빌린 사람한테 직접 들으면 좋겠어요. 그 사람도 무슨 일이 있었는지 모르겠고요.",jobs:[["보증 계약 확인","채무 계약서의 서명과 이전 지급 내역을 조사한다.","일반",["tec"],"계약 중개인"],["채무자 소재 확인","계약 당사자를 찾아 면담할 수 있게 한다.","수색",["agi","tec"],"채권 중개인"]],end:"동료는 새로 받은 계약서에서 자기 이름을 두 번 확인했다. 다시는 남 대신 서명하지 않겠다고 했다.",fail:"계약 당사자와 만날 수 없었다. 다음 지급일까지 남은 날짜를 동료가 달력에 표시했다."},
    {title:"내 이름으로",past:"독립을 생각하는 해결사",goal:"언젠가 자기 명의의 의뢰를 받고 싶다.",intro:"제 앞으로 직접 들어온 의뢰가 있어요. 사무소 이름으로 받되 연락이랑 현장 판단은 제가 맡아 봐도 됩니까? 끝나고 보고는 제대로 하겠습니다.",jobs:[["첫 견적","상점의 야간 경비 계약 조건을 확인한다.","일반",["tec"],"상점주"],["내 이름의 계약","상점의 야간 운송을 호위한다.","호위",["str","agi"],"상점주"]],end:"의뢰인은 다음에도 같은 해결사에게 연락하겠다고 했다. 동료는 사무소 번호를 알려 주고 자신의 이름을 덧붙였다.",fail:"의뢰인은 다음 계약을 보류했다. 동료는 견적서의 잘못 적은 부분을 다시 써 왔다."},
    {title:"남겨 둔 상자",past:"운송 사무소 출신",goal:"옛 운송 동료의 분실품을 찾고 싶다.",intro:"운송 일을 할 때 제 대신 야간 근무를 해 준 사람이 있었어요. 그 사람이 잃어버린 짐을 찾는 의뢰를 냈더라고요. 그냥 넘어가기엔 좀 그렇습니다.",jobs:[["분실 화물 추적","화물 집하장에서 잘못 넘겨진 상자의 행방을 조사한다.","수색",["agi","tec"],"운송인"],["화물 인계","회수한 짐을 본래 수취인에게 전달한다.","호위",["str","agi"],"운송인"]],end:"옛 동료가 상자를 받아 들고 이번에는 밥을 사겠다고 했다. 돌아오는 길에 동료가 식당 이름을 알려 주었다.",fail:"운송인은 다른 짐부터 챙겨야 했다. 동료는 분실품의 사진을 사무소에 붙였다."}
  ];
  const legacyFactions={
    thumb:{name:"엄지",title:"수금일",day:12,grade:7,rule:"계급에 맞는 발언과 처신, 상납금 및 산하 조직의 보호 계약.",intro:"상인회장이 두 장의 영수증을 내민다. 한 장은 지난달에 낸 보호비, 다른 한 장은 오늘 엄지 산하 조직이 보내온 미납 통지다. 수금 담당자는 바뀌었지만 상점들은 그대로다.",stages:[
      {title:"두 장의 영수증",client:"상인회",line:"상인회장이 영수증을 내밀자 솔다토가 손을 들어 말을 막았다. 먼저 발언을 허락받으라는 뜻이었다. 영수증에 찍힌 도장은 엄지의 것이 맞지만, 수금 권한은 카포에게 확인해야 한다고 했다. 상인들은 새 담당자가 돈을 요구할 때까지 기다릴 수 없는 형편이다.",choices:[["원래 담당자와 지급 내역을 먼저 확인한다.","수색",["agi","tec"],"전임 수금 담당자를 찾아 영수증의 진위를 확인한다.","contract"],["상인 대표를 정식 접견 장소까지 모신다.","호위",["str","agi"],"상인 대표를 엄지 산하 조직의 접견 장소까지 호위한다.","people"]]},
      {title:"누구에게 허락받았나",client:"상인회 대리인",line:"돈을 받은 자는 담당 구역이 바뀐 뒤에도 예전 도장을 사용했다. 카포가 부하에게 허락한 것은 영수증 확인까지였다. 솔다토는 상인회가 따로 납부한 돈을 인정할 권한이 없다며 접견을 요청할 자료를 가져오라고 한다.",choices:[["상급자에게 올릴 자료를 작성한다.","일반",["tec"],"계약 날짜, 수령인, 권한을 확인할 자료를 정리한다.","contract"],["상인들의 물건을 임시 창고로 옮긴다.","호위",["str","agi"],"보호 여부가 결정될 때까지 상점의 화물을 호위한다.","people"]]},
      {title:"새 수금 담당자",client:"상인회",line:"카포의 지시로 새 수금 담당자가 나왔다. 상인회 대표에게는 발언할 차례가 주어졌다. 이전 계약이 인정되면 보호도 계속되지만, 허가받지 않은 자에게 낸 돈이라면 엄지는 미납으로 취급한다. 상인회는 영업을 이어 갈지, 이 구역을 떠날지 정해야 한다.",choices:[["새 담당자와 상인회 사이의 인계에 입회한다.","호위",["str","agi"],"상인 대표가 정식 지급 내역을 넘길 때까지 동행한다.","contract"],["이중 납부를 감당하지 못한 상점의 철수를 돕는다.","호위",["str","agi"],"보호 계약을 끝내는 상점의 짐을 다른 구역으로 옮긴다.","people"]]}
    ],end:["상인회는 수금 담당자를 확인한 다음에만 봉투를 건네기로 했다. 엄지가 허용한 계약 범위 안에서 상인들은 다시 장사를 시작한다.","상점 몇 곳이 문을 닫았다. 다른 구역에서 다시 장사를 시작한 상인은 사무소에 새 주소를 남겼다."],fail:"정식 접견이 취소되었다. 엄지의 보호 계약을 마음대로 바꿀 수 없다는 통지가 상인회에 도착했다."},
    index:{name:"검지",title:"세탁소의 화요일",day:18,grade:6,rule:"조직원의 개인 판단보다 지령을 우선한다. 전령은 전달하고 대행자는 불이행 처리를 맡는다.",intro:"세탁소 주인이 흰 종이를 펼쳐 놓았다. 화요일에 가게 문을 열지 말라는 내용이다. 다른 종이를 받은 손님은 같은 날 맡긴 옷을 찾아오라는 요구를 받았다. 누구도 지령의 이유를 설명해 주지 않는다.",stages:[
      {title:"문과 세탁물",client:"세탁소 주인",line:"전령은 주인의 종이와 손님의 종이를 각각 읽어 보더니 그대로 돌려주었다. 문을 열라는 구절이 없다는 말에도 아무 해석을 보태지 않았다. 자신은 지령을 전달할 뿐이라며 가게 앞을 떠났다. 손님에게 남은 것은 화요일 하루다.",choices:[["가게 안에 들어가지 않고 맡긴 옷의 위치를 조사한다.","수색",["agi","tec"],"세탁소 외부에서 세탁물 수령 내역을 확인한다.","contract"],["주인과 함께 문 앞을 지킨다.","호위",["str","agi"],"문을 열려는 사람을 막고 주인을 보호한다.","people"]]},
      {title:"수취인",client:"세탁소 손님",line:"손님은 종이를 다시 펼쳐 수령 장소가 적혀 있지 않음을 보여 준다. 세탁소 주인은 가게 문을 열지 말라는 자신의 지령 때문에 직접 옷을 건넬 수 없다고 한다. 전날 배달원에게 넘긴 짐이 있었다는 사실을 확인했지만 어느 집으로 갔는지는 모른다.",choices:[["이미 가게 밖으로 나온 세탁물을 찾는다.","수색",["agi","tec"],"배달원이 이전에 반출한 세탁물을 찾아 달라.","contract"],["두 수령인이 만나게 한다.","호위",["str","agi"],"주인과 손님을 안전한 장소까지 데려간다.","people"]]},
      {title:"영업 종료",client:"세탁소 관계자",line:"해가 저물어도 세탁소의 문은 닫혀 있다. 손님은 옷을 찾아오라는 지령에 시간 외의 조건이 있는지 거듭 읽는다. 대행자가 나타난다면 선의로 문을 열어 주었다는 설명은 통하지 않을 것이다. 두 사람을 돕는 일과 지령을 바꾸는 일은 구별해야 한다.",choices:[["지령에 없는 행동을 덧붙이지 않고 수령을 돕는다.","일반",["tec"],"문을 열지 않고 약속된 물건을 인계할 방법을 확인한다.","contract"],["이행하지 못한 경우를 대비해 주민을 대피시킨다.","호위",["str","agi"],"세탁소 주변 주민을 현장에서 철수시킨다.","people"]]}
    ],end:["화요일이 지나고 세탁소는 다시 문을 열었다. 손님은 옷을 가져갔지만, 지령의 까닭을 아는 사람은 없었다.","주인은 가게를 비웠다. 다음 지령이 어디로 갈지 사무소는 알 수 없다. 대피한 이들은 다른 곳에서 밤을 보냈다."],fail:"지령을 이행하지 못했다는 이야기가 돌았다. 사무소에 의뢰했던 사람은 이후 연락을 받지 않았다."},
    middle:{name:"중지",title:"사진 한 장",day:24,grade:5,rule:"가족과 의리를 중시하며 앙갚음 장부를 공유한다. 과잉 보복과 지속적인 추적을 경계해야 한다.",intro:"손님이 사진 한 장을 놓고 묻는다. “이 친구가 어디서 다친 건지 알아?” 사진 속에는 며칠 전 운송 도중 부상을 입었다는 사람이 있다. 그의 형님은 이미 여러 사람을 찾아갔다고 한다.",stages:[
      {title:"누가 다치게 했나",client:"운송업자",line:"작은 아우가 병상에 누운 가족에게 먹을 것을 사다 주고 나왔다. 함께 온 아우들은 다친 가족을 놀리다가도 붕대를 보고 표정을 굳혔다. 앙갚음 장부에는 아직 상대의 이름이 없다. 사고를 낸 사람과 현장에 있었던 사람을 구별해야 한다.",choices:[["운송 당시의 목격자를 찾는다.","수색",["agi","tec"],"부상자가 다친 현장을 조사하고 목격자의 진술을 확인한다.","contract"],["목격자가 보복에 휘말리지 않도록 보호한다.","호위",["str","agi"],"운송 사건 목격자를 안전한 장소로 옮긴다.","people"]]},
      {title:"장부에 적힌 이름",client:"운송업자 동료",line:"작은 형님이 사슬에 매단 앙갚음 장부를 펼쳤다. 다른 구역의 아우들에게도 내용이 전해진다고 했다. 조사 자료에는 운송인과 아무 관계가 없는 사람이 가해자로 적혀 있다. 지금 잘못을 바로잡지 않으면 이 구역을 떠나도 추적을 피하기 어려워진다.",choices:[["실제 가해자와 운송업자의 관계를 확인한다.","일반",["tec"],"누가 어떤 행동을 했는지 확인할 자료를 정리한다.","contract"],["잘못 지목된 사람의 거처를 옮긴다.","호위",["str","agi"],"무관한 목격자의 거처 이동을 호위한다.","people"]]},
      {title:"가족의 일",client:"운송업자",line:"작은 형님은 가족이 무사히 돌아온 일에는 고맙다고 했다. 그러나 앙갚음을 없던 일로 해 달라는 부탁은 받아들이지 않았다. 사무소가 확인한 사실을 전달할 수는 있어도 중지 대신 용서할 수는 없다. 의뢰인이 부탁한 사람들을 어디까지 보호할지 결정할 때다.",choices:[["확인된 진술을 전달하고 계약을 끝낸다.","일반",["tec"],"의뢰인과 목격자가 제공한 사실을 정리해 전달한다.","contract"],["사무소가 지키기로 한 사람들의 철수를 마친다.","호위",["str","agi"],"보복 위험에 노출된 의뢰인 관계자를 호위한다.","people"]]}
    ],end:["잘못 지목됐던 사람에 대한 진술이 전달됐다. 중지는 실제 가해자를 찾겠다고 했다. 그 뒤의 일에 사무소가 관여할 수는 없었다.","보호한 사람들은 다른 곳에서 지내기로 했다. 중지가 앙갚음을 그만두었다는 말은 어디에서도 듣지 못했다."],fail:"목격자가 사라졌고 중지 쪽은 추적을 계속했다. 사무소는 사건을 끝내지 못한 채 의뢰인의 연락을 기다린다."},
    ring:{name:"약지",title:"출품 번호 17",day:30,grade:4,rule:"예술을 절대시한다. 유파마다 기준이 다르며 스튜던트·도슨트·마에스트로가 작품과 평가에 관여한다.",intro:"공방장이 의체의 제작 번호를 적어 준다. 도난품을 찾던 중 같은 번호의 물건이 전시 안내장에 실린 것을 발견했다. 작품명 대신 제작자도 모르는 번호가 붙어 있다.",stages:[
      {title:"도난품의 번호",client:"공방장",line:"전시장 입구에는 스튜던트들의 과제가 나란히 놓여 있다. 한 스튜던트는 공방의 의체 표면에 남은 흠집까지 작품에 포함시킬 수 있다며 출품작을 가리킨다. 그는 제작 번호를 확인해 달라는 공방장의 부탁을 이해하지 못한다. 자신의 작품을 도슨트에게 인정받는 일이 더 급하다.",choices:[["의체 구매자와 제작 번호를 대조한다.","일반",["tec"],"공방의 납품 내역에서 전시 예정품의 출처를 확인한다.","contract"],["행방불명된 구매자를 찾아본다.","수색",["agi","tec"],"의체 구매자 중 연락이 끊긴 사람을 찾는다.","people"]]},
      {title:"도슨트의 설명",client:"전시장 관계자",line:"점묘파의 스튜던트와 다른 유파의 학생이 의체를 어떻게 전시할지를 두고 다투고 있다. 도슨트는 손님에게 두 작품의 차이를 설명하다가 반출 요청서를 돌려주었다. 출품물은 이미 심사를 받기로 정해졌고, 누가 재료를 제공했는지부터 확인해야 한다고 했다.",choices:[["출품 경위와 소유권을 확인한다.","일반",["tec"],"전시 목록과 반입 서류를 비교하여 공방 물건을 식별한다.","contract"],["전시장 밖에서 구매자의 행방을 확인한다.","수색",["agi","tec"],"전시 준비에 동원된 인원의 행방을 조사한다.","people"]]},
      {title:"반출 목록",client:"공방장",line:"마에스트로의 심사와 경매가 다가오자 스튜던트들은 출품물을 옮기기 시작했다. 전시장 관계자는 반출을 허락받은 물건만 가져갈 수 있다고 한다. 공방장은 의체의 주인이 전시 준비에 끌려갔을 가능성을 듣고, 물건을 찾는 일과 사람을 데려오는 일 중 어느 쪽을 먼저 할지 부탁한다.",choices:[["합의한 물건을 공방으로 옮긴다.","호위",["str","agi"],"반출이 허락된 의체를 공방까지 호송한다.","contract"],["확인된 생존자의 철수를 돕는다.","호위",["str","agi"],"전시장 밖에서 만난 구매자를 안전한 곳까지 호위한다.","people"]]}
    ],end:["공방장은 돌아온 의체를 확인하고 더는 그 번호를 쓰지 않겠다고 했다. 전시장에서는 다른 작품을 준비한다는 소식이 들렸다.","돌아온 구매자는 자신이 보았던 작품에 대해서는 말하지 않았다. 공방장은 받지 못한 물건 값을 청구하지 않기로 했다."],fail:"전시장 목록이 바뀌었다. 공방장은 사라진 물건의 행방을 더 알아보는 일을 보류했다."}
  };
  const factions={
  "thumb": {
    "name": "엄지",
    "title": "한 자리 비워 두시오",
    "day": 12,
    "grade": 7,
    "rule": "계급에 따른 예우와 명령 이행. 보호비를 받는 구역과 산하 조직에 대해서도 위계를 적용한다.",
    "intro": "구두 수선공 윤 씨가 접수대에 구두 세 켤레를 올렸다. 두 켤레는 짝이 맞았고 하나는 피 묻은 오른쪽 구두였다. 그가 말했다. “엄지에 돈 낸 지 열한 해입니다. 오늘 아침에는 제 가게를 지키던 양반이 저더러 가게 밖으로 나가랍니다.”",
    "stages": [
      {
        "title": "수선공의 계약",
        "client": "구두 수선공 윤 씨",
        "line": "솔다토는 수선공을 향해 손바닥을 들었다. “아직 당신께 묻지 않았습니다.” 그제야 대표의 자격증을 살폈다. “해결사님께 여쭙겠습니다. 이 구역의 보호를 맡은 산하 조직이 지난주 교체됐습니다. 전임자가 받은 돈이 있다면 제게 제출해 주십시오.” 수선공이 입술을 깨물었다. 영수증을 갖고 있던 아들은 어제 짐을 싣고 떠났다.",
        "choices": [
          [
            "아들이 들고 간 수납 증빙을 찾아온다.",
            "수색",
            [
              "agi",
              "tec"
            ],
            "이전 산하 조직에 낸 보호비 증빙을 회수하십시오.",
            "contract"
          ],
          [
            "수선공과 직원들을 우선 가게 밖으로 옮긴다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "수선공 일가와 직원의 임시 거처 이동을 맡습니다.",
            "people"
          ]
        ]
      },
      {
        "title": "질문할 차례",
        "client": "수선공의 아들",
        "line": "솔다토가 들고 온 명령서에는 카포의 서명이 있었다. 서류를 확인한 아들이 불쑥 말했다. “그럼 당신네가 돈을 두 번 받아 간 셈이잖아요.” 솔다토의 손이 멈췄다. “말씀을 허락한 적이 없군요. 해결사님, 이 사람이 귀 사무소의 부하입니까?” 아들이 고개를 들려 하자 아버지가 어깨를 눌렀다.",
        "choices": [
          [
            "의뢰인을 대리할 자격으로 정식 발언을 요청한다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "수금 권한과 이전 납부 사실을 카포 측에 제출합니다.",
            "contract"
          ],
          [
            "수선공 부자의 접견을 중단하고 가게 직원부터 철수시킨다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "직원들을 보호 구역 밖의 임시 작업장으로 데려갑니다.",
            "people"
          ]
        ]
      },
      {
        "title": "보호의 값",
        "client": "구두 수선공 윤 씨",
        "line": "카포는 서류를 끝까지 읽고 솔다토에게 돌려주었다. “받은 돈을 두 번 청구하라 한 적은 없네. 그 일은 자네 선에서 끝내게.” 그리고 대표를 돌아봤다. “다만 다음 달 납부액은 새 구역의 기준을 따릅니다. 수선공에게 선택할 시간을 드리겠습니다.” 윤 씨가 한참 계산하다가 구두 한 짝을 품에 넣었다.",
        "choices": [
          [
            "정식 보호 계약이 갱신될 때까지 입회한다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "새 수금 담당자와 의뢰인의 계약 및 인수에 입회합니다.",
            "contract"
          ],
          [
            "수선공의 공구와 가족을 새 점포까지 호위한다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "보호비를 감당할 수 없는 의뢰인의 이전을 완료합니다.",
            "people"
          ]
        ]
      }
    ],
    "end": [
      "다음 달 수금일, 솔다토는 수선공에게 먼저 발언을 허락했다. 윤 씨는 정확한 액수를 세어 건넸다. 사무소 앞으로는 구두 수선권 세 장이 도착했다.",
      "새 점포에는 예전보다 작은 간판이 걸렸다. 윤 씨는 오른쪽 구두를 버렸다. 다음 달부터 엄지는 그 집의 사정을 책임지지 않는다."
    ],
    "fail": "카포에게 올릴 증빙이 기한 안에 도착하지 않았다. 윤 씨는 점포를 비웠고, 수선공의 아들이 사무소로 찾아오는 일도 끊겼다."
  },
  "index": {
    "name": "검지",
    "title": "빈칸에 넣을 이름",
    "day": 18,
    "grade": 6,
    "rule": "지령의 수행 여부가 판단의 기준이다. 전령은 전달하며 대행자는 불이행에 대응한다.",
    "intro": "인쇄소 주인이 의뢰서 뒷면을 내밀었다. 지령이었다. ‘내일 아침까지 이름이 없는 책 열두 권을 만들어라.’ 그런데 제본공은 별개의 지령을 받았다. ‘내일 완성된 열두 번째 책의 표지에 네 이름을 쓰라.’ 주인은 인쇄소를 닫을 수 없다며 해결사를 불렀다.",
    "stages": [
      {
        "title": "열두 권",
        "client": "인쇄소 주인",
        "line": "전령은 두 사람의 지령을 소리 내어 읽었다. 주인이 어느 쪽을 따라야 하는지 묻자 전령이 답했다. “당신의 것은 여기 있습니다. 저분의 것도 저분에게 돌아갔고요.” 그는 두 쪽지를 각자의 손에 올려주었다. 제본공은 표지에 이름을 쓰기 전에 책 열두 권부터 완성하면 되는 것 아니냐고 했다.",
        "choices": [
          [
            "제본과 인쇄를 마칠 수 있도록 필요한 재료를 확보한다.",
            "수색",
            [
              "agi",
              "tec"
            ],
            "기한 전까지 이름 없는 책 열두 권을 만들 종이와 표지를 확보합니다.",
            "contract"
          ],
          [
            "두 사람의 가족을 인쇄소에서 떨어진 곳에 머물게 한다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "지령에 이름이 없는 가족들의 거처를 옮깁니다.",
            "people"
          ]
        ]
      },
      {
        "title": "열두 번째의 표지",
        "client": "제본공",
        "line": "열한 권은 이미 쌓여 있었다. 제본공이 마지막 표지를 내밀며 떨리는 손으로 만년필을 집었다. “주인 양반, 완성한 뒤에 쓰는 거죠? 완성하기 전에는 안 되는 거죠?” 마침 지나가던 검지 수행자는 그 질문에 잠시 귀를 기울이더니 자기 지령에 적힌 시간에 맞춰 맞은편 창문을 세 번 두드렸다. 그리고 떠났다.",
        "choices": [
          [
            "완성 순서와 이름을 쓸 시점을 확인해 제본을 돕는다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "책 열두 권을 완성하고 제본공이 별도 지령을 이행할 수 있도록 입회합니다.",
            "contract"
          ],
          [
            "인쇄소 밖에 대기하며 주민을 위험에서 벗어나게 한다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "인쇄소 근방의 주민을 보호합니다.",
            "people"
          ]
        ]
      },
      {
        "title": "책을 가져가는 사람",
        "client": "인쇄소 주인",
        "line": "새벽, 대행자가 인쇄소에 들어왔다. 주인이 책 더미를 가리켰다. 대행자는 첫 열한 권을 세고 마지막 한 권의 표지를 들여다봤다. “이 책을 만들었을 때부터 이름이 있었습니까?” 제본공이 뒤늦게 펜을 내려놓았다. “아뇨. 완성한 다음에 썼습니다.” 대행자는 이어서 자신에게 온 지령을 펼쳤다.",
        "choices": [
          [
            "실제로 수행한 순서를 증언하고 마지막 인계를 돕는다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "완성 및 기명 시점을 사실대로 전달하고 책을 인계합니다.",
            "contract"
          ],
          [
            "가족들과 의뢰인의 철수를 지원한다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "인쇄소를 떠나기로 한 사람들을 안전한 거처까지 동행합니다.",
            "people"
          ]
        ]
      }
    ],
    "end": [
      "대행자는 마지막 책만 챙겨 갔다. 주인은 나머지 열한 권을 헐값에 팔았다. 며칠 뒤 책을 사 간 사람 하나가 똑같은 종이를 구할 수 있느냐고 물었다.",
      "인쇄기는 아침에도 돌아가지 않았다. 옮겨 둔 가족은 사무소에 남은 의뢰비를 치렀다. 두 지령의 결과에 관한 말은 끝내 전해지지 않았다."
    ],
    "fail": "시간이 지나고 인쇄소의 셔터가 내려갔다. 의뢰인의 연락처로 전화를 걸면 벨소리만 들렸다."
  },
  "middle": {
    "name": "중지",
    "title": "막내의 생일",
    "day": 24,
    "grade": 5,
    "rule": "가족이라 부르는 조직원 사이의 의리와 앙갚음. 원한 장부의 내용은 조직 내부에서 공유된다.",
    "intro": "식당 주인이 케이크 상자를 발밑에 내려놓았다. “오늘이 그 애 생일이라 주문받았는데, 어제 손님 하나가 그 애를 때렸거든요. 우리 종업원도 같이 맞았고요. 오늘 중지가 여기서 잔치를 한다네요. 제발, 가게만은 멀쩡하게 해 주세요.”",
    "stages": [
      {
        "title": "초가 모자라",
        "client": "식당 주인",
        "line": "작은 아우들이 접시에 음식을 잔뜩 담아 부상당한 동생 앞에 밀어주었다. “야, 네 생일에 너 울면 우리까지 창피하잖냐!” 웃던 작은 형님이 부은 얼굴을 보더니 의자를 당겨 앉았다. “어제 네가 맞은 건 갚아줘야지. 주인 양반, 여기 있던 손님들 중 누가 먼저 손 댔어?” 주인은 종업원의 이름이 나오자 얼굴이 굳었다.",
        "choices": [
          [
            "당시 손님과 종업원의 행적을 확인한다.",
            "수색",
            [
              "agi",
              "tec"
            ],
            "사건 당시 손님들의 진술과 부상 경위를 확인합니다.",
            "contract"
          ],
          [
            "부상당한 종업원을 치료소로 데려간다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "종업원이 추가 피해를 입지 않도록 진료소까지 동행합니다.",
            "people"
          ]
        ]
      },
      {
        "title": "이름을 똑바로 써",
        "client": "식당 주인",
        "line": "작은 아우가 앙갚음 장부를 펼치고 이름을 물었다. 작은 형님이 아우의 머리를 가볍게 쳤다. “야, 본인이 때린 사람도 아닌데 왜 써? 우리가 갚아야 할 건 우리 동생이 당한 일이잖아.” 하지만 이미 다른 아우 하나가 별개의 원한을 적었다. 식당 종업원이 자기를 모욕했다는 것이었다. 그가 웃으며 장부를 보여줬다. “이건 또 다른 일이죠, 형님.”",
        "choices": [
          [
            "두 원한이 어떻게 발생했는지 구분할 증언을 확보한다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "폭행과 별개로 제기된 모욕의 경위를 의뢰인에게 확인합니다.",
            "contract"
          ],
          [
            "종업원과 가족들을 식당에서 철수시킨다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "앙갚음 대상으로 지목된 사람들의 이동을 보호합니다.",
            "people"
          ]
        ]
      },
      {
        "title": "축하 노래",
        "client": "식당 주인",
        "line": "작은 형님이 케이크의 초를 세며 말했다. “오늘은 우리 막내 생일이야. 너희도 밥 먹고 가.” 옆에서 아우가 웃었다. “형님, 밥 다 먹으면 그 손님 만나러 가는 거죠?” 주인이 대표에게 봉투를 밀어주었다. 이제 누가 처음 싸움을 시작했는지는 확인됐다. 별도로 적힌 원한을 중지가 없애 줄 거라고 약속한 사람은 아무도 없었다.",
        "choices": [
          [
            "확인한 사실을 넘기고 식당 경호 계약을 마친다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "의뢰인과 목격자의 진술을 전달하고 식당 경호를 종료합니다.",
            "contract"
          ],
          [
            "종업원들의 이전에 끝까지 동행한다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "의뢰인이 정한 새 거처까지 종업원들을 호위합니다.",
            "people"
          ]
        ]
      }
    ],
    "end": [
      "생일 잔치는 늦게 끝났다. 식당 주인은 빈 접시를 치우며 중지가 음식값은 전부 계산했다고 말했다. 앙갚음 장부에는 아직 지워지지 않은 이름이 있었다.",
      "식당 주인은 며칠간 혼자 설거지를 했다. 떠난 종업원에게는 매주 돈을 보냈다. 중지가 원한을 잊었다는 소식은 오지 않았다."
    ],
    "fail": "종업원의 행방이 끊겼다. 식당 주인은 문을 걸어 잠그고 남은 의뢰비를 돌려달라는 말조차 하지 않았다."
  },
  "ring": {
    "name": "약지",
    "title": "다음 시험은 없습니다",
    "day": 30,
    "grade": 4,
    "rule": "작품 평가를 통해 보호와 승급이 결정된다. 유파별 예술관과 작품 심사 기준이 다르다.",
    "intro": "재봉사가 종이에 바느질한 그림을 펼쳤다. 약지의 재시험 통지서도 함께였다. “두 번 떨어졌습니다. 이걸 낸 건 제 딸이에요. 이번에는 애가 제 작품을 도와주겠다고 갤러리로 들어가 버렸습니다.” 그는 작품을 대신 만들어 달라는 말은 하지 않았다. 딸을 데려와 달라고 했다.",
    "stages": [
      {
        "title": "좋은 점, 나쁜 점",
        "client": "재봉사",
        "line": "점묘파 스튜던트가 재봉사의 그림을 눈앞에 들어 올렸다. “이 간격은 좋아요. 그런데 여기서 왜 멈췄어요? 이 점부터 이야기가 완전히 끊기잖아요.” 옆의 야수파 학생은 그림을 보고 코웃음을 쳤다. “너희는 맨날 점만 세잖아. 저 사람 얼굴부터 봐. 저런 얼굴로 그렸는데 어째 작품은 이렇게 얌전해?” 딸은 작업실 쪽에서 마지막 시험에 쓸 소재를 구하고 있다는 말을 남겼다.",
        "choices": [
          [
            "딸의 작업실과 제출 예정 작품을 확인한다.",
            "수색",
            [
              "agi",
              "tec"
            ],
            "딸이 맡은 작업과 전시장 출입 내역을 확인합니다.",
            "contract"
          ],
          [
            "작업실에서 나온 사람들을 찾아 딸의 소재를 확인한다.",
            "수색",
            [
              "agi",
              "wil"
            ],
            "갤러리 밖에서 만난 사람의 진술로 딸이 머무는 곳을 찾습니다.",
            "people"
          ]
        ]
      },
      {
        "title": "아직 제출하지 않은 작품",
        "client": "재봉사",
        "line": "도슨트는 학생 두 명의 평을 듣고 그림을 돌려주었다. “본인의 작품이어야 합니다. 재봉사의 솜씨는 누가 흉내 내도 그 사람이 될 수 없지요.” 딸은 다른 방에서 재료를 고르고 있었다. 그는 출품하지 않은 물건을 도로 가져가는 것 자체에는 관심이 없었지만, 시험을 대신 치러 달라는 요구는 웃어넘겼다.",
        "choices": [
          [
            "재봉사가 직접 완성한 작품의 제출을 돕는다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "재봉사의 자작품을 기한 안에 심사장에 제출하도록 지원합니다.",
            "contract"
          ],
          [
            "딸에게 작업을 그만두고 돌아올 기회를 마련한다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "미제출 작업을 포기한 딸이 갤러리를 나갈 때 동행합니다.",
            "people"
          ]
        ]
      },
      {
        "title": "심사표",
        "client": "재봉사",
        "line": "도슨트가 심사표를 펼쳤다. 한 학생은 바느질 자국을 세었고, 야수파 학생은 재봉사가 왜 같은 색만 썼는지 물었다. 재봉사는 “집에 남은 실이 그 색뿐이라서요” 하고 답했다. 도슨트가 잠깐 웃었다. “그렇다면 다음에는 그 제한을 왜 선택했는지 작품으로 보여 주십시오.” 심사 결과와 가족의 철수는 별개의 일이다.",
        "choices": [
          [
            "재봉사가 심사를 받는 동안 입회하고 계약을 마친다.",
            "일반",
            [
              "tec",
              "wil"
            ],
            "제출자가 직접 심사를 받고 결과를 확인하도록 지원합니다.",
            "contract"
          ],
          [
            "재봉사와 딸을 보호 구역 밖으로 호위한다.",
            "호위",
            [
              "str",
              "agi"
            ],
            "약지의 보호를 포기한 의뢰인 가족의 철수를 완료합니다.",
            "people"
          ]
        ]
      }
    ],
    "end": [
      "재봉사는 이번 심사에서 낙제를 면했다. 딸은 돌아왔고, 두 사람은 같은 실을 사용한 다른 그림을 준비했다. 도슨트는 다음번에도 직접 가져오라고 했다.",
      "두 사람이 떠난 뒤 갤러리에는 재봉사의 그림만 남았다. 점묘파 학생이 그 앞에서 오래 서 있었다. 작품명은 아직 없었다."
    ],
    "fail": "재시험이 끝나는 날까지 의뢰인을 데리고 나오지 못했다. 갤러리의 안내원은 다음 출품 일정을 알려 주었으나 재봉사 가족에 대해서는 답하지 않았다."
  }
};
  function factionFor(key){const e=state().factions[key];return e&&!e.revision&&(e.step>0||e.pending||e.ending)?legacyFactions[key]:factions[key];}
  function hash(s){let h=2166136261;for(const c of String(s)){h=Math.imul(h^c.charCodeAt(0),16777619);}return h>>>0;}
  function state(g=S){if(!g.officeExpansion||typeof g.officeExpansion!=="object"||Array.isArray(g.officeExpansion))g.officeExpansion={};const x=g.officeExpansion;for(const k of ["wins","investments","personal","factions"])if(!x[k]||typeof x[k]!=="object"||Array.isArray(x[k]))x[k]={};if(!x.values||typeof x.values!=="object")x.values={people:0,contract:0};if(!Array.isArray(x.history))x.history=[];return x;}
  function profile(f,g=S){const h=hash((g.runKey||g.officeName||"")+":"+f.id), c=personal[h%personal.length];const stats=f.stats||{};const talent=Object.entries({str:"완력",agi:"민첩",tec:"손재주",wil:"정신적 인내"}).sort((a,b)=>(Number(stats[b[0]])||0)-(Number(stats[a[0]])||0))[0][1];return {age:22+(h%24),talent,past:f.isLeader?"사무소 설립자":c.past,goal:f.isLeader?"사무소를 운영하고 빚을 청산하는 것":c.goal,caseIndex:h%personal.length};}
  function appearance(f){
    const L=f.look||{},lg=leadGear(f),ar=aGear(f),w=wGear(f);
    const color={"흑발":"검은","흑갈색":"검은빛이 도는 갈색","갈색":"갈색","밤색":"밤색","적갈색":"붉은 갈색","붉은 머리":"붉은","주홍빛":"주홍빛","금발":"금빛","백금발":"백금빛","은발":"은빛","백발":"흰","잿빛":"잿빛","청발":"푸른","남색":"남색","녹발":"초록빛","보랏빛":"보랏빛"};
    const eye={"흑안":"검은","흑갈색":"검은빛이 도는 갈색","갈색":"갈색","호박색":"호박색","금안":"금빛","노란 눈":"노란","붉은 눈":"붉은","주홍 눈":"주홍빛","분홍 눈":"분홍빛","보랏빛":"보랏빛","남색":"남색","푸른 눈":"푸른","하늘색":"하늘색","청록":"청록색","초록 눈":"초록빛","회색 눈":"회색","선홍빛":"선홍빛"};
    const c=color[L.hair]||L.hair||"", h=c?c+" 머리":"머리";
    const styles={"짧게 친 머리":h+"는 짧게 쳤고","스포츠머리":h+"는 바짝 잘라 두었고","삭발":"머리는 깨끗이 밀었고","투블럭":h+"는 옆과 뒤를 짧게 쳤고","넘긴 머리(올백)":h+"는 이마가 드러나게 뒤로 넘겼고","가르마 머리":h+"에는 가르마를 탔고","숏컷":h+"는 귀가 드러날 만큼 짧고","단발":h+"는 턱 근처까지 내려왔고","보브컷":h+"는 턱선을 따라 둥글게 잘랐고","풀어 내린 장발":"긴 "+h+"를 풀어 놓았고","반묶음":h+"는 절반만 묶었고","포니테일":h+"는 뒤에서 높게 묶었고","낮게 묶은 머리":h+"는 목덜미 가까이에서 묶었고","땋은 머리":h+"는 땋아 두었고","양갈래":h+"는 양쪽으로 나누어 묶었고","틀어 올린 머리":h+"는 위로 틀어 올렸고","곱슬머리":h+"는 구불구불했고","헝클어진 머리":h+"는 여기저기 뻗쳐 있었고","한쪽 눈을 가린 앞머리":h+"의 앞머리는 한쪽 눈까지 내려왔고","울프컷":h+"는 목덜미 쪽이 길고"};
    const eL=eye[L.eyeL]||L.eyeL,eR=eye[L.eyeR]||L.eyeR;
    const hair=styles[L.style]||(L.hair?h+"가 눈에 띄었고":"");
    const manners={
      "공격적":["상대가 말을 끝내기도 전에 대꾸하곤 한다.","시비라도 붙으면 물러서기보다는 먼저 나서는 편이다."],
      "신중함":["상대의 말을 끝까지 듣고서야 대답하는 편이다.","낯선 사람을 만나면 말부터 꺼내기보다 주변을 먼저 살핀다."],
      "헌신":["동료가 부탁한 일이라면 자기 일까지 미루고 돕는 편이다.","다른 사람 몫의 일까지 떠맡고도 불평이 드물다."],
      "냉소":["대답에 빈정거림을 섞는 일이 잦다.","좋은 소식에도 먼저 흠부터 찾아내는 편이다."],
      "충동적":["생각이 나면 입보다 몸이 먼저 움직이는 편이다.","자리에 앉아 오래 고민하는 일을 답답해한다."],
      "침착함":["급한 상황에서도 말을 서두르지 않는다.","주변이 소란스러워도 하던 일을 마저 끝내는 편이다."],
      "집요함":["한번 물고 늘어진 일은 답을 들을 때까지 놓지 않는다.","납득하지 못한 대답에는 몇 번이고 되묻는다."],
      "낙천적":["잘 안 풀리는 일에도 농담부터 꺼내곤 한다.","걱정하는 동료에게 아직 해 볼 만하다고 말하는 편이다."],
      "비관적":["잘될 가능성보다 실패했을 때의 일을 먼저 걱정한다.","좋은 소식을 듣고도 혹시 모를 사정부터 확인한다."],
      "오만함":["자신이 잘할 수 있는 일을 남에게 맡기려 하지 않는다.","조언을 들어도 자기 판단을 쉽게 굽히지 않는다."],
      "소심함":["낯선 사람 앞에서는 목소리가 한결 작아진다.","부탁할 일이 생기면 말을 꺼낼 때까지 시간이 걸린다."],
      "정의감":["누군가 부당한 일을 당하는 것을 보고 지나치지 못한다.","손해를 보더라도 옳다고 여긴 쪽에 서려 한다."],
      "탐욕":["보수 이야기가 나오면 대화에 귀를 기울인다.","일을 맡기 전에 자기 몫이 얼마인지 꼭 확인한다."],
      "다정함":["먼저 안부를 묻고 상대의 대답을 기다려 주는 편이다.","동료의 사소한 부탁도 귀담아듣는다."],
      "무심함":["자기와 관계없는 일에는 좀처럼 참견하지 않는다.","주변에서 무슨 이야기가 오가든 필요한 말만 한다."],
      "광기":["남들이 꺼리는 일에도 흥미가 생기면 거리낌 없이 나선다.","곤란한 일을 앞두고도 웃음을 참지 못할 때가 있다."]
    };
    const gaze={
      "공격적":"으로 상대를 똑바로 쳐다보며, 먼저 눈을 피하는 법이 드물다.",
      "신중함":"으로 상대의 표정부터 살피고 나서 말을 꺼낸다.",
      "헌신":"으로 동료를 돌아보고는 손에 쥔 일부터 내려놓곤 한다.",
      "냉소":"을 가늘게 뜨고 대꾸할 거리를 찾곤 한다.",
      "충동적":"에 흥미로운 것이 들어오면 이내 그쪽으로 고개를 돌린다.",
      "침착함":"으로 당황한 상대를 마주 보며 대답을 기다려 준다.",
      "집요함":"으로 상대를 바라보며 궁금한 것이 풀릴 때까지 되묻는다.",
      "낙천적":"에는 웃음기가 어려 있는 때가 많다.",
      "비관적":"으로 주위를 살피다가도 이따금 골똘히 생각에 잠긴다.",
      "오만함":"으로 상대를 바라보며 자기 의견을 굽히지 않는다.",
      "소심함":"이 낯선 이의 눈과 마주치면 슬쩍 고개를 돌리곤 한다.",
      "정의감":"으로 주변을 살피다가 불합리한 말을 들으면 곧장 고개를 돌린다.",
      "탐욕":"으로 거래 상대의 반응을 꼼꼼히 살핀다.",
      "다정함":"으로 말하는 사람을 바라보고 이야기가 끝나기를 기다린다.",
      "무심함":"은 볼일이 끝나자마자 다른 곳을 향한다.",
      "광기":"은 흥미로운 이야기를 들을 때면 한층 커진다."
    };
    const m=manners[f.personality], seed=hash(String(f.id??f.name??"")+":"+String(f.personality??""));
    const habit=m?m[seed%2]:"";
    const eyeColor=v=>({"푸른":"푸른색","붉은":"붉은색","검은":"검은색","노란":"노란색","검은빛이 도는 갈색":"검은빛이 도는 갈색"}[v]||v);
    const shownEyes=eL&&eR?(L.eyeL===L.eyeR?eL+" 눈":("왼쪽은 "+eyeColor(eL)+", 오른쪽은 "+eyeColor(eR)+"인 두 눈")):null;
    const face=shownEyes?(hair?hair+" ":"")+shownEyes+(gaze[f.personality]||"을 지녔다."):(hair?hair.replace(/고$/,"다."):"");
    const body=f.originBody||f.body?.full?"전신 의체를 사용하고 있다.":"";
    const arm=ar?(ar.name||ARMOR_TYPES[lg.armorSpec?.type]||"방어구"):"";
    const weapon=w?(w.name||WEAPON_KINDS[lg.wtype]?.n||"무기"):"";
    const equip=arm&&weapon?jo(arm,"을")+" 갖춰 입고 "+jo(weapon,"을")+" 무기로 사용한다.":arm?jo(arm,"을")+" 갖춰 입었지만 무기는 따로 들지 않았다.":weapon?jo(weapon,"을")+" 무기로 사용하며 따로 착용한 방어구는 없다.":"현재 무기나 방어구를 따로 착용하지 않았다.";
    return [habit,face,body,equip].filter(Boolean).join(" ");
  }
  function category(q){if(q.abno||q.distFoe||q.kind==="환상체"||/^뒤틀림/.test(q.kind||""))return "anomaly";if(q.kind==="호위")return "escort";if(q.kind==="수색")return "search";if(q.attrs?.includes("tec")&&!q.goal)return "investigation";return "combat";}
  function level(n){return n>=15?2:n>=5?1:0;}
  function adjust(q){if(!S||q.officeExpansion||q.boss||q.special||q.arc||q.prescript||q.synd||q.relic)return q;const x=state(),k=category(q),b=level(x.wins[k]||0)*.05+plans.reduce((s,p)=>s+(x.investments[p.id]&&p.k.includes(k)?p.bonus:0),0);if(b>0){q.reward=Math.round(q.reward*(1+b)/100)*100;q.expansionBonus=Math.round(b*100);}return q;}
  function log(title,note){const x=state();x.history.unshift({day:S.day,title,note});x.history=x.history.slice(0,60);addLog(title+" · "+note);}
  function value(k,n=1){const x=state();if(k==="people"||k==="contract")x.values[k]=Math.min(999,(Number(x.values[k])||0)+n);}
  function record(q,team,success,lines){if(!S||!q)return;const x=state();if(success&&q.kind!=="특색 심사"){const k=category(q);x.wins[k]=(x.wins[k]||0)+1;if(q.kind==="호위")value("people");else value("contract");}finish(q,success?"success":"failure",team,lines);}
  function finish(q,result,team=[],lines=[]){const tag=q?.officeExpansion;if(!tag||!S)return;const x=state();const entry=tag.type==="personal"?x.personal[tag.key]:x.factions[tag.key];if(!entry||entry.pending!==q.id)return;delete entry.pending;entry.lastDay=S.day;entry.lastResult=result;const success=result==="success";if(tag.type==="personal"){const f=S.fixers.find(v=>String(v.id)===tag.key),c=personal[entry.caseIndex];if(!c)return;if(success&&f&&team.some(v=>v.id===f.id)){entry.step++;changeFixerTrust(f,4,"개인 의뢰를 함께 마쳤다");if(entry.step>=2){entry.ending=c.end;value("people",3);}else entry.ending=null;}else if(success&&f){entry.step++;changeFixerTrust(f,1,"개인 의뢰를 대신 처리했다");if(entry.step>=2)entry.ending=c.end;}else{entry.ending=c.fail;if(f)changeFixerTrust(f,-2,"개인 의뢰를 마치지 못했다");}log(c.title,entry.ending||"첫 의뢰를 마쳤다. 다음날 후속 의뢰를 받을 수 있다.");}else{const c=factionFor(tag.key);if(!c)return;if(success){entry.step++;value(tag.choice,2);entry.choices.push(tag.choice);if(entry.step>=c.stages.length){const contracts=entry.choices.filter(v=>v==="contract").length, last=entry.choices.at(-1);if(tag.key==="thumb"){entry.ending=c.end[contracts>=2&&last==="contract"?0:1];entry.relation=contracts>=2&&last==="contract"?"정식 계약 확인":"상점 철수 지원";}else if(tag.key==="index"){entry.ending=c.end[contracts===3?0:1];entry.relation=contracts===3?"이행 절차 확인":"지령 결과 불명";}else if(tag.key==="middle"){entry.ending=c.end[last==="contract"&&contracts>=2?0:1];entry.relation=last==="contract"&&contracts>=2?"진술 전달 · 앙갚음 주의":"추적 주의";}else{entry.ending=c.end[last==="contract"?0:1];entry.relation=last==="contract"?(entry.revision?"심사 입회":"물품 반출"):(entry.revision?"가족 철수":"생존자 구조");}}else entry.relation="접촉 중";}else{entry.ending=c.fail;entry.relation=tag.key==="middle"?"추적 중 · 주의":"사건 미해결";}log(c.title,entry.ending||"다음 의뢰가 준비될 때까지 하루를 기다린다.");}if(lines&&Array.isArray(lines))lines.push(`<span style="color:#d8c9a0">${esc(tag.type==="personal"?"개인 이야기":"손가락 사건")} · ${esc(entry.ending?"후일담을 확인할 수 있다.":"후속 의뢰가 준비된다.")}</span>`);}
  function post(kind,attrs,client,title,description,story,tag){const grade=Math.max(1,Math.min(9,(Number(S.officeGrade)||8)+1));const q=makeRequest(grade,{kind,attrs,noRelic:true,noAnomaly:true,noKw:true,goal:"제압"});Object.assign(q,{client,text:description,story:[story,description],companionTitle:title,officeExpansion:tag,deadline:4,loot:null,foe:null,chase:null});delete q.sourceText;delete q.storyAuth;S.requests.unshift(q);return q;}
  function personalReady(f){const x=state(),entry=x.personal[String(f.id)];if(entry?.pending||entry?.ending||entry?.lastDay===S.day)return false;return !f.isLeader&&(f.done||0)>=3&&fixerTrust(f)>=55&&S.day-(f.hiredDay||1)>=5&&(!f.founder||S.officeStory?.companions?.ended||S.day>=105);}
  async function startPersonal(f){if(!personalReady(f))return;const game=S,x=state(),key=String(f.id),p=profile(f),e=x.personal[key]||{caseIndex:p.caseIndex,step:0};const c=personal[e.caseIndex],j=c.jobs[e.step];if(!j)return;const personality=f.personality||"";const voices={"공격적":["괜히 돌아가면서 시간 끌 생각은 없습니다.","이번에는 직접 가겠습니다."],"신중함":["먼저 계약 조건부터 확인해 주셨으면 합니다.","지난번에 확인한 것부터 다시 살펴보겠습니다."],"헌신":["제가 맡은 일이라 끝까지 보고 싶습니다.","동행해 주시면 고맙겠습니다."],"냉소":["돈이 될 만한 얘기는 아니죠. 그래도 제 일이라서요.","이쯤 됐으면 마무리는 봐야죠."],"충동적":["지금 갈 수 있으면 좋겠습니다.","이번에는 기다리지 않고 가 보죠."],"침착함":["일정은 사무소 사정에 맞추겠습니다.","남은 일도 순서대로 처리하겠습니다."],"집요함":["이제 와서 모른 척하고 싶지는 않습니다.","끝까지 확인할 생각입니다."],"낙천적":["이번에 잘 풀리면 좋겠네요.","여기까지 왔는데 잘 되겠죠."],"비관적":["잘 풀릴 거라고는 기대하지 않습니다만.","여기서 또 틀어지지는 않았으면 좋겠습니다."],"오만함":["제 몫은 알아서 해낼 수 있습니다.","남은 일은 제가 마무리하죠."],"소심함":["괜찮으시다면, 같이 가 주실 수 있을까요?","혼자 가는 건 조금 걱정됩니다."],"정의감":["그대로 두면 다른 사람도 손해를 볼 겁니다.","적어도 맡은 사람에게는 책임을 다해야죠."],"탐욕":["일을 맡는다면 적어도 받을 건 받아야겠죠.","이번 몫은 제대로 계산해 두겠습니다."],"다정함":["바쁘시다면 먼저 말씀해 주세요. 다른 사람에게도 폐를 끼치고 싶지 않아서요.","다들 무사했으면 좋겠습니다."],"무심함":["급하지는 않습니다. 시간 되면 가죠.","일단 마저 해 두겠습니다."],"광기":["이렇게 다시 볼 일이 생길 줄은 몰랐네요. 재미있죠?","어디까지 가는지 끝은 봅시다."]};const line=(e.step===0?c.intro:"지난번에 부탁드린 일 말인데요. 마저 처리해야 할 일이 생겼습니다.")+" "+(voices[personality]?.[e.step]||"시간을 내 주시면 고맙겠습니다.");const cost=Math.max(1000,Math.round((REQ_BASE[Math.max(1,Math.min(9,f.grade))]?.[0]||3375)*.3/100)*100);const choice=await modal(esc(c.title),`<p><b>${esc(f.name)}</b> · ${esc(personality)}</p><p>${esc(line)}</p><p>${esc(j[1])}</p>${e.step===0?`<p class="muted">사전 조사비 ${won(cost)}을 지원하면 개인 신뢰 +3, 인원 보호 성향 +2. 의뢰는 별도로 수행해야 합니다.</p>`:""}`,[{t:"나중에",v:"later"},{t:"정식 의뢰로 접수한다",v:"contract",primary:true},...(e.step===0&&S.money>=cost?[{t:"사전 조사비를 지원하고 접수한다",v:"support"}]:[])]);if(!["contract","support"].includes(choice)||S!==game||!S.fixers.includes(f)||!personalReady(f))return;if(choice==="support"){if(e.step!==0||S.money<cost)return;S.money-=cost;changeFixerTrust(f,3,"개인 의뢰 사전 조사비 지원");value("people",2);e.supported=true;}else value("contract");x.personal[key]=e;const q=post(j[2],j[3],j[4],j[0],j[1],line,{type:"personal",key});e.pending=q.id;log(c.title,f.name+"의 의뢰를 게시했다.");save();render();}
  function factionReady(key){const c=factionFor(key),x=state(),e=x.factions[key];return S.day>=c.day&&Number(S.officeGrade)<=c.grade&&!e?.ending&&!e?.pending&&e?.lastDay!==S.day&&!Object.values(x.factions).some(v=>v.pending);}
  async function startFaction(key){if(!factionReady(key))return;const game=S,x=state(),c=factionFor(key),e=x.factions[key]||{step:0,choices:[],relation:"미접촉",revision:2},stage=c.stages[e.step];if(!stage)return;const choice=await modal(esc(c.title+" · "+(e.step+1)+"화"),`<p>${esc(e.step===0?c.intro:stage.title)}</p><p>${esc(stage.line)}</p><p class="muted">${esc(c.rule)}</p>`,[{t:"보류",v:-1},...stage.choices.map((v,i)=>({t:v[0],v:i,primary:i===0}))]);if(!Number.isInteger(choice)||choice<0||choice>=stage.choices.length||S!==game||!factionReady(key))return;const v=stage.choices[choice];if(c===factions[key])e.revision=2;x.factions[key]=e;const q=post(v[1],v[2],stage.client,stage.title,v[3],stage.line,{type:"faction",key,choice:v[4]});e.pending=q.id;e.relation="접촉 중";log(c.title,stage.title+" 의뢰를 게시했다.");save();render();}
  async function invest(id){const p=plans.find(v=>v.id===id);if(!p)return;const game=S,x=state();if(x.investments[id]||S.officeGrade>p.grade||S.money<p.cost)return;const ok=await confirmBox(p.name,won(p.cost)+"을 지출한다. "+p.desc+". 신규 일반 의뢰부터 적용되며 기존 보수는 변경하지 않는다.");if(!ok||S!==game||x.investments[id]||S.money<p.cost||S.officeGrade>p.grade)return;S.money-=p.cost;x.investments[id]={day:S.day,cost:p.cost};value("contract",2);log("사무소 투자",p.name);save();render();}
  function direction(){const x=state(),rank=Object.entries(disciplines).sort((a,b)=>(x.wins[b[0]]||0)-(x.wins[a[0]]||0));const top=(x.wins[rank[0][0]]||0)>=5?rank[0][1]+" 전문":"종합 사무소";const a=x.values.people||0,b=x.values.contract||0;return top+" · "+(a+b<5||Math.abs(a-b)<3?"균형 운영":a>b?"인원 보호 중시":"계약 이행 중시");}
  async function open(){if(!S||S.over||S.ending||scene)return;const game=S;let again=true;while(again&&S===game&&!S.over){again=false;const x=state();let selected=null;const panel=`<p><b>${esc(direction())}</b> · ${esc(S.officeName)}<br><span class="muted">신규 의뢰의 성공과 이야기 선택으로 전문 분야가 형성됩니다. 현재 회차에서만 적용됩니다.</span></p><div class="kv">${Object.entries(disciplines).map(([k,n])=>`<span>${n}</span><b>${x.wins[k]||0}건 · 보수 ${level(x.wins[k]||0)*5}% 가산</b>`).join("")}<span>인원 보호 / 계약 이행</span><b>${x.values.people||0} / ${x.values.contract||0}</b></div><h4>사무소 장기 목표</h4><p>보유 자금 ${won(S.money)} · 남은 빚 ${won(S.debt)}</p><div class="list">${plans.map(p=>`<div class="item"><div><b>${p.name}</b><div class="d">${p.desc} · ${p.grade}급 이상</div><div class="d">${x.investments[p.id]?"완료":won(p.cost)+" · "+Math.floor(Math.min(1,S.money/p.cost)*100)+"% 확보"}</div></div><button data-ox="invest:${p.id}" ${x.investments[p.id]||S.officeGrade>p.grade||S.money<p.cost?"disabled":""}>${x.investments[p.id]?"완료":"투자"}</button></div>`).join("")}</div><h4>동료의 개인 이야기</h4><div class="list">${S.fixers.filter(f=>!f.isLeader).map(f=>{const p=profile(f),e=x.personal[String(f.id)],ready=personalReady(f);return `<div class="item" style="flex-wrap:wrap"><div><b>${esc(f.name)}</b><div class="d">${esc(p.past)} · ${esc(p.goal)}</div><div class="d">${e?.ending?esc(e.ending):e?.pending?"게시판에 의뢰가 올라와 있다.":ready?esc(personal[p.caseIndex].title):"함께 의뢰를 수행하며 신뢰를 쌓는다."}</div></div><button data-ox="personal:${esc(String(f.id))}" ${ready?"":"disabled"}>이야기 듣기</button></div>`;}).join("")}</div><h4>도시의 손가락</h4><div class="list">${Object.entries(factions).map(([k])=>{const c=factionFor(k),e=x.factions[k];return `<div class="item" style="flex-wrap:wrap"><div><b>${c.name} · ${c.title}</b><div class="d">${c.rule}</div><div class="d">${e?.relation||"미접촉"} · ${e?.ending?esc(e.ending):e?.pending?"관련 의뢰 게시 중":(e?.step||0)+"/"+c.stages.length+"화 · "+c.day+"일차 및 "+c.grade+"급 이상"}</div></div><button data-ox="faction:${k}" ${factionReady(k)?"":"disabled"}>사건 확인</button></div>`;}).join("")}</div><h4>사무소의 지난 일</h4>${x.history.length?x.history.slice(0,12).map(h=>`<p class="muted">${h.day}일차 · ${esc(h.title)} · ${esc(h.note)}</p>`).join(""):"<p class='muted'>아직 남긴 일이 없다.</p>"}`;await modal("사무소 운영",panel,[{t:"닫기"}],false,root=>{root.addEventListener("click",e=>{const b=e.target.closest("[data-ox]");if(!b||b.disabled)return;selected=b.dataset.ox;root.querySelector(".mf button")?.click();});});if(!selected||S!==game)break;const [type,key]=selected.split(":");if(type==="invest")await invest(key);if(type==="personal"){const f=S.fixers.find(v=>String(v.id)===key);if(f)await startPersonal(f);}if(type==="faction")await startFaction(key);again=true;}}
  return {state,profile,appearance,category,level,adjust,record,finish,direction,open,plans,factions,personal,hash,personalReady,factionReady,startPersonal,startFaction,invest};
})();
