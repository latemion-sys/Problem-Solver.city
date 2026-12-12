/* Software drawing for the same baked body, depth map and animated RTW weapon meshes. */
const CombatModelSoftware = (() => {
  const assets = new Map();
  const models = new Map();
  const frames = new Map();
  const materials = {
    1:"#4a4d53", 2:"#513725", 4:"#725233", 9:"#a12432", 10:"#c99a43",
    15:"#db9b81", 16:"#d5eeff", 17:"#262b33", 19:"#272e3b", 20:"#cbd1de",
    21:"#bab09b", 27:"#519b4b", 28:"#bab2a2", 29:"#92805c", 30:"#4c2e2b",
    31:"#a29169", 33:"#9198a0", 34:"#7d644a", 35:"#dfb355", 36:"#7d858a",
    37:"#d2a546",
  };
  const rgb = hex => {
    const value = parseInt((hex || "#aab5b1").slice(1), 16);
    return [value >> 16 & 255, value >> 8 & 255, value & 255];
  };
  function retain(cache, key, entry, limit) {
    cache.delete(key);
    cache.set(key, entry);
    if (cache.size > limit) cache.delete(cache.keys().next().value);
    return entry;
  }
  function pixels(path) {
    const previous = assets.get(path);
    if (previous && (
      previous.rgba ||
      !previous.retryAt ||
      performance.now() < previous.retryAt
    )) return retain(assets, path, previous, 12);
    const entry = retain(assets, path, {}, 12);
    const image = new Image();
    const retry = () => { entry.retryAt = performance.now() + 2000; };
    image.onload = () => {
      try {
        const surface = document.createElement("canvas");
        surface.width = image.naturalWidth;
        surface.height = image.naturalHeight;
        const context = surface.getContext("2d", {willReadFrequently:true});
        context.drawImage(image, 0, 0);
        entry.width = surface.width;
        entry.height = surface.height;
        entry.rgba = context.getImageData(0, 0, surface.width, surface.height).data;
      } catch (_) { retry(); }
    };
    image.onerror = retry;
    image.src = "/spr/" + path + (previous ? "?retry=" + Math.floor(performance.now()) : "");
    return entry;
  }
  function loadMesh(index, key, decode) {
    if (models.has(key)) return retain(models, key, models.get(key), 32);
    const descriptor = index.mesh[key];
    if (!descriptor) return null;
    const [pack, offset, bytes] = descriptor;
    const {rgba} = pixels("m/" + pack + ".png");
    if (!rgba) return null;
    const data = new Uint8Array(bytes);
    for (let i = 0; i < bytes; i++) {
      const source = offset + i;
      data[i] = rgba[Math.floor(source / 3) * 4 + source % 3];
    }
    return retain(models, key, decode(data.buffer), 32);
  }
  function paintBody({rgba:body,width:bw,height:bh}, {rgba:depth,width:dw,height:dh}, frame, count, box, tint, armor, range, out, zbuffer) {
    const [ox,oy,w,h,stride] = box;
    const bodyWidth = bw / count;
    const depthWidth = dw / count;
    const shade = rgb(tint).map(n => Math.min(1, n * 1.275 / 255));
    const trim = armor?.trim ? rgb(armor.trim) : null;
    const armorLine = [340,440,526,440][armor?.type] ?? 440;
    const step = (range[1]-range[0])/254;
    for (let y = 0; y < h; y++) {
      const sourceY = Math.floor(y * bh / h)*bw;
      const depthY = Math.floor(y * dh / h)*dw;
      for (let x = 0; x < w; x++) {
        const src = (sourceY + frame*bodyWidth + Math.floor(x*bodyWidth/w))*4;
        const alpha = body[src+3];
        if (!alpha) continue;
        const dep = (depthY + frame*depthWidth + Math.floor(x*depthWidth/w))*4;
        const dst = (y+oy)*stride+x+ox;
        const code = depth[dep+2];
        const armorHeight = 200 + (code-1)/254*330;
        const dark = armor && code && armorHeight > armorLine ? 0.42 : 1;
        const trimmed = trim && code && (armorHeight >= armorLine-8 && armorHeight <= armorLine+1 ||
          depth[dep+1] > 127 && armorHeight < armorLine && armorHeight > 206);
        for (let n = 0; n < 3; n++) {
          out[dst*4+n] = trimmed ? trim[n] * Math.min(1.3, body[src]/200) : body[src+n]*shade[n]*dark;
        }
        out[dst*4+3] = alpha;
        if (alpha > 127 && depth[dep] < 255) zbuffer[dst] = range[0]+step*depth[dep]+.004;
      }
    }
  }
  function rasterMesh(data, world, view, sizeMods, metal, glow, target, cast, advance) {
    const {p0, dl, dw, nn, mt, ix, H} = data;
    const [width, height, rgba, depths] = target;
    const [scale, x0, y0, light] = cast;
    const [length,widthMod] = sizeMods;
    const points = new Float32Array(p0.length);
    const lighting = new Float32Array(mt.length);
    for (let i = 0; i < p0.length; i += 3) {
      const x = p0[i] + length*dl[i] + widthMod*dw[i];
      const y = p0[i+1] + length*dl[i+1] + widthMod*dw[i+1];
      let z = p0[i+2] + length*dl[i+2] + widthMod*dw[i+2];
      if (H.st) z += H.st[2]*advance*Math.max(0,Math.min(1,(p0[i+2]-H.st[0])/(H.st[1]-H.st[0])));
      points[i] = x0+scale*(view[0]*x+view[1]*y+view[2]*z+view[3]);
      points[i+1] = y0-scale*(view[4]*x+view[5]*y+view[6]*z+view[7]);
      points[i+2] = -(view[8]*x+view[9]*y+view[10]*z+view[11]);
      const nx=nn[i], ny=nn[i+1], nz=nn[i+2];
      const dot = light[0]*(world[0]*nx+world[1]*ny+world[2]*nz)
        +light[1]*(world[4]*nx+world[5]*ny+world[6]*nz)
        +light[2]*(world[8]*nx+world[9]*ny+world[10]*nz);
      lighting[i/3] = dot;
    }
    const colors = [];
    for (let i = 0; i < ix.length; i += 3) {
      const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;
      const ax=points[a], ay=points[a+1], bx=points[b], by=points[b+1], cx=points[c], cy=points[c+1];
      const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
      if(Math.abs(area)<.035)continue;
      const lowX=Math.max(0,Math.floor(Math.min(ax,bx,cx))), highX=Math.min(width-1,Math.ceil(Math.max(ax,bx,cx)));
      const lowY=Math.max(0,Math.floor(Math.min(ay,by,cy))), highY=Math.min(height-1,Math.ceil(Math.max(ay,by,cy)));
      const kind=mt[ix[i]], luminous=kind===3||kind===18||(kind>=22&&kind<=26)||kind===32;
      const color=colors[kind] ||= rgb(luminous ? H.ecol||glow||"#ffd8a0" : kind===0||kind===8 ? metal : materials[kind]||"#4a4748");
      const lit=luminous?1.18:0.64+Math.max(0,(lighting[ix[i]]+lighting[ix[i+1]]+lighting[ix[i+2]])/3)*.56;
      for(let y=lowY;y<=highY;y++)for(let x=lowX;x<=highX;x++){
        const u=((x+.5-ax)*(cy-ay)-(y+.5-ay)*(cx-ax))/area;
        const v=((bx-ax)*(y+.5-ay)-(by-ay)*(x+.5-ax))/area;
        if(u<-.001||v<-.001||u+v>1.001)continue;
        const z=(1-u-v)*points[a+2]+u*points[b+2]+v*points[c+2];
        const offset=y*width+x;
        if(z>=depths[offset])continue;
        depths[offset]=z;
        rgba[offset*4]=color[0]*lit;rgba[offset*4+1]=color[1]*lit;
        rgba[offset*4+2]=color[2]*lit;rgba[offset*4+3]=255;
      }
    }
  }
  function draw(c, x, y, k, options, frameInfo, parts, index, decode, mul, inv) {
    const {R, frame, count, bodyPath, depthPath, drr, armor, X0, Y0, Wr, Hr, mx, myT} = frameInfo;
    const color=options.col || "#3d9fd6";
    const advance = options.atk ? Math.sin(Math.PI*Math.max(0,Math.min(1,(options.atk.ph-.4)/1.4))) : 0;
    const key = JSON.stringify([bodyPath, frame, color, armor?.type, armor?.trim, options.weapon?.glow,
      parts.map(([id,,sizes,metal])=>[id,sizes,metal]), Math.round(advance*8)]);
    let canvas=frames.get(key);
    if(!canvas){
      const body=pixels(bodyPath), depth=pixels(depthPath);
      if(!body.rgba||!depth.rgba)return false;
      const ready=parts.filter(([id])=>index.mesh[id]).map(part=>[loadMesh(index,part[0],decode),...part.slice(1)]);
      if(ready.some(([mesh])=>!mesh))return false;
      const resolution=Math.min(.84,600/Wr);
      canvas=document.createElement("canvas");
      const W=canvas.width=Math.round(Wr*resolution), H=canvas.height=Math.round(Hr*resolution);
      const context=canvas.getContext("2d"), image=context.createImageData(W,H);
      const depths=new Float32Array(W*H);depths.fill(Infinity);
      const [,,w,h]=R.crop;
      paintBody(body,depth,frame,count,[Math.round(mx*resolution),Math.round(myT*resolution),Math.round(w*resolution),Math.round(h*resolution),W],
        color,armor,drr,image.data,depths);
      const target=[W,H,image.data,depths];
      const cast=[scalePx(R)*resolution,(R.res/2-X0)*resolution,(R.res/2-Y0)*resolution,R.sun];
      const camera=inv(R.cam);
      for(const [mesh,matrix,sizes,metal] of ready){
        const mods=sizes==="sty"?[(options.weapon?.len||1)-(mesh.H.L0||1),(options.weapon?.wid||1)-(mesh.H.W0||1)]:sizes;
        rasterMesh(mesh,matrix,mul(camera,matrix),mods,metal,options.weapon?.glow,target,cast,advance);
      }
      context.putImageData(image,0,0);
    }
    retain(frames,key,canvas,24);
    c.save();c.translate(x,y);
    if(options.rot)c.rotate(options.rot);
    if(options.alpha!=null)c.globalAlpha*=options.alpha;
    c.drawImage(canvas,-(R.gx+mx)*k,-(R.gy+myT)*k,Wr*k,Hr*k);
    c.restore();
    return true;
  }
  const scalePx = role => role.res/role.ortho;
  return {draw};
})();
