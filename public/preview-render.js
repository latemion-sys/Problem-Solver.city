// relic-attack-fx.js
/* Relic and workshop attack rendering: procedural meshes, WebGL shaders, software mesh fallback. */
const RelicAttackFX = (() => {
  const palette = Object.freeze({
    mjolnir:["#83c6ff","#edfaff"], dainsleif:["#c3224f","#ffb7ce"],
    magicbullet:["#e9a846","#fff1b0"], laevateinn:["#ff5a17","#fff0a0"],
    gungnir:["#ffca38","#fffde4"], astrape:["#61b9ff","#e9fbff"],
    claiomh:["#ffe4a0","#ffffff"], gyeongui:["#a5cbd3","#f2ffff"],
    ruyi:["#dfac49","#fff0ad"], drepanon:["#9cda55","#f6ffbc"],
    m23:["#927050","#dac5ae"], m24:["#a3b3c3","#f0f6ff"], m25:["#a39582","#e8dfcb"],
    s15:["#b5c4cf","#f6fbff"], s16:["#adbcc9","#f4fbff"], s17:["#8e9dae","#e8efff"],
    s18:["#7fe0ff","#eafaff"]
  });
  const has=id=>Object.prototype.hasOwnProperty.call(palette,id);
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const ease=v=>1-(1-clamp(v))**3;
  const tau=Math.PI*2;
  function drawLegacy(c,e,ms){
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

  // A single transparent GPU tile, shared by combat and the preview inspector.
  // All geometry is generated in target-local space; it never changes combat state.
  const TILE=[-4.8,-3.0,7.6,6.0], W=768,H=608;
  const VS="attribute vec2 aPos;attribute vec2 aUV;attribute vec3 aData;varying vec2 vUV;varying vec3 vData;void main(){gl_Position=vec4((aPos.x+4.8)/7.6*2.0-1.0,1.0-(aPos.y+3.0)/6.0*2.0,0.0,1.0);vUV=aUV;vData=aData;}";
  const FS=[
    "precision mediump float;varying vec2 vUV;varying vec3 vData;uniform vec3 uColor;uniform vec3 uHot;uniform float uTime;",
    "float hash(vec2 p){return fract(sin(dot(p,vec2(41.73,289.19)))*4375.1);}",
    "float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}",
    "float fb(vec2 p){return .58*noise(p)+.28*noise(p*2.13+7.2)+.14*noise(p*4.07-3.1);}",
    "void main(){float u=vUV.x,v=vUV.y,m=vData.y,s=vData.z,t=uTime;",
    "float n=fb(vec2(u*13.0+s,v*3.7-t*2.4));float n2=fb(vec2(u*23.0-s,v*7.0+t*3.0));",
    "float edge=abs(v+.13*(n-.5));float body=1.0-smoothstep(.63,1.0,edge);",
    "float core=exp(-edge*edge*19.0);float tip=smoothstep(0.0,.095,u)*(1.0-smoothstep(.9,1.0,u));",
    "vec3 color=mix(uColor,uHot,core*.82);float a=body*(.55+.45*n)*tip;",
    // 0: luminous swept blade; 1: dark dimensional tear with a filament on each bank.
    "if(m<.5){float rim=exp(-pow(abs(v-.47-.11*n)*6.5,2.0));color=mix(uColor,uHot,max(core*.65,rim));a=body*(.25+.65*rim+.45*n)*tip;}",
    "else if(m<1.5){float slit=1.0-smoothstep(.38,.69,edge);float lip=exp(-pow(abs(edge-.57)*10.0,2.0));color=mix(vec3(.018,.012,.032),mix(uColor,uHot,n*.65+.22),lip);a=max(slit*.94,lip*.95+body*.12)*tip;}",
    // 2: rising combustion; 3: plasma filament; 4: soft flash / pressure volume.
    "else if(m<2.5){float f=fb(vec2(u*8.0-t*5.0+s,v*4.0+t*1.8));float e=abs(v+(f-.5)*.55);a=(1.0-smoothstep(.35,.91,e))*smoothstep(.22,.53,f)*tip;color=mix(uColor,uHot,smoothstep(.35,.77,f)*(.85-e*.42));}",
    "else if(m<3.5){float jag=abs(v+(n2-.5)*.22);a=(exp(-jag*jag*26.0)+.24*exp(-jag*jag*3.5))*(.62+.38*n)*tip;color=mix(uColor,uHot,exp(-jag*jag*48.0));}",
    "else if(m<4.5){float r=length(vec2((u-.5)*2.0,v));a=exp(-r*r*5.5)*(1.0-smoothstep(.65,1.0,r))*(.65+.35*n);color=mix(uColor,uHot,exp(-r*r*11.0)*.8);}",
    // 5: dust cloud, 6: tapered debris / grain, 7: compressed air or ground shock.
    "else if(m<5.5){float r=length(vec2((u-.5)*2.0,v));a=(1.0-smoothstep(.2,1.0,r))*smoothstep(.2,.72,n2);color=mix(uColor*.43,uColor,n);}",
    "else if(m<6.5){float k=abs((u-.5)*2.0)+abs(v)*.77;a=(1.0-smoothstep(.72,1.0,k))*(.55+.45*n);color=mix(uColor,uHot,smoothstep(.18,.85,1.0-abs(v)));}",
    "else if(m<7.5){float rim=exp(-pow(abs(v+.32+.2*n)*6.0,2.0));a=body*(rim*.82+.18*n)*tip;color=mix(uColor,uHot,rim*.7);}",
    // 8: tapered projectile; 9: restrained ink-cut; 10: metallic compression bands.
    "else if(m<8.5){float k=abs(v)*(.65+u*.65);a=(exp(-k*k*14.0)+.24*body)*tip;color=mix(uColor,uHot,exp(-k*k*32.0));}",
    "else if(m<9.5){float lip=exp(-pow(abs(edge-.48)*12.0,2.0));a=max((1.0-smoothstep(.25,.65,edge))*.93,lip*.86)*tip;color=mix(vec3(.018,.025,.032),uHot,lip*.9);}",
    "else if(m<10.5){float bands=pow(.5+.5*sin(u*64.0-t*15.0),12.0);a=body*tip*(.45+.4*core+.15*n);color=mix(uColor,uHot,max(core*.82,bands*.8));}",
    "else if(m<11.5){float f=fb(vec2(u*9.0-t*3.5+s,v*4.5+t*2.3));float rimD=(v-.58-(f-.5)*.11)*7.0;float rim=exp(-rimD*rimD);float streak=pow(max(0.0,.5+.5*sin(u*49.0+f*8.0-t*16.0)),4.0);float fill=(1.0-smoothstep(.45,.99,abs(v+.1*(f-.5))))*smoothstep(.14,.48,f);a=(fill*.7+rim*.7)*tip;color=mix(vec3(.34,.036,.008),uColor,clamp(f*1.5,0.0,1.0));color=mix(color,uHot,clamp(rim*.93+streak*.19,0.0,1.0));}",
    "else if(m<12.5){float f=fb(vec2(u*8.0-t*4.5+s,v*4.0+t*2.0));float b=fb(vec2(u*17.0+s,v*7.0-t*1.7));float er=abs(v+(f-.5)*.52);float mask=(1.0-smoothstep(.27,.98,er))*smoothstep(.23,.59,f*.75+b*.25);a=mask*tip;color=mix(vec3(.55,.065,.009),uColor,smoothstep(.25,.66,f));color=mix(color,uHot,smoothstep(.38,.84,f)*(1.0-er)*.85);}",
    // 14: turbulent fire sheet; 15: tapered flame tongue; 16: white-hot swept edge.
    "else if(m>13.5 && m<14.5){float f=fb(vec2(u*22.0+s-t*8.0,v*4.0+t*6.0));float f2=fb(vec2(u*47.0+s,v*9.0+t*8.0));float h=clamp((v+1.0)*.5,0.0,1.0);float top=.34+.54*f+.17*f2;float mask=smoothstep(0.0,.10,h)*(1.0-smoothstep(top-.13,top,h));float holes=smoothstep(.20,.55,f*.72+f2*.28);float heat=clamp((1.0-h)*.72+f*.55,0.0,1.0);color=mix(vec3(.65,.045,.006),vec3(1.0,.37,.025),smoothstep(.12,.52,heat));color=mix(color,vec3(1.0,.98,.66),smoothstep(.53,.92,heat));a=mask*holes*tip;}",
    "else if(m>14.5 && m<15.5){float f=fb(vec2(u*8.0-t*5.0+s,v*4.0+t*4.0));float f2=fb(vec2(u*19.0-t*6.0,v*8.0+s));float bend=(f-.5)*(.38+.32*u);float d=abs(v+bend);float w=.94-.63*u;float mask=(1.0-smoothstep(w*.38,w,d))*smoothstep(.13,.53,f*.72+f2*.28);float heat=clamp((1.0-u)*.64+(1.0-d)*.33+f*.35,0.0,1.0);color=mix(vec3(.72,.065,.006),vec3(1.0,.43,.028),smoothstep(.14,.56,heat));color=mix(color,vec3(1.0,.98,.63),smoothstep(.55,.91,heat));a=mask*tip;}",
    "else if(m>15.5 && m<16.5){float d=abs(v+.07*(n-.5));float k=exp(-d*d*22.0);float halo=exp(-d*d*2.9);a=(k*.95+halo*.48)*tip;color=mix(vec3(1.0,.22,.015),vec3(1.0,.99,.83),clamp(k+.27*halo,0.0,1.0));}",
    "else if(m>16.5 && m<17.5){float d=abs(v+(n-.5)*.10);float core=exp(-d*d*32.0);float sheath=exp(-d*d*4.0);float grains=smoothstep(.38,.8,n2);a=(core+.37*sheath*(.45+.55*grains))*tip;color=mix(vec3(.98,.52,.025),uHot,clamp(core+.22*sheath,0.0,1.0));}",
    "else if(m>17.5 && m<18.5){float r=length(vec2((u-.5)*2.0,v));float k=exp(-r*r*11.0);float flecks=smoothstep(.35,.83,n2);a=(k*.94+exp(-r*r*3.8)*flecks*.63)*(1.0-smoothstep(.76,1.0,r));color=mix(uColor,uHot,clamp(k+.25*flecks,0.0,1.0));}",
    // 20: corona / branched lightning, 21: viscous blood film, 22: burning projectile wake,
    // 23: ionized spear, 24: spectral blade, 25: ink wash, 26: compressed gold/earth, 27: seed-and-leaf cloth.
    "else if(m<19.5){float rr=length(vec2((u-.5)*2.0,v));float f=fb(vec2(u*7.0+s-t*.8,v*6.0+t*.8));float mask=(1.0-smoothstep(.27,1.0,rr))*smoothstep(.22,.75,f);a=mask;color=mix(vec3(.12,.075,.065),uColor,smoothstep(.58,.92,f)*.48);}",
    "else if(m<20.5){float f=fb(vec2(u*23.0+s,v*9.0-t*12.0));float d=abs(v+(f-.5)*.45);float core2=exp(-d*d*48.0);float forks=exp(-pow((abs(v)-.45-.22*n2)*11.0,2.0))*smoothstep(.43,.79,f);a=(core2+.58*forks+.28*exp(-d*d*3.0))*tip;color=mix(uColor,uHot,clamp(core2+.65*forks,0.0,1.0));}",
    "else if(m<21.5){float f=fb(vec2(u*12.0+s-t*2.0,v*6.0+t*3.0));float cells=fb(vec2(u*41.0+s,v*15.0));float d=abs(v+.32*(f-.5));float rim=exp(-pow((d-.55)*9.0,2.0));a=(1.0-smoothstep(.52,1.0,d))*smoothstep(.19,.53,f)*tip;color=mix(vec3(.12,.004,.026),uColor,smoothstep(.15,.8,f));color=mix(color,uHot,clamp(rim*.62+smoothstep(.64,.91,cells)*.42,0.0,1.0));}",
    "else if(m<22.5){float f=fb(vec2(u*17.0+s-t*14.0,v*6.0+t*4.0));float d=abs(v+.32*(f-.5));float c=exp(-d*d*30.0);float wake=(1.0-smoothstep(.25,1.0,d))*smoothstep(.21,.69,f);a=(c*.95+wake*.58)*tip;color=mix(vec3(.48,.08,.015),uColor,wake);color=mix(color,uHot,c);}",
    "else if(m<23.5){float f=fb(vec2(u*32.0+s,v*10.0-t*19.0));float d=abs(v+(f-.5)*.22);float c=exp(-d*d*55.0);float filament=pow(.5+.5*sin(u*75.0+v*13.0+f*9.0-t*30.0),10.0);a=(c+.36*exp(-d*d*5.0)*(.25+filament))*tip;color=mix(vec3(.19,.32,.97),uHot,clamp(c+.45*filament,0.0,1.0));}",
    "else if(m<24.5){float f=fb(vec2(u*20.0+s,v*9.0-t*4.0));float edge2=exp(-pow((v-.50-.12*f)*12.0,2.0));float ribbons=pow(.5+.5*sin(u*48.0+v*8.0+f*9.0),5.0);a=(body*(.28+.44*f+.22*ribbons)+edge2*.75)*tip;color=mix(uColor,uHot,clamp(edge2+.48*core+.25*ribbons,0.0,1.0));}",
    "else if(m<25.5){float f=fb(vec2(u*27.0+s,v*12.0+t*1.4));float fibers=fb(vec2(u*80.0+s,v*32.0));float d=abs(v+(f-.5)*.35);float lip=exp(-pow((d-.57)*15.0,2.0));a=(1.0-smoothstep(.48,.99,d))*smoothstep(.17,.51,f)*tip;color=mix(vec3(.018,.035,.046),uColor,smoothstep(.48,.9,f)*.66);color=mix(color,uHot,lip*.8+smoothstep(.72,.97,fibers)*.19);}",
    "else if(m<26.5){float f=fb(vec2(u*15.0+s,v*11.0-t*3.0));float bands=pow(.5+.5*sin(u*57.0+v*5.0+f*3.0),7.0);float d=abs(v+.25*(f-.5));float mask=1.0-smoothstep(.58,1.0,d);a=mask*(.35+.46*f+.25*bands)*tip;color=mix(vec3(.32,.12,.022),uColor,smoothstep(.18,.65,f));color=mix(color,uHot,clamp(core*.65+bands*.75,0.0,1.0));}",
    "else if(m<27.5){float f=fb(vec2(u*16.0+s,v*7.0+t*3.0));float vein=exp(-pow((v+.35*sin(u*14.0+s))*9.0,2.0));float ribs=pow(.5+.5*sin(u*48.0+abs(v)*12.0+f*5.0),8.0);a=body*smoothstep(.15,.51,f)*tip;color=mix(vec3(.08,.20,.045),uColor,smoothstep(.17,.69,f));color=mix(color,uHot,clamp(vein*.78+ribs*.31,0.0,1.0));}",
    "a=clamp(a*vData.x,0.0,1.0);gl_FragColor=vec4(color*a,a);}"
  ].join("\n");
  let gpu=null, attempted=false, lost=false;
  function getGPU(){
    if(gpu && !lost)return gpu;
    if(attempted || typeof document==="undefined")return null;
    attempted=true;
    let gl;
    try{
      const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
      gl=canvas.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:true,depth:false,stencil:false,preserveDrawingBuffer:true});
      if(!gl)return null;
      canvas.addEventListener("webglcontextlost",ev=>{ev.preventDefault();lost=true;gpu=null;});
      canvas.addEventListener("webglcontextrestored",()=>{lost=false;gpu=null;attempted=false;});
      const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(sh);gl.deleteShader(sh);throw Error(msg);}return sh;};
      const vs=compile(gl.VERTEX_SHADER,VS),fs=compile(gl.FRAGMENT_SHADER,FS),program=gl.createProgram();
      gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      for(const [name,size,offset] of [["aPos",2,0],["aUV",2,8],["aData",3,16]]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,28,offset);}
      gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
      gpu={canvas,gl,program,buffer,color:gl.getUniformLocation(program,"uColor"),hot:gl.getUniformLocation(program,"uHot"),time:gl.getUniformLocation(program,"uTime")};
      return gpu;
    }catch(err){if(typeof console!=="undefined")console.warn("Relic VFX shader unavailable; using mesh fallback.",err);return null;}
  }
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
  const rand=i=>{const n=Math.sin(i*71.719+13.12)*17319.73;return n-Math.floor(n);};
  const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
  const mix=(a,b,t)=>a+(b-a)*t;
  function geometry(e,ms){
    const p=clamp(ms/750),q=ease(p),a=Math.pow(1-p,1.3),pre=clamp((ms+160)/160);
    const R=(e.R||76)*(e.seal===2?.82:e.seal===1?.91:1)*(e.special?1.12:1);
    const face=e.face===-1?-1:1,x=e.x,y=e.y;
    const sx=clamp(((e.fromX??x-200)-x)*face/R,-4.25,-.35),sy=clamp(((e.fromY??y+35)-y)/R,-2,2);
    const gy=clamp(((e.groundY??y+65)-y)/R,.1,2.15);
    const ang=({down:.64,smash:.85,up:-.8,diag:-.55,horiz:-.08,swing:-.15,drawcut:-.18})[e.style]??-.48;
    const shapes=[];
    // Each ribbon is a sampled swept surface, not a stroked path.
    function strip(fn,width,alpha,mode,seed=0,n=30){
      if(alpha<.003)return;
      const rows=[];
      for(let i=0;i<=n;i++){
        const u=i/n,pt=fn(u),before=fn(Math.max(0,u-.001)),after=fn(Math.min(1,u+.001));
        const vx=after[0]-before[0],vy=after[1]-before[1],l=Math.hypot(vx,vy)||1,w=Math.max(.001,typeof width==="function"?width(u):width);
        rows.push({x:pt[0],y:pt[1],nx:-vy/l*w,ny:vx/l*w,u});
      }
      shapes.push({rows,alpha:clamp(alpha),mode,seed});
    }
    function quad(x,y,rx,ry,alpha,mode,angle=0,seed=0){
      if(alpha<.003||rx<=0||ry<=0)return;
      const [vx,vy]=rot(rx,0,angle),[nx,ny]=rot(0,ry,angle);
      shapes.push({rows:[{x:x-vx,y:y-vy,nx,ny,u:0},{x:x+vx,y:y+vy,nx,ny,u:1}],alpha:clamp(alpha),mode,seed,quad:true,x,y,rx,ry,angle});
    }
    const taper=u=>Math.pow(Math.max(0,Math.sin(Math.PI*u)),.55);
    function arc(angle,r,ry,w,alpha,mode,seed=1,start=-2.65,end=.78,ox=-.24,oy=.16){
      strip(u=>{const th=mix(start,end,u),[x,y]=rot(ox+r*Math.cos(th),oy+ry*Math.sin(th),angle);return [x,y];},u=>w*taper(u)*(.76+.24*u),alpha,mode,seed,42);
    }
    function tear(angle,len,w,alpha,mode,seed=2,offset=0){
      strip(u=>rot((u-.5)*2*len,offset+Math.sin(u*11+seed)*.027+Math.sin(u*29+seed)*.012,angle),u=>w*taper(u)*(.72+.28*rand(Math.floor(u*20)+seed)),alpha,mode,seed,48);
    }
    function beam(x0,y0,x1,y1,w,alpha,mode,seed=4,curve=0){
      strip(u=>[mix(x0,x1,u),mix(y0,y1,u)+curve*Math.sin(Math.PI*u)],u=>w*taper(u)*(.55+.45*u),alpha,mode,seed,32);
    }
    function bolt(x0,y0,x1,y1,w,alpha,seed,jag=.12){
      const count=12, dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1;
      const pts=Array.from({length:count+1},(_,i)=>{let u=i/count,j=(i===0||i===count)?0:(rand(i+seed*19)-.5)*jag*2;return [mix(x0,x1,u)-dy/l*j,mix(y0,y1,u)+dx/l*j];});
      const fn=u=>{let k=u*count,i=Math.min(count-1,Math.floor(k)),f=k-i;return [mix(pts[i][0],pts[i+1][0],f),mix(pts[i][1],pts[i+1][1],f)];};
      strip(fn,u=>w*(.5+.5*taper(u)),alpha*.42,3,seed,count*3);
      strip(fn,u=>w*.28*(.65+.35*taper(u)),alpha,3,seed+1,count*3);
    }
    function ring(cx,cy,r,ry,w,alpha,seed=1,angle=0){
      for(let j=0;j<2;j++)arc(angle,r,ry,w,alpha,7,seed+j,j*Math.PI-.1,(j+1)*Math.PI+.12,cx*Math.cos(angle)+cy*Math.sin(angle),-cx*Math.sin(angle)+cy*Math.cos(angle));
    }
    function debris(n,angle,spread,speed,gravity,mode,seed){
      for(let i=0;i<n;i++){
        const k=i+seed,th=angle+(rand(k*2)-.5)*spread,v=speed*(.35+.65*rand(k*3)),u=q*v;
        const xx=Math.cos(th)*u,yy=Math.sin(th)*u+gravity*p*p;
        const len=(.04+.16*rand(k*5))*(1-.66*p);
        quad(xx,yy,len,len*(mode===5?1:.32),a*(.35+.55*rand(k*7)),mode,th+.9*p,k);
      }
    }
    if(e.id==="gungnir"){
      const move=e.gungnirMove||(e.special?"signature":"pierce"), thrown=move==="throw"||move==="signature", signature=move==="signature", plant=move==="plant";
      const local=(px,py)=>[(px-x)*face/R,(py-y)/R];
      const [gx,gy0]=local(thrown?(e.launchX??e.fromX??x-200):(e.fromX??x-200),thrown?(e.launchY??e.fromY??y):(e.fromY??y+35));
      const theta=Math.atan2(-gy0,-gx),ux=Math.cos(theta),uy=Math.sin(theta);
      const pnt=(d,j=0)=>[ux*d-uy*j,uy*d+ux*j];
      const flash=Math.exp(-Math.max(0,ms)/(plant?125:75));
      const shaft=(lo,hi,width,alpha,seed)=>{
        const [ax,ay]=pnt(lo),[bx,by]=pnt(hi);
        beam(ax,ay,bx,by,width,alpha*.75,17,seed);
        beam(ax,ay,bx,by,width*.24,alpha,3,seed+1);
      };
      if(thrown && ms<-76){
        if(!signature)return {R,face,shapes};
        const charge=clamp((ms+325)/249),pulse=.70+.30*Math.sin(ms*.055)**2;
        quad(gx,gy0,.16+.40*charge,.15+.38*charge,charge*.93,18,0,11);
        quad(gx,gy0,.08+.14*charge,.08+.14*charge,charge*pulse,4,0,9);
        for(let i=0;i<14;i++){const k=i+130,th=i*2.399+ms*.004,rr=(.25+.70*rand(k))*(1-.58*charge);quad(gx+Math.cos(th)*rr,gy0+Math.sin(th)*rr,.035+.065*rand(k+1),.023,charge*.8,6,th,k);}
      }else if(thrown && ms<0){
        const u=clamp((ms+76)/76),hx=mix(gx,0,u),hy=mix(gy0,0,u);
        beam(gx,gy0,hx,hy,.19,.82,17,6);beam(gx,gy0,hx,hy,.046,1,3,7);quad(hx,hy,.42,.16,1,18,theta,8);
      }else if(thrown){
        const tail=clamp(1-ms/175),[ex,ey]=pnt(1.25+.25*q);
        if(tail>0){beam(gx,gy0,ex,ey,.23,tail*.72,17,4);beam(gx,gy0,ex,ey,.047,tail,3,5);}
        quad(0,0,.71+.25*q,.48+.16*q,flash,18,theta,12);quad(0,0,.32,.28,flash,4,0,15);
        debris(26,theta,1.7,2.2,.23,6,220);
        if(ms>=95 && ms<285){const f=clamp((ms-95)/190),hx=mix(0,gx,f),hy=mix(0,gy0,f);beam(hx,hy,0,0,.11,(1-f)*.8,17,41);quad(hx,hy,.30,.10,(1-f)*.8,18,theta,42);}
        if(signature){
          // Oscillating pressure surfaces using the existing noise shader.
          for(let i=0;i<4;i++){
            const age=(ms-i*85)/430;if(age<0||age>1)continue;
            const r=.25+1.68*ease(age),fade=(1-age)**1.6;
            for(let j=0;j<2;j++)strip(u=>{
              const th=(j+u)*Math.PI,wiggle=1+.07*Math.sin(th*12-ms*.046+i);
              return [Math.cos(th)*r*wiggle,Math.sin(th)*r*.68*wiggle];
            },u=>(.13-.07*age)*(.74+.26*Math.sin(u*Math.PI)),fade*.88,7,71+i*2+j,42);
            quad(0,0,r*.85,r*.53,fade*.14,18,0,91+i);
          }
        }
      }else if(ms>=-100){
        const wind=ms<0?clamp((ms+100)/100):1,life=ms<0?wind:Math.exp(-ms/(plant?190:105));
        const width=plant?.25:.14,reach=plant?1.65:1.18;
        shaft(-1.65*wind,reach*wind,width,life,21);
        for(let i=0;i<(plant?5:3);i++){
          const off=(i-(plant?2:1))*.08;
          strip(u=>pnt(-1.45+u*(reach+1.45),off*Math.sin(Math.PI*u)+Math.sin(u*22+i)*.027),u=>width*.5*taper(u),life*.62,17,35+i,36);
        }
        if(ms>=0){
          quad(0,0,plant?.76:.50,plant?.45:.30,flash,18,theta,8);
          const [ex,ey]=pnt(.46+.24*q);quad(ex,ey,.40+.25*q,.18,flash*.86,18,theta,11);
          debris(plant?30:18,theta,plant?1.95:1.05,plant?2.0:1.6,.26,6,160);
          if(plant){for(let i=0;i<3;i++){const [xx,yy]=pnt(.08+i*.15);quad(xx,yy,.28+.13*q,.17+.15*q,a*.5,5,theta,50+i);}}
        }
      }
      return {R,face,shapes};
    }
    // Dedicated impact meshes for the eight preview relics.  Texture coordinates follow
    // the swept surface; the depth projection changes the silhouette, not actor position.
    if(["mjolnir","dainsleif","magicbullet","astrape","claiomh","gyeongui","ruyi","drepanon"].includes(e.id)){
      const m=e.special?1.16:1, age=Math.max(0,ms), flash=Math.exp(-age/65);
      const life=d=>Math.pow(1-clamp(age/d),1.45);
      const project=(px,py,z,angle)=>{const k=1/(1+z*.27);return rot(px*k,(py+z*.19)*k,angle);};
      const sweep=(angle,rx,ry,width,alpha,mode,seed,start=-2.8,end=.72,depth=.28)=>{
        strip(u=>{const th=mix(start,end,u);return project(.12+Math.cos(th)*rx,.18+Math.sin(th)*ry,depth*Math.sin(th),angle);},
          u=>width*taper(u)*(.77+.23*Math.sin(u*19+seed)**2),alpha,mode,seed,52);
      };
      const chips=(n,mode,seed,angle,spread,speed,gravity,scale=1)=>{
        for(let i=0;i<n;i++){const k=seed+i*17,th=angle+(rand(k)-.5)*spread;
          const lag=rand(k+2)*55,dt=clamp((age-lag)/570);if(age<lag||dt>=1)continue;
          const d=(.28+rand(k+1)*.72)*speed*(1-(1-dt)**2),vx=Math.cos(th),vy=Math.sin(th);
          const w=(.055+rand(k+3)*.14)*scale*(1-dt*.65);
          quad(vx*d,vy*d+gravity*dt*dt,w,w*(.23+.46*rand(k+4)),(1-dt)**1.7,mode,th+dt*2,k);
        }
      };
      const burst=(r,seed)=>{quad(0,0,r*m,r*.72*m,flash*.8,18,ang,seed);quad(0,0,r*.42,r*.33,flash,4,0,seed+1);};
      const shock=(cx,cy,r,ry,opacity,seed,mode=7)=>{
        for(let i=0;i<2;i++)strip(u=>{const th=(i+u)*Math.PI,w=1+.05*Math.sin(th*13+seed);
          return [cx+Math.cos(th)*r*w,cy+Math.sin(th)*ry*w];},u=>.095*(.7+.3*Math.sin(u*Math.PI)),opacity,mode,seed+i,40);
      };
      const sourceX=Number.isFinite(e.fromX)?clamp((e.fromX-x)*face/R,-4.35,4.35):sx;
      const sourceY=Number.isFinite(e.fromY)?clamp((e.fromY-y)/R,-2.1,2.1):sy;
      const th=Math.atan2(-sourceY,-sourceX), ux=Math.cos(th),uy=Math.sin(th);
      if(ms<0){
        if(e.id==="magicbullet"||e.id==="astrape"){
          const f=clamp((ms+100)/100);
          if(f>0){
            const hx=mix(sourceX,0,f),hy=mix(sourceY,0,f),mode=e.id==="magicbullet"?22:23;
            beam(sourceX,sourceY,hx,hy,e.id==="magicbullet"?.095:.15,f*.94,mode,61);
            quad(hx,hy,.24,.095,f,18,th,62);
            if(e.id==="magicbullet")quad(sourceX,sourceY,.28,.22,Math.exp(-(ms+100)/70)*f,18,th,63);
            else bolt(sourceX,sourceY,hx,hy,.13,f*.75,70,.12);
          }
        }else{
          const f=clamp((ms+85)/85);
          if(f>0 && ["dainsleif","claiomh","gyeongui","drepanon"].includes(e.id)){
            const mode={dainsleif:21,claiomh:24,gyeongui:25,drepanon:27}[e.id];
            sweep(ang,1.45,1.02,.23,f*.57,mode,41,-2.8,mix(-2.65,.58,f));
          }
          if(f>0&&e.id==="mjolnir")bolt(-.65,-1.2,0,0,.13,f*.55,48,.19);
          if(f>0&&e.id==="ruyi")beam(-1.9,-.55,.3,0,.2,f*.54,26,49);
        }
        return {R,face,shapes};
      }
      switch(e.id){
        case "mjolnir":{
          // Hammer mass: compression precedes the descending electrical discharge.
          sweep(.83,1.29,.84,.32,life(210)*.83,7,110,-2.65,.38);
          burst(.79,111);
          for(let i=0;i<(e.special?4:2);i++){
            const lag=i*32;if(age<lag)continue;const f=1-clamp((age-lag)/280);
            const xx=(rand(114+i)-.5)*1.2;
            bolt(xx,-2.45,0,0,.24*m,f,114+i*7,.28);
            strip(u=>[mix(xx,0,u)+Math.sin(u*26+i)*.12*Math.sin(u*Math.PI),mix(-2.4,0,u)],u=>.17*taper(u),f*.82,20,120+i,42);
          }
          for(let i=0;i<8;i++){const k=150+i,xx=(i-3.5)*.48*q*m;
            bolt(0,gy,xx,gy-.16-rand(k)*.29,.105,life(390)*.84,k,.16);
            quad(xx,gy-.12-q*.28,.25+.11*q,.18+.12*q,life(620)*.36,5,0,k);
          }
          shock(0,gy,.25+1.63*q*m,.09+.31*q,life(480),160,20);
          shock(0,gy,.18+1.3*q,.08+.18*q,life(520)*.57,162);
          chips(26,6,170,-Math.PI/2,2.9,1.87,.88);
          break;
        }
        case "dainsleif":{
          burst(.52,201);
          sweep(ang,1.49+.23*q,1.05,.39*m,life(420),21,202);
          sweep(ang-.05,1.61,1.12,.105,life(250),0,203);
          tear(ang,1.76,.17+.10*q,life(490),21,204);
          for(let i=0;i<8;i++){const k=210+i,off=(i-3.5)*.10,lag=i*13;if(age<lag)continue;
            tear(ang+(i-3.5)*.045,.70+rand(k)*.73,.048+rand(k+1)*.036,Math.pow(1-clamp((age-lag)/385),1.5)*.72,21,k,off*q);
          }
          for(let i=0;i<11;i++){const k=240+i,dt=clamp((age-i*8)/660);if(age<i*8)continue;
            const x0=(rand(k)-.5)*1.6*q,y0=(rand(k+1)-.6)*.7*q+1.2*dt*dt;
            strip(u=>[x0+.12*Math.sin(u*5+k)*dt,y0+u*(.18+.25*rand(k+2))],u=>.074*taper(u),Math.pow(1-dt,1.3),21,k,16);
          }
          chips(29,21,260,ang,3.8,1.9,1.05,.88);
          if(e.special)for(let i=0;i<3;i++)sweep(ang+i*.18,1.3+i*.19,1.02,.12,life(660)*.64,21,290+i,-2.4,.54);
          break;
        }
        case "magicbullet":{
          // One ballistic path: short muzzle flash, burning wake and through-target plume.
          const tail=life(180);beam(sourceX,sourceY,ux*1.45,uy*1.45,.12,tail,22,310);
          beam(sourceX,sourceY,ux*1.45,uy*1.45,.035,tail*.94,8,311);
          quad(sourceX,sourceY,.39,.25,Math.exp(-age/85)*.94,18,th,312);
          burst(.59,313);
          for(let i=0;i<6;i++){
            const k=320+i,off=(i-2.5)*.10;
            strip(u=>[ux*(u*1.55)+(-uy)*(off*u+Math.sin(u*11+k)*.045),uy*(u*1.55)+ux*(off*u+Math.sin(u*11+k)*.045)],u=>.075*taper(u),life(230)*.83,22,k,29);
          }
          for(let i=0;i<4;i++){const k=340+i,d=.19+i*.25+.35*q;
            quad(ux*d-uy*(i-1.5)*.08,uy*d+ux*(i-1.5)*.08,.28+.28*q,.13+.12*q,life(540)*.32,13,th,k);
          }
          chips(21,6,350,th,1.58,2.1,.18);
          if(e.special){shock(0,0,.17+.96*q,.13+.64*q,life(350)*.70,380,22);chips(12,22,390,th,2.1,1.48,.21);}
          break;
        }
        case "astrape":{
          // Spear of lightning, narrow axial current and branching return arcs.
          burst(.64,401);
          beam(sourceX,sourceY,ux*1.25,uy*1.25,.15,life(165),23,402);
          for(let i=0;i<6;i++){const k=410+i,sg=i%2?1:-1,len=.65+rand(k)*.83;
            const xx=ux*len*.6-uy*sg*len*.6,yy=uy*len*.6+ux*sg*len*.6;
            bolt(0,0,xx,yy,.13,life(330)*.85,k,.20);
            bolt(xx*.48,yy*.48,xx+sg*.22,yy-.28,.055,life(310)*.66,k+40,.13);
          }
          for(let i=0;i<3;i++){const k=460+i;strip(u=>[ux*(u*1.45-.35)-uy*Math.sin(u*15+i*2)*.17,uy*(u*1.45-.35)+ux*Math.sin(u*15+i*2)*.17],u=>.11*taper(u),life(380)*.83,23,k,36);}
          if(e.special&&age>=105)beam(0,0,sourceX,sourceY,.095,Math.pow(1-clamp((age-105)/260),1.5),23,469);
          chips(24,23,480,th,2.3,1.75,.05,.8);
          break;
        }
        case "claiomh":{
          burst(.88,501);
          for(let i=0;i<3;i++)sweep(ang-.06*i,1.56+i*.21+.14*q,1.03+i*.15,.30-i*.06,life(375+i*55)*(.98-i*.22),24,510+i,-2.88,.80,i*.22-.21);
          tear(ang,2.04,.105,life(315),24,520);
          tear(ang-.02,1.94,.035,life(190),8,521);
          for(let i=0;i<7;i++){const k=530+i,off=(i-3)*.12;
            tear(ang+(i-3)*.025,1.05+rand(k)*.72,.035,life(465)*.64,24,k,off*q);}
          chips(29,24,550,ang,3.05,2.0,-.14,.9);
          if(e.special)shock(0,0,.22+1.4*q,.16+.84*q,life(420)*.58,580,24);
          break;
        }
        case "gyeongui":{
          // Brush grain within the ink body, with a fine metallic edge instead of a neon ring.
          sweep(ang,1.48,1.03,.27,life(360)*.88,25,601,-2.65,.62);
          tear(ang,1.98,.17,life(485),25,602);
          tear(ang,1.94,.027,life(215),8,603);
          for(let i=0;i<6;i++){const k=610+i,off=(i-2.5)*.11;
            tear(ang+(i-2.5)*.025,.8+rand(k)*.64,.04,life(430)*.53,25,k,off*q);}
          for(let i=0;i<13;i++){const k=630+i,[xx,yy]=rot((rand(k)-.5)*2.9*q,(rand(k+1)-.5)*1.1*q,ang);
            quad(xx,yy,.09+rand(k+2)*.14,.045,life(570)*.64,25,ang+rand(k+3),k);}
          if(e.special)sweep(ang+.22,1.73,1.05,.12,life(430)*.7,24,650);
          break;
        }
        case "ruyi":{
          // Expanding staff sweep, impact mass and gold dust rather than a sword-shaped slash.
          const aa=["down","smash"].includes(e.style)?.85:.39;
          const [ax,ay]=rot(-2.25,-.08,aa),[bx,by]=rot(1.53,.08,aa);
          beam(ax,ay,bx,by,.28*m,life(195),26,701);
          sweep(aa,1.77+.22*q,.86,.25,life(340)*.83,26,702,-2.8,.82);
          burst(.70,703);
          shock(0,gy,.18+1.8*q,.07+.28*q,life(530),710,26);
          shock(0,gy,.25+1.4*q,.08+.17*q,life(430)*.63,712);
          for(let i=0;i<9;i++){const k=720+i,xx=(i-4)*.35*q;
            quad(xx,gy-.13-q*rand(k)*.43,.27+.14*q,.19+.1*q,life(690)*.43,5,0,k);
          }
          chips(27,26,740,-1.32,2.9,1.9,.92);
          if(e.special)sweep(aa-.2,1.88,1.02,.16,life(480)*.73,26,780,-2.5,.91);
          break;
        }
        case "drepanon":{
          // Reaping hook and a delayed growth layer. Each leaf is a curved textured mesh.
          burst(.52,801);
          sweep(.36,1.64+.20*q,1.15,.37*m,life(420),27,802,-2.95,.98);
          sweep(.30,1.74,1.17,.079,life(225),24,803,-2.93,.88);
          sweep(-.54,1.10,.78,.17,life(440)*.73,27,804,-2.20,.82);
          for(let i=0;i<14;i++){
            const k=820+i,lag=55+i*12;if(age<lag)continue;
            const dt=clamp((age-lag)/520),th2=-2.65+i*.24,rr=1.18+q*.35;
            const px=Math.cos(th2)*rr,py=Math.sin(th2)*rr*.72+.21*dt;
            const len=(.19+rand(k)*.29)*(1-dt*.36),angle=th2+.8+dt*.65;
            strip(u=>{const [lx,ly]=rot(len*u,.13*Math.sin(u*Math.PI),angle);return [px+lx,py+ly];},u=>.10*Math.sin(u*Math.PI)**.65,Math.pow(1-dt,1.4),27,k,18);
          }
          for(let i=0;i<5;i++){const lag=110+i*27;if(age<lag)continue;
            const dt=clamp((age-lag)/540),xx=(i-2)*.26;
            strip(u=>[xx+Math.sin(u*5+i)*.09*u,gy-u*(.36+.37*dt)],u=>.043*taper(u),Math.pow(1-dt,1.5)*.82,27,850+i,22);
          }
          chips(16,27,870,-.7,3.3,1.66,.49,.86);
          break;
        }
      }
      return {R,face,shapes};
    }
    if(ms<0 && !(e.id==="laevateinn" && !e.special && ms>=-90)){
      if(["magicbullet","gungnir","astrape"].includes(e.id)){
        quad(sx,sy,.31*pre,.22*pre,pre*.65,4,0,1);
        if(e.id==="astrape")for(let i=0;i<3;i++)bolt(sx-.3,sy+(i-1)*.2,sx,sy,.052,pre*.58,i+2,.06);
        else ring(sx,sy,.16+.19*pre,.23+.19*pre,.035,pre*.55,3,-.25);
      }else if(e.id==="mjolnir"||e.id==="ruyi"){
        beam(-1.3,-1.35,-.12,-.2,.12*pre,pre*.44,e.id==="mjolnir"?3:10,6);
      }else{
        arc(ang,.85+.55*pre,.7+.2*pre,.105,pre*.48,e.id==="laevateinn"?2:0,4);
      }
      return {R,face,shapes};
    }
    switch(e.id){
      case "claiomh":
        quad(0,0,.68,.53,a*.78,4,ang,1);
        arc(ang,1.54+.25*q,1.14+.12*q,.35,a*.88,0,3);
        arc(ang-.09,1.94,1.32,.11,a*.53,0,8);
        tear(ang,1.92+.14*q,.20+.07*q,a*.94,1,12);
        tear(ang+.035,1.72,.045,a*.69,0,5,-.23*q);
        debris(20,ang,2.4,1.85,-.12,6,40);break;
      case "gyeongui":
        // A restrained, precise ink-black incision with silver banks.
        tear(ang,1.88,.095+.10*q,a,9,20);
        tear(ang-.025,1.64,.025,a*.58,0,11,-.18*q);
        for(let i=0;i<9;i++){
          const [xx,yy]=rot((i-4)*.32,(i%2?1:-1)*(.11+.29*q),ang);
          quad(xx,yy,.10*(1-p*.5),.016,a*.6,6,ang,i+40);
        }break;
      case "dainsleif":
        arc(ang,1.47,1.01,.34,a*.8,0,9);
        tear(ang,1.73,.24+.16*q,a,1,25);
        for(let i=0;i<8;i++){
          const off=(i-3.5)*.095,angle=ang+(i-3.5)*.045;
          tear(angle,.65+rand(i+5)*.85,.04,a*.47,0,i+31,off*q);
        }
        debris(24,ang,3.6,1.8,.75,6,65);break;
      case "laevateinn":{
          // Procedural 3D surfaces projected into the battle overlay.
          const t=clamp(ms/760),burst=1-(1-t)**3,sealed=e.seal===2,partial=e.seal===1;
          const power=sealed?.42:partial?.72:1,cutFade=(1-clamp(ms/420))**1.65,fireFade=(1-clamp(ms/730))**1.45;
          const raw=Number.isFinite(e.contactAngle)?Math.atan2(Math.sin(e.contactAngle),Math.cos(e.contactAngle)*face):ang;
          const thrustAngle=Math.cos(raw)<0?raw+Math.PI:raw;
          const cutAngle=({down:.72,smash:.85,up:-.8,diag:-.58,horiz:-.10,swing:-.24,drawcut:-.18})[e.style]??-.48;
          const project=(px,py,pz,angle)=>{const d=1/(1+Math.max(-.85,pz)*.29);return rot(px*d,(py+pz*.20)*d,angle);};
          function surface3(sample,angle,alpha,mode,seed,n=36){
            if(alpha<.003)return;
            const rows=[];
            for(let i=0;i<=n;i++){
              const u=i/n,[p0,p1]=sample(u),l=project(...p0,angle),r=project(...p1,angle);
              rows.push({x:(l[0]+r[0])*.5,y:(l[1]+r[1])*.5,nx:(r[0]-l[0])*.5,ny:(r[1]-l[1])*.5,u});
            }
            shapes.push({rows,alpha:clamp(alpha),mode,seed});
          }
          // Normal strike: hot leading blade, then a ragged fire curtain rising from the same swept surface.
          // The path is target-local and never moves the fighter root.
          if(!e.special){
            const vertical=["down","smash","diag","up"].includes(e.style), angle=vertical?1.13:-.14;
            const wind=clamp((ms+90)/90), reveal=clamp((ms+90)/90,.025,1);
            const cutLife=(1-clamp(Math.max(0,ms)/255))**1.3;
            const burnLife=(1-clamp(Math.max(0,ms-55)/640))**1.1;
            const heat=sealed?.64:partial?.83:1;
            const arcPoint=(u,depth=0)=>{
              const th=mix(-2.86,-.23,u),rx=1.94+.12*burst,ry=1.10+.08*burst;
              return project(.02+Math.cos(th)*rx,.54+Math.sin(th)*ry,depth+Math.cos(th)*.20,angle);
            };
            const sweep=u=>arcPoint(u*reveal);
            if(ms>=0){
              const flash=(1-clamp(ms/150))**2;
              quad(0,0,.82+.18*burst,.64+.18*burst,flash*.88,4,angle,91);
              quad(0,0,.38+.15*burst,.35+.13*burst,flash,4,angle,92);
              // Impact pressure/dust matches the existing weapon pipeline, behind the fire.
              if(vertical)ring(0,gy,.24+1.38*burst,.09+.18*burst,.06,cutLife*.46,93);
            }
            strip(sweep,u=>(.30+.16*heat)*taper(u),cutLife*wind*.7,0,141,52);
            strip(sweep,u=>(.20+.09*heat)*taper(u),cutLife*wind,16,142,56);
            // A projected pair of curved sheets, with outward edges widened to carry flame.
            for(let j=0;j<2;j++){
              surface3(u=>{
                const v=u*reveal,th=mix(-2.86,-.23,v),rx=1.94+.12*burst,ry=1.10+.08*burst;
                const px=.02+Math.cos(th)*rx,py=.54+Math.sin(th)*ry,pz=Math.cos(th)*.20+(j?-.15:.15);
                const h=(.40+.24*heat)*taper(u)*(.85+.15*Math.sin(u*27+j));
                return [[px-.05*Math.cos(th),py-.05*Math.sin(th),pz],[px+h*Math.cos(th),py+h*Math.sin(th),pz+.18]];
              },angle,burnLife*wind*(j?.58:.92),14,151+j,64);
            }
            // Each tongue is an independently timed, twisted surface rooted ON the blade arc.
            const count=sealed?18:partial?25:34;
            for(let j=0;j<count;j++){
              const seed=310+j*17, u=(j+.5)/count, ignition=-90+u*90+(rand(seed)-.5)*20;
              const age=ms-ignition;
              if(age<0||u>reveal)continue;
              const duration=365+rand(seed+2)*300, life=clamp(age/duration);
              if(life>=1)continue;
              const rise=clamp(age/95), fade=(1-life)**1.05;
              const root=arcPoint(u,(rand(seed+5)-.5)*.24);
              const h=(.39+rand(seed+1)*.78)*heat*(.36+.64*rise);
              const w=(.065+rand(seed+3)*.085)*(.8+.2*heat);
              const lean=(rand(seed+4)-.5)*.42;
              strip(k=>[root[0]+lean*k+Math.sin(k*6+seed+age*.018)*(.035+.09*k),
                        root[1]-h*k-.17*life],k=>w*Math.sin(Math.PI*k)**.46*(1-.63*k),
                    fade*(.72+.28*rand(seed+6)),15,seed,19);
            }
            // Sparks travel from the curved cut, not only the target centre.
            if(ms>=0){
              const dt=ms/650;
              for(let j=0;j<(sealed?24:42);j++){
                const seed=740+j*13, u=rand(seed), root=arcPoint(u), age=clamp(dt-(j%5)*.017);
                const life=(1-age)**1.6;
                const vx=(rand(seed+2)-.5)*1.8,vy=-.36-rand(seed+3)*1.50;
                const len=(.035+.105*rand(seed+4))*(1-.72*age);
                quad(root[0]+vx*age,root[1]+vy*age+.52*age*age,len,len*.32,life*.83,6,Math.atan2(vy,vx),seed);
              }
              for(let j=0;j<6;j++){
                const root=arcPoint((j+.5)/6);
                quad(root[0]+(rand(j+82)-.5)*.24,root[1]-.26-.72*burst,.31+.19*burst,.40+.24*burst,burnLife*burst*.16,13,-.12,820+j);
              }
            }
            break;
          }
          const flash=(1-clamp(ms/125))**2;
          quad(0,0,.68+.23*burst,.51+.16*burst,flash*.94,4,cutAngle,91);
          if(e.special){
            // Surtr: five curved plasma surfaces around the penetration axis.
            for(let j=0;j<5;j++){
              const phase=j*Math.PI*2/5,reach=.9+1.28*burst;
              surface3(u=>{
                const v=phase+u*3.7+t*3.4,rad=(.075+.22*u)*taper(u),px=-.95+u*(.95+reach);
                const py=Math.sin(v)*rad,pz=Math.cos(v)*rad,w=(.035+.13*power)*taper(u)*(1-.35*u);
                return [[px,py-w*Math.cos(v),pz-w*Math.sin(v)],[px,py+w*Math.cos(v),pz+w*Math.sin(v)]];
              },thrustAngle,cutFade*(j===0?1:.72),11,110+j,40);
            }
            const d=1.6+burst*.43;
            beam(-Math.cos(thrustAngle)*1.05,-Math.sin(thrustAngle)*1.05,Math.cos(thrustAngle)*d,Math.sin(thrustAngle)*d,.095+.045*power,cutFade*.88,8,92);
          }else if(sealed){
            for(let j=0;j<3;j++)surface3(u=>{
              const th=-2.45+u*2.85,rx=.45+.78*burst+j*.12,ry=.42+.29*burst;
              const px=Math.cos(th)*rx,py=Math.sin(th)*ry,pz=Math.sin(th+j*.8)*.28,w=.14*taper(u);
              return [[px-w*Math.cos(th),py-w*Math.sin(th),pz-.1],[px+w*Math.cos(th),py+w*Math.sin(th),pz+.1]];
            },cutAngle,cutFade*(.75-j*.15),11,130+j,32);
          }else{
            // Molten swept blade, separated into front/back depth and fire sheets.
            for(let j=0;j<4;j++){
              const front=j%2===0?-1:1,rad=1.06+j*.13+.24*burst;
              surface3(u=>{
                const th=-2.75+u*3.25,px=.20+Math.cos(th)*rad,py=.13+Math.sin(th)*(.75+j*.045),pz=front*.26+Math.cos(th)*.29;
                const w=(j===0?.25:.16)*taper(u)*power;
                return [[px-w*Math.cos(th),py-w*Math.sin(th),pz-.19*w],[px+w*Math.cos(th),py+w*Math.sin(th),pz+.28]];
              },cutAngle,cutFade*(j===0?1:.62),j<2?11:12,140+j,48);
            }
          }
          const count=sealed?4:partial?7:10;
          for(let j=0;j<count;j++){
            const seed=190+j,off=(rand(seed)-.5)*(e.special?.65:1.62),z=(rand(seed+3)-.5)*.86;
            const height=(.48+rand(seed+6)*.76)*power*(.7+.45*burst),lag=(j%3)*45;
            if(ms<lag)continue;
            const life=(1-clamp((ms-lag)/680))**1.5;
            surface3(u=>{
              const px=off+Math.sin(u*5+j+t*3)*(.12+.15*u),py=.11-u*height-.30*burst,pz=z+.22*Math.sin(u*5+j);
              const w=(.11+.09*rand(seed+2))*taper(u)*(1-.55*u);
              return [[px-w,py,pz-w*.4],[px+w,py,pz+w*.4]];
            },-.12,life*power*.86,12,seed,30);
          }
          for(let j=0;j<5;j++)quad((j-2)*.31+.09*burst,-.32-.65*burst+rand(j+202)*.22,.25+.13*burst,.32+.16*burst,fireFade*power*.28*burst,13,-.3,j+211);
          debris(sealed?18:28,e.special?thrustAngle:-1.05,e.special?1.35:3.15,1.5+.45*power,.33,6,250);
          break;
        }
      case "drepanon":
        arc(.32,1.58+.16*q,1.13,.37,a,0,3,-2.9,.95);
        arc(-.52,1.1,.75,.16,a*.63,0,5,-2.15,.8);
        arc(.36,1.85,1.28,.065,a*.59,7,9,-2.8,.65);
        for(let i=0;i<18;i++){
          const th=-2.6+i*.20,rr=1.1+q*.65+rand(i+60)*.2;
          quad(Math.cos(th)*rr,Math.sin(th)*rr*.74+p*.62,.125*(1-p*.55),.054,a*.85,6,th+.9,i+15);
        }break;
      case "gungnir":
        beam(sx,sy,1.6,-.12,.27,a*.33,7,9);
        beam(sx,sy,1.65,-.13,.135,a,8,7);
        for(let i=0;i<3;i++){const u=-1.35+i*.75+q*.31;ring(u,sy*Math.max(0,-u/-sx),.12+.09*q,.32+.15*q,.045,a*.76,i+3,-.13);}
        quad(.48+q*.64,-.05,.39,.13,a,8,-.08,4);
        debris(16,0,1.05,1.9,.08,6,100);break;
      case "astrape":
        bolt(sx,sy,.98,-.05,.24,a,6,.19);
        for(let i=0;i<5;i++){
          const sg=i%2?1:-1,xx=(i-2)*.32;
          bolt(xx,0,xx+.3+q*.38,sg*(.56+.64*q),.09,a*.84,i+12,.13);
        }
        if(p>.24)bolt(.2,-.03,sx,sy,.095,a*.56,23,.13);
        quad(0,0,.46,.43,a*.85,4,0,7);
        debris(14,0,3.1,1.5,0,6,130);break;
      case "mjolnir":
        beam(-.85,-1.5,.05,.09,.38,a*.68,7,8);
        bolt(-.44,-2.0,0,.06,.24,a,3,.24);
        quad(0,gy,.86,.27,a*.84,4,0,2);
        for(let i=0;i<5;i++){
          const xx=(i-2)*(.48+.27*q);
          bolt(0,gy,xx,gy-.10+rand(i+16)*.24,.093,a*.76,i+17,.08);
        }
        ring(0,gy,.35+1.65*q,.10+.24*q,.095,a*.88,7);
        ring(0,gy,.22+1.12*q,.07+.16*q,.055,a*.58,8);
        for(let i=0;i<8;i++)quad((i-3.5)*.34*q,gy-.08-q*rand(i+5)*.45,.29,.18,a*.48,5,i,27+i);
        debris(20,-Math.PI/2,3.1,1.75,.85,6,160);break;
      case "ruyi":
        beam(-1.86-.59*q,-.92,1.38+.35*q,.60,.25,a*.78,10,9);
        beam(-1.88-.59*q,-.94,1.42+.35*q,.60,.061,a*.92,8,8);
        arc(.36,1.42+.37*q,.74,.20,a*.67,7,3,-2.72,.88);
        ring(0,gy,.31+1.58*q,.08+.22*q,.085,a*.76,6);
        quad(0,.04,.54,.4,a*.66,4,.4,2);
        debris(16,-1.25,2.8,1.64,.66,5,180);break;
      case "m23": case "s16":{
        const wire=e.id==="s16", start=Math.max(-3.1,sx);
        const coil=u=>[mix(start,.45,u),mix(sy,.06,u)+Math.sin(u*6.4-q*2)*.48*Math.sin(u*Math.PI)];
        strip(coil,u=>.07*taper(u),a*.82,8,34,42);
        if(wire)strip(u=>{const [x,y]=coil(u);return [x,y-.087*Math.sin(u*Math.PI)];},
          u=>.037*taper(u),a*.54,8,35,36);
        quad(0,.01,.19,.18,a*.53,4,-.15,14);
        debris(wire?12:7,-.13,1.4,1.3,.48,6,40);break;}
      case "m24": case "s17":{
        const short=e.id==="s17", reach=short?1.12:1.72;
        tear(short?-.24:-.08,reach,short?.055:.082,a*.87,8,37);
        beam(-reach*.74,.15,.42,-.10,.026,a*.72,8,41);
        quad(.10,0,short?.18:.27,.13,a*.67,4,-.12,24);
        debris(short?6:10,-.15,.72,1.45,.35,6,83);break;}
      case "m25":
        arc(ang+.35,1.02+.16*q,.84,.185,a*.75,0,42,-2.35,.46);
        quad(0,.03,.34,.24,a*.58,4,ang,37);
        debris(13,-.72,2.1,1.9,.80,6,68);break;
      case "s15":
        arc(ang,1.34+.20*q,.97,.13,a*.86,0,47,-2.60,.68);
        arc(ang+.12,1.48,1.02,.049,a*.52,8,49,-2.40,.38);
        quad(0,0,.25,.20,a*.61,4,ang,36);
        debris(9,-.34,1.65,1.5,.47,6,60);break;
      case "s18":
        arc(ang-.20,1.82+.18*q,.92+.11*q,.17,a*.83,0,43,-2.86,.98);
        arc(ang-.06,1.54,.72,.061,a*.62,8,48,-2.60,.72);
        quad(.02,.10,.27,.25,a*.63,4,ang,25);
        debris(15,-.31,1.8,1.55,.61,6,90);break;
      case "magicbullet":{
        const th=Math.atan2(-sy,-sx);
        quad(sx,sy,.36*(1-p*.5),.24,a*.89,4,th,5);
        beam(sx,sy,1.35,-.1,.14,a*.7,8,12);
        beam(sx,sy,1.35,-.1,.047,a*.95,8,2);
        for(let i=0;i<3;i++){
          const u=.28+i*.20+q*.09,xx=mix(sx,1.1,u),yy=mix(sy,-.08,u);
          ring(xx,yy,.11+.065*q,.22+.09*q,.034,a*.64,10+i,th);
        }
        quad(.30+q*.78,-.04,.23,.085,a*.92,8,th,1);
        quad(0,0,.35,.30,a*.82,4,0,4);
        debris(15,th,1.35,1.75,.24,6,210);break;}
    }
    return {R,face,shapes};
  }
  function vertices(shapes){
    const data=[];
    for(const s of shapes){
      const vertex=(r,v)=>data.push(r.x+r.nx*v,r.y+r.ny*v,r.u,v,s.alpha,s.mode,s.seed);
      for(let i=1;i<s.rows.length;i++){const a=s.rows[i-1],b=s.rows[i];vertex(a,-1);vertex(a,1);vertex(b,-1);vertex(b,-1);vertex(a,1);vertex(b,1);}
    }
    return new Float32Array(data);
  }
  function drawGPU(c,g,e,ms,mesh){
    const gl=g.gl,data=vertices(mesh.shapes);
    if(!data.length)return;
    gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(g.program);gl.bindBuffer(gl.ARRAY_BUFFER,g.buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
    const [col,hot]=palette[e.id];gl.uniform3fv(g.color,rgb(col));gl.uniform3fv(g.hot,rgb(hot));gl.uniform1f(g.time,ms/1000);
    gl.drawArrays(gl.TRIANGLES,0,data.length/7);
    if(gl.isContextLost())throw Error("Relic VFX context lost");
    c.drawImage(g.canvas,...TILE);
  }
  // Software mesh path: tapered, layered surfaces and gradient volumes, not just line art.
  // Kept independent of WebGL so the same silhouettes work with disabled acceleration.
  function drawSoftware(c,e,mesh,ms){
    const [col,hot]=palette[e.id];
    const outline=(rows,f)=>{c.beginPath();rows.forEach((r,i)=>{const x=r.x+r.nx*f,y=r.y+r.ny*f;i?c.lineTo(x,y):c.moveTo(x,y);});
      for(let i=rows.length-1;i>=0;i--){const r=rows[i];c.lineTo(r.x-r.nx*f,r.y-r.ny*f);}c.closePath();};
    for(const s of mesh.shapes){
      c.globalAlpha=s.alpha;
      if(s.quad && (s.mode===4||s.mode===5||s.mode===13||s.mode===18)){
        c.save();c.translate(s.x,s.y);c.rotate(s.angle);c.scale(s.rx,s.ry);
        const grad=c.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,(s.mode===4||s.mode===18)?hot:s.mode===13?"#59423a":col);grad.addColorStop(.35,s.mode===13?"#382922":col);grad.addColorStop(1,col+"00");
        c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore();continue;
      }
      if(s.mode>=20 && s.mode<=27){
        for(let i=1;i<s.rows.length;i++){
          const p=s.rows[i-1],q=s.rows[i],u=(p.u+q.u)*.5;
          const dx=(p.nx+q.nx)*.5,dy=(p.ny+q.ny)*.5,x=(p.x+q.x)*.5,y=(p.y+q.y)*.5;
          if(Math.hypot(dx,dy)<.001)continue;
          const g=c.createLinearGradient(x-dx,y-dy,x+dx,y+dy);
          const dark={21:"#42071d",25:"#091219",26:"#6b3710",27:"#214711"}[s.mode]||col;
          const shift=.45+.11*(rand(s.seed+i)-.5);
          g.addColorStop(0,col+"00");g.addColorStop(.19,dark);g.addColorStop(.34,col);
          g.addColorStop(shift,s.mode===25?dark:hot);g.addColorStop(.73,col);g.addColorStop(1,col+"00");
          c.globalAlpha=s.alpha*(.60+.40*rand(s.seed+i*3))*Math.min(1,u*14,(1-u)*14);
          c.fillStyle=g;c.beginPath();c.moveTo(p.x-p.nx,p.y-p.ny);c.lineTo(p.x+p.nx,p.y+p.ny);
          c.lineTo(q.x+q.nx,q.y+q.ny);c.lineTo(q.x-q.nx,q.y-q.ny);c.closePath();c.fill();
        }
        continue;
      }
      if(s.mode>=14 && s.mode<=16){
        for(let i=1;i<s.rows.length;i++){
          const a=s.rows[i-1],b=s.rows[i],u=(a.u+b.u)*.5;
          const dx=(a.nx+b.nx)*.5,dy=(a.ny+b.ny)*.5,x=(a.x+b.x)*.5,y=(a.y+b.y)*.5;
          if(Math.hypot(dx,dy)<.001)continue;
          const g=c.createLinearGradient(x-dx,y-dy,x+dx,y+dy);
          g.addColorStop(0,"#ff4b0800");g.addColorStop(.18,"#df390c");
          g.addColorStop(.40,s.mode===16?"#fff7c5":"#ff9b18");
          g.addColorStop(.56,"#fff6ad");g.addColorStop(.78,"#ff8910");g.addColorStop(1,"#fb380000");
          c.globalAlpha=s.alpha*(s.mode===16?1:.68+.32*rand(i+s.seed))*Math.min(1,u*15,(1-u)*15);
          c.fillStyle=g;c.beginPath();c.moveTo(a.x-a.nx,a.y-a.ny);c.lineTo(a.x+a.nx,a.y+a.ny);
          c.lineTo(b.x+b.nx,b.y+b.ny);c.lineTo(b.x-b.nx,b.y-b.ny);c.closePath();c.fill();
        }
        continue;
      }
      const r=s.rows[Math.floor(s.rows.length/2)],l=Math.hypot(r.nx,r.ny)||.001;
      const grad=c.createLinearGradient(r.x-r.nx,r.y-r.ny,r.x+r.nx,r.y+r.ny);
      const dark=s.mode===1||s.mode===9;
      grad.addColorStop(0,col+"00");grad.addColorStop(.19,col);grad.addColorStop(.34,dark?"#080810":col);
      grad.addColorStop(.5,dark?"#080810":hot);grad.addColorStop(.66,dark?"#080810":col);grad.addColorStop(.81,hot);grad.addColorStop(1,col+"00");
      c.fillStyle=grad;outline(s.rows,1);c.fill();
      if(dark){c.fillStyle="#080810";outline(s.rows,.43);c.fill();}
      else if(!s.quad&&l>.016){
        c.globalAlpha=s.alpha*(s.mode===2?.38:.54);c.fillStyle=hot;outline(s.rows,.14);c.fill();
      }
    }
    if(e.id==="gyeongui"&&ms>=0){
      const a=Math.pow(1-clamp(ms/650),1.5);c.globalAlpha=a*.7;c.fillStyle=hot;c.font=".22px serif";c.textAlign="center";
      c.fillText("敬",-.5,-.54);c.fillText("義",.5,.5);
    }
  }


  // Painted field atlas. These seven relics deliberately bypass the projected strip
  // renderer: each material is rasterized from an independent density/color field,
  // then animated as a layered, premultiplied-looking particle/sprite composition.
  // The atlas is cached; no pixel processing or canvas allocation on subsequent hits.
  const PaintedRelicFX=(()=>{
    const ids=new Set(["dainsleif","magicbullet","astrape","gyeongui","ruyi","claiomh","drepanon"]);
    const cache=new Map(), N=192, PI=Math.PI;
    const sat=x=>Math.max(0,Math.min(1,x)), smooth=(a,b,x)=>{let t=sat((x-a)/(b-a));return t*t*(3-2*t);};
    const fract=x=>x-Math.floor(x);
    const hash=(x,y)=>fract(Math.sin(x*127.1+y*311.7+17.73)*43758.5453);
    function noise(x,y){let i=Math.floor(x),j=Math.floor(y),u=fract(x),v=fract(y);u=u*u*(3-2*u);v=v*v*(3-2*v);const a=hash(i,j),b=hash(i+1,j),d=hash(i,j+1),e=hash(i+1,j+1);return (a+(b-a)*u)*(1-v)+(d+(e-d)*u)*v;}
    const f=(x,y)=>.56*noise(x,y)+.28*noise(x*2.07+8,y*2.07-3)+.16*noise(x*4.11-2,y*4.11+11);
    const exp=x=>Math.exp(-x*x);
    const colors={
      blood:[[24,1,15],[133,7,37],[255,117,155]],
      droplet:[[23,0,11],[157,6,39],[255,161,181]],
      bullet:[[22,12,48],[70,100,230],[234,249,255]],
      smoke:[[9,12,30],[36,48,92],[119,136,194]],
      electric:[[16,42,142],[60,170,255],[251,255,255]],
      ion:[[14,28,85],[61,151,252],[213,250,255]],
      ink:[[6,9,11],[36,51,53],[143,160,153]],
      steel:[[24,37,44],[110,151,158],[250,255,247]],
      pressure:[[32,19,11],[178,117,43],[255,239,167]],
      stone:[[22,19,16],[112,78,48],[218,182,117]],
      sun:[[117,42,3],[255,184,36],[255,255,237]],
      flare:[[123,48,7],[255,207,76],[255,255,255]],
      harvest:[[13,49,15],[128,161,47],[255,241,151]],
      leaf:[[15,48,12],[113,164,46],[247,237,136]],
      stalk:[[37,49,12],[155,180,62],[255,232,138]]
    };
    function atlas(kind){
      if(cache.has(kind))return cache.get(kind);
      const cv=document.createElement("canvas");cv.width=cv.height=N;
      const ctx=cv.getContext("2d");if(!ctx)throw Error("Cannot allocate relic texture atlas");
      const im=ctx.createImageData(N,N), out=im.data, ramp=colors[kind];
      for(let j=0;j<N;j++)for(let i=0;i<N;i++){
        const x=(i+.5)/N*2-1,y=(j+.5)/N*2-1, r=Math.hypot(x,y), th=Math.atan2(y,x);
        const n=f(x*7+11,y*7-3), fine=noise(x*48+20,y*49-12), grain=noise(x*83,y*79);
        const edge=1-smooth(.86,1,Math.max(Math.abs(x),Math.abs(y)));
        let a=0,l=0;
        switch(kind){
          case "blood":{
            // Torn liquid sheet; stretched cells and a glossy, irregular rim.
            const h=.47*Math.sin((x+.86)*2.2)-.28+.13*(n-.5), w=.46*Math.pow(Math.max(0,1-x*x),.7);
            const d=Math.abs(y-h)/Math.max(.02,w), holes=smooth(.19,.47,f(x*15,y*5));
            a=(1-smooth(.67,1.12,d))*holes*edge;
            l=.26+.32*n+.28*exp((d-.83)*7)+.14*fine;break;
          }
          case "droplet":{
            const w=.48*Math.pow(sat((1-x)/1.7),.65)+.06;
            const d=Math.hypot((x+.18)*1.08,y/Math.max(.08,w));
            a=(1-smooth(.67,1.03,d))*edge;
            l=.28+.45*exp(Math.hypot((x+.34)*3,(y+.16)*6))+.22*exp((d-.85)*7);break;
          }
          case "bullet":{
            // Comet-shaped gas cavity, blue-hot tip with turbulent black-blue wake.
            const w=.09+.65*Math.pow(sat((x+1)/2),1.5), d=Math.abs(y+.11*(n-.5))/w;
            const tip=exp(Math.hypot((x-.58)*4,y*8));
            a=Math.max((1-smooth(.32,1.02,d))*smooth(.16,.63,n)*edge,tip);
            l=.23+.38*exp(d*1.9)+.35*tip+.12*fine;break;
          }
          case "smoke":{
            const d=r+.36*(n-.5)+.11*Math.sin(th*7);
            a=(1-smooth(.18,.91,d))*smooth(.24,.72,n)*edge;
            l=.17+.48*n+.12*fine;break;
          }
          case "electric":{
            // Branched lightning field with diffuse ionized air, bright narrow core,
            // secondary leaders and noisy branching corona, all baked into pixels.
            const main=.14*Math.sin(x*18)+.085*Math.sin(x*41+1)+.07*(n-.5);
            let d=Math.abs(y-main);
            for(let b=0;b<5;b++){
              const sx=-.75+b*.32, z=x-sx, sign=b%2?-1:1;
              if(z>0&&z<.58){const yy=.14*Math.sin(sx*18)+.085*Math.sin(sx*41+1)+sign*(z*(.85+.15*b)+.065*Math.sin(z*39));d=Math.min(d,Math.abs(y-yy)+.009);}
            }
            const core=exp(d*78), halo=exp(d*13), diffuse=exp(d*4.8)*smooth(.18,.8,n);
            a=sat(core+halo*.62+diffuse*.25)*edge;
            l=sat(.25+.64*core+.29*halo+.11*fine);break;
          }
          case "ion":{
            const rr=r+.15*Math.sin(th*9)+.16*(n-.5);
            const stream=exp((rr-.54)*6)*smooth(.25,.72,n);
            a=(stream*.8+exp(r*2.3)*.32)*edge;l=.25+.63*stream+.12*fine;break;
          }
          case "ink":{
            // Dry ink brush: horizontal paper fibres, bristle gaps and pooled ink.
            const h=.12*Math.sin(x*4)-.14*x, w=.34*Math.pow(Math.max(0,1-x*x),.48);
            const fibre=f(x*3+7,y*56+4), d=Math.abs(y-h+.12*(n-.5))/Math.max(.015,w);
            a=(1-smooth(.52,1.22,d))*smooth(.18,.53,fibre)*edge;
            l=.12+.39*fibre+.19*exp((d-.92)*9)+.12*grain;break;
          }
          case "steel":{
            const h=.06*Math.sin(x*3)-.12*x, w=.055+.15*Math.pow(Math.max(0,1-x*x),1.1);
            const d=Math.abs(y-h)/w;
            a=(1-smooth(.54,1.0,d))*edge;
            l=.36+.54*exp((y-h)*29)+.10*noise(x*60,y*7);break;
          }
          case "pressure":{
            // Elliptic compression wave with turbulent air ridges, not a drawn outline.
            const d=Math.hypot(x,y*1.17), front=d+.07*Math.sin(th*11)+.14*(n-.5);
            const ridge=exp((front-.61)*10), back=exp((front-.39)*6)*smooth(.26,.7,n);
            a=(ridge*.86+back*.5)*edge;l=.22+.62*ridge+.16*fine;break;
          }
          case "stone":{
            const angular=.11*Math.sin(th*5+.5)+.09*Math.sin(th*8),d=r+angular+.17*(n-.5);
            a=(1-smooth(.65,.91,d))*edge;
            l=.19+.47*n+.19*exp((d-.69)*9)+.13*grain;break;
          }
          case "sun":{
            // Brilliant broad blade of light, turbulent corona and prismatic streaks.
            const h=.19*x*x-.14, w=.44*Math.pow(Math.max(0,1-x*x),.6);
            const d=Math.abs(y-h+.12*(n-.5))/Math.max(.02,w), streak=noise(x*28,y*4);
            const core=exp(d*2.5), rim=exp((d-.76)*5);
            a=(1-smooth(.66,1.28,d))*(.58+.42*n)*edge;
            l=sat(.40+.48*core+.22*rim+.13*streak);break;
          }
          case "flare":{
            const spokes=Math.pow(Math.abs(Math.cos(th*5+.28+(.12*n))),13)*exp(r*1.4);
            const rays=Math.pow(Math.abs(Math.cos(th*9+.6)),30)*exp(r*2);
            a=sat(exp(r*4.6)+.67*spokes+.24*rays+.18*exp(r*1.8))*edge;
            l=sat(.54+.43*exp(r*3)+.32*spokes);break;
          }
          case "harvest":{
            // Sickle-shaped curved cutting field, with ragged, golden vegetal fibres.
            const h=-.57+.92*Math.pow(x+.18,2),w=.34*Math.pow(Math.max(0,1-x*x),.55);
            const d=Math.abs(y-h+.09*(n-.5))/Math.max(.018,w);
            const fibres=noise(x*32,y*5);
            a=(1-smooth(.63,1.15,d))*smooth(.14,.49,n)*edge;
            l=.29+.38*exp((d-.76)*7)+.23*fibres+.1*fine;break;
          }
          case "leaf":{
            const centre=.19*Math.sin(x*2.7),w=.68*Math.pow(Math.max(0,1-x*x),1.25);
            const d=Math.abs(y-centre)/Math.max(.01,w);
            const vein=exp((y-centre)*34),ribs=exp(Math.sin(x*24+Math.abs(y-centre)*13)*5);
            a=(1-smooth(.78,1.03,d))*edge;l=.25+.34*n+.28*vein+.13*ribs;break;
          }
          case "stalk":{
            const bend=.19*Math.sin(y*2.4),stem=exp((x-bend)*29);
            let seed=0;
            for(let k=0;k<8;k++){const yy=-.79+k*.16,xx=.17*Math.sin(k*PI/2)+.16*Math.sin(yy*2.4);
              seed=Math.max(seed,exp(Math.hypot((x-xx)*6,(y-yy)*11)));}
            a=sat(stem*.8+seed)*edge;l=.34+.40*seed+.17*stem+.10*n;break;
          }
        }
        const k=(j*N+i)*4, v=sat(l)*2, b=Math.min(1,Math.floor(v)),t=v-b;
        for(let z=0;z<3;z++)out[k+z]=Math.round(ramp[b][z]+(ramp[b+1][z]-ramp[b][z])*t);
        out[k+3]=Math.round(sat(a)*255);
      }
      ctx.putImageData(im,0,0);cache.set(kind,cv);return cv;
    }

    // Three depth layers of hand-directed, noise-painted density fields. Raster
    // materials are cached; moving particles use independent seeds and lifetimes.
    const volumes=new Map(),VN=192;
    const tones={
      gore:[[13,0,9],[118,0,24],[255,74,102]],
      bruise:[[12,14,25],[63,77,105],[238,228,197]],
      gunfire:[[6,4,24],[53,51,176],[214,243,255]],
      thunder:[[5,12,49],[45,111,247],[238,255,255]],
      sumi:[[6,7,9],[42,51,48],[194,204,189]],
      earth:[[20,12,8],[137,78,33],[255,219,133]],
      daylight:[[122,41,4],[255,173,34],[255,255,246]],
      growth:[[12,33,12],[105,140,31],[248,233,123]]
    };
    function volume(kind,variant=0){
      const key=kind+variant;if(volumes.has(key))return volumes.get(key);
      const cv=document.createElement("canvas");cv.width=cv.height=VN;
      const ctx=cv.getContext("2d");if(!ctx)return null;
      const im=ctx.createImageData(VN,VN),buf=im.data,ramp=tones[kind];
      const seed=variant*19.37+Object.keys(tones).indexOf(kind)*4.83;
      for(let j=0;j<VN;j++)for(let i=0;i<VN;i++){
        const x=(i+.5)/VN*2-1,y=(j+.5)/VN*2-1,r=Math.hypot(x,y),th=Math.atan2(y,x);
        const n=f(x*5+seed,y*5-seed),grain=noise(x*62+seed,y*64),edge=1-smooth(.82,1,Math.max(Math.abs(x),Math.abs(y)));
        let A=0,L=0;
        for(let z=0;z<3;z++){
          const u=x+(z-1)*.08,v=y+(z-1)*.055,n2=noise(u*17+seed+z*7,v*19-z*3);
          let a=0,l=0;
          if(kind==="gore"){
            const fan=Math.atan2(v+.14,u+.40),rr=Math.hypot(u+.4,v+.14),strands=Math.pow(.5+.5*Math.sin(fan*19+n*8+rr*5),2.4);
            const sheet=exp((v-.30*Math.sin(u*3+seed)-.13*(n-.5))/(.19+.22*sat(1-rr)));
            a=(sheet*.60+exp((rr-.58-.22*n)*3.1)*strands*.64)*smooth(.21,.54,n2)*edge;
            l=.15+.48*n2+.24*exp((sheet-.65)*5)+.15*grain;
          }else if(kind==="bruise"){
            const plume=Math.hypot(u*.76,v*1.3),cells=smooth(.29,.68,n2);
            a=(exp(plume*1.8)*cells*.50+exp((plume-.47-.13*n)*10)*.62)*edge;
            l=.21+.35*n+.31*exp((plume-.46)*9)+.12*grain;
          }else if(kind==="gunfire"){
            const w=.075+.32*sat((u+1)*.5),vort=v+.14*Math.sin(u*12+seed)*sat((u+1)*.5),tube=exp(vort/w);
            a=(tube*.72+exp(vort/(w*2.3))*smooth(.18,.68,n2)*.42)*edge;l=.24+.65*tube+.10*grain;
          }else if(kind==="thunder"){
            let d=9;
            for(let b=0;b<7;b++){
              const start=-.92+b*.17,du=u-start,parent=.08*Math.sin(u*14+seed)+.052*Math.sin(u*39+seed);
              if(b===0)d=Math.abs(v-parent);
              else if(du>0&&du<.7)d=Math.min(d,Math.abs(v-(.08*Math.sin(start*14+seed)+(b%2?1:-1)*(.40+b*.13)*du+.043*Math.sin(du*53+b)))+.012);
            }
            const core=exp(d*83),glow=exp(d*15);
            a=(core+glow*.6+exp(d*4)*smooth(.35,.8,n2)*.30)*edge;l=.26+.72*core+.33*glow;
          }else if(kind==="sumi"){
            const fibre=noise(u*9+seed,v*95+z*8),wash=f(u*9+seed,v*12);
            const width=.18+.35*sat(1-u*u),dist=Math.abs(v+.16*u-.11*Math.sin(u*7+seed))/width;
            a=(1-smooth(.48,1.17,dist))*smooth(.16,.62,fibre)*(.45+.55*wash)*edge;
            l=.08+.23*wash+.29*exp((dist-.94)*8)+.15*grain;
          }else if(kind==="earth"){
            const rr=Math.hypot(u*.83,v*1.45),fold=.10*Math.sin(th*13+seed)+.08*n;
            a=(exp(rr*1.65)*smooth(.19,.72,n2)*.57+exp((rr-.53-fold)*8)*.48)*edge;
            l=.19+.50*n2+.22*exp((rr-.57)*8)+.11*grain;
          }else if(kind==="daylight"){
            const rr=Math.hypot(u,v),ray=Math.pow(Math.abs(Math.cos(th*11+seed+.16*n)),17);
            a=(exp(rr*4)*.93+exp((rr-.42-.12*n)*5)*smooth(.25,.7,n2)*.65+ray*exp(rr*1.7)*.78)*edge;
            l=.44+.54*exp(rr*2.4)+.30*ray;
          }else if(kind==="growth"){
            const rr=Math.hypot(u,v),streak=Math.pow(.5+.5*Math.sin(th*23+rr*10+seed),3);
            a=(exp(rr*1.9)*smooth(.38,.84,n2)*.60+exp((rr-.57-.12*n)*6)*streak*.64)*edge;
            l=.22+.42*n+.29*streak+.14*grain;
          }
          a=sat(a*.55);L+=sat(l)*a*(1-A);A+=a*(1-A);
        }
        const pos=(j*VN+i)*4,b=sat(A>0?L/A:0)*2,lo=Math.min(1,Math.floor(b)),t=b-lo;
        for(let k=0;k<3;k++)buf[pos+k]=Math.round(ramp[lo][k]*(1-t)+ramp[lo+1][k]*t);
        buf[pos+3]=Math.round(sat(A*1.36)*255);
      }
      ctx.putImageData(im,0,0);volumes.set(key,cv);return cv;
    }

    function draw(c,e,ms){
      if(!Number.isFinite(ms)||ms< -165||ms>880)return false;
      const face=e.face===-1?-1:1, R=(e.R||76)*(e.seal===2?.82:e.seal===1?.91:1)*(e.special?1.10:1);
      const sx=Number.isFinite(e.fromX)?Math.max(-4.5,Math.min(4.5,(e.fromX-e.x)*face/R)):-2.4;
      const sy=Number.isFinite(e.fromY)?Math.max(-2,Math.min(2,(e.fromY-e.y)/R)):0;
      const direction=Math.atan2(-sy,-sx), ux=Math.cos(direction),uy=Math.sin(direction);
      const ground=Number.isFinite(e.groundY)?(e.groundY-e.y)/R:.75;
      const style=({down:.78,smash:.87,up:-.85,diag:-.55,horiz:-.08,swing:-.19,drawcut:-.12})[e.style]??-.46;
      const a=Math.max(0,ms), age=(lag,dur)=>sat((a-lag)/dur), fade=(lag,dur)=>a<lag?0:Math.pow(1-age(lag,dur),1.35);
      const grow=(lag,dur)=>1-Math.pow(1-age(lag,dur),3);
      const seeded=(i,j)=>hash(i+51,j+37);
      c.save();
      try{
        c.translate(e.x,e.y);c.scale(face*R,R);c.imageSmoothingEnabled=true;
        const paint=(kind,x,y,w,h,angle,alpha,blend="source-over")=>{
          if(alpha<=.005||w<=0||h<=0)return;
          c.save();c.translate(x,y);c.rotate(angle);c.globalCompositeOperation=blend;c.globalAlpha=sat(alpha);
          c.drawImage(atlas(kind),-w*.5,-h*.5,w,h);c.restore();
        };
        const axial=(kind,d,w,h,alpha,blend,offset=0,angle=direction)=>paint(kind,ux*d-uy*offset,uy*d+ux*offset,w,h,angle,alpha,blend);
        const spray=(kind,num,lag,dur,angle,spread,speed,gravity,size,blend="source-over",ox=0,oy=0,inward=false)=>{
          for(let i=0;i<num;i++){
            const delay=lag+seeded(i,2)*65;if(a<delay)continue;
            const t=age(delay,dur), op=fade(delay,dur);if(op<=.005)continue;
            const th=angle+(seeded(i,4)-.5)*spread, dist=(.35+.65*seeded(i,6))*speed*(inward?(1-t):1-(1-t)**2);
            const s=size*(.48+.78*seeded(i,8))*(1-.37*t);
            paint(kind,ox+Math.cos(th)*dist,oy+Math.sin(th)*dist+gravity*t*t,s*1.65,s,th+t*(seeded(i,9)-.5)*2,op*.93,blend);
          }
        };
        const slash=(kind,ang,w,h,op,blend,dx=0,dy=0)=>paint(kind,dx,dy,w,h,ang,op,blend);

        const cloud=(kind,x,y,w,h,angle,alpha,blend="source-over",v=0)=>{
          if(alpha<=.008||w<=0||h<=0)return;
          const img=volume(kind,v);if(!img)return;
          c.save();c.translate(x,y);c.rotate(angle);c.globalCompositeOperation=blend;c.globalAlpha=sat(alpha);
          c.drawImage(img,-w/2,-h/2,w,h);c.restore();
        };
        const burst=(kind,lag,dur,angle=0,scale=1,blend="lighter",x=0,y=0,v=0)=>{
          const t=grow(lag,dur);cloud(kind,x,y,scale*(.42+1.34*t),scale*(.37+1.02*t),angle,fade(lag,dur),blend,v);
        };
        const air=(kind,n,lag,dur,spread,speed,gravity,scale,blend="source-over",ox=0,oy=0,inward=false)=>{
          for(let i=0;i<n;i++){
            const delay=lag+seeded(i,18)*62;if(a<delay)continue;
            const t=age(delay,dur),op=fade(delay,dur);if(op<.008)continue;
            const theta=direction+(seeded(i,19)-.5)*spread,dist=(.32+.68*seeded(i,20))*speed*(inward?1-t:1-(1-t)**2);
            const w=scale*(.6+seeded(i,21))*(.7+.4*t);
            cloud(kind,ox+Math.cos(theta)*dist,oy+Math.sin(theta)*dist+gravity*t*t,w*1.55,w,theta+t*.8,op*.72,blend,i%2);
          }
        };
        const shot=e.id==="magicbullet"&&e.special;
        if(ms<0){
          const p=sat((ms+125)/125);
          if(shot){const travel=sat((ms+100)/100);if(travel>0)cloud("gunfire",sx*(1-travel),sy*(1-travel),1.85,.62,direction,p,"lighter");}
          else if(e.id==="astrape"&&e.special)cloud("thunder",sx*(1-p),sy*(1-p),2.15,.84,direction,p,"lighter");
          else if(e.id==="claiomh")cloud("daylight",-.4*(1-p),-.16,1.45,.94,style,p*.72,"lighter");
          else if(e.id==="gyeongui"&&e.special){c.save();c.globalAlpha=p*.85;c.fillStyle="#e4e5d8";c.font="bold .68px serif";c.textAlign="center";c.textBaseline="middle";c.fillText("敬",-.78,-.46);c.restore();}
          return true;
        }
        switch(e.id){
          case "dainsleif":{
            const q=grow(0,220);
            cloud("gore",.13*q,-.11,3.55+q,2.5+q*.4,style,fade(0,450));
            cloud("gore",.36*q,.2,2.65,2.10,style+.48,fade(32,470)*.85,"source-over",1);
            paint("blood",-.1,.04,3.1,1.35,style,fade(0,230));
            paint("steel",0,0,3.45,.36,style,fade(0,100)*.78,"lighter");
            spray("droplet",32,8,670,style+.4,4.6,2.1,.98,.18);
            air("gore",9,35,490,4.3,1.3,.55,.32);
            if(e.special){air("gore",14,155,570,6.28,1.65,-.08,.41,"source-over",sx*.22,sy*.22,true);spray("droplet",20,175,520,0,6.28,1.85,-.1,.16,"source-over",sx*.22,sy*.22,true);}
            break;
          }
          case "magicbullet":{
            if(!shot){
              burst("bruise",0,320,direction,1.85,"source-over");
              burst("bruise",0,150,direction,1.45,"lighter",0,0,1);
              paint("steel",.07,0,1.45,.52,direction,fade(0,95),"lighter");
              air("bruise",9,15,530,2.6,1.45,.60,.32);
              spray("stone",12,18,500,direction,2.8,1.6,.9,.13);break;
            }
            const len=Math.min(6,Math.hypot(sx,sy)+1.1);
            cloud("gunfire",sx*.49,sy*.49,len,.94,direction,fade(0,170),"lighter");
            cloud("gunfire",sx,sy,1.1,.86,direction,fade(0,140),"lighter",1);
            cloud("gunfire",.70,.05,2.9,1.37,direction,fade(0,295),"lighter",1);
            burst("gunfire",0,310,direction,2.1,"lighter");
            for(let i=0;i<7;i++){const lag=i*32,t=grow(lag,610);cloud("bruise",ux*(.2+i*.23+t*.6),uy*(.2+i*.23+t*.6)-.18*t,.64+t*.85,.64+t*.68,i*.52,fade(lag,680)*.8,"source-over",i%2);}
            air("gunfire",12,8,410,1.5,2.25,.1,.18,"lighter");spray("ion",14,18,400,direction,2.1,1.95,.12,.11,"lighter");break;
          }
          case "astrape":{
            const q=grow(0,235);
            cloud("thunder",e.special?sx*.45:-.35,e.special?sy*.45:0,e.special?Math.min(5.8,Math.hypot(sx,sy)+1.25):2.55,1.13,direction,fade(0,210),"lighter");
            burst("thunder",0,280,-1.25,1.9,"lighter",0,-.13,1);
            for(let i=0;i<6;i++){const lag=i*23,th=direction+(i-2.5)*.69;cloud("thunder",Math.cos(th)*(.3+q*.36),Math.sin(th)*(.3+q*.36),1.95,.78,th,fade(lag,240)*.78,"lighter",i%2);}
            paint("ion",0,0,1.8+q,1.75+q,0,fade(0,340)*.76,"lighter");air("thunder",10,20,475,5.8,1.7,-.25,.21,"lighter");
            if(e.special&&a>=175&&a<435){const t=age(175,260);cloud("thunder",sx*t,sy*t,1.76,.69,direction+PI,fade(175,260),"lighter",1);}break;
          }
          case "gyeongui":{
            const q=grow(0,300);
            cloud("sumi",.12,-.09,3.65+.42*q,2.5,style,fade(0,470));
            cloud("sumi",-.16,.17,2.85,1.26,style-.13,fade(35,420)*.83,"source-over",1);
            paint("steel",0,0,3.62,.60,style,fade(0,155),"lighter");
            air("sumi",13,20,520,3.7,1.6,.36,.29);spray("ink",12,35,570,style,3.3,1.75,.30,.21);
            if(e.special){const t=grow(75,320),op=fade(75,630);cloud("sumi",.15,.13,3.45,1.8,style-.24,op*.8,"source-over",1);c.save();c.globalAlpha=op;c.fillStyle="#e4e8d9";c.font="bold .83px serif";c.textAlign="center";c.textBaseline="middle";c.fillText("義",.44+.17*t,.04+.30*t);c.restore();}break;
          }
          case "ruyi":{
            const q=grow(0,270),ang=["down","smash"].includes(e.style)?.75:.30;
            burst("earth",0,360,ang,2.25,"source-over",.05,.05);burst("earth",0,155,ang,1.55,"lighter",0,0,1);
            paint("pressure",.05,ground,1.1+3.4*q,.47+.81*q,0,fade(15,420)*.95,"lighter");
            for(let i=0;i<7;i++){const lag=25+i*15,t=grow(lag,620);cloud("earth",(i-3)*.56*t,ground-.20*t,.72+t*.86,.45+.60*t,i*.38,fade(lag,690)*.82,"source-over",i%2);}
            spray("stone",27,8,690,-1.5,3,2.05,1.55,.23,"source-over",0,ground*.66);
            if(e.special){burst("earth",115,385,0,2.65,"source-over",.1,ground,1);paint("pressure",.05,ground,1.4+3.5*grow(125,310),.67,0,fade(125,550),"lighter");spray("stone",12,130,610,-1.5,2.9,2.35,1.4,.25,"source-over",0,ground);}break;
          }
          case "claiomh":{
            const q=grow(0,240);
            cloud("daylight",.03,-.05,3.75+q,2.8+q*.45,style,fade(0,315),"lighter");
            cloud("daylight",.05,.05,3.1,2,style+.53,fade(28,275)*.78,"lighter",1);
            paint("sun",0,-.08,3.95,1.04,style,fade(0,165),"lighter");paint("steel",0,0,4.05,.50,style,fade(0,100),"lighter");
            air("daylight",13,15,480,4.3,2.1,-.15,.25,"lighter");
            if(e.special){burst("daylight",90,420,style,3,"lighter",.1,-.05,1);air("daylight",10,155,520,6.28,2.5,-.08,.32,"lighter");}break;
          }
          case "drepanon":{
            const q=grow(0,280);
            cloud("growth",.02,-.12,3.75+.45*q,2.8,style+.50,fade(0,420),"lighter");
            paint("harvest",0,-.08,3.35,2.05,style+.55,fade(0,270),"lighter");paint("steel",0,0,3.1,.46,style+.49,fade(0,120),"lighter");
            air("growth",15,30,660,4.7,1.9,.23,.32,"lighter");spray("leaf",23,33,690,style+.5,4.4,1.9,.51,.29);
            for(let i=0;i<10;i++){const lag=90+i*19,t=grow(lag,350),xx=(i-4.5)*.28;if(a<lag)continue;paint("stalk",xx,ground-.57*t,.23+.12*t,.06+1.4*t,(i-4.5)*.08,fade(lag,730));cloud("growth",xx,ground-.38*t,.63,.72*t,0,fade(lag,580)*.55,"lighter",i%2);}
            if(e.special){air("growth",14,180,550,6.28,1.7,-.14,.31,"lighter",sx*.28,sy*.28,true);burst("growth",340,360,0,1.25,"lighter",sx*.28,sy*.28,1);}break;
          }
        }
        return true;
      }finally{c.restore();}
    }
    return Object.freeze({has:id=>ids.has(id),draw});
  })();

  function draw(c,e,ms){
    if(PaintedRelicFX.has(e.id))return PaintedRelicFX.draw(c,e,ms);
    if(!has(e.id)||!Number.isFinite(ms)||ms<(e.id==="gungnir"?-325:-160)||ms>880)return false;
    const mesh=geometry(e,ms);
    let emergency=false;
    c.save();
    try{
      c.translate(e.x,e.y);c.scale(mesh.face*mesh.R,mesh.R);c.globalAlpha=1;
      const g=getGPU();
      if(g){
        try{
          drawGPU(c,g,e,ms,mesh);
          if(e.id==="gyeongui"&&ms>=0){c.globalAlpha=Math.pow(1-clamp(ms/650),1.5)*.7;c.fillStyle=palette[e.id][1];c.font=".22px serif";c.textAlign="center";c.fillText("敬",-.5,-.54);c.fillText("義",.5,.5);}
          return true;
        }catch(err){gpu=null;attempted=true;if(typeof console!=="undefined")console.warn("Relic VFX GPU draw failed; using mesh fallback.",err);}
      }
      drawSoftware(c,e,mesh,ms);
      return true;
    }catch(err){emergency=true;}
    finally{c.restore();}
    return emergency ? drawLegacy(c,e,ms) : false;
  }
  return Object.freeze({has,draw});
})();
;
// impact-material-preview.js
/* The atlas holds luminance in alpha. All four tiles share one draw call.
   Positions are local to the point of contact so no full-screen GPU pass is needed. */
