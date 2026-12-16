"""Preview-only RTW mesh. Cross sections follow the curve of the supplied scabbard and blade."""
from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH, Image
from sculta_mesh import part
import math,json
from math import sin,cos,pi
def curve(z): return -.128*z*z
def wrap(m,z,length,r,h,loops,mat,direction,curve=curve):
    def edge(i,d):
        a=i*pi/10+(pi if z<0 and direction<0 else 0)
        t=z+length*i/(loops*20)+d
        return (curve(max(0,t))+r*cos(a),h*sin(a*direction),t)
    for i in range(loops*20):
        q=[edge(i,0),edge(i+1,0),edge(i+1,.013),edge(i,.013)]
        m.quad(*(q if direction>0 else q[::-1]),mat)

def textile(m,curve):
    # Individual bias folds tuck under each other at the mouth of the knot.
    for layer,(center,width,slant) in enumerate([
            (.956,.049,.012),(1.008,.022,.005),(1.059,.047,-.012),
            (1.121,.050,-.026),(1.168,.044,.023),(1.206,.033,-.016)]):
        def sample(i,j):
            a=i*pi/16
            u=j/6
            z=center+slant*cos(a)+(u-.5)*width+.002*sin(a*3+layer)
            d=.002*layer+.0015*cos(u*4*pi+a)+.002*sin(pi*u)
            return (curve(z)+(.037+d)*cos(a),(.025+d)*sin(a),z)
        for i in range(32):
            for j in range(6):
                m.quad(sample(i,j),sample(i+1,j),sample(i+1,j+1),sample(i,j+1),66)
    # A gathered knot with two soft tails. The black sheath stops inside the knot.
    for side in (-1,1):
        m.loft([(1.187,.018,0,.011,.021),(1.208,.009,.012*side,.031,.024),
                (1.227,-.003,.013*side,.023,.019),(1.251,-.015,.008*side,.012,.009)],66,14)
        def ribbon(i,j):
            t=i/22
            u=j/8-.5
            length=.156 if side==1 else .09
            drop=t*length
            width=(.021+.012*sin(pi*t)+.008*t)
            end=.008*(abs(u)*2-.6)*t**8
            x=-.009-drop+.006*sin(5*t)+u*width*.45+end
            z=1.226+drop*(.54 if side==1 else .09)+.005*sin(7*t)+u*width
            y=side*(.009+.007*sin(6*t)+.003*cos(10*u+t*3)+u*.023*sin(7*t))
            return x,y,z
        for i in range(22):
            for j in range(8):
                q=[ribbon(i,j),ribbon(i+1,j),ribbon(i+1,j+1),ribbon(i,j+1)]
                m.quad(*q,66)
                m.quad(*q[::-1],66)

def odachi(m,curve):
    # A continuous single edge, with the hamon following the edge into the point.
    steps=160
    def section(i,side):
        t=i/steps
        nose=max(0,(t-.89)/.11)
        z=.034+1.45*t
        back=curve(z)-.028*(1-.26*t)
        width=.056*(1-.26*t)*(1-.33*nose-.67*nose**2.6)
        wave=.32+.089*(2*abs(2*(t*24%1)-1)-1)+.02*sin(t*89)
        def p(u,v):
            return back+width*u,side*width*v,z-.014*u*nose*(1-nose)
        return [p(0,0),p(.06,.116),p(.32,.195),p(.35,.19),
                p(1-wave,.106),p(.934,.029),p(1,0)]
    for i in range(steps):
        for side in (-1,1):
            a,b=section(i,side),section(i+1,side)
            for j,mat in enumerate([43,63,65,63,64,65]):
                q=[a[j],b[j],b[j+1],a[j+1]]
                m.quad(*(q if side>0 else q[::-1]),mat)

