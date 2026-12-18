"""Preview only. Bake separate hard-surface sword families via Sculta and Blender MCP."""
from math import sin, cos, pi, tau, ceil
from pathlib import Path
import json, tempfile, os, subprocess
from build_laevateinn_mesh import Mesh, PUBLIC, Image, WIDTH
from sculta_mesh import part
from indexed_rtw import indexed

RAW=56
models={}
def ferrule(z,r,h,mat):
    part(m,'rim = cyl(1,1,segs=12) | bevel("all",.15)',mat,
         lambda x,y,t:(x*r,y*r,z+t*h))

def pin(x,z,r,depth,mat):
    part(m,'stud = cyl(1,1,segs=10) | bevel("all",.21)',mat,
         lambda u,v,t:(x+u*r,t*depth,z-v*r))

def section(rows,profile,mats,orient=lambda x,y,z:(x,y,z)):
    # Each row has longitudinal position, centre, half-width and half-depth.
    rings=[[orient(x+u*w,y+v*d,z) for u,v in profile] for z,x,y,w,d in rows]
    n=len(profile)
    for a,b in zip(rings,rings[1:]):
        for i in range(n):
            j=(i+1)%n
            m.quad(a[i],a[j],b[j],b[i],mats[i%len(mats)])
    for i in range(1,n-1):
        m.face(rings[0][0],rings[0][i+1],rings[0][i],mats[0])
        m.face(rings[-1][0],rings[-1][i],rings[-1][i+1],mats[0])

flat=[(-.78,-1),(.78,-1),(1,-.73),(1,.73),(.78,1),(-.78,1),(-1,.73),(-1,-.73)]
facet=[(-1,0),(-.67,-.46),(-.16,-.83),(0,-1),(.16,-.83),(.67,-.46),(1,0),(.67,.46),(.16,.83),(0,1),(-.16,.83),(-.67,.46)]
def hoop(x,z,r,w,d,mat,n=24):
    def at(a,b,h):return (x+b*cos(a),h,z+b*sin(a))
    for i in range(n):
        a,b=i*tau/n,(i+1)*tau/n
        q=[(r-w,-d*.6),(r-w*.65,-d),(r+w*.65,-d),(r+w,-d*.6),
           (r+w,d*.6),(r+w*.65,d),(r-w*.65,d),(r-w,d*.6)]
        for j,(u,v) in enumerate(q):
            k,l=q[(j+1)%8]
            m.quad(at(a,u,v),at(b,u,v),at(b,k,l),at(a,k,l),mat)

# Material IDs 101–109 are confined to the preview sword shader.
SIL,EDGE,BLUE,GOLD,RED,COAL,FIRE,GRIP,PEARL=range(101,110)
def bar(rows,mat,rim=None):
    section(rows,flat,[mat,rim or mat,mat,rim or mat])

def leaf(a,b,w,d,mat,y=0,bow=0):
    x,z=a;u,v=b
    length=max(.00001,((x-u)**2+(z-v)**2)**.5)
    def align(q,h,t):
        return (x+(u-x)*t+q*(v-z)/length,h+y,z+(v-z)*t-q*(u-x)/length)
    section([(t,bow*sin(t*pi),0,r*w,r*d) for t,r in
        [(0,0),(.26,.9),(.48,1),(.78,.57),(1,0)]],
        [(-1,0),(0,-1),(1,0),(0,1)],[mat],align)

def relief(path,w,y,mat):
    # Taper the two ends of a raised line of chasing.
    for h in [-1,1]:
        last=None
        for i,(x,z) in enumerate(path):
            a=path[max(i-1,0)];b=path[min(i+1,len(path)-1)]
            dx,dz=b[0]-a[0],b[1]-a[1]
            r=w*(.18 if i in (0,len(path)-1) else 1)
            d=max(.00001,(dx*dx+dz*dz)**.5)
            row=[(x+t*dz*r/d,h*(y+(1-abs(t))*w),z-t*dx*r/d) for t in (-1,0,1)]
            if last:
                for j in (0,1):
                    q=[last[j],last[j+1],row[j+1],row[j]]
                    m.quad(*(q if h<0 else q[::-1]),mat)
            last=row

