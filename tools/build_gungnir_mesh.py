"""Build the two preview Gungnir meshes in the RTW RGB pack format."""
import json
import math

from PIL import Image

from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH


PACK = "gungnir-v6"
PALE_GOLD, BRONZE, GRAPHITE = 62, 50, 48


def wrap(m, start, end, turns):
    """A bevelled gold ribbon twists around a continuous dark core."""
    pitch = (end-start)/turns
    rings = []
    for i in range(turns*16+1):
        angle = i*math.tau/16
        z = start + i*pitch/16
        rings.append([(r*math.cos(angle), r*.92*math.sin(angle), z+w*pitch)
                      for w,r in ((0,.015),(.08,.019),(.55,.021),(.78,.017),(.8,.015))])
    for a,b in zip(rings,rings[1:]):
        for j,material in enumerate((BRONZE,PALE_GOLD,44,BRONZE)):
            m.quad(a[j],b[j],b[j+1],a[j+1],material)


def shaft(m):
    # z=0 is the hand socket. The dark rear grip extends beyond both knuckles.
    m.loft([(-.166,0,0,.001,.001),(-.135,0,0,.013,.011),
            (-.111,0,0,.011,.010),(.491,0,0,.015,.014),
            (.518,0,0,.021,.018)],GRAPHITE,10)
    for i in range(5):
        z=-.112+i*.037
        m.loft([(z,0,0,.018,.016),(z+.004,0,0,.019,.017),
                (z+.026,0,0,.015,.014),(z+.032,0,0,.015,.014)],43,8)
        m.band(z,z+.003,.0195,.0175,41,sides=8)
    m.loft([(.074,0,0,.016,.014),(.097,0,0,.026,.021),
            (.109,0,0,.027,.022),(.119,0,0,.016,.014)],56,8)
    for lo,hi,n in ((.13,.279,6),(.402,.489,4)):
        wrap(m,lo,hi,n)
        m.band(lo-.004,lo+.002,.019,.018,44,sides=10)
    m.loft([(.49,0,0,.019,.016),(.511,0,0,.026,.019),
            (.533,0,0,.028,.019)],44,10)


def blade(m):
    # Stations give each edge its own contour. The shoulder steps down on the
    # upper side while the lower cutting edge sweeps out beneath the socket.
    stations = [
        (.494,-.017,.019,.011),(.537,-.024,.028,.014),
        (.584,-.033,.042,.016),(.601,-.044,.043,.016),
        (.626,-.043,.028,.015),(.654,-.040,.029,.014),
        (.722,-.034,.027,.013),(.866,-.025,.023,.011),
        (.951,-.018,.019,.009),(1.014,-.012,.012,.006),
        (1.146,-.0005,.0006,.0006)]
    # The recessed channel has a broad floor, a sloping back wall and a bright
    # lip. Its width and depth scale with the local blade section.
    side = [(1,0),(.90,.62),(.76,.85),(.70,.37),(.45,.28),
            (.37,.91),(.30,1),(.17,.72),(0,0)]
    profile = side + [(u,-v) for u,v in reversed(side[1:-1])]
    rings = [[(low+(high-low)*u,d*v,z) for u,v in profile]
             for z,low,high,d in stations]
    finish = (62,44,50,48,50,62,44,62)
    for index,(a,b) in enumerate(zip(rings,rings[1:])):
        for j in range(len(a)):
            facet = j if j<8 else 15-j
            material = finish[facet]
            if index<4 and facet in (2,3,4):
                material = 56 if index<3 else 44
            k=(j+1)%len(a)
            m.quad(a[j],a[k],b[k],b[j],material)
    for j in range(1,len(profile)-1):
        m.face(rings[0][0],rings[0][j+1],rings[0][j],56)
        m.face(rings[-1][0],rings[-1][j],rings[-1][j+1],62)

    for face in (-1,1):
        # Split the heel into a raised angular bolster and two inset dark flutes.
        m.plate([(-.024,.536),(.018,.541),(.035,.584),(.027,.597),
                 (-.028,.586)],.004,56,face*.014)
        for x in (-.010,.004):
            m.plate([(x-.002,.526),(x+.002,.526),(x+.011,.553),
                     (x+.005,.548)],.0016,48,face*.017)
        # Keep the planes on the heel legible even in a straight side view.
        m.plate([(-.027,.581),(.028,.580),(.032,.586),
                 (-.018,.591)],.002,48,face*.017)
        m.plate([(-.026,.586),(-.008,.604),(-.011,.624),(-.032,.602)],
                .002,PALE_GOLD,face*.016)
        # Three shallow chevrons interrupt the dark floor. Each lies below
        # the ridge along the cutting edge, so the side profile stays clean.
        for z,width,height in ((.682,.014,.010),(.893,.010,.008),(.980,.006,.005)):
            m.plate([(-width*.3,z),(width,z+.010),(width,z+.017),
                     (-width*.45,z+.006)],.0018,56,face*height)


def head(m, sealed):
    if not sealed:
        blade(m)
        return
    # The locking sleeve encloses the blade and meets the same grip collar.
    m.loft([(.487,0,0,.028,.024),(.538,0,0,.060,.043),
            (.614,0,0,.088,.065),(.936,0,0,.090,.064),
            (1.066,0,0,.077,.058),(1.124,0,0,.055,.045),
            (1.151,0,0,.043,.036)],43,8)
    for z,r,d in ((.615,.092,.068),(1.006,.088,.065)):
        m.band(z,z+.023,r,d,41,sides=8)
    for face in (-1,1):
        for x in (-.032,.032):
            m.plate([(x-.009,.653),(x+.009,.662),(x+.007,.971),
                     (x-.007,.985)],.006,48,face*.057)
        m.plate([(-.013,.697),(.011,.710),(.010,.921),(-.012,.943)],
                .006,56,face*.064)


def main():
    descriptor = {"relics":{"gungnir":1},"mesh":{},"packs":{}}
    blob = bytearray()
    for seal,glow in ((0,"#f1bd51"),(1,"#bd9751")):
        model = Mesh()
        shaft(model)
        head(model,seal)
        key = f"relic_gungnir_s{seal}"
        data = model.data(key,glow)
        descriptor["mesh"][key] = [PACK,len(blob),len(data)]
        blob.extend(data)
    height = math.ceil(len(blob)/(WIDTH*3))
    Image.frombytes("RGB",(WIDTH,height),bytes(blob).ljust(WIDTH*height*3,b"\0")).save(
        PUBLIC/"spr"/"m"/f"{PACK}.png",optimize=True)
    descriptor["packs"][PACK] = [WIDTH,height]
    (PUBLIC/"gungnir-mesh.js").write_text(
        "/* Generated by tools/build_gungnir_mesh.py. */\nconst GUNGNIR_MESH = "
        + json.dumps(descriptor,separators=(",",":")) + ";\n")


if __name__ == "__main__":
    main()