def build(sealed):
    # The sealed scabbard is nearly straight, with a red tie hanging below its tip.
    curve=lambda z: .028*z*(1.7-z) if sealed else -.096*z*z-.009*z**3
    m=Mesh()
    alloy=42 if sealed else 56
    m.band(-.30 if sealed else -.376,0,.024,.019,43 if sealed else 20)
    for side in (-1,1):
        if sealed:
            wrap(m,-.296,.250,.029,.023,6,19,side)
        else:
            wrap(m,-.266,.228,.026,.021,5,66,side)
    if not sealed:
        m.band(-.375,-.218,.026,.021,66)
        wrap(m,-.372,.155,.027,.022,10,66,1)
    # Pierced rosette with a separate raised rim on both faces.
    holes=','.join(f'({.68*cos(i*pi/5):.6f},{.68*sin(i*pi/5):.6f},0)' for i in range(10))
    disc='guard = cyl(1,.18,segs=48) | bevel("all",.035) | cut(cyl(.15,1,segs=12),at=['+holes+'])'
    part(m,disc,41 if sealed else 50,lambda x,y,z:(.084*x,.084*y,.084*z))
    ring='rim = cyl(1,.05,segs=48) | cut(cyl(.92,1,segs=48))'
    for side in (-1,1):
        part(m,ring,alloy,lambda x,y,z:(.084*x,.084*y,.084*z+side*.009))
    cap='collar = cyl(1,.54,segs=16) | bevel("all",.10)'
    for pos in (-.307 if sealed else -.382,-.029,.017,.033):
        part(m,cap,alloy,lambda x,y,z:(.034*x,.026*y,pos+z*.032))
    if sealed:
        for i in range(5):
            z=-.264+i*.044
            for side in (-1,1):
                for d,mat in ((.014,21),(.010,16)):
                    m.plate([(0,z-d*1.25),(d,z),(0,z+d*1.25),(-d,z)],.001,mat,side*(.024 if mat==21 else .025))
        m.band(-.297,-.277,.035,.032,47)
        m.plate([(-.02,-.294),(-.124,-.235),(-.155,-.191),(-.121,-.209),(-.017,-.272)],.009,47)
        m.loft([(z,curve(z),0,.034,.022) for z in [i*.05 for i in range(25)]],19,24)
        for side in (-1,1):
            for i,code in enumerate('天殺星刀'):
                z=.1+.09*i
                # Carved silver seals, each with an individual stroke pattern.
                strokes=[[(1,0,5,0),(0,2,6,2),(3,0,3,2),(3,2,0,6),(3,2,6,6)],
                 [(0,0,3,2),(3,0,0,2),(0,3,3,3),(1,2,1,6),(0,5,3,4),(4,0,6,0),(4,0,4,2),(4,3,6,6),(6,3,3,6)],
                 [(1,0,1,2),(5,0,5,2),(1,0,5,0),(1,1,5,1),(1,2,5,2),(1,3,0,4),(1,3,5,3),(3,3,3,6),(1,5,5,5),(0,6,6,6)],
                 [(0,0,6,0),(6,0,5,6),(5,6,4,5),(3,0,2,4),(2,4,0,6)]][i]
                for x,y,u,v in strokes:
                    def p(a,b):return curve(z)+.006*(3-b),z+.009*a
                    a,b=p(x,y);c,d=p(u,v)
                    t=math.atan2(d-b,c-a);j=.0017*sin(t);k=.0017*cos(t)
                    m.plate([(a+j,b-k),(c+j,d-k),(c-j,d+k),(a-j,b+k)],.002,42,side*.027)
        textile(m,curve)
    else:
        odachi(m,curve)
    return m
def main():
    pack="araya-v4"
    idx={"relics":{"araya":1},"mesh":{},"packs":{}}
    blob=bytearray()
    for i in (0,1):
        key=f"relic_araya_s{i}"
        data=build(i).data(key,"#ffffff")
        idx["mesh"][key]=[pack,len(blob),len(data)]
        blob.extend(data)
    h=math.ceil(len(blob)/(WIDTH*3))
    blob.extend(bytes(WIDTH*h*3-len(blob)))
    idx["packs"][pack]=[WIDTH,h]
    Image.frombytes("RGB",(WIDTH,h),bytes(blob)).save(PUBLIC/"spr"/"m"/f"{pack}.png",optimize=True)
    (PUBLIC/"araya-mesh.js").write_text("const ARAYA_MESH="+json.dumps(idx)+";\n")
if __name__=="__main__":main()
