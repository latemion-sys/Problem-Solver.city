// Local weighted nearest-neighbour model. Training examples are authored play histories,
// not player save files. Only the inferred appearance and its evidence are persisted.
const EgoMemory=(()=>{
  const labels={escort:"호위 성공",spare:"제압",search:"수색",abno:"환상체 의뢰",kill:"사살",hunt:"뒤틀림 토벌",solo:"단독 출동",chase:"추격",grief:"동료 상실",heavy:"중상 이상",fail:"의뢰 실패",crew:"단체 출동"};
  const forms={
    shelter:["등을 맡긴 자리","broad","scale","jade","pulse","petal","서로 포개진 깃이 손등을 감싼다."],
    watch:["감기지 않는 눈","needle","tide","ice","ray","mote","고리 안쪽의 눈동자가 희미하게 빛난다."],
    thorn:["남은 이빨","broad","vein","ruby","fault","ember","휘어진 가시가 손잡이를 향해 돋아났다."],
    wake:["뒤늦은 바람","needle","weave","gold","crescent","rain","가느다란 날개가 뒤로 길게 뻗었다."],
    vigil:["빈 의자","flat","tide","iris","prism","echo","두 고리 아래에 작은 추들이 매달렸다."],
    mend:["다시 핀 자리","flat","vein","coral","flare","shard","갈라진 금속 틈에서 꽃잎이 벌어졌다."]
  };
  const examples={
    shelter:[{escort:8},{spare:6},{crew:10},{escort:4,crew:7,spare:5}],
    watch:[{search:8},{abno:6},{search:8,solo:4},{abno:6,crew:7}],
    thorn:[{kill:9},{hunt:4},{hunt:4,kill:8,crew:9},{kill:7,solo:6}],
    wake:[{solo:8},{chase:9},{solo:5,chase:4},{chase:6,spare:4}],
    vigil:[{grief:2},{grief:1,crew:5},{grief:2,heavy:2,fail:3},{grief:1,solo:6}],
    mend:[{heavy:5},{fail:6},{heavy:3,fail:4},{fail:4,heavy:4,crew:7}]
  };
  const keys=Object.keys(labels);
  function vector(life){
    const v=keys.map(k=>Math.log1p(Math.max(0,Number(life[k])||0))*({grief:3,crew:.45,solo:.65,heavy:1.3}[k]||1));
    const n=Math.hypot(...v)||1;
    return v.map(x=>x/n);
  }
  const training=Object.entries(examples).flatMap(([id,rows])=>rows.map(row=>({id,v:vector(row)})));
  function infer(f){
    const life=f.life||{}, x=vector(life);
    const ranked=keys.filter((k,i)=>x[i]>0).sort((a,b)=>x[keys.indexOf(b)]-x[keys.indexOf(a)]);
    const votes={};
    for(const {id,d} of training.map(({id,v})=>({id,d:v.reduce((sum,t,i)=>sum+(t-x[i])**2,0)})).sort((a,b)=>a.d-b.d).slice(0,3))
      votes[id]=(votes[id]||0)+1/(.025+d);
    const [first,second]=Object.keys(votes).sort((a,b)=>votes[b]-votes[a]);
    const id=ranked.length?first:"mend";
    const echo=second && votes[second]>.32*votes[first]?second:id;
    const evidence=ranked.slice(0,3).map(k=>labels[k]+" "+Math.floor(life[k])+"회").join(" · ");
    return {id,echo,evidence,depth:Math.min(1,Math.log1p(ranked.reduce((n,k)=>n+Number(life[k]),0))/5)};
  }
  function ensure(f){
    const e=f?.ego;
    if(!e||!["weapon","both"].includes(e.type))return null;
    if(!Object.hasOwn(forms,e.memory?.id))e.memory=infer(f);
    return e.memory;
  }
  function automatic(f){
    const m=ensure(f);
    if(!m)return null;
    const [,profile,finish,pigment,main,sub]=forms[m.id];
    const accent=Object.hasOwn(forms,m.echo)?forms[m.echo]:forms[m.id];
    return {motif:m.id,profile,finish:accent[2]||finish,pigment,main,sub:accent[5]||sub};
  }
  function art(f){
    const m=ensure(f);
    if(!m)return null;
    const a=f.ego.art||automatic(f);
    return {...WeaponArts.settings(a),motif:a.motif==="none"?"none":m.id,depth:m.depth};
  }
  function describe(f){
    const m=ensure(f);if(!m)return "";
    return "「"+forms[m.id][0]+"」 "+forms[m.id][6]+" · "+(m.evidence||"출동 기록이 없어 첫 개화의 꽃을 피웠다.");
  }
  return {ensure,automatic,art,describe,forms};
})();
