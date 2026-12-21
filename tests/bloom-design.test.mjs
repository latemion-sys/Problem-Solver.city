import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
const source=name=>readFileSync(new URL('../public/'+name,import.meta.url),'utf8');
const {C,E,B,A}=runInNewContext(["ego-atelier-preview.js",'chain-life-preview.js','ego-memory-preview.js','weapon-arts-preview.js','bloom-sculpt-preview.js'].map(source).join('\n')+'\n;({C:ChainLife,E:EgoMemory,B:BloomSculpt,A:EgoAtelier})',{defaultSpec:kind=>({kind})});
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
 assert.equal(Object.keys(data.packs).length,13);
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
 assert.equal(pack,'atelier-3-1');
 const raw=readFileSync(new URL('../public/spr/m/atelier-3-1-surface.png',import.meta.url));
 assert.equal(raw.readUInt32BE(16),1024);
 assert.equal(raw.readUInt32BE(20),2048);
 function mesh(relic){
   return {H:{bb:[[-.1,0,0],[.1,1,1]],relic},p0:new Float32Array([.04,0,.11,.02,0,1]),dl:new Float32Array(6)};
 }
 const g=mesh("regalia_double_3"),p=g.p0.slice();
 B.sword(g,"double","3-12-4-9-0-131");
 assert.deepEqual(g.dl,p);
 assert.notDeepEqual(g.p0,p);
 const other=mesh("regalia_katana_1");
 B.sword(other,"katana","1-12-4-9-0-131");
 assert.ok(other.dl.every(v=>v===0));
 assert.ok(!source("index.html").includes("guardian-1.png"));
});
test("같은 수호형에서도 추가 행적에 따라 부품과 실루엣이 바뀐다",()=>{
  const shapes=new Set(),parts=new Set();
  for(const k of ["","heavy","search","rescue"]){
    const f=C.example(3,2,"double",k?Array(3).fill(k):[]);
    assert.equal(f.ego.memory.chain.theme,3);
    const code=E.art(f).atelier;
    parts.add(code.slice(0,3));
    const D={H:{bb:[[-.1,0,-.2],[.1,.01,1]],relic:"regalia_double_3"},p0:new Float32Array([.1,0,.11,.05,0,.7,0,0,1,0,0,-.2]),nn:new Float32Array(12),dl:new Float32Array(12),dw:new Float32Array(12),mt:new Float32Array(4),ix:[0,1,2]};
    const m=A.build(D,"double",code);
    assert.ok(m.p0.every(Number.isFinite)&&m.ix.every(i=>i<m.H.nv));
    shapes.add(m.p0.join(","));
    f.ego.name="해질녘";f.life={kill:100};
    assert.equal(E.art(JSON.parse(JSON.stringify(f))).atelier,code);
  }
  assert.equal(parts.size,4);
  assert.equal(shapes.size,4);
});
test("24종 제작 계획은 개화 시 고정되며 기존 저장 기록을 임의로 재학습하지 않는다",()=>{
  for(const body of Object.keys(E.bodies)){
    const f={omenDay:7,life:{hunt:5}};
    C.update(f);
    f.life.managed=13; C.update(f);
    const expected=f.chainDraft.plan.atelier;
    f.ego={look:E.spec(body),type:"both"};
    assert.equal(E.art(f).atelier,expected);
    delete f.ego.memory.chain.atelier;
    assert.equal(E.art(f).atelier,undefined);
  }
  assert.ok(!source("index.html").includes("ego-atelier-preview"));
});
test("수호형의 행적이 같아도 소중한 대상에 따라 실제 형태가 달라진다",()=>{
  const forms=new Set();
  for(const memory of ["","목표","약속","상실","물건"]){
    const f=C.example(3,2,"double",[],memory);
    assert.match(E.describe(f),/방패와 대피소 잠금쇠/);
    forms.add(E.art(f).atelier.slice(0,3));
  }
  assert.equal(forms.size,5);
});
test("수색과 정밀에 숙련된 해결사는 주무기에 따라 다른 설계를 받는다",()=>{
 const plan=kind=>{
   const f={life:{search:20},wuse:{[kind]:30},omenFirst:7};
   C.update(f);
   for(let n=0;n<15;n++){A.record(f,true,true);C.update(f)}
   assert.equal(f.life.search,20);
   assert.equal(f.life.precision,15);
   assert.equal(f.chainDraft.plan.events,15);
   assert.equal(f.chainDraft.plan.theme,4);
   assert.equal(f.chainDraft.plan.will.kind,kind);
   return f.chainDraft.body;
 };
 assert.equal(plan("blade"),"hwando");
 assert.equal(E.bodies[plan("gun")][1],"gun");
});
test("상실 이후 재도전과 회상은 결의와 투각 설계를 바꾸고, 개화 뒤 고정된다",()=>{
 const f={life:{search:4},precious:{kind:"약속",lost:8},wuse:{blade:12},omenFirst:6};
 C.update(f);
 const first=f.chainDraft.plan.will;
 assert.equal(first.stage,1);
 A.record(f,false,false);
 for(let i=0;i<3;i++)A.record(f,true,false);
 C.update(f);
 assert.equal(f.chainDraft.plan.will.stage,2);
 f.precious.afterSeen=true;
 C.update(f);
 const last=f.chainDraft.plan.will;
 assert.equal(last.stage,3);
 assert.notEqual(first.desire,last.desire);
 assert.notEqual(first.seal,last.seal);
 f.ego={type:"weapon",look:E.spec("hwando")};
 assert.equal(E.art(f).seal,last.seal);
 f.wuse.gun=100;
 assert.equal(E.art(JSON.parse(JSON.stringify(f))).seal,last.seal);
});
test("첫 화면의 렌더링 묶음은 원본과 일치하며 Sculta는 환도 제작 시점에만 로드한다",async()=>{
 const {bundle,rev}=await import("../tools/pack-preview.mjs");
 assert.equal(source("preview-render.js"),bundle);
 assert.ok(source("preview.html").includes("preview-render.js?v="+rev));
 assert.ok(!source("preview.html").includes("sculta.wasm"));
 assert.ok(source("index.html").includes("preview-render.js?v="+rev));
});
test("환도의 행적 변화는 날과 자루의 비례를 바꾸며 추가 장식을 만들지 않는다",()=>{
 const data=runInNewContext(source("regalia-preview.js")+";REGALIA");
 for(let theme=0;theme<5;theme++){
   const pack=data.mesh["regalia_hwando_"+theme][0];
   assert.equal(pack,"atelier-"+(theme+5)+"-2");
   const f=C.example(theme,2,"hwando",[], "", "blade");
   const art=E.art(f);
   assert.equal(Number(art.shapeKey[0]),theme);
   assert.doesNotMatch(E.describe(f),/매화|나침반|궤도 고리|세 갈래 촉|추모 고리/);
   const D={H:{bb:[[-.08,-.02,-.14],[.08,.02,1]]},p0:new Float32Array([.02,0,-.14,0,0,0,.05,0,1]),nn:new Float32Array(9),dl:new Float32Array(9),dw:new Float32Array(9),mt:new Float32Array(3),ix:[0,1,2]};
   const shapes=new Set();
   for(const code of ["0004","1114","2224","3334"]){
     const model=A.build(D,"hwando",code,art.seal);
     assert.equal(model.H.nv,3);
     assert.deepEqual(Array.from(model.p0.slice(3,6)),[0,0,0]);
     shapes.add(model.p0.join(","));
   }
   assert.equal(shapes.size,4);
 }
});
