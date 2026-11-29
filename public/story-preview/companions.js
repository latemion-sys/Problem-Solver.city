"use strict";

const companionCasebook = {
  gate:{
    title:"문을 열 사람", foe:"빚을 받으러 온 해결사", fatal:true,
    lead:"동료가 두꺼운 문짝을 업고 들어왔다. 철물점 물건치고 손잡이가 너무 낮다. 안쪽에는 아이가 그은 키금이 세 줄 있다.",
    opening:"전 사무소가 빚 대신 저걸 떼 오랬어요. 밤 되기 전에요. 그래서 그 집은 옆집 문을 두드렸답니다. 오늘은 옆집 차례래요. 뒷골목의 밤이 시작하면 남의 집 문을 뜯는 건 도시의 금기니까, 돈 받는 놈들도 서두르고요.",
    pressure:"골목 어귀에 수금책 둘이 와 있다. 철물 챙길 사람과 빚 받을 사람을 따로 보냈다. 집 안에서 아이가 밥상을 문에 갖다 댄다.",
    help:"뜯어 간 문부터 달아 줘. 그동안 내가 돈 받으러 온 사람을 붙잡을게.",
    decline:"그 집을 지켜 줄 인원은 없어. 어디로 피할지는 해 지기 전에 알려 줘.",
    other:"건너편 집주인한테 물어보자. 식구들 들여 주겠다면 날 밝을 때까지만 방을 빌려.",
    request:"뒷골목의 밤이 오기 전에 거주구역의 문을 뜯으려는 수금책을 제압한다.",
    win:"수금책이 물러나자 집 안에서 먼저 빗장이 걸렸다. 동료가 남은 나사 하나를 들고 서 있었지만, 아침까지 기다리기로 했다.",
    loss:"우리가 물러난 사이에 짐수레가 왔다. 이튿날 그 집 앞에는 문짝이 찍고 간 자국만 있었다.",
    alternate:"건너편 집주인은 아이한테만 먼저 들어오라고 했다. 아이가 밖에 서 있자 결국 어른들 이름도 물었다.",
    refused:"동료는 문짝을 우리 창고에 세워 놨다. 돌려주러 혼자 갔다가 어디로 옮겼는지 몰라 다시 가져왔다.",
    echo:"철물점 주인이 문고리를 하나 내줬다. 가게에서 제일 낮게 달리는 걸로 골라 왔다고 한다."
  },
  stamp:{
    title:"움직인 세 장",
    lead:"동료가 공방 영수증 한 장을 두 번 접는다. 펼치면 어느 가게에서 의체를 받았는지 읽을 수 있다.",
    opening:"N사 둥지에서 금기 사냥꾼한테 붙들린 건 동생이에요. 단체사진인 줄 알았는데 화면에서 제 동생 팔이 움직였대요. N사에서 금기로 치는 건 그 영상이에요. 동생이 찍었느냐고 묻는데, 그날 동생은 팔을 새로 달아서 물잔도 못 들었어요.",
    pressure:"N사 쪽 하청이 사무소 앞까지 왔다. 영상을 다시 틀어 확인하려 들면 본 사람 이름도 받아 가겠다고 한다.",
    help:"영상은 재생하지 마. 그날 카메라 들고 온 사람을 본 증인을 찾아.",
    decline:"거기까지 사람을 보낼 수는 없어. 영수증은 네가 갖고 있어.",
    other:"공방 주인한테 와 달라고 해. 둥지 밖에서 팔을 달아 줬다는 말만 받아 놓자.",
    request:"N사 관할에서 문제의 영상을 찍은 장소와 촬영자를 직접 본 사람의 진술을 받는다.",
    win:"증인이 촬영 장소를 말로 그려 냈다. 거기 있던 공방 주인이 자기 간판이라고 확인한 뒤 사건은 촬영 장소부터 다시 따지기로 했다.",
    loss:"증인은 진술하러 나온 자리에서 아무 말도 하지 않았다. 돌아갈 때 동생이 썼던 의체 모형만 챙겼다.",
    alternate:"공방 주인이 사무소까지 와서 의체를 단 날짜를 말해 줬다. 촬영 혐의는 남았지만, 날짜가 틀린 조서에는 더 이상 서명할 필요가 없어졌다.",
    refused:"동료는 영수증 날짜를 외웠다. 다음 날 접수창구에 가서 영상을 본 적 없으면 무엇부터 말해야 하냐고 혼자 물었다.",
    echo:"돌아온 동생이 팔의 제조 번호를 공책에 적었다. 이번에는 자기가 적은 기록을 사본으로 남겨 달라고 했다."
  },
  medicine:{
    title:"앰플 두 병",
    lead:"동료의 전 지급 명세에는 회복 앰플이 두 병인데, 반납용 상자에는 병 하나만 들어간 자국이 났다.",
    opening:"K사 쪽 출동 때 받아 쓴 앰플입니다. 저는 한 병 썼고요. 같은 조에서 다친 사람에게 나머지 한 병을 썼는데 그 애는 하청 명단에도 없었어요. 저한테 병 값만 받으면 될 일을 왜 그 사람 주소까지 달라죠?",
    pressure:"물류 담당자는 앰플을 두 병 다 따라 적은 장부와 빈 반납 상자를 나란히 놓았다. 얼마를 빼 줄지보다 어디서 두 번째 병을 썼는지를 알고 싶어 한다.",
    help:"병 값은 내게 청구하라고 해. 그 뒤에 처음 내준 쪽 기록을 찾아보자.",
    decline:"명단을 가져다줄 순 없어. 소명할 거면 네가 본 것까지만 적어.",
    other:"원래 그 사람을 보낸 하청부터 만나자. 병 값을 부담하겠다는 사람을 서명 받아 와.",
    request:"K사 회복 앰플을 출고한 하청의 현장 지급 기록을 찾아 부상자 처치 내역을 대조한다.",
    win:"출동 전에 보낸 지시서에도 중상자가 나오면 현장에서 쓰라고 적혀 있었다. 물류 담당자는 병 값 청구를 거둬가면서 정식 직원 번호는 여전히 묻고 갔다.",
    loss:"장부에는 지급 수만 남고 지시서는 빠져 있었다. 이번 정산에서도 동료 이름 옆에 병 값이 붙었다.",
    alternate:"하청 반장이 좋은 일 했다는 말은 못 하겠고 자기 도장은 찍어 주겠다고 했다. 주소가 빠진 청구서는 그쪽으로 갔다.",
    refused:"정산서를 받아 든 동료가 다음 달에도 나눠 내면 되냐고 물었다. 쓰던 병에 적혀 있던 이름은 끝까지 알려 주지 않았다.",
    echo:"회복한 해결사가 빈 상자를 돌려줬다. 병을 넣는 모서리에 새 붕대를 끼워 왔다."
  },
  wage:{
    title:"열두 시간, 여섯 시간",
    lead:"T사에서 돌아온 동료가 밥을 천천히 떠먹었다. 같이 일한 사람은 그동안 벌써 두 번 식사를 했다며 놀렸다.",
    opening:"20구에선 같은 곳에 서 있어도 쓸 수 있는 시간이 같지 않아요. 하청은 둥지 손님 하루를 기준으로 나르고, 시간 배당이 적은 애한테도 같은 양을 시켜요. 제 몫을 먼저 챙겼더니 그 애가 벌충하고 있더군요.",
    pressure:"발주처는 인력 하나를 더 알아봐 달라며 같은 배당으로 낸 다음 주 계약서를 내밀었다. 사람이 바뀌어도 할당량을 바꿀 생각은 없었다.",
    help:"두 사람의 지급 기록부터 받아 와. 같은 양을 받았다는 줄에 서명하지 말고.",
    decline:"저 일은 우리 쪽에서 받을 수 없어. 다음 밥은 그 애하고 먹어.",
    other:"같은 걸 두 사람한테 시키지 않겠다는 현장만 찾아. 지금 계약을 그만둘 때 일당부터 내가 빌려줄게.",
    request:"T사 하청의 시간 배당 내역과 운반 실적표를 대조해 임금 삭감 근거를 확인한다.",
    win:"돈을 떼인 운반부가 둘이나 더 나왔다. 사흘 뒤 밀린 안이 들어왔다. 빼앗긴 시간은 어디로 청구하냐고 물었더니 다들 손만 번갈아 봤다.",
    loss:"발주처가 적게 받은 사람 쪽을 먼저 교체했다. 다음 계약도 운반할 양은 같았다.",
    alternate:"다른 구에 나가서 일자리를 얻었다. 첫 삯을 받고 그 사람은 그날 처음으로 밥 먹는 데 얼마나 걸렸는지 세지 않았다.",
    refused:"동료가 자기 몫의 식사를 남겨 보내 줬다. 같이 일한 사람은 올 때마다 받을 수 있냐고 물어보진 않았다.",
    echo:"이젠 끼니를 같이 세지 않는다며 식권을 한 장 놓고 갔다. 시간을 똑같이 줄 수는 없어도 점심값 정도는 자기가 낼 수 있다고 한다."
  },
  bridge:{
    title:"날개 아래 살았던 사람", foe:"빈 둥지 길목의 점거 조직원", fatal:true,
    lead:"동료가 자기 것이었다는 옛 L사의 주소표를 보여 줬다. 등급을 확인하던 사람은 같은 주소가 요즘은 지도에 다른 색으로 칠해진다고 했다.",
    opening:"어머니는 아직 깃털 명부에 자기 이름이 있을 거랍디다. L사는 무너졌는데. 빈 둥지에 자리 잡은 놈들이 그 얘길 듣더니 돈을 내면 집을 확인해 준대요. 제가 먼저 갈 거예요. 그 이름으로 돈은 못 뜯게 해야죠.",
    pressure:"경계선에 안 쓰는 검문대를 끌어다 놓았다. 어디 소속이냐고 물으니 먼저 옛 주소부터 대라고 한다.",
    help:"예전 주소는 앞에서 말하지 마. 네 어머니가 기다리는 데로 같이 간다.",
    decline:"그 집이 네 거라고 증명하러 들어갈 수는 없어. 어머니가 어디 계신지만 여기 적어.",
    other:"같은 건물에 살던 사람들부터 수소문해. 가족이 같이 나왔다면 그 사람들 사이에 소식이 있을 거야.",
    request:"옛 L사 둥지 경계의 점거 조직을 밀어내고 이주민의 가족을 찾는다.",
    win:"어머니는 예전 동네 사람들하고 폐업한 가게에서 잤다. 데리고 나오자 제일 먼저 동료한테 그 집 열쇠가 있느냐고 물었다.",
    loss:"길을 하나 열고 나니 다른 쪽이 닫혔다. 깃털 명부를 사겠다는 사람만 골목을 못 떠나고 서 있었다.",
    alternate:"옛 이웃이 어머니 있는 곳을 아는 대신 그 집으로 돌아간다는 말만은 전하지 말아 달라고 했다.",
    refused:"동료는 주소표를 반으로 접어 주머니에 넣었다. 근무가 끝나면 다니던 길로 혼자 가서 한 번만 더 물어본다고 했다.",
    echo:"어머니는 새 방까지 찾아오는 길을 한 장 써 보냈다. 처음 세 줄은 예전에 살던 곳에서 오는 길이다."
  },
  clock:{
    title:"괴담의 보수",
    lead:"게시판에 가느다란 종이가 겹쳐 붙었다. 한 장은 ‘도시 괴담’, 다른 한 장에는 의뢰인이 제 손으로 ‘도시 질병’이라 덧썼다.",
    opening:"이전에 저 동네에서 조사했습니다. 먼저 맞은 사람은 손가락 둘을 못 펴고, 저하고 나간 애는 집으로 못 왔어요. 세븐 쪽에서도 제보고 들었다는 말 말고 직접 본 걸 써 오라더군요. 그런데 우리 계약은 아직 괴담 값이에요.",
    pressure:"새 해결사가 접수대에서 같은 의뢰를 집어 든다. 다친 쪽 이야기는 공고에 없다고 그 사람이 되묻는다.",
    help:"먼저 나갔던 사람을 만나. 들은 말이랑 직접 확인한 걸 나눠서 적자.",
    decline:"지금 저쪽을 확인할 사람은 우리한테 없어. 그 의뢰서에는 서명하지 마.",
    other:"등급은 협회가 정하게 둬. 접수 창구에 다친 사람 수부터 붙여 줘. 가려는 사람이라도 봐야지.",
    request:"피해자가 나온 현장과 목격자를 확인해 하나 협회에 재해 재조사를 요청한다.",
    win:"협회 직원이 재조사 서류를 접수했다. 새 등급이 나오기도 전에 두 사무소가 의뢰를 내려놓았다.",
    loss:"직접 본 사람과 남에게 들은 사람의 진술이 뒤섞였다. 떼어 놓은 의뢰서는 다시 같은 금액으로 붙었다.",
    alternate:"게시판을 보러 온 해결사 하나가 귀환 인원부터 물었다. 값은 안 올랐지만 소개한 곳에서 그 사람한테까지 위험을 숨기지는 못했다.",
    refused:"동료는 비어 있는 연락처 칸에 자기 사무소 전화번호를 남겼다. 다음에 출동하는 사람이 묻고 싶으면 물으라고 했다.",
    echo:"한동안 새 의뢰를 내주지 않던 접수원이 편지를 보냈다. 먼저 다친 사람 명단을 기억하는 쪽은 사무소뿐이었다."
  },
  locker:{
    title:"문을 못 보는 사람",
    lead:"동료가 예전 사무소의 인수증을 내놨다. 장비 목록은 모두 맞는데 증인 이름 칸 한 줄만 긁어 덮었다.",
    opening:"J사 잠금을 응용한 공방 물건이었어요. 증인 눈에서 우리가 쓰는 출입문을 가렸죠. 잠깐이면 된다고 했는데 이 사람은 아직 어느 문으로 불려 갔는지 몰라요. 당장 눈앞에 가져다 놔도 안 보여요.",
    pressure:"증인은 방 한구석에서 벽만 더듬었다. 우리가 지나 들어온 문 손잡이에는 손을 뻗지 않았다.",
    help:"그날 잠근 쪽을 찾아. 이 사람 데리고 무슨 값이 더 드는지 앞에서 듣자.",
    decline:"그 특이점까지 건드릴 사무소가 못 돼. 오늘 여기서 재워는 줄게.",
    other:"그 문이 보여야 여기서 나가는 건 아니잖아. 다른 문을 쓰게 하고 어디 갈지는 본인한테 물어.",
    request:"J사 잠금 기술을 사용한 하청을 찾아 증인을 인수하고 봉인 해제 계약을 확인한다.",
    win:"증인은 손잡이를 세 번 잡았다 놓더니 다음번엔 이 문으로 들어오지 않겠다며 먼저 밖으로 나갔다.",
    loss:"봉인한 쪽은 해제할 지시를 받은 적 없다고 돌아섰다. 증인은 문을 못 본 탓에 방이 넓게 느껴지진 않았다며, 앉아 있을 곳부터 옮겨 달라고 했다.",
    alternate:"증인이 자기 손으로 목적지와 연락처를 적었다. 동료는 첫날과 달리 그 종이를 빼앗지 않았다.",
    refused:"사무소에서 하룻밤 잔 증인은 창문이 몇 개였는지 물었다. 문부터 묻지 않기로 했다고 한다.",
    echo:"증인이 처음엔 어깨로만 그 문을 밀었다. 손잡이로 열어 본 날에는 자기가 직접 열 수 있는 곳에서 일하고 싶다고 했다."
  },
  booth:{
    title:"경계 밖의 품삯",
    lead:"동료가 외곽 방호복을 헐값에 팔려고 들고 왔다. 등 뒤에 이름 세 개가 적혔는데 하나는 둘이 다른 글씨로 써 놓았다.",
    opening:"외곽 경계 밖에서 저 옷 하나로 둘이 철야했어요. 아직 한 명이 거기 있어요. 안쪽에 있던 사람들은 외곽 주소로는 보수를 줄 수 없대요. 안 되면 그 사람한테 그대로 알려 줘야죠. 제가 데려오겠다고 했으니까.",
    pressure:"경계 초소의 회수조는 자기들 임무가 물건 반입까지라며, 밖에 사람이 남아 있다는 보고를 접지 않은 채 돌려준다.",
    help:"기다리라고 했던 자리가 어딘지 표시해. 물건은 두고 사람부터 들여온다.",
    decline:"외곽까지 갈 장비가 없다고 전해. 데려온다고 또 약속하진 마.",
    other:"외곽으로 다시 나갈 회수조를 찾아. 사람을 만나면 우리가 남긴 몫을 전해 달라고 하고.",
    request:"외곽 회수조의 귀환 경로를 조사해 마지막으로 남은 작업자를 찾는다.",
    win:"작업자가 규정상 두고 오라는 방호복 안감부터 벗어 들고 나왔다. 이름 적은 천이라도 있었어야 품삯을 받을 거라고 했다.",
    loss:"길 표시가 끝난 자리에서 구부러진 방호대만 찾았다. 경계 안으로 돌아오니 회수한 물건 값부터 물었다.",
    alternate:"다른 회수조가 사람을 만나 약속한 몫을 건넸다. 작업자는 거기 남되 다음번 빈손으로 오는 사람은 들이지 말라고 했다.",
    refused:"동료는 밖으로 나가는 짐에 먹을 것과 돈을 실었다. 받았는지 확인해 주겠다는 사람은 없었다.",
    echo:"밖에 있다고 쓴 편지가 두 번째로 왔다. 옷에 자기 이름은 이미 있으니 새 방호복에는 이름 없는 사람 몫이라고만 적어 달라고 한다."
  },
  room:{
    title:"지령을 받고 자는 사람",
    lead:"해가 뉘엿한데 동료가 접수대 밑에 앉아 있다. 누가 밑으로 집어넣은 종이에는 내일 해 뜰 때까지 사람 하나를 재우라고 적혀 있다.",
    opening:"검지가 주던 지령이에요. 예전에 따르던 구역 사람이 새벽마다 찾아옵니다. 그 사람을 자게 하면 되냐고 물었더니 저보고 잠든 적은 있냐고 했어요. 저는 이 사무소 온 뒤론 저 말고 아무도 안 들어오는 방에서 잡니다.",
    pressure:"지령을 들고 온 사람이 자기한테도 같은 말이 왔다고 한다. 그 사람 손에는 동료와 서로 다른 장소가 적혀 있다.",
    help:"네 종이를 내가 대신 읽고 정하진 않을게. 그 사람이 왜 여기까지 왔는지부터 만나서 물어봐.",
    decline:"간판 아래에서 지령을 처리하진 마. 오늘 네가 집에 갈 때까지는 기다릴게.",
    other:"누굴 재울지 정해졌다면 그 사람한테 의사를 물어. 이름도 모르는 사람을 붙들고 재우지는 말고.",
    request:"지령을 받은 주민들을 찾아 서로에게 주어진 문구와 장소를 확인한다.",
    win:"두 사람이 잠들 곳을 한 번씩 바꿔 적었다. 동료는 해 뜨기 전에 본인이 한 일이 맞았는지 끝내 확인해 줄 사람이 없다는 걸 알고 돌아왔다.",
    loss:"두 번째 장소에는 아무도 없었다. 먼저 온 사람의 소식은 지령을 받지 않은 집들 어디에도 돌지 않았다.",
    alternate:"밤새 동료의 방에는 사람 둘이 있었다. 누가 먼저 잠들었는지는 아침이 될 때까지 아무도 묻지 않았다.",
    refused:"동료가 새벽이 밝고서야 돌아왔다. 밖에서 무엇을 했는지 묻자 다음번에 같은 종이를 받으면 보여 주겠다고 말했다.",
    echo:"옛 골목에서 온 종이에는 지령 대신 사람이 자기 주소를 썼다. 놀러 와도 되냐는 말이 그 밑에 있었다."
  },
  credit:{
    title:"공방에 남은 절단면", foe:"시제품을 회수하러 온 해결사",
    lead:"동료가 양쪽 날이 다른 칼을 접수대 아래에 꺼내 놓았다. 한 쪽에는 공방 각인이 있고 다른 쪽은 자기가 손으로 줄을 그었다.",
    opening:"특허 분쟁 전에 제가 납품 시험했어요. 천 번은 쥐었다 놨겠죠. 공방 둘이 합의하더니 제가 시험하다 다친 건 상대 공방 일이라고 돌립니다. 지금 오는 사람들은 공방을 패러 오는 게 아니에요. 누가 시험했는지 보여 줄 칼부터 가져가려는 거죠.",
    pressure:"회수 의뢰를 맡은 해결사가 사무소 문 앞에서 칼날 길이를 다시 잰다. 보고서에는 손을 다친 사람을 인수한다는 칸이 없다.",
    help:"특허는 협상하는 사람들 일이야. 저 칼이 네 손에 들어온 계약부터 내놔.",
    decline:"그 물건을 숨겨 두면 우리도 분쟁 당사자가 돼. 신체 손해 청구는 별도로 접수해.",
    other:"칼을 일단 넘기고 시험한 회차를 기록으로 받아 둬. 물건보다 임금과 치료비부터 따지자.",
    request:"공방 시제품을 회수하러 온 해결사를 상대하고 납품 시험 계약의 증거를 보전한다.",
    win:"시제품을 넘기되 공방 둘이 모두 시험 기록에 도장을 찍게 했다. 동료는 이번에는 왼손으로 서명했다.",
    loss:"칼은 회수됐다. 공방 측은 손을 다친 사람이 자기들 물건을 본 적 있다는 주장부터 부인했다.",
    alternate:"실험 기록을 대조하니 서명이 바뀐 날이 두 번 나왔다. 변호인보다 먼저 온 건 밀린 시험료 받으러 온 다른 해결사였다.",
    refused:"동료는 공방 앞으로 직접 청구서를 보냈다. 앞면에는 특허 번호를 쓰지 않고 치료비만 적었다.",
    echo:"공방이 팔아 달라며 신형 카탈로그를 보냈다. 그 모델의 품질 보증을 적은 사람은 동료가 아는 얼굴이었다."
  },
  ticket:{
    title:"붕대 감는 집",
    lead:"골목에 피를 빼앗긴 사람이 있다는 전단이 돌았다. 동료는 전단에서 집 주소를 먼저 가린다. 자기는 그 집 주인을 안다고 한다.",
    opening:"그 집은 예전에 제가 다쳤을 때 밤새 붕대를 감아 줬어요. 그런데… 저 사람 혈귀인 건 압니다. 전단 뿌린 사람이 다른 혈귀한테 당했는지 그 집 사람에게 당했는지, 누가 확인은 했을까요?",
    pressure:"부상자의 동생과 골목 사람들은 같은 주소를 외우고 왔다. 집주인은 아직 얼굴을 내밀지 않았고, 안에 아이가 있는지도 모른다.",
    help:"당한 사람부터 만나. 무서웠다는 말도, 얼굴을 봤다는 말도 서로 대신해 줄 수 없어.",
    decline:"그 주소로는 가지 마. 피해자부터 다른 사무소에 연락하게 해.",
    other:"피해자 동생을 여기로 데려와 줘. 그 집 주인이 나오겠다고 하면 둘이 다른 방에서 기다리게 해.",
    request:"혈귀 습격으로 신고된 사건의 피해자와 현장 목격자를 확인한다.",
    win:"부상자가 기억한 곳은 문제의 집보다 두 골목 건너였다. 집주인은 피해자를 본 일이 없다고 했고, 그 집에서 붕대를 감았던 사람들 이름은 묻지 않기로 했다.",
    loss:"똑같은 주소를 말하는 사람은 많았지만 직접 본 사람은 없었다. 주인은 가게 문을 걸어 잠근 뒤 연락을 하지 않았다.",
    alternate:"집주인은 자기 정체를 밝히지 않은 채 그날 있던 장소를 진술했다. 피해자 동생은 이제 다른 집 주소도 확인해 달라고 부탁했다.",
    refused:"동료는 주소에 줄을 그은 전단을 더 걷었다. 부상자를 찾아가 본인이 어디까지 아는지는 직접 말했다.",
    echo:"우리 사무소 앞으로 붕대가 왔다. 수납 창구에는 팔았던 사람 이름만 적혀 있었고, 우리는 그 이상 묻지 않았다."
  },
  ledger:{
    title:"먼저 말한 사람", foe:"엄지를 내세운 산하 조직원", fatal:true,
    lead:"동료가 엄지 쪽 산하 조직에서 온 서류를 가져왔다. 접힌 모서리에 누가 감히 먼저 말을 걸었느냐고 연필로 휘갈겨 놓았다.",
    opening:"제 친구는 엄지 사람 아니에요. 산하 놈들이 엄지 쪽 윗사람이랑 같은 대우를 받는다고 우겼고요. 친구가 그 말부터 따져 묻다가 데려가졌어요. 위에선 이런 일이 있었다는 걸 알지도 못할 겁니다.",
    pressure:"산하 조직원 하나가 제 윗사람인 양 앉아 있다. 그의 부하는 동료가 들어오자 기다렸다는 듯 빈 의자부터 뒤로 뺀다.",
    help:"높은 분 행세하는 놈부터 만나지. 진짜 엄지가 나오면 허락받기 전에 입 열지 마.",
    decline:"그 사람한테 날 잡아서 너까지 내줄 수는 없어. 누가 데려갔는지 여기 적어.",
    other:"직접 따지러 가지 마. 저쪽에서 인사도 못 받는 직급이면, 위에 보낼 보고부터 맡을 사람을 찾아.",
    request:"엄지의 위계를 내세워 민간인을 붙잡은 산하 조직원을 제압하고 억류된 사람을 데려온다.",
    win:"돌아온 친구가 자기가 먼저 말 꺼내는 버릇이 있다며 사과했다. 빌린 스피커를 끄고 다 들리는 데서 두 사람더러 그냥 이야기하라고 했다.",
    loss:"산하 쪽 이름은 발신자에서 지워졌다. 누가 누구에게 허락을 받았는지 적는 동안 붙들려 간 사람 이름은 끝내 나오지 않았다.",
    alternate:"연락을 받은 상급자는 붙잡힌 사람부터 내보내라고 했다. 일당 장부에 없던 사람이라 실적도 받을 수 없다는 이유였다.",
    refused:"동료는 찾아갈 곳을 못 정해 서류를 내내 가지고 다녔다. 누가 말을 꺼내기 전에 접어 넣는 버릇이 생겼다.",
    echo:"친구가 와서 무슨 말을 해도 되는 방이 따로 있냐고 물었다. 동료는 상담 의뢰가 없을 땐 접수 앞 아무 데서나 말하라고 했다."
  },
  coin:{
    title:"탄 한 발의 세금",
    lead:"동료가 의뢰 보수와 탄환 영수증을 옆에 놓고 세 번 더했다. 다친 사람 치료비에 들어갈 몫만 맞지 않았다.",
    opening:"총을 썼으면 세금이랑 탄값이 비싼 거야 알죠. 하지만 정산에는 다섯 발이고 제가 회수하러 갔을 땐 일곱 발이었어요. 그날 제가 자기 몫이라며 받아 버린 돈이 하나 있습니다. 남은 두 발을 누구한테 썼는지만 알면 돼요.",
    pressure:"무기점 주인이 판매대장을 안으로 들인다. 탄환 산 쪽이 자기들 손님이라 돈만 갚으면 이름을 빼 주기로 했다고 한다.",
    help:"쏜 사람을 또 쏠 이유는 없어. 네가 받은 몫까지 넣고, 누가 더 샀는지부터 찾아.",
    decline:"총기 쪽 장부에 우리 이름은 올리지 말자. 그 돈이 네 몫이 아니면 돌려줘.",
    other:"탄환 대장은 두고, 치료비 받을 사람부터 만나자. 보수 정산은 세금하고 그쪽 몫을 나눠 다시 쓰자고 해.",
    request:"의뢰에 지급된 탄환과 회수 기록을 대조하고 무단 사용분을 확인한다.",
    win:"정산에서 탄값 두 발을 떼어 내고 부상자 이름을 다시 넣었다. 실제 쏜 사람은 치료비를 보태지는 않았다.",
    loss:"판매 날짜는 남고 구매자 칸은 긁혀 있었다. 탄 두 발 값만큼은 끝까지 누구 몫인지 정해지지 않았다.",
    alternate:"치료비는 정산이 끝나기 전에 건넸다. 동료는 자기 몫이 얼마 줄었는지 적다가 그 사람 이름을 먼저 적었다.",
    refused:"동료가 입금 내역에서 받은 돈을 빼 통째로 보냈다. 이번에는 송금할 때 항목을 ‘치료비’로 적었다.",
    echo:"회복한 사람이 탄피 두 개로 만들어 온 장식은 사무소 문 옆에 뒀다. 두 개가 서로 다른 총에서 나왔다는 건 이제 안다. 누구 이름을 붙일지는 아직 모른다."
  },
  coat:{
    title:"츠바이가 서 있던 선",
    lead:"츠바이에서 내려온 구역도에는 현관이 여섯 개다. 동료가 오른쪽 맨 아래 현관에만 동그라미를 그렸다.",
    opening:"엄마가 저기 살아요. 저번에 제가 츠바이 일 도울 때엔 건물 전체라고 들었는데, 계약을 고쳐서 저 문이 빠졌더군요. 어제 쫓겨 오던 사람한테 선 밟지 말라고 한 해결사가 누군지 아세요? 저예요.",
    pressure:"츠바이 당번은 약속한 문들을 돌고 있다. 선 하나 벗어나면 나머지 다섯 집도 맡길 사람이 없다는 말을 눈을 보고 한다.",
    help:"당번한테 딴 데 가라는 말은 하지 마. 빠진 문은 오늘 우리가 맡겠다고 전해.",
    decline:"다른 사무소 당번표까지 고칠 수는 없어. 오늘 네 어머니가 어디 묵을 수 있는지나 먼저 물어봐.",
    other:"살던 사람들하고 만나서 계약서를 다시 읽자. 한 집을 빼야 할 만큼 모자란 돈이면 우리도 조금 낼 수 있어.",
    request:"츠바이 협회의 보호 구역에서 빠진 현관을 확인하고 그 집 주민들을 안전한 곳으로 옮긴다.",
    win:"츠바이 당번이 교대하면서 우리한테도 지시를 내릴 뻔하다 입을 다물었다. 다음에 계약할 땐 이름을 다 적고 시작하자고 했다.",
    loss:"가려던 곳을 못 열었다. 츠바이는 여전히 같은 다섯 문을 돌았고, 어머니는 덜 타 버린 문틀을 치웠다.",
    alternate:"그 주엔 평소 계약자가 자기 이름 밑에 현관 하나를 더 적었다. 다음 주에도 들어갈지는 아직 계산 중이다.",
    refused:"동료는 자기 어머니를 이쪽에 들이고 나서 건너편 집 전화번호를 찾았다. 지킨 곳하고 못 지킨 곳을 가족에게 먼저 말해 뒀다.",
    echo:"새 계약서에서 이번에는 주소를 동료가 직접 읽었다. 빠진 집이 있는지 묻자 고개를 들지 않고 끝까지 읽었다."
  },
  keys:{
    title:"유적에서 가져온 것",
    lead:"대금보다 묵직한 봉투가 배달됐다. 사진 속 장비는 동료가 유적에서 내려놓고 왔던 안전줄이다.",
    opening:"그때 유물 찾는 의뢰였어요. 물건은 못 건졌고 앞에 있던 사람이 줄을 놓쳤습니다. 소문 듣고 따라 내려갈 사람이 또 생겼대요. 원래 길을 그렸다는 게 저라서, 저 이름만 보고 내려갑니다.",
    pressure:"새 탐사조가 첫 진입로에서 줄을 묶는다. 출구 방향표는 낡은 데다 선을 그은 사람이 어느 쪽으로 나왔는지 적힌 곳이 없다.",
    help:"거기서 사람들 나오게 하고, 네가 틀리게 그린 데부터 표시해.",
    decline:"유물 찾으러 가는 사람까지 챙길 수는 없어. 지도가 틀렸다는 건 지금 알려 줘.",
    other:"도면 들고 간 사람을 찾아서 안 들어가면 쓴 돈을 우리가 나눠 내겠다고 해. 입구보다 먼저 만나.",
    request:"유적의 진입로와 귀환 경로를 조사하고 잘못된 도면을 받은 탐사조와 연락한다.",
    win:"탐사조는 빈손으로 올라오면서 안전줄만 하나 더 챙겼다. 어느 방향으로 가야 하냐는 질문에 동료는 그쪽 길로는 가지 말라고 대답했다.",
    loss:"맨 먼저 묶었던 안전줄이 축 늘어졌다. 도면을 그린 사람한테 전화가 또 왔지만 내려간 조 이름이 적힌 곳도 없었다.",
    alternate:"노임을 받아 돌아간 사람 중 하나는 다음번에는 입구보다 나올 곳을 먼저 보겠다고 했다.",
    refused:"동료는 유물점 입구마다 잘못 그린 경로를 표시했다. 아직 한 장 갖고 있는 사람이 있을지 몰라 같은 길을 그 주 내내 돌았다.",
    echo:"낡은 도면은 편 자국이 닳도록 다른 사람들이 봤다. 끝까지 남은 글씨는 유물 이름 대신 돌아올 사람 수였다."
  },
  bell:{
    title:"빛이 꺼진 뒤의 접수", foe:"뒤틀림을 생포하러 온 해결사", fatal:true,
    lead:"전엔 사람이었다는 괴담이 사무소에 왔다. 들어오는 말마다 사람이었던 이름은 다 같았다. 동료가 바로 그 이름을 알아들었다.",
    opening:"백야 뒤에 불이 안 들어오던 날부터 우리 작업반이 맛이 갔어요. 그 사람은 계속 출근했고, 아침마다 먼저 온 애들 안부부터 물었어요. 지금 협회에는 뒤틀림일 수 있다고 접수됐대요. 옛 일 사진은 가져가지 마세요. 얘기하러 가는 거면 제가 갈게요.",
    pressure:"옛 작업장에서 이름을 부르는 소리가 난다. 먼저 온 해결사는 보수를 받으려면 어떻게든 모습을 확인해 가야 한다며 안으로 들어가려 한다.",
    help:"앞을 막아 줘. 네가 부르던 이름으로 먼저 불러 보고, 대답이 없으면 바로 나온다.",
    decline:"그 이름 하나로 안까지 가기엔 몰라서 못 해. 아직 사람이 남았는지 확인해 달라고 알려 줘.",
    other:"살아 있던 때를 기억하는 사람부터 만나자. 안에서 들리는 말을 전부 그 사람 말이라고 믿지는 말고.",
    request:"뒤틀림 의심 신고가 접수된 작업장에서 옛 작업반과 접촉하고 충돌을 막는다.",
    win:"옛 작업반장은 문 가까이까지 왔다. 자기한테 인사를 한 사람을 알아봤는지는 모르지만 손이 문 안에 멈춘 사이 나머지는 돌아 나왔다.",
    loss:"보수부터 확인하던 해결사가 우리보다 먼저 문을 닫았다. 문 안에서 다시 출근 시간에 부르던 이름이 들렸다.",
    alternate:"작업반 사람 셋이 잘 들리라고 한 명씩 자기 이름을 말했다. 나온 것이 누구인지 단정할 수 없어서 그날 처리 보고에는 들은 말만 썼다.",
    refused:"동료는 명단을 두 번 읽고 이름 가운데 하나에만 동그라미를 그렸다. 다음에 또 가게 되면 그 이름으로 먼저 부르기로 했다.",
    echo:"협회에서 사건을 닫은 뒤에야 동료는 예전 당번표에 자기 이름이 아직 있다는 걸 봤다. 그때 먼저 말을 걸어 준 사람 이름도 남겨 뒀다."
  }
};

