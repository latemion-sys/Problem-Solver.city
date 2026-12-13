/* Preview-only cosmetic choices. Keys are stable across saves. */
const WeaponArts = (() => {
  const TAU = Math.PI * 2;
  const choices = {
    profile:{none:"기본",needle:"침형",broad:"중량형",flat:"편평형"},
    finish:{none:"기본",vein:"광맥",scale:"비늘",weave:"교차 직조",tide:"물결 각인"},
    pigment:{silver:"은백",amber:"호박",ruby:"석류",jade:"비취",iris:"보랏빛",ice:"빙청"},
    main:{none:"기본 공격",crescent:"초승달",fault:"균열",pulse:"동심파",ray:"관통광",flare:"불기둥",prism:"결정창"},
    sub:{none:"없음",ember:"잔불",petal:"꽃잎",shard:"파편",mote:"반딧불",echo:"잔향",rain:"은비"}
  };
  const colors={silver:"#dbebff",amber:"#ffb44d",ruby:"#fb445d",jade:"#46d8ac",iris:"#b29aff",ice:"#62cffa"};
  const motifs={
    mjolnir:["pulse","shard","ice"], dainsleif:["fault","petal","ruby"],
    magicbullet:["ray","ember","amber"], laevateinn:["flare","ember","ruby"],
    gungnir:["ray","shard","amber"], astrape:["fault","rain","ice"],
    claiomh:["crescent","mote","amber"], gyeongui:["ray","echo","silver"],
    ruyi:["pulse","echo","amber"], drepanon:["crescent","petal","jade"]
  };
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
    if(ms<0 || ms>=640 || (main==="none" && sub==="none"))return;
    const t=ms/640, q=1-(1-t)**3;
    c.save();
    c.translate(x,y);c.scale(face*r,r);
    c.lineJoin="round";c.lineCap="round";
    c.globalCompositeOperation="lighter";
    c.strokeStyle=color;c.fillStyle=color;c.globalAlpha=(1-t)**1.7;
    const path=(points,fill=false)=>{
      c.beginPath();c.moveTo(...points[0]);
      for(const p of points.slice(1))c.lineTo(...p);
      if(fill){c.closePath();c.fill();}else c.stroke();
    };
    const oval=(x,y,rx,ry,a,start=0,end=TAU,fill=false)=>{
      c.beginPath();c.ellipse(x,y,rx,ry,a,start,end);if(fill)c.fill();else c.stroke();
    };
    c.lineWidth=.035*(1-t)+.008;
    if(main==="crescent"){
      for(let i=0;i<3;i++)oval(-.20,.03,.45+q*.67+i*.08,.25+q*.45,-.63,-2.6+q*.4,.7+q*.4);
    }else if(main==="fault"){
      for(let i=0;i<5;i++){
        c.save();c.rotate(i*1.29-.44);
        path([[0,0],[.27*q,-.08],[.38*q,.055],[.61*q,-.09],[1.08*q,-.12]],false);
        c.restore();
      }
    }else if(main==="pulse"){
      for(let i=0;i<3;i++)oval(0,0,.08+q*(.52+i*.27),.05+q*(.25+i*.14),-.22);
    }else if(main==="ray"){
      c.rotate(-.16);path([[-1.15+q*.53,0],[0,-.08*(1-t)],[1.35*q,0],[.08,.055*(1-t)]],true);
      oval(.40*q,0,.10,.17+q*.18,0);
    }else if(main==="flare"){
      for(let i=-2;i<=2;i++){
        const u=i*.13, top=-(.45+q*.9)*(1-Math.abs(i)*.12), bend=.12*Math.sin(i+t*8);
        path([[u-.1,.09],[u-.06,top*.48],[u+bend,top],[u+.10,top*.35],[u+.12,.09]],true);
      }
    }else if(main==="prism"){
      for(let i=0;i<5;i++){
        c.save();c.rotate(i*1.26+.21);
        path([[.04,0],[.35*q,-.095],[1.04*q,0],[.35*q,.062]],true);c.restore();
      }
    }
    c.lineWidth=.017;
    if(sub==="echo"){
      for(let i=0;i<3;i++){const k=Math.max(0,(t-i*.10));if(k>0)oval(0,0,.18+k*1.27,.09+k*.63,-.24);}
    }else if(sub!=="none"){
      for(let i=0;i<10;i++){
        const a=i*2.4, d=.15+q*(.45+(i%4)*.19);
        const u=Math.cos(a)*d, v=Math.sin(a)*d*.7;
        c.save();c.translate(u,v);c.rotate(a+t*.7);
        if(sub==="ember")path([[0,-t*.35],[-.038,-.12-t*.35],[.015,-.18-t*.35],[.037,-.08-t*.35]],true);
        if(sub==="petal")oval(.03,t*t*.25,.09,.032,a+t*2,0,TAU,true);
        if(sub==="shard")path([[0,0],[.09,-.035],[.19,.02]],true);
        if(sub==="mote"){c.globalAlpha*=.35+.65*Math.sin(i+t*6)**2;oval(0,0,.035,.035,0,0,TAU,true);}
        if(sub==="rain"){c.rotate(-a-t*.7);path([[0,-.11+t*t*.6],[-.055,.11+t*t*.6]]);}
        c.restore();
      }
    }
    c.restore();
  }

  function relicHit(c,e,ms){
    const art=motifs[e.id];
    if(!art)return;
    // A compact contact flash gives way to a slower, weapon-specific afterimage.
    if(ms>=0 && ms<110){
      c.save();c.translate(e.x,e.y);c.scale(e.face||1,1);
      const k=1-ms/110, r=(e.R||76)*.46;
      const flash=c.createRadialGradient(0,0,0,0,0,r);
      flash.addColorStop(0,"#fff8e5");flash.addColorStop(.17,colors[art[2]]);flash.addColorStop(1,colors[art[2]]+"00");
      c.globalCompositeOperation="lighter";c.globalAlpha=k*.72;c.fillStyle=flash;c.fillRect(-r,-r,r*2,r*2);c.restore();
    }
    impact(c,e.x,e.y,(e.R||76)*(e.special?1.12:.9),e.face||1,ms-85,...art.slice(0,2),colors[art[2]]);
  }

  function drawHit(c,e,ms){
    if(RelicAttackFX.draw(c,e,ms))relicHit(c,e,ms);
  }

  function wisps(c,base,tip,t,h){
    c.save();
    c.lineWidth=Math.max(.8,h*.007);
    for(let i=0;i<5;i++){
      const u=.17+i*.18, phase=(t*.9+i*.43)%1;
      const x=base[0]+(tip[0]-base[0])*u,y=base[1]+(tip[1]-base[1])*u-phase*h*.08;
      const drift=Math.sin(t*4+i)*h*.025;
      c.strokeStyle="rgba(255,211,156,"+(.21*Math.sin(phase*Math.PI))+")";
      c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+drift,y-h*.045,x-drift,y-h*.06,x,y-h*.10);c.stroke();
    }
    c.restore();
  }

  function pose(id,atk,t){
    if(id!=="gungnir" && id!=="laevateinn")return null;
    const spear=id==="gungnir", clash=atk?.clash, ph=atk?.ph??0;
    const rig=spear && !clash?"rapier":"blade";
    const style=spear?(clash?"up":"thrust"):(clash?"horiz":"diag");
    const wind=Math.min(ph,1), strike=Math.max(0,Math.min(1,ph-1)), recovery=Math.max(0,Math.min(1,ph-2));
    const rest=spear?.17:-.43;
    const pitch=rest + Math.sin(t*2.2)*.025 +
      ((clash?(spear?-.72:.64):(spear?-.63:.82))*wind +
       (clash?(spear?1.08:-.9):(spear?.52:-1.13))*strike)*(1-recovery);
    const travel=spear&&!clash ? .82*strike*(1-recovery) : 0;
    const a=Math.cos(pitch), b=Math.sin(pitch);
    const idle=spear?.35:.6, phase=ph<1?idle+(1-idle)*ph:ph>2?2+(idle-2)*recovery:ph;
    return {rig,style,phase,mount:[a,0,b,b*travel,0,1,0,0,-b,0,a,a*travel]};
  }

  async function edit(f){
    if(!egoHasWeapon(f.ego))return;
    const draft=settings(f.ego.art), kind=f.ego.look?.kind || f.ego.initialWeapon?.kind || weaponTypeOf(f.gear.weapon)||"blade";
    const spec={...defaultSpec(kind),...(f.ego.look||f.ego.initialWeapon?.look),kind};
    const labels={profile:"무기 윤곽",finish:"무기 표면",pigment:"꾸밈색",main:"메인 명중 효과",sub:"서브 명중 효과"};
    const fields=Object.entries(labels).map(([k,label])=>`<label class="fg-row">${label}<select data-ego-art="${k}">${Object.entries(choices[k]).map(([v,n])=>`<option value="${v}" ${draft[k]===v?"selected":""}>${n}</option>`).join("")}</select></label>`).join("");
    const ok=await modal("개화 E.G.O 꾸미기",`<canvas width="520" height="152" style="width:100%;background:#10141b;border-radius:6px"></canvas>${fields}`,[{t:"취소",v:false},{t:"적용",v:true,primary:true}],true,root=>{
      const cv=root.querySelector("canvas"),c=cv.getContext("2d"),start=performance.now();
      root.onchange=e=>{const k=e.target.dataset.egoArt;if(Object.hasOwn(choices,k)&&Object.hasOwn(choices[k],e.target.value))draft[k]=e.target.value;};
      function draw(now){
        if(!cv.isConnected)return;
        c.clearRect(0,0,cv.width,cv.height);
        const t=(now-start)/1000;
        RTW.item(c,{...spec,egoArt:draft},148,76,286,142,{spin:.35+.24*t,tilt:-.25,t,tight:true});
        impact(c,378,83,68,1,(now-start)%1050,draft.main,draft.sub,colors[draft.pigment]);
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    });
    if(ok && egoHasWeapon(f.ego)){f.ego.art=draft;save();render();}
  }
  return {settings,profileMatrix,colors,choices,impact,pose,drawHit,wisps,edit};
})();
