// Preview inventory is office-wide. K exposure stays with its recipient.
const WingShop=(()=>{
  const cost=6000000;
  const pills={
    H1:["홍원 [H사] 하급 환","체력 10을 남깁니다.",4000000],
    H2:["홍원 [H사] 중급 환","중상으로 회복합니다 (최대 체력의 45%).",6000000],
    H3:["홍원 [H사] 상급 환","경상으로 회복합니다 (최대 체력의 75%).",8000000]
  };
  const products={
    ...pills,
    K:["K사 회복 앰플","전투 중 턴을 소모하지 않고 살아 있는 아군을 최대 체력으로 회복합니다. 전투 밖에서도 사용 가능하며 대상마다 평생 3회까지 투여합니다."],
    T:["T사 시간제압장치","일반 적의 행동을 한 턴 멈춥니다. 1급 이상과 특수 적은 행동하지만 해당 턴 합 기본 위력 −4, 코인 위력 −1, 공격 피해 40% 감소를 받습니다. 조율자의 충격파는 시간제압할 수 없습니다.",5000000],
    W:["W사 긴급워프장치","즉시 전원 철수합니다. 의뢰 보상과 실패 정산 모두 없으며 사용한 물품은 돌아오지 않습니다.",9000000]
  };
  const catalog=[
    ["bow","활","화살",2],["crossbow","석궁","화살",2],["javelin","투창",null,0],
    ["dart","표창","표창",0],["star","수리검","수리검",0]
  ];
  function weapons(list,factory){
    return ["n15","m12","s15"].flatMap((ref,tier)=>{
      const peer=list.find(g=>g.id===ref);
      return catalog.map(([id,name,ammo,v])=>{
        const label=["양산","정식","상급"][tier]+" "+name;
        const g=factory("range-"+id+"-"+tier,tier,"비연 공방",label,"gun",{v,range:id,quality:tier,formName:name},peer.power,Math.round(peer.price*1.1));
        return {...g,attack:peer.attack,bonus:{...peer.bonus,tec:(peer.bonus.tec||0)+tier+1},
          projectile:ammo,ammoKey:ammo&&ammo+tier,ranged:true};
      });
    });
  }
  function supplies(s,items){
    return [...new Map(items.filter(g=>g.projectile).map(g=>[g.ammoKey,g])).values()].map(g=>supply(s,g)).join("");
  }
  async function observe(ctx){
    if(!count(S,"W"))return mgAbno(ctx);
    const out=await observeAbnormality(ctx);
    if(!out.combatEntry){
      for(const f of out.fxOut?.lakeSleepers||[])if(S.fixers.includes(f))await wellcheersVoyage(f);
      return out;
    }
    try{
      const result=await runPreviewAbnormalityCombat(out.combatEntry);
      return result?.warp?result:out.settleCombat(result);
    }finally{out.closeObservation()}
  }
  const count=(s,key)=>Math.max(0,s.wingStock?.[key]|0);
  function spend(s,key){
    if(!count(s,key))return false;
    s.wingStock[key]--;return true;
  }
  function grant(s,key,n){(s.wingStock??={})[key]=count(s,key)+n}
  const priceOf=key=>products[key]?.[2]??cost;
  // Only call for incoming attacks after mitigation, before checking for a knockout.
  function hit(s,p,damage,notes){
    const before=p.hp;
    p.hp=Math.max(0,before-damage);
    if(!(damage>0 && before>0 && before/p.max<=.18))return;
    const id=["H3","H2","H1"].find(k=>count(s,k));
    if(!id)return;
    spend(s,id);
    p.hp=id==="H1"?Math.min(10,p.max):Math.floor(p.max*(id==="H2"?.45:.75));
    notes.push(esc(p.name)+" · "+pills[id][0]+" 자동 사용 — "+(id==="H1"?"체력 "+p.hp:id==="H2"?"중상으로 회복":"경상으로 회복")+" (남은 수량 "+count(s,id)+"개)");
  }
  function buy(s,key,weapon){
    const supply=weapon?.projectile && weapon.id===key;
    const price=supply?Math.round(weapon.price*.75):priceOf(key);
    if((!supply&&!Object.hasOwn(products,key))||s.money<price)return false;
    s.money-=price;grant(s,supply?weapon.ammoKey:key,supply?10:1);return true;
  }
  const canHeal=(f,p)=>Boolean(f?.hp>0 && (f.ampouleUses||0)<3 &&
    (p?p.hp>0 && (p.hp<p.max||f.hp<f.hpMax):f.hp<f.hpMax));
  function heal(s,f,p){
    if(!canHeal(f,p)||!spend(s,"K"))return false;
    f.ampouleUses=(f.ampouleUses||0)+1;f.hp=f.hpMax;f._w=0;
    if(p){p.hp=p.shownHp=p.max;p.death=null}
    return true;
  }
  function immune(q,grade){
    return grade<=1||!!(q.hunt||q.boss||q.headUnit||q.hanaStar||q.arayaBoss||q.bloodfiend||q.abnoFoe||q.distFoe||q.previewRuins||q.kind==="특색 심사");
  }
  function panel(s){
    return '<p class="muted">사무소 공용 · 일회용</p><p>홍원 환은 치명상 상태에서 적의 공격으로 피해를 받을 때 자동으로 한 알을 사용합니다. 상급 → 중급 → 하급 순서로 사용합니다.</p><div class="list">'+
      Object.entries(products).map(([id,[title,desc]])=>`<div class="item"><div><b>${title}</b> · ${won(priceOf(id))} · 보유 ${count(s,id)}개<div class="d">${desc}</div></div><button data-wing-buy="${id}" ${s.money<priceOf(id)?"disabled":""}>구매</button></div>`).join("")+'</div><h4>앰플 투여</h4>'+
      s.fixers.map(f=>`<div class="item"><span>${esc(f.name)} · 체력 ${f.hp}/${f.hpMax} · 투여 ${f.ampouleUses||0}/3</span><button data-ampoule="${f.id}" ${!count(s,"K")||f.hp<=0||f.hp>=f.hpMax||f.ampouleUses>=3?"disabled":""}>회복</button></div>`).join("");
  }
  function supply(s,g){
    if(!g?.projectile)return "";
    const price=Math.round(g.price*.75);
    return `<div class="item"><div>${["양산","정식","상급"][g.tier]} ${g.projectile}${g.projectile==="화살"?" (활·석궁 공용)":""} · 보유 ${count(s,g.ammoKey)}발<div class="d">10발 묶음 · 최초 가격에서 25% 할인</div></div><button data-refill="${g.id}" ${s.money<price?"disabled":""}>${won(price)} · 10발 즉시 보충</button></div>`;
  }
  function controls(s,party,resist,stopped,allowResist=false){
    if(!["K","T","W"].some(k=>count(s,k)))return "";
    const targets=party.map((p,i)=>canHeal(p.f,p)?
      `<button data-wing="K" data-target="${i}">K사 앰플 · ${esc(p.name)} · ${Math.ceil(p.hp)}/${p.max} → ${p.max}</button>`:"").join("");
    return `<div style="flex:1 1 100%;display:flex;flex-wrap:wrap;gap:5px">${count(s,"K")?targets:""}${count(s,"T")?`<button data-wing="T" ${(resist&&!allowResist)||stopped?"disabled":""}>T사 · ${stopped?"시간제압 적용 중":resist?(allowResist?"시간 감속 ×"+count(s,"T"):"시간제압 면역"):"시간제압 ×"+count(s,"T")}</button>`:""}${count(s,"W")?`<button data-wing="W">W사 긴급워프 ×${count(s,"W")}</button>`:""}</div>`;
  }
  // Restore the departure state while retaining purchases consumed in the field.
  function restore(s,before){
    const stock=s.wingStock;
    const uses=new Map(s.fixers.map(f=>[f.id,f.ampouleUses||0]));
    for(const key of Object.keys(s))if(!(key in before))delete s[key];
    Object.assign(s,before,{wingStock:stock});
    for(const f of s.fixers)if(uses.get(f.id)>(f.ampouleUses||0)){
      f.ampouleUses=uses.get(f.id);f.hp=f.hpMax;f._w=0;
    }
  }
  return {cost,priceOf,hit,products,weapons,count,spend,grant,buy,heal,immune,panel,supplies,observe,controls,restore};
})();
