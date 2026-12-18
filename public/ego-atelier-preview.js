// Separate from the weapon classifier. Neighbour regression on authored design
// examples predicts three components independently, then fits them to the rig.
const EgoAtelier=(()=>{
  const keys=["hunt","kill","solo","escort","abno","spare","search","heavy","crew","fail","grief","chase","rescue","managed"];
  const examples=[
    // history, distal profile, guard, grip end
    [{hunt:9,kill:6},1,1,0],[{hunt:5,solo:7},2,1,1],[{kill:9},1,0,3],
    [{kill:6,heavy:4},1,2,0],[{solo:8,chase:4},2,0,1],[{hunt:4,crew:8},0,2,2],
    [{escort:9,crew:6},0,2,0],[{spare:7,escort:3},3,3,2],[{escort:6,heavy:6},1,2,3],
    [{crew:8},0,2,2],[{spare:6},3,3,1],[{fail:5,crew:5},1,2,2],
    [{managed:7},3,0,1],[{abno:8},3,1,2],[{rescue:6,escort:5},0,3,2],
    [{managed:4,search:7},2,3,1],[{spare:4,abno:7},3,3,0],[{rescue:6},0,3,3],
    [{search:9},2,0,1],[{search:6,chase:6},2,1,1],[{chase:9},2,1,3],
    [{chase:4,kill:8},1,1,3],[{search:8,crew:5},2,2,2],[{search:6,solo:7},2,0,0],
    [{heavy:8},1,2,3],[{fail:5,heavy:5},1,0,3],[{grief:5},3,3,2],
    [{grief:6,solo:7},2,3,2],[{grief:6,kill:7},1,1,2],[{rescue:5,heavy:7},0,2,3]
  ];
  function unit(v){
    const n=Math.hypot(...v)||1;
    return v.map(x=>x/n);
  }
  const training=examples.map(([life,...labels])=>[unit(keys.map(k=>life[k]||0)),labels]);
  const names=[
    ["곧은 윤곽","톱니 윤곽","긴 쐐기","잎맥 곡선"],
    ["좁은 가드","앞으로 굽은 가드","넓은 가드","뒤로 젖힌 가드"],
    ["기본 마감","궤도 고리","두 갈래 매듭","세 갈래 촉"]
  ];
  function infer(f,d){
    const past=keys.map(k=>Math.max(0,Number(f.life?.[k])||0));
    const v=unit(past.map((x,i)=>Math.log1p(x)+Math.log1p(Math.max(0,x-(d.first?.[i]??x)))+1.45*Math.log1p(Math.max(0,d.recent?.[i]||0))));
    const near=training.map(([u,labels])=>({labels,w:Math.exp(10*u.reduce((a,x,i)=>a+x*v[i],0))})).sort((a,b)=>b.w-a.w).slice(0,7);
    const scores=names.map(()=>[0,0,0,0]);
    for(const {labels,w} of near)labels.forEach((x,j)=>scores[j][x]+=w);
    // A personal attachment biases one decision, without overriding the
    // weapon class, factual survivor gate or the player's chosen name.
    const memory=f.precious;
    const bias=near.reduce((total,k)=>total+k.w,0);
    if(memory?.lost){scores[1][3]+=1.04*bias;scores[2][2]+=.69*bias}
    else if(memory?.kind==="사람")scores[1][2]+=.72*bias;
    else if(memory?.kind==="물건")scores[2][1]+=.76*bias;
    else if(memory?.kind==="약속")scores[2][2]+=.88*bias;
    else if(memory?.kind==="목표")scores[0][2]+=.78*bias;
    const parts=scores.map(a=>a.indexOf(Math.max(...a)));
    if(!past.some(Boolean)&&!memory)parts.fill(0);
    const intensity=Math.min(9,Math.floor(Math.log2(1+past.reduce((a,b)=>a+b,0))));
    return parts.join("")+intensity;
  }
  function resolve(f,theme){
    const memory=f.precious;
    if(memory?.lost)return "잃어버린 자리를 비워 둔다. 그 빈틈까지 안고 싸운다.";
    if(theme===1)return "그 사무소에서 돌아온 건 나뿐이다. 떠난 이들의 몫도 기억하겠다.";
    if(memory?.kind==="약속")return "돌아가서 지켜야 할 약속이 있다. 매듭을 풀지 않겠다.";
    if(memory?.kind==="물건")return "닳아 버려도 손에서 놓지 않겠다.";
    if(memory?.kind==="사람"&&theme===3)return "그 사람이 집에 닿을 때까지 내가 문을 지킨다.";
    if(memory?.kind==="목표")return "멀어져도 끝이 보이는 한, 곧장 나아간다.";
    return ["뒤쫓던 것이 다시는 돌아오지 못하게 하겠다.","돌아오지 못한 이들을 기억하겠다.",
      "상처가 남아도 다시 살아가게 하겠다.","내 뒤로는 아무도 들이지 않겠다.","놓친 단서를 끝까지 따라가겠다."][theme];
  }
  function describe(code,body){
    if(!/^[0-3]{3}[0-9]$/.test(code))return "";
    if(!["double","hwando","katana","dagger","rapier"].includes(body)){
      return ["기본 길이","강조된 기복","길게 뻗은 끝","굽은 윤곽"][+code[0]]+" · "+["좁은 폭","앞쪽 굴곡","넓은 폭","뒤쪽 굴곡"][+code[1]];
    }
    return names.map((n,i)=>n[+code[i]]).join(" · ");
  }
  function build(D,body,code){
    if(!/^[0-3]{3}[0-9]$/.test(code))return D;
    const [cut,guard,end,level]=Array.from(code,Number);
    const sword=["double","katana","hwando","dagger","rapier"].includes(body);
    const V=Array.from(D.p0),N=Array.from(D.nn),M=Array.from(D.mt),I=Array.from(D.ix);
    const [lo,hi]=D.H.bb, span=Math.max(.05,hi[2]),n=Math.min(1,level/6);
    const {sin,cos,PI}=Math;
    // Deform each cross section as a unit. Never shift the hand origin.
    for(let i=0;i<V.length;i+=3){
      const x=V[i],z=V[i+2],t=Math.max(0,z/span);
      const shoulder=sword?.115:span*.68;
      const g=Math.exp(-(((z-shoulder)/(sword?.155:span*.22))**2));
      const outer=Math.min(1,Math.abs(x)/.13);
      const front=Math.max(0,Math.min(1,(t-.42)/.58));
      const taper=[0,.17*Math.sin(front*PI*11)**6,-.26*front,.23*sin(front*PI*2)][cut];
      const gain=.58+.42*n;
      V[i]=x*(1+gain*(taper+[-.15,.02,.18,-.04][guard]*g*outer));
      V[i+2]=z+gain*(g*outer*outer*[0,.062,0,-.066][guard]+(cut===2?.105:cut===1?-.045:0)*front*span);
      if(z<0){
        const ratio=Math.min(1,z/Math.min(-.01,lo[2]));
        V[i]*=1+ratio**3*[0,.12,-.1,.18][end];
        V[i+2]*=1+ratio*[0,.035,.084,-.027][end];
      }
    }
    // Fit optional dangling fittings to the actual base of each swept hilt.
    function strand(points,mat,rings=8){
      let base=M.length;
      points.forEach(([x,y,z,r],i)=>{
        const a=points[Math.max(i-1,0)],b=points[Math.min(i+1,points.length-1)];
        const angle=Math.atan2(b[0]-a[0],b[2]-a[2]);
        for(let k=0;k<rings;k++){
          const u=2*PI*k/rings,dx=cos(u)*cos(angle),dy=sin(u),dz=-cos(u)*sin(angle);
          V.push(x+r*dx,y+r*dy,z+r*dz);N.push(dx,dy,dz);M.push(mat);
          const j=base+k,l=base+(k+1)%rings;
          if(i)I.push(j-rings,l-rings,l,j-rings,l,j);
        }
        base+=rings;
      });
    }
    if(sword&&end){
      let z=Infinity;
      for(let i=2;i<V.length;i+=3)z=Math.min(z,V[i]);
      const scale=body==="dagger"?.64:body==="rapier"?.76:1;
      const metal=D.H.relic?.endsWith("_0")?103:104;
      const ring=(x,y,b,r,w)=>strand(Array.from({length:25},(_,i)=>[x+r*sin(i*PI/12),y,b+r*cos(i*PI/12),w]),metal);
      strand([[0,0,z+.014,.006],[0,0,z,.011],[0,0,z-.012,.006]],metal);
      if(end===1){
        const r=(.022+n*.01)*scale;
        ring(0,0,z-r-.006,r,.004);
        strand([[0,0,z-.006,0],[0,0,z-r-.006,.009],[0,0,z-2*r-.006,0]],109);
      }else for(const h of [-1,1]){
        if(end===2){
          ring(h*.007,0,z-.017,.009,.0026);
          const l=(.076+.04*n+h*.021)*scale;
          strand(Array.from({length:19},(_,i)=>{
            const t=i/18;return [h*(.008+t*.036+.009*sin(6*t)),.013*sin(t*5),z-.025-l*t,.009*sin(t*PI)**.45];
          }),h===1?103:105,5);
        }else strand([[0,0,z,.008],[h*.017,0,z-.012,.012],[h*.024,0,z-.029,.007],[h*.019,0,z-.055,0]],metal);
      }
      if(end===3)strand([[0,0,z,.009],[0,0,z-.03,.012],[0,0,z-.077,0]],102);
    }
    const bb=[[Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]];
    V.forEach((x,i)=>{const j=i%3;bb[0][j]=Math.min(x,bb[0][j]);bb[1][j]=Math.max(x,bb[1][j])});
    const extend=a=>{const out=new Float32Array(V.length);out.set(a);return out};
    const nn=new Float32Array(N);
    return {H:{...D.H,bb,nv:M.length,nt:I.length/3},p0:new Float32Array(V),nn,hn:nn,mt:new Float32Array(M),ix:M.length<65536?new Uint16Array(I):new Uint32Array(I),dl:extend(D.dl),dw:extend(D.dw)};
  }
  return {infer,resolve,describe,build};
})();
