// Preview only. Learn two prototypes and gate the survivor motif from authored examples. No names or save uploads.
const ChainLife=(()=>{
  const keys=["hunt","kill","solo","escort","abno","spare","search","heavy","crew","fail","grief","chase","rescue","managed"];
  const motifs=[
    ["맹수의 턱 · 뿔 · 꽃무늬 추","ruby","fault","ember"],
    ["등뼈 낫날 · 상복 매듭 · 장례종","iris","crescent","echo"],
    ["수정 가지 · 덩굴 · 심장석","jade","prism","petal"]
  ];
  const samples=[
    [[6,6,8,3],[4,9,2,8],[7,2,7],[0,0,3,5]],
    [[1,0,1,3,8,5,4],[0,0,0,7,5,7],[2,0,2,0,9,0,5]]
  ];
  const norm=v=>{const n=Math.hypot(...v)||1;return v.map(t=>t/n)};
  const vector=v=>norm(keys.map((_,i)=>Math.log1p(v[i]||0)));
  const prototypes=samples.map(rows=>norm(keys.map((_,i)=>rows.reduce((s,r)=>s+vector(r)[i],0))));
  function counts(f){return keys.map(k=>Math.min(99999,Math.max(0,f.life?.[k]|0)))}
  function design(f,d){
    const v=counts(f),changes=v.map((n,i)=>Math.max(0,n-d.first[i]));
    const input=v.map((n,i)=>n+2*changes[i]);
    input[4]+=input[13];input[5]+=input[12]*3;
    const x=vector(input);
    const score=prototypes.map(p=>p.reduce((a,b,i)=>a+b*x[i],0));
    const type=f.previousSoleSurvivor===true?1:score[1]>score[0]?2:0;
    let seed=31;
    for(const c of [f.personality,f.precious?.kind,...v,...changes,f.wuse?.long||0].join('|'))
      seed=Math.imul(seed^c.charCodeAt(0),16777619);
    const [hunt,kill,solo,escort,abno,spare,search,heavy,crew,fail,grief,chase]=v;
    const length=Math.min(15,Math.round(Math.log2(1+hunt+chase+solo)*2));
    const bend=Math.min(15,Math.round(Math.log2(1+kill+heavy+fail)*2));
    const detail=Math.min(12,Math.round(Math.log2(1+escort+abno+spare+crew+search+v[12]+v[13])*2));
    const key=[type,length,bend,detail,Math.min(4,grief),seed>>>24].join('-');
    return {key,type,rescue:v[12],managed:v[13],since:d.since,events:changes.reduce((n,a)=>n+a,0),start:d.start??type};
  }
  function update(f){
    if(f.ego || (f.omenFirst==null&&f.omenDay==null))return;
    const d=f.chainDraft??={first:counts(f),since:f.omenFirst??f.omenDay};
    d.plan=design(f,d);d.start??=d.plan.type;
  }
  function finish(f,m){
    if(!m.chain){
      const d=f.chainDraft||{first:counts(f),since:f.omenFirst??null};
      m.chain=design(f,d);
      delete f.chainDraft;
    }
    return m.chain;
  }
  function explain(p){
    const previous=p.type===1?"이전 사무소에서 자신을 제외한 동료 전원이 사망했다. ":"";
    const timeline=p.since==null?"":p.since+"일차 징조 이후 행적 "+p.events+"건 · ";
    return previous+timeline+(p.rescue?"동료 구조 "+p.rescue+"회 · ":"")+(p.managed?"관리 성공 "+p.managed+"회 · ":"")+(p.start!==p.type?motifs[p.start][0]+" → ":"")+motifs[p.type][0]+(+p.key.split("-")[4]?" · 추모 고리":"");
  }
  function example(i,step){
    const f={personality:"집요함",gear:{},life:{hunt:3,solo:3},omenFirst:50,previousSoleSurvivor:i===1};
    update(f);
    for(let j=0;j<step;j++){
      const delta=[{hunt:6,kill:8,solo:5},{escort:4,spare:3,search:5},{abno:4,spare:3,escort:6,rescue:2,managed:4}][i];
      for(const k in delta)f.life[k]=(f.life[k]||0)+delta[k];
      update(f);
    }
    // Render provisional designs on a temporary character only.
    f.ego={type:"weapon",look:EgoMemory.spec("chain"),name:""};
    EgoMemory.ensure(f);
    return f;
  }
  return {update,finish,explain,motifs,example};
})();
