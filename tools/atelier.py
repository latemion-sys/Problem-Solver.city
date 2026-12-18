"""Bake the four sister designs independently; keep the approved guardian intact."""
from math import sin,cos,tau,pi,sqrt,ceil
import os,json,subprocess,tempfile,sys
from pathlib import Path
import guardian as q
import build_regalia as g
from guardian_bake import bake
from build_laevateinn_mesh import Mesh, PUBLIC, Image, WIDTH
from indexed_rtw import indexed
S,E,D,G,R,B,I,L=range(110,118)

def path(fn,n,mat):
    p=[fn(j/n) for j in range(n+1)]
    for h in [-1,1]:q.stroke(p,mat,h)

def bud(x,y,z,r,mat):
    for h in [-1,1]:q.orb(x,h*y,z,r,r*.72,r,mat,8)

def stem(a,b,w,mat):
    g.leaf(a,b,w,w*.84,mat)

def grip(mat,base):
    m.band(-.158,.089,.023,.022,base,sides=12)
    for z in (-.163,.075):
        g.ferrule(z,.032,.028,mat)
        for s in (-1,1):g.ferrule(z+s*.015,.033,.005,D)
    for j in range(2 if fine else 1):
        for h in [-1,1]:
            n=220 if fine else 88
            def braid(t):
                a=t*tau*5*h+pi*j
                return (.023*cos(a),.022*sin(a),-.15+t*.215,.003 if fine else .004)
            m.loft([(z,x,y,w,w) for x,y,z,w in (braid(i/n) for i in range(n+1))],mat if j==0 else D,5)
    if fine:
        for z in [-.163,.075]:
            for j in range(20):
                a=tau*j/20
                q.orb(.03*cos(a),.03*sin(a),z,.003,.003,.005,mat)

def blade(rows,mat):
    g.section([(z,x,0,w,min(.012,w*.38)) for z,x,w in rows],g.facet,mat)

def hunter():
    grip(D,L)
    rows=[(.081,0,.043),(.22,0,.05)]
    for j in range(8):
        z=.235+.091*j
        w=.066-.005*j
        rows.extend([(z,0,w),(z+.016,0,w*.66),(z+.056,0,w*.68)])
    blade(rows+[(1.12,0,0)],[S,B,R,B,B,S])
    path(lambda t:(.006*sin(48*t),.012*(1-.55*t),.124+.934*t,.0045*(1-.78*t)),90,R)
    for s in [-1,1]:
        for j in range(9):
            z=.195+.092*j
            path(lambda t:(s*t*(.043-j*.003),.011*(1-.45*t),z+t*.046+.005*sin(9*t),.003*(1-t)),10,R)
        # Layered brow, long curled horn, opposing jaws and teeth
        n=56 if fine else 22
        def horn(t):return (.109-.17*t,s*(.035+.17*sin(t*1.75)),0,.031*(1-t*t),.027*(1-t*t))
        g.section([horn(t/n) for t in range(n+1)],g.facet,[B,S,B,B,D,B])
        for i in range(16 if fine else 7):
            z,x,y,w,d=horn(.13+i*(.048 if fine else .112))
            path(lambda t:(x+s*(t-.5)*w*.84,d*.86,z+w*(t-.57)*1.25,.003*sin(pi*t)),7,D)
        g.section([(z,s*x,0,w,d) for z,x,w,d in [(.052,.017,.017,.011),(.094,.031,.041,.033),(.14,.059,.034,.029),(.225,.059,.021,.02),(.286,.038,.012,.013),(.304,.022,0,0)]],g.facet,[D,B,S,B,D,B])
        for i in range(6):
            x=.052-i*.002;z=.15+i*.023
            for side in [-1,1]:
                g.leaf((s*x,z),(s*(.009+i*.002),z+.018),.008,.008,I,side*.016,s*.004)
                g.leaf((s*(x+.021),z-.035),(s*x,z+.008),.01,.008,D,side*.019)
        for i in range(4):
            stem((s*.044,.12+i*.027),(s*(.12-.01*i),.06+i*.033),.016,S)
        for h in [-1,1]:
            g.leaf((s*.024,.111),(s*.068,.173),.014,.012,R,h*.027,s*.01)
            g.leaf((s*.021,.085),(s*.096,.168),.018,.012,D,h*.031,s*.019)
        for i in range(7):
            z=.235+i*.091
            for h in [-1,1]:
                g.leaf((s*(.065-i*.005),z),(s*.009,z+.053),.008,.006,S,h*.009,s*.008)
        stem((0,-.174),(s*.051,-.245),.023,D)
    g.ferrule(-.194,.036,.036,B)
    stem((0,-.18),(0,-.266),.022,R)