def handle():
    end=-[.184,.148,.196,.108,.124][kind]
    r=[.022,.018,.018,.017,.016][kind]
    core=[FIRE,RED,GOLD,RED,BLUE][style]
    m.band(end,.092,r,r*.86,core,sides=14)
    n=[11,10,14,8,9][kind]
    for j in range(n):
        for h in (-1,1):
            for i in range(12):
                def pt(a,b):
                    rad=r*(1.04+.035*h*cos(a*tau))
                    return (rad*cos(a*tau),rad*.86*sin(a*tau),
                            end+(.086-end)*(j+b+h*.39*cos(tau*a))/n)
                a=i/12;b=(i+1)/12
                m.quad(pt(a,0),pt(b,0),pt(b,.60),pt(a,.60),RED if style==3 else GRIP)
    for z in (end,.081):
        ferrule(z,r*1.31,.018,trim)
        ferrule(z+.009,r*1.18,.005,BLUE)
    if style==0:
        m.loft([(end-.045,0,0,.025,.025),(end-.026,0,0,.036,.036),(end,0,0,r,r)],COAL,8)
        for h in [-1,1]:
            leaf((0,end+.016),(h*.026,end-.052),.016,.02,COAL,bow=h*.014)
        leaf((0,end),(0,end-.079),.018,.016,FIRE)
    elif style==2 and kind==3:
        ferrule(end-.017,.024,.032,GOLD)
        ferrule(end-.032,.027,.008,PEARL)
        for i in range(5):
            x=.008*(i-2)
            leaf((x,end-.032),(x+.004,end),.004,.003,RAW,-.022)
            leaf((x,end-.032),(x+.004,end),.004,.003,RAW,.022)
    elif style==3:
        m.loft([(end-.09,0,0,.001,.001),(end-.056,0,0,.039,.039),(end-.011,0,0,.02,.02)],GOLD,8)
        for j in range(6):
            a=tau*j/6
            m.loft([(end-.086,.064*cos(a),.064*sin(a),0,0),(end-.045,.028*cos(a),.028*sin(a),.017,.017)],GOLD,5)
    else:
        hoop(0,end-.031,.027,.009,.012,trim)
        if style==4:pin(0,end-.031,.014,.021,BLUE)
        if style==1:
            m.loft([(end-.085,0,0,.023,.023),(end-.067,0,0,.014,.014),(end-.055,0,0,.004,.004)],GOLD,10)
            ferrule(end-.085,.026,.006,GOLD)

