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
