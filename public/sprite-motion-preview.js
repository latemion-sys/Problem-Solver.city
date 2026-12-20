// Rows describe direction, resting inclination, follow-through and forward travel.
// All rotations are relative to the two grips embedded in the base pose.
const SpriteMotion=(()=>{
 const slash=["up","horiz","down"],heavy=["upper","swing","smash"],point=["thrust","thrust","thrust"],fire=["aim","aim","aim"];
 const profiles={
  blade:[slash,.02,.07,.05],hwando:[["horiz","diag","down"],-.065,.14,.084],double:[slash,.07,.11,.06],
  katana:[["diag","up","down"],.025,.12,.10],long:[slash,.05,.1,.09],twin:[["up","diag","horiz"],.09,.15,.12],
  dagger:[["up","diag","horiz"],.14,.19,.14],fan:[["horiz","up","diag"],-.1,.14,.03],
  great:[heavy,-.1,.17,.06],blunt:[heavy,.04,.14,.07],axe:[heavy,-.06,.18,.09],labrys:[["swing","upper","smash"],-.12,.21,.07],
  poleaxe:[heavy,-.025,.19,.105],mace:[heavy,-.08,.155,.055],club:[heavy,.07,.15,.066],tonfa:[["swing","upper","smash"],.135,.09,.128],
  tool:[heavy,.065,.085,.055],saw:[heavy,.12,.085,.09],staff:[["spin","smash","spin"],-.045,.13,.077],
  cane:[["spin","spin","smash"],-.078,.13,.06],lantern:[["spin","smash","spin"],-.115,.08,.044],branch:[["spin","spin","smash"],-.055,.09,.05],
  whip:[["spin","smash","spin"],.105,.2,.11],chain:[["up","horiz","diag"],.117,.18,.135],
  spear:[point,.015,.115,.12],short:[point,.092,.097,.158],pike:[point,-.045,.088,.119],lance:[point,-.08,.06,.172],
  moon:[["spin","spin","smash"],.065,.175,.101],rapier:[point,.007,.13,.2],javelin:[point,.11,.2,.15],
  gun:[fire,.02,.07,.04],pistol:[fire,.04,.11,.04],rifle:[fire,.09,.055,.033],bolt:[fire,.125,.039,.022],
  bow:[fire,.015,.095,.08],crossbow:[fire,.063,.064,.04],star:[slash,.1,.19,.105],dart:[slash,.133,.156,.12],
  fist:[["jab","upper","jab"],.1,.138,.13]
 };
 function pose(s,base,a){
  const id=s?.range||s?.bloom||base, [styles,rest,arc,reach]=profiles[id]||profiles[base]||profiles.fist;
  const slot=a?.tier??1,time=Math.max(0,Math.min(3,a?.ph||0));
  // Different anticipation and recovery curves, with identical contact time.
  const ph=time<1?Math.pow(time,[1.6,1,.68][slot]):time<2?1+Math.pow(time-1,[.76,1,1.28][slot]):2+Math.pow(time-2,[.7,1,1.4][slot]);
  const smooth=x=>x*x*(3-2*x),load=ph<1?smooth(ph):ph<2?1-smooth(ph-1):0,hit=ph<1?0:ph<2?smooth(ph-1):1-smooth(ph-2);
  const gun=styles===fire,stab=styles===point;
  // Light draws high and snaps back. Medium stays level. Heavy coils low.
  const pull=slot===0?.28:slot===1?.7:1.22,push=slot===0?.51:slot===1?.85:1.23;
  const recoil=gun&&ph>=2?Math.sin(Math.PI*(ph-2))*Math.exp(-2*(ph-2))*push:0;
  const lean=rest*(1-hit)+(gun?.04*load-arc*recoil:arc*(hit*push-load*pull))+(slot-1)*.078*hit;
  const drop=load*(slot===2?.073:slot===0?-.026:.012)+hit*(slot-1)*(gun?.03:.062);
  const shift=reach*(hit*push-load*pull)-recoil*.076;
  const pitch=(stab||gun)?(slot-1)*(.14*load+.083*hit)-recoil*.26:0;
  return {phase:ph,lean:lean+pitch,drop,shift,style:a?.tier==null?a?.style:styles[slot]};
 }
 // Keep rotations orthonormal while sampling adjacent weapon sockets.
 // Some baked return frames store only the shaft direction. Rebuild
 // the missing cross-section using the adjacent socket's transverse axis.
 function repair(a,b){
  if(Math.hypot(a[0],a[4],a[8])>.01)return a;
  const m=a.slice(),x=a[2],y=a[6],z=a[10];
  const u=b[5]*z-b[9]*y,v=b[9]*x-b[1]*z,w=b[1]*y-b[5]*x,len=Math.hypot(u,v,w)||1;
  m[0]=u/len;m[4]=v/len;m[8]=w/len;
  m[1]=(y*w-z*v)/len;m[5]=(z*u-x*w)/len;m[9]=(x*v-y*u)/len;
  return m;
 }
 function blend(a,b,t){
  a=repair(a,b);b=repair(b,a);
  const sign=a[2]*(a[4]*a[9]-a[5]*a[8])+a[6]*(a[8]*a[1]-a[9]*a[0])+a[10]*(a[0]*a[5]-a[1]*a[4])<0?-1:1;
  const m=a.map((x,i)=>x+(b[i]-x)*t);
  for(const j of [0,1]){
   const dot=j?m[0]*m[1]+m[4]*m[5]+m[8]*m[9]:0;
   for(let i=0;i<12;i+=4)m[i+j]-=dot*m[i];
   const len=Math.hypot(m[j],m[j+4],m[j+8]);
   if(len<.001)return t<.5?a:b;
   for(let i=j;i<12;i+=4)m[i]/=len;
  }
  for(let i=0;i<12;i+=4){const j=(i+4)%12,k=(i+8)%12;m[i+2]=sign*(m[j]*m[k+1]-m[j+1]*m[k])}
  return m;
 }
 function sample(F,ph,P){
  if(!ph||ph>=3)return F[0];
  let i=0;while(i+1<P.length&&ph>P[i+1])i++;
  const j=(i+1)%P.length,t=(ph-P[i])/((P[j]||3)-P[i]);
  return F[i].map((a,k)=>blend(a,F[j][k],t));
 }
 return {pose,profiles,sample,rigs:{moon:"staff",javelin:"spear",star:"blade",dart:"blade",bow:"rifle",crossbow:"rifle"}};
})();
const StandingHair=(()=>{
 const cache=new Map();
 function weight(g,i){return g==="남성"&&i>=0&&i<=6||g==="여성"&&i>=9&&i<=15?1.5:1}
 function pickStyle(g,styles){
  let x=Math.random()*styles.reduce((sum,_,i)=>sum+weight(g,i),0);
  return styles.find((_,i)=>(x-=weight(g,i))<0)||styles[0];
 }
 function paint(i,color,back){
  const cv=document.createElement("canvas");cv.width=216;cv.height=276;
  const c=cv.getContext("2d");c.translate(108,84);c.scale(1.7,1.7);
  const shade=hexMix(color,"#070911",.59),lit=hexMix(color,"#eee3d6",.36);
  const g=c.createLinearGradient(-15,-34,14,27);g.addColorStop(0,lit);g.addColorStop(.36,color);g.addColorStop(1,shade);
  function path(d,fill=g,line=shade,w=1.1){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}}
  const long=i===9||i===10, bob=i===7||i===8;
  if(i===15)path("M-22 -15C-58 -21 -35 -53 -11 -39Q6 -33 -5 -18Z");
  if(i===11||i===10||i===12||i===14){
   for(const side of i===14?[-1,1]:[1]){
    c.save();c.scale(side,1);c.translate(-22,i===12?17:i===14?-5:-18);
    path("M0 0C-38 -8 -16 52 -38 69Q-24 66 -19 52L-22 69C-3 48 -19 25 0 8Z");
    path("M-4 2 Q-19 6 -18 35",null,lit,.8);c.restore();
   }
  }
  if(i===13)for(let j=0;j<9;j++){c.save();c.translate(-21-4*Math.sin(j*.4),17+j*7.5);c.rotate(j%2?.55:-.55);path("M0 -9 Q14 -2 0 11 Q-14 -2 0 -9Z");c.restore()}
  if(long||bob||i===19){
   c.save();if(!back){c.beginPath();c.rect(-52,-20,42,132);c.clip()}
   const l=long?(i===10?69:87):i===19?49:i===8?31:41;
   path(`M-28 -5 Q-32 37 -39 ${l} L-29 ${l-7} L-24 ${l+2} Q-14 ${l-6} -9 ${l} L-3 ${l-16} L3 ${l-3} Q15 16 12 -4Z`);
   for(let j=0;j<4;j++)path(`M${-25+j*7} 3 Q${-24+j*7} 23 ${-33+j*8} ${l-8}`,null,color,1);
   c.restore();if(!back)path(`M23 -11 Q33 9 29 ${l*.79} L23 ${l*.52} L20 2Z`);
  }
  const crown=["M-27 9 Q-35 -32 1 -31 Q27 -31 29 -9","M-26 5 L-27 -17 L-15 -32 L-9 -28 L-2 -36 L5 -29 L17 -33 L27 -18 L27 -8","","M-29 -2 Q-34 -38 4 -33 Q34 -30 30 -4","M-28 14 Q-30 -15 -39 -22 L-25 -21 Q17 -47 30 -11"][i]||"M-29 12 Q-37 -28 -7 -33 Q25 -39 30 -5";
  const fringe=back?"Q32 22 9 28 L6 24 L-3 31 L-8 26 L-18 29 L-24 20Z":i===4?"Q16 -24 -9 -6L-17 15Z":i===5?"L14 -17Q8 1 -15 6L-20 19Z":i===18?"Q23 1 3 18L6 9L-18 23Z":i===3?"L10 0L6 -7L-13 4Z":i===0||i===1?"L9 -15L-14 -8L-21 11Z":"L23 -8L20 4L9 -7L1 3L-1 -4L-16 11L-20 21Z";
  path(crown+fringe);
  if(i===8)path("M-28 -9Q-38 31 -21 32L-11 30Q-26 8 -15 -15Z");
  if(i===5)path("M9 -29Q-2 -22 -11 -6",null,shade,2.1);
  if(i===18&&back)path("M17 -29 Q39 -8 26 19 L23 6 L16 13Z");
  if(i===16)for(let j=0;j<11;j++){c.save();c.rotate(j*.34-1.8);c.translate(0,-28);path("M-8 5C-15 -9 8 -13 10 3Q8 9 -8 5",g,shade,.55);c.restore()}
  if([6,17,19].includes(i))for(let j=0;j<9;j++){c.save();c.rotate(j*.42-2);c.translate(0,-24);path(`M-10 3L${i===17?-15:-9} ${-9-(j*7%9)}Q7 -9 8 0`,g,null);c.restore()}
  for(let j=0;j<6;j++){const x=-23+j*6;path(`M${x+7} ${-25-j%3*2} Q${x-4} -21 ${x-3} ${i===1?-16:-7}`,null,j%2?shade:lit,.7)}
  return cv;
 }
 function draw(c,L,x,y,r,back,angle=0){
  if(!L)return;const i=HAIR_STYLES.indexOf(L.style);if(i<0||i===2)return;
  const color=colHex(HAIR_COLORS,L.hair),key=i+color+back;
  if(!cache.has(key)){if(cache.size>=48)cache.delete(cache.keys().next().value);cache.set(key,paint(i,color,back))}
  c.save();c.translate(x,y);c.rotate(angle);c.scale(r/47,r/47);c.drawImage(cache.get(key),-108,-84);c.restore();
 }
 return {weight,pickStyle,draw};
})();
