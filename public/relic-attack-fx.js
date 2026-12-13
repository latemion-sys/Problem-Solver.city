/* Relic-only attack rendering. Coordinates are logical canvas pixels; no WebGL dependency. */
const RelicAttackFX = (() => {
  const palette = Object.freeze({
    mjolnir:["#83c6ff","#edfaff"], dainsleif:["#c3224f","#ffb7ce"],
    magicbullet:["#e9a846","#fff1b0"], laevateinn:["#ff5a17","#fff0a0"],
    gungnir:["#e9c578","#fff5d5"], astrape:["#61b9ff","#e9fbff"],
    claiomh:["#ffe4a0","#ffffff"], gyeongui:["#a5cbd3","#f2ffff"],
    ruyi:["#dfac49","#fff0ad"], drepanon:["#9cda55","#f6ffbc"]
  });
  const has=id=>Object.prototype.hasOwnProperty.call(palette,id);
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const ease=v=>1-(1-clamp(v))**3;
  const tau=Math.PI*2;
  function draw(c,e,ms){
    if(!has(e.id)||ms< -160||ms>880)return false;
    const {id,x,y,fromX=x-200,fromY=y+35,face=1,groundY=y+65}=e;
    const R=(e.R||76)*(e.seal===2?.82:e.seal===1?.91:1)*(e.special?1.12:1);
    const [col,white]=palette[id], p=clamp(ms/750), a=1-p, pre=clamp((ms+160)/160);
    const q=ease(p), ground=(groundY-y)/R;
    const dx=(fromX-x)*face/R,dy=(fromY-y)/R;
    c.save();
    try{
      c.translate(x,y);c.scale(face*R,R);
      c.lineCap="round";c.lineJoin="round";
      const stroke=(path,color,w,alpha=1,glow=0)=>{
        if(alpha<=0)return;c.globalAlpha=clamp(alpha);c.strokeStyle=color;c.lineWidth=w;
        c.shadowColor=color;c.shadowBlur=glow;c.beginPath();path();c.stroke();c.shadowBlur=0;
      };
      const line=(pts,color,w,alpha=1,glow=0)=>stroke(()=>{pts.forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));},color,w,alpha,glow);
      const arc=(u,v,rx,ry,rot,start,end,color,w,alpha=1,glow=0)=>stroke(()=>c.ellipse(u,v,Math.max(.001,rx),Math.max(.001,ry),rot,start,end),color,w,alpha,glow);
      const ring=(u,v,rx,ry,rot=0,alpha=a)=>arc(u,v,rx,ry,rot,0,tau,col,.023,alpha,8);
      const diamond=(u,v,s,alpha,rot=0,color=white)=>{
        if(alpha<=0)return;c.save();c.translate(u,v);c.rotate(rot);c.globalAlpha=clamp(alpha);c.fillStyle=color;c.beginPath();c.moveTo(-s,0);c.lineTo(0,-s*.28);c.lineTo(s,0);c.lineTo(0,s*.28);c.closePath();c.fill();c.restore();
      };
      const spark=(n,spread=1,angle=0,gravity=0)=>{
        for(let i=0;i<n;i++){const th=angle+(i/(n-1)-.5)*spread, speed=.45+((i*37)%19)/14;
          const u=Math.cos(th)*q*speed,v=Math.sin(th)*q*speed+gravity*p*p;
          line([[u-Math.cos(th)*.12*a,v-Math.sin(th)*.12*a],[u,v]],i%3?col:white,.018+.012*(i%3),a,4);}
      };
      const bolt=(pts,alpha=1,width=.025)=>{
        line(pts,col,width*3,alpha*.45,12);line(pts,white,width,alpha,5);
      };
      // Long, dark-edged fracture with tapering ends and a sharp luminous blade edge.
      const cut=(angle,length,width,alpha,offset=0)=>{
        if(alpha<=0)return;c.save();c.rotate(angle);c.translate(0,offset);
        c.globalAlpha=clamp(alpha);c.fillStyle="#09080e";c.beginPath();c.moveTo(-length,0);c.lineTo(-length*.48,-width*.45);c.lineTo(length*.08,-width*.13);c.lineTo(length*.52,-width*.42);c.lineTo(length,0);c.lineTo(length*.38,width*.48);c.lineTo(-length*.3,width*.35);c.closePath();c.fill();
        line([[-length,0],[-length*.48,-width*.45],[length*.08,-width*.13],[length*.52,-width*.42],[length,0]],col,.037,alpha,13);
        line([[-length,0],[-length*.3,width*.35],[length*.38,width*.48],[length,0]],white,.018,alpha,5);
        c.restore();
      };
      const crescent=(angle,r,alpha,width=.2)=>{
        if(alpha<=0)return;c.save();c.rotate(angle);c.globalAlpha=clamp(alpha);c.fillStyle=col;c.shadowColor=col;c.shadowBlur=12;
        c.beginPath();c.ellipse(-.24,.12,r,r*.72,0,-2.3,.65);c.ellipse(-.24,.12,Math.max(.05,r-width),Math.max(.05,r*.72-width),0,.65,-2.3,true);c.closePath();c.fill();c.shadowBlur=0;
        arc(-.24,.12,r,r*.72,0,-2.3,.65,white,.025,alpha);c.restore();
      };
      const angle=({down:.64,smash:.85,up:-.8,diag:-.55,horiz:-.08,swing:-.15,drawcut:-.18})[e.style]??-.48;
      if(ms<0){
        if(id==="magicbullet"||id==="gungnir"||id==="astrape") {
          ring(dx,dy,.18+.18*pre,.07+.08*pre,-.3,pre*.7);
          diamond(dx,dy,.22*pre,pre,0);
        }else if(id==="mjolnir"||id==="ruyi"){
          line([[-.9,-1.15],[-.2,-.6]],col,.07,pre*.65,10);
        }else crescent(angle,.9+.35*pre,pre*.35,.1);
        return true;
      }
      switch(id){
        case "claiomh":
          crescent(angle,1.55+.25*q,a*.8,.3);
          cut(angle,1.85+.2*q,.22+.18*q,a);
          cut(angle+.03,1.65,.04,a*.55,-.20*q);
          for(let i=0;i<7;i++){let t=i*.89;diamond(Math.cos(t)*q*1.5,Math.sin(t)*q*1.15,.14*a,a*.8,t);}
          spark(17,2.7,angle);break;
        case "gyeongui":
          cut(angle,1.72,.08+.12*q,a);
          line([[-1.5,-.04],[1.5,-.04]].map(([u,v])=>[u*Math.cos(angle)-v*Math.sin(angle),u*Math.sin(angle)+v*Math.cos(angle)]),white,.013,a,4);
          // Two engraved characters briefly appear at either side of the split.
          c.globalAlpha=a*.8;c.fillStyle=white;c.font="0.22px serif";c.textAlign="center";
          c.fillText("敬",-.47,-.47-q*.1);c.fillText("義",.47,.45+q*.1);
          for(let i=0;i<7;i++)diamond((i-3)*.27,q*.43*(i%2?1:-1),.07,a*.55,angle);break;
        case "dainsleif":
          crescent(angle,1.35,a*.8,.35);cut(angle,1.67,.24+.2*q,a);
          for(let i=0;i<18;i++){const u=((i*23)%17-8)/7*q,v=((i*13)%11-5)/6*q+.65*p*p;diamond(u,v,.10*a,a,angle+i*.4,i%4?col:white);}
          break;
        case "laevateinn":
          crescent(angle,1.5+.35*q,a*.8,.35);cut(angle,1.6,.22+.14*q,a);
          for(let i=0;i<16;i++){const u=(i/15-.5)*2.7;const v=u*Math.sin(angle)-q*(.4+((i*11)%9)/8);
            const X=u*Math.cos(angle);line([[X,v+.28],[X+.09*Math.sin(i+p*7),v+.12],[X-.04,v-.13]],i%4?col:white,.035+.045*a,a,8);}
          spark(16,2.1,-1.2,-.35);break;
        case "drepanon":
          // Hook-shaped reaping arc, with seeds and a second return stroke.
          crescent(.36,1.5+.1*q,a,.34);crescent(-.72,1.02,a*.5,.12);
          for(let i=0;i<12;i++){const th=-2.2+i*.23;const u=Math.cos(th)*(1.1+.55*q),v=Math.sin(th)*(.8+.3*q)+p*.55;
            diamond(u,v,.10,a,th+.8,i%3?col:white);}
          break;
        case "gungnir":{
          const endX=1.32,endY=-.14, u=Math.max(-3.8,dx),v=dy*.65;
          line([[u,v],[0,0],[endX,endY]],col,.18*a,a*.55,13);
          line([[u,v],[0,0],[endX,endY]],white,.035,a,6);
          for(let i=0;i<3;i++)ring(-1.15+i*.65+q*.45,.1-i*.07,.12+.13*q,.35+.14*q,-.12,a*.8);
          diamond(endX*q,endY*q,.28,a,-.1);spark(14,.75,0);break;}
        case "astrape":{
          bolt([[Math.max(-3.5,dx),dy*.6],[-1.25,.12],[-.9,-.21],[-.45,.13],[0,0],[.42,-.18],[.95,.02]],a,.027);
          for(let i=0;i<4;i++){const s=i%2?1:-1, u=(i-1.5)*.27;
            bolt([[u,0],[u+.22,s*.27],[u-.1,s*.55],[u+.32,s*(.65+.3*q)]],a*.85,.018);}
          if(p>.32)bolt([[.18,-.04],[-.65,-.35],[-1.35,-.23],[Math.max(-3.5,dx),dy*.6]],a*.8,.016);
          ring(0,0,.28+.6*q,.15+.35*q,-.25);break;}
        case "mjolnir":
          line([[-.9,-1.05],[-.25,-.42],[.03,.08]],col,.35*a,a*.45,10);
          bolt([[-.42,-1.5],[-.16,-.88],[-.35,-.62],[.06,-.28],[0,0]],a,.035);
          for(let i=0;i<5;i++){const u=(i-2)*.45;bolt([[0,ground],[u*.4,ground-.1],[u*.73,ground+.12],[u*(1+q),ground-.08]],a*.8,.018);}
          ring(0,ground,.35+1.65*q,.09+.26*q,0);ring(0,ground,.16+1.1*q,.06+.19*q,0,a*.65);
          spark(20,3.2,-Math.PI/2,.8);break;
        case "ruyi":
          line([[-1.8-.5*q,-.94],[.1,.02],[1.15+.5*q,.55]],col,.23*a,a*.65,8);
          line([[-1.8-.5*q,-.94],[1.15+.5*q,.55]],white,.04,a,5);
          for(let i=0;i<5;i++){const u=-1.65+i*.65;line([[u-.05,u*.5-.13],[u+.08,u*.5+.13]],white,.07,a*.8);}
          arc(0,0,1.3+.3*q,.7+.1*q,.4,-2.6,.7,col,.09,a*.65,10);
          ring(0,ground,.24+1.6*q,.08+.21*q,0);spark(14,2.5,-1.5,.6);break;
        case "magicbullet":{
          // Single projectile; sight rings and long golden trace, never a sword slash.
          const u=Math.max(-4.2,dx),v=dy;
          ring(u,v,.24+.3*q,.24+.3*q,0,a*.85);
          line([[u,v],[0,0],[1.3,-.12]],col,.095*a,a*.65,12);
          line([[u,v],[0,0],[1.3,-.12]],white,.024,a,4);
          for(let i=0;i<3;i++)ring(-.85+i*.47+q*.25,.13-i*.06,.10+.08*q,.29+.13*q,-.18,a*.8);
          diamond(.35+q*.85,-.03,.2,a,-.05);spark(13,1.1,0);break;}
      }
      return true;
    } finally {c.restore();}
  }
  return Object.freeze({has,draw});
})();
