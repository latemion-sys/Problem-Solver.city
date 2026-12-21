import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const skills=vm.runInNewContext(readFileSync(new URL('../public/pursuit-skills.js',import.meta.url),'utf8')+';PursuitSkills');
const claw={unit:'claw',base:3,coin:0};
const arbiter={unit:'arbiter',base:4,coin:0};

test('three full turns between doses, rip fallback, capped healing',()=>{
  const foe={hp:60,max:100}, moves=[];
  for(let turn=1;turn<=7;turn++){
    const sk=skills.plan(claw,turn,foe.ready);
    moves.push([sk.id,sk.coins]);
    skills.use(foe,sk,turn,[]);
    if(turn===3)assert.equal(foe.hp,90);
    if(sk.id!=='rip')assert.equal(foe.ready[sk.id],turn+4);
  }
  assert.deepEqual(moves,[['R',4],['W',5],['K',3],['rip',3],['R',4],['W',5],['K',3]]);
  assert.equal(foe.hp,100);
});
test('clash-only bonuses and personal lock expiry',()=>{
  const target={};
  assert.equal(skills.bonus('R',false,4,target,7,[]),0);
  assert.equal(skills.bonus('R',true,3,target,7,[]),12);
  assert.equal(skills.pierce('W',false,5,.1),0);
  assert.equal(skills.pierce('W',true,4,.3),20);
  assert.equal(skills.bonus('lock',false,4,target,7,[]),0);
  assert.equal(skills.lockTurns(target,8),0);
  assert.equal(skills.bonus('lock',true,3,target,7,[]),3);
  assert.deepEqual([8,9,10,11].map(t=>skills.lockTurns(target,t)),[3,2,1,0]);
});
test('arbiter coin counts and pillar bounds',()=>{
  assert.deepEqual([1,2,3,6].map(t=>skills.plan(arbiter,t).coins),[3,4,5,1]);
  assert.deepEqual([1,2,4].map(skills.pillar),[1,1,3]);
  assert.deepEqual([0,.12,.31].map(r=>skills.pierce('pillar',false,5,r)),[0,12,20]);
});
test('shock has fixed power and changes health stage without healing or killing',()=>{
  const sk=skills.plan({...arbiter,coin:6},6);
  assert.deepEqual([sk.base,sk.cp,sk.mul],[50,0,0]);
  for(const [hp,stage,expected] of [[100,0,45],[49,1,18],[32,2,18],[1,3,1]]){
    const p={hp,max:100};
    skills.shock(p,stage);
    assert.equal(p.hp,expected);
  }
});

test('preview boss modifiers yield rip 16 and unchanged pillar 19',()=>{
  const profiles=vm.runInNewContext(readFileSync(new URL('../public/araya-preview.js',import.meta.url),'utf8')+';Araya.profiles',{Image:class {}});
  const rip=skills.plan(profiles.claw,4,{R:5,W:6,K:7});
  const pillar=skills.plan(profiles.arbiter,3);
  assert.deepEqual([rip.id,rip.base,rip.coins,rip.cp],['rip',16,3,4]);
  assert.deepEqual([pillar.id,pillar.base,pillar.coins,pillar.cp],['pillar',19,5,3]);
});
test('preview ordinary blade heavy attack keeps two coins without training compensation',()=>{
  const html=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
  const cards=vm.runInNewContext(html.slice(html.indexOf('const WEAPON_CLASH_PROFILES='),html.indexOf('function weaponGuardCard'))+';normalAttackCards',{CARDS:{none:[{},{},{}]}});
  const shape=c=>[c.a,c.normalCoins,c.normalCp,c.b,c.removedCoins,c.normalMul];
  assert.deepEqual(Array.from(cards('blade',{}),shape),[[6,2,3,12,0,1],[7,3,3,16,0,1.2],[8,2,4,16,0,1.3]]);
  assert.deepEqual(shape(cards('blade',undefined,false)[2]),[8,2,6,20,0,1.3]);
  for(const key of ['unique','ego','bloodMimic'])assert.deepEqual(shape(cards('blade',{[key]:true})[2]),[8,1,12,20,1,1.3]);
  assert.equal(cards('blade',{relic:true,id:'relic-araya'})[2].normalCoins,3);
});

test('전용 장비는 직접·키워드 피해를 각각 한 번만 줄이고 다른 쪽에 남은 감소량을 넘기지 않는다',()=>{
  const profiles=vm.runInNewContext(readFileSync(new URL('../public/araya-preview.js',import.meta.url),'utf8')+';Araya.profiles',{Image:class {}});
  const source=readFileSync(new URL('../public/preview.html',import.meta.url),'utf8');
  const section=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)));
  const {burn,mark}=vm.runInNewContext(section('function keywordBurn','function keywordSpend')+section('function markedDamage','function beginSignatureMark')+';({burn:keywordBurn,mark:markedDamage})',{PursuitSkills:skills,esc:x=>x});
  for(const [unit,d,k] of [['claw',8,4],['arbiter',14,7]]){
    const armor=profiles[unit].armor;
    const reduce=(a,b)=>skills.resist(armor,a,b,[]);
    assert.equal(reduce(30,12),42-d-k);
    assert.equal(reduce(0,12),12-k);
    assert.equal(reduce(30,0),30-d);
    assert.equal(reduce(2,3),0);
    const f={name:unit,headArmor:armor,burn:3,shield:2,hp:100};
    burn(f,[]);
    assert.equal(f.hp,100);
    assert.equal(f.shield,2);
    f.burn=12;
    burn(f,[]);
    assert.equal(f.hp,100-(12-k-2));
    assert.equal(f.burn,12);
    assert.equal(mark(f,10,'혈우병',[]),10-k);
  }
  assert.ok(source.includes('if(!headProfile && !AB && !DF && !q.boss && g0 <= 1 && !foe.passive)'));
  assert.ok(source.includes('foe.defense=0;foe.headArmor=headProfile.armor'));
});