def forge():
    length=[1.03,.89,.96,.398,.98][kind]
    width=[.052,.042,.034,.049,.023][kind]*[1.04,.96,.91,1.04,.85][style]
    # The blade is modelled in straight coordinates, including the relief,
    # then bent as a single unit with its spine and bevels intact.
    stations=[(0,.79),(.04,1),(.14,.99),(.35,.92),(.56,.86),(.76,.78),(.88,.73),(.94,.47),(1,0)]
    if kind in (1,2):
        stations=[(0,1),(.22,.98),(.48,.93),(.71,.88),(.88,.81),(.953,.74),(.984,.41),(1,0)]
    if kind==3:stations=[(0,.73),(.11,1),(.2,.93),(.28,.74),(.46,.89),(.66,.83),(.84,.59),(1,0)]
    if kind==4:stations=[(0,1),(.12,.86),(.42,.64),(.81,.41),(1,0)]
    if style==0:
        stations=[(0,1),(.09,1.03),(.155,1.19),(.17,.98),(.32,.83),(.38,.98),(.4,.78),
                  (.61,.71),(.65,.83),(.67,.68),(.76,.74),(.86,.92),(.93,.63),(1,0)]
    if style==2:
        stations=[(0,.88),(.132,.96),(.19,1),(.207,.74),(.23,.94),(.52,.84),(.56,.69),(.58,.79),(.8,.72),(.9,.52),(1,0)]
    if kind==3 and style==2:
        stations=[(0,.8),(.096,.98),(.167,.98),(.174,.67),(.203,.91),(.406,.93),(.592,.84),(.675,.84),(.694,.61),(.726,.69),(1,0)]
    f=[(-1,0),(-.68,-.72),(-.26,-1),(-.14,-.68),(.14,-.68),(.26,-1),(.68,-.72),(1,0)]
    if kind in (1,2):f=[(-1,0),(-.51,-.76),(.23,-1),(.31,-.71),(.53,-.71),(.62,-1),(.9,-.84),(1,0)]
    mat=[EDGE,SIL,BLUE,SIL,BLUE,SIL,EDGE]
    if style==0:mat=[BLUE,COAL,RED,COAL,RED,COAL,BLUE]
    if style==4:mat=[EDGE,BLUE,GOLD,COAL,GOLD,BLUE,EDGE]
    if kind==4 and style!=0:mat=[EDGE,SIL,GOLD,BLUE,GOLD,SIL,EDGE]
    def xpos(t,r):
        if kind==3 and style==2:return (r-1)*width if t<.75 else .004
        return (1-r)*width if kind in (1,2) and t>.9 else 0
    section([(.105+t*length,xpos(t,r),0,width*r,min(.013,width*.33)*r) for t,r in stations],
        f+[(x,-y) for x,y in f[-2:0:-1]],mat+mat[::-1])
    if style==0:
        for i in range(14):
            t=.039+i*.059
            cx=.36*width if kind in (1,2) else 0
            z=.105+length*t
            for h in (-1,1):
                q=width*h*(.85-.31*t)*(.75+.28*sin(i*4.1+h))
                relief([(cx,z),(cx+q*.46,z+length*.026),(cx+q*.38,z+length*.033),
                        (cx+q*(.89 if h<0 else .62),z+length*(.052+.023*sin(i*1.45+h)))],
                        .0035,min(.013,width*.33)*(.96-.3*t),FIRE)
            relief([(cx-.005*sin(i),z-.013),(cx+.004*sin(i*3),z+.029*length),(cx-.005*sin(i+1),z+.059*length)],.004,.011*(1-.26*t),FIRE)
    elif style==3:
        for i in range(4 if kind!=3 else 2):
            z=.155+.082*i
            for h in (-1,1):
                for j in (-1,1):
                    for scale,y,mat in [(1,.016,GOLD),(.84,.02,RED)]:
                        bar(sorted([(z+j*a*scale,h*b*scale,0,w*scale,y) for a,b,w in
                             [(0,.034,.031),(.018,.037,.035),(.034,.045,.042)]]),mat)
            pin(0,z,.021,.047,GOLD)
            for h in (-1,1):pin(h*.008,z,.005,.049,COAL)
            bar([(z+.008,0,0,.012,.023),(z+.023,0,0,.009,.022)],PEARL)
    elif kind==3 and style==2:
        # The unsymmetrical vine follows the notches rather than the central ridge.
        relief([(.018,.18),(.028,.195),(.026,.222),(.007,.243),(-.026,.255),
                (-.038,.278),(-.033,.296),(-.011,.31),(.017,.326),(.029,.347),
                (.022,.367),(.011,.371)],.006,.015,GOLD)
        for x,z,sign in [(-.011,.229,1),(-.003,.279,-1),(.012,.334,1)]:
            path=[(x+sign*(.031-.021*t/30)*sin(.22*t),z+(.026-.02*t/30)*cos(.22*t)) for t in range(31)]
            relief(path,.004,.015,GOLD)
        for h in [-1,1]:
            for x,z,d in [(.015,.205,1),(-.023,.258,-1),(-.03,.281,-1),(.011,.321,1)]:
                leaf((x,z),(x+d*.051,z-.032),.015,.008,GOLD,h*.012,.013*d)
                leaf((x,z),(x+d*.034,z-.046),.009,.006,PEARL,h*.014,.008*d)
        pin(.012,.37,.008,.032,GOLD)
    elif style==2:
        for h in [-1,1]:
            path=[]
            for i in range(40):
                t=i/39
                path.append((h*(.032-.017*t)*cos(t*10),.115+t*length*.58))
            relief(path,.005,.015+h*.002,GOLD)
            for i in range(4):
                x,z=path[3+8*i]
                for j in (-1,1):
                    leaf((x,z),(x+h*(.046-.007*i),z+.046),.012,.008,GOLD,j*.015,h*.014)
            for t in [.26,.57]:
                z=.121+t*length*.55
                curl=[(h*(.023+(.028-.02*u/24)*sin(u*.255)),z+(.04-.03*u/24)*cos(u*.255)) for u in range(25)]
                relief(curl,.0035,.019,GOLD)
        for i in range(3):
            pin(0,.124+i*.025,.009-i*.001,.048,PEARL)
    elif style==1:
        for h in (-1,1):
            for i in range(5):
                z=.128+.033*i
                leaf((0,z),(h*.055,z+.067),.009,.017,PEARL,bow=h*.009)
    else:
        for i in range(5):
            z=.155+.05*i
            for j in [-1,1]:leaf((0,z),(0,z+.043),.009,.004,GOLD,j*.014)

