"use strict";

const BloodfiendEffects = (() => {
  const dark = "#390918";
  const crimson = "#a51d42";
  const edge = "#ff8c9f";
  const unit = n => Math.max(0, Math.min(1, n));
  const mix = (a, b, n) => a + (b-a)*n;

  const streams = [
    {side:-1, base:-.22, rise:.80, reach:.23, phase:.4},
    {side:1, base:-.34, rise:.83, reach:.18, phase:2.7},
    {side:1, base:-.08, rise:.52, reach:.29, phase:4.2},
  ];

  function presence(c,x,ground,h,clock,strained){
    c.save();
    c.translate(x,ground);
    c.scale(h,h);
    const time=clock*.002;
    for(const stream of streams){
      const {side,base,rise,reach,phase}=stream;
      // Sweep the two edges separately so the stream twists and pinches as it rises.
      const samples=24;
      const left=[], right=[], sheen=[];
      for(let i=0;i<=samples;i++){
        const t=i/samples;
        const wave=t*8-time+phase;
        const cx=side*(.09+reach*Math.sin(t*Math.PI*.84)+.075*Math.sin(wave));
        const cy=base-rise*t+.025*Math.sin(1.5*wave);
        const twist=Math.sin(t*13-time*1.3+phase);
        const width=Math.sin(Math.PI*t)**.68*(.003+.022*twist*twist)*(strained?1.25:1);
        left.push([cx-width,cy]);
        right.push([cx+width,cy]);
        sheen.push([cx+width*twist*.72,cy]);
      }
      const tip=left[samples];
      const color=c.createLinearGradient(0,base,0,tip[1]);
      color.addColorStop(0,"rgba(98,1,20,0)");
      color.addColorStop(.23,"#87051e");
      color.addColorStop(.55,"#d81233");
      color.addColorStop(.81,"#84051c");
      color.addColorStop(1,"rgba(211,18,51,.18)");
      c.fillStyle=color;
      c.beginPath();
      c.moveTo(...left[0]);
      for(const point of left)c.lineTo(...point);
      for(let i=samples;i>=0;i--)c.lineTo(...right[i]);
      c.closePath();
      c.fill();
      c.strokeStyle="rgba(255,99,116,.72)";
      c.lineWidth=.0035;
      c.beginPath();
      c.moveTo(...sheen[5]);
      for(let i=6;i<21;i++)c.lineTo(...sheen[i]);
      c.stroke();
      const age=(clock/1180+phase)%1;
      const radius=.012*Math.sin(Math.PI*age);
      c.fillStyle="#a60929";
      c.beginPath();
      c.arc(tip[0]+side*.035*age,tip[1]-.085*age,radius,0,Math.PI*2);
      c.fill();
    }
    c.restore();
  }

  function eyes(c,x,y,h,angle,glow){
    c.save();
    c.translate(x,y);
    c.rotate(angle);
    for(const [offset,depth,scale] of [[-.034,.006,1],[.013,-.002,.82]]){
      const ex=h*offset, ey=h*depth, radius=h*.009*scale;
      const halo=c.createRadialGradient(ex,ey,0,ex,ey,radius*2.7);
      halo.addColorStop(0,"rgba(225,0,32,.9)");
      halo.addColorStop(.42,"rgba(185,0,27,.59)");
      halo.addColorStop(1,"rgba(150,0,20,0)");
      c.globalAlpha=glow;
      c.fillStyle=halo;
      c.fillRect(ex-radius*2.7,ey-radius*2.7,radius*5.4,radius*5.4);
      c.fillStyle="#c20925";
      c.beginPath();
      c.arc(ex,ey,radius,0,Math.PI*2);
      c.fill();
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
