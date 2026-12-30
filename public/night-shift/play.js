/* The street is drawn once at full resolution. Only actors, rain, focus and HUD move. */
const NightShift=(()=>{
const W=1080,H=540,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function glow(c,x,y,r,rgb,a){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function street(){
 const a=document.createElement("canvas");a.width=W;a.height=H;
 const c=a.getContext('2d');let seed=121;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const line=(x,y,X,Y,col,w=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 box(0,0,W,H,'#17212c');glow(c,574,230,330,'247,122,77',.92);
 for(let j=0;j<43;j++){
  const x=rand()*W,y=70+rand()*200;
  box(x,y,90,300,'#211c26');box(x+9,y-40,2,60,'#1c1e2a');
  for(let k=0;k<20;k++)box(x+rand()*72,y+rand()*190,6,3,rand()<.5?'#683939':'#905149');
 }
 for(let j=0;j<12;j++){
  c.beginPath();c.moveTo(80,rand()*160-80);c.quadraticCurveTo(450+rand()*190,60+rand()*190,1060,rand()*140-75);
  c.strokeStyle='#151621';c.lineWidth=1+rand()*3;c.stroke();
 }
 for(let d of [-1,1]){
  c.save();if(d<0){c.translate(W,0);c.scale(-1,1)}
  for(let j=0;j<9;j++){
   const s=.15*Math.pow(1.32,j),x=540+292*s,y=306+105*s;
   box(x,-30,230*s,y+30,j%2?'#131823':'#101420');
   box(x,0,s*5,y,'#66413d');
   for(let h=0;h<4;h++){
    const Y=y-s*(182+104*h);
    box(x,Y,180*s,s*7,'#070d16');box(x,Y+6*s,s*176,s,'#495361');
    for(let k=0;k<5;k++){
     const X=x+s*(11+30*k);
     box(X,Y-68*s,s*24,s*50,rand()<.21?'#a54c31':'#242938');
     box(X,Y-51*s,26*s,s*3,'#111421');
     line(X,Y-23*s,X,Y,s%1?'#070b12':'#171526',s*2);
    }
    line(x,Y-23*s,x+172*s,Y-23*s,'#050c15',3*s);
   }
   box(x+s*14,y-s*158,116*s,s*158,'#0d131a');
   for(let k=0;k<24;k++)box(x+s*16,y-s*6*k,104*s,3*s,'#212533');
   for(let k of [0,9,16]){
    box(x+k*s,y-360*s,s*6,360*s,'#090d15');box(x+k*s,y-360*s,s,360*s,'#556070');
   }
   if(j%2===0){
    box(x-23*s,y-298*s,s*39,s*124,'#2a171e');
    box(x-21*s,y-296*s,s*34,s*120,'#861e1b');
    c.fillStyle='#ffa37c';c.font='bold '+(26*s)+'px sans-serif';c.textAlign='center';
    c.save();c.translate(x-4*s,0);c.scale(d,1);[...(d<0?'전당포':'공 방')].forEach((z,k)=>c.fillText(z,0,y-(264-k*36)*s));c.restore();
    glow(c,x,y-220*s,118*s,'255,59,28',.36);
   }
   box(x+s*24,y-176*s,69*s,3*s,'#fcd6a2');glow(c,x+54*s,y-168*s,90*s,'255,143,71',.42);
  }
  c.restore();
 }
 const road=c.createLinearGradient(0,314,0,H);road.addColorStop(0,'#703d35');road.addColorStop(.45,'#252b37');road.addColorStop(1,'#0c101a');
 c.beginPath();c.moveTo(-240,540);c.lineTo(500,314);c.lineTo(580,314);c.lineTo(1320,540);c.fillStyle=road;c.fill();
 for(let x=-700;x<1900;x+=140)line(x,H,540,304,'#0c101987',2);
 for(let j=0;j<3600;j++){
  let t=rand(),x=540+(rand()-.5)*(100+1500*t);
  box(x,314+t*226,rand()*37,.5+t*1.7,rand()<.4?'#070b1477':Math.abs(x-540)<100||Math.abs(x-540)>320?'#ff72462b':'#7fabc31a');
 }
 glow(c,540,290,230,'255,119,65',.54);
 box(0,416,1080,124,'#08091542');
 // The green office door remains a visible landmark across all three waves.
 box(828,153,128,250,'#0b0d16');box(835,162,112,238,'#164841');box(843,170,94,222,'#0b312e');
 box(850,196,80,39,'#1d6050');box(850,248,80,128,'#113b36');box(854,273,15,6,'#cca772');
 box(836,149,106,4,'#acffe1');glow(c,890,154,118,'81,242,195',.42);
 c.font='bold 15px sans-serif';c.fillStyle='#c5eadb';c.textAlign='center';c.fillText("사무소",890,220);
 return a;
}
const scenes=[
 [['9급 해결사','“해결사님! 호위 한 건만 맡아 주십시오!”'],['골목 입구','벽에 기댄 남자의 바짓단을 타고 피가 고인다. 그 옆에 쭈그려 앉은 청년이 면허증을 꺼내 보인다.'],['9급 해결사','“선배가 다리를 다쳤어요. 오늘 받은 돈 다 드릴게요. 저기, 저 모퉁이 돌기 전에 좀…….”'],['03:13','누군가 창문을 닫는다. 뒤이어 골목을 긁는 갈고리 소리가 들린다.']],
 [['9급 해결사','“츠바이에서 호위 건이 하나 들어왔거든요. 손님은 집에 잘 모셔다드렸는데 돌아오는 길에 그만…….”'],['다친 해결사','“얘야. 호위를 맡겼으면 어디까지 모셔다 달란 얘길 해야지.”'],['9급 해결사','“아, 예! 건너편에 초록색 문 보이시죠? 저기가 저희 사무솝니다.”']],
 [['길 건너','지나가던 청소부의 갈고리가 코트 자락에 걸렸다. 청년이 비명을 지르며 차도로 끌려간다.'],['다친 해결사','“등에 멘 통! 버클 풀어!”'],['9급 해결사','“됐어요! 선배, 업히세요. 지금 건너면…….”'],['다친 해결사','“엎드려! 한 떼 더 온다!”']],
 [['사무소 앞','청년이 초록색 문 앞에 선배를 내려놓고 가슴팍을 더듬는다. 길 건너 코트를 벗어 던진 자리에 갈고리와 액화통만 남았다.'],['9급 해결사','“죄송합니다. 일당을 거기 넣어 뒀는데…….”'],['다친 해결사','“저 통이라도 주워 와. 의뢰비로 쳐 주실 수 있나 여쭤보고.”'],['9급 해결사','“그래도 모자라면요?”'],['다친 해결사','“그럼 내 일당도 드려야지. 내 목숨값인데.”']]
];
const style=`
#ns{position:fixed;inset:0;z-index:9990;background:#04060af7;color:#efe9df;display:flex;overflow:auto;font:15px/1.55 system-ui,sans-serif;word-break:keep-all;touch-action:manipulation}
#ns *{box-sizing:border-box}#ns article{width:min(100%,1040px,126vh);margin:auto;background:#10131b;border:1px solid #38383e;box-shadow:0 25px 90px #000}
#ns header,#ns nav,#ns footer{display:flex;gap:9px;align-items:center;padding:10px 16px;flex-wrap:wrap}
#ns header{background:#12141b;border-bottom:1px solid #5d3b36;font-weight:750;letter-spacing:.1em}
#ns time{color:#ffae85;font:700 21px monospace}#ns small{display:block;font-size:12px;color:#b5b9c3;font-weight:400}
#ns button{cursor:pointer;background:#1a1f29;color:#eee;border:1px solid #444854;border-radius:3px;padding:9px 14px;line-height:1.4;font-weight:700;font-size:14px;box-shadow:none}
#ns button:hover,#ns button:focus-visible,#ns button.on{border-color:#ffc191;color:#ffcb9a;background:#302320}
#ns button:disabled{cursor:default;opacity:.56}
#ns section{position:relative;overflow:hidden;background:#090d15}
#ns canvas{display:block;width:100%;height:auto}
#ns aside{position:absolute;inset:auto 0 0;padding:55px 5% 20px;background:linear-gradient(transparent,#080a11e8 45%,#080a11);font-size:clamp(15px,1.55vw,18px);text-shadow:0 2px 2px #000}
#ns b{color:#ffaf81}#ns nav{padding-bottom:0}#ns footer button{flex:1;padding:12px 5px}#ns .right{margin-left:auto}
#ns .rail{height:24px;position:relative;background:#070910;border:1px solid #454555;margin:12px 16px 0;overflow:hidden}
#ns .rail i{position:absolute;top:0;height:100%;opacity:.68}
#ns .rail em{position:absolute;top:0;bottom:0;background:white;width:4px;box-shadow:0 0 9px white}
#ns .rail[hidden],#ns nav:empty{display:none}
#ns .cue{position:absolute;left:4%;top:4%;padding:5px 12px;background:#070912bd;color:#ffe5c8;font-weight:800;text-shadow:0 2px 5px black;white-space:pre-line}
#ns .cue strong{font-size:clamp(20px,3vw,34px)}
@media(max-width:650px){#ns article{width:100%}#ns header,#ns footer,#ns nav{padding:8px;gap:5px}#ns button{font-size:13px;padding:8px}#ns nav button{flex:auto}#ns small{font-size:11px}#ns canvas{height:clamp(205px,62vw,350px);object-fit:cover}#ns aside{position:relative;padding:10px 14px;min-height:90px}#ns .cue{top:4%;left:3%}#ns footer button{min-width:29%}#ns header{letter-spacing:0}#ns time{font-size:16px}}
`;
function windowsFor(p,type){
 const shift=[0,.09,-.075][type];
 return [[.18+shift,.47+shift],[.51+shift,.66+shift],[.79+shift,.79+shift+nightEvasion(p)*.00135]];
}
function play(team,trial){
 return new Promise(resolve=>{
 const party=team.map(f=>{
  const max=100+statHpPlus(f),p={f,name:f.name,hp:max,shownHp:max,max};
  equipTank(p);nightVitals(p);return p;
 });
 const root=document.createElement('div');root.id='ns';
 root.innerHTML='<style>'+style+'</style><article><header>뒷골목의 밤 <time></time><button class="right"></button><button id="hold">멈춤</button>'+(trial?'<button id="leave">시험 종료</button>':'')+'</header><section><canvas width="1080" height="540"></canvas><div class="cue"></div><aside></aside></section><nav></nav><div class="rail" hidden></div><footer></footer></article>';
 document.body.append(root);
 const $=s=>root.querySelector(s),c=$('canvas').getContext('2d'),bg=street(),rail=$('.rail'),cue=$('.cue'),note=$('aside'),foot=$('footer');
 const frames=Array.from({length:24},(_,i)=>{const a=new Image();a.src='/night-shift/'+i+'.webp';return a});
 let mode='story',wave=0,line=0,n=0,active=0,t=0,start=0,last=performance.now(),paused=false,raf,audio,sound=BGM.on,ok=false,action=0,pos=0,type=0,zones=[],span,hitAt=-10;
 const colors=['#69c4ed','#ff9257','#c69aff'],labels=['막기','쳐내기','피하기'];
 function tone(hz,end,dur){
  if(!sound||!window.AudioContext)return;
  audio??=new AudioContext();
  const a=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
  o.type='triangle';o.frequency.setValueAtTime(hz,a);o.frequency.exponentialRampToValueAtTime(end,a+dur);
  g.gain.setValueAtTime(.12,a);g.gain.exponentialRampToValueAtTime(.001,a+dur);
  o.connect(g).connect(audio.destination);o.start();o.stop(a+dur);
 }
 const mute=$('.right');function volume(){mute.textContent=sound?'효과음 켜짐':'효과음 꺼짐'}
 volume();mute.onclick=()=>{sound=!sound;volume();tone(600,220,.14)};
 function finish(r){
  cancelAnimationFrame(raf);document.removeEventListener('keydown',key,true);
  document.removeEventListener('visibilitychange',hide);audio?.close();root.remove();resolve(r);
 }
 if(trial)$('#leave').onclick=()=>finish(null);
 function pause(){
  paused=!paused;$('#hold').textContent=paused?'계속':'멈춤';
  $('section').style.filter=paused?'brightness(.38)':'';
  root.querySelectorAll('footer,nav').forEach(el=>el.inert=paused);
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
  mode='story';start=t;rail.hidden=true;$('nav').replaceChildren();cue.textContent='';
  say(...scenes[wave][line]);
  if(!wave&&line===3){
   tone(1100,80,.9);
   buttons([['아는 곳까지 죽도록 달린다<small>내일 전원 피로</small>',()=>finish({choice:1})],['아무 곳의 문을 걷어찬다<small>내일 금기 사냥꾼 출동</small>',()=>finish({choice:2})],['벽을 등지고 싸운다<small>두 사람을 호위한다</small>',ready]]);
  }else buttons([[wave===2&&line===1?'액화통 버클을 당긴다':line+1<scenes[wave].length?'다음 ›':wave===3?'의뢰비 받기':'앞을 막아선다',()=>{
   if(wave===2&&line===1){hitAt=t;tone(1350,85,.46)}
   if(++line<scenes[wave].length)story();else if(wave===3)end(true);else ready();
  }]]);
 }
 function roster(){
  const nav=$('nav');nav.replaceChildren();
  party.forEach((p,i)=>{
   const b=document.createElement('button');b.className=active===i?'on':'';
   b.innerHTML=esc(p.name)+' · '+(p.hp>0?p.hp+' / '+p.max+'<small>휩쓸림 '+p.swept+' / 5</small>':'쓰러짐');
   b.disabled=p.hp<=0||mode==='run';b.onclick=()=>{if(!paused){active=i;roster()}};nav.append(b);
  });
 }
 function ready(){
  mode='ready';roster();
  say('제 '+(wave+1)+'진 · 세 번 버티기',!wave?'흰 선이 색 구간에 닿을 때 같은 색을 누르세요. 실패하면 체력이 줄고 휩쓸림이 쌓입니다. 5회면 끌려갑니다.':'이름을 누르면 앞에 설 해결사를 바꿀 수 있습니다. 교대해도 휩쓸림은 남습니다.');
  buttons([['시작',run]]);
 }
 function run(){
  mode='run';start=t;pos=0;note.hidden=true;roster();
  type=(type+1+Math.floor(Math.random()*2))%3;
  span=3.7-wave*.45;zones=windowsFor(party[active],type);
  rail.hidden=false;rail.innerHTML=zones.map(([l,r],i)=>'<i style="background:'+colors[i]+';left:'+100*l+'%;width:'+(r-l)*100+'%"></i>').join('')+'<em></em>';
  buttons(labels.map((s,i)=>['<span style="color:'+colors[i]+'">'+(i+1)+'　'+s+'</span><small>'+['휩쓸림 유지','휩쓸림 −1','성공 −1 / 실패 +2'][i]+'</small>',()=>strike(i)]));
  cue.innerHTML=(wave+1)+'진　'+(n%3+1)+' / 3<br><strong>'+['정면','오른쪽 골목','왼쪽 골목'][type]+'</strong>';
  tone(150,52,.45);
 }
 function strike(i){
  if(mode!=='run')return;
  mode='impact';action=i;start=hitAt=t;
  const p=party[active];ok=i>=0&&pos>=zones[i][0]&&pos<=zones[i][1];
  if(!ok)p.hp=Math.max(0,p.hp-20-wave*5);
  nightShift(p,['guard','attack','evade'][i],ok);
  party.forEach(v=>tickTank(v,[]));n++;
  cue.innerHTML='<strong style="color:'+(ok?'#aff4da':'#ff775c')+'">'+(p.hp<=0?'끌려갔다':ok?labels[i]+' 성공':i<0?'시간 초과':'갈고리에 걸렸다')+'</strong><br>'+esc(p.name)+' · 휩쓸림 '+p.swept+' / 5';
  tone(ok?940:190,37,.4);tone(100,24,.6);
  if(!p.hp)active=party.findIndex(v=>v.hp>0);
  roster();buttons([['다음 공세',advance]]);foot.firstChild.disabled=true;
 }
 function advance(){
  if(active<0)return end(false);
  if(n%3)return run();
  if(!trial&&n===6){ac('nightTwo');achCheck()}
  wave=n/3;line=0;story();
 }
 function end(win){
  mode='end';rail.hidden=true;$('nav').replaceChildren();cue.textContent='';
  say(win?'남겨진 액화통':'호위 실패',win?party.filter(p=>p.hp).map(p=>esc(p.name)).join(', ')+'<br>'+tankDescription:'마지막 한 사람까지 갈고리에 걸렸다.');
  buttons([['돌아가기',()=>finish({win,party})]]);
 }
 function paint(){
  const dt=t-start,impact=mode==='impact',live=mode==='run',storyMode=mode==='story',ending=wave===3;
  const hooked=storyMode&&wave===2&&line<2,opening=storyMode&&!wave&&line<3;
  const age=t-hitAt,shock=cl(1-age*3),approach=live?pos:impact?1:0;
  const focus=ending||opening||storyMode&&wave===1&&line===2;
  const zoom=focus?1.31+.07*cl(dt/2):1+.12*approach;
  c.save();c.translate(540+shock*9*Math.sin(age*90),270+shock*7*Math.cos(age*75));
  c.scale(zoom,zoom);c.translate(focus?-675:-540,-273);
  c.drawImage(bg,0,0);
  function shadow(x,y,w){
   c.fillStyle='#04050bd9';c.beginPath();c.ellipse(x,y,w,w*.18,0,0,7);c.fill();
  }
  function actor(x,y,h,i,dir=1){
   const a=frames[i].naturalWidth?frames[i]:frames.find(img=>img.naturalWidth);if(!a)return;
   shadow(x,y,h*.254);c.save();c.translate(x,y);c.scale(dir*.85,1);
   c.drawImage(a,-h*.5,-h*.905,h,h);c.restore();
  }
  if(!ending){
   for(let j=0;j<10+wave*3;j++){
    const d=(j+1)/(11+wave*3),k=d*d;
    actor(540+((j%2)?1:-1)*(18+k*125)+Math.sin(j*12+t*.6)*26,307+68*k,42+112*k,(j+Math.floor(t*12))%12,j%2?-1:1);
   }
   glow(c,560,285,280,'213,99,70',.18);
  }else glow(c,540,230,590,'255,204,140',.37);
  const pull=hooked?cl(dt*.7+line)*157:wave===2?157*cl(1-age*1.6):0;
  const rookie=ending?803:702-pull,senior=ending?892:813;
  function person(x,y,h,col,state){
   shadow(x,y,h*.22);drawFixerSD(c,x,y,h,{face:-1,col,state,t});
  }
  person(senior,385,165,'#584953','hurt');
  person(rookie,399,192,'#416080',hooked?'hurt':'idle');
  if(hooked){
   c.beginPath();c.moveTo(303,243);c.quadraticCurveTo(401,364-pull*.35,rookie,330);c.strokeStyle='#080912';c.lineWidth=9;c.stroke();c.strokeStyle='#c59772';c.lineWidth=2;c.stroke();
  }
  if(wave===2&&line>=2||ending){
   const y=254+150*cl(age*2)**2;
   shadow(447,412,59);c.save();c.translate(447,y);c.rotate(cl(age*2)*1.68);
   const g=c.createLinearGradient(-17,0,17,0);
   ['#471412','#ed3620','#ff9467','#7f2015','#27181a'].forEach((a,i)=>g.addColorStop(i/4,a));
   c.fillStyle=g;c.fillRect(-17,-45,34,90);c.fillStyle='#252633';
   for(const v of [-47,-25,18,38])c.fillRect(-20,v,40,9);c.restore();glow(c,447,y,69,'252,61,21',.42);
  }
  if(!ending){
   const dir=(live||impact)&&type===1?-1:1;
   const x=dir===1?300:780;
   const step=opening?100:hooked?335:live||impact?x+dir*(150*approach-(ok&&impact?150*cl(dt*2):0)):311;
   const idx=impact?Math.min(23,18+Math.floor(dt*14)):live&&pos>.49?12+Math.floor((pos-.49)*12):Math.floor(t*12)%12;
   actor(step,446,opening?285:345+approach*110,idx,dir);
   if(impact&&ok&&action!==2){
    c.strokeStyle=action===1?'#ffecaf':'#8adfff';c.lineWidth=7*shock+.1;
    c.beginPath();c.arc(step,267,159,-2+dt*4,.5+dt*4);c.stroke();
   }
  }
  if(shock){
   glow(c,530,280,390,ok?'142,202,255':'255,83,32',shock*.6);
   for(let i=0;i<46;i++){
    const k=(1-shock)*(60+i*6);c.fillStyle=i%3?'#ffd574':'#fff';
    c.fillRect(530+Math.cos(i*8)*k,280+Math.sin(i*8)*k+age*94,shock*10,3);
   }
  }
  c.restore();
  c.strokeStyle='#dddfff38';c.lineWidth=1;c.beginPath();
  for(let i=0;i<150;i++){
   const x=(i*371+1200-t*60%1200)%1200,y=(i*233+t*(480+i))%580;
   c.moveTo(x,y);c.lineTo(x-2,y+13);
  }c.stroke();
 }
 function loop(now){
  if(!root.isConnected)return finish(null);
  if(!paused){
   t+=cl((now-last)/1000,0,.1);
   if(mode==='run'){
    pos=cl((t-start)/span);
    rail.lastChild.style.left=pos*100+'%';
    zones.forEach(([l,r],i)=>foot.children[i].classList.toggle('on',pos>=l&&pos<=r));
    if(pos===1)strike(-1);
   }else if(mode==='impact'){
    if(t-start>.65)foot.firstChild.disabled=false;
    if(t-start>1.85)advance();
   }
   const m=13+Math.floor((n+(mode==='run'?pos:0))*81/9);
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
