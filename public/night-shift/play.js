/* The street is drawn once at full resolution. Only actors, rain, focus and HUD move. */
const NightShift=(()=>{
const W=1080,H=540,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function glow(c,x,y,r,rgb,a){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
const scenes=[
 [['9급 해결사','“해결사님! 호위 한 건만 맡아 주십시오!”'],['골목 입구','벽에 기댄 남자의 바짓단을 타고 피가 고인다. 그 옆에 쭈그려 앉은 청년이 면허증을 꺼내 보인다.'],['9급 해결사','“선배가 다리를 다쳤어요. 오늘 받은 돈 다 드릴게요. 저기, 저 소리 들리시죠? 제발요.”'],['03:14','머리 위에서 철문이 쾅 닫혔다. 건너편 통로에서 쇠붙이가 바닥에 끌리는 소리가 난다.']],
 [['9급 해결사','“츠바이에서 호위 건이 하나 들어왔거든요. 손님은 집에 잘 모셔다드렸는데 돌아오는 길에 그만…….”'],['다친 해결사','“얘야. 호위를 맡겼으면 어디까지 모셔다 달란 얘길 해야지.”'],['9급 해결사','“아, 예! 통로 옆에 초록색 문 보이시죠? 저기가 저희 사무솝니다.”']],
 [['길 건너','지나가던 청소부의 갈고리가 코트 자락에 걸렸다. 청년이 비명을 지르며 차도로 끌려간다.'],['다친 해결사','“등에 멘 통! 버클 풀어!”'],['9급 해결사','“됐어요! 선배, 업히세요. 지금 건너면…….”'],['다친 해결사','“엎드려! 한 떼 더 온다!”']],
 [['사무소 앞','청년이 초록색 문 앞에 선배를 내려놓고 가슴팍을 더듬는다. 길 한복판에 액화통이 나뒹군다.'],['9급 해결사','“죄송합니다. 일당을 안주머니에 넣어 뒀는데…….”'],['다친 해결사','“길에 떨어진 저 통 말이야. 저걸로 의뢰비를 대신해도 되겠습니까?”'],['9급 해결사','“그래도 모자라면요?”'],['다친 해결사','“그럼 내 일당도 드려야지. 내 목숨값인데.”']]
];
const style=`
#ns{position:fixed;inset:0;z-index:9990;background:#04060af7;color:#efe9df;display:flex;overflow:auto;font:15px/1.55 system-ui,sans-serif;word-break:keep-all;touch-action:manipulation}
#ns *{box-sizing:border-box}#ns article{width:min(100%,1040px,126vh);margin:auto;background:#10131b;border:1px solid #38383e;box-shadow:0 25px 90px #000}
#ns header,#ns .status,#ns footer{display:flex;gap:9px;align-items:center;padding:10px 16px;flex-wrap:wrap}
#ns header{background:#12141b;border-bottom:1px solid #5d3b36;font-weight:750;letter-spacing:.1em}
#ns time{color:#e36a65;font:700 21px monospace}#ns small{display:block;font-size:12px;color:#b5b9c3;font-weight:400}
#ns button{cursor:pointer;background:#1a1f29;color:#eee;border:1px solid #444854;border-radius:3px;padding:9px 14px;line-height:1.4;font-weight:700;font-size:14px;box-shadow:none}
#ns button:hover,#ns button:focus-visible,#ns button.on{border-color:#ffc191;color:#ffcb9a;background:#262633}
#ns button:disabled{cursor:default;opacity:.56}
#ns section{position:relative;overflow:hidden;background:#090d15}
#ns canvas{display:block;width:100%;height:auto}
#ns aside{position:absolute;inset:auto 0 0;padding:55px 5% 20px;background:linear-gradient(transparent,#080a11e8 45%,#080a11);font-size:clamp(15px,1.55vw,18px);text-shadow:0 2px 2px #000}
#ns b{color:#f49e92}#ns .status{padding-bottom:0}#ns .status>div{flex:1 1 145px;border-left:2px solid #655452;padding-left:9px;font-size:13px}#ns footer button{flex:1;padding:12px 5px}#ns .right{margin-left:auto}
#ns .status:empty,#ns .cue:empty{display:none}
#ns footer small{margin-top:5px}
#ns .cue{position:absolute;left:4%;top:4%;padding:5px 12px;background:#070912bd;color:#ffe5c8;font-weight:800;text-shadow:0 2px 5px black;white-space:pre-line}
#ns .cue strong{font-size:clamp(20px,3vw,34px)}
@media(max-width:650px){#ns article{width:100%}#ns header,#ns footer,#ns .status{padding:8px;gap:5px}#ns button{font-size:13px;padding:8px}#ns small{font-size:11px}#ns canvas{height:min(60vw,350px);object-fit:cover}#ns aside{position:relative;padding:10px 14px;min-height:90px}#ns .cue{top:4%;left:3%}#ns footer button{min-width:29%}#ns header{letter-spacing:0}#ns time{font-size:16px}}
`;
const threats=[
 ['일제 돌진','앞줄이 어깨를 맞대고 달려든다.'],
 ['갈고리 견인','늘어진 줄이 팽팽해진다. 줄을 끊을 틈이 보인다.'],
 ['양쪽 포위','양옆에서 몰려온다. 왼쪽 벽에 한 사람이 빠져나갈 틈이 있다.'],
 ['후열 습격','몇 놈이 일행 뒤로 돌아간다.']
];
function formation(random=Math.random){
 const pool=[0,1,2,3];
 return Array.from({length:3},()=>pool.splice(Math.floor(random()*pool.length),1)[0]);
}
function nightUnit(f){
 return {f,name:f.name,hp:100,mp:100,max:100,swept:0,tankTurns:f.liquidTank?3:0};
}
function chanceFor(grade){
 return [50,50,45,40,30,20][grade]??1;
}
// Net change after the common +10. Guard cancels the increase on success.
const effects=[
 [{vital:0,sweep:0},{vital:0,sweep:10}],
 [{vital:-10,sweep:3},{vital:-15,sweep:10}],
 [{vital:5,sweep:5},{vital:-10,sweep:9}]
];
function resolveAction(p,i,roll){
 const ok=roll<chanceFor(p.f.grade)/100;
 const {vital,sweep}=effects[i][ok?0:1];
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
function resolveTurn(party,i,random=Math.random){
 return party.filter(p=>!p.death).map(p=>({p,...resolveAction(p,i,random())}));
}
function play(team,trial){
 return new Promise(resolve=>{
 const party=team.map(nightUnit);
 const root=document.createElement('div');root.id='ns';
 root.innerHTML='<style>'+style+'</style><article><header>뒷골목의 밤 <time></time><button class="right"></button><button id="hold">멈춤</button>'+(trial?'<button id="leave">시험 종료</button>':'')+'</header><section><canvas width="1080" height="540"></canvas><div class="cue"></div><aside></aside></section><div class="status"></div><footer></footer></article>';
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
  foot.inert=paused;
  last=performance.now();
 }
 function hide(){if(document.hidden&&!paused)pause()}
 $('#hold').onclick=pause;
 document.addEventListener('visibilitychange',hide);
 function key(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(!['1','2','3','Escape',' '].includes(e.key))return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  if(e.key==='Escape')pause();
  else if(!paused&&e.key!==' ')foot.children[+e.key-1]?.click();
  else if(!paused&&foot.children.length===1)foot.firstChild.click();
 }
 document.addEventListener('keydown',key,true);
 function buttons(items){
  foot.replaceChildren();items.forEach(([text,fn])=>{
   const b=document.createElement('button');b.innerHTML=text;b.onclick=()=>{if(!paused)fn()};foot.append(b);
  });
 }
 function say(who,text){
  note.hidden=false;note.innerHTML='<b>'+who+'</b><br>'+text;
  note.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:190});
 }
 function story(){
  mode='story';start=t;$('.status').replaceChildren();cue.textContent='';
  say(...scenes[wave][line]);
  if(!wave&&line===3){
   tone(112,31,.64);scrape(.42,920,85,.95);scrape(2.8,4500,900,.23);
   buttons([['아는 곳까지 죽도록 달린다<small>내일 전원 피로</small>',()=>finish({choice:1})],['아무 곳의 문을 걷어찬다<small>내일 금기 사냥꾼 출동</small>',()=>finish({choice:2})],['벽을 등지고 싸운다<small>두 사람을 호위한다</small>',ready]]);
  }else buttons([[wave===2&&line===1?'액화통 버클을 당긴다':line+1<scenes[wave].length?'다음 ›':wave===3?'의뢰비 받기':'앞을 막아선다',()=>{
   if(wave===2&&line===1){hitAt=t;tone(1350,85,.46)}
   if(++line<scenes[wave].length)story();else if(wave===3)end(true);else ready();
  }]]);
 }
 function roster(results=[]){
  const status=$('.status');status.replaceChildren();
  for(const p of party){
   const item=document.createElement('div'),result=results.find(r=>r.p===p);
   item.innerHTML=esc(p.name)+' · '+(p.f.grade===0?'특색':p.f.grade+'급')+
    (p.death?'<small>'+p.death+' · 사망</small>':
     ' · '+chanceFor(p.f.grade)+'%'+(result?(result.ok?' 성공':' 실패'):'')+
     '<small>체력 '+p.hp+' · 정신력 '+p.mp+'<br>휩쓸림 '+p.swept+' / 90</small>');
   status.append(item);
  }
 }
 let plan=[];
 function ready(){
  mode='ready';plan=formation();roster();
  say('제 '+(wave+1)+'파 · 세 턴',!wave?'체력과 정신력은 각각 100으로 시작합니다. 둘 중 하나가 0이 되거나 휩쓸림이 80을 넘으면 사망합니다. 선택한 행동은 전원이 함께 하고, 성공 여부는 각자 판정합니다.':'이번 파도는 '+plan.map(i=>threats[i][0]).join(' → ')+' 순서로 몰려옵니다.');
  buttons([['대응 준비',run]]);
 }
 function run(){
  mode='run';start=t;type=plan[n%3];roster();choices();
  tone(122,42,.55);scrape(1.36,320,2300,.31);
 }
 function choices(){
  const living=party.filter(p=>!p.death),next=plan[n%3+1];
  cue.innerHTML='제 '+(wave+1)+'파　'+(n%3+1)+' / 3<br><strong>'+threats[type][0]+'</strong>';
  say(threats[type][1],(next==null?'이번 파도 마지막 턴':'다음 턴 · '+threats[next][0])+
   '<small>매 턴 휩쓸림 +10 · 아래 수치는 행동 효과를 합친 변화량입니다.</small>');
  const sign=x=>x>0?'+'+x:String(x);
  function describe({vital,sweep}){
   const danger=living.filter(p=>p.hp+vital<=0||p.mp+vital<=0||p.swept+sweep>80).length;
   return '체력·정신력 '+(vital?sign(vital):'유지')+'<br>휩쓸림 '+(sweep?sign(sweep):'유지')+(danger?' <b>'+danger+'명 사망</b>':'');
  }
  buttons(labels.map((label,i)=>[
   '<span style="color:'+colors[i]+'">'+label+'</span>'+
   '<small>성공<br>'+describe(effects[i][0])+'</small><small>실패<br>'+describe(effects[i][1])+'</small>',()=>strike(i)]));
 }
 function strike(i){
  if(mode!=='run')return;
  mode='impact';action=i;start=hitAt=t;
  const results=resolveTurn(party,i);
  const successes=results.filter(r=>r.ok).length;
  ok=successes===results.length;n++;
  cue.innerHTML='<strong>'+labels[i]+' · '+successes+'명 성공</strong>';
  const lost=results.filter(r=>r.p.death).map(r=>esc(r.p.name));
  say('성공 '+successes+'명 · 실패 '+(results.length-successes)+'명',
   (lost.length?lost.join(', ')+' 사망':'생존 '+results.length+'명')+
   results.flatMap(r=>r.log).map(line=>'<small>'+line+'</small>').join(''));
  scrape(.59,ok?5100:680,190,.78);tone(ok?740:145,37,.31);tone(100,24,.6);
  roster(results);buttons([[party.every(p=>p.death)||n===9?'결과 확인':n%3?'다음 턴':'다음 ›',advance]]);
 }
 function advance(){
  if(party.every(p=>p.death))return end(false);
  if(n%3)return run();
  if(!trial&&n===6){ac('nightTwo');achCheck()}
  wave=n/3;line=0;story();
 }
 function end(win){
  mode='end';$('.status').replaceChildren();cue.textContent='';
  say(win?'남겨진 액화통':'호위 실패',win?party.filter(p=>!p.death).map(p=>esc(p.name)).join(', ')+'<br>'+tankDescription.split(' · ').slice(0,2).join(' · '):'호위를 맡은 해결사가 모두 사망했다.');
  buttons([['돌아가기',()=>finish({win,party})]]);
 }
 // Depth bands share small, colour-graded versions of the twelve walk frames.
 const far=[],near=[],art=name=>{const a=new Image();a.src='/night-shift/'+name+'.webp';return a};
 const tank=art('tank'),bg=art('passage');
 const frames=Array.from({length:24},(_,i)=>{
  const a=art(i);
  a.onload=()=>{
   for(const layer of i<12?[far,near]:[near]){
    const small=layer===far,size=small?144:480;
    const tile=document.createElement('canvas');tile.width=tile.height=size;
    const ctx=tile.getContext('2d');
    ctx.drawImage(a,0,0,size,size);
    const pixels=ctx.getImageData(0,0,size,size),p=pixels.data;
    for(let j=0;j<p.length;j+=4){
     if(!p[j+3])continue;
     const r=p[j],g=p[j+1],b=p[j+2],red=Math.max(0,r-g*1.15),v=Math.max(0,g-19)*(small?.24:.81);
     p[j]=4+v*.76+red*(small?.74:1.18);
     p[j+1]=5+v*.91;
     p[j+2]=10+v+Math.max(0,b-g)*.38;
    }
    ctx.putImageData(pixels,0,0);layer[i]=tile;
   }
  };return a;
 });
 const mass=Array.from({length:76},(_,i)=>{
  const row=i<25?0:i<46?1:i<63?2:3;
  const col=i-[0,25,46,63][row],frac=(col+.5+Math.sin(i*958)*.31)/[25,21,17,13][row];
  return {row,frac,phase:i*7.731,scale:.79+.4*Math.abs(Math.sin(i*26)),dir:Math.sin(i*19.73)>0?1:-1};
 });
 const grain=document.createElement('canvas');grain.width=400;grain.height=120;
 const mist=grain.getContext('2d');
 for(let j=0;j<90;j++)glow(mist,35+Math.random()*330,49+Math.random()*24,10+Math.random()*34,'148,170,204',.052);
 const vignette=c.createRadialGradient(540,278,140,540,278,610);
 vignette.addColorStop(0,'#01000800');vignette.addColorStop(1,'#010009c4');
 function paint(){
  const dt=t-start,impact=mode==='impact',live=mode==='run',storyMode=mode==='story',ending=wave===3;
  const hooked=storyMode&&wave===2&&line<2,opening=storyMode&&!wave&&line<3;
  const reveal=storyMode&&!wave&&line===3;
  const age=t-hitAt,shock=cl(1-age*3),approach=live?.32:impact?1:0;
  const focus=ending||opening||storyMode&&wave===1;
  const door=ending||storyMode&&wave===1&&line===2;
  const zoom=focus?(door?1.72:1.15)+.085*cl(dt/3):hooked?1.55:1.01+.085*approach;
  const center=focus?(door?763:590):hooked?550:540;
  c.fillStyle='#04050b';c.fillRect(0,0,W,H);
  c.save();c.translate(540+shock*9*Math.sin(age*90),270+shock*7*Math.cos(age*75));
  c.scale(zoom,zoom);c.translate(-center,focus?-290:hooked?-334:-270);
  if(bg.naturalWidth)c.drawImage(bg,0,0,W,H);
  function shadow(x,y,w){
   c.fillStyle='#01020ae0';c.beginPath();c.ellipse(x,y,w,w*.14,0,0,7);c.fill();
  }
  function actor(x,y,h,i,dir,small=false){
   const a=(small?far:near)[i]||near[0]||frames[0];if(!a.width)return;
   c.save();c.translate(x,y);c.scale(dir*.84,1);
   c.drawImage(a,-h*.5,-h*.905,h,h);
   if(!small||h>90){
    const flare=.55+.23*Math.sin(t*4+x);
    glow(c,h*.077,-h*.668,h*.063,'255,9,4',flare);
    if(small){c.fillStyle='#ff4e40';c.fillRect(h*.02,-h*.67,h*.016,h*.014);c.fillRect(h*.124,-h*.674,h*.013,h*.012);}
    glow(c,-h*.217,-h*.597,h*.14,'241,8,0',.26);
   }
   c.restore();
  }
  const flood=opening||ending?0:reveal?cl((dt-.25)/1.9):1;
  if(flood){
   const pressure=wave*.09+n*.019+.1*approach;
   for(const {row,frac,phase,scale,dir} of mass){
    const a=cl(flood*2-(.5+.5*Math.sin(phase)));
    if(!a)continue;
    const x=535+(frac-.5)*(596+row*29+pressure*270)+Math.sin(t*.7+phase)*9;
    const y=291+row*26+Math.sin(phase)*22+pressure*92;
    const h=(110+row*13+pressure*158)*scale;
    c.globalAlpha=a*(.5+row*.15);
    if(row===3)shadow(x,y,h*.23);
    actor(x,y,h,Math.floor(t*(6+row)+phase)%12,dir,true);
   }
   c.globalAlpha=1;
   c.fillStyle='rgba(5,7,16,.22)';c.fillRect(0,0,W,H);
  }
  const pull=hooked?cl(dt*.7+line)*157:wave===2?157*cl(1-age*1.6):0;
  if(hooked){
   c.beginPath();c.moveTo(345,257);c.quadraticCurveTo(401,398-pull*.35,1200,460);c.strokeStyle='#080912';c.lineWidth=9;c.stroke();c.strokeStyle='#c59772';c.lineWidth=2;c.stroke();
  }
  if(tank.naturalWidth&&(wave===2&&line>=2||ending)){
   const drop=ending?1:cl(age*1.8),x=445+147*drop,y=254+151*drop**2;
   shadow(x,425,53);c.save();c.translate(x,y);c.rotate(drop*1.64);
   c.drawImage(tank,-53,-53,106,106);c.restore();glow(c,x,y,65,'252,31,13',.28);
  }
  if(!focus&&!reveal&&!(wave===2&&storyMode&&line===2)){
   const dir=(live||impact)&&type===1?-1:1;
   const f=impact?cl(dt*2):0;
   const power=impact?1-(ok?.65:.23)*f:approach;
   const x=hooked?334:540-dir*((type===0&&live?120:265)*(1-power)+54*power);
   const idx=impact?Math.min(23,18+Math.floor(dt*14)):Math.floor(t*12)%12;
   const height=hooked?360:240+power*330;
   shadow(x,427+power*95,height*.26);
   actor(x,427+power*95,height,idx,dir);
   if(impact&&shock){
    c.strokeStyle=ok?'#d2e6ff':'#eb3225';c.lineWidth=8*shock;
    c.beginPath();c.arc(x,267,175,-2+dt*4,.5+dt*4);c.stroke();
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
  if(shock){
   glow(c,530,280,390,ok?'142,202,255':'255,83,32',shock*.6);
   for(let i=0;i<46;i++){
    const k=(1-shock)*(60+i*6);c.fillStyle=i%3?'#ffd574':'#fff';
    c.fillRect(530+Math.cos(i*8)*k,280+Math.sin(i*8)*k+age*94,shock*10,3);
   }
  }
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
