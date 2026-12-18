"""Project the Blender sculpt onto the front/back of the symmetric combat mesh.
RGB first half = normal X,Z and ambient visibility. Second = metal, roughness, material.
"""

import json
import numpy as np
from scipy.ndimage import gaussian_filter, distance_transform_edt
from PIL import Image

def bake(path,target):
    pts,norm,ids=json.loads(path.read_text())
    p=np.asarray(pts).reshape(-1,3,3)
    n=np.asarray(norm).reshape(-1,3,3)
    ids=np.asarray(ids)[::3]-110
    size=1024
    uv=(p[:,:,[2,0]]+[.31,.43])*(size/.86)-.5
    depth=np.zeros((size,size))
    out=np.zeros((size,size,3))
    lo=np.maximum(0,np.ceil(uv.min(1)).astype(int))
    hi=np.minimum(size-1,np.floor(uv.max(1)).astype(int))
    # Batch triangles with similar bounding boxes to cap the working set.
    wh=hi-lo+1
    for w in [1,2,4,8,16,32,64,128,256,512,1024]:
        span=wh.max(1)
        ok=np.flatnonzero((span>w//2)&(span<=w)&(wh.min(1)>0)&(p[:,:,1].max(1)>0))
        step=max(1,200000//(w*w))
        for start in range(0,len(ok),step):
            k=ok[start:start+step]
            a,b,c=uv[k].transpose(1,0,2)
            b-=a;c-=a
            det=b[:,0]*c[:,1]-b[:,1]*c[:,0]
            det[abs(det)<1e-10]=np.nan
            x,y=lo[k].T[:,:,None]
            i,j=np.indices((w,w)).reshape(2,-1)
            u=x+i-a[:,0,None];v=y+j-a[:,1,None]
            l=(u*c[:,1,None]-v*c[:,0,None])/det[:,None]
            r=(v*b[:,0,None]-u*b[:,1,None])/det[:,None]
            t,s=np.nonzero((l>=0)&(r>=0)&(r+l<=1)&(x+i<size)&(y+j<size))
            ix=x[t,0]+i[s];iy=y[t,0]+j[s]
            tri=k[t];q=np.stack((1-l[t,s]-r[t,s],l[t,s],r[t,s]),axis=1)
            z=(q*p[tri,:,1]).sum(1)
            select=np.flatnonzero(z>depth[iy,ix])
            sel=select[z[select].argsort()]
            depth[iy[sel],ix[sel]]=z[sel]
            ns=(q[sel,:,None]*n[tri[sel]]).sum(1)
            ns*=np.where(ns[:,1:2]<0,-1,1)
            out[iy[sel],ix[sel],:2]=ns[:,[0,2]]
            out[iy[sel],ix[sel],2]=ids[tri[sel]]
    mask=depth>0
    edge=distance_transform_edt(~mask,return_distances=False,return_indices=True)
    close=tuple(edge)
    depth=depth[close]
    out=out[close]
    occ=sum(np.clip((gaussian_filter(depth,s)-depth)*k,0,.3) for s,k in [(2,160),(6,85),(14,38)])
    mat=out[:,:,2].astype(int)
    rough=np.take([.25,.15,.47,.28,.34,.7,.41,.64],mat)
    metal=np.take([1,1,1,1,.17,.07,.13,.02],mat)
    top=np.dstack((out[:,:,:2]*.5+.5,1-occ))
    bottom=np.dstack((metal,rough,(mat+.5)/8))
    pixels=np.rint(np.clip(np.vstack((top,bottom)),0,1)*255).astype('uint8')
    Image.fromarray(pixels).save(target,optimize=True)
