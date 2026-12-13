/* 외곽 미발견 유적. 미리보기에서만 불러온다. */
const Outskirts = (() => {
  const village = [
    [8, "약 상자를 든 귀갓길", "호위", ["str","agi"], "약을 받아 돌아가는 주민을 도시 외벽 바깥의 합류 지점까지 호위한다.", "접수대에 놓인 약 상자에는 환자 이름이 셋이나 적혀 있었다. “해 지기 전에 저기까지만 데려다주십시오. 그 다음부터는 우리 애들이 마중 나올 겁니다.”"],
    [7, "끊어진 식수관", "수색", ["agi","tec"], "폐자재에 파묻힌 공동 식수관의 분기점을 찾는다.", "사내는 대강 그린 배관도를 펼쳤다. 종이 끝에 그려진 세모는 집이 아니라 모두가 물을 길어 가는 곳이라고 했다."],
    [5, "경계의 짐수레", "일반", ["str"], "마을에서 보낸 짐수레를 가로막는 약탈꾼을 제압한다.", "“고철은 줄 테니 바퀴만 달라고 했는데, 그것도 싫답니다. 수레가 없으면 이번 겨울에 땔감도 못 실어요.”"],
    [3, "돌무더기 아래의 연락책", "수색", ["agi","tec"], "무너진 외벽 아래에서 마을과 도시를 오가던 연락책을 찾아낸다.", "의뢰인은 연락책이 마지막으로 남긴 종이를 꺼냈다. 주소 대신 돌에 난 자국을 그려 둔 쪽지였다. “길을 잃을 사람이 아닙니다. 길이 없어진 거예요.”"],
  ];
  // 6개 주제 × 5단계 = 30개 문제 원형. 동일 주제는 여러 단계에서 다시 출제될 수 있다.
  // 각 원형은 출제 직전에 인물, 조건, 숫자, 보기 등을 바꾸고 정답을 함께 산출한다.
  const rnd=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
  const sample=(xs,n)=>searchShuffle(xs.slice()).slice(0,n);
  const ask=(story,prompt,answer,...wrong)=>[story,prompt,String(answer),...wrong.map(String)];
  const numberQ=(story,prompt,answer,...wrong)=>ask(story,prompt,answer,...[...new Set([...wrong,answer+1,answer+2])].filter(x=>x!==answer).slice(0,2));
  const choiceQ=(story,prompt,answer,others)=>ask(story,prompt,answer,...sample(others.filter(x=>x!==answer),2));
  // 복수 항목의 연결 순서를 답하는 문제. 오답은 실제로 서로 다른 순열만 만든다.
  function matchQ(story,prefix,rows,n){
    const chosen=sample(rows,n), labels=chosen.map(x=>x[0]), answers=chosen.map(x=>x[1]);
    const swapped=answers.slice(), i=rnd(0,n-2);
    [swapped[i],swapped[i+1]]=[swapped[i+1],swapped[i]];
    const rotated=answers.slice(1).concat(answers[0]);
    return ask(story,prefix+" "+labels.join(" → ")+" 순서로 고르시오.",answers.join(" / "),swapped.join(" / "),rotated.join(" / "));
  }
  const wingData=[
    ["회복 앰플","K사"],["워프 열차","W사"],["시간 조작","T사"],["토끼팀","R사"],["공명 굽쇠","U사"]
  ];
  const assocData=[
    ["치안과 경호","츠바이 협회"],["암살","시 협회"],["결투","섕크 협회"],["전투","리우 협회"],["정보 조사","세븐 협회"],["해결사와 재해 등급 관리","하나 협회"]
  ];
  const indexData=[
    ["지령을 전달하는 직책","전령"],["지령을 무력으로 집행하는 간부","대행자"],["대행자 휘하의 말단 전투원","수행자"],["도시의 진동을 읽어 지령을 짜는 직책","방직자"]
  ];
  const workData=[
    ["본능","용기","최대 체력"],["통찰","지혜","최대 정신력"],["애착","절제","작업 속도와 성공률"],["억압","정의","이동 속도와 공격 속도"]
  ];
  const stories={
    city:"마을에서 빌려 온 의뢰서를 펼쳤다. 발신인 이름만 빠져 있다.",
    wing:"깨진 보관함에서 도시의 물품 거래 명세서를 꺼냈다.",
    lab:"철제 서랍에서 직원 교육 자료를 찾아냈다.",
    library:"책장 사이에 사서의 전투 메모가 끼워져 있었다.",
    status:"수감자의 전투 보고서에 몇 군데 빈칸이 남아 있다.",
    hong:"가문의 전투를 조사하던 사람이 남긴 인격 분석표다."
  };
  const s=stories;
  const themes=[
    // 조직: 손가락·협회 → 실제 직책·인물과 복합 의뢰
    [
      ()=>pick([
        ask(s.city,"뒷골목의 손가락 중 내부 조직에 관한 정보가 가장 적은 곳은?","소지","엄지","검지"),
        ask(s.city,"지령을 따라 움직이는 손가락은?","검지","엄지","중지"),
        ask(s.city,"해결사 등급을 관리하는 협회는?","하나 협회","리우 협회","세븐 협회")
      ]),
      ()=>{const [job,name]=pick(assocData);return choiceQ(s.city,job+"를 전문으로 하는 협회는?",name,assocData.map(x=>x[1]));},
      ()=>{const [job,name]=pick(indexData);return choiceQ(s.city,"검지에서 "+job+"의 명칭은?",name,indexData.map(x=>x[1]));},
      ()=>matchQ(s.city,"세 의뢰를 각 전문 협회에 맡기려 한다. 업무별 협회는?",assocData,3),
      ()=>matchQ(s.city,"검지의 인물과 직책을 연결하시오. 얀 비스모크, 모이라이, 에스더 외에 검은 안대를 착용한 말단 조직원까지 조사했다. 다음 대상들의 직책은?",[["얀 비스모크","전령"],["모이라이","방직자"],["에스더","대행자"],["안대를 착용한 말단 전투원","수행자"]],4)
    ],
    // 날개: 대표 상품 → 기술·구역·제휴 구분
    [
      ()=>{const [product,wing]=pick(wingData.slice(0,3));return choiceQ(s.wing,product+"로 잘 알려진 날개는?",wing,wingData.map(x=>x[1]));},
      ()=>{const [product,wing]=pick(wingData.slice(3));return choiceQ(s.wing,product+"와 관련된 날개는?",wing,wingData.map(x=>x[1]));},
      ()=>matchQ(s.wing,"물품 및 기술의 출처를 확인하시오.",wingData,3),
      ()=>matchQ(s.wing,"거래 명세서의 발주처를 확인하시오.",[["21구의 공명 굽쇠","U사"],["23구의 워프 열차","W사"],["시간을 거래하는 20구","T사"],["치유 앰플을 제조하는 11구","K사"]],4),
      ()=>matchQ(s.wing,"날개의 특이점과 기술을 혼동한 조사원이 있다. 다음 기술을 실제 관련 날개와 연결하시오.",[["현상 보존 포장","U사"],["승객의 현상 복구","W사"],["시간 조작","T사"],["회복 앰플","K사"],["환상체를 이용한 에너지 생산","L사"]],5)
    ],
    // 로보토미: 가치관 → 작업·관리와 피해 계산
    [
      ()=>{const [work,stat]=pick(workData);return choiceQ(s.lab,"로보토미 코퍼레이션에서 "+work+" 작업으로 성장시키는 가치관은?",stat,workData.map(x=>x[1]));},
      ()=>{const [,stat,effect]=pick(workData);return choiceQ(s.lab,stat+"가 높아질 때 개선되는 항목은?",effect,workData.map(x=>x[2]));},
      ()=>matchQ(s.lab,"직원의 가치관이 부족하다. 다음 능력 개선을 위해 반복할 작업은?",workData.map(([work,,effect])=>[effect,work+" 작업"]),3),
      ()=>{const hp=rnd(5,10)*20,pale=rnd(2,6)*5,damage=hp*pale/100;return numberQ(s.lab,"최대 체력 "+hp+"인 직원이 피해 보정 없는 "+pale+"의 PALE 공격에 한 번 맞았다. 감소하는 체력은?",damage,pale,hp-damage,damage+10);},
      ()=>{const hp=rnd(6,10)*20,sp=rnd(5,9)*20,red=rnd(2,4)*10,white=rnd(2,4)*10,pale=rnd(1,3)*10,black=rnd(1,3)*10;
        const life=hp-red-black-hp*pale/100,mind=sp-white-black;
        return ask(s.lab,"최대 체력 "+hp+", 최대 정신력 "+sp+"인 직원이 두 수치 모두 최대인 상태에서 피해 배율 1.0으로 RED "+red+", WHITE "+white+", BLACK "+black+", PALE "+pale+" 피해를 각각 한 번 받았다. 등급 보정, 보호막, 회복 등은 없다. 최종 체력과 정신력은?",life+" / "+mind,(life+black)+" / "+mind,life+" / "+(mind+black));}
    ],
    // 도서관: 책장·감정 → 빛과 E.G.O 재사용
    [
      ()=>pick([ask(s.library,"사서의 기본 체력과 내성을 정하는 책장은?","핵심 책장","전투 책장","환상체 책장"),ask(s.library,"전투 책장을 사용하는 데 소모하는 자원은?","빛","감정 코인","흐트러짐 저항")]),
      ()=>pick([ask(s.library,"합의 승패나 주사위의 최댓값·최솟값 판정 등으로 쌓이는 것은?","감정 코인","빛","전투 표상"),ask(s.library,"감정 단계가 상승할 때 빛 최대치와 현재 빛은 어떻게 되는가?","최대치 1 증가, 전부 회복","최대치 유지, 1 회복","최대치 1 증가, 현재 빛 유지")]),
      ()=>{const max=rnd(3,7),left=rnd(0,max-2);return numberQ(s.library,"최대 빛 "+max+", 현재 빛 "+left+"인 사서의 감정 단계가 한 단계 올랐다. 직후 현재 빛은?",max+1,max,left+1);},
      ()=>{const n=rnd(2,5),old=rnd(0,n*10-2);return numberQ(s.library,"E.G.O 책장을 사용한 이후 생존 사서 "+n+"명이 감정 코인 "+old+"개를 모았다. 생존 인원이 변하지 않는다면 재사용 가능해지기까지 필요한 추가 코인 수는?",n*10-old,n*10,old+1,n*10-old+10);},
      ()=>{const start=rnd(4,5),dead=rnd(1,2),n=start-dead,old=rnd(1,n*10-2),max=rnd(3,7),left=rnd(0,max-2);return ask(s.library,"E.G.O 책장 사용 후 처음 "+start+"명이던 사서 중 "+dead+"명이 사망했다. 살아남은 사서 한 명은 최대 빛 "+max+", 현재 빛 "+left+"에서 감정 단계가 1 상승했다. 그 직후 재사용용 감정 코인이 총 "+old+"개 누적되어 있다. 이 시점에 필요한 추가 코인 수와 해당 사서의 현재 빛은? (다른 변화 없음)",(n*10-old)+" / "+(max+1),(start*10-old)+" / "+(max+1),(n*10-old)+" / "+max);}
    ],
    // 림버스 공통 전투: 키워드 → 코인·상태이상 복합 계산
    [
      ()=>pick([ask(s.status,"적중 시 고정 체력 피해를 주는 대표 상태이상은?","파열","호흡","충전"),ask(s.status,"공격 코인 판정 시 자신의 체력 피해를 일으키는 상태이상은?","출혈","침잠","진동")]),
      ()=>pick([ask(s.status,"정신력이 있는 대상이 침잠 상태에서 공격 스킬에 적중당하면 감소하는 것은?","정신력","공격 레벨","빛"),ask(s.status,"합에서 깨져도 공격에 사용될 수 있는 특수 코인은?","파괴 불가 코인","일반 코인","재사용 코인")]),
      ()=>{const p=rnd(3,12),count=rnd(2,4),hits=count+rnd(1,2);return numberQ(s.status,"파열 위력 "+p+", 횟수 "+count+"인 적에게 "+hits+"코인이 적중했다. 추가 파열 부여가 없다면 파열 피해 총량은?",p*count,p*hits,p*(count-1));},
      ()=>{const base=rnd(15,22),coin=rnd(2,4),n=rnd(3,4),lost=rnd(1,n-1),bonus=rnd(1,3),power=base-coin*(n-lost)+bonus;return numberQ(s.status,"기본 위력 "+base+", 코인 위력 -"+coin+", "+n+"코인인 공격 스킬이 합에서 코인 "+lost+"개를 잃었다. 다음 합에서 남은 코인은 전부 앞면이다. 자신의 공격 레벨이 상대보다 "+(bonus*3)+" 높다면 다른 보정 없는 합 위력은?",power,power-bonus,power-coin*lost,power+coin);},
      ()=>{const r=rnd(5,12),rc=rnd(2,3),sl=rnd(4,8),sc=rnd(2,4),hits=rnd(3,5),sp=40,base=rnd(16,21),coin=rnd(2,4),bonus=rnd(1,3);
        const power=base-2*coin+bonus,damage=r*Math.min(rc,hits),mind=sp-sl*Math.min(sc,hits);
        return ask(s.status,"공격 레벨이 상대보다 "+(bonus*3)+" 높은 기본 위력 "+base+", 코인 위력 -"+coin+"의 3코인 스킬이 합에서 코인 하나를 잃었다. 남은 두 코인이 모두 앞면이면 합 위력은 얼마인가? 이어 별도의 "+hits+"회 적중으로 파열 "+r+"/"+rc+", 침잠 "+sl+"/"+sc+"인 정신력 "+sp+"의 적을 공격했다. 추가 부여와 다른 효과가 없을 때 합 위력 / 파열 피해 / 적 정신력은?",power+" / "+damage+" / "+mind,(power-bonus)+" / "+damage+" / "+mind,power+" / "+(damage+r)+" / "+mind);}
    ],
    // 홍원 군주: 소속 → 대기 해제·퇴각 선택과 연계 효과
    [
      ()=>pick([ask(s.hong,"림버스 컴퍼니의 홍원 군주 인격은 어느 수감자의 것인가?","홍루","뫼르소","이상"),ask(s.hong,"홍원 군주 홍루와 연계하는 조직은?","흑수","흑운회","시 협회")]),
      ()=>pick([ask(s.hong,"홍원 군주 홍루의 흑수이조는 어느 종류의 수비 스킬인가?","강화 반격","강화 방어","회피"),ask(s.hong,"흑수군주 패시브로 흑수 인격이 대기 해제될 때 홍루가 명령하는 기본 스킬은?","스킬 3","스킬 1","스킬 2")]),
      ()=>{const black=rnd(2,7),reserve=rnd(1,black-1);return numberQ(s.hong,"홍원 군주 홍루와 흑수 "+black+"명을 편성했다. 그중 흑수 "+reserve+"명은 대기 인원이다. 스테이지 시작 시 홍루가 얻는 '모든 흑수의 주인' 수치는?",black,black-reserve,black+1);},
      ()=>{const initial=rnd(-20,15),black=!!rnd(0,1),gain=black?20:10,skill=black?3:1;return ask(s.hong,"정신력 "+initial+"인 홍원 군주 홍루의 아군 중 "+(black?"흑수 소속":"흑수·가씨 가문 이외의 일반")+" 인격이 처음으로 대기 해제되었다. 흑수군주 발동 후 홍루의 정신력과 명령하는 기본 스킬은? (다른 변화 없음)",(initial+gain)+" / 스킬 "+skill,(initial+(black?10:20))+" / 스킬 "+(black?1:3),(initial+gain)+" / 스킬 2");},
      ()=>{const names=sample(["흑수 묘 필두 파우스트","흑수 오 필두 이상","흑수 유 필두 히스클리프"],3),low=rnd(0,2),lowRatio=rnd(2,4),rows=names.map((name,i)=>{const max=rnd(12,24)*10,ratio=i===low?lowRatio:rnd(5,8);return {name,max,hp:max*ratio/10};});
        const target=rows[low], other=rows.find(x=>x!==target), initial=rnd(-15,15),reserve=!!rnd(0,1),gain=reserve?20:10,skill=reserve?3:1;
        return ask(s.hong,"연속 전투에서 홍원 군주 홍루가 흑수이조를 실제 사용했다. 전투 시작 시 출전 흑수의 현재/최대 체력은 "+rows.map(x=>x.name+" "+x.hp+"/"+x.max).join(", ")+"이다. 턴 종료까지 체력 변화는 없고, 대기 중인 "+(reserve?"흑수":"흑수·가씨 가문 이외의 일반")+" 인격이 퇴각으로 처음 출전한다. 홍루의 정신력은 "+initial+"이며 다른 정신력 변화는 없다. 퇴각 인격 / 퇴각 직후 체력 / 홍루 정신력 / 새 아군에게 명령할 기본 스킬은?",target.name+" / "+(target.hp+target.max/10)+" / "+(initial+gain)+" / "+skill,other.name+" / "+(other.hp+other.max/10)+" / "+(initial+gain)+" / "+skill,target.name+" / "+(target.hp+target.max/10)+" / "+(initial+(reserve?10:20))+" / "+(reserve?1:3)); }
    ]
  ];

  // 난이도는 문장 길이가 아닌 독립 판단, 조건 적용, 계산의 단계 수로 높인다.
  // 6개 주제 및 단계별 6개 원형은 그대로 유지한다.
  function compound(a,b){
    const wrongA=sample(a.slice(3),2),wrongB=sample(b.slice(3),2);
    const answer=a[2]+" | "+b[2];
    const mode=rnd(0,2);
    const wrong=mode===0?[wrongA[0]+" | "+b[2],wrongA[1]+" | "+wrongB[0]]:
      mode===1?[a[2]+" | "+wrongB[0],wrongA[0]+" | "+wrongB[1]]:
      [wrongA[0]+" | "+wrongB[0],wrongA[1]+" | "+wrongB[1]];
    return ask(a[0],"① "+a[1]+" ② "+b[1]+" (① | ② 순서)",answer,...wrong);
  }
  const finalQuestions=[
    // 조직: 인물의 직책에 더해 의뢰의 종류별 담당 협회를 함께 판별한다.
    ()=>{
      const roles=matchQ(s.city,"검지 인물의 직책을 대조하시오.",[
        ["얀 비스모크","전령"],["모이라이","방직자"],["에스더","대행자"]],3);
      const jobs=matchQ(s.city,"각 의뢰의 담당 협회를 고르시오.",assocData,3);
      return compound(roles,jobs);
    },
    // 날개: 여러 기술의 출처와 구역을 동시에 구별한다. 구역명으로 정답을 노출하지 않는다.
    ()=>{
      const tech=matchQ(s.wing,"다음 기술의 관련 날개를 대조하시오.",[
        ["현상 보존 포장","U사"],["승객의 현상 복구","W사"],["시간 조작","T사"],
        ["회복 앰플","K사"],["환상체를 이용한 에너지 생산","L사"]],5);
      const district=matchQ(s.wing,"다음 구역의 날개를 고르시오.",[
        ["21구","U사"],["23구","W사"],["20구","T사"],["11구","K사"]],3);
      return compound(tech,district);
    },
    // 로보토미: 작업 능력치와 네 피해 유형, 내성 배율을 각각 적용한다.
    ()=>{
      const hp=rnd(7,10)*20,sp=rnd(6,9)*20;
      const red=rnd(1,3)*10,white=rnd(1,3)*10,black=rnd(1,2)*10,pale=rnd(1,2)*10;
      const [r,w,b,p]=Array.from({length:4},()=>pick([0.5,1,1.5]));
      const life=hp-red*r-black*b-hp*pale*p/100,mind=sp-white*w-black*b;
      const heal=rnd(1,3)*5,work=pick(workData);
      const prompt="최대 체력 "+hp+", 최대 정신력 "+sp+"인 직원이 두 수치 모두 최대에서 시작한다. RED "+red+"(내성 "+r+"), WHITE "+white+"(내성 "+w+"), BLACK "+black+"(내성 "+b+"), PALE "+pale+"(내성 "+p+") 피해를 각각 한 번 받은 뒤 정신력 "+heal+"을 회복했다. 등급 보정과 그 외 효과는 없다. "+work[2]+"을 높이기 위해 해야 하는 작업과 최종 체력, 정신력은?";
      const cap=Math.min(sp,mind+heal);
      return ask(s.lab,prompt,work[0]+" / "+life+" / "+cap,
        work[0]+" / "+(life+black*b)+" / "+cap,
        pick(workData.filter(x=>x!==work))[0]+" / "+life+" / "+Math.min(sp,mind+black*b+heal));
    },
    // 도서관: 사서 사망에 따른 재사용 요구량 변화, 두 차례 감정 단계 상승, 빛 소모.
    ()=>{
      const start=5,dead=rnd(1,2),n=start-dead,coins=rnd(4,10),more=rnd(2,5);
      const max=rnd(3,5),left=rnd(1,max-1),cost=rnd(1,max),lastCost=rnd(1,max+1);
      const need=n*10-coins-more,light=max+2-lastCost;
      return ask(s.library,"E.G.O 책장 사용 뒤 사서 "+start+"명 중 "+dead+"명이 사망했다. 감정 단계가 2회 오를 수 있는 생존 사서 한 명의 최대 빛은 "+max+", 현재 빛은 "+left+"다. 감정 단계 1회 상승 → 빛 "+cost+" 소모 → 다시 1회 상승 → 빛 "+lastCost+" 소모 순으로 진행했다. 모든 사건 직후 재사용용 감정 코인은 "+coins+"개이며, 그 뒤 다른 변화 없이 "+more+"개를 더 모았다. 재사용에 필요한 추가 코인 / 해당 사서 최대 빛 / 현재 빛은?",
        need+" / "+(max+2)+" / "+light,
        (start*10-coins-more)+" / "+(max+2)+" / "+light,
        need+" / "+(max+2)+" / "+(max+1-lastCost));
    },
    // 림버스: 합 판정과 두 차례 공격 사이의 횟수 보충을 추적한다.
    ()=>{
      const base=rnd(17,24),coin=rnd(2,4),n=rnd(3,4),lost=rnd(1,n-1),front=rnd(1,n-lost),gap=rnd(4,11),power=base-coin*front+Math.floor(gap/3);
      const r=rnd(5,12),rc=rnd(3,5),sl=rnd(4,8),sc=rnd(3,5),first=rnd(1,2),addR=rnd(1,3),addS=rnd(1,3),second=rnd(2,4),sp=40;
      const r2=rc-first+addR,s2=sc-first+addS,rt=first+Math.min(r2,second),st=first+Math.min(s2,second);
      const damage=r*rt,mind=sp-sl*st,remainR=Math.max(0,r2-second),remainS=Math.max(0,s2-second);
      const format=(a,b,c,d,e)=>[a,b,c,d,e].join(" / ");
      return ask(s.status,"공격 레벨 차이 +"+gap+", 기본 위력 "+base+", 코인 위력 -"+coin+", "+n+"코인 스킬이 합에서 코인 "+lost+"개를 잃었다. 남은 코인 중 "+front+"개만 앞면이다. 별도의 적(정신력 "+sp+", 파열 "+r+"/"+rc+", 침잠 "+sl+"/"+sc+")에게 "+first+"회 적중 후 파열 횟수 "+addR+", 침잠 횟수 "+addS+"를 추가하고 다시 "+second+"회 적중했다. 그 외 효과는 없다. 합 위력 / 파열 피해 총량 / 최종 적 정신력 / 남은 파열 횟수 / 남은 침잠 횟수는?",
        format(power,damage,mind,remainR,remainS),format(power-Math.floor(gap/3),damage,mind,remainR,remainS),
        format(power,r*(first+Math.min(rc-first,second)),sp-sl*(first+Math.min(sc-first,second)),Math.max(0,rc-first-second),Math.max(0,sc-first-second)));
    },
    // 홍원 군주: 흑수 인원수에 따른 상한과 대기해제 소속별 효과를 함께 계산한다.
    ()=>{
      const total=rnd(5,10),reserve=rnd(1,total-2),start=rnd(-30,-10);
      const group=sample(["흑수 소속","가씨 가문 소속","두 소속 모두 아닌 일반"],3);
      const gains=group.map(g=>g==="두 소속 모두 아닌 일반"?10:20);
      const commands=gains.map(x=>x===20?3:1);
      const speedMax=Math.min(5,total),speedMin=Math.min(2,Math.floor(total/2)),attack=Math.min(3,Math.floor(total/3)),defense=Math.min(5,Math.floor(total/2));
      const fmt=(a,b,c,d,e,f)=>[a,b,c,d,e,f].join(" / ");
      const mind=Math.min(45,start+gains.reduce((x,y)=>x+y,0));
      const cmd=commands.join("-");
      const wrongCmd=commands.map(x=>x===3?1:3).join("-");
      return ask(s.hong,"홍원 군주 홍루가 흑수 "+total+"명을 편성했고 그중 "+reserve+"명은 대기 중이다. 스테이지 시작 직후 '모든 흑수의 주인'으로 얻는 속도 최댓값·최솟값 증가량과 공격·방어 레벨 증가량(홍루 본인의 해당 효과만)을 계산하시오. 이어 정신력 "+start+"에서 서로 다른 아군이 "+group.join(" → ")+" 순으로 각각 처음 대기 해제되었다. 다른 정신력 변화는 없다. 속도 최대 증가 / 속도 최소 증가 / 공격 레벨 증가 / 방어 레벨 증가 / 최종 정신력 / 기본 스킬 명령 순서는?",
        fmt(speedMax,speedMin,attack,defense,mind,cmd),
        fmt(Math.min(5,total-reserve),Math.min(2,Math.floor((total-reserve)/2)),Math.min(3,Math.floor((total-reserve)/3)),Math.min(5,Math.floor((total-reserve)/2)),mind,wrongCmd),
        fmt(speedMax,speedMin,attack,defense,Math.min(45,start+30), "1-1-1"));
    }
  ];
  const questionTiers=Array.from({length:5},(_,level)=>themes.map((theme,i)=>{
    if(level===4)return finalQuestions[i];
    if(level===3)return ()=>compound(theme[3](),theme[2]());
    if(level===2 && [0,1,2,3,4,5].includes(i))return ()=>compound(theme[2](),theme[1]());
    if(level===1)return ()=>compound(theme[1](),theme[0]());
    return theme[level];
  }));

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
      for(const [index,tier] of questionTiers.entries()){
        const [story,prompt,answer,...wrong] = pick(tier)();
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
