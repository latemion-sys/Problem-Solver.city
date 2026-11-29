"use strict";

const companionCasebook = {
  gate:{
    title:"빨간 셔터", foe:"셔터 앞의 수금책", fatal:true,
    opening:"예전에 저한테 셔터 내리라고 시킨 사람이 왔어요. 안에 애가 있는 걸 알면서도 내렸습니다. 그 장본인이 이번엔 애 아버지한테 돈을 받으러 간답니다.",
    help:"네가 문을 열어. 돈 받으러 온 사람은 내가 맡지.",
    decline:"그 집 앞에서 칼부터 뽑을 거면 사무소 이름은 대지 마.",
    other:"수금 날짜를 아버지한테 알려 줘. 그 전에 집을 비울 수 있게.",
    request:"수금책이 도착하기 전에 세입자가 나올 통로를 확보한다. 지난번 셔터를 내렸던 동료가 길을 안다.",
    win:"아버지가 비상 계단에서 아이 신발 한 짝을 주워 들었다. 둘이 길을 건널 때까지 아무도 셔터를 내리지 않았다.",
    loss:"셔터가 반쯤 열린 자리에서 발자국이 끊겼다. 건너편 집은 끝내 문을 열지 않았다.",
    alternate:"트럭 기사가 뒷칸에서 운동화 두 짝을 던져 주었다. 아이는 어느 쪽부터 신어야 하는지 몰라 둘 다 무릎 위에 올렸다.",
    echo:"그 집 아이가 한 뼘 자랐다며 헌 운동화 한 켤레를 두고 갔다. 이번에는 짝이 맞는다."
  },
  stamp:{
    title:"뒤집힌 도장",
    opening:"제가 찍은 도장, 거꾸로 찍혀 있죠. 그래서 기억합니다. 원본에는 빈 컨테이너라고 적혀 있었어요. 뒤늦게 보니까 사람 이름이 열셋이나 붙었고요.",
    help:"원본부터 찾자. 네 도장도 사진에 남겨.",
    decline:"내 이름까지 올릴 일은 아니야. 그 서류는 네가 챙겨.",
    other:"서명한 사람들부터 찾아. 증언을 받을 때마다 사본을 한 장씩 줘.",
    request:"야적장 접수소에서 도장이 거꾸로 찍힌 원본 운송장을 찾는다.",
    win:"열세 번째 이름 옆에 주소가 남아 있었다. 그 집은 지금도 운송편이 돌아오면 받을 수 있게 현관을 비워 둔다.",
    loss:"접수소의 보관 기한은 사흘이었다. 운송장이 어디서 바뀌었는지 말할 수 있는 사람은 본인뿐이다.",
    alternate:"일곱 장에 서로 다른 주소가 적혔다. 적어도 누가 원본을 가져가도 일곱 집을 다 돌기는 어려울 것이다.",
    echo:"일곱 집 중 한 곳에서 주소를 고쳐 달라는 엽서가 왔다. 이제는 도장을 똑바로 찍어 달라는 말도 적혀 있었다."
  },
  medicine:{
    title:"약 타는 날",
    opening:"이번 달부터 약이 안 나온답니다. 그 사람 이름으로는 못 준대요. 지난달부터 석 달 치 외상은 계속 그 이름으로 달아 놓던데.",
    help:"약방에 같이 가자. 외상 장부부터 보여 달라고 해.",
    decline:"우리 명의로 새 외상은 못 달아. 지난번 대금도 아직 남았어.",
    other:"내가 이틀 몫은 보탤게. 처방전을 들고 다른 약방부터 돌자.",
    request:"환자 이름이 남아 있는 외상 장부를 확인해 이미 지불한 약값을 증명한다.",
    win:"약사가 날짜가 찍힌 영수증을 보고 조제실로 들어갔다. 한참 뒤 선반에서 바스락거리는 소리가 났다.",
    loss:"조제실 불이 꺼졌다. 가져갈 약은 없고 다음 달 외상 장부만 새것으로 바뀌어 있었다.",
    alternate:"두 번째 약방은 종이봉투에 환자 이름을 써 주었다. 이번에는 돈을 먼저 받지 않았다.",
    echo:"빈 약 봉투에 새 진료소 주소가 적혀 왔다. 환자 이름은 봉투 양쪽에 쓰여 있다."
  },
  wage:{
    title:"열아홉 번째 이름",
    opening:"여기, 일당 받을 사람 열여덟이죠. 정작 수레를 밑에서 떠받친 사람은 명단에 없어요. 제가 그날 시간 적었거든요. 제 이름 옆에 있었습니다.",
    help:"반장한테 명단 가져가자. 받은 사람들 앞에서 다시 세어 봐.",
    decline:"못 받은 일당까지 우리가 받아 내면 내일 출동할 사람 없어.",
    other:"각자 얼마 받았는지 적어 오라고 해. 그 사람 몫부터 모을 수 있나 보자.",
    request:"창고에서 일당 지급표와 출입기록을 찾아 누락된 노동자를 확인한다.",
    win:"반장이 사람들 앞에서 동전을 다시 셌다. 열아홉 번째 몫을 구석에 놓고서야 다들 집에 갔다.",
    loss:"반장은 일을 소개해 준 사람한테 받으라는 말만 했다. 소개해 준 사람은 창고 옆 방에서 이미 짐을 뺐다.",
    alternate:"푼돈이 든 봉투가 열여덟 개 모였다. 가장 두꺼운 건 반장 것이었다. 이름은 안 썼지만 다들 글씨를 알아봤다.",
    echo:"수레 밑으로 들어가는 사람도 근무표에 이름을 적게 됐다. 멀쩡한 장갑을 받았다는 소식이 먼저 왔다."
  },
  bridge:{
    title:"다리 밑의 자전거", foe:"다리 입구를 막은 해결사", fatal:true,
    opening:"그때 수레에서 애를 빼낸 게 접니다. 집에 못 간 여동생이 자전거를 다리에 걸어 뒀어요. 오늘 그 고리에 새 자물쇠가 걸려 있던데요.",
    help:"네가 자물쇠를 풀 때까지 내가 다리 입구에 있을게.",
    decline:"지금 그 다리로는 못 보내. 어제도 거기서 구급차만 두 대 나왔어.",
    other:"애가 아는 사람이면 나올 거야. 자전거 옆에 우리 쪽 연락처를 달아 두자.",
    request:"교각 아래에서 자전거의 주인을 추적하고 길을 막는 사람을 제압한다.",
    win:"다리 아래에서 벨이 두 번 울렸다. 바퀴가 하나밖에 없어서 둘이 자전거를 들고 나왔다.",
    loss:"사람들이 다리 난간에 기대서 아래를 보고 있었다. 자물쇠와 자전거는 이미 안 보였다.",
    alternate:"사흘 뒤 다른 사람이 연락했다. 애는 다리 아래에서 지낸 적은 있지만 요즘은 시장에서 방을 얻었다고 했다.",
    echo:"자전거 벨이 사무소로 왔다. 이제 다리 건너 편지 배달을 하는데, 자전거는 멀쩡한 걸로 바꿨다고 한다."
  },
  clock:{
    title:"늦는 시계",
    opening:"창고 시계가 칠 분 느립니다. 교대 때마다 칠 분씩 사라진다고 했더니, 오늘 들어간 사람은 애초에 근무자가 아니었다고 하더군요.",
    help:"시계가 몇 시를 가리켰는지부터 적자. 교대 조가 돌아오기 전에.",
    decline:"거기까지 우리한테 맡기라고 도장 찍은 사람은 없어.",
    other:"창고 밖에서 확인하자. 전차 정류장에 찍힌 표 시간이 남아 있을 거야.",
    request:"창고의 교대 기록을 수색하고 끊긴 시간대에 들어간 인원의 흔적을 찾는다.",
    win:"교대 조장이 작업복 차림으로 걸어 나왔다. 벽시계는 그대로인데, 그의 손목엔 아직 전차 표가 감겨 있었다.",
    loss:"그날 기록은 건너뛰고 다음 날부터 근무표를 썼다. 새 시계가 들어왔고, 우연히도 또 칠 분 느리다.",
    alternate:"정류장 직원이 마지막 전차의 검표지를 내줬다. 사라졌다는 시간에 벌써 다른 구역에서 내렸다는 기록이었다.",
    echo:"정류장 직원이 시계 건전지를 보내 왔다. 자기 쪽 전차가 늦는 건 건전지 탓이 아니라고 덧붙였다."
  },
  locker:{
    title:"예비 열쇠",
    opening:"사물함에 제 물건은 없어요. 거기에 한 장 더 숨겨 놨습니다. 없던 일로 하겠다고 돈을 받았을 때에도 그 사본은 남겨 뒀어요.",
    help:"사물함이 아직 네 거면 열어 보자. 사본은 여기로 가져오고.",
    decline:"받은 돈까지 돌려줄 각오가 생기면 그때 다시 말해.",
    other:"열쇠는 맡기고, 사본을 읽어야 할 사람을 데려와. 같이 열게.",
    request:"예전 합숙소에 남겨 둔 사물함에서 거래 증빙을 되찾는다.",
    win:"사물함 뒤쪽에 종이가 말려 들어가 있었다. 돈을 받은 날짜 아래, 그보다 앞선 날짜들이 줄줄이 붙어 있었다.",
    loss:"문을 열자 밑판이 새것이었다. 예비 열쇠는 여전히 맞았지만 안에는 아무것도 없었다.",
    alternate:"사본을 받아 든 사람이 우선 그 날짜에 동네에 있었던 사람부터 만나겠다고 했다. 열쇠는 돌려줬다.",
    echo:"사물함 문짝은 고물상이 가져갔다. 예비 열쇠만 접수대에 남아서 지금은 우편함 열쇠 옆에 걸려 있다."
  },
  booth:{
    title:"끝에서 두 번째 표",
    opening:"역이 문 닫기 전에 저한테 표 팔아 주던 사람이 있어요. 오늘 가 보니까 뒷골목으로 쫓겨났대요. 아직 표 두 장을 빚졌는데.",
    help:"빚 갚으러 가자. 혼자 옮기기 어려운 짐이 있는지 물어봐.",
    decline:"오늘은 사람을 못 빼. 대신 네가 가진 주소는 잃어버리지 마.",
    other:"우리 창구 옆에 짐을 놓을 자리는 있어. 전화해서 올 수 있는지 물어봐.",
    request:"철거 중인 매표소에서 전 직원의 짐을 찾아 전달한다.",
    win:"가져온 상자에서 표 묶음이 나왔다. 모서리가 닳도록 같은 두 장만 다시 꺼내 보고 있었다고 한다.",
    loss:"상자는 구내 정리 트럭에 실려 갔다. 그는 내일 다시 가 보면 된다고 했다. 내일이면 거기에 표 파는 창구가 없다.",
    alternate:"매표원은 상자 대신 쿠션을 들고 왔다. 서 있는 시간이 길어지면 그걸 의자에 끼워 썼다고 했다.",
    echo:"접수대 옆 쿠션이 낡아 터졌다. 매표원은 속에 표 두 장을 넣어 두면 또 잃어버린다고 웃었다."
  },
  room:{
    title:"보증인의 방",
    opening:"예전에 제 이름 밑에 누가 보증을 섰어요. 저번 주부터 그 집에 사람이 안 간대요. 문을 먼저 열면 청구서도 같이 받는 건가요?",
    help:"청구서가 걸려 있으면 내가 먼저 읽을게. 문은 같이 열자.",
    decline:"열쇠를 갖고 있다는 이유로 그 방까지 떠맡을 필요는 없어.",
    other:"관리인한테 연락해서 문 여는 시간만 잡자. 둘이 갈 이유는 없으니까.",
    request:"보증인의 집에서 새 주소와 미수금 권리자를 확인한다.",
    win:"집 안에 남은 건 마개가 빠진 잉크병과 새 주소였다. 주소 밑에 빚은 갚았다는 문장이 짧게 적혀 있었다.",
    loss:"집주인이 새 자물쇠를 달았다. 옛 주소로 온 편지는 이제 반송할 거라고 했다.",
    alternate:"관리인은 옛 봉투를 전부 내줬다. 새 주소로 우편물을 보내는 일부터 해 보기로 했다.",
    echo:"다른 구역에서 답장이 왔다. 주소는 자꾸 바뀌니까 다음에는 장터 전화번호를 쓰라고 한다."
  },
  credit:{
    title:"빼앗긴 서명", foe:"시연장의 해결사",
    opening:"제가 배운 기술을 그 인간이 자기 이름으로 팔고 있습니다. 배운 사실까지 부정하진 않아요. 다만 이번에는 제 앞에서 자기 기술이라고 해 보라지.",
    help:"손님들 앞에서 어느 쪽이 먼저 썼는지 물어보자. 네가 직접 말해.",
    decline:"누가 먼저인지 따지려고 사무소 사람을 다 데려갈 순 없어.",
    other:"네가 그 기술을 써서 끝낸 의뢰부터 찾아. 날짜가 적힌 증인을 세우자.",
    request:"공개 시연장에 가서 도용한 해결사를 상대하고, 시연 기록에 실제 사용자를 남긴다.",
    win:"접수원이 그날 시연에 붙일 이름을 물었다. 이번에는 대답할 시간을 끊어 먹는 사람이 없었다.",
    loss:"시연장 밖에 먼저 나온 사람은 그 이름으로 다음 수강생까지 받았다. 목격자에게는 각자 따로 연락해야 한다.",
    alternate:"증인 둘이 다른 사건에서 같은 기술을 봤다고 말했다. 계약 날짜가 다르니 우연이라고 넘기기도 어려웠다.",
    echo:"소식지에 기술 이름 밑으로 사용자의 이름이 작게 인쇄됐다. 그 한 줄을 자른 종이가 책상에 놓였다."
  },
  ticket:{
    title:"빈 좌석",
    opening:"저, 그날 검표한 사람인데요. 표를 안 끊은 사람 하나를 그냥 태웠어요. 지금 와서 누가 그 자리만 사겠다고 해서요. 빈 자리였다고 하면 안 되겠죠?",
    help:"빈 자리로 적으란 사람이 누군지부터 만나자. 장부는 여기에 둬.",
    decline:"네 이름을 먼저 적고 싶지 않다면 나도 더 묻지 않을게.",
    other:"자리 번호를 잘 본 승객이 있을 거야. 그 사람 연락처만 구해 줘.",
    request:"운수 사무실에서 빈 좌석 기록을 돈 주고 사려 한 사람을 확인한다.",
    win:"검표원 이름 대신 승객이 내린 정류장을 기록에 적었다. 잉크가 마를 때까지 둘이 장부를 잡고 있었다.",
    loss:"좌석은 끝내 비어 있었다고 정정됐다. 고친 종이 끝에 검표원의 이름은 남아 있지 않았다.",
    alternate:"맞은편에 탔던 승객이 문 닫히기 직전에 본 신발을 기억했다. 그 정도 증언이면 기록을 버리기 전에 기다리게 할 수 있다.",
    echo:"검표원이 다시 표를 끊기 시작했다. 바빠도 빈 자리 표에는 작은 사선을 한 번 긋는다."
  },
  ledger:{
    title:"값을 매길 수 없는 항목", foe:"보호료 수금원", fatal:true,
    opening:"보호료 명단 맨 아래부터 읽어 보세요. 안 낸 돈에 벌금이 붙는 줄 알았는데, 여기서는 안 낸 사람 이름에 다른 사람 이름을 붙여요.",
    help:"아이들부터 빼자. 명단 값 받으러 오는 사람은 밖에서 만나.",
    decline:"명단을 들고 가서 싸우면 다음 명단에 우리도 들어가. 오늘은 못 가.",
    other:"그 이름들을 가려서 사본을 돌려. 장사 접고 나갈 집부터 나갈 수 있게.",
    request:"보호료를 걷으러 온 해결사를 막고 명단에 오른 주민들을 대피시킨다.",
    win:"동네 가게가 전부 문을 닫았다. 그날 가장 늦게 꺼진 불은 명단에 오른 집의 부엌이었다.",
    loss:"벽에 아직 명단이 붙어 있었다. 주민들이 자기 이름 아래에 붙은 다른 이름부터 뜯고 있었다.",
    alternate:"사본을 받은 집 세 곳이 오랫동안 내놓지 않던 수레를 내줬다. 사람과 장삿짐을 섞어서 옮겼다.",
    echo:"옮겨 간 가게에서 장부를 새로 썼다고 한다. 첫 줄에는 보호료 대신 그날 빌렸던 수레 삯이 들어갔다."
  },
  coin:{
    title:"열 안짜리 삯",
    opening:"저한텐 열 안도 그냥 내주는 돈 아니에요. 그런데 그 애는 두 달 동안 돈을 모았는데도 딱 열 안이 모자라서 연습장에 못 들어간대요.",
    help:"열 안 때문에 두 달 치를 삼키는 곳이면 계산 다시 하라고 하자.",
    decline:"아이들 수업료까지 내가 정하기는 어려워. 계약서부터 네가 읽어 봐.",
    other:"여기 마룻바닥 비는 시간에 연습하게 하지. 그 열 안으로는 붕대를 사 오라고 해.",
    request:"훈련장 접수부의 장부를 대조해 수업료로 먼저 받은 돈을 돌려받는다.",
    win:"받아 온 동전을 아이가 식탁 위에서 두 번 셌다. 연습장에는 다시 갈 생각이 없다고 한다.",
    loss:"접수부는 보증금이라 돌려줄 수 없다고 했다. 처음 입금할 때 쓰던 영수증에는 그런 말이 없었다.",
    alternate:"아이는 얼른 연습하겠다며 맨발로 들어왔다. 붕대는 값이 올라 열 안으로 반 통밖에 못 샀다.",
    echo:"아이가 자기가 먼저 쓴 붕대 반 통을 다시 채워 왔다. 주기 싫은 동전하고 주고 싶은 동전이 따로 있는 모양이다."
  },
  coat:{
    title:"수선비 받는 사람",
    opening:"이 코트 수선해 주던 분이 계셨어요. 제가 팔아 버린 줄 알고 계시더라고요. 몇 년을 못 찾아갔으니 그렇게 생각하실 만하죠. 요즘은 그 가게까지 쫓겨날 거래요.",
    help:"코트 입고 가자. 남은 짐은 우리가 옮겨.",
    decline:"가게 계약에 사무소 도장을 찍을 수는 없어. 옷 돌려받는 일부터 해.",
    other:"수선 맡긴 사람들에게 주소를 알려 줘. 가게 없어져도 일감은 갖고 가게.",
    request:"수선집에 맡겨진 옷과 장부를 찾아 주인에게 돌려준다.",
    win:"옮겨 온 재봉틀 아래에서 수선을 기다리던 코트가 한 벌 더 나왔다. 이번에는 이름표가 안쪽에 달려 있었다.",
    loss:"가게에 남은 옷은 비를 맞았다. 재봉틀 위에 놓였던 영업시간 종이만 젖지 않았다.",
    alternate:"손님에게 주소를 다 알리고 나니 한 사람이 빈 작업실 이야기를 꺼냈다. 재봉틀을 놓을 자리는 있다고 한다.",
    echo:"대표 코트 소매도 조금 짧다며 수선비를 깎아 준단다. 쪽지에는 이번에는 제때 찾으러 오라고 쓰여 있다."
  },
  keys:{
    title:"둘째 출입문",
    opening:"저기 두 번째 문, 예전에 제가 근무했어요. 남은 열쇠는 반납 안 했습니다. 뒤로 나오던 한 사람이 돌아가는 걸 확인 못 했거든요.",
    help:"마지막으로 본 자리부터 보여 줘. 열쇠는 네가 쓰고.",
    decline:"문 안쪽에서 무슨 일이 있는지 확인 안 된 채로는 못 보낸다.",
    other:"지금 경비한테 열쇠를 돌려주자. 그 사람을 본 당번과 연결해 달라고 하고.",
    request:"예전 대합실의 둘째 문 안에서 마지막 통행 기록을 찾는다.",
    win:"문을 열자 벽에 예전 안내판이 그대로 있었다. 찾던 사람은 그 안내판에 다른 문 번호를 덧써 놓고 나갔다.",
    loss:"열쇠가 돌지 않았다. 문 자체가 바뀌었는데 교대일지에는 같은 문이라고 적혀 있었다.",
    alternate:"당번이 그날 받은 쪽지를 들고 와서 본인 이름에 줄을 긋지 말아 달라고 했다. 둘이 같이 읽었다.",
    echo:"둘째 문은 결국 뜯었다고 한다. 열쇠 하나를 더 달라는 사람이 없으니 이제는 반납해도 될 듯하다."
  },
  bell:{
    title:"금 가는 벨", foe:"지하실의 문지기", fatal:true,
    opening:"종이 울리면 예전 동료가 숨는 곳이 있었거든요. 폐업하고도 벨이 울려요. 제 친구는 웃기는 일이라며 혼자 들어갔고, 그 뒤로는 소리가 더 커졌습니다.",
    help:"이번에는 입구에 사람을 남겨. 네가 먼저 내려가면 내가 뒤따른다.",
    decline:"그 안에서 뭐가 울리는지부터 알아내. 오늘 밤엔 내려가지 마.",
    other:"배선을 끊을 사람을 불러. 소리가 멎으면 그때 문에서 이름을 불러 보자.",
    request:"폐점한 전당포의 지하실에서 벨을 울리는 사람을 제압하고 돌아오지 않은 사람을 찾는다.",
    win:"벨 아래 걸린 줄을 손으로 당기고 있던 사람이 있었다. 위에서 이름이 들리자 비로소 손을 내려놓았다.",
    loss:"벨은 한동안 멈췄다가 바람이 불 때마다 한 번씩 울렸다. 아래에서 줄을 당기는 소리는 아니었다.",
    alternate:"선을 자르자 바로 멎었다. 먼저 내려갔던 사람이 문밖으로 나와, 평생 다시 들을 일 없었으면 좋겠다고 했다.",
    echo:"전당포 쪽에서 새 종을 달았다고 한다. 옛날 소리하고 같은지 궁금한 사람은 아무도 없다."
  }
};

