"""Build preview meshes for the five older weapons and the outskirts accessories."""
import json
import math

from PIL import Image

from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH


def grip(m, end, top, radius, material):
    m.loft([(end,0,0,radius*.8,radius*.8),(end+.025,0,0,radius,radius),
            (top,0,0,radius*.94,radius*.94)],material,12)
    for z in (end+.015,top-.018):
        m.band(z,z+.015,radius*1.13,radius*1.13,56,sides=12)


def line(m, points, width, y, material):
    for (x,z),(u,v) in zip(points,points[1:]):
        length = math.hypot(u-x,v-z)
        dx,dz = (v-z)*width/length,(x-u)*width/length
        m.plate([(x-dx,z-dz),(u-dx,v-dz),(u+dx,v+dz),(x+dx,z+dz)],
                width,material,y)


def edged(m, sections, materials):
    """Loft an asymmetric cutting edge, spine and two beveled faces."""
    rings = [[(hi,0,z),(.7*hi+.3*lo,depth,z),(.3*hi+.7*lo,depth,z),
              (lo,0,z),(.3*hi+.7*lo,-depth,z),(.7*hi+.3*lo,-depth,z)]
             for z,lo,hi,depth in sections]
    for a,b in zip(rings,rings[1:]):
        for i,material in enumerate(materials):
            j = (i+1)%6
            m.quad(a[i],a[j],b[j],b[i],material)
    for i in range(1,5):
        m.face(rings[0][0],rings[0][i+1],rings[0][i],41)
        m.face(rings[-1][0],rings[-1][i],rings[-1][i+1],41)


def astrape(m, seal):
    grip(m,-.31,.465,.023,49)
    for z in (.23,.28,.33,.38,.43):
        m.band(z,z+.015,.026,.026,56)
    for side in (-1,1):
        m.plate([(-.055,.423),(-.065,.521),(-.021,.485),(.019,.485),
                 (.059,.52),(.044,.43)],.022,56,side*.020)
    edged(m,[(.439,-.031,.031,.021),(.54,-.074,.046,.032),
             (.64,-.029,.047,.027),(.714,-.059,.053,.026),
             (.8,-.016,.036,.022),(.847,-.035,.033,.016),(1.035,.006,.007,.002)],
          (42,41,42,42,41,42))
    for side in (-1,1):
        line(m,[(.012,.490),(-.012,.58),(.016,.656),(-.010,.724),(.008,.805)],
             .004,side*.028,53)
    if seal:
        m.loft([(.474,0,0,.061,.037),(.553,0,0,.087,.043),
                (.716,0,0,.078,.042),(.884,0,0,.059,.029),
                (.985,0,0,.031,.018)],43,8)
        for z in ((.55,.76,.89) if seal==2 else (.55,.89)):
            m.band(z,z+.023,.076 if z<.8 else .061,.051,56,sides=8)


def claiomh(m, seal):
    grip(m,-.226,.04,.024,46)
    m.loft([(-.018,0,0,.065,.028),(0,0,0,.141,.035),(.026,0,0,.134,.029),
            (.045,0,0,.061,.02)],44,12)
    for side in (-1,1):
        for x in (-.087,.087):
            for sign in (-1,1):
                line(m,[(x-.035,0),(x-.016,sign*.012),(x+.011,sign*.010),
                        (x+.034,0)],.0028,side*.024,43)
    edged(m,[(.035,-.052,.052,.022),(.14,-.054,.054,.022),
             (.84,-.039,.039,.018),(.96,-.031,.031,.014),(1.077,-.001,.001,.001)],
          (42,58,42,42,58,42))
    if seal:
        for z in ((.14,.36,.59,.81,.97) if seal==2 else (.14,.81)):
            radius = .064-.020*z
            m.band(z,z+.032,radius,.031,43,sides=8)
            m.band(z,z+.008,radius+.003,.033,56,sides=8)
        if seal==2:
            for side in (-1,1):
                m.plate([(-.017,.098),(.015,.091),(.014,.955),(-.010,.991)],
                        .009,48,side*.029)


