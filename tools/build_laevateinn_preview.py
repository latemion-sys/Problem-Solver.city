"""Sculta fittings and three independent profiles for the preview RTW renderer."""
import json
import math
from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH, Image, lay_chain
from sculta_mesh import part

PACK = "laevateinn-v9"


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
    rows=([(.141,.096,.101),(.157,.076,.126),(.209,.026,.122),
           (.37,.023,.105),(.635,.009,.079),(.685,.007,.094),
           (1.13,-.001,.061),(1.148,.008,.052)] if partial else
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
            z=(.264+.166*i if partial else .486+.161*i)
            a,b=(.031-.005*i,[.102,.091,.075,.077,.065][i]) if partial else (-.035+.004*i,.037-.004*i)
            m.plate([(a,z+.057),(b,z),(b,z+.007),(a,z+.072)],.009 if partial else .002,
                    67 if partial else 54,s*(.029 if partial else .033))


def sleeve(m):
    # Side profile registered to the 509 px reference, pommel at 7 and tip at 508.
    def uv(u,v):
        return ((75.5-v)/297, (u-128.6)/297)

    def face(points, mat, depth, offset=0):
        m.plate([uv(u,v) for u,v in points],depth,mat,offset)

    # Solid black web under the collar, grip socket and pentagonal panel.
    # Extend inside both adjoining volumes so the throat stays closed in profile.
    face([(130,66),(149,55),(166,50),(187,69),(184,100),
          (157,109),(132,95)],69,.078)
    face([(148,55),(155,39),(170,38),(169,54),(162,72)],69,.032)
    face([(132,65),(148,54),(164,58),(169,71),(148,78),(133,86)],69,.088)
    face([(148,54),(155,39),(174,37),(163,53),(155,65)],69,.09)
    face([(158,50),(170,49),(191,68),(187,79),(163,67)],69,.086)
    face([(188,65),(237,65),(237,80),(183,80)],69,.084)
    face([(150,100),(168,71),(188,78),(186,106),(157,109)],69,.098)
    face([(181,75),(220,72),(220,104),(184,104)],69,.091)
    face([(219,68),(471,75),(471,100),(219,108)],69,.092)
    panel(m,-.01,0,1.209,.108,.084,.139,69)
    for s in (-1,1):
        def relief(points,mat,y=.049,d=.012):
            face(points,mat,d,s*y)
        relief([(148,54),(155,39),(168,38),(158,50),(155,65)],41)
        relief([(150,54),(156,41),(165,40),(157,49),(155,61)],69,.056,.005)
        relief([(159,51),(170,39),(173,39),(164,51)],50)
        relief([(160,51),(165,49),(190,73),(186,75)],50)
        relief([(165,51),(170,48),(191,68),(187,71)],69,.053)
        relief([(188,68),(221,67),(238,69),(238,72),(187,72)],50)
        relief([(151,100),(168,71),(188,78),(186,106),(157,109)],41,.051)
        relief([(153,100),(169,73),(186,79),(184,104),(158,107)],69,.059,.006)
        for u,v in [(157,100),(170,77),(182,102)]:
            x,z=uv(u,v)
            part(m,'stud = cyl(1,.54,segs=8) | bevel("all",.10)',42,
                 lambda a,b,c:(x+.004*a,s*.062+.009*c,z-.004*b))
        # Narrow square inset, stamped serial and stepped seam in the long plate.
        relief([(187,78),(219,78),(217,105),(186,105)],43)
        relief([(189,81),(216,81),(215,102),(188,102)],69,.056,.006)
        relief([(220,74),(321,78),(321,104),(219,109)],41)
        relief([(222,76),(319,80),(319,102),(221,106)],69,.057,.006)
        relief([(222,77),(232,78),(232,81),(222,80)],42,.061,.005)
        for i,length in enumerate([9,6,10,8,5]):
            x,z=uv(222+length/2,82+i*2.4)
            panel(m,x,s*.061,z,.004,.006,length/297,42)
        relief([(223,81),(225,81),(224,94),(222,94)],42,.061,.005)
        relief([(256,77),(259,77),(263,85),(261,86)],50,.061,.005)
        relief([(261,84),(272,84),(272,86),(261,86)],50,.061,.005)
        relief([(271,85),(274,77),(277,77),(273,86)],50,.061,.005)
        # Raised return along the spine and an overlapping cap at the tip.
        m.plate([(-.091,.65),(-.082,.65),(-.073,1.142),(-.085,1.142)],
                .016,43,s*.052)
        m.plate([(-.061,1.145),(.036,1.214),(.036,1.227),(-.061,1.159)],
                .005,41,s*.044)
        panel(m,.038,s*.042,1.21,.006,.006,.129,41)
        for z,h,w in [(.892,.482,.077)]:
            x=-.008-w*.5
            panel(m,x,s*.047,z,w,.012,h,41)
            panel(m,x,s*.054,z,w-.011,.007,h-.014,69)
        for z in (.668,1.108,1.239):
            x=-.086 if z<.6 else -.068 if z<1.14 else -.046
            part(m,'stud = cyl(1,.54,segs=8) | bevel("all",.10)',42,
                 lambda a,b,c:(x+.006*a,s*(.052 if z<1.14 else .045)+.018*c,z-.006*b))
        m.plate([(.006,.305),(.014,.305),(.004,1.135),(-.002,1.135)],.016,50,s*.052)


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
