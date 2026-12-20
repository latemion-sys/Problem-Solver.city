import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const js=file=>readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
const {W,B}=runInNewContext(js('wing-shop-preview.js')+'\n'+js('bloom-sculpt-preview.js')+'\n;({W:WingShop,B:BloomSculpt})');
const peers=['n15','m12','s15'].map((id,i)=>({id,price:[10000,120000,1700000][i],attack:4+i,power:6+i,bonus:{tec:i}}));
const items=W.weapons(peers,(id,tier,maker,name,wtype,look,power,price)=>({id,tier,look,price}));
test('세 등급 모두 다섯 품목, 동급 기준 가격과 재주, 독립된 메시',()=>{
  assert.equal(new Set(items.map(g=>g.id)).size,15);
  for(const [tier,ref] of peers.entries()){
    const row=items.filter(g=>g.tier===tier);
    assert.equal(new Set(row.map(g=>g.look.range)).size,5);
    for(const g of row){
      assert.equal(g.price,Math.round(ref.price*1.1));
      assert.equal(g.attack,ref.attack);
      assert.equal(g.bonus.tec,ref.bonus.tec+tier+1);
      const d=B.ranged(g.look.range,tier);
      assert.ok(d.p0.every(Number.isFinite)&&d.nn.every(Number.isFinite));
      assert.ok(d.H.nt>0&&d.H.nt<5000);
      assert.ok(d.ix.every(i=>i<d.H.nv));
    }
  }
});
test('동급 활·석궁의 화살 공유 및 10발 묶음 할인, 잔액·잔탄 검증',()=>{
  const s={money:8250},[bow,cross,spear,dart,star]=items;
  assert.equal(bow.ammoKey,cross.ammoKey);
  assert.notEqual(bow.ammoKey,items[5].ammoKey);
  assert.notEqual(star.ammoKey,dart.ammoKey);
  assert.ok(!spear.ammoKey);
  W.grant(s,bow.ammoKey,20);
  assert.ok(W.buy(s,cross.id,cross));
  assert.equal(s.money,0);
  assert.ok(!W.buy(s,cross.id,cross));
  assert.equal(W.count(s,bow.ammoKey),30);
  for(let i=0;i<30;i++)assert.ok(W.spend(s,bow.ammoKey));
  assert.ok(!W.spend(s,cross.ammoKey));
});
test('K사 앰플은 살아 있는 대상마다 누적 3회, 워프 시 의뢰·체력·재고 보존',()=>{
  const s={money:12500000,fixers:[{id:1,hp:1,hpMax:140}],requests:[{id:42}]};
  for(const id of 'KKKKW')assert.ok(W.buy(s,id));
  const before=structuredClone(s),f=s.fixers[0];
  s.requests=[];s.fail=1;f.lastDispatch=2;
  assert.ok(!W.heal(s,{hp:0}));
  assert.ok(!W.heal(s,f,{hp:0}));
  for(let i=0;i<3;i++){f.hp=1;const p={hp:1,max:130};assert.ok(W.heal(s,f,p));assert.equal(p.hp,130)}
  f.hp=1;assert.ok(!W.heal(s,f));
  W.spend(s,'W');W.restore(s,before);
  assert.equal(s.fail,undefined);
  assert.equal(s.fixers[0].lastDispatch,undefined);
  assert.equal(s.fixers[0].hp,140);
  assert.equal(s.fixers[0].ampouleUses,3);
  assert.equal(s.requests[0].id,42);
  assert.equal(W.count(s,'K'),1);
  assert.equal(W.count(s,'W'),0);
});
test('시간제압은 일반 적만 허용',()=>{
  assert.equal(W.immune({},7),false);
  for(const q of [{boss:true},{headUnit:'claw'},{abnoFoe:{}},{bloodfiend:true},{distFoe:true}])assert.ok(W.immune(q,5));
  for(const grade of [0,1])assert.ok(W.immune({},grade));
});
const shop=runInNewContext(js('wing-shop-preview.js')+';WingShop',{esc:String,won:String});
test('홍원 환 등급별 가격, 구매 차단, 자동 사용 및 전투 기록',()=>{
  for(const [id,price,hp] of [['H1',1500000,10],['H2',2500000,54],['H3',3500000,90]]){
    const s={money:price-1,fixers:[]},p={name:'A',hp:21,max:120},notes=[];
    assert.match(shop.panel(s),new RegExp('data-wing-buy="'+id+'" disabled'));
    assert.equal(shop.buy(s,id),false);
    s.money++;assert.ok(shop.buy(s,id));assert.equal(s.money,0);
    shop.hit(s,p,200,notes);
    assert.equal(p.hp,hp);assert.equal(shop.count(s,id),0);
    assert.match(notes[0],/자동 사용/);
  }
});
test('치명상 진입 타격·피해 0·사망 제외, 한 번에 상급부터 한 알, 워프 후 재고 유지',()=>{
  const s={fixers:[],wingStock:{H1:1,H2:1,H3:1}},p={hp:19,max:100},notes=[],before=structuredClone(s);
  shop.hit(s,p,1,notes);shop.hit(s,p,0,notes);shop.hit(s,{hp:0,max:100},1,notes);
  assert.equal(notes.length,0);
  for(const expected of [75,45,10,0]){
    p.hp=18;shop.hit(s,p,expected?1:100,notes);assert.equal(p.hp,expected);
  }
  shop.restore(s,before);assert.deepEqual(s.wingStock,{H1:0,H2:0,H3:0});assert.equal(notes.length,3);
});
