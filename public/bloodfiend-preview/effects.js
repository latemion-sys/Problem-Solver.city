"use strict";

const BloodfiendEffects = (() => {
  const dark = "#390918";
  const crimson = "#a51d42";
  const edge = "#ff8c9f";
  const unit = n => Math.max(0, Math.min(1, n));
  const mix = (a, b, n) => a + (b-a)*n;

  function crystal(c, x, y, angle, length, width){
    c.save();
    c.translate(x,y);
    c.rotate(angle);
    c.fillStyle=dark;
    c.beginPath();
    c.moveTo(-length*.34,-width*.40);
    c.lineTo(-length*.48,width*.22);
    c.lineTo(-length*.13,width*.48);
    c.lineTo(length*.66,0);
    c.closePath();
    c.fill();
    c.fillStyle=crimson;
    c.beginPath();
    c.moveTo(-length*.34,-width*.40);
    c.lineTo(length*.66,0);
    c.lineTo(-length*.16,width*.09);
    c.closePath();
    c.fill();
    c.strokeStyle=edge;
    c.lineWidth=.8;
    c.beginPath();
    c.moveTo(-length*.29,-width*.36);
    c.lineTo(length*.53,-width*.035);
    c.stroke();
    c.restore();
  }

  function drops(c, clock, x, ground, height, strained){
    c.fillStyle=crimson;
    c.beginPath();
    for(let i=0;i<(strained?9:5);i++){
      const phase=(clock/(strained?820:1320)+i*.173)%1;
      const dx=(i%2?1:-1)*(18+i*5)*(1-phase*.64);
      const y=ground-6-height*.50*phase;
      const r=1.2+(i%3)*.37;
      c.moveTo(x+dx+r,y);
      c.ellipse(x+dx,y,r,r*(1+phase),0,0,Math.PI*2);
    }
    c.globalAlpha=strained?.62:.32;
    c.fill();
    c.globalAlpha=1;
  }

  function strike(c, elapsed, move){
    const {source,target,impact,heavy}=move;
    if(elapsed<0 || elapsed>impact+460)return;
    const windup=unit(elapsed/impact);
    const flight=unit((windup-.58)/.42);
    const fade=unit((elapsed-impact)/460);
    const angle=Math.atan2(target[1]-source[1],target[0]-source[0]);
    const count=heavy?3:1;
    for(let i=0;i<count;i++){
      const spread=(i-(count-1)/2)*(32-25*flight);
      const x=mix(source[0],target[0],flight);
      const y=mix(source[1],target[1],flight)+spread;
      if(fade===0){
        c.globalAlpha=.85*windup;
        c.strokeStyle=crimson;
        c.lineWidth=heavy?2.4:1.5;
        c.beginPath();
        c.moveTo(source[0],source[1]+spread*.45);
        c.quadraticCurveTo(mix(source[0],x,.5),y-20*(1-flight),x,y);
        c.stroke();
        crystal(c,x,y,angle,mix(10,heavy?95:74,windup),mix(2,heavy?14:9,windup));
      }
    }
    if(elapsed>=impact){
      c.globalAlpha=(1-fade)*.85;
      for(let i=0;i<(heavy?11:6);i++){
        const angle=i*2.4;
        const reach=(16+i*4)*fade;
        crystal(c,target[0]+Math.cos(angle)*reach,target[1]+Math.sin(angle)*reach+15*fade,angle,12*(1-fade)+3,3);
      }
    }
  }

  function draw(c, clock, foe, pose, strained, move){
    c.save();
    if(foe.hp>0)drops(c,clock,foe.x+pose.dx,foe.gy+pose.dy,foe.h,strained);
    if(move)strike(c,clock-move.start,move);
    c.restore();
  }

  return Object.freeze({draw});
})();
