"""Preview pursuers. Sculpt in the two supplied elevations (x, depth, image y).
Convert all parts to the same Y-up local frame for the battle renderer."""
import json
from math import sin,cos,pi,ceil,hypot
from build_laevateinn_mesh import Mesh, PUBLIC, WIDTH, Image
from sculta_mesh import part

pack='pursuit-v4'
idx={'mesh':{},'relics':{},'packs':{}}
raw=bytearray()
m=Mesh()
WOOL,FUR,BRASS,IRON,BLACK,TRIM,WHITE,LEATHER,RED,SILVER,SKIN,CREASE=78,82,83,84,85,86,87,88,89,90,91,92

def store(key):
    global m
    cx,ground=(96,790) if key.startswith('claw') else (160,770)
    m.vertices=[((x-cx)*.00195,(ground-y)*.00195,d*.00195) for x,d,y in m.vertices]
    m.normals=[(x,-y,d) for x,d,y in m.normals]
    data=m.data('pursuit_'+key,'#f9cb70')
    idx['mesh']['pursuit_'+key]=[pack,len(raw),len(data)]
    raw.extend(data)
    m=Mesh()

def box(x,y,d,w,h,t,mat):
    part(m,'plate = box(1,1,1) | bevel("all",.16)',mat,
         lambda a,b,c:(x+a*w,d+b*t,y+c*h))

def body(mat,rows,n=16):
    m.loft([(y,x,d,w,r) for y,x,w,r,d in rows],mat,n)

def plate(mat,d,xy,t=2):
    m.plate(xy,t,mat,d)

def line(mat,d,w,xy):
    for (x,y),(u,v) in zip(xy,xy[1:]):
        l=hypot(u-x,v-y)
        a,b=w*(y-v)/l*.5,w*(u-x)/l*.5
        plate(mat,d,[(x+a,y+b),(u+a,v+b),(u-a,v-b),(x-a,y-b)],1.1)

def stud(x,y,d,r,mat):
    m.loft([(y-r,x,d,.4*r,.4*r),(y,x,d,r,r),(y+r,x,d,.4*r,.4*r)],mat,8)

def serum(x,y,d,a,mat):
    def p(u,v):return x+u*cos(a)-v*sin(a),y-u*sin(a)-v*cos(a)
    for lo,hi,r,color in [(0,69,9,IRON),(10,33,10,mat),(37,60,10,mat),(67,75,3,BRASS),(2,8,12,IRON),(61,66,11,IRON),(65,68,9,SILVER)]:
        for j in range(10):
            def q(k,h):
                u,v=p(r*cos(k*pi/5),h)
                return u,d+r*sin(k*pi/5),v
            m.quad(q(j,lo),q(j+1,lo),q(j+1,hi),q(j,hi),color)
    for u in [-9,9]:line(BRASS,d+7,2,[p(u,0),p(u,68)])
    for v in [7,34,62,67]:line(BRASS,d+11,3,[p(-10,v),p(10,v)])
    for v in [31,58]:line(WHITE,d+11,1,[p(-7,v),p(6,v)])
    for v in [14,40]:line(WHITE,d+11,1.5,[p(-4,v),p(-4,v+13)])

def boot(x,side,arb=False):
    # Weight on the back leg. The front knee bends out over a forward, turned boot.
    lead=side<0
    spread=12 if arb else 22
    foot=x+side*spread
    knee=x+(-15 if lead else 4)
    depth=18 if lead else -16
    floor=(762 if arb else 777)+(7 if lead else -6)
    toe=-27 if lead else 8
    body(BLACK,[(480,x-side*12,30,30,0),(582,knee,26,25,depth*.48),
                (627,knee,24,24,depth*.77),(683,(foot+knee)*.5,21,22,depth),
                (floor-24,foot,18,20,depth)])
    body(LEATHER,[(652,knee,24,26,depth),(689,(foot+knee)*.5,22,24,depth),
                  (floor-44,foot,18,22,depth),(floor-27,foot,22,30,depth+6),
                  (floor-19,foot+toe*.5,31,37,depth+14),
                  (floor-10,foot+toe,41,43,depth+21),(floor,foot+toe,42,44,depth+21)])
    body(BLACK,[(floor-7,foot+toe,42,45,depth+21),(floor,foot+toe,42,45,depth+21)])
    if arb:
        for y,u in [(653,knee),(686,(foot+knee)*.5)]:
            body(TRIM,[(y,u,25,27,depth),(y+5,u,25,27,depth)])
            box(u,y+2,depth+28,10,7,2,BRASS)
    else:
        plate(WOOL,depth+26,[(knee-19,659),(knee+18,656),(foot+16,floor-45),(foot-17,floor-42)])

