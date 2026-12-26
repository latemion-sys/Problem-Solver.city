/* 미리보기 전용 사무소 운영 확장. 기존 저장 자료에 선택적 필드만 추가한다. */
const previewExpansion = (function officeExpansionFactory(){
  const disciplines={bloodHunter:"혈귀 사냥꾼",combat:"전투",escort:"경호",search:"수색",investigation:"조사",anomaly:"이상 현상"};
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
    {title:"남겨 둔 상자",past:"운송 사무소 출신",goal:"옛 운송 동료의 분실품을 찾고 싶다.",intro:"운송 일을 할 때 제 대신 야간 근무를 해 준 사람이 있었어요. 그 사람이 잃어버린 짐을 찾는 의뢰를 냈더라고요. 그냥 넘어가기엔 좀 그렇습니다.",jobs:[["분실 화물 추적","화물 집하장에서 잘못 넘겨진 상자의 행방을 조사한다.","수색",["agi","tec"],"운송인"],["화물 인계","회수한 짐을 본래 수취인에게 전달한다.","호위",["str","agi"],"운송인"]],end:"옛 동료가 상자를 받아 들고 이번에는 밥을 사겠다고 했다. 돌아오는 길에 동료가 식당 이름을 알려 주었다.",fail:"운송인은 다른 짐부터 챙겨야 했다. 동료는 분실품의 사진을 사무소에 붙였다."},
    {title:"돌아오지 않은 사람들",past:"이전 사무소에서 자신을 제외한 동료 전원이 사망한 유일한 생존자",goal:"옛 동료들의 유품을 유족에게 돌려주고 싶다.",intro:"저만 돌아온 날, 비어 있는 책상마다 이름표를 한 장씩 떼 왔습니다. 이제는 돌려드리려고요.",jobs:[["남겨진 주소록","폐업한 사무소의 서류함에서 비상 연락망을 찾는다.","수색",["agi","tec"],"옛 건물 관리인"],["마지막 인계","유품을 실은 수레가 유족들에게 닿을 때까지 지킨다.","호위",["str","agi"],"유족"]],end:"마지막 이름표를 건넨 뒤에야 빈 가방을 어깨에서 내렸다. 돌아오는 길에 동료는 오늘 저녁 당번을 물었다.",fail:"동료는 이름표를 다시 천에 싸고 틀린 주소를 고쳤다."}
  ];
  // 직접 발주만 유지한다. 이전 3단계 연계 사건은 폐기한다.
  const factions={
    thumb:{name:"엄지",day:12,grade:7},
    index:{name:"검지",day:14,grade:9},
    middle:{name:"중지",day:18,grade:6},
    ring:{name:"약지",day:20,grade:6}
  };
  const fingerJobs={
    thumb:[
      {id:"late-interest",title:"장부에 없는 휴일",client:"엄지 솔다토",kind:"일반",attrs:["str"],foe:"채무자가 고용한 해결사",need:"combat",days:3,task:"채무자가 고용한 경비를 제압하고 밀린 원리금을 수금 담당에게 인계한다.",scene:[["","접수대에 차용증과 밀린 이자 명세가 놓였다. 솔다토는 지난주 사무소가 처리한 토벌 의뢰를 알고 있었다."],["솔다토","공방 주인이 문을 닫고 경비를 들였더군요. 카포께서는 오늘 회수할 돈을 이미 다른 곳에 쓰기로 하셨습니다."],["솔다토","귀 사무소에는 경비 쪽을 맡기겠습니다. 채무자와 액수를 조정할 권한은 드리지 않았으니 유념하십시오."]],win:"수금 담당은 현장에서 액수를 확인했다. 솔다토는 대표에게만 인사를 건네고 차용증에 상환 날짜를 써 넣었다.",fail:"공방 주인은 돈을 가지고 달아났다. 솔다토는 미회수 금액을 카포에게 보고하러 갔다."},
      {id:"monthly-dues",title:"두 번째 수금차",client:"엄지 솔다토",kind:"호위",attrs:["str","agi"],need:"escort",days:2,task:"산하 상점들이 납부한 상납금을 지정된 수금소까지 호송한다.",scene:[["","수금차가 한 대뿐이었다. 솔다토 뒤로 상인 셋이 돈 가방을 들고 서 있었다."],["솔다토","첫 번째 차가 털렸습니다. 그쪽은 저희가 쫓고 있으니 귀 사무소가 남은 상납금을 운반해 주십시오."],["상인","저희는 이미 냈습니다. 이번 차까지 털리면 또 내야 합니까?"],["솔다토","아직 발언을 허락한 적 없습니다."]],win:"수금소에서 상인들은 각자 영수증을 받았다. 한 상인이 두 손으로 영수증을 쥔 채 몇 번이나 감사 인사를 했다.",fail:"가방을 받지 못한 수금소는 상인들에게 미납 통지를 보냈다."},
      {id:"unauthorized-talk",title:"발언 순서",client:"엄지 카포",kind:"수색",attrs:["agi","tec"],need:"search",days:3,task:"접견에서 카포에게 무례를 범한 뒤 도망친 산하 조직 간부의 소재를 확인한다.",scene:[["","솔다토가 대표만 남아 달라고 했다. 뒤늦게 들어온 카포는 자리에 앉자마자 손짓으로 발언을 허락했다."],["카포","제게 직접 가격을 따지던 산하 조직 간부가 있었습니다. 본인의 상급자를 건너뛰고 말이죠."],["카포","저희 얼굴은 그쪽이 잘 압니다. 귀 사무소가 최근 찾았다는 실종자처럼, 소재만 확인해 오십시오."]],win:"카포는 전달받은 주소를 솔다토에게 읽어 주었다. 보수를 받은 대표에게는 접견이 끝났다고 알렸다.",fail:"카포는 추가 의뢰 없이 계약을 종료했다. 산하 조직의 책임자가 대신 불려갔다."},
      {id:"pawned-stock",title:"담보의 값",client:"엄지 산하 사채업자",kind:"일반",attrs:["tec"],chase:"item",need:"investigation",days:4,task:"차용증에 적힌 담보와 폐업 공방의 재고를 대조하고 누락품을 조사한다.",scene:[["사채업자","여기 있는 기계가 다 제 담보였거든요. 그런데 폐업하기 전에 절반을 팔았답니다."],["","그가 차용증 뒤에 엄지 측의 상납일을 적어 두었다."],["사채업자","저도 위에 낼 돈이 있습니다. 재고 조사할 줄 아는 해결사에게 맡기는 게 낫죠. 숫자만 맞춰 주십시오."]],win:"사채업자는 조사표의 누락품 옆에 값을 써 넣었다. 남은 채무액을 계산하더니 보수부터 지불했다.",fail:"사채업자는 남은 담보만으로 상납금을 맞출 수 없다고 투덜거렸다."}
    ],
    index:[
      {id:"blue-bell",title:"세 번 울리는 종",client:"검지 수행자",kind:"수색",attrs:["agi","tec"],days:3,order:"폐업한 시계점에서 파란 종 세 개를 찾아 각각 한 번씩 울린 뒤 마지막 종을 가져오게 하라.",task:"폐업한 시계점에서 파란 종 세 개를 찾아 마지막으로 울린 종을 수행자에게 전달한다.",scene:[["수행자","시계점 안에 들어가라는 문장은 제 지령에 없습니다. 직접 가져오라는 말도 없고요."],["수행자","종을 울리는 순서는 정하지 않았습니다. 하나를 고르실 수 있겠습니까?"]],win:"수행자는 마지막 종을 받아 창틀에 올려놓았다. 보수를 지급하고는 종을 건드리지 않았다.",fail:"수행자는 남은 시간을 확인했다. 다른 사람에게 부탁할 수 있는지 지령을 다시 읽었다."},
      {id:"left-shoe",title:"왼쪽 구두의 숫자",client:"검지 수행자",kind:"일반",attrs:["tec"],chase:"item",days:2,order:"수선점에 맡겨진 왼쪽 구두 가운데 안쪽에 8이 쓰인 한 짝을 받으라.",task:"구두 수선점에서 안쪽에 숫자 8이 적힌 왼쪽 구두를 찾아낸다.",scene:[["수행자","오른쪽 구두는 가져오지 않으셔도 됩니다."],["","수행자가 내놓은 수선점 주소는 세 곳이었다. 구두 주인의 이름은 어느 곳에도 없었다."],["수행자","값이 필요하다면 보수와 별도로 지불하겠습니다."]],win:"수행자는 숫자를 확인하고 구두 한 짝을 받아 갔다. 오른쪽 구두의 행방에는 관심을 보이지 않았다.",fail:"수행자는 다른 수선점에도 같은 구두가 있는지 알아보기로 했다."},
      {id:"seven-steps",title:"일곱 번째 계단",client:"검지 수행자",kind:"호위",attrs:["str","agi"],days:3,order:"지정 건물의 일곱 번째 계단에 닿을 때까지 타인의 호위를 받으라.",task:"지령을 받은 수행자를 지정 건물의 일곱 번째 계단까지 호위한다.",scene:[["수행자","건물을 차지한 사람들이 저를 들여보내지 않더군요."],["수행자","일곱 번째 계단을 밟으면 계약은 끝입니다. 이후에 저를 구하러 오실 필요도 없습니다."]],win:"일곱 번째 계단을 밟은 수행자는 그 자리에서 보수를 건넸다. 해결사들이 떠나는 동안에도 그 계단을 내려오지 않았다.",fail:"수행자는 아직 다른 입구가 남아 있다며 건물 뒤편으로 향했다."},
      {id:"empty-drawer",title:"맨 아래 칸",client:"검지 수행자",kind:"일반",attrs:["str"],foe:"창고를 점거한 조직원",days:4,order:"세 번째 창고의 두 번째 책상, 맨 아래 서랍을 비워 두게 하라.",task:"창고 점거 조직원을 제압하고 지정된 책상의 맨 아래 서랍을 비운다.",scene:[["수행자","창고에 있던 책상까지 팔아 버렸다는 소문이 있습니다. 아직 확인하지는 못했습니다."],["수행자","책상이나 창고를 다른 것으로 바꿔서는 안 됩니다. 적힌 것은 그것뿐입니다."]],win:"수행자가 서랍을 열었다가 닫았다. 창고에 남아 있던 다른 물건은 그대로 두고 나왔다.",fail:"수행자는 창고 주소를 다시 확인하고 다음 사람을 찾아갔다."}
    ],
    middle:[
      {id:"smashed-table",title:"회식 다음 날",client:"중지 작은 아우",kind:"일반",attrs:["str"],foe:"중지의 식구를 폭행한 해결사",need:"combat",days:3,task:"중지의 식구를 폭행한 해결사를 찾아 제압한다.",scene:[["작은 아우","지난번 네 사무소가 잡았던 놈들 있지? 그쪽이랑 거래하는 해결사 하나를 찾고 있어."],["","아우가 휴대폰을 열었다. 식구의 얼굴 절반에 붕대가 감겨 있었다."],["작은 아우","우리 막내가 술값까지 다 냈다는데 왜 맞아야 돼? 형님은 그 집 사장한테 가셨고, 나는 이놈 차례야. 같이 좀 가자."]],win:"아우는 식구에게 전화를 걸어 일이 끝났다고 말했다. 오늘 밥값은 자기가 내겠다며 해결사들을 불렀다.",fail:"아우는 빈손으로 돌아가지 않았다. 다른 식구들에게 상대의 사진을 돌렸다."},
      {id:"broken-chain",title:"생일 선물",client:"중지 작은 누님",kind:"수색",attrs:["agi","tec"],need:"search",days:4,task:"중지 아우의 목걸이를 빼앗아 달아난 자를 찾아 작은 누님에게 소재를 전한다.",scene:[["작은 누님","여기가 사람 잘 찾는다는 그 사무소야? 우리 애가 도둑맞았는데 얼굴도 제대로 못 봤다네."],["","누님이 끊어진 목걸이를 접수대에 놓았다."],["작은 누님","내가 생일에 준 거거든. 똑같은 걸 사 주는 건 쉬워. 근데 그걸 뺏어 간 놈은 따로 찾아야지."]],win:"누님은 주소를 아우들에게 전하고 목걸이 수리점을 예약했다. 막내에게는 저녁에 집에 오라고 했다.",fail:"누님은 아우들에게 사진을 돌렸다. 찾는 일은 끝나지 않았다."},
      {id:"late-brother",title:"비어 있는 밥자리",client:"중지 작은 형님",kind:"일반",attrs:["str"],foe:"중지 아우를 죽인 조직의 행동대원",goal:"사살",need:"combat",grade:5,days:4,scene:[["","작은 형님이 식당에서 나온 참이라며 의자에 앉았다. 사무소의 토벌 실적은 아우에게 미리 알아보라고 했단다."],["작은 형님","우리 식구 죽인 놈들이 셋이야. 둘은 나랑 애들이 맡을 거고, 마지막 하나가 이 골목으로 왔더라고."],["작은 형님","오늘 식구들 다 모이기로 했거든. 그 전까지 끝낼 수 있겠냐?"]],task:"중지 아우를 죽인 조직의 행동대원을 찾아 사살한다.",win:"형님은 상대의 이름에 줄을 긋고 보수를 지급했다. 식당에 전화해 예약 인원은 그대로 두라고 했다.",fail:"형님은 장부를 다시 펼쳤다. 남은 이름은 아우들에게 전해졌다."},
      {id:"family-truck",title:"운전수의 병실",client:"중지 큰 아우",kind:"일반",attrs:["str"],foe:"중지 산하 운송조직 습격범",need:"escort",days:3,task:"중지 산하 운송조직의 차량을 습격하고 운전수를 다치게 한 조직원을 제압한다.",scene:[["큰 아우","우리 식구가 네 사무소 호송 잘한다고 하더라. 운전수 형씨가 입원했는데, 그 차 털어먹은 놈들이 어디로 다니는지도 알아?"],["","큰 아우가 병원비 명세와 상대 조직의 이름을 꺼냈다."],["큰 아우","치료비야 우리가 냈어. 네가 그쪽 사정을 잘 안다니 일 좀 맡기자고."]],win:"큰 아우는 병실에 들러 운전수에게 일 처리가 끝났다고 전했다. 보수는 약속한 액수 그대로였다.",fail:"큰 아우는 운전수에게 걱정하지 말라고 전화했다. 나머지 일은 식구들이 맡았다."}
    ],
    ring:[
      {id:"rust-pigment",title:"같은 초록은 사양합니다",client:"약지 점묘파 스튜던트",kind:"수색",attrs:["agi","tec"],need:"search",days:4,task:"폐쇄된 도금 작업장에서 산화된 구리판과 녹청 안료를 회수한다.",scene:[["스튜던트","폐공방에서 물건 찾아오는 의뢰도 받으시죠? 도슨트가 지난 그림을 두고 초록색이 전부 똑같다더군요."],["","학생이 구리 조각을 꺼냈다. 한쪽에는 푸른 얼룩, 다른 쪽에는 흰 얼룩이 있었다."],["스튜던트","공방에서 새로 만들어 주겠다는 건 거절했습니다. 이런 얼룩이 붙은 것만 가져오세요."]],win:"학생은 구리판을 펼쳐 놓고 몇 군데를 손톱으로 가리켰다. 다음 작품에 쓸 부분이라며 보수를 지불했다.",fail:"학생은 도슨트에게 제출할 습작의 색부터 바꾸기로 했다."},
      {id:"glass-voice",title:"열두 장의 유리",client:"약지 스튜던트",kind:"호위",attrs:["str","agi"],need:"escort",days:3,task:"두께가 서로 다른 주문 제작 유리판을 파손 없이 갤러리까지 운반한다.",scene:[["스튜던트","공방에서 해결사 사무소 하나를 소개해 줬어요. 운송 중에 깨지는 물건은 잘 맡아 준다고."],["","학생은 공방에서 받은 견적서를 내놓았다. 유리판은 열두 장이었다."],["스튜던트","마에스트로께 시연하기 전까지 한 장이라도 빠지면 음을 다시 맞춰야 합니다. 운송료는 더 드릴게요."]],win:"학생은 유리판마다 짧게 소리를 내 보았다. 마지막 판까지 확인하고 갤러리 안쪽으로 옮겼다.",fail:"깨진 판은 다른 학생에게 넘겼다. 예정됐던 시연은 취소되었다."},
      {id:"wild-frame",title:"모델의 빈자리",client:"약지 야수파 도슨트",kind:"일반",attrs:["agi"],chase:"person",human:true,need:"search",grade:5,days:3,task:"도망친 전시 모델의 소재를 확인하고 생포하여 갤러리에 인계한다.",scene:[["도슨트","우리 학생이 모델을 놓쳤습니다. 이 근처에서 사람 찾는 일은 귀 사무소가 제법 잘한다고 들었어요."],["","그녀는 전시 예정작의 사진을 가져왔다. 사진 속 받침대 하나가 비어 있었다."],["도슨트","새 모델을 쓰자는 말도 나왔는데, 이미 만든 작품에 맞추려면 그 사람이어야 합니다."]],win:"도슨트는 모델을 인수하고 학생에게 작업실 열쇠를 맡겼다. 전시 날짜는 바뀌지 않았다.",fail:"도슨트는 빈 받침대를 다른 작품에 쓰라고 했다. 학생은 새 모델을 찾으러 나갔다."},
      {id:"warm-colors",title:"출품 전날의 안료",client:"약지 점묘파 도슨트",kind:"일반",attrs:["str"],foe:"재료 창고를 차지한 불법 거래상",human:true,need:"combat",grade:5,days:2,task:"재료 거래상을 제압하고 주문한 인체 재료가 든 상자를 회수한다.",scene:[["도슨트","학생의 재료를 넘겨주기로 한 거래상이 출품 날짜를 알고 값을 올렸더군요."],["","견적서에 적힌 품목을 본 동료가 대표 쪽을 쳐다보았다. 평범한 물감 재료는 아니었다."],["도슨트","저 사람과 가격 이야기를 더 하고 싶지는 않습니다. 재료는 이미 산 것이니 돌려받으면 돼요."]],win:"도슨트는 상자를 학생에게 넘겼다. 학생은 작품의 제목을 적은 명패를 꺼냈다.",fail:"도슨트는 기한이 지난 재료를 받지 않았다. 학생에게 다음 심사에 낼 작품을 다시 정하라고 했다."}
    ]
  };
  const fingerReprisal={
    index:{foe:"검지 대행자",title:"간판 앞으로",line:[["","흰 망토를 걸친 사람이 사무소 문을 열었다. 의뢰서를 꺼내는 대신 작은 쪽지를 펼쳤다."],["대행자","오늘 제게 온 지령에 이곳의 간판과 대표가 적혀 있습니다."],["대행자","이전 의뢰에 대한 일은 아닙니다. 제가 받은 지령을 이행하겠습니다."]],win:"검지 조직원은 쪽지를 접고 물러났다. 지령의 다른 내용은 확인할 수 없었다.",fail:"검지 조직원은 사무소를 떠나기 전 간판을 확인했다. 다음 지령은 아직 오지 않았다."},
    thumb:{foe:"엄지 솔다토",title:"예의를 가르치는 손님",line:[["","붉은 코트를 입은 솔다토가 다시 찾아왔다. 이번에는 혼자가 아니었다."],["솔다토","카포께 보고드렸습니다. 사무소가 보인 처신에 문제가 있다고 하시는군요."],["솔다토","말로 끝내라는 지시는 받지 않았습니다."]],win:"솔다토는 쓰러진 동료를 데리고 물러났다. 더는 말을 섞지 않았다.",fail:"솔다토는 카포께 결과를 보고하겠다며 돌아갔다."},
    middle:{foe:"중지 작은 아우",title:"새로 적힌 이름",line:[["","문을 열고 들어온 아우가 앙갚음 장부를 펼쳤다. 이번 페이지에는 사무소 이름이 적혀 있었다."],["작은 아우","식구 일인데 모른 척하겠다면서? 형님이 그럼 우리도 가만있을 이유 없다고 하시더라."],["작은 아우","자, 누구부터 나올래?"]],win:"아우는 일어나지 못하는 동료를 부축했다. 장부를 챙겨 골목 밖으로 나갔다.",fail:"아우는 장부를 펴고 집행한 건을 표시했다. 남은 식구들에게 연락했다."},
    ring:{foe:"약지 인체 예술 분파 스튜던트",title:"대체 재료",line:[["","작업복을 입은 스튜던트가 사무소를 찾아왔다. 그는 해결사들을 차례로 살폈다."],["스튜던트","도슨트께서 모델을 새로 구해 오라고 하셨거든요. 지난번에 보니 여기에도 괜찮은 분이 계시더라고요."],["","학생이 들고 있던 도구를 꺼냈다."]],win:"스튜던트는 도구를 떨어뜨리고 도망쳤다. 사무소에는 빈 재료 상자만 남았다.",fail:"학생은 도구를 거두며 이번 작업에 쓸 재료는 다른 곳에서 구하겠다고 했다."}
  };
  function fingerState(){
    const x=state();
    if(!x.fingerJobs||typeof x.fingerJobs!=="object"||Array.isArray(x.fingerJobs))x.fingerJobs={};
    const f=x.fingerJobs;
    if(!Array.isArray(f.seen))f.seen=[];
    return f;
  }
  function fingerRisk(key,job,rude=false){
    if(key==="thumb")return rude?1:.70;
    if(key==="middle")return .95;
    if(key==="ring"&&job.human)return .20;
    return 0;
  }
  function fingerDecline(key,job,rude=false){
    const f=fingerState(), risk=fingerRisk(key,job,rude);
    const attacked=risk>0&&Math.random()<risk;
    if(attacked&&!f.reprisal)f.reprisal={key,job:job.id,due:S.day};
    const note=key==="index"?"수행자는 지령의 마지막 문장을 확인하고 자리를 떴다.":attacked?
      ({thumb:"솔다토가 답변을 카포에게 보고했다. 엄지가 사무소의 처신을 문제 삼았다.",middle:"아우가 사무소 이름을 앙갚음 장부에 적었다.",ring:"도슨트가 학생에게 다른 재료를 찾아오라고 했다. 학생은 사무소를 눈여겨보았다."})[key]:
      ({thumb:"솔다토는 카포에게 보고하겠다고 하고 물러났다.",middle:"아우는 불쾌한 얼굴로 돌아갔다. 이번 건은 식구끼리 처리하겠다고 했다.",ring:"약지는 다른 재료를 구하기로 했다."})[key];
    log(factions[key].name+" · "+job.title,note);
    return attacked;
  }
  // 발주 사유에 맞는 실적이 쌓여야 조직이 의뢰를 맡긴다.
  function eligibleFingerJobs(key){
    const x=state(), grade=Number(S.officeGrade)||9;
    return fingerJobs[key].filter(j=>grade<=(j.grade||factions[key].grade)&&(!j.need||(Number(x.wins[j.need])||0)>=1));
  }
  function fingerOfferReady(){
    const f=fingerState();
    if(f.pending!=null||f.reprisal||S.day<(f.nextDay||12))return [];
    const eligible=Object.keys(fingerJobs).filter(k=>S.day>=factions[k].day&&eligibleFingerJobs(k).length);
    if(eligible.length>1&&f.lastKey)return eligible.filter(k=>k!==f.lastKey);
    return eligible;
  }
  function indexAddress(){
    const n=S.district?.n||4;
    return n+"구 뒷골목";
  }
  function offerScene(key,job){
    if(key!=="index")return job.scene;
    const ordinal=3+hash(String(S.runKey||S.officeName)+":"+S.day+":"+job.id)%23;
    const text=indexAddress()+"을 돌아 "+ordinal+"번째로 마주치는 사무소의 대표에게 다음 일을 의뢰하라. "+job.order+" 기한은 "+job.days+"일. 거절하면 더 요구하지 말고 돌아가라.";
    return [["","수행자가 대표의 이름을 확인한 뒤 지령서를 내밀었다. 골목을 돌며 사무소를 세었다고 한다."],["지령서",text],...job.scene];
  }
  function indexAttackScene(d){
    const ordinal=3+hash(String(S.runKey||S.officeName)+":"+S.day+":attack")%23;
    return [d.line[0],["지령서",indexAddress()+"을 돌아 "+ordinal+"번째로 마주치는 사무소의 간판을 확인하라. 그 사무소의 대표와 전투하라."],...d.line.slice(1)];
  }
  async function startFingerOffer(testKey=null,testJob=null){
    const keys=testKey?[testKey]:fingerOfferReady();if(!keys.length)return;
    const game=S,f=fingerState(),key=keys[Math.floor(Math.random()*keys.length)],jobs=testKey?fingerJobs[key]:eligibleFingerJobs(key);
    if(!testKey&&key==="index"&&Math.random()<.12){
      f.lastKey=key;f.nextDay=S.day+6;f.reprisal={key:"index",job:"independent-prescript",due:S.day,independent:true};
      save();return startFingerDefense();
    }
    let pool=jobs.filter(j=>!f.seen.includes(j.id));
    if(!pool.length)pool=jobs.filter(j=>j.id!==f.lastJob);
    if(!pool.length)pool=jobs;
    const job=(testJob&&jobs.find(j=>j.id===testJob))||pool[Math.floor(Math.random()*pool.length)];
    if(!job)return;
    const jobScene=offerScene(key,job);
    const answer=await vnPlay(factions[key].name+" · "+job.title,jobScene,"어떻게 답할까?",[
      {t:"의뢰를 게시판에 올린다.",k:1},
      {t:key==="thumb"?"죄송합니다만, 지금은 맡기 어렵겠습니다.":"이번 의뢰는 맡지 않겠습니다.",k:0},
      ...(key==="thumb"?[{t:"싫습니다. 다른 데 알아보시죠.",k:-1}]:[])
    ]);
    if(S!==game||!answer||(!testKey&&!fingerOfferReady().includes(key))||f.pending!=null||f.reprisal)return;
    f.lastKey=key;f.lastJob=job.id;f.nextDay=S.day+6;f.seen=[...f.seen.filter(id=>id!==job.id),job.id];
    if(key==="index"&&typeof ac==="function"){ac("idxGot");achCheck();}
    if(answer.k!==1){
      if(typeof Araya!=="undefined")Araya.refuse(key);
      const attack=fingerDecline(key,job,answer.k===-1);save();render();
      if(attack&&S===game&&S.fixers.some(canGo))await startFingerDefense();
      return;
    }
    const grade=Math.max(1,Math.min(9,Number(S.officeGrade)||8));
    const q=makeRequest(grade,{kind:job.kind,attrs:job.attrs.slice(),goal:job.goal||"제압",noRelic:true,noAnomaly:true,noKw:true});
    Object.assign(q,{client:job.client,text:job.task,story:[...jobScene.map(([speaker,line])=>speaker?speaker+": "+line:line),job.task],storyAuth:true,spVN:true,companionTitle:factions[key].name+" · "+job.title,officeExpansion:{type:"fingerJob",key,job:job.id},deadline:job.days,loot:null,foe:job.foe||null,chase:job.chase||null});
    delete q.sourceText;S.requests.unshift(q);f.pending=q.id;log(q.companionTitle,"게시판에 의뢰가 올라왔다.");save();render();
  }
  async function startFingerDefense(){
    const game=S,f=fingerState(),r=f.reprisal;
    if(!r||r.requestId!=null||!S.fixers.some(canGo)||!forgottenAllowed(null))return;
    let d=fingerReprisal[r.key];if(!d)return;
    if(r.key==="index"&&Number(S.officeGrade)>3)d={...d,foe:"검지 수행자",line:d.line.map(([speaker,line])=>[speaker==="대행자"?"수행자":speaker,line])};
    const defenseScene=r.key==="index"?indexAttackScene(d):d.line;
    const grade=Math.max(1,Math.min(9,(Number(S.officeGrade)||8)-1));
    const q=makeRequest(grade,{kind:"일반",attrs:["str"],goal:"제압",noRelic:true,noAnomaly:true,noKw:true});
    Object.assign(q,{client:r.key==="index"?"검지의 지령":factions[r.key].name+"의 습격",foe:d.foe,goal:"제압",text:"사무소에 들이닥친 조직원을 막아낸다.",story:[...defenseScene.map(([speaker,line])=>speaker?speaker+": "+line:line),"사무소에 들이닥친 조직원을 막아낸다."],storyAuth:true,spVN:true,companionTitle:d.title,officeExpansion:{type:"fingerDefense",key:r.key,job:r.job},fingerDefense:true,companionDirect:true,accepted:true,deadline:null,reward:0,loot:null,chase:null});
    delete q.sourceText;
    if(!forgottenAllowed(q))return;
    S.requests.unshift(q);r.requestId=q.id;save();
    await vnPlay(d.title,defenseScene,null,null);
    if(S!==game||!S.requests.includes(q))return;
    render();
    const team=S.fixers.filter(canGo).sort((a,b)=>a.grade-b.grade||b.hp-a.hp).slice(0,partyMax(q)).map(v=>v.id);
    if(team.length)await dispatch(q.id,team,"play");
  }

  // #fxtest 전용: 사무소 등급·일수 조건을 우회하되 실제 의뢰와 보복 판정은 동일하게 실행한다.
  async function testFinger(key,jobId,defense=false){
    if(!FXTEST||!S||S.over||!fingerJobs[key])return;
    const f=fingerState();
    if(f.pending!=null&&!S.requests.some(q=>q.id===f.pending))delete f.pending;
    if(f.reprisal?.requestId!=null&&!S.requests.some(q=>q.id===f.reprisal.requestId))delete f.reprisal;
    if(defense&&f.reprisal&&f.reprisal.requestId==null)return startFingerDefense();
    if(f.pending!=null||f.reprisal){toast("먼저 게시된 손가락 의뢰 또는 보복을 처리해 주세요.");return;}
    if(defense){
      if(!fingerReprisal[key])return;
      if(!S.fixers.some(canGo)){toast("출동 가능한 해결사가 필요합니다.");return;}
      f.reprisal={key,job:key==="index"?"independent-prescript":jobId,due:S.day,independent:key==="index"};save();return startFingerDefense();
    }
    return startFingerOffer(key,jobId);
  }
  function finishFinger(q,result,lines){
    const tag=q.officeExpansion,f=fingerState();
    if(tag.type==="fingerDefense"){
      if(f.reprisal?.requestId!==q.id||!["success","failure"].includes(result))return;
      const d=fingerReprisal[tag.key],note=result==="success"?d.win:d.fail;
      if(result==="success"&&typeof ac==="function"){ac("fingerDefense");achCheck();}
      delete f.reprisal;log(d.title,note);if(Array.isArray(lines))lines.push(esc(note));return;
    }
    const job=fingerJobs[tag.key]?.find(j=>j.id===tag.job);if(!job)return;
    const declined=result==="decline"||result==="expired"&&!q.accepted;
    // 게시된 의뢰의 조직 정보로 거절을 판정한다. 저장된 pending은 보조 상태일 뿐이다.
    const matchesPending=f.pending!=null&&String(f.pending)===String(q.id);
    if(declined){
      if(q.fingerDeclineSettled||(!matchesPending&&!S.requests.includes(q)))return false;
      q.fingerDeclineSettled=true;
      if(result==="decline"&&typeof Araya!=="undefined")Araya.refuse(tag.key);
      if(matchesPending)delete f.pending;
      f.nextDay=Math.max(f.nextDay||0,S.day+3);
      return fingerDecline(tag.key,job);
    }
    if(q.fingerSettled||q.fingerDeclineSettled||(!matchesPending&&!S.requests.includes(q)))return;
    q.fingerSettled=true;
    if(result==="success"&&typeof ac==="function"){
      ac("finger_"+tag.key);
      if(tag.key==="index")ac("idxDone");
      achCheck();
    }
    if(matchesPending)delete f.pending;f.nextDay=Math.max(f.nextDay||0,S.day+3);
    const note=result==="success"?job.win:job.fail;
    log(q.companionTitle,note);if(Array.isArray(lines))lines.push(esc(note));
  }

  function hash(s){let h=2166136261;for(const c of String(s)){h=Math.imul(h^c.charCodeAt(0),16777619);}return h>>>0;}
  function state(g=S){
    const isRecord=value=>value && typeof value==="object" && !Array.isArray(value);
    if(!isRecord(g.officeOperations)){
      g.officeOperations=isRecord(g.officeExpansion) ? g.officeExpansion : {};
    }
    const x=g.officeOperations;
    for(const key of ["wins","investments","personal"]){
      if(!isRecord(x[key]))x[key]={};
    }
    // 기존 저장 자료에서 폐기된 연계 의뢰만 정리한다. 완료한 일의 이력은 보존한다.
    if(x.factions)delete x.factions;
    if(Array.isArray(g.requests)&&g.requests.some(q=>q.officeExpansion?.type==="faction"))g.requests=g.requests.filter(q=>q.officeExpansion?.type!=="faction");
    if(!isRecord(x.values))x.values={people:0,contract:0};
    if(!Array.isArray(x.history))x.history=[];
    return x;
  }
  function profile(f,g=S){const h=hash((g.runKey||g.officeName||"")+":"+f.id), caseIndex=f.previousSoleSurvivor?6:h%6, c=personal[caseIndex];const stats=f.stats||{};const talent=Object.entries({str:"완력",agi:"민첩",tec:"손재주",wil:"정신적 인내"}).sort((a,b)=>(Number(stats[b[0]])||0)-(Number(stats[a[0]])||0))[0][1];return {age:f.openingAge||22+(h%24),talent,past:f.isLeader?"사무소 설립자":c.past,goal:f.isLeader?"사무소를 운영하고 빚을 청산하는 것":c.goal,caseIndex};}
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
  function category(q){if(q.bloodfiend||q.bloodHuntType)return "bloodHunter";if(q.abno||q.distFoe||q.kind==="환상체"||/^뒤틀림/.test(q.kind||""))return "anomaly";if(q.kind==="호위")return "escort";if(q.kind==="수색")return "search";if(q.attrs?.includes("tec")&&!q.goal)return "investigation";return "combat";}
  function level(n){return n>=15?2:n>=5?1:0;}
  function adjust(q){if(!S||q.officeExpansion||q.boss||q.special||q.arc||q.prescript||q.synd||q.relic)return q;const x=state(),k=category(q),b=level(x.wins[k]||0)*.05+plans.reduce((s,p)=>s+(x.investments[p.id]&&p.k.includes(k)?p.bonus:0),0);if(b>0){q.reward=Math.round(q.reward*(1+b)/100)*100;q.expansionBonus=Math.round(b*100);}return q;}
  function log(title,note){const x=state();x.history.unshift({day:S.day,title,note});x.history=x.history.slice(0,60);addLog(title+" · "+note);}
  function value(k,n=1){const x=state();if(k==="people"||k==="contract")x.values[k]=Math.min(999,(Number(x.values[k])||0)+n);}
  function record(q,team,success,lines){if(!S||!q)return;const x=state();if(success&&q.kind!=="특색 심사"){const k=category(q);x.wins[k]=(x.wins[k]||0)+1;if(q.kind==="호위")value("people");else value("contract");}finish(q,success?"success":"failure",team,lines);}
  function finish(q,result,team=[],lines=[]){
    const tag=q?.officeExpansion;if(!tag||!S)return;
    if(tag.type==="fingerJob"||tag.type==="fingerDefense")return finishFinger(q,result,lines);
    if(tag.type!=="personal")return;
    const x=state(),entry=x.personal[tag.key];if(!entry||entry.pending!==q.id)return;
    delete entry.pending;entry.lastDay=S.day;entry.lastResult=result;
    const f=S.fixers.find(v=>String(v.id)===tag.key),c=personal[entry.caseIndex];if(!c)return;
    if(result==="success"&&f&&team.some(v=>v.id===f.id)){
      entry.step++;changeFixerTrust(f,4,"개인 의뢰를 함께 마쳤다");
      if(entry.step>=2){entry.ending=c.end;value("people",3);}else entry.ending=null;
    }else if(result==="success"&&f){
      entry.step++;changeFixerTrust(f,1,"개인 의뢰를 대신 처리했다");if(entry.step>=2)entry.ending=c.end;
    }else{entry.ending=c.fail;if(f)changeFixerTrust(f,-2,"개인 의뢰를 마치지 못했다");}
    log(c.title,entry.ending||"첫 의뢰를 마쳤다. 다음날 후속 의뢰를 받을 수 있다.");
    if(Array.isArray(lines))lines.push('<span style="color:#d8c9a0">개인 이야기 · '+esc(entry.ending?"후일담을 확인할 수 있다.":"후속 의뢰가 준비된다.")+'</span>');
  }
  function post(kind,attrs,client,title,description,story,tag){const grade=Math.max(1,Math.min(9,(Number(S.officeGrade)||8)+1));const q=makeRequest(grade,{kind,attrs,noRelic:true,noAnomaly:true,noKw:true,goal:"제압"});Object.assign(q,{client,text:description,story:[story,description],companionTitle:title,officeExpansion:tag,deadline:4,loot:null,foe:null,chase:null});delete q.sourceText;delete q.storyAuth;S.requests.unshift(q);return q;}
  function personalReady(f){const x=state(),entry=x.personal[String(f.id)];if(entry?.pending||entry?.ending||entry?.lastDay===S.day)return false;return !f.isLeader&&(f.done||0)>=3&&fixerTrust(f)>=55&&S.day-(f.hiredDay||1)>=5&&(!f.founder||S.officeStory?.companions?.ended||S.day>=105);}
  async function startPersonal(f){if(!personalReady(f))return;const game=S,x=state(),key=String(f.id),p=profile(f),e=x.personal[key]||{caseIndex:p.caseIndex,step:0};const c=personal[e.caseIndex],j=c.jobs[e.step];if(!j)return;const personality=f.personality||"";const voices={"공격적":["괜히 돌아가면서 시간 끌 생각은 없습니다.","이번에는 직접 가겠습니다."],"신중함":["먼저 계약 조건부터 확인해 주셨으면 합니다.","지난번에 확인한 것부터 다시 살펴보겠습니다."],"헌신":["제가 맡은 일이라 끝까지 보고 싶습니다.","동행해 주시면 고맙겠습니다."],"냉소":["돈이 될 만한 얘기는 아니죠. 그래도 제 일이라서요.","이쯤 됐으면 마무리는 봐야죠."],"충동적":["지금 갈 수 있으면 좋겠습니다.","이번에는 기다리지 않고 가 보죠."],"침착함":["일정은 사무소 사정에 맞추겠습니다.","남은 일도 순서대로 처리하겠습니다."],"집요함":["이제 와서 모른 척하고 싶지는 않습니다.","끝까지 확인할 생각입니다."],"낙천적":["이번에 잘 풀리면 좋겠네요.","여기까지 왔는데 잘 되겠죠."],"비관적":["잘 풀릴 거라고는 기대하지 않습니다만.","여기서 또 틀어지지는 않았으면 좋겠습니다."],"오만함":["제 몫은 알아서 해낼 수 있습니다.","남은 일은 제가 마무리하죠."],"소심함":["괜찮으시다면, 같이 가 주실 수 있을까요?","혼자 가는 건 조금 걱정됩니다."],"정의감":["그대로 두면 다른 사람도 손해를 볼 겁니다.","적어도 맡은 사람에게는 책임을 다해야죠."],"탐욕":["일을 맡는다면 적어도 받을 건 받아야겠죠.","이번 몫은 제대로 계산해 두겠습니다."],"다정함":["바쁘시다면 먼저 말씀해 주세요. 다른 사람에게도 폐를 끼치고 싶지 않아서요.","다들 무사했으면 좋겠습니다."],"무심함":["급하지는 않습니다. 시간 되면 가죠.","일단 마저 해 두겠습니다."],"광기":["이렇게 다시 볼 일이 생길 줄은 몰랐네요. 재미있죠?","어디까지 가는지 끝은 봅시다."]};const line=(e.step===0?c.intro:"지난번에 부탁드린 일 말인데요. 마저 처리해야 할 일이 생겼습니다.")+" "+(voices[personality]?.[e.step]||"시간을 내 주시면 고맙겠습니다.");const cost=Math.max(1000,Math.round((REQ_BASE[Math.max(1,Math.min(9,f.grade))]?.[0]||3375)*.3/100)*100);const choice=await modal(esc(c.title),`<p><b>${esc(f.name)}</b> · ${esc(personality)}</p><p>${esc(line)}</p><p>${esc(j[1])}</p>${e.step===0?`<p class="muted">사전 조사비 ${won(cost)}을 지원하면 개인 신뢰 +3, 인원 보호 성향 +2. 의뢰는 별도로 수행해야 합니다.</p>`:""}`,[{t:"나중에",v:"later"},{t:"정식 의뢰로 접수한다",v:"contract",primary:true},...(e.step===0&&S.money>=cost?[{t:"사전 조사비를 지원하고 접수한다",v:"support"}]:[])]);if(!["contract","support"].includes(choice)||S!==game||!S.fixers.includes(f)||!personalReady(f))return;if(choice==="support"){if(e.step!==0||S.money<cost)return;S.money-=cost;changeFixerTrust(f,3,"개인 의뢰 사전 조사비 지원");value("people",2);e.supported=true;}else value("contract");x.personal[key]=e;const q=post(j[2],j[3],j[4],j[0],j[1],line,{type:"personal",key});e.pending=q.id;log(c.title,f.name+"의 의뢰를 게시했다.");save();render();}
  function factionReady(key){return fingerOfferReady().includes(key);}
  function nextFactionStory(){
    const fingers=fingerState();
    if(fingers.pending!=null&&!S.requests.some(q=>q.id===fingers.pending))delete fingers.pending;
    if(fingers.reprisal?.requestId!=null&&!S.requests.some(q=>q.id===fingers.reprisal.requestId))delete fingers.reprisal;
    if(fingers.reprisal&&fingers.reprisal.requestId==null&&S.fixers.some(canGo)&&forgottenAllowed(null))return {kind:"officeFaction",key:"fingerDefense"};
    if(fingerOfferReady().length)return {kind:"officeFaction",key:"fingerOffer"};
    return null;
  }
  async function factionFollowup(){/* 구 연계 사건은 더 이상 발생하지 않는다. */}
  async function startFaction(key){
    if(key==="fingerOffer")return startFingerOffer();
    if(key==="fingerDefense")return startFingerDefense();
  }
  async function invest(id){const p=plans.find(v=>v.id===id);if(!p)return;const game=S,x=state();if(x.investments[id]||S.officeGrade>p.grade||S.money<p.cost)return;const ok=await confirmBox(p.name,won(p.cost)+"을 지출한다. "+p.desc+". 신규 일반 의뢰부터 적용되며 기존 보수는 변경하지 않는다.");if(!ok||S!==game||x.investments[id]||S.money<p.cost||S.officeGrade>p.grade)return;S.money-=p.cost;x.investments[id]={day:S.day,cost:p.cost};value("contract",2);log("사무소 투자",p.name);save();render();}
  function direction(){const x=state(),rank=Object.entries(disciplines).sort((a,b)=>(x.wins[b[0]]||0)-(x.wins[a[0]]||0));const top=(x.wins[rank[0][0]]||0)>=5?rank[0][1]+" 전문":"종합 사무소";const a=x.values.people||0,b=x.values.contract||0;return top+" · "+(a+b<5||Math.abs(a-b)<3?"균형 운영":a>b?"인원 보호 중시":"계약 이행 중시");}
  async function open(){if(!S||S.over||S.ending||scene)return;const game=S;let again=true;while(again&&S===game&&!S.over){again=false;const x=state();let selected=null;const panel=`<p><b>${esc(direction())}</b> · ${esc(S.officeName)}<br><span class="muted">신규 의뢰의 성공과 이야기 선택으로 전문 분야가 형성됩니다. 현재 회차에서만 적용됩니다.</span></p><div class="kv">${Object.entries(disciplines).map(([k,n])=>`<span>${n}</span><b>${x.wins[k]||0}건 · 보수 ${level(x.wins[k]||0)*5}% 가산</b>`).join("")}<span>인원 보호 / 계약 이행</span><b>${x.values.people||0} / ${x.values.contract||0}</b></div><h4>사무소 장기 목표</h4><p>보유 자금 ${won(S.money)} · 남은 빚 ${won(S.debt)}</p><div class="list">${plans.map(p=>`<div class="item"><div><b>${p.name}</b><div class="d">${p.desc} · ${p.grade}급 이상</div><div class="d">${x.investments[p.id]?"완료":won(p.cost)+" · "+Math.floor(Math.min(1,S.money/p.cost)*100)+"% 확보"}</div></div><button data-ox="invest:${p.id}" ${x.investments[p.id]||S.officeGrade>p.grade||S.money<p.cost?"disabled":""}>${x.investments[p.id]?"완료":"투자"}</button></div>`).join("")}</div><h4>동료의 개인 이야기</h4><div class="list">${S.fixers.filter(f=>!f.isLeader).map(f=>{const p=profile(f),e=x.personal[String(f.id)],ready=personalReady(f);return `<div class="item" style="flex-wrap:wrap"><div><b>${esc(f.name)}</b><div class="d">${esc(p.past)} · ${esc(p.goal)}</div><div class="d">${e?.ending?esc(e.ending):e?.pending?"게시판에 의뢰가 올라와 있다.":ready?esc(personal[p.caseIndex].title):"함께 의뢰를 수행하며 신뢰를 쌓는다."}</div></div><button data-ox="personal:${esc(String(f.id))}" ${ready?"":"disabled"}>이야기 듣기</button></div>`;}).join("")}</div><h4>사무소의 지난 일</h4>${x.history.length?x.history.slice(0,12).map(h=>`<p class="muted">${h.day}일차 · ${esc(h.title)} · ${esc(h.note)}</p>`).join(""):"<p class='muted'>아직 남긴 일이 없다.</p>"}`;await modal("사무소 운영",panel,[{t:"닫기"}],false,root=>{root.addEventListener("click",e=>{const b=e.target.closest("[data-ox]");if(!b||b.disabled)return;selected=b.dataset.ox;root.querySelector(".mf button")?.click();});});if(!selected||S!==game)break;const [type,key]=selected.split(":");if(type==="invest")await invest(key);if(type==="personal"){const f=S.fixers.find(v=>String(v.id)===key);if(f)await startPersonal(f);}again=true;}}
  return {state,profile,appearance,category,level,adjust,record,finish,direction,open,plans,factions,personal,hash,personalReady,factionReady,startPersonal,startFaction,nextFactionStory,factionFollowup,invest,fingerJobs,fingerRisk,fingerState,testFinger,resolveFingerReprisal:startFingerDefense};
})();
