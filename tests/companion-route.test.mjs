import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const script=readFileSync(new URL('../public/story-preview/companions.js',import.meta.url),'utf8');

function setup(){
  let answer='aid', nextId=1;
  const scenes=[];
  const lead={id:1,name:'대표',isLeader:true,hp:100};
  const member={id:2,name:'이담',personality:'공격적',hp:100,hpMax:100,mp:100,mpMax:100,trust:78,grade:8,hiredDay:1};
  const S={day:8,officeName:'서편 사무소',officeGrade:8,fixers:[lead,member],requests:[],records:[]};
  const cx=vm.createContext({
    S, fixerTrust:f=>f.trust, pick:items=>items[0], jo:(name,particle)=>name+particle,
    vnPlay:async (title,lines,ask,options)=>{ scenes.push({title,lines,ask,options}); return options?.find(o=>o.k===answer); },
    makeRequest:(grade,options)=>({id:nextId++,grade,...options}), save:()=>{}, render:()=>{},
    changeFixerTrust:(f,delta)=>{f.trust+=delta;}, changeOfficeTrust:()=>{},
    removeFixer:f=>{S.fixers=S.fixers.filter(x=>x!==f);},
    RIFT_BREAK:80, bloomEgo:async f=>{f.ego={type:'weapon'};}, beginStory:()=>{}, addStoryLog:()=>{}
  });
  vm.runInContext(script,cx);
  const route=vm.runInContext('createCompanionRoute({beginStory,addStoryLog})',cx);
  const d={founderIds:[2],companions:{arcs:{},route:'companions',nextCase:8,sequence:1}};
  return {S,member,d,route,scenes,answer:value=>{answer=value;}};
}

async function reachClimax(ctx){
  const {S,member,d,route}=ctx;
  await route.startCase(d,member);
  S.day+=1;
  await route.development(d,route.next(d).arc,member);
  S.day+=2;
  await route.climax(d,route.next(d).arc,member);
}

test('동료 한 명의 발단부터 후일담까지 끝낸 뒤 창립 순서와 고용일을 따른다',async()=>{
  const ctx=setup();
  const {S,member,d,route,scenes}=ctx;
  const second={...member,id:5,name:'서진'};
  const hire={...member,id:3,name:'채민',hiredDay:24};
  d.founderIds=[2,5];
  S.fixers=[S.fixers[0],hire,second,member];
  S.day=7;
  assert.equal(route.next(d),null);
  S.day=8;
  assert.equal(route.next(d).actor,member);
  await reachClimax(ctx);
  assert.deepEqual(scenes.map(s=>s.title),['대리 결투 · 발단','대리 결투 · 전개','대리 결투 · 절정']);
  assert.equal(scenes[1].options.length,3);
  assert.match(scenes[1].ask,/목숨/);
  assert.equal(S.requests[0].companionDirect,true);
  assert.equal(route.next(d),null);
  member.hp=35;
  route.settle(d,S.requests.shift(),'failure',[member]);
  assert.equal(route.next(d),null);
  S.day=12;
  const arc=route.next(d).arc;
  await route.outcome(d,arc);
  assert.equal(arc.ending,'lost');
  assert.ok(!S.fixers.includes(member));
  S.day=13;
  assert.equal(route.next(d),null);
  S.day=14;
  await route.echo(d,route.next(d).arc);
  assert.deepEqual(scenes.slice(-2).map(s=>s.title),['대리 결투 · 결말','대리 결투 · 후일담']);
  S.day=16;
  assert.equal(route.next(d),null);
  S.day=17;
  assert.equal(route.next(d).actor,second);
  await reachClimax({...ctx,member:second});
  route.settle(d,S.requests.shift(),'success',[second]);
  S.day=21;
  await route.outcome(d,route.next(d).arc);
  S.day=23;
  await route.echo(d,route.next(d).arc);
  S.day=26;
  assert.equal(route.next(d),null);
  S.day=27;
  assert.equal(route.next(d).actor,hire);
});