for side in [-1,1]:boot(97+side*45,side)
store('claw_legs')
# Double-breasted trench, shirt, notched lapels, vent and rear arm.
body(WOOL,[(149,94,33,31,0),(177,94,69,43,0),(213,91,71,47,0),(262,89,60,48,0),
           (315,86,57,39,0),(371,90,68,44,0),(511,95,74,48,0),(628,98,83,51,0),(639,98,82,49,0)],24)
body(WOOL,[(175,45,10,12,-2),(198,40,23,24,-4),(289,26,21,21,-5),(316,27,21,24,-7),(385,54,14,14,-24)])
plate(WHITE,49,[(65,164),(91,137),(126,162),(81,227)])
plate(BLACK,60,[(85,172),(101,172),(94,186),(85,186)])
plate(BLACK,60,[(85,185),(94,185),(86,221),(78,233),(76,215)])
for s in [-1,1]:
    lap=[(78,247),(56,207),(66,191),(50,184),(67,152),(75,182)] if s<0 else [(78,247),(124,212),(115,193),(140,181),(127,151),(102,191)]
    plate(WOOL,54,lap,4);line(CREASE,57,2,lap+[lap[0]])
    plate(WHITE,58,[(92,165),(92+s*29,145),(92+s*20,188)])
    line(CREASE,60,1.2,[(92,165),(92+s*20,188)])
    for y in [275,298,348,374,398,422,447,472,497]:
        stud(80+s*14,y,51,4,BLACK);stud(79+s*14,y-1,54,1.6,CREASE)
line(BLACK,53,4,[(78,247),(80,411),(91,639)])
line(CREASE,54,1.7,[(82,247),(84,411),(95,638)])
for s in [-1,1]:
    line(LEATHER,38,9,[(90+59*s,373),(90+66*s,425)])
    line(BLACK,32,5,[(94+s*63,444),(97+s*73,618)])
body(LEATHER,[(307,87,63,51,1),(330,87,63,51,1)])
box(81,318,56,28,24,4,SILVER);box(84,318,59,23,18,3,BLACK)
line(SILVER,63,2,[(68,319),(79,319)])
store('claw_body')
# Tapered respirator, overlapping brow plates and slit vents.
body(IRON,[(38,95,13,22,2),(53,94,29,34,0),(86,93,36,39,0),(102,93,34,39,0),
           (132,92,24,31,5),(157,89,12,17,13)],12)
for s in [-1,1]:
    def side(pts):return [(90+s*x,y) for x,y in pts]
    plate(BRASS,39,side([(0,43),(14,45),(27,62),(18,82),(0,109)]))
    plate(IRON,42,side([(0,49),(11,44),(19,55),(16,79),(0,105)]))
    plate(BLACK,45,side([(4,101),(13,78),(26,72),(17,93)]))
    plate(BRASS,46,side([(0,109),(25,83),(20,98),(8,114)]))
    plate(IRON,43,side([(0,111),(30,93),(18,128),(0,157)]))
    for j in range(3):
        line(BLACK,46,3,side([(4+j*6,112-j*2),(6+j*7,138-j*8)]))
        line(BRASS,47,1,side([(6+j*6,112-j*2),(8+j*7,138-j*8)]))
    line(BRASS,45,1.6,side([(2,50),(3,85),(0,108)]))
# Raised nasal keel and fluted, swept cheek plates.
for s in [-1,1]:
    m.face((90,54,111),(90,50,156),(90+s*14,46,103),IRON)
    m.face((90,56,109),(90+s*15,43,50),(90,45,40),IRON)
    line(BRASS,57,1.3,[(90+s*2,57),(90+s*1,107),(90+s*11,99)])
    line(BLACK,56,2.5,[(90+s*13,115),(90+s*6,139)])
    line(BRASS,55,1.4,[(90+s*17,110),(90+s*7,143)])
    line(SILVER,56,1.6,[(90+s*5,102),(90+s*22,87)])
    for j in range(2):
        u=90+s*(12+8*j)
        m.face((u,46,53+j*8),(u+s*9,40,73+j*7),(u-s*3,53,96-j*4),IRON)
        line(BRASS,54,1.2,[(u,56+j*8),(u-s*3,94-j*4)])
