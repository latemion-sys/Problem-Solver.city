"""Preview Gungnir. Profile coordinates are measured in the supplied side elevation."""
import json
from math import ceil
from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH, Image
from build_gungnir_mesh import wrap
from sculta_mesh import part

S=1.312/448
def z(u):return (u-63)*S
def x(y):return (19-y)*S

def build():
    m=Mesh()
    m.loft([(z(u),0,0,r*S,r*S*.93) for u,r in
            [(6,.15),(19,3.8),(25,2.2),(88,3.1),(99,7),(108,3.6),(221,3.9),(237,6)]],48,12)
    for u in (25,37,48,60,72,86,93,102,107,159,195,226,231):
        r=(5.2 if u<93 else 7.8 if u in (93,102,226,231) else 5.3)*S
        part(m,'rim = cyl(1,1,segs=12) | bevel("all",.15)',41 if u<105 else 62,
             lambda a,b,c:(r*a,r*b,z(u)+c*S*2.1))
    for u,v,n in [(110,158,6),(197,226,4)]:wrap(m,z(u),z(v),n)
    # Preserve the broken shoulder, the underslung heel and two separate flutes.
    rows=[(232,12,26,5),(248,8,29,6),(265,3,34,7),(270,5,34,7),
          (275,8,33,6.6),(301,9,31,6),(361,12,26,4.5),
          (392,13.4,24,3.6),(410,15,23,3),(454,19,19,.02)]
    planes=[(0,0),(.09,.61),(.18,.80),(.29,.48),(.395,.5),
            (.48,1),(.56,.94),(.62,.52),(.78,.51),(.9,.7),(1,0)]
    facets=[62,44,62,48,50,62,44,48,50,62]
    for s in (-1,1):
        last=None
        for u,top,bottom,d in rows:
            ring=[(x(top+(bottom-top)*a),s*d*b*S,z(u)) for a,b in planes]
            if last:
                for k,mat in enumerate(facets):
                    quad=[last[k],last[k+1],ring[k+1],ring[k]]
                    m.quad(*(quad if s>0 else quad[::-1]),56 if u<=270 and 2<=k<=8 else mat)
            last=ring
        def plate(points,mat,h):
            m.plate([(x(v),z(u)) for u,v in points],S*.65,mat,s*S*h)
        plate([(231,12),(265,3),(272,19),(270,33),(232,26)],62,6.9)
        plate([(234,13),(264,5),(269,18),(268,31),(235,25)],50,7.5)
        plate([(236,15),(256,11),(248,18),(236,18)],48,8)
        plate([(236,20),(248,20),(257,27),(236,23)],48,8)
        plate([(266,4),(278,16),(278,20),(271,18)],62,7.9)
        plate([(273,20),(287,23),(282,28),(272,32)],62,7.4)
        plate([(280,9),(296,9),(294,13),(285,13)],56,5.7)
        plate([(302,10),(361,12),(368,15),(313,15)],48,5.1)
        plate([(308,23),(383,20),(391,22),(311,26)],48,5.0)
        plate([(386,21),(397,15),(403,15),(392,22)],62,3.8)
        plate([(402,17),(410,17),(418,20),(406,20)],48,3.4)
        plate([(407,17),(454,19),(411,19)],44,2.9)
    return m

if __name__=='__main__':
    # Keep the original sealed geometry byte-for-byte.
    meta=json.loads((PUBLIC/'gungnir-mesh.js').read_text().split(' = ')[1].strip()[:-1])
    pack,off,n=meta['mesh']['relic_gungnir_s1']
    old=Image.open(PUBLIC/'spr/m'/f'{pack}.png').tobytes()[off:off+n]
    key='relic_gungnir_s0'
    raw=build().data(key,'#f1bd51')
    name='gungnir-preview-v7'
    blob=raw+old
    height=ceil(len(blob)/(WIDTH*3))
    Image.frombytes('RGB',(WIDTH,height),blob.ljust(WIDTH*height*3,b'\0')).save(PUBLIC/'spr/m'/f'{name}.png',optimize=True)
    meta['mesh']={key:[name,0,len(raw)],'relic_gungnir_s1':[name,len(raw),n]}
    meta['packs']={name:[WIDTH,height]}
    (PUBLIC/'gungnir-preview-mesh.js').write_text('const GUNGNIR_MESH = '+json.dumps(meta,separators=(',',':'))+';\n')
