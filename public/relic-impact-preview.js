/* All tile numbers refer to separately painted, full-colour materials. The
   blade/harpoon path is expressed in screen space and sampled from the grip. */
const RelicImpact=(()=>{
  const cap=x=>Math.max(0,Math.min(1,x));
  function material(c,x,y,r,t,layers){
    if(layers.length)ImpactMaterial.draw(c,x,y,r,1,cap(t),"#ffffff",layers,true);
  }
  function along(c,ax,ay,bx,by,width,t,opacity,tile,diagonal=0){
    const dx=bx-ax,dy=by-ay,length=Math.hypot(dx,dy);if(length<2||opacity<=0)return;
    c.save();c.translate((ax+bx)/2,(ay+by)/2);c.rotate(Math.atan2(dy,dx));
    c.scale(length,width);material(c,0,0,1,t,[[tile,0,0,1,1,diagonal,cap(opacity)]]);c.restore();
  }
  function draw(c,e,ms){
    if(ms< -620||ms>870)return;
    // Keep the original material path as a fallback; the eight remastered relics use
    // the same procedural GPU engine in live battles and the inspector.
    if(["mjolnir","dainsleif","magicbullet","astrape","gyeongui","ruyi","claiomh","drepanon"].includes(e.id)){
      if(typeof RelicAttackFX!=="undefined" && RelicAttackFX.draw(c,e,ms))return;
      if(ms<0)return;
    }
    const t=cap(ms/760),rise=1-(1-t)**3,fade=(1-t)**1.6;
    const r=(e.R||76)*(e.special?1.17:1),x=e.x,y=e.y,face=e.face||1,layers=[];
    const stamp=(tile,dx,dy,w,h,angle,alpha)=>{if(alpha>.004)layers.push([tile,dx,dy,w,h,angle,cap(alpha),0]);};
    const shaft=e.shaft;
    const angle=shaft?Math.atan2(shaft.ty-shaft.by,shaft.tx-shaft.bx):-0.09;
    const dx=Math.cos(angle),dy=Math.sin(angle);
    if(e.id==="laevateinn"||e.id==="gungnir"){
      const sword=e.id==="laevateinn";
      if(ms<0){
        if(!shaft)return;
        if(e.special && !sword){
          const charge=cap(1+ms/410);
          material(c,shaft.tx,shaft.ty,r*.35,0,[[11,0,0,1.6*charge,.60+.55*charge,angle,charge*.88]]);
        }else if(sword && e.seal!==2 && e.trail?.length>1){
          const p=e.trail[0];
          along(c,p[0],p[1],shaft.tx,shaft.ty,r*.85,.15,.70,3,.54);
        }
        return;
      }
      if(e.special){
        // Pin the entry seam to the victim and discharge *past* it along the last contact tangent.
        const a=e.contactAngle??angle,ux=Math.cos(a),uy=Math.sin(a);
        const reach=r*(sword?.97:1.61)*Math.min(1,ms/(sword?155:62));
        if(sword){
          along(c,x-ux*r*.92,y-uy*r*.92,x+ux*reach,y+uy*reach,r*.72,t,fade,3,.66);
          stamp(10,ux*.27,-.10-rise*.13,.83,.96+.54*rise,a-Math.PI/2,fade);
          if(ms>95)stamp(3,.09,-.08,.65,.39,-.65,fade*.70);
        }else{
          along(c,x-ux*r*1.1,y-uy*r*1.1,x+ux*reach,y+uy*reach,r*.47,t,fade,4,.53);
          for(let i=0;i<3;i++){
            const age=(ms-i*52)/430;if(age<0||age>1)continue;
            const dist=(i*.38+.20*age)*r;
            material(c,x+ux*dist,y+uy*dist,r*.55,age,[[11,0,0,.55+.36*age,.69+.55*age,a,(1-age)*.94]]);
          }
        }
      }else if(sword && e.seal===2){
        stamp(12,.14*rise,-.12*rise,1.15+rise,.85+rise,-.38,fade);
      }else if(sword){
        stamp(3,.05,0,1.8+.64*rise,1.1,-.16,fade);stamp(10,.15,-.24*rise,.59,.75+.51*rise,-.21,fade*.65);
      }else{
        // Short-spear sweep tears across the surface; reserve the long bore for the signature.
        stamp(4,.15*rise,-.08,1.48+rise,.60,-.56+.37*t,fade);
        stamp(11,.12,0,.53,.82,angle+.52,fade*.8);
      }
    }else if(e.id==="magicbullet"){
      if(ms<0){
        const u=cap((ms+120)/120),sx=e.fromX??x-120,sy=e.fromY??y;
        if(u>0)along(c,sx+(x-sx)*Math.max(0,u-.23),sy+(y-sy)*Math.max(0,u-.23),sx+(x-sx)*u,sy+(y-sy)*u,r*.10,0,1,2);
        return;
      }
      stamp(2,0,0,.70+rise*.48,.70+rise*.48,.15,Math.max(0,1-t*.93));
      for(let i=0;i<3;i++)stamp(12,Math.cos(i*2.3)*rise*.57,Math.sin(i*2.3)*rise*.55+t*t*.34,.18,.12,i+t*2,fade*.70);
    }else if(ms<0)return;
    else if(e.id==="mjolnir"){
      stamp(0,0,.17,1.10+rise*1.78,.74+rise*.46,.06,fade);
      for(let i=0;i<4;i++)stamp(12,(i-1.5)*rise*.41,-Math.sin(i+.4)*rise*.33+t*t*.31,.28,.24,i+t*3,fade*.86);
    }else if(e.id==="dainsleif"){
      stamp(1,-.07,.02,1.32+rise*.64,1.5,-.73+.60*rise,fade);
      stamp(13,.16*rise,.22+t*t*.68,.88,1.14,.07,cap(1.2-t)*Math.min(1,.35+3*t));
    }else if(e.id==="astrape"){
      const arc=ms<155?1:.23;
      stamp(5,.08,-.74,.92,1.95,-.15,arc*fade);stamp(5,-.15,-.19,.61,.71,.76,(Math.sin(ms*.043)*.35+.55)*fade);
    }else if(e.id==="claiomh"){
      stamp(6,.06,-.08,1.50+rise,1.15+rise*.62,-.20,fade);
      stamp(14,.03,-.14-rise*.32,.84+rise*1.2,.69,.1,fade*.90);
    }else if(e.id==="gyeongui"){
      stamp(7,-.09+.18*rise,.03,1.43+.72*rise,1.07,.17,fade);
      if(ms>92)stamp(7,.15,-.13,.95,.33,-1.31,fade*.80);
    }else if(e.id==="ruyi"){
      stamp(8,0,.25,1.19+rise*1.28,.83+rise*.62,0,Math.max(0,1-t*1.05));
      if(ms>110)stamp(12,.28*rise,-.32*rise+t*t*.37,.54,.39,.21+t,fade);
    }else if(e.id==="drepanon"){
      stamp(9,-.04,0,1.69,1.52,-.48+.91*rise,fade);
      stamp(15,.22+rise*.53,-.07+rise*.18,.63+rise*.44,.72,.70*t,fade);
    }
    c.save();c.translate(x,y);c.scale(face,1);material(c,0,0,r,t,layers);c.restore();
  }
  return {draw};
})();
