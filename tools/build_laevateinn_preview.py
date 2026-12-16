"""Sculta fittings and three independent profiles for the preview RTW renderer."""
import json
import math
from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH, Image, lay_chain
from sculta_mesh import part

PACK = "laevateinn-v7"


def panel(m, x, y, z, w, d, h, mat):
    part(m, 'panel = box(1,1,1) | bevel("all",.055)', mat,
         lambda a,b,c: (x+a*w,y+b*d,z+c*h))


def grip(m):
    m.loft([(-.41,-.025,0,.003,.004),(-.367,-.013,0,.023,.021),
            (-.31,-.018,0,.021,.023),(-.217,-.008,0,.022,.023),
            (-.138,-.030,0,.026,.024),(-.09,-.012,0,.033,.029),
            (-.068,.016,0,.038,.030),(-.022,.003,0,.043,.031),
            (.022,0,0,.049,.036)],48,8)
    for i in range(15):
        z=-.365+i*.010
        m.band(z,z+.004,.025,.025,41 if i%4 else 42,-.018+abs(z+.31)*.1,sides=8)
    for s in (-1,1):
        def plate(p,mat,y):
            m.plate(p,.005,mat,s*y)
        plate([(-.025,-.353),(-.081,-.364),(-.029,-.337)],41,.015)
        plate([(-.029,-.322),(-.065,-.279),(-.052,-.274),(-.026,-.298)],43,.015)
        plate([(-.029,-.24),(-.072,-.149),(-.067,-.13),(-.04,-.17)],41,.02)
        for i in range(5):
            z=-.221+i*.016
            x=-.009-i*.004
            plate([(x-.02,z),(x+.022,z+.008),(x+.022,z+.014),(x-.02,z+.005)],41,.024)
        for k,mat in enumerate((41,48,43)):
            z=.025+k*.013
            plate([(-.065,z-.024),(.001,z-.064),(.09,z-.024),(.035,z-.007),(-.029,z-.007)],mat,.03+k*.006)
        plate([(-.052,-.121),(-.004,-.137),(.031,-.073),(.007,-.049)],41,.029)
        plate([(-.042,-.115),(-.008,-.126),(.024,-.074),(.005,-.062)],48,.033)


def blade(m,partial):
    # Horizontal sections: spine, raised central plane, glowing edge.
    rows=([( .04,.014,.025),(.113,-.02,.125),(.37,-.016,.105),
           (.635,-.011,.079),(.685,-.010,.094),(1.13,-.001,.061),
           (1.148,.008,.052)] if partial else
          [(.026,-.073,.067),(.24,-.061,.057),(.66,-.044,.041),
           (1.14,-.026,.024),(1.28,-.019,-.018)])
    for s in (-1,1):
        last=None
        for z,a,b in rows:
            depth=.032*min(1,(b-a)/.08)
            ring=[(a+(b-a)*t,s*depth*h,z) for t,h in
                  [(0,0),(.08,.81),(.18,.99),(.75,1),(.81,.97),(.94,.6),(1,0)]]
            if last:
                for i,mat in enumerate([54,67,52 if not partial else 68,67,68,54]):
                    face=[last[i],last[i+1],ring[i+1],ring[i]]
                    m.quad(*(face if s<0 else face[::-1]),mat)
            else:
                first=ring
            last=ring
        for section in (first,last):
            for a,b in zip(section,section[1:]):
                m.quad(a,b,(b[0],0,b[2]),(a[0],0,a[2]),54)
        if not partial:
            for i,mat in enumerate([54,44,48]):
                w=.052-i*.006
                top=.457-.022*i
                m.plate([(-w,.052),(.003,.089),(w,.05),(.033-i*.006,top-.057),(-.008,top)],
                        .004,mat,s*(.034+i*.004))
        for i in range(5 if partial else 3):
            z=(.198+.182*i if partial else .486+.161*i)
            a,b=(.003,.087-.009*i) if partial else (-.035+.004*i,.037-.004*i)
            m.plate([(a,z+.057),(b,z),(b,z+.007),(a,z+.072)],.002,
                    67 if partial else 54,s*.033)


