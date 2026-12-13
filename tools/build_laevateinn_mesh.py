"""Build Laevateinn’s three preview models in the existing RTW RGB mesh format."""
import json
import math
import struct
from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parents[1] / "public"
PACK = "laevateinn-v5"
WIDTH = 512
SIDES = 16


class Mesh:
    def __init__(self):
        self.vertices = []
        self.normals = []
        self.materials = []

    def face(self, a, b, c, material):
        u = tuple(v - w for v, w in zip(b, a))
        v = tuple(v - w for v, w in zip(c, a))
        normal = (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
        size = math.hypot(*normal)
        if size > 1e-8:
            self.vertices.extend((a, b, c))
            self.normals.extend([tuple(x/size for x in normal)] * 3)
            self.materials.extend([material] * 3)

    def quad(self, a, b, c, d, material):
        self.face(a, b, c, material)
        self.face(a, c, d, material)

    def plate(self, points, thick, material, offset=0):
        # Points wind counterclockwise on the x/z plane.
        front = [(x, offset-thick/2, z) for x, z in points]
        back = [(x, offset+thick/2, z) for x, z in points]
        for i in range(1, len(points)-1):
            self.face(front[0], front[i], front[i+1], material)
            self.face(back[0], back[i+1], back[i], material)
        for i in range(len(points)):
            j = (i+1) % len(points)
            self.quad(front[j], front[i], back[i], back[j], material)

    def loft(self, sections, material, sides=SIDES, capped=True):
        rings = [
            [(x+rx*math.cos(a*math.tau/sides), y+ry*math.sin(a*math.tau/sides), z) for a in range(sides)]
            for z, x, y, rx, ry in sections
        ]
        for low, high in zip(rings, rings[1:]):
            for i in range(sides):
                j = (i+1)%sides
                self.quad(low[i], low[j], high[j], high[i], material)
        if capped:
            for i in range(1, sides-1):
                self.face(rings[0][0], rings[0][i+1], rings[0][i], material)
                self.face(rings[-1][0], rings[-1][i], rings[-1][i+1], material)

    def band(self, lo, hi, rx, ry, material, x=0, y=0, sides=SIDES):
        self.loft([(lo, x, y, rx, ry), (hi, x, y, rx, ry)], material, sides)

    def data(self, key, glow, *, morph=None, extension=None):
        points = list(zip(*self.vertices))
        mn, mx = [min(a) for a in points], [max(a) for a in points]
        nv = len(self.vertices)
        assert nv < 65536
        deltas = [d for v in self.vertices for d in morph(v)] if morph else []
        scale = max(map(abs,deltas),default=0)
        header = {"relic": key, "ecol": glow, "nv": nv, "nt": nv//3,
                  "bb": [mn,mx], "sl": scale, "sw": 0}
        if extension:
            header["st"] = extension
        head = json.dumps(header, separators=(",",":")).encode()
        pad = lambda b: b + b"\0"*((-len(b))%4)
        xyz = [round((p-mn[i])/(mx[i]-mn[i])*65534-32767) for v in self.vertices for i,p in enumerate(v)]
        norms = [round(c*127) for n in self.normals for c in n]
        delta_data = struct.pack(f"<{nv*3}h",*(round(d/scale*32767) for d in deltas)) if scale else bytes(nv*6)
        return b"".join((pad(struct.pack("<I",len(head))+head),
                         pad(struct.pack(f"<{nv*3}h",*xyz)), pad(delta_data), pad(bytes(nv*6)),
                         pad(struct.pack(f"<{nv*3}b",*norms))*2, pad(bytes(self.materials)),
                         struct.pack(f"<{nv}H",*range(nv))))


def build_grip(m):
    # A swept steel hilt with a narrow, ribbed grip.
    m.loft([(-.41,-.035,0,.016,.020),(-.37,-.022,0,.037,.026),
            (-.30,-.019,0,.032,.029),(-.18,.004,0,.039,.033),
            (-.092,.027,0,.046,.032),(-.044,.014,0,.041,.030)],43,8)
    # An open spur on the pommel and overlapping steel scales at the thumb rest.
    for side in (-1,1):
        m.plate([(-.027,-.363),(.014,-.376),(.070,-.382),(.008,-.358)],.009,43,side*.022)
        for i in range(3):
            z=-.188+i*.030
            m.plate([(-.015,z),(.028,z+.013),(.040,z+.033),(-.020,z+.016)],.008,42,side*.031)
    for i in range(9):
        z = -.36 + i*.029
        x = -.024 + (z+.36)*.15
        m.band(z,z+.009,.035,.031,36,x,sides=8)
    m.loft([(-.12,.028,0,.030,.028),(-.067,.044,0,.044,.042),
            (-.036,.022,0,.071,.051),(.025,.005,0,.077,.053),
            (.066,-.007,0,.049,.033)],19,8)
    m.loft([(-.045,.024,0,.049,.043),(-.022,.020,0,.070,.044),
            (.007,.009,0,.074,.047)],36,8)
    m.band(-.369,-.351,.039,.031,36,-.023,sides=8)


def build_blade(m, partial):
    # Cross-sections run from the cutting edge across two raised faces to the spine.
    sections = ([(.029,.015,.134,.018),(.112,-.006,.109,.027),
                 (.51,-.004,.075,.029),(.63,-.007,.084,.024),
                 (1.05,-.011,.065,.017),(1.106,-.019,.040,.009)] if partial else
                [(.037,-.078,.076,.023),(.14,-.067,.069,.031),
                 (.43,-.056,.041,.034),(.61,-.054,.029,.029),(.94,-.039,.021,.020),
                 (1.20,-.023,.005,.011),(1.28,-.018,-.017,.001)])
    rings = []
    for z, left, right, thick in sections:
        ridge = left*.61 + right*.39
        rings.append([(right,0,z),(right*.85+left*.15,-thick*.65,z),
                      (ridge,-thick,z),(left,-thick*.38,z),(left,thick*.38,z),
                      (ridge,thick,z),(right*.85+left*.15,thick*.65,z)])
    materials = (54,52,52,54,52,52,54)
    for a, b in zip(rings, rings[1:]):
        for i, material in enumerate(materials):
            j = (i+1) % len(a)
            m.quad(a[j],a[i],b[i],b[j],material)
    for i in range(1,len(rings[0])-1):
        m.face(rings[0][0],rings[0][i],rings[0][i+1],9)
        m.face(rings[-1][0],rings[-1][i+1],rings[-1][i],54)

    # Heat seams and a dark, tapered heel remain legible as the blade turns.
    for side in (-1,1):
        y = side*.034
        if not partial:
            # The raised black heel still frames the heated edge.
            m.plate([(-.050,.087),(.029,.065),(.054,.12),(-.012,.425)],.010,19,y)
            m.plate([(-.052,.090),(-.045,.091),(-.012,.425),(-.024,.386)],.011,10,y)
            # Inset blackened fuller framed by a narrow bronze lip on both faces.
            m.plate([(-.042,.102),(.027,.087),(.036,.133),(-.013,.353)],.007,43,side*.041)
            for z in (.49,.78,1.02):
                w=.044*(1.27-z)+.003
                m.plate([(-w,z),(-.006,z+.016),(.008,z+.045),(-.005,z+.030)],.003,54,side*(.037 if z<.7 else .023 if z<1 else .014))
        else:
            # The left channel passes over the sleeve lip; it stays visible on an oblique view.
            channel=[(.018,.077),(.125,.108),(.089,.56),(.077,1.083),(.021,1.094),(.009,.61)]
            m.plate(channel,.010,54,side*.062)
            m.plate([(.028,.099),(.112,.123),(.079,.56),(.066,1.067),(.030,1.079),(.020,.61)],.009,52,side*.070)
            for z in (.29,.55,.77,.93):
                m.plate([(.023,z),(.063,z+.058),(.075,z+.057),(.023,z-.009)],.004,54,side*.077)


def build_casing(m, outer):
    if outer:
        shell = [(.025,0,0,.119,.063),(.090,0,0,.174,.082),
                 (.37,0,0,.182,.086),(.68,0,0,.173,.076),
                 (.99,-.012,0,.138,.067),(1.228,-.012,0,.106,.062),
                 (1.252,-.012,0,.090,.052)]
        rails = [(-.093,.10,.66),(-.041,.079,1.197),(.028,.14,1.19),(.087,.21,.92)]
    else:
        shell = [(.011,-.030,0,.063,.042),(.060,-.063,0,.075,.064),
                 (.24,-.050,0,.072,.065),(.61,-.045,0,.064,.062),
                 (1.10,-.041,0,.052,.051),(1.219,-.021,0,.042,.043),
                 (1.24,-.013,0,.035,.040)]
        rails = [(-.091,.09,.61),(-.045,.11,1.17),(-.006,.67,1.14)]
    m.loft(shell,17,8)
    for side in (-1,1):
        for x, start, end in rails:
            y = side*(.077 if outer else .059)
            m.plate([(x-.014,start+.02),(x+.005,start),(x+.010,end-.025),
                     (x-.008,end)],.012,36,y)
        # Recessed segmented panel with a lipped edge, inspection bolts and a serial mark.
        for lo,hi in ((.13,.43),(.46,.76),(.79,1.075)):
            x=-.059 if not outer else .036
            y=side*(.067 if not outer else .087)
            m.plate([(x-.030,lo),(x+.032,lo+.015),(x+.028,hi),(x-.028,hi-.018)],.008,43,y)
            m.plate([(x-.029,lo),(x-.023,lo+.006),(x-.022,hi-.018),(x-.029,hi-.018)],.005,42,y+side*.006)
        for i in range(5):
            z=.10+i*.011
            m.plate([(.012,z),(.040+.008*(i%2),z+.002),(.040,z+.006),(.012,z+.005)],.004,42,side*(.094 if outer else .069))
        for z in ((.135,.49,.78,1.05) if outer else (.21,.66,1.13)):
            x = -.051 if outer else -.070
            m.plate([(x-.027,z),(x+.025,z-.019),(x+.025,z-.026),
                     (x-.027,z-.008)],.012,33,side*(.082 if outer else .065))


def add_chain_link(m, center, tangent, twist, material):
    # Model a hollow oblong link. Alternate its orientation to interlock it.
    length = math.hypot(*tangent)
    axis = tuple(v/length for v in tangent)
    width = (axis[2],0,-axis[0])
    l = math.hypot(*width)
    width = tuple(v/l for v in width)
    depth = (axis[1]*width[2]-axis[2]*width[1],
             axis[2]*width[0]-axis[0]*width[2],
             axis[0]*width[1]-axis[1]*width[0])
    cross = tuple(a*math.cos(twist)+b*math.sin(twist) for a,b in zip(width,depth))
    normal = tuple(-a*math.sin(twist)+b*math.cos(twist) for a,b in zip(width,depth))

    def outline(half_length, radius, offset):
        points = []
        for sign, start in ((1,0),(-1,math.pi)):
            for i in range(3):
                angle = start+i*math.pi/2
                u = sign*(half_length-radius)+math.sin(angle)*radius
                v = math.cos(angle)*radius
                points.append(tuple(c+u*a+v*w+offset*n for c,a,w,n in zip(center,axis,cross,normal)))
        return points

    outer_top, outer_bottom = (outline(.049,.023,y) for y in (.007,-.007))
    inner_top, inner_bottom = (outline(.038,.012,y) for y in (.007,-.007))
    for i in range(6):
        j = (i+1)%6
        m.quad(outer_top[i],outer_top[j],inner_top[j],inner_top[i],material)
        m.quad(outer_bottom[j],outer_bottom[i],inner_bottom[i],inner_bottom[j],material)
        m.quad(outer_bottom[i],outer_bottom[j],outer_top[j],outer_top[i],31)
        m.quad(inner_bottom[j],inner_bottom[i],inner_top[i],inner_top[j],31)


def lay_chain(m, samples):
    distance = [0.]
    for a, b in zip(samples, samples[1:]):
        distance.append(distance[-1] + math.dist(a, b))
    sample = 1
    count = round(distance[-1]/.068)
    for i in range(count):
        target = (i+.5)*distance[-1]/count
        while distance[sample] < target:
            sample += 1
        a, b = samples[sample-1], samples[sample]
        t = (target-distance[sample-1])/(distance[sample]-distance[sample-1])
        center = tuple(x+(y-x)*t for x,y in zip(a,b))
        tangent = tuple(y-x for x,y in zip(samples[max(0,sample-3)],samples[min(len(samples)-1,sample+2)]))
        add_chain_link(m,center,tangent,.25+(i%2)*1.27,37 if i%3 else 21)


def wrap_chains(m):
    for start, end, turns, phase in ((.14,1.21,2.32,.32),(.49,1.245,-1.83,2.20)):
        samples = []
        for i in range(241):
            t = i/240
            angle = phase + t*math.tau*turns
            z = start + (end-start)*t + .028*math.sin(angle*.7)
            width = .179-.041*max(0,(z-.65)/.55)
            # Round a rectangular path so links follow the faces and corners.
            ring = lambda v: math.copysign(abs(v)**.58,v)
            samples.append((width*ring(math.cos(angle)),.104*ring(math.sin(angle)),z))
        lay_chain(m,samples)
    for side in (-1,1):
        # An extra diagonal course crosses the upper wraps on each broad face.
        samples = []
        for i in range(81):
            t = i/80
            x = side*(.15*math.cos(t*math.tau)-.012)
            y = side*(.104+.018*math.sin(t*math.tau)**2)
            samples.append((x,y,.61+.61*t))
        lay_chain(m,samples)


def build(seal):
    m = Mesh()
    build_grip(m)
    if seal<2:
        build_blade(m,seal==1)
    if seal>0:
        build_casing(m,seal==2)
    if seal==2:
        wrap_chains(m)
        for side in (-1,1):
            for z in (.265,.677,.924):
                for x in (-.079,.085):
                    m.plate([(x-.012,z),(x,z-.013),(x+.012,z),(x,z+.015)],
                            .007,42,side*.105)
    if seal==1:
        # Seen from the front the incandescent strip is on the left of the black sleeve.
        m.vertices=[(-x,y,z) for x,y,z in m.vertices]
        m.normals=[(-x,y,z) for x,y,z in m.normals]
        for i in range(0,len(m.vertices),3):
            m.vertices[i+1],m.vertices[i+2]=m.vertices[i+2],m.vertices[i+1]
    materials = {17:48,19:43,20:42,21:50,31:50,33:41,36:42,37:44,10:50}
    m.materials = [materials.get(i,i) for i in m.materials]
    return m


def main():
    descriptor = {"relics":{"laevateinn":1}, "mesh":{}, "packs":{}}
    blob = bytearray()
    for seal, glow in enumerate(("#ff6829","#d74121","#9b422c")):
        key = f"relic_laevateinn_s{seal}"
        data = build(seal).data(key,glow)
        descriptor["mesh"][key] = [PACK,len(blob),len(data)]
        blob.extend(data)
    height = math.ceil(len(blob)/(WIDTH*3))
    blob.extend(bytes(WIDTH*height*3-len(blob)))
    descriptor["packs"][PACK] = [WIDTH,height]
    Image.frombytes("RGB",(WIDTH,height),bytes(blob)).save(PUBLIC/"spr"/"m"/f"{PACK}.png",optimize=True)
    (PUBLIC/"laevateinn-mesh.js").write_text(
        "/* Generated by tools/build_laevateinn_mesh.py. */\nconst LAEVATEINN_MESH = "
        + json.dumps(descriptor,separators=(",",":")) + ";\n"
    )


if __name__ == "__main__":
    main()
