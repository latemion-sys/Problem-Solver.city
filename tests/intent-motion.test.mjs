import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
const src=k=>readFileSync(new URL("../public/"+k,import.meta.url),"utf8");
const {C,E,A,M,H}=runInNewContext(['ego-atelier','bloom-intent','chain-life','ego-memory','weapon-arts','sprite-motion'].map(k=>src(k+'-preview.js')).join('\n')+';({C:ChainLife,E:EgoMemory,A:BloomIntent,M:SpriteMotion,H:StandingHair})',{defaultSpec:kind=>({kind})});
test("행적별 네 가지 개화 예시, 이름과 설계 저장, 16비트 메시",()=>{
 A.samples.forEach(([body,index,kind,heart,deeds],i)=>{
   const f=C.example(index,2,body,deeds,heart,kind),k=E.art(f).intent;
   assert.equal(+k[0],i);
   assert.match(E.describe(f),/22회/);
   f.ego.name='내가 지은 이름';f.life={};
   assert.equal(E.art(JSON.parse(JSON.stringify(f))).intent,k);
   assert.equal(f.ego.name,'내가 지은 이름');
   for(const recipe of [k,'00000','39999']){
    const d=A.build(body,recipe);
    assert.ok(d.H.nv<65536&&d.H.nt<5000);
    assert.ok(d.ix.every(x=>x<d.H.nv));
    for(const attr of [d.nn,d.p0,d.dw])assert.ok(attr.every(Number.isFinite));
   }
 });
});
test("행적 변화가 같은 무기에도 반영",()=>{
 for(const body of A.supported){
 const a=C.example(4,2,body,['precision']),b=C.example(4,2,body,['rescue','escort'],'사람');
 assert.notEqual(E.art(a).intent,E.art(b).intent);
 assert.notDeepEqual(A.build(body,E.art(a).intent).p0,A.build(body,E.art(b).intent).p0);
 }
});
test("남성 단발성 짧은 7종과 여성 장발 7종만 1.5배",()=>{
 for(let i=0;i<20;i++){
 assert.equal(H.weight('남성',i),i<=6?1.5:1);
 assert.equal(H.weight('여성',i),i>=9&&i<=15?1.5:1);
 assert.equal(H.weight('무성',i),1);
 }
});
test("개화 24종과 일반 무기의 세 강도에서 팔 길이, 파지점, 연속성 검증",()=>{
 const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
 for(const id of Object.keys(E.bodies))assert.ok(M.grips[id],id);
 for(const id of [...Object.keys(M.grips),"araya","laevateinn"]){
   const base=id==="araya"?"long":id==="laevateinn"?"great":id;
   for(let tier=0;tier<3;tier++){
     let previous;
     for(let n=0;n<=300;n++){
       const p=M.pose({relic:id},base,{tier,ph:n/100});
       const m=M.mount(p.origin,p.dir);
       assert.ok(m.every(Number.isFinite));
       assert.ok(distance([m[3],m[7],m[11]],p.origin)<1e-6);
       assert.ok(distance([m[2],m[6],m[10]],p.dir)<1e-6);
       for(let j=0;j<2;j++){
         assert.ok(Math.abs(distance(p.shoulders[j],p.elbows[j])-.248)<1e-5,id);
         assert.ok(Math.abs(distance(p.hands[j],p.elbows[j])-.268)<1e-5,id);
         if(previous)assert.ok(distance(previous.elbows[j],p.elbows[j])<.035,id);
       }
       if(M.grips[id]?.[2])assert.ok(Math.abs(distance(...p.hands)-Math.abs(M.grips[id][2]))<1e-5,id);
       previous=p;
     }
   }
 }
});
test("전투 위치가 바뀌어도 두 시점에서 상대 쪽으로 향하며 파지 간격을 보존한다",()=>{
 for(const face of [1,-1])for(const [x,y] of [[350,170],[216,88],[156,48]]){
   const foe=face<0,aim={dx:face*x,dy:-face*y,height:foe?112:169,targetHeight:foe?169:112};
   const camera=M.viewpoint(aim,foe);
   const forward=M.project(camera,[1,0,0]);
   assert.ok(Math.abs(forward[1]/forward[0]+aim.dy/x)<1e-6);
   assert.ok(forward[2]*face<0);
   for(const id of ['spear','pike','rifle','great','blade','katana','moon']){
     for(let n=0;n<=60;n++){
       const p=M.pose({bloom:id},id,{tier:1,ph:n/20},false,foe,aim);
       const dist=(a,b)=>Math.hypot(...M.project(camera,a.map((v,j)=>v-b[j])));
       for(let j=0;j<2;j++){
         assert.ok(Math.abs(dist(p.shoulders[j],p.elbows[j])-.248)<1e-5,id);
         assert.ok(Math.abs(dist(p.hands[j],p.elbows[j])-.268)<1e-5,id);
       }
       if(p.coupled)assert.ok(Math.abs(dist(...p.hands)-Math.abs(M.grips[id][2]))<1e-5,id);
     }
   }
 }
});
