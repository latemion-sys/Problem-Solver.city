"""Preview E.G.O silhouettes. Local axes follow the existing character rigs."""
from math import pi, sin, cos, ceil, hypot
import json,struct
from build_laevateinn_mesh import Mesh, PUBLIC, Image, WIDTH
from sculta_mesh import part

STEEL,EDGE,WOOD,ONYX,IVORY,GEM,GOLD=71,72,73,74,75,70,62
pack='ego-forms-v3'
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
    # Crossed strips have real depth, with dark leather between the seams.
    for side in (-1,1):
        for j in range(8):
            z=-.067+j*.018
            if z<a or z+.018>b:continue
            for direction in (-1,1):
                stem((-r*.87,z+.009-direction*.008),(r*.87,z+.009+direction*.008),
                     .004,46 if direction==1 else 49,side*r*.98)
    for z in [-.076,.072]:
        if a<z<b:collar(z,r*1.21,.006,50)
    m.loft([(a-.042,0,0,r*.48,r*.48),(a-.017,0,0,r*1.34,r*1.34),
            (a,0,0,r*1.23,r*1.23)],43,10)

def ribbon(rows,mat=STEEL,edge=EDGE,depth=.014):
    # Raised ridges either side of a recessed, dark central channel.
    section=[(-1,0),(-.89,.46),(-.81,.58),(-.73,.62),(-.34,.95),(-.23,1),(-.155,.63),
             (.155,.63),(.23,1),(.34,.95),(.73,.62),(.81,.58),(.89,.46),(1,0)]
    finish=[edge,42,43,mat,41,50,74,50,41,mat,43,42,edge]
    for side in [-1,1]:
        prev=None
        for z,x,w in rows:
            d=min(depth,w*.6)
            ring=[(x+w*u,side*d*v,z) for u,v in section]
            if prev:
                for i,f in enumerate(finish):
                    face=(prev[i],prev[i+1],ring[i+1],ring[i])
                    m.quad(*(face if side<0 else face[::-1]),f)
            else:
                for i in range(1,len(ring)-1):m.face(ring[0],ring[i],ring[i+1],mat)
            prev=ring

def stem(a,b,r,mat,y=0):
    x,z=a;u,v=b
    h=hypot(u-x,v-z)
    dx,dz=(v-z)*r/h,(x-u)*r/h
    m.plate([(x-dx,z-dz),(x+dx,z+dz),(u+dx,v+dz),(u-dx,v-dz)],r*1.65,mat,y)

def jewel(x,z,r,seat=.024):
    for side in (-1,1):
        # Stepped socket and a high crown with alternating kite facets.
        part(m,'bezel = cyl(1,.34,segs=12) | bevel("all",.07)',GOLD,
             lambda a,b,c:(x+r*a,side*(seat+r*c),z+r*b))
        def facet(k,rad,h):
            angle=k*pi/4
            return (x+r*rad*cos(angle),side*(seat+r*h),z+r*rad*sin(angle))
        for j in range(8):
            k=j*side
            m.quad(facet(k,.88,.16),facet(k+.5*side,.49,.62),
                   facet(k+1.5*side,.49,.62),facet(k+side,.88,.16),GEM)
            m.face(facet(k+.5*side,.49,.62),facet(k,0,.73),facet(k+1.5*side,.49,.62),GEM)

for i,name in enumerate(['double','hwando','katana','dagger','rapier']):
    m=Mesh()
    length=[.81,.79,1.03,.47,.98][i]
    width=[.052,.042,.034,.051,.015][i]
    rod(-.22 if i==2 else -.105,.09,.018,ONYX)
    collar(.078,[.061,.051,.066,.042,.07][i],.016,STEEL)
    if i in (0,3):
        for side in (-1,1):
            h=.143 if not i else .089
            tilt=1 if not i else -1
            profile=[(0,-.024),(.46,-.01),(.85,.024),(1,.06),(.64,.032),(.28,.03),(0,.024)]
            m.plate([(side*x*h,.077+tilt*y) for x,y in profile],.027,43)
            for f in (-1,1):
                stem((side*.012,.08),(side*h*.81,.077+tilt*.025),.004,50,.016*f)
                stem((side*h*.81,.077+tilt*.025),(side*h,.077+tilt*.06),.003,EDGE,.016*f)
    if i in (1,2):
        for z in (.064,.091):collar(z,.054 if i==1 else .065,.005,50)
        for j in range(6):
            a=pi*j/3
            m.band(.059,.098,.004,.004,44,.043*cos(a),.043*sin(a),8)
    if i==4:
        for j in range(2):
            for k in range(28):
                def p(t):
                    a=t*pi/14
                    return ((.063-.016*j)*cos(a),.004+.094*sin(a))
                stem(p(k),p(k+1),.0045,50 if j else 41,.016*j)
        stem((-.11,.079),(.11,.079),.007,43)
    curve=[0,.108,.082,-.035,0][i]
    rows=[(.09+t*(length-.09),curve*t*t,width*(1-t*(.42 if i!=3 else .72))) for t in [0,.1,.24,.4,.55,.7,.82,.92]]
    ribbon(rows+[(length,curve+(.018 if i in (1,2) else 0),.0003)])
    if i!=4:
        for side in (-1,1):
            m.plate([(-width*.7,.09),(0,.077),(width*.7,.09),(0,.19)],.004,50,side*.015)
            m.plate([(-width*.41,.096),(0,.084),(width*.41,.096),(0,.16)],.004,74,side*.018)
        jewel(0,.109,width*.39)
    store(name)

