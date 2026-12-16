// Recognize a single predicate after spacing and punctuation have been normalized.
function guardianPredicate(q){
  const text=q.replace(/^(?:이것|그것|이장비|이물건|정답)(?:은|는|이|가)/,"");
  const extraction=text.match(/^(?:원본)?환상체(?:에게서|한테서|에서|로부터|에게|한테|의)(?:ego|에고|장비)?(?:을|를)?추출(?:하|되|했|됐|된|한|하는|되는|가능한|가능|할수있|할수|할수없|하지않|되지않)?(?:ego|에고|장비|것|건|거)?(?:입니까|인가요|인가|이야|예요|에요|합니까|하나요|했나요|했습니까|되는건가요|되나요|됩니까|됐나요|가능한가요|수있나요|습니까|나요|있나요|있습니까|없나요|없습니까|가능합니까|죠|해요|해)?$/);
  if(extraction)return {key:/ego|에고|장비/.test(text)?"ego":"extracted",negative:/없|않/.test(text)};
  const types={
    red:["red","r","레드","적색","물리","체력"],
    white:["white","w","화이트","백색","정신","정신력"],
    black:["black","b","블랙","흑색","복합"],
    pale:["pale","p","페일","창백","영혼"]
  };
  const scope=text.match(/^(작업중|작업시|작업할때|작업피해는|(?:에고|ego)?무기(?:가|는|의|로)?|공격시|명중시)/)?.[0]||"";
  const predicate=text.slice(scope.length).replace(/^(?:공격|피해|데미지|대미지)(?:유형|종류|속성|타입)?(?:이|가|은|는)/,"");
  const match=predicate.match(/^([a-z]+|레드|화이트|블랙|페일|적색|백색|흑색|창백|물리|체력|정신력?|복합|영혼)(?:색|종류|계열|유형|타입|속성)?(?:의)?(?:피해|대미지|데미지|공격|딜)?(?:를|을)?(가|주|입히|끼치|받|넣|가하지않|주지않|입히지않|가하는|주는|입히는)?(?:편|건|것)?(?:합니까|하나요|하는가|하죠|해요|해|줍니까|주나요|줘요|줘|입힙니까|입히나요|끼칩니까|받습니까|넣나요|입니까|인가요|인가|이야|예요|에요|나요|습니까|죠)?$/);
  if(!match)return null;
  const type=Object.keys(types).find(k=>types[k].includes(match[1]));
  if(!type||predicate===match[1]&&predicate===text)return null;
  const key=scope.startsWith("작업")?"workDamage":scope.includes("무기")?"damage":"genericDamage";
  return {key:key+":"+type,negative:match[2]?.endsWith("않")||false};
}

