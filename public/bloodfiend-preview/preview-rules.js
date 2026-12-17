"use strict";

function bloodWeaponKind(kind){
  return kind!=="gun" && Object.hasOwn(WEAPON_KINDS,kind);
}
function bloodPreference(f){
  if(!bloodWeaponKind(f.bloodPreference))f.bloodPreference=pick(Object.keys(WEAPON_KINDS).filter(bloodWeaponKind));
  return f.bloodPreference;
}
function bloodPackPrice(f){
  const b=bfState(f,S.day);
  if(f.bloodOrigin || b.family==="떠돌이")return 10000;
  return Math.max(2500,10000-(b.rank-2)*1250);
}
function bloodProtection(f){
  return !f?.bloodkin||f.grade>=7 ? {bleed:0,hp:0} : f.grade>=4 ? {bleed:3,hp:.05} : {bleed:6,hp:.10};
}
function bloodWeaponUse(f,w){
  if(!w?.bloodMimic)return;
  const use=f.bloodWeaponUse||={};
  use[w.wtype]=(Number(use[w.wtype])||0)+1;
}
function bloodUltimate(f,eligible=f.grade===0){
  if(!f.bloodkin||!eligible)return null;
  const preferred=bloodPreference(f), use=f.bloodWeaponUse||{};
  const kind=Object.keys(WEAPON_KINDS).filter(bloodWeaponKind).reduce((best,k)=>(use[k]||0)>(use[best]||0)?k:best,preferred);
  return {id:"bloodUltimate",n:"라 샹그레 "+f.name,signature:[17,3,7],damage:1.9,bloodUltimate:true,kind,
    d:"적중 시 출혈 8과 혈찬 부여. 출혈 피해와 최대치가 1.5배. 출혈이 최대에 도달하면 다음 공격 피해 1.25배."};
}
function bloodFeast(target,notes){
  target.bloodFeast=true;
  keywordAdd(target,"bleed",8);
  notes.push("라 샹그레 — 출혈 +8 · 혈찬");
}
function bloodFeastDamage(target,damage,notes){
  if(!target.bloodFeastReady || damage<=0)return damage;
  target.bloodFeastReady=false;
  notes.push("혈찬 — 받는 공격 피해 1.25배");
  return Math.round(damage*1.25);
}
function startedAsBloodfiend(){
  return S.fixers.some(f=>f.bloodOrigin==="가문없는 떠돌이 혈귀") || (S.formerFixers||[]).some(f=>f.bloodOrigin==="가문없는 떠돌이 혈귀");
}
function bloodHunterPossible(q,team){
  return startedAsBloodfiend() && team.some(f=>f.bloodkin) && ["일반","호위","수색"].includes(q.kind) &&
    !q.ruins && !q.special && !q.arc && !q.boss && !q.abno && !q.distFoe && !bloodEncounterType(q) &&
    (S.bloodHunterDay==null||S.day-S.bloodHunterDay>=5);
}
async function bloodHunterFight(q,team,prior){
  const alive=team.filter(f=>!prior?.battle?.some(b=>b.f===f&&(b.hp<=0||b.death)));
  if(!alive.length)return prior;
  S.bloodHunterDay=S.day;
  const grade=clamp(q.grade+1,3,9);
  await vnPlay("핏자국을 따라",[
    ["","골목 입구에 세워 둔 손수레가 길을 막고 있었다. 우리가 돌아서자 이번에는 뒤에서 칼집 여는 소리가 났다."],
    ["혈귀 사냥꾼","의뢰 끝났나? 그럼 너희 뒤에 있는 사람한테 볼일 좀 보지."]
  ],null,null);
  const fight=await mgCombat({q:{kind:"일반",goal:"제압",grade,req:Math.max(8,Math.round(q.req*.8)),attrs:["str"],foe:"혈귀를 쫓는 해결사",client:"혈귀 사냥꾼의 매복"},team:alive,previousBattle:prior?.battle});
  const current=new Map(fight.battle.map(b=>[b.f,b]));
  for(const before of prior?.battle||[]){
    const next=current.get(before.f);
    current.set(before.f,next ? {...next,fought:next.fought||before.fought,frontline:next.frontline||before.frontline,
      usedEquippedWeapon:next.usedEquippedWeapon||before.usedEquippedWeapon,
      shinUsed:next.shinUsed||before.shinUsed,spStart:before.spStart,mangPeak:Math.max(next.mangPeak,before.mangPeak),
      peakAttackDamage:Math.max(next.peakAttackDamage,before.peakAttackDamage)} : before);
  }
  return {...prior,...fight,outcome:prior?.outcome??null,battle:[...current.values()]};
}

const TIMED_ABNO_DEBUFFS=["coatOff","echo","scorch","mark","feast","solitude","seed","erl","kin","jade","wing","giftMark"];
function abnoDebuffSnapshot(f){
  return Object.fromEntries(TIMED_ABNO_DEBUFFS.map(key=>[key,JSON.stringify(f.ab?.[key])]));
}
function trackAbnoDebuffs(f,before,day){
  const a=f.ab;
  if(!a)return;
  for(const key of TIMED_ABNO_DEBUFFS){
    if(!a[key]){if(a.debuffExpiry)delete a.debuffExpiry[key];continue;}
    if(JSON.stringify(a[key])===before[key])continue;
    (a.debuffExpiry||={})[key]=day+3;
    if(key==="coatOff")a.coatOff=day+2;
  }
}
function expireAbnoDebuffs(f,day){
  const a=f.ab;
  if(!a)return false;
  let expired=false;
  for(const key of TIMED_ABNO_DEBUFFS){
    if(!a[key]){if(a.debuffExpiry)delete a.debuffExpiry[key];continue;}
    const end=(a.debuffExpiry||={})[key] ??= Math.min(day,a.lastWorkDay||day)+3;
    if(day<end)continue;
    delete a[key];
    delete a.debuffExpiry[key];
    if(key==="scorch")delete a.scorchHigh;
    expired=true;
  }
  return expired;
}
