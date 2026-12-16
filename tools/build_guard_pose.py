"""Preview upper-body insert for the Araya combat guard, in camera-local coordinates."""
import json,math
from build_laevateinn_mesh import Mesh,PUBLIC,WIDTH,Image
from sculta_mesh import part

m=Mesh()
def sleeve(start,end,r1,r2,mat=76):
    x,y,z=start
    dx,dy,dz=(b-a for a,b in zip(start,end))
    h=math.hypot(dx,dy)
    u,v=-dy/h,dx/h
    prev=None
    for t,scale in [(0,.7),(.095,1),(.79,.98),(.94,1), (1,.83)]:
        r=(r1+(r2-r1)*t)*scale
        ring=[(x+t*dx+u*r*math.cos(i*math.pi/8),y+t*dy+v*r*math.cos(i*math.pi/8),z+t*dz+r*math.sin(i*math.pi/8)) for i in range(16)]
        if prev:
            for i in range(16):m.quad(prev[i-1],prev[i],ring[i],ring[i-1],mat)
        else:
            for i in range(1,15):m.face(ring[0],ring[i+1],ring[i],mat)
        prev=ring
    for i in range(1,15):m.face(prev[0],prev[i],prev[i+1],mat)

def hand(x,y,s):
    def pad(cx,cy,cz,w,h,d,mat):
        part(m,'pad = box(1,1,1) | bevel("all",.23)',mat,
             lambda a,b,c:(cx+w*a-.18*h*b,cy+h*b+.18*w*a,cz+d*c))
    pad(x,y,-.022,.092,.097,.066,77)
    for i in range(4):
        pad(x+(i-1.5)*.022,y+(i-1.5)*.004,.033,.021,.078-.004*abs(i-1),.043,76)
    pad(x+s*.032,y+.028,.052,.063,.031,.031,77)

# Depth separates the far shoulder, near arm, and the fingers wrapped over the hilt.
sleeve((.014,1.108,-.54),(-.07,.872,-.44),.066,.05)
sleeve((-.07,.872,-.44),(.102,.858,-.035),.054,.045)
hand(.126,.864,-1)
sleeve((.196,1.106,-.126),(.175,.921,-.07),.074,.059)
sleeve((.161,.925,-.066),(.416,.927,-.04),.062,.047)
sleeve((.377,.926,-.038),(.416,.927,-.038),.051,.049,77)
hand(.45,.93,1)
raw=m.data('araya_guard','#ffffff')
height=math.ceil(len(raw)/(3*WIDTH))
pack='araya-guard-v1'
Image.frombytes('RGB',(WIDTH,height),raw.ljust(height*WIDTH*3,b'\0')).save(PUBLIC/'spr/m'/f'{pack}.png',optimize=True)
meta={'mesh':{'araya_guard':[pack,0,len(raw)]},'packs':{pack:[WIDTH,height]},'relics':{}}
(PUBLIC/'guard-preview.js').write_text('const GUARD_MESH='+json.dumps(meta,separators=(',',':'))+';\n')
