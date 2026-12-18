"""Preview E.G.O silhouettes. Local axes follow the existing character rigs."""
from math import pi, sin, cos, ceil, hypot
import struct, json, os, subprocess, tempfile
from pathlib import Path
from build_laevateinn_mesh import Mesh, PUBLIC, Image, WIDTH
from sculta_mesh import part

STEEL,EDGE,WOOD,ONYX,IVORY,GEM,GOLD=71,72,73,74,75,70,62
pack='ego-forms-v5'
index={'relics':{},'mesh':{},'packs':{}}
data=bytearray()

models={}

def indexed(blob):
    """Weld matching attributes only, preserving hard edges and material seams."""
    start=(struct.unpack_from('<I',blob)[0]+7)&~3
    header=json.loads(blob[4:start].rstrip(b'\0'))
    arrays=[]
    for step in [6,6,6,3,3,1]:
        arrays.append([blob[start+i*step:start+(i+1)*step] for i in range(header['nv'])])
        start=(start+step*header['nv']+3)&~3
    table={}
    indices=[table.setdefault(row,len(table)) for row in zip(*arrays)]
    header['nv']=len(table)
    pad=lambda x:x+bytes(-len(x)%4)
    h=json.dumps(header,separators=(',',':')).encode()
    return (pad(struct.pack('<I',len(h))+h)+b''.join(pad(b''.join(col)) for col in zip(*table))+
            struct.pack(f'<{len(indices)}H',*indices))
def store(name,morph=None):
    models[name]=(m,morph)

def finish_models(folder):
    for name in models:
        mesh=models[name][0]
        (folder/(name+'.json')).write_text(json.dumps([mesh.vertices,mesh.materials[::3]]))
    subprocess.run([os.getenv("BLENDER_MCP_RUN","/workspace/blender-link/run"),
                    str(Path(__file__).with_name("finish_bloom.py").resolve())],
                   env=dict(os.environ,BLOOM_DIR=str(folder)),check=True)
    for name,(mesh,morph) in models.items():
        mesh.vertices,mesh.normals,mesh.materials=json.loads((folder/(name+'.finished')).read_text())
        key='bloom_'+name
        blob=indexed(mesh.data(key,'#ffd590',morph=morph))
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

def stripe(points,material,depth=.012):
    """Bevelled ribbon along a curved centre line in the weapon plane."""
    # Round the spine without rounding off either tip.
    for _ in range(2):
        smooth=[points[0]]
        for left,right in zip(points,points[1:]):
            for t in (.25,.75):
                smooth.append(tuple(a+(b-a)*t for a,b in zip(left,right)))
        points=smooth+[points[-1]]
    for side in (-1,1):
        prev=None
        for i,(x,z,r) in enumerate(points):
            a,b=points[max(0,i-1)],points[min(i+1,len(points)-1)]
            dx,dz=b[0]-a[0],b[1]-a[1]
            length=hypot(dx,dz)
            section=[(x+dz*u*r/length,side*min(depth,r)*h,z-dx*u*r/length)
                     for u,h in [(-1,0),(-.75,.68),(-.13,1),(.12,1),(.84,.49),(1,0)]]
            if prev:
                for j,mat in enumerate([EDGE,material,50,material,42]):
                    face=(prev[j],prev[j+1],section[j+1],section[j])
                    m.quad(*(face if side<0 else face[::-1]),mat)
            prev=section

def line(points,r,mat,y=0):
    for a,b in zip(points,points[1:]):
        stem(a,b,r,mat,y)

def hoop(x,z,rx,rz,r,mat,angle=0):
    last=None
    for i in range(13):
        a=pi*i/6
        ring=[]
        for j in range(5):
            t=j*2*pi/5
            u=(rx+r*cos(t))*cos(a)
            v=r*sin(t)
            ring.append((x+u*cos(angle)-v*sin(angle),u*sin(angle)+v*cos(angle),z+(rz+r*cos(t))*sin(a)))
        if last:
            for j in range(5):m.quad(last[j-1],last[j],ring[j],ring[j-1],mat)
        last=ring

