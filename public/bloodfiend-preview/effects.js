"use strict";

const BloodfiendEffects = (() => {
  const dark = "#390918";
  const crimson = "#a51d42";
  const edge = "#ff8c9f";
  const unit = n => Math.max(0, Math.min(1, n));
  const mix = (a, b, n) => a + (b-a)*n;

  function presence(c,x,ground,h,clock,strained){
    const wave=clock*.0037;
    c.save();
    c.translate(x,ground);
    c.scale(h,h);
    const glow=c.createLinearGradient(0,-1.13,0,.03);
    glow.addColorStop(0,"rgba(204,25,61,0)");
    glow.addColorStop(.30,"rgba(232,41,72,.55)");
    glow.addColorStop(.75,"rgba(255,53,78,.9)");
    glow.addColorStop(1,"rgba(133,8,41,.10)");
    c.lineCap="round";
    for(const side of [-1,1]){
      const shift=Math.sin(wave+side)*.065;
      c.beginPath();
      c.moveTo(side*.12,-.05);
      c.bezierCurveTo(side*(.43+shift),-.24,side*(.12-shift),-.50,side*.28,-.59);
      c.bezierCurveTo(side*(.39-shift),-.73,side*(.09+shift),-.91,side*(.16-shift),-1.08);
      c.strokeStyle="#660f31";
      c.lineWidth=strained?.11:.085;
      c.globalAlpha=strained?.65:.48;
      c.stroke();
      c.strokeStyle=glow;
      c.lineWidth=strained?.032:.023;
      c.globalAlpha=1;
      c.stroke();
    }
    c.restore();
  }

  function eyes(c,x,y,h,angle,glow){
    c.save();
    c.translate(x,y);
    c.rotate(angle);
    const r=h*.047;
    c.shadowColor="#ff234f";
    c.shadowBlur=Math.max(5,h*.085)*glow;
    for(const [offset,depth,radius] of [[-.055,.003,1],[.016,-.013,.77]]){
      c.save();
      c.translate(h*offset,h*depth);
      c.rotate(-.15);
      c.fillStyle="#42050f";
      c.beginPath();
      c.ellipse(0,0,r*radius,r*.43,0,0,Math.PI*2);
      c.fill();
      c.fillStyle="#ff315b";
      c.beginPath();
      c.moveTo(-r*radius,0);
      c.quadraticCurveTo(0,-r*.52,r*radius,0);
      c.quadraticCurveTo(0,r*.34,-r*radius,0);
      c.fill();
      c.shadowBlur=0;
      c.fillStyle="#ffd8da";
      c.fillRect(-r*.25,-r*.12,r*.52,r*.25);
      c.restore();
    }
    c.restore();
  }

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

  return Object.freeze({draw,presence,eyes});
})();
