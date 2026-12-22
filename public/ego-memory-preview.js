// Local weighted nearest-neighbour model. Training examples are authored play histories,
// not player save files. Only the inferred appearance and its evidence are persisted.
const EgoMemory=(()=>{
  const labels={escort:"호위 성공",spare:"제압",search:"수색",precision:"정밀",abno:"환상체 의뢰",kill:"사살",hunt:"뒤틀림 토벌",solo:"단독 출동",chase:"추격",grief:"동료 상실",heavy:"중상 이상",fail:"의뢰 실패",crew:"단체 출동"};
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
    watch:[{precision:7,search:4},{search:8},{abno:6},{search:8,solo:4},{abno:6,crew:7}],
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
  // Classify the body separately from its ornament. Vectors describe representative
  // histories, with a smaller prior for accumulated weapon experience and character.
  const bodies={
    double:["양날검","blade",0,{escort:7,spare:5},"정의감"],
    hwando:["환도","blade",4,{chase:8,spare:4,precision:5,search:3},"침착함"],
    katana:["카타나","long",1,{solo:9,kill:7},"오만함"],
    dagger:["단검","blade",3,{solo:9,chase:6},"냉소"],
    rapier:["레이피어","rapier",0,{search:8,spare:6},"신중함"],
    labrys:["양날도끼","blunt",3,{kill:10,heavy:5},"광기"],
    axe:["외날도끼","blunt",3,{kill:9,chase:5},"충동적"],
    poleaxe:["한손 폴엑스","blunt",3,{hunt:7,crew:7},"헌신"],
    short:["단창","spear",0,{chase:10},"충동적"],
    pike:["장창","spear",2,{escort:8,crew:10},"헌신"],
    lance:["랜스 · 기마창","lance",0,{hunt:8,chase:10},"오만함"],
    moon:["월","spear",4,{hunt:8,grief:1},"비관적"],
    whip:["채찍","staff",0,{spare:9,chase:5,crew:8},"집요함"],
    chain:["사슬낫","long",1,{hunt:7,solo:7},"집요함"],
    club:["몽둥이","blunt",2,{heavy:6,fail:5},"공격적"],
    cane:["지팡이","staff",1,{escort:8,heavy:4},"다정함"],
    mace:["메이스","blunt",1,{hunt:8,kill:9},"공격적"],
    tonfa:["톤파","blunt",0,{spare:12},"정의감"],
    pistol:["권총","gun",3,{solo:7,search:7},"무심함"],
    rifle:["소총","gun",2,{crew:8,kill:7},"냉소"],
    bolt:["볼트액션 저격총","gun",2,{search:7,kill:6,solo:8},"신중함"],
    fan:["접부채","blade",1,{abno:6,spare:7},"낙천적"],
    branch:["꽃가지","staff",1,{fail:5,grief:2},"다정함"],
    lantern:["길잡이 등불","staff",0,{search:6,abno:7},"소심함"]
  };
  const profiles=Object.entries(bodies).map(([id,[,kind,,life,trait]])=>({id,kind,trait,v:vector(life)}));
  function selectBody(f){
    const x=vector(f.life||{}), usage=f.wuse||{};
    const peak=Math.max(1,...profiles.map(p=>Number(usage[p.kind])||0));
    const held=f.ego.initialWeapon?.kind||f.gear?.weapon?.wtype;
    const seed=[f.personality,f.precious?.kind,f.precious?.name,f.id].join("|");
    let high=-Infinity,best;
    for(const p of profiles){
      let h=17;
      for(const c of p.id+seed)h=Math.imul(h^c.charCodeAt(0),16777619);
      const practice=Number(f.formUse?.[p.id])||0;
      const familiarity=practice/(practice+6);
      const score=.65*familiarity+p.v.reduce((n,v,i)=>n+v*x[i],0)
        +(.1+.84*peak/(peak+12))*(Number(usage[p.kind])||0)/peak + (p.kind===held ? .07:0)
        +(p.trait===f.personality ? .085:0)+.014*((h>>>0)/4294967296);
      if(score>high){high=score;best=p.id;}
    }
    return best;
  }
  function spec(id){
    const [formName,kind,v]=bodies[id];
    return {...defaultSpec(kind),v,formName,bloom:id,...(id==="whip"?{form:"whip"}:id==="chain"?{form:"scythe"}:{})};
  }
  function look(f){
    const m=ensure(f);
    if(!m)return null;
    return f.ego.look || spec(m.body);
  }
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
    if(!Object.hasOwn(bodies,e.memory.body)){
      e.memory.body=selectBody(f);
      e.memory.kind=bodies[e.memory.body][1];
      // Keep the original evidence even after later sorties or a change in personality.
      e.memory.practice=Math.max(0,Math.floor(Number(f.wuse?.[e.memory.kind])||0));
      e.memory.affinity=f.personality===bodies[e.memory.body][4]?f.personality:"";
    }
    if(typeof ChainLife!=="undefined")ChainLife.finish(f,e.memory);
    return e.memory;
  }
  function automatic(f){
    const m=ensure(f);
    if(!m)return null;
    if(m.chain && (!f.ego.look||f.ego.look.bloom)){
      const [,pigment,main,sub]=(f.ego.look?.bloom||m.body)==="chain"?ChainLife.motifs[m.chain.type]:ChainLife.styles[m.chain.theme];
      return {motif:m.id,profile:"none",finish:"vein",pigment,main,sub};
    }
    const [,profile,finish,pigment,main,sub]=forms[m.id];
    const accent=Object.hasOwn(forms,m.echo)?forms[m.echo]:forms[m.id];
    return {motif:m.id,profile,finish:accent[2]||finish,pigment,main,sub:accent[5]||sub};
  }
  function art(f){
    const m=ensure(f);
    if(!m)return null;
    const a=f.ego.art||automatic(f);
    return {...WeaponArts.settings(a),custom:!!a.custom,motif:a.motif==="none"?"none":m.id,depth:m.depth,intent:m.chain?.intent&&BloomIntent.applies(m.chain.intent,f.ego.look?.bloom||m.body)?m.chain.intent.profile:undefined,chainKey:m.chain?.key,shapeKey:m.chain?.shape,seal:m.chain?.will?.seal,atelier:m.chain?.atelier};
  }
  function describe(f){
    const m=ensure(f);if(!m)return "";
    const name=f.ego.look ? f.ego.look.formName : bodies[m.body][0];
    const details=[m.evidence||"출동 기록이 없어 첫 개화의 꽃을 피웠다."];
    if(!f.ego.look || f.ego.look.bloom===m.body){
      if(m.practice && m.chain?.will?.kind!==m.kind && typeof WEAPON_KINDS!=="undefined" && WEAPON_KINDS[m.kind])
        details.push(WEAPON_KINDS[m.kind].n+" 사용 "+m.practice+"회");
      if(m.affinity)details.push("성격 · "+m.affinity);
    }
    if(m.chain?.intent && (!f.ego.look||f.ego.look.bloom) && BloomIntent.applies(m.chain.intent,f.ego.look?.bloom||m.body))
      return name+" · "+BloomIntent.prompt(m.chain,f.ego.look?.bloom||m.body);
    if(m.chain && (!f.ego.look||f.ego.look.bloom))
      return name+" · "+ChainLife.explain(m.chain,f.ego.look?.bloom||m.body)+" · "+details.join(" · ");
    return (name?name+" ":"")+"「"+forms[m.id][0]+"」 "+forms[m.id][6]+" · "+details.join(" · ");
  }
  return {selectBody,ensure,automatic,art,describe,forms,bodies,look,spec};
})();
