import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
const source=name=>readFileSync(new URL('../public/'+name,import.meta.url),'utf8');
const {C,E,B}=runInNewContext(['chain-life-preview.js','ego-memory-preview.js','weapon-arts-preview.js','bloom-sculpt-preview.js'].map(source).join('\n')+'\n;({C:ChainLife,E:EgoMemory,B:BloomSculpt})',{defaultSpec:kind=>({kind})});
test("사슬낫 외 23종 × 5가지 행적의 설계는 이름과 별개로 저장된다",()=>{
 assert.equal(Object.keys(B.sockets).length,23);
 for(const b of Object.keys(B.sockets)){
  for(let i=0;i<5;i++){
   const f=C.example(i,2,b);
   assert.equal(f.ego.memory.chain.theme,i);
   const key=E.art(f).shapeKey;
   f.ego.name="직접 지은 이름";f.life={grief:17};f.previousSoleSurvivor=true;
   const g=JSON.parse(JSON.stringify(f));
   assert.equal(E.art(g).shapeKey,key);
   assert.ok(!E.describe(g).includes("「"));
   assert.equal(g.ego.name,"직접 지은 이름");
   assert.notEqual(key,E.art(C.example(i,1,b)).shapeKey);
  }
 }
 assert.ok(!source("index.html").includes("bloom-sculpt-preview"));
});
test("같은 누적 횟수여도 징조 이후 최근 행적에 더 큰 가중치를 준다",()=>{
 function trace(order){
  const f={life:{},omenFirst:31};
  C.update(f);
  for(const k of order){f.life[k]=(f.life[k]||0)+1;C.update(f)}
  const draft=f.chainDraft.plan;
  f.ego={type:"both",name:""};
  const final=E.ensure(f).chain;
  assert.equal(final.shape,draft.shape);
  return final;
 }
 const a=Array(15).fill("hunt"),b=Array(15).fill("managed");
 const x=trace(a.concat(b)),y=trace(b.concat(a));
 assert.equal(x.theme,2);assert.equal(y.theme,0);
});
test("이전 사슬낫 설계의 키와 플레이어가 정한 꾸밈을 보존한다",()=>{
 const f={ego:{type:"weapon",art:{main:"flare",pigment:"amber"},memory:{body:"chain",id:"wake",chain:{key:"1-3-2-5-1-28",type:1,start:1}}}};
 const art=E.art(f);
 assert.equal(art.chainKey,"1-3-2-5-1-28");assert.equal(art.main,"flare");assert.equal(art.pigment,"amber");
});
test("검 5종 × 5개 행적별 전용 메시와 독립 로딩",()=>{
 const data=runInNewContext(source("regalia-preview.js")+";REGALIA");
 assert.equal(Object.keys(data.packs).length,5);
 const intervals=new Set();
 for(const body of ["double","hwando","katana","dagger","rapier"]){
   for(let i=0;i<5;i++){
     const [pack,start,len]=data.mesh["regalia_"+body+"_"+i];
     const [width,height]=data.packs[pack];
     assert.ok(len>0&&start+len<=width*height*3);
     intervals.add(pack+":"+start);
     const png=readFileSync(new URL("../public/spr/m/"+pack+".png",import.meta.url));
     assert.equal(png.readUInt32BE(16),width);
     assert.equal(png.readUInt32BE(20),height);
   }
 }
 assert.equal(intervals.size,25);
 assert.ok(!source("index.html").includes("regalia-preview"));
});
test("수호형 양날검의 원본 좌표는 변형 후에도 베이크 UV로 남는다",()=>{
 const data=runInNewContext(source("regalia-preview.js")+";REGALIA");
 const [pack]=data.mesh.regalia_double_3;
 assert.equal(pack,'regalia-double-2');
 const raw=readFileSync(new URL('../public/spr/m/guardian-1.png',import.meta.url));
 assert.equal(raw.readUInt32BE(16),1024);
 assert.equal(raw.readUInt32BE(20),2048);
 function mesh(relic){
   return {H:{bb:[[-.1,0,0],[.1,1,1]],relic},p0:new Float32Array([.04,0,.11,.02,0,1]),dl:new Float32Array(6)};
 }
 const g=mesh("regalia_double_3"),p=g.p0.slice();
 B.sword(g,"double","3-12-4-9-0-131");
 assert.deepEqual(g.dl,p);
 assert.notDeepEqual(g.p0,p);
 const other=mesh("regalia_double_1");
 B.sword(other,"double","1-12-4-9-0-131");
 assert.ok(other.dl.every(v=>v===0));
 assert.ok(!source("index.html").includes("guardian-1.png"));
});
