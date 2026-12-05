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
 const any=(c,...keys)=>keys.includes(c.k);
 const threshold=(c,k,rate)=>c.stat(k)>=c.req*rate;
 const hasFlame=c=>Boolean(c.f.ab?.flame);
 const sameActor=c=>c.prev===c.f.id;
 const atFullHp=c=>c.f.hp>=c.f.hpMax;
 const lowestKills=c=>(c.f.life?.kill||0)===Math.min(...c.team.map(f=>f.life?.kill||0));
 const byId=(c,id)=>c.team.find(f=>f.id===id);
 const signRules={
   wellcheers:c=>!c.G.purpleCount||any(c,"str","agi"),
   fairy:c=>!c.f.ab?.feast&&any(c,"str","tec"),
   toad:c=>c.team.length===1?c.k==="agi":!sameActor(c)&&c.k==="tec",
   tornmail:c=>!c.repeat&&any(c,"agi","tec"),
   twotail:c=>byId(c,c.G.owner)&&!c.G.bench.includes(c.G.owner)?c.f.id===c.G.owner&&c.k==="str":c.k==="wil",
   blackwater:c=>c.k==="wil",
   lonefairy:c=>c.k==="tec"||c.k==="str"&&c.f.hp>c.f.hpMax*.15,
   confession:c=>c.G.marked==null?c.k==="tec":c.G.marked===c.f.id&&c.k==="wil",
   scorched:c=>c.k==="agi",
   armor:c=>threshold(c,"str",.5)&&c.k==="wil",
   lantern:c=>threshold(c,"agi",.6)&&c.k==="agi",
   echo:c=>threshold(c,"wil",.6)&&c.k==="wil",
   lavaingot:c=>any(c,"tec","wil"),
   creed:c=>hasFlame(c)?c.k==="str":c.k==="wil",
   shepherd:c=>c.k===(c.G.mood>60?"agi":"tec"),
   apple:c=>!c.f.ab?.seed&&!c.G.out.seed?.includes(c.f.id)&&any(c,"tec","wil"),
   frozenbible:c=>c.k==="wil",
   bari:c=>c.k===["str","agi","wil"][c.G.flowers.length],
   ichthys:c=>c.k===(c.G.sac?"str":"tec"),
   freischutz:c=>threshold(c,"agi",.7)&&c.k==="agi",
   porccubus:c=>threshold(c,"tec",.7)&&any(c,"str","tec"),
   redshoes:c=>threshold(c,"tec",.7)&&c.k==="tec",
   grudgeshooter:c=>c.k===(c.G.pendantFor===c.f.id?"wil":"tec"),
   greenboots:c=>c.G.boots==null?c.k==="agi":c.k==="tec"&&c.G.boots!==c.f.id,
   biik:c=>c.team.length===1?c.k==="wil":(!c.G.pair||c.G.pair.includes(c.f.id)&&!sameActor(c)),
   skel:c=>any(c,"str","wil"),
   erlking:c=>c.k==="wil"&&(c.team.length===1||c.G.child!==c.f.id),
   knight:c=>!c.f.ab?.bless&&c.k==="wil",
   littlered:c=>!c.f.ab?.metWolf&&any(c,"agi","wil"),
   moth:c=>c.k===(c.G.embers?"agi":"tec"),
   spiral:c=>c.team.length===1?c.k==="tec":c.k==="wil"&&c.G.sign?.f!==c.f.id,
   brokenlance:c=>c.G.protege!==c.f.id&&c.f.hp>=c.f.hpMax*.7&&c.k==="wil",
   onegram:c=>threshold(c,"tec",.6)&&c.k==="tec",
   bluereception:c=>c.team.length===1?c.k==="wil":c.G.target!==c.f.id&&c.k==="tec",
   ashfly:c=>c.k===(c.G.ash?"str":"wil"),
   dosan:c=>lowestKills(c)&&any(c,"str","wil"),
   bloodtear:c=>c.k==="wil"&&(c.G.child==null||c.G.child===c.f.id),
   jade:c=>c.k===(c.G.dream?"wil":"tec"),
   nails:c=>c.G.nail===0?c.f.grade===Math.min(...c.team.map(f=>f.grade)):c.G.nail===1?c.k===c.G.order:c.G.nail===3?c.level==="최고":true,
   orchestra:c=>c.k==="agi",
   bluestar:c=>c.k==="wil"&&threshold(c,"wil",.8)&&threshold(c,"agi",.6),
   nothing:c=>threshold(c,"agi",.7)&&any(c,"str","wil"),
   sun:c=>c.k==="wil"||!c.armored&&c.k==="tec",
   eternity:c=>c.G.bearer!==c.f.id&&any(c,"tec","wil"),
   "ruin-icequeen":c=>c.k===(c.G.frozen==null?"wil":"str"),
   "ruin-laetitia":c=>any(c,"tec","wil"),
   "ruin-schaden":c=>any(c,"agi","wil"),
   "ruin-singmachine":c=>!threshold(c,"str",1.3)&&threshold(c,"tec",.6)&&any(c,"tec","wil"),
   "ruin-snowapple":c=>any(c,"agi","str"),
   "ruin-alriune":c=>any(c,"wil","str"),
   "ruin-queenbee":c=>any(c,"tec","agi"),
   "ruin-refraction":c=>any(c,"agi","tec"),
   "ruin-badwolf":c=>c.k===(c.G.swallowed?.length?"str":"agi"),
   "ruin-witchhat":c=>c.k===(c.G.exitAligned?"agi":"tec"),
   "ruin-labyrinthos":c=>c.k===(c.G.thread?"wil":"tec"),
   "ruin-cyclopsvillage":c=>c.team.length===1||c.G.target===c.f.id?c.k==="wil":c.k==="tec",
   "ruin-censored":c=>threshold(c,"wil",.8)&&c.k==="wil",
   "ruin-meltinglove":c=>c.G.marked==null?c.k==="wil":c.G.marked===c.f.id&&c.k==="tec",
   "ruin-smilingmountain":c=>atFullHp(c)&&any(c,"str","tec"),
   "ruin-nineheads":c=>c.k==="tec",
   "ruin-hiddenvortex":c=>c.k===(c.G.turn%2?"str":"agi"),
   "ruin-typhondragon":c=>c.k===(c.G.turn%2?"agi":"wil")
 };
 const turnRules={
   toad:c=>c.team.length===1||!sameActor(c),
   tornmail:c=>!c.repeat,
   lonefairy:c=>c.f.hp>c.f.hpMax*.15,
   pbird:c=>c.f.mp>=c.f.mpMax*.25,
   armor:c=>threshold(c,"str",.5),
   lantern:c=>threshold(c,"agi",.6),
   echo:c=>threshold(c,"wil",.6),
   greenboots:c=>c.G.boots!=null||threshold(c,"agi",.6),
   creed:signRules.creed,
   flyingfish:c=>!c.repeat,
   bari:signRules.bari,
   freischutz:c=>threshold(c,"agi",.7),
   redshoes:c=>threshold(c,"tec",.7),
   grudgeshooter:signRules.grudgeshooter,
   biik:c=>c.team.length===1||!sameActor(c),
   skel:c=>c.k!=="agi",
   bluereception:signRules.bluereception,
   orchestra:c=>c.k!=="tec",
   bluestar:c=>threshold(c,"wil",.8)&&threshold(c,"agi",.6),
   "ruin-schaden":signRules["ruin-schaden"],
   "ruin-alriune":c=>c.k!=="tec",
   "ruin-refraction":c=>c.G.turn<4&&c.k!=="str",
   "ruin-witchhat":signRules["ruin-witchhat"],
   "ruin-labyrinthos":signRules["ruin-labyrinthos"],
   "ruin-cyclopsvillage":c=>c.k!=="str",
   "ruin-meltinglove":c=>!(c.G.marked===c.f.id&&c.k==="wil"),
   "ruin-smilingmountain":atFullHp,
   "ruin-badwolf":c=>c.f.ab?.metRedRidingHood!==c.day,
   "ruin-nineheads":c=>c.k!=="str",
   "ruin-hiddenvortex":signRules["ruin-hiddenvortex"],
   "ruin-typhondragon":signRules["ruin-typhondragon"]
 };
 function configuredDamage(id,note){
   if(id==="ruin-laetitia")return {hp:0,mp:0};
   const hp=note.match(/체력(?:·정신력 각)? (\d+)%/);
   const mp=note.match(/정신력(?: 각)? (\d+)%/);
   return {hp:hp?Number(hp[1]):0,mp:mp?Number(mp[1]):0};
 }
 for(const [id,d] of Object.entries(PreviewAbnoData)){
   if(rules[id])continue;
   const sign=signRules[id];
   if(!sign)throw new Error("Missing management rule: "+id);
   const note=d["작업 징후를 놓쳤을 때"];
   rules[id]={ok:c=>(turnRules[id]?.(c)??true)&&(!c.sign||sign(c)),...configuredDamage(id,note),
     teamDamage:note.includes("전원"),note};
 }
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
 function applyWorkState(c,valid,out){
   const {id,G,f,k,prev,team,day}=c;
   switch(id){
     case "fairy":
       if(valid&&any(c,"str","tec")&&!f.ab?.feast){
         (f.ab||={}).feast=day+1;
         f.hp=Math.min(f.hpMax,f.hp+Math.floor(f.hpMax*.15));
         if(team.length===1)out.finish=true;
       }
       break;
     case "toad":
       if(!valid)G.tongue=Math.min(3,(G.tongue||0)+1);
       if(!valid&&!c.sign)damage(f,0,5);
       break;
     case "tornmail":
       if(valid&&k==="tec"){G.sortedLetters=(G.sortedLetters||0)+1;out.finish=G.sortedLetters>=3;}
       if(!valid&&!c.sign&&c.repeat)damage(f,0,8);
       break;
     case "twotail":
       if(valid&&G.owner==null){G.owner=f.id;heal(f,10);}
       if(G.owner!=null){
         G.ownerAway=f.id===G.owner?0:(G.ownerAway||0)+1;
         if(G.ownerAway===2){const owner=byId(c,G.owner);if(owner)damage(owner,0,10);out.extraFailure=true;}
       }
       break;
     case "confession":
       if(valid&&G.marked==null){G.marked=f.id;G.out.mark=f.id;}
       break;
     case "armor":
       if(valid&&k==="wil"){
         f.ab||={};f.ab.flame={lv:Math.min(3,(f.ab.flame?.lv||0)+1)};
       }
       break;
     case "lantern":
       if(!valid)G.ctr=0;
       else if(k==="agi"){G.lanternSuccess=(G.lanternSuccess||0)+1;out.finish=G.lanternSuccess>=2;}
       break;
     case "lavaingot":
       G.heatCount=Math.min(3,Math.max(0,(G.heatCount||0)+(k==="str"||!valid?1:k==="tec"?-1:0)));
       if(G.heatCount===3)G.ctr=0;
       break;
     case "frozenbible": {
       const old=G.frost[f.id]||0;
       G.frost[f.id]=Math.max(0,old+(k!=="wil"||!valid&&c.sign?1:valid?-1:0));
       if(G.frost[f.id]>=3){
         if(!G.bench.includes(f.id))G.bench.push(f.id);
         f.unavailUntil=Math.max(f.unavailUntil||0,day+1);
       }
       if(team.every(member=>G.bench.includes(member.id)))G.ctr=0;
       break;
     }
     case "bari":
       if(valid){
         G.flowers.push(k);
         if(G.flowers.length===3){
           for(const x of team)x.hp=Math.min(x.hpMax,x.hp+Math.floor(x.hpMax*.25));
           f.unavailUntil=Math.max(f.unavailUntil||0,day+3);
           out.finish=true;
         }
       }else if(k!==["str","agi","wil"][G.flowers.length])G.flowers.length=0;
       break;
     case "ichthys":
       G.sac=Math.max(0,Math.min(3,(G.sac||0)+(!valid?1:k==="str"?-1:0)));
       if(G.sac>=3)G.ctr=0;
       break;
     case "porccubus":
       if(valid&&any(c,"str","tec")){
         G.ctr=Math.min(G.max,G.ctr+1);
         (f.ab||={}).prick={n:3};
       }
       break;
     case "echo":
       if(valid&&k==="wil"&&G.echoTarget===f.id&&f.ab?.echo!=null)f.ab.echo=Math.min(f.ab.echo,day);
       break;
     case "greenboots":
       if(G.boots==null&&!threshold(c,"agi",.6)){
         G.boots=f.id;
         G.bench.push(f.id);
       }else if(valid&&k==="tec"&&G.boots!=null&&G.boots!==f.id){
         G.bench=G.bench.filter(id=>id!==G.boots);
         G.boots=null;
       }
       break;
     case "grudgeshooter":
       if(valid&&k==="tec")G.pendantFor=f.id;
       else if(valid&&k==="wil"){G.pendant=true;out.finish=true;}
       else if(!valid&&!c.sign)damage(f,20);
       break;
     case "biik":
       if(valid&&!G.pair&&team.length>1)G.pair=[f.id,team.find(x=>x!==f).id];
       if(valid&&G.pair?.includes(f.id)&&G.pair.includes(prev)&&prev!==f.id)out.bonusGain=Math.round(c.gain*.5);
       break;
     case "moth":
       G.embers=Math.max(0,(G.embers||0)+(!valid?1:k==="agi"?-1:0));
       break;
     case "spiral":
       G.gaze[f.id]=(G.gaze[f.id]||0)+(!valid?1:0);
       break;
     case "brokenlance":
       if(valid&&G.protege==null)G.protege=f.id;
       break;
     case "onegram":
       if(!valid&&!c.sign)damage(f,8);
       break;
     case "bluereception":
       if(valid&&team.length===1&&k==="wil")out.finish=true;
       break;
     case "ashfly":
       G.ash=Math.max(0,(G.ash||0)+(!valid?1:k==="str"?-1:0));
       break;
     case "dosan": {
       const rate=Math.min(15,f.life?.kill||0);
       if(!(valid&&lowestKills(c))&&!(c.sign&&!valid))damage(f,rate);
       break;
     }
     case "bloodtear":
       if(valid&&G.child==null){G.child=f.id;G.out.kin=f.id;}
       break;
     case "jade":
       G.dream=Math.max(0,(G.dream||0)+(!valid&&c.sign?1:valid?(k==="wil"?-1:1):0));
       break;
     case "ruin-icequeen":
       if(!valid){G.kisses[f.id]=(G.kisses[f.id]||0)+1;if(G.kisses[f.id]===1)damage(f,0,10);else G.frozen=f.id;}
       if(valid&&k==="str"&&G.frozen!==f.id)G.frozen=null;
       break;
     case "ruin-laetitia":
       if(any(c,"str","agi")||!valid&&c.sign){
         if(f.ab?.giftMark)damage(f,10);
         (f.ab||={}).giftMark=true;
       }
       if(valid&&k==="tec"&&f.ab)delete f.ab.giftMark;
       break;
     case "ruin-queenbee":
       if(!valid)G.spores[f.id]=Math.min(2,(G.spores[f.id]||0)+1);
       break;
     case "ruin-badwolf":
       if(!valid){if(!G.swallowed.includes(f.id))G.swallowed.push(f.id);}
       else if(k==="str")G.swallowed.length=0;
       break;
     case "ruin-witchhat":
       if(valid&&k==="tec")G.exitAligned=true;
       else if(valid&&k==="agi")out.finish=true;
       else if(!valid)G.lostWorker=f.id;
       break;
     case "ruin-labyrinthos":
       if(valid&&k==="tec")G.thread=true;
       else if(valid&&k==="wil")out.finish=true;
       else if(!valid&&k!==(G.thread?"wil":"tec"))G.lostWorker=f.id;
       break;
     case "ruin-meltinglove":
       if(G.marked===f.id)heal(f,10);
       if(valid&&k!=="wil"&&G.marked==null)G.marked=f.id;
       if(!valid&&c.sign||G.marked!=null&&(G.marked===prev&&f.id!==prev&&!(valid&&k==="wil")||G.marked===f.id&&prev!=null&&prev!==f.id))G.infection[f.id]=(G.infection[f.id]||0)+1;
       if(G.infection[f.id]>=2&&!G.bench.includes(f.id))G.bench.push(f.id);
       break;
     case "ruin-hiddenvortex":
       G.streak=valid?(G.streak||0)+1:0;
       out.finish=G.streak>=2;
       break;
   }
 }
 function fatalWork(c){
   const {id,f,k,prev,passed}=c;
   if(id==="armor"&&!threshold(c,"str",.5))return "근력이 부족해 갑옷의 검에 베였다";
   if(id==="porccubus"&&passed&&!threshold(c,"tec",.7))return "쾌감을 견디지 못했다";
   if(id==="lonefairy"&&f.hp<=f.hpMax*.15)return "요정에게 잡아먹혔다";
   if(id==="nothing"&&(!passed||!threshold(c,"agi",.7)))return "가죽을 빼앗겼다";
   if(id==="spiderbud"&&(k==="agi"||c.stat("tec")<c.req*.5))return "새끼 거미를 밟아 고치가 되었다";
   if(id==="teddy"&&prev===f.id)return "인형에게 질식했다";
   return "";
 }
 function step(c){
 const {id,G,f,k,prev,team,sign,passed}=c,r=rules[id];
 let valid=Boolean(passed&&r.ok(c)),force=false;
 const fatal=fatalWork(c);
 const out={finish:false,extraFailure:false,bonusGain:0};
 if(id==="wall"&&c.stat("tec")<c.req*.5){f.mp=0;valid=false;}
 if(id==="stitchbear"&&G.repair==null)G.repair=f.id;
 if(fatal)valid=false;
 if(sign&&!valid)for(const target of r.teamDamage?team:[f])damage(target,r.hp,r.mp);
 if(id==="headlessmantis"&&["str","wil"].includes(k))damage(f,40,0);
 if(id==="carousel"&&!c.protectedByArmor)damage(f,5,0);
 applyWorkState(c,valid,out);
 if(!valid||out.extraFailure)G.ctr=Math.max(0,G.ctr-1);
 else{
 G.successes=(G.successes||0)+1;G.mood=Math.min(id==="apple"?105:100,G.mood+c.gain+out.bonusGain);
 if(id==="oldlady"&&prev===f.id&&k==="tec")G.ctr=Math.min(G.max,G.ctr+1);
 if(id==="onesin")heal(f,k==="wil"&&f.mp<=f.mpMax*.5?20:k==="tec"?10:0);
 }
 if(out.finish)G.mood=100;
 else if(["bari","tornmail","lantern","ruin-witchhat","ruin-labyrinthos","ruin-hiddenvortex"].includes(id))G.mood=Math.min(99,G.mood);
 if(r.need){const finish=(G.successes||0)>=r.need;G.mood=finish?100:Math.min(99,G.mood);if(finish&&id==="onesin")team.forEach(x=>heal(x,10));}
 if(id==="teddy"&&team.length===1&&valid)force=true;
 return {valid,fatal,force};
 }
 function ruinsCue(a,G){
   if(a.id==="ruin-meltinglove"&&G.turn===0)return "";
   const phase=G.turn%2;
   if(a.id==="ruin-hiddenvortex")return phase?"물이 거꾸로 솟구친다.":"발밑의 물이 사라진다.";
   if(a.id==="ruin-typhondragon")return phase?"뱀 머리들이 울고 열기가 밀려든다.":"검은 날개가 접히고 바람이 빨려 들어간다.";
   return a.look;
 }
 function ruinsFailure(a,G,team,worker){
   switch(a.id){
     case "ruin-hiddenvortex":
       G.missing=[worker.id];
       team.forEach(f=>damage(f,15));
       break;
     case "ruin-typhondragon":team.forEach(f=>damage(f,25,25));break;
     case "ruin-cyclopsvillage":damage(worker,40);break;
     case "ruin-labyrinthos":G.missing=[worker.id];break;
     case "ruin-icequeen":if(G.frozen!=null)G.missing=[G.frozen];break;
   }
 }
 function drinkSoda(G,f,kind){
   if(kind==="포도"&&(G.purpleCount=(G.purpleCount||0)+1)>1){
     if(!G.bench.includes(f.id))G.bench.push(f.id);
     (G.out.lakeSleepers||=[]).push(f);
     return {sleep:true};
   }
   const hp=Math.min(f.hpMax-f.hp,Math.floor(f.hpMax*(kind==="체리"?.15:kind==="포도"?.08:0)));
   const mp=Math.min(f.mpMax-f.mp,Math.floor(f.mpMax*(kind==="오리지널"?.15:kind==="포도"?.08:0)));
   f.hp+=hp;f.mp+=mp;
   return {hp,mp,sleep:false};
 }
 return Object.freeze({rules,choices,damage,fatalWork,step,ruinsCue,ruinsFailure,drinkSoda});
})();

function abnoFatalWarning(text="이 선택을 잘못 고르면 누군가가 죽거나 사라질 수도 있다."){
  return `<b class="abno-fatal-warning" style="display:block;color:#ff6b6b;margin-top:4px">${text}</b>`;
}
