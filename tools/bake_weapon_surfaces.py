"""Run through Blender MCP with WEAPON_OUTPUT pointing to public/spr/m.
Example: WEAPON_OUTPUT="$PWD/public/spr/m" /workspace/blender-link/run "$PWD/tools/bake_weapon_surfaces.py"
Periodic Blender noise sampled on a torus. RG = normal slopes, B = relief."""
import bpy, numpy as np, os
from mathutils import noise
from math import tau
from pathlib import Path
size=256
v,u=np.mgrid[:size,:size]*tau/size
def field(scale,stretch):
    radius=scale*(2+.64*np.cos(v))
    coords=np.stack([radius*np.cos(u),radius*np.sin(u),scale*np.sin(v)*stretch],axis=-1)
    return np.fromiter((noise.noise(tuple(p),noise_basis='PERLIN_NEW') for p in coords.reshape(-1,3)),float).reshape(v.shape)
warp=field(1,.45)
brush=field(12,.15)
pit=field(23,2)
curl=field(3,.6)
p=17*u+10*warp+2*curl
steel=.19*np.cos(p)+.1*np.cos(2*p+.55)+.42*brush+.16*pit+.32*warp
grain=11*u+6*warp+1.6*curl
wood=.48*np.sin(grain)+.18*np.cos(3*grain)+.36*brush+.6*curl
leather=.48*pit+.35*curl-.45*np.exp(-abs(field(9,1.8))*15)
shell=.45*np.cos(9*v+5*warp+curl)+.4*warp+.22*pit
tiles=[]
for h in [steel,wood,leather,shell]:
    dx,dy=[np.roll(h,1,i)-np.roll(h,-1,i) for i in (1,0)]
    tiles.append(np.stack([.5+.53*dx,.5+.53*dy,.5+.55*h,np.ones_like(h)],axis=-1))
img=bpy.data.images.new('Forged relief',size,size*4,alpha=False)
img.colorspace_settings.name='Non-Color'
img.pixels.foreach_set(np.ascontiguousarray(np.vstack(tiles)[::-1].clip(0,1),dtype='float32').ravel())
img.filepath_raw=str(Path(os.environ['WEAPON_OUTPUT'])/'forge-v1.png')
img.file_format='PNG'
img.save()
print(img.filepath_raw)
