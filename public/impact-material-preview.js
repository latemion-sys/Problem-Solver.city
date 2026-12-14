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
