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
