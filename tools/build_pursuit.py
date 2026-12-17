"""Anonymous pursuit outfits. Z is up in rig rest space and forward for gauntlets."""
import json
from math import sin,cos,pi,ceil
from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH, Image
from sculta_mesh import part
pack='pursuit-v1'
idx={'mesh':{},'relics':{},'packs':{}}
raw=bytearray()
def store(key):
    data=m.data('pursuit_'+key,'#f9cb70')
    idx['mesh']['pursuit_'+key]=[pack,len(raw),len(data)]
    raw.extend(data)
def block(x,y,z,w,d,h,mat):
    part(m,'plate = box(1,1,1) | bevel("all",.16)',mat,
         lambda a,b,c:(x+a*w,y+b*d,z+c*h))
def coat(rows,mat):
    m.loft([(z,0,y,w,d) for z,y,w,d in rows],mat,20)
def pipe(a,b,r,x,y,mat):
    m.band(a,b,r,r,mat,x,y,12)
def stripe(points,width,mat):
    for a,b in zip(points,points[1:]):
        m.quad(a,b,(b[0]+width,b[1],b[2]),(a[0]+width,a[1],a[2]),mat)

# Slit trench and bandolier
m=Mesh()
coat([(.42,.055,.235,.19),(.78,.018,.159,.138),(.96,0,.167,.136),(1.125,0,.213,.161),(1.174,0,.135,.113)],78)
coat([(.794,.017,.18,.155),(.857,.012,.177,.15)],48)
block(.023,-.143,.823,.087,.027,.061,56)
block(.023,-.157,.823,.057,.01,.04,48)
for s in [-1,1]:
    m.plate([(s*.017,.915),(s*.166,1.137),(s*.087,1.203),(0,1.12)],.024,43,-.141)
    stripe([(s*.082,-.166,1.168),(s*.02,-.164,.972),(s*.028,-.136,.846),(s*.08,-.148,.421)],.009,56)
    for i in range(4):block(s*.055,-.159,.895+i*.058,.014,.012,.014,44)
for i,col in enumerate((79,80,81)):
    x=.217+i*.054
    a=.935-i*.036
    block(x,.09,a+.068,.072,.125,.173,48)
    pipe(a,a+.241,.034,x,.027,43)
    pipe(a+.151,a+.278,.029,x,.027,col)
    for z in [a+.135,a+.269]:pipe(z,z+.018,.039,x,.027,56)
store('claw_coat')
m=Mesh()
coat([(1.173,0,.083,.104),(1.236,0,.145,.15),(1.415,0,.149,.155),(1.477,.014,.113,.134),(1.506,.023,.068,.079)],43)
for z in [1.272,1.352,1.413]:coat([(z,0,.154,.166),(z+.014,0,.152,.165)],48)
for i in range(-3,4):
    block(.029*i,-.155+.004*i*i,1.282,.019,.032,.139-.017*abs(i),56)
block(0,-.163,1.36,.193,.029,.031,48)
for s in [-1,1]:
    block(.142*s,0,1.308,.05,.102,.132,50)
    for j in range(3):block(.17*s,-.023,1.274+.032*j,.012,.074,.01,41)
store('helm')
m=Mesh()
coat([(-.108,0,.084,.084),(-.092,0,.098,.094),(-.052,0,.074,.072),(.055,0,.104,.085),(.096,0,.085,.072)],43)
for z in [-.104,-.069,.037]:pipe(z,z+.016,.101,0,0,56)
for i in range(-1,2):
    x=i*.062
    block(x,-.021,.087,.054,.102,.082,50)
    m.loft([(.105,x,-.032,.027,.027),(.183,x*1.34,-.014,.022,.032),(.29,x*1.45,.034,.011,.019),(.339,x*1.39,.095,.001,.002)],42,6)
store('claw_hand')
# Layered mantle with an offset tessellated panel, raised hem and pleated back
m=Mesh()
coat([(.269,.043,.293,.212),(.627,.026,.209,.175),(.85,0,.157,.142),(1.12,0,.215,.153),(1.18,0,.125,.12)],78)
for z,w,d,y in [(.272,.295,.216,.043),(.31,.287,.211,.04),(.84,.165,.149,0),(1.14,.231,.169,0)]:
    coat([(z,y,w,d),(z+.013,y,w,d)],62)
for j in range(23):
    a=-.70+j*.21
    def pt(t,k):
        r=(.265+.17*t)*(.97+.052*(-1)**(j+k))
        return (r*cos(a+k*.21),r*.69*sin(a+k*.21)+.083*t,1.146-t*(.79+.077*sin((a+k*.21)*3)))
    for lo,hi,mat in [(0,.87,78),(.87,.884,44),(.884,.94,48),(.94,.965,62),(.965,1,78)]:
        m.quad(pt(lo,0),pt(lo,1),pt(hi,1),pt(hi,0),mat)
for j in range(25):
    a=2*pi*j/25
    x,y=.233*cos(a),.153*sin(a)
    m.loft([(1.03+.04*sin(a*7),x*1.28,y*1.25,.004,.006),(1.146,x,y,.059,.049),(1.202,x*.82,y*.84,.039,.032)],82,6)
for side in [-1,1]:
    stripe([(0,-.177,1.021),(side*.144,-.178,1.163),(side*.197,-.149,1.176)],.012,62)
for i in range(6):
    block(0,-.169,1.047-.075*i,.022,.024,.022,62)
for i in range(8):
    for j in range(2+(i>3)):
        x=.082+j*.069+.034*(i%2)
        z=1.055-i*.061
        def hexpoint(k,r):return (x+r*sin(k*pi/3),-.191+.019*j,z+r*cos(k*pi/3))
        for k in range(6):
            m.quad(hexpoint(k,.039),hexpoint(k+1,.039),hexpoint(k+1,.033),hexpoint(k,.033),62)
        if (i+j)%4==0:block(x,-.189+.019*j,z,.024,.01,.024,44)
store('arbiter_coat')
m=Mesh()
coat([(-.085,0,.075,.075),(-.04,0,.071,.071),(.052,0,.064,.059)],78)
for z in [-.086,-.063,-.043]:pipe(z,z+.012,.079 if z<-.07 else .072,0,0,62)
for i in range(4):
    block(.032*i-.048,-.041,.053,.024,.026,.061,48)
    block(.032*i-.048,-.053,.049,.024,.007,.016,62)
store('arbiter_hand')
h=ceil(len(raw)/(3*WIDTH))
idx['packs'][pack]=[WIDTH,h]
Image.frombytes('RGB',(WIDTH,h),bytes(raw).ljust(3*WIDTH*h,b'\0')).save(PUBLIC/'spr/m'/f'{pack}.png',optimize=True)
(PUBLIC/'pursuit-mesh.js').write_text('const PURSUIT_MESH='+json.dumps(idx,separators=(',',':'))+';\n')
