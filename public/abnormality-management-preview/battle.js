"use strict";
// Only states explicitly handed off by the management encounter affect these battles.
const PreviewRuinsCombat=(()=>{
  const signs={
    "ruin-queenbee":{card:7,cue:"일벌이 포자를 털어 내려고 한다."},
    "ruin-badwolf":{card:7,cue:"늑대가 숨을 깊게 들이마신다."},
    "ruin-meltinglove":{card:6,cue:"점액이 동료에게 번지려 한다."}
  };
  function prepare(id,G,team){
    if(id==="ruin-queenbee")return {
      blocked:[],spores:Object.fromEntries(team.map(f=>[f.id,Math.min(2,(G.spores[f.id]||0)+1)])),fallen:new Set()
    };
    if(id==="ruin-badwolf")return {blocked:G.swallowed.slice()};
    if(id==="ruin-meltinglove")return {blocked:G.bench.slice(),infection:{...G.infection}};
    return undefined;
  }
  function respond(id,state,me,party){
    if(state.responded)return false;
    state.responded=true;
    if(id==="ruin-queenbee")state.spores[me.f.id]=Math.max(0,(state.spores[me.f.id]||0)-1);
    if(id==="ruin-badwolf")state.blocked.shift();
    if(id==="ruin-meltinglove")for(const p of party){
      const n=state.infection[p.f.id]||0;
      if(n<2)state.infection[p.f.id]=Math.max(0,n-1);
    }
    return true;
  }
  function turnEnd(id,state,foe,party,active,turn,notes){
    if(turn%3===2&&!state.responded){
      if(id==="ruin-queenbee")for(const p of party){
        if(p.hp>0)state.spores[p.f.id]=Math.min(2,(state.spores[p.f.id]||0)+1);
      }
      if(id==="ruin-badwolf"&&active?.hp>0)active.hp=Math.max(0,active.hp-Math.floor(active.max*.20));
      if(id==="ruin-meltinglove")for(const p of party){
        if(p.hp<=0)continue;
        const n=state.infection[p.f.id]||0;
        if(n>=2)continue;
        state.infection[p.f.id]=n+1;
        if(n+1===2){
          if(!state.blocked.includes(p.f.id))state.blocked.push(p.f.id);
          p.hp=0;
        }
      }
    }
    state.responded=false;
    if(id!=="ruin-queenbee")return;
    for(const p of party){
      const count=state.spores[p.f.id]||0;
      if(p.hp>0&&count){
        p.hp=Math.max(0,p.hp-Math.floor(p.max*count*.05));
        if(p.hp===0)p.death="spores";
        notes.push(`포자 — ${esc(p.name)} 체력 -${count*5}%`);
      }
      if(p.death&&!state.fallen.has(p.f.id)){
        state.fallen.add(p.f.id);
        if(foe.hp>0)foe.hp=Math.min(foe.max,foe.hp+Math.floor(foe.max*.2));
      }
    }
  }
  return Object.freeze({sign:id=>signs[id],prepare,respond,turnEnd});
})();

function previewAbnoClashSkill(skill,selected,required){
  return selected===required&&(required===0||required===6)?{...skill,base:skill.base-3}:skill;
}

// Management passes an entry request. Combat constructs its own request and lineup.
function runPreviewAbnormalityCombat(entry){
  const {kind,a,shown,q,team,idx,total,lead,victim,pendant,tongue,embers}=entry;
  if(kind==="ruins")return mgCombat({q,team,idx,total});
  if(kind==="boots"){
    const name=`초록 장화를 신은 ${victim.name}`;
    return mgCombat({q:{...q,goal:"제압",attrs:["str"],foe:name,abnoFoe:{...a,n:name}},
      team:team.filter(f=>f!==victim),idx,total});
  }
  if(kind==="possessed"){
    const name=`빨간 구두를 신은 ${victim.name}`;
    const impostor={...a,n:name,possessed:true,cards:[
      {n:"붉은 도끼",a:5,b:12},{n:"멈추지 않는 스텝",a:5,b:10},{n:"회전",a:4,b:8,def:true}
    ],hp:1.1};
    return mgCombat({q:{...q,goal:"제압",attrs:["str"],foe:name,abnoFoe:impostor},
      team:team.filter(f=>f!==victim),idx,total});
  }
  let opponent=a;
  if(pendant){
    opponent={...opponent,cards:a.cards.map(c=>({...c,b:Math.max(c.a+1,c.b-2)}))};
    toast("펜던트를 떠올린 사수의 흉탄이 흔들린다 · 위력 약화");
  }
  if(a.rule==="tongue"&&tongue){
    opponent={...opponent,cards:opponent.cards.map(c=>/눈알/.test(c.n)?{...c,b:c.b+tongue*2}:c)};
    toast(`혀에 ${tongue}번 맞았다 — 눈알 던지기 위력 +${tongue*2}`);
  }
  if(a.rule==="ember")opponent={...opponent,emberStart:Math.max(1,embers)};
  if(a.rule2==="ranged")toast("총잡이가 멀리서 꽃을 겨눈다. 흰 털을 밟지 않고 싸운다");
  return mgCombat({q:{...q,goal:a.kill?"사살":"제압",attrs:["str"],foe:shown,abnoFoe:opponent},
    team:lead?[lead,...team.filter(f=>f!==lead)]:team,idx,total});
}
