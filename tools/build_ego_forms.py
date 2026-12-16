"""Preview E.G.O silhouettes. Local axes follow the existing character rigs."""
from math import pi, sin, cos, ceil, hypot
import json,struct
from build_laevateinn_mesh import Mesh, PUBLIC, Image, WIDTH
from sculta_mesh import part

STEEL,EDGE,WOOD,ONYX,IVORY,GEM,GOLD=71,72,73,74,75,70,62
pack='ego-forms-v1'
index={'relics':{},'mesh':{},'packs':{}}
data=bytearray()

def store(name,morph=None):
    key='bloom_'+name
    blob=m.data(key,'#ffd590',morph=morph)
    index['mesh'][key]=[pack,len(data),len(blob)]
    data.extend(blob)

def collar(z,r=.034,h=.02,mat=GOLD):
    part(m,'rim = cyl(1,1,segs=16) | bevel("all",.12)',mat,
         lambda x,y,t:(r*x,r*y,z+t*h))

def rod(a,b,r=.018,mat=WOOD):
    m.band(a,b,r,r,mat,sides=12)
    for z in (a,b):collar(z,r*1.29,.025)
    for i in range(8):
        z=-.057+i*.016
        if a<z<b:m.band(z,z+.012,r*1.08,r*1.08,ONYX,sides=10)

def ribbon(rows,mat=STEEL,edge=EDGE,depth=.014):
    # Cross sections from spine to bevel. Distinct facets catch the light while turning.
    prev=None
    for z,x,w in rows:
        d=min(depth,w*.6)
        ring=[(x+w*u,d*v,z) for u,v in [(-1,0),(-.72,-.69),(-.13,-1),(.70,-.64),(1,0),(.70,.64),(-.13,1),(-.72,.69)]]
        if prev:
            for i in range(8):
                j=(i+1)%8
                m.quad(prev[i],prev[j],ring[j],ring[i],edge if i in (0,3,4,7) else mat)
        else:
            for i in range(1,7):m.face(ring[0],ring[i+1],ring[i],mat)
        prev=ring
    for i in range(1,7):m.face(prev[0],prev[i],prev[i+1],mat)

def stem(a,b,r,mat,y=0):
    x,z=a;u,v=b
    h=hypot(u-x,v-z)
    dx,dz=(v-z)*r/h,(x-u)*r/h
    m.plate([(x-dx,z-dz),(x+dx,z+dz),(u+dx,v+dz),(u-dx,v-dz)],r*1.65,mat,y)

def jewel(x,z,r):
    for side in (-1,1):
        part(m,'seed = cyl(1,.8,segs=6) | bevel("all",.25)',GEM,
             lambda a,b,c:(x+r*a,side*(.021+r*c),z+r*b))

for i,name in enumerate(['double','hwando','katana','dagger','rapier']):
    m=Mesh()
    length=[.81,.79,1.03,.47,.98][i]
    width=[.052,.042,.034,.051,.015][i]
    rod(-.22 if i==2 else -.105,.09,.018,ONYX)
    collar(.078,[.061,.051,.066,.042,.07][i],.016,STEEL)
    if i in (0,3):
        for side in (-1,1):
            stem((0,.074),(side*.117,.12 if not i else .042),.012,GOLD)
    if i==4:
        for k in range(24):
            def p(t):return (.086*cos(t*pi/12),.015+.078*sin(t*pi/12))
            stem(p(k),p(k+1),.006,GOLD)
    curve=[0,.108,.082,-.035,0][i]
    rows=[(.09+t*(length-.09),curve*t*t,width*(1-t*(.42 if i!=3 else .72))) for t in [0,.1,.24,.4,.55,.7,.82,.92]]
    ribbon(rows+[(length,curve+(.018 if i in (1,2) else 0),.0003)])
    for s in [-1,1]:
        for (z,x,w),(v,u,_) in zip(rows,rows[1:]):
            stem((x-.1*w,z),(u-.1*w,v),.0025,GOLD if i!=2 else GEM,s*.013)
    store(name)

def crescent(x,z,r,side):
    for i in range(14):
        def p(j,k):
            a=(j/14-.5)*1.85
            return (x+side*r*(k*cos(a)+.59*(1-k)*abs(sin(a))),z+r*sin(a)*(.45+.55*k))
        for s in (-1,1):
            for a,b,d,e,mat in [(.22,.81,.025,.016,STEEL),(.81,1,.016,.001,EDGE)]:
                def q(j,k,h):
                    u,v=p(j,k)
                    return u,s*h,v
                m.quad(q(i,a,d),q(i,b,e),q(i+1,b,e),q(i+1,a,d),mat)
        for k,d in ((.22,.025),(1,.001)):
            m.quad(q(i,k,d),q(i+1,k,d),q(i+1,k,-d),q(i,k,-d),ONYX)
        for j in [0,14]:
            if i==j or i+1==j:m.quad(q(j,.22,.025),q(j,1,.001),q(j,1,-.001),q(j,.22,-.025),STEEL)

