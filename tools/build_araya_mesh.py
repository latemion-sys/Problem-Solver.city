"""Preview-only RTW mesh. Cross sections follow the curve of the supplied scabbard and blade."""
from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH, Image
import math,json
from math import sin,cos,pi
def curve(z): return -.128*z*z
def wrap(m,z,length,r,h,loops,mat,direction):
    def edge(i,d):
        a=i*pi/10
        t=z+length*i/(loops*20)+d
        return (curve(max(0,t))+r*cos(a),h*sin(a*direction),t)
    for i in range(loops*20):
        m.quad(edge(i,0),edge(i+1,0),edge(i+1,.022),edge(i,.022),mat)

def build(sealed):
    m=Mesh()
    m.band(-.32,0,.027,.021,43 if sealed else 20)
    for side in [-1,1]:
        wrap(m,-.305,.263,.029,.022,6,43 if sealed else 47,side)
    for z in [-.326,-.041,-.013,.008]:
        m.band(z,z+.015,.032,.025,42 if sealed else 56)
    m.band(-.012,.005,.087,.077,41 if sealed else 50,sides=40)
    for i in range(16):
        a=pi*i/8
        m.band(-.014,.008,.011,.010,42 if sealed else 62,.066*cos(a),.058*sin(a),8)
    m.band(.005,.046,.039,.023,42 if sealed else 56)
    if sealed:
        m.loft([(z,curve(z),0,.047,.027) for z in [i*.05 for i in range(26)]],19,16)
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
        wrap(m,.95,.275,.049,.030,7,47,1)
        wrap(m,1.07,.155,.051,.031,2,9,-1)
        m.loft([(1.23,curve(1.23),0,.05,.031),(1.26,-.204,0,.038,.024),(1.35,-.29,0,.012,.008)],47)
        m.band(1.22,1.237,.052,.032,43,curve(1.22))
    else:
        def point(i,x,y):
            z=.035+1.205*i/112
            taper=min(1,((112-i)/15)**.84)
            return curve(z)+x*taper,y*taper,z
        for i in range(112):
            for side in (-1,1):
                def section(n):
                    return [point(n,.032,0),point(n,.021,.011*side),point(n,.016,.013*side),
                        point(n,-.012+.003*sin(n*.95)+.002*cos(n*.61),.007*side),point(n,-.027,.002*side),
                        point(n,-.032,0)]
                a,b=section(i),section(i+1)
                for j,mat in enumerate([43,65,63,64,65]):
                    q=[a[j],b[j],b[j+1],a[j+1]]
                    m.quad(*(q if side<0 else q[::-1]),mat)
    return m
def main():
    pack="araya-v2"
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
