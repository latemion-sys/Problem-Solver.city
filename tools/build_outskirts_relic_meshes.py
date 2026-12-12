"""Build the preview relics in the RTW signed-quantized mesh and RGB pack format."""
import json
import math
import struct
from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parents[1] / "public"
PACK = "outskirts-relics-v1"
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

    def orb(self, center, radii, material, sides=SIDES):
        x, y, z = center
        rx, ry, rz = radii
        self.loft([(z-rz*math.cos(a*math.pi/10), x, y, rx*math.sin(a*math.pi/10), ry*math.sin(a*math.pi/10))
                   for a in range(11)], material, sides, capped=False)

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


def grip(m, low, high, material=30):
    m.band(low, high, .029, .027, material)
    for i in range(7):
        z=low+(high-low)*i/7
        m.band(z,z+.009,.032,.030,1)
    m.band(low-.022,low+.009,.037,.034,10, sides=10)


def mjolnir():
    m=Mesh()
    grip(m,-.26,.24)
    m.band(.21,.45,.038,.037,36)
    m.loft([(.31,0,0,.135,.075),(.35,0,0,.185,.097),(.54,0,0,.185,.097),(.58,0,0,.135,.075)],0,8)
    for x in (-.12,.12):
        m.band(.347,.547,.024,.095,20,x, sides=8)
    bolt=[(-.058,.37),(.021,.453),(-.010,.443),(.061,.53)]
    for start,end in zip(bolt,bolt[1:]):
        for side in (-1,1):
            x,z=start
            X,Z=end
            m.plate([(x-.010,z),(x+.010,z),(X+.010,Z),(X-.010,Z)],.005,18,side*.096)
    return m


def dainsleif(sealed):
    m=Mesh()
    grip(m,-.22,.015,9)
    m.band(-.028,.024,.115,.027,19,sides=8)
    m.loft([(.015,0,0,.050,.020),(.62,.014,0,.044,.015),(.80,.019,0,.002,.002)],0,4)
    for y in (-.020,.020):
        m.plate([(-.008,.046),(.008,.046),(.024,.64),(.019,.75)],.004,18,y)
    m.orb((0,-.022,.001),(.023,.010,.021),9,10)
    if sealed:
        for lo in (.14,.32,.49):
            m.loft([(lo,0,0,.059,.034),(lo+.035,0,0,.061,.037),(lo+.065,0,0,.052,.032)],36,8)
    return m


def magicbullet():
    m=Mesh()
    m.plate([(-.067,-.40),(.015,-.39),(.043,-.12),(-.006,.04),(-.052,-.14),(-.095,-.39)],.076,9)
    m.plate([(-.047,-.133),(.033,-.126),(.050,.176),(-.048,.175)],.089,10)
    m.band(.13,.89,.022,.022,37,.032)
    m.band(.822,.91,.032,.030,10,.032)
    m.plate([(-.035,.15),(.010,.15),(.015,.52),(-.030,.50)],.072,9)
    m.band(.12,.34,.014,.014,19,-.022)
    for z in (.165,.46,.85):
        m.band(z,z+.024,.034,.035,10,.032)
    m.plate([(.042,.04),(.068,.04),(.063,.12),(.046,.14)],.042,36)
    return m


def laevateinn():
    m=Mesh()
    grip(m,-.32,.002)
    m.loft([(-.03,0,0,.039,.028),(.018,0,0,.12,.047),(.056,-.015,0,.071,.032)],37,8)
    m.loft([(.035,0,0,.048,.023),(.55,.041,0,.070,.018),(.81,.070,0,.065,.012),(1.03,.079,0,.002,.002)],0,4)
    for y in (-.020,.020):
        m.plate([(.025,.12),(.044,.13),(.104,.68),(.080,.86),(.071,.63)],.006,18,y)
    m.orb((0,-.040,.018),(.026,.019,.023),18,10)
    return m