def spear(name):
    z={'short':.38,'pike':1.12,'moon':1.03}[name]
    tail={'short':-.31,'pike':-.61,'moon':-.5}[name]
    rod(tail,z,.021,45)
    for j in range(7):
        collar(tail+.017+j*.019,.024,.016,46)
    if name=='pike':
        m.loft([(tail-.163,0,0,.001,.001),(tail-.047,0,0,.036,.036),(tail,0,0,.026,.026)],42,8)
        ribbon([(z,0,.018),(z+.04,0,.027),(z+.071,0,.051),(z+.395,0,.0005)])
        for side in [-1,1]:
            m.plate([(0,z+.036),(side*.035,z-.015),(side*.035,z-.069),(0,z-.028)],.024,43)
    elif name=='short':
        collar(z,.059,.018,42)
        ribbon([(z,0,.031),(z+.051,0,.042),(z+.086,0,.034),(z+.108,0,.058),(z+.19,0,.052),(z+.35,0,.024),(z+.427,0,.001)])
        line([(0,tail-.04),(.032,tail-.067),(.042,tail-.15)],.004,46)
        m.band(tail-.205,tail-.14,.01,.01,74,.042)
    else:
        stripe([(0,z,.026),(.006,z+.07,.04),(.017,z+.21,.043),(.037,z+.32,.042),(.067,z+.407,.03),(.104,z+.455,.001)],43)
        stripe([(-.006,z+.148,.021),(-.021,z+.196,.015),(-.059,z+.21,.001)],74)
        collar(z,.062,.018,50)
    for j in range(5):
        collar(z-.023-j*.024,.028,.021,47 if name=='pike' else 46)
        collar(z-.031-j*.024,.03,.006,42 if name=='pike' else 50)

def dagger():
    m.loft([(z,x,0,w,w*.8) for x,z,w in [(-.041,-.16,.021),(-.01,-.107,.031),(.006,-.043,.024),(0,.027,.028),(-.02,.091,.034)]],50,10)
    jewel(-.041,-.155,.032)
    for side in (-1,1):
        line([(-.034,-.142),(.007,-.083),(-.01,-.041),(.012,-.012),(-.02,.065)],.004,74,.022*side)
    stripe([(-.02,.05,.02),(-.038,.098,.053),(-.071,.169,.049),(-.091,.25,.044),(-.095,.324,.034),(-.079,.421,.02),(-.051,.488,.001)],STEEL)
    for j in range(3):
        z=.085+j*.047
        x=.014-j*.015
        stripe([(x-.028,z,.019),(x+.007,z+.014,.012),(x+.013,z+.048,.001)],42)
    stripe([(-.035,.069,.015),(-.087,.068,.013),(-.112,.04,.001)],43)

def sickle():
    rod(-.142,.37,.024,45)
    m.band(.16,.338,.026,.026,74)
    for z in [.14,.17,.324,.355]:collar(z,.037,.016,50)
    stripe([(0,.383,.046),(.099,.38,.055),(.202,.353,.043),(.29,.304,.028),(.369,.216,.001)],43)
    stripe([(0,.376,.021),(-.06,.41,.012),(-.092,.46,.001)],44)
    jewel(0,.376,.039)
    for sign in [-1,1]:
        line([(.024,.385),(.111,.386),(.16,.362),(.209,.357),(.283,.313)],.005,54,sign*.013)
    for j in range(33):
        t=j/32
        x=.277*t-.024*sin(t*2*pi)
        z=-.16-.281*sin(pi*t)+.146*t
        hoop(x,z,.011,.019,.0036,43 if j%5 else 50,j%2*1.05)
    m.loft([(z,.277,0,w,w) for z,w in [(-.043,.015),(-.015,.045),(.019,.05),(.054,.031),(.065,.003)]],50,12)
    m.band(.002,.015,.052,.052,74,.277)

def staff():
    rod(-.49,.66,.024,74)
    for z in [-.45,-.28,.11,.48,.623]:collar(z,.032,.018,50)
    m.loft([(z,0,0,r,r) for z,r in [(-.62,.001),(-.57,.05),(-.53,.05),(-.49,.023)]],43,10)
    points=[(.124*cos(a),.83+.151*sin(a),.001+.043*sin(i*pi/24)) for i in range(25) for a in [-2.6+i*.194]]
    stripe(points,74,.024)
    for side in (-1,1):
        stripe([(0,.59,.012),(.042*side,.68,.016),(-.03*side,.756,.022),(-.042*side,.817,.012),(-.018*side,.892,.001)],95)
    for j in range(3):
        stripe([(.067,.68+j*.054,.017),(.148,.73+j*.054,.012),(.171,.775+j*.054,.001)],43)

def flanged():
    m.band(-.20,.68,.024,.024,STEEL,sides=8)
    for z in [-.19,.02,.095,.51,.538,.74]:collar(z,.036,.014,42)
    m.band(.536,.763,.023,.023,43)
    for j in range(6):
        a=j*pi/3
        prev=None
        for z,r in [(.536,.038),(.59,.058),(.705,.117),(.724,.057),(.743,.027)]:
            ring=[(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z) for x,y in [(.012,-.006),(r*.9,-.008),(r,0),(r*.9,.008),(.012,.006)]]
            if prev:
                for k in range(4):m.quad(prev[k],prev[k+1],ring[k+1],ring[k],42 if k in [1,2] else STEEL)
            prev=ring
    collar(.766,.027,.019,50)

