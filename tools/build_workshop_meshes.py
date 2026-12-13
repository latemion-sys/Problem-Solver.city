"""Build the seven preview workshop weapons in the RTW mesh format."""
import json
import math

from PIL import Image

from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH


PACK = "workshop-weapons-v2"


def hilt(m, length, radius, *, brown=2):
    """Brown grip with the dark furniture used on the existing workshop weapons."""
    m.loft([(-length,0,0,radius*.84,radius*.75),(-length+.024,0,0,radius,radius*.86),
            (-.02,0,0,radius*.91,radius*.82),(.033,0,0,radius*.92,radius*.84)],brown,8)
    m.band(-length-.016,-length+.018,radius*1.13,radius*.98,19,sides=8)
    for i in range(5):
        z = -length+.034+i*(length-.048)/5
        m.band(z,z+.006,radius*.98,radius*.90,30,sides=8)
    m.band(-.008,.045,radius*1.20,radius*1.12,36,sides=8)


def whip(advanced):
    m = Mesh()
    hilt(m,.223,.028,brown=2 if advanced else 4)
    if advanced:
        m.band(.041,.068,.036,.032,20,sides=8)
    else:
        m.band(.020,.059,.035,.030,19,sides=8)
    sections = []
    for i in range(34):
        t = i/33
        x = (.33 if advanced else .28)*math.sin(math.pi*t*.96)
        y = .07*math.sin(math.tau*t)
        z = .05+.79*t
        radius = (.018 if i%3==0 else .015)*(1-.81*t)
        sections.append((z,x,y,radius,radius*.84))
    for i,(start,end) in enumerate(zip(sections,sections[1:])):
        material = (33 if i%3==0 else 36) if advanced else (4 if i%3==0 else 30)
        m.loft([start,end],material,sides=7,capped=False)
    z,x,y,r,d = sections[-1]
    m.loft([(z,x,y,r,d),(z+.023,x-.009,y,.004,.003)],33 if advanced else 19,sides=7)
    return m


def whip_reach(point):
    x,y,z = point
    t = max(0,min(1,(z-.05)/.79))
    return (-(x*.97)+.16*math.sin(math.tau*t),-y*.65,.44*t) if t else (0,0,0)


def rapier(stiletto=False):
    m = Mesh()
    hilt(m,.175 if stiletto else .226,.024)
    # Both guards use dark metal. Meztil's knuckle bow follows its existing thrusting sword.
    if stiletto:
        m.plate([(-.089,.013),(-.053,.044),(.044,.045),(.092,.017),
                 (.062,.001),(-.050,.001)],.024,19)
        bow = [(-.065,.013),(-.083,-.032),(-.068,-.084),(-.039,-.132),(-.014,-.163)]
        for (x,z),(xx,zz) in zip(bow,bow[1:]):
            m.plate([(x-.009,z),(x+.008,z),(xx+.008,zz),(xx-.009,zz)],.018,19)
        m.loft([(.045,0,0,.029,.028),(.157,0,0,.028,.025),
                (.481,.002,0,.011,.012),(.607,0,0,.001,.001)],20,3)
    else:
        m.loft([(.017,0,0,.052,.044),(.045,0,0,.075,.051),
                (.067,0,0,.049,.039)],36,10)
        m.plate([(-.106,.016),(-.067,.032),(.066,.032),(.100,.010),
                 (.072,-.004),(-.074,-.006)],.029,19)
        m.loft([(.054,0,0,.030,.024),(.205,0,0,.025,.020),
                (.728,0,0,.016,.012),(.925,0,0,.001,.001)],20,4)
        # Low transverse collars repeat the fittings on the Allas lance.
        m.band(.116,.136,.031,.025,36,sides=4)
        m.band(.204,.221,.027,.021,36,sides=4)
    return m


