/* Preview-only cosmetic choices. Keys are stable across saves. */
const WeaponArts = (() => {
  const choices = {
    profile:{none:"기본",needle:"침형",broad:"중량형",flat:"편평형"},
    finish:{none:"기본",vein:"광맥",scale:"비늘",weave:"교차 직조",tide:"물결 각인"},
    pigment:{silver:"은백",amber:"호박",ruby:"석류",jade:"비취",iris:"보랏빛",ice:"빙청",copper:"구리",cinnabar:"주홍",coral:"산호",orchid:"자홍",plum:"자수정",indigo:"남빛",sea:"청록",lime:"연두",gold:"황금",pearl:"진주"},
    main:{none:"기본 공격",crescent:"초승달",fault:"균열",pulse:"동심파",ray:"관통광",flare:"불기둥",prism:"결정창"},
    sub:{none:"없음",ember:"잔불",petal:"꽃잎",shard:"파편",mote:"반딧불",echo:"잔향",rain:"은비"}
  };
  const colors={silver:"#dbebff",amber:"#ffb44d",ruby:"#fb445d",jade:"#46d8ac",iris:"#b29aff",ice:"#62cffa",copper:"#c77c51",cinnabar:"#ff542e",coral:"#ff919a",orchid:"#ed4aae",plum:"#844ef4",indigo:"#576af5",sea:"#25c5cd",lime:"#add950",gold:"#ffda57",pearl:"#f8d9c9"};
  const defaults={profile:"none",finish:"none",pigment:"silver",main:"none",sub:"none"};
  const profiles={needle:[.70,.75,1.18],broad:[1.42,1.35,.86],flat:[1.25,.58,1.03]};
  function profileMatrix(art){
    const scale=profiles[art?.profile];
    if(!scale)return null;
    const [x,y,z]=scale;
    return [x,0,0,0,0,y,0,0,0,0,z,0];
  }
  function settings(saved){
    return Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,Object.hasOwn(choices[k],saved?.[k])?saved[k]:v]));
  }

  function impact(c,x,y,r,face,ms,main,sub,color){
    if(ms<0||ms>=640||(main==="none"&&sub==="none"))return;
    const t=ms/640,q=1-(1-t)**3,fade=(1-t)**1.35,layers=[];
    // Each stamp is a sampled image with its own timing, aspect and flow.
    const stamp=(tile,cx,cy,w,h,angle,alpha,hot=.35)=>layers.push([tile,cx,cy,w,h,angle,Math.min(1,alpha*fade),hot]);
    if(main==="crescent"){
      stamp(0,.05,-.08,1.15+q,1.2+.45*q,-.2+.38*q,1.35);
      stamp(2,-.20,-.04,.98,1.12,-.18,.56);
    }else if(main==="fault"){
      stamp(1,0,0,1.3+q,1.1+q,.48,1.4,.75);
      stamp(3,.15,.03,1.7,.75,-.42,.95);
    }else if(main==="pulse"){
      stamp(3,0,-.21*q,1.15+q*1.65,1.28-q*.28,0,1.48);
      stamp(2,0,.08,1+q,.52,-.15,.73);
    }else if(main==="ray"){
      stamp(0,.12,0,1.38+q*1.5,.30,-.14,1.65);
      stamp(1,.22,0,.93,1.02,.23,1.26,.85);
    }else if(main==="flare"){
      stamp(2,.04,-q*.47,1.25,1.2+q*1.4,-.14,1.48);
      stamp(3,0,-.16*q,1.32,1.48+q*.46,0,1.35,.7);
    }else if(main==="prism"){
      stamp(1,0,0,1.31+q,1.28+q,-.55,1.46,.85);
      stamp(0,.18,-.14,1.20,.48,-.58,1);
    }
    if(sub==="echo"){
      stamp(2,0,.04,.96+q*1.55,.73+q*.65,.30+.42*t,1);
    }else if(sub!=="none"){
      const tile={ember:3,petal:2,shard:1,mote:1,rain:0}[sub];
      for(let i=0;i<7;i++){
        const angle=i*2.4+.2,dist=.16+q*(.48+(i%3)*.24);
        const cx=Math.cos(angle)*dist, cy=Math.sin(angle)*dist*.58;
        if(sub==="ember")stamp(tile,cx,cy-t*.42,.22,.34,angle,.98);
        if(sub==="petal")stamp(tile,cx,cy+t*t*.28,.42,.22,angle+t*1.6,1.25);
        if(sub==="shard")stamp(tile,cx,cy,.44,.20,angle,1.32);
        if(sub==="mote")stamp(tile,cx*.81,cy-t*.35,.29,.27,angle,.76+.32*Math.sin(i+t*8),.85);
        if(sub==="rain")stamp(tile,cx,cy+t*t*.58,.48,.12,-1.09,1.27);
      }
    }
    ImpactMaterial.draw(c,x,y,r,face,t,color,layers);
  }

  function drawHit(c,e,ms){
    if(e.id==="laevateinn" && ms>=(e.special?0:-90) && typeof RelicAttackFX!=="undefined" &&
       RelicAttackFX.draw(c,e,ms))return;
    if(e.id==="laevateinn" && ms<0)return;
    if(e.id==="gungnir" && typeof RelicAttackFX!=="undefined" && RelicAttackFX.draw(c,e,ms))return;
    if(e.id==="gungnir" && ms<0)return;
    RelicImpact.draw(c,e,ms);
  }

  // Keep the same impact engine as ordinary weapons underneath the relic's own fire mesh.
  function baseSlash(V,e,delay){
    if(!V)return;
    if(e.id==="gungnir"){
      const R=(e.R||76)*(e.seal===2?.88:e.seal===1?.94:1), face=e.face||1;
      const gold=[1,.78,.29], spark=[1,.91,.54];
      const move=e.gungnirMove||(e.special?"signature":"pierce"), thrown=["throw","signature"].includes(move);
      if(!thrown){
        slashAt(V,"spear",e.x,e.y,R*(move==="plant"?1.22:1.02),{face,style:"thrust",glow:"#ffcb45",sparkCol:spark,delay});
        if(move==="plant")V.hit(e.x,e.y,{dir:face===1?0:Math.PI,pow:1.3,R:R*.95,col:spark,nSpark:34,spread:1.4,dust:7,cut:false,delay});
      }else{
        V.hit(e.x,e.y,{dir:face===1?0:Math.PI,pow:move==="signature"?1.45:1.30,R:R*1.10,col:spark,nSpark:42,spread:1.2,dust:6,cut:false,delay});
      }
      return;
    }
    if(e.id!=="laevateinn"||e.special)return;
    const style=["down","smash","diag","up"].includes(e.style)?"down":"horiz";
    const R=(e.R||76)*(e.seal===2?.88:e.seal===1?.94:1);
    slashAt(V,"great",e.x,e.y,R,{face:e.face||1,style,glow:"#ffad42",
      groundY:e.groundY,fromX:e.fromX,fromY:e.fromY,sparkCol:[1,.79,.37],delay});
  }

  function wisps(c,base,tip,t,h){
    const len=Math.hypot(tip[0]-base[0],tip[1]-base[1]);if(len<1)return;
    const x=(base[0]+tip[0])*.5,y=(base[1]+tip[1])*.5,r=Math.max(h*.27,len*.40),layers=[];
    for(let i=0;i<3;i++){
      const phase=(t*.83+i*.33)%1,u=.25+i*.29;
      layers.push([2,(base[0]+(tip[0]-base[0])*u-x)/r,(base[1]+(tip[1]-base[1])*u-phase*h*.085-y)/r,
        .19*h/r,.30*h/r,Math.sin(t+i)*.25,.42*Math.sin(phase*Math.PI),0]);
    }
    ImpactMaterial.draw(c,x,y,r,1,.22,"#ffbc80",layers);
  }

  function pose(id,atk,t){
    return RelicMotion.sample(id,atk);
  }

  async function edit(f,{flat=false}={}){
    if(!egoHasWeapon(f.ego))return;
    const ego=f.ego, draft=EgoMemory.art(f), look=EgoMemory.look(f);
    const spec={...defaultSpec(look.kind),...look};
    const labels={profile:"무기 윤곽",finish:"무기 표면",pigment:"꾸밈색",main:"메인 명중 효과",sub:"서브 명중 효과"};
    const fields=Object.entries(labels).map(([k,label])=>`<label class="fg-row">${label}<select data-ego-art="${k}">${Object.entries(choices[k]).map(([v,n])=>`<option value="${v}" ${draft[k]===v?"selected":""}>${n}</option>`).join("")}</select></label>`).join("");
    const ok=await modal("개화 E.G.O 꾸미기",`<p>${esc(EgoMemory.describe(f))}</p><button type="button" data-memory-reset>행적에 맞춰 복원</button> <label><input type="checkbox" data-memory-on ${draft.motif!=="none"?"checked":""}> 행적 장식 표시</label><canvas width="520" height="152" style="width:100%;background:#10141b;border-radius:6px"></canvas>${fields}<div role="group" aria-label="꾸밈색 견본" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${Object.entries(colors).map(([k,v])=>'<button type="button" data-swatch="'+k+'" aria-label="'+choices.pigment[k]+'" title="'+choices.pigment[k]+'" style="height:26px;width:26px;min-width:0;border-radius:50%;background:'+v+'"></button>').join("")}</div>`,[{t:"취소",v:false},{t:"적용",v:true,primary:true}],true,root=>{
      const cv=root.querySelector("canvas"),c=cv.getContext("2d"),start=performance.now();
      const updateSwatches=()=>root.querySelectorAll("[data-swatch]").forEach(b=>{
        const selected=b.dataset.swatch===draft.pigment;
        b.setAttribute("aria-pressed",String(selected));
        b.style.outline=selected?"2px solid white":"";
      });
      updateSwatches();
      const show=root.querySelector("[data-memory-on]");
      show.onchange=()=>{draft.motif=show.checked?f.ego.memory.id:"none";};
      root.querySelector("[data-memory-reset]").onclick=()=>{
        Object.assign(draft,EgoMemory.automatic(f),{custom:false});show.checked=true;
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
        const item={...spec,egoArt:draft};
        if(flat||!RTW.item(c,item,148,76,286,142,{spin:.35+.24*t,tilt:-.25,t,tight:true})){
          if(!RTW.item2D?.(c,item,148,76,286,142)){
            c.save();c.translate(64,76);drawWeaponSpec(c,{...spec,metal:colors[draft.pigment]},128,"#3a3f46");c.restore();
          }
        }
        impact(c,378,83,68,1,(now-start)%1050,draft.main,draft.sub,colors[draft.pigment]);
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    });
    if(ok && f.ego===ego && S?.fixers.includes(f) && egoHasWeapon(f.ego)){f.ego.art=draft;save();render();}
  }
  return {settings,profileMatrix,colors,choices,impact,pose,drawHit,baseSlash,wisps,edit};
})();