def baton():
    x=-.115
    m.band(-.137,.544,.024,.024,74,x)
    m.loft([(.542,x,0,.024,.024),(.558,x,0,.019,.019),(.565,x,0,.002,.002)],74)
    for j in range(10):
        m.band(-.139+.013*j,-.131+.013*j,.027,.027,46,x)
    for y in [-.022,.022]:stem((x,.039),(x,.53),.003,42,y)
    for x0 in [-.136,.043]:
        stem((x0-.006,0),(x0+.006,0),.034,43)
    stem((-.115,0),(.048,0),.022,74)
    for j in range(10):
        x0=-.082+.012*j
        stem((x0,0),(x0+.004,0),.023,46)

def gun(name):
    # Local +X is the top of the receiver, +Z follows the barrel.
    def barrel(z,end,x,r,mat):
        m.band(z,end,r,r,mat,x,0,16)
    def receiver(rows,mat):
        m.loft([(z,x,0,r,w) for z,x,r,w in rows],mat,8)
    def guard(z,x,scale):
        hoop(x,z,.035*scale,.047*scale,.005*scale,43)
        line([(x+.031*scale,z),(x,z-.012*scale),(x-.016*scale,z)],.004*scale,50)
    if name=='pistol':
        receiver([(-.057,-.056,.031,.016),(-.031,-.019,.059,.018),(-.01,.018,.042,.017),(.031,.041,.024,.018)],50)
        for side in (-1,1):
            m.plate([(-.09,-.061),(-.038,-.055),(.016,-.026),(-.006,.004),(-.055,-.018),(-.09,-.025)],.012,45,side*.014)
            for j in range(6):
                stem((-.079+j*.007,-.049+j*.003),(-.063+j*.007,-.027+j*.004),.0013,49,.021*side)
        barrel(.018,.083,.049,.032,43)
        for z in [.019,.032,.078]:barrel(z,z+.005,.049,.033,50)
        for j in range(6):
            t=j*pi/3
            m.band(.036,.073,.006,.006,74,.077-.028*(1-cos(t)),.028*sin(t),8)
        stem((.084,.002),(.084,.099),.007,50)
        stem((.014,.008),(.014,.103),.009,50)
        stem((.015,.101),(.068,.098),.012,43)
        barrel(.084,.234,.068,.014,74)
        barrel(.223,.236,.068,.016,50)
        guard(.044,-.013,.72)
        m.plate([(.079,.2),(.094,.214),(.094,.223),(.079,.228)],.01,43)
        return
    if name=='rifle':
        receiver([(-.33,.01,.064,.024),(-.30,.012,.063,.03),(-.21,.027,.038,.021),(-.07,.04,.025,.022)],74)
        receiver([(-.087,.041,.031,.027),(-.018,.051,.064,.035),(.143,.05,.049,.031),(.172,.049,.038,.031)],STEEL)
        stem((.016,0),(-.093,-.067),.026,74)
        guard(.052,-.014,.79)
        m.plate([(0,.089),(-.068,.093),(-.154,.119),(-.139,.189),(-.063,.159),(.014,.153)],.043,43)
        for y in [-.022,.022]:
            for j in range(3):
                z=.102+.018*j
                line([(0,z),(-.076,z+.009),(-.146,z+.032)],.003,STEEL,y)
        for side in [-1,1]:
            stem((.056,-.063),(.056,.14),.008,74,side*.033)
            stem((.064,.039),(.064,.157),.005,42,side*.038)
            for z in [-.043,.013,.102]:
                m.band(z,z+.01,.006,.006,50,.021,side*.032,8)
            for j in range(6):
                x=-.036-j*.01
                stem((x,x*.6-.018),(x,x*.6+.019),.002,43,side*.021)
        barrel(.135,.423,.071,.036,74)
        for j in range(12):
            a=j*pi/6
            m.band(.191,.38,.004,.004,STEEL,.071+.035*cos(a),.035*sin(a),6)
        barrel(.41,.731,.052,.011,43)
        barrel(.41,.541,.087,.009,STEEL)
        barrel(.674,.74,.052,.017,74)
        stem((.048,.543),(.108,.543),.011,43)
        hoop(.111,.543,.022,.018,.006,43)
        barrel(.384,.394,.071,.038,50)
    else:
        receiver([(-.39,-.033,.081,.031),(-.35,-.024,.082,.036),(-.19,-.007,.048,.028),(-.135,-.019,.045,.023),(-.082,.008,.021,.022),(-.03,.023,.033,.027),(.19,.026,.03,.026),(.46,.037,.026,.023),(.75,.04,.023,.018)],45)
        barrel(-.096,.94,.067,.014,43)
        barrel(-.083,.242,.067,.021,STEEL)
        barrel(.24,.707,.062,.02,45)
        for z in [.246,.516,.733]:
            barrel(z,z+.019,.047,.037,74)
        stem((.073,-.056),(.005,-.05),.009,42,.032)
        m.band(-.065,-.037,.014,.014,43,.004,.032)
        guard(.025,-.014,.8)
        stem((-.11,-.392),(.048,-.392),.009,43)
        stem((.068,.9),(.101,.9),.008,74)
        barrel(.91,.945,.067,.017,50)
        stem((.08,.186),(.099,.269),.006,43)
        for side in (-1,1):
            line([(.016,-.368),(.031,-.295),(.019,-.195)],.003,50,.028*side)
            stem((.041,.26),(.049,.712),.003,49,.022*side)
        for z in [-.254,.139,.47]:
            jewel(.018,z,.009,.025)

