/* The alley is the only image. Shadows, fog and eye glints are drawn on the canvas. */
const NightShift=(()=>{
const W=1080,H=540,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function glow(c,x,y,r,rgb,a){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
const thresholds=[
 [20,'발밑에 있던 흰 차선이 벌써 두 걸음 뒤에 있다.'],
 [40,'등 뒤로 호스가 스쳤다. 뜨거운 액체가 옷깃을 타고 흘러내린다.'],
 [60,'발끝으로 바닥을 더듬었다. 구두 밑창이 청소부의 발등에 닿았다.'],
 [75,'허리띠가 갈비뼈까지 올라왔다. 숨이 반밖에 안 들어간다.'],
 [80,'허리의 고리가 반쯤 열렸다. 엄지로 겨우 눌러 닫았다.']
];
function dangerLevel(party){
 return Math.max(0,...party.filter(p=>!p.death).map(p=>p.swept));
}
function crossing(results,peak=0){
 const level=dangerLevel(results.map(r=>r.p));
 const before=Math.max(peak,...results.map(r=>r.before));
 return thresholds.filter(([mark])=>before<mark&&mark<=level).at(-1);
}
function nightScene(wave,level,party){
 const alive=party.filter(p=>!p.death),dead=party.filter(p=>p.death);
 const speaker=alive.find(p=>!p.f.isLeader)||alive[0];
 const name=esc(speaker.name),solo=alive.length===1;
 const close=speaker.f.trust>=70,cynic=speaker.f.personality==='냉소';
 if(!wave)return [
  ['03:09　열쇠 두 개','야간 의뢰를 끝내고 숙소에 도착했다. 주머니 속에서 열쇠 두 개가 부딪쳤다. 이가 부러진 206호. 그 대신 받은 207호.'],
  ['03:12　207호','찰칵. 잠금쇠가 풀렸다. 어깨로 밀어도 문은 꼼짝을 안 했다. 문틀을 짚었다가 손을 뗐다. 손바닥에 물집이 잡혔다.'],
  [name,solo?'문 아래로 용접 자국이 이어져 있다. 방을 바꾼 지 겨우 십 분 됐는데.':cynic?'“참 부지런들 하셔. 우리 방 바꾼 지 십 분 됐나?”':'“문틀을 따라 쭉 붙여 놨어요. 만지지 마세요. 아직 뜨거워요.”'],
  ['03:13　고가 아래','옆집에서 빗장 거는 소리가 났다. 길 건너편부터 가로등이 하나씩 가려졌다. 고가 밑에서 쇠 긁는 소리가 났다.']
 ];
 if(wave===1)return [
  ['03:40　두 번째 물결',level<20?'기둥에 묻은 흰 페인트가 어깨에 찍혔다. 바로 옆에서 열쇠 두 개가 달그락거렸다.':'신발 밑에서 인도 턱이 사라졌다. 차도까지 떠밀려 나오자 주머니 속 열쇠가 허벅지를 찔렀다.'],
  [name,solo?'부러진 열쇠를 왜 들고 나왔을까. 버리려고 꺼냈다가 다시 쥐었다.':close?'“손 좀 줘 봐. 손가락 다 움직여? 열쇠는 내가 가지고 있을게.”':cynic?'“그 방, 내일 방값부터 받아 와요. 두 배로.”':'“그거 버리지 마세요. 나중에 두 개 다 필요할 것 같아요.”']
 ];
 if(wave===2)return [
  ['철제 난간',level<20?'청소부 한 놈이 난간을 스치며 지나갔다. 등에 달린 통 하나가 빠져 기둥 밑으로 굴렀다.':
   level<40?'난간에 걸린 호스가 늘어지다 끊어졌다. 발치까지 굴러온 액화통을 구두로 멈춰 세웠다.':
   level<60?'갈고리가 허리띠를 꿰고 지나갔다. 끌려가며 붙든 액화통이 통째로 빠졌다. 등을 바닥에 찧었다.':
   '발이 허공에 떴다. 청소부 등에 매달린 통을 잡았다. 버클이 뜯어지며 통과 함께 바닥에 떨어졌다.'],
  [name,solo?'시계를 확인했다. 네 시 칠 분. 알람을 맞춰 둔 시각까지 이십칠 분 남았다.':close?'“아까부터 시계만 보네. 알람 울리면 내가 알려 줄게.”':'“저쪽 좀 봐요. 저 간판, 아까 우리가 지나온 데 있던 거죠?”']
 ];
 const roll=dead.length?'출동 명단을 짚어 가며 다시 불렀다. '+dead.map(p=>esc(p.name)).join(', ')+'. 대답이 없었다.':
  solo?'주머니에서 알람이 울렸다. 몇 번이나 헛손질을 하고서야 끌 수 있었다.':
  '알람을 끄고 한 사람씩 이름을 불렀다. 마지막 대답은 난간 너머에서 들려왔다.';
 const cost=level<40?'기둥 그늘에 액화통이 남아 있었다.':level<60?'한쪽 무릎이 말을 안 들었다. 한참을 기어서 액화통까지 갔다.':
  level<75?'허리띠를 풀었다. 살에 파고든 자리에 피가 배어 나왔다.':
  level<80?'손바닥에 박힌 유리 조각을 이로 뽑았다. 몇 조각은 그대로 두었다.':'옷자락이 갈고리 끝에 걸려 있었다. 천이 찢어지면서 무릎이 바닥에 닿았다.';
 return [['04:34　고가 아래',roll+' '+cost],
  ['206호','모퉁이를 돌다 멈췄다. 206호 문에도 용접 자국이 있었다. 그 옆방도, 건너편 방도 멀쩡했다.'],
  [name,solo?'부러진 열쇠를 다시 주머니에 넣었다. 방을 바꾼 걸 누가 알았더라.':cynic?'“두 방 다 해 놨네. 우리한테 쓴 품값이 얼마야.”':'“우리 방 바꾼 얘기, 누구한테 했어요?”']];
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
#ns .progress:not([hidden]){display:flex;align-items:center;padding:6px 16px;gap:4px;background:#0a0c12}
#ns .progress i{flex:1;height:4px;background:#373641}
#ns .progress i:nth-child(3n){margin-right:7px}
#ns .progress .done{background:#a3584f}
#ns .progress .current{background:#ffdaab;box-shadow:0 0 6px #f2935d}
#ns .progress span{color:#f4d3b0;font-size:12px}
#ns .intent{min-height:2.8em;color:#e2d8cd}
#ns footer .effect{border-top:1px solid #ffffff12}
#ns footer strong{font-size:16px}
#ns footer button:disabled{color:#a99f98}
#ns article:has(.progress:not([hidden])) canvas{height:clamp(184px,calc(100dvh - 460px),470px);object-fit:cover}
#ns article:has(.progress:not([hidden])) aside{font-size:14px;padding:30px 4% 10px}
#ns article:has(.progress:not([hidden])) .cue strong{font-size:18px}
@media(max-width:650px){#ns article:has(.progress:not([hidden])) canvas{height:clamp(130px,24dvh,220px)}#ns article:has(.progress:not([hidden])) aside{padding:8px;min-height:74px}#ns .progress:not([hidden]){padding:7px 9px}}
@media(max-width:900px){#ns footer .effect{display:block;text-align:center;padding:0}#ns footer .effect span{display:block}}
@media(min-width:651px){#ns footer button{padding:7px 4px}#ns .status>div{font-size:12px}}
#ns .cue{position:absolute;left:4%;top:4%;padding:5px 12px;background:#070912bd;color:#ffe5c8;font-weight:800;text-shadow:0 2px 5px black;white-space:pre-line}
#ns .cue strong{font-size:clamp(20px,3vw,34px)}
@media(max-width:650px){#ns article{width:100%}#ns header,#ns footer,#ns .status{padding:8px;gap:5px}#ns button{font-size:13px;padding:8px}#ns small{font-size:11px}#ns canvas{height:min(60vw,350px);object-fit:cover}#ns aside{position:relative;padding:10px 14px;min-height:90px}#ns .cue{top:4%;left:3%}#ns footer button{min-width:29%}#ns header{letter-spacing:0}#ns time{font-size:16px}}
`;
// The clock and the story follow resolved turns. Neither changes the roll.
const surges=[
 [0,'고가 아래','기둥 옆으로 청소부가 두 줄씩 지나간다. 바깥쪽 한 놈이 갈고리를 이쪽으로 돌렸다.',
  ['기둥에 어깨를 댄다','놈의 등 뒤로 파고든다','턱 아래로 몸을 낮춘다']],
 [1,'인도 턱','어디선가 날아온 간판이 인도 턱에 걸렸다. 철판이 밀려오며 아스팔트를 긁는다.',
  ['간판을 밟아 누른다','철판을 밟고 뛰어넘는다','모서리를 비켜선다']],
 [2,'첫 번째 무리의 끝','청소부의 호스가 발목에 감겼다. 저 앞에서 놈이 보폭을 넓힌다.',
  ['발뒤꿈치로 호스를 밟는다','놈보다 앞서 달린다','발목을 틀어 뺀다']],
 [1,'차도','맞은편에서 번쩍이던 눈이 일제히 낮아졌다. 갈고리 끝이 무릎 높이로 날아온다.',
  ['무기로 갈고리를 받는다','팔 안쪽으로 파고든다','무릎을 끌어올린다']],
 [2,'옆 골목','골목에서 밀려든 청소부들이 큰길의 무리와 뒤엉켰다. 등과 등 사이가 좁아진다.',
  ['팔꿈치로 자리를 지킨다','어깨가 닿기 전에 뛴다','옆으로 몸을 튼다']],
 [0,'철제 난간','난간 사이로 삐져나온 갈고리가 옷깃을 훑는다. 뒤쪽에서 호스가 팽팽하게 당겨진다.',
  ['난간을 움켜쥔다','난간 끝까지 달린다','옷깃을 빼고 숙인다']],
 [2,'마지막 물결','기둥 아래에 떨어졌던 간판이 청소부들의 등 위로 떠오른다. 그 아래로 발이 빼곡하다.',
  ['무릎을 굽혀 버틴다','앞 무리의 뒤를 쫓는다','철판이 기우는 쪽을 피한다']],
 [0,'가로등 아래','머리 위에서 유리 깨지는 소리가 났다. 젖은 바닥에 파편이 튀고, 발밑이 캄캄해졌다.',
  ['발을 디딘 채 버틴다','불이 켜진 쪽으로 뛴다','발소리를 듣고 비켜선다']],
 [2,'04:25','저 멀리서부터 창문에 불이 들어온다. 골목 끝을 돌아 나온 마지막 무리가 시야를 가린다.',
  ['고개를 묻고 버틴다','벌어진 틈을 통과한다','갈고리 아래로 구른다']]
];
const aftermath=[
 ['갈고리가 기둥을 찍었다.','놈의 등에서 새는 열기가 뺨을 스쳤다.','머리 위로 갈고리가 지나갔다.'],
 ['구두 밑에서 간판이 접혔다.','등 뒤에서 철판이 부딪쳤다.','뾰족한 모서리가 옷단만 베고 갔다.'],
 ['호스가 신발 밑에서 빠져나갔다.','두어 걸음 만에 호스가 헐거워졌다.','발목에 감긴 호스가 풀렸다.'],
 ['무기를 타고 쇳소리가 울렸다.','갈고리가 등 뒤에서 닫혔다.','바짓단에 작은 구멍이 뚫렸다.'],
 ['겨우 숨 쉴 자리를 남겼다.','어깨가 맞붙기 직전에 빠져나왔다.','가슴팍에 스친 호스가 뜨거웠다.'],
 ['난간이 휘었지만 손은 놓치지 않았다.','난간 끝에서 호스가 걸렸다.','갈고리가 빈 옷깃을 물었다.'],
 ['발바닥이 아직 바닥에 닿아 있다.','한 사람이 설 자리가 났다.','간판이 어깨 옆으로 떨어졌다.'],
 ['유리가 밑창에 박혔다.','가로등 불빛 아래로 발을 디뎠다.','바로 옆에서 유리가 으스러졌다.'],
 ['마지막 발소리가 멀어졌다.','마지막 무리의 등 뒤로 하늘이 보였다.','바닥에 댄 귀로 발소리가 멀어지는 게 들렸다.']
];
const actions=['버티기','돌파','회피'];
const waveSweep=[10,13,16];
// [HP and MP change, reduction of this turn's incoming sweep]
const effects=[
 [[0,10],[0,0]],
 [[-10,7],[-15,0]],
 [[5,5],[-10,1]]
];
function outcome(i,ok,wave){
 const [vital,reduction]=effects[i][ok?0:1];
 return {vital,sweep:waveSweep[wave]-reduction};
}
function nightUnit(f){
 return {f,name:f.name,hp:100,mp:100,max:100,swept:0,tankTurns:f.liquidTank?3:0};
}
function chanceFor(grade){
 return [50,50,45,40,30,20][grade]??1;
}
function forecast(p,i,ok,wave){
 const {vital,sweep}=outcome(i,ok,wave);
 const hp=cl(p.hp+vital,0,100),mp=cl(p.mp+vital,0,100),swept=cl(p.swept+sweep,0,90);
 const death=swept>80?'휩쓸림 초과':!hp&&!mp?'체력·정신력 소진':!hp?'체력 소진':!mp?'정신력 소진':undefined;
 return {hp,mp,swept,death};
}
function resolveAction(p,i,roll,wave=0){
 const ok=roll<chanceFor(p.trialGrade??p.f.grade)/100;
 const next=forecast(p,i,ok,wave);
 if(next.hp<p.hp)p.nightHurt=true;
 Object.assign(p,next);
 const log=[];
 if(!p.death)tickTank(p,log);
 return {ok,log};
}
function resolveTurn(party,i,random=Math.random,wave=0){
 return party.filter(p=>!p.death).map(p=>({p,before:p.swept,...resolveAction(p,i,random(),wave)}));
}
function play(team,trial){
 return new Promise(resolve=>{
 const party=team.map(nightUnit);
 const root=document.createElement('div');root.id='ns';
 root.innerHTML='<style>'+style+'</style><article><header>뒷골목의 밤 <time></time><button class="right"></button><button id="hold">멈춤</button>'+(trial?'<button id="leave">시험 종료</button>':'')+'</header><section><canvas width="1080" height="540"></canvas><div class="cue"></div><aside aria-live="polite"></aside></section><div class="progress" hidden></div><div class="status"></div><footer></footer></article>';
 document.body.append(root);
 const $=s=>root.querySelector(s),c=$('canvas').getContext('2d'),cue=$('.cue'),note=$('aside'),foot=$('footer');

 let mode='story',wave=0,line=0,n=0,t=0,start=0,last=performance.now(),paused=false,raf,audio,sound=BGM.on,ok=false,action=0,type=0,hitAt=-10;
 const colors=['#69c4ed','#ff9257','#c69aff'];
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
  foot.inert=paused;$('.progress').inert=paused;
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
  const level=dangerLevel(party),scene=nightScene(wave,level,party);
  const [who,text]=scene[line];
  if(wave)cue.textContent='휩쓸림 '+level+' / 90';
  if(wave===1||wave===2){
   say(who,text+'<br><b>'+scene[1][0]+'</b>　'+scene[1][1]);
   line=1;
  }else say(who,text);
  if(!wave&&line===3){
   chatter(-.84,.42);chatter(.68,1.19);tone(112,31,.64);scrape(.42,920,85,.95);scrape(2.8,4500,900,.23);
   buttons([['아는 곳까지 죽도록 달린다<small>내일 전원 피로</small>',()=>finish({choice:1})],['아무 곳의 문을 걷어찬다<small>내일 금기 사냥꾼 출동</small>',()=>finish({choice:2})],['거리에서 밤을 넘긴다<small>04:34까지 생존</small>',ready]]);
  }else buttons([[line+1<scene.length?'다음 ›':wave===3?'사무소로 돌아간다':'다음 물결',()=>{
   if(++line<scene.length)story();else if(wave===3)end(true);else ready();
  }]]);
 }
 function roster(results=[]){
  const status=$('.status');status.replaceChildren();
  for(const p of party){
   const item=document.createElement('div'),result=results.find(r=>r.p===p);
   item.innerHTML=esc(p.name)+' · '+((p.trialGrade??p.f.grade)===0?'특색':(p.trialGrade??p.f.grade)+'급')+
    (p.death?'<small>'+p.death+' · 사망</small>':
     ' · '+chanceFor((p.trialGrade??p.f.grade))+'%'+(result?'<span class="outcome" style="color:'+(result.ok?'#94e0ca':'#ff9685')+'">'+(mode==='run'?'직전 '+actions[action]+' ':'')+(result.ok?'성공':'실패')+'</span>':'')+
     '<small>체력 '+p.hp+' · 정신력 '+p.mp+'　휩쓸림 '+p.swept+'/90'+(result?' (+'+(p.swept-result.before)+')':'')+'</small>'+
     '<div class="meter"><i style="width:'+p.swept/90*100+'%;background:'+(p.swept>=70?'#ff443e':'#ba6860')+'"></i></div>');
   status.append(item);
  }
 }
 const board=$('.progress');
 let report="",lastResults=[],peak=0,beat=null;
 const sign=x=>x>0?'+'+x:String(x);
 function ready(){
  mode='ready';beat=null;report='';lastResults=[];roster();
  if(wave)return run();
  say('고가 아래','시계에 맞춰 둔 알람은 4시 34분. 벌써 발밑으로 갈고리가 하나 지나갔다.'+
   '<small>세 번의 물결을 각 3턴씩 견디세요. 매 턴 고른 행동을 전원이 함께 하고 성공 여부는 각자 판정합니다. 휩쓸림이 80을 넘거나 체력 또는 정신력이 0이면 사망합니다.</small>');
  if(trial){
   const control=document.createElement('label');
   control.innerHTML='시험 등급　<select><option value="">현재 편성</option>'+[1,2,3,4,5,6].map(g=>'<option value="'+g+'">'+g+'급 · '+chanceFor(g)+'%</option>').join('')+'</select>';
   control.querySelector('select').onchange=e=>{
    for(const p of party)p.trialGrade=e.target.value?Number(e.target.value):undefined;
    roster();
   };
   note.append(control);
  }
  buttons([['첫 번째 물결',()=>run()]]);
 }
 function run(results=[]){
  mode='run';board.inert=false;start=t;type=surges[n][0];roster(results);choices();
  chatter([-.84,0,.84][type]);

  scrape([.62,1.48,.78,1.12][type],[140,3400,620,260][type],type===1?800:120,.41);
 }
 function choices(){
  const living=party.filter(p=>!p.death),[,title,detail,options]=surges[n];
  cue.innerHTML=(wave+1)+'파　'+(n%3+1)+' / 3　휩쓸림 +'+waveSweep[wave]+'<br><strong>'+title+'</strong>';
  const previous=lastResults.filter(r=>r.p.death).map(r=>esc(r.p.name));
  const lead=previous.length?previous.join(', ')+' 사망':beat?'휩쓸림 '+beat[0]+' · '+beat[1]:report;
  if(lead)say(lead,detail);
  else note.textContent=detail;
  board.hidden=false;
  board.innerHTML=Array.from({length:9},(_,j)=>'<i class="'+(j<n?'done':j===n?'current':'')+'"></i>').join('')+
    '<span>04:34까지 '+(9-n)+'턴</span>';
  function describe(i,ok){
   const {vital,sweep}=outcome(i,ok,wave);
   const danger=living.filter(p=>forecast(p,i,ok,wave).death);
   const risk=danger.length?'<b>'+danger.map(p=>esc(p.name)).join(', ')+' 사망</b>':'';
   return '<small class="effect"><span>'+(ok?'성공':'실패')+'</span><div>체력·정신력 '+(vital?sign(vital):'유지')+
    '<br>휩쓸림 '+(sweep?sign(sweep):'유지')+risk+'</div></small>';
  }
  buttons(actions.map((label,i)=>[
   '<strong style="color:'+colors[i]+'">'+label+'</strong><small class="intent">'+options[i]+'</small>'+
    describe(i,true)+describe(i,false),()=>strike(i)]));
 }
 function strike(i){
  if(mode!=='run')return;
  mode='impact';action=i;start=hitAt=t;
  const results=resolveTurn(party,i,Math.random,wave);
  const successes=results.filter(r=>r.ok).length;
  ok=successes===results.length;
  report=ok?aftermath[n][i]:successes?('뒤처진 사람을 기다리는 사이, 다음 무리가 코앞까지 다가왔다.'):
   ['버티던 발이 미끄러졌다.','빠져나가려던 틈이 닫혔다.','비켜선 쪽에서 갈고리가 날아왔다.'][i];
  n++;
  cue.innerHTML='<strong>'+actions[i]+' · '+successes+'명 성공</strong>';
  const lost=results.filter(r=>r.p.death).map(r=>esc(r.p.name));
  beat=crossing(results,peak);
  peak=Math.max(peak,dangerLevel(party));
  say(lost.length?'발소리에 목소리가 묻혔다.':beat?'휩쓸림 '+beat[0]+' · '+beat[1]:report,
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
  say(win?'남겨진 액화통':'전원 사망',win?party.filter(p=>!p.death).map(p=>esc(p.name)).join(', ')+'<br>'+tankDescription.split(' · ').slice(0,2).join(' · '):party.some(p=>p.death==='휩쓸림 초과')?'마지막 갈고리가 지나갔다. 207호 앞에 열쇠 두 개가 떨어져 있었다.':'고가 아래에서 알람이 울렸다. 끄는 사람은 없었다.');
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
  const door=ending&&line>0;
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
    const x=535+(frac-.5)*(612+row*37+pressure*110)+Math.sin(t*.72+phase)*8;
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
     const depth=density+surge*.52;
     const x=540+(u-.5)*900*(1-surge*.54);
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
   const m=mode==='story'&&!wave?[9,12,12,13][line]:[13,22,31,40,49,58,67,76,85,94][n];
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
