const SurtPreview=(()=>{
  const cap=x=>Math.max(0,Math.min(1,x));
  function material(c,x,y,r,t,layers){
    if(layers.length)ImpactMaterial.draw(c,x,y,r,1,cap(t),"#ffffff",layers,true);
  }
  function along(c,ax,ay,bx,by,width,t,opacity,tile,diagonal=0){
    const dx=bx-ax,dy=by-ay,length=Math.hypot(dx,dy);if(length<2||opacity<=0)return;
    c.save();c.translate((ax+bx)/2,(ay+by)/2);c.rotate(Math.atan2(dy,dx));
    c.scale(length,width);material(c,0,0,1,t,[[tile,0,0,1,1,diagonal,cap(opacity)]]);c.restore();
  }
  function swordStrike(atk,sealed){
    const p=atk.ph,age=atk.age,clamp=x=>Math.max(0,Math.min(1,x));
    const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
    if(sealed){
      const angle=p<1?-2.33+4.23*smooth(p):p<2?1.90-2.80*smooth(p-1):-.90-1.43*smooth(p-2);
      return {mode:"smash",rig:"great",style:"smash",phase:p,angle,roll:.16,lean:.27*Math.sin(p*Math.PI/3),drop:0,shift:0,pin:smooth(p-1)*(1-smooth(p-2))};
    }
    const launch=smooth((age+145)/145),catchUp=smooth((age-38)/128);
    const cut=smooth((age-170)/140),recover=smooth((age-310)/185);
    const wind=smooth((age+390)/245);
    const angle=age< -145?-2.33-1.58*wind:age<0?-3.91+4.09*launch:.18-1.37*cut-1.14*recover;
    return {mode:"special",rig:age<50?"blade":"great",style:age<50?"up":"swing",
      phase:age<50?2-wind+launch:1+cut-recover,angle,roll:.15,
      lean:-.17*wind+.56*launch-.39*recover,shift:.07*launch*(1-recover),drop:0,
      pin:catchUp*(1-recover),flight:age>=-145 && age<166?launch:null};
  }
  function pose(id,atk,t){
    if(id==="laevateinn" && atk && !atk.clash && (atk.seal || atk.special && Number.isFinite(atk.age)))return swordStrike(atk,atk.seal);
    return WeaponArts.pose(id,atk,t);
  }
  function hit(c,e,ms){
    if(e.id!=="laevateinn" || (!e.special && !e.seal))return WeaponArts.drawHit(c,e,ms);
    if(ms<0||ms>870)return;
    const t=cap(ms/760),rise=1-(1-t)**3,fade=(1-t)**1.6;
    const r=(e.R||76)*(e.special?1.17:1),x=e.x,y=e.y,face=e.face||1,layers=[];
    const stamp=(tile,dx,dy,w,h,angle,alpha)=>{if(alpha>.004)layers.push([tile,dx,dy,w,h,angle,cap(alpha),0]);};
    if(e.id==="laevateinn" && e.seal){
      // Compressed dust at contact, followed by chunks travelling clear of the head.
      stamp(8,0,.17,.7+rise*2.4,.34+.55*rise,0,fade);
      for(let i=0;i<7;i++){
        const side=i%2?1:-1;
        stamp(12,side*rise*(.4+i*.14),-rise*(1.4-i*.12)+t*t*1.6,.22+i*.035,.20,i+side*t*4,fade);
      }
      material(c,x,y,r,t,layers);return;
    }
    {
      // A tight yellow-white ignition stays on the embedded point. The burning
      // diagonal opens only when the wielder has caught up to the hilt.
      const flash=Math.exp(-ms/102);
      stamp(6,0,0,.42+rise,.62+.65*rise,0,flash);
      stamp(10,.06,-.22,.72,1.20,-.16,fade*.88);
      if(ms>=170){
        const sweep=cap((ms-170)/140);
        along(c,x-r*.84,y-r*.64,x+r*(-.84+2.05*sweep),y+r*(-.64+1.58*sweep),r*.85,t,fade,3,.66);
        RelicAttackFX.draw(c,{...e,special:false,style:"diag",R:r*(.64+.50*sweep)},ms-170);
      }
      material(c,x,y,r,t,layers);return;
    }
  }
  return {pose,hit,timing:id=>id==="laevateinn"?[245,145,165,330]:RelicMotion.timing(id)};
})();
