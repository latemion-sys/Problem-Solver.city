"use strict";
// 실험판: 통제는 기존 전투 계산에 접근하지 않는다. 개별 구현이 없는 개체는 이전 판정을 사용한다.
const PreviewManagement=(()=>{
 const rules={
 onesin:{cue:"해골이 고개를 숙인다.",ok:c=>["tec","wil"].includes(c.k),mp:3,need:3},
 donttouch:{cue:"버튼이 빛나며 도움 요청 문구가 떠오른다.",ok:c=>c.k==="wil",mp:10,need:2},
 oldlady:{cue:"노파가 이야기를 멈춘다.",ok:c=>(c.prev==null||c.prev===c.f.id)&&(!c.sign||c.k==="tec"),mp:8},
 wall:{cue:"등 뒤에서 이름을 부르는 소리가 난다.",ok:c=>["str","wil"].includes(c.k)&&c.stat("tec")>=c.req*.5,mp:10},
 spiderbud:{cue:"바닥의 새끼 거미들이 몰려든다.",ok:c=>c.k!=="agi"&&c.stat("tec")>=c.req*.5&&(!c.sign||["str","tec"].includes(c.k)),hp:10},
 headlessmantis:{cue:"사마귀가 낫다리를 높이 든다.",ok:c=>["agi","tec"].includes(c.k),hp:15},
 carousel:{cue:"목마가 흔들리며 가시가 바깥쪽으로 향한다.",ok:c=>c.k!=="agi"&&(!c.sign||c.k==="wil"||c.k==="str"&&c.armored),hp:10},
 flyingfish:{cue:"날치의 비늘이 번쩍인다.",ok:c=>!c.repeat,hp:8},
 teddy:{cue:"곰 인형이 두 팔을 벌린다.",ok:c=>c.prev!==c.f.id,hp:10},
 stitchbear:{cue:"인형의 벌어진 솔기에서 솜이 흘러나온다.",ok:c=>(c.G.repair==null||c.G.repair===c.f.id)&&(!c.sign||c.k==="tec"),hp:10},
 mothwedding:{cue:"나방들이 마른 날개를 비빈다.",ok:c=>c.stat("str")<=c.req*1.5&&(!c.sign||c.k==="wil"),mp:10},
 pbird:{cue:"작은 새가 횃대에서 내려온다.",ok:c=>c.f.mp>=c.f.mpMax*.25&&(!c.sign||c.k==="agi"),hp:5}
 };
 const choices={
 onesin:[["숨겨 둔 잘못을 고백한다","wil"],["고개를 숙이고 철수한다","retreat"]],
 donttouch:[["손을 등 뒤로 모은 채 기다린다","wil"],["버튼을 누른다","press"]],
 oldlady:[["이야기를 듣던 사람이 다시 앉는다","tec"],["의자를 비워 두고 철수한다","retreat"]],
 wall:[["뒤에서 부르는 소리를 무시한다","wil"],["복도 입구로 물러난다","retreat"]],
 spiderbud:[["새끼 거미가 없는 바닥을 찾는다","tec"],["입구에서 물러난다","retreat"]],
 headlessmantis:[["알집을 피해 지나간다","agi"],["접근하지 않고 철수한다","retreat"]],
 stitchbear:[["수선 담당이 솜을 채운다","tec"],["인형에게 손대지 않고 철수한다","retreat"]]
 };
 function damage(f,hp=0,mp=0){f.hp=Math.max(0,f.hp-Math.floor(f.hpMax*hp/100));f.mp=Math.max(0,f.mp-Math.floor(f.mpMax*mp/100));}
 function heal(f,mp){f.mp=Math.min(f.mpMax,f.mp+Math.floor(f.mpMax*mp/100));}
 function step(c){
 const {id,G,f,k,prev,team,sign,passed}=c,r=rules[id];
 let valid=passed&&r.ok(c),fatal="",force=false;
 if(id==="wall"&&c.stat("tec")<c.req*.5){f.mp=0;valid=false;}
 if(id==="spiderbud"&&(k==="agi"||c.stat("tec")<c.req*.5))fatal="새끼 거미를 밟아 고치가 되었다";
 if(id==="teddy"&&prev===f.id)fatal="인형에게 질식했다";
 if(id==="stitchbear"&&G.repair==null)G.repair=f.id;
 if(fatal)valid=false;
 if(sign&&!valid)damage(f,r.hp,r.mp);
 if(id==="headlessmantis"&&["str","wil"].includes(k))damage(f,40,0);
 if(id==="carousel"&&!c.protectedByArmor)damage(f,5,0);
 if(!valid)G.ctr=Math.max(0,G.ctr-1);
 else{
 G.successes=(G.successes||0)+1;G.mood=Math.min(100,G.mood+c.gain);
 if(id==="oldlady"&&prev===f.id&&k==="tec")G.ctr=Math.min(G.max,G.ctr+1);
 if(id==="onesin")heal(f,k==="wil"&&f.mp<=f.mpMax*.5?20:k==="tec"?10:0);
 }
 if(r.need){const finish=(G.successes||0)>=r.need;G.mood=finish?100:Math.min(99,G.mood);if(finish&&id==="onesin")team.forEach(x=>heal(x,10));}
 if(id==="teddy"&&team.length===1&&valid)force=true;
 return {valid,fatal,force};
 }
 return Object.freeze({rules,choices,damage,step});
})();