const companionProfiles = {
  공격적:["gate","credit"], 신중함:["stamp","clock"], 헌신:["medicine","gate"], 냉소:["wage","room"],
  충동적:["bridge","bell"], 침착함:["clock","keys"], 집요함:["locker","stamp"], 낙천적:["booth","coin"],
  비관적:["room","wage"], 오만함:["credit","locker"], 소심함:["ticket","bridge"], 정의감:["ledger","ticket"],
  탐욕:["coin","ledger"], 다정함:["coat","medicine"], 무심함:["keys","coat"], 광기:["bell","booth"]
};

const companionUnfinished = {
  gate:"어느 집 아이가 우리 창고에 있는 문짝 안쪽을 보고 자기 키도 재 달라고 했다. 그 줄 아래에는 벌써 남의 집 아이 키가 세 번 그어져 있다.",
  stamp:"N사 일을 접고 돌아온 공방 주인이 사진을 찍은 날을 공책에 써 넣었다. 그날 공방에 다녀간 사람을 이름부터 다시 세기 시작했다.",
  medicine:"반납 상자에 빈 앰플 대신 붕대 한 뭉치가 들었다. 동료는 정산서에 뭐라고 적을까 하다가 아예 구급함에 넣었다.",
  wage:"며칠 뒤 운반부가 일감 있느냐고 사무소에 들렀다. 이번에는 얼마 일하느냐보다 밥 때는 몇 번이냐고 먼저 물었다.",
  bridge:"옛 둥지 주소 앞으로 이사 안내장이 또 갔다. 이번에는 명부에서 이름을 사겠다는 사람보다, 잘못 배달했다고 알려 주는 이웃이 먼저 왔다.",
  clock:"새 공고가 올라왔다. 여전히 같은 등급이었다. 다만 이번엔 먼저 다친 사무소 이름이 밑에 적혀 있어서 전화하기는 쉬워졌다.",
  locker:"증인이 적어 온 주소가 우편함에 꽂혔다. 그 집에는 어느 쪽에서든 열리는 문이 하나뿐이라고 적혀 있다.",
  booth:"외곽에서 방호복을 입고 돌아온 낯선 사람이 있었다. 옷 안에 적힌 이름을 읽을 줄 알더냐고 물었더니, 읽기 전에 벗어 줘야 했다고 말했다.",
  room:"새 지령을 받고 돌아왔다는 사람이 그날 밤 실제로 누가 잠들었는지 물어 왔다. 동료는 다음에도 같은 질문을 하면 대답할 사람이 있다고 둘러댔다.",
  credit:"공방에서 치료비 절반을 보냈다. 시험료가 아니라 사례금이라고 써서, 동료는 돈을 받기 전에 그 문구부터 다시 보내 달라고 했다.",
  ticket:"그 집 앞에 전단이 하나 다시 붙었다. 누군가 글씨만 뜯어 가서 주소가 있던 부분은 그대로 남았다.",
  ledger:"산하 조직의 서류에서 서명만 바뀌어 돌아왔다. 붙잡혔던 사람 이름은 그때도 없어서 이번에는 서류를 받아 든 쪽에서 먼저 이름을 물었다.",
  coin:"총포점 주인이 이번 달부터 현금으로만 받겠다고 전해 왔다. 동료는 탄값 대신 치료비 영수증부터 다시 펼쳤다.",
  coat:"츠바이의 지도에서 빠진 문 옆에 주민들이 직접 대피처를 표시했다. 당번 하나가 교대할 때마다 연필 자국이 지워지지 않았는지 확인했다.",
  keys:"유물점에서 가치 없는 유품도 사느냐고 동료가 물었다. 주인이 어느 유적에서 나온 것이냐기에, 누가 두고 내려갔는지는 안다고 답했다.",
  bell:"뒷골목에서 그 일은 가짜였다는 말을 들었다. 동료는 일지를 고치지 않았다. 적어 놓은 건 본인이 문 앞에서 들었던 말 한 마디였다."
};
const companionTemptations = {
  gate:"밖에서 또 문 떼 오라던 말이 나요. 저보고 이번에는 돈부터 받으랍니다. 오늘 문 닫을 때까지 여기 앉아 있을래요.",
  stamp:"동생 말고 제가 찍었다고 하면 조사가 끝난대요. 누가 한 말인지 모르는데, 자꾸 확신이 들어요.",
  medicine:"다음번에 앰플 받으면 맞고 버티다 죽게 두래요. 제가 할 일이 아니라고요. 그 말을 제가 먼저 할까 봐 겁나고요.",
  wage:"시간 더 받으려면 옆 사람 몫까지 제가 달라고 하래요. 그 목소리는 제가 빨리 먹는 동안에도 쉬지 않아요.",
  bridge:"옛 주소 없는 사람은 모른 척하면 된대요. 자꾸 제 어머니한테는 주소가 있었다고 덧붙입니다.",
  clock:"보고서 한 문장만 부풀리면 등급을 고쳐 줄 거랍니다. 우리 애가 못 돌아온 일을, 또 다른 사람 나가는 값으로 삼으라는 거죠.",
  locker:"그 문을 잠글 때 몸이 편했거든요. 지금도 누가 잊었으면 하는 게 있냐고 자꾸 물어요.",
  booth:"외곽에 두고 온 사람이 생각나면 옷부터 팔아 버리래요. 이름을 벗기면 덜 생각난다고요.",
  room:"종이 한 장만 더 있으면 혼자 정할 일 없을 거라고 해요. 누가 그렇게 말하는지는 적혀 있지도 않은데요.",
  credit:"다친 손을 떼어 놓으면 증명할 일도 없대요. 새 손은 어디 공방에서 맞춰 줄지까지 말하더라고요.",
  ticket:"한 집만 골라 이름을 올리면 두 번 다시 누가 피를 빼앗겼는지 묻지 않아도 된답니다.",
  ledger:"먼저 말을 못 하게 하면 아무도 무시하지 않을 거래요. 아까 돌아오는 길에는 친구 목소리도 그 소리처럼 들렸습니다.",
  coin:"탄환 장부가 틀릴 때마다 제 몫이 늘어난다고 속삭여요. 몇 번 다시 세 봐도 숫자가 자꾸 그쪽으로 맞아요.",
  coat:"계약에 없는 집은 다시는 보지 않아도 편하대요. 근데 우리 집 현관이 어디인지는 아직 눈 감고도 알아요.",
  keys:"지도 위에 방향 하나만 더 그으면 들어갈 사람은 알아서 생긴대요. 제가 할 일은 이름을 쓰는 것뿐이라고.",
  bell:"저 안에서 불렀던 이름들이 다 들려요. 이번에는 제가 부르면 전부 대답할 거랍니다. 그렇게 되면 누구부터 보내 줘야 하죠?"
};
const companionRumorVoices = {
  공격적:"사람들 얘기 중에 칼이 몇 번 왔다 갔다 했는지는 일치해요. 움직이는 건 다들 봤나 보죠.",
  신중함:"그럼 계약서에 쓰인 이름부터 확인해 봐야죠. 얼굴은 그다음이고.",
  헌신:"그 사람, 다쳐서 맡겨지면 면허에 적힌 데로 연락할 수나 있을까요?",
  냉소:"우리라면 얼굴 한 번 잊어 달라고 해도 빚쟁이들이 거절할 텐데.",
  충동적:"뒤쫓아 봤다는 애가 세븐 쪽 일을 받았대요. 나중에 꼭 어떻게 됐는지 물어볼래요.",
  침착함:"두 건 다 해결한 사람은 있어요. 같은 사람이라는 증거는 아직 없고요.",
  집요함:"보수 받아 간 창구는 한 군데입니다. 누가 돈을 줬는지는 알아낼 수 있을 텐데.",
  낙천적:"문 열고 들어와서 아무나 한 사람한테만 자기 이름 알려 주면 재밌겠네요.",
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
    if(!story.cityRewrite){
      story.cityRewrite=true;
      for(const q of S.requests){
        if(q.companionCase==null) continue;
        const arc=story.arcs[q.companionCase], c=companionCasebook[arc?.caseKey];
        if(!c) continue;
        Object.assign(q,{companionTitle:c.title,text:c.request,story:[c.request,`${jo(arc.name,"이")} 동행한다.`],storyAuth:true});
        if(c.foe) q.foe=c.foe;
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
      ["","하나 협회에서 사무소 간판에 쓸 이름을 확인했다. 전 사무소 이름을 긋는 데에는 도장도 필요 없었고, 보증인을 쓰는 데에는 종이를 한 장 더 쓰라고 했다."],
      ["대표","그날 발주서는 둥지 경계까지만이었어. 경계 밖에 한 명 남았는데 전 대표는 보수 받아 가고 끝이라고 했지. 다음 일 들어와도 똑같이 끝낼 사람이니까 나왔어."],
      ...(names?[
        [first.name,"대표님 얼굴은 기억나요. 제가 부른 쪽 말고 다친 애 있는 쪽으로 먼저 갔죠. 대가리에 뭐 들었나 싶었는데 결국 제 것까지 들고 돌아왔고요."],
        [second.name,"저는 그때 인수증 쓰던 사람입니다. 전 대표가 귀환 둘이라고 쓰라길래 셋이라고 고쳤어요. 돈 더 달라고요. 그 돈 받으러 갔다가 셋 다 쫓겨난 거 기억하시죠?"],
        ["대표","그래서 네가 접수를 봐야 돼. 누가 나갔는지 네가 적고 나도 읽는다. 서명 다 하고 나서야 알아보지 말고."]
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
      `${jo(name,"이")} 저녁 전에 들일 사람을 세고 안쪽 문을 닫는다. 돌아서며 묻는다.`,
      `${jo(name,"이")} 지령을 기다리는 이웃이 오늘 두고 간 찻잔을 도로 선반에 올려둔다.`
    ]):"하나 협회 공고 한 귀퉁이에 미확인 해결사라는 말이 덧붙어 있다.";
    const explanation=[
      [answer,"이번에 세븐 쪽에서 증인을 둘 불렀대요. 둘 다 출동한 해결사가 한 명 있었다는데 생김새도 이름도 말을 못 해요. 누가 시켜서 덮은 것처럼 진술이 서로 안 맞더라고요."],
      [answer,"인식 저해 장비 쓴 거 아니냐고요. 어디 공방 물건인지까지 맞힌 사람은 아직 없고요."],
      [name,companionRumorVoices[speaker?.personality] || "우리 구역에서도 그 이름을 묻고 다니더군요."],
      ["","문 닫기 전에 오늘 돌아올 사람 이름을 다시 적었다. 우리 쪽 장부는 잘 읽혔다."]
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
    const choice=await vnPlay("두 장의 주소",[
      ["","낯선 해결사가 다녀간 자리에 접힌 종이 두 장이 있다. 한 장은 그가 나간 길에서 떨어졌다. 우리 구역에서 협회 접수 기록이 비는 골목이 표시돼 있다."],
      [f?.name||"대표",f?"다른 건 제 겁니다. 아까 흘렸는데 그분 것인 줄 알고 주워 놓으셨나 봐요. 대표님, 저 주소 얘기 좀 해도 돼요?":"두 번째 주소는 개업 신고서에서 옮겨 적은 옛 동료의 주소다."]
    ],"접수대를 닫기 전에 어느 쪽부터 확인할까?",[
      {k:"companions",t:"앉아. 이 주소에 네가 갔던 날부터 얘기해 줘.",after:[[f?.name||"대표",f?"차는 안 주셔도 돼요. 중간에 물어보실 게 있으면 그냥 물어보시고요.":"날이 밝으면 여기부터 가 보자."],["","해결사가 떨어뜨린 종이는 서랍에 넣었다. 다른 주소는 책상 위에 펴 두었다."]]},
      {k:"nameless",t:"이 얘기, 돌아와서 들어도 될까? 지금 저 사람을 놓치면 못 찾겠어.",after:[["","골목에 나가 보니 표시한 곳은 한 군데가 아니었다. 한쪽 길은 뒷골목 거주구역이고 건너편에는 이미 문 닫은 협회 하청 창구가 있었다."]]}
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
    await vnPlay(c.title+" · 발단",[["",c.lead],context],null,null);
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
    const lines=[["",c.pressure]];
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
      arc.result==="decline"?c.refused:c.loss;
    const lines=[["",text]];
    if(arc.fatal || arc.departure==="사망") lines.push(["","진료소에서 가져온 손목표에 집 주소가 빠져 있다. 연락할 곳을 묻는 전화를 두 번 더 받았다."]);
    else if(loss) lines.push(["","우편이 돌아왔다. 주소를 다시 물으러 온 사람에겐 대답할 말이 없었다."]);
    else if(!f) lines.push(["","더 전할 말이 있어 이전 연락처로 전화를 걸었다. 받는 사람은 없었다."]);
    else if(canBloom) lines.push([f.name,companionTemptations[arc.caseKey]]);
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
      ["","집주인이 계약서를 들고 왔다. 다음 백 일 동안 거주구역으로 쓸 방에 들어올 수 있는 사람을 전부 쓰라고 했다. 밤이 되면 문 앞에서 누구를 들일지를 경비에게 맡길 수 없으니까."],
      [f?.name||"대표",f?"개업할 때 적은 명단엔 들어온 순서까지 있던데요. 요즘 일 끝나고 밤길에서 제일 오래 걸리는 건 막내예요. 그 애를 먼저 넣어 주면 안 돼요?":"전에 필요 없다고 내놓은 방을 한 번 더 빌릴 수 있냐고 물었다."]
    ],"집주인이 문 앞에서 기다린다.",[
      {k:"entry",t:"매일 나가는 사람은 다 적죠. 늦는다고 못 들어오게 하지 말고."},
      {k:"emergency",t:"새로 들어온 사람도 이름 올리겠습니다. 계약서는 한 장 더 주세요."},
      {k:"rent",t:"방값 먼저 알려 주세요. 뺄 사람을 고르는 건 그다음에도 할 수 있으니까."}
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
      ["","하나 협회에서 수신인을 고쳐 쓴 서류가 왔다. 처음과 달리 이제는 사무소 이름만 써도 어느 구에서 누가 받는지 알았다고 한다. 집주인도 그 이름 아래 새 계약서를 놓고 갔다."],
      ["",promise],
      ...(story.secondLease==="rent"?[["","이번에는 방세를 누가 냈는지 확인하고 도장을 찍었다."]]:story.secondLease?[["","집주인은 밤에 돌아올 사람 수만큼 열쇠를 넣어 보냈다."]]:[]),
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
    const game=S, story=state(d), c=companionCasebook[arc.caseKey];
    const complete=["success","other","ego"].includes(arc.ending);
    const absence=arc.ending==="lost"
      ? `${arc.name} 앞으로 온 보수는 수령 서명을 받을 수 없어 남겨 뒀다. 접수 담당은 미수령 사유를 한 줄로 적자고 했다.`
      : arc.ending==="gone" ? `${arc.name}에게 소식을 전해 줄 사람을 찾았다. 마지막으로 본 곳은 다들 다른 주소를 댔다.` : null;
    beginStory(d);
    await vnPlay(c.title+" · 후일담",[
      ["",complete?c.echo:companionUnfinished[arc.caseKey]],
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
