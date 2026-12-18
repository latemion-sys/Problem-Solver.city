"""Preview guardian. Build paired geometry for a frontal relief bake and combat."""
from math import sin,cos,tau,pi,sqrt,ceil
from pathlib import Path
import os,json,subprocess,tempfile
import build_regalia as g
from build_laevateinn_mesh import Mesh, PUBLIC, Image, WIDTH
from indexed_rtw import indexed
from sculta_mesh import part
S,E,D,G,R,B,I,L=range(110,118)

def orb(x,y,z,w,d,l,mat,n=8):
    n=n*2 if fine else n
    m.loft([(z+l*sin(t),x,y,w*cos(t),d*cos(t)) for t in
            [pi*(i/(n//2)-.5) for i in range(n//2+1)]],mat,n)

def stroke(points,mat,h=1):
    # convex chasing, duplicated on the back
    last=None
    for i,(x,y,z,r) in enumerate(points):
        a=points[max(0,i-1)];b=points[min(len(points)-1,i+1)]
        dx,dz=b[0]-a[0],b[2]-a[2]
        k=r/max(.000001,(dx*dx+dz*dz)**.5)
        row=[(x+u*k*dz,h*(y+r*v),z-u*k*dx) for u,v in
             ([(-1,0),(-.6,.77),(0,1),(.6,.77),(1,0)] if fine else [(-1,0),(0,1),(1,0)])]
        if last:
            for j in range(len(row)-1):
                q=[last[j],last[j+1],row[j+1],row[j]]
                m.quad(*(q if h<0 else q[::-1]),mat)
        last=row

def skull(z,y,r):
    for h in [-1,1]:
        def ball(x,d,t,w,b,l,mat=I,n=8):
            orb(r*x,h*(y+d*r),z+r*t,w*r,b*r,l*r,mat,n)
        ball(0,.19,-.21,.87,.64,.85,I,12)
        ball(0,.35,.3,.62,.42,.43)
        for u in [-1,1]:
            ball(.568*u,.51,.322,.206,.18,.167)
            ball(.355*u,.716,.10,.253,.103,.267,B)
            if fine:
                stroke([(r*u*x,y+r*d,z+r*t,r*w) for x,t,d,w in
                    [(.099,-.033,.823,.034),(.28,-.145,.776,.064),(.5,-.176,.694,.059),(.601,-.085,.64,.013)]],I,h)
                ball(.076*u,.769,.423,.073,.056,.121,B)
        if not fine:ball(0,.746,.4,.099,.058,.128,B,6)
        if fine:
            for j in range(-2,3):ball(j*.139,.682,.761,.068,.133,.167)
        else:ball(0,.585,.74,.35,.155,.161,I,6)

def feather(s,i):
    # Bezier fan with staggered roots, convex vanes and a raised quill.
    def pt(t,u):
        a=.067+i*.036
        x=.045+.147*(1-(1-t)**2.6)+.012*t+i*.033*(t**.58 if t else 0)
        z=.107-(.075+.075*i)*t+(.203+.055*i)*t*t+.086*(3-i)*t*t-.018*i
        dx=.147*2.6*(1-t)**1.6+.012+i*.01914*max(.001,t)**(-.42)
        dz=-(.075+.075*i)+2*(.203+.055*i+.086*(3-i))*t
        width=(.03+.008*sin(pi*t))*(1-t**2.4)
        k=u*width/max(.001,(dx*dx+dz*dz)**.5)
        return (s*.81*(x+k*dz),(.025-i*.004)*(1-.56*t)+.007*(1-abs(u))*(1-t),.11+.69*(z-k*dx-.11))
    n=36 if fine else 13
    us=[-1,-.87,-.45,0,.45,.87,1] if fine else [-1,-.83,0,.83,1]
    for h in [-1,1]:
        for j in range(n):
            a,b=j/n,(j+1)/n
            def P(t,u):
                x,y,z=pt(t,u)
                return x,h*y,z
            for u,v in zip(us,us[1:]):
                q=[P(a,u),P(a,v),P(b,v),P(b,u)]
                m.quad(*(q if h*s<0 else q[::-1]),G if max(abs(u),abs(v))<1 else D)
            for u in (-1,1):
                x,y,z=P(a,u);X,Y,Z=P(b,u)
                m.quad((x,y,z),(X,Y,Z),(X,0,Z),(x,0,z),D)
        stroke([(*pt(j/n,0),.0038*(1-j/n)) for j in range(n+1)],G,h)
        if fine:
            for j in range(42):
                t=.09+.80*j/42
                for d in [-1,1]:
                    stroke([(*pt(t+.058*v,d*v),.0009*(1-.48*t)) for v in (.06,.37,.68,.95)],G,h)

def cross(z,r):
    # Flared enamel arms, high gold lip around each independent field.
    for i in range(4):
        def rot(x,y,t):
            a=i*pi*.5
            return (x*cos(a)+t*sin(a),y,z+t*cos(a)-x*sin(a))
        for k,d,mat in [(1,.021,G),(.87,.024,R)]:
            g.section([(t*r*k,0,0,w*r*k,d) for t,w in
              [(0,.327),(.37,.27),(.65,.34),(.96,.51)]],g.flat,[mat],rot)
        if fine:
            for h in [-1,1]:
                for side in [-1,1]:
                    stroke([(*rot(r*side*w,.024,r*t),.0016) for t,w in
                           [(.24,.275),(.38,.258),(.6,.33),(.87,.452),(.932,.46)]],G,h)
    skull(z,.023,r*.385)

def make():
    # Long satin planes. Actual sunken fuller, taper terminates before point.
    profile=[(-1,0),(-.94,-.16),(-.28,-1),(-.18,-.96),(-.10,-.58),(0,-.52),(.10,-.58),(.18,-.96),(.28,-1),(.94,-.16),(1,0)]
    blade=[E,S,E,S,S,S,S,E,S,E]
    g.section([(z,0,0,w,d) for z,w,d in [(.1,.034,.01),(.42,.047,.013),(.456,.058,.014),(.51,.055,.014),(.87,.048,.013),(.982,.042,.011),(1.038,.033,.008),(1.095,.018,.004),(1.153,0,0)]],profile+[(x,-y) for x,y in profile[-2:0:-1]],blade+blade[::-1])
    m.band(-.139,.088,.023,.022,L,sides=20)
    for i in range(10):
        for j in range(18):
            def P(t,d):
                return (.024*cos(tau*t),.023*sin(tau*t),-.14+.0205*(i+t+d))
            a,b=j/18,(j+1)/18
            m.quad(P(a,0),P(b,0),P(b,.946),P(a,.946),L)
    for z in [-.15,.072]:
        g.ferrule(z,.03,.036,G)
        for j in [-1,1]:g.ferrule(z+.017*j,.032,.005,D)
        if fine:
            for i in range(18):
                a=i*tau/18
                orb(.028*cos(a),.028*sin(a),z,.004,.004,.013,G)
    # Cloisonne crown with arched ribs.
    orb(0,0,-.211,.043,.043,.042,R,14)
    for j in range(8):
        a=tau*j/8
        m.loft([(z,w*cos(a),w*sin(a),r,r) for z,w,r in
          [(-.258,0,.005),(-.246,.027,.004),(-.228,.041,.004),(-.208,.045,.004),(-.184,.036,.004),(-.17,.024,.006)]],G,6)
        if fine:orb(.042*cos(a),.042*sin(a),-.206,.006,.006,.006,I)
    for z,r in [(-.18,.038),(-.19,.043),(-.252,.017)]:g.ferrule(z,r,.009,G)
    orb(0,0,-.264,.01,.01,.012,G)
    g.bar([(-.289,0,0,.005,.005),(-.26,0,0,.005,.005)],G)
    g.bar([(-.281,0,0,.015,.005),(-.273,0,0,.015,.005)],G)
    for s in (-1,1):
        for i in range(4):feather(s,i)
    g.pin(0,.118,.089,.073,R)
    g.hoop(0,.118,.081,.005,.038,G,48)
    g.hoop(0,.118,.037,.004,.04,G,32)
    for j in range(24):
        a=j*tau/24
        def pt(r):return (r*cos(a),.118+r*sin(a))
        for h in [-1,1]:
            g.leaf(pt(.032),pt(.082 if j%2 else .07),.0058,.004,G,h*.036)
            if fine:
                x,z=pt(.081)
                orb(x,h*.038,z,.0028,.0028,.0028,G)
    skull(.118,.041,.034)
    for z,w in [(.236,.047),(.332,.061),(.429,.046)]:cross(z,w)
    for j,z in enumerate([.19,.281,.386,.474]):
        for h in [-1,1]:
            for s in [-1,1]:
                n=26 if fine else 11
                def curve(t):
                    a=5.3*t
                    r=(.029-.025*t)
                    return s*(.036-r*cos(a)),.022,z+.73*r*sin(a),.004*(1-.46*t)
                stroke([curve(k/n) for k in range(n+1)],G,h)
                for k in range(3):
                    g.leaf((s*.024,z),(s*(.081-.008*k),z-.026+k*.025),.008,.006,G,h*.021,s*.01)
                if fine:
                    for k in range(3):
                        stroke([(s*(.023+t*(.053-.008*k)),.027,z+t*(-.026+k*.025)-.009*sin(t*pi),.0016) for t in [0,.2,.4,.6,.8,1]],D,h)
    for h in [-1,1]:g.leaf((0,.449),(0,.545),.014,.007,G,h*.015)

if __name__=='__main__':
    root=Path(tempfile.mkdtemp())
    print(root,flush=True)
    for fine in [False,True]:
        m=g.m=Mesh()
        make()
        name='high' if fine else 'low'
        print(name,len(m.vertices)//3,flush=True)
        (root/(name+'.json')).write_text(json.dumps([m.vertices,m.materials[::3]]))
    subprocess.run([os.getenv("BLENDER_MCP_RUN","/workspace/blender-link/run"),
        str(Path(__file__).with_name("guardian_finish.py").resolve())],
        env=dict(os.environ,BLOOM_DIR=str(root)),check=True)
    m.vertices,m.normals,m.materials=json.loads((root/'low.finished').read_text())
    blob=indexed(m.data('regalia_double_3','#efbd75'))
    idx=PUBLIC/'regalia-preview.js'
    table=json.loads(idx.read_text().split('=',1)[1].strip(';\n'))
    pack='regalia-double-2'
    data=bytearray()
    for i in range(5):
        key='regalia_double_'+str(i)
        old,off,size=table['mesh'][key]
        buf=blob if i==3 else Image.open(PUBLIC/'spr/m'/(old+'.png')).tobytes()[off:off+size]
        table['mesh'][key]=[pack,len(data),len(buf)]
        data.extend(buf)
    height=ceil(len(data)/(WIDTH*3))
    data.extend(bytes(WIDTH*height*3-len(data)))
    table['packs'].pop('regalia-double-1',None)
    table['packs'][pack]=[WIDTH,height]
    Image.frombytes('RGB',(WIDTH,height),bytes(data)).save(PUBLIC/'spr/m'/f'{pack}.png',optimize=True)
    idx.write_text('const REGALIA='+json.dumps(table,separators=(',',':'))+';\n')
    from guardian_bake import bake
    bake(root/'high.finished',PUBLIC/'spr'/'m'/'guardian-1.png')
