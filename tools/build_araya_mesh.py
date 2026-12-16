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

def build(sealed):
    # The sealed scabbard is nearly straight, with a red tie hanging below its tip.
    curve=lambda z: .028*z*(1.7-z) if sealed else -.135*z*z
    m=Mesh()
    alloy=42 if sealed else 56
    m.band(-.30,0,.026,.021,43 if sealed else 20)
    for side in (-1,1):
        wrap(m,-.296,.250,.029,.023,6,19 if sealed else 47,side)
    # Pierced rosette with a separate raised rim on both faces.
    holes=','.join(f'({.68*cos(i*pi/5):.6f},{.68*sin(i*pi/5):.6f},0)' for i in range(10))
    disc='guard = cyl(1,.18,segs=48) | bevel("all",.035) | cut(cyl(.15,1,segs=12),at=['+holes+'])'
    part(m,disc,41 if sealed else 50,lambda x,y,z:(.084*x,.084*y,.084*z))
    ring='rim = cyl(1,.05,segs=48) | cut(cyl(.92,1,segs=48))'
    for side in (-1,1):
        part(m,ring,alloy,lambda x,y,z:(.084*x,.084*y,.084*z+side*.009))
    cap='collar = cyl(1,.54,segs=16) | bevel("all",.10)'
    for pos in (-.307,-.039,.021,.038):
        part(m,cap,alloy,lambda x,y,z:(.034*x,.026*y,pos+z*.032))
    if sealed:
        for i in range(5):
            z=-.264+i*.044
            for side in (-1,1):
                for d,mat in ((.014,21),(.010,16)):
                    m.plate([(0,z-d*1.25),(d,z),(0,z+d*1.25),(-d,z)],.001,mat,side*(.024 if mat==21 else .025))
        m.band(-.297,-.277,.035,.032,47)
        m.plate([(-.02,-.294),(-.124,-.235),(-.155,-.191),(-.121,-.209),(-.017,-.272)],.009,47)
        m.loft([(z,curve(z),0,.034,.022) for z in [i*.05 for i in range(26)]],19,24)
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
        wrap(m,.91,.308,.036,.024,5,47,1,curve)
        wrap(m,1.045,.172,.037,.025,2,9,-1,curve)
        m.loft([(1.23,curve(1.23),0,.038,.028),(1.26,.009,0,.038,.024),(1.41,-.142,0,.012,.008)],47)
        m.band(1.22,1.237,.039,.030,43,curve(1.22))
    else:
        def point(i,x,y):
            z=.035+1.205*i/112
            taper=min(1,((112-i)/15)**.84)
            return curve(z)+x*taper,y*taper,z
        for i in range(112):
            for side in (-1,1):
                def section(n):
                    return [point(n,.032,0),point(n,.021,.011*side),point(n,.016,.013*side),
                        point(n,-.009+.005*sin(n*1.12)+.0017*cos(n*.61),.007*side),point(n,-.027,.002*side),
                        point(n,-.032,0)]
                a,b=section(i),section(i+1)
                for j,mat in enumerate([43,65,63,64,65]):
                    q=[a[j],b[j],b[j+1],a[j+1]]
                    m.quad(*(q if side<0 else q[::-1]),mat)
    return m
def main():
    pack="araya-v3"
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
