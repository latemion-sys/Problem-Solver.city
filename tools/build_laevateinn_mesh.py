"""Build Laevateinn’s three preview models in the existing RTW RGB mesh format."""
import json
import math
import struct
from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parents[1] / "public"
PACK = "laevateinn-v1"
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

    def data(self, key, glow):
        points = list(zip(*self.vertices))
        mn, mx = [min(a) for a in points], [max(a) for a in points]
        nv = len(self.vertices)
        assert nv < 65536
        head = json.dumps({"relic": key, "ecol": glow, "nv": nv, "nt": nv//3, "bb": [mn,mx], "sl": 0, "sw": 0},
                          separators=(",",":")).encode()
        pad = lambda b: b + b"\0"*((-len(b))%4)
        xyz = [round((p-mn[i])/(mx[i]-mn[i])*65534-32767) for v in self.vertices for i,p in enumerate(v)]
        norms = [round(c*127) for n in self.normals for c in n]
        return b"".join((pad(struct.pack("<I",len(head))+head),
                         pad(struct.pack(f"<{nv*3}h",*xyz)), pad(bytes(nv*6))*2,
                         pad(struct.pack(f"<{nv*3}b",*norms))*2, pad(bytes(self.materials)),
                         struct.pack(f"<{nv}H",*range(nv))))


def build(seal):
    m = Mesh()
    # Two-handed grip, pommel, and an octagonal crossguard.
    m.band(-.34,.025,.034,.030,30)
    for i in range(8):
        z = -.31 + i*.039
        m.band(z,z+.012,.037,.033,19,sides=10)
    m.loft([(-.392,0,0,.034,.026),(-.37,0,0,.055,.037),(-.33,0,0,.052,.035)],37,8)
    m.loft([(-.020,0,0,.067,.038),(.006,0,0,.143,.072),(.046,0,0,.11,.054),
            (.078,.018,0,.079,.040)],36,8)
    m.loft([(.019,0,0,.064,.043),(.044,0,0,.122,.068),(.054,0,0,.104,.06)],37,8)

    # A broad black blade, tapered at the point, with a hot exposed core on both faces.
    m.loft([(.063,.009,0,.080,.036),(.22,.017,0,.102,.040),
            (.69,.025,0,.096,.032),(.94,.018,0,.067,.023),(1.16,-.019,0,.003,.002)],30,8)
    m.loft([(.077,.017,0,.072,.032),(.20,.030,0,.086,.037),(.675,.045,0,.078,.031),
            (.93,.028,0,.056,.022),(1.152,-.018,0,.002,.001)],0,6)

    if seal < 2:
        extent = 1.07 if seal == 0 else .90
        for side in (-1,1):
            face = side*.026
            m.plate([(.009,.115),(.046,.175),(.061,.58),(.038,extent),(.023,.76),(.015,.36)],.018,25,face)
            m.plate([(.056,.19),(.087,.24),(.085,.63),(.058,extent-.075),(.060,.62)],.010,11,face)
    if seal >= 1:
        # The inner seal is an asymmetric steel sleeve. The light stays visible past its bevel.
        m.loft([(.084,-.029,0,.102,.064),(.18,-.044,0,.109,.067),(.72,-.047,0,.086,.059),
                (.94,-.061,0,.060,.042),(1.07,-.050,0,.033,.030)],19,8)
        for low,high,rad in [(.12,.17,.16),(.43,.47,.147)]:
            m.band(low,high,rad,.073,36,-.01,sides=8)
        m.band(.171,.187,.148,.064,10,-.01,sides=8)
    if seal == 2:
        # The outer seal encloses the whole blade in a heavy, chamfered block.
        m.loft([(.074,0,0,.123,.073),(.16,0,0,.187,.102),(.87,.008,0,.174,.102),
                (1.095,-.015,0,.151,.092),(1.19,-.015,0,.097,.056)],17,8)
        for low, high, x, rad in [(.16,.232,0,.195),(.695,.759,.008,.186),(1.003,1.047,-.015,.17)]:
            m.band(low,high,rad,.112,36,x,sides=8)
        for side in (-1,1):
            m.plate([(-.073,.26),(-.036,.26),(.041,.50),(.013,.60),(-.004,.51)],.007,37,side*.097)
            m.plate([(.037,.77),(.083,.79),(.075,.922),(.032,.901)],.008,10,side*.095)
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