line(BLACK,56,2,[(90,110),(90,153)])
serum(115,66,2,-.22,79)
store('claw_helm')
body(IRON,[(170,168,17,19,9),(192,173,42,40,13),(222,175,35,34,16),(285,182,22,24,18),(314,181,20,20,18)],10)
for i in range(3):
    y=190+i*35; x=171+i*5; w=43-i*7
    body(IRON,[(y-19,x,w*.59,24,16),(y,x,w,38-i*4,16),(y+33,x,w*.83,32-i*4,16)],9)
    line(BRASS,57-i*3,3,[(x-w+4,y+24),(x-8,y+36),(x+w-6,y+30)])
    plate(BRASS,57-i*3,[(x-w+6,y+22),(x-8,y+31),(x-w*.45,y-5)])
serum(183,181,9,-.44,81)
store('claw_upper')
body(IRON,[(286,181,20,21,27),(311,181,29,28,33),(346,174,25,26,42),(385,165,17,18,56),
           (421,160,21,22,61),(454,153,35,26,70),(464,153,34,23,70)],12)
for y,x,w,d in [(313,181,31,33),(331,178,27,40),(386,165,22,56),(404,162,23,60),(450,154,35,70)]:
    body(BRASS,[(y,x,w,w,d),(y+4,x,w,w,d),(y+8,x,w-3,w-3,d)],12)
plate(RED,70,[(155,336),(178,350),(172,380),(151,370)])
serum(195,310,35,-.34,80)
for x in [131,152,173]:
    m.face((x-10,95,449),(x,102,446),(x,89,415),IRON)
    m.face((x+10,95,449),(x,102,446),(x,89,415),BRASS)
    line(BLACK,99,2,[(x-10,448),(x-5,423)])
# Three swept talons plus the opposed hook.
for j in range(4):
    x=131+j*21
    path=[(134,443,11),(112,423,10),(90,435,8),(74,474,.4)] if j==3 else [(x,455,10),(x-3,484,9),(x-11,506,8),(x-28,526,5),(x-52,540+6*j,.3)]
    stud(path[0][0],path[0][1],95,9,BRASS)
    stud(path[0][0],path[0][1],103,5,BLACK)
    for k,((x,y,r),(u,v,t)) in enumerate(zip(path,path[1:])):
        for sign in [-1,1]:
            m.quad((x,102,y),(x+sign*r,93,y),(u+sign*t,93,v),(u,102,v),RED if sign==1 else IRON)
            m.quad((x,86,y),(x+sign*r,93,y),(u+sign*t,93,v),(u,86,v),BLACK)
        line(BRASS,103,1.1,[(x,y),(u,v)])
        m.quad((x-r,93,y),(x-.73*r,96,y),(u-.73*t,96,v),(u-t,93,v),SILVER)
store('claw_hand')
for side in [-1,1]:boot(154+side*42,side,True)
store('arbiter_legs')

def plumes(x,y,d,w,h,count):
    for j in range(count):
        u=x+w*(j/(count-1)-.5)
        v=y+sin(j*4.4)*h*.13
        t=u+(u-x)*.23+sin(j*11)*h*.23
        point=(t,d+8,v+h*(.59+.43*abs(cos(j*1.3))))
        for k in [-1,1]:
            m.face((u+k*w/count*1.45,d,v),(u,d+12,v-5),point,FUR if k>0 else BLACK)

def embroidery(x,y,d,count,step):
    for j in range(count):
        u=x+j*step
        for side in [-1,1]:
            line(TRIM,d,2,[(u,y+3),(u+side*6,y-4),(u+side*9,y-1),(u+side*6,y+1)])
        plate(TRIM,d+1,[(u-3,y-3),(u,y-10),(u+3,y-3),(u,y+2)])
        stud(u,y+6,d,1.7,TRIM)

