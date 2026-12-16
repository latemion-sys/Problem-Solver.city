// The preview owns its story state. Keep timers on the run and combat effects on the fighter.
const Araya=(()=>{
  const relic={id:"araya",name:"천살성도(天殺星刀) 아라야시키",slot:"weapon",kind:"long",power:30,seals:1,
    model3d:true,origin:"자신을 지운 흉살성",look:{v:1,metal:"#f4f4ff"},
    d:"칼집에 새긴 네 글자는 칼을 뽑자마자 읽을 수 없게 됐다. 다시 밀어 넣으니 획이 하나씩 돌아온다."};
  const state=()=>S.littleFinger??={refused:[]};
  const member=()=>S.fixers.find(f=>f.littleFinger);
  const is=g=>g?.id==="relic-araya";
  const open=g=>is(g)&&!g.seal;
  const forms=["검집 해방","검집 봉인"];
  const art=seal=>`<img width="260" style="max-width:100%;display:block;margin:auto;background:radial-gradient(ellipse,#454247,#111016);border:1px solid #71644c" src="/spr/araya${seal}.png" alt="${forms[seal]}">`;
  const images=forms.map((_,i)=>{const img=new Image();img.src="/spr/araya"+i+".png";return img});
  function refuse(key){
    const x=state();
    if(member()||x.letter)return;
    if(!x.refused.includes(key))x.refused.push(key);
    if(["thumb","index","middle","ring"].every(k=>x.refused.includes(k))&&Math.random()<.1)x.letter=true;
  }
  async function letter(){
    const x=state();
    const buttons=S.fixers.map((f,i)=>({t:f.name+" 입단",v:i}));
    const i=await modal("발신인이 없는 편지",`<p>봉투 안에서 종이 네 장이 떨어졌다. 우리가 돌려보낸 의뢰서였다. 맨 밑장 뒷면에 잉크가 채 마르지 않았다.</p>
      <p class="ledger-q">엄지에겐 고개를 숙이고도 끝내 도장을 안 찍었더군. 검지가 시킨 일도, 중지의 집안일도, 약지의 심사도 마찬가지고.<br><br>덕분에 자네 사무소를 찾기가 아주 쉬웠어. 네 군데 명단을 겹쳐 봤더니 딱 한 줄이 비더라고.<br><br>거기다 이름 하나만 적어 주게. 내일부터는 우리 소지의 식구야.</p><p>입단한 사람에게 흉살성이 찾아올 수 있다.</p>`,[...buttons,{t:"편지를 태운다",v:-1}]);
    if(i==null)return;
    x.letter=false;x.refused=[];
    if(i>=0){S.fixers[i].littleFinger=true;addLog(S.fixers[i].name+" · 소지 입단");}
    save();render();
  }
  const rules=["같은 사람의 복제체와 원본을 7일 이상 도시에 남겨 둔다.","인간과 구분할 수 없는 자의식을 지닌 인공지능을 만든다.","사망이 확인된 사람을 생전의 모습과 자아 그대로 되살린다."];
  async function menu(){
    const x=state(),f=member();
    const options=x.due?[]:rules.map((_,i)=>({t:["복제 기한 무시","인공지능 제작","죽은 이의 부활"][i],v:i,danger:true}));
    const i=await modal("도시의 금기",`<p>머리가 도시 전역에 내린 금기다. 둥지 밖에서도 예외는 없다.</p>${rules.map((s,i)=>`<p>${i+1}. ${s}</p>`).join("")}
      <p style="color:#ff9387">금기를 어기면 3일 안에 사무소로 금기 사냥꾼이 찾아온다. 전투는 연속 네 번이며 중간에 회복할 수 없다.</p>
      ${x.due?`<p>위반 기록 · ${rules[x.rule]}<br>${x.due}일차 출동 예정</p>`:""}
      <p>소지 · ${f?esc(f.name):"미가입"}${f&&x.returnDay?" · 흉살성 재등장 "+x.returnDay+"일차":""}</p>`,[...options,{t:"닫기",v:-1}]);
    if(i==null||i<0||x.due||!await confirmBox("금기를 어긴다",rules[i]+" 금기 사냥꾼과의 4연전을 감수하겠습니까?"))return;
    x.rule=i;x.due=S.day+rnd(1,3);addLog("도시의 금기를 어겼다. "+rules[i]);save();render();
  }
  const hunters=["금기 사냥꾼 · 현장 기록원","금기 사냥꾼 · 집행 요원","금기 사냥꾼 · 선임 집행관","노란 브릿지의 1급 해결사 · 궁니르"];
  function encounter(boss,n){
    const last=!boss&&n===3;
    return {kind:"일반",attrs:["str"],client:"머리",goal:"사살",grade:boss?1:[6,4,2,1][n],req:boss?125:50+n*23,
      foe:boss?"자신을 지운 흉살성":hunters[n],arayaBoss:boss,hunt:boss?0:n+1,foeShin:last,noRelic:true};
  }
  function grant(f,seal){
    const it=relicItem(relic,f,seal);
    (S.inventory??=[]).push(it);
    if(!f.gear.weapon&&!egoOccupies(f,"weapon"))equipStoredEquipment(S,f,S.inventory.length-1);
    addLog(f.name+" · "+it.name+" 획득 ("+forms[seal]+")");
  }
  async function fight(boss){
    const x=state(),owner=member(),last=boss?1:4;
    if(boss&&!owner)return;
    if(!x.battle){
      const order=[...S.fixers].sort((a,b)=>Number(b.isLeader)-Number(a.isLeader));
      if(boss)order.unshift(...order.splice(order.indexOf(owner),1));
      x.battle={boss,n:0,team:order.filter(f=>f.hp>0).slice(0,5).map(f=>({id:f.id}))};
      save();
    }
    const b=x.battle;
    if(!b.n)await modal(boss?"자신을 지운 흉살성":"머리에서 보낸 통지",boss?
      "간판에서 사무소 이름이 떨어졌다. 다음엔 우편함에서 "+esc(jo(owner.name,"의"))+" 이름이 사라졌다. 흰 칼날 너머로 입술이 움직였다.<br><br>“내 이름이 어디까지 남았는지 몰라서. 미안하지만 네가 기억하는 것도 좀 베어 가야겠다.”<br><br>합에서 지면 해당 해결사의 다음 공격 코인이 1개 줄어든다. 최소 1개.":
      "“위반 사항을 읽어 드리겠습니다.”<br>"+rules[x.rule]+"<br>종이를 접은 해결사가 뒤로 손을 내밀었다. 복도에서 세 사람이 더 들어왔다. 마지막 사람은 노란 머리칼을 귀 뒤로 넘기고 짧은 창을 벽에 기대 놓았다.<br><br>“내 차례까지 오면 깨워.”",[{t:"맞선다"}]);
    while(b.n<last){
      const prev=b.team.map(row=>({...row,f:S.fixers.find(f=>f.id===row.id)})).filter(r=>r.f&&r.hp!==0);
      if(!prev.length)break;
      const r=await mgCombat({q:encounter(boss,b.n),team:prev.map(r=>r.f),idx:b.n+1,total:last,previousBattle:b.n?prev:undefined});
      for(const p of r.battle||[]){
        const row=b.team.find(v=>v.id===p.f.id);
        Object.assign(row,{hp:p.hp,sp:p.sp});
        p.f.hp=Math.max(1,Math.min(p.f.hp,Math.round(p.f.hpMax*p.hp/100)));
        if(!p.hp)p.f.unavailUntil=Math.max(S.day+1,p.f.unavailUntil||0);
      }
      if(!r.win)break;
      b.n++; if(b.n<last)save();
    }
    const won=b.n===last;
    delete x.battle;
    if(!boss)delete x.due;
    if(boss&&won)x.returnDay=S.day+30;
    const line=(boss?"흉살성":"금기 사냥꾼 "+b.n+"/4")+" · "+(won?"격퇴":"패배");
    addLog(line);
    const seal=boss&&won&&member()===owner&&Math.random()<.2?rnd(0,1):null;
    if(seal!=null)grant(owner,seal);
    save();render();
    await modal(line,seal!=null?art(seal)+esc(owner.name)+" · "+relic.name+" 획득 · "+forms[seal]+"<br>관리에서 검집을 자유롭게 바꿀 수 있다.":boss&&won?"흰 칼날이 땅에 떨어져 녹았다. 다시 찾아오기까지 30일이 남았다.":won?"마지막 사냥꾼이 물러갔다.":"전투가 끝났다. 쓰러진 해결사는 내일까지 출동할 수 없다.",[{t:"확인"}]);
  }
  let busy=false;
  async function dawn(){
    if(busy||!S||S.over)return;
    busy=true;
    try{
      const x=state();
      if(x.battle){await fight(x.battle.boss);return;}
      if(x.day===S.day)return;
      x.day=S.day;
      if(x.due<=S.day)await fight(false);
      if(x.letter&&!member())await letter();
      if(member()&&(x.returnDay?S.day>=x.returnDay:Math.random()<.05)){
        delete x.returnDay;await fight(true);
      }
      save();
    }finally{busy=false}
  }
  function gain(me,i){me.mua=Math.min(40,(me.mua||0)+3+i)}
  const damage=me=>5*Math.floor((me.mua||0)/10);
  async function pay(me){
    const f=me.f;
    if(!open(wGear(f))||me.mua!==40)return false;
    const opts=ATTRS.filter(k=>f.stats[k]>=5).map(k=>({t:ATTR_NAME[k]+" "+f.stats[k]+" → "+(f.stats[k]-5),v:k,danger:true}));
    const k=await modal("천지인살(天地人殺)","무아 40과 선택한 기본 능력치 5를 영구 소모해 대상을 제거한다.",[...opts,{t:"취소",v:false}]);
    if(!k||!ATTRS.includes(k)||f.stats[k]<5)return false;
    f.stats[k]-=5;me.mua=0;syncStatVitals(f);me.frontline=me.fought=true;return true;
  }
  // Render the actual target on an isolated surface. Source-atop keeps the white wash inside its silhouette.
  function erase(c,pos,foe,paint){
    const t=performance.now()-foe.eraseAt;if(t>=1320)return;
    const {x,gy,h}=pos;
    const layer=foe.eraseCanvas??=document.createElement("canvas");
    if(layer.width!==c.canvas.width||layer.height!==c.canvas.height){layer.width=c.canvas.width;layer.height=c.canvas.height;}
    const g=layer.getContext("2d");g.resetTransform();g.clearRect(0,0,layer.width,layer.height);g.globalCompositeOperation="source-over";g.setTransform(c.getTransform());paint(g);
    g.globalCompositeOperation="source-atop";g.fillStyle="rgba(255,255,255,"+Math.min(1,t/540)+")";g.fillRect(x-h*2,gy-2*h,h*4,h*3);
    c.save();c.resetTransform();c.globalAlpha=Math.min(1,(1320-t)/440);c.drawImage(layer,0,0);c.restore();
    for(let i=0;i<38;i++){
      const a=(t-i*21)/380;if(a<0||a>1)continue;
      c.save();c.translate(x+Math.sin(i*17)*h*.26,gy-h*(.52+.36*Math.cos(i*41)));c.rotate(i*2.4);
      const r=h*1.7; c.globalAlpha=Math.sin(a*Math.PI);
      const grad=c.createLinearGradient(-r,0,r,0);grad.addColorStop(0,"#fff0");grad.addColorStop(.5,"#fff");grad.addColorStop(1,"#fff0");c.fillStyle=grad;
      c.shadowColor="#d7edff";c.shadowBlur=8;c.fillRect(-r,0,2*r*Math.min(1,a*3),h*(i%4===0?.029:.009));c.restore();
    }
  }
  return {state,member,refuse,letter,menu,dawn,fight,encounter,relic,is,open,forms,art,images,grant,gain,damage,pay,erase};
})();
