// The structured prompt is decoded locally. No player text or save leaves the page.
const BloomIntent=(()=>{
 const rules={
  save:["돌아가서 한 명이라도 더 데려오겠다.","결박을 안쪽으로 끌어 끊는 갈고리","당겨 벤다"],
  find:["내 눈으로 확인하고 나서 판단하겠다.","두 경계가 한 지점에서 만나는 가늠쇠","두 끝을 맞춰 찌른다"],
  mend:["흉터를 감추지 않고 다시 일어서겠다.","부러진 두 면을 맞물리게 잇는 접합부","무게를 실어 내린다"],
  guide:["길을 잃은 이가 내 불빛을 보고 돌아오게 하겠다.","접힌 차광판 안에서 길을 여는 등심","몸 밖으로 펼친다"]
 };
 const samples=[
  ["hwando",1,"blade","사람",["rescue","escort"],"동료를 잃은 생존자 · 구조"],
  ["pike",4,"spear","목표",["precision","precision"],"추적자 · 정밀 수색"],
  ["axe",0,"blunt","상실",["heavy","return","return"],"중상 뒤 재도전"],
  ["lantern",2,"staff","약속",["search","escort"],"길 잃은 일행의 호위"]
 ];
 const supported=samples.map(x=>x[0]);
 // Example vectors use the order rescue, escort, precision, search, injury,
 // retry, management, crew. Combine the two nearest precedents per intention.
 const precedents=[
  [[6,5,0,1,0,0,0,3],[3,1,0,1,2,0,0,0],[0,8,0,0,0,0,0,3]],
  [[0,0,6,7,0,0,0,0],[0,0,5,1,0,0,3,0],[0,0,1,7,1,0,0,0]],
  [[0,0,0,0,6,2,0,0],[0,0,0,4,2,4,0,0],[1,0,0,0,0,3,1,1]],
  [[1,4,0,5,0,0,3,2],[0,3,0,5,0,0,0,5],[2,5,0,1,0,0,5,0]]
 ].map(rows=>rows.map(row=>{const v=row.map(Math.log1p);return v.map(n=>n/Math.hypot(...v))}));
 const instructions=[
  ["외곽을 감싸라","받는 면을 넓히고 중심을 손 쪽으로 옮긴다",0,2],
  ["목표를 좁혀라","끝으로 갈수록 윤곽을 가늘게 모은다",2,0],
  ["깨진 자리를 이어라","두께를 다시 키우고 연결부를 단단하게 한다",3,1],
  ["귀환로를 열어라","바깥 윤곽을 벌려 진행 방향을 드러낸다",3,3]
 ];
 function recipe(plan,base){
   if(!plan||!base)return base;
   const [, ,cut,guard]=instructions[+plan.profile[0]];
   // No additional finial. Keep the base model's work-history intensity.
   return ""+cut+guard+"0"+base[3];
 }
 function plan(f,d,will){
  const l=f.life||{},r=d.recent||[],v=(key,i)=>Math.log1p((l[key]||0)+2*(r[i]||0));
  const input=[v("rescue",12),v("escort",3),v("precision",15),v("search",6),v("heavy",7),Math.log1p(f.selfHistory?.returns||0),v("managed",13),v("crew",8)];
  const weights=[[2,1,0,0,.15,0,0,.2],[0,0,2,1,0,0,0,0],[0,0,0,0,1,3,0,0],[.1,.8,0,1,0,0,.8,.5]];
  const scores=weights.map((w,i)=>w.reduce((s,x,j)=>s+x*input[j],["사람","목표","상실","약속"][i]===f.precious?.kind?2:0));
  if(f.previousSoleSurvivor&&l.rescue)scores[0]+=2;
  const norm=Math.hypot(...input);
  if(norm)precedents.forEach((rows,i)=>{
   const near=rows.map(row=>row.reduce((s,x,j)=>s+x*input[j]/norm,0)).sort((a,b)=>b-a);
   scores[i]+=2.6*near[0]+1.4*near[1];
  });
  // Leave the existing learned classifier in control when no relevant evidence exists.
  if(!norm&&!f.precious?.kind)return null;
  const drive=scores.indexOf(Math.max(...scores)),key=Object.keys(rules)[drive];
  const [choice,structure,action]=rules[key];
  const size=x=>Math.min(9,Math.round(x*2));
  const profile=[drive,size(Math.log1p(will?.count||0)),size(input[2]+input[0]),size(input[5]+input[4]),size(input[3]+input[7])].join("");
  const history=[will?.count?("주무기 "+(typeof WEAPON_KINDS!=="undefined"?WEAPON_KINDS[will.kind]?.n||will.kind:will.kind)+" "+will.count+"회"):"",f.previousSoleSurvivor?"이전 사무소에서 홀로 살아남음":"",will?.memory,
   ...["구조","호위","정밀","수색","중상","재도전","관리","단체 출동"].map((n,i)=>[n,[l.rescue,l.escort,l.precision,l.search,l.heavy,f.selfHistory?.returns,l.managed,l.crew][i]]).filter(x=>x[1]).map(x=>x.join(" ")+"회")].filter(Boolean).join(" · ");
  return {profile,choice,structure,action,history,directive:instructions[drive][0]};
 }
 function prompt(p,body){
  const i=supported.indexOf(body),a=p.intent;
  const shape=["칼등을 되접어 결박을 받는 좁은 입을 만들고 외날을 길게 남긴다.","양옆의 가늠날 사이로 가는 중심침을 내민다.","파단면을 맞물려 부러진 쪽까지 도끼날로 쓴다.","등심을 감싸던 차광판이 한쪽으로 열려 빛이 빠져나간다."][i];
  return a.history+" · “"+a.choice+"” "+(shape||instructions[+a.profile[0]][1])+" "+["손을 보호하도록 안쪽을 깊게 판다.","끝을 가늘게 모아 기준선을 만든다.","이음매를 굵게 남긴다.","바깥을 향해 넓게 벌린다."][+a.profile[0]];
 }
 // Sweep bevelled cross sections. Local +Z is the blade axis. dw contains motion deltas.
 function build(body,key){
  const [drive,use,focus,scar,road]=[...key].map(Number),V=[],N=[],I=[],M=[],D=[];
  const tau=Math.PI*2, sin=Math.sin,cos=Math.cos;
  function quad(a,b,c,d,m){
   const u=b.map((x,i)=>x-a[i]),v=d.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
   const z=Math.hypot(...n)||1,k=M.length;
   for(const p of [a,b,c,d]){V.push(...p.slice(0,3));D.push(p[3]||0,0,0);N.push(...n.map(x=>x/z));M.push(m)}
   I.push(k,k+1,k+2,k,k+2,k+3);
  }
  const seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
  const bevel=[[1,0],[.78,.7],[.32,1],[-.56,1],[-1,0],[-.56,-1],[.32,-1],[.78,-.7]];
  function sweep(rows,m,n=0,roll=0){
   const profile=n?seq(n-1,(_,i)=>[cos(tau*i/n),sin(tau*i/n)]):bevel;
   let prev;
   for(const [z,x,r,h=r,y=0,move=0] of rows){
    const ring=profile.map(([s,t])=>[x+r*s*cos(roll)-h*t*sin(roll),y+r*s*sin(roll)+h*t*cos(roll),z,move]);
    if(prev)ring.forEach((p,i)=>{let j=(i+1)%ring.length;quad(prev[i],prev[j],ring[j],p,Array.isArray(m)?m[i]:m)});
    prev=ring;
   }
  }
  const collar=(z,r,l,m=75)=>sweep([[z,0,.001],[z+.003,0,r*.94],[z+.007,0,r],[z+l-.004,0,r],[z+l,0,r*.88],[z+l+.001,0,.001]],m,14);
  const gold=75,iron=74,silver=72,steel=71,leather=73,light=120+drive;
  const edge=[silver,steel,iron,silver,silver,iron,steel,silver];
  const long=body==="pike",end=long?1.03:body==="lantern"?.74:body==="axe"?.61:.145;
  const butt=long?-.68:body==="lantern"?-.45:-.167-use*.004;
  sweep([[butt,0,.001],[butt+.02,0,.026],[-.10,0,.021],[.08,0,.019],[end,0,.017],[end+.014,0,.001]],body==="axe"?leather:iron,12);
  collar(butt,.033,.039);collar(butt+.035,.028,.011,steel);
  const a=long?-.27:butt+.05,b=long?.29:.114;
  for(let i=0;i<16;i++){
   const z=a+(b-a)*i/16,w=(b-a)/16,r=.024+.003*sin(i*.56);
   sweep([[z,0,r*.95,r*.8],[z+w*.15,0,r,r*.84],[z+w,0,r*.97,r*.82]],body==="hwando"?iron:leather,10);
  }
  for(const z of [a,b,end-.046])collar(z,.027,.016);
  const open=drive===3?1.25:drive===1?.74:1,thick=drive===2?1.3:1;
  if(body==="hwando"){
   sweep([[.128,0,.029,.02],[.137,0,.088,.044],[.144,0,.085,.043],[.15,0,.03,.022]],iron,24);
   collar(.148,.038,.038);
   const curve=t=>(.112+road*.004)*t*t*t,w=t=>.044-.012*t+.009*sin(t*Math.PI);
   sweep(seq(42,t=>[.177+t*(.88+.006*use),curve(t),w(t)*(t>.89?(1-t)/.11:1)+.0004,.012*(1-t*.65)]),[steel,iron,steel,silver,silver,steel,iron,steel]);
   // A backward-facing rescue hook grows directly out of the spine.
   sweep([[.53,.113*open,.0005,.001],[.59,.106*open,.014,.007],[.645,.092*open,.022,.009],[.69,.072,.036,.011],[.765,.066,.037,.01],[.87,.079,.014,.006]],edge);
   sweep(seq(26,t=>[.19+.76*t,curve(.82*t)+.019,.0025+.001*thick,.001,.011-.005*t]),light,6);
  }else if(long){
   collar(1.01,.035,.082,steel);collar(1.067,.039,.015);
   sweep([[1.06,0,.03,.02],[1.16,0,.024,.025],[1.49,0,.009,.01],[1.61+.01*focus,0,.001,.001]],edge);
   for(const s of [-1,1]){
    const d=s*open;
    sweep([[1.04,0,.015,.01],[1.15,.063*d,.034,.015],[1.22,.091*d,.019,.011],[1.35,.072*d,.011,.009,0,.026*s],[1.52,.018*d,.001,.001,0,.06*s]],edge);
    sweep([[1.09,0,.012,.01],[1.20,.045*d,.006,.005],[1.39,.025*d,.001,.001,0,.023*s]],gold);
   }
   sweep([[1.1,0,.002,.002,.024],[1.19,0,.008,.003,.022],[1.51,0,.001,.001,.009]],light,8);
   collar(-.68,.033,.042,steel);
  }else if(body==="axe"){
   collar(.45,.038,.18,iron);collar(.592,.041,.023);
   sweep([[.446,-.02,.047,.035],[.49,-.013,.092,.048],[.575,-.008,.105,.041],[.613,.018,.071,.027],[.619,.03,.028,.002]],edge);
   const arc=.27+.004*scar;
   sweep(seq(24,t=>{
     const outer=-arc-.058*Math.sin(t*Math.PI),inner=outer+.001+.085*sin(Math.PI*t)+.23*Math.pow(sin(Math.PI*t),4);
     return [.25+.49*t,(outer+inner)/2,(inner-outer)/2,.001+.037*sin(Math.PI*t)];
   }),[iron,iron,steel,silver,silver,steel,iron,iron]);
   for(const s of [-1,1])for(let i=0;i<3;i++){
    const z=.448+i*.049,x=-.119+(i%2)*.028;
    sweep([[z,x-.018,.004,.006,.035*s],[z+.02,x,.04*thick,.009,.037*s],[z+.036,x+.016,.004,.006,.035*s]],i===1?light:gold);
   }
   for(const z of [.255,.272,.413])collar(z,.024,.012,iron);
  }else{
   collar(.692,.043,.071);collar(.73,.067,.034,iron);
   sweep([[.746,0,.012],[.809,0,.05],[.933,.012,.092],[1.016,.009,.039],[1.13,.032,.001]],light,9);
   for(let j=0;j<5;j++){
    const ang=j*tau/5-.26,c=cos(ang),s=sin(ang),spread=open*(1+.26*c);
    sweep([[.727,.02,.01],[.794,.093,.048],[.912,.133,.038],[1.015,.123,.026],[1.11+.077*c,.155*spread,.001]].map(([z,r,w])=>[z,c*r,w,.016,s*r,c*(z-.72)*.16]),[gold,iron,steel,gold,gold,iron,iron,gold],0,ang+Math.PI/2);
   }
   for(const z of [-.34,.29,.49,.65])collar(z,.024,.018);
  }
  const bb=[[Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]];
  // Maintain a fixed hand socket. Scale only the free portion in response
  // to recent experience, even for two people with the same dominant intent.
  const sx=.94+.009*focus+.004*scar,sy=.92+.014*scar,sz=.955+.006*use+.003*road;
  for(let i=0;i<V.length;i+=3){
    if(V[i+2]>.15){V[i]*=sx;V[i+1]*=sy;V[i+2]=.15+(V[i+2]-.15)*sz}
  }
  V.forEach((v,i)=>{let j=i%3;bb[0][j]=Math.min(bb[0][j],v);bb[1][j]=Math.max(bb[1][j],v)});
  const nn=new Float32Array(N);
  return {H:{personal:true,bb,relic:"bloom_"+body,nv:M.length,nt:I.length/3},p0:new Float32Array(V),nn,hn:nn,dl:new Float32Array(V.length),dw:new Float32Array(D),mt:new Float32Array(M),ix:new Uint16Array(I)};
 }
 return {samples,supported,plan,prompt,build,recipe};
})();