def sleeve(m):
    # Continuous black shell under the panels, including the heel behind the flame.
    m.plate([(-.113,.046),(-.081,.018),(.017,.018),(.018,.064),
             (.011,.15),(.006,1.15),(-.087,1.15)],.092,69)
    m.plate([(-.081,.018),(-.042,-.008),(.024,.004),(.035,.027)],.048,69)
    panel(m,-.01,0,1.209,.108,.084,.139,69)
    for s in (-1,1):
        # Raised return along the spine and an overlapping cap at the tip.
        m.plate([(-.091,.126),(-.082,.131),(-.073,1.142),(-.085,1.142)],
                .016,43,s*.052)
        m.plate([(-.061,1.145),(.036,1.214),(.036,1.227),(-.061,1.159)],
                .005,41,s*.044)
        panel(m,.038,s*.042,1.21,.006,.006,.129,41)
        for z,h,w in [(.189,.094,.091),(.418,.352,.088),(.873,.521,.077)]:
            x=-.008-w*.5
            panel(m,x,s*.047,z,w,.012,h,41)
            panel(m,x,s*.054,z,w-.011,.007,h-.014,69)
        for z in (.062,.125,.263,.572,.649,1.108,1.239):
            x=-.086 if z<.6 else -.068 if z<1.14 else -.046
            part(m,'stud = cyl(1,.54,segs=8) | bevel("all",.10)',42,
                 lambda a,b,c:(x+.006*a,s*(.052 if z<1.14 else .045)+.018*c,z-.006*b))
        m.plate([(-.105,.049),(-.079,.028),(-.009,.071),(-.026,.131),(-.097,.132)],.009,41,s*.049)
        m.plate([(-.097,.051),(-.078,.037),(-.018,.074),(-.031,.124),(-.091,.125)],.006,69,s*.056)
        m.plate([(-.014,.109),(-.006,.122),(.004,1.135),(-.002,1.135)],.016,50,s*.052)


def case(m):
    m.plate([(-.16,.019),(.167,.019),(.142,.544),(.063,1.26),(-.078,1.26),(-.145,.60)],.128,48)
    for s in (-1,1):
        for x,w,h in [(-.112,.066,.62),(-.036,.067,1.217),(.036,.053,1.214),(.102,.054,.598)]:
            panel(m,x,s*.066,.032+h/2,w,.015,h,43)
            panel(m,x,s*.075,.032+h/2,w-.013,.009,h-.018,48)
            panel(m,x+w*.41,s*.081,.032+h/2,.004,.006,h-.024,41)
        for i in range(15):
            panel(m,-.044,s*.082,.733+.032*i,.052,.008,.015,41)
        for i,w in enumerate([.038,.027,.034,.019,.012]):
            panel(m,-.112,s*.082,.052+i*.008,w,.005,.004,42)
        m.plate([(-.154,.111),(.145,.318),(.145,.345),(-.154,.133)],.011,48,s*.087)
        panel(m,0,s*.066,.035,.317,.027,.019,48)
    chains=Mesh()
    # Three irregular wraps with an isolated swoop low on the housing.
    scale=.73
    for lo,hi,n,phase,r in [(.147,1.241,2.30,-.64,.113),(.402,1.235,-2.24,2.86,.127),
                            (.567,1.219,1.39,1.6,.139)]:
        curve=[]
        for i in range(321):
            t=i/320
            a=phase+n*math.tau*t
            z=lo+(hi-lo)*t+.016*math.sin(a*1.38)
            w=.188-.097*max(0,z-.41)
            def profile(v):
                return math.copysign(abs(v)**.39,v)
            curve.append((w*profile(math.cos(a))/scale,r*profile(math.sin(a))/scale,z/scale))
        lay_chain(chains,curve)
    for side in [-1,1]:
        lay_chain(chains,[((.076+.112*t*t)/scale,side*.102/scale,(.72-.32*t)/scale)
                          for t in (i/40 for i in range(41))])
        # Fold the oblique courses over the broad face and back around the rim.
        for y,path in [
            (.15,[(-.158,.386),(.148,.628),(-.136,.886),(.106,1.158),(-.103,1.236)]),
            (.16,[(.144,.483),(-.158,.675),(.133,.922),(-.107,1.114),(.042,1.267)])]:
            track=[]
            for (a,b),(c,d) in zip(path,path[1:]):
                for step in range(32):
                    t=step/32
                    track.append(((a+(c-a)*t)/scale,side*y*(.66+.34*math.sin(math.pi*t))/scale,
                                  (b+(d-b)*t)/scale))
            lay_chain(chains,track)
    m.vertices.extend(tuple(k*scale for k in p) for p in chains.vertices)
    m.normals.extend(chains.normals)
    m.materials.extend({31:50,37:62,21:42}[k] for k in chains.materials)


def build(seal):
    m=Mesh()
    grip(m)
    if seal==2:
        case(m)
    else:
        blade(m,seal==1)
        if seal==1:
            sleeve(m)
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
    (PUBLIC/"laevateinn-preview-mesh.js").write_text(
        "/* Generated by tools/build_laevateinn_preview.py. */\nconst LAEVATEINN_MESH = "
        + json.dumps(descriptor,separators=(",",":")) + ";\n"
    )


if __name__ == "__main__":
    main()