def lantern():
    m.loft([(z,.117*z-.215*z*z,0,r,r) for z,r in [(-.11,.013),(0,.014),(.21,.014),(.416,.012),(.612,.012),(.75,.017)]],45,12)
    for i in range(9):hoop(-.048-.019*i,.75,.013,.008,.003,43,i%2*.81)
    # Transverse lantern axis from the suspension eye down to the foot.
    def panel(top,bottom,width,height,mat):
        part(m,'panel = box(1,1,1) | bevel("all",.035)',mat,
             lambda a,b,c:((top+bottom)*.5+(top-bottom)*a,b*width,.75+c*height))
    panel(-.244,-.583,.245,.245,96)
    for x in [-.249,-.273,-.572,-.595]:panel(x+.008,x-.008,.275,.275,49)
    for side in [-1,1]:
        m.band(.621,.879,.008,.008,49,-.285,.125*side)
        for other in [-1,1]:
            stem((-.246,.75+.123*other),(-.6,.75+.123*other),.01,45,.123*side)
            for x,sign in [(-.29,-1),(-.561,1)]:
                z=.75+.084*other
                line([(x,.75+.124*other),(x,z),(x+.039*sign,z),(x+.039*sign,.75+.12*other)],.004,49,.125*side)
                stem((x+.022*sign,z+.02*other),(x+.115*sign,z+.02*other),.004,50,.126*side)
    m.plate([(-.213,.75),(-.249,.605),(-.249,.895)],.245,74)
    for side in [-1,1]:
        stem((-.301,.75),(-.561,.75),.006,70,.124*side)

for i,name in enumerate(['double','hwando','katana','dagger','rapier']):
    m=Mesh()
    if name=="dagger":
        dagger()
        store(name)
        continue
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
    m=Mesh()
    if name!="lance":
        spear(name)
        store(name)
        continue
    z=[.53,1.12,.21,.96][i]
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
    store(name)

for i,name in enumerate(['whip','chain']):
    m=Mesh()
    if name=="chain":
        sickle()
        store(name)
        continue
    rod(-.111,.203,.024,ONYX)
    def path(j):
        t=j/36
        return (.158*sin(t*6.1)*t,.2+t)
    for j in range(36):
        x,z=path(j);u,v=path(j+1)
        stem((x,z),(u,v),.018-j*.00033,46)
        if j%5==0:stem((x,z),((x+u)*.5,(z+v)*.5),.020-j*.00033,50)
    ribbon([(1.19,-.032,.02),(1.26,-.016,.032),(1.33,.018,0)])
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
    elif i==1:staff()
    elif i==2:flanged()
    else:baton()
    store(name)

for name in ('pistol','rifle','bolt'):
    m=Mesh()
    gun(name)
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
        m=Mesh()
        lantern()
    store(name)

with tempfile.TemporaryDirectory() as folder:
    finish_models(Path(folder))
height=ceil(len(data)/(WIDTH*3))
data.extend(bytes(WIDTH*height*3-len(data)))
index['packs'][pack]=[WIDTH,height]
Image.frombytes('RGB',(WIDTH,height),bytes(data)).save(PUBLIC/'spr'/'m'/f'{pack}.png',optimize=True)
(PUBLIC/'ego-forms-preview.js').write_text('const EGO_FORMS='+json.dumps(index,separators=(',',':'))+';\n')
