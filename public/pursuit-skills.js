// Pursuit battles use their own coin counts, independent of ordinary weapon caps.
const PursuitSkills=(()=>{
  const cards={
    K:["혈청 K",3,13,3,.74,"약공 · 녹색 혈청 · 사용 시 체력 30 회복"],
    R:["혈청 R",4,14,3,1,"보통 · 주황 혈청 · 합 승리 시 남은 코인당 피해 +4"],
    W:["혈청 W",5,14,3,1.18,"강공 · 푸른 혈청 · 합 승리 시 남은 코인당 방어 무시 피해 +5"],
    rip:["찢기",3,13,4,1,"보통 · 모든 혈청 재충전 중"],
    fairy:["요정",3,14,3,.74,"약공 · 가드 시 피해 2배"],
    lock:["자물쇠",4,15,3,1,"보통 · 합 승리 시 남은 코인당 피해 +1 및 고유 기술 1턴 잠금"],
    pillar:["기둥",5,15,3,1.18,"강공 · 합 상대 코인 −1(최소 1) · 명중 시 체력 피해 감소율만큼 방어 무시 피해(최대 20)"],
    shock:["충격파",1,50,0,0,"직접 피해 없음 · 명중 시 부상 2단계 악화(최대 치명상)"]
  };
  const serum=["R","W","K"],schedule=["fairy","lock","pillar","fairy","lock","shock"];
  function plan(profile,turn,ready={}){
    const id=profile.unit==="claw"?serum.find(k=>(ready[k]||0)<=turn)||"rip":schedule[(turn-1)%schedule.length];
    const [n,coins,base,cp,mul,hint]=cards[id];
    return {id,n,coins,base:id==="shock"?50:base+profile.base,cp:id==="shock"?0:cp+profile.coin,mul,hint,def:false,heavy:coins===5};
  }
  function use(foe,skill,turn,notes){
    if(!serum.includes(skill.id))return;
    (foe.ready??={})[skill.id]=turn+4;
    if(skill.id==="K"){
      const heal=Math.min(30,foe.max-foe.hp);
      foe.hp+=heal;foe.shownHp=foe.hp;
      notes.push("혈청 K · 체력 +"+heal);
    }
  }
  const status=(foe,turn)=>["K","R","W"].map(k=>k+" "+((foe.ready?.[k]||0)>turn?(foe.ready[k]-turn)+"턴":"준비")).join(" · ");
  const lockTurns=(p,turn)=>Math.max(0,(p.lockUntil||0)-turn+1);
  function bonus(id,clash,left,p,turn,notes){
    if(!clash)return 0;
    if(id==="lock"){
      p.lockUntil=turn+left;
      notes.push("자물쇠 · 피해 +"+left+" · 고유 기술 "+left+"턴 잠금");
      return left;
    }
    if(id==="R"){notes.push("혈청 R · 피해 +"+left*4);return left*4;}
    return 0;
  }
  function pierce(id,clash,left,reduction){
    if(id==="W"&&clash)return left*5;
    if(id==="pillar")return Math.min(20,Math.max(0,Math.round(100*reduction)));
    return 0;
  }
  function shock(p,stage,steps=2){
    const target=Math.min(3,stage+steps);
    p.hp=Math.min(p.hp,Math.max(1,Math.floor(p.max*(target===1?.75:target===2?.45:.18))));
  }
  const pillar=coins=>Math.max(1,coins-1);
  // Apply once per damage channel, before shields. Never reduce a stack count.
  function resist(armor,direct,keyword,notes){
    const d=Math.min(armor.direct,Math.max(0,direct));
    const k=Math.min(armor.keyword,Math.max(0,keyword));
    if(d||k)notes.push(armor.name+" · "+[d&&"직접 피해 −"+d,k&&"키워드 피해 −"+k].filter(Boolean).join(" · "));
    return Math.max(0,direct-d)+Math.max(0,keyword-k);
  }
  return {resist,plan,use,status,lockTurns,bonus,pierce,pillar,shock};
})();