test('성격과 전적에 따라 사연이 바뀌며 개인 결말에서 개화할 수 있다',async()=>{
  const ctx=setup();
  const {S,member,d,route,answer}=ctx;
  Object.assign(member,{grade:3,done:18,mp:32,rift:80});
  await reachClimax(ctx);
  const arc=d.companions.arcs[member.id];
  assert.equal(arc.caseKey,'credit');
  route.settle(d,S.requests.shift(),'success',[member]);
  S.day=12;
  answer('listen');
  await route.outcome(d,route.next(d).arc);
  assert.equal(member.ego.type,'weapon');
  assert.equal(arc.ending,'ego');
  S.day=14;
  await route.echo(d,route.next(d).arc);
  assert.equal(arc.echo,true);
  S.day=100;
  assert.equal(route.next(d).kind,'companionEnding');
  answer('keys');
  await route.ending(d);
  assert.equal(d.companions.ended.day,100);
  assert.equal(S.records[0].what,'루트 엔딩');
});

test('이전 미리보기에서 결말까지 본 동료의 후일담부터 이어간다',()=>{
  const {S,member,d,route}=setup();
  S.day=18;
  delete d.companions.sequence;
  d.companions.arcs[member.id]={actor:member.id,caseKey:'gate',status:'closed',due:101,started:10};
  assert.equal(route.next(d).kind,'companionEcho');
  assert.equal(d.companions.arcs[member.id].status,'closed');
});

test('진행 중인 동료 의뢰는 보상과 날짜를 유지한 채 개정된 사연을 표시한다',()=>{
  const {S,member,d,route}=setup();
  d.companions.arcs[member.id]={actor:member.id,name:member.name,caseKey:'gate',status:'field',started:8};
  const q={companionCase:member.id,companionTitle:'빨간 셔터',text:'옛 설명',reward:7200,deadline:4};
  S.requests.push(q);
  assert.equal(route.next(d),null);
  assert.equal(q.companionTitle,'대리 결투');
  assert.match(q.text,/흥행꾼/);
  assert.equal(q.reward,7200);
  assert.equal(q.deadline,4);
});

test('접견자는 사무소와 대표 중 높은 급수로 정하고 검지만 4급에서 대행자가 된다',async()=>{
  const limits={
    bridge:['솔다토','카포','언더보스'],bell:['수행자','대행자','신탁 대행자'],
    wage:['작은 아우','작은 형님','큰 형님'],stamp:['스튜던트','도슨트','마에스트로'],
    room:['조직원','간부','우두머리'],keys:['현장 직원','부서 책임자','임원']
  };
  for(const [key,ranks] of Object.entries(limits)){
    for(const grade of [9,6,5,4,2,1,0]){
      for(const officerIsHigher of [false,true]){
        const {S,member,d,route,scenes}=setup();
        S.officeGrade=officerIsHigher?9:grade;
        S.fixers[0].grade=officerIsHigher?grade:9;
        member.grade=0;
        await route.development(d,route.sampleArc(member,{},key),member);
        const index=grade<=1?2:grade<=(key==='bell'?4:5)?1:0;
        assert.equal(scenes[0].lines[1][0].split(' ').slice(1).join(' '),ranks[index]);
      }
    }
  }
});

test('징조 누적이 목소리 판정 기준에 못 미치면 개화 직전 대사가 나오지 않는다',async()=>{
  const ctx=setup();
  const {S,member,d,route,scenes}=ctx;
  Object.assign(member,{grade:3,done:18,mp:32,rift:79,omenFirst:5});
  await reachClimax(ctx);
  const arc=d.companions.arcs[member.id];
  route.settle(d,S.requests.shift(),'success',[member]);
  S.day=12;
  await route.outcome(d,arc);
  assert.equal(scenes.at(-1).options,null);
  assert.equal(scenes.at(-1).lines.some(([speaker])=>speaker===member.name),false);
});
