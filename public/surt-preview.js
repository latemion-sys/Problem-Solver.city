/* Preview only. Combat positions belong to the ordinary combat controller.
   별도 요청 없는 캐릭터 좌표 변경 금지: 무기/불꽃/투사체만 독립 이동한다. */
const SurtPreview=(()=>{
  const cap=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>{x=cap(x);return x*x*(3-2*x);};
  const schedule=[680,320,1000,650];
  const life=1620;
  function material(c,x,y,r,t,layers){
    if(layers.length)ImpactMaterial.draw(c,x,y,r,1,cap(t),"#ffffff",layers,true);
  }
  function along(c,ax,ay,bx,by,width,t,opacity,tile,diagonal=0){
    const dx=bx-ax,dy=by-ay,length=Math.hypot(dx,dy);if(length<2||opacity<=0)return;
    c.save();c.translate((ax+bx)/2,(ay+by)/2);c.rotate(Math.atan2(dy,dx));
    c.scale(length,width);material(c,0,0,1,t,[[tile,0,0,1,1,diagonal,cap(opacity)]]);c.restore();
  }
  function swordStrike(atk,sealed){
    const p=atk.ph,age=atk.age;
    if(sealed){
      const angle=p<1?-2.33+4.23*smooth(p):p<2?1.90-2.80*smooth(p-1):-.90-1.43*smooth(p-2);
      return {mode:"smash",rig:"great",style:"smash",phase:p,angle,roll:.16,lean:.15*Math.sin(p*Math.PI/3),drop:0,shift:0};
    }
    const wind=smooth((age+1000)/680), launch=smooth((age+320)/320);
    const recall=smooth((age-210)/330),cut=smooth((age-550)/340),recover=smooth((age-1000)/650);
    const angle=age< -320?-2.33-1.58*wind:age<0?-3.91+4.09*launch:.18-1.37*cut-1.14*recover;
    return {mode:"special",rig:age<540?"blade":"great",style:age<540?"up":"swing",
      phase:age<540?2-wind+launch:1+cut+recover,angle,roll:.15,
      lean:-.10*wind+.25*launch-.15*recover,shift:0,drop:0,
      flight:age>=-320 && age<540?launch*(1-recall):null};
  }
  function pose(id,atk,t){
    if(id==="laevateinn" && atk && !atk.clash && (atk.seal || atk.special && Number.isFinite(atk.age)))return swordStrike(atk,atk.seal);
    return WeaponArts.pose(id,atk,t);
  }
  // Deterministic, cached volumetric-looking fire, soot and molten slag textures.
  const textures={};
  function hash(x,y){const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);}
  function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=smooth(x-X),v=smooth(y-Y);
    return (hash(X,Y)*(1-u)+hash(X+1,Y)*u)*(1-v)+(hash(X,Y+1)*(1-u)+hash(X+1,Y+1)*u)*v;}
  function fbm(x,y){let a=0,w=.52;for(let i=0;i<5;i++){a+=w*noise(x,y);x=x*2.03+9;y=y*2.03+13;w*=.5;}return a;}
  function texture(kind){
    if(textures[kind])return textures[kind];
    const size=128,cv=document.createElement("canvas");cv.width=cv.height=size;
    const c=cv.getContext("2d"),im=c.createImageData(size,size);
    for(let j=0;j<size;j++)for(let i=0;i<size;i++){
      const x=(i+.5)/size*2-1,y=(j+.5)/size*2-1,n=fbm(x*4+17,y*5+8),q=fbm(x*9+40,y*7+2);
      const edge=cap(1-Math.hypot(x,y)), flame=cap(1-Math.abs(x+(n-.5)*.75)/(.12+.76*cap((y+1)/2)));
      let a=0,r=0,g=0,b=0;
      if(kind==="smoke"){a=edge**.75*cap((n-.24)*1.9);r=64+62*n;g=31+42*n;b=26+32*n;}
      else if(kind==="lava"){const vein=cap(1-Math.abs(q-.51)*22),heat=cap(vein*.8+n*.6);a=edge**.4*cap((n-.22)*2);r=66+189*heat;g=17+155*heat**2;b=9+65*heat**4;}
      else {const heat=cap(flame*.70+q*.54);a=flame*cap((n-.25)*2.1)*cap((1-y*y)*2);r=255;g=35+210*heat**1.7;b=7+192*heat**5;}
      const k=(j*size+i)*4;im.data[k]=r;im.data[k+1]=g;im.data[k+2]=b;im.data[k+3]=255*cap(a);
    }
    c.putImageData(im,0,0);return textures[kind]=cv;
  }
  function cloud(c,kind,x,y,w,h,a,opacity,blend="lighter"){
    if(opacity<=.005)return;c.save();c.translate(x,y);c.rotate(a);c.globalCompositeOperation=blend;
    c.globalAlpha*=cap(opacity);c.drawImage(texture(kind),-w/2,-h/2,w,h);c.restore();
  }
  function hit(c,e,ms){
    if(e.id!=="laevateinn" || (!e.special && !e.seal))return WeaponArts.drawHit(c,e,ms);
    const x=e.x,y=e.y,face=e.face||1,r=(e.R||76);
    if(e.seal){
      if(ms<0||ms>870)return;
      const t=cap(ms/760),rise=1-(1-t)**3,fade=(1-t)**1.6,layers=[[8,0,.17,.7+rise*2.4,.34+.55*rise,0,fade]];
      for(let i=0;i<7;i++){const side=i%2?1:-1;layers.push([12,side*rise*(.4+i*.14),-rise*(1.4-i*.12)+t*t*1.6,.22+i*.035,.20,i+side*t*4,fade]);}
      material(c,x,y,r,t,layers);return;
    }
    if(ms< -1000||ms>life)return;
    const shaft=e.shaft;
    if(ms<0){
      if(!shaft)return;
      const charge=smooth((ms+1000)/680),a=Math.atan2(shaft.ty-shaft.by,shaft.tx-shaft.bx);
      along(c,shaft.bx,shaft.by,shaft.tx,shaft.ty,r*(.25+.65*charge),charge*.4,charge*.95,3,.5);
      cloud(c,"fire",shaft.tx,shaft.ty,r*.9,r*1.5,a+Math.PI/2,charge*.8);
      if(ms>=-320)cloud(c,"smoke",shaft.bx,shaft.by,r*1.4,r*.85,a,charge*.58,"source-over");
      return;
    }
    const t=cap(ms/life),fade=1-t,ground=e.groundY??y+r*.7;
    const burst=cap(ms/210),flash=Math.exp(-ms/150);
    // Embedded blade: separate white-hot ignition, lava wound and black soot.
    material(c,x,y,r*1.25, t,[[6,0,0,.64+burst,.8+burst*.6,0,flash],[10,0,-.18,.76,1.22,0,Math.exp(-ms/470)]]);
    cloud(c,"lava",x,y+r*.14,r*1.45,r*.95,-.28,Math.exp(-ms/610));
    for(let i=0;i<4;i++){const u=cap((ms-i*95)/1250);if(ms<i*95)continue;
      cloud(c,"smoke",x+face*(i-1.5)*r*.29+face*u*r*.38,y-u*r*1.6,r*(.65+u*.9),r*(.8+u*.8),i*.67+u*.5,(1-u)*.53,"source-over");}
    // A second, deliberately separated two-handed cut: incandescent giant blade,
    // textured fire sheet, a ground-level lava wake and rising eruptions.
    if(ms>=550){
      const age=ms-550,u=cap(age/1070),s=smooth(age/340),f=1-u;
      const ax=x-face*r*1.72,ay=y-r*1.20,bx=x+face*r*(-1.72+3.55*s),by=y+r*(-1.20+2.12*s);
      along(c,ax,ay,bx,by,r*1.34,u,f,3,.66);
      along(c,ax,ay,bx,by,r*.62,u,f*.86,10,.50);
      cloud(c,"fire",(ax+bx)/2,(ay+by)/2,Math.max(r*.35,Math.hypot(bx-ax,by-ay)),r*1.4,Math.atan2(by-ay,bx-ax)+Math.PI/2,f*.85);
      material(c,x,y,r*1.75,u,[[6,0,0,1.15+s*.7,1.1+s*.8,0,Math.exp(-age/115)],[3,0,-.04,2.1,1.13,-.55,f*.72],[10,.12,-.37,1.05,1.6,-.28,f*.85]]);
      for(let i=0;i<5;i++){
        const a=age-i*65;if(a<0)continue;const v=cap(a/910),p=(i-2)*r*.56;
        cloud(c,"lava",x+p,ground-r*.08,r*(.65+v*.75),r*.38,i*.23,(1-v)*.8);
        cloud(c,"fire",x+p,ground-r*(.5+v*.65),r*(.51+v*.33),r*(1.35+v*.92),Math.sin(i*7)*.22,(1-v)*.88);
      }
      for(let i=0;i<30;i++){const v=cap((age-(i%5)*38)/970);if(age<(i%5)*38||v>=1)continue;
        const a=-Math.PI*(.12+.76*hash(i,4)),speed=.65+hash(i,9)*1.75;
        const px=x+Math.cos(a)*v*r*speed,py=y+Math.sin(a)*v*r*speed+v*v*r*.8;
        const size=r*(.045+hash(i,2)*.085);cloud(c,"lava",px,py,size*(1+v),size*2.1,a,(1-v)*.95);
      }
    }
  }
  return {pose,hit,timing:id=>id==="laevateinn"?schedule.slice():RelicMotion.timing(id),
    lifetime:e=>e?.relicVisual?.id==="laevateinn"&&e.special&&!e.relicVisual.seal?Math.max(e.timing.reduce((a,b)=>a+b,0),e.relicVisual.impact+life):1200};
})();
