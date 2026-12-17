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
