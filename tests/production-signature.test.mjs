import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const html=readFileSync('public/index.html','utf8');
const rules=readFileSync('public/bloodfiend-preview/preview-rules.js','utf8');
const ctx=vm.createContext({WEAPON_KINDS:{blade:{}},bloodWeaponKind:()=>true,bloodPreference:()=>'blade',wGear:f=>f.weapon,TECHS:{old:{n:'회광반조'},r_demo:{n:'유물',d:'설명'}},knownSignature:f=>f.tech,esc:String});
vm.runInContext(rules.slice(rules.indexOf('function bloodUltimate'),rules.indexOf('function bloodFeast'))+html.slice(html.indexOf('function relicAttackOf'),html.indexOf('function trainingRoll')),ctx);
test('bloodline eligibility and reversible signature choice',async()=>{
 const f={bloodkin:true,bloodKnown:true,bloodData:{rank:3},grade:0,tech:'old'};
 assert.equal(ctx.signatureOptions(f).length,0);
 f.grade=4;
 for(const rank of [1,2]){
   f.bloodData.rank=rank;
   assert.equal(ctx.signatureOptions(f)[0].id,'bloodUltimate');
 }
 assert.equal(ctx.selectedOverride(f),null);
 ctx.modal=async()=>'bloodUltimate';
 await ctx.pickSignatureSource(f);
 assert.equal(ctx.selectedOverride(JSON.parse(JSON.stringify(f))).id,'bloodUltimate');
 f.weapon={relic:true,id:'relic-demo'};
 assert.equal(ctx.signatureOptions(f).length,2);
 ctx.modal=async()=>'r_demo';
 await ctx.pickSignatureSource(f);
 assert.equal(ctx.selectedOverride(f).id,'r_demo');
 ctx.modal=async()=>'base';
 await ctx.pickSignatureSource(f);
 assert.equal(ctx.selectedOverride(f),null);
 assert.equal(f.tech,'old');
 f.bloodData.rank=3;f.weapon.seal=1;
 assert.equal(ctx.signatureOptions(f).length,0);
});
