/* The alley is the only image. Shadows, fog and eye glints are drawn on the canvas. */
const NightShift=(()=>{
const W=1080,H=540,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function glow(c,x,y,r,rgb,a){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
const intro=[['9급 해결사','“해결사님! 호위 한 건만 맡아 주십시오!”'],['골목 입구','벽에 기댄 남자의 바짓단을 타고 피가 고인다. 그 옆에 쭈그려 앉은 청년이 면허증을 꺼내 보인다.'],['9급 해결사','“선배가 다리를 다쳤어요. 오늘 받은 돈 다 드릴게요. 저기, 저 소리 들리시죠? 제발요.”'],['03:14','머리 위에서 철문이 쾅 닫혔다. 건너편 통로에서 쇠붙이가 바닥에 끌리는 소리가 난다.']];
const rookie='9급 해결사',senior='다친 해결사';
const thresholds=[
 [20,'청년이 선배를 부축한 채 벽 쪽으로 붙는다. 방금 서 있던 자리를 갈고리가 훑고 간다.'],
 [40,'“선배, 제 허리띠 잡아요. 저쪽에 손 뻗으면 손목 나가요!”'],
 [60,'발밑에서 가죽이 뜯기는 소리가 났다. 청년이 한쪽 신발을 버리고 맨발로 뛴다.'],
 [75,'“제 손 잡아요! 거기서 한 발만 더 가면 제가 못 닿아요!”'],
 [80,'청년이 문고리에 한 팔을 걸고 다른 손으로 해결사의 소매를 움켜쥐었다. 실밥이 한 올씩 터진다.']
];
function dangerLevel(party){
 return Math.max(0,...party.filter(p=>!p.death).map(p=>p.swept));
}
function crossing(results,peak=0){
 const level=dangerLevel(results.map(r=>r.p));
 const before=Math.max(peak,...results.map(r=>r.before));
 return thresholds.filter(([mark])=>before<mark&&mark<=level).at(-1);
}
function nightScene(wave,level,lost){
 if(!wave)return intro;
 if(wave===1){
  if(level<20)return [
   [rookie,'“저 앞에 초록색 문 보이세요? 저희 사무소예요. 여기선 간판이 안 보이죠?”'],
   [senior,'“지난주에 떼 갔잖아. 두 달 치 밀렸다고.”'],
   [rookie,'“아, 맞다. 그럼 문만 보고 가세요. 열쇠는 제가 갖고 있어요.”']
  ];
  return [
   ['골목 모퉁이','청년이 선배의 목덜미를 잡아당겼다. 갈고리에 딸려 나간 넥타이가 배수구 틈으로 사라졌다.'],
   [senior,'“너, 내 주머니에 열쇠부터 꺼내. 또 걸리면 코트 벗어야겠다.”'],
   [rookie,'“받았어요. 해결사님, 초록색 문까지예요. 저기까지 좀 부탁드릴게요.”']
  ];
 }
 if(wave===2){
  if(level<20)return [
   ['사무소 건너편','청소부 한 놈이 철제 난간에 등을 긁고 지나갔다. 떨어져 나온 액화통이 발치까지 굴러왔다.'],
   [rookie,'“선배, 이거 팔면 간판은 다시 달겠는데요?”'],
   [senior,'“그걸 지금 따지고 앉았냐. 굴러가서 소리 나기 전에 발로 좀 잡아.”'],
   ['난간 아래','통이 멎자 바로 머리 위에서 쇠 긁는 소리가 났다. 난간을 타고 두 번째 갈고리가 넘어온다.']
  ];
  if(level<40)return [
   ['건널목','청년이 열쇠를 떨어뜨렸다. 줍기도 전에 청소부가 열쇠를 밟고 섰다.'],
   [senior,'“야, 그거 놔둬. 안에서 열어 달라고 하면 돼.”'],
   [rookie,'“우리 둘 다 여기 있는데 누가 열어 줘요!”'],
   ['건널목','발이 들리자 청년이 열쇠를 낚아챘다. 열쇠 고리에 걸린 호스가 뽑히면서 액화통이 바닥에 떨어졌다.']
  ];
  if(level<60)return [
   ['차도','갈고리가 청년의 코트 밑단을 꿰었다. 청년이 단추를 풀기도 전에 몸이 차도로 끌려 나간다.'],
   [senior,'“놈이 등 돌렸어! 통 옆에 버클 보여요?”','액화통 버클을 푼다'],
   ['차도','통이 떨어지면서 줄이 느슨해졌다. 청년이 코트에서 팔을 빼고 선배 쪽으로 기어왔다.'],
   [rookie,'“코트는 놔두세요! 열쇠는 바지에 있어요.”']
  ];
  return [
   ['배수로','선배의 다리가 배수로에 빠졌다. 청년이 양손으로 끌어당겨도 몸이 자꾸 반대편으로 밀려간다.'],
   [rookie,'“저 밑에 한 놈 더 있어요! 통이 격자에 걸려서…… 거기, 버클 좀!”','격자 사이로 손을 넣어 버클을 젖힌다'],
   ['배수로','빈 갈고리가 격자를 때렸다. 통을 남기고 청소부가 미끄러져 내려갔다. 청년이 선배를 업고 한쪽 발로 겨우 일어섰다.'],
   [senior,'“내려 줘. 나 한쪽은 디딜 수 있어. 너도 발에서 피 나잖아.”']
  ];
 }
 if(lost)return [
  ['초록색 문 앞','청년이 문을 잡고 서서 뒤따라오는 사람을 센다. 한 번 더 세더니 골목으로 고개를 내민다.'],
  [rookie,'“잠깐만요. 아까 여기 같이 있던 분은요?”'],
  [senior,'“……문 닫아라.”'],
  ['사무소 안','청년은 한참 뒤에야 문을 닫았다. 의뢰서 아래에 돌아오지 못한 해결사의 이름을 받아 적었다.']
 ];
 if(level<40)return [
  ['사무소 안','청년이 물 두 잔을 놓고 사무실 구석에서 액화통을 굴려 왔다.'],
  [rookie,'“이거 공방에 가져가면 꽤 쳐 준대요. 의뢰비로 받아 주실 수 있을까요?”'],
  [senior,'“거기에 오늘 받은 돈도 얹어 드려. 호위 두 명 값이잖아.”']
 ];
 if(level<60)return [
  ['현관','문을 닫으려던 청년이 복도 끝까지 미끄러졌다. 손에 쥔 열쇠가 반으로 휘어 있었다.'],
  [senior,'“열쇠집 부를 돈은 남았냐?”'],
  [rookie,'“아뇨. 그거까지 다 드려도 모자라요.”'],
  [senior,'“그럼 저 액화통도 드리자. 문은 내가 고칠게.”']
 ];
 if(level<75)return [
  ['사무소 안','청년은 선배를 소파에 눕히고 나서야 제 발을 내려다봤다. 흰 타일에 맨발 자국이 길게 찍혀 있다.'],
  [rookie,'“아까 제 구두 보셨어요? 처음 번 돈으로 산 건데.”'],
  [senior,'“내 거 신고 병원부터 가. 가기 전에 저 통은 해결사님 드리고.”']
 ];
 return [
  ['문턱','시계가 4시 34분을 가리켰다. 문틈에 끼어 있던 갈고리가 바닥을 긁으며 빠져나갔다.'],
  [rookie,level===80?'“……이제 손 놓을게요. 소매는 제가 물어 드릴게요.”':'“손 좀 펴 봐요. 제가 너무 세게 잡았나 봐요.”'],
  ['현관','청년의 손톱 밑에 옷감이 박혀 있었다. 그는 한 손으로 액화통을 밀어 건네고는 문에 등을 댄 채 주저앉았다.']
 ];
}
const style=`
#ns{position:fixed;inset:0;z-index:9990;background:#04060af7;color:#efe9df;display:flex;overflow:auto;font:15px/1.55 system-ui,sans-serif;word-break:keep-all;touch-action:manipulation}
#ns *{box-sizing:border-box}#ns article{width:min(100%,1040px,max(640px,calc(200dvh - 558px)));margin:auto;background:#10131b;border:1px solid #38383e;box-shadow:0 25px 90px #000}
#ns header,#ns .status,#ns footer{display:flex;gap:9px;align-items:center;padding:10px 16px;flex-wrap:wrap}
#ns header{background:#12141b;border-bottom:1px solid #5d3b36;font-weight:750;letter-spacing:.1em}
#ns time{color:#e36a65;font:700 21px monospace}#ns small{display:block;font-size:12px;color:#b5b9c3;font-weight:400}
#ns button{cursor:pointer;background:#1a1f29;color:#eee;border:1px solid #444854;border-radius:3px;padding:9px 14px;line-height:1.4;font-weight:700;font-size:14px;box-shadow:none}
#ns button:hover,#ns button:focus-visible,#ns button.on{border-color:#ffc191;color:#ffcb9a;background:#262633}
#ns button:disabled{cursor:default;opacity:.56}
#ns section{position:relative;overflow:hidden;background:#090d15}
#ns canvas{display:block;width:100%;height:auto}
#ns aside{position:absolute;inset:auto 0 0;padding:55px 5% 20px;background:linear-gradient(transparent,#080a11e8 45%,#080a11);font-size:clamp(15px,1.55vw,18px);text-shadow:0 2px 2px #000}
#ns aside label{display:block;margin-top:8px;font-size:13px}
#ns aside select{background:#191e27;color:#ffe0ac;padding:5px;border:1px solid #736252;width:auto}
#ns b{color:#f49e92}#ns .status{padding-bottom:0}#ns .status>div{flex:1 1 145px;border-left:2px solid #655452;padding-left:9px;font-size:13px}#ns footer button{flex:1;padding:12px 5px}#ns .right{margin-left:auto}
#ns .outcome{display:inline-block;margin-left:6px;font-weight:bold}
#ns .meter{position:relative;height:5px;background:#33242b;margin-top:7px}
#ns .meter i{display:block;height:100%}
#ns .meter:after{content:"";position:absolute;left:88.89%;top:-2px;height:9px;width:2px;background:#e3d3ac}
#ns .status:empty,#ns .cue:empty{display:none}
#ns footer small{margin-top:5px}
#ns footer .effect{display:flex;justify-content:space-between;align-items:center;text-align:right;gap:4px;padding:3px 8px}
#ns .effect span{color:#ddd6ce}
#ns .effect em{font-style:normal;color:#ff8d80}
#ns .effect b{display:block}
#ns .routes{padding:6px 14px;text-align:center;background:#0a0c12}
#ns .grid{display:grid;grid-template-columns:42px repeat(3,1fr);gap:3px;align-items:center;font-size:12px}
#ns .grid span{padding:2px;background:#202630;color:#c1cad6}
#ns .grid .clear{color:#99edce;background:#15322e}
#ns .grid .hot{color:#ffaca1;background:#442127}
#ns .grid .shut{color:#999;text-decoration:line-through}
#ns .grid .now{outline:1px solid #f4d199;font-weight:bold}
#ns .grid .past{opacity:.35}
#ns .routes button{margin-top:6px;width:100%;padding:5px;font-size:12px;color:#ffdb9f}
#ns .routes button[aria-pressed=true]{background:#f5c68c;color:#17100e}
#ns .routes>small{padding:6px 0}
#ns article:has(.routes:not([hidden])) canvas{height:clamp(184px,calc(100dvh - 460px),470px);object-fit:cover}
#ns article:has(.routes:not([hidden])) aside{font-size:14px;padding:30px 4% 10px}
#ns article:has(.routes:not([hidden])) .cue strong{font-size:18px}
@media(max-width:650px){#ns article:has(.routes:not([hidden])) canvas{height:clamp(130px,24dvh,220px)}#ns article:has(.routes:not([hidden])) aside{padding:8px;min-height:74px}#ns .routes{padding:5px}}
@media(max-width:900px){#ns footer .effect{display:block;text-align:center;padding:0}#ns footer .effect span{display:block}}
@media(min-width:651px){#ns footer button{padding:7px 4px}#ns .status>div{font-size:12px}}
#ns .cue{position:absolute;left:4%;top:4%;padding:5px 12px;background:#070912bd;color:#ffe5c8;font-weight:800;text-shadow:0 2px 5px black;white-space:pre-line}
#ns .cue strong{font-size:clamp(20px,3vw,34px)}
@media(max-width:650px){#ns article{width:100%}#ns header,#ns footer,#ns .status{padding:8px;gap:5px}#ns button{font-size:13px;padding:8px}#ns small{font-size:11px}#ns canvas{height:min(60vw,350px);object-fit:cover}#ns aside{position:relative;padding:10px 14px;min-height:90px}#ns .cue{top:4%;left:3%}#ns footer button{min-width:29%}#ns header{letter-spacing:0}#ns time{font-size:16px}}
`;
const streets=['공방 거리','고가 밑','사무소 앞'];
const paths=[
 ['셔터 옆','큰길','좌판 뒤'],
 ['교각 밑','차도','배수로'],
 ['계단','현관 앞','쪽문']
];
const obstacles=[
 ['셔터를 내린다','손수레를 뒤엎는다','좌판을 걷어찬다'],
 ['버팀목을 뺀다','폐차를 굴린다','덮개를 닫는다'],
 ['난간을 무너뜨린다','철문을 닫는다','빗장을 건다']
];
// Each row describes the three lanes, from left to right.
const patterns=[[-1,6,1],[1,-1,6],[6,1,-1],[6,-1,1],[1,6,-1],[-1,1,6]];
function formation(random=Math.random){
 const pool=patterns.map((_,i)=>i);
 return Array.from({length:3},()=>pool.splice(Math.floor(random()*pool.length),1)[0]);
}
function route(plan,turn,i,closed,seal){
 if(i===closed)return null;
 const cover=seal&&closed===-1?[4,2,0][turn]:0;
 return {delta:patterns[plan[turn]][i]-cover,closed:cover?i:closed};
}
function nightUnit(f){
 return {f,name:f.name,hp:100,mp:100,max:100,swept:0,tankTurns:f.liquidTank?3:0};
}
function chanceFor(grade){
 return [50,50,45,40,30,20][grade]??1;
}
// Wave indices are zero-based. The wave surcharge applies even on a successful guard.
const waveExtra=[0,3,6];
function outcome(i,ok,wave,delta=0){
 const {vital,sweep}=effects[i][ok?0:1];
 return {vital,sweep:Math.max(0,sweep+waveExtra[wave]+delta)};
}
const effects=[
 [{vital:0,sweep:0},{vital:0,sweep:10}],
 [{vital:-10,sweep:3},{vital:-15,sweep:10}],
 [{vital:5,sweep:5},{vital:-10,sweep:9}]
];
function resolveAction(p,i,roll,wave=0,delta=0){
 const ok=roll<chanceFor((p.trialGrade??p.f.grade))/100;
 const {vital,sweep}=outcome(i,ok,wave,delta);
 if(vital<0)p.nightHurt=true;
 p.hp=cl(p.hp+vital,0,100);
 p.mp=cl(p.mp+vital,0,100);
 p.swept=cl(p.swept+sweep,0,90);
 if(p.swept>80)p.death='휩쓸림 초과';
 else if(!p.hp||!p.mp)p.death=!p.hp&&!p.mp?'체력·정신력 소진':!p.hp?'체력 소진':'정신력 소진';
 const log=[];
 if(!p.death)tickTank(p,log);
 return {ok,log};
}
function resolveTurn(party,i,random=Math.random,wave=0,delta=0){
 return party.filter(p=>!p.death).map(p=>({p,before:p.swept,...resolveAction(p,i,random(),wave,delta)}));
}
function play(team,trial){
 return new Promise(resolve=>{
 const party=team.map(nightUnit);
 const root=document.createElement('div');root.id='ns';
 root.innerHTML='<style>'+style+'</style><article><header>뒷골목의 밤 <time></time><button class="right"></button><button id="hold">멈춤</button>'+(trial?'<button id="leave">시험 종료</button>':'')+'</header><section><canvas width="1080" height="540"></canvas><div class="cue"></div><aside aria-live="polite"></aside></section><div class="routes" hidden></div><div class="status"></div><footer></footer></article>';
 document.body.append(root);
 const $=s=>root.querySelector(s),c=$('canvas').getContext('2d'),cue=$('.cue'),note=$('aside'),foot=$('footer');

 let mode='story',wave=0,line=0,n=0,t=0,start=0,last=performance.now(),paused=false,raf,audio,sound=BGM.on,ok=false,action=0,type=0,hitAt=-10;
 const colors=['#69c4ed','#ff9257','#c69aff'],labels=['버티기','돌파','회피'];
 function tone(hz,end,dur){
  if(!sound||!window.AudioContext)return;
  audio??=new AudioContext();
  const a=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
  o.type='triangle';o.frequency.setValueAtTime(hz,a);o.frequency.exponentialRampToValueAtTime(end,a+dur);
  g.gain.setValueAtTime(.12,a);g.gain.exponentialRampToValueAtTime(.001,a+dur);
  o.connect(g).connect(audio.destination);o.start();o.stop(a+dur);
 }
 // Short filtered noise bursts for the shutters, dragging metal and hook impacts.
 function scrape(length,high,low,level){
  if(!sound||!window.AudioContext)return;
  audio??=new AudioContext();
  const a=audio.currentTime,src=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain();
  const buffer=audio.createBuffer(1,Math.ceil(length*audio.sampleRate),audio.sampleRate),data=buffer.getChannelData(0);
  for(let j=0;j<data.length;j++)data[j]=(Math.random()*2-1)*(.66+.34*Math.cos(j*.0019));
  src.buffer=buffer;filter.type='bandpass';filter.Q.value=3;
  filter.frequency.setValueAtTime(high,a);filter.frequency.exponentialRampToValueAtTime(low,a+length);
  g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(level,a+.02);g.gain.exponentialRampToValueAtTime(.001,a+length);
  src.connect(filter).connect(g).connect(audio.destination);src.start();
 }
 // A pair of detuned resonances gated into short, uneven radio clicks.
 function chatter(side,delay=0){
  if(!sound||!window.AudioContext)return;
  audio??=new AudioContext();
  const pan=audio.createStereoPanner();pan.pan.value=side;
  const gate=audio.createGain(),now=audio.currentTime+delay;
  gate.connect(pan).connect(audio.destination);gate.gain.setValueAtTime(0,now);
  for(const [offset,width] of [[0,.063],[.094,.039],[.19,.13],[.36,.04],[.52,.085]]){
   const a=now+offset;
   gate.gain.setValueAtTime(0,a);gate.gain.linearRampToValueAtTime(.042,a+.005);
   gate.gain.exponentialRampToValueAtTime(.0001,a+width);
  }
  for(const base of [84,121]){
   const o=audio.createOscillator(),filter=audio.createBiquadFilter();
   o.type='sawtooth';o.frequency.setValueAtTime(base*(1+side*.15),now);
   o.frequency.exponentialRampToValueAtTime(base*.69,now+.63);
   filter.type='bandpass';filter.Q.value=6;
   filter.frequency.setValueAtTime(base*13,now);filter.frequency.exponentialRampToValueAtTime(base*4,now+.51);
   o.connect(filter).connect(gate);o.start(now);o.stop(now+.64);
  }
 }
 const mute=$('.right');function volume(){mute.textContent=sound?'효과음 켜짐':'효과음 꺼짐'}
 volume();mute.onclick=()=>{sound=!sound;if(!sound){audio?.close();audio=null}volume();tone(600,220,.14)};
 function finish(r){
  cancelAnimationFrame(raf);document.removeEventListener('keydown',key,true);
  document.removeEventListener('visibilitychange',hide);audio?.close();root.remove();resolve(r);
 }
 if(trial)$('#leave').onclick=()=>finish(null);
 function pause(){
  paused=!paused;if(paused)audio?.suspend();else audio?.resume();$('#hold').textContent=paused?'계속':'멈춤';
  $('section').style.filter=paused?'brightness(.38)':'';
  foot.inert=paused;$('.routes').inert=paused;
  last=performance.now();
 }
 function hide(){if(document.hidden&&!paused)pause()}
 $('#hold').onclick=pause;
 document.addEventListener('visibilitychange',hide);
 function key(e){
  if(e.target?.tagName==='SELECT'||e.ctrlKey||e.altKey||e.metaKey)return;
  if(!['1','2','3','Escape',' '].includes(e.key))return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  if(e.key==='Escape')pause();
  else if(!paused&&e.key!==' ')foot.children[+e.key-1]?.click();
  else if(!paused&&foot.children.length===1)foot.firstChild.click();
 }
 document.addEventListener('keydown',key,true);
 function buttons(items){
  foot.replaceChildren();items.forEach(([text,fn])=>{
   const b=document.createElement('button');b.innerHTML=text;b.disabled=!fn;b.onclick=()=>{if(!paused)fn()};foot.append(b);
  });
 }
 function say(who,text){
  note.hidden=false;note.innerHTML='<b>'+who+'</b><br>'+text;
  note.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:190});
 }
 function story(){
  mode='story';board.hidden=true;start=t;$('.status').replaceChildren();cue.textContent='';
  const level=dangerLevel(party),scene=nightScene(wave,level,party.some(p=>p.death));
  if(wave)cue.textContent='휩쓸림 '+level+' / 90';
  const [who,text]=scene[line];
  if(wave){
   // Keep the interactive rescue separate from the aftermath.
   const stop=scene.slice(line).map(row=>!!row[2]).indexOf(true);
   const lastLine=stop<0?scene.length-1:line+stop;
   say(scene[line][0],scene.slice(line,lastLine+1).map(([speaker,words],index)=>
    (index&&[rookie,senior].includes(speaker)?'<b>'+speaker+'</b>　':'')+words).join('<br>'));
   line=lastLine;
  }else say(who,text);
  if(!wave&&line===3){
   chatter(-.84,.42);chatter(.68,1.19);tone(112,31,.64);scrape(.42,920,85,.95);scrape(2.8,4500,900,.23);
   buttons([['아는 곳까지 죽도록 달린다<small>내일 전원 피로</small>',()=>finish({choice:1})],['아무 곳의 문을 걷어찬다<small>내일 금기 사냥꾼 출동</small>',()=>finish({choice:2})],['벽을 등지고 싸운다<small>두 사람을 호위한다</small>',ready]]);
  }else buttons([[scene[line][2]||(line+1<scene.length?'다음 ›':wave===3?'의뢰비 받기':'앞을 막아선다'),()=>{
   if(scene[line][2]){hitAt=t;tone(1350,85,.46)}
   if(++line<scene.length)story();else if(wave===3)end(true);else ready();
  }]]);
 }
 function roster(results=[]){
  const status=$('.status');status.replaceChildren();
  for(const p of party){
   const item=document.createElement('div'),result=results.find(r=>r.p===p);
   item.innerHTML=esc(p.name)+' · '+((p.trialGrade??p.f.grade)===0?'특색':(p.trialGrade??p.f.grade)+'급')+
    (p.death?'<small>'+p.death+' · 사망</small>':
     ' · '+chanceFor((p.trialGrade??p.f.grade))+'%'+(result?'<span class="outcome" style="color:'+(result.ok?'#94e0ca':'#ff9685')+'">'+(mode==='run'?'직전 '+labels[action]+' ':'')+(result.ok?'성공':'실패')+'</span>':'')+
     '<small>체력 '+p.hp+' · 정신력 '+p.mp+'　휩쓸림 '+p.swept+'/90'+(result?' (+'+(p.swept-result.before)+')':'')+'</small>'+
     '<div class="meter"><i style="width:'+p.swept/90*100+'%;background:'+(p.swept>=70?'#ff443e':'#ba6860')+'"></i></div>');
   status.append(item);
  }
 }
 const board=$('.routes');
 let plan=[],lastResults=[],peak=0,beat=null,closed=-1,seal=false,report='';
 const sign=x=>x>0?'+'+x:String(x);
 function ready(){
  mode='ready';closed=-1;seal=false;beat=null;report='';plan=formation();roster();
  if(wave)return run();
  say('초록색 문까지 · 세 구역을 지나야 한다','한 줄에 한 턴씩, 일행이 지날 길을 고르세요. 성공 여부는 각자 판정합니다.<br>구역마다 한 번, 첫 턴에 길을 막으면 휩쓸림 증가량이 4, 둘째 턴에는 2 줄어듭니다. 막은 길은 그 구역을 벗어날 때까지 쓸 수 없습니다.<small>휩쓸림 80 초과 또는 체력·정신력 중 하나라도 0이면 사망합니다.</small>');
  if(trial){
   const control=document.createElement('label');
   control.innerHTML='시험 등급　<select><option value="">현재 편성</option>'+[1,2,3,4,5,6].map(g=>'<option value="'+g+'">'+g+'급 · '+chanceFor(g)+'%</option>').join('')+'</select>';
   control.querySelector('select').onchange=e=>{
    for(const p of party)p.trialGrade=e.target.value?Number(e.target.value):undefined;
    roster();
   };
   note.append(control);
  }
  buttons([['호위를 시작한다',()=>run()]]);
 }
 function run(results=[]){
  mode='run';board.inert=false;start=t;type=patterns[plan[n%3]].indexOf(6);roster(results);choices();
  chatter([-.84,0,.84][type]);

  scrape([.62,1.48,.78,1.12][type],[140,3400,620,260][type],type===1?800:120,.41);
 }
 function choices(){
  const living=party.filter(p=>!p.death),turn=n%3,lanes=paths[wave];
  cue.innerHTML=(wave+1)+'파　'+streets[wave]+'　'+(turn+1)+' / 3<br><strong>'+lanes[type]+(type===closed?'에서 막혔다':'에 몰려든다')+'</strong>';
  const safe=patterns[plan[turn]].indexOf(-1);
  say(beat?'휩쓸림 '+beat[0]+' · '+beat[1]:report||['“선배, 셔터 붙잡고 계세요. 제가 밑으로 들어갈게요.”','“차 밑에 발 보여요? 벌써 저쪽까지 갔어요.”','“저기요! 초록색 문에 불 켜진 데!”'][wave],
   '이번 파도 휩쓸림 +'+(10+waveExtra[wave])+' · '+(safe===closed?'빈 길은 막혀 있다.':lanes[safe]+' 쪽이 비었다.'));
  board.hidden=false;
  board.innerHTML='<div class="grid"><small>경로</small>'+lanes.map(l=>'<strong>'+l+'</strong>').join('')+
   plan.map((id,j)=>'<small>'+(j===turn?'▶ ':'' )+(j+1)+'턴</small>'+patterns[id].map((v,i)=>{
    const blocked=i===closed&&j>=turn;
    return '<span class="'+(j<turn?'past ':j===turn?'now ':'')+(blocked?'shut':v===6?'hot':v<0?'clear':'')+'">'+
     (blocked?'봉쇄':v===6?'밀집 +6':v<0?'틈 −1':'통행 +1')+'</span>';
   }).join('')).join('')+'</div>';
  if(closed<0&&turn<2){
   const toggle=document.createElement('button');
   toggle.setAttribute('aria-pressed',String(seal));
   toggle.textContent=(seal?'✓ ':'')+'통과 후 길 막기　−'+(turn?2:4)+' · 이후 이 길은 봉쇄';
   toggle.onclick=()=>{if(!paused&&mode==='run'){seal=!seal;choices();board.querySelector('button').focus({preventScroll:true})}};
   board.append(toggle);
  }else board.innerHTML+='<small>'+(closed>=0?lanes[closed]+' 봉쇄 중':'마지막 턴')+' · 아래는 경로를 반영한 최종 변화량</small>';
  function describe({vital,sweep},title){
   const danger=living.filter(p=>p.hp+vital<=0||p.mp+vital<=0||p.swept+sweep>80);
   const risk=danger.length?'<b>'+danger.map(p=>esc(p.name)).join(', ')+' 사망</b>':'';
   return '<small class="effect"><span>'+title+'</span><div>체력·정신력 '+(vital?sign(vital):'유지')+
    '<br>휩쓸림 '+(sweep?sign(sweep):'유지')+risk+'</div></small>';
  }
  buttons(labels.map((label,i)=>{
   const path=route(plan,turn,i,closed,seal);
   if(!path)return [lanes[i]+'<small>봉쇄됨</small>',null];
   return ['<span style="color:'+colors[i]+'">'+lanes[i]+' · '+label+'</span>'+
    (seal?'<small>'+obstacles[wave][i]+'</small>':'')+
    describe(outcome(i,true,wave,path.delta),'성공')+describe(outcome(i,false,wave,path.delta),'실패'),()=>strike(i)];
  }));
 }
 function strike(i){
  const path=route(plan,n%3,i,closed,seal);
  if(!path)return;
  if(mode!=='run')return;
  mode='impact';action=i;start=hitAt=t;
  closed=path.closed;
  report=seal?obstacles[wave][i]+'. '+paths[wave][i]+' 쪽에서 쇠 두드리는 소리가 난다.':'';
  if(seal){tone(240,32,.72);scrape(.64,1600,78,.52)}
  seal=false;board.inert=true;
  const results=resolveTurn(party,i,Math.random,wave,path.delta);
  const successes=results.filter(r=>r.ok).length;
  ok=successes===results.length;n++;
  if(!report)report=ok?['벽을 짚고 버티는 사이 두 사람이 먼저 건너갔다.','어깨로 놈을 밀어냈다. 청년이 그 틈으로 선배를 끌고 간다.','머리 위로 갈고리가 지나갔다.'][i]:'뒤처진 일행의 옷자락에 갈고리가 걸렸다.';
  cue.innerHTML='<strong>'+labels[i]+' · '+successes+'명 성공</strong>';
  const lost=results.filter(r=>r.p.death).map(r=>esc(r.p.name));
  beat=crossing(results,peak);
  peak=Math.max(peak,dangerLevel(party));
  say(beat&&!lost.length&&n%3===0?beat[1]:lost.length?'호위 중 사망자 발생':n===9?'04:34 · 마지막 무리가 지나갔다':ok?['밀리지 않았다.','길이 뚫렸다.','갈고리가 빗나갔다.'][i]:'청소부가 더 가까이 붙었다.',
   (lost.length?lost.join(', ')+' 사망':'생존 '+results.length+'명')+
   results.flatMap(r=>r.log).map(line=>'<small>'+line+'</small>').join(''));
  scrape(.48,[210,4750,910][i],ok?65:190,.73);tone(ok?91:145,37,.31);
  if(!ok)chatter(.25,.18);
  if(lost.length)tone(72,23,1.4);
  lastResults=results;roster(results);
  if(n%3&&!party.every(p=>p.death)){
   for(const b of foot.children)b.disabled=true;
  }else {board.hidden=true;buttons([[party.every(p=>p.death)||n===9?'결과 확인':'다음 ›',advance]])}
 }
 function advance(){
  if(party.every(p=>p.death))return end(false);

  if(!trial&&n===6){ac('nightTwo');achCheck()}
  wave=n/3;line=0;story();
 }
 function end(win){
  mode='end';board.hidden=true;$('.status').replaceChildren();cue.textContent='';
  say(win?'남겨진 액화통':'호위 실패',win?party.filter(p=>!p.death).map(p=>esc(p.name)).join(', ')+'<br>'+tankDescription.split(' · ').slice(0,2).join(' · '):party.some(p=>p.death==='휩쓸림 초과')?'청년이 문밖으로 손을 뻗었다. 손에 잡힌 건 갈고리에 찢겨 나간 옷자락뿐이었다.':'마지막 해결사가 문 앞에서 무릎을 꿇었다. 청년이 어깨를 흔들어도 대답이 없었다.');
  buttons([['돌아가기',()=>finish({win,party})]]);
 }
 // The figures are negative space, with moving points of light above the fog.
 const bg=new Image();bg.src='/night-shift/passage.webp';
 const forms=[
  'M-37 0L-34 -33L-39 -46L-34 -69L-29 -70L-29 -83L-21 -87L-15 -86L-13 -76L-8 -78Q-10 -98 2 -99Q17 -100 14 -78L25 -72L35 -58L40 -34L35 -27L29 -47L20 -52L15 -37L23 0Z',
  'M-22 0L-20 -39L-28 -22L-32 -23L-30 -53L-23 -67L-19 -70L-19 -80L-11 -84L-7 -78Q-9 -96 1 -98Q12 -98 13 -84L12 -78L18 -76L21 -90L29 -89L27 -62L33 -33L30 -22L25 -40L17 -54L14 -30L23 0Z',
  'M-46 0L-44 -33L-38 -62L-24 -71L-18 -70Q-16 -94 -1 -94Q16 -93 16 -71L23 -72L23 -83L37 -80L39 -61L48 -31L41 -22L32 -45L26 -39L31 0Z'
 ].map(d=>new Path2D(d));
 const lens=document.createElement('canvas');lens.width=lens.height=64;
 const lc=lens.getContext('2d');
 glow(lc,32,32,32,'232,0,18',.49);glow(lc,32,32,13,'255,14,20',.95);
 lc.fillStyle='#ffafa3';lc.beginPath();lc.ellipse(32,32,5,3,0,0,7);lc.fill();
 const mass=Array.from({length:60},(_,i)=>{
  const row=i<23?0:i<40?1:i<52?2:3;
  const col=i-[0,23,40,52][row],frac=(col+.5+Math.sin(i*958)*.34)/[23,17,12,8][row];
  return {row,frac,phase:i*7.731,scale:.84+.26*Math.sin(i*26),shape:(i*5+row)%3};
 });
 function shade(x,y,h,phase,shape,amount){
  const sway=Math.sin(phase+t*2.8);
  c.save();c.translate(x+sway*h*.015,y+Math.sin(phase+t*5.6)*h*.009);
  c.scale(h*.009,h*.01);c.rotate(.038*sway);
  const ink=c.createLinearGradient(0,-66,0,0);
  ink.addColorStop(0,'#010207');ink.addColorStop(.35,'#020307fa');ink.addColorStop(1,'#05061100');
  c.fillStyle=ink;c.fill(forms[shape]);
  c.globalAlpha*=amount*(.86+.14*Math.sin(t*3+phase));
  const eyeY=shape===2?-81:-86;
  c.translate(1+sway*1.3,eyeY);c.rotate(Math.sin(phase)*.16);
  if(shape===2)c.drawImage(lens,-21,-9,42,18);
  else{
   c.drawImage(lens,-16,-11,22,22);c.drawImage(lens,-6,-11,22,22);
   if(shape===1)c.drawImage(lens,-8,-3,15,15);
  }
  c.restore();
 }
 const grain=document.createElement('canvas');grain.width=400;grain.height=120;
 const mist=grain.getContext('2d');
 for(let j=0;j<90;j++)glow(mist,35+Math.random()*330,49+Math.random()*24,10+Math.random()*34,'148,170,204',.052);
 const vignette=c.createRadialGradient(540,278,140,540,278,610);
 vignette.addColorStop(0,'#01000800');vignette.addColorStop(1,'#010009c4');
 function paint(){
  const dt=t-start,impact=mode==='impact',live=mode==='run',storyMode=mode==='story',ending=wave===3;
  const hooked=storyMode&&wave===2&&dangerLevel(party)>=40&&line<2,opening=storyMode&&!wave&&line<3;
  const reveal=storyMode&&!wave&&line===3;
  const age=t-hitAt,shock=cl(1-age*3),approach=live?.32:impact?1:0;
  const focus=ending||opening||storyMode&&wave===1;
  const door=ending||storyMode&&wave===1&&line===2;
  const beat=impact?Math.sin(Math.PI*cl(dt/.85)):0;
  const zoom=focus?(door?1.72:1.15)+.085*cl(dt/3):hooked?1.55:1.01+.085*approach+(action===1?.19:.035)*beat;
  const center=focus?(door?763:590):hooked?550:540;
  c.fillStyle='#04050b';c.fillRect(0,0,W,H);
  c.save();c.translate(540+shock*9*Math.sin(age*90),270+shock*7*Math.cos(age*75));
  if(impact&&action===2)c.rotate(.052*beat);
  c.scale(zoom,zoom);c.translate(-center,focus?-290:hooked?-334:-270);
  if(bg.naturalWidth)c.drawImage(bg,0,0,W,H);
  const flood=opening||ending?0:reveal?cl((dt-.18)/2):1;
  if(flood){
   const pressure=cl(dangerLevel(party)/80);
   const surge=impact?Math.exp(-dt*3):0;
   const density=.23+wave*.16+pressure*.28;
   const red=impact&&!ok;
   glow(c,540,291,330,red?'163,17,28':'69,84,121',.34+density*.25);
   for(const {row,frac,phase,scale,shape} of mass){
    const wake=cl(flood*2.1-.5-.5*Math.sin(phase));
    if(!wake)continue;
    const split=impact&&action===1&&ok?Math.sign(frac-.5)*beat*185:0;
    const x=535+(frac-.5)*(612+row*37+pressure*110)+Math.sin(t*.72+phase)*8+split;
    const y=288+row*39+Math.sin(phase)*16+pressure*18;
    const h=(79+row*28+pressure*41)*scale;
    c.globalAlpha=wake*(.5+row*.15);
    shade(x,y,h,phase,shape,1);
   }
   c.globalAlpha=1;
   if(live||impact||hooked){
    // Different silhouettes break from the crowd in each approach.
    const anchors=[[.18],[.5],[.82]][hooked?1:type];
    for(const u of anchors){
     const recoil=impact&&ok?cl(dt*2):0;
     const depth=density+surge*.52-recoil*.52;
     const x=540+(u-.5)*900*(1-surge*.54)+(impact&&action===2?360*beat:impact&&action===1&&ok?Math.sign(u-.5)*390*beat:0);
     const h=240+depth*175;
     glow(c,x,296,206,'72,81,103',.25);
     shade(x,486+depth*40,h,5*u,type%3,1);
    }
   }
  }
  for(let j=0;j<4;j++){
   c.globalAlpha=.38;c.drawImage(grain,260*j-160+Math.sin(j+t*.32)*120,360+j*19,641,100);
  }
  c.globalAlpha=1;
  if(ending)glow(c,805,186,608,'181,198,226',.34);
  if(reveal&&dt<.6){
   c.fillStyle='rgba(0,0,6,'+(.85*cl(1-dt/.6))+')';c.fillRect(0,0,W,H);
  }
  if(shock)glow(c,530,280,520,ok?'133,159,192':'201,8,20',shock*.27);
  c.restore();
  c.fillStyle=vignette;c.fillRect(0,0,W,H);c.strokeStyle='#dddfff20';c.lineWidth=1;c.beginPath();
  for(let i=0;i<150;i++){
   const x=(i*371+1200-t*60%1200)%1200,y=(i*233+t*(480+i))%580;
   c.moveTo(x,y);c.lineTo(x-2,y+13);
  }c.stroke();
 }
 function loop(now){
  if(!root.isConnected)return finish(null);
  if(!paused){
   t+=cl((now-last)/1000,0,.1);
   if(mode==='impact'&&n%3&&t-start>=.82&&!party.every(p=>p.death))run(lastResults);
   const m=mode==='story'&&!wave&&line<3?13:14+Math.floor((n)*80/9);
   const clock='0'+(3+Math.floor(m/60))+':'+String(m%60).padStart(2,'0');
   if($('time').textContent!==clock)$('time').textContent=clock;
   paint();
  }
  last=now;raf=requestAnimationFrame(loop);
 }
 story();raf=requestAnimationFrame(loop);
 });
}
return {play};
})();
