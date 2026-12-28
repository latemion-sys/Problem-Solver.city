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
  const {choices,colors,impact}=WeaponArts;
  Object.assign(choices.finish,{line:"평행선",seam:"금 간 이음매",ring:"나이테"});
  Object.assign(choices.pigment,{ink:"먹빛",brass:"황동",mist:"안개색",wine:"포도주색"});
  Object.assign(colors,{ink:"#354057",brass:"#c5a058",mist:"#a3c6bc",wine:"#992d53"});
  const original={...EgoMemory};
  const plain=()=>({profile:"none",finish:"none",pigment:"silver",motif:"none",main:"none",sub:"none",length:100,width:100,model:"",ink:[],custom:false});
  function bases(){
    return [...models()].filter(([id,s])=>!s.id||s.range&&s.quality===0);
  }
  function base(id){
    const s=models().get(id);
    return {...defaultSpec(s.kind),v:s.v||0,pattern:id,formName:s.range?SHOP.find(g=>g.id===id).look.formName:s.formName,
      ...(s.range?{range:s.range,quality:0,id}: {})};
  }
  EgoMemory.look=f=>{
    if(f.ego.look)return f.ego.look;
    const m=original.ensure(f),kind=m?.chain?.will?.kind||m?.kind;
    const list=bases().filter(([,s])=>s.kind===kind);
    const count=([id,s])=>Object.entries(f.patternUse||{}).reduce((n,[k,v])=>{
      const g=models().get(k);
      return n+(g?.kind===s.kind&&(s.range?s.range===g.range:!g.range&&s.v===g.v)?v:0);
    },0);
    return base(list.sort((a,b)=>count(b)-count(a))[0]?.[0]||"blade-0");
  };
  EgoMemory.describe=f=>{
    const look=EgoMemory.look(f);
    return models().get(f.ego.art?.model)?.formName||look.formName||WEAPON_KINDS[look.kind]?.vars[look.v||0]||"";
  };
  const clamp=n=>Math.min(125,Math.max(75,Number(n)||100));
  EgoMemory.art=f=>{
    if(!f.ego?.art&&!f.ego?.look?.bloom)return plain();
    const old=original.art(f);
    if(!old)return old;
    const a=f.ego.art||{};
    return {...old,model:models().has(a.model)?a.model:"",ink:Array.isArray(a.ink)?a.ink:[],
      motif:Object.hasOwn(EgoMemory.forms,a.motif)?a.motif:old.motif,length:clamp(a.length),width:clamp(a.width)};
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
  // Normalized strokes are projected in local mesh coordinates. No uploaded images in saves.
  const marks={
    "가지":[[0,55,32,55,64,46,100,46],[31,55,47,27,60,25],[63,46,78,71,90,72]],
    "균열":[[0,50,28,54,39,37,58,62,66,40,82,50,100,50],[58,62,50,80]],
    "마름모":[[0,50,50,18,100,50,50,82,0,50]],
    "덩굴":[[0,50,20,26,42,28,55,48,67,66,83,63,100,50],[55,48,71,30,81,38,72,44]],
    "깃":[[0,50,100,50],[15,50,38,20],[38,50,62,20],[62,50,86,20]],
    "고리":[[0,50,25,50,39,19,61,19,75,50,61,81,39,81,25,50],[75,50,100,50]]
  };
  const cache=new WeakMap();
  function tile(ink){
    if(cache.has(ink))return cache.get(ink);
    const cv=document.createElement("canvas");cv.width=768;cv.height=160;
    const c=cv.getContext("2d");c.lineJoin=c.lineCap="round";c.strokeStyle="white";
    for(const row of ink.slice(0,96)){
      if(!Array.isArray(row)||row.length<5)continue;
      c.beginPath();c.lineWidth=Math.min(16,Math.max(1,+row[0]||4));
      for(let i=1;i<Math.min(1025,row.length-1);i+=2)c.lineTo(row[i],row[i+1]);
      c.stroke();
    }
    cache.set(ink,cv);return cv;
  }
  const padHTML=`<details open><summary>직접 그리기 · 무늬 잇기</summary>
    <small>왼쪽은 자루, 오른쪽은 끝입니다. 중앙선을 따라 그리면 무기 양면에 새겨집니다.</small>
    <canvas data-pad width="768" height="160" style="width:100%;touch-action:none;background:#121822;cursor:crosshair"></canvas>
    <div style="display:flex;gap:6px;flex-wrap:wrap">굵기<input data-brush type="range" min="2" max="14" value="6">
    <button data-undo>한 획 취소</button><button data-clear>지우기</button></div>
    <label>위치 <select data-zone><option value="0">자루</option><option value="1">중앙</option><option value="2">끝</option><option value="3">전체</option></select></label>
    ${Object.keys(marks).map(k=>'<button data-stamp="'+k+'">'+k+'</button>').join("")}<small data-limit></small></details>`;
  function mountPad(root,draft){
    const pad=root.querySelector("[data-pad]"),c=pad.getContext("2d"),zone=root.querySelector("[data-zone]");
    const brush=()=>+root.querySelector("[data-brush]").value;
    function refresh(){
      c.clearRect(0,0,768,160);c.fillStyle="#354458";
      c.fillRect(0,80,768,1);for(const x of [256,512])c.fillRect(x,0,1,160);
      c.drawImage(tile(draft.ink),0,0);
      root.querySelector("[data-limit]").textContent=draft.ink.length+"/96획";
    }
    const history=[];
    function change(rows){
      if(rows.length>96)return false;
      history.push(draft.ink);if(history.length>40)history.shift();
      draft.ink=rows;draft.custom=true;refresh();return true;
    }
    let pointer=null;
    function point(e){
      const r=pad.getBoundingClientRect();
      return [Math.round(768*(e.clientX-r.left)/r.width),Math.round(160*(e.clientY-r.top)/r.height)];
    }
    pad.onpointerdown=e=>{
      if(pointer!==null)return;
      const [x,y]=point(e);
      if(change([...draft.ink,[brush(),x,y,x+.1,y]])){
        pointer=e.pointerId;pad.setPointerCapture(pointer);
      }
    };
    pad.onpointermove=e=>{
      if(e.pointerId!==pointer)return;
      const row=draft.ink.at(-1);if(!row||row.length>=1025)return;
      const [x,y]=point(e);if(Math.hypot(x-row.at(-2),y-row.at(-1))<2)return;
      draft.ink=[...draft.ink.slice(0,-1),[...row,x,y]];refresh();
    };
    pad.onlostpointercapture=()=>{pointer=null};
    root.querySelector("[data-undo]").onclick=()=>{draft.ink=history.pop()||draft.ink.slice(0,-1);refresh()};
    root.querySelector("[data-clear]").onclick=()=>change([]);
    root.querySelectorAll("[data-stamp]").forEach(b=>b.onclick=()=>{
      const n=+zone.value,x=n===3?0:n*256,w=n===3?768:256;
      if(change([...draft.ink,...marks[b.dataset.stamp].map(row=>[brush(),...row.map((v,i)=>i%2?v*1.6:x+w*v/100)])])&&n<2)zone.value=n+1;
    });
    refresh();return ()=>{history.length=0;refresh()};
  }
  function gallery(){
    const groups=new Map(),order=bases().map(([id])=>id);
    for(const [id,s] of bases()){
      const key=s.range?"투사 무기":WEAPON_KINDS[s.kind].n;
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(id);
    }
    return '<p>기본 무기를 고르세요. 확정 후 외형 편집에서 직접 그리거나 장식을 붙일 수 있습니다.</p>'+
      [...groups].map(([k,ids],i)=>`<details class="base-set" ${i?"":"open"}><summary>${k} · ${ids.length}</summary>
        <div class="fg-kinds">${ids.map(id=>`<button data-base="${id}"><span aria-hidden="true" style="display:block;width:100%;aspect-ratio:480/166;background:url('/spr/preview/bloom-plain.webp') ${order.indexOf(id)%4*100/3}% ${Math.floor(order.indexOf(id)/4)*10}% / 400% auto no-repeat"></span>${esc(base(id).formName)}</button>`).join("")}</div></details>`).join("");
  }
  function showBases(box){
    box.querySelectorAll(".base-set").forEach(d=>d.ontoggle=()=>{
      if(d.open)for(const other of box.querySelectorAll(".base-set"))if(other!==d)other.open=false;
    });
  }
  function panel(el){
    const groups=new Map();
    let title="";
    for(const node of [...el.children]){
      if(node.matches("h4,b")){
        title=node.textContent.trim();node.remove();continue;
      }
      if(node.querySelector("#fxn")){el.prepend(node);continue}
      if(node.querySelector("[data-fxstories]"))title="동료 이야기";
      if(node.querySelector("[data-fxproposal]"))title="의뢰와 사건";
      if(node.querySelector("[data-try-base]"))title="개화 E.G.O";
      const label=title==="새 시스템 미리보기"?"연출":title.startsWith("V.a")?"신뢰도 · 폐지부":title||"기타";
      const name=/개화/.test(label)?label:/환상체/.test(label)?"환상체 · 죄종":
        /장비|공방|3D/.test(label)?"장비 · 인물":/동료|사무소|신뢰도|날씨/.test(label)?"사무소 · 동료":
        /미니게임|허수아비/.test(label)?"전투 · 미니게임":"의뢰 · 도시";
      if(!groups.has(name)){
        const d=document.createElement("details"),h=document.createElement("summary");
        h.textContent=name;d.append(h);groups.set(name,d);
      }
      const group=groups.get(name);
      if(label!==name&&group.dataset.last!==label){
        const sub=document.createElement("b");sub.textContent=label;group.append(sub);group.dataset.last=label;
      }
      group.append(node);
    }
    el.append(...groups.values());
  }
  function controls(draft){
    const options=(entries,value)=>entries.map(([k,v])=>'<option value="'+esc(k)+'" '+(value===k?'selected':'')+'>'+esc(v)+'</option>').join("");
    return '<label class="fg-row">장식<select data-motif>'+options([["none","없음"],...Object.entries(EgoMemory.forms).map(([k,v])=>[k,v[0]])],draft.motif)+'</select></label>'+
      [["length","길이"],["width","폭"]].map(([k,n])=>'<label class="fg-row">'+n+'<input type="range" min="75" max="125" data-size="'+k+'" value="'+draft[k]+'"><output>'+draft[k]+'%</output></label>').join("");
  }
  async function edit(f,{flat=false,trial=false}={}){
    if(!egoHasWeapon(f.ego))return;
    const ego=f.ego, draft=EgoMemory.art(f), look=EgoMemory.look(f);
    const spec={...defaultSpec(look.kind),...look};
    const labels={profile:"무기 윤곽",finish:"무기 표면",pigment:"꾸밈색",main:"메인 명중 효과",sub:"서브 명중 효과"};
    const fields=Object.entries(labels).map(([k,label])=>`<label class="fg-row">${label}<select data-ego-art="${k}">${Object.entries(choices[k]).map(([v,n])=>`<option value="${v}" ${draft[k]===v?"selected":""}>${n}</option>`).join("")}</select></label>`).join("");
    const ok=await modal("개화 E.G.O 꾸미기",`<p style="white-space:pre-line">${esc(EgoMemory.describe(f))}</p><button type="button" data-original>꾸밈 모두 지우기</button><canvas width="900" height="226" style="width:100%;background:#10141b;border-radius:6px"></canvas>${padHTML}${controls(draft)}${fields}<div role="group" aria-label="꾸밈색 견본" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${Object.entries(colors).map(([k,v])=>'<button type="button" data-swatch="'+k+'" aria-label="'+choices.pigment[k]+'" title="'+choices.pigment[k]+'" style="height:26px;width:26px;min-width:0;border-radius:50%;background:'+v+'"></button>').join("")}</div>`,[{t:"취소",v:false},{t:trial?"시험 마치기":"적용",v:true,primary:true}],true,root=>{
      const cv=root.querySelector("canvas"),c=cv.getContext("2d"),start=performance.now();
      const updateSwatches=()=>root.querySelectorAll("[data-swatch]").forEach(b=>{
        const selected=b.dataset.swatch===draft.pigment;
        b.setAttribute("aria-pressed",String(selected));
        b.style.outline=selected?"2px solid white":"";
      });
      updateSwatches();
      const motif=root.querySelector("[data-motif]");
      const resetPad=mountPad(root,draft);
      motif.onchange=()=>{draft.motif=motif.value;draft.custom=true;};
      const sliders=root.querySelectorAll("[data-size]");
      sliders.forEach(el=>el.oninput=()=>{
        draft[el.dataset.size]=+el.value;draft.custom=true;
        el.nextElementSibling.value=el.value+"%";
      });
      root.querySelector("[data-original]").onclick=()=>{reset(plain());resetPad()};
      function reset(values){
        Object.assign(draft,values);
        motif.value=draft.motif;
        sliders.forEach(el=>{el.value=draft[el.dataset.size];el.nextElementSibling.value=el.value+"%"});
        root.querySelectorAll("[data-ego-art]").forEach(el=>el.value=draft[el.dataset.egoArt]);
        updateSwatches();
      };
      root.addEventListener("click",e=>{
        const k=e.target.closest("[data-swatch]")?.dataset.swatch;if(!k)return;
        draft.pigment=k;draft.custom=true;root.querySelector('[data-ego-art="pigment"]').value=k;updateSwatches();
      });
      root.onchange=e=>{const k=e.target.dataset.egoArt;if(Object.hasOwn(choices,k)&&Object.hasOwn(choices[k],e.target.value)){draft[k]=e.target.value;if(["profile","finish","pigment"].includes(k))draft.custom=true;}updateSwatches();};
      let lastFrame=0;
      function draw(now){
        if(!cv.isConnected)return;
        if(now-lastFrame<40||document.hidden){requestAnimationFrame(draw);return}
        lastFrame=now;
        c.clearRect(0,0,cv.width,cv.height);
        const t=(now-start)/1000;
        const item=visual({...spec,egoArt:draft});
        const fx=draft.main!=="none"||draft.sub!=="none",w=fx?636:894;
        if(flat||!RTW.item(c,item,w/2,113,w,220,{spin:.35*Math.sin(.9*t),tilt:((item.kind==="gun"&&!item.range)||(item.kind==="tool"&&item.v===1))?1.50159:-.10,t,tight:true,economy:true})){
          if(!RTW.item2D?.(c,item,148,76,286,142)){
            c.save();c.translate(w*.25,113);drawWeaponSpec(c,{...item,metal:colors[draft.pigment]},w*.48,"#3a3f46");c.restore();
          }
        }
        if(fx)impact(c,760,115,96,1,(now-start)%1050,draft.main,draft.sub,colors[draft.pigment]);
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    });
    if(ok && !trial && f.ego===ego && S?.fixers.includes(f) && egoHasWeapon(f.ego)){f.ego.art=draft;save();render();}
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
  return {models,base,bases,visual,plain,drawRange,tile,gallery,showBases,panel};
})();
