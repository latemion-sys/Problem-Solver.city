/* 외곽 미발견 유적. 본 사이트 및 미리보기 공용. */
const Outskirts = (() => {
  const village = [
    [8, "약 상자를 든 귀갓길", "호위", ["str","agi"], "약을 받아 돌아가는 주민을 도시 외벽 바깥의 합류 지점까지 호위한다.", "접수대에 놓인 약 상자에는 환자 이름이 셋이나 적혀 있었다. “해 지기 전에 저기까지만 데려다주십시오. 그 다음부터는 우리 애들이 마중 나올 겁니다.”"],
    [7, "끊어진 식수관", "수색", ["agi","tec"], "폐자재에 파묻힌 공동 식수관의 분기점을 찾는다.", "사내는 대강 그린 배관도를 펼쳤다. 종이 끝에 그려진 세모는 집이 아니라 모두가 물을 길어 가는 곳이라고 했다."],
    [5, "경계의 짐수레", "일반", ["str"], "마을에서 보낸 짐수레를 가로막는 약탈꾼을 제압한다.", "“고철은 줄 테니 바퀴만 달라고 했는데, 그것도 싫답니다. 수레가 없으면 이번 겨울에 땔감도 못 실어요.”"],
    [3, "돌무더기 아래의 연락책", "수색", ["agi","tec"], "무너진 외벽 아래에서 마을과 도시를 오가던 연락책을 찾아낸다.", "의뢰인은 연락책이 마지막으로 남긴 종이를 꺼냈다. 주소 대신 돌에 난 자국을 그려 둔 쪽지였다. “길을 잃을 사람이 아닙니다. 길이 없어진 거예요.”"],
  ];
  // Guardian catalogue: five mutually exclusive categories. Grades are scoped to their object.
  const guardianData={"people":[["카르멘","영혼 치료 연구소의 설립을 주도했습니까","영혼치료연구소,연구소설립,연구소창립"],["아인","빛의 씨앗 계획의 관리자로 활동했습니까","빛의씨앗관리자,빛의씨앗계획관리자,관리자"],["앤젤라","카르멘을 본떠 만들어진 인공지능입니까","인공지능,ai,카르멘을본떠"],["말쿠트","지휘팀을 담당했습니까","지휘팀,역사의층"],["예소드","정보팀을 담당했습니까","정보팀,기술과학의층"],["호드","교육팀을 담당했습니까","교육팀,문학의층"],["네짜흐","안전팀을 담당했습니까","안전팀,예술의층"],["티페리트","중앙본부의 세피라였으며 인간 시절 이름이 리사입니까","중앙본부,자연과학의층,리사"],["게부라","징계팀을 담당했습니까","징계팀,언어의층"],["헤세드","복지팀을 담당했습니까","복지팀,사회과학의층"],["비나","추출팀을 담당했습니까","추출팀,철학의층"],["호크마","기록팀을 담당했습니까","기록팀,종교의층"],["롤랑","도서관에서 앤젤라의 조수로 일했습니까","앤젤라의조수,총류의층"],["안젤리카","롤랑의 배우자입니까","롤랑의배우자,롤랑의아내"],["아르갈리아","잔향악단을 이끌었습니까","잔향악단을이끌,푸른잔향"],["이오리","보라눈물이라는 특색을 받았습니까","보라눈물,차원이동"],["필립","새벽 사무소의 소속 해결사였습니까","새벽사무소소속,새벽사무소출신"],["얀","검지의 전달자였습니까","검지의전달자,검지전달자,검지의전령"],["샤오","리우 협회 남부 1과 부장이었습니까","리우협회남부1과,리우남부1과,리우협회1과"],["이상","지옥편 4장의 중심 수감자입니까","4장의중심,4장주인공,4장중심"],["파우스트","메피스토펠레스의 개발에 관여했습니까","메피스토펠레스의개발,메피스토펠레스개발,파우스트들의사회"],["돈키호테","지옥편 7장의 중심 수감자입니까","7장의중심,7장주인공,7장중심"],["료슈","지옥편 9장의 중심 수감자입니까","9장의중심,9장주인공,9장중심"],["뫼르소","과거 N사에서 일했습니까","n사에서일,n사출신,n사직원"],["홍루","지옥편 8장의 중심 수감자입니까","8장의중심,8장주인공,8장중심"],["히스클리프","지옥편 6장의 중심 수감자입니까","6장의중심,6장주인공,6장중심"],["이스마엘","지옥편 5장의 중심 수감자입니까","5장의중심,5장주인공,5장중심"],["로쟈","지옥편 2장의 중심 수감자입니까","2장의중심,2장주인공,2장중심"],["싱클레어","지옥편 3장의 중심 수감자입니까","3장의중심,3장주인공,3장중심"],["오티스","수감자 12번입니까","수감자12번,12번수감자"],["그레고르","지옥편 1장의 중심 수감자입니까","1장의중심,1장주인공,1장중심"],["단테","수감자들의 사망을 되돌리는 관리자입니까","수감자의사망,수감자들의사망,시계머리"],["베르길리우스","림버스 컴퍼니의 길잡이입니까","길잡이,붉은시선"],["카론","메피스토펠레스의 운전기사입니까","운전기사,버스운전,운전수"],["동백","기술해방연합을 이끌었습니까","기술해방연합의지도자,기술해방연합지도자"],["동랑","개화한 E.G.O. 마름을 사용합니까","마름"],["크로머","칼프 마을에서 쥐는 자로 활동했습니까","쥐는자"],["에이해브","피쿼드호의 선장이었습니까","피쿼드호의선장,피쿼드호선장"],["캐서린","워더링하이츠에서 히스클리프와 함께 자랐습니까","히스클리프와함께,히스클리프와같이"],["리카르도","중지의 큰 형님입니까","큰형님"]],"events":[["연기 전쟁","구 L사가 날개의 자리를 잃은 전쟁입니까","구l사가날개,구l사몰락,연기전쟁"],["백야·흑주","빛이 사흘 밤낮을 비춘 뒤 어둠이 찾아온 사건입니까","사흘,3일,빛의씨앗"],["피아니스트 사건","9구에서 피아니스트가 발생한 사건입니까","9구,피아니스트"],["도서관 외곽 축출","머리가 도서관을 도시 밖으로 보낸 사건입니까","도서관을도시밖,도서관을외곽,머리의축출"],["혈귀 전쟁","혈귀의 온건파와 강경파가 대립한 전쟁입니까","온건파,강경파,혈귀내전"],["칼프 마을 이단심문 사건","N사 이단심문관이 칼프 마을을 습격한 사건입니까","칼프마을,이단심문관"],["구인회의 해체","구인회 구성원들이 결별한 사건입니까","구인회,구인회해체"],["피쿼드호의 백경 사냥","피쿼드호가 백경을 추적한 사건입니까","백경,피쿼드호"]],"tech":[["요정","F","잠긴 것을 열 수 있습니까","잠긴것을열,잠금해제,자물쇠를열"],["생명보험 기술","H","머리가 온전한 사망자의 소생에 쓰입니까","소생,생명보험"],["잠금 기술","J","대상을 잠그는 기술입니까","대상을잠그,자물쇠,잠금"],["회복 앰플","K","신체 손상을 회복하는 앰플입니까","앰플,신체손상"],["엔케팔린","L","환상체에게서 추출되는 에너지원입니까","에너지원,에너지추출"],["월광석","M","정신을 보호하는 광물입니까","정신을보호,정신보호,광물"],["기억 추출 및 주입 기술","N","기억을 추출하거나 주입합니까","기억추출,기억주입"],["공간 확장 기술","P","공간의 크기를 변형하는 기술입니까","공간확장,공간의크기"],["괴문자","Q","문자와 관련된 기술입니까","문자,괴문자"],["복제 기술","R","동일 인물의 복제에 쓰입니까","복제,클론"],["시간 조작 기술","T","시간을 징수하거나 거래하는 기술입니까","시간징수,시간거래,시간조작"],["공명 굽쇠","U","서로 다른 물체를 결합하는 도구입니까","물체를결합,물체결합,굽쇠"],["워프 열차","W","공간 이동을 이용한 열차입니까","열차,공간이동"],["중력 조작 기술","G","중력을 조작하는 기술입니까","중력"]],"abno":[["종말새","aleph","세 새가 합쳐진 개체입니까","세새,세마리의새,합체"],["큰 새","waw","등불을 들고 있습니까","등불,랜턴"],["징벌 새","teth","작은 새이며 격리실 밖으로 자주 나옵니까","작은새,작은몸집"],["심판 새","waw","천칭을 가지고 있습니까","천칭,저울"],["백야","aleph","사도를 거느립니까","사도"],["역병의사","zayin","직원에게 축복을 내립니까","축복"],["아무 것도 없는","aleph","직원의 모습을 흉내 냅니까","직원의모습,모방,흉내"],["푸른 별","aleph","거대한 심장과 다리들이 보이는 외형입니까","거대한심장,다리들"],["검열삭제","aleph","외형이 검열되어 보입니까","검열"],["웃는 시체들의 산","aleph","시체를 먹으면 성장합니까","시체를먹,시체섭취"],["단 한 번의 악과 수백 가지의 선행","zayin","십자가를 등에 진 해골 형태입니까","십자가,해골"],["뽀대","teth","개와 닮은 외형입니까","개와닮,강아지,반려견"],["버려진 살인마","teth","구속복을 입은 인간의 모습입니까","구속복"],["거미봉오리","teth","격리실에서 직원을 거미줄로 감쌀 수 있습니까","직원을거미줄로감싸"],["요정의 축제","zayin","작업한 직원에게 요정들이 따라붙습니까","요정들이따라,요정"],["불타버린 소녀","teth","성냥을 들고 있습니까","성냥"],["행복한 테디","he","곰 인형의 모습입니까","곰인형,테디베어"],["죽은 나비들의 장례","he","관을 짊어진 나비 형태입니까","관을짊,나비"],["미녀와 야수","teth","억압 작업을 반복하면 직원에게 저주가 옮습니까","저주"],["커다랗고 나쁠 늑대","waw","직원을 삼키는 늑대입니까","직원을삼키,늑대"],["붉은 두건의 용병","waw","대가를 받고 다른 환상체를 제압합니까","대가를받고,고용,의뢰"],["증오의 여왕","waw","마법소녀이며 뱀 형태로 변합니까","뱀형태,뱀으로변"],["절망의 기사","waw","직원에게 축복을 내려 보호합니까","축복을내려보호"],["탐욕의 왕","waw","거대한 입으로 복도를 지나갑니까","거대한입,복도를지나"],["분노의 시종","waw","푸른 숲의 은자와 관련됩니까","푸른숲의은자"],["마탄의 사수","he","푸른 불꽃을 두른 사수입니까","푸른불꽃,사수"],["노래하는 기계","he","직원을 갈아 음악을 연주합니까","직원을갈,음악연주"],["눈의 여왕","he","직원을 얼음에 가둡니까","얼음에가두,동결,얼음"],["지혜를 구하는 허수아비","he","직원의 뇌를 노리는 개체입니까","직원의뇌,뇌를"],["따뜻한 마음의 나무꾼","he","심장을 노리는 양철 나무꾼입니까","양철,심장을노리"],["백설공주의 사과","waw","사과와 가시덩굴이 특징입니까","사과,가시덩굴"],["장미 표지판","waw","수감자별로 장미를 생성합니까","수감자별로장미를생성"],["열망하는 심장","teth","직원이 장착하는 심장 형태의 도구입니까","장착하는심장"],["조정의 거울","zayin","직원의 능력치 배분을 바꾸는 거울입니까","능력치배분,거울"],["거꾸로 가는 시계","waw","충전한 뒤 직원의 희생으로 탈출 및 폭주를 진정시킵니까","충전,폭주를진정"],["이계의 초상","he","직원이 받는 피해를 다른 직원에게 전달합니까","피해를다른직원,피해전달"],["지옥행 급행열차","waw","주기적으로 승차권을 받아야 합니까","승차권,기차표"],["만지지마","zayin","누르면 재난이 발생하는 버튼입니까","버튼,누르면"],["샤덴프로이데","he","화면으로 관찰할 때 위험해지는 기계입니까","화면으로관찰,관찰할때위험,시선"],["녹아내리는 사랑","aleph","직원에게 점액 감염을 퍼뜨립니까","점액,감염"],["검은 군단","aleph","분홍 군단에서 검은 군단으로 변화합니까","분홍군단에서검은군단으로변화"],["달의 울음","waw","격리실에 피아노가 있으며 특수 연주 작업을 할 수 있습니까","피아노,연주작업,소나타"],["기생수","waw","직원의 머리에 꽃을 피웁니까","머리에꽃,꽃을피우"],["어린 왕자","waw","버섯 포자로 직원을 변화시킵니까","포자,버섯"],["여왕벌","waw","직원을 일벌로 변화시킵니까","일벌,벌집"],["꿈꾸는 해류","waw","사탕과 상어 형태가 특징입니까","상어,사탕"],["파고드는 천국","waw","관리자가 화면으로 지켜보지 않으면 위험해집니까","화면밖,화면에서벗어,지켜보지않,관찰하지않"],["래티씨아","he","선물 상자를 주는 소녀입니까","선물상자"],["은하수의 아이","he","직원에게 조약돌을 줍니까","조약돌"],["부서져 가는 갑옷","teth","억압 작업을 통해 용기를 북돋웁니까","용기를북돋,갑옷"],["무엇이든 도와드립니다","he","청소 로봇 형태입니까","청소로봇"],["고기 초롱","teth","꽃을 미끼로 삼아 직원을 공격합니까","꽃을미끼,초롱"],["우주 속의 조각","teth","우주에서 온 존재처럼 묘사됩니까","우주에서온,우주"],["미쳐버린 연구원의 수첩","he","직원이 장착하는 수첩 형태의 도구입니까","수첩"],["살점 우상","waw","기도를 드리는 우상 형태입니까","기도,우상"],["거목수액","he","직원이 마시는 수액 형태입니까","수액"],["3월 27일의 방공호","he","직원이 들어가 몸을 숨기는 방공호입니까","방공호"],["무엇이든 바꿔드립니다","zayin","직원을 넣으면 다른 결과물이 나오는 기계입니까","직원을넣,교환"],["고요한 오케스트라","aleph","탈출하면 여러 악장으로 연주합니까","악장,오케스트라,지휘자"]],"ego":[["참회","단 한 번의 악과 수백 가지의 선행","zayin","zayin","white"],["4번째 성냥불","불타버린 소녀","teth","teth","red"],["필사즉생","부서져 가는 갑옷","he","teth","pale"],["엄숙한 애도","죽은 나비들의 장례","waw","he","white black"],["마탄","마탄의 사수","waw","he","black"],["푸른 흉터","커다랗고 나쁠 늑대","waw","waw","red"],["붉은 흉터","붉은 두건의 용병","waw","waw","red"],["유스티티아","심판 새","aleph","aleph","pale"],["황혼","종말새","aleph","aleph","red white black pale"],["미미크리","아무 것도 없는","aleph","aleph","red"],["실낙원","백야","aleph","aleph","pale"],["눈물로 벼려낸 검","절망의 기사","waw","waw","white"],["사랑과 증오의 이름으로","증오의 여왕","waw","waw","red white black pale"],["별의 소리","푸른 별","aleph","aleph","white"],["웃음","웃는 시체들의 산","aleph","aleph","black"],["검열삭제 장비","검열삭제","aleph","-","black"],["골드러시","탐욕의 왕","waw","waw","red"],["시선","샤덴프로이데","he","he","red"],["월광","달의 울음","waw","waw","white"],["다카포","고요한 오케스트라","aleph","aleph","white"]]};
  const previousFacts={"카르멘":[["person","lob","ruina","limbus","lcorp","light","researchFounder","female","researcher","distort"],[]],"검지":[["organization","ruina","finger","prescript","indexRelation"],[]],"에일린":[["female","person","ruina","ensemble","church","distort"],[]],"엘레나":[["female","person","ruina","ensemble","blood"],[]],"필립":[["male","fixer","person","ruina","ensemble","ego","distort","needle"],[]],"얀":[["male","indexMember","indexRelation","prescript","person","ruina","index","distort"],[]],"샤오":[["female","fixer","person","ruina","ego","liu"],[]],"동백":[["female","researcher","person","limbus","kcorp","c4","ego"],[]],"동랑":[["male","researcher","person","limbus","kcorp","c4","ego","distort"],[]],"비나":[["female","arbiter","person","lob","ruina","head","lcorp"],[]],"공명 굽쇠":[["item","limbus","wing","ucorp","c5","resonance"],["공명굽쇠"]],"K사 회복 앰플":[["item","limbus","wing","kcorp","c4","healing","c3"],["K사 앰플","회복 앰플","K사 혈청","K사 회복 혈청"]],"로시난테":[["item","limbus","blood","gear","c7","sinner"],["로시난테 신발"]],"검은침묵의 장갑":[["item","ruina","gear","silence"],["검은침묵 장갑","검은 침묵의 장갑"]],"도서관 초대장":[["item","ruina","book","invitation"],["초대장","도서관의 초대장"]],"거울 기술":[["item","limbus","c4","mirror"],["거울","거울 세계 관측 장치"]],"황금가지":[["item","limbus","lcorp","c3","c4","c5","c6","c7"],["황금 가지"]],"연기 전쟁":[["event","lob","wing","lcorp","smoke"],["연기전쟁"]],"백야, 흑주":[["event","lob","ruina","wing","lcorp","twelve","light"],["백야 흑주","백야흑주"]],"피아니스트 사건":[["event","ruina","nine","distort","music"],["피아니스트의 뒤틀림","피아니스트"]],"도서관 외곽 축출":[["event","ruina","head","lcorp","twelve"],["도서관 축출","도서관 추방","도서관 외곽 추방"]],"종말새 출현":[["event","lob","threebirds","lcorp"],["종말새 등장","종말새 출현 사건","종말새"]],"칼프 마을 이단심문 사건":[["event","limbus","ncorp","c3"],["칼프 마을 사건","칼프 마을 학살","칼프 마을 이단심문"]],"검은 숲":[["place","lob","threebirds","forest"],["검은숲"]],"칼프 마을":[["place","limbus","ncorp","c3","village"],["칼프마을"]],"워더링하이츠":[["place","limbus","c6","mansion"],["워더링 하이츠","워더링 하이츠 저택","워더링하이츠 저택"]],"라만차랜드":[["place","limbus","blood","c7","park"],["라 만차 랜드","라만차 랜드"]],"대호수":[["place","limbus","ucorp","c5"],["대 호수"]],"도서관":[["place","ruina","lcorp","head","twelve","light"],["외곽의 도서관"]],"플루토":[["male","person","ruina","ensemble","distort","contract"],["어제의 약속"]],"타냐":[["female","person","ruina","ensemble","distort","wolf"],[]],"살바도르":[["male","fixer","person","ruina","needle","dawnLeader"],[]],"오스카":[["male","fixer","person","ruina","wedgeLeader"],[]],"로웰":[["male","fixer","person","ruina","liu","liuTwo"],[]],"그레고르":[["male","person","limbus","sinner","gcorp"],[]],"홍원":[["district","place","limbus","hcorp","c8"],["홍원생명공학그룹의 둥지","홍원 둥지"]],"황혼":[["item","lob","threebirds","ego","gear","twilight","egolob"],["황혼 에고","황혼 E.G.O"]],"유스티티아":[["item","lob","threebirds","ego","gear","egolob","palegear"],["유스티티아 에고","유스티티아 E.G.O"]],"피쿼드호":[["item","limbus","ucorp","c5","ocean","whale"],["피쿼드","피쿼드 호"]],"아인":[["person","male","lob","lcorp","light","researcher","researchFounder","manager"],["A","에이"]],"안젤라":[["person","female","lob","ruina","lcorp","light","ai","librarian"],[]],"롤랑":[["person","male","ruina","fixer","librarian","silence","office","family"],["검은침묵의 롤랑"]],"게부라":[["person","female","lob","ruina","lcorp","core","librarian","fixer","color","ego","egoManifest","sword"],["칼리","붉은안개"]],"호크마":[["person","male","lob","ruina","lcorp","core","librarian","researcher"],["벤자민"]],"말쿠트":[["person","female","lob","ruina","lcorp","core","librarian"],["엘리야"]],"예소드":[["person","male","lob","ruina","lcorp","core","librarian"],["가브리엘"]],"호드":[["person","female","lob","ruina","lcorp","core","librarian"],["미셸"]],"네짜흐":[["person","male","lob","ruina","lcorp","core","librarian"],["지오반니"]],"티페리트":[["person","lob","ruina","lcorp","core","librarian"],[]],"헤세드":[["person","male","lob","ruina","lcorp","core","librarian"],["다니엘"]],"케테르":[["place","ruina"],[]],"아르갈리아":[["person","male","ruina","fixer","color","ensemble","director","family"],["푸른잔향"]],"베르길리우스":[["person","male","limbus","fixer","color","guide","limbusStaff","ego","egoManifest"],["붉은시선"]],"카론":[["person","female","limbus","limbusStaff","driver"],[]],"단테":[["person","limbus","limbusStaff","manager","clock","amnesia","revive","time"],[]],"이상":[["person","male","limbus","sinner","limbusStaff","researcher","mirror","mirrorWorld","c4","ego","egoManifest"],[]],"파우스트":[["person","female","limbus","sinner","limbusStaff","researcher","mirror","mirrorWorld","ego","egoManifest"],[]],"돈키호테":[["person","female","limbus","sinner","limbusStaff","blood","c7","family","ego","egoManifest"],["수감자 돈키호테","산초"]],"료슈":[["person","female","limbus","sinner","limbusStaff","sword","ego","egoManifest"],[]],"뫼르소":[["person","male","limbus","sinner","limbusStaff","ego","egoManifest"],[]],"홍루":[["person","male","limbus","sinner","limbusStaff","hcorp","c8","family","ego","egoManifest"],[]],"히스클리프":[["person","male","limbus","sinner","limbusStaff","c6","mansion","ego","egoManifest"],[]],"이스마엘":[["person","female","limbus","sinner","limbusStaff","c5","ucorp","ocean","whale","ego","egoManifest"],[]],"로쟈":[["person","female","limbus","sinner","limbusStaff","canto2","ego","egoManifest"],["로디온"]],"싱클레어":[["person","male","limbus","sinner","limbusStaff","ncorp","c3","ego","egoManifest"],[]],"오티스":[["person","female","limbus","sinner","limbusStaff","ego","egoManifest"],[]],"크로머":[["person","female","limbus","ncorp","c3","distort","religion","director"],[]],"에이해브":[["person","female","limbus","c5","ucorp","ocean","whale","director","ego","egoManifest"],[]],"캐서린":[["person","female","limbus","c6","mansion","mirrorWorld","family"],[]],"리카르도":[["person","male","limbus","c5","middle","syndicate"],[]],"유진":[["person","female","ruina","fixer","shi","association","boss"],[]],"월터":[["person","male","ruina","fixer","zwei","association","boss"],[]],"엄지":[["organization","ruina","finger","thumb","syndicate"],[]],"중지":[["organization","limbus","finger","middle","syndicate"],[]],"약지":[["organization","ruina","limbus","finger","ring","syndicate"],[]],"하나 협회":[["organization","ruina","hana","association","fixer"],[]],"시 협회":[["organization","ruina","shi","association","fixer"],[]],"츠바이 협회":[["organization","ruina","zwei","association","fixer"],[]],"리우 협회":[["organization","ruina","liu","association","fixer"],[]],"W사":[["organization","ruina","limbus","wing","wcorp","space","corpTech"],[]],"T사":[["organization","limbus","wing","tcorp","time","corpTech"],[]],"R사":[["organization","ruina","wing","rcorp"],[]],"K사":[["organization","limbus","wing","kcorp"],[]],"N사":[["organization","limbus","wing","ncorp"],[]],"머리":[["organization","ruina","head"],[]],"메피스토펠레스":[["item","limbus","bus","mirror","mirrorWorld","limbusStaff"],["메피스토"]],"워프 열차":[["item","ruina","limbus","wcorp","train","time","space"],["워프열차"]],"시간 징수":[["event","limbus","tcorp","time"],[]],"외곽":[["place","outskirts","ruina","lob"],[]],"뒷골목":[["place","backstreet"],[]],"둥지":[["place","nest"],[]],"구인회":[["organization","limbus","researcher","mirror","c4"],[]],"종말새":[["abnormal","lob","ruina","lcorp","aleph","escape","black","threebirds","birdShape","threeTogether","birdApoc","wingsBody","eyes"],[]],"큰 새":[["abnormal","lob","ruina","lcorp","waw","escape","threebirds","birdShape","birdApoc","lantern","eyes","black"],["큰새"]],"징벌새":[["abnormal","lob","ruina","lcorp","teth","escape","threebirds","birdShape","birdApoc","punishment","red"],["징벌 새"]],"심판새":[["abnormal","lob","ruina","lcorp","waw","escape","threebirds","birdShape","birdApoc","scale","punishment","pale"],["심판 새"]],"백야":[["abnormal","lob","lcorp","aleph","escape","angel","wingsBody","religion","apostle","transform","pale"],["백야 환상체"]],"역병 의사":[["abnormal","lob","lcorp","zayin","white","nonEscape","humanShape","religion","transform","healing"],["역병의사"]],"아무것도 없는":[["abnormal","lob","lcorp","aleph","escape","red","copy","transform"],["아무것도없는"]],"푸른 별":[["abnormal","lob","lcorp","aleph","escape","white","star","religion"],[]],"검열삭제":[["abnormal","lob","lcorp","aleph","escape","black","censorship"],["검열 삭제"]],"웃는 시체들의 산":[["abnormal","lob","lcorp","aleph","escape","black","mountain","smile","transform"],["웃는시체들의산"]],"단 한번의 악과 수백 가지의 선행":[["abnormal","lob","lcorp","zayin","white","skeleton","cross","religion","nonEscape"],["한 죄와 수백 가지의 선행","한죄수선","단 한 번의 악과 수백 가지의 선행"]],"뽀대":[["abnormal","lob","lcorp","teth","escape","red","animalShape","dogShape"],[]],"버려진 살인마":[["abnormal","lob","lcorp","teth","escape","red","humanShape"],[]],"거미봉오리":[["abnormal","lob","lcorp","teth","red","spider","nonEscape"],[]],"요정의 축제":[["abnormal","lob","lcorp","zayin","red","fairy","nonEscape"],[]],"불타버린 소녀":[["abnormal","lob","ruina","lcorp","teth","escape","red","humanShape","child","fire"],[]],"행복한 테디":[["abnormal","lob","lcorp","he","nonEscape","white"],["행복한 테디 베어"]],"죽은 나비들의 장례":[["abnormal","lob","ruina","lcorp","he","escape","white","butterfly","coffin","gun"],["죽은 나비들의 장례식"]],"미녀와 야수":[["abnormal","lob","lcorp","teth","nonEscape","white","transform"],[]],"커다랗고 나쁠 늑대":[["abnormal","lob","ruina","lcorp","waw","escape","red","wolfShape","animalShape"],["크고 나쁜 늑대"]],"붉은 두건의 용병":[["abnormal","lob","ruina","lcorp","waw","escape","red","humanShape","gun"],["빨간 두건의 용병"]],"증오의 여왕":[["abnormal","lob","ruina","lcorp","waw","escape","black","queen","magicalGirl","transform"],[]],"절망의 기사":[["abnormal","lob","ruina","lcorp","waw","escape","white","magicalGirl","sword"],[]],"탐욕의 왕":[["abnormal","lob","ruina","lcorp","waw","escape","red","king","magicalGirl","transform"],[]],"분노의 시종":[["abnormal","lob","ruina","lcorp","magicalGirl","humanShape"],[]],"마탄의 사수":[["abnormal","lob","ruina","lcorp","he","black","humanShape","gun","ranged","nonEscape"],[]],"노래하는 기계":[["abnormal","lob","lcorp","he","nonEscape","music","machineShape"],[]],"눈의 여왕":[["abnormal","lob","ruina","lcorp","he","white","queen","ice","snow","humanShape","nonEscape"],[]],"지혜를 구하는 허수아비":[["abnormal","lob","ruina","lcorp","he","escape","white","humanShape"],[]],"따뜻한 마음의 나무꾼":[["abnormal","lob","ruina","lcorp","he","escape","red","machineShape"],[]],"백설공주의 사과":[["abnormal","lob","ruina","lcorp","waw","escape","black","apple","plantShape"],[]],"장미 표지판":[["abnormal","limbus","rose"],[]],"열망하는 심장":[["abnormal","lob","lcorp","teth","toolAbno","nonEscape"],[]],"조정의 거울":[["abnormal","lob","lcorp","zayin","toolAbno","mirrorTool","nonEscape"],[]],"거꾸로 가는 시계":[["abnormal","lob","lcorp","waw","toolAbno","clockTool","time","nonEscape"],[]],"다른 세계의 초상":[["abnormal","lob","lcorp","he","toolAbno","portrait","nonEscape"],["다른 세계의 초상화"]],"지옥행 급행열차":[["abnormal","lob","lcorp","waw","toolAbno","train","trainTicket","nonEscape"],[]],"만지지마":[["abnormal","lob","lcorp","zayin","button","nonEscape"],["만지지 마"]],"실낙원":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","aleph","pale","angel","wingsBody","religion"],["실낙원 에고"]],"미미크리":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","aleph","red","sword","melee","copy"],["미미크리 에고"]],"푸른 흉터":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","waw","red","wolfShape"],["푸른 흉터 에고"]],"엄숙한 애도":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","he","gun","ranged","butterfly","coffin"],["엄숙한 애도 에고"]],"마탄":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","he","waw","black","gun","ranged"],["마탄 에고"]],"참회":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","zayin","white","cross","religion"],["참회 에고"]],"눈물로 벼려낸 검":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","waw","pale","sword","melee","magicalGirl"],["눈물로 벼려낸 검 에고"]],"사랑과 증오의 이름으로":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","waw","magicalGirl"],["사랑과 증오의 이름으로 에고"]],"별의 소리":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","aleph","white","star"],["별의 소리 에고"]],"웃음":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","aleph","black","smile","mountain"],["웃음 에고"]],"검열삭제 장비":[["item","ego","egoObject","egolob","lobEgo","lob","lcorp","gear","weapon","armor","extraction","aleph","black","censorship"],["검열삭제 에고","검열삭제 E.G.O"]],"샤덴프로이데":[["abnormal","lob","lcorp","he","red","escape","eyes","machineShape"],[]],"녹아내리는 사랑":[["abnormal","lob","lcorp","aleph","black","escape","transform"],[]],"검은 군단":[["abnormal","lob","lcorp","aleph","white","escape"],[]],"달의 울음":[["abnormal","lob","lcorp","waw","white","lunar"],[]],"기생수":[["abnormal","lob","lcorp","waw","white","plantShape"],[]],"어린 왕자":[["abnormal","lob","lcorp","waw","black","fungus"],[]],"여왕벌":[["abnormal","lob","lcorp","waw","red","queen"],[]],"꿈꾸는 해류":[["abnormal","lob","lcorp","waw","white","escape","shark"],[]],"파고드는 천국":[["abnormal","lob","lcorp","waw","black","escape","eyes"],[]],"래티씨아":[["abnormal","lob","lcorp","he","black","child","giftBox"],[]],"은하수의 아이":[["abnormal","lob","lcorp","he","black","nonEscape","child","star"],[]],"부서져 가는 갑옷":[["abnormal","lob","lcorp","teth","red","nonEscape","armor"],[]],"무엇이든 도와드립니다":[["abnormal","lob","lcorp","he","red","escape","machineShape"],[]],"고기 초롱":[["abnormal","lob","lcorp","teth","white","escape","plantShape"],[]],"우주 속의 조각":[["abnormal","lob","lcorp","teth","black","escape","star"],[]],"미쳐버린 연구원의 수첩":[["abnormal","lob","lcorp","he","toolAbno","nonEscape"],[]],"살점 우상":[["abnormal","lob","lcorp","waw","toolAbno","nonEscape"],[]],"거목수액":[["abnormal","lob","lcorp","he","toolAbno","nonEscape"],[]],"3월 27일의 방공호":[["abnormal","lob","lcorp","he","toolAbno","nonEscape"],[]],"무엇이든 바꿔드립니다":[["abnormal","lob","lcorp","zayin","toolAbno","nonEscape"],[]],"붉은 흉터":[["item","ego","egoObject","lobEgo","egolob","lob","lcorp","gear","weapon","armor","extraction","waw","red","gun"],[]],"골드러시":[["item","ego","egoObject","lobEgo","egolob","lob","lcorp","gear","weapon","armor","extraction","waw","red","melee","gold"],[]],"시선":[["item","ego","egoObject","lobEgo","egolob","lob","lcorp","gear","weapon","armor","extraction","he","red","eyes"],[]],"4번째 성냥불":[["item","ego","egoObject","lobEgo","egolob","lob","lcorp","gear","weapon","armor","extraction","teth","red","fire"],["네 번째 성냥불"]],"이계의 초상":[["abnormal","lob","lcorp","he","toolAbno","portrait","nonEscape"],["다른 세계의 초상화"]],"아무 것도 없는":[["abnormal","lob","lcorp","aleph","escape","red","copy","transform"],["아무것도없는"]]};
  const guardianQuizRows=[["로보토미","관찰 여부 자체가 관리나 제압에 직접 영향을 주는 두 환상체는?","파고드는 천국 / 샤덴프로이데","큰 새 / 심판 새","마탄의 사수 / 죽은 나비들의 장례","행복한 테디 / 은하수의 아이"],["로보토미","원본 환상체보다 무기와 방어구의 등급이 모두 높은 장비는?","유스티티아","황혼","실낙원","미미크리"],["라오루","도서관의 지정사서 가운데 과거 머리의 조율자였던 인물은?","비나","게부라","호크마","헤세드"],["림버스","로시난테가 돈키호테에게 맡는 역할은?","혈귀로서의 본성과 기억을 억누른다","거울세계의 인격을 불러온다","수감자의 정신력을 공유한다","단테의 시간 역행을 유지한다"],["도시","물체를 서로 결합하는 공명 굽쇠를 만든 날개는?","U사","F사","J사","M사"],["로보토미","부서져 가는 갑옷의 E.G.O. 무기 필사즉생과 방어구의 등급은?","HE / TETH","TETH / HE","HE / HE","TETH / TETH"],["로보토미","직원의 최대 체력에 비례하는 피해는?","PALE","RED","WHITE","BLACK"],["로보토미","세 새의 합체로 출현하는 환상체는?","종말새","백야","푸른 별","검은 군단"],["로보토미","작업했던 직원이 같은 개체에 연속으로 작업하면 특히 위험한 환상체는?","행복한 테디","미녀와 야수","은하수의 아이","파고드는 천국"],["로보토미","PE-Box를 지불하여 지정한 방향으로 총을 쏘게 할 수 있는 환상체는?","마탄의 사수","큰 새","심판 새","눈의 여왕"],["로보토미","직원에게 조약돌을 나눠주는 환상체는?","은하수의 아이","요정의 축제","래티씨아","어린 왕자"],["로보토미","탈출 시 악장마다 연주를 이어가며 제압을 요구하는 환상체는?","고요한 오케스트라","노래하는 기계","달의 울음","푸른 별"],["로보토미","작업을 거듭하면 축복받은 직원이 사도가 되는 개체의 변형 전 모습은?","역병의사","절망의 기사","단 한 번의 악과 수백 가지의 선행","검은 군단"],["로보토미","엄숙한 애도의 원본 환상체는?","죽은 나비들의 장례","마탄의 사수","웃는 시체들의 산","검열삭제"],["로보토미","PE-Box를 지불하여 다른 환상체의 제압을 의뢰할 수 있는 개체는?","붉은 두건의 용병","커다랗고 나쁠 늑대","탐욕의 왕","증오의 여왕"],["라오루","롤랑과 안젤리카의 관계는?","부부","남매","동일 인물","사제"],["라오루","잔향악단을 이끄는 특색 해결사는?","아르갈리아","이오리","칼리","베르길리우스"],["라오루","도서관에 들어갈 손님을 유도하는 주요 매개체는?","초대장","황금가지","엔케팔린 앰플","공명 굽쇠"],["라오루","검지의 전령이 지령을 임의로 바꾸었는데도 지령이 그 행동을 이미 예정했다는 사실을 깨달은 인물은?","얀","필립","로웰","오스카"],["라오루","과거 징계팀을 담당한 지정사서가 맡은 층은?","언어의 층","철학의 층","종교의 층","예술의 층"],["라오루","생각톱니 교단의 교주로 활동한 잔향악단 단원은?","에일린","엘레나","타냐","플루토"],["라오루","새벽 사무소에서 활동하다 E.G.O.를 불완전하게 발현한 인물은?","필립","얀","살바도르","오스카"],["라오루","도서관이 도시 바깥으로 이동한 직접적인 원인은?","머리의 개입","W사 열차의 고장","검지의 지령","잔향악단의 초대장"],["라오루","전작에서 정보팀을 맡았던 지정사서의 층은?","기술과학의 층","사회과학의 층","자연과학의 층","문학의 층"],["라오루","과거 연구소에 조율자로 들어왔으며 이후 추출팀을 담당하게 된 인물은?","가리온","벤자민","칼리","다니엘"],["림버스","칼프 마을의 이단심문 사건에서 중심 수감자였던 인물은?","싱클레어","그레고르","이상","로쟈"],["림버스","대호수에서 고래에게 잠식된 선원들을 상대로 이스마엘이 마주한 피쿼드호의 선장은?","에이해브","퀴케그","스타벅","피프"],["림버스","수감자들의 사망을 되돌리는 관리자에 해당하는 인물은?","단테","카론","파우스트","베르길리우스"],["림버스","구인회의 거울 연구와 지옥편 4장의 중심 인물은?","이상","홍루","뫼르소","히스클리프"],["림버스","워더링하이츠에서 캐서린과 얽힌 수감자는?","히스클리프","홍루","싱클레어","그레고르"],["림버스","버스의 운전을 맡는 인물은?","카론","단테","파우스트","오티스"],["림버스","지옥편 8장의 중심 배경인 홍원과 관련된 수감자는?","홍루","료슈","로쟈","이스마엘"],["림버스","기술해방연합을 이끌고 지옥편 4장에서 이상과 대립한 인물은?","동백","동랑","크로머","에이해브"],["림버스","리카르도가 속한 손가락은?","중지","엄지","검지","약지"],["도시","J사의 잠금 기술로 잠긴 물건을 기술적으로 열어야 한다. 가장 직접적으로 대응하는 회사는?","F사","U사","R사","T사"],["도시","카지노에서 특정 물건을 다른 사람이 열거나 사용할 수 없게 잠그려 한다. 어느 회사의 기술이 직접 적합한가?","J사","M사","U사","K사"],["도시","기억 추출과 주입 기술을 보유한 회사는?","N사","K사","M사","R사"],["도시","어떤 지역에서 주민마다 흘러가는 시간이 다르고, 시간이 거래의 대상이 된다. 해당 지역의 날개는?","T사","W사","U사","L사"],["도시","동일한 유전적 원본을 기반으로 대량의 전투원을 만들고 선별하는 회사는?","R사","K사","P사","J사"],["도시","연기 전쟁에서 패배하여 날개의 자리를 잃었던 회사는?","구 L사","신 L사","W사","T사"],["도시","해결사 급수 관리와 특색 부여를 담당하는 협회는?","하나 협회","츠바이 협회","시 협회","세븐 협회"],["도시","정보 조사에 특화된 협회는?","세븐 협회","시 협회","리우 협회","츠바이 협회"],["도시","경호와 치안 유지에 특화된 협회는?","츠바이 협회","하나 협회","시 협회","세븐 협회"],["도시","워프 열차를 운행하는 회사는?","W사","T사","U사","R사"],["로보토미","직원의 머리에 꽃을 피워 다른 직원에게 피해를 끼치는 환상체는?","기생수","고기 초롱","어린 왕자","백설공주의 사과"],["라오루","리우 협회 남부 1과 부장이었던 인물은?","샤오","로웰","유진","월터"],["림버스","워더링하이츠에서 캐서린과 함께 성장한 수감자는?","히스클리프","이상","홍루","뫼르소"],["도시","환상체를 관리하여 엔케팔린을 생산하던 날개는?","신 L사","K사","N사","M사"]];
  const normalizeAnswer=value=>String(value??"").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]/gu,"");
  const grades=["zayin","teth","he","waw","aleph"];
  const gradeWords={zayin:["zayin","자인"],teth:["teth","테트"],he:["he","헤"],waw:["waw","와우","바브"],aleph:["aleph","알레프"]};
  const questions=new Map(), riddleTargets=[];
  function fact(key,prompt,words=[]){if(!questions.has(key))questions.set(key,{key,prompt,words:[...new Set([prompt,...words].map(normalizeAnswer).filter(Boolean))]});return key;}
  function add(name,cat,alias,tags,extra={}){
    const t={name,cat,aliases:alias||[],tags:new Set(tags),...extra};riddleTargets.push(t);return t;
  }
  const categories={person:"인물입니까?",event:"사건입니까?",tech:"도구 또는 특이점입니까?",ego:"E.G.O. 장비입니까?",abnormal:"환상체입니까?"};
  for(const [k,p] of Object.entries(categories))fact(k,p,{person:["인물","사람","캐릭터"],event:["사건","사건인가"],tech:["도구","특이점","물건","기술"],ego:["ego","에고","ego장비","에고장비"],abnormal:["환상체"]}[k]);
  const common={male:["남성입니까?","남성","남자"],female:["여성입니까?","여성","여자"],lob:["로보토미 코퍼레이션에 등장합니까?","로보토미에등장","롭토에등장"],ruina:["라이브러리 오브 루이나에 등장합니까?","라오루에등장","라이브러리오브루이나에등장"],limbus:["림버스 컴퍼니에 등장합니까?","림버스에등장","림버스컴퍼니에등장"],core:["세피라였습니까?","세피라","세피로트"],librarian:["사서입니까?","사서"],fixer:["해결사였거나 해결사입니까?","해결사"],sinner:["수감자입니까?","수감자"],color:["특색 해결사입니까?","특색"],ai:["인공지능입니까?","인공지능","ai"],blood:["혈귀입니까?","혈귀"],arbiter:["조율자였습니까?","조율자"],researcher:["연구원입니까?","연구원"],driver:["운전기사입니까?","운전기사"],toolAbno:["도구형 환상체입니까?","도구형"],birdShape:["새의 모습입니까?","새의모습","새의형태","조류"],humanShape:["인간형입니까?","인간형"],animalShape:["동물형입니까?","동물형"],machineShape:["기계형입니까?","기계형"],plantShape:["식물형입니까?","식물형"]};
  for(const [k,[p,...w]] of Object.entries(common))fact(k,p,w);
  const aliasPerson={"앤젤라":["안젤라"],"안젤리카":["검은침묵"],"이오리":["보라눈물"],"티페리트":["리사","티페리트 A"],"돈키호테":["산초","수감자 돈키호테"],"말쿠트":["엘리야"],"예소드":["가브리엘"],"호드":["미셸"],"네짜흐":["지오반니"],"헤세드":["다니엘"],"비나":["가리온"],"호크마":["벤자민"],"게부라":["칼리","붉은안개"]};
  function specific(row,cat,i){const [n,p,w]=row;return fact(cat+i,p+"?",w.split(","));}
  // Separate canonical story affiliations, former membership, encounters and works.
  // No organization is inferred from a game title, place, encounter or association.
  const organizations={library:["도서관"],ensemble:["잔향악단"],lcorp:["L사","로보토미 코퍼레이션","신 L사"],limbusCorp:["림버스 컴퍼니","림버스","LCB","림버스 컴퍼니 버스팀"],research:["영혼 치료 연구소","연구소"],charles:["찰스 사무소"],dawn:["새벽 사무소"],liu:["리우 협회","리우 협회 남부 1과"],index:["검지"],middle:["중지"],nine:["구인회"],liberation:["기술해방연합"],kcorp:["K사"],ncorp:["N사"],oldg:["구 G사","G사"],head:["머리"],pequod:["피쿼드호"],manse:["워더링하이츠"],lamancha:["라만차랜드"]};
  const personMembership={
    "카르멘":[["research"],[],["lcorp"]],"아인":[["lcorp"],["research"],[]],"앤젤라":[["library"],["lcorp"],[]],
    "말쿠트":[["library"],["lcorp","research"],[]],"예소드":[["library"],["lcorp","research"],[]],"호드":[["library"],["lcorp","research"],[]],"네짜흐":[["library"],["lcorp"],["research"]],"티페리트":[["library"],["lcorp"],["research"]],"게부라":[["library"],["lcorp","research"],[]],"헤세드":[["library"],["lcorp","research"],[]],"비나":[["library"],["lcorp","head"],["research"]],"호크마":[["library"],["lcorp","research"],[]],
    "롤랑":[["library"],["charles"],[]],"안젤리카":[[],["charles"],[]],"아르갈리아":[["ensemble"],[],["library"]],"이오리":[[],[],["library"]],"필립":[["ensemble"],["dawn"],["library"]],"얀":[["index"],[],["library"]],"샤오":[["liu"],[],["library"]],
    "이상":[["limbusCorp"],["nine"],[]],"파우스트":[["limbusCorp"],[],[]],"돈키호테":[["limbusCorp"],["lamancha"],[]],"료슈":[["limbusCorp"],[],[]],"뫼르소":[["limbusCorp"],["ncorp"],[]],"홍루":[["limbusCorp"],[],[]],"히스클리프":[["limbusCorp"],[],["manse"]],"이스마엘":[["limbusCorp"],["pequod"],[]],"로쟈":[["limbusCorp"],[],[]],"싱클레어":[["limbusCorp"],[],["ncorp"]],"오티스":[["limbusCorp"],[],[]],"그레고르":[["limbusCorp"],["oldg"],[]],"단테":[["limbusCorp"],[],[]],"베르길리우스":[["limbusCorp"],[],[]],"카론":[["limbusCorp"],[],[]],
    "동백":[["liberation"],["nine"],["kcorp"]],"동랑":[["kcorp"],["nine"],[]],"크로머":[["ncorp"],[],[]],"에이해브":[["pequod"],[],[]],"캐서린":[[],[],["manse"]],"리카르도":[["middle"],[],[]]
  };
  const guests=new Set(["아르갈리아","이오리","필립","얀","샤오"]);
  const leaders=new Set(["카르멘","아인","앤젤라","말쿠트","예소드","호드","네짜흐","티페리트","게부라","헤세드","비나","호크마","롤랑","아르갈리아","샤오","동백","동랑","크로머","에이해브"]);
  for(const [org,[label]] of Object.entries(organizations)){
    fact("member:"+org,label+" 소속입니까?");
    fact("former:"+org,"과거 "+label+" 소속이었습니까?");
    fact("related:"+org,label+"와 관련이 있습니까?");
  }
  fact("libraryGuest","도서관의 손님으로 등장했습니까?",["도서관의손님","도서관손님","접대대상"]);
  fact("libraryBattle","도서관과 전투를 벌였습니까?",["도서관과전투","도서관과싸웠"]);
  fact("libraryEnemy","도서관과 적대 관계입니까?",["도서관과적대","도서관과적대관계","도서관의적"]);
  fact("leader","조직의 수장이거나 부서 책임자였습니까?",["조직의수장","조직수장","조직의지도자"]);
  guardianData.people.forEach((row,i)=>{const n=row[0], old=previousFacts[n==="앤젤라"?"안젤라":n]||[[],[]];let tags=old[0].filter(k=>k in common);
    if(n==="안젤리카"||n==="이오리")tags=["female","ruina","fixer","color"];
    if(n==="티페리트")tags.push("female");if(n==="비나")tags.push("arbiter","core","librarian");
    if(n==="앤젤라")tags.push("ai");if(n==="아인")tags.push("researcher");if(n==="돈키호테")tags.push("blood");
    const [member,former,related]=personMembership[n];
    if(guests.has(n))tags.push("libraryGuest","libraryBattle");if(["아르갈리아","필립"].includes(n))tags.push("libraryEnemy");if(leaders.has(n))tags.push("leader");
    const t=add(n,"person",[...new Set([...old[1],...(aliasPerson[n]||[])])],[...tags,specific(row,"p",i)],{member,former,related:[...new Set([...member,...former,...related])]});
    if(n==="티페리트")t.aliases=t.aliases.filter(x=>!["에녹","티페리트 B"].includes(x));
  });
  const eventWorks=[["lob","ruina","limbus"],["lob","ruina"],["ruina"],["ruina"],["limbus"],["limbus"],["limbus"],["limbus"]];
  const eventRelations=[["lcorp"],["lcorp","library"],[],["library","head"],[],["ncorp"],["nine"],["pequod"]];
  guardianData.events.forEach((row,i)=>add(row[0],"event",row[0]==="백야·흑주"?["백야, 흑주","백야 흑주"]:[],[...eventWorks[i],specific(row,"e",i)],{related:eventRelations[i]}));
  // Only positively attested appearances; uncertain appearances are not answered by guessing.
  const techWorks={F:["ruina","limbus"],H:["limbus"],J:["ruina","limbus"],K:["limbus"],L:["lob","ruina","limbus"],M:["ruina","limbus"],N:["limbus"],P:["limbus"],Q:["limbus"],R:["ruina"],T:["ruina","limbus"],U:["ruina","limbus"],W:["ruina","limbus"],G:["limbus"]};
  guardianData.tech.forEach(([n,c,p,w],i)=>add(n,"tech",[c+"사 "+n,...(n==="회복 앰플"?["K사 앰플","K사 회복 앰플"]:n==="중력 조작 기술"?["구 G사 특이점"]:[])],[...techWorks[c],fact("company"+c,c+"사의 기술 또는 도구입니까?",[c+"사기술",c+"사특이점",c+"사도구"]),fact("tech"+i,p+"?",w.split(","))],{company:c,related:({L:["lcorp"],K:["kcorp"],N:["ncorp"],G:["oldg"]})[c]||[]}));
  const verifiedAbno={"종말새":{"id":"O-02-63","d":"","e":"event"},"큰 새":{"id":"O-02-40","d":"black","e":"yes"},"징벌 새":{"id":"O-02-56","d":"red","e":"yes"},"심판 새":{"id":"O-02-62","d":"pale","e":"yes"},"백야":{"id":"T-03-46","d":"pale","e":"yes"},"역병의사":{"id":"O-01-45","d":"white","e":"no"},"아무 것도 없는":{"id":"O-06-20","d":"red","e":"yes"},"푸른 별":{"id":"O-03-93","d":"white","e":"yes"},"검열삭제":{"id":"O-03-89","d":"black","e":"yes"},"웃는 시체들의 산":{"id":"T-01-75","d":"black","e":"yes"},"단 한 번의 악과 수백 가지의 선행":{"id":"O-03-03","d":"white","e":"no"},"뽀대":{"id":"D-02-107","d":"red","e":"yes"},"버려진 살인마":{"id":"T-01-54","d":"red","e":"yes"},"거미봉오리":{"id":"T-02-43","d":"red","e":"no"},"요정의 축제":{"id":"F-04-83","d":"red","e":"no"},"불타버린 소녀":{"id":"F-01-02","d":"red","e":"yes"},"행복한 테디":{"id":"T-04-06","d":"white","e":"no"},"죽은 나비들의 장례":{"id":"T-01-68","d":"white","e":"yes"},"미녀와 야수":{"id":"F-02-44","d":"white","e":"no"},"커다랗고 나쁠 늑대":{"id":"F-02-58","d":"red","e":"yes"},"붉은 두건의 용병":{"id":"F-01-57","d":"red","e":"yes"},"증오의 여왕":{"id":"O-01-04","d":"black","e":"yes"},"절망의 기사":{"id":"O-01-73","d":"white","e":"yes"},"탐욕의 왕":{"id":"O-01-64","d":"red","e":"yes"},"마탄의 사수":{"id":"F-01-69","d":"black","e":"no"},"노래하는 기계":{"id":"O-05-30","d":"white","e":"no"},"눈의 여왕":{"id":"F-01-37","d":"white","e":"no"},"지혜를 구하는 허수아비":{"id":"F-01-87","d":"white","e":"yes"},"따뜻한 마음의 나무꾼":{"id":"F-05-32","d":"white","e":"yes"},"백설공주의 사과":{"id":"F-04-42","d":"black","e":"yes"},"열망하는 심장":{"id":"T-09-77","d":"","e":"no"},"조정의 거울":{"id":"O-09-81","d":"","e":"no"},"거꾸로 가는 시계":{"id":"D-09-104","d":"","e":"no"},"이계의 초상":{"id":"O-09-91","d":"","e":"no"},"지옥행 급행열차":{"id":"T-09-86","d":"","e":"no"},"만지지마":{"id":"O-05-47","d":"","e":"no"},"샤덴프로이데":{"id":"O-05-76","d":"red","e":"yes"},"녹아내리는 사랑":{"id":"D-03-109","d":"black","e":"yes"},"검은 군단":{"id":"D-01-106","d":"white","e":"yes"},"달의 울음":{"id":"D-01-105","d":"white","e":"yes"},"기생수":{"id":"D-04-108","d":"white","e":"indirect"},"어린 왕자":{"id":"O-04-66","d":"black","e":"indirect"},"여왕벌":{"id":"T-04-50","d":"red","e":"indirect"},"꿈꾸는 해류":{"id":"T-02-71","d":"white","e":"yes"},"파고드는 천국":{"id":"O-04-72","d":"black","e":"yes"},"래티씨아":{"id":"O-01-67","d":"black","e":"indirect"},"은하수의 아이":{"id":"O-01-55","d":"black","e":"no"},"부서져 가는 갑옷":{"id":"O-05-61","d":"red","e":"no"},"무엇이든 도와드립니다":{"id":"T-05-41","d":"red","e":"yes"},"고기 초롱":{"id":"O-04-84","d":"white","e":"yes"},"우주 속의 조각":{"id":"O-03-60","d":"black","e":"yes"},"미쳐버린 연구원의 수첩":{"id":"T-09-78","d":"","e":"no"},"살점 우상":{"id":"T-09-79","d":"","e":"no"},"거목수액":{"id":"T-09-80","d":"","e":"no"},"3월 27일의 방공호":{"id":"T-09-82","d":"","e":"no"},"무엇이든 바꿔드립니다":{"id":"T-09-85","d":"","e":"no"},"고요한 오케스트라":{"id":"T-01-31","d":"white","e":"yes"}};
  const abnoNames={"이계의 초상":"다른 세계의 초상","아무 것도 없는":"아무것도 없는","징벌 새":"징벌새","역병의사":"역병 의사","단 한 번의 악과 수백 가지의 선행":"단 한번의 악과 수백 가지의 선행"};
  // Explicit floor encounters from Library of Ruina; title, floor encounter and L Corp containment are independent.
  const floorGroups={"역사의 층":["불타버린 소녀","행복한 테디","요정의 축제","여왕벌","백설공주의 사과"],"기술과학의 층":["버려진 살인마","무엇이든 도와드립니다","노래하는 기계","죽은 나비들의 장례","마탄의 사수"],"문학의 층":["거미봉오리","래티씨아"],"예술의 층":["우주 속의 조각","은하수의 아이","고요한 오케스트라"],"자연과학의 층":["증오의 여왕","절망의 기사","탐욕의 왕","분노의 시종"],"언어의 층":["붉은 두건의 용병","커다랗고 나쁠 늑대","웃는 시체들의 산","아무 것도 없는"],"사회과학의 층":["지혜를 구하는 허수아비","따뜻한 마음의 나무꾼"],"철학의 층":["큰 새","징벌 새","심판 새","종말새"],"종교의 층":["파고드는 천국","푸른 별","역병의사","백야","단 한 번의 악과 수백 가지의 선행"],"총류의 층":["열망하는 심장","눈의 여왕"]};
  for(const [floor,names] of Object.entries(floorGroups))fact("floor:"+floor,floor+"의 환상체 전투에 등장합니까?");
  const toolNames=new Set(["열망하는 심장","조정의 거울","거꾸로 가는 시계","이계의 초상","지옥행 급행열차","미쳐버린 연구원의 수첩","살점 우상","거목수액","3월 27일의 방공호","무엇이든 바꿔드립니다"]);
  fact("contained","로보토미 코퍼레이션 본편의 격리실에 수용되는 환상체입니까?",["로보토미격리실에수용","l사에서수용","l사에서관리"]);
  fact("eventAbno","통상적인 격리실 탈출 대신 합체 사건으로 출현합니까?");
  guardianData.abno.forEach((row,i)=>{const [n,g,p,w]=row;const old=previousFacts[abnoNames[n]||n]||Object.entries(previousFacts).find(([name])=>normalizeAnswer(name)===normalizeAnswer(n))?.[1]||[[],[]];let tags=old[0].filter(k=>k in common&&!["lob","ruina","limbus","toolAbno"].includes(k));
    const floor=Object.entries(floorGroups).find(([,names])=>names.includes(n))?.[0];
    if(n!=="분노의 시종"&&n!=="장미 표지판")tags.push("lob");
    if(floor)tags.push("ruina");if(n==="장미 표지판")tags.push("limbus");
    if(toolNames.has(n))tags.push("toolAbno");if(tags.includes("lob")&&n!=="종말새")tags.push("contained");if(n==="종말새")tags.push("eventAbno");
    if(["종말새","큰 새","징벌 새","심판 새"].includes(n))tags.push("birdShape");
    if(["달의 울음","래티씨아","절망의 기사","증오의 여왕","탐욕의 왕"].includes(n))tags.push("humanShape");
    if(["거미봉오리","꿈꾸는 해류"].includes(n))tags.push("animalShape");
    if(n==="장미 표지판")tags.push("plantShape");
    if(floor)tags.push("floor:"+floor);
    const f=fact("abno"+i,p+"?",w.split(","));add(n,"abnormal",[...(old[1]||[]),...(abnoNames[n]?[abnoNames[n]]:[])],[...tags,f],{grade:g,originFact:f,related:[...(tags.includes("lob")?["lcorp"]:[]),...(floor?["library"]:[])],workDamage:verifiedAbno[n]?.d,escape:verifiedAbno[n]?.e,code:verifiedAbno[n]?.id});});
  guardianData.ego.forEach(([n,origin,w,a,d])=>{const base=riddleTargets.find(t=>t.cat==="abnormal"&&t.name===origin);const old=previousFacts[n]||[[],[]];add(n,"ego",[...old[1],n+" E.G.O.",n+" 에고",...(n==="검열삭제 장비"?["검열삭제"]:[])],["lob"],{weaponGrade:w,armorGrade:a,damage:d.split(" "),origin,originGrade:base?.grade,originCode:base?.code,originTags:base?.tags,related:["lcorp"]});});
  // Separate grade questions prevent a mixed-grade set from being treated as one rank.
  for(const g of grades){
    for(const [prefix,label] of [["grade","등급"],["weaponGrade","무기 등급"],["armorGrade","방어구 등급"],["originGrade","원본 환상체의 위험 등급"],["bothGrade","무기와 방어구 등급 모두"]])fact(prefix+":"+g,label+"이 "+g.toUpperCase()+"급입니까?");
  }
  for(const d of ["red","white","black","pale"])fact("damage:"+d,d.toUpperCase()+" 피해를 입히는 E.G.O. 무기입니까?");
  fact("weapon","무기가 존재하는 E.G.O.입니까?",["무기","무기가있"]);fact("armor","방어구가 존재하는 E.G.O.입니까?",["방어구","방어구가있"]);
  for(const d of ["red","white","black","pale"])fact("workDamage:"+d,"작업 중 "+d.toUpperCase()+" 피해를 입힙니까?");
  fact("escape","격리실에서 직접 탈출하는 개체입니까?",["탈출","탈출하는","격리실을벗어"]);
  fact("indirectEscape","하위 개체나 직원이 간접적으로 탈출합니까?",["간접탈출","하위개체탈출"]);
  fact("nonEscape","격리실에서 탈출하지 않는 개체입니까?",["비탈출","탈출하지않","탈출불가"]);
  for(const [k,[p]] of Object.entries(common).filter(([k])=>["birdShape","humanShape","animalShape","machineShape","plantShape"].includes(k)))fact("originShape:"+k,"원본 환상체가 "+p);
  for(const t of riddleTargets.filter(t=>t.cat==="abnormal"))fact("origin:"+t.name,"원본 환상체가 "+t.name+"입니까?");
  for(const g of grades){fact("normalGrade:"+g,"격리 상태의 위험 등급이 "+g.toUpperCase()+"급입니까?");fact("escapeGrade:"+g,"탈출 상태의 위험 등급이 "+g.toUpperCase()+"급입니까?");}
  function truth(t,key){
    if(key==="extracted")return t.cat==="ego"||t.name==="엔케팔린";
    if(key in categories)return t.cat===key;
    if(key==="escape")return t.escape==="yes";if(key==="nonEscape")return t.escape==="no";if(key==="indirectEscape")return t.escape==="indirect";
    if(key.includes(":")){const [k,v]=key.split(":");if(["member","former","related"].includes(k))return !!t[k]?.includes(v);if(k==="origin")return t.origin===v;if(k==="floor")return t.tags.has(key);if(k==="normalGrade")return (t.name==="검은 군단"?"zayin":t.grade)===v;if(k==="escapeGrade")return t.escape==="yes"&&t.grade===v;if(k==="grade")return (t.cat==="abnormal"?t.grade:t.weaponGrade)===v;if(k==="bothGrade")return t.weaponGrade===v&&t.armorGrade===v;if(k==="damage")return !!t.damage?.includes(v);if(k==="originShape")return !!t.originTags?.has(v);return t[k]===v;}
    if(key==="weapon")return !!t.weaponGrade&&t.weaponGrade!=="-";if(key==="armor")return !!t.armorGrade&&t.armorGrade!=="-";
    return t.tags.has(key);
  }
  function matchesRiddle(t,v){const n=normalizeAnswer(v);return !!n&&[t.name,...t.aliases].some(a=>normalizeAnswer(a)===n);}
  // Parse complete predicates only; never treat a keyword anywhere in a sentence as a fact.
  const ending=/(?:입니까|인가요|인가|이냐|이야|맞습니까|맞나요|맞아|아닙니까|아닌가요|아닌가|아니야|합니까|하나요|하는가|했습니까|했나요|했어|있습니까|있나요|있어|없습니까|없나요|없어|습니까|나요|니까|가요|했는가|였습니까|이었습니까|였나요|이었나요)$/;
  const stem=x=>normalizeAnswer(x).replace(ending,"").replace(/(?:이|가|은|는|을|를|의)$/,"");
  function interpretRiddleQuestion(value){
    const raw=String(value??""),q=normalizeAnswer(raw);
    if(!q||q.length>180||/[?？].+[?？]/.test(raw))return null;
    const exact=[...questions.values()].find(f=>normalizeAnswer(f.prompt)===q);
    if(exact)return {key:exact.key,negative:false};
    if(/또는|혹은|그리고|동시에|아니면|이면서|인동시에/.test(q))return null;
    if(typeof guardianPredicate==="function"){
      const predicate=guardianPredicate(q);
      if(predicate)return predicate;
    }
    if(!/[?？]\s*$/.test(raw)&&!ending.test(q))return null;
    const negative=/(?:아닙니까|아닌가요|아닌가|아니야|없습니까|없나요|없어|않습니까|않나요|않았습니까|않는가)$/.test(q);
    const b=stem(q);
    if(riddleTargets.some(t=>[t.name,...t.aliases].some(n=>normalizeAnswer(n)===b)))return null;
    const workAliases={lob:["로보토미코퍼레이션","로보토미","롭토"],ruina:["라이브러리오브루이나","라오루"],limbus:["림버스컴퍼니","림버스"]};
    for(const [k,aliases] of Object.entries(workAliases))for(const a of aliases){
      if(new RegExp("^(?:작품)?"+a+"(?:에|에서|의)?(?:등장|등장인물|등장하|등장했|나오|나왔|출연|관련작품)$").test(b))return {key:k,negative};
    }
    const orgs=Object.entries(organizations).flatMap(([k,names])=>names.map(n=>[k,normalizeAnswer(n)])).sort((a,b)=>b[1].length-a[1].length);
    for(const [k,a] of orgs){
      const m=b.match(new RegExp("^(과거|이전|전직|현재|현)?"+a+"(?:의|에|와|과)?(소속|소속원|소속인물|소속이었|소속였|소속되|소속된|소속하|소속했|소속되어있|소속되어|소속된인물|일하|일했|몸담|몸담았|관련|관련이|관련되|관련있|연관|연관이|연관되|연관있|관계|관계가)$"));
      if(!m)continue;
      const relation=/관련|연관|관계/.test(m[2]),former=/과거|이전|전직/.test(m[1]||"")||/이었|였|일했|몸담았|소속했/.test(m[2])||/소속(?:이었|였)/.test(q);
      return {key:(relation?"related:":former?"former:":"member:")+k,negative};
    }
    if(/^(?:도서관의?손님|도서관의?접대대상|도서관의?손님으로등장했|도서관에접대받았|접대대상|접대받았)$/.test(b))return {key:"libraryGuest",negative};
    if(/^(?:도서관과전투|도서관과싸웠|도서관과전투를벌였)$/.test(b))return {key:"libraryBattle",negative};
    if(/^(?:도서관과적대|도서관과적대관계|도서관의적)$/.test(b))return {key:"libraryEnemy",negative};
    const g=grades.filter(g=>gradeWords[g].some(w=>new RegExp(w+"(?:급|등급)?$").test(b)));
    if(g.length===1){
      const grade=g[0],head=b.replace(new RegExp("(?:"+gradeWords[grade].join("|")+")(?:급|등급)?$"),"");
      const prefixes={"":"grade","위험등급":"grade","위험등급이":"grade","환상체등급":"grade","환상체등급이":"grade","등급":"grade","등급이":"grade","무기등급":"weaponGrade","무기등급이":"weaponGrade","에고무기등급":"weaponGrade","ego무기등급":"weaponGrade","방어구등급":"armorGrade","방어구등급이":"armorGrade","에고방어구등급":"armorGrade","ego방어구등급":"armorGrade","원본환상체의위험등급이":"originGrade","원본환상체등급":"originGrade","원본환상체등급이":"originGrade","원본환상체가":"originGrade","원본위험등급":"originGrade","무기와방어구등급모두":"bothGrade","무기와방어구등급모두가":"bothGrade","격리상태의위험등급이":"normalGrade","탈출상태의위험등급이":"escapeGrade"};
      if(head in prefixes)return {key:prefixes[head]+":"+grade,negative};
    }
    for(const [k,w] of [["red","red|적색|물리"],["white","white|백색|정신"],["black","black|흑색|복합"],["pale","pale|창백|영혼"]]){
      const d="(?:"+w+")";
      if(new RegExp("^(?:작업중|작업시|작업할때)"+d+"(?:피해|대미지|데미지)(?:를)?(?:입히|주|받|입히는|주는)?$").test(b))return {key:"workDamage:"+k,negative};
      if(new RegExp("^(?:ego|에고)?무기(?:가|의공격유형이|의피해유형이)?"+d+"(?:피해|대미지|데미지)?(?:를)?(?:입히|주|입히는|주는)?$").test(b))return {key:"damage:"+k,negative};
    }
    const id=raw.toUpperCase().match(/[OFDT]\s*-?\s*\d{2}\s*-?\s*\d{2,3}/);
    if(id&&/^(?:원본환상체의|원본의|추출원의)?(?:식별코드|식별번호|코드|번호)(?:가|이)?[ofdt]\d{4,5}$/.test(b)){
      const n=id[0].replace(/\s|-/g,""),actual=Object.values(verifiedAbno).find(x=>x.id.replace(/-/g,"")===n);
      if(actual)return {key:(/원본|추출원/.test(b)?"originCode:":"code:")+actual.id,negative};
    }
    if(/^(?:격리실에서)?(?:직접)?탈출(?:하|했|할수있|하는|가능)?$/.test(b))return {key:"escape",negative};
    if(/^(?:격리실에서)?(?:탈출하지않|비탈출|탈출불가|탈출할수없)$/.test(b))return {key:"nonEscape",negative:false};
    if(/^(?:간접탈출|하위개체가탈출|하위개체나직원이간접적으로탈출)(?:하)?$/.test(b))return {key:"indirectEscape",negative};
    const originMatch=b.match(/^(?:원본환상체|추출원)(?:가|이|은|는)?(.+)$/);
    if(originMatch){
      const n=originMatch[1],matches=riddleTargets.filter(t=>t.cat==="abnormal"&&[t.name,...t.aliases].some(a=>normalizeAnswer(a)===n));
      if(matches.length===1)return {key:"origin:"+matches[0].name,negative};
      for(const k of ["birdShape","humanShape","animalShape","machineShape","plantShape"])if(common[k].slice(1).some(w=>normalizeAnswer(w)===n))return {key:"originShape:"+k,negative};
      return null;
    }
    const matches=[...questions.values()].filter(f=>!f.key.startsWith("origin:")&&f.words.some(w=>w===b||stem(w)===b));
    if(matches.length===1)return {key:matches[0].key,negative};
    return null;
  }
  function answerRiddleQuestion(t,v){
    if(expert && !/[?？].+[?？]/.test(v)){
      const inferred=expert.infer(t,normalizeAnswer(v));
      if(inferred)return inferred;
    }
    const p=interpretRiddleQuestion(v);if(!p)return null;
    if(p.key.startsWith("genericDamage:")){
      const type=p.key.split(":")[1];
      p.key=(t.cat==="abnormal"?"workDamage:":"damage:")+type;
    }
    const [k]=p.key.split(":");
    if(t.cat==="abnormal"&&((k==="workDamage"&&!t.workDamage)||(["escape","nonEscape","indirectEscape","escapeGrade"].includes(k)&&!t.escape)||(k==="code"&&!t.code)))return null;
    if(t.cat==="abnormal"&&t.name==="검은 군단"&&k==="grade")return null;
    if(t.cat==="abnormal"&&t.escape==="event"&&["escape","nonEscape","indirectEscape","normalGrade","escapeGrade"].includes(k))return null;
    if(t.cat==="ego"&&k==="grade"&&t.weaponGrade!==t.armorGrade)return null;
    if(t.cat==="ego"&&k==="originCode"&&!t.originCode)return null;
    if(t.cat==="abnormal"&&["weaponGrade","armorGrade","originGrade","originCode","originShape","origin","damage","weapon","armor"].includes(k))return null;
    if(t.cat==="ego"&&["workDamage","escape","nonEscape","indirectEscape","code","normalGrade","escapeGrade"].includes(k))return null;
    if(t.cat!=="person"&&["member","former","libraryGuest","libraryBattle","libraryEnemy","leader"].includes(k))return null;
    if(t.cat==="tech"&&["lob","ruina","limbus"].includes(k)&&!t.tags.has(k))return null;
    if(["member","former"].includes(k)&&/현재|현소속/.test(normalizeAnswer(v)))return null;
    const yes=truth(t,p.key);return {...p,yes:p.negative?!yes:yes};
  }
  const expert=typeof createGuardianExpert==="function"?createGuardianExpert({
    targets:riddleTargets,questions,normalize:normalizeAnswer,shuffle:a=>searchShuffle(a),choose:a=>pick(a)
  }):null;
  function surveyQuestions(){
    const topics=searchShuffle([...new Set(guardianQuizRows.map(r=>r[0]))]).slice(0,4);
    const bank=topic=>pick(guardianQuizRows.filter(r=>r[0]===topic));
    if(!expert)return topics.map(bank);
    const [first,second]=topics.filter(topic=>topic!=="로보토미");
    const record=expert.recordQuiz();
    return [bank(first),expert.generate(second),record.row,expert.auditQuiz(record.used)];
  }
  // Validation: unique answer signatures using actual accepted questions; no duplicate quiz choices.
  const catalogueSignatures=new Set();
  for(const t of riddleTargets){const sig=[...questions.keys()].map(k=>truth(t,k)?1:0).join("");if(catalogueSignatures.has(sig))throw new Error("Guardian duplicate signature: "+t.name);catalogueSignatures.add(sig);}
  if(riddleTargets.filter(t=>t.cat==="person").length!==40||guardianQuizRows.some(r=>r.length!==6||new Set(r.slice(2)).size!==4))throw new Error("Guardian invalid catalogue");
  const riddleChance=solved=>solved ? .04 : 0;
  async function guardianQuiz(game){
    let correct=0;
    const rounds=surveyQuestions();
    if(typeof GuardianDialogue!=="undefined" && Math.random()<.5){
      const extra=GuardianDialogue.quiz(await GuardianDialogue.load(),a=>pick(a));
      if(S!==game)return null;
      if(extra && !rounds[0][0].startsWith(extra[0].split(" ")[0]))rounds[1]=extra;
    }
    for(const [index,question] of rounds.entries()){
      const [story,prompt,answer,...wrong]=question;
      const choices=searchShuffle([answer,...wrong]).map(t=>({t,v:t}));
      const picked=await modal("유적 수호자",`<small>문답 ${index+1}/4 · 유물 발견 확률 정답당 1% (최대 4%)</small><p>${esc(story)}</p><p style="white-space:pre-line"><b>${esc(prompt)}</b></p>`,choices,false,root=>{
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
    let notice="",lastKey="";
    const dialogue=typeof GuardianDialogue==="undefined"?null:GuardianDialogue;
    const log=()=>history.length?`<details open><summary>지금까지의 문답 (${history.length})</summary><div style="max-height:220px;overflow:auto">${history.map(([q,a])=>`<div style="margin:.35em 0">${esc(q)} <b>${a?"그렇다.":"아니다."}</b></div>`).join("")}</div></details>`:"";
    while(history.length<20){
      let questionField;
      const selected=await modal("유적 수호자 · 스무고개",`<small>질문 ${history.length}/20 · 남은 질문 ${20-history.length}회 · 정답 기회 1회</small><p>“인물, 주요 사건, 도구 및 특이점, E.G.O., 환상체 중 하나다. 네가 묻고 내가 답하겠다. 한 번에 하나씩 물어라.”</p>${log()}${notice?`<p role="status"><b>${esc(notice)}</b></p>`:""}<label for="outskirts-riddle-question">수호자에게 물을 질문</label><input id="outskirts-riddle-question" maxlength="180" autocomplete="off" style="width:100%;box-sizing:border-box" placeholder="질문을 직접 입력하세요."><details><summary>질문 작성 도움말</summary>${dialogue?'<p>직전 질문에 이어 “그럼 방어구는?”처럼 물을 수 있습니다. 지원 기기에서 설치된 브라우저 언어 모델을 사용합니다. <a href="/guardian-lore.json" target="_blank" rel="noopener">나무위키 기여자 · 발췌 자료 및 출처</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/2.0/kr/" target="_blank" rel="noopener">CC BY-NC-SA 2.0 KR</a></p>':""}${typeof guardianPredicate==="function"?"<p>‘환상체에게서 추출하나요?’ 또는 ‘RED 피해를 가합니까?’처럼 물어보세요. 피해는 E.G.O.의 무기 피해와 환상체의 작업 피해를 기준으로 답합니다.</p>":""}<p>분류, 등장 작품, 본편에서의 대표 소속, 과거 소속, 연관 관계, 직책, 위험 등급, E.G.O. 무기·방어구 등급, 원본 환상체, 식별 코드, 작업 피해, 탈출 여부를 구분합니다. 예: 도서관 소속인가요? / 도서관과 관련이 있나요? / 라오루에 등장합니까? / 과거 L사 소속이었습니까? / 무기 등급이 HE급입니까? 복합·불명확한 질문은 횟수에 포함되지 않습니다.</p></details>`,[{t:"질문한다",v:"__ask",primary:true},{t:"정답을 말한다",v:"__guess"}],false,root=>{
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
      const expanded=dialogue?.rephrase(question,lastKey)??question;
      const answer=answerRiddleQuestion(target,question) ||
        (expanded!==question && answerRiddleQuestion(target,expanded)) ||
        await dialogue?.judge(target,expanded,history);
      if(S!==game)return null;
      if(!answer){notice="“"+(expert?.clarify(question)||"그 물음에는 확실히 답할 수 없구나. 다른 말로 하나만 물어라.")+"” (질문 횟수 유지)";continue;}
      if(used.has(answer.key)){notice="“이미 답한 물음이다.” (질문 횟수 유지)";continue;}
      lastKey=answer.key;
      used.add(answer.key);
      history.push([question,answer.yes]);
      notice=answer.yes?"그렇다.":"아니다.";
    }
    let field;
    const decision=await modal("유적 수호자 · 마지막 대답",`<p>“그 이름을 말해라. 기회는 한 번뿐이다.”</p>${log()}<label for="outskirts-riddle-answer">정답 (단답형)</label><input id="outskirts-riddle-answer" maxlength="100" autocomplete="off" style="width:100%" placeholder="인물, 사건, 도구 및 특이점, E.G.O. 또는 환상체의 이름">`,[{t:"정답 제출",v:"submit",primary:true},{t:"포기한다",v:"giveup"}],false,root=>{
      foreground(root);field=root.querySelector("#outskirts-riddle-answer");
      const button=root.querySelector(".mf .primary");
      button.disabled=true;
      field.addEventListener("input",()=>{button.disabled=!field.value.trim();});
      field.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.isComposing&&!button.disabled)button.click();});
      field.focus();
    });
    if(!decision||S!==game)return null;
    const solved=decision==="submit"&&matchesRiddle(target,field?.value);
    return {chance:riddleChance(solved),summary:`스무고개 ${history.length}/20 · ${solved?"정답":"실패"} · 정답: ${target.name}`};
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
  async function survey(game,q,team,reward) {
    if(surveying)return;
    surveying=true;
    try {
      const mode=Math.random()<.5?"quiz":"riddle";
      const entered=await modal("외곽 미발견 유적",`<p>바닥에 박힌 철판을 밟자 맞은편 벽이 벌어졌다. 그 안에서 몸을 일으킨 수호자가 일행을 내려다보았다.</p><p>“이곳의 물건을 찾으러 왔느냐? 그렇다면 먼저 내 물음에 답해라. ${mode==="quiz"?"네 번 묻겠다.":"오늘은 네가 묻는 차례다."}”</p>`,[{t:"수호자의 시험을 받는다",v:true,primary:true}],false,foreground);
      if(!entered||S!==game)return;
      const result=mode==="quiz"?await guardianQuiz(game):await guardianRiddle(game);
      if(!result||S!==game)return;
      const helmet=reward?.(game,team);
      state(game).visits++;
      team.forEach(f=>{f.lastDispatch=game.day;});
      game.requests=game.requests.filter(x=>x!==q);
      delete teamSel[q.id];
      openQ=null;
      save();render();
      if(helmet)await modal("특수 유물 · 맘브리노의 투구","혈귀의 손끝에 낡은 투구가 걸렸다. 제2권속의 계승 결투에 한 번 사용할 수 있다.",[{t:"챙긴다"}],false,foreground);
      if(S!==game||game.over)return;
      const chance=result.chance;
      const found=Math.random()<chance && await relicTry(team,{outskirts:true});
      if(!found&&!helmet)await modal("외곽 탐사 종료",`<p>수호자는 다시 자리에 앉았다. “오늘 너희가 가져갈 물건은 없다.”</p><p>유적 입구를 표시하고 마을로 돌아왔다.</p><small>${esc(result.summary)} · 발견 확률 ${Math.round(chance*100)}%</small>`,[{t:"확인",primary:true}],false,foreground);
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