def gungnir():
    m=Mesh()
    grip(m,-.44,.09,2)
    m.band(-.86,.82,.022,.025,19)
    for i in range(8):
        z=-.75+i*.19
        m.band(z,z+.042,.029,.030,37,sides=10)
    m.loft([(.70,0,0,.034,.034),(.77,0,0,.048,.039),(.87,0,0,.093,.031),(1.23,0,0,.002,.002)],20,4)
    for y in (-.031,.031):
        m.plate([(-.005,.78),(.005,.78),(.005,1.118),(0,1.19)],.004,25,y)
    return m


def horn():
    m=Mesh()
    core=[(-.34,.11,0,.035,.033),(-.19,.014,0,.049,.044),(.01,-.039,0,.065,.052),(.19,-.020,0,.099,.081),(.34,.060,0,.154,.125)]
    m.loft(core,21,capped=False)
    z,x,y,rx,ry=core[-1]
    m.loft([(z,x,y,rx,ry),(z+.025,x,y,rx+.005,ry+.003),(z+.027,x,y,rx-.027,ry-.025),
            (z-.16,-.006,y,.065,.057)],29,capped=False)
    for z,x,y,rx,ry in core[1:-1:2]:
        m.band(z-.014,z+.016,rx+.006,ry+.007,37,x,y)
    m.band(-.375,-.341,.043,.039,10,.113)
    return m


def bead():
    m=Mesh()
    m.orb((0,0,0),(.141,.125,.151),27,14)
    m.band(.141,.191,.035,.030,10,sides=10)
    m.orb((0,0,.207),(.042,.032,.030),9,10)
    m.orb((0,0,-.155),(.023,.021,.016),37,10)
    return m


def eye():
    m=Mesh()
    m.orb((0,0,0),(.116,.103,.145),19)
    m.loft([(-.072,0,-.062,.077,.032),(-.055,0,-.082,.097,.041),(.067,0,-.082,.097,.041),
            (.087,0,-.062,.072,.032)],36,12)
    m.orb((0,-.084,.008),(.079,.061,.086),27)
    m.orb((0,-.138,.012),(.046,.018,.051),14)
    m.orb((0,-.154,.012),(.015,.010,.030),17,10)
    for z in (-.074,.083):
        m.orb((0,-.104,z),(.015,.016,.014),10,10)
    return m


MODELS = {
    "mjolnir": (mjolnir, "#8cddff"),
    "dainsleif": (lambda: dainsleif(False), "#d11b4b"),
    "magicbullet": (magicbullet, "#ffc763"),
    "gjallarhorn": (horn, "#d9a154"),
    "ikutama": (bead, "#79e289"),
    "laevateinn": (laevateinn, "#ff662c"),
    "gungnir": (gungnir, "#fce0a1"),
    "odinseye": (eye, "#82ef51"),
}


def main():
    models = {f"relic_{key}_s0": (fn, glow) for key,(fn,glow) in MODELS.items()}
    models["relic_dainsleif_s1"] = (lambda: dainsleif(True), "#9d4157")
    index = {"relics": dict.fromkeys(MODELS, 1), "mesh": {}, "packs": {}}
    blob = bytearray()
    for key,(build,glow) in models.items():
        data = build().data(key,glow)
        index["mesh"][key] = [PACK,len(blob),len(data)]
        blob.extend(data)
    height=math.ceil(len(blob)/(WIDTH*3))
    blob.extend(bytes(WIDTH*height*3-len(blob)))
    index["packs"][PACK]=[WIDTH,height]
    Image.frombytes("RGB",(WIDTH,height),bytes(blob)).save(PUBLIC/"spr"/"m"/f"{PACK}.png", optimize=True)
    (PUBLIC/"outskirts-relic-meshes.js").write_text("/* Generated by tools/build_outskirts_relic_meshes.py. */\n"
        +"const OUTSKIRTS_RELIC_MESHES = "+json.dumps(index,separators=(",",":"))+";\n")


if __name__ == "__main__":
    main()
