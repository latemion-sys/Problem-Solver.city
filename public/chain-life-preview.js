// Preview only. The original chainDraft save field now carries all weapon plans.
const ChainLife=(()=>{
  const keys=["hunt","kill","solo","escort","abno","spare","search","heavy","crew","fail","grief","chase","rescue","managed"];
  const motifs=[
    ["맹수의 턱 · 뿔 · 꽃무늬 추","ruby","fault","ember"],
    ["등뼈 낫날 · 상복 매듭 · 장례종","iris","crescent","echo"],
    ["수정 가지 · 덩굴 · 심장석","jade","prism","petal"]
  ];
  // Multiclass logistic regression on authored play histories. Only the tiny
  // coefficient matrix is fitted at startup. The survivor condition is factual.
  const histories=[
    [{hunt:7},{kill:7},{solo:5,hunt:3},{chase:6,kill:4},{kill:6,heavy:4},{hunt:9,crew:4,kill:7},{solo:6,chase:5}],
    [{managed:6},{rescue:3},{abno:7},{managed:4,search:3},{rescue:2,spare:4,escort:3},{managed:6,abno:4,fail:3},{abno:5,spare:2}],
    [{crew:8},{escort:8},{spare:6},{heavy:3,fail:4},{escort:5,spare:6,crew:6},{heavy:6,grief:2},{fail:4,crew:5,escort:6}],
    [{search:7},{search:7,solo:4},{search:6,chase:4},{chase:7},{search:7,crew:4},{search:6,abno:2},{solo:3,search:7,spare:3}]
  ];
  const styles=[
    ["포식 · 갈고리와 송곳니","ruby","fault","ember"],
    ["추도 · 백합과 장례종","iris","crescent","echo"],
    ["재생 · 뿌리와 수정","jade","prism","petal"],
    ["수호 · 겹깃과 방패","gold","pulse","shard"],
    ["관측 · 궤도와 렌즈","ice","ray","mote"]
  ];
  function feature(v){
    const a=v.map(n=>Math.log1p(n));
    const length=Math.hypot(...a)||1;
    return a.map(n=>n/length);
  }
  const weights=histories.map(()=>keys.map(()=>0));
  function predict(x){
    const p=weights.map(w=>Math.exp(w.reduce((s,v,i)=>s+x[i]*v,0)));
    const sum=p.reduce((a,b)=>a+b);
    return p.map(v=>v/sum);
  }
  const training=histories.flatMap((rows,y)=>rows.map(r=>[feature(keys.map(k=>r[k]||0)),y]));
  for(let epoch=0;epoch<80;epoch++){
    for(const [x,y] of training){
      const p=predict(x);
      weights.forEach((w,i)=>{
        for(let j=0;j<w.length;j++)w[j]+=.12*((Number(y===i)-p[i])*x[j]-.002*w[j]);
      });
    }
  }
  function counts(f){
    // Old drafts have 14 slots. Keep the observation slot compatible, and
    // retain separate precision evidence for fittings and weapon selection.
    return keys.map(k=>Math.min(99999,Math.max(0,(f.life?.[k]|0)+(k==="search"?(f.life?.precision|0):0))));
  }
  function design(f,d){
    const v=counts(f),changes=v.map((n,i)=>Math.max(0,n-d.first[i]));
    const input=v.map((n,i)=>n+2*changes[i]);
    const recent=d.recent||[], short=predict(feature(recent.length?recent:input));
    const mix=Math.min(.46,recent.reduce((a,b)=>a+b,0)*.11);
    const scores=predict(feature(input)).map((v,i)=>v*(1-mix)+short[i]*mix);
    const rank=[0,1,2,3].sort((a,b)=>scores[b]-scores[a]);
    const will=typeof EgoAtelier==="undefined"?null:EgoAtelier.purpose(f);
    const theme=f.previousSoleSurvivor===true?1:input.some(Boolean)?[0,2,3,4][rank[0]]:3;
    // Keep the original three physical assemblies for the chain sickle.
    const type=theme===1?1:scores[1]>scores[0]?2:0;
    let seed=31;
    for(const c of [f.personality,f.precious?.kind,...v,...changes,...(d.recent||[]).map(t=>Math.round(t*10)),...Object.keys(f.wuse||{}).sort().map(k=>k+f.wuse[k])].join('|'))
      seed=Math.imul(seed^c.charCodeAt(0),16777619);
    const [hunt,kill,solo,escort,abno,spare,search,heavy,crew,fail,grief,chase]=v;
    const length=Math.min(15,Math.round(Math.log2(1+hunt+chase+solo)*2));
    const bend=Math.min(15,Math.round(Math.log2(1+kill+heavy+fail)*2));
    const detail=Math.min(12,Math.round(Math.log2(1+escort+abno+spare+crew+search+v[12]+v[13])*2));
    const key=[type,length,bend,detail,Math.min(4,grief),seed>>>24].join('-');
    const intent=typeof BloomIntent==="undefined"?null:BloomIntent.plan(f,d,will);
    const base=typeof EgoAtelier==="undefined"?null:EgoAtelier.infer(f,d);
    return {key,type,theme,will,intent,resolve:typeof EgoAtelier==="undefined"?null:EgoAtelier.resolve(f,theme),atelier:intent?BloomIntent.recipe(intent,base):base,initialTheme:d.initialTheme??theme,shape:[theme,length,bend,detail,Math.min(4,grief),seed>>>20].join("-"),rescue:v[12],managed:v[13],since:d.since,events:changes.reduce((n,a)=>n+a,0),start:d.start??type};
  }
  function update(f){
    if(f.ego || (f.omenFirst==null&&f.omenDay==null))return;
    const d=f.chainDraft??={first:counts(f),since:f.omenFirst??f.omenDay};
    const v=counts(f),delta=v.map((n,i)=>Math.max(0,n-(d.last||d.first)[i]));
    const precision=f.life?.precision||0;
    if(delta.some(Boolean)){
      d.recent=delta.map((n,i)=>n+.78*(d.recent?.[i]||0));
      // Preserve the old combined feature for the trained theme model.
      const added=Math.min(delta[6],Math.max(0,precision-(d.lastPrecision??precision)));
      d.recentPrecision=added+.78*(d.recentPrecision||0);
    }
    d.lastPrecision=precision;
    d.last=v;
    d.plan=design(f,d);d.start??=d.plan.type;d.initialTheme??=d.plan.theme;
    if(typeof EgoMemory!=="undefined")d.body=EgoMemory.selectBody({...f,ego:{}});

  }
  function finish(f,m){
    if(!m.chain){
      const d=f.chainDraft||{first:counts(f),since:f.omenFirst??null};
      m.chain=design(f,d);
      delete f.chainDraft;
    }
    if(!m.chain.shape){
      // Earlier blooms have no recent trajectory. Preserve the historical snapshot.
      m.chain.theme=m.chain.initialTheme=m.chain.type;
      m.chain.shape=m.chain.key;
    }
    return m.chain;
  }
  function explain(p,body="chain"){
    if(p.intent&&BloomIntent.applies(p.intent,body))return BloomIntent.prompt(p,body);
    const previous=p.type===1?"이전 사무소에서 자신을 제외한 동료 전원이 사망했다. ":"";
    const timeline=p.since==null?"":p.since+"일차 징조 이후 행적 "+p.events+"건 · ";
    const start=body==="chain"?p.start:p.initialTheme,now=body==="chain"?p.type:p.theme;
    const tags=body==="chain"?motifs:styles;
    const sabres=["끊어낼수록 칼끝에 열이 고인다. 무게가 앞에 쏠린 검은 외날.","돌아오지 못한 이들의 자리를 비워 두었다. 칼등과 날 사이로 빛이 지난다.","살에 닿는 끝은 둥글게 접었다. 옭아맨 것만 끊을 수 있도록.","놓치지 않으려 쥔 손을 칼등이 되감아 감싼다.","뒤섞인 흔적에서 한 줄만 남겼다. 칼등의 홈은 비스듬한 칼끝으로 모인다."];
    const craft=p.atelier&&typeof EgoAtelier!=="undefined"?EgoAtelier.describe(p.atelier,body):"";
    const label=body==="hwando"?sabres[now]:body==="double"?["포식 · 뿔과 짐승의 턱","추도 · 백합과 장례종","재생 · 잎맥과 심장석","수호 · 방패와 대피소 잠금쇠","관측 · 천구와 갈라진 날"][now]:tags[now][0];
    return (p.will&&typeof EgoAtelier!=="undefined"?EgoAtelier.reasoning(p.will):p.resolve?"“"+p.resolve+"” · ":"")+previous+timeline+(p.rescue?"동료 구조 "+p.rescue+"회 · ":"")+(p.managed?"관리 성공 "+p.managed+"회 · ":"")+(start!==now&&body!=="hwando"?tags[start][0]+" → ":"")+label+(body!=="hwando"&&+p.key.split("-")[4]?" · 추모 고리":"")+(craft?" · "+craft:"");
  }
  function example(i,step,body="chain",extra=[],attachment="",weapon=""){
    const f={personality:"집요함",gear:{},life:{hunt:3,solo:3},omenFirst:50,previousSoleSurvivor:i===1};
    if(weapon)f.wuse={[weapon]:22};
    if(attachment)f.precious={kind:attachment,lost:attachment==="상실"};
    update(f);
    for(let j=0;j<step;j++){
      const delta=[{hunt:6,kill:8,solo:5},{escort:4,spare:3,search:5},{abno:4,spare:3,escort:6,rescue:2,managed:4},{crew:6,escort:9,spare:5},{search:10,chase:5}][i];
      for(const k in delta)f.life[k]=(f.life[k]||0)+delta[k];
      update(f);
    }
    if(step>0)for(const key of extra){
      if(key==="return"||key==="precision"){
        if(key==="return"){if(f.precious?.lost)f.precious.afterSeen=true;EgoAtelier.record(f,false,false)}
        for(let n=0;n<5;n++)EgoAtelier.record(f,true,key==="precision");
        update(f);continue;
      }
      if(!keys.includes(key))continue;
      f.life[key]=(f.life[key]||0)+5;
      update(f);
    }
    // Render provisional designs on a temporary character only.
    f.ego={type:"weapon",look:EgoMemory.spec(body),name:""};
    EgoMemory.ensure(f);
    return f;
  }
  return {update,finish,explain,motifs,styles,example};
})();