for i,name in enumerate(['labrys','axe','poleaxe']):
    m=Mesh();z=[.61,.43,.66][i]
    rod(-.12,z+.09,.023)
    for d in ([1,-1] if not i else [1]):
        crescent(-d*.031,z,.206 if not i else .174,d)
        stem((0,z),(d*.103,z),.021,ONYX)
        for side in [-1,1]:
            stem((d*.04,z),(d*.119,z),.005,GOLD,side*.024)
            for tip in [-1,1]:
                stem((d*.075,z),(d*.11,z+.055*tip),.004,GOLD,side*.024)
    if i:stem((0,z),(-.118,z+.009),.031,ONYX)
    if i==2:ribbon([(z,0,.036),(z+.13,0,.049),(z+.28,0,0)])
    collar(z,.048,.109,ONYX);jewel(0,z,.048)
    store(name)

for i,name in enumerate(['short','pike','lance','moon']):
    m=Mesh();z=[.53,1.12,.21,.96][i]
    rod([-.21,-.56,-.29,-.48][i],z,.023)
    if i==2:
        m.loft([(.07,0,0,.155,.155),(.16,0,0,.121,.121),(.24,0,0,.105,.105),(1.28,0,0,.002,.002)],STEEL,12)
        for j in range(4):collar(.08+.055*j,.156-.015*j,.014)
    elif i==3:
        ribbon([(z-.06,0,.026),(z+.065,.02,.081),(z+.21,.074,.092),(z+.34,.113,.05),(z+.45,.098,0)])
        crescent(.022,z+.065,.116,-1)
    else:
        w=.079 if not i else .055
        ribbon([(z-.03,0,.019),(z+.09,0,w),(z+.21,0,w*.58),(z+.44,0,0)])
        for side in [-1,1]:stem((0,z),(side*w*1.48,z+.135),.011,GOLD)
    store(name)

for i,name in enumerate(['whip','chain']):
    m=Mesh();rod(-.111,.203,.024,ONYX)
    def path(j):
        t=j/36
        return (.158*sin(t*6.1)*t,.2+t)
    for j in range(36):
        x,z=path(j);u,v=path(j+1)
        if i:
            for side in [-1,1]:
                stem((x,z-.005),((x+u)/2+side*.013,(z+v)/2),.004,STEEL)
                stem(((x+u)/2+side*.013,(z+v)/2),(u,v+.005),.004,GOLD if j%4==0 else STEEL)
        else:
            stem((x,z),(u,v),.018-j*.00033,WOOD)
            if j%5==0:stem((x,z),(u,v),.020-j*.00033,GOLD)
    if i:
        stem((-.078,1.17),(.105,1.243),.016,ONYX)
        stem((-.04,1.175),(.11,1.232),.006,GOLD,.016)
        ribbon([(1.225,.10,.023),(1.30,.126,.041),(1.37,.114,.038),
                (1.44,.071,.028),(1.50,-.013,.018),(1.525,-.121,0)])
        jewel(.091,1.23,.026)
    else:ribbon([(1.19,-.032,.02),(1.26,-.016,.032),(1.33,.018,0)])
    store(name,lambda v:(-.08*sin((v[2]-.2)*6.1)*max(0,min(1,v[2]-.2)),0,.14*max(0,v[2]-.2)))

for i,name in enumerate(['club','cane','mace','tonfa']):
    m=Mesh()
    if not i:
        rod(-.115,.22,.025)
        m.loft([(.13,0,0,.026,.026),(.47,0,0,.074,.074),(.58,0,0,.077,.077),(.64,0,0,.044,.044)],WOOD,16)
        for j in range(3):collar(.462+.052*j,.079,.016,ONYX)
    if i==1:
        rod(-.55,.66,.022)
        for j in range(21):
            def p(t):return (.102*(cos(.24*t)-1),.65+.102*sin(.24*t))
            stem(p(j),p(j+1),.021,IVORY)
        jewel(-.102,.65,.046)
    if i==2:
        rod(-.11,.63,.025)
        for j in range(6):
            a=j*pi/3
            part(m,'fin = box(1,1,1) | bevel("all",.16)',STEEL,
                 lambda x,y,t:((.054+x*.092)*cos(a)-y*.021*sin(a),(.054+x*.092)*sin(a)+y*.021*cos(a),.56+t*.198))
        collar(.681,.046,.031)
        for d in [-1,1]:
            ribbon([(.434,d*.038,0),(.55,d*.114,.049),(.68,d*.04,0)])
        collar(.468,.108,.017)
        collar(.649,.108,.017)
        jewel(0,.56,.04)
    if i==3:
        m.band(-.24,.48,.035,.035,WOOD,-.118,0,12)
        m.band(-.221,.452,.008,.008,GOLD,-.119,.033,8)
        stem((-.118,0),(.049,0),.026,ONYX)
        for z in (-.23,-.04,.04,.42,.47):stem((-.16,z),(-.076,z),.01,GOLD)
    store(name)

