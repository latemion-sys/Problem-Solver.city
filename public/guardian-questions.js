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
    if(topic==="도시"){
      const rows=targets.filter(t=>t.company).map(t=>({company:t.company==="G"?"구 G사":t.company+"사",name:t.name}));
      return reports(rows,["company","name"],topic);
    }
    const items=targets.filter(t=>t.cat==="ego"&&t.weaponGrade!=="-"&&t.armorGrade!=="-");
    const rows=items.map(t=>({name:t.name,origin:t.origin,grade:t.weaponGrade.toUpperCase(),damage:t.damage.join(" / ").toUpperCase()}));
    return reports(rows,["origin","name","grade","damage"],topic);
  }
  return {infer,clarify,generate};
}