def gyeongui(m, seal):
    grip(m,-.211,.022,.021,59)
    for z in (-.19,-.156,-.122,-.088,-.054,-.02):
        m.band(z,z+.009,.023,.022,43)
    m.band(-.018,.009,.048,.035,43)
    m.band(-.01,.004,.049,.036,42)
    edged(m,[(.009,-.029,.024,.014),(.1,-.032,.026,.016),
             (.35,-.039,.017,.016),(.632,-.053,-.004,.013),(.773,-.061,-.060,.001)],
          (43,41,42,42,41,43))
    if seal:
        m.loft([(.03,-.003,0,.035,.024),(.32,-.011,0,.035,.024),
                (.65,-.03,0,.032,.020),(.757,-.051,0,.018,.015)],49,12)
        for z,x in ((.07,-.004),(.45,-.02),(.70,-.036)):
            if z==.45 and seal==1:
                continue
            m.band(z,z+.026,.039,.027,56,x)
    else:
        for side in (-1,1):
            for i in range(4):
                z = .20+i*.074
                x = -.010-i*.003
                line(m,[(x-.007,z),(x+.006,z+.014),(x-.009,z+.014),
                        (x+.003,z+.026)],.0018,side*.017,56)


def ruyi(m, seal):
    grip(m,-.65,.95,.019,51)
    for z in (-.633,-.604,-.571,.847,.875,.916,.938):
        m.band(z,z+.014,.025,.025,44)
    for z in (-.555,.829):
        m.band(z,z+.010,.022,.022,56)
    for side in (-1,1):
        line(m,[(-.009,.153),(.009,.153),(.009,.392),(-.009,.392),
                (-.009,.153)],.002,side*.019,56)
        for i in range(5):
            z=.178+i*.043
            line(m,[(-.005,z),(.005,z+.006),(-.004,z+.015),(.005,z+.019)],
                 .0016,side*.020,44)
    if seal:
        for z in ((-.49,-.28,-.07,.15,.45,.73) if seal==2 else (-.45,.70)):
            m.band(z,z+.048,.029,.029,43,sides=8)
            m.band(z+.010,z+.019,.030,.030,56,sides=8)
    return ((.46,.78,.6),(.46,.78,.1),None)[seal]


def drepanon(m, seal):
    grip(m,-.31,.77,.023,45)
    for z in (-.244,-.197,-.149,-.102,-.055):
        m.band(z,z+.017,.027,.027,46)
    m.loft([(.66,0,0,.025,.025),(.76,.027,0,.057,.035),
            (.84,.064,0,.055,.032)],56,12)
    def arc(t):
        angle = -1.52 + 3.0*t
        return .47*math.cos(angle)+.05,1.035+.279*math.sin(angle)

    rings = []
    for i in range(29):
        t = i/28
        # The convex back is bronze; the concave edge becomes a razor at the tip.
        x,z = arc(t)
        angle = -1.52 + 3.0*t
        width = (.082 + .025*math.sin(math.pi*t))*(1-t)**.7 + .001
        dx,dz = math.cos(angle)*width,math.sin(angle)*width
        rings.append([(x+dx,0,z+dz),(x+dx*.62,.022*(1-t)+.002,z+dz*.62),
                      (x-dx,0,z-dz),(x+dx*.62,-.022*(1-t)-.002,z+dz*.62)])
    for a,b in zip(rings,rings[1:]):
        for i,metal in enumerate((56,42,42,56)):
            j = (i+1)%4
            m.quad(a[i],a[j],b[j],b[i],metal)
    a,b,c,d = rings[0]
    m.quad(d,c,b,a,56)
    a,b,c,d = rings[-1]
    m.quad(a,b,c,d,42)
    for side in (-1,1):
        for t in (.20,.34,.48,.62):
            x,z=arc(t)
            y=side*(.016*(1-t)+.002)
            line(m,[(x-.023,z-.014),(x+.020,z+.02)],.0025,y,43)
            for i in range(3):
                p=x-.014+i*.013
                h=z-.007+i*.010
                m.plate([(p-.005,h+.014),(p,h),(p+.009,h-.008),(p+.002,h+.008)],
                        .003,60,y)
        if seal:
            for t in ((.12,.29,.46,.63,.80) if seal==2 else (.18,.64)):
                x,z=arc(t)
                m.plate([(x-.05,z-.037),(x+.044,z-.013),(x+.049,z+.011),
                         (x-.055,z-.004)],.025,43,side*(.016*(1-t)+.002))