def lily(x,z,r):
    for j in range(6):
        a=j*tau/6+.19
        for h in [-1,1]:
            def at(u,v,t):
                return (x+r*(t*cos(a)-u*sin(a)),h*(.021+r*(v+.24*sin(pi*t)+.08*t)),z+r*(t*sin(a)+u*cos(a)))
            g.section([(t,0,0,w,w*.22) for t,w in [(0,.02),(.24,.13),(.56,.26),(.82,.182),(1,.079),(1.13,0)]],g.facet,[I,I,E,I,I,G],at)
            if fine:
                for k in [-1,0,1]:
                    q.stroke([(*at(k*.11*sin(t*pi),.052,t),.0014*sin(t*pi)) for t in [i/20 for i in range(21)]],G,h=1)
    for j in range(6):
        a=tau*j/6
        for h in [-1,1]:
            g.leaf((x,z),(x+.42*r*cos(a),z+.42*r*sin(a)),.003,.004,G,h*.044)
        bud(x+.42*r*cos(a),.044,z+.42*r*sin(a),.004,G)
    bud(x,.043,z,.014,G)
    for j in range(6):
        a=j*tau/6
        bud(x+.016*cos(a),.048,z+.016*sin(a),.0035,D)

def split(gap,end,width):
    for s in (-1,1):
        blade([(.106,0,.028),(.228,s*.016,width),(.33,s*gap,width),(.63,s*gap*.98,width*.83),(.84,s*gap*.84,width*.71),(end,s*.009,.012),(1.156,0,0)],[E,S,D,S,S,E])
        path(lambda t:(s*(.012+(.038 if gap>.03 else .016)*sin(pi*t)),.013,.148+.218*t,.0028*sin(pi*t)),24,G)

def requiem():
    grip(G,I)
    split(.022,1,.016)
    for s in (-1,1):
        path(lambda t:(s*(.038+.126*sin(t*pi*.75)),.012,.087-.05*sin(pi*t)+t*t*.184,.014-.01*t),32,G)
        lily(s*.126,.192,.041)
        stem((0,-.167),(s*.037,-.214),.018,G)
        stem((s*.034,-.212),(0,-.255),.012,I)
    lily(0,.111,.095)
    for i in range(7):g.hoop(-.117,.235+i*.012,.007,.0019,.0025,G,10)
    m.loft([(z,-.117,0,w,w) for z,w in [(.312,.006),(.322,.017),(.35,.021),(.358,.032),(.362,.032)]],G,16)
    for z,r in [(.326,.019),(.357,.034)]:m.band(z,z+.003,r,r,D,-.117,0,16)
    q.orb(-.117,0,.364,.008,.008,.008,G)
    bud(0,.004,-.21,.018,I)

def grove():
    grip(D,L)
    blade([(.084,0,.026),(.18,0,.051),(.27,0,.037),(.44,0,.066),(.57,0,.046),(.73,0,.052),(.92,0,.035),(1.09,0,0)],[E,S,G,S,S,E])
    for s in [-1,1]:
        path(lambda t:(s*.042*sin(15*t)*(1-t),.013,.09+.79*t,.008*(1-t)),72,G)
        for j in range(6):
            z=.087+.088*j
            a=.036*sin(15*(z-.09)/.79)
            x=s*(.153-.018*j)
            for h in [-1,1]:
                g.leaf((s*a,z),(x,z+.081),.034-.003*j,.012,I,h*.016,s*.022)
            path(lambda t:(s*a+t*(x-s*a)+s*.01*sin(t*pi),.028,z+.081*t-sin(t*pi)*.018,.003*sin(t*pi)),18,G)
            for k in range(7 if fine else 4):
                    t=.16+(.077 if fine else .134)*k
                    path(lambda f:(s*a+t*(x-s*a)+s*.012*sin(t*pi)+s*.019*f,.026,z+.081*t-sin(t*pi)*.013+f*.023,.002*sin(pi*f)),8,G)
            if fine:
                for k in range(7):
                    t=.15+.079*k
                    path(lambda f:(s*a+t*(x-s*a)+s*.009*sin(t*pi)+s*.023*f,.027,z+.081*t-sin(t*pi)*.018+f*.023,.00125*sin(pi*f)),8,D)
        path(lambda t:(s*(.032+.156*t),.012,.107-.119*sin(t*2.67),.019*(1-t)+.002),26,D)
        stem((0,-.18),(s*.044,-.236),.019,G)
    bud(0,.01,-.207,.028,I)
    g.hoop(0,.134,.047,.008,.032,G)
    bud(0,.026,.134,.043,R)
    for j in range(10):
        a=tau*j/10
        bud(.042*cos(a),.034,.134+.042*sin(a),.004,I)
        for h in [-1,1]:
            g.leaf((.042*cos(a),.134+.042*sin(a)),(.028*cos(a),.134+.028*sin(a)),.003,.005,G,h*.045)

