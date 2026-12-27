async function mgAbno(ctx){
  const outcome=await observeAbnormality(ctx);
  if(!outcome.combatEntry){
    for(const f of outcome.fxOut?.lakeSleepers||[])if(S?.fixers.includes(f))await wellcheersVoyage(f);
    return outcome;
  }
  try{
    const result=await runPreviewAbnormalityCombat(outcome.combatEntry);
    return outcome.settleCombat(result);
  }finally{
    outcome.closeObservation();
  }
}
function observeAbnormality(ctx){
  return new Promise(resolve=>{
    const {q} = ctx, a = abnoOf(q); if(!a){ resolve({win:false, score:0}); return; }
    if(!a.kill)noteAbnoDispatch(ctx.team,S.day);
    const seen = codexMeet(a.vid), know = n => seen >= n;
    const shown = know(1) ? a.n : "정체불명의 환상체", riskTxt = know(2) ? a.risk + (a.sin ? ` · ${a.sin}` : "") : "???";
    const aleph = a.risk==="ALEPH";
    const ctrName = a.noCounter ? "실수 허용" : "광폭 카운터";
    const m = mgOpen(`${a.risk==="죄종"?"죄종 조우":"환상체 의뢰"} · 관측`, a.risk==="죄종" ? "죄종은 환상체처럼 알로 되돌릴 수 없으므로 발견 즉시 사살해야 한다." : "현장에 도착하면 먼저 환상체의 상태를 확인한다. 배회 중인 개체는 적절한 행동으로 진정시켜 알로 되돌릴 수 있지만, 이미 날뛰고 있거나 폭주한 개체는 전투를 통해 제압해야 한다.", ctx, 300);
    // ALEPH는 배회 상태에서 만나 통제할 기회를 준다. 통제 도중 카운터가 바닥나면 폭주한다.
    const rampP = a.noFight || aleph ? 0 : abRate(a,({죄종:0.25, ZAYIN:0.2, TETH:0.4, HE:0.5, WAW:0.6}[a.risk] || 0.25));
    const G = {mood:20, ctr:a.ctr, max:a.ctr, state: a.noFight ? "calm" : q.__state || (a.id!=="knight" && Math.random() < rampP ? "rage" : "calm"), log:[], mpLoss:{}, hurt:{}, turn:0, done:false, shake:0, flash:0, pick:null, last:null, blessed:null, embers:0, tongue:0, sac:0, dead:[], gaze:{},
      bench:[], out:{}, heat:{}, coatAsked:{}, frost:{}, flowers:[], lure:0, dream:0, floor:0, babel:null, order:null};
    const ctrStep=abHigh(a)?0.7:1, ctrDown=(n=1)=>{G.ctr=Math.round((G.ctr-n*ctrStep)*10)/10;};
    const NAILS = ["엄지","검지","중지","약지","새끼"];
    const nextNail = () => { G.nail = ((G.nail??-1)+1)%5; G.order = G.nail===1 ? pick(["str","agi","tec","wil"]) : null; };
    if(a.fx==="nails") nextNail();
    if(a.fx==="mercenary"){ const cut = Math.floor(abRec().sup/5); if(cut){ G.ctr = Math.max(1, G.ctr - cut*ctrStep); } }
    const W = 720, H = 300, t0 = performance.now(); let raf;
    // 오래 남는 기믹: 기사의 축복을 받은 이는 행동할 수 없다 · 용기의 불꽃을 지닌 이가 재주 행동을 하면 목이 떨어진다
    const blessedF = f => f.ab && f.ab.bless && S.day <= f.ab.bless.until, flameOf = f => f.ab && f.ab.flame ? f.ab.flame.lv : 0;
    const benched = f => G.bench.includes(f.id), freeT = () => ctx.team.filter(f=>!benched(f));
    function workContext(k,f,prev=G.last){
      return {id:a.id,G,f,k,prev,team:ctx.team,day:S.day,level:a.pref[k],sign:!!G.sign,
        repeat:G.prevWork===k,req:q.req,stat:key=>power(f,[key]),armored:!!aGear(f),protectedByArmor:redHP(f)>0};
    }
    function best(k){
      const team=freeT().length?freeT():ctx.team;
      const ready=team.filter(f=>!blessedF(f)&&!abnoWorkDanger(f,S.day,a.id,k));
      const safe=revised?ready.filter(f=>!PreviewManagement.fatalWorkWarning(workContext(k,f))):ready;
      const eligible=revised?safe.filter(f=>revised.ok(workContext(k,f))):safe;
      const pool=eligible.length?eligible:safe.length?safe:ready.length?ready:team;
      return pool.slice().sort((x,y)=>power(y,[k])-power(x,[k]))[0];
    }
    const workerFor = k => { if(G.babel!=null){ const b = ctx.team.find(f=>f.id===G.babel && !benched(f)); if(b) return b; }
      const p = G.pick!=null ? ctx.team.find(f=>f.id===G.pick && !benched(f)) : null; return p || best(k); };
    // 관측 화면 왼쪽 위에 띄우는 기믹 상태
    const statusTxt = () => { const s = [], nm = id => (ctx.team.find(f=>f.id===id)||{}).name || "?";
      if(a.fx==="frost"){ const v = ctx.team.map(f=>`${f.name} ${benched(f) ? "얼어붙음" : (G.frost[f.id]||0)+"/3"}`); if(v.length) s.push("서리 " + v.join(" · ")); }
      if(a.fx==="bari") s.push(`꽃 ${["뼈살이","살살이","피살이"].map((x,i)=>i < G.flowers.length ? x+"✓" : x).join(" → ")}`);
      if(a.fx==="erl" && G.child!=null) s.push(`마왕의 부름 ${G.lure}/4 → ${nm(G.child)}`);
      if(a.fx==="pair" && G.pair) s.push(`한 쌍: ${nm(G.pair[0])} · ${nm(G.pair[1])}`);
      if(a.fx==="kin" && G.child!=null) s.push(`자식: ${nm(G.child)}`);
      if(a.fx==="jade") s.push(`꿈 ${G.dream}/3`);
      if(a.fx==="tower") s.push(`계단 ${G.floor}층${G.floor >= 3 ? " · 말이 갈라졌다" : ""}${G.bearer!=null ? ` · 탑을 짊어진 이: ${nm(G.bearer)}` : ""}`);
      if(a.fx==="coat"){ const v = ctx.team.filter(f=>G.heat[f.id]).map(f=>`${f.name} ${G.heat[f.id]}`); if(v.length) s.push("햇살 " + v.join(" · ")); }
      if(a.fx==="nails" && G.nail!=null) s.push(`솟은 못: ${NAILS[G.nail]}${G.order ? ` — 지령: ${ATTR_NAME[G.order]} 행동` : ""}`);
      return s.join("   "); };
    function draw(now){
      if(G.lake){ raf = requestAnimationFrame(draw); return; }
      const c = m.c, t = (now - t0)/1000; c.clearRect(0,0,W,H);
      const bg = c.createLinearGradient(0,0,0,H); bg.addColorStop(0,"#0d0b12"); bg.addColorStop(1,"#050407"); c.fillStyle = bg; c.fillRect(0,0,W,H);
      c.fillStyle = "rgba(255,255,255,0.03)"; for(let x=0;x<W;x+=40) c.fillRect(x,0,1,H*0.72); c.fillRect(0,H*0.72,W,1);
      const sx = W*0.5 + (G.state==="rage" ? Math.sin(t*23)*4 : Math.sin(t*0.7)*26) + (Math.random()-0.5)*G.shake, sy = H*0.6, r = 44 + Math.sin(t*2)*2;
      // 위험 등급마다 빛깔과 조각 수가 다르다: 죄종 회색 · ZAYIN 초록 · TETH 파랑 · HE 노랑 · WAW 보라 · ALEPH 핏빛
      const RC = ABNO_RCOL[a.risk] || ABNO_RCOL.ZAYIN, rage = G.state==="rage" || G.state==="out", egg = G.state==="egg";
      const cc = egg ? [230,220,190] : rage ? RC.map(v=>Math.min(255, Math.round(v*1.15+20))) : RC, col = cc.join(","), N = ABNO_SHARD[a.risk] || 6, lvl = ABNO_LVL[a.risk] || 1;
      const ent = clamp(t/1.3, 0, 1);   // 등장 연출(처음 1.3초)
      if(ent < 1){ c.save(); for(let k=0;k<3;k++){ const e = clamp(ent*1.4 - k*0.18, 0, 1), rad = 20 + e*e*320, al = (1-e)*0.7; if(al<=0) continue;
          c.strokeStyle = `rgba(${col},${al})`; c.lineWidth = 1.5 + (1-e)*3; c.beginPath();
          for(let i=0;i<=N;i++){ const ang = i/N*Math.PI*2 + k*0.6 + t*(k%2?1:-1), rr = rad*(1 + 0.08*Math.sin(i*3+k)); const x = sx + Math.cos(ang)*rr, y = sy + Math.sin(ang)*rr*0.8; i ? c.lineTo(x,y) : c.moveTo(x,y); } c.stroke(); }
        for(let y=0;y<H;y+=3){ if(Math.random() < (1-ent)*0.35){ c.fillStyle = `rgba(${col},${0.08*(1-ent)})`; c.fillRect(0,y,W,1); } } c.restore(); }
      if(egg && G.eggAt==null) G.eggAt = t; if(!egg) G.eggAt = null;
      drawAbnoFigure(c, t, sx, sy, r, a.risk, {rage, egg, ent, eggT: egg ? t - G.eggAt : null});
      // 화면이 어긋나는 잡음: 위험할수록, 날뛸수록 잦다
      if(!egg && Math.random() < 0.02 + lvl*0.012 + (rage ? 0.08 : 0) + (ent<1 ? 0.15 : 0)){ const d = Math.min(2, devicePixelRatio||1), y0 = Math.random()*H, hh = 4 + Math.random()*18, dx = (Math.random()-0.5)*(14 + lvl*6);
        c.save(); c.setTransform(1,0,0,1,0,0); c.drawImage(m.cvs, 0, y0*d, W*d, hh*d, dx*d, y0*d, W*d, hh*d); c.restore(); }
      if(G.flash > 0){ c.fillStyle = `rgba(255,255,255,${G.flash*0.25})`; c.fillRect(0,0,W,H); G.flash *= 0.9; } G.shake *= 0.88;
      c.font = `700 15px "Noto Sans KR",sans-serif`; c.fillStyle = "#f0e6e0"; c.fillText(shown, 18, 30);
      c.font = `500 12px "Noto Sans KR",sans-serif`; c.fillStyle = know(2) ? (RISK_COL[a.risk] || "#ccc") : "#8a8490"; c.fillText(`위험 등급: ${riskTxt}`, 18, 50);
      c.fillStyle = "#b9b0b8"; c.fillText(G.state==="rage" ? "상태: 날뛰는 중" : G.state==="out" ? "상태: 폭주 중" : G.state==="egg" ? "상태: 알로 돌아감" : "상태: 주변을 살피며 배회 중", 18, 68);
      if(a.rule==="ember" && G.embers){ c.fillStyle = "#ff9a5a"; c.fillText(`불씨 ${G.embers}`, 18, 86); }
      if(a.rule==="tongue" && G.tongue){ c.fillStyle = "#ff9a5a"; c.fillText(`혀에 맞은 횟수 ${G.tongue}`, 18, 86); }
      if(a.rule==="sac" && G.sac){ c.fillStyle = "#ff7a7a"; c.fillText(`붉은 물주머니 ${G.sac}/3`, 18, 86); }
      { const stx = statusTxt(); if(stx){ c.fillStyle = "#ffb35a"; c.fillText(stx.length > 70 ? stx.slice(0,70)+"…" : stx, 18, 86); } }
      c.fillStyle = "#a8a0a8"; c.textAlign = "right"; c.fillText("기분", 502, 30); c.fillText(ctrName, 502, 52); c.textAlign = "left";
      c.fillStyle = "#26222a"; c.fillRect(510, 21, 190, 10); c.fillStyle = G.mood >= 70 ? "#8fd6a0" : G.mood >= 35 ? "#e0c64a" : "#d6493f"; c.fillRect(510, 21, 190*clamp(G.mood/100,0,1), 10);
      for(let i=0;i<G.max;i++){ c.fillStyle = i < G.ctr ? (a.noCounter ? "#9ab8d8" : "#e8d27a") : "#2e2a30"; c.beginPath(); c.arc(518 + i*20, 47, 6, 0, 7); c.fill(); } if(abHigh(a)){c.fillStyle='#e8d27a';c.fillText(String(Math.max(0,G.ctr).toFixed(1)),510,68);}
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    const say = s => { G.log.unshift(abHigh(a)?String(s).replace(/(카운터|실수 허용) -1/g,'$1 -0.7').replace(/카운터가 감소했다\(-1\)/g,'카운터가 감소했다(-0.7)').replace(/카운터가 1 더 감소했다/g,'카운터가 0.7 더 감소했다'):s); G.log = G.log.slice(0,4); m.info.innerHTML = `<div class="pk-text">${G.log.join("<br>")}</div>`; };
    const end = (res, text) => { if(G.done) return; G.done = true; m.ctrl.innerHTML = ""; res = Object.assign({}, res, {fxOut:G.out, maimed: Object.keys(G.hurt).map(Number)}); setTimeout(()=>{ cancelAnimationFrame(raf); mgResult(m, res.score, text, res.win).then(()=>resolve(res)); }, 900); };
    const maimOf = f => { G.hurt[f.id] = true; f.hp = abCap(a,f.hp,Math.max(1, Math.floor(f.hpMax*0.08))); };
    // 현장에서 잃는 사람(죽음·실종): 정산은 의뢰가 끝난 뒤 한다. 아무도 남지 않으면 의뢰 실패
    const killWorker = (f, why, kind="사망") => { if(kind==="사망"&&blessedF(f))knightDespair(f); G.dead.push({id:f.id, why, kind}); const i = ctx.team.indexOf(f); if(i>=0) ctx.team.splice(i,1); if(G.pick===f.id) G.pick = null; G.shake = 16; G.flash = 1;
      if(!ctx.team.length){ end({win:false, score:0, mpLoss:G.mpLoss, erased:G.erased, dead:G.dead, skin:G.skin}, "아무도 남지 않았다"); return true; } return false; };
    // 표시와 실제 판정은 같은 함수를 사용한다. 기존 전용 기프트 보정도 함께 표시한다.
    const prefP = (k, f, lv) => { f=f||workerFor(k); const g=f.gear&&f.gear.acc;
      const selfG=typeof equippedGifts==="function"?Math.max(0,...equippedGifts(f).filter(item=>String(item.gift.abno).split("~")[0]===a.id).map(item=>item.selfUp||0)):(g&&g.selfUp&&g.gift&&String(g.gift.abno).split("~")[0]===a.id?g.selfUp:0);
      const p=workChance(lv||a.pref[k],power(f,[k]),selfG);
      if(a.id==="blackwater"&&k==="wil"&&G.sign)return Math.max(.7,p);
      return abHigh(a)?1-abRate(a,1-p):p; };
    const tagOf = f => benched(f) ? ` · ${a.fx==="frost" ? "얼어붙음" : a.fx==="tower" ? "탑을 짊어짐" : a.fx==="jade" ? "꿈에 빠짐" : a.fx==="erl" ? "정신을 놓음" : "행동 불가"}` : blessedF(f) ? " · 축복(행동 불가)" : flameOf(f) ? ` · ${["푸른","주황","붉은"][flameOf(f)-1]} 불꽃` : "";
    // 고유 기믹: 징후 → 대응(추가 행동) · 놓치면 카운터 -1
    const revised=PreviewManagement.rules[a.id]; const SG = signOf(a), WORKMK=AB_WORK_ACTION[a.id]; G.signLast = 0;
    function signSpawn(force){ if((!SG&&!revised) || G.sign || G.done || G.state!=="calm") return;
      if(!force && !(G.turn - G.signLast >= 3 || Math.random() < 0.45)) return;
      const T = freeT().length ? freeT() : ctx.team, f = SG?.target ? (T.find(x=>x.id===(a.id==="bluereception"?G.target:a.id==="spiral"?G.last:null))||pick(T)) : null;
      G.sign = {f: f ? f.id : null}; G.signLast = G.turn; G.sign.txt = revised?.cue ?? (SG ? SG.t(G,f) : a.look);
      say(`<b style="color:#ffb35a">징후 — ${esc(G.sign.txt)}</b>`); }
    function signMiss(){ if(!SG || !G.sign) return false; G.sign = null; ctrDown(); G.shake = 6;
      if(SG.missFx && SG.missFx.embers) G.embers = (G.embers||0) + SG.missFx.embers;
      if(SG.missFx){ if(SG.missFx.sac){ G.sac += SG.missFx.sac; if(G.sac >= 3){ G.sac = 0; ctx.team.forEach(x=>{ const v = abDamage(a, Math.max(1, Math.floor(x.hpMax*0.1))); x.hp = Math.max(1, x.hp - v); }); say(`<b style="color:#ff8a7a">물주머니가 가득 찼다 — 잘린 목에서 피 섞인 물이 뿜어져 모두를 적셨다(체력 피해)</b>`); } } if(SG.missFx.lure && G.child!=null) G.lure = Math.min(4, G.lure + SG.missFx.lure); }
      let dmgT = ""; if(SG.missDmg){ const D = SG.missDmg, parts = []; ctx.team.forEach(x=>{ if(D.mp){ const v = abDamage(a, Math.floor(x.mpMax*D.mp)); x.mp = Math.max(0, x.mp - v); G.mpLoss[x.id] = (G.mpLoss[x.id]||0) + v; } if(D.hp){ const v = abDamage(a, Math.max(1, Math.floor(x.hpMax*D.hp*(1 - redHP(x)*0.5)))); x.hp = Math.max(1, x.hp - v); } });
        if(D.mp) parts.push(`모두 정신력 피해`); if(D.hp) parts.push(`모두 체력 피해`); dmgT = ` · <b style="color:#ff8a7a">${esc(D.t)} (${parts.join(" · ")})</b>`; }
      say(`<span style="color:#ff8a7a">징후를 놓쳤다 — ${esc(SG.missT)}</span> · ${ctrName} -1${dmgT}`);
      if(G.ctr <= 0){ breach(workerFor("wil")); return true; } return false; }
    function signAct(k,f,right,prev){ if(!SG || !G.sign || G.done) return false; const target=G.sign.f===f.id;
      if(!WORKMK||!right||!WORKMK({k,f,prev,G,target,q,freeT,power,redHP,blessedF,flameOf,hasCoat,a}))return signMiss(); G.sign = null;
      const out = [];
      if(SG.cost && SG.cost.hp){ const v = abPenalty(a, Math.max(1, Math.floor(f.hpMax*SG.cost.hp))); f.hp = Math.max(1, f.hp - v); out.push(`체력 -${v}`); }
      const ok = true;
      const E = ok ? SG.ok : (SG.bad || {});
      if(E.mood){ G.mood = Math.min(100, G.mood + E.mood); out.push(`기분 +${E.mood}`); }
      if(E.hp){ const v = Math.floor(f.hpMax*E.hp); f.hp = Math.min(f.hpMax, f.hp + v); out.push(`체력 +${v}`); }
      if(E.mp && ok){ const v = Math.floor(f.mpMax*E.mp); f.mp = Math.min(f.mpMax, f.mp + v); out.push(`정신력 +${v}`); }
      if(E.mp && !ok){ const v = abPenalty(a, Math.floor(f.mpMax*E.mp)); f.mp = Math.max(0, f.mp - v); G.mpLoss[f.id] = (G.mpLoss[f.id]||0) + v; out.push(`정신력 -${v}`); }
      if(E.frost && G.frost && G.frost[f.id]){ G.frost[f.id] = Math.max(0, G.frost[f.id] + E.frost); out.push(`서리 ${G.frost[f.id]}/3`); }
      if(E.hurt && !ok){ const v = abPenalty(a, Math.max(1, Math.floor(f.hpMax*E.hurt))); f.hp = Math.max(1, f.hp - v); out.push(`체력 -${v}`); }
      if(E.embers && G.embers){ G.embers = Math.max(0, G.embers + E.embers); out.push(`불씨 ${G.embers}`); }
      if(E.dream && G.dream){ G.dream = Math.max(0, G.dream + E.dream); out.push(`꿈 ${G.dream}/3`); }
      if(E.sac && G.sac){ G.sac = Math.max(0, G.sac + E.sac); out.push(`물주머니 ${G.sac}/3`); }
      if(E.lure && G.child!=null){ G.lure = Math.max(0, G.lure + E.lure); out.push(`부름 ${G.lure}/4`); }
      if(E.swap){ const o = freeT().filter(x=>x.id!==G.last); if(o.length){ G.pick = o.sort((x,y)=>power(y,["tec"])-power(x,["tec"]))[0].id; out.push(`다음 차례: ${o[0] && ctx.team.find(x=>x.id===G.pick).name}`); } }
      if(E.tongue){ G.tongue = Math.max(0, G.tongue + E.tongue); out.push(E.tongue > 0 ? `혀에 맞았다(${G.tongue})` : `혀에 맞은 횟수 -1`); }
      say(`<span style="color:#8fd6a0">징후 파훼 · ${esc(f.name)} — ${esc(SG.okT)}</span>${out.length ? " ("+out.join(" · ")+")" : ""}`);
      return false; }
    // 첫 배회 징후에서만 열리는 별도의 행동. 기존 징후는 통제 행동에서 처리한다.
    function fieldChoice(){
      const entry = ABNO_FIELD_CHOICES[a.id];
      if(!entry || !ctx.team.length) return false;
      const [stat, action, pass] = entry;
      const f = workerFor(stat);
      if(!f || benched(f) || blessedF(f) || f.hp<=0) return false;
      const chance = abnoChoiceChance(power(f,[stat]),q.req);
      const hp = Math.floor(f.hpMax*0.05), mp = Math.floor(f.mpMax*0.05);
      const rewards=hasAbnoGift(q,a,"choice")?[]:pendingChoiceGifts(a);
      const scene = `<div class="aleph-scene"><b>${esc(shown)}</b><p>${esc(G.sign?.txt || a.look)}</p><p>${esc(f.name)} · ${ATTR_NAME[stat]} ${power(f,[stat])} · 성공 ${chance}%</p></div>`;
      G.choiceShown = true;
      offer([
        {v:"try",t:action,warn:true,lethal:f.hp<=hp,d:`성공하면 기분이 최대 12 오른다${rewards.length?` · ${Math.round(AB_GIFT_RATE.choice*100)}% 확률로 선택 기프트 [${rewards.map(g=>esc(g.n)).join(", ")}] 중 1개 획득`:""}. 실패하면 ${esc(f.name)}의 최대 체력과 최대 정신력의 5%를 잃는다(체력 -${hp} · 정신력 -${mp}).`},
        {v:"pass",t:pass,d:"판정 없이 넘긴다. 추가 피해와 보상은 없다."}
      ], value=>{
        if(value==="try"){
          if(Math.random()<chance/100){
            const gain = Math.max(0,Math.min(12,(a.fx==="bari"?88:99)-G.mood));
            G.mood += gain;
            say(`<b style="color:#8fd6a0">선택 성공</b> · ${esc(action)} · 기분 +${gain}`);
            grantChoiceGift(a,q,f,say);
          }else{
            const actualMp = Math.min(f.mp,mp);
            const actualHp = Math.min(f.hp,hp);
            f.hp -= actualHp;
            f.mp -= actualMp;
            say(`<b style="color:#ff8a7a">선택 실패</b> · ${esc(f.name)} 체력 -${actualHp} · 정신력 -${actualMp}`);
            if(f.hp===0){
              if(G.sign?.f===f.id) G.sign = null;
              if(killWorker(f,"현장 선택에 실패해 쓰러졌다")) return;
            }
          }
        }else say(`선택을 넘겼다 — ${esc(pass)}`);
        menu();
      },scene);
      return true;
    }
    function lethalButton(){
      return ctx.team.some(f=>f.hp<=Math.floor(f.hpMax*.30));
    }
    function workWarning(k,f=workerFor(k)){
      if(!f || benched(f) || blessedF(f) || a.pref[k]==="불가")return "";
      const condition=abnoWorkDanger(f,S.day,a.id,k);
      if(condition)return condition;
      if(!revised)return "";
      const work=workContext(k,f);
      const fatal=PreviewManagement.fatalWorkWarning(work);
      if(fatal)return fatal;
      if(a.id==="greenboots" && ctx.team.length===1 && (G.boots===f.id || G.boots==null && work.stat("agi")<q.req*.6))return "장화를 신으면 혼자서는 벗을 수 없어 실종된다.";
      if(a.id==="donttouch" && G.ctr<=1 && lethalButton())return "이번 행동에 실패하면 버튼의 재앙으로 누군가 죽을 수 있다.";
      if(a.id==="headlessmantis" && (k==="str" || k==="wil") && f.hp<=Math.floor(f.hpMax*.40))return "사마귀의 낫에 베이면 현재 체력으로는 버틸 수 없다.";
      const lethalDamage=G.sign&&(revised.teamDamage?ctx.team:[f]).some(target=>revised.hp>0 && target.hp<=Math.floor(target.hpMax*revised.hp/100));
      return lethalDamage?"이번 행동에 실패하면 징후 피해로 누군가 죽을 수 있다.":"";
    }
    function menu(){ if(G.signDue || (q.__signNow && !G.signForced)){ const fc = q.__signNow && !G.signForced; G.signDue = false; G.signForced = true; signSpawn(fc); }
      if(!PreviewManagement.choices[a.id] && !G.choiceShown && (G.sign || (a.noFight && pendingChoiceGifts(a).length)) && fieldChoice()) return;
      menuBase();
      if(revised&&PreviewManagement.choices[a.id])m.ctrl.insertAdjacentHTML("beforeend", `<div class="pk-moves">${PreviewManagement.choices[a.id].map(([label,act])=>{
        const warning=act==="press"?(lethalButton()?"버튼을 누르면 누군가 죽을 수 있다.":""):act==="retreat"?"":workWarning(act);
        return `<button data-pm-choice="${act}">${esc(label)}${warning?abnoFatalWarning(esc(warning)):""}</button>`;
      }).join("")}</div>`);
      if(aleph) m.ctrl.insertAdjacentHTML("beforeend", '<button data-aleph-retreat="1">철수한다</button>');
      if(G.sign)m.ctrl.insertAdjacentHTML('afterbegin', '<div class="muted" style="flex:1 1 100%;color:#ffb35a">징후: '+esc(G.sign.txt)+'</div>'); }
    function menuBase(){
      const chips = `<div class="pk-who"><span class="muted">행동할 해결사</span><button class="${G.pick==null?"on":""}" data-pk="auto">자동(관리 조건에 맞는 해결사 우선)</button>${ctx.team.map(f=>`<button class="${G.pick===f.id?"on":""}" data-pk="${f.id}">${esc(f.name)}${G.out.primaryWorker===f.id?" · 대표 작업자":""}${tagOf(f)}</button>`).join("")}</div>`;
      const merc = a.fx==="mercenary" && G.ctr > 0 ? `<button data-merc="list"><b>하청을 맡긴다</b><small>게시판의 물리 의뢰 하나를 보수의 ${abHigh(a)?28:40}%를 떼고 대신 처리해 준다<br><span style="color:#ff8a7a">그 대가로 광폭 카운터 -${ctrStep}</span></small></button>` : "";
      const mb = a.fx==="bullet" && !G.bullet ? `<button data-mb="1"><b>마탄을 의뢰한다</b><small>자금의 10%(${won(bulletCost())}) · 다음 전투가 시작될 때 적을 꿰뚫는다<br>지금까지 의뢰한 마탄: ${abRec().frei}발</small></button>` : "";
      if(a.rule==="watch"){ const f = workerFor("wil"), warning=workWarning("wil",f); m.ctrl.innerHTML = chips + `<div class="pk-moves"><button data-watch="1"><b>손대지 않고 지켜본다</b><small>버튼에 손대지 않고 지켜보는 것만 가능하다. 의지가 부족하면 버튼을 누르고 싶은 충동을 억누르기 어렵다<br>${esc(f.name)} · 의지 ${power(f,["wil"])}${tagOf(f)}${warning?abnoFatalWarning(esc(warning)):""}</small></button></div>`; return; }
      const ntc = a.fx==="nails" && G.nail!=null ? `<div class="muted" style="font-size:12px;margin:4px 0">솟은 못 — <b style="color:#ffb35a">${NAILS[G.nail]}</b> · ${["가장 높은 등급이 먼저 나서야 한다","지령: <b>"+(G.order ? ATTR_NAME[G.order] : "")+" 행동</b>","의지 행동으로 버틴다","최고가 아니면 졸작이다","재주 행동을 삼간다"][G.nail]}</div>` : a.fx==="tower" && G.babel!=null ? `<div class="muted" style="font-size:12px;margin:4px 0">말이 갈라졌다 — 고른 사람 대신 <b>${esc((ctx.team.find(f=>f.id===G.babel)||{}).name||"")}</b>${jo((ctx.team.find(f=>f.id===G.babel)||{}).name||"","이").slice(-1)} 나선다</div>` : "";
      const hazardNote = a.id==="porccubus"
        ? `최고 결과를 낸 해결사의 재주가 ${q.req} 미만이면 가시에 찔려 중상을 입을 수 있습니다.`
        : a.id==="lantern"
          ? "폭주 시 총기를 장착한 해결사가 없으면 제압할 수 없으며, 일행 한 명이 중상을 입습니다."
          : a.fx==="bari" ? "마지막 꽃을 꺾는 해결사는 성공 후 사흘간 서천 꽃밭에 머뭅니다." : "";
      m.ctrl.innerHTML = chips + ntc + (hazardNote ? `<p class="muted">${hazardNote}</p>` : "") + `<div class="pk-moves">${WORKS.map(w=>{ const f = workerFor(w.k), lv = know(3) ? a.pref[w.k] : "?";
        const lc=WORK_COLOR[lv]||"#8a8490";
        const warning=workWarning(w.k,f);
        const work=workContext(w.k,f);
        const blocked=a.pref[w.k]==="불가"||blessedF(f)||benched(f);
        const warn=blessedF(f)?`<br><b style="color:#9ad0ff">축복받은 이는 행동할 수 없다</b>`:warning?abnoFatalWarning(esc(warning)):"";
        const wallRepeat=a.id==="wall"&&w.k==="tec"&&G.prevWork==="tec";
        const reaction=wallRepeat?`<b style="color:#ff8a7a">재주 행동을 연달아 하면 비명이 터진다</b>`
          : `<span style="color:${lc}">반응 ${lv}</span>${blocked||warning?"":know(4)&&revised&&!revised.ok(work)?" · 현재 관리 조건 불충족":know(3)?` · 기본 성공률 ${Math.round(prefP(w.k,f)*100)}%`:""}`;
        return `<button data-w="${w.k}" ${blocked?"disabled":""}><b>${w.n} 행동</b><small>${w.d}<br>${esc(f.name)} · ${ATTR_NAME[w.k]} ${power(f,[w.k])} · ${reaction}${warn}</small></button>`; }).join("")}${mb}${merc}</div>`;
    }
    function mercList(){ const cand = (S.requests||[]).filter(r=>r.id!==q.id && r.kind==="일반" && r.attrs[0]==="str" && r.boss!=="forgotten" && forgottenAllowed(r));
      if(!cand.length){ say("게시판에 맡길 만한 물리 의뢰가 없다."); return menu(); }
      m.ctrl.innerHTML = `<div class="pk-moves">${cand.slice(0,4).map(r=>`<button data-merc="${r.id}"><b>${threatOf(r)} · ${esc(r.text.length>24 ? r.text.slice(0,24)+"…" : r.text)}</b><small>받을 몫 ${won(Math.round(r.reward*0.6/100)*100)}</small></button>`).join("")}<button data-merc="cancel"><b>그만둔다</b></button></div>`; }
    function mercDo(id){ const r = (S.requests||[]).find(x=>x.id===id); if(!r||r.boss==="forgotten"||!forgottenAllowed(r)) return menu(); const pay = Math.round(r.reward*(1-abRate(a,0.4))/100)*100;
      S.money += pay; S.todayIncome = (S.todayIncome||0) + pay; S.requests = S.requests.filter(x=>x!==r); addLog(`붉은 두건의 용병 하청: ${r.text} (+${won(pay)})`);
      ctrDown(); say(`<span style="color:#ff9a8a">용병이 갈고리를 챙겨 나갔다가 돌아왔다 — ${esc(r.text)} · +${won(pay)}</span> · <span style="color:#ff8a7a">광폭 카운터 -1</span>`);
      if(G.ctr <= 0) return breach(ctx.team[0]); menu(); }
    const bulletCost = () => Math.max(abPenalty(a,500), Math.round((S.money||0)*abRate(a,0.1)/100)*100);
    function orderBullet(){ const c = bulletCost(); if((S.money||0) < c){ toast("자금이 모자라다"); return; }
      S.money -= c; const RC = abRec(); RC.frei++; abRecSave(RC); S.bullets = (S.bullets||[]).concat([{n: RC.frei}]); G.bullet = true;
      say(`사수가 탄환 한 발을 만들어 장전했다. 자금 -${won(c)}. <span class="muted">지금까지 의뢰한 마탄 ${abRec().frei}발째. 다음 전투가 시작될 때 날아간다.</span>`); menu(); }
    // 만지지 마: 지켜볼수록 충동이 커진다
    function watch(){ if(G.done) return; G.signDue = true; G.turn++; const f = workerFor("wil"), ratio = power(f,["wil"]) / Math.max(1, q.req), p = clamp(0.12 - 0.25*(ratio - 1), 0.03, 0.35);
      let line = `${G.turn}회차 · ${esc(jo(f.name,"이"))} 버튼을 지켜본다 — `; G.last = f.id;
      grantAbnoGift(a,"ctrl",q,f,AB_GIFT_RATE.action,say);
      if(Math.random() < p){ say(line + `<span style="color:#ff8a7a">손가락이 저도 모르게 버튼을 눌렀다</span>`); return doom(f); }
      if(signAct("watch",f,true,G.last))return;
      const gain = Math.round(24 * clamp(0.6 + 0.4*ratio, 0.6, 1.2)); G.mood = Math.min(100, G.mood + gain); line += `<span style="color:#8fd6a0">${esc(a.like)}</span> (기분 +${gain})`;
      if(Math.random() < p*1.5){ ctrDown(); line += ` · <span style="color:#ff8a7a">누르고 싶은 충동을 겨우 참았다 — ${ctrName} -1</span>`; }
      say(line);
      if(G.ctr > 0 && G.mood >= 100){ G.state = "egg"; G.flash = 1; codexNote(a.vid, "ctrl"); say(`<b style="color:#e8d27a">아무도 손대지 않았다. ${esc(josa(shown,"이","가"))} 스스로 알로 잠들었다.</b>`);
        return end({win:true, score:1, how:"ctrl", mpLoss:G.mpLoss, erased:G.erased, dead:G.dead, last:G.last}, "알로 잠재웠다 — 통제 성공"); }
      if(G.ctr <= 0) return doom(f, "더 이상 참지 못했다");
      menu(); }
    // 뚜껑 따인 웰치어스: 포도맛 보라색 캔은 대호수로 이어진다.
    function offerSoda(f,k,bad){
      const kind=k==="str"?"체리":k==="agi"?"오리지널":"포도";
      say(`새우 일꾼이 ${esc(f.name)}에게 <b>${kind}맛 탄산수</b>를 건넸다.`);
      m.ctrl.innerHTML='<div class="pk-moves"><button data-sd="1"><b>마신다</b></button><button data-sd="0"><b>반환한다</b></button></div>';
      G.soda={f,kind,bad};
    }
    function drinkSoda(yes){
      const {f,kind,bad}=G.soda;
      G.soda=null;
      if(yes&&!bad){
        const drank=PreviewManagement.drinkSoda(G,f,kind);
        if(drank.sleep)say(`${esc(f.name)}이(가) 잠들었다. 이번 조우에서는 더 행동할 수 없다.`);
        else say(`${esc(f.name)} · 체력 +${drank.hp} · 정신력 +${drank.mp}`);
      }else if(!yes)say(`${esc(f.name)}이(가) 캔을 돌려주었다.`);
      if(settle(f))return;
      if(!freeT().length)return end({win:false,score:0,dead:G.dead},"아무도 더는 행동할 수 없다");
      menu();
    }
    function doom(f, why, D){ D = D || a.doom; G.state = "out"; G.shake = 18; G.flash = 1; m.ctrl.innerHTML = "";
      // 고기 초롱의 중상은 의뢰 정산에서 한 번 적용한다.
      if(D?.maim && f && a.id!=="lantern")maimOf(f);
      say(`<b style="color:#ff8a7a">${why ? esc(why)+" — " : ""}${esc(D ? D.t : "재앙이 일어났다")}</b><br><span class="muted">${a.noFight ? "이 환상체와는 싸울 수 없다 — 의뢰 실패" : "의뢰 실패"}</span>`);
      end({win:false, score:0, doom:D, victim: f ? f.id : null, mpLoss:G.mpLoss, erased:G.erased, dead:G.dead, skin:G.skin}, "통제 실패"); }
    function previewWork(k){
      if(G.done||G.fighting||G.breaching)return;
      const f=workerFor(k);if(!f||benched(f)||blessedF(f)||a.pref[k]==="불가")return;
      const markDanger=abnoWorkDanger(f,S.day,a.id,null);
      if(markDanger){
        if(!killWorker(f,"표식을 지닌 채 다른 환상체 작업에 나섰다"))menu();
        return;
      }
      const prev=G.last;
      G.turn++;G.signDue=true;G.last=f.id;
      if(k==="tec"&&flameOf(f)){if(killWorker(f,"용기의 불꽃을 지닌 채 재주 행동을 했다"))return;G.ctr=Math.max(0,G.ctr-1);return G.ctr<=0?previewFailure(f):menu();}
      const lv=a.pref[k],ratio=power(f,[k])/Math.max(1,q.req),passed=Math.random()<prefP(k,f,lv);
      abnoApplyOpeningEffect(a,G,f,say);
      const newCatOwner=a.fx==="cat"&&G.owner==null;
      const out=PreviewManagement.step({...workContext(k,f,prev),passed,gain:Math.round((WORK_GAIN[lv]||0)*clamp(.55+.45*ratio,.5,1.3))});
      if(newCatOwner&&G.owner===f.id)abnoAdoptCat(f,say);
      if(a.fx==="nails")nextNail();
      G.sign=null;G.prevWork=k;
      if(!out.fatal&&f.hp>0)grantAbnoGift(a,"ctrl",q,f,AB_GIFT_RATE.action,say);
      say(esc(f.name)+" · "+esc(out.wallScream?"두 번째 재주 행동에 여인이 돌아보며 비명을 질렀다":out.valid?a.like:a.dislike)+" · "+ctrName+" "+G.ctr);
      if(out.fatal){
        if(a.id==="nothing")G.skin={name:f.name};
        if(killWorker(f,out.fatal))return;
      }
      for(const member of ctx.team.slice())if(member.hp===0&&killWorker(member,"환상체 관리 중 사망했다"))return;
      if(G.boots!=null&&ctx.team.length===1&&ctx.team[0].id===G.boots){
        return killWorker(ctx.team[0],"초록 장화를 신은 채 홀로 사라졌다","실종");
      }
      if(!freeT().length)return previewFailure(f);
      if(G.ctr<=0)return previewFailure(f);
      if(out.valid&&a.id==="wellcheers")return offerSoda(f,k,false);
      if(out.valid&&a.id==="blackwater"&&k==="tec")return offerDrink(f);
      if(out.valid&&a.id==="apple"&&G.out.primaryWorker==null&&!f.ab?.seed)return offerApple(f);
      if(out.valid&&a.id==="knight"&&!G.blessAsked)return offerBlessing(f);
      if(!settle(f))menu();
    }
    function previewFailure(f){
      const dmg=PreviewManagement.damage;
      switch(a.id){
        case "donttouch":return pressPreviewButton();
        case "tornmail":dmg(f,0,15);break;
        case "shepherd":ctx.team.forEach(x=>dmg(x,15,0));break;
        case "frozenbible":for(const x of ctx.team)x.unavailUntil=Math.max(x.unavailUntil||0,S.day+1);break;
        case "grudgeshooter":ctx.team.forEach(x=>dmg(x,20,0));break;
        case "oldlady":dmg(f,0,20);f.unavailUntil=Math.max(f.unavailUntil||0,S.day+1);break;
        case "wall":ctx.team.forEach(x=>dmg(x,0,25));break;
        case "headlessmantis":dmg(f,25,0);break;
        case "stitchbear":{const x=ctx.team.find(x=>x.id===G.repair);if(x)dmg(x,40,0);break;}
      }
      for(const x of ctx.team.slice())if(x.hp===0&&killWorker(x,"통제 실패로 사망했다"))return;
      if(!a.noFight&&a.id!=="knight")return breach(f);
      return end({win:false,score:0,retreat:true,dead:G.dead,mpLoss:G.mpLoss},"통제 실패 — 철수");
    }
    function pressPreviewButton(){G.ctr=0;ctx.team.forEach(x=>PreviewManagement.damage(x,30,30));for(const x of ctx.team.slice())if(x.hp===0&&killWorker(x,"버튼이 일으킨 재앙에 휘말렸다"))return;return end({win:false,score:0,dead:G.dead,mpLoss:G.mpLoss},"통제 실패 — 철수");}
    function work(k){
      if(revised)return previewWork(k);
      if(G.done) return; if(blessedF(workerFor(k))){ say(`${esc(jo(workerFor(k).name,"은"))} 기사의 축복을 받아 행동에 나설 수 없다.`); return menu(); }
      G.signDue = true; G.turn++; const w = WORKS.find(x=>x.k===k), f = workerFor(k), lv = a.pref[k], st = power(f,[k]), ratio = st / Math.max(1, q.req);
      if(blessedF(f)){ G.turn--; say(`${esc(jo(f.name,"은"))} 기사의 축복을 받았다 — 축복받은 이는 행동할 수 없다.`); return menu(); }
      const prev = G.last; G.last = f.id;
      const sp = prefP(k,f,lv);
      grantAbnoGift(a,"ctrl",q,f,AB_GIFT_RATE.action,say);
      let line = `${G.turn}회차 · ${esc(f.name)}의 ${w.n} 행동 — `;
      const nailNow = a.fx==="nails" ? G.nail : null, orderNow = G.order, wasBabel = G.babel!=null; G.babel = null;
      if(wasBabel) line = `<span style="color:#b9c4d8">말이 갈라져 ${esc(jo(f.name,"이"))} 대신 나섰다.</span> ` + line;
      if(k==="tec" && flameOf(f)){ say(line + `<b style="color:#ff8a7a">용기의 불꽃을 지닌 채 재주 행동에 나섰다. 어디선가 갑옷의 검이 내려와 목을 베었다</b>`);
        if(killWorker(f, "용기의 불꽃을 지닌 채 재주 행동을 하다 목이 떨어졌다")) return; return menu(); }
      if(a.fx==="flame" && power(f,["str"]) < q.req*0.5){ say(line + `<b style="color:#ff8a7a">용기가 모자란 이가 다가서자 갑옷이 검을 뽑았다</b>`);
        if(killWorker(f, "부서져 가는 갑옷에게 다가갔다가 베였다(근력 부족)")) return; return menu(); }
      // 즉시 재앙 규칙
      if(a.rule==="teddy" && prev===f.id && freeT().length > 1 && a.gentle){ ctrDown(); say(line + `<span style="color:#e0c64a">같은 사람이 연달아 다가왔다 — 곰 인형이 ${esc(jo(f.name,"을"))} 꼭 끌어안았다가 놓아주었다</span> · ${ctrName} -1`);
        if(G.ctr <= 0) return breach(f); return menu(); }
      if(a.rule==="teddy" && prev!=null && (a.id==="stitchbear"?prev!==f.id:prev===f.id) && freeT().length > 1){
        if(a.noFight){ say(line + `<span style="color:#ff8a7a">같은 사람이 연달아 다가왔다</span>`); return doom(f); }
        maimOf(f); ctrDown(); say(line + `<span style="color:#ff8a7a">${a.id==="stitchbear"?"낯선 손에 실밥을 뜯었다":"같은 사람이 연달아 다가왔다"} — ${esc(jo(f.name,"을"))} 꼭 끌어안았다(중상)</span> · ${ctrName} -1`);
        if(G.ctr <= 0) return breach(f); return menu(); }
      if(a.rule==="killWork" && k===a.killK){ say(line + `<span style="color:#ff8a7a">${esc(a.dislike)}</span>`); return doom(f); }
      const slip = Math.random() >= sp;
      const right = !slip, lie = a.rule==="liar" && Math.random() < 0.5;
      if(signAct(k,f,right,prev))return; G.prevWork=k;
      if(slip) line += lv==="보통" ? `<span class="muted">행동 자체는 적절했으나 원하는 반응을 얻지 못했다</span> — ` : `<span style="color:#ff8a7a">행동에 실패했다(성공률 ${Math.round(sp*100)}%)</span> — `;   // 양치기 소년: 반응의 반은 거짓말(기분 막대만 진짜)
      const likeT = lie ? a.dislike : a.like, dislikeT = lie ? a.like : a.dislike;
      if(a.rule==="pendant" && k==="tec" && !G.pendant){ G.pendant = true; line += `<span style="color:#9ad0ff">펜던트 속 사진을 보여 주었다 — 사수가 잊었던 사람을 떠올렸다</span> · `; }
      if(right){
        let gain = Math.round(WORK_GAIN[lv] * clamp(0.55 + 0.45*ratio, 0.5, 1.3)); const gx = [];
        if(a.fx==="pair" && G.pair && G.pair.includes(f.id) && prev!=null && prev!==f.id && G.pair.includes(prev)){ gain = Math.round(gain*1.5); gx.push(`<span style="color:#9ad0ff">두 날개가 맞았다</span>`); }
        if(a.fx==="kin" && G.child===f.id){ gain = Math.round(gain*1.5); gx.push(`<span style="color:#ffb0a0">자식이 다가오자 아비가 웃었다</span>`); }
        if(nailNow===4){ gain = gain-abPenalty(a,Math.floor(gain*0.5)); }
        if(a.fx==="bari" && k!==["str","agi","wil"][G.flowers.length]) gain = 0;   // 차례가 어긋난 꽃은 시들 뿐이다
        G.mood = Math.min(a.fx==="bari" ? 88 : 100, G.mood + gain);
        line += nailNow===4 ? `<span class="muted">반응을 알 수 없다 — 누군가 엿듣고 있다</span> (기분 +?)` : `<span style="color:${lie ? "#ff8a7a" : "#8fd6a0"}">${esc(likeT)}</span> (기분 +${gain})`;
        if(gx.length) line += " · " + gx.join(" · ");
        if(nailNow===3 && lv!=="최고" && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">약지의 못이 결과물을 졸작으로 평가했다(카운터 -1)</span>`; }
        if(a.fx==="jade"){ const v = Math.floor(f.mpMax*0.05); f.mp = Math.min(f.mpMax, f.mp + v); G.dream++; line += ` · <span style="color:#9ad0ff">옥이 꿈을 보여 주었다(정신력 +${v}, 꿈 ${G.dream}/3)</span>`;
          if(G.dream >= 3 && freeT().length <= 1){ G.dream = 0; const v2 = abDamage(a, Math.floor(f.mpMax*0.12)); f.mp = Math.max(0, f.mp - v2); G.mpLoss[f.id] = (G.mpLoss[f.id]||0) + v2; if(G.ctr > 0) ctrDown(); line += ` · <b style="color:#ff8a7a">누각 문턱에서 억지로 깨어났다(정신력 -${v2}, 카운터 -1)</b>`; }
          else if(G.dream >= 3){ G.dream = 0; G.bench.push(f.id); (G.out.dreamers = G.out.dreamers || []).push(f.id); line += ` · <b style="color:#ff8a7a">${esc(jo(f.name,"이"))} 붉은 누각 속으로 걸어 들어갔다 — 더는 행동할 수 없다</b>`; } }
        if(a.fx==="tower"){ G.floor++; line += ` · 계단을 한 층 올랐다(${G.floor}층)`; }
        if(a.fx==="bari"){ const need = ["str","agi","wil"][G.flowers.length];
          if(k===need){ G.flowers.push(k); G.mood = Math.min(100, G.mood + 8); line += ` · <span style="color:#ffd0e0">${["뼈살이꽃","살살이꽃","피살이꽃"][G.flowers.length-1]}을 얻었다</span>`;
            if(G.flowers.length >= 3){ G.mood = 100; G.out.bari = f.id; line += ` · <b style="color:#e8d27a">뼈가 이어지고, 살이 붙고, 피가 돌았다</b>`; } }
          else if(G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">순서를 잘못 지켜 꽃이 시들었다. 이번에 꺾어야 할 꽃은 ${["뼈살이꽃","살살이꽃","피살이꽃"][G.flowers.length]}이다(카운터 -1)</span>`; } }
        if(a.rule==="goodDrops" && lv==="최고"){ ctrDown(); line += ` · <span style="color:#ff8a7a">너무 좋은 결과를 얻어 오히려 카운터가 감소했다(-1)</span>`; }
        if(a.rule==="onlyBest" && lv!=="최고"){ ctrDown(); line += ` · <span style="color:#ff8a7a">최고 등급의 결과를 얻지 못해 카운터가 감소했다(-1)</span>`; }
        if(a.rule==="goodRaises" && lv==="최고" && G.ctr < G.max){ G.ctr=Math.min(G.max,Math.round((G.ctr+1)*10)/10); line += " · 카운터 +1"; }
        if(a.rule==="quickDrops" && ratio >= 1.3){ ctrDown(); line += ` · <span style="color:#ff8a7a">너무 빨리 끝났다 — 카운터 -1</span>`; }
        if(a.rule==="heal" && lv==="최고"){ const v = Math.floor(f.mpMax*0.06); f.mp = Math.min(f.mpMax, f.mp + v); line += ` · ${esc(f.name)} 정신력 +${v}`; }
        if(a.rule==="healHp"){ const v = Math.floor(f.hpMax*0.05); f.hp = Math.min(f.hpMax, f.hp + v); line += ` · 요정의 보살핌 체력 +${v}`; }
        if(a.fx==="flame" && k==="wil"){ f.ab = f.ab || {}; const lv0 = flameOf(f), lv1 = Math.min(3, lv0 + 1); if(lv1 > lv0){ f.ab.flame = {lv:lv1}; G.flameGiven = true; line += ` · <span style="color:${["#7fb0ff","#ffb35a","#ff6a5a"][lv1-1]}">${esc(f.name)}에게 깃든 용기의 불꽃이 ${["푸르게","주황빛으로","붉게"][lv1-1]}타오른다(민첩 +${lv1*2})</span>`; } }
        if(a.rule==="company" && G.ctr < G.max){ G.ctr=Math.min(G.max,Math.round((G.ctr+1)*10)/10); line += ` · 이야기를 들어 주자 노파가 웃었다 — 카운터 +1`; }
        if(a.fx==="prick" && lv==="최고" && !(a.lowBest && power(f,[a.lowBest]) < q.req)){ f.ab = f.ab || {}; f.ab.prick = {n:3}; line += ` · <span style="color:#ffa8d0">${esc(jo(f.name,"이"))} 가시에 찔렸다 — 달콤한 쾌감이 남는다</span>`; }
        if(a.rule==="ember" && lv==="최고" && G.embers){ G.embers = 0; line += " · 불씨가 모두 사라졌다"; }
        if(a.lowBest && lv==="최고" && power(f,[a.lowBest]) < q.req){ maimOf(f); line += ` · <span style="color:#ff8a7a">${esc(jo(f.name,"이"))} 쾌감을 견디지 못하고 쓰러졌다(${ATTR_NAME[a.lowBest]} 부족)</span>`; }
      } else {
        if(lv==="보통"){ G.shake = 3; line += `<span class="muted">${nailNow===4 ? "반응을 알 수 없다" : "별다른 반응을 보이지 않아 기분 수치도 변하지 않았다"}</span>`; }
        else {
        ctrDown(); G.shake = 10; G.flash = 1;
        const pct = a.gentle ? 2 : Math.round(({죄종:6, ZAYIN:8, TETH:10, HE:12, WAW:15, ALEPH:18}[a.risk] || 8) * (1 - redMP(f)*0.5)), loss = abDamage(a,Math.floor(f.mpMax*pct/100));
        f.mp = Math.max(0, f.mp - loss); G.mpLoss[f.id] = (G.mpLoss[f.id]||0) + loss;
        line += `${nailNow===4 ? `<span class="muted">반응을 알 수 없다</span>` : `<span style="color:${lie ? "#8fd6a0" : "#ff8a7a"}">${esc(dislikeT)}</span>`} · ${ctrName} -1 · ${esc(f.name)} 정신력 -${loss}`;
        if(a.fx==="jade"){ const v2 = Math.min(f.mp, loss); f.mp -= v2; G.mpLoss[f.id] = (G.mpLoss[f.id]||0) + v2; line += ` · <span style="color:#ff8a7a">옥을 잃어버린 듯 한동안 넋을 놓았다(정신력 추가 -${v2})</span>`; }
        if(a.fx==="kin"){ const v = abDamage(a, Math.max(1, Math.floor(f.hpMax*0.06))); f.hp = Math.max(1, f.hp - v); line += ` · 피를 빨렸다(체력 -${v})`;
          if(G.child===f.id && G.ctr > 0){ ctrDown(); line += ` · <b style="color:#ff8a7a">자식이 부모에게 적대적인 행동을 보였다. 금기를 어겨 카운터가 1 더 감소했다</b>`; } }
        if(nailNow===2){ ctx.team.forEach(x=>{ const v = abDamage(a, Math.floor(x.mpMax*0.05)); x.mp = Math.max(0, x.mp - v); G.mpLoss[x.id] = (G.mpLoss[x.id]||0) + v; }); line += ` · <span style="color:#ff8a7a">중지의 못 — 형제가 다쳤으니 모두가 갚는다(일행 정신력 피해)</span>`; }
        if(a.rule==="flesh"){ const v = abDamage(a, Math.max(1, Math.floor(f.hpMax*0.06))); f.hp = Math.max(1, f.hp - v); line += ` · <span style="color:#ff8a7a">${esc(f.name)}의 살 1g을 달아 갔다(체력 -${v})</span>`; }
        if(a.rule==="badMaim"){ maimOf(f); line += ` · <span style="color:#ff8a7a">${esc(f.name)} 중상</span>`; }
        if(a.hurt){ const v = Math.min(f.hp - 1, abDamage(a,Math.min(f.hp - 1, Math.round(f.hpMax*a.hurt*(1 - redHP(f)*0.5))))); if(v > 0){ f.hp -= v; G.hurt[f.id] = true; } line += ` · <b style="color:#ff8a7a">${esc(jo(f.name,"이"))} 크게 다쳤다(체력 -${Math.max(0,v)}${f.hp <= 1 ? " · 쓰러지기 직전" : ""})</b>`; }
        if(a.rule==="badKill" && abRiskRoll(a)) G.killNow = f;
        if(a.rule==="tongue"){ G.tongue++; line += ` · 혀에 맞았다(${G.tongue})`; }
        if(a.rule==="sac"){ G.sac++; if(G.sac >= 3){ G.sac = 0; ctx.team.forEach(x=>{ const v = abDamage(a, Math.max(1, Math.floor(x.hpMax*0.1))); x.hp = Math.max(1, x.hp - v); }); line += ` · <b style="color:#ff8a7a">물주머니가 터졌다 — 잘린 목으로 피 섞인 물을 뿜어 일행 모두가 젖었다(체력 피해)</b>`; } else line += ` · 배 속 물주머니가 차오른다(${G.sac}/3)`; }
        if(a.rule==="ember"){ G.embers++; if(G.embers >= 2 && G.ctr > 0){ ctrDown(); line += " · 불씨가 번져 카운터 -1"; } }
      }
      }
      if(a.high && power(f,[a.high]) >= q.req*1.3 && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">행동에 나선 해결사의 ${ATTR_NAME[a.high]} 능력치가 지나치게 높다 — 카운터 -1</span>`; }
      if(a.fx==="thorns" && redHP(f) < 0.2){ const v = abDamage(a, Math.max(1, Math.floor(f.hpMax*0.05))); f.hp = Math.max(1, f.hp - v); line += ` · 방어구가 가시를 막지 못해 상처를 입었다(체력 -${v})`; }
      if(a.fx==="protege"){ if(right && lv==="최고" && G.protege==null){ G.protege = f.id; line += ` · <span style="color:#9ad0ff">기수가 ${esc(jo(f.name,"을"))} 지켜야 할 사람으로 삼았다</span>`; }
        else if(!right && G.protege===f.id && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">지키던 이가 다쳤다 — 카운터 -1</span>`; } }
      if(a.fx==="target" && G.target===f.id && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">의뢰서의 사냥감이 제 발로 왔다 — 카운터 -1</span>`; }
      if(a.fx==="kin" && G.child==null){ G.child = f.id; G.out.kin = f.id; line += ` · <span style="color:#ffb0a0">늙은 기사가 ${esc(jo(f.name,"을"))} 자식으로 삼았다</span>`; }
      if(a.fx==="whale" && k==="agi" && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">피하려 하자 고래가 다시 앞을 막아섰다 — 카운터 -1</span>`; }
      if(a.fx==="frost"){ if(k==="wil"){ G.frost[f.id] = Math.max(0, (G.frost[f.id]||0) - 1); line += ` · 기도에 서리가 한 겹 녹았다(${G.frost[f.id]}/3)`; }
        else { G.frost[f.id] = (G.frost[f.id]||0) + 1; line += ` · 서리가 쌓였다(${G.frost[f.id]}/3)`;
          if(G.frost[f.id] >= 3){ G.bench.push(f.id); (G.out.frozen = G.out.frozen || []).push(f.id); line += ` · <b style="color:#9ad0ff">${esc(jo(f.name,"이"))} 무릎 꿇은 채 얼어붙었다</b>`; } } }
      if(a.fx==="erl" && G.child!=null){ const ch = ctx.team.find(x=>x.id===G.child);
        if(ch){ if(k==="wil" && right && f.id!==G.child){ G.lure = Math.max(0, G.lure - 2); line += ` · <span style="color:#9ad0ff">"얘야, 그건 안개란다." 부름이 옅어졌다(${G.lure}/4)</span>`; }
          else if(k==="wil" && right && freeT().length===1){ G.lure = Math.max(0, G.lure - 1); line += ` · <span style="color:#9ad0ff">귀를 막고 버텼다. 부름이 조금 옅어졌다(${G.lure}/4)</span>`; }
          else { G.lure += f.id===G.child ? 2 : 1; line += ` · <span style="color:#b9c4d8">${f.id===G.child ? "아이가 직접 다가가자 " : ""}부름이 짙어졌다(${Math.min(4,G.lure)}/4)</span>`; }
          if(G.lure >= 4){ G.lure = 0; G.child = null; ch.mp = abCap(a,ch.mp,Math.floor(ch.mpMax*0.05)); ch.hp = abCap(a,ch.hp,Math.max(1, Math.floor(ch.hpMax*0.15))); if(freeT().length > 1) G.bench.push(ch.id); G.out.erl = ch.id; if(G.ctr > 0) ctrDown();
            line += ` · <b style="color:#ff8a7a">마왕이 ${esc(jo(ch.name,"을"))} 품에 안았다 — 정신을 놓고 쓰러졌다, 카운터 -1</b>`; } } }
      if(a.fx==="pair" && G.pair && G.pair.includes(f.id) && prev===f.id && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">한쪽 날개만 퍼덕였다 — 카운터 -1</span>`; }
      if(a.fx==="tower" && G.bearer!=null && G.bearer!==f.id){ const b2 = ctx.team.find(x=>x.id===G.bearer); if(b2){ const v = abDamage(a, Math.max(1, Math.floor(b2.hpMax*0.05))); b2.hp = Math.max(1, b2.hp - v); line += ` · ${esc(b2.name)}의 어깨가 짓눌린다(체력 -${v})`; } }
      if(a.fx==="coat" && hasCoat(f)){ G.heat[f.id] = (G.heat[f.id]||0) + 1; line += ` · <span style="color:#ffb35a">외투 속이 따뜻해진다(${G.heat[f.id]})</span>`; }
      if(nailNow===0){ const T2 = freeT().length ? freeT() : ctx.team, top = Math.min(...T2.map(x=>x.grade)); if(f.grade > top && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">엄지의 못 앞에서 윗사람보다 먼저 나서는 실수를 범했다(카운터 -1)</span>`; } }
      if(nailNow===1){ if(k===orderNow){ G.mood = Math.min(100, G.mood + 15); line += ` · <span style="color:#8fd6a0">검지의 못 — 지령을 따랐다(기분 +15)</span>`; } else if(G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">검지의 못이 내린 지령을 어겼다(카운터 -1)</span>`; } }
      if(a.fx==="nails") nextNail();
      if(a.fx==="tower" && G.floor >= 3){ const fr = freeT(); if(fr.length > 1) G.babel = pick(fr).id; }
      if(a.low && power(f,[a.low]) < q.req && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">행동에 나선 해결사의 ${ATTR_NAME[a.low]} 능력치가 부족하다 — 카운터 -1</span>`; }
      if(a.rule==="knight" && !G.blessed && freeT().length > 1){ G.blessed = f.id; f.ab = f.ab || {}; f.ab.bless = {until: S.day + 1}; line += ` · <span style="color:#9ad0ff">기사가 처음 다가온 ${esc(f.name)}에게 축복을 내렸다 — 다음 날까지 받는 피해 절반, 통제 행동 불가</span>`; }
      if(a.fx==="spiral"){ G.gaze[f.id] = (G.gaze[f.id]||0) + 1; if(G.gaze[f.id] >= 3 && G.ctr > 0){ G.gaze[f.id] = 0; ctrDown(); const v = abDamage(a, Math.floor(f.mpMax*0.15)); f.mp = Math.max(0, f.mp - v); G.mpLoss[f.id] = (G.mpLoss[f.id]||0) + v; line += ` · <b style="color:#ff8a7a">눈을 떼지 못한 ${esc(f.name)}의 시선을 나선이 경멸했다 — 정신력 -${v}, 카운터 -1</b>`; } else line += ` · 시선 ${G.gaze[f.id]}/3`; }
      if(a.fx==="knives"){ const k2 = (f.life && f.life.kill) || 0, v = abDamage(a, Math.max(1, Math.floor(f.hpMax*Math.min(0.15, 0.03 + 0.01*k2)))); f.hp = Math.max(1, f.hp - v); line += ` · 맨발로 칼날을 밟았다(체력 -${v}${k2 ? ` · 업 ${k2}` : ""})`; }
      if(a.rule==="sameWave"){ if(G.lastK===k && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">같은 물결을 두 번 탔다 — 날치가 물결을 읽었다, 카운터 -1</span>`; } G.lastK = k; }
      if(a.rule==="panic" && f.mp < f.mpMax*0.25 && G.ctr > 0){ ctrDown(); line += ` · <span style="color:#ff8a7a">무너지기 직전인 이를 벌하려 든다 — 카운터 -1</span>`; }
      say(line);
      if(G.killNow){ const v = G.killNow; G.killNow = null; G.skin = {name:v.name}; say(`<b style="color:#ff8a7a">그것이 ${esc(v.name)}의 목소리로 웃었다. ${esc(jo(v.name,"은"))} 그 자리에서 숨졌고, 가죽이 없었다.</b>`);
        if(killWorker(v, "아무것도 없는 것에게 가죽을 빼앗겼다")) return; }
      if(G.ctr > 0 && G.mood >= 100){ G.state = "egg"; G.flash = 1; codexNote(a.vid, "ctrl"); say(`<b style="color:#e8d27a">${esc(josa(shown,"이","가"))} 스스로 알로 잠들었다.</b>`);
        return end({win:true, score:1, how:"ctrl", mpLoss:G.mpLoss, flame:!!G.flameGiven, erased:G.erased, dead:G.dead, skin:G.skin, last:G.last}, "알로 잠재웠다 — 통제 성공"); }
      if(G.ctr <= 0) return breach(f);
      if(!freeT().length) return doom(f, "모두 움직일 수 없다", {t: a.fx==="frost" ? "남은 이마저 무릎 꿇은 채 얼어붙었다. 서리가 녹을 때까지 아무도 움직이지 못했다" : "아무도 더는 다가갈 수 없었다", custom: a.fx==="frost" ? "frostAll" : null});
      if(a.fx==="apple" && right && ctx.team.includes(f)) return offerApple(f);
      if(a.fx==="coat" && (G.heat[f.id]||0) >= 2 && hasCoat(f) && !G.coatAsked[f.id]) return offerCoat(f);
      if(a.fx==="tower" && G.atlas===f.id && !G.atlasAsked && G.bearer==null) return offerAtlas(f);
      if(a.fx==="cola" && right) return offerDrink(f);
      if(a.rule==="soda" && ctx.team.includes(f)) return offerSoda(f, k, !right);
      menu();
    }
    const hasCoat = f => !!f.gear.armor && !(f.ab && f.ab.coatOff && S.day <= f.ab.coatOff);
    function offer(buttons, fn, narrative=""){
      G.offerFn = fn;
      m.ctrl.innerHTML = narrative ? narrative+`<div class="aleph-choices">${buttons.map(b=>`<div><button data-of="${b.v}"><b>${b.t}</b>${b.lethal?abnoFatalWarning():""}</button><details ${b.warn?"open":""}><summary>예상 결과</summary><p>${b.d}</p></details></div>`).join("")}</div>` : `<div class="pk-moves">${buttons.map(b=>`<button data-of="${b.v}"><b>${b.t}</b><small>${b.d||""}${b.lethal?abnoFatalWarning():""}</small></button>`).join("")}</div>`;
    }
    function settle(f){ if(G.ctr > 0 && G.mood >= 100){ G.state = "egg"; G.flash = 1; codexNote(a.vid, "ctrl"); say(`<b style="color:#e8d27a">${esc(josa(shown,"이","가"))} 스스로 알로 잠들었다.</b>`);
        end({win:true, score:1, how:"ctrl", mpLoss:G.mpLoss, erased:G.erased, dead:G.dead, skin:G.skin, last:G.last}, "알로 잠재웠다 — 통제 성공"); return true; }
      if(G.ctr <= 0){ breach(f); return true; } return false; }
    function offerBlessing(f){
      G.blessAsked=true;
      offer([
        {v:"yes",t:"가호를 받는다",d:"다음 날까지 받는 체력·정신력 피해가 절반으로 줄고 통제 작업에 나설 수 없다."},
        {v:"no",t:"가호를 거절한다",d:"이번 조우에서는 기사가 다시 가호를 권하지 않는다."}
      ],v=>{
        if(v==="yes"){
          G.blessed=f.id;
          if(PreviewManagement.claimWorker(G,f))(f.ab||={}).bless={until:S.day+1};
          say(esc(f.name)+"에게 기사의 가호가 내렸다.");
        }
        if(settle(f))return;
        if(freeT().every(blessedF))return retreatAleph();
        menu();
      });
    }
    function offerApple(f){ say(`사과가 제 몸을 한 조각 떼어 ${esc(f.name)}에게 내밀었다. 과즙이 붉게 반짝인다.`);
      offer([{v:"eat", t:"먹는다", d:"체력이 크게 차오른다 · 몸속에 씨앗이 남는다"},{v:"no", t:"거절한다", d:"사과가 조금 시무룩해진다(기분 -5)"}], v=>{
        if(v==="eat"&&PreviewManagement.claimWorker(G,f)){ const h = Math.min(f.hpMax-f.hp,Math.floor(f.hpMax*.25)); f.hp += h; G.out.seed=[f.id]; say(`<span style="color:#8fd6a0">달다.</span> ${esc(f.name)} 체력 +${h} · <span style="color:#ff8a7a">혀끝에 작고 단단한 씨앗 하나가 걸렸다가 넘어갔다</span>`); }
        else { G.mood = Math.max(0, G.mood - 5); say(`${esc(jo(f.name,"이"))} 조각을 돌려주었다. (기분 -5)`); }
        G.mood=Math.min(100,G.mood);
        if(!settle(f)) menu(); }); }
    function offerCoat(f){ G.coatAsked[f.id] = true; say(`햇살이 ${esc(f.name)}의 외투 깃을 다정하게 데운다. 단추를 풀고 싶어진다.`);
      offer([{v:"off", t:"외투를 벗는다", d:`태양이 기뻐한다(기분 +25) · ${abHigh(a)?"오늘":"이틀 동안"} 방어구가 소용없다`},{v:"keep", t:"외투를 여민다", d:"카운터 -1 · 땀이 흐른다(정신력 -8%)"}], v=>{
        if(v==="off"){ f.ab = f.ab || {}; const previewDuration=typeof trackAbnoDebuffs==="function"; f.ab.coatOff = S.day + (previewDuration?2:abPenalty(a,1)); if(previewDuration)(f.ab.debuffExpiry||={}).coatOff=S.day+3; G.mood = Math.min(100, G.mood + 25); say(`<span style="color:#ffb35a">${esc(jo(f.name,"이"))} 외투를 벗었다. 해님이 이겼다.</span> (기분 +25 · ${previewDuration?"사흘 동안":abHigh(a)?"오늘":"이틀 동안"} 방어구 무효)`); }
        else { ctrDown(); const v2 = abDamage(a, Math.floor(f.mpMax*0.08)); f.mp = Math.max(0, f.mp - v2); G.mpLoss[f.id] = (G.mpLoss[f.id]||0) + v2; say(`<span style="color:#ff8a7a">${esc(jo(f.name,"이"))} 외투를 더 꼭 여몄다. 해가 더 뜨거워졌다</span> · 카운터 -1 · 정신력 -${v2}`); }
        if(!settle(f)) menu(); }); }
    function offerAtlas(f){ G.atlasAsked = true; const ok = power(f,["tec"]) >= q.req;
      say(`작은 거인이 ${esc(f.name)}에게 말을 건다. "잠깐만 들어 주겠소. 어깨를 고쳐 메고 오리다."`);
      const solo = freeT().length <= 1;
      offer([...(solo ? [] : [{v:"bear", t:"대신 짊어진다", d:"거인이 숨을 돌린다(기분 +30) · 탑에 묶여 더는 행동하지 못하고, 행동이 오갈 때마다 체력이 깎인다"}]),
             {v:"trick", t:"꾀를 낸다", d:`"먼저 시범을 보여 주시오" — 재주 ${power(f,["tec"])} / 요구치 ${q.req}${ok ? "" : " · 들통나면 탑이 어깨에 떨어진다"}`},
             {v:"no", t:"거절한다", d:"카운터 -1"}], v=>{
        if(solo && v==="trick" && !ok){ ctrDown(); f.hp = abCap(a,f.hp,Math.max(1, Math.floor(f.hp*0.4))); say(`<b style="color:#ff8a7a">꾀가 들통났다. 무너지는 탑을 간신히 밀어내고 굴렀다</b> · 카운터 -1 · 크게 다쳤다`); }
        else if(v==="bear" || (v==="trick" && !ok)){ G.bearer = f.id; G.bench.push(f.id); G.out.bearer = f.id; G.mood = Math.min(100, G.mood + (v==="bear" ? 30 : 0)); if(v==="trick") ctrDown();
          say(v==="bear" ? `<span style="color:#e8d27a">${esc(jo(f.name,"이"))} 탑을 받아 짊어졌다. 거인이 처음으로 허리를 폈다.</span> (기분 +30)` : `<b style="color:#ff8a7a">꾀가 들통났다. 탑이 ${esc(f.name)}의 어깨에 떨어졌다</b> · 카운터 -1`); }
        else if(v==="trick"){ G.mood = Math.min(100, G.mood + 12); say(`<span style="color:#8fd6a0">거인이 시범을 보이려 탑을 다시 받아 들었다. 그대로 돌아섰다.</span> (기분 +12)`); }
        else { ctrDown(); say(`<span style="color:#ff8a7a">거인이 고개를 떨군다. 탑이 조금 더 기울었다</span> · 카운터 -1`); }
        if(!freeT().length) return doom(f, "모두 움직일 수 없다");
        if(!settle(f)) menu(); }); }
    // 검은 탄산: 맞는 행동마다 탄산수 한 잔. 의지가 모자라면 잔 속이 잘 안 보인다
    function offerDrink(f){
      const kind = pick(["clear","clear","clear","yellow","yellow","black"]), sharp = power(f,["wil"]) >= q.req*.6;
      const desc = !sharp ? "잔 속이 거품에 가려 잘 보이지 않는다" : kind==="clear" ? "청량한 빛이 도는 탄산수다" : kind==="yellow" ? "끈적한 노란 무언가가 잔 바닥에 비친다" : "검은 액체만 가득하다. 거품조차 보이지 않는다";
      say(`검은 탄산이 ${esc(f.name)}에게 탄산수 한 잔을 떠 내밀었다 — <b>${desc}</b>`);
      m.ctrl.innerHTML = `<div class="pk-moves"><button data-dr="1"><b>마신다</b><small>${esc(jo(f.name,"이"))} 잔을 비운다 · 기분이 오른다${kind==="black"||!sharp?abnoFatalWarning("이 잔을 마시면 해결사가 사라질 수도 있다."):""}</small></button><button data-dr="0"><b>거절한다</b><small>잔을 내려놓는다</small></button></div>`;
      G.drink = {f, kind};
    }
    function drink(yes){ const {f, kind} = G.drink; G.drink = null;
      if(!yes){ say(`${esc(jo(f.name,"이"))} 잔을 내려놓았다.`); if(!settle(f))menu(); return; }
      G.mood = Math.min(100, G.mood + 12);
      if(kind==="clear"){ const h = Math.min(f.hpMax-f.hp,Math.floor(f.hpMax*.1)), v = Math.min(f.mpMax-f.mp,Math.floor(f.mpMax*.1)); f.hp += h; f.mp += v; say(`<span style="color:#8fd6a0">톡 쏘고 시원하다.</span> ${esc(f.name)} 체력 +${h} · 정신력 +${v} (기분 +12)`); }
      else if(kind==="yellow"){ const v = Math.min(f.mp,Math.floor(f.mpMax*.1)); f.mp = Math.max(0, f.mp - v); G.mpLoss[f.id] = (G.mpLoss[f.id]||0) + v; say(`<span style="color:#ff8a7a">끈적한 것이 목에 걸렸다.</span> ${esc(f.name)} 정신력 -${v} (기분 +12)`); }
      else {
        say(`<b style="color:#ff8a7a">${esc(jo(f.name,"이"))} 잔을 비운 뒤 사라졌다.</b>`);
        if(killWorker(f,"검은 탄산을 마신 뒤 사라졌다","실종"))return;
      }
      if(!settle(f))menu();
    }
    async function breach(f){
      if(G.done||G.fighting||G.breaching)return;
      if(a.noFight) return doom(f);
      G.breaching=true;m.quit.disabled=true;
      const wearer=a.id==="greenboots"&&ctx.team.find(x=>x.id===G.boots);
      if(wearer){
        G.state="out";G.shake=18;G.flash=1;m.ctrl.innerHTML="";
        say(`${esc(jo(wearer.name,"이"))} 장화에 끌려 일행을 향해 걸어온다.`);
        await new Promise(r=>setTimeout(r,1300));
        return requestCombat({kind:"boots",victim:wearer},{mpLoss:G.mpLoss,dead:G.dead,fxOut:G.out});
      }
      if(a.fx==="possess"){ const v = ctx.team.slice().sort((x,y)=>power(x,["tec"]) - power(y,["tec"]))[0];
        if(ctx.team.length < 2) return doom(v, "구두에 홀렸다", {t:`${jo(v.name,"이")} 빨간 구두를 신고 춤추기 시작했다. 아무도 멈춰 줄 사람이 없어, 스스로 도끼를 들어 발목을 잘라 냈다`, custom:"shoesSolo"});
        G.state = "out"; G.shake = 18; G.flash = 1; m.ctrl.innerHTML = "";
        say(`<b style="color:#ff8a7a">카운터가 0이 되자 자제력이 가장 낮은 ${esc(jo(v.name,"이"))} 홀린 듯 빨간 구두를 신었다!</b> 붉은 도끼를 들고 춤추며 동료에게 덤빈다.`); await new Promise(r=>setTimeout(r, 1500));
        return requestCombat({kind:"possessed",victim:v}, {mpLoss:G.mpLoss,erased:G.erased,dead:G.dead}); }
      G.state = "out"; G.shake = 18; G.flash = 1; m.ctrl.innerHTML = "";
      say(`<b style="color:#ff8a7a">${a.rule==="knight" ? "기사가 절망에 빠졌다" : `${a.noCounter ? "더 이상 참지 못했다" : "광폭 카운터가 0이 됐다"}`} — ${esc(josa(shown,"이","가"))} 폭주했다!</b>`); await new Promise(r=>setTimeout(r, 1300)); fight();
    }
    async function fight(lead){
      if(G.done||G.fighting)return;
      G.fighting=true;m.quit.disabled=true;
      if(a.rule2==="ranged" && !ctx.team.some(f=>weaponTypeOf(wGear(f))==="gun")) return doom(ctx.team.slice().sort((x,y)=>power(y,["str"]) - power(x,["str"]))[0]);
      abnoApplyOpeningEffect(a,G,lead||ctx.team[0],say);
      return requestCombat({
        kind:"standard",lead,pendant:G.pendant,tongue:G.tongue,embers:G.embers
      }, {rage:G.state==="rage",mpLoss:G.mpLoss,erased:G.erased,dead:G.dead,skin:G.skin,fxOut:G.out});
    }
    function requestCombat(entry, state){
      G.done=true;
      cancelAnimationFrame(raf);
      m.bg.style.visibility="hidden";
      resolve({
        combatEntry:{...entry,a,shown,q,team:ctx.team,idx:ctx.idx,total:ctx.total},
        closeObservation:()=>m.close(),
        settleCombat:r=>{
          if(r.win)codexNote(a.vid,"sup");
          return {...r,...state,how:r.win?"sup":null,fought:true,
            ...(entry.kind==="possessed"?{possess:{id:entry.victim.id,win:r.win}}:{})};
        }
      });
    }
    let confirmingDanger=false;
    m.ctrl.addEventListener("click", async e=>{
      const choice=e.target.closest("button");
      if(!choice||confirmingDanger||choice.disabled)return;
      const warning=choice.querySelector(".abno-fatal-warning");
      if(warning){
        const {w,watch,pmChoice}=choice.dataset;
        const k=w||(watch?"wil":pmChoice);
        const f=WORKS.some(work=>work.k===k)?workerFor(k):null;
        const danger=f&&workWarning(k,f);
        confirmingDanger=true;
        try {
          const message=danger?`${esc(f.name)} — ${esc(danger)}`:esc(warning.textContent);
          if(!await confirmAbnoDanger(message)||!choice.isConnected||G.done)return;
        } finally { confirmingDanger=false; }
      }
      const dr = e.target.closest("button[data-dr]"); if(dr && G.drink){ drink(dr.dataset.dr==="1"); return; }
      if(e.target.closest("button[data-aleph-retreat]")){ retreatAleph(); return; }
      const of = e.target.closest("button[data-of]"); if(of && G.offerFn){ const fn = G.offerFn; G.offerFn = null; fn(of.dataset.of); return; }
      const sd = e.target.closest("button[data-sd]"); if(sd && G.soda){ drinkSoda(sd.dataset.sd==="1"); return; }
      const pc=e.target.closest("button[data-pm-choice]");if(pc&&revised){const v=pc.dataset.pmChoice;if(v==="press")pressPreviewButton();else if(v==="retreat")retreatAleph();else previewWork(v);return;}
      if(e.target.closest("button[data-watch]")){if(revised)previewWork("wil");else watch();return;}
      const mc = e.target.closest("button[data-merc]"); if(mc){ const v = mc.dataset.merc; if(v==="list") mercList(); else if(v==="cancel") menu(); else mercDo(+v); return; } if(e.target.closest("button[data-mb]")){ orderBullet(); return; }
      const pk = e.target.closest("button[data-pk]"); if(pk){ G.pick = pk.dataset.pk==="auto" ? null : (ctx.team.find(f=>String(f.id)===pk.dataset.pk)||{}).id; menu(); return; }
      const b = e.target.closest("button[data-w]"); if(b) work(b.dataset.w); });
    function retreatAleph(){
      if(G.done||G.fighting||G.breaching) return;
      end({win:false, score:0, retreat:true, mpLoss:G.mpLoss, dead:G.dead}, "현장에서 철수했다. 입은 피해는 남고 보수는 받지 않는다.");
    }
    m.quit.onclick = ()=>{ if(confirmingDanger)return; if(aleph) return retreatAleph(); if(G.done||G.fighting||G.breaching||G.lake) return; G.done = true; cancelAnimationFrame(raf); m.close(); resolve({win:false, score:0, mpLoss:G.mpLoss, erased:G.erased, dead:G.dead, skin:G.skin, fxOut:G.out}); };
    const lead = a.risk==="ALEPH" ? 5300 : 0; if(lead) alephIntro(shown);
    if(a.id==="littlered")for(const f of ctx.team)(f.ab||={}).metRedRidingHood=S.day;
    let intro = abnoMeetFx(a, ctx.team, G);
    // 조우하는 순간: 고요한 오케스트라의 첫 음 · 푸른 별의 맥박
    // 첫 음과 맥박은 정신력 피해만 준다. 이후에는 현장에서 행동을 고른다.
    if(a.fx==="overture" || a.fx==="pulse"){ const out = []; ctx.team.forEach(f=>{ const v = abDamage(a, Math.floor(f.mp*0.15)); f.mp = Math.max(1, f.mp - v); out.push(`${esc(f.name)} 정신력 -${v}`); });
      intro = (intro ? intro+"<br>" : "") + `<span style="color:#9ab8d8">${a.fx==="overture" ? "첫 음이 울렸다" : "푸른 맥박이 울렸다"} — ${out.join(" · ")}</span>`;
    }
    if(aleph){
      const scene = ALEPH_ENCOUNTERS[a.id];
      say(`${esc(shown)} · ALEPH<br>${intro}`);
      const narrative = `<div class="aleph-scene"><b>${esc(shown)}</b><p>${esc(scene?.scene||a.look)}</p><p>${G.state==="rage"?"폭주 상태로 통제할 수 없다.":"아직 배회 중이다. 접근 방식을 고를 수 있다."}</p></div>`;
      const choices = [
        ...(G.state==="calm"?[{v:"control",warn:a.id==="nothing",t:scene?.control||"조심스럽게 접근한다",d:scene?.risk||"단서에 따라 통제한다. 실패가 쌓이면 폭주한다."}]:[]),
        ...(!a.noFight?[{v:"suppress",t:"선봉을 정해 제압한다",d:"선봉을 고르고 전투에 들어간다. 전투 중에는 예고된 대응 카드로 징후 피해를 막을 수 있다."}]:[]),
        {v:"retreat",t:"길을 되짚어 철수한다",d:"지금까지 입은 피해가 남고 의뢰 보수는 받지 못한다."}
      ];
      offer(choices, v=>{
        if(v==="control") return menu();
        if(v==="retreat") return retreatAleph();
        offer(ctx.team.map(f=>({v:String(f.id),t:esc(f.name),d:`체력 ${f.hp}/${f.hpMax} · 정신력 ${f.mp}/${f.mpMax}`}))
          .concat({v:"retreat",t:"철수",d:"전투를 시작하지 않고 돌아간다."}), id=>{
            if(id==="retreat") return retreatAleph();
            const lead=ctx.team.find(f=>String(f.id)===id);
            if(lead) fight(lead);
          });
      }, narrative);
      return;
    }
    if(a.kill){ G.state = "rage"; m.quit.disabled=true; say(`${esc(shown)} — ${esc(a.look)}.<br><b style="color:#ff8a7a">통제가 불가능한 죄종이므로 현장에서 사살할 것.</b>`); setTimeout(fight, 2200 + lead); }
    else if(G.state==="rage"){ m.quit.disabled=true; say(`${esc(shown)} — <b style="color:#ff8a7a">주변의 물건을 닥치는 대로 부수고 있다!</b> 통제가 불가능한 상태로, 곧바로 전투에 돌입한다.`); setTimeout(fight, 1800 + lead); }
    else { const FT = FIGHT_TXT[fightType(a)]; say(`${esc(shown)} — ${esc(a.look)}. ${seen===1 ? "처음 보는 환상체다." : `이번이 ${seen}번째 조우다.`}${know(4) ? ` <span style="color:${FT[1]}">[${FT[0]}]</span>` : ""}${intro ? "<br>"+intro : ""}<br><span class="muted">적절한 행동으로 기분을 최대치까지 높이면 알로 돌아간다. 행동에 실패하면 ${jo(ctrName,"이")} 감소한다.</span>`); menu(); }
  });
}