# Layered tabard under the open-front mantle.
body(BLACK,[(101,160,25,27,0),(144,160,60,42,0),(255,157,50,40,0),(490,151,74,53,0),(520,151,71,51,0)],22)
plumes(153,492,39,141,48,20)
for i in range(10):stud(153-i*1.5,143+35*i,56,4,CREASE)
line(TRIM,61,4,[(90,493),(205,493)])
embroidery(107,482,63,5,19)
for s in [-1,1]:
    inside=[(160+s*17,121),(160+s*20,196),(155+s*28,259),(149+s*39,413),(148+s*51,551)]
    outside=[(160+s*55,126),(164+s*81,196),(161+s*95,259),(161+s*115,413),(160+s*145,524)]
    # Each panel is pleated across its width. Trim follows the fold at its open edge.
    def corner(row,k):
        t=k/10
        x,y=inside[row];u,v=outside[row]
        return (x+(u-x)*t,63-54*t+7*sin(k*2.1),y+(v-y)*t)
    for row in range(4):
        for k in range(10):
            m.quad(corner(row,k),corner(row,k+1),corner(row+1,k+1),corner(row+1,k),BLACK if k%3 else 93)
    line(TRIM,68,4,inside);line(BRASS,69,1.3,[(x+5*s,y) for x,y in inside])
    line(TRIM,57,3.2,outside)
    a,b=sorted([inside[-1][0],outside[-1][0]])
    for gap in [0,6]:
        line(TRIM,71,3,[(inside[-1][0],548-gap),(outside[-1][0],523-gap)])
    for j in range(5):
        embroidery(a+10+20*j,515+(j if s<0 else 4-j)*5,72,1,20)
    plumes((a+b)/2,535,35,b-a,42,14)
    # Short shoulder cape with paired borders and individual gold leaves.
    plate(BLACK,73,[(160+s*19,109),(160+s*55,114),(160+s*84,156),(160+s*86,196),(160+s*19,202)])
    line(TRIM,76,4,[(160+s*19,122),(160+s*19,201),(160+s*87,196)])
    line(BRASS,77,1.4,[(160+s*22,195),(160+s*84,190)])
    embroidery(88 if s<0 else 189,185,79,3,20)
    plumes(160+s*51,111,83,74,52,14)
    for j in range(7):
        u=160+s*(28+6*j)
        plate(FUR,84+j,[(u,132),(u+16*s,134),(u+s*(14+j*2),95+j*3)])
        m.face((u,87+j,128),(u+s*14,102+j,137),(u+s*(22+3*j),86+j,96+j*6),93)
    for j in range(2):
        line(TRIM,75,1.6,[(160+s*(21+4*j),140),(160+s*(23+4*j),187)])
# Open honeycomb on the viewer's right; elongated and staggered.
for x,y in [(205,322),(223,376),(205,430),(241,430),(223,484)]:
    poly=[(x,y-36),(x+18,y-18),(x+18,y+18),(x,y+36),(x-18,y+18),(x-18,y-18),(x,y-36)]
    line(TRIM,71,3.1,poly)
    for u,v in poly[:3]:stud(u,v,73,2.2,TRIM)
    line(BRASS,72,1,[(x+(u-x)*.86,y+(v-y)*.88) for u,v in poly])
body(BLACK,[(97,160,27,29,0),(134,160,33,32,0)])
body(TRIM,[(101,160,29,30,0),(106,160,30,31,0)])
store('arbiter_body')
# Smooth blank head. No facial features or hair.
body(SKIN,[(16,158,5,6,0),(19,158,17,18,0),(25,158,26,26,0),(36,158,34,35,0),(45,157,37,38,0),(57,157,38,39,0),
           (74,155,35,38,1),(92,151,26,30,4),(104,149,13,16,8)],24)
store('arbiter_helm')
for side,key in [(-1,'upper'),(1,'hand')]:
    x=160+side*65
    d=88 if side<0 else 112
    y=258 if side<0 else 242
    body(BLACK,[(195,x,13,16,53),(213,x+side*3,20,20,60),(y,x,17,16,d)])
    line(TRIM,88,3,[(x+side*13,201),(x+side*21,299)])
    if side==1:store("arbiter_sleeve")
    plate(93,d,[(x, y-16),(160-side*6,y-11),(160-side*6,y+11),(x,y+15)],23)
    line(TRIM,d+13,3,[(160-side*4,y-10),(160-side*4,y+10)])
    u=160-side*19
    box(u,y,d+6,27,18,14,WHITE)
    line(WHITE,d+12,5,[(u+side*8,y-6),(u-side*8,y-14)])
    for j in range(4):
        v=u-side*(17-abs(1-j)*2)
        box(v,y+j*4-6,d+9,22-abs(1-j)*3,3.9,5,WHITE)
        if j in (1,3):box(v,y+j*4-6,d+11,3,5,5,TRIM)
    store('arbiter_'+key)

h=ceil(len(raw)/(3*WIDTH))
idx['packs'][pack]=[WIDTH,h]
Image.frombytes('RGB',(WIDTH,h),bytes(raw).ljust(3*WIDTH*h,b'\0')).save(PUBLIC/'spr/m'/f'{pack}.png',optimize=True)
(PUBLIC/'pursuit-mesh.js').write_text('const PURSUIT_MESH='+json.dumps(idx,separators=(',',':'))+';\n')