def crescent(x,z,r,side):
    for i in range(14):
        def p(j,k):
            a=(j/14-.5)*1.85
            return (x+side*r*(k*cos(a)+.59*(1-k)*abs(sin(a))),z+r*sin(a)*(.45+.55*k))
        for s in (-1,1):
            for a,b,d,e,mat in [(.20,.41,.026,.024,43),(.41,.45,.024,.021,50),(.45,.82,.021,.016,STEEL),(.82,.86,.016,.018,41),(.86,1,.018,.001,EDGE)]:
                def q(j,k,h):
                    u,v=p(j,k)
                    return u,s*h,v
                m.quad(q(i,a,d),q(i,b,e),q(i+1,b,e),q(i+1,a,d),mat)
        for k,d in ((.20,.026),(1,.001)):
            m.quad(q(i,k,d),q(i+1,k,d),q(i+1,k,-d),q(i,k,-d),ONYX)
        for j in [0,14]:
            if i==j or i+1==j:m.quad(q(j,.20,.026),q(j,1,.001),q(j,1,-.001),q(j,.20,-.026),STEEL)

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
    if i:m.plate([(0,z-.037),(-.073,z-.013),(-.139,z+.052),(-.063,z+.028),(0,z+.046)],.04,43)
    if i==2:ribbon([(z,0,.036),(z+.13,0,.049),(z+.28,0,0)])
    collar(z,.048,.109,ONYX);jewel(0,z,.036,.048)
    for dz in (-.052,.052):collar(z+dz,.05,.009,50)
    store(name)

