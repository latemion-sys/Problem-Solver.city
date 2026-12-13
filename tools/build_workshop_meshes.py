"""Build the seven preview workshop weapons in the RTW mesh format."""
import json
import math

from PIL import Image

from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH


PACK = "workshop-weapons-v1"


def hilt(mesh, length, radius, trim=36):
    mesh.band(-length,.025,radius,radius*.88,17,sides=8)
    mesh.band(-length,-length+.034,radius*1.20,radius,trim,sides=8)
    for i in range(5):
        z = -length+.046+i*(length-.035)/5
        mesh.band(z,z+.010,radius*1.07,radius*.95,33,sides=8)
    mesh.band(-.019,.048,radius*1.32,radius*1.14,trim,sides=8)


def whip(advanced):
    m = Mesh()
    trim = 36 if advanced else 10
    hilt(m,.235,.032,trim)
    sections = []
    for i in range(34):
        t = i/33
        x = (.33 if advanced else .28)*math.sin(math.pi*t*.96)
        y = .07*math.sin(math.tau*t)
        z = .05+.79*t
        radius = (.020 if i%3==0 else .015)*(1-.81*t)
        sections.append((z,x,y,radius,radius*.84))
    for i,(start,end) in enumerate(zip(sections,sections[1:])):
        m.loft([start,end],trim if i%3==0 else (33 if advanced else 30),sides=7,capped=False)
    z,x,y,r,d = sections[-1]
    m.loft([(z,x,y,r,d),(z+.023,x-.009,y,.004,.003)],trim,sides=7)
    return m


def whip_reach(point):
    x,y,z = point
    t = max(0,min(1,(z-.05)/.79))
    return (-(x*.97)+.16*math.sin(math.tau*t),-y*.65,.44*t) if t else (0,0,0)


def rapier(stiletto=False):
    m = Mesh()
    hilt(m,.175 if stiletto else .225,.026,37 if stiletto else 36)
    if stiletto:
        m.plate([(-.104,.033),(-.055,.057),(.047,.057),(.101,.021),
                 (.056,.011),(-.052,.016)],.029,36)
        m.loft([(.052,0,0,.040,.033),(.151,0,0,.042,.029),
                (.492,.001,0,.016,.017),(.608,0,0,.001,.001)],33,4)
        m.loft([(.145,0,0,.038,.022),(.477,.001,0,.014,.015),
                (.598,0,0,.001,.001)],36,4)
    else:
        m.loft([(.021,0,0,.062,.050),(.056,0,0,.105,.068),
                (.085,0,0,.060,.044)],33,10)
        for side in (-1,1):
            m.plate([(side*.035,.043),(side*.101,.054),(side*.119,-.012),
                     (side*.095,-.089),(side*.070,-.050)],.024,36,side*.025)
        m.loft([(.061,0,0,.033,.022),(.20,0,0,.027,.020),
                (.726,0,0,.017,.012),(.925,0,0,.001,.001)],20,4)
    return m


def handaxe():
    m = Mesh()
    hilt(m,.217,.037,10)
    m.loft([(.019,0,0,.036,.032),(.302,-.011,0,.031,.026),
            (.432,-.013,0,.043,.035)],30,8)
    m.plate([(-.062,.315),(.021,.329),(.147,.391),(.164,.501),
             (.058,.463),(-.069,.424)],.057,33)
    m.plate([(.122,.368),(.179,.382),(.204,.449),(.180,.519),
             (.140,.501),(.151,.449)],.030,20)
    m.band(.281,.328,.041,.034,10,-.010,sides=8)
    m.band(.414,.455,.047,.038,36,-.015,sides=8)
    return m


def sword():
    m = Mesh()
    hilt(m,.197,.031,37)
    m.plate([(-.156,.004),(-.092,.038),(.095,.044),(.151,.018),
             (.101,-.009),(-.108,-.025)],.032,36)
    m.loft([(.035,0,0,.069,.025),(.154,.009,0,.078,.033),
            (.613,.020,0,.063,.026),(.806,.004,0,.001,.001)],33,6)
    for side in (-1,1):
        m.plate([(-.028,.104),(.015,.137),(.028,.596),(.008,.703),
                 (-.010,.344)],.009,10,side*.024)
    return m


def scythe():
    m = Mesh()
    m.loft([(-.634,-.055,0,.034,.030),(-.545,-.045,0,.036,.030),
            (.006,0,0,.032,.027),(.668,.019,0,.032,.028),
            (.858,.026,0,.041,.035)],19,8)
    for z,x in ((-.606,-.053),(-.383,-.030),(-.070,-.007),(.339,.013),(.747,.025)):
        m.band(z,z+.043,.040,.035,37,x,sides=8)
    # Build the crescent as a bevelled surface with one tapered edge.
    spine = [(0,.824),(.137,.944),(.288,.975),(.446,.935),(.568,.843),(.644,.711)]
    edge = [(.020,.755),(.149,.815),(.279,.827),(.405,.814),(.534,.773),(.644,.711)]
    for side in (-1,1):
        for i in range(len(spine)-1):
            a,b = spine[i:i+2]
            c,d = edge[i:i+2]
            bevel = lambda outer,inner: tuple(.24*x+.76*y for x,y in zip(outer,inner))
            e,f = bevel(a,c),bevel(b,d)
            v = lambda p,h: (p[0],side*h,p[1])
            cap = 0 if i==len(spine)-2 else .033
            m.quad(v(a,.022),v(b,cap*.67),v(f,cap),v(e,.033),33)
            m.quad(v(e,.033),v(f,cap),v(d,0),v(c,0),20)
            m.quad(v(a,0),v(b,0),v(b,cap*.67),v(a,.022),19)
        m.plate([(.046,.822),(.138,.905),(.231,.922),(.191,.879),
                 (.111,.845)],.009,10,side*.024)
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
