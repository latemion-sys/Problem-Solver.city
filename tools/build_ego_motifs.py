"""Preview: solid, two-sided E.G.O ornaments in normalized weapon coordinates."""
import json
from math import sin,cos,pi,ceil
from build_laevateinn_mesh import Mesh,PUBLIC,WIDTH,Image
from sculta_mesh import part

PACK='ego-motifs-v1'
data=bytearray()
index=dict(mesh={},packs={},relics={})


def motif(name):
    m=Mesh()
    # Bevelled ferrule, gemstone setting and sculpted vanes.
    part(m,'socket = cyl(1,.8,segs=12) | bevel("all",.10)',43,
         lambda x,y,z:(.49*x,.49*y,z))
    for side in (-1,1):
        m.band(side*.29-.043,side*.29+.043,.5,.5,62,sides=12)
        def leaf(points,mat=42,depth=.13,y=.28):
            m.plate(points,depth,mat,side*y)
        def gem(x,z,r):
            part(m,'stone = cyl(1,.65,segs=6) | bevel("all",.21)',70,
                 lambda a,b,c:(x+a*r,side*(.51+c*r),z-b*r))
        def halo(x,z,r):
            part(m,'orbit = cyl(1,.13,segs=32) | cut(cyl(.87,1,segs=32))',62,
                 lambda a,b,c:(x+a*r,side*(.44+c*r),z-b*r))
        gem(0,0,.34)
        if name=='watch':
            halo(0,0,1.05)
            for i in range(8):
                a=i*pi/4
                leaf([(r*cos(t),r*sin(t)) for r,t in [(.89,a-.08),(1.52 if i%2==0 else 1.22,a),(.89,a+.08)]],42,.16,.41)
        if name=='shelter':
            for d in (-1,1):
                for i in range(3):
                    a=.24+i*.33
                    leaf([(d*a,-.32),(d*(a+.42),-.04),(d*(a+.78),1.26-i*.26),(d*a,.55)],41,.21,.32-i*.08)
                    leaf([(d*a,.02),(d*(a+.32),.16),(d*(a+.74),1.22-i*.26)],62,.06,.44-i*.08)
        if name=='thorn':
            for i in range(6):
                d=(-1)**i
                z=i*.36-.3
                h=1.48-i*.13
                leaf([(d*.12,z),(d*h,z-.66),(d*(h*.62),z+.08),(d*.14,z+.32)],43,.26)
                leaf([(d*.19,z+.09),(d*h,z-.66),(d*(h*.55),z+.02)],70,.045,.42)
        if name=='wake':
            for d in (-1,1):
                for i in range(4):
                    x=d*(.19+i*.29)
                    leaf([(x,.22),(x+d*.41,.03),(x+d*.93,-1.38+i*.32),(x+d*.25,-.72+i*.14)],42,.14,.28+i*.045)
                    leaf([(x,.22),(x+d*.41,.03),(x+d*.68,-.81+i*.19)],70,.07,.36+i*.045)
        if name=='vigil':
            for d in (-1,1):
                halo(d*.73,-.13,.56)
                for i in range(3):
                    x=d*(.54+.23*i)
                    z=-1.65+.28*i
                    leaf([(x,-.49),(x+.094,z+.23),(x,z),(x-.094,z+.23)],62,.13,.44)
                    gem(x,z+.19,.105)
        if name=='mend':
            for i in range(5):
                a=i*2*pi/5+.25
                def polar(r,t):return r*cos(a+t),r*sin(a+t)
                leaf([polar(.18,0),polar(.92,-.43),polar(1.49,.13),polar(.75,.48)],50,.2)
                leaf([polar(.28,0),polar(.8,-.29),polar(1.4,.13),polar(.73,.35)],42,.09,.41)
                gem(*polar(.82,.03),.13)
    key='memory_'+name
    blob=m.data(key,'#ffffff')
    index['mesh'][key]=[PACK,len(data),len(blob)]
    data.extend(blob)


for name in ('shelter','watch','thorn','wake','vigil','mend'):
    motif(name)
height=ceil(len(data)/(WIDTH*3))
data.extend(bytes(WIDTH*height*3-len(data)))
index['packs'][PACK]=[WIDTH,height]
Image.frombytes('RGB',(WIDTH,height),bytes(data)).save(PUBLIC/'spr'/'m'/f'{PACK}.png',optimize=True)
(PUBLIC/'ego-motifs-preview.js').write_text('const EGO_MOTIFS='+json.dumps(index,separators=(',',':'))+';\n')
