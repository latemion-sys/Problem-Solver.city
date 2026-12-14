import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for(const file of ['index.html','preview.html']){
  const html=readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
  const part=(from,to)=>{const a=html.indexOf(from),b=html.indexOf(to,a+from.length);assert.ok(a>=0&&b>a);return html.slice(a,b);};
  test(file+' 전투 중 새 선택창은 전투보다 위에 표시한다',async()=>{
    const layer=Number(html.match(/\.mg-bg\{[^}]*z-index:(\d+)/)[1]);
    const choice=Number(html.match(/\.modal-bg\.mg-choice-modal\{z-index:(\d+)/)[1]);
    assert.ok(choice>layer);
    for(const active of [false,true]){
      const classes=new Set(),buttons=[];
      const doc={querySelector:()=>active?{}:null,createElement:()=>({
        classList:{add:x=>classes.add(x)},querySelector:()=>({appendChild:x=>buttons.push(x)}),remove(){}
      }),getElementById:()=>({appendChild(){}})};
      const {modal,closeAll}=new Function('document',part('let modalStack = [];','/* Esc로 맨 위 창')+'\nreturn {modal,closeAll};')(doc);
      const pending=modal('선택','',[{t:'의지',v:'wil'}]);
      assert.equal(classes.has('mg-choice-modal'),active);
      buttons[0].onclick();
      assert.equal(await pending,'wil');
      const cancelled=modal('선택','',[]);closeAll();assert.equal(await cancelled,null);
    }
  });
  test(file+' 마왕 부름·납치·구출 분기 및 창 닫힘',async()=>{
    const code=part('async function erlCaptureTurn(lines)','async function turnEnd(){');
    const run=new Function('foe','party','m','q','modal','Math','esc','jo','power','abnoChoiceChance','Outskirts','lines','let phase="skill";'+code+'\nreturn erlCaptureTurn(lines);');
    const cases=[
      [['wil'],[],false,true], [['str'],[.8],false,true],
      [['str','wil'],[.1,.1],false,false], [['agi','wil'],[.1,.95],true,false],
      [['tec','str'],[.1],true,false], [[null],[],false,true],
      [['str',null],[.1],false,true], [['str'],[.1],true,false,true]
    ];
    for(const [choices,rolls,dead,target,solo] of cases){
      const child={name:'A',hp:100,f:{}},rescuer={name:'B',hp:100,f:{}},foe={erlChild:child},m={quit:{disabled:false}};
      await run(foe,solo?[child]:[child,rescuer],m,{req:10},async()=>{assert.ok(choices.length);return choices.shift();},{max:Math.max,random:()=>{assert.ok(rolls.length);return rolls.shift();}},x=>x,x=>x,()=>10,()=>80,{preserve:()=>false},[]);
      assert.equal(child.hp===0,dead);assert.equal(Boolean(foe.erlChild),target);
      assert.equal(m.quit.disabled,false);assert.equal(choices.length,0);assert.equal(rolls.length,0);
    }
  });
}
