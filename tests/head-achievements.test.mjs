import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../public/araya-preview.js',import.meta.url),'utf8');
const entries = vm.runInNewContext(source+'\nAraya.achievements()', {Image:class {}});
const context = (claws,arbiters) => ({L$set:{
  "head:claw": Array.from({length:claws},(_,index)=>index),
  "head:arbiter": Array.from({length:arbiters},(_,index)=>index)
}});

test('머리 관련 업적 등급과 유일 업적 달성 경계',()=>{
  for(const [tier,expected] of Object.entries({희귀:4,영웅:4,전설:4,신화:8,유일:1})){
    assert.equal(entries.filter(entry=>entry[1]===tier).length,expected);
  }
  const unique = entries.find(entry=>entry[2]==="beyond The Head");
  assert.equal(unique[6],true);
  assert.equal(unique[4](context(99,100)),false);
  assert.equal(unique[4](context(100,99)),false);
  assert.equal(unique[4](context(100,100)),true);
});