def horn(m):
    # A swept horn with a hollow bell and a bronze lip.
    def rings(inner):
        result = []
        for i in range(19):
            t = i/18
            radius = .012 + .082*t**2.3
            if inner:
                radius -= .004
            result.append([(.12*t*t+radius*math.cos(a*math.tau/24),
                            radius*math.sin(a*math.tau/24),-.186+.372*t)
                           for a in range(24)])
        return result
    outside,inside = rings(False),rings(True)
    for chain,inward in ((outside,False),(inside,True)):
        for i,(a,b) in enumerate(zip(chain,chain[1:])):
            for j in range(24):
                k=(j+1)%24
                mat = 56 if i in (2,3,13,14,17) else 55
                points = (a[j],a[k],b[k],b[j])
                m.quad(*(reversed(points) if inward else points),mat)
    for i in range(24):
        j=(i+1)%24
        m.quad(outside[-1][i],outside[-1][j],inside[-1][j],inside[-1][i],44)


def jewel(m, eye=False):
    # Stone and metal are separately modeled so the edges catch the light.
    radii = [(-.122,0,0,.009,.009),(-.100,0,0,.054,.027),
             (-.06,0,0,.081,.046),(0,0,0,.097,.053),
             (.059,0,0,.085,.044),(.095,0,0,.053,.032),(.116,0,0,.012,.011)]
    m.loft(radii,43 if eye else 60,32)
    if eye:
        for side in (-1,1):
            m.loft([(-.078,0,side*.042,.038,.006),(-.049,0,side*.047,.061,.014),
                    (0,0,side*.054,.074,.018),(.049,0,side*.047,.061,.014),
                    (.078,0,side*.042,.038,.006)],60,24)
            iris = [(.033*math.cos(a*math.tau/24),.054*math.sin(a*math.tau/24))
                    for a in range(24)]
            pupil = [(.009*math.cos(a*math.tau/16),.034*math.sin(a*math.tau/16))
                     for a in range(16)]
            m.plate(iris,.003,61,side*.073)
            m.plate(pupil,.003,48,side*.076)
        for z,r in ((-.071,.074),(.071,.074)):
            m.band(z,z+.009,r,.051,56,sides=24)
    else:
        # A trace of red cord emerges from both ends of the jade bead.
        m.loft([(-.206,-.037,0,.005,.005),(-.169,-.015,0,.005,.005),
                (-.111,0,0,.010,.010),(.112,0,0,.010,.010),
                (.162,.020,0,.005,.005),(.207,.049,0,.005,.005)],59,10)
        for z in (-.148,.126):
            m.band(z,z+.026,.014,.012,59,sides=10)


def main():
    descriptor = {"relics":{},"mesh":{},"packs":{}}
    weapons = [(astrape,"#85d6ff"),(claiomh,"#ffda85"),(gyeongui,"#f4b879"),
               (ruyi,"#ffd251"),(drepanon,"#c5ff7a")]
    accessories = [("gjallarhorn",horn),("ikutama",jewel),
                   ("odinseye",lambda mesh: jewel(mesh,eye=True))]
    for key,forms in [
        ("heirloom-blades-v1",[(f.__name__,f,seal,glow) for f,glow in weapons for seal in range(3)]),
        ("outskirts-accessories-v1",[(name,lambda m,seal,fn=fn:fn(m),0,"#99ffaa")
                                    for name,fn in accessories]),
    ]:
        blob = bytearray()
        for name,builder,seal,glow in forms:
            m = Mesh()
            extension = builder(m,seal)
            mesh_key = f"relic_{name}_s{seal}"
            data = m.data(mesh_key,glow,extension=extension)
            descriptor["relics"][name] = 1
            descriptor["mesh"][mesh_key] = [key,len(blob),len(data)]
            blob.extend(data)
        height = math.ceil(len(blob)/(WIDTH*3))
        descriptor["packs"][key] = [WIDTH,height]
        Image.frombytes("RGB",(WIDTH,height),bytes(blob).ljust(WIDTH*height*3,b"\0")).save(
            PUBLIC/"spr"/"m"/f"{key}.png",optimize=True)
    (PUBLIC/"relic-meshes.js").write_text(
        "/* Generated by tools/build_relic_meshes.py. */\nconst RELIC_MESHES = "
        + json.dumps(descriptor,separators=(",",":")) + ";\n")


if __name__ == "__main__":
    main()