def handaxe():
    m = Mesh()
    # The head sits in a plain steel socket on a continuous wooden haft.
    m.loft([(-.222,-.012,0,.026,.025),(-.137,-.005,0,.030,.026),
            (.121,-.002,0,.028,.024),(.319,.006,0,.027,.023),
            (.417,.006,0,.031,.027)],4,8)
    m.band(-.239,-.215,.030,.028,19,-.009,sides=8)
    m.loft([(.327,.004,0,.043,.037),(.364,.006,0,.044,.038),
            (.427,.006,0,.039,.033)],36,8)
    m.plate([(.029,.357),(.081,.340),(.151,.282),(.174,.323),
             (.173,.410),(.105,.426),(.028,.405)],.043,33)
    m.plate([(.139,.293),(.151,.282),(.174,.323),(.173,.410),
             (.153,.417),(.159,.327)],.019,20)
    return m


def sword():
    m = Mesh()
    hilt(m,.194,.026)
    m.plate([(-.132,-.024),(-.103,.013),(-.050,.030),(.056,.028),
             (.125,.005),(.127,-.017),(.056,-.005),(-.056,-.007)],.025,19)
    m.loft([(.030,0,0,.051,.021),(.124,0,0,.056,.021),
            (.588,.003,0,.045,.016),(.794,0,0,.001,.001)],20,4)
    for side in (-1,1):
        m.plate([(-.011,.096),(.011,.096),(.009,.50),(.001,.570),(-.008,.502)],
                .005,33,side*.019)
    return m


def scythe():
    m = Mesh()
    m.loft([(-.634,-.055,0,.027,.024),(-.545,-.045,0,.029,.026),
            (.006,0,0,.028,.025),(.668,.019,0,.029,.025),
            (.858,.026,0,.038,.032)],2,8)
    for z,x in ((-.625,-.053),(-.365,-.027),(.030,0),(.750,.025)):
        m.band(z,z+.043,.037,.031,19,x,sides=8)
    m.loft([(.744,.023,0,.040,.035),(.789,.025,0,.057,.043),
            (.849,.026,0,.039,.034)],36,8)
    # Cold silver faces and a pale cyan bevel match the atelier's crystal blades.
    spine = [(0,.824),(.137,.944),(.288,.975),(.446,.935),(.568,.843),(.644,.711)]
    edge = [(.020,.755),(.149,.815),(.279,.827),(.405,.814),(.534,.773),(.644,.711)]
    for side in (-1,1):
        for i in range(len(spine)-1):
            a,b = spine[i:i+2]
            c,d = edge[i:i+2]
            bevel = lambda outer,inner: tuple(.24*x+.76*y for x,y in zip(outer,inner))
            e,f = bevel(a,c),bevel(b,d)
            v = lambda p,h: (p[0],side*h,p[1])
            cap = 0 if i==len(spine)-2 else .035
            m.quad(v(a,.015),v(b,cap*.47),v(f,cap),v(e,.035),0)
            m.quad(v(e,.035),v(f,cap),v(d,0),v(c,0),8)
            m.quad(v(a,0),v(b,0),v(b,cap*.47),v(a,.015),36)
    return m


def main():
    models = (
        ("m23",whip(False),whip_reach),("m24",rapier(),None),("m25",handaxe(),None),
        ("s15",sword(),None),("s16",whip(True),whip_reach),("s17",rapier(True),None),
        ("s18",scythe(),None),
    )
    descriptor = {"mesh":{},"packs":{}}
    blob = bytearray()
    for key,model,morph in models:
        data = model.data(key,None,morph=morph)
        descriptor["mesh"][key] = [PACK,len(blob),len(data)]
        blob.extend(data)
    height = math.ceil(len(blob)/(WIDTH*3))
    Image.frombytes("RGB",(WIDTH,height),bytes(blob).ljust(WIDTH*height*3,b"\0")).save(
        PUBLIC/"spr"/"m"/f"{PACK}.png",optimize=True)
    descriptor["packs"][PACK] = [WIDTH,height]
    (PUBLIC/"workshop-meshes.js").write_text(
        "/* Generated by tools/build_workshop_meshes.py. */\nconst WORKSHOP_MESHES = "
        + json.dumps(descriptor,separators=(",",":")) + ";\n")


if __name__ == "__main__":
    main()