# Reuse game's fictional gun silhouettes and rig axes, with independent spirit inlays.
rt=json.loads((PUBLIC/'spr/rt.json').read_text())
for name,v in [('pistol',3),('rifle',2),('bolt',2)]:
    m=Mesh();g,pos,n=rt['mesh']['gun_v'+str(v)]
    d=Image.open(PUBLIC/'spr/m'/f'{g}.png').tobytes()[pos:pos+n]
    l=int.from_bytes(d[:4],'little');h=json.loads(d[4:4+l]);nv=h['nv'];b=4+(l+3)//4*4
    off=b+3*((nv*6+3)//4*4)+2*((nv*3+3)//4*4)
    pts=[]
    for j in range(nv):
        x,y,z=[lo+(w+32767)*(hi-lo)/65534 for w,lo,hi in zip(struct.unpack_from('<hhh',d,b+j*6),*h['bb'])]
        pts.append((x*(1.26 if name=='bolt' and x>0 else 1),y,z))
    for tri in struct.iter_unpack('<3H',d[(off+nv+3)//4*4:][:6*h['nt']]):
        m.face(*(pts[j] for j in tri),{0:STEEL,1:ONYX,2:WOOD,8:GOLD}.get(d[off+tri[0]],43))
    if name=='bolt':
        for j in range(3):
            x=.17+j*.078
            part(m,'halo = cyl(1,.17,segs=24) | cut(cyl(.79,1,segs=24))',GOLD,
                 lambda a,b,c:(x+c*.063,a*.052,b*.052+.109))
        stem((.13,.086),(.385,.086),.018,ONYX)
        stem((.26,.078),(.26,.036),.017,GOLD)
    m.vertices=[(z,-y,x) for x,y,z in m.vertices]
    m.normals=[(z,-y,x) for x,y,z in m.normals]
    store(name)

for name in ['fan' ,'branch','lantern']:
    m=Mesh();rod(-.117,.175)
    if name=='fan':
        def fan(i,r):return (r*sin((i-8)*.148),.06+r*cos((i-8)*.148))
        for i in range(16):
            m.plate([fan(i,.07),fan(i,.49),fan(i+1,.49),fan(i+1,.07)],.018,IVORY if i%2 else WOOD)
            stem(fan(i,.05),fan(i,.51),.006,GOLD)
            stem(fan(i,.47),fan(i+1,.47),.014,STEEL)
    if name=='branch':
        for i in range(8):
            x,z=.033*sin(1.7*i),.145+i*.081
            stem((x,z),(.033*sin(1.7*(i+1)),z+.081),.023-i*.0017,WOOD)
            d=(-1)**i;u=x+d*(.14-.008*i)
            stem((x,z),(u,z+.115),.012,WOOD)
            for j in range(5):
                a=2*pi*j/5
                m.plate([(u+r*cos(a+da),z+.115+r*sin(a+da)) for r,da in
                         [(.006,0),(.042,-.49),(.064,0),(.042,.49)]],.016,IVORY)
            jewel(u,z+.115,.024)
    if name=='lantern':
        rod(-.29,.58)
        for z in (.59,.88):collar(z,.137,.04,ONYX);collar(z+.021,.142,.009)
        for i in range(6):
            a=i*pi/3;m.band(.59,.88,.009,.009,GOLD,.123*cos(a),.123*sin(a),8)
        m.loft([(.605,0,0,.01,.01),(.72,0,0,.086,.086),(.865,0,0,.01,.01)],GEM,7)
    store(name)
height=ceil(len(data)/(WIDTH*3))
data.extend(bytes(WIDTH*height*3-len(data)))
index['packs'][pack]=[WIDTH,height]
Image.frombytes('RGB',(WIDTH,height),bytes(data)).save(PUBLIC/'spr'/'m'/f'{pack}.png',optimize=True)
(PUBLIC/'ego-forms-preview.js').write_text('const EGO_FORMS='+json.dumps(index,separators=(',',':'))+';\n')