def orrery():
    grip(G,R)
    split(.044,1.046,.014)
    for r in [.076,.108]:
        g.hoop(0,.142,r,.005,.016,G,64)
    for s in (-1,1):
        stem((0,.134),(s*.161,.134),.016,G)
        stem((s*.042,.146),(s*.098,.3),.012,S)
        path(lambda t:(s*.168*cos(t*tau),.048+.014*sin(t*tau),.142+.061*sin(t*tau)+s*.08*cos(t*tau),.0035),72,G)
    for j in range(64 if fine else 24):
        a=tau*j/(64 if fine else 24)
        path(lambda t:((.098+.015*t)*cos(a),.017,.142+(.098+.015*t)*sin(a),.0015 if j%4 else .003),2,D)
    bud(0,.009,.142,.069,R)
    for j in range(8):
        a=tau*j/8
        for h in [-1,1]:
            r=.048 if j%2==0 else .021
            g.leaf((0,.142),(r*cos(a),.142+r*sin(a)),.005,.004,G,h*.057)
    bud(0,.059,.142,.008,I)
    for j in range(8):
        for h in [-1,1]:
            z=.323+j*.058
            bud(h*(.044-.001*j),.012,z,.0036,G)
    g.hoop(0,.142,.064,.005,.026,G,48)
    for t in [.1,.39,.73]:
        bud(.168*cos(t*tau),.048+.014*sin(t*tau),.142+.061*sin(t*tau)+.08*cos(t*tau),.01,I)
    g.hoop(0,-.211,.041,.006,.013,G)
    for j in range(8):
        a=tau*j/8
        stem((0,-.211),(.047*cos(a),-.211+.047*sin(a)),.007,I)

def shelter():
    # Positive X is the upper half of the closed door. The ridge doubles as the fuller.
    profile=[(-1,0),(-.93,-.19),(-.28,-1),(-.23,-.9),(-.17,-.56),(0,-.53),(.17,-.56),(.23,-.9),(.28,-1),(.93,-.19),(1,0)]
    edge=[E,S,E,D,B,B,D,E,S,E]
    g.section([(z,0,0,w,d) for z,w,d in [(.17,.063,.013),(.39,.071,.015),(.457,.053,.014),(.524,.05,.014),(.84,.045,.013),(.96,.041,.012),(1.05,.03,.01),(1.14,.012,.004),(1.188,0,0)]],profile+[(x,-y) for x,y in profile[-2:0:-1]],edge+edge[::-1])
    m.band(-.129,.081,.029,.026,L,sides=18)
    for i in range(9):
        for j in range(16):
            def P(t,b):
                a=tau*t
                return (.03*cos(a),.027*sin(a),-.131+.021*(i+b+(-1)**i*.46*cos(a)))
            a,b=j/16,(j+1)/16
            m.quad(P(a,0),P(b,0),P(b,.95),P(a,.95),L)
    for z in (-.137,.061):
        g.ferrule(z,.041,.029,D)
        for h in (-1,1):g.ferrule(z+h*.014,.043,.006,S)
    def block(x,z,w,l,d,mat):
        g.bar([(z-l,x,0,w*.85,d*.9),(z-l*.86,x,0,w,d),(z+l*.86,x,0,w,d),(z+l,x,0,w*.85,d*.9)],mat,S if mat==D else mat)
    for h in (-1,1):
        block(h*.049,-.178,.009,.032,.013,D)
        block(0,-.178+h*.026,.052,.008,.014,S)
    outline=[(0,.053),(.05,.056),(.101,.066),(.14,.112),(.168,.17),(.173,.183),(.212,.183),(.212,.224),(.205,.249),(.179,.302),(.149,.351),(.117,.396),(.075,.441),(0,.499)]
    contour=outline+[(-x,z) for x,z in outline[-2:0:-1]]
    def rim(scale,y):
        return [(scale*x,y-.016*(x/.212)**2,.237+scale*(z-.237)) for x,z in contour]
    for h in (-1,1):
        layers=[(.934,0,B),(1,.014,D),(1,.023,D),(.986,.028,E),(.968,.029,S),(.957,.026,D),(.945,.029,S),(.909,.03,S),(.892,.025,B),(.872,.031,S),(.862,.032,D),(.833,.033,R),(.62,.04,R),(.34,.044,R),(.005,.046,R)]
        prev=None
        for scale,y,material in layers:
            row=[(x,h*(v if y else 0),z) for x,v,z in rim(scale,y)]
            if prev:
                for i in range(len(row)):
                    face=[prev[i-1],prev[i],row[i],row[i-1]]
                    m.quad(*(face if h<0 else face[::-1]),material)
            prev=row
        for scale in ([.836,.862,.953,.978] if fine else [.862]):
            q.stroke([(x,y,z,.0012) for x,y,z in rim(scale,.033)]+[(0,.033,.237+scale*(.053-.237),.0012)],D,h)
    for sign in (-1,1):
        for x,z in [(.074,.109),(.126,.176),(.158,.226),(.128,.275),(.054,.389)]:
            radius=.045-.016*(x/.212)**2
            for h in [-1,1]:
                q.orb(sign*x,h*(radius-.004),z,.009,.004,.009,D)
                q.orb(sign*x,h*radius,z,.005,.002,.005,B,6)
                if fine:
                    q.orb(sign*x,h*(radius+.001),z,.003,.002,.003,S,6)
        block(0,.237+sign*.092,.036,.013,.047,D)
        block(0,.237+sign*.092,.03,.009,.048,B)
        block(0,.237+sign*.092,.025,.005,.052,S)
    path(lambda t:(0,.043,.093+.342*t,.00165),35,B)
    # Reinforced amber inspection slit with central latch.
    for w,l,y,mat in [(.15,.019,.046,D),(.144,.015,.047,B),(.138,.011,.048,G)]:
        g.section([(x,0,0,l*k,y-.016*(x/.212)**2) for x,k in [(-w,.15),(-w+.006,.85),(-w+.014,1),(0,1),(w-.014,1),(w-.006,.85),(w,.15)]],g.flat,[mat],lambda a,b,c:(c,b,.233-a))
    if fine:
        for i in range(-22,23):
            x=i*.006
            path(lambda t:(x,.048-.016*(x/.212)**2,.222+.022*t,.00045),3,D)
    block(0,.233,.033,.031,.052,D)
    g.pin(0,.233,.021,.109,B)
    g.pin(0,.233,.017,.111,G)
    g.pin(.003,.233,.006,.114,B)
    block(-.005,.233,.006,.002,.057,B)
    for x in (-.024,.024):
        for z in (.21,.256):g.pin(x,z,.003,.108,S)
    # An old evacuation-door stencil.
    for x,z,w,l in [(.07,.294,.021,.002),(.07,.275,.021,.002),(.09,.284,.002,.01),(.05,.284,.002,.01),(.09,.315,.002,.011)]:
        block(x,z,w,l,.041,I)
    path(lambda t:(.09-.042*t,.041,.326-.014*t,.0028),6,I)

