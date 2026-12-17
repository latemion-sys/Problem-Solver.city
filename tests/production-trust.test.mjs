import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const html=readFileSync('public/index.html','utf8');
const get=name=>html.match(new RegExp('function '+name+'\\([^]*?\\n}'))[0];
const {dislikeOf,bloodOriginTag}=vm.runInNewContext(get('dislikeOf')+'\n'+get('bloodOriginTag')+';({dislikeOf,bloodOriginTag})',{threatOf:q=>q.threat});
test('precision alone triggers cynicism, exempt orders and repeat penalties do not',()=>{
  const f={personality:'냉소',stats:{str:4}},q={kind:'일반',attrs:['tec']};
  assert.ok(dislikeOf(f,q,1));
  for(const x of [{assoc:'seven'},{client:'하나 협회'},{promoExam:true},{forced:true},{attrs:['agi','tec']},{goal:'사살'},{hazard:true}])
    assert.equal(dislikeOf(f,{...q,...x},1),null);
  assert.equal(dislikeOf({...f,lastDislikeDay:1},q,1),null);
  assert.ok(dislikeOf({...f,lastDislikeDay:1},q,2));
});
test('rank survives loading without exposing undiscovered bloodkin',()=>{
  const f={bloodkin:true,bloodKnown:true,bloodData:{rank:6}};
  assert.match(bloodOriginTag(JSON.parse(JSON.stringify(f))),/\[6번째 권속\]/);
  assert.equal(bloodOriginTag({...f,bloodKnown:false}),'');
});