for i,name in enumerate(['short','pike','lance','moon']):
    m=Mesh();z=[.53,1.12,.21,.96][i]
    rod([-.21,-.56,-.29,-.48][i],z,.023)
    if i==2:
        m.loft([(.07,0,0,.155,.155),(.16,0,0,.121,.121),(.24,0,0,.105,.105),(1.28,0,0,.002,.002)],STEEL,12)
        for j in range(4):collar(.08+.055*j,.156-.015*j,.01,50)
        for j in range(8):
            def flute(t,k):
                a=j*pi/4+t*1.7+k
                r=.107*(1-t)+.001
                return (r*cos(a),r*sin(a),.24+1.035*t)
            for k in range(20):
                t=k/20
                m.quad(flute(t,0),flute(t,.11),flute(t+.05,.11),flute(t+.05,0),43 if j%2 else 50)
    elif i==3:
        ribbon([(z-.06,0,.026),(z+.065,.02,.081),(z+.21,.074,.092),(z+.34,.113,.05),(z+.45,.098,0)])
        crescent(.022,z+.065,.116,-1)
    else:
        w=.079 if not i else .055
        ribbon([(z-.03,0,.019),(z+.09,0,w),(z+.21,0,w*.58),(z+.44,0,0)])
        for side in [-1,1]:
            pts=[(0,z-.041),(side*w*.93,z+.038),(side*w*1.22,z+.155),(side*w*.65,z+.078),(0,z+.038)]
            m.plate(pts,.028,43)
            for face in [-1,1]:
                stem(pts[1],pts[2],.003,44,face*.015)
        collar(z-.042,.032,.042,43)
        for k in range(3):collar(z-.074+k*.018,.034,.005,50)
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
            stem((x,z),(u,v),.018-j*.00033,46)
            if j%5==0:stem((x,z),((x+u)*.5,(z+v)*.5),.020-j*.00033,50)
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
        for j in range(3):
            collar(.462+.052*j,.079,.019,ONYX)
            collar(.462+.052*j,.081,.004,50)
        for j in range(10):
            a=j*pi/5
            m.loft([(z,r*cos(a),r*sin(a),w,w) for z,r,w in
                    [(.25,.043,.001),(.47,.071,.009),(.58,.074,.009),(.634,.045,.002)]],43,6)
    if i==1:
        rod(-.55,.66,.022)
        for j in range(21):
            def p(t):return (.102*(cos(.24*t)-1),.65+.102*sin(.24*t))
            stem(p(j),p(j+1),.021,IVORY)
        for j in range(12):
            a=j*pi/6
            stem((-.102+.043*cos(a),.65+.043*sin(a)),(-.102+.094*cos(a+.32),.65+.094*sin(a+.32)),.0045,50)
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
        jewel(0,.56,.04,.085)
    if i==3:
        m.band(-.24,.48,.035,.035,WOOD,-.118,0,12)
        m.band(-.221,.452,.008,.008,GOLD,-.119,.033,8)
        stem((-.118,0),(.049,0),.026,ONYX)
        for z in (-.23,-.04,.04,.42,.47):
            m.band(z-.012,z+.012,.04,.04,43,-.118,0,16)
            m.band(z-.003,z+.003,.041,.041,50,-.118,0,16)
        for side in (-1,1):
            for j in range(8):
                stem((-.078+.014*j,-.024),(-.065+.014*j,.024),.005,46,side*.023)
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
    # Turned muzzle ferrules, dark aperture and paired gold sight-lines.
    small=name=='pistol'
    end,axis,r=(.149,.058,.009) if small else (.78*(1.26 if name=='bolt' else 1),.068,.019)
    m.loft([(end+t*r,axis,0,r*w,r*w) for t,w in [(-3,.73),(-2,1),(-.3,1),(.2,.81)]],ONYX,12)
    for t in [-2,-.35]:
        m.band(end+t*r,end+(t+.24)*r,r*1.06,r*1.06,GOLD,axis,0,12)
    m.band(end+.2*r,end+.23*r,r*.56,r*.56,43,axis,0,12)
    if not small:
        for z in [-.275,-.153]:
            m.band(z,z+.009,.049,.026,50,.002,0,12)
        for side in (-1,1):
            stem((.022,-.273),(.011,-.15),.003,GOLD,.022*side)
            stem((-.016,-.273),(.011,-.15),.003,50,.022*side)
        if name=='bolt':
            m.loft([(z,.109,0,w,w) for z,w in [(.11,.032),(.155,.032),(.19,.022),(.31,.022),(.34,.038),(.396,.038)]],ONYX,16)
            for z,w in [(.11,.033),(.151,.033),(.341,.039),(.393,.039)]:
                m.band(z,z+.008,w,w,50,.109,0)
            m.band(.401,.403,.029,.029,GEM,.109,0)
    store(name)

for name in ['fan' ,'branch','lantern']:
    m=Mesh();rod(-.117,.175)
    if name=='fan':
        def fan(i,r):return (r*sin((i-8)*.148),.06+r*cos((i-8)*.148))
        for i in range(16):
            def fold(j,r):
                x,z=fan(j,r)
                return (x,r*(.034 if j%2 else -.034),z)
            for a,b,mat in [(.07,.18,43),(.18,.20,50),(.20,.404,IVORY),(.404,.415,50),(.415,.462,43),(.462,.49,EDGE)]:
                m.quad(fold(i,a),fold(i,b),fold(i+1,b),fold(i+1,a),mat)
            stem(fan(i,.05),fan(i,.51),.006,GOLD)
            if i%2==0:
                for side in [-1,1]:stem(fan(i,.18),fan(i,.485),.004,43,.017*side)
    if name=='branch':
        for i in range(8):
            x,z=.033*sin(1.7*i),.145+i*.081
            stem((x,z),(.033*sin(1.7*(i+1)),z+.081),.023-i*.0017,WOOD)
            d=(-1)**i;u=x+d*(.14-.008*i)
            stem((x,z),(u,z+.115),.012,WOOD)
            for j in range(5):
                a=2*pi*j/5
                def petal(r,da,h):
                    return (u+r*cos(a+da),h,z+.115+r*sin(a+da))
                for sign in [-1,1]:
                    for wing in [-1,1]:
                        m.quad(petal(.006,0,0),petal(.042,wing*.49,sign*.005),
                               petal(.067,0,sign*.011),petal(.039,0,sign*.019),IVORY)
                if j==1:
                    stem((x,z+.035),(u,z+.1),.003,50)
            jewel(u,z+.115,.024)
    if name=='lantern':
        rod(-.29,.58)
        for j in range(8):
            a=j*pi/4
            for z,sign in [(.59,-1),(.88,1)]:
                m.loft([(z+sign*t,r*cos(a),r*sin(a),w,w) for t,r,w in [(0,.12,.012),(.053,.08,.009),(.082,.016,.007)]],50,6)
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