const ImpactMaterial=(()=>{
  const atlas=new Image();
  atlas.src="/spr/weapon-impact-atlas.webp";
  const relicAtlas=new Image();relicAtlas.src="/spr/relic-impact-originals.webp";
  const size=256, span=3.4;
  const surface=document.createElement("canvas");
  surface.width=surface.height=size;
  const maxLayers=20, stride=8, vertices=new Float32Array(maxLayers*6*stride);
  const corners=[[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]];
  const tinted=new Map();
  let gpu,attempted=false;
  surface.addEventListener("webglcontextlost",e=>{e.preventDefault();gpu=null;});
  surface.addEventListener("webglcontextrestored",()=>{attempted=false;});
  function init(){
    if(attempted)return gpu;
    attempted=true;
    const gl=surface.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});
    if(!gl)return null;
    const program=gl.createProgram();
    for(const [type,src] of [
      [gl.VERTEX_SHADER,`#version 300 es
      layout(location=0) in vec2 point;layout(location=1) in vec2 local;
      layout(location=2) in vec4 material;out vec2 uv;flat out vec4 brush;
      void main(){uv=local;brush=material;gl_Position=vec4(point*vec2(1.,-1.),0.,1.);}`],
      [gl.FRAGMENT_SHADER,`#version 300 es
      precision highp float;uniform sampler2D atlas;uniform bool original;uniform vec3 tint;uniform float age;
      in vec2 uv;flat in vec4 brush;out vec4 outColor;
      void main(){
        vec2 p=uv;
        float flow=sin(uv.y*16.+2.*sin(uv.x*10.-age*6.)-age*8.+brush.w);
        p.x+=flow*.024*(.2+age);
        p.y+=sin(uv.x*18.+age*5.+brush.w)*.011;
        if(original){
          float index=brush.x;
          vec2 cell=vec2(mod(index,4.),floor(index*.25));
          vec4 art=texture(atlas,(cell+clamp(p,.005,.995))*.25);
          float alpha=art.a*brush.y*smoothstep(.006+age*.045,.15,art.a);
          outColor=vec4(art.rgb*alpha,alpha);return;
        }
        vec2 cell=vec2(mod(brush.x,2.),floor(brush.x*.5));
        float mask=texture(atlas,(cell+clamp(p,.004,.996))*.5).a;
        float density=smoothstep(.018+age*.07,.80,mask)*brush.y;
        vec3 ink=mix(tint*.77,tint,mask);
        ink=mix(ink,vec3(1.,.96,.87),smoothstep(.52,.98,mask)*brush.z);
        outColor=vec4(ink*density,density);
      }`]
    ]){
      const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(sh));return null;}
      gl.attachShader(program,sh);gl.deleteShader(sh);
    }
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
    gl.useProgram(program);
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,vertices.byteLength,gl.DYNAMIC_DRAW);
    for(const [i,n,off] of [[0,2,0],[1,2,2],[2,4,4]]){
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride*4,off*4);
    }
    const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0,0,0,0);
    return gpu={gl,tex,original:gl.getUniformLocation(program,"original"),age:gl.getUniformLocation(program,"age"),tint:gl.getUniformLocation(program,"tint")};
  }
  function colored(color){
    if(!tinted.has(color)){
      const cv=document.createElement("canvas");cv.width=cv.height=atlas.width;
      const ctx=cv.getContext("2d");ctx.drawImage(atlas,0,0);ctx.globalCompositeOperation="source-in";ctx.fillStyle=color;ctx.fillRect(0,0,cv.width,cv.height);
      tinted.set(color,cv);
    }
    return tinted.get(color);
  }
  function draw(c,x,y,r,face,t,color,layers,original=false){
    if(original && !relicAtlas.naturalWidth)return;
    if(!atlas.complete||!atlas.naturalWidth||!layers.length)return;
    const g=init();
    c.save();c.translate(x,y);c.scale(face*r,r);c.globalCompositeOperation="lighter";
    if(g){
      let n=0;
      for(const [tile,cx,cy,w,h,a,opacity,hot=0] of layers){
        const co=Math.cos(a),si=Math.sin(a);
        for(const [u,v] of corners){
          const dx=(u-.5)*w,dy=(v-.5)*h;
          vertices.set([(cx+co*dx-si*dy)*2/span,(cy+si*dx+co*dy)*2/span,u,v,tile,opacity,hot,tile+a],n);n+=stride;
        }
      }
      const {gl}=g,col=parseInt(color.slice(1),16);
      if(original && !g.relicTex){
        g.relicTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,g.relicTex);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,relicAtlas);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      }
      gl.bindTexture(gl.TEXTURE_2D,original?g.relicTex:g.tex);gl.uniform1i(g.original,original?1:0);
      gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferSubData(gl.ARRAY_BUFFER,0,vertices,0,n);
      gl.uniform3f(g.tint,(col>>16)/255,(col>>8&255)/255,(col&255)/255);gl.uniform1f(g.age,t);
      gl.drawArrays(gl.TRIANGLES,0,n/stride);c.drawImage(surface,-span/2,-span/2,span,span);
    }else{
      const cv=original?relicAtlas:colored(color),cols=original?4:2,cell=cv.width/cols;
      for(const [tile,cx,cy,w,h,a,opacity] of layers){
        c.save();c.translate(cx,cy);c.rotate(a);c.globalAlpha*=opacity;
        c.drawImage(cv,tile%cols*cell,Math.floor(tile/cols)*cell,cell,cell,-w/2,-h/2,w,h);c.restore();
      }
    }
    c.restore();
  }
  return {draw};
})();
;
// relic-motion-preview.js
/* Each beat records torso lean/drop/advance, wrist pitch/roll and contact engagement. */
const RelicMotion=(()=>{
  const swordRest=[.03,.01,0,-2.33,.24,0];
  const lanceRest=[-.04,.025,-.02,.28,.32,0];
  const tracks={
    laevateinn:{
      // Wind up behind the shoulder, cross the target quickly, then return by the shortest route.
      normal:[
        [0,...swordRest],
        [.42,-.15,.06,-.08,-2.94,.46,0],
        [1,-.29,.11,-.15,-3.65,.65,0],
        [1.38,.13,.12,.04,-2.28,.15,.30],
        [1.78,.53,.19,.16,-.72,-.32,.82],
        [2,.60,.20,.19,-.22,-.24,1],
        [2.22,.43,.16,.12,-.05,.10,.56],
        [2.65,.13,.06,.03,-1.44,.28,.10],
        [3,...swordRest]
      ],
      vertical:[
        [0,...swordRest],
        [.55,-.19,.06,-.10,-3.79,.42,0],
        [1,-.26,.09,-.13,-4.62,.54,0],
        [1.35,.11,.12,.05,-5.38,.19,.32],
        [1.80,.55,.22,.16,-6.72,-.21,.88],
        [2,.63,.24,.19,-7.21,-.25,1],
        [2.23,.39,.18,.10,-7.38,-.05,.54],
        [2.65,.12,.06,.02,-8.08,.25,.08],
        [3,...swordRest.slice(0,3),swordRest[3]-Math.PI*2,.24,0]
      ],
      clash:[
        [0,...swordRest],
        [.8,-.12,.12,-.06,-3.71,.53,0],
        [1.65,.28,.22,.08,-4.85,.25,.55],
        [2,.36,.23,.08,-5.21,-.27,.86],
        [2.35,-.12,.20,-.03,-4.76,.28,.35],
        [3,...swordRest]
      ],
      special:[
        [0,...swordRest],
        [.33,-.14,.09,-.10,-3.59,.76,0],
        [.65,.31,.17,.08,-6.01,-.20,.20],
        [.86,-.16,.26,-.14,-3.19,.42,0],
        [1,.06,.32,-.14,-.14,.30,0],
        [1.30,.39,.30,.00,-.09,.27,.10],
        [1.80,.94,.29,.26,.03,-.08,.86],
        [2,1.00,.27,.31,.035,-.13,1],
        [2.38,.83,.25,.24,.04,-.13,1],
        [2.68,.23,.14,.04,-.65,.35,.27],
        [3,...swordRest]
      ]
    },
    gungnir:{
      normal:[
        [0,...lanceRest],[.58,-.12,.06,-.07,.16,.31,0],[1,-.20,.11,-.11,.10,.27,0],
        [1.60,.18,.12,.08,.02,.11,.58],[2,.35,.16,.15,-.03,.06,1],[2.28,.23,.11,.08,-.03,.12,.75],[3,...lanceRest]
      ],
      plant:[
        [0,...lanceRest],[.55,-.14,.08,-.07,-.62,.42,0],[1,-.22,.12,-.12,-.46,.35,0],
        [1.7,.29,.19,.12,.06,.09,.70],[2,.52,.23,.20,.13,.05,1],[2.43,.42,.19,.15,.12,.08,.95],[3,...lanceRest]
      ],
      clash:[
        [0,...lanceRest],
        [.75,-.13,.10,-.08,-.56,-.4,0],
        [1.6,.20,.22,.10,1.22,.32,.48],
        [2,.31,.21,.12,1.00,.12,.85],
        [2.4,-.10,.17,-.07,1.37,.45,.25],
        [3,...lanceRest]
      ],
      // Only the throwing arm animates; the root and torso remain at their guard.
      special:[
        [0,...lanceRest],
        [.42,...lanceRest.slice(0,3),-1.12,.23,0],
        [.82,...lanceRest.slice(0,3),-.62,.12,0],
        [1,...lanceRest.slice(0,3),-.18,.10,0],
        [1.42,...lanceRest.slice(0,3),-.06,.08,.35],
        [2,...lanceRest.slice(0,3),.02,.08,1],
        [2.36,...lanceRest.slice(0,3),.02,.08,1],
        [2.76,...lanceRest.slice(0,3),.16,.20,.25],
        [3,...lanceRest]
      ]
    }
  };
  function sample(id,atk){
    const mode=atk?.clash?"clash":(atk?.special || id==="gungnir"&&atk?.gungnirMove==="throw")?"special":id==="gungnir"&&atk?.gungnirMove==="plant"?"plant":"normal";
    const vertical=id==="laevateinn" && mode==="normal" && ["down","smash","diag","up"].includes(atk?.style);
    const rows=tracks[id]?.[vertical?"vertical":mode];if(!rows)return null;
    const p=Math.max(0,Math.min(3,atk?.ph||0));
    let j=1;while(j<rows.length-1 && rows[j][0]<p)j++;
    const a=rows[j-1],b=rows[j],u=(p-a[0])/(b[0]-a[0]),s=u*u*(3-2*u);
    const [lean,drop,shift,angle,roll,pin]=a.slice(1).map((v,k)=>v+(b[k+1]-v)*s);
    const sword=id==="laevateinn", resting=p<=.001||p>=2.999;
    let rig="blade",style="horiz",phase=p<=2?p:2*(3-p);
    if(sword && resting){style="up";phase=2;}
    else if(mode==="special" && (!sword||p>.82 && p<2.8)){rig="rapier";style="thrust";phase=!sword?(p<1?p:p<=2?p:2*(3-p)):(p<1?1:p<=2?1+(p-1):2*(3-p));}
    else if(sword && mode==="normal"){style=vertical?"down":"horiz";phase=p<=2?p:2*(3-p);}
    else if(sword){style=mode==="clash"?"up":"diag";phase=p<1?2*(1-p):p<=2?2*(p-1):2;}
    else if(mode==="clash")style="up";
    else {rig="rapier";style="thrust";phase=p<=2?p:2*(3-p);}
    return {mode,p,rig,style,phase,lean:lean*.76,drop:drop*.26,shift:shift*.48,angle,roll,pin};
  }
  // Wind-up, drive, hold and recovery in milliseconds, shared by battle and the preview panel.
  const signatures={laevateinn:[410,105,140,235],gungnir:[325,76,95,295]};
  // Launch during the drive, embed at contact, then return to the moving grip.
  function flight(age){if(!Number.isFinite(age)||age<=-76||age>=285)return 0;
    if(age<0)return (age+76)/76;if(age<95)return 1;
    return 1-(age-95)/190;
  }
  const isThrow=atk=>!!atk&&(atk.special||["throw","signature"].includes(atk.gungnirMove));
  const timing=(id,move)=>id==="gungnir"&&move==="pierce"?[160,85,70,275]:id==="gungnir"&&move==="plant"?[220,95,155,300]:id==="gungnir"&&move==="throw"?[145,76,95,295]:signatures[id];
  return {sample,flight,timing,isThrow};
})();
;
// relic-impact-preview.js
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
;
// regalia-preview.js
const REGALIA={"mesh":{"regalia_double_0":["atelier-0-1",0,318912],"regalia_double_1":["atelier-1-1",0,446096],"regalia_double_2":["atelier-2-1",0,360724],"regalia_double_3":["atelier-3-1",0,214364],"regalia_double_4":["atelier-4-1",0,298400],"regalia_hwando_0":["atelier-5-2",0,105416],"regalia_hwando_1":["atelier-6-2",0,124052],"regalia_hwando_2":["atelier-7-2",0,91716],"regalia_hwando_3":["atelier-8-2",0,147584],"regalia_hwando_4":["atelier-9-2",0,134912],"regalia_katana_0":["regalia-katana-1",0,125344],"regalia_katana_1":["regalia-katana-1",125344,103024],"regalia_katana_2":["regalia-katana-1",228368,149560],"regalia_katana_3":["regalia-katana-1",377928,208688],"regalia_katana_4":["regalia-katana-1",586616,104728],"regalia_dagger_0":["regalia-dagger-1",0,126000],"regalia_dagger_1":["regalia-dagger-1",126000,88680],"regalia_dagger_2":["regalia-dagger-1",214680,123744],"regalia_dagger_3":["regalia-dagger-1",338424,150944],"regalia_dagger_4":["regalia-dagger-1",489368,90780],"regalia_rapier_0":["regalia-rapier-1",0,127312],"regalia_rapier_1":["regalia-rapier-1",127312,103844],"regalia_rapier_2":["regalia-rapier-1",231156,152832],"regalia_rapier_3":["regalia-rapier-1",383988,209604],"regalia_rapier_4":["regalia-rapier-1",593592,105948]},"packs":{"regalia-katana-1":[512,451],"regalia-dagger-1":[512,378],"regalia-rapier-1":[512,456],"atelier-0-1":[512,208],"atelier-1-1":[512,291],"atelier-2-1":[512,235],"atelier-4-1":[512,195],"atelier-3-1":[512,140],"atelier-5-2":[512,69],"atelier-6-2":[512,81],"atelier-7-2":[512,60],"atelier-8-2":[512,97],"atelier-9-2":[512,88]}};
;
// ego-forms-preview.js
const EGO_FORMS={"relics":{},"mesh":{"bloom_double":["ego-forms-v5",0,88560],"bloom_hwando":["ego-forms-v5",88560,99720],"bloom_katana":["ego-forms-v5",188280,99772],"bloom_dagger":["ego-forms-v5",288052,64592],"bloom_rapier":["ego-forms-v5",352644,105700],"bloom_labrys":["ego-forms-v5",458344,104924],"bloom_axe":["ego-forms-v5",563268,89776],"bloom_poleaxe":["ego-forms-v5",653044,94436],"bloom_short":["ego-forms-v5",747480,159052],"bloom_pike":["ego-forms-v5",906532,148484],"bloom_lance":["ego-forms-v5",1055016,80308],"bloom_moon":["ego-forms-v5",1135324,165268],"bloom_whip":["ego-forms-v5",1300592,81480],"bloom_chain":["ego-forms-v5",1382072,243260],"bloom_club":["ego-forms-v5",1625332,98680],"bloom_cane":["ego-forms-v5",1724012,181680],"bloom_mace":["ego-forms-v5",1905692,46744],"bloom_tonfa":["ego-forms-v5",1952436,34404],"bloom_pistol":["ego-forms-v5",1986840,39888],"bloom_rifle":["ego-forms-v5",2026728,64548],"bloom_bolt":["ego-forms-v5",2091276,65972],"bloom_fan":["ego-forms-v5",2157248,79380],"bloom_branch":["ego-forms-v5",2236628,172440],"bloom_lantern":["ego-forms-v5",2409068,78060]},"packs":{"ego-forms-v5":[512,1620]}};
;
// ego-motifs-preview.js
const EGO_MOTIFS={"mesh":{"memory_shelter":["ego-motifs-v1",0,49120],"memory_watch":["ego-motifs-v1",49120,81476],"memory_thorn":["ego-motifs-v1",130596,49088],"memory_wake":["ego-motifs-v1",179684,55596],"memory_vigil":["ego-motifs-v1",235280,190356],"memory_mend":["ego-motifs-v1",425636,104212]},"packs":{"ego-motifs-v1":[512,345]},"relics":{}};
;
// ego-atelier-preview.js
// Separate from the weapon classifier. Neighbour regression on authored design
// examples predicts three components independently, then fits them to the rig.
const EgoAtelier=(()=>{
  const keys=["hunt","kill","solo","escort","abno","spare","search","heavy","crew","fail","grief","chase","rescue","managed"];
  const examples=[
    // history, distal profile, guard, grip end
    [{hunt:9,kill:6},1,1,0],[{hunt:5,solo:7},2,1,1],[{kill:9},1,0,3],
    [{kill:6,heavy:4},1,2,0],[{solo:8,chase:4},2,0,1],[{hunt:4,crew:8},0,2,2],
    [{escort:9,crew:6},0,2,0],[{spare:7,escort:3},3,3,2],[{escort:6,heavy:6},1,2,3],
    [{crew:8},0,2,2],[{spare:6},3,3,1],[{fail:5,crew:5},1,2,2],
    [{managed:7},3,0,1],[{abno:8},3,1,2],[{rescue:6,escort:5},0,3,2],
    [{managed:4,search:7},2,3,1],[{spare:4,abno:7},3,3,0],[{rescue:6},0,3,3],
    [{search:9},2,0,1],[{search:6,chase:6},2,1,1],[{chase:9},2,1,3],
    [{chase:4,kill:8},1,1,3],[{search:8,crew:5},2,2,2],[{search:6,solo:7},2,0,0],
    [{heavy:8},1,2,3],[{fail:5,heavy:5},1,0,3],[{grief:5},3,3,2],
    [{grief:6,solo:7},2,3,2],[{grief:6,kill:7},1,1,2],[{rescue:5,heavy:7},0,2,3]
  ];
  // Count recoveries only after an actual setback, once per completed contract.
  function record(f,success,precision){
    if(f.ego)return;
    const w=f.selfHistory??={returns:0,afterLoss:0};
    if(!success){w.waiting=true;return}
    if(precision){f.life??={};f.life.precision=(f.life.precision||0)+1}
    if(w.waiting){w.returns++;w.waiting=false}
    if(f.precious?.lost)w.afterLoss++;
  }
  function purpose(f){
    const l=f.life||{},w=f.selfHistory||{},p=f.precious;
    const [kind,count]=Object.entries(f.wuse||{}).filter(([k,n])=>k!=="none"&&n>0).sort(([a,x],[b,y])=>y-x||a.localeCompare(b))[0]||["",0];
    const precision=l.precision||0, search=l.search||0;
    const recovery=(w.returns||0)+(p?.lost?w.afterLoss||0:0);
    const stage=p?.lost?(recovery>=3&&p.afterSeen?3:recovery?2:1):w.returns?2:p?.beforeSeen?1:0;
    const drives=[
      search+precision*1.4+(p?.kind==="목표"?2:0),
      (l.escort||0)+(l.rescue||0)*2+(p?.kind==="사람"?2:0),
      (l.solo||0)+(l.chase||0)+(p?.kind==="물건"?2:0),
      recovery*2+(l.managed||0)+(p?.kind==="약속"?2:0)
    ];
    // In a tie, the attachment provides the motive. Recovery changes what
    // the owner chooses to do with it, even when their best skill is unchanged.
    if(stage===3)drives[3]+=Math.max(...drives)*.6;
    const aim=drives.some(Boolean)?drives.indexOf(Math.max(...drives)):2;
    const desire=stage===3?["놓친 단서를 다시 찾을 때까지, 나는 멈추지 않겠다.","잃은 사람의 빈자리까지 내가 지키겠다.","남겨진 내 삶은 내가 결정한다.","다시 살기로 한 건 내 선택이다."][aim]:["내가 본 진실은 내가 증명하겠다.","누구를 지킬지는 내가 정한다.","누구의 명령도 없이 내 길을 고르겠다.","내게도 다시 시작할 권리가 있다."][aim];
    const memory=p?.lost?["","상실을 마주하는 중","상실 뒤 다시 의뢰를 완수함","상실을 돌아보고 내 길을 다시 선택함"][stage]:
      (p?.kind?"간직한 "+p.kind+(p.beforeSeen?"에 대한 회상":""):"간직한 것 미지정")+(w.returns?" · 실패 뒤 재도전 성공 "+w.returns+"회":"");
    // Quantized dimensions travel with the save. No free text goes to the smith.
    const grade=Math.min(99,Math.round(20*Math.log1p(count)));
    const sight=Math.round(99*precision/(1+precision+search));
    const reach=Math.min(99,Math.round(17*Math.log1p(search)));
    const family=["blade","long","twin","great","blunt","staff","fist","tool","spear","lance","rapier","gun"].indexOf(kind)+1;
    return {kind,count,memory,desire,stage,aim,precision,search,seal:[stage,aim,family,grade,sight,reach].join("-")};
  }
  function reasoning(w){
    if(!w)return "";
    const title=typeof WEAPON_KINDS!=="undefined"&&WEAPON_KINDS[w.kind]?.n||w.kind;
    return (w.count?"주무기 "+title+" "+w.count+"회":"주무기 미정")+" · "+w.memory+" · “"+w.desire+"” · ";
  }
  function unit(v){
    const n=Math.hypot(...v)||1;
    return v.map(x=>x/n);
  }
  const training=examples.map(([life,...labels])=>[unit(keys.map(k=>life[k]||0)),labels]);
  const names=[
    ["곧은 윤곽","톱니 윤곽","긴 쐐기","잎맥 곡선"],
    ["좁은 가드","앞으로 굽은 가드","넓은 가드","뒤로 젖힌 가드"],
    ["기본 마감","궤도 고리","두 갈래 매듭","세 갈래 촉"]
  ];
  function infer(f,d){
    const past=keys.map(k=>Math.max(0,Number(f.life?.[k])||0));
    past[6]+=f.life?.precision||0;
    const v=unit(past.map((x,i)=>Math.log1p(x)+Math.log1p(Math.max(0,x-(d.first?.[i]??x)))+1.45*Math.log1p(Math.max(0,d.recent?.[i]||0))));
    const near=training.map(([u,labels])=>({labels,w:Math.exp(10*u.reduce((a,x,i)=>a+x*v[i],0))})).sort((a,b)=>b.w-a.w).slice(0,7);
    const scores=names.map(()=>[0,0,0,0]);
    for(const {labels,w} of near)labels.forEach((x,j)=>scores[j][x]+=w);
    // A personal attachment biases one decision, without overriding the
    // weapon class, factual survivor gate or the player's chosen name.
    const memory=f.precious;
    const bias=near.reduce((total,k)=>total+k.w,0);
    if(memory?.lost){scores[1][3]+=1.04*bias;scores[2][2]+=.69*bias}
    else if(memory?.kind==="사람")scores[1][2]+=.72*bias;
    else if(memory?.kind==="물건")scores[2][1]+=.76*bias;
    else if(memory?.kind==="약속")scores[2][2]+=.88*bias;
    else if(memory?.kind==="목표")scores[0][2]+=.78*bias;
    const w=purpose(f);
    if(w.precision)scores[0][2]+=bias*w.precision/(3+w.precision);
    if(w.stage>=2)scores[2][w.stage===3?1:2]+=bias*1.1;
    const parts=scores.map(a=>a.indexOf(Math.max(...a)));
    if(!past.some(Boolean)&&!memory)parts.fill(0);
    const intensity=Math.min(9,Math.floor(Math.log2(1+past.reduce((a,b)=>a+b,0))));
    return parts.join("")+intensity;
  }
  function resolve(f,theme){
    const memory=f.precious;
    if(memory?.lost)return "잃어버린 자리를 비워 둔다. 그 빈틈까지 안고 싸운다.";
    if(theme===1)return "그 사무소에서 돌아온 건 나뿐이다. 떠난 이들의 몫도 기억하겠다.";
    if(memory?.kind==="약속")return "돌아가서 지켜야 할 약속이 있다. 매듭을 풀지 않겠다.";
    if(memory?.kind==="물건")return "닳아 버려도 손에서 놓지 않겠다.";
    if(memory?.kind==="사람"&&theme===3)return "그 사람이 집에 닿을 때까지 내가 문을 지킨다.";
    if(memory?.kind==="목표")return "멀어져도 끝이 보이는 한, 곧장 나아간다.";
    return ["뒤쫓던 것이 다시는 돌아오지 못하게 하겠다.","돌아오지 못한 이들을 기억하겠다.",
      "상처가 남아도 다시 살아가게 하겠다.","내 뒤로는 아무도 들이지 않겠다.","놓친 단서를 끝까지 따라가겠다."][theme];
  }
  function describe(code,body){
    if(!/^[0-3]{3}[0-9]$/.test(code))return "";
    if(body==="hwando")return [["고른 날폭","끝에 실린 무게","가늘고 긴 칼끝","배가 둥근 날"][+code[0]],["좁은 날밑","앞으로 기운 날밑","넓은 날밑","손쪽으로 기운 날밑"][+code[1]]].join(" · ");
    if(!["double","hwando","katana","dagger","rapier"].includes(body)){
      return ["기본 길이","강조된 기복","길게 뻗은 끝","굽은 윤곽"][+code[0]]+" · "+["좁은 폭","앞쪽 굴곡","넓은 폭","뒤쪽 굴곡"][+code[1]];
    }
    return names.map((n,i)=>n[+code[i]]).join(" · ");
  }
  // The dedicated Sculta process only receives dimensioned modelling commands.
  // The base mesh stays drawable while the structural blade collar is milled.
  const fittings=new Map();
  let worker,idle;
  function mill(seal,ready){
    const [stage,aim,family,grade,sight,reach]=seal;
    const id=seal.join("-");
    if(fittings.has(id))return fittings.get(id);
    if(typeof Worker==="undefined")return null;
    if(fittings.size>=32)fittings.delete(fittings.keys().next().value);
    fittings.set(id,null);
    try{
      if(!worker){
        worker=new Worker("/sculta-preview/smith.mjs",{type:"module"});
        worker.onmessage=({data})=>{
          if(data.error){console.warn("Sculta",data.error);return}
          if(!fittings.has(data.id))return;
          fittings.set(data.id,data.bytes);
          ready(data.id);
        };
        worker.onerror=()=>{worker?.terminate();worker=null};
      }
      clearTimeout(idle);
      idle=setTimeout(()=>{worker?.terminate();worker=null},45000);
      // Generate a fitted compression sleeve around the tang, never a pendant.
      const facets=12+2*(family%4);
      const height=(.45+grade*.003+reach*.001).toFixed(3);
      const bevel=(.055+.012*stage+.0002*sight).toFixed(3);
      const code="sleeve = cyl(1,"+height+",segs="+facets+') | bevel("all",'+bevel+') | cut(cyl(.73,2,segs=12))';
      worker.postMessage({id,code});
    }catch(e){console.warn("Sculta",e)}
    return null;
  }
  function build(D,body,code,seal="",ready=()=>{}){
    const dimensions=/^[0-3]-[0-3]-(?:[0-9]|1[0-2])-\d{1,2}-\d{1,2}-\d{1,2}$/.test(seal)?seal.split("-").map(Number):null;
    const [stage,aim,family,grade,sight,reach]=dimensions||[0,0,0,0,0,0];
    const sabre=body==="hwando";
    if(!/^[0-3]{3}[0-9]$/.test(code))return D;
    const [cut,guard,end,level]=Array.from(code,Number);
    const sword=["double","katana","hwando","dagger","rapier"].includes(body);
    const V=Array.from(D.p0),N=Array.from(D.nn),M=Array.from(D.mt),I=Array.from(D.ix);
    const [lo,hi]=D.H.bb, span=Math.max(.05,hi[2]),n=Math.min(1,level/6);
    const {sin,cos,PI}=Math;
    // Deform each cross section as a unit. Never shift the hand origin.
    for(let i=0;i<V.length;i+=3){
      const x=V[i],z=V[i+2],t=Math.max(0,z/span);
      const shoulder=sword?.115:span*.68;
      const g=Math.exp(-(((z-shoulder)/(sword?.155:span*.22))**2));
      const outer=Math.min(1,Math.abs(x)/.13);
      const front=Math.max(0,Math.min(1,(t-.42)/.58));
      const taper=[0,.17*Math.sin(front*PI*11)**6,-.26*front,.23*sin(front*PI*2)][cut];
      const gain=.58+.42*n;
      if(sabre){
        // Bend around the tang. A continuous outline preserves the empty slit
        // and the rounded rescue tip, even at maximum experience.
        const u=Math.min(1,Math.max(0,(z-.12)/(span-.12)));
        const hand=Math.exp(-(((z-.098)/.054)**2));
        const belly=Math.sin(u*PI);
        const swell=[0,.18*u*u,-.16*u,.19*belly][cut];
        const width=1+gain*swell+hand*outer*[-.16,0,.16,-.04][guard];
        V[i]=x*width+u*u*([-.009,.007,.022,-.017][aim]+reach*.00025-sight*.00021);
        V[i+1]*=1+.04*stage+family*.005;
        V[i+2]=z+u*(grade*.00032+[0,-.033,.053,0][cut])+hand*outer*[0,.012,0,-.012][guard];
        if(z<0)V[i+2]*=1+[0,.035,.065,-.025][end];
        continue;
      }
      V[i]=x+gain*x*(taper+[-.15,.02,.18,-.04][guard]*g*outer);
      V[i+2]=z+gain*(g*outer*outer*[0,.062,0,-.066][guard]+(cut===2?.105:cut===1?-.045:0)*front*span);
      if(dimensions){
        const lateral=[-.014,.014,.032,-.027][aim];
        const flex=.19;
        V[i]+=flex*(lateral+.00062*reach-.00053*sight)*t*t;
        V[i]*=1+(stage*.035+grade*.00045)*outer*g;
        V[i+2]+=span*(grade*.00045+family*.0015)*front;
      }
      if(z<0){
        const ratio=Math.min(1,z/Math.min(-.01,lo[2]));
        V[i]*=1+ratio**3*[0,.12,-.1,.18][end];
        V[i+2]*=1+ratio*[0,.035,.084,-.027][end];
      }
    }
    // Fit optional dangling fittings to the actual base of each swept hilt.
    function strand(points,mat,rings=8){
      let base=M.length;
      points.forEach(([x,y,z,r],i)=>{
        const a=points[Math.max(i-1,0)],b=points[Math.min(i+1,points.length-1)];
        const angle=Math.atan2(b[0]-a[0],b[2]-a[2]);
        for(let k=0;k<rings;k++){
          const u=2*PI*k/rings,dx=cos(u)*cos(angle),dy=sin(u),dz=-cos(u)*sin(angle);
          V.push(x+r*dx,y+r*dy,z+r*dz);N.push(dx,dy,dz);M.push(mat);
          const j=base+k,l=base+(k+1)%rings;
          if(i)I.push(j-rings,l-rings,l,j-rings,l,j);
        }
        base+=rings;
      });
    }
    if(sabre&&dimensions){
      const bytes=mill(dimensions,ready);
      if(bytes){
        const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
        const size=view.getUint32(80,true);
        const rx=.04+.00003*grade, ry=.023+.00002*sight;
        for(let i=0;i<size;i++){
          const f=j=>view.getFloat32(84+i*50+j*4,true);
          const normal=[f(0)/rx,f(1)/ry,f(2)/.044],len=Math.hypot(...normal)||1;
          for(let j=3;j<12;j+=3){
            I.push(M.length);M.push(103);
            V.push(f(j)*rx,f(j+1)*ry,.125+f(j+2)*.044);
            N.push(...normal.map(v=>v/len));
          }
        }
      }
    }
    if(sword&&!sabre&&end){
      let z=Infinity;
      for(let i=2;i<V.length;i+=3)z=Math.min(z,V[i]);
      const scale=body==="dagger"?.64:body==="rapier"?.76:1;
      const metal=D.H.relic?.endsWith("_0")?103:104;
      const ring=(x,y,b,r,w)=>strand(Array.from({length:25},(_,i)=>[x+r*sin(i*PI/12),y,b+r*cos(i*PI/12),w]),metal);
      strand([[0,0,z+.014,.006],[0,0,z,.011],[0,0,z-.012,.006]],metal);
      if(end===1){
        const r=(.022+n*.01)*scale;
        ring(0,0,z-r-.006,r,.004);
        strand([[0,0,z-.006,0],[0,0,z-r-.006,.009],[0,0,z-2*r-.006,0]],109);
      }else for(const h of [-1,1]){
        if(end===2){
          ring(h*.007,0,z-.017,.009,.0026);
          const l=(.076+.04*n+h*.021)*scale;
          strand(Array.from({length:19},(_,i)=>{
            const t=i/18;return [h*(.008+t*.036+.009*sin(6*t)),.013*sin(t*5),z-.025-l*t,.009*sin(t*PI)**.45];
          }),h===1?103:105,5);
        }else strand([[0,0,z,.008],[h*.017,0,z-.012,.012],[h*.024,0,z-.029,.007],[h*.019,0,z-.055,0]],metal);
      }
      if(end===3)strand([[0,0,z,.009],[0,0,z-.03,.012],[0,0,z-.077,0]],102);
    }
    const bb=[[Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]];
    V.forEach((x,i)=>{const j=i%3;bb[0][j]=Math.min(x,bb[0][j]);bb[1][j]=Math.max(x,bb[1][j])});
    const extend=a=>{const out=new Float32Array(V.length);out.set(a);return out};
    const nn=new Float32Array(N);
    return {H:{...D.H,bb,nv:M.length,nt:I.length/3},p0:new Float32Array(V),nn,hn:nn,mt:new Float32Array(M),ix:M.length<65536?new Uint16Array(I):new Uint32Array(I),dl:extend(D.dl),dw:extend(D.dw)};
  }
  return {record,purpose,reasoning,infer,resolve,describe,build};
})();
;
// bloom-intent-preview.js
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
;
// sprite-motion-preview.js
// Rigid articulated fighter, in camera metres: +X toward the target, +Y up,
// +Z toward the viewer. Weapon and glove use identical grip coordinates.
const SpriteMotion=(()=>{
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],{sin,cos,sqrt,hypot}=Math;
 const add=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]];
 const sub=(a,b)=>add(a,b,-1), dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const unit=a=>{const n=hypot(...a)||1;return [a[0]/n,a[1]/n,a[2]/n]};
 const smooth=t=>t<=0?0:t>=1?1:t*t*t*(10+t*(-15+6*t));
 const mix=(a,b,t)=>add(a,sub(b,a),t);
 const axis=(a,z=0)=>[cos(a)*cos(z),sin(a)*cos(z),sin(z)];

 // ready pitch, loaded pitch, distance between hands (+ toward point).
 const grips={
  blade:[.89,1.76,0],hwando:[.66,1.55,0],katana:[.55,1.88,-.112],double:[.78,1.61,0],
  dagger:[.15,.92,0],rapier:[.095,.18,0],long:[.69,1.86,-.102],great:[1.04,2.23,-.139],
  labrys:[1.19,2.09,-.115],axe:[1.17,2.04,0],poleaxe:[1.08,1.98,0],blunt:[1.01,1.98,0],
  mace:[1.25,2.19,0],club:[1.11,2.13,0],tool:[.99,1.74,0],tonfa:[.22,.95,0],
  staff:[.71,1.46,.246],moon:[.51,1.55,.265],whip:[.34,1.72,0],cane:[1.21,1.73,0],
  lantern:[1.05,1.48,.22],branch:[.83,1.58,0],chain:[.59,1.77,0],fan:[.58,1.36,0],
  pike:[.24,.28,.32],short:[.3,.42,.175],spear:[.32,.38,.26],lance:[.12,.18,.245],
  javelin:[.39,.18,0],gun:[-.25,.04,0],pistol:[-.3,.08,0],rifle:[-.2,.065,.23],
  bolt:[-.15,.05,.25],bow:[-.23,.04,.27],crossbow:[-.15,.09,.21],saw:[.06,.33,.14],
  fist:[.13,.24,0],twin:[.45,1.36,0],dart:[.32,.72,0],star:[.55,1.24,0]
 };
 function elbow(s,h,side){
  const d=sub(h,s),r=hypot(...d),v=unit(d),a=.248,b=.268;
  const pole=[side*.58-.19,-.84,.82],u=unit(add(pole,v,-dot(pole,v)));
  const l=(r*r+a*a-b*b)/(2*Math.max(.001,r));
  return add(add(s,v,l),u,sqrt(Math.max(0,a*a-l*l)));
 }
 function pose(s,base,a,idle=false,foe=false,aim=null){
  const key=a?.magicMotion==="stock"?"blunt":s?.range||s?.bloom||base,id=grips[key]?key:grips[base]?base:"fist";
  const gun=["gun","rifle","bolt","pistol","crossbow","bow"].includes(id)&&a?.magicMotion!=="stock";
  const thrust=["pike","spear","short","rapier","lance","javelin","dart","star","fist","dagger"].includes(id)||s?.relic==="gungnir";
  const heavy=["great","blunt","labrys","axe","mace","club","poleaxe","tool","lantern","cane","staff","moon"].includes(id);
  const tier=Math.max(0,Math.min(2,a?.tier??(a?.special?2:1))),ph=idle?0:Math.min(3,Math.max(0,a?.ph||0));
  const [rest,raise,spacing]=grips[id],power=[.64,.87,1][tier];
  // Hip starts the turn, scapula follows, wrist finishes last. Decelerate
  // through contact and retract the hand before lifting the point.
  const pulse=(from,to,release,end)=>smooth((ph-from)/(to-from))*(1-smooth((ph-release)/(end-release)));
  const load=pulse(0,.88,.9,1.69),turn=pulse(.74,1.86,2.12,2.91);
  const reach=pulse(.94,1.97,2.13,2.87),cut=pulse(1.04,2.08,2.27,3);
  const recover=pulse(2,2.36,2.42,3),ready=pulse(.08,1.04,1.11,1.91);
  const wind=power*load,drive=power*turn,hit=power*reach;
  const lateral=tier===1&&!thrust&&!gun,low=tier===0&&!heavy&&!thrust&&!gun;
  const yaw=idle?.06:aim?1.38-.29*wind+.19*drive:(gun?.56:.56+(spacing>0?.19:.46)*wind-.32*drive);
  const side=[cos(yaw),0,sin(yaw)],forward=[sin(yaw),0,-cos(yaw)];
  const hip=[idle?0:.071*drive-.045*wind,.747-(idle?0:.032+.044*wind+.026*drive),0];
  const spine=unit([idle?0:(aim?.16:.088)+.17*drive-.06*wind,1,-.04]);
  const chest=add(hip,spine,.408),neck=add(chest,spine,.085),head=add(neck,[idle?0:.022,.131,-.013]);
  const shoulders=[1,-1].map(k=>add(add(chest,side,.164*k),Y,-.014-k*.019*drive));
  let angle=rest+(raise-rest)*ready*(.5+.5*power),depth=-.34;
  let hand=add(chest,[spacing?.14:.281,spacing?-.207:-.219,-.175]);
  if(gun){
   const up=pulse(.03,1.21,2.43,3),kick=pulse(1.96,2.14,2.14,2.57)*power;
   angle=rest*(1-up)+(.025+(.02*(1-tier)))*up+.135*kick;
   depth=-.31;
   hand=add(chest,[spacing?.186:.333,-.103+.172*up+.035*kick,-.158]);
   hand=add(hand,X,(spacing?.025:.087)*up-.063*kick);
  }else if(thrust){
   angle=rest+(raise-rest)*ready+((1-tier)*.134+.043-rest)*reach-.09*recover;
   depth=-.35+.22*reach;
   hand=add(chest,[spacing?.124:.32,spacing?-.187:-.09,-.134]);
   hand=add(hand,[-.097,.048,.157],wind);
   hand=add(hand,[spacing?.26:.283,.079+(1-tier)*.059,-.072],hit);
   if(id==="fist")hand[1]+=.13*(1-reach);
  }else{
   const two=spacing!==0;
   if(low)angle=rest-1.18*ready+.28*cut;
   else angle+=((tier===2?-.46:lateral?-.095:.08)-rest)*cut;
   depth+=lateral?.61*ready-.29*cut:.22*ready+.235*cut;
   hand=add(hand,[two?.038:-.015,low?-.058:heavy?.34:.265,.106],wind);
   hand=add(hand,[two?.222:.297,low?.269:lateral?.195:.108,-.026],hit);
   hand=add(hand,[-.027,-.058,.082],recover);
  }
  if(idle){
    angle=spacing?1.32:gun?-.95:-.88;depth=-.06;
    hand=add(chest,[.263,spacing?-.275:-.445,.013]);
  }
  if(aim&&!idle){
    // Right hand on the near side of the chest; leave room for the shaft.
    hand[2]+=spacing>0?.24:spacing<0?.145:.235;
    if(!spacing)hand[0]+=.042;
    depth*=.26;
    if(spacing>0&&!gun){hand[2]=-.155;depth=.19}
    if(gun||thrust){
      const camera=viewpoint(aim,foe),grip=project(camera,hand);
      const unit=(aim.height||1.5)/1.5;
      const dx=Math.max(1,Math.abs(aim.dx)-grip[0]*unit);
      const dy=-aim.dy+(aim.targetHeight||0)*.59-grip[1]*unit;
      const slope=Math.max(-1.2,Math.min(1.2,dy/dx));
      // Solve projected barrel slope, keeping depth and both grips on the shaft.
      const a=camera[4]-slope*camera[0],b=camera[5],d=camera[6]-slope*camera[2];
      const pitch=Math.asin(Math.max(-1,Math.min(1,-d*Math.tan(depth)/hypot(a,b))))-Math.atan2(a,b);
      if(gun)angle+=pitch-.025;
      else angle=pitch+.055*(1-reach)+.055*ready+(1-tier)*.068*reach-.06*recover;
    }else angle-=(foe?-1:1)*.16;
  }
  let dir=axis(angle,depth),second=add(hand,dir,spacing);
  // Keep both sockets reachable by projecting the whole handle, not stretching a limb.
  const support=spacing>0&&!idle;
  if(support){
    // The forward arm is on the target side. Keep the rear hand close to the ribs.
    if(!aim)hand[0]-=.055;
    // The butt of the shaft must pass in front of the ribs on the draw.
    if(!gun&&!aim){
      hand[2]=Math.min(hand[2],-.198);
      dir=axis(angle,Math.max(-.062,depth));
    }
    second=add(hand,dir,spacing);
    [hand,second]=[second,hand];
  }
  let coupled=!!spacing&&!idle;
  if(!coupled){
   second=add(chest,[idle?-.24:(aim?.164:-.081)-.207*drive,idle?-.445:-.117-.217*drive,idle?.014:(aim?-.214:-.38)+.145*drive]);
   if(!idle&&(id==="fist"||id==="twin"))second=add(chest,[.046,.036,-.31]);
   if(gun&&!idle){second=add(hand,[-.066,-.033,-.044]);coupled=true}
  }
  const back=s?.relic==="laevateinn",reverse=s?.relic==="araya";
  const draw=pulse(0,1.12,2.12,3);
  if(back){
    hand=mix(add(chest,[.259,.059,.208]),hand,draw);
    hand[0]+=.136*4*draw*(1-draw);
    second=mix(add(chest,[-.225,-.34,-.05]),second,draw);
    dir=axis(-2.32+draw*(angle-3.9631853),.06*(1-draw)+depth*draw);
    coupled=false;
  }
  if(reverse){
    hand=mix(add(chest,[.337,-.199,-.025]),hand,draw);
    hand[2]-=.082*4*draw*(1-draw);
    dir=axis(-2.88+draw*(angle-3.4031853),.09+draw*(depth-.09));
    second=add(hand,dir,.212);coupled=true;
  }
  for(let j=0;j<5;j++)for(let k=0;k<2;k++){
    const p=k?second:hand,d=sub(p,shoulders[k]),dist=hypot(...d);
    if(dist>.506||dist<.115){
      const delta=add([0,0,0],d,Math.min(.506,Math.max(.115,dist))/Math.max(.001,dist)-1);
      if(coupled||!k)hand=add(hand,delta);
      if(coupled||k)second=add(second,delta);
    }
  }
  const hands=[hand,second],elbows=hands.map((h,i)=>elbow(shoulders[i],h,i?-1:1));
  const axes=[dir,id==="twin"?axis(.9,-.53):dir];
  const origin=support&&id!=="bow"&&!back&&!reverse?second:hand;
  return {id,head,hip,chest,neck,side,forward,spine,shoulders,elbows,hands,axes,origin,dir,gun,coupled,drive,wind,idle,foe};
 }
 function mount(origin,d,fire=false){
  const x=unit(cross(Z,d)),y=cross(d,x);
  const u=fire?d:x,v=fire?add([0,0,0],y,-1):y,w=fire?x:d;
  return [u[0],v[0],w[0],origin[0],u[1],v[1],w[1],origin[1],u[2],v[2],w[2],origin[2]];
 }
 const vs=`#version 300 es
 layout(location=0) in vec3 p;
 layout(location=1) in vec3 tint;
 uniform vec4 screen;
 uniform mat3 view;
 out vec3 shade;
 void main(){vec3 q=tint.z<0.?p:view*p;gl_Position=vec4(q.xy*screen.xy+screen.zw,-.145-q.z*.1,1.);shade=tint;}`;
 const fs=`#version 300 es
 precision mediump float;
 in vec3 shade;
 out vec4 color;
 uniform sampler2D original;
 uniform vec3 team;
 void main(){
   if(shade.z>=0.){color=vec4(shade,1.);return;}
   vec4 pixel=texture(original,shade.xy);
   if(pixel.a<.5)discard;
   color=vec4(pixel.rgb*min(team*1.275,vec3(1.)),1.);
 }`;
 const vertices=new Float32Array(6*8192),indices=new Uint16Array(8192*6);
 let count,used,gpu;
 function rgb(hex){const v=parseInt(hex.slice(1),16);return [v>>16,v>>8&255,v&255]}
 function solid(a,b,r,col,profile,aspect=1,side=null,n=12){
   const delta=sub(b,a),axis=unit(delta),u=unit(cross(axis,side|| (Math.abs(axis[2])>.94?X:Z))),v=cross(u,axis);
   let first=true;
   for(const [t,w,shade] of profile){
     const p=add(a,delta,t),base=count;
     for(let i=0;i<n;i++){
       const x=sin(i*6.2831853/n),y=cos(i*6.2831853/n);
       const nx=x*u[0]+y*v[0],ny=x*u[1]+y*v[1],nz=x*u[2]+y*v[2];
       const brightness=shade*(.62+.33*Math.max(0,.65*nz-.48*nx+.58*ny)+.25*Math.max(0,nx-.65))/255;
       let q=count++*6;
       for(let j=0;j<3;j++)vertices[q++]=p[j]+r*w*(x*u[j]+aspect*y*v[j]);
       for(let j=0;j<3;j++)vertices[q++]=col[j]*brightness;
       if(!first){
         const k=base+i,l=base+(i+1)%n;
         indices[used++]=k-n;indices[used++]=l-n;indices[used++]=k;
         indices[used++]=k;indices[used++]=l-n;indices[used++]=l;
       }
     }
     first=false;
   }
 }
 const band=[[0,0,.55],[0,1,.88],[.88,1,1],[1,.93,1.15],[1,0,1]];
 const round=[[0,0,.45],[.12,.67,.7],[.4,1,1],[.67,.96,1.08],[.88,.68,1.21],[1,0,1.26]];

 // Local +X points down the line of engagement. Project the same rigid
 // transform for skin, hair and weapon. The far fighter faces the camera.
 function viewpoint(aim,foe){
   if(!aim)return [1,0,0,0,0,1,0,0,0,0,1,0];
   const {dx,dy}=aim;
   const tilt=.46,sign=foe?-1:1;
   const yaw=Math.max(-1,Math.min(1,Math.atan2(-dy*sign,Math.max(1,Math.abs(dx))*sin(tilt))));
   const c=cos(yaw),s=sin(yaw),v=sin(tilt),u=cos(tilt);
   return [c,0,s,0,sign*v*s,u,-sign*v*c,0,-sign*u*s,v,sign*u*c,0];
 }
 function project(m,p){
   return [0,4,8].map(i=>m[i]*p[0]+m[i+1]*p[1]+m[i+2]*p[2]);
 }
 const limb=[[0,0,.9],[.06,.84,1.02],[.24,1,1],[.74,.78,.98],[.96,.73,.93],[1,0,.95]];
 const steel=[141,158,171];
 // Use the actual neutral frame from the game's original body atlases.
 // The clip excludes only the baked arms, replaced by the live grip rig.
 const sources={
   ally:{file:"blade_down_ally",center:138.54,ground:352.25,ppm:169.23,head:[143,130],shoulder:174,
     mask:"M92 96H185V159L163 168L158 186L156 201L166 235L168 247L190 262V370H87V248L112 244L119 213L122 197L115 165L92 157Z"},
   foe:{file:"blade_down_foe",center:229.46,ground:348.18,ppm:169.23,head:[225,128],shoulder:172,
     mask:"M180 96H279V156L250 165L246 198L248 221L245 243L267 249L280 260V368H180V233L200 230L208 199L201 162L180 158Z"},
   idle:{file:"idle_fist",center:83,ground:361.61,ppm:183.33,head:[89,114],shoulder:161,
     mask:"M31 80H143V141L102 152L101 183L107 227L111 242L144 255V378H24V254L54 237L65 192L58 154L31 140Z"}
 };
 function source(f){
   const src=sources[f.idle?"idle":f.foe?"foe":"ally"];
   if(!src.image){
     const image=src.image=new Image();
     image.onload=()=>{
       const cv=document.createElement("canvas");cv.width=112;cv.height=image.height;
       const ctx=cv.getContext("2d");ctx.translate(56-src.center,0);
       ctx.clip(new Path2D(src.mask));ctx.drawImage(image,0,0);src.canvas=cv;
     };
     image.onerror=()=>{src.image=null};
     image.src="/spr/b/"+src.file+".webp";
   }
   return src;
 }
 function anchor(f,m){
   const src=source(f),sign=f.foe?-1:1;
   const [x,y,z]=project(m,f.chest);
   const shift=x-(f.idle?0:.026);
   const lift=y-(src.ground-src.shoulder)/src.ppm-.014;
   const head=[shift+sign*(src.head[0]-src.center)/src.ppm,lift+(src.ground-src.head[1])/src.ppm];
   return {src,shift,lift,head,sign,z};
 }
 function originalBody(f,m){
   const {src,shift,lift,sign,z}=anchor(f,m);
   // Preserve the floor contact. Above the waist the head and shoulders
   // translate together, without stretching the source head or arms.
   for(const row of [0,src.shoulder+16,src.ground-52,src.canvas.height]){
     const top=row<=src.shoulder+16;
     const start=count;
     for(const side of [-1,1]){
       vertices.set([side*56/src.ppm+(top?shift:0),(src.ground-row)/src.ppm+(top?lift:0),
         (top?z:.02)+.093,(1+sign*side)/2,row/src.canvas.height,-1],count++*6);
     }
     if(row){indices.set([start-2,start-1,start,start,start-1,start+1],used);used+=6}
   }
 }
 function body(f,o,m){
   count=used=0;
   const color=rgb(o.col||"#3d9fd6"),A=o.armor&&!o.armor.none&&!o.armor.relic?o.armor:null;
   const {hip,chest,neck,shoulders,hands,elbows,axes,forward}=f;
   const joint=(p,r)=>solid(add(p,Y,-r),add(p,Y,r),r,color,round);
   originalBody(f,m);
   if(A?.type===3)solid(mix(hip,chest,.36),chest,.19,steel,band,.71,forward);
   if(A?.collar)solid(chest,neck,.106,A.trim?rgb(A.trim):steel,band,.86,forward);

   for(let j=0;j<2;j++){
     const a=shoulders[j],e=elbows[j],h=hands[j],d=axes[j];
     joint(a,.071);solid(a,e,.068,color,limb);joint(e,.049);
     if(A?.pad||A?.type===3)solid(add(a,Y,-.076),add(a,Y,.085),.096,steel,round);
     solid(e,h,.058,color,limb);
     solid(add(h,d,-.057),add(h,d,.057),.056,color,round);
     for(let q=-1;q<=2;q++){
       const knuckle=add(add(h,d,q*.018-.01),Z,.029);
       solid(add(knuckle,d,-.011),add(knuckle,d,.011),.029,color,round,.6,null,8);
     }
     solid(add(h,[.021,-.015,.033]),add(h,[-.017,.031,.044]),.02,color,round);
   }
 }
 function paint(gl,program,f,o,screen,m){
   if(gpu?.program!==program){
     gpu={program,textures:new Map(),original:gl.getUniformLocation(program,"original"),team:gl.getUniformLocation(program,"team"),view:gl.getUniformLocation(program,"view"),vao:gl.createVertexArray(),v:gl.createBuffer(),i:gl.createBuffer(),loc:gl.getUniformLocation(program,"screen")};
     gl.bindVertexArray(gpu.vao);gl.bindBuffer(gl.ARRAY_BUFFER,gpu.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gpu.i);
     for(let j=0;j<2;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,3,gl.FLOAT,false,24,j*12)}
   }
   const src=source(f);
   gl.activeTexture(gl.TEXTURE0);
   if(!gpu.textures.has(src)){
     const texture=gl.createTexture();gpu.textures.set(src,texture);
     gl.bindTexture(gl.TEXTURE_2D,texture);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src.canvas);
   }
   gl.bindTexture(gl.TEXTURE_2D,gpu.textures.get(src));
   gl.useProgram(program);
   gl.uniform1i(gpu.original,0);
   gl.uniform3fv(gpu.team,rgb(o.col||"#3d9fd6").map(c=>c/255));
   body(f,o,m);
   gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.disable(gl.CULL_FACE);
   gl.useProgram(program);gl.uniform4fv(gpu.loc,screen);gl.uniformMatrix3fv(gpu.view,false,[m[0],m[4],m[8],m[1],m[5],m[9],m[2],m[6],m[10]]);gl.bindVertexArray(gpu.vao);
   gl.bindBuffer(gl.ARRAY_BUFFER,gpu.v);
   gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STREAM_DRAW,0,count*6);
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STREAM_DRAW,0,used);
   gl.drawElements(gl.TRIANGLES,used,gl.UNSIGNED_SHORT,0);
   gl.bindVertexArray(null);
 }
 // Canvas fallback during loading or when WebGL is unavailable.
 function flat(c,x,y,h,o){
   const foe=o.face===-1,ws=o.weapon,cam=viewpoint(o.aim,foe);
   const f=pose(ws,ws?.kind||"fist",o.atk,false,foe,o.aim);
   const pt=p=>{const q=project(cam,p);return [q[0]*h/1.5,-q[1]*h/1.5]};
   const color=o.col||"#3d9fd6",dark=hexMix(color,"#000000",.24);
   c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(foe?-1:1,1);
   if(o.alpha!=null)c.globalAlpha*=o.alpha;
   function line(a,b,w,col=color){
     c.beginPath();c.moveTo(...pt(a));c.lineTo(...pt(b));c.lineCap="round";
     c.lineWidth=h*w;c.strokeStyle=col;c.stroke();
   }
   function weapon(p,d){
     const [u,v]=pt(d);c.save();c.translate(...pt(p));c.rotate(Math.atan2(v,u));
     c.scale(Math.hypot(u,v)*1.5/h,1);drawWeaponSpec(c,ws,SD.wu*h,dark,null);c.restore();
   }
   const {src,shift,lift,head,sign}=anchor(f,cam);
   if(!src.canvas){c.restore();return false}
   const arm=j=>{
     line(f.shoulders[j],f.elbows[j],.078);line(f.elbows[j],f.hands[j],.063);
     line(f.hands[j],add(f.hands[j],Y,.008),.07,dark);
   };
   arm(1);
   if(ws?.kind==="twin")weapon(f.hands[1],f.axes[1]);
   const main=()=>{if(ws&&ws.kind!=="fist")weapon(f.origin,f.dir)};
   const behind=!foe&&f.coupled;
   if(behind)main();
   const layer=src.layer||(src.layer=document.createElement("canvas"));
   if(src.lastColor!==color){
     layer.width=src.canvas.width;layer.height=src.canvas.height;
     const ctx=layer.getContext("2d");
     ctx.drawImage(src.canvas,0,0);
     ctx.globalCompositeOperation="multiply";ctx.fillStyle=color;ctx.fillRect(0,0,layer.width,layer.height);
     ctx.globalCompositeOperation="destination-in";ctx.drawImage(src.canvas,0,0);src.lastColor=color;
   }
   const k=h/1.5/src.ppm;
   c.save();c.scale(sign,1);
   const start=src.shoulder+16,end=src.ground-52;
   const dx=sign*shift*h/1.5,dy=-lift*h/1.5;
   c.translate(-56*k,-src.ground*k);
   c.drawImage(layer,0,0,112,start,dx,dy,112*k,start*k);
   c.save();
   c.translate(dx,dy+start*k);
   c.transform(k,0,-dx/(end-start),k-dy/(end-start),0,0);
   c.drawImage(layer,0,start,112,end-start,0,0,112,end-start);
   c.restore();
   c.drawImage(layer,0,end,112,layer.height-end,0,end*k,112*k,(layer.height-end)*k);
   c.restore();
   if(!behind)main();
   arm(0);
   const hx=head[0]*h/1.5,hy=-head[1]*h/1.5;
   StandingHair.draw(c,o.hairLook,hx,hy,h*.116,!foe,0,cam[2]);
   c.restore();return true;
 }
 return {source,anchor,pose,mount,viewpoint,project,flat,paint,vs,fs,grips};
})();
const StandingHair=(()=>{
 const cache=new Map();
 function weight(g,i){return g==="남성"&&i>=0&&i<=6||g==="여성"&&i>=9&&i<=15?1.5:1}
 function pickStyle(g,styles){
  let x=Math.random()*styles.reduce((sum,_,i)=>sum+weight(g,i),0);
  return styles.find((_,i)=>(x-=weight(g,i))<0)||styles[0];
 }
 function paint(i,color,back,turn){
  const cv=document.createElement("canvas");cv.width=216;cv.height=276;
  const c=cv.getContext("2d");c.translate(108,84);c.scale(1.7,1.7);
  const shade=hexMix(color,"#070911",.59),lit=hexMix(color,"#eee3d6",.36);
  const g=c.createLinearGradient(-15,-34,14,27);g.addColorStop(0,lit);g.addColorStop(.36,color);g.addColorStop(1,shade);
  function path(d,fill=g,line=shade,w=1.1){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}}
  const long=i===9||i===10, bob=i===7||i===8;
  // Orthographic rear silhouette. All ties and braids originate at the occiput.
  if(!back){
    path("M-30 8C-39 -48 40 -47 30 13L25 19L20 -2L11 -8L8 -2L3 -11L-23 -5L-25 17Z");
    return cv;
  }
  const length=long?72:bob?(i===8?37:46):i===19?55:i===3?14:i===1?21:i===6||i===18?33:27;
  if(i===3)path("M-29 0Q-28 33 0 33Q28 33 29 0Z",shade);
  const width=long?31:bob?31:27;
  path(`M-30 1C-33 -47 33 -47 30 1Q31 21 ${width} ${length-6}Q0 ${length+7} ${-width} ${length-6}Q-31 21 -30 1Z`);
  for(let j=-4;j<=4;j++){
    const x=j*width/5,y=length-3*Math.abs(j)+(j*j+3*i)%7;
    const start=i===5?-9:i===18?9:0,drift=i===17?j*2:i===4?0:j;
    path(`M${start} -30 Q${x*1.5} -27 ${x-6} ${y-14}L${x+drift} ${y+4}Q${x+7} ${y-7} ${x+5} ${y-20}Q${x*1.36} -24 ${start} -30`,g,null);
    path(`M${start} -30Q${x*1.48} -18 ${x+drift} ${y}`,null,j%2?shade:lit,.64);
  }
  if(i===16||i===17)for(let j=0;j<17;j++){
    c.save();c.rotate(j*.34-2.72);c.translate(0,-27);
    path(i===16?"M-8 5C-15 -9 8 -13 10 3Q8 9 -8 5":`M-7 5L-3 ${i===17?-7-j%5:-6}L7 5`,g,null);c.restore();
  }
  if(i===4||i===1||i===3)for(let j=-4;j<=4;j++){
    const x=j*5;
    path(`M${x} ${-28+Math.abs(j)*2}Q${x*1.5} -7 ${x*.69} ${length-4}`,null,shade,1);
  }
  if([10,11,12,13,14,15].includes(i))for(const k of i===14?[-1,1]:[0]){
    c.save();c.translate(k*26-turn*12,i===15?-27:i===11?-14:i===12||i===13?22:4);
    c.scale(k||1,1);
    if(i===15)path("M-19 3C-23 -26 26 -25 19 4C15 23 -22 23 -19 3Z");
    else if(i===13)for(let j=0;j<9;j++){
      c.save();c.translate(0,8*j);c.scale(j%2?-1:1,1);
      path("M-9 -6Q-16 3 5 13Q14 4 7 -3Z");c.restore();
    }
    else {
      const tuft=c.createLinearGradient(-13,0,14,0);
      tuft.addColorStop(0,shade);tuft.addColorStop(.38,lit);tuft.addColorStop(1,shade);
      path(`M-6 1Q-21 19 ${k?12:-8} 64L${k?17:-6} 79Q${k?34:24} 50 7 1Z`,tuft);
      path(`M-1 4Q-5 18 ${k?17:-4} 69`,null,shade,.7);
    }
    if(i!==15)path("M-8 -2H8V3H-8Z","#443745");
    c.restore();
  }
  return cv;
 }
 function draw(c,L,x,y,r,back,angle=0,turn=0){
  if(!L)return;const i=HAIR_STYLES.indexOf(L.style);if(i<0||i===2)return;
  const color=colHex(HAIR_COLORS,L.hair),key=i+color+back+Math.round(turn*10);
  if(!cache.has(key)){if(cache.size>=48)cache.delete(cache.keys().next().value);cache.set(key,paint(i,color,back,turn))}
  c.save();c.translate(x,y);c.rotate(angle);c.scale(.77*r/49,.77*r/49);c.drawImage(cache.get(key),-108,-84);c.restore();
 }
 return {weight,pickStyle,draw};
})();
;
// chain-life-preview.js
// Preview only. The original chainDraft save field now carries all weapon plans.
const ChainLife=(()=>{
  const keys=["hunt","kill","solo","escort","abno","spare","search","heavy","crew","fail","grief","chase","rescue","managed"];
  const motifs=[
    ["맹수의 턱 · 뿔 · 꽃무늬 추","ruby","fault","ember"],
    ["등뼈 낫날 · 상복 매듭 · 장례종","iris","crescent","echo"],
    ["수정 가지 · 덩굴 · 심장석","jade","prism","petal"]
  ];
  // Multiclass logistic regression on authored play histories. Only the tiny
  // coefficient matrix is fitted at startup. The survivor condition is factual.
  const histories=[
    [{hunt:7},{kill:7},{solo:5,hunt:3},{chase:6,kill:4},{kill:6,heavy:4},{hunt:9,crew:4,kill:7},{solo:6,chase:5}],
    [{managed:6},{rescue:3},{abno:7},{managed:4,search:3},{rescue:2,spare:4,escort:3},{managed:6,abno:4,fail:3},{abno:5,spare:2}],
    [{crew:8},{escort:8},{spare:6},{heavy:3,fail:4},{escort:5,spare:6,crew:6},{heavy:6,grief:2},{fail:4,crew:5,escort:6}],
    [{search:7},{search:7,solo:4},{search:6,chase:4},{chase:7},{search:7,crew:4},{search:6,abno:2},{solo:3,search:7,spare:3}]
  ];
  const styles=[
    ["포식 · 갈고리와 송곳니","ruby","fault","ember"],
    ["추도 · 백합과 장례종","iris","crescent","echo"],
    ["재생 · 뿌리와 수정","jade","prism","petal"],
    ["수호 · 겹깃과 방패","gold","pulse","shard"],
    ["관측 · 궤도와 렌즈","ice","ray","mote"]
  ];
  function feature(v){
    const a=v.map(n=>Math.log1p(n));
    const length=Math.hypot(...a)||1;
    return a.map(n=>n/length);
  }
  const weights=histories.map(()=>keys.map(()=>0));
  function predict(x){
    const p=weights.map(w=>Math.exp(w.reduce((s,v,i)=>s+x[i]*v,0)));
    const sum=p.reduce((a,b)=>a+b);
    return p.map(v=>v/sum);
  }
  const training=histories.flatMap((rows,y)=>rows.map(r=>[feature(keys.map(k=>r[k]||0)),y]));
  for(let epoch=0;epoch<80;epoch++){
    for(const [x,y] of training){
      const p=predict(x);
      weights.forEach((w,i)=>{
        for(let j=0;j<w.length;j++)w[j]+=.12*((Number(y===i)-p[i])*x[j]-.002*w[j]);
      });
    }
  }
  function counts(f){
    // Old drafts have 14 slots. Keep the observation slot compatible, and
    // retain separate precision evidence for fittings and weapon selection.
    return keys.map(k=>Math.min(99999,Math.max(0,(f.life?.[k]|0)+(k==="search"?(f.life?.precision|0):0))));
  }
  function design(f,d){
    const v=counts(f),changes=v.map((n,i)=>Math.max(0,n-d.first[i]));
    const input=v.map((n,i)=>n+2*changes[i]);
    const recent=d.recent||[], short=predict(feature(recent.length?recent:input));
    const mix=Math.min(.46,recent.reduce((a,b)=>a+b,0)*.11);
    const scores=predict(feature(input)).map((v,i)=>v*(1-mix)+short[i]*mix);
    const rank=[0,1,2,3].sort((a,b)=>scores[b]-scores[a]);
    const will=typeof EgoAtelier==="undefined"?null:EgoAtelier.purpose(f);
    const theme=f.previousSoleSurvivor===true?1:input.some(Boolean)?[0,2,3,4][rank[0]]:3;
    // Keep the original three physical assemblies for the chain sickle.
    const type=theme===1?1:scores[1]>scores[0]?2:0;
    let seed=31;
    for(const c of [f.personality,f.precious?.kind,...v,...changes,...(d.recent||[]).map(t=>Math.round(t*10)),...Object.keys(f.wuse||{}).sort().map(k=>k+f.wuse[k])].join('|'))
      seed=Math.imul(seed^c.charCodeAt(0),16777619);
    const [hunt,kill,solo,escort,abno,spare,search,heavy,crew,fail,grief,chase]=v;
    const length=Math.min(15,Math.round(Math.log2(1+hunt+chase+solo)*2));
    const bend=Math.min(15,Math.round(Math.log2(1+kill+heavy+fail)*2));
    const detail=Math.min(12,Math.round(Math.log2(1+escort+abno+spare+crew+search+v[12]+v[13])*2));
    const key=[type,length,bend,detail,Math.min(4,grief),seed>>>24].join('-');
    const intent=typeof BloomIntent==="undefined"?null:BloomIntent.plan(f,d,will);
    const base=typeof EgoAtelier==="undefined"?null:EgoAtelier.infer(f,d);
    return {key,type,theme,will,intent,resolve:typeof EgoAtelier==="undefined"?null:EgoAtelier.resolve(f,theme),atelier:intent?BloomIntent.recipe(intent,base):base,initialTheme:d.initialTheme??theme,shape:[theme,length,bend,detail,Math.min(4,grief),seed>>>20].join("-"),rescue:v[12],managed:v[13],since:d.since,events:changes.reduce((n,a)=>n+a,0),start:d.start??type};
  }
  function update(f){
    if(f.ego || (f.omenFirst==null&&f.omenDay==null))return;
    const d=f.chainDraft??={first:counts(f),since:f.omenFirst??f.omenDay};
    const v=counts(f),delta=v.map((n,i)=>Math.max(0,n-(d.last||d.first)[i]));
    if(delta.some(Boolean))d.recent=delta.map((n,i)=>n+.78*(d.recent?.[i]||0));
    d.last=v;
    d.plan=design(f,d);d.start??=d.plan.type;d.initialTheme??=d.plan.theme;
    if(typeof EgoMemory!=="undefined")d.body=EgoMemory.selectBody({...f,ego:{}});

  }
  function finish(f,m){
    if(!m.chain){
      const d=f.chainDraft||{first:counts(f),since:f.omenFirst??null};
      m.chain=design(f,d);
      delete f.chainDraft;
    }
    if(!m.chain.shape){
      // Earlier blooms have no recent trajectory. Preserve the historical snapshot.
      m.chain.theme=m.chain.initialTheme=m.chain.type;
      m.chain.shape=m.chain.key;
    }
    return m.chain;
  }
  function explain(p,body="chain"){
    if(p.intent&&BloomIntent.supported.includes(body))return BloomIntent.prompt(p,body);
    const previous=p.type===1?"이전 사무소에서 자신을 제외한 동료 전원이 사망했다. ":"";
    const timeline=p.since==null?"":p.since+"일차 징조 이후 행적 "+p.events+"건 · ";
    const start=body==="chain"?p.start:p.initialTheme,now=body==="chain"?p.type:p.theme;
    const tags=body==="chain"?motifs:styles;
    const sabres=["끊어낼수록 칼끝에 열이 고인다. 무게가 앞에 쏠린 검은 외날.","돌아오지 못한 이들의 자리를 비워 두었다. 칼등과 날 사이로 빛이 지난다.","살에 닿는 끝은 둥글게 접었다. 옭아맨 것만 끊을 수 있도록.","놓치지 않으려 쥔 손을 칼등이 되감아 감싼다.","뒤섞인 흔적에서 한 줄만 남겼다. 칼등의 홈은 비스듬한 칼끝으로 모인다."];
    const craft=p.atelier&&typeof EgoAtelier!=="undefined"?EgoAtelier.describe(p.atelier,body):"";
    const label=body==="hwando"?sabres[now]:body==="double"?["포식 · 뿔과 짐승의 턱","추도 · 백합과 장례종","재생 · 잎맥과 심장석","수호 · 방패와 대피소 잠금쇠","관측 · 천구와 갈라진 날"][now]:tags[now][0];
    return (p.will&&typeof EgoAtelier!=="undefined"?EgoAtelier.reasoning(p.will):p.resolve?"“"+p.resolve+"” · ":"")+previous+timeline+(p.rescue?"동료 구조 "+p.rescue+"회 · ":"")+(p.managed?"관리 성공 "+p.managed+"회 · ":"")+(start!==now&&body!=="hwando"?tags[start][0]+" → ":"")+label+(body!=="hwando"&&+p.key.split("-")[4]?" · 추모 고리":"")+(craft?" · "+craft:"");
  }
  function example(i,step,body="chain",extra=[],attachment="",weapon=""){
    const f={personality:"집요함",gear:{},life:{hunt:3,solo:3},omenFirst:50,previousSoleSurvivor:i===1};
    if(weapon)f.wuse={[weapon]:22};
    if(attachment)f.precious={kind:attachment,lost:attachment==="상실"};
    update(f);
    for(let j=0;j<step;j++){
      const delta=[{hunt:6,kill:8,solo:5},{escort:4,spare:3,search:5},{abno:4,spare:3,escort:6,rescue:2,managed:4},{crew:6,escort:9,spare:5},{search:10,chase:5}][i];
      for(const k in delta)f.life[k]=(f.life[k]||0)+delta[k];
      update(f);
    }
    if(step>0)for(const key of extra){
      if(key==="return"||key==="precision"){
        if(key==="return"){if(f.precious?.lost)f.precious.afterSeen=true;EgoAtelier.record(f,false,false)}
        for(let n=0;n<5;n++)EgoAtelier.record(f,true,key==="precision");
        update(f);continue;
      }
      if(!keys.includes(key))continue;
      f.life[key]=(f.life[key]||0)+5;
      update(f);
    }
    // Render provisional designs on a temporary character only.
    f.ego={type:"weapon",look:EgoMemory.spec(body),name:""};
    EgoMemory.ensure(f);
    return f;
  }
  return {update,finish,explain,motifs,styles,example};
})();
;
// chain-mesh-preview.js
const ChainMesh=(()=>{
  const index={relics:{},mesh:{chain_source:["chain-life1",0,409116]},packs:{"chain-life1":[512,267]}};
  const {sin,cos,PI}=Math, tau=2*PI;
  function build(src,key){
    const [kind,length,bend,detail,loss,seed]=key.split("-").map(Number);
    const V=[],N=[],I=[],M=[],links=[];
    function vertex(p,n,m){V.push(...p);N.push(...n);M.push(m)}
    const width=.91+length*.015,curve=(bend-6)*.018+(seed%8-4)*.011;
    const scale=.88+detail*.022;
    function blade(x,z){
      return [x*width,z+curve*x*x*1.9+(kind===1?-.23:kind===2?.18:0)*x*x];
    }
    for(const [name,start,count,offset,len] of src.H.groups){
      const head=/^(Mask|Maxilla|Nose|Mane|Crown|Ivories|Eye)/.test(name);
      const chain=name.startsWith("Link");
      const end=/^(Weight|Petals|Chasing)/.test(name);
      const steel=name==="Crescent"||name==="Scar";
      if(kind && (head||end||name==="Scar"))continue;
      if(chain&&kind===2){
        let x=0,z=0;
        for(let i=start;i<start+count;i++){x+=src.p0[3*i];z+=src.p0[3*i+2]}
        links.push([x/count,0,z/count]);continue;
      }
      const base=M.length-start;
      for(let i=start;i<start+count;i++){
        let x=src.p0[i*3],y=src.p0[i*3+1],z=src.p0[i*3+2],m=src.mt[i];
        if(steel){
          [x,z]=blade(x,z);
          if(kind===1&&m===98)m=74;
          if(kind===2&&m===98)m=100;
        }
        if(head&&name==="Crown"){x*=scale;z=.45+(z-.45)*scale}
        if(end){x=.682+(x-.682)*scale;y*=scale;z=.16+(z-.16)*scale}
        if(kind===1&&name==="Wrap")m=74;
        if(kind===2&&name==="Haft")m=73;
        vertex([x,y,z],src.nn.subarray(i*3,i*3+3),m);
      }
      for(let i=offset;i<offset+len;i++)I.push(base+src.ix[i]);
    }
    // Parallel sections along a centreline. All fittings share the blade's grip space.
    const unit=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n)};
    const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
    function sweep(path,mat,n=9){
      let ref=[0,1,0];
      path.forEach(([x,y,z,r],i)=>{
        const a=path[Math.max(i-1,0)],b=path[Math.min(i+1,path.length-1)];
        const axis=unit([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);
        if(Math.abs(axis[1])>.99&&!i)ref=[1,0,0];
        const u=unit(cross(axis,ref)),v=cross(u,axis);ref=v;
        const base=M.length;
        for(let j=0;j<n;j++){
          const t=tau*j/n,radial=u.map((h,k)=>h*cos(t)+v[k]*sin(t));
          vertex(radial.map((q,k)=>[x,y,z][k]+r*q),unit(radial.map((q,k)=>q-axis[k]*(b[3]-a[3])/(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1))),mat);
          if(i){const h=base+j,g=base+(j+1)%n;I.push(h-n,h,g,g,g-n,h-n)}
        }
      });
    }
    const series=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
    function ring(z,r,m){sweep(series(20,t=>[r*cos(t*tau),r*sin(t*tau),z,.003]),m,6)}
    for(let i=0;i<loss;i++)ring(.011+i*.013,.042,75);
    if(kind===1){
      // Articulated vertebrae along the outer arc, each with a hooked process.
      const n=9+Math.floor(detail*.48);
      for(let i=0;i<n;i++){
        const t=i/n,x=.026+.577*t,z=.438+.136*sin(x*4.36);
        const [a,b]=blade(x,z),r=.042-.021*t;
        sweep([[-.036,0,0],[-.022,0,.94],[.006,0,.73],[.017,0,1],[.028,0,.88],[.036,0,0]].map(([dx,y,f])=>[a+dx,y,b,r*f]),75,12);
        for(const h of [-1,1])sweep([[a,h*r*.4,b,r*.6],[a-.014,h*r,b+.045,r*.32],[a-.047,h*r*.95,b+.09*(1-.6*t),.0001]],75);
      }
      for(let i=0;i<3;i++)sweep(series(16,t=>[-.079*sin(PI*t),.023*(i-1),.323+.15*t,.013*sin(PI*t)]),75);
      for(let i=0;i<4;i++)ring(.273+.015*i,.044,62);
      // Folded mourning streamers.
      for(let i=0;i<3;i++)sweep(series(23,t=>[-.023-.18*t+.016*sin(10*t+i),.026*(i-1),.36-(.12+i*.095)*t+.02*sin(8*t+seed),.019*(1-t**5)]),74,7);
      const bell=(x,z,r)=>sweep([[0,0],[.14,.45],[.45,.58],[.83,.74],[1,1],[1.11,1],[1.11,.84],[.82,.64],[.59,.01]].map(([h,w])=>[x,0,z-h*r*1.7,r*w]),62,20);
      sweep([[.676,0,.16,.009],[.733,0,.155,.01],[.733,0,.031,.008]],74);
      bell(.733,.149,.068*scale);
      for(const [z,r] of [[.131,.034],[.091,.043],[.037,.073]])
        sweep(series(26,t=>[.733+r*scale*cos(t*tau),r*scale*sin(t*tau),.149+(z-.149)*scale,.004]),74,6);
      sweep([[.733,0,.047,.005],[.733,0,.019,.015],[.733,0,.001,0]],62);
    }else if(kind===2){
      const path=[[0,0,-.22],...links,[.69,0,.16]];
      for(const side of [-1,1]){
        sweep(path.map(([x,y,z],i)=>[x+.009*sin(i*.8)*side,.01*cos(i*.8)*side,z+.009*sin(i*.8)*side,.006]),side===1?73:62,7);
        sweep(series(32,t=>[.041*sin(t*12)*side,.04*cos(t*12)*side,.15+.28*t,.012]),73);
      }
      const branches=5+Math.floor(detail*.42);
      for(const h of [-1,1]){
        sweep(series(34,t=>{const [x,z]=blade(.58*t,.431+.143*sin(2.52*t));return [x,h*.014,z,.022*(1-t*.88)]}),73);
      }
      for(let i=0;i<branches;i++){
        const t=i/branches,[x,z]=blade(.55*t,.431+.143*sin(2.4*t));
        for(const side of [-1,1]){
          const h=(.176-.115*t)*(.78+.28*sin(seed+i*15+side));
          sweep([[x,0,z-.025,.021],[x-h*.24,.034*side,z+h*.5,.024],[x-h*(.46+.55*cos(i)),.045*side,z+h,.001]],i%3===0?75:100,5);
          sweep([[x,side*.018,z,.018],[x+.043,.025*side,z+.015,.01],[x+.079,.014*side,z+.04,.002]],73);
        }
      }
      for(let j=0;j<3;j++)sweep(series(24,t=>[-.18*t,.026*(j-1),.35+.19*t+.056*sin(5*t+j),.021*(1-t)]),73);
      for(const h of [-1,1])sweep([[.74+h*.03,0,.217,.001],[.74+h*.025,0,.178,.04*scale],[.74+h*.016,0,.136,.037],[.74,0,.065,.001]],100,7);
      for(let i=0;i<5;i++)sweep(series(11,t=>[.74+.069*cos(i*1.26+2*t)*sin(PI*t),.062*sin(i*1.26+2*t)*sin(PI*t),.069+.133*t,.005]),62,6);
    }
    const bb=[[1,1,1],[-1,-1,-1]];
    for(let i=0;i<V.length;i++){const a=i%3;bb[0][a]=Math.min(bb[0][a],V[i]);bb[1][a]=Math.max(bb[1][a],V[i])}
    const nn=new Float32Array(N),zero=new Float32Array(V.length);
    return {H:{bb,relic:"bloom_chain",nv:M.length,nt:I.length/3},nn,hn:nn,p0:new Float32Array(V),dl:zero,dw:zero,mt:new Float32Array(M),ix:new Uint16Array(I)};
  }
  return {index,build};
})();
;
// wing-shop-preview.js
// Preview inventory is office-wide. K exposure stays with its recipient.
const WingShop=(()=>{
  const cost=2500000;
  const pills={
    H1:["홍원 [H사] 하급 환","체력 10을 남깁니다.",1500000],
    H2:["홍원 [H사] 중급 환","중상으로 회복합니다 (최대 체력의 45%).",2500000],
    H3:["홍원 [H사] 상급 환","경상으로 회복합니다 (최대 체력의 75%).",3500000]
  };
  const products={
    ...pills,
    K:["K사 회복 앰플","살아 있는 해결사의 체력을 완전히 회복합니다. 대상마다 평생 3회까지 사용합니다."],
    T:["T사 시간제압장치","현재 예고된 적의 행동을 1회 건너뜁니다. 1급 이상, 보스, 뒤틀림, 혈귀와 환상체 등 특수 적에게는 통하지 않습니다."],
    W:["W사 긴급워프장치","즉시 전원 철수합니다. 의뢰 보상과 실패 정산 모두 없으며 사용한 물품은 돌아오지 않습니다."]
  };
  const catalog=[
    ["bow","활","화살",2],["crossbow","석궁","화살",2],["javelin","투창",null,0],
    ["dart","표창","표창",0],["star","수리검","수리검",0]
  ];
  function weapons(list,factory){
    return ["n15","m12","s15"].flatMap((ref,tier)=>{
      const peer=list.find(g=>g.id===ref);
      return catalog.map(([id,name,ammo,v])=>{
        const label=["양산","정식","상급"][tier]+" "+name;
        const g=factory("range-"+id+"-"+tier,tier,"비연 공방",label,"gun",{v,range:id,quality:tier,formName:name},peer.power,Math.round(peer.price*1.1));
        return {...g,attack:peer.attack,bonus:{...peer.bonus,tec:(peer.bonus.tec||0)+tier+1},
          projectile:ammo,ammoKey:ammo&&ammo+tier,ranged:true};
      });
    });
  }
  function supplies(s,items){
    return [...new Map(items.filter(g=>g.projectile).map(g=>[g.ammoKey,g])).values()].map(g=>supply(s,g)).join("");
  }
  async function observe(ctx){
    if(!count(S,"W"))return mgAbno(ctx);
    const out=await observeAbnormality(ctx);
    if(!out.combatEntry){
      for(const f of out.fxOut?.lakeSleepers||[])if(S.fixers.includes(f))await wellcheersVoyage(f);
      return out;
    }
    try{
      const result=await runPreviewAbnormalityCombat(out.combatEntry);
      return result?.warp?result:out.settleCombat(result);
    }finally{out.closeObservation()}
  }
  const count=(s,key)=>Math.max(0,s.wingStock?.[key]|0);
  function spend(s,key){
    if(!count(s,key))return false;
    s.wingStock[key]--;return true;
  }
  function grant(s,key,n){(s.wingStock??={})[key]=count(s,key)+n}
  const priceOf=key=>products[key]?.[2]??cost;
  // Only call for incoming attacks after mitigation, before checking for a knockout.
  function hit(s,p,damage,notes){
    const before=p.hp;
    p.hp=Math.max(0,before-damage);
    if(!(damage>0 && before>0 && before/p.max<=.18))return;
    const id=["H3","H2","H1"].find(k=>count(s,k));
    if(!id)return;
    spend(s,id);
    p.hp=id==="H1"?Math.min(10,p.max):Math.floor(p.max*(id==="H2"?.45:.75));
    notes.push(esc(p.name)+" · "+pills[id][0]+" 자동 사용 — "+(id==="H1"?"체력 "+p.hp:id==="H2"?"중상으로 회복":"경상으로 회복")+" (남은 수량 "+count(s,id)+"개)");
  }
  function buy(s,key,weapon){
    const supply=weapon?.projectile && weapon.id===key;
    const price=supply?Math.round(weapon.price*.75):priceOf(key);
    if((!supply&&!Object.hasOwn(products,key))||s.money<price)return false;
    s.money-=price;grant(s,supply?weapon.ammoKey:key,supply?10:1);return true;
  }
  function heal(s,f,p){
    if(!f||f.hp<=0||(p&&p.hp<=0)||(f.ampouleUses||0)>=3||!spend(s,"K"))return false;
    f.ampouleUses=(f.ampouleUses||0)+1;f.hp=f.hpMax;f._w=0;
    if(p){p.hp=p.shownHp=p.max;p.death=null}
    return true;
  }
  function immune(q,grade){
    return grade<=1||!!(q.hunt||q.boss||q.headUnit||q.hanaStar||q.arayaBoss||q.bloodfiend||q.abnoFoe||q.distFoe||q.previewRuins||q.kind==="특색 심사");
  }
  function panel(s){
    return '<p class="muted">사무소 공용 · 일회용</p><p>홍원 환은 치명상 상태에서 적의 공격으로 피해를 받을 때 자동으로 한 알을 사용합니다. 상급 → 중급 → 하급 순서로 사용합니다.</p><div class="list">'+
      Object.entries(products).map(([id,[title,desc]])=>`<div class="item"><div><b>${title}</b> · ${won(priceOf(id))} · 보유 ${count(s,id)}개<div class="d">${desc}</div></div><button data-wing-buy="${id}" ${s.money<priceOf(id)?"disabled":""}>구매</button></div>`).join("")+'</div><h4>앰플 투여</h4>'+
      s.fixers.map(f=>`<div class="item"><span>${esc(f.name)} · 체력 ${f.hp}/${f.hpMax} · 투여 ${f.ampouleUses||0}/3</span><button data-ampoule="${f.id}" ${!count(s,"K")||f.hp<=0||f.hp>=f.hpMax||f.ampouleUses>=3?"disabled":""}>회복</button></div>`).join("");
  }
  function supply(s,g){
    if(!g?.projectile)return "";
    const price=Math.round(g.price*.75);
    return `<div class="item"><div>${["양산","정식","상급"][g.tier]} ${g.projectile}${g.projectile==="화살"?" (활·석궁 공용)":""} · 보유 ${count(s,g.ammoKey)}발<div class="d">10발 묶음 · 최초 가격에서 25% 할인</div></div><button data-refill="${g.id}" ${s.money<price?"disabled":""}>${won(price)} 구매</button></div>`;
  }
  function controls(s,party,resist,stopped){
    if(!["K","T","W"].some(k=>count(s,k)))return "";
    const targets=party.map((p,i)=>p.hp>0&&p.f.hp>0&&(p.f.ampouleUses||0)<3&&(p.hp<p.max||p.f.hp<p.f.hpMax)?
      `<button data-wing="K" data-target="${i}">K사 회복 · ${esc(p.name)} (${p.f.ampouleUses||0}/3)</button>`:"").join("");
    return `<div style="flex:1 1 100%;display:flex;flex-wrap:wrap;gap:5px">${count(s,"K")?targets:""}${count(s,"T")?`<button data-wing="T" ${resist||stopped?"disabled":""}>T사 · ${resist?"시간제압 면역":stopped?"시간 정지 중":"시간제압 ×"+count(s,"T")}</button>`:""}${count(s,"W")?`<button data-wing="W">W사 긴급워프 ×${count(s,"W")}</button>`:""}</div>`;
  }
  // Restore the departure state while retaining purchases consumed in the field.
  function restore(s,before){
    const stock=s.wingStock;
    const uses=new Map(s.fixers.map(f=>[f.id,f.ampouleUses||0]));
    for(const key of Object.keys(s))if(!(key in before))delete s[key];
    Object.assign(s,before,{wingStock:stock});
    for(const f of s.fixers)if(uses.get(f.id)>(f.ampouleUses||0)){
      f.ampouleUses=uses.get(f.id);f.hp=f.hpMax;f._w=0;
    }
  }
  return {cost,priceOf,hit,products,weapons,count,spend,grant,buy,heal,immune,panel,supplies,observe,controls,restore};
})();
;
// bloom-sculpt-preview.js
// Local coordinates are metres. X crosses the edge, Y is depth and Z points forward.
// [family, socket X, socket Z, mounting radius, length of decorated section]
const BloomSculpt=(()=>{
  const sockets={
    double:["sword",0,.105,.052,.58],hwando:["sword",0,.106,.042,.46],
    katana:["sword",0,.108,.039,.76],dagger:["sword",-.038,.095,.037,.27],
    rapier:["sword",0,.097,.032,.49],
    labrys:["axe",0,.61,.057,.2],axe:["axe",0,.43,.046,.16],poleaxe:["axe",0,.66,.049,.18],
    short:["pole",0,.375,.038,.33],pike:["pole",0,1.12,.054,.35],
    lance:["pole",0,.205,.077,.86],moon:["pole",0,1.04,.052,.4],
    whip:["cord",0,.19,.036,.97],
    club:["impact",0,.49,.053,.17],cane:["impact",0,.654,.052,.25],
    mace:["impact",0,.539,.047,.23],tonfa:["impact",-.115,.293,.026,.23],
    pistol:["gun",.054,.095,.019,.104],rifle:["gun",.071,.27,.043,.35],
    bolt:["gun",.048,.39,.042,.55],
    fan:["fold",0,.109,.044,.41],branch:["tree",0,.159,.035,.56],
    lantern:["light",-.245,.75,.063,.32]
  };
  const {cos,sin,PI}=Math,T=2*PI;
  const series=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
  const unit=v=>{const d=Math.hypot(...v)||1;return v.map(x=>x/d)};
  const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
  function build(src,body,key){
    const [theme,reach,force,detail,loss,seed]=key.split("-").map(Number);
    const [group,X,Z,r,L]=sockets[body]||["range"];
    const V=Array.from(src.p0),N=Array.from(src.nn),I=Array.from(src.ix),M=Array.from(src.mt);
    const k=.86+force*.017+(seed%19)*.009,n=3+Math.floor(detail/4),phase=seed*.016;
    const dark=74,steel=71,gilt=62,silver=72,bone=75,gem=100,root=73;
    const shell=[98,74,73,62,71][theme];
    // Sweep a section with a transported frame so twisted tendrils have no UV seam.
    function sweep(path,mat,sides=8,depth=1){
      let ref=[0,1,0];
      path.forEach(([x,y,z,w],i)=>{
        const a=path[Math.max(i-1,0)],b=path[Math.min(i+1,path.length-1)];
        const d=b.slice(0,3).map((v,j)=>v-a[j]),axis=unit(d);
        if(!i&&Math.abs(axis[1])>.97)ref=[1,0,0];
        const u=unit(cross(axis,ref)),v=cross(u,axis);ref=v;
        const base=M.length,slope=(b[3]-a[3])/(Math.hypot(...d)||1);
        for(let j=0;j<sides;j++){
          const c=cos(T*j/sides),s=sin(T*j/sides);
          const normal=unit(u.map((h,l)=>h*c+v[l]*s/depth-axis[l]*slope));
          V.push(...u.map((h,l)=>[x,y,z][l]+w*(h*c+v[l]*s*depth)));
          N.push(...normal);M.push(mat);
          if(i){const h=base+j,g=base+(j+1)%sides;I.push(h-sides,h,g,g,g-sides,h-sides)}
        }
      });
    }
    function arc(x,y,z,rx,rz,w,mat,tilt=0){
      sweep(series(24,t=>[x+rx*cos(T*t),y+tilt*sin(T*t),z+rz*sin(T*t),w]),mat,6);
    }
    function band(x,z,radius,w,mat){
      sweep(series(16,t=>[x+radius*cos(T*t),radius*sin(T*t),z,w]),mat,6);
    }
    function point(a,b,w,m=gem){
      sweep([[...a,0],[...a.map((v,j)=>v*.74+b[j]*.26),w],[...a.map((v,j)=>v*.34+b[j]*.66),w*.77],[...b,.0001]],m,5);
    }
    if(group==="range"){
      const tier=src.tier,trim=tier===2?gilt:steel;
      const rod=(a,b,w,m)=>sweep([[...a,0],[...a.map((v,i)=>v*.995+b[i]*.005),w],[...b.map((v,i)=>v*.995+a[i]*.005),w],[...b,0]],m);
      if(body==="bow"||body==="crossbow"){
        const stock=body==="crossbow",z=stock?.39:0,len=(stock?.37:.65)+tier*.035;
        if(stock){
          sweep([[-.07,0,-.32,0],[-.07,0,-.31,.078],[-.01,0,-.07,.036],[0,0,.04,.05],[0,0,.45,.035],[0,0,.46,0]],root,8,.62);
          rod([-.13,0,-.05],[0,0,0],.025,dark);
          arc(-.058,0,.056,.032,.055,.006,steel);
          for(const h of [-1,1])rod([.036,.019*h,-.05],[.036,.019*h,.45],.009,trim);
        }
        for(const h of [-1,1]){
          const limb=t=>[len*h*t,0,z-.23*t*t+(.06+tier*.018)*Math.pow(t,8),.03-.021*t];
          sweep(series(24,limb),root,10,.68);
          sweep(series(15,t=>{const [x,y,f,w]=limb(.14+.76*t);return [x,y,f+w*.86,.006]}),trim);
          const tip=limb(1).slice(0,3);
          rod(tip,[0,0,-.23],.0028,bone);
          point(limb(.91).slice(0,3),tip,.016,steel);
          if(tier)arc(h*len*.29,0,z-.026,.079,.04,.007,trim);
          if(tier===2)arc(tip[0],0,tip[2],.037,.037,.007,gilt);
        }
        const x=stock?.052:.012,y=stock?0:.026;
        rod([x,y,-.23],[x,y,.51],.008,root);
        point([x,y,.478],[x,y,.6],.024,silver);
        for(const h of [-1,1])point([x+h*.022,y,-.216],[x,y,-.105],.011,bone);
      }else if(body==="star"){
        arc(0,0,0,.047,.047,.018,dark);
        arc(0,0,0,.031,.031,.005,trim);
        for(let j=0;j<4+tier;j++){
          const a=T*j/(4+tier);
          const at=(r,d,w)=>[cos(a+d)*r,0,sin(a+d)*r,w];
          sweep([at(.039,0,.016),at(.069,.05,.041),at(.105,.17,.021),at(.166,.39,0)],steel,6,.22);
          sweep([at(.051,-.54,0),at(.079,-.39,.008),at(.116,.05,.006),at(.166,.39,0)],silver,5,.29);
          if(tier)point([.049*cos(a),.011,.049*sin(a)],[.111*cos(a+.21),.005,.111*sin(a+.21)],.007,trim);
        }
      }else{
        const long=body==="javelin",z=long?.79:.078,w=long?.022:.014;
        rod([0,0,long?-.47:-.09],[0,0,z],w,long?root:dark);
        if(!long)arc(0,0,-.118,.03,.03,.007,trim);
        for(let i=-4;i<=4;i++)band(0,i*w*.91,w,.007,dark);
        for(let i=0;i<=tier;i++)band(0,z-i*.023,w+.002,.007,trim);
        const head=long?.31:.164;
        sweep([[0,0,z,w],[0,0,z+.04,.047],[0,0,z+head*.58,.026],[0,0,z+head,0]],silver,4,.32);
        point([0,0,z],[0,0,z+head*.95],.018,steel);
        for(const h of [-1,1])if(tier)point([0,0,z+.056],[h*.046,0,z-.008*tier],.013,trim);
        if(tier===2)arc(0,0,z+.022,.054,.031,.005,gilt);
      }
    }else{
    const gun=group==="gun", pole=group==="pole", blade=group==="sword";

    // Bend and taper the original forging without moving the grip or chamber.
    function warp(x,y,z){
      const t=Math.min(1,Math.max(0,(z-Z)/L));
      if(blade||pole){
        const bend=(body==="rapier"||body==="lance"||body==="pike"||body==="double"?0:1);
        x=X+(x-X)*(1+t*(.06*force-.16))+bend*t*t*r*([.85,-.6,1.4,.35,-.2][theme]+(seed%11-5)*.057);
        z+=t*L*(reach-6)*.013;
      }else if(group==="axe"){
        const f=Math.min(1,Math.abs(x)/.14);
        x*=1+f*(.015*force+.036*theme);
        z+=f*f*([.052,-.046,.081,-.02,.025][theme]+.002*reach);
      }else if(group==="impact"&&z>Z){
        x=X+(x-X)*(1+t*(k-.75));y*=1+t*(k-.75);
      }else if(group==="cord")x+=t*.075*sin(9*t+phase);
      else if(group==="fold"&&z>.06)z+=(z-.06)*(.03*theme+.009*force);
      else if(group==="tree"&&z>.159)x+=t*.093*sin(5*t+phase);
      return [x,y,z];
    }
    for(let i=0;i<M.length;i++){
      const j=i*3,[x,y,z]=warp(V[j],V[j+1],V[j+2]);
      V[j]=x;V[j+1]=y;V[j+2]=z;
      if((M[i]===71||M[i]===43)&&theme===0)M[i]=98;
      if(M[i]===70)M[i]=gem;
    }
    const at=(x,y,z,w)=>[X+x*r,y*r,Z+z*r,w*r];
    function socket(rows,mat,depth=1,sides=9){sweep(rows.map(p=>at(...p)),mat,sides,depth)}
    // A different structure carries the focus in each learned family.
    for(const h of [-1,1]){
      if(theme===0){
        for(let i=0;i<4;i++){
          const a=.52+i*.27;
          socket([[0,h*.35,1,.32],[h*a,.06,.35-i*.26,.47],[h*(a+.62),0,-.23-i*.39,.32],[h*(a+.78),0,-1.28*k-i*.34,.001]],i%2?steel:dark,.69);
        }
        socket([[h*.15,0,0,.51],[h*1.55,0,-.16,.37],[h*2.29,0,.4,.18],[h*2.42,0,1.11,.081],[h*2.08,0,1.58,0]],steel);
        socket([[h*.18,0,.7,.34],[h*.86,0,1.24,.29],[h*.61,0,2.04,.14],[h*.25,0,2.28,0]],dark);
      }else if(theme===1){
        const count=body==="pistol"?3:5;
        for(let j=0;j<count;j++){
          const z=.4-j*.59;
          socket([[0,0,z,.34],[h*.7,0,z-.19,.27],[h*(1.43-.11*j),0,z+.13,.16],[h*(1.64-.12*j),0,z+.41,.001]],bone);
        }
        sweep(series(21,t=>[X-r*(.5+t*(1.8+h*.57)+.44*sin(8*t)),h*r*(.41+.44*sin(7*t+phase)),Z-r*(2.3+t*(4.7+h)),r*(.39+.12*cos(t*12))*(1-t**4)]),dark,8,.22);
      }else if(theme===2){
        for(let j=0;j<4;j++){
          const size=(1.7+sin(phase+j*2)*.87)*k;
          point(at(h*.28,0,j*.31,0).slice(0,3),at(h*size,h*.46,1.81-j*1.12,0).slice(0,3),r*.42,j===1?bone:gem);
        }
        sweep(series(32,t=>[X+h*r*(1.03+.37*sin(9*t))*sin(12*t),h*r*.93*cos(12*t),Z+r*(2-6*t),r*(.22-.14*t)]),root);
      }else if(theme===3){
        for(let j=0;j<5;j++){
          const z=.61-j*(.33+.009*detail);
          socket([[0,0,z,.28],[h*.79,0,z+.1,.46],[h*(1.5-j*.14),0,z+.49,.34],[h*(2.1+.063*detail-j*.23),0,z+1.35-j*.32,0]],j%2?gilt:silver,.39);
        }
      }else{
        arc(X,h*r*.44,Z,r*(1.31+.041*reach+h*.34),r*(1.37+.035*detail-h*.34),r*.099,gilt,h*r*(.48+.18*sin(phase)));
        socket([[0,0,-.91,.35],[h*1.18,0,-.56,.22],[h*2.1,0,1,.03]],steel);
      }
      // Inset stone and bezel on both sides.
      const inset=body==="lantern"?2.18:gun?1.15:.91;
      arc(X,h*r*inset,Z,r*.56,r*.74,r*.083,gilt);
      socket([[0,h*inset,-.63,0],[0,h*inset,0,.48],[0,h*inset,.63,0]],gem,.6,6);
    }
    if(theme===1){
      const x=X-2.25*r,z=Z-1.71*r;
      sweep([[X,0,Z,r*.07],[x,0,z,r*.07]],gilt);
      sweep([[0,0],[.31,.48],[1,.63],[1.38,.94],[1.55,.92],[1.55,.76],[.9,.45],[.69,0]].map(([u,w])=>[x-u*r,0,z,w*r]),gilt,16);
      sweep([[x-r,0,z,r*.05],[x-1.75*r,0,z,.14*r],[x-1.94*r,0,z,0]],bone);
    }
    for(let j=0;j<loss;j++)band(X,Z-r*(1.6+j*.29),r*.91,.069*r,bone);
    // The working end and secondary silhouette depend on weapon construction.
    if(blade||pole){
      for(const h of [-1,1]){
        const line=series(22,t=>{
          const u=t*(.48+.017*detail);
          const cx=({dagger:-.056*sin(PI*u),katana:.042*u*u,hwando:.055*u*u,moon:.075*u*u}[body]||0);
          const radius=body==="lance"?1.06*(1-u*.76):.49;
          return [...warp(X+cx+h*r*radius*(1-t),h*(body==="lance"?radius*.75*r:.017),Z+L*u),.062*r*(1-t**3)];
        });
        sweep(line,theme===2?root:gilt,6);
        if(body==="rapier"||body==="hwando")sweep(series(18,t=>[h*r*2.6*sin(t*PI),r*.58*cos(t*PI),Z-.196*t,r*.127]),shell);
        if(body==="katana"||body==="moon")sweep(series(21,t=>[h*r*(.52+sin(8*t)*t),r*.19,Z-r*(.42+5*t),.22*r*(1-t*t)]),theme===1?dark:gem,7,.4);
        if(body==="pike"||body==="short")socket([[0,0,-1,.31],[h*1.41,0,.39,.25],[h*1.86,0,body==="pike"?3.9:2.35,0]],shell,.57);
        if((body==="double"||body==="dagger")&&theme===0)for(let i=0;i<n;i++){
          const z=Z+.09+i*r*.66,side=body==="dagger"?-1:1;
          point([X,0,z],[X+h*r*1.4+(side-1)*r*.47,0,z-.058],r*.19,shell);
        }
        if(body==="lance")sweep(series(32,t=>[r*h*(1-t)*1.24*sin(8*t),r*h*(1-t)*1.24*cos(8*t),Z+.94*t,.009*(1-t)]),gilt);
      }
    }else if(group==="axe"){
      for(const side of body==="labrys"?[-1,1]:[1]){
        for(let i=0;i<n+1;i++){
          const a=(i/n-.5)*1.89;
          const rim=body==="labrys"?.191:.164;
          const d=[1.09,.86,1.14,.91,.8][theme];
          point(warp(side*.084,0,Z),warp(side*rim*cos(a)*d,0,Z+rim*sin(a)*1.19),.026,i%2?steel:shell);
        }
      }
      if(body==="poleaxe")for(const h of [-1,1])point([0,0,Z+.06],[h*.085,0,Z+.224],.022,gilt);
      if(body==="axe")arc(-.093,0,Z,.055,.066,.009,gilt);
    }else if(gun){
      const barrel=body==="pistol"?.068:body==="rifle"?.052:.067;
      const end=body==="pistol"?.231:body==="rifle"?.732:.933;
      for(let j=0;j<n;j++)band(barrel,end-r*(j*.31+.18),r*(body==="pistol"?.94:.57),.082*r,shell);
      for(const h of [-1,1]){
        sweep(series(29,t=>[X+h*r*.88*sin(t*11),r*h*cos(t*11),Z-L*.32+t*L,r*.116]),theme===2?root:gilt);
        point([barrel,0,end-r*1.6],[barrel+h*r*1.09,0,end+r*.77],.27*r,shell);
      }
      if(body==="bolt"){
        for(const z of [.024,.162])sweep([[.063,0,z,.011],[.142,0,z,.013]],dark);
        sweep([[-.044,.037],[-.014,.037],[.022,.021],[.157,.021],[.205,.041],[.239,.041]].map(([z,w])=>[.144,0,z,w]),dark,14);
        for(const z of [-.044,.232])band(.144,z,.039,.004,gilt);
        point([.144,0,.232],[.144,0,.245],.034,gem);
      }else if(body==="pistol")arc(.048,.036,.048,.025,.026,.004,gilt);
      else for(let j=0;j<4;j++)point([-.021,0,.116+j*.012],[-.131,0,.14+j*.019],.01,shell);
    }else if(group==="cord"){
      for(let i=0;i<7+n;i++){
        const t=(i+1)/(8+n),z=.2+t,x=.158*sin(t*6.1)*t;
        point(warp(x,0,z),warp(x+(i%2?1:-1)*r*1.52,0,z-.035),r*.33,i%2?shell:gem);
      }
    }else if(group==="impact"){
      if(body==="cane"){
        arc(0,0,.84,.214,.205,.008,gilt,.03);
        for(let j=0;j<n+3;j++){
          const a=T*j/(n+3);
          point([.18*cos(a),0,.84+.18*sin(a)],[.249*cos(a),0,.84+.25*sin(a)],.019,gem);
        }
      }else if(body==="tonfa"){
        for(const h of [-1,1])sweep(series(24,t=>[X+h*.043*sin(PI*t),.021*h,.031+.48*t,.006]),shell);
        band(X,.53,.032,.007,gilt);
      }else{
        const count=body==="mace"?6:9;
        for(let j=0;j<count;j++){
          const a=T*j/count;
          const radius=body==="mace"?.123:.103;
          point([0,0,Z+.036],[radius*cos(a),radius*sin(a),Z+(body==="mace"?.228:.14)],.028,j%2?shell:steel);
        }
      }
    }else if(group==="fold"){
      for(let j=0;j<=16;j++){
        const a=(j-8)*.148,tip=.528+.05*(j%2)+.018*sin(j+phase);
        point(warp(.395*sin(a),0,.06+.395*cos(a)),warp(tip*sin(a),0,.06+tip*cos(a)),.024,j%2?shell:gem);
      }
    }else if(group==="tree"){
      for(let i=0;i<8;i++){
        const h=(-1)**i,x=.033*sin(1.7*i)+h*(.14-.008*i),z=.26+i*.081;
        for(let j=-1;j<=1;j++)point(warp(x,0,z),warp(x+h*(.075+.025*cos(j)),.045*j,z+.08*j),.016,j===0?gem:shell);
      }
    }else if(group==="light"){
      for(const h of [-1,1])for(const j of [-1,1]){
        const z=.75+h*.132,y=.133*j;
        sweep(series(22,t=>[-.246-.35*t,y,z+.044*h*sin(t*PI),.009]),shell);
        point([-.59,y,z],[-.722,y,z+.038*h],.026,gem);
      }
      for(const h of [-1,1])arc(-.42,.13*h,.75,.119,.091,.008,gilt);
    }
    }
    const bb=[[Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]];
    for(let i=0;i<V.length;i++){const a=i%3;bb[0][a]=Math.min(bb[0][a],V[i]);bb[1][a]=Math.max(bb[1][a],V[i])}
    const nn=new Float32Array(N),dl=new Float32Array(V.length),dw=new Float32Array(V.length);
    dl.set(src.dl);dw.set(src.dw);
    return {H:{...src.H,bb,nv:M.length,nt:I.length/3,personal:true},nn,hn:nn,p0:new Float32Array(V),dl,dw,mt:new Float32Array(M),ix:M.length<65536?new Uint16Array(I):new Uint32Array(I)};
  }
  function ranged(body,tier){
    return build({p0:[],nn:[],ix:[],mt:[],dl:[],dw:[],tier},body,"0-0-0-0-0-0");
  }
  // Transform whole assemblies to keep inlays seated across every saved history.
  function sword(src,body,key){
    const [,reach,force,detail,loss,seed]=key.split("-").map(Number);
    const bb=[[Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]];
    if(/^regalia_(double|hwando)_/.test(src.H.relic))src.dl.set(src.p0); // original coordinates for the relief bake
    const max=src.H.bb[1][2],length=.94+.011*reach;
    for(let i=0;i<src.p0.length;i+=3){
      const z=src.p0[i+2],t=Math.max(0,(z-.11)/(max-.11));
      const h=Math.max(0,1-Math.abs(z-.1)*5);
      src.p0[i]*=1+(.014*force-.07)*t+h*(detail*.013-.08+loss*.01);
      if(["hwando","katana","dagger"].includes(body))src.p0[i]+=(seed%37-18)*.00095*t*t;
      if(z>.11)src.p0[i+2]=.11+(z-.11)*length;
      for(let j=0;j<3;j++){
        const v=src.p0[i+j];bb[0][j]=Math.min(bb[0][j],v);bb[1][j]=Math.max(bb[1][j],v);
      }
    }
    return {...src,H:{...src.H,personal:true,bb}};
  }
  return {build,sockets,ranged,sword};
})();
;
// ego-memory-preview.js
// Local weighted nearest-neighbour model. Training examples are authored play histories,
// not player save files. Only the inferred appearance and its evidence are persisted.
const EgoMemory=(()=>{
  const labels={escort:"호위 성공",spare:"제압",search:"수색",precision:"정밀",abno:"환상체 의뢰",kill:"사살",hunt:"뒤틀림 토벌",solo:"단독 출동",chase:"추격",grief:"동료 상실",heavy:"중상 이상",fail:"의뢰 실패",crew:"단체 출동"};
  const forms={
    shelter:["등을 맡긴 자리","broad","scale","jade","pulse","petal","서로 포개진 깃이 손등을 감싼다."],
    watch:["감기지 않는 눈","needle","tide","ice","ray","mote","고리 안쪽의 눈동자가 희미하게 빛난다."],
    thorn:["남은 이빨","broad","vein","ruby","fault","ember","휘어진 가시가 손잡이를 향해 돋아났다."],
    wake:["뒤늦은 바람","needle","weave","gold","crescent","rain","가느다란 날개가 뒤로 길게 뻗었다."],
    vigil:["빈 의자","flat","tide","iris","prism","echo","두 고리 아래에 작은 추들이 매달렸다."],
    mend:["다시 핀 자리","flat","vein","coral","flare","shard","갈라진 금속 틈에서 꽃잎이 벌어졌다."]
  };
  const examples={
    shelter:[{escort:8},{spare:6},{crew:10},{escort:4,crew:7,spare:5}],
    watch:[{precision:7,search:4},{search:8},{abno:6},{search:8,solo:4},{abno:6,crew:7}],
    thorn:[{kill:9},{hunt:4},{hunt:4,kill:8,crew:9},{kill:7,solo:6}],
    wake:[{solo:8},{chase:9},{solo:5,chase:4},{chase:6,spare:4}],
    vigil:[{grief:2},{grief:1,crew:5},{grief:2,heavy:2,fail:3},{grief:1,solo:6}],
    mend:[{heavy:5},{fail:6},{heavy:3,fail:4},{fail:4,heavy:4,crew:7}]
  };
  const keys=Object.keys(labels);
  function vector(life){
    const v=keys.map(k=>Math.log1p(Math.max(0,Number(life[k])||0))*({grief:3,crew:.45,solo:.65,heavy:1.3}[k]||1));
    const n=Math.hypot(...v)||1;
    return v.map(x=>x/n);
  }
  const training=Object.entries(examples).flatMap(([id,rows])=>rows.map(row=>({id,v:vector(row)})));
  // Classify the body separately from its ornament. Vectors describe representative
  // histories, with a smaller prior for accumulated weapon experience and character.
  const bodies={
    double:["양날검","blade",0,{escort:7,spare:5},"정의감"],
    hwando:["환도","blade",4,{chase:8,spare:4,precision:5,search:3},"침착함"],
    katana:["카타나","long",1,{solo:9,kill:7},"오만함"],
    dagger:["단검","blade",3,{solo:9,chase:6},"냉소"],
    rapier:["레이피어","rapier",0,{search:8,spare:6},"신중함"],
    labrys:["양날도끼","blunt",3,{kill:10,heavy:5},"광기"],
    axe:["외날도끼","blunt",3,{kill:9,chase:5},"충동적"],
    poleaxe:["한손 폴엑스","blunt",3,{hunt:7,crew:7},"헌신"],
    short:["단창","spear",0,{chase:10},"충동적"],
    pike:["장창","spear",2,{escort:8,crew:10},"헌신"],
    lance:["랜스 · 기마창","lance",0,{hunt:8,chase:10},"오만함"],
    moon:["월","spear",4,{hunt:8,grief:1},"비관적"],
    whip:["채찍","staff",0,{spare:9,chase:5,crew:8},"집요함"],
    chain:["사슬낫","long",1,{hunt:7,solo:7},"집요함"],
    club:["몽둥이","blunt",2,{heavy:6,fail:5},"공격적"],
    cane:["지팡이","staff",1,{escort:8,heavy:4},"다정함"],
    mace:["메이스","blunt",1,{hunt:8,kill:9},"공격적"],
    tonfa:["톤파","blunt",0,{spare:12},"정의감"],
    pistol:["권총","gun",3,{solo:7,search:7},"무심함"],
    rifle:["소총","gun",2,{crew:8,kill:7},"냉소"],
    bolt:["볼트액션 저격총","gun",2,{search:7,kill:6,solo:8},"신중함"],
    fan:["접부채","blade",1,{abno:6,spare:7},"낙천적"],
    branch:["꽃가지","staff",1,{fail:5,grief:2},"다정함"],
    lantern:["길잡이 등불","staff",0,{search:6,abno:7},"소심함"]
  };
  const profiles=Object.entries(bodies).map(([id,[,kind,,life,trait]])=>({id,kind,trait,v:vector(life)}));
  function selectBody(f){
    const x=vector(f.life||{}), usage=f.wuse||{};
    const peak=Math.max(1,...profiles.map(p=>Number(usage[p.kind])||0));
    const held=f.ego.initialWeapon?.kind||f.gear?.weapon?.wtype;
    const seed=[f.personality,f.precious?.kind,f.precious?.name,f.id].join("|");
    let high=-Infinity,best;
    for(const p of profiles){
      let h=17;
      for(const c of p.id+seed)h=Math.imul(h^c.charCodeAt(0),16777619);
      const practice=Number(f.formUse?.[p.id])||0;
      const familiarity=practice/(practice+6);
      const score=.65*familiarity+p.v.reduce((n,v,i)=>n+v*x[i],0)
        +(.1+.84*peak/(peak+12))*(Number(usage[p.kind])||0)/peak + (p.kind===held ? .07:0)
        +(p.trait===f.personality ? .085:0)+.014*((h>>>0)/4294967296);
      if(score>high){high=score;best=p.id;}
    }
    return best;
  }
  function spec(id){
    const [formName,kind,v]=bodies[id];
    return {...defaultSpec(kind),v,formName,bloom:id,...(id==="whip"?{form:"whip"}:id==="chain"?{form:"scythe"}:{})};
  }
  function look(f){
    const m=ensure(f);
    if(!m)return null;
    return f.ego.look || spec(m.body);
  }
  function infer(f){
    const life=f.life||{}, x=vector(life);
    const ranked=keys.filter((k,i)=>x[i]>0).sort((a,b)=>x[keys.indexOf(b)]-x[keys.indexOf(a)]);
    const votes={};
    for(const {id,d} of training.map(({id,v})=>({id,d:v.reduce((sum,t,i)=>sum+(t-x[i])**2,0)})).sort((a,b)=>a.d-b.d).slice(0,3))
      votes[id]=(votes[id]||0)+1/(.025+d);
    const [first,second]=Object.keys(votes).sort((a,b)=>votes[b]-votes[a]);
    const id=ranked.length?first:"mend";
    const echo=second && votes[second]>.32*votes[first]?second:id;
    const evidence=ranked.slice(0,3).map(k=>labels[k]+" "+Math.floor(life[k])+"회").join(" · ");
    return {id,echo,evidence,depth:Math.min(1,Math.log1p(ranked.reduce((n,k)=>n+Number(life[k]),0))/5)};
  }
  function ensure(f){
    const e=f?.ego;
    if(!e||!["weapon","both"].includes(e.type))return null;
    if(!Object.hasOwn(forms,e.memory?.id))e.memory=infer(f);
    if(!Object.hasOwn(bodies,e.memory.body)){
      e.memory.body=selectBody(f);
      e.memory.kind=bodies[e.memory.body][1];
      // Keep the original evidence even after later sorties or a change in personality.
      e.memory.practice=Math.max(0,Math.floor(Number(f.wuse?.[e.memory.kind])||0));
      e.memory.affinity=f.personality===bodies[e.memory.body][4]?f.personality:"";
    }
    if(typeof ChainLife!=="undefined")ChainLife.finish(f,e.memory);
    return e.memory;
  }
  function automatic(f){
    const m=ensure(f);
    if(!m)return null;
    if(m.chain && (!f.ego.look||f.ego.look.bloom)){
      const [,pigment,main,sub]=(f.ego.look?.bloom||m.body)==="chain"?ChainLife.motifs[m.chain.type]:ChainLife.styles[m.chain.theme];
      return {motif:m.id,profile:"none",finish:"vein",pigment,main,sub};
    }
    const [,profile,finish,pigment,main,sub]=forms[m.id];
    const accent=Object.hasOwn(forms,m.echo)?forms[m.echo]:forms[m.id];
    return {motif:m.id,profile,finish:accent[2]||finish,pigment,main,sub:accent[5]||sub};
  }
  function art(f){
    const m=ensure(f);
    if(!m)return null;
    const a=f.ego.art||automatic(f);
    return {...WeaponArts.settings(a),motif:a.motif==="none"?"none":m.id,depth:m.depth,intent:m.chain?.intent?.profile,chainKey:m.chain?.key,shapeKey:m.chain?.shape,seal:m.chain?.will?.seal,atelier:m.chain?.atelier};
  }
  function describe(f){
    const m=ensure(f);if(!m)return "";
    const name=f.ego.look ? f.ego.look.formName : bodies[m.body][0];
    const details=[m.evidence||"출동 기록이 없어 첫 개화의 꽃을 피웠다."];
    if(!f.ego.look || f.ego.look.bloom===m.body){
      if(m.practice && m.chain?.will?.kind!==m.kind && typeof WEAPON_KINDS!=="undefined" && WEAPON_KINDS[m.kind])
        details.push(WEAPON_KINDS[m.kind].n+" 사용 "+m.practice+"회");
      if(m.affinity)details.push("성격 · "+m.affinity);
    }
    if(m.chain?.intent && (!f.ego.look||f.ego.look.bloom) && BloomIntent.supported.includes(f.ego.look?.bloom||m.body))
      return name+" · "+BloomIntent.prompt(m.chain,f.ego.look?.bloom||m.body);
    if(m.chain && (!f.ego.look||f.ego.look.bloom))
      return name+" · "+ChainLife.explain(m.chain,f.ego.look?.bloom||m.body)+" · "+details.join(" · ");
    return (name?name+" ":"")+"「"+forms[m.id][0]+"」 "+forms[m.id][6]+" · "+details.join(" · ");
  }
  return {selectBody,ensure,automatic,art,describe,forms,bodies,look,spec};
})();
;
// weapon-arts-preview.js
/* Preview-only cosmetic choices. Keys are stable across saves. */
const WeaponArts = (() => {
  const choices = {
    profile:{none:"기본",needle:"침형",broad:"중량형",flat:"편평형"},
    finish:{none:"기본",vein:"광맥",scale:"비늘",weave:"교차 직조",tide:"물결 각인"},
    pigment:{silver:"은백",amber:"호박",ruby:"석류",jade:"비취",iris:"보랏빛",ice:"빙청",copper:"구리",cinnabar:"주홍",coral:"산호",orchid:"자홍",plum:"자수정",indigo:"남빛",sea:"청록",lime:"연두",gold:"황금",pearl:"진주"},
    main:{none:"기본 공격",crescent:"초승달",fault:"균열",pulse:"동심파",ray:"관통광",flare:"불기둥",prism:"결정창"},
    sub:{none:"없음",ember:"잔불",petal:"꽃잎",shard:"파편",mote:"반딧불",echo:"잔향",rain:"은비"}
  };
  const colors={silver:"#dbebff",amber:"#ffb44d",ruby:"#fb445d",jade:"#46d8ac",iris:"#b29aff",ice:"#62cffa",copper:"#c77c51",cinnabar:"#ff542e",coral:"#ff919a",orchid:"#ed4aae",plum:"#844ef4",indigo:"#576af5",sea:"#25c5cd",lime:"#add950",gold:"#ffda57",pearl:"#f8d9c9"};
  const defaults={profile:"none",finish:"none",pigment:"silver",main:"none",sub:"none"};
  const profiles={needle:[.70,.75,1.18],broad:[1.42,1.35,.86],flat:[1.25,.58,1.03]};
  function profileMatrix(art){
    const scale=profiles[art?.profile];
    if(!scale)return null;
    const [x,y,z]=scale;
    return [x,0,0,0,0,y,0,0,0,0,z,0];
  }
  function settings(saved){
    return Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,Object.hasOwn(choices[k],saved?.[k])?saved[k]:v]));
  }

  function impact(c,x,y,r,face,ms,main,sub,color){
    if(ms<0||ms>=640||(main==="none"&&sub==="none"))return;
    const t=ms/640,q=1-(1-t)**3,fade=(1-t)**1.35,layers=[];
    // Each stamp is a sampled image with its own timing, aspect and flow.
    const stamp=(tile,cx,cy,w,h,angle,alpha,hot=.35)=>layers.push([tile,cx,cy,w,h,angle,Math.min(1,alpha*fade),hot]);
    if(main==="crescent"){
      stamp(0,.05,-.08,1.15+q,1.2+.45*q,-.2+.38*q,1.35);
      stamp(2,-.20,-.04,.98,1.12,-.18,.56);
    }else if(main==="fault"){
      stamp(1,0,0,1.3+q,1.1+q,.48,1.4,.75);
      stamp(3,.15,.03,1.7,.75,-.42,.95);
    }else if(main==="pulse"){
      stamp(3,0,-.21*q,1.15+q*1.65,1.28-q*.28,0,1.48);
      stamp(2,0,.08,1+q,.52,-.15,.73);
    }else if(main==="ray"){
      stamp(0,.12,0,1.38+q*1.5,.30,-.14,1.65);
      stamp(1,.22,0,.93,1.02,.23,1.26,.85);
    }else if(main==="flare"){
      stamp(2,.04,-q*.47,1.25,1.2+q*1.4,-.14,1.48);
      stamp(3,0,-.16*q,1.32,1.48+q*.46,0,1.35,.7);
    }else if(main==="prism"){
      stamp(1,0,0,1.31+q,1.28+q,-.55,1.46,.85);
      stamp(0,.18,-.14,1.20,.48,-.58,1);
    }
    if(sub==="echo"){
      stamp(2,0,.04,.96+q*1.55,.73+q*.65,.30+.42*t,1);
    }else if(sub!=="none"){
      const tile={ember:3,petal:2,shard:1,mote:1,rain:0}[sub];
      for(let i=0;i<7;i++){
        const angle=i*2.4+.2,dist=.16+q*(.48+(i%3)*.24);
        const cx=Math.cos(angle)*dist, cy=Math.sin(angle)*dist*.58;
        if(sub==="ember")stamp(tile,cx,cy-t*.42,.22,.34,angle,.98);
        if(sub==="petal")stamp(tile,cx,cy+t*t*.28,.42,.22,angle+t*1.6,1.25);
        if(sub==="shard")stamp(tile,cx,cy,.44,.20,angle,1.32);
        if(sub==="mote")stamp(tile,cx*.81,cy-t*.35,.29,.27,angle,.76+.32*Math.sin(i+t*8),.85);
        if(sub==="rain")stamp(tile,cx,cy+t*t*.58,.48,.12,-1.09,1.27);
      }
    }
    ImpactMaterial.draw(c,x,y,r,face,t,color,layers);
  }

  function drawHit(c,e,ms){
    if(e.id==="laevateinn" && ms>=(e.special?0:-90) && typeof RelicAttackFX!=="undefined" &&
       RelicAttackFX.draw(c,e,ms))return;
    if(e.id==="laevateinn" && ms<0)return;
    if(e.id==="gungnir" && typeof RelicAttackFX!=="undefined" && RelicAttackFX.draw(c,e,ms))return;
    if(e.id==="gungnir" && ms<0)return;
    RelicImpact.draw(c,e,ms);
  }

  // Keep the same impact engine as ordinary weapons underneath the relic's own fire mesh.
  function baseSlash(V,e,delay){
    if(!V)return;
    if(e.id==="gungnir"){
      const R=(e.R||76)*(e.seal===2?.88:e.seal===1?.94:1), face=e.face||1;
      const gold=[1,.78,.29], spark=[1,.91,.54];
      const move=e.gungnirMove||(e.special?"signature":"pierce"), thrown=["throw","signature"].includes(move);
      if(!thrown){
        slashAt(V,"spear",e.x,e.y,R*(move==="plant"?1.22:1.02),{face,style:"thrust",glow:"#ffcb45",sparkCol:spark,delay});
        if(move==="plant")V.hit(e.x,e.y,{dir:face===1?0:Math.PI,pow:1.3,R:R*.95,col:spark,nSpark:34,spread:1.4,dust:7,cut:false,delay});
      }else{
        V.hit(e.x,e.y,{dir:face===1?0:Math.PI,pow:move==="signature"?1.45:1.30,R:R*1.10,col:spark,nSpark:42,spread:1.2,dust:6,cut:false,delay});
      }
      return;
    }
    if(e.id!=="laevateinn"||e.special)return;
    const style=["down","smash","diag","up"].includes(e.style)?"down":"horiz";
    const R=(e.R||76)*(e.seal===2?.88:e.seal===1?.94:1);
    slashAt(V,"great",e.x,e.y,R,{face:e.face||1,style,glow:"#ffad42",
      groundY:e.groundY,fromX:e.fromX,fromY:e.fromY,sparkCol:[1,.79,.37],delay});
  }

  function wisps(c,base,tip,t,h){
    const len=Math.hypot(tip[0]-base[0],tip[1]-base[1]);if(len<1)return;
    const x=(base[0]+tip[0])*.5,y=(base[1]+tip[1])*.5,r=Math.max(h*.27,len*.40),layers=[];
    for(let i=0;i<3;i++){
      const phase=(t*.83+i*.33)%1,u=.25+i*.29;
      layers.push([2,(base[0]+(tip[0]-base[0])*u-x)/r,(base[1]+(tip[1]-base[1])*u-phase*h*.085-y)/r,
        .19*h/r,.30*h/r,Math.sin(t+i)*.25,.42*Math.sin(phase*Math.PI),0]);
    }
    ImpactMaterial.draw(c,x,y,r,1,.22,"#ffbc80",layers);
  }

  function pose(id,atk,t){
    return RelicMotion.sample(id,atk);
  }

  async function edit(f){
    if(!egoHasWeapon(f.ego))return;
    const draft=EgoMemory.art(f), look=EgoMemory.look(f);
    const spec={...defaultSpec(look.kind),...look};
    const labels={profile:"무기 윤곽",finish:"무기 표면",pigment:"꾸밈색",main:"메인 명중 효과",sub:"서브 명중 효과"};
    const fields=Object.entries(labels).map(([k,label])=>`<label class="fg-row">${label}<select data-ego-art="${k}">${Object.entries(choices[k]).map(([v,n])=>`<option value="${v}" ${draft[k]===v?"selected":""}>${n}</option>`).join("")}</select></label>`).join("");
    const ok=await modal("개화 E.G.O 꾸미기",`<p>${esc(EgoMemory.describe(f))}</p><button type="button" data-memory-reset>행적에 맞춰 복원</button> <label><input type="checkbox" data-memory-on ${draft.motif!=="none"?"checked":""}> 행적 장식 표시</label><canvas width="520" height="152" style="width:100%;background:#10141b;border-radius:6px"></canvas>${fields}<div role="group" aria-label="꾸밈색 견본" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${Object.entries(colors).map(([k,v])=>'<button type="button" data-swatch="'+k+'" aria-label="'+choices.pigment[k]+'" title="'+choices.pigment[k]+'" style="height:26px;width:26px;min-width:0;border-radius:50%;background:'+v+'"></button>').join("")}</div>`,[{t:"취소",v:false},{t:"적용",v:true,primary:true}],true,root=>{
      const cv=root.querySelector("canvas"),c=cv.getContext("2d"),start=performance.now();
      const updateSwatches=()=>root.querySelectorAll("[data-swatch]").forEach(b=>{
        const selected=b.dataset.swatch===draft.pigment;
        b.setAttribute("aria-pressed",String(selected));
        b.style.outline=selected?"2px solid white":"";
      });
      updateSwatches();
      const show=root.querySelector("[data-memory-on]");
      show.onchange=()=>{draft.motif=show.checked?f.ego.memory.id:"none";};
      root.querySelector("[data-memory-reset]").onclick=()=>{
        Object.assign(draft,EgoMemory.automatic(f));show.checked=true;
        root.querySelectorAll("[data-ego-art]").forEach(el=>el.value=draft[el.dataset.egoArt]);
        updateSwatches();
      };
      root.addEventListener("click",e=>{
        const k=e.target.closest("[data-swatch]")?.dataset.swatch;if(!k)return;
        draft.pigment=k;root.querySelector('[data-ego-art="pigment"]').value=k;updateSwatches();
      });
      root.onchange=e=>{const k=e.target.dataset.egoArt;if(Object.hasOwn(choices,k)&&Object.hasOwn(choices[k],e.target.value))draft[k]=e.target.value;updateSwatches();};
      function draw(now){
        if(!cv.isConnected)return;
        c.clearRect(0,0,cv.width,cv.height);
        const t=(now-start)/1000;
        RTW.item(c,{...spec,egoArt:draft},148,76,286,142,{spin:.35+.24*t,tilt:-.25,t,tight:true});
        impact(c,378,83,68,1,(now-start)%1050,draft.main,draft.sub,colors[draft.pigment]);
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    });
    if(ok && egoHasWeapon(f.ego)){f.ego.art=draft;save();render();}
  }
  return {settings,profileMatrix,colors,choices,impact,pose,drawHit,baseSlash,wisps,edit};
})();
;
// surt-preview.js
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
;
// pursuit-mesh.js
const PURSUIT_MESH={"mesh":{"pursuit_claw_legs":["pursuit-v3",0,72744],"pursuit_claw_body":["pursuit-v3",72744,217908],"pursuit_claw_helm":["pursuit-v3",290652,63396],"pursuit_claw_upper":["pursuit-v3",354048,42180],"pursuit_claw_hand":["pursuit-v3",396228,109064],"pursuit_arbiter_legs":["pursuit-v3",505292,104476],"pursuit_arbiter_body":["pursuit-v3",609768,413152],"pursuit_arbiter_helm":["pursuit-v3",1022920,34852],"pursuit_arbiter_upper":["pursuit-v3",1057772,36480],"pursuit_arbiter_sleeve":["pursuit-v3",1094252,8616],"pursuit_arbiter_hand":["pursuit-v3",1102868,28056]},"relics":{},"packs":{"pursuit-v3":[512,737]}};
;
// pursuit-skills.js
// Pursuit battles use their own coin counts, independent of ordinary weapon caps.
const PursuitSkills=(()=>{
  const cards={
    K:["혈청 K",3,13,3,.74,"약공 · 녹색 혈청 · 사용 시 체력 30 회복"],
    R:["혈청 R",4,14,3,1,"보통 · 주황 혈청 · 합 승리 시 남은 코인당 피해 +4"],
    W:["혈청 W",5,14,3,1.18,"강공 · 푸른 혈청 · 합 승리 시 남은 코인당 방어 무시 피해 +5"],
    rip:["찢기",3,15,4,1,"보통 · 모든 혈청 재충전 중"],
    fairy:["요정",3,14,3,.74,"약공 · 가드 시 피해 2배"],
    lock:["자물쇠",4,15,3,1,"보통 · 합 승리 시 남은 코인당 피해 +1 및 고유 기술 1턴 잠금"],
    pillar:["기둥",5,15,3,1.18,"강공 · 합 상대 코인 −1(최소 1) · 명중 시 체력 피해 감소율만큼 방어 무시 피해(최대 20)"],
    shock:["충격파",1,50,0,0,"직접 피해 없음 · 명중 시 부상 2단계 악화(최대 치명상)"]
  };
  const serum=["R","W","K"],schedule=["fairy","lock","pillar","fairy","lock","shock"];
  function plan(profile,turn,ready={}){
    const id=profile.unit==="claw"?serum.find(k=>(ready[k]||0)<=turn)||"rip":schedule[(turn-1)%schedule.length];
    const [n,coins,base,cp,mul,hint]=cards[id];
    return {id,n,coins,base:id==="shock"?50:base+profile.base,cp:id==="shock"?0:cp+profile.coin,mul,hint,def:false,heavy:coins===5};
  }
  function use(foe,skill,turn,notes){
    if(!serum.includes(skill.id))return;
    (foe.ready??={})[skill.id]=turn+4;
    if(skill.id==="K"){
      const heal=Math.min(30,foe.max-foe.hp);
      foe.hp+=heal;foe.shownHp=foe.hp;
      notes.push("혈청 K · 체력 +"+heal);
    }
  }
  const status=(foe,turn)=>["K","R","W"].map(k=>k+" "+((foe.ready?.[k]||0)>turn?(foe.ready[k]-turn)+"턴":"준비")).join(" · ");
  const lockTurns=(p,turn)=>Math.max(0,(p.lockUntil||0)-turn+1);
  function bonus(id,clash,left,p,turn,notes){
    if(!clash)return 0;
    if(id==="lock"){
      p.lockUntil=turn+left;
      notes.push("자물쇠 · 피해 +"+left+" · 고유 기술 "+left+"턴 잠금");
      return left;
    }
    if(id==="R"){notes.push("혈청 R · 피해 +"+left*4);return left*4;}
    return 0;
  }
  function pierce(id,clash,left,reduction){
    if(id==="W"&&clash)return left*5;
    if(id==="pillar")return Math.min(20,Math.max(0,Math.round(100*reduction)));
    return 0;
  }
  function shock(p,stage){
    const target=Math.min(3,stage+2);
    p.hp=Math.min(p.hp,Math.max(1,Math.floor(p.max*(target===2?.45:.18))));
  }
  const pillar=coins=>Math.max(1,coins-1);
  return {plan,use,status,lockTurns,bonus,pierce,pillar,shock};
})();
;
// araya-preview.js
// The preview owns its story state. Keep timers on the run and combat effects on the fighter.
const Araya=(()=>{
  const relic={id:"araya",name:"천살성도(天殺星刀) 아라야시키",slot:"weapon",kind:"long",power:30,seals:1,
    model3d:true,origin:"자신을 지운 흉살성",look:{v:1,metal:"#f4f4ff"},
    d:"칼집에 새긴 네 글자는 칼을 뽑자마자 읽을 수 없게 됐다. 다시 밀어 넣으니 획이 하나씩 돌아온다."};
  const state=()=>S.littleFinger??={refused:[]};
  const member=()=>S.fixers.find(f=>f.littleFinger);
  const is=g=>g?.id==="relic-araya";
  const open=g=>is(g)&&!g.seal;
  const forms=["검집 해방","검집 봉인"];
  const art=seal=>`<img width="260" style="max-width:100%;display:block;margin:auto;background:radial-gradient(ellipse,#454247,#111016);border:1px solid #71644c" src="/spr/araya${seal}.png?v=4" alt="${forms[seal]}">`;
  const images=forms.map((_,i)=>{const img=new Image();img.src="/spr/araya"+i+".png?v=4";return img});
  function refuse(key){
    const x=state();
    if(member()||x.letter)return;
    if(!x.refused.includes(key))x.refused.push(key);
    if(["thumb","index","middle","ring"].every(k=>x.refused.includes(k))&&Math.random()<.1)x.letter=true;
  }
  function burnLetter(root){
    const paper=root.querySelector(".modal"),footer=root.querySelector(".mf");
    paper.style.cssText+=";background:linear-gradient(120deg,#24242c,#08080c 67%,#171720);color:#f9f5ea;border:1px solid #77737b";
    footer.style.cssText="overflow:auto;max-height:36dvh";
    footer.addEventListener("click",e=>{
      const button=e.target.closest("button");if(!button)return;
      e.stopImmediatePropagation();
      if(paper.inert)return;
      paper.inert=true;
      const rect=paper.getBoundingClientRect(),canvas=document.createElement("canvas");
      canvas.width=rect.width;canvas.height=rect.height+90;
      canvas.style.cssText=`position:fixed;pointer-events:none;left:${rect.left}px;top:${rect.top-90}px;z-index:20`;
      root.append(canvas);
      const g=canvas.getContext("2d"),start=performance.now(),w=canvas.width,h=rect.height;
      function frame(now){
        const p=Math.min(1,(now-start)/1340),t=p*15,edge=[];
        g.clearRect(0,0,w,h+90);
        for(let x=0;x<=w+3;x+=3){
          const y=h+40-(h+90)*p-30*Math.sin(x/w*Math.PI)+9*Math.sin(x*.044+t)+6*Math.cos(x*.107-t*2);
          edge.push(x+"px "+y+"px");
          const flame=18+26*Math.pow(Math.sin(x*.08+t*2),4)+14*Math.cos(x*.13+t);
          const hot=g.createLinearGradient(0,y+90-flame,0,y+98);
          hot.addColorStop(0,"#ff390000");hot.addColorStop(.68,"#ff5100ae");hot.addColorStop(.86,"#fff7a8");hot.addColorStop(1,"#9e1f0000");
          g.fillStyle=hot;g.fillRect(x,y+90-flame,4,flame+8);
          if(x%21===0){g.fillStyle="#ffbf66";g.fillRect(x+Math.sin(t+x)*7,y+70-((t*16+x)%92),1.6,2.8);}
        }
        paper.style.clipPath="polygon(0 0,"+edge.join(",")+",100% 0)";
        canvas.style.opacity=Math.min(1,(1-p)*8);
        if(p<1)requestAnimationFrame(frame);else button.onclick();
      }
      requestAnimationFrame(frame);
    },true);
  }
  async function letter(){
    window.scrollTo({top:0,behavior:"smooth"});
    await playScene("편지",{name:S.officeName,little:true});
    const x=state();
    const buttons=S.fixers.map((f,i)=>({t:"수락 · "+f.name+" 입단",v:i}));
    const i=await modal("발신인이 없는 편지",`<p>봉투 안에서 종이 네 장이 떨어졌다. 우리가 돌려보낸 의뢰서였다. 맨 밑장 뒷면에 잉크가 채 마르지 않았다.</p>
      <p class="ledger-q">엄지에겐 고개를 숙이고도 끝내 도장을 안 찍었더군. 검지가 시킨 일도, 중지의 집안일도, 약지의 심사도 마찬가지고.<br><br>덕분에 자네 사무소를 찾기가 아주 쉬웠어. 네 군데 명단을 겹쳐 봤더니 딱 한 줄이 비더라고.<br><br>거기다 이름 하나만 적어 주게. 내일부터는 우리 소지의 식구야.</p><p>입단한 사람에게 흉살성이 찾아올 수 있다.</p>`,[...buttons,{t:"거절한다",v:-1}],false,burnLetter);
    if(i==null)return;
    x.letter=false;x.refused=[];
    if(i>=0){S.fixers[i].littleFinger=true;addLog(S.fixers[i].name+" · 소지 입단");}
    save();render();
  }
  // Keep indices 0–2 compatible with visits already scheduled in older saves.
  const incidents=[
    ["일곱째 날","약속 장소에 의뢰인이 두 명 나왔다. 얼굴도, 오른손 새끼손가락이 반 토막 난 것도 똑같았다. 한쪽이 손목을 슬쩍 내밀었다. A사 표준시로 열두 분 뒤면 둘이 된 지 꼭 이레였다.","“그때까지만 저 녀석을 외곽으로 내보내면 되는데…… 아직 애가 아빠한테 인사를 못 했대요. 내일 아침까지만 둘 다 여기 있게 해 줍시다.”","둘 다 사무소에서 재운다.","지금 떠나야 해. 아이한텐 내 전화로 걸어."],
    ["교대 시간","의뢰인이 가져온 짐에서 자꾸만 퇴근 시간을 묻는 소리가 났다. 뚜껑을 열어 보니 작은 스피커와 연산 장치가 전부였다.","“사람의 뇌를 쓴 건 아닙니다. 제가 처음부터 만들었어요. 저 녀석은 자기가 우리 공방에서 십 년 일한 줄 알아요. 오늘로 딱 십 년째거든요.”\n\n스피커 너머로 한숨이 들렸다. “소장님. 야근 수당 얘기만 나오면 꼭 그 소리시네.”","같이 제작한 걸로 서명하고 우리 사무소에 들인다.","손대지 말고 나와. 인공지능 윤리 개정안 위반으로 신고한다."],
    ["장례를 치른 집","의뢰인은 내게 사망확인서를 보여 주고는 옆방으로 들어갔다. 한참 뒤에야 낡은 실내화를 질질 끌며 돌아왔다. 뒤꿈치에 수놓은 이름이 확인서에 적힌 것과 같았다.","“죽기 전으로 시간을 돌리는 건 안 된대요. 그럼 그동안 나랑 애들이 산 세월은요? 그 사람만 죽던 날 모습 그대로, 정신도 그대로 살려 준다는데…… 저걸 좀 눌러 주실래요?”","의뢰인 대신 부활 장치를 작동한다.","손 떼세요. 저 장치부터 신고하겠습니다."],
    ["품속의 손님","검문소 앞에서 의뢰인의 외투가 꿈틀거렸다. 그러더니 안주머니 틈으로 가느다란 손이 불쑥 나와 내 소매를 잡았다. 마디가 일곱 개였다.","“나도 내 몫은 냈어요. 이 사람한테 물어봐요.”\n\n의뢰인이 황급히 옷깃을 여몄다. “외곽에서 따라온 녀석입니다. 도시 안으로만 데려다주시면 그 뒤로는 제가 알아서 할게요.”","내 짐에 숨어. 들어가고 나면 둘이서 알아서 해.","인간이 아닌 지성체를 들이겠다고? 검문소에 알린다."],
    ["세 시 십삼 분","뒷골목 건너편 간판이 꺼졌다. 새벽 세 시 십삼 분. 의뢰인은 내 손에 녹음기를 쥐여 줬다. 건물 아래로 익숙한 목소리 둘이 지나갔다.","“저 둘이 오늘 밤 우리 애를 어디다 팔았는지 얘기할 겁니다. 나중에 딴소리 못 하게 목소리 좀 따 주세요.”","녹음기를 켜고 둘을 뒤쫓는다.","녹취는 안 돼요. 내가 직접 듣고 증인으로 서죠."],
    ["잠긴 빗장","새벽 네 시. 청소부들이 골목 어귀를 돌아 들어왔다. 의뢰인이 불 꺼진 주택의 빗장을 잡아 흔들었다. 안에서 어린애가 우는 소리가 났다.","“아까 그 힘이면 이거 하나쯤은 부술 수 있잖아요! 설마 여기서 나랑 같이 죽고 싶어요?”","빗장을 부수고 민가로 들어간다.","거긴 사람 사는 집이야. 저쪽 빈 점포로 뛰어!"],
    ["손금","공방 주인이 새로 만든 의수를 내 손 옆에 내려놨다. 상처며 잔털은 물론이고 손톱 밑 거스러미까지 똑같았다. 안쪽엔 모터가 돌아가고 있었다.","“살을 복제한 건 아니고 전부 합성이에요. 이음매만 덮어 주면 아무도 모를 겁니다. 마지막 마감은 사무소 명의로 해 주실 거죠?”","이음매를 덮어 맨손과 구별할 수 없게 만든다.","의체인 줄은 알아보게 해 둬. 마감은 거절하지."],
    ["지워진 공방 이름","납품서 한가운데 칼로 긁어낸 자국이 있었다. 종이를 뒤집어 연필로 문지르자 어제 찾아갔던 공방의 특허 번호가 떠올랐다.","“사용료 내고 나면 이번 달 애들 주급도 안 나와요. 설계도 봤으니 저희도 똑같이 만들 수 있는데, 한 번만 눈감아 주시면 안 될까요?”","사무소 이름으로 무단 복제 생산을 발주한다.","특허권자한테 연락해. 사용료를 나눠 내든가 해야지."]
  ];
  const rules=["복제 인간 공존 기한 초과","인공지능 윤리 개정안 위반","사망자의 생전 모습과 자아를 그대로 복원","인간 이외의 지성체 반입","뒷골목의 밤 녹취","뒷골목의 밤 거주구역 침입 및 파괴","인간의 신체와 구별할 수 없는 의체 제작","특허권 침해"];
  async function incident(q){
    if(q.tabooChecked||q.boss||q.fingerDefense||q.outskirts||q.prescript||q.officeExpansion||q.bloodfiend||!["일반","수색","호위"].includes(q.kind))return;
    const x=state();
    q.tabooChecked=true;
    if(x.pursuit||x.due!=null||x.battle||Math.random()>=.03)return;
    const pool=incidents.map((_,i)=>i).filter(i=>i!==x.lastIncident);
    const i=pool[rnd(0,pool.length-1)], [title,intro,line,yes,no]=incidents[i];
    x.lastIncident=i;
    const choice=await modal(title,`<p>${esc(intro)}</p><p class="ledger-q" style="white-space:pre-line">${esc(line)}</p><p style="color:#ff998a">도시의 금기 · ${rules[i]}<br>위반 시 3일 안에 금기 사냥꾼과 4연전이 시작됩니다. 승리하면 발톱과 조율자가 추격하며 전용 엔딩으로 이어집니다.</p>`,[
      {t:yes+" [금기 위반]",v:true,danger:true},{t:no+" [위반 없음]",v:false}]);
    if(choice===true){
      x.rule=i;x.due=S.day+rnd(1,3);
      addLog(title+" · 도시의 금기를 어겼다. "+rules[i]);
    }else addLog(title+" · 금기를 지켰다.");
  }
  const hunters=["금기 사냥꾼 · 현장 기록원","금기 사냥꾼 · 집행 요원","금기 사냥꾼 · 선임 집행관","노란 브릿지의 1급 해결사 · 궁니르"];
  function encounter(boss,n){
    const last=!boss&&n===3;
    return {kind:"일반",attrs:["str"],client:"머리",goal:"사살",grade:boss?1:[6,4,2,1][n],req:boss?125:50+n*23,
      foe:boss?"자신을 지운 흉살성":hunters[n],arayaBoss:boss,hunt:boss?0:n+1,foeShin:last,noRelic:true};
  }
  function grant(f,seal){
    const it=relicItem(relic,f,seal);
    (S.inventory??=[]).push(it);
    if(!f.gear.weapon&&!egoOccupies(f,"weapon"))equipStoredEquipment(S,f,S.inventory.length-1);
    addLog(f.name+" · "+it.name+" 획득 ("+forms[seal]+")");
  }
  const endings={
    claw:["도시의 무력에게 꺾인 사무소","책상 아래로 녹색 약액 한 방울이 떨어졌다. 금속 발톱이 마지막으로 움직이자 사무소의 불이 꺼졌다.<br><br>다음 날 아침, 이웃들은 부서진 문 앞에 놓인 납부 고지서를 보았다. 이젠 그걸 받아 줄 사람이 없었다.","#c08369"],
    arbiter:["머리의 최고 무력이 나선 사무소","세 벌의 외투가 바닥에 남아 있었다. 조율자는 금빛 소매를 걷고 그 곁을 지나왔다.<br><br>“이만하면 충분히 들었습니다.”<br><br>그 말이 끝나자, 사무소가 있던 층의 창문이 일제히 검게 물들었다. 도시의 장부에서 주소 한 줄이 지워졌다.","#dcb265"],
    exile:["외곽으로 축출된 사무소","조율자가 무릎을 꿇었다. 날이 밝도록 다음 집행관은 오지 않았다. 대신 창밖에서 도시가 멀어지고 있었다.<br><br>수화기엔 신호가 없었다. 현관을 열자 잿빛 모래가 밀려들었다. 살아남은 이들은 기울어진 간판을 다시 세웠다.<br><br>그날, 도시 밖에서 첫 의뢰를 기다렸다.","#b8cfcb"]
  };
  // Seven defenders share one weapon prompt in the preview pursuit.
  async function prepareDefenders(ctx){
    const participants=ctx.team.slice(0,7).filter(f=>f.bloodkin);
    const choices=participants.filter(f=>f.bloodKnown && wGear(f));
    const mimic=new Set(participants.filter(f=>!wGear(f)));
    if(choices.length){
      const rows=choices.map((f,i)=>`<label for="blood-weapon-${i}">${esc(f.name)}</label>
        <select id="blood-weapon-${i}" data-blood-weapon="${i}">
          <option value="equipped">장착 무기 · ${esc(wGear(f).name)}</option>
          <option value="mimic">혈류 모방 무기</option>
        </select>`).join("");
      await modal("전투 무기 선택",`<p>이번 전투에서 사용할 무기를 고르세요.</p><div class="kv">${rows}</div>`,
        [{t:"전투 시작",primary:true}],false,root=>{
          root.addEventListener("change",event=>{
            const i=event.target.dataset.bloodWeapon;
            if(i===undefined)return;
            const f=choices[Number(i)];
            if(event.target.value==="mimic")mimic.add(f);
            else mimic.delete(f);
          });
        });
    }
    const temporary=new Map([...mimic].map(f=>[f,rollBloodWeapon(f.grade,f)]));
    for(const [f,weapon] of temporary)activeBloodWeapons.set(f,weapon);
    try{return await mgCombat({...ctx,bloodPrepared:true});}
    finally{
      for(const [f,weapon] of temporary){
        weapon.dur=0;
        if(activeBloodWeapons.get(f)===weapon)activeBloodWeapons.delete(f);
      }
    }
  }
  function headRequest(unit){
    return {headUnit:unit,kind:"일반",attrs:["str"],client:"머리",goal:"사살",grade:0,req:150,noRelic:true,foe:unit==="claw"?"발톱":"조율자"};
  }
  const profiles={
    claw:{unit:"claw",hp:430,power:37,armor:6,base:3,coin:0},
    arbiter:{unit:"arbiter",hp:1030,power:54,armor:9,base:4,coin:0}
  };
  function defenders(){
    return S.fixers.filter(f=>f.hp>0 && (f.unavailUntil||0)<S.day && (typeof bodyServiceReady!=="function"||bodyServiceReady(f)))
      .sort((a,b)=>a.grade-b.grade || Number(b.isLeader)-Number(a.isLeader) || b.hp-a.hp).slice(0,7);
  }
  async function pursuit(){
    const h=state().pursuit;
    while(h.active){
      if(h.end){
        const [title,story,color]=endings[h.end];
        await endingClose(title,story,color,null,true);
        return;
      }
      const arb=h.kills===3,unit=arb?"arbiter":"claw",q=headRequest(unit);
      const team=defenders();
      const intro=arb?"세 번째 투구가 바닥에 구른다. 문턱을 넘은 검은 망토의 금실이 벌집처럼 빛났다.<br>“이곳을 도시에 남겨 둘 이유가 있습니까?”":
        ["마지막 사냥꾼이 물러나자 문틀에 쇠갈퀴가 박혔다. 투구 뒤에서 세 가지 빛이 차례로 켜졌다.",
         "불을 끌 무렵, 어제 부서진 문을 누군가 두드렸다. 문틈으로 푸른 약액이 흘렀다.",
         "이번에는 노크가 없었다. 천장을 뚫고 내려온 금속 손이 사무소 간판을 움켜쥐었다."][h.kills];
      await modal(arb?"머리의 조율자":"발톱 · "+(h.kills+1)+"/3",intro+"<br><br>권장 전력 · "+(arb?"특색 3명과 1급 4명":"특색 1명과 1급 1명")+"<br>방어 인원 · "+(team.map(f=>esc(f.name)).join(", ")||"없음")+"<br>퇴각할 수 없습니다. 전멸하면 사무소의 이야기가 끝납니다.",[{t:team.length?"맞선다":"문이 열린다"}]);
      const result=team.length?await mgCombat({q,team,idx:1,total:1}):{win:false};
      if(result.warp){h.active=false;h.night=S.day+1;save();render();return;}
      if(!result.win || arb)h.end=result.win?"exile":unit;
      else{
        h.kills++;
        if(h.kills<3){
          h.active=false;h.night=S.day+1;
          addLog("발톱 "+h.kills+"/3 격퇴 · "+h.night+"일차 밤에 다음 발톱이 온다.");
        }else addLog("발톱 3/3 격퇴 · 조율자가 문 앞에 섰다.");
      }
      save();render();
    }
    await modal("발톱 "+h.kills+"/3 격퇴",h.night+"일차 밤, 하루를 마치기 전에 다음 발톱이 찾아옵니다."+(h.kills===2?" 세 번째 발톱을 쓰러뜨리면 곧바로 조율자가 나섭니다.":""),[{t:"확인"}]);
  }
  async function night(){
    const h=S?.littleFinger?.pursuit;
    if(!h||h.active||!(h.night<=S.day))return;
    delete h.night;h.active=true;save();
    await pursuit();
  }
  async function fight(boss){
    const x=state(),owner=member(),last=boss?1:4;
    if(!boss&&x.pursuit)return;
    if(boss&&!owner)return;
    if(!x.battle){
      const order=[...S.fixers].sort((a,b)=>Number(b.isLeader)-Number(a.isLeader));
      if(boss)order.unshift(...order.splice(order.indexOf(owner),1));
      x.battle={boss,n:0,team:order.filter(f=>f.hp>0).slice(0,5).map(f=>({id:f.id}))};
      save();
    }
    const b=x.battle;
    if(!b.n)await modal(boss?"자신을 지운 흉살성":"머리에서 보낸 통지",boss?
      "간판에서 사무소 이름이 떨어졌다. 다음엔 우편함에서 "+esc(jo(owner.name,"의"))+" 이름이 사라졌다. 흰 칼날 너머로 입술이 움직였다.<br><br>“내 이름이 어디까지 남았는지 몰라서. 미안하지만 네가 기억하는 것도 좀 베어 가야겠다.”<br><br>합에서 지면 해당 해결사의 다음 공격 코인이 1개 줄어든다. 최소 1개.":
      "“위반 사항을 읽어 드리겠습니다.”<br>"+rules[x.rule]+"<br>종이를 접은 해결사가 뒤로 손을 내밀었다. 복도에서 세 사람이 더 들어왔다. 마지막 사람은 노란 머리칼을 귀 뒤로 넘기고 짧은 창을 벽에 기대 놓았다.<br><br>“내 차례까지 오면 깨워.”",[{t:"맞선다"}]);
    while(b.n<last){
      const prev=b.team.map(row=>({...row,f:S.fixers.find(f=>f.id===row.id)})).filter(r=>r.f&&r.hp!==0);
      if(!prev.length)break;
      const r=await mgCombat({q:encounter(boss,b.n),team:prev.map(r=>r.f),idx:b.n+1,total:last,previousBattle:b.n?prev:undefined});
      if(r.warp){delete x.battle;if(!boss)x.due=S.day+1;save();render();return;}
      for(const p of r.battle||[]){
        const row=b.team.find(v=>v.id===p.f.id);
        Object.assign(row,{hp:p.hp,sp:p.sp});
        p.f.hp=Math.max(1,Math.min(p.f.hp,Math.round(p.f.hpMax*p.hp/100)));
        if(!p.hp)p.f.unavailUntil=Math.max(S.day+1,p.f.unavailUntil||0);
      }
      if(!r.win)break;
      b.n++; if(b.n<last)save();
    }
    const won=b.n===last;
    delete x.battle;
    if(!boss)delete x.due;
    if(boss&&won)x.returnDay=S.day+30;
    const line=(boss?"흉살성":"금기 사냥꾼 "+b.n+"/4")+" · "+(won?"격퇴":"패배");
    addLog(line);
    if(!boss&&won){x.pursuit={kills:0,active:true};save();render();return pursuit();}
    const seal=boss&&won&&member()===owner&&Math.random()<.2?rnd(0,1):null;
    if(seal!=null)grant(owner,seal);
    save();render();
    await modal(line,seal!=null?art(seal)+esc(owner.name)+" · "+relic.name+" 획득 · "+forms[seal]+"<br>관리에서 검집을 자유롭게 바꿀 수 있다.":boss&&won?"흰 칼날이 땅에 떨어져 녹았다. 다시 찾아오기까지 30일이 남았다.":won?"마지막 사냥꾼이 물러갔다.":"전투가 끝났다. 쓰러진 해결사는 내일까지 출동할 수 없다.",[{t:"확인"}]);
  }
  let busy=false;
  async function dawn(){
    if(busy||!S||S.over)return;
    busy=true;
    try{
      const x=state();
      if(x.pursuit?.active)return await pursuit();
      if(x.battle){await fight(x.battle.boss);return;}
      if(x.day===S.day)return;
      x.day=S.day;
      if(x.due<=S.day){await fight(false);if(!S||S.over||x.pursuit)return;}
      if(x.letter&&!member())await letter();
      if(member()&&(x.returnDay?S.day>=x.returnDay:Math.random()<.05)){
        delete x.returnDay;await fight(true);
      }
      save();
    }finally{busy=false}
  }
  function gain(me,i){me.mua=Math.min(40,(me.mua||0)+3+i)}
  const damage=me=>5*Math.floor((me.mua||0)/10);
  const cost=f=>Math.min(10,3+(f.arayaUses||0));
  async function pay(me){
    const f=me.f;
    if(!open(wGear(f))||me.mua!==40)return false;
    const n=cost(f);
    const opts=ATTRS.filter(k=>f.stats[k]>=n).map(k=>({t:ATTR_NAME[k]+" "+f.stats[k]+" → "+(f.stats[k]-n),v:k,danger:true}));
    const k=await modal("천지인살(天地人殺)","무아 40과 선택한 기본 능력치 "+n+"만큼을 영구 소모해 대상을 제거한다.",[...opts,{t:"취소",v:false}]);
    if(!k||!ATTRS.includes(k)||f.stats[k]<n)return false;
    f.stats[k]-=n;f.arayaUses=(f.arayaUses||0)+1;me.mua=0;syncStatVitals(f);me.frontline=me.fought=true;return true;
  }
  // Render the actual target on an isolated surface. Source-atop keeps the white wash inside its silhouette.
  function erase(c,pos,foe,paint){
    const t=performance.now()-foe.eraseAt;if(t>=1770)return;
    const {x,gy,h}=pos;
    const layer=foe.eraseCanvas??=document.createElement("canvas");
    if(layer.width!==c.canvas.width||layer.height!==c.canvas.height){layer.width=c.canvas.width;layer.height=c.canvas.height;}
    const g=layer.getContext("2d");g.resetTransform();g.clearRect(0,0,layer.width,layer.height);g.globalCompositeOperation="source-over";g.setTransform(c.getTransform());paint(g);
    g.globalCompositeOperation="source-atop";g.fillStyle="rgba(255,255,255,"+Math.min(1,Math.max(0,(t-390)/860))+")";g.fillRect(x-h*2,gy-2*h,h*4,h*3);
    c.save();c.resetTransform();c.globalAlpha=Math.min(1,(1770-t)/440);c.drawImage(layer,0,0);c.restore();
    for(let i=0;i<49;i++){
      const a=(t-135-Math.floor(i/7)*235-(i%7)*10)/300;if(a<0||a>1)continue;
      c.save();c.translate(x+Math.sin(i*17)*h*.26,gy-h*(.52+.36*Math.cos(i*41)));c.rotate(i*2.4);
      const r=h*1.7; c.globalAlpha=Math.sin(a*Math.PI);
      const grad=c.createLinearGradient(-r,0,r,0);grad.addColorStop(0,"#fff0");grad.addColorStop(.5,"#fff");grad.addColorStop(1,"#fff0");c.fillStyle=grad;
      c.shadowColor="#d7edff";c.shadowBlur=8;c.fillRect(-r,0,2*r*Math.min(1,a*3),h*(i%4===0?.029:.009));c.restore();
    }
  }
  return {prepareDefenders,night,profiles,headRequest,state,member,refuse,letter,incident,cost,dawn,fight,encounter,relic,is,open,forms,art,images,grant,gain,damage,pay,erase};
})();
;
// araya-mesh.js
const ARAYA_MESH={"relics": {"araya": 1}, "mesh": {"relic_araya_s0": ["araya-v4", 0, 596316], "relic_araya_s1": ["araya-v4", 596316, 752500]}, "packs": {"araya-v4": [512, 879]}};
;
// laevateinn-preview-mesh.js
/* Generated by tools/build_laevateinn_preview.py. */
const LAEVATEINN_MESH = {"relics":{"laevateinn":1},"mesh":{"relic_laevateinn_s0":["laevateinn-v9",0,96688],"relic_laevateinn_s1":["laevateinn-v9",96688,302496],"relic_laevateinn_s2":["laevateinn-v9",399184,1321804]},"packs":{"laevateinn-v9":[512,1121]}};
;
// mjolnir-mesh.js
/* Generated by tools/build_mjolnir_mesh.py. */
const MJOLNIR_MESH = {"relics":{"mjolnir":1},"mesh":{"relic_mjolnir_s0":["mjolnir-v3",0,132356]},"packs":{"mjolnir-v3":[512,87]}};
;
// dainsleif-mesh.js
/* Generated by tools/build_dainsleif_mesh.py. */
const DAINSLEIF_MESH = {"relics":{"dainsleif":1},"mesh":{"relic_dainsleif_s0":["dainsleif-v3",0,70796],"relic_dainsleif_s1":["dainsleif-v3",70796,85672]},"packs":{"dainsleif-v3":[512,102]}};
;
// magicbullet-mesh.js
/* Generated by tools/build_magicbullet_mesh.py. */
const MAGICBULLET_MESH = {"relics":{"magicbullet":1},"mesh":{"relic_magicbullet_s0":["magicbullet-v5",0,96708]},"packs":{"magicbullet-v5":[512,63]}};
;
// workshop-meshes.js
/* Generated by tools/build_workshop_meshes.py. */
const WORKSHOP_MESHES = {"mesh":{"m23":["workshop-weapons-v2",0,62548],"m24":["workshop-weapons-v2",62548,31248],"m25":["workshop-weapons-v2",93796,15668],"s15":["workshop-weapons-v2",109464,27996],"s16":["workshop-weapons-v2",137460,62548],"s17":["workshop-weapons-v2",200008,28008],"s18":["workshop-weapons-v2",228016,23284]},"packs":{"workshop-weapons-v2":[512,164]}};
;
// guard-preview.js
const GUARD_MESH={"mesh":{"araya_guard":["araya-guard-v1",0,106144]},"packs":{"araya-guard-v1":[512,70]},"relics":{}};
;
// gungnir-preview-mesh.js
const GUNGNIR_MESH = {"relics":{"gungnir":1},"mesh":{"relic_gungnir_s0":["gungnir-preview-v7",0,319684],"relic_gungnir_s1":["gungnir-preview-v7",319684,181576]},"packs":{"gungnir-preview-v7":[512,327]}};
;
// relic-meshes.js
/* Generated by tools/build_relic_meshes.py. */
const RELIC_MESHES = {"relics":{"gjallarhorn":1,"ikutama":1,"odinseye":1},"mesh":{"relic_gjallarhorn_s0":["outskirts-accessories-v1",0,143996],"relic_ikutama_s0":["outskirts-accessories-v1",143996,51324],"relic_odinseye_s0":["outskirts-accessories-v1",195320,113860]},"packs":{"outskirts-accessories-v1":[512,202]}};
