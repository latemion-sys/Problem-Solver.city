// The announced card, including its locks, stays fixed across swaps and menu refreshes.
const Head983=(()=>{
  const profiles={
    claw:{...Araya.profiles.claw,hp:515,power:42},
    arbiter:{...Araya.profiles.arbiter,hp:1290,power:58}
  };
  const cards={
    rip:["찢기",3,16,4,.82,"약공"],
    tear:["강한 찢기",4,17,3,1.05,"보통 공격"],
    K:["혈청 K",2,16,3,0,"수비 · 체력 45와 정신력 12 회복"],
    R:["혈청 R",4,18,4,1.25,"강공 · 돌진 경로의 후열 1명 타격"],
    W:["혈청 W",5,18,4,1.32,"고유 기술 · 차원 이동으로 후열 전체 타격"],
    fairy:["요정",3,19,3,.84,"가드 피해 2배 · 요정 +5 · 10 이상이면 중첩의 2배 고정 피해 후 절반 유지 · 다음 코인 위력 −2"],
    lock:["자물쇠",4,19,3,1,"이번 턴 무작위 행동 2개 봉쇄"],
    pillar:["기둥",5,19,3,1.2,"상대 코인을 1개만 남김"],
    shock:["충격파",1,50,0,0,"⚠ 명중 시 즉사 · H사 환 또는 투여 가능한 K사 앰플 1개 자동 사용"]
  };
  function plan(unit,t,foe,target,allies){
    const ready=k=>(foe.ready[k]||0)<=t, low=foe.hp<=foe.max*.55;
    let id;
    if(unit==="claw"){
      id=low&&ready("K")?"K":ready("W")&&(low||allies>1||t>2)?"W":ready("R")?"R":target.hp<target.max*.4||t%4===0?"tear":"rip";
    }else{
      id=t>=4&&ready("shock")&&(low||t>=6)?"shock":
        ready("fairy")&&(!target.fairy||target.fairy>=5)?"fairy":
        ready("pillar")&&(low||t%3===0)?"pillar":ready("lock")?"lock":"fairy";
    }
    let [n,coins,base,cp,mul,hint]=cards[id];
    const locked=[];
    if(id==="lock"){
      const pool=[0,1,2,3,4]; // Four hand positions and the signature slot
      while(locked.length<2)locked.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
      hint+=" · "+locked.map(k=>k===4?"고유 기술":(k+1)+"번 카드").join(" / ");
    }
    const pierce=({fairy:6,lock:9,pillar:14})[id]||0;
    if(pierce)hint+=" · 방어 무시 +"+pierce;
    return {id,n,coins,base,cp,mul,hint,locked,pierce,danger:id==="shock",def:id==="K",heavy:id==="R"||id==="W"||id==="pillar"};
  }
  function use(foe,skill,t,p,notes){
    const id=skill.id;
    foe.ready[id]=t+({K:4,W:4,R:4,shock:6,fairy:3,lock:2,pillar:3}[id]||1);
    if(id==="K"){
      const heal=Math.min(45,foe.max-foe.hp);
      foe.hp+=heal;foe.shownHp=foe.hp;
      foe.headSpirit=Math.min(45,(foe.headSpirit||0)+12);
      notes.push("혈청 K · 체력 +"+heal+" · 정신력 +12");
    }
    if(id==="fairy"){
      p.fairy=(p.fairy||0)+5;
      if(p.fairy>=10){
        const damage=p.fairy*2;
        p.hp=Math.max(0,p.hp-damage);p.fairy=Math.floor(p.fairy/2);
        p.fairyPenalty=true;
        notes.push("요정 · 고정 피해 "+damage+" · 다음 코인 위력 −2");
      }
      notes.push("요정 "+p.fairy+"중첩");
    }
  }
  function shock(s,p,notes){
    const pill=["H1","H2","H3"].find(k=>WingShop.count(s,k));
    if(pill){
      WingShop.spend(s,pill);
      p.hp=pill==="H1"?10:Math.floor(p.max*(pill==="H2"?.45:.75));
      notes.push(WingShop.products[pill][0]+" 자동 소모 · 체력 "+p.hp);
    }else if((p.f.ampouleUses||0)<3&&WingShop.spend(s,"K")){
      p.f.ampouleUses=(p.f.ampouleUses||0)+1;p.hp=p.max;p.f.hp=p.f.hpMax;p.f._w=0;
      notes.push("K사 앰플 자동 소모 · 완전 회복");
    }else{p.hp=0;notes.push("충격파 · 즉사");}
    p.shownHp=p.hp;
  }
  return {profiles,plan,use,shock};
})();