def guard():
    if kind==4:
        for h in [-1,1]:
            relief([(h*.116*sin(pi*t/30),.11-.256*t/30) for t in range(31)],.009,.004,trim)
    if kind==2:
        m.band(.088,.098,.079,.056,trim,sides=24)
        m.band(.098,.137,.041,.024,GOLD,sides=8)
    if style==0:
        bar([(.046,0,0,.018,.017),(.088,0,0,.048,.022),(.156,0,0,.034,.017)],COAL,BLUE)
        for h in [-1,1]:
            section([(z,h*x,0,w,d) for z,x,w,d in [(-.048,.093,0,0),(-.028,.119,.006,.005),(-.002,.137,.011,.01),(.029,.145,.016,.013),(.057,.145,.019,.015),(.088,.14,.024,.02),(.124,.15,.014,.012),(.164,.152,0,0)]],facet,[COAL,RED,COAL,COAL,RED,COAL])
            leaf((0,.116),(h*.162,.065),.032,.024,COAL,bow=h*.011)
            leaf((h*.046,.102),(h*.127,.033),.015,.013,RED,bow=h*.017)
            leaf((h*.091,.083),(h*.152,.111),.017,.02,BLUE)
            relief([(0,.1),(h*.073,.081),(h*.122,.077),(h*.133,.035),(h*.135,-.005)],.004,.018,RED)
        leaf((0,.045),(0,.21),.054,.029,BLUE)
        for j in (-1,1):leaf((0,.075),(0,.154),.017,.009,FIRE,j*.026)
    elif style==3:
        for h in [-1,1]:
            for i in range(4):
                a=.038+i*.012
                def axis(x,y,t):return (h*(a+t*(.276-i*.049)),h*y*(1-.13*i),.103+t*(.113-i*.049)+x)
                section([(0,0,0,.014,.023),(.67,0,0,.024,.018),(.93,0,0,.023,.013),(1,-.006,0,.012,.006)],flat,[GOLD,PEARL,BLUE,GOLD],axis)
                relief([(h*(a+t*(.276-i*.049)),.103+t*(.113-i*.049)-.014) for t in (.2,.35,.5,.74,.93)],.0025,.018-i*.0017,RAW)
            for i in range(3):
                leaf((h*.044,.113),(h*(.102+i*.008),.156-.04*i),.013,.026,GOLD,bow=h*.017)
        hoop(0,.108,.063,.012,.023,GOLD)
        pin(0,.108,.05,.052,RED)
        pin(0,.108,.026,.057,GOLD)
        for h in (-1,1):
            pin(h*.009,.105,.006,.062,COAL)
            for i in range(3):
                leaf((h*.017,.1),(h*(.066-i*.017),.061-i*.014),.011,.01,PEARL,bow=h*.004)
        bar([(.116,0,0,.013,.03),(.136,0,0,.011,.028)],PEARL)
    elif style==2 and kind==3:
        m.band(.086,.099,.079,.041,GOLD,sides=24)
        m.band(.099,.144,.038,.023,GOLD,sides=10)
        ferrule(.14,.039,.008,PEARL)
        for i in range(7):
            x=.009*(i-3)
            for h in (-1,1):
                leaf((x,.1),(-x*.2,.136),.005,.005,RAW,h*.021)
    elif style==2:
        bar([(.085,0,0,.097,.027),(.097,0,0,.106,.03),(.11,0,0,.097,.027)],GOLD)
        for h in (-1,1):
            for i in range(3):
                leaf((0,.109),(h*(.115-i*.023),.123+i*.032),.017,.021,GOLD,bow=h*.017)
            pin(h*.056,.112,.014,.051,PEARL)
        pin(0,.108,.033,.064,GOLD)
    elif style==1:
        for h in (-1,1):
            for i in range(6):
                leaf((0,.105),(h*(.107+i*.022),.17-i*.036),.015,.023-i*.002,PEARL,bow=-h*.032)
            relief([(0,.105),(h*.071,.095),(h*.13,.058),(h*.145,.003)],.009,.023,GOLD)
        pin(0,.096,.035,.056,BLUE)
        hoop(0,.096,.033,.005,.029,GOLD)
    else:
        hoop(0,.103,.085,.009,.018,GOLD)
        for h in [-1,1]:
            leaf((0,.101),(h*.192,.101),.024,.026,BLUE)
            pin(h*.085,.101,.012,.05,GOLD)
        bar([(.023,0,0,.001,.002),(.102,0,0,.044,.03),(.225,0,0,.001,.002)],BLUE,GOLD)
        hoop(0,.102,.031,.007,.033,GOLD)
        pin(0,.102,.023,.071,PEARL)

