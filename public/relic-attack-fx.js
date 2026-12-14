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