// Join facts through named entities. Similarity may suggest a question, never decide truth.
function createGuardianExpert({targets,questions,normalize,shuffle,choose}){
  const library=[
    ["말쿠트","지휘","역사"],["예소드","정보","기술과학"],["호드","교육","문학"],
    ["네짜흐","안전","예술"],["티페리트","중앙본부","자연과학"],["게부라","징계","언어"],
    ["헤세드","복지","사회과학"],["비나","추출","철학"],["호크마","기록","종교"]
  ].map(([name,team,floor])=>({name,team:team==="중앙본부"?team:team+"팀",floor:floor+"의 층"}));
  const sinners=["이상","파우스트","돈키호테","료슈","뫼르소","홍루","히스클리프","이스마엘","로쟈",null,"싱클레어","오티스","그레고르"];
  const entities=new Map(targets.map(t=>[t.name,t]));
  const origins=new Map();
  for(const t of targets)if(t.origin)origins.set(t.origin,t);
  const namedFacts=new Map();
  function register(key,terms,names){
    for(const term of terms)namedFacts.set(normalize(term),{key,names});
  }
  for(const {name,team,floor} of library){
    register("team:"+team,[team+" 담당",team+" 담당자",team+"의 세피라",team+"을 담당",team+"을 맡았",team+" 세피라"],[name]);
    register("patron:"+floor,[floor+" 지정사서",floor+"의 지정사서",floor+" 사서",floor+"을 담당",floor+"을 맡았"],[name]);
  }
  sinners.forEach((name,i)=>{
    if(name)register("number:"+name,[i+1+"번 수감자","수감자 "+(i+1)+"번","수감자 번호가 "+(i+1)+"번"],[name]);
  });
  register("sinner",["수감자","림버스 컴퍼니의 수감자","림버스 수감자"],sinners.filter(Boolean));
  register("organization",["조직","단체"],[]);
  register("related:lcorp",["로보토미 코퍼레이션 L사와 직접적으로 연관","L사와 직접적으로 관련","L사와 직접적으로 연관"],[]);
  for(const [origin,item] of origins){
    for(const name of [origin,...(entities.get(origin)?.aliases||[])]){
      for(const from of ["에게서","에서","로부터","한테서"]){
        register("origin:"+origin,["추출","추출한 장비","추출한 에고","추출한 E.G.O."].map(s=>name+from+s),[item.name]);
      }
    }
    register("sourceOf:"+item.name,[item.name+"의 원본 환상체",item.name+"을 추출하는 환상체",item.name+"를 추출하는 환상체"],[origin]);
  }
  const gradeRank=["zayin","teth","he","waw","aleph"];
  function infer(target,q){
    const negative=/(이지않습니까|하지않나요|아닌가요|아닙니까|아니야|없습니까|없나요|않나요|않습니까)$/.test(q);
    const stem=q.replace(/^(?:그사람|그인물|정답|이것)(?:은|는|이|가)/,"")
      .replace(/(?:이지않습니까|하지않나요|아닌가요|아닙니까|아니야|입니까|인가요|인가|이야|맞나요|맞습니까|있습니까|있나요|없습니까|없나요|합니까|하나요|했나요|했습니까|나요|죠)$/,"")
      .replace(/(?:이|가|은|는)$/,"");
    const fact=namedFacts.get(stem);
    const source=stem.match(/^(?:원본환상체|추출원)(?:의)?작업(?:중)?(?:피해|피해유형)(?:가|이)?(red|white|black|pale)$/);
    if(source){
      const damage=entities.get(target.origin)?.workDamage;
      if(!damage)return null;
      return {key:"sourceDamage:"+source[1],negative,yes:(damage===source[1])!==negative};
    }
    let key,yes;
    if(fact){
      key=fact.key;
      if(key==="related:lcorp")yes=!!target.related?.includes("lcorp");
      else if(key==="organization")yes=target.cat==="organization";
      else yes=fact.names.includes(target.name);
    }else{
      const match=stem.match(/^(무기|방어구|원본환상체|환상체)(?:의)?(?:위험)?(?:등급)?(?:이|가)?(zayin|teth|he|waw|aleph)(?:급)?(이상|이하|초과|미만)$/);
      if(!match)return null;
      const [,scope,grade,op]=match;
      const field=({무기:"weaponGrade",방어구:"armorGrade",원본환상체:"originGrade",환상체:"grade"})[scope];
      const rank=gradeRank.indexOf(target[field]);
      if(rank<0)return null;
      const diff=rank-gradeRank.indexOf(grade);
      key=[field,op,grade].join(":");
      yes=({"이상":diff>=0,"이하":diff<=0,"초과":diff>0,"미만":diff<0})[op];
    }
    return {key,negative,yes:negative?!yes:yes};
  }
  const grams=s=>new Set(Array.from(s.slice(1),(_,i)=>s.slice(i,i+2)));
  const index=Array.from(questions.values(),f=>[f.prompt,grams(normalize(f.prompt).replace(/입니까$/,""))]);
  function clarify(value){
    const q=normalize(value);
    if(/또는|혹은|그리고|동시에|아니면|이면서/.test(q)||/[?？].+[?？]/.test(value))return "한 번에 하나씩 묻거라. 앞의 물음부터 다시 해 보겠느냐?";
    if(/등급|급/.test(q))return "무기와 방어구, 원본 환상체 중 어느 쪽의 등급을 묻는 거냐? ‘무기 등급이 HE 이상인가요?’처럼 물어라.";
    if(/피해|데미지|대미지/.test(q))return "무기가 입히는 피해냐, 작업 중 받는 피해냐? RED, WHITE, BLACK, PALE 중 하나를 골라 물어라.";
    if(/소속|관련|연관/.test(q))return "소속과 인연은 다르다. ‘과거 L사 소속이었나요?’처럼 시점과 소속을 밝혀라.";
    const words=grams(q);
    let best=.45,suggestion;
    for(const [prompt,features] of index){
      let overlap=0;
      for(const word of features)if(words.has(word))overlap++;
      const score=2*overlap/(features.size+words.size);
      if(overlap>=3&&score>best){best=score;suggestion=prompt;}
    }
    return suggestion?"‘"+suggestion+"’라는 뜻이냐? 맞다면 그렇게 다시 물어라.":"그 물음은 기록만으로 판단하기 어렵구나. 분류나 등장 작품을 물어보겠느냐?";
  }
  // Each incorrect report changes exactly one field of an otherwise true record.
  function reports(rows,fields,topic){
    const records=shuffle(rows.slice()).slice(0,4);
    const field=choose(fields);
    const replacement=choose(rows.filter(r=>r[field]!==records[0][field] && (fields.length>2 || !records.includes(r))));
    const options=records.map((r,i)=>fields.map(k=>i===0&&k===field?replacement[k]:r[k]).join(" · "));
    const labels={라오루:"지정사서 · 옛 담당 부서 · 담당 층",림버스:"수감자 번호 · 이름",도시:"날개 · 기술 또는 도구",로보토미:"환상체 · E.G.O. · 무기 등급 · 무기 피해"};
    return [topic,labels[topic]+" 순으로 적힌 기록이다. 한 항목이 틀린 기록을 찾아라.",...options];
  }
  function generate(topic){
    if(topic==="라오루" && choose([true,false])){
      const [first,second,third]=shuffle(library.slice());
      const order=[first,second,third];
      const options=[[0,1,2],[1,0,2],[0,2,1],[2,1,0]].map(indices=>indices.map(i=>order[i].floor).join(" → "));
      return [topic,order.map(r=>r.team).join(" → ")+" 순으로 옛 세피라에게 서류를 돌려야 한다. 도서관에서 어느 층을 차례로 방문해야 할까?",...options];
    }
    if(topic==="림버스" && choose([true,false])){
      const names=shuffle(sinners.filter(Boolean)).slice(0,4);
      const ordered=names.slice().sort((a,b)=>sinners.indexOf(a)-sinners.indexOf(b));
      return [topic,"버스에 남은 수감자는 "+names.join(", ")+" 넷이다. 번호가 작은 순서로 두 번째와 세 번째가 차례로 내린다. 내리는 순서대로 고르면?",
        ...[[1,2],[2,1],[0,2],[1,3]].map(([a,b])=>ordered[a]+" → "+ordered[b])];
    }
    if(topic==="라오루")return reports(library,["name","team","floor"],topic);
    if(topic==="림버스"){
      const records=sinners.flatMap((name,i)=>name?[{name,number:(i+1)+"번"}]:[]);
      return reports(records,["number","name"],topic);
    }
    const rows=targets.filter(t=>t.company).map(t=>({company:t.company==="G"?"구 G사":t.company+"사",name:t.name}));
    return reports(rows,["company","name"],topic);
  }

  // Rewritten incident notes. Use the same equipment records as the riddle.
  const notes=[
    ["단 한 번의 악과 수백 가지의 선행","신입이 사소한 거짓말을 털어놓자 녀석은 미동도 하지 않았다. 끝내 입 밖에 내지 않겠다던 일을 고백한 건 그로부터 한 시간 뒤였다. 그날 부서 직원들은 한결 마음이 편해졌다고 했다."],
    ["불타버린 소녀","복도에서 마주친 직원들은 모두 무사했다. 녀석은 그들을 지나쳐 단 한 사람만 쫓아갔다. 불붙은 성냥이 그 직원에게 닿은 순간, 인근의 통신이 일제히 끊겼다."],
    ["부서져 가는 갑옷","첫 작업을 억압으로 배정한 직원의 목이 잘렸다. 어제 무사히 표식을 받아 간 직원도 뒤늦게 같은 꼴이 됐다. 두 번째 직원이 마지막으로 한 일은 다른 격리실에서의 애착 작업이었다."],
    ["죽은 나비들의 장례","검은 양복 차림의 개체가 등에 멘 관을 내려놓았다. 관 안에서 쏟아진 흰 것들은 한동안 복도 천장을 뒤덮었다. 날개가 달린 것들이었다."],
    ["마탄의 사수","여섯 번을 의뢰하는 동안 표적을 잘못 짚은 일은 없었다. 일곱 번째 의뢰서에는 분명 다른 부서의 좌표가 적혀 있었다. 탄환이 지나간 건 우리가 대기하던 복도였다."],
    ["커다랗고 나쁠 늑대","인원 점검에서 한 명이 모자랐다. 시신을 수습하러 나간 제압반이 그 직원을 산 채로 데려왔다. 제압이 끝날 때까지 녀석의 뱃속에 갇혀 있었다고 한다."],
    ["붉은 두건의 용병","에너지 지출 내역과 제압 기록을 대조했다. 비용을 지불한 직후 격리실을 나온 개체는 우리가 지목한 표적만 처리하고 제 발로 돌아갔다."],
    ["심판 새","측정 담당자가 양쪽 접시를 비우고도 수평이 맞지 않는다며 수리를 요청했다. 기각했다. 숲에서 죄의 무게를 재던 시절부터 저 천칭은 한쪽으로 기울어 있었다."],
    ["아무 것도 없는","사망 처리한 직원이 자기 이름을 대며 복귀했다. 인사 기록의 사진과 얼굴이 일치했다. 잠시 뒤 녀석이 같은 목소리로 개 짖는 소리를 내기 시작했다."],
    ["백야","축복을 받은 직원들의 이름을 대조했다. 열두 번째 이름이 채워지자 새의 부리 같은 가면을 쓴 의사는 사라졌다. 명단에 있던 직원 가운데 한 명만이 다른 사도들과 달리 행동했다."],
    ["절망의 기사","검은 눈물을 흘리던 개체가 한 직원에게 가호를 내렸다. 그 직원이 다른 부서에서 사망하자 격리실이 비었다. 직후 복도 곳곳에서 검이 날아들었다."],
    ["증오의 여왕","사망자가 하나도 없었던 근무일의 기록이다. 스스로 사랑과 정의를 지킨다던 아이는 구할 사람이 없다며 불안해했다. 얼마 뒤 화면을 가득 채운 것은 날개 달린 뱀이었다."],
    ["푸른 별","심장 뛰는 소리가 시설 전체에 울렸다. 정신을 잃은 직원들은 달아나는 대신 소리가 나는 쪽으로 끌려갔다. 수많은 다리 사이로 사라진 뒤에는 시신조차 남지 않았다."],
    ["웃는 시체들의 산","제압반이 도착했을 때는 격리실에서 나올 때보다 몸집이 훨씬 커져 있었다. 이동 경로를 거슬러 가 보니, 복도에 두었던 시신들이 모조리 사라졌다."],
    ["탐욕의 왕","복도 끝에서 거대한 입이 나타나 일직선으로 지나갔다. 입이 사라졌다고 진입한 직원들은 반대편에서 다시 열린 입에 휘말렸다. 통과 횟수를 끝까지 확인할 것."],
    ["샤덴프로이데","관리자가 작업 과정을 지켜보겠다며 화면을 고정하자 카운터가 떨어졌다. 탈출 뒤에도 화면을 다른 부서로 돌려 두자 제압반이 더 수월하게 접근할 수 있었다."],
    ["고요한 오케스트라","막이 오르자 지휘자가 나타났다. 악장이 바뀔 때마다 제압에 유효한 피해 유형도 달라졌다. 마지막까지 연주를 들은 날에는 그동안 모은 에너지가 사라졌다."]
  ].map(([name,note])=>({name,note,item:origins.get(name)}));
  function recordQuiz(){
    const [a,b,c,d]=shuffle(notes).slice(0,4);
    // Every candidate appears twice in each position.
    const pairs=[[a,b],[a,c],[b,c],[b,d],[c,d],[c,a],[d,a],[d,b]];
    const prompt="【가】 "+a.note+"\n\n【나】 "+b.note+"\n\n두 격리실의 환상체를 가, 나 순서로 고르면?";
    return {row:["L사 관찰 기록",prompt,...pairs.map(([x,y])=>x.name+" → "+y.name)],used:[a.name,b.name]};
  }
  function auditQuiz(exclude){
    const pool=shuffle(notes.filter(r=>!exclude.includes(r.name)));
    const first=pool[0];
    const second=pool.find(r=>r.item.damage.join()!==first.item.damage.join() &&
      r.item.armorGrade!==first.item.armorGrade && r.item.weaponGrade!==first.item.weaponGrade);
    const damage=r=>r.item.damage.join("/").toUpperCase();
    const fields=[r=>r.item.weaponGrade.toUpperCase(),damage,r=>r.item.armorGrade.toUpperCase(),damage];
    // Preserve both possible values in each column. Include all four single-error distractors.
    const combinations=shuffle([3,5,6,7,9,10,11,12,13,14,15]).slice(0,3);
    const answers=[0,1,2,4,8,...combinations].map(mask=>{
      const values=fields.map((read,i)=>read((i<2)!==Boolean(mask&(1<<i))?first:second));
      return "가  "+values[0]+" · "+values[1]+"  ｜  나  "+values[2]+" · "+values[3];
    });
    const prompt="【가】 "+first.note+"\n\n【나】 "+second.note+"\n\n가의 무기 등급과 무기 피해 유형, 나의 방어구 등급과 무기 피해 유형을 차례로 고르시오. 피해 유형은 모두 기재해야 한다.";
    return ["L사 장비 대조",prompt,...answers];
  }
  return {infer,clarify,generate,recordQuiz,auditQuiz};
}