def bend(x,y,z):
    s=[1,.82,.68,.63,.61][kind]
    t=max(0,z-.1)/[1.03,.89,.96,.398,.98][kind]
    offset=[0,.171*t**2.18,.091*t*t,(.018*t*t if style==2 else .114*t*t-.043*t),0][kind]
    return (x*s+offset,y*s,z)

if __name__=="__main__":
    # Run guardian.py after regenerating this base pack to bake the dedicated double sword.
    tmpdir=tempfile.TemporaryDirectory()
    tmp=tmpdir.name
    root=Path(tmp)
    for kind,name in enumerate(['double','hwando','katana','dagger','rapier']):
        for style in range(5):
            m=Mesh()
            trim=BLUE if style==0 else GOLD
            handle()
            forge()
            guard()
            key=f'regalia_{name}_{style}'
            models[key]=m
            (root/(key+'.json')).write_text(json.dumps([[bend(*v) for v in m.vertices],m.materials[::3]]))
    subprocess.run([os.getenv("BLENDER_MCP_RUN","/workspace/blender-link/run"),
                    str(Path(__file__).with_name("finish_bloom.py").resolve())],
                   env=dict(os.environ,BLOOM_DIR=str(root)),check=True)
    index={'mesh':{},'packs':{}}
    for name in ['double','hwando','katana','dagger','rapier']:
        pack='regalia-'+name+'-1'
        data=bytearray()
        for style in range(5):
            key=f'regalia_{name}_{style}'
            m=models[key]
            m.vertices,m.normals,m.materials=json.loads((root/(key+'.finished')).read_text())
            blob=indexed(m.data(key,'#ffd590'))
            index['mesh'][key]=[pack,len(data),len(blob)]
            data.extend(blob)
        height=ceil(len(data)/(WIDTH*3))
        data.extend(bytes(WIDTH*height*3-len(data)))
        index['packs'][pack]=[WIDTH,height]
        Image.frombytes('RGB',(WIDTH,height),bytes(data)).save(PUBLIC/'spr'/'m'/f'{pack}.png',optimize=True)
    (PUBLIC/'regalia-preview.js').write_text('const REGALIA='+json.dumps(index,separators=(',',':'))+';\n')
