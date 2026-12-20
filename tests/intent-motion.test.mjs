import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
const src=k=>readFileSync(new URL("../public/"+k,import.meta.url),"utf8");
const {C,E,A}=runInNewContext(['ego-atelier','bloom-intent','chain-life','ego-memory','weapon-arts'].map(k=>src(k+'-preview.js')).join('\n')+';({C:ChainLife,E:EgoMemory,A:BloomIntent})',{defaultSpec:kind=>({kind})});
test("행적별 여덟 가지 개화 예시, 이름과 설계 저장, 16비트 메시",()=>{
 A.samples.forEach(([body,index,kind,heart,deeds],i)=>{
   const f=C.example(index,2,body,deeds,heart,kind),k=E.art(f).intent;
   assert.equal(+k[0],[0,1,2,3,1,0,2,3][i]);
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
test("같은 누적 실적에서도 징조 뒤 정밀과 수색의 순서를 기억한다",()=>{
 function simulate(sequence){
   const f={omenFirst:2,life:{},wuse:{rapier:10}};
   C.update(f);
   for(const key of sequence){f.life[key]=5;C.update(f)}
   const draft=JSON.stringify(f.chainDraft);
   C.update(f);
   assert.equal(JSON.stringify(f.chainDraft),draft);
   return f.chainDraft;
 }
 const first=simulate(["precision","search"]),last=simulate(["search","precision"]);
 assert.equal(first.recent[6],last.recent[6]);
 assert.ok(first.recentPrecision<last.recentPrecision);
 assert.notEqual(first.plan.intent.profile,last.plan.intent.profile);
});
test("구버전 개화 모델은 기존 생성기를 유지한다",()=>{
 for(const [i,body] of A.supported.entries()){
   assert.equal(A.applies({profile:"10234"},body),i<4);
   assert.equal(A.applies({profile:"10234",version:2},body),true);
 }
});