const companionProfiles = {
  공격적:["gate","credit"], 신중함:["stamp","clock"], 헌신:["medicine","gate"], 냉소:["wage","room"],
  충동적:["bridge","bell"], 침착함:["clock","keys"], 집요함:["locker","stamp"], 낙천적:["booth","coin"],
  비관적:["room","wage"], 오만함:["credit","locker"], 소심함:["ticket","bridge"], 정의감:["ledger","ticket"],
  탐욕:["coin","ledger"], 다정함:["coat","medicine"], 무심함:["keys","coat"], 광기:["bell","booth"]
};

const companionIncidents = {
  gate:["출입구에 빨간 셔터 사진이 붙은 전단이 돌았다.","오늘은 셔터가 완전히 올라가 있다. 아이 아버지는 그 밑에서 그을린 못을 하나씩 뽑았다."],
  stamp:["분리수거함을 비우다가 운송장 한 장이 떨어졌다. 맨 아래 도장이 거꾸로 찍혀 있다.","야적장 사무실에서 지게차 열쇠를 반납하러 온 사람들이 원본 장부 앞을 지나간다."],
  medicine:["약 봉투를 들고 들어왔다. 밑이 쳐질 만큼 무거웠는데 테이블에 쏟으니 동전만 나왔다.","약국 창문에 이번 달 말까지 외상을 갚으라는 종이가 붙었다. 환자 이름은 종이 맨 아래에 있다."],
  wage:["근무표에는 열여덟 명이 있었다. 가운데 한 칸은 물을 먹은 듯 숫자만 남아 있다.","반장이 창고 바닥에 동전 상자를 내려놓았다. 일하는 사람들은 아직 안 돌아갔다."],
  bridge:["다리 밑에 걸어 두었다는 자전거 열쇠를 난로 옆에서 말리고 있다.","교각에 묶인 자전거는 앞바퀴가 없다. 난간 너머에서 누가 먼저 발을 떼는 소리가 난다."],
  clock:["어제 창고 시계를 그려 왔다며 전차 표 뒤를 보여 준다. 표에 찍힌 시간과 칠 분 차이다.","정류장에서 야간 전차가 들어왔다. 근무표에는 그 시간에도 창고에 있었다는 이름들이 여럿 적혔다."],
  locker:["동료가 작업복 안쪽의 솔기를 뜯었다. 그 안에서 납작한 열쇠가 나왔다.","전에 사물함을 나눠 썼던 사람들이 합숙소 앞에서 자기 짐을 가져갈 차례를 기다린다."],
  booth:["책상 사이를 지나다 구겨진 전차 표 두 장을 떨어뜨렸다.","작업자가 매표소 유리를 빼냈다. 철거반장은 다음 트럭이 오면 창구 밑도 치울 참이다."],
  room:["벽을 보고 서서 청구서에 적힌 주소를 소리 내어 두 번 읽었다.","옛집 문에 새 주인이 붙인 우편물 반환 봉투가 걸려 있다. 덜 마른 잉크가 테이프에 묻었다."],
  credit:["시연 전단에 그려진 손 모양을 보더니 동료가 수강료부터 확인했다.","관람객을 들이기 시작했다. 도용한 해결사는 맨 앞에 자기 이름을 크게 써 붙였다."],
  ticket:["검표장 양쪽에 붙은 종이표 수가 다르다. 한 쪽을 세던 동료가 손에 든 종이를 접었다.","운수 사무실에서 그 자리만 물어본 사람이 두 번째로 온다. 오늘은 돈도 들고 왔다."],
  ledger:["보호료 통지서를 하나 내밀었다. 알림을 받은 사람이 자기 이름을 검게 지워 놓았다.","수금원 한 명이 저녁 장이 접히기 전에 도착했다. 골목에서 사람들보다 셔터가 먼저 움직였다."],
  coin:["접수대 유리 위로 아이 손이 올라왔다. 연습장 쪽에서 거슬러 받은 돈이라며 동전 하나를 폈다.","훈련장에 새 반을 받는다는 간판이 걸렸다. 먼저 받은 돈은 이번 장부에 옮겨 적지 않았다."],
  coat:["코트 소매를 뒤집어 사라진 가게 주소가 꿰매진 자리를 보여 주었다.","집주인이 수선집 문에 사다리를 기댔다. 아직 찾아가지 않은 코트들이 바로 뒤에 걸려 있다."],
  keys:["헌 열쇠 하나가 접수대 서랍 손잡이에 매여 있었다. 자기 것이라며 동료가 실을 풀었다.","새 경비가 대합실 둘째 문에서 열쇠꾸러미를 떨어뜨렸다. 셋 중에 맞는 열쇠가 하나도 없다."],
  bell:["전당포가 문 닫은 뒤 처음으로 벨이 두 번 울렸다. 가던 동료가 발을 멈췄다.","계단 입구에 끊어진 벨 줄이 놓여 있다. 그런데 아래층에서 조금 전과 같은 소리가 난다."]
};
const companionRevisits = {
  gate:"셔터 안쪽을 지나가 봤어요. 이제는 문 내릴 때 밖에서도 소리가 나게 고리를 달았더라고요.",
  stamp:"빈 컨테이너라는 말이 또 나왔어요. 이번 접수원은 도장을 찍기 전에 직접 문을 열었습니다.",
  medicine:"약은 바뀌었어요. 봉투에 이름을 써 달라고 했더니 이번 약사는 철자부터 물어보더군요.",
  wage:"방금 창고에 갔다 왔어요. 일당을 다 주고도 반장이 한참 사람들 얼굴을 세고 있었습니다.",
  bridge:"다리 아래 자전거는 없고 벨 누르는 애들이 늘었어요. 두 번 누르는 애도 있더군요.",
  clock:"정류장 직원이 이번 주엔 직접 창고에 갔다네요. 시계 일곱 분 당겨 놓고 왔답니다.",
  locker:"열쇠 달라는 사람이 있었어요. 사물함에 제가 가져갈 물건은 없다고 먼저 말했습니다.",
  booth:"철길 쪽에서 휘파람이 들렸는데 아직도 표 사야 할 것 같아요. 아무도 그 소리 듣고 안 뛰던데.",
  room:"그 방에 다른 사람이 들었더군요. 이젠 우편이 엉뚱한 데 가면 되돌려 보내 주기로 했어요.",
  credit:"그 사람이 다시 수강생을 받았어요. 이번에 보니까 제가 처음 따라 하던 손 모양을 가르치고 있더라고요.",
  ticket:"새 검표원이 한 명 왔어요. 표하고 사람 수가 달라서 어느 걸 고쳐야 하냐기에 사람부터 세어 보라고 했죠.",
  ledger:"그 명단 끝에 있던 집 기억하세요? 물건값 치르고 나오는데 제 이름을 물어보더라고요. 외상 달아 주려고.",
  coin:"연습하던 애가 요즘 바닥 쓸고 가요. 다른 애도 데려온다는데 오늘은 그 얘기부터 하고 갔고요.",
  coat:"수선집은 자리를 옮겼어요. 새 간판 안 달고 예전 것 그대로 걸어 놨던데, 못 자국까지 똑같아요.",
  keys:"경비가 예비 열쇠를 돌려 달라고 왔어요. 왜 여태 갖고 있었냐고는 안 묻더군요.",
  bell:"폐점한 전당포 앞을 지났어요. 거긴 이제 종 대신 문마다 나무패를 걸어 놨더군요."
};
const companionRumorVoices = {
  공격적:"누군지 알아야 붙어 보든 말든 하지 않겠어요?",
  신중함:"신고서에서 이름 한 줄 빠졌다고 이렇게까지 될까요?",
  헌신:"그 사람, 다치면 누구한테 연락하죠?",
  냉소:"전단에 초상화를 그릴 돈은 굳었네요.",
  충동적:"어제 시장에 있었다던데, 지금 가 보면 늦겠죠?",
  침착함:"봤다는 사람한테 직접 들은 얘기는 없어요.",
  집요함:"세 군데서 들었는데 셋 다 같은 골목을 가리켰어요.",
  낙천적:"우리 손님 중에 있으면 재밌겠다. 찻값은 냈겠죠?",
  비관적:"누가 알아보지도 못하면, 없어져도 모르겠네요.",
  오만함:"저라면 이름부터 알려요. 돈 받을 때 누군지 알아야죠.",
  소심함:"마주치면 모르는 척해도 되는 거죠?",
  정의감:"이름이 없어도 의뢰서에 한 일은 있었을 텐데요.",
  탐욕:"그런 장비는 얼마 하지? 제 이름까지 지울 생각은 없고요.",
  다정함:"뵈면 뭐라고 부르죠? 저기요, 하고 부르는 건 좀 그렇잖아요.",
  무심함:"사람들이 얼굴 얘기할 때마다 다른 데를 보고 있었어요.",
  광기:"봤다는 사람만 둘인데 눈 색부터 안 맞더군요. 한 번 모아 놓고 싶어요."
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
    return preferred.find(key=>!used.has(key)) || preferred[history==="ordinary"?0:1];
  }
  async function intro(d, founders){
    const first=founders[0], second=founders[1], game=S;
    const names=first && second;
    beginStory(d);
    const choice=await vnPlay("개업 신고서",[
      ["","하나 협회에서 돌려보낸 신고서가 접수대에 널려 있다. 전 사무소에서 떼 온 경력증명서만으로는 공동 책임자 칸을 채울 수 없다고 했다."],
      ["대표","지난 사무소에선 계약서에 없다는 이유로 부상자를 두고 왔어. 그다음 일당도 날렸고. 내 이름으로 계약하면 돌아오는 길에 누구를 데려올지 적어 둘 수 있겠지."],
      ...(names?[
        [first.name,"그때 붕대 사러 돌아간 사람이 대표님이었죠. 돈은 제가 냈고. 이거 반씩 내기로 했던 거 기억하세요?"],
        ["대표","기억해. 네가 은행까지 갔는데 내가 끝내 연락을 못 받았잖아."],
        [second.name,"두 분이 다 나갔을 때 의뢰인 붙잡고 있었던 건 저예요. 돈은 셋 몫으로 받아 왔습니다. 접수 맡길 사람이 필요하면 부르세요. 이번엔 제 이름도 명단에 넣고요."]
      ]:[]),
      ["","신고서 바로 밑에 방세 고지서가 있다. 오늘 도장을 받아 오면 현관 열쇠를 세 개까지 깎아 준다고 했다."]
    ],"첫 계약서에는 뭘 적어 둘까?",[
      {k:"return",t:"돌아오는 데 드는 돈부터 떼어 둬. 사람 수대로.",after:[["","장부 첫 줄에는 붕대값보다 귀환 교통비가 먼저 들어갔다."]]},
      {k:"wages",t:"일당은 사무소 몫 떼기 전에 세자. 다 보는 데서.",after:[["","서랍 속에 동전 세 꾸러미를 나란히 놓았다. 접수하러 오면 각자 쉽게 찾을 자리다."]]},
      {k:"veto",t:"현장에서 조건이 바뀌면 접고 와. 위약금은 내 이름으로 받을게.",after:[["","서명 칸 밑에 문장 하나를 손으로 덧썼다. 현장에 있던 사람이 철수 여부를 정한다."]]}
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
      `${jo(name,"이")} 문손잡이에 감았던 끈을 풀어 접수대에 내려놓는다.`,
      `${jo(name,"이")} 난로 위에 뒤집어 말려 둔 장갑을 하나씩 걷는다.`,
      `${jo(name,"이")} 싱크대에서 잔을 헹구다 물을 잠근다.`,
      `${jo(name,"이")} 우편함에 낀 전단지를 접어 흔들리는 책상 다리 밑에 괸다.`
    ]):"접수대에 두고 간 신문 귀퉁이에 얼굴 없는 해결사 얘기가 실려 있다.";
    const explanation=[
      [answer,"요즘 의뢰를 꽤 따내는 해결사가 있대요. 같이 일한 사람도 이름을 몰라요. 얼굴이 어떻게 생겼냐고 물으면 다들 딴소릴 하고요."],
      [answer,"인식 저해 장비 아니냐는 말이 돌아요. 실제로 봤다는 사람은 아직 못 만났고."],
      [name,companionRumorVoices[speaker?.personality] || "우리 동네에서도 한 번 봤다는 사람이 있더군요."],
      ["","접수 전화가 울렸다. 잃어버린 열쇠 좀 찾아 달라는 사람이었다."]
    ];
    beginStory(d);
    const choice=await vnPlay("얼굴을 봤다는 사람",[
      ["",action],
      [name,speaker?"대표님, 그 이야기 들으셨어요?":"이 기사에 나온 해결사, 우리 구역에서도 봤다는데."]
    ],"받던 일을 멈추고 고개를 든다.",[
      {k:"ask",t:"어떤 얘기? 저번 골목 얘기는 아닐 테고.",after:explanation},
      {k:"color",t:"도시에서 이름난 특색이라도 죽었어?",after:[[answer,"살아 있다는 쪽이에요. 특색인지는 모르겠고요."],...explanation]},
      {k:"work",t:"우리 먹고살기도 바쁜데. 의뢰하고 상관 있어?",after:[[answer,"혹시 문 열고 들어오면요. 이름 받아 적으라고 하셨잖아요."],...explanation]}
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
    const choice=await vnPlay("두 장의 주소",[
      ["","낯선 해결사가 다녀간 자리에 접힌 종이 두 장이 있다. 한 장은 그가 나간 길에서 떨어졌다. 거기에는 부서진 전당포 간판 그림만 그려져 있다."],
      [f?.name||"대표",f?"다른 건 제 겁니다. 아까 흘렸는데 그분 것인 줄 알고 주워 놓으셨나 봐요. 대표님, 저 주소 얘기 좀 해도 돼요?":"두 번째 주소는 개업 신고서에서 옮겨 적은 옛 동료의 주소다."]
    ],"접수대를 닫기 전에 어느 쪽부터 확인할까?",[
      {k:"companions",t:"앉아. 이 주소에 네가 갔던 날부터 얘기해 줘.",after:[[f?.name||"대표",f?"차는 안 주셔도 돼요. 중간에 물어보실 게 있으면 그냥 물어보시고요.":"날이 밝으면 여기부터 가 보자."],["","해결사가 떨어뜨린 종이는 서랍에 넣었다. 다른 주소는 책상 위에 펴 두었다."]]},
      {k:"nameless",t:"이 얘기, 돌아와서 들어도 될까? 지금 저 사람을 놓치면 못 찾겠어.",after:[["","골목으로 나오자 전당포 간판이 양쪽 길에 하나씩 걸려 있었다. 왼편 것은 절반이 부러졌다."]]}
    ]);
    if(S!==game || !choice) return;
    story.route=choice.k;
    story.nextCase=Math.max(8,S.day+1);
    addStoryLog("두 장의 주소",choice.t);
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
    const context={
      hurt:["","상처를 닦아 줄 때마다 팔을 빼던 사람이 이번에는 소매를 걷고 앉았다."],
      veteran:[f.name,"처음 일할 땐 이 정도는 그냥 넘겼어요. 뭘 적어 두면 누가 다음에 와서 읽는다는 것도 그땐 몰랐고요."],
      already:["","책상 옆 옷걸이에는 이 사람의 옛 장비가 아직 걸려 있다. 오늘은 그때 쓰던 주머니부터 뒤진다."],
      distant:[f.name,"사무소 일 끝난 거 압니다. 한 번만 듣고, 싫으면 싫다고 하세요."],
      ordinary:[f.name,"대표님, 접수 끝났으면 잠깐 뵐 수 있을까요?"]
    }[history];
    beginStory(d);
    await vnPlay(c.title+" · 발단",[["",companionIncidents[arc.caseKey][0]],context],null,null);
    if(S!==game || !S.fixers.includes(f)) return;
    story.arcs[f.id]=arc;
    addStoryLog(c.title+" · 발단");
    save(); render();
  }
  async function development(d,arc,f){
    const game=S, c=companionCasebook[arc.caseKey];
    beginStory(d);
    const choice=await vnPlay(c.title+" · 전개",[[f.name,c.opening]],
      c.fatal ? `${jo(f.name,"이")} 현장에 함께 가야 한다. 실패해 크게 다치면 목숨을 잃을 수 있다.` : `${jo(f.name,"이")} 접수대 앞에서 대답을 기다린다.`,[
      {k:"aid",t:c.help}, {k:"decline",t:c.decline}, {k:"other",t:c.other}
    ]);
    if(S!==game || !choice) return;
    arc.choice=choice.k;
    arc.status="climax";
    arc.due=S.day+2;
    addStoryLog(c.title+" · 전개",choice.t);
    save(); render();
  }
  async function climax(d,arc,f){
    const game=S, c=companionCasebook[arc.caseKey];
    const lines=[["",companionIncidents[arc.caseKey][1]]];
    if(arc.choice==="aid") lines.push([f.name,"얘기했던 자리가 여기예요. 나머진 제가 안내할게요."]);
    if(arc.choice==="other") lines.push([f.name,"말씀하신 쪽에 연락은 닿았어요. 답이 오면 접수대로 전해 달라고 했습니다."]);
    if(arc.choice==="decline") lines.push(["","그 소식은 접수대로 들어오지 않았다. 저녁에 옆 가게 사람이 이야기하는 것을 들었다."]);
    beginStory(d);
    await vnPlay(c.title+" · 절정",lines,null,null);
    if(S!==game) return;
    if(arc.choice==="aid" && living().includes(f)){
      const grade=Math.min(9,Math.max(1,S.officeGrade+1));
      const q=makeRequest(grade,{kind:c.foe?"일반":"수색",attrs:c.foe?["str"]:["tec","agi"],goal:c.foe?"제압":undefined,noRelic:true});
      Object.assign(q,{companionCase:f.id,companionTitle:c.title,client:f.name,text:c.request,
        ...(c.foe?{foe:c.foe,companionDirect:true}:{}),deadline:7,special:true,loot:null,accepted:true,
        story:[c.request,`${jo(f.name,"이")} 동행한다.`],storyAuth:true});
      arc.status="field";
      S.requests.unshift(q);
    }else closeField(arc,arc.choice==="other"?"other":"decline");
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
      arc.result==="decline"?"다음 날, 어제 꺼낸 얘기가 접수대에서 다시 나오지는 않았다. 갈 데가 있냐고 묻자 먼저 약속한 일이 있다고만 했다.":c.loss;
    const lines=[["",text]];
    if(arc.fatal || arc.departure==="사망") lines.push(["","진료소에서 가져온 손목표에 집 주소가 빠져 있다. 연락할 곳을 묻는 전화를 두 번 더 받았다."]);
    else if(loss) lines.push(["","우편이 돌아왔다. 주소를 다시 물으러 온 사람에겐 대답할 말이 없었다."]);
    else if(!f) lines.push(["","더 전할 말이 있어 이전 연락처로 전화를 걸었다. 받는 사람은 없었다."]);
    else if(canBloom) lines.push([f.name,"여기 앉아도 되죠? 돌아오는 길부터 자꾸 저한테 말을 거는 사람이 있어요. 사람들 앞에서는 못 들은 척했는데."]);
    else if(arc.result==="other") lines.push([f.name,"그쪽에서 먼저 연락 왔어요. 남은 건 제가 알아서 하겠다고 전했습니다."]);
    beginStory(d);
    const options=canBloom?[
      {k:"listen",t:"문 닫을게. 여기선 못 들은 척할 필요 없어.",after:[[f.name,"그 목소리가 제 대답까지 하게 둘 건 아니에요. 잠깐만 여기 있어 주세요."]]},
      {k:"rest",t:"오늘은 여기까지 하자. 의자는 내가 갖다 놓을게.",after:[["","의자에 앉아 있는 동안은 장부도 덮어 두었다."]]},
      {k:"clinic",t:"진료소에 연락부터 해볼게. 원하면 나도 가고.",after:[[f.name,"그럼 지금 가죠. 문 열려 있을 때."]]}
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
      changeFixerTrust(f,trust,c.title);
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
    const choice=await vnPlay("빈 칸에 들어갈 이름",[
      ["","집주인이 다음 계약서 견본을 들고 와 놓고 갔다. ‘열쇠를 더 내어 줄 사람’이라고 연필로 적은 칸이 있었다."],
      [f?.name||"대표",f?"제가 늦게 돌아오면 밖에서 기다릴 필요 없는 거죠? 대표님 집 앞까지 간 적도 있는데.":"밤새 누가 올지 몰라 접수대 전화는 계속 연결해 뒀다."]
    ],"견본에 한 줄을 남긴다.",[
      {k:"entry",t:"당번 끝난 사람도 열쇠 갖고 있게 해 주세요."},
      {k:"emergency",t:"열쇠 하나 더 깎아 주세요. 안 돌아온 사람이 있으면 찾으러 나갈 수 있게."},
      {k:"rent",t:"그 전에 방세부터 확정해 주세요. 누가 내는지도 적겠습니다."}
    ]);
    if(S!==game || !choice) return;
    story.secondLease=choice.k;
    addStoryLog("빈 칸에 들어갈 이름",choice.t);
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
    const choice=await vnPlay("백 일째, 열쇠를 놓는 자리",[
      ["","집주인이 다음 백 일 치 계약서를 들고 왔다. 첫 계약서에는 없던 공동 열쇠 수령란이 생겼다."],
      ["",promise],
      ...(story.secondLease==="rent"?[["","이번에는 방세를 누가 냈는지 확인하고 도장을 찍었다."]]:story.secondLease?[["","전에 부탁한 예비 열쇠는 계약서 봉투에 함께 들어 있었다."]]:[]),
      ...(lost.length?[["",`${lost.map(a=>a.name).join(", ")} 앞으로 왔던 봉투는 주인에게 돌아갈 곳이 없어 아직 서랍에 있다.`]]:[]),
      ["",present?`열쇠를 받아 갈 사람을 적었다. ${present}.`:"열쇠는 한 개면 된다고 적었다."],
      [f?.name||"대표",f?"다시 계약할 거죠? 저번엔 다 쓰고 나서 저희한테 말했잖아요.":"다음에도 이 자리에 전화기를 둘까."]
    ],"다음 계약서에 서명한다.",[
      {k:"keys",t:"열쇠는 각자 갖고 있어. 나 없어도 문 열게.",after:[["","열쇠집에서 같은 홈을 판 쇠 조각을 하나씩 받아 왔다."]]},
      {k:"door",t:"오늘 저녁은 문 닫자. 열쇠는 내일 받으러 오라고 해.",after:[["","유리에 내일 영업시간을 붙였다. 지나가던 손님이 메모를 보고 약속 시간을 고쳐 적었다."]]},
      {k:"book",t:"예전 장부도 여기에 두자. 누가 찾으러 올 수 있으니까.",after:[["","계약서 위에 묵은 장부를 올려뒀다. 바람이 불어도 새 종이가 말리지 않았다."]]}
    ]);
    if(S!==game || !choice) return;
    story.ended={day:S.day,choice:choice.k};
    S.records.push({day:S.day,name:S.officeName,what:"루트 엔딩",note:"백 일째, 열쇠를 놓는 자리"});
    addStoryLog("백 일째, 열쇠를 놓는 자리",choice.t);
    save(); render();
  }
  async function echo(d,arc){
    const game=S, story=state(d), c=companionCasebook[arc.caseKey], f=living().find(f=>f.id===arc.actor);
    const after={
      lost:"돌아오지 못한 사람 앞으로 온 편지를 반송했다. 발신지에는 사무소에서 가 본 적 없는 동네 이름이 적혀 있었다.",
      gone:"이 주소로는 이제 편지를 보내지 말라는 연락이 왔다. 주소가 다시 바뀌면 먼저 알려 주겠다고 했다.",
      decline:"한 번 묵혀 둔 연락처를 접수대에서 다시 꺼냈다. 전화가 연결되어도 무슨 말부터 해야 할지는 아직 정하지 못했다.",
      failure:"전에 열리지 않던 문을 어떤 사람이 새로 열었다고 한다. 들어가 보지는 않았다. 예전 의뢰서는 장부 안에 남겨 뒀다.",
      expired:"기한이 지난 의뢰서가 돌아왔다. 새로 부탁할 일이 생기면 그때는 날짜부터 서로 읽어 보기로 했다."
    };
    beginStory(d);
    await vnPlay(c.title+" · 후일담",[
      ["",after[arc.ending] || c.echo],
      ...(f && !after[arc.ending] ? [[f.name,companionRevisits[arc.caseKey]]] : []),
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
