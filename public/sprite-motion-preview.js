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