def run(theme,forge=None):
    global m,fine
    key=('regalia_hwando_' if forge else 'regalia_double_')+str(theme)
    with tempfile.TemporaryDirectory() as tmp:
        root=Path(tmp)
        for fine in [False,True]:
            q.fine=fine
            m=q.m=g.m=Mesh()
            if forge:forge(theme)
            else:[hunter,requiem,grove,shelter,orrery][theme]()
            name='high' if fine else 'low'
            print(theme,name,len(m.vertices)//3,flush=True)
            (root/(name+'.json')).write_text(json.dumps([m.vertices,m.materials[::3]]))
        subprocess.run([os.getenv("BLENDER_MCP_RUN","/workspace/blender-link/run"),
          str(Path(__file__).with_name('guardian_finish.py').resolve())],env=dict(os.environ,BLOOM_DIR=tmp),check=True)
        m.vertices,m.normals,m.materials=json.loads((root/'low.finished').read_text())
        blob=indexed(m.data(key,'#ffd590'))
        pack='atelier-'+str(theme+5 if forge else theme)+('-2' if forge else '-1')
        dest=PUBLIC/'spr'/'m'
        bake(root/'high.finished',dest/(pack+'-surface.png'))
        height=ceil(len(blob)/(WIDTH*3))
        Image.frombytes('RGB',(WIDTH,height),blob+bytes(WIDTH*height*3-len(blob))).save(dest/(pack+'.png'),optimize=True)
        idx=PUBLIC/'regalia-preview.js'
        table=json.loads(idx.read_text().split('=',1)[1].strip(';\n'))
        table['mesh'][key]=[pack,0,len(blob)]
        table['packs'][pack]=[WIDTH,height]
        table["packs"]={p:v for p,v in table["packs"].items() if any(m[0]==p for m in table["mesh"].values())}
        idx.write_text('const REGALIA='+json.dumps(table,separators=(',',':'))+';\n')
if __name__=='__main__':
    for theme in map(int,sys.argv[1:] or [0,1,2,3,4]):run(theme)
