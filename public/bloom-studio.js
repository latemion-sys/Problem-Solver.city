// Preview only. Store catalog keys and the evidence at bloom, never shop stats.
const BloomStudio=(()=>{
  let catalog;
  function models(){
    if(!catalog){
      catalog=new Map();
      for(const [kind,K] of Object.entries(WEAPON_KINDS))
        K.vars.forEach((name,v)=>catalog.set(kind+"-"+v,{...defaultSpec(kind),v,formName:K.n+" · "+name}));
      for(const g of SHOP.filter(g=>g.slot==="weapon" && WEAPON_KINDS[g.wtype]))
        catalog.set(g.id,{...weaponSpecOf(g),formName:g.name});
    }
    return catalog;
  }
  const designs=[
    ["누군가의 앞을 막아설 때 손이 먼저 나가도록","broad","scale","shelter","jade"],
    ["시선과 무기 끝이 한 줄에 놓이도록","needle","line","watch","ice"],
    ["한 번 꺾인 자리에도 힘이 고르게 실리도록","flat","seam","mend","copper"],
    ["어둠 속에서도 돌아갈 방향을 읽을 수 있도록","none","tide","wake","amber"]
  ];
  const {choices,colors,impact}=WeaponArts;
  Object.assign(choices.finish,{line:"평행선",seam:"금 간 이음매",ring:"나이테"});
  Object.assign(choices.pigment,{ink:"먹빛",brass:"황동",mist:"안개색",wine:"포도주색"});
  Object.assign(colors,{ink:"#354057",brass:"#c5a058",mist:"#a3c6bc",wine:"#992d53"});
  const original={...EgoMemory};
  function recommend(f,m){
    if(m.studio)return m.studio;
    const intent=m.chain?.intent;
    if(!intent)return null;
    const [drive,use,focus,scar,road]=Array.from(intent.profile,Number);
    const kind=m.chain.will?.kind || m.kind;
    const candidates=[...models()].filter(([id,s])=>s.kind===kind || f.patternUse?.[id]);
    // Repeated use dominates. For ties choose a silhouette close to the intended proportions.
    const score=([id,s])=>10*Math.log1p(f.patternUse?.[id]||0)+(s.kind===kind?2:0)
      -Math.abs(s.len-(1+(focus-road)*.025))-Math.abs(s.wid-(1+(scar-focus)*.03))
      +((s.v+use+road)%5)*.015;
    const best=candidates.sort((a,b)=>score(b)-score(a))[0];
    if(!best)return null;
    const [purpose,profile,finish,motif,pigment]=designs[drive];
    const count=f.patternUse?.[best[0]]||0;
    return m.studio={model:best[0],count,purpose,profile,finish,motif,pigment,
      length:98+focus+Math.floor(use/2),width:96+scar+Math.floor(road/2)};
  }
  EgoMemory.ensure=f=>{
    const m=original.ensure(f);
    if(m&&!m.studio)recommend(f,m);
    return m;
  };
  function proposal(f){
    const m=EgoMemory.ensure(f),plan=m?.studio;
    if(!plan)return original.automatic(f);
    const {model,profile,finish,motif,pigment,length,width}=plan;
    return {...original.automatic(f),model,profile,finish,motif,pigment,length,width,custom:true};
  }
  const clamp=n=>Math.min(125,Math.max(75,Number(n)||100));
  EgoMemory.art=f=>{
    const base=original.art(f);
    if(!base)return base;
    const a=f.ego.art||{};
    return {...base,model:a.model&&models().has(a.model)?a.model:"",
      motif:Object.hasOwn(EgoMemory.forms,a.motif)?a.motif:base.motif,
      length:clamp(a.length),width:clamp(a.width)};
  };
  const scale=WeaponArts.profileMatrix;
  WeaponArts.profileMatrix=a=>{
    const mat=scale(a);
    if(!a || (clamp(a.length)===100&&clamp(a.width)===100))return mat;
    const out=mat||[1,0,0,0,0,1,0,0,0,0,1,0];
    out[0]*=clamp(a.width)/100;out[10]*=clamp(a.length)/100;
    return out;
  };
  function visual(spec){
    const art=spec.egoArt;
    return art?.model&&models().has(art.model)?{...models().get(art.model),egoArt:art}:spec;
  }
  function evidence(a){
    return (a.history||"").split(" · ").filter(s=>s&&!/미정|미지정/.test(s)).slice(0,5).join(" · ");
  }
  BloomIntent.prompt=(p,body)=>{
    const a=p.intent;
    if(!a)return "";
    const [purpose,profile,finish]=designs[+a.profile[0]];
    const shape=EgoMemory.bodies[body]?.[0]||"무기";
    return [evidence(a),a.choice&&"“"+a.choice+"”",purpose+" "+shape+"의 윤곽을 다듬는다. "+choices.profile[profile]+" 비례를 유지하고 "+choices.finish[finish]+" 무늬만 새긴다."].filter(Boolean).join("\n");
  };
  EgoMemory.describe=f=>{
    const m=EgoMemory.ensure(f),d=m?.studio,a=m?.chain?.intent;
    if(!d||!a)return original.describe(f);
    const current=EgoMemory.look(f),model=f.ego.art?.model;
    const name=models().get(model)?.formName||current.formName||WEAPON_KINDS[current.kind]?.vars[current.v];
    const rec=models().get(d.model)?.formName;
    const reason=[
      "뒤에 선 사람을 지키려면 먼저 충격을 받아 내야 한다. 폭을 넓히고 비늘을 겹쳐 새겼다.",
      "흩어진 단서가 한 점에서 만난다. 가늘게 뻗은 몸체에 두 줄을 새겨 시선이 끝을 향하게 했다.",
      "다시 일어선 날을 잊지 않으려 한다. 납작하게 벼린 면에 금이 갔던 자리를 이음매로 남겼다.",
      "뒤따르는 이가 길을 잃지 않게, 본래 윤곽을 따라 호박빛 물결을 새겼다."
    ][+a.profile[0]];
    return [name,evidence(a),a.choice&&"“"+a.choice+"”",
      rec&&("추천 형상 · "+rec+(d.count?" ("+d.count+"회 사용)":"")),
      reason].filter(Boolean).join("\n");
  };
  function controls(draft){
    const options=(entries,value)=>entries.map(([k,v])=>'<option value="'+esc(k)+'" '+(value===k?'selected':'')+'>'+esc(v)+'</option>').join("");
    return '<label class="fg-row">외형만 변경<select data-model>'+options([["","기존 개화 형상"],...[...models()].map(([k,s])=>[k,s.formName])],draft.model)+'</select></label>'+
      '<label class="fg-row">장식<select data-motif>'+options([["none","없음"],...Object.entries(EgoMemory.forms).map(([k,v])=>[k,v[0]])],draft.motif)+'</select></label>'+
      [["length","길이"],["width","폭"]].map(([k,n])=>'<label class="fg-row">'+n+'<input type="range" min="75" max="125" data-size="'+k+'" value="'+draft[k]+'"><output>'+draft[k]+'%</output></label>').join("");
  }
  async function edit(f,{flat=false}={}){
    if(!egoHasWeapon(f.ego))return;
    const ego=f.ego, draft=EgoMemory.art(f), look=EgoMemory.look(f);
    const spec={...defaultSpec(look.kind),...look};
    const labels={profile:"무기 윤곽",finish:"무기 표면",pigment:"꾸밈색",main:"메인 명중 효과",sub:"서브 명중 효과"};
    const fields=Object.entries(labels).map(([k,label])=>`<label class="fg-row">${label}<select data-ego-art="${k}">${Object.entries(choices[k]).map(([v,n])=>`<option value="${v}" ${draft[k]===v?"selected":""}>${n}</option>`).join("")}</select></label>`).join("");
    const ok=await modal("개화 E.G.O 꾸미기",`<p style="white-space:pre-line">${esc(EgoMemory.describe(f))}</p><button type="button" data-memory-reset>행적 추천 적용</button><button type="button" data-original>기존 꾸밈 복원</button><canvas width="520" height="152" style="width:100%;background:#10141b;border-radius:6px"></canvas>${controls(draft)}${fields}<div role="group" aria-label="꾸밈색 견본" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${Object.entries(colors).map(([k,v])=>'<button type="button" data-swatch="'+k+'" aria-label="'+choices.pigment[k]+'" title="'+choices.pigment[k]+'" style="height:26px;width:26px;min-width:0;border-radius:50%;background:'+v+'"></button>').join("")}</div>`,[{t:"취소",v:false},{t:"적용",v:true,primary:true}],true,root=>{
      const cv=root.querySelector("canvas"),c=cv.getContext("2d"),start=performance.now();
      const updateSwatches=()=>root.querySelectorAll("[data-swatch]").forEach(b=>{
        const selected=b.dataset.swatch===draft.pigment;
        b.setAttribute("aria-pressed",String(selected));
        b.style.outline=selected?"2px solid white":"";
      });
      updateSwatches();
      const model=root.querySelector("[data-model]"),motif=root.querySelector("[data-motif]");
      model.onchange=()=>{draft.model=model.value;draft.custom=true;};
      motif.onchange=()=>{draft.motif=motif.value;draft.custom=true;};
      const sliders=root.querySelectorAll("[data-size]");
      sliders.forEach(el=>el.oninput=()=>{
        draft[el.dataset.size]=+el.value;draft.custom=true;
        el.nextElementSibling.value=el.value+"%";
      });
      root.querySelector("[data-original]").onclick=()=>reset({model:"",length:100,width:100,custom:false,...original.automatic(f)});
      root.querySelector("[data-memory-reset]").onclick=()=>reset(proposal(f));
      function reset(values){
        Object.assign(draft,values);
        model.value=draft.model;motif.value=draft.motif;
        sliders.forEach(el=>{el.value=draft[el.dataset.size];el.nextElementSibling.value=el.value+"%"});
        root.querySelectorAll("[data-ego-art]").forEach(el=>el.value=draft[el.dataset.egoArt]);
        updateSwatches();
      };
      root.addEventListener("click",e=>{
        const k=e.target.closest("[data-swatch]")?.dataset.swatch;if(!k)return;
        draft.pigment=k;draft.custom=true;root.querySelector('[data-ego-art="pigment"]').value=k;updateSwatches();
      });
      root.onchange=e=>{const k=e.target.dataset.egoArt;if(Object.hasOwn(choices,k)&&Object.hasOwn(choices[k],e.target.value)){draft[k]=e.target.value;if(["profile","finish","pigment"].includes(k))draft.custom=true;}updateSwatches();};
      function draw(now){
        if(!cv.isConnected)return;
        c.clearRect(0,0,cv.width,cv.height);
        const t=(now-start)/1000;
        const item=visual({...spec,egoArt:draft});
        if(flat||!RTW.item(c,item,148,76,286,142,{spin:.35+.24*t,tilt:-.25,t,tight:true})){
          if(!RTW.item2D?.(c,item,148,76,286,142)){
            c.save();c.translate(64,76);drawWeaponSpec(c,{...item,metal:colors[draft.pigment]},128,"#3a3f46");c.restore();
          }
        }
        impact(c,378,83,68,1,(now-start)%1050,draft.main,draft.sub,colors[draft.pigment]);
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    });
    if(ok && f.ego===ego && S?.fixers.includes(f) && egoHasWeapon(f.ego)){f.ego.art=draft;save();render();}
  }
  WeaponArts.edit=edit;
  function drawRange(c,s,u,dark){
    c.save();c.scale(u*s.len,u*s.wid);c.lineCap="round";
    const path=(points,w,color)=>{
      c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
      c.strokeStyle=color;c.lineWidth=w;c.stroke();
    };
    if(s.range==="star"){
      for(let i=0;i<4;i++){
        c.rotate(Math.PI/2);
        path([[0,0],[.16,-.06],[.32,0],[.09,.05],[0,0]],.018,s.metal);
        c.fillStyle=dark;c.fill();
      }
    }else{
      const bow=s.range==="bow"||s.range==="crossbow";
      const x=s.range==="crossbow"?.46:0;
      if(bow){
        path([[x-.22,-.46],[-.29,0],[x-.22,.46]],.009,"#ddd");
        c.beginPath();c.moveTo(x-.22,-.46);c.quadraticCurveTo(x+.22,0,x-.22,.46);
        c.lineWidth=.042;c.strokeStyle=s.metal;c.stroke();
        if(x)path([[-.35,0],[x,0]],.088,dark);
      }
      const tip=bow?.66:s.range==="dart"?.34:1.25;
      path([[-.29,0],[tip,0]],bow?.017:.035,s.metal);
      path([[tip-.14,-.045],[tip,0],[tip-.14,.045]],.031,s.metal);
    }
    c.restore();
  }
  return {models,visual,proposal,drawRange};
})();
