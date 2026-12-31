"""blender -b -t 2 -P tools/night_actor.py -- /tmp/night-"""
import bpy as b,math as m,sys,random
from mathutils import Vector as V
from math import sin,cos,pi
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=9;s.cycles.use_denoising=False;s.cycles.max_bounces=2
s.render.resolution_x=s.render.resolution_y=704;s.render.resolution_percentage=100;s.render.film_transparent=True
s.view_settings.look='AgX - Medium High Contrast'
def mat(name,color,metal,rough,light=0):
 q=b.data.materials.new(name);q.use_fake_user=True;q.use_nodes=True;t=q.node_tree;n=t.nodes;bs=n.get('Principled BSDF')
 def link(a,c):t.links.new(a,c)
 bs.inputs['Metallic'].default_value=metal;bs.inputs['Roughness'].default_value=rough
 noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=8 if metal else 45;noise.inputs['Detail'].default_value=5
 ramp=n.new('ShaderNodeValToRGB');r=ramp.color_ramp
 for e,f,pos in zip(r.elements,[.21,1.6],[.32,.72]):e.position=pos;e.color=(*[v*f for v in color],1)
 link(noise.outputs[0],ramp.inputs[0]);link(ramp.outputs[0],bs.inputs['Base Color'])
 if light:link(ramp.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=light
 bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.28;bump.inputs['Distance'].default_value=.009
 link(noise.outputs[0],bump.inputs['Height']);link(bump.outputs[0],bs.inputs['Normal'])
 return q
iron=mat('blue oxide',(.083,.107,.14),.78,.38);edge=mat('exposed steel',(.34,.32,.29),.87,.29);rub=mat('vulcanised',(.016,.013,.018),0,.48)
hide=mat('waxed canvas',(.06,.044,.038),0,.53);strap=mat('binding',(.13,.081,.055),.18,.46)
fuel=mat('slurry',(.64,.022,.004),.42,.23,1.4);lamp=mat('hot', (1,.092,.01),.25,.19,7)
red=mat('stained bevel',(.44,.034,.014),.73,.32);black=mat('glass',(.009,.003,.004),.56,.18)
def mesh(name,vs,fs,M,be=0,smooth=False):
 d=b.data.meshes.new(name);d.from_pydata(vs,[],fs);d.materials.append(M);o=b.data.objects.new(name,d);s.collection.objects.link(o)
 if smooth:
  for p in d.polygons:p.use_smooth=True
 if be:
  mod=o.modifiers.new('edge','BEVEL');mod.width=be;mod.segments=2;mod.harden_normals=True
 return o
def shaft(p,q,r,M,end=None,N=16,be=.009,ratio=1):
 p,q=V(p),V(q);rot=(q-p).to_track_quat('Z','Y');end=r if end==None else end
 vs=[v+rot@V((a*cos(i*2*pi/N),ratio*a*sin(i*2*pi/N),0)) for v,a in [(p,r),(q,end)] for i in range(N)]
 return mesh('swage',vs,[(i,(i+1)%N,(i+1)%N+N,i+N) for i in range(N)]+[list(reversed(range(N))),list(range(N,2*N))],M,be)
def ball(p,r,M):
 b.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=18,location=p)
 o=b.context.object;o.scale=r;o.data.materials.append(M)
 for poly in o.data.polygons:poly.use_smooth=True
 return o
def tube(points,r,M):
 d=b.data.curves.new('hose','CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=2;d.resolution_u=8
 sp=d.splines.new('BEZIER');sp.bezier_points.add(len(points)-1)
 for k,v in zip(sp.bezier_points,points):k.co=v;k.handle_left_type=k.handle_right_type='AUTO'
 o=b.data.objects.new('hose',d);s.collection.objects.link(o);d.materials.append(M)
def rivet(p):ball(p,(.025,)*3,edge)
def blade(hand,D,attack):
 # Paired, hollow-ground billhooks with an inset fuller
 profile=[(0,0),(-.08,.61),(-.03,.84),(.07,1.04),(.26,1.18),(.53,1.22),(.75,1.13),(.89,.89),(.87,.68),(.77,.88),(.59,.97),(.41,.96),(.24,.82),(.14,.58),(.10,.02)]
 axis=V((D*(.52-.76*attack),-.68+attack,-.77+attack*1.4)).normalized()
 cross=V((-D,-.32,0));cross=(cross-axis*cross.dot(axis)).normalized();normal=axis.cross(cross)
 def loc(x,y,h=0):return hand+.89*(axis*y+cross*x+normal*h)
 n=len(profile)
 mesh('hook',[loc(x,y,h) for h in [-.045,.045] for x,y in profile],[list(reversed(range(n))),list(range(n,n*2))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],red,.017)
 for side in (-1,1):
  pts=[loc(x,y,side*.047) for x,y in profile]
  mesh('blade ridge',[pts[i] for i in range(1,15)],[(i, i+1,12-i,13-i) for i in range(6)],iron)
  tube([loc(x,y,side*.051) for x,y in profile[8:]],.012,edge)
  tube([loc(x,y,side*.053) for x,y in profile[1:8]],.009,fuel)
 shaft(hand-axis*.2,hand+axis*.31,.069,rub)
 for j in range(4):shaft(hand+axis*(.15+j*.04),hand+axis*(.17+j*.04),.087,edge)
def limb(p,q,a,c,plates):
 p,q=V(p),V(q);v=q-p
 shaft(p,q,a,hide,c,24)
 for k in range(plates):
  t=k/plates;r=a+(c-a)*t
  shift=V((.014*sin(k*4),.018*cos(k*3),.01))
  shaft(p+v*t+shift,p+v*(t+.92/plates),r*1.12,iron if k%3==0 else hide,r*1.03)
  shaft(p+v*t,p+v*(t+.035),r*1.14,strap if k%2 else rub)
def reservoir(P,D):
  # service reservoir, bolted cage, return line and pressure valve
  def T(h):return P(D*(.75+.073*h),.42-.085*h,1.75+h)
  shaft(T(.07),T(1.59),.285,fuel,N=32)
  for j in [0,.18,.86,1.46]:
   shaft(T(j),T(j+.143),.328,iron,N=24)
   shaft(T(j+.105),T(j+.123),.333,edge,N=24)
   for i in range(8):rivet(T(j+.054)+V((.327*cos(i*pi/4),.327*sin(i*pi/4),0)))
  for j in range(5):
   v=V((.293*cos(j*1.257),.293*sin(j*1.257),0));shaft(T(.1)+v,T(1.58)+v,.023,rub)
  shaft(T(1.59),T(1.74),.23,rub,.149,12);shaft(T(1.7),T(1.79),.11,edge)
  return T

def build(f):
 walk=f<12;phase=f*pi/6;strike=0 if walk else [0,-.35,-.53,-.3,.25,.8,1,.94,.68,.39,.14,0][f-12]
 z=.045*cos(2*phase)+.08*strike
 def P(x,y,h):return V((x,y,h+z))
 ball(P(0,.03,1.75),(.54,.43,.52),hide)
 shaft(P(0,0,1.76),P(0,-.11,2.72),.46,iron,.82,24,ratio=.77)
 for j in range(4):
  h=1.56+.19*j;rad=.54+j*.049
  shaft(P(0,-.02*j,h),P(0,-.02*j,h+.17),rad,rub if j==1 else iron,rad+.048,16,ratio=.82)
 for D in [-1,1]:
  swing=D*sin(phase) if walk else D*.53
  foot=V((D*.46,-.16+.42*swing,.14+(.28*max(0,D*cos(phase)) if walk else 0)))
  knee=P(D*.49,-.32+swing*.23,.87+.1*swing)
  limb(P(.31*D,0,1.62),knee,.278,.22,5);ball(knee,(.245,.255,.24),rub)
  shaft(knee,knee+V((0,-.235,0)),.235,iron,.155,8);limb(knee,foot,.209,.155,4)
  ball(foot+V((0,-.129,0)),(.222,.395,.19),rub);shaft(foot+V((0,-.26,0)),foot+V((0,-.44,0)),.205,iron,.157,10,ratio=.74)
  T=reservoir(P,D)
  tube([T(1.75),T(1.9),P(D*.7,.6,3.69),P(D*.3,.55,3.2)],.04,rub)
  shoulder=P(.67*D,-.14,2.64)
  hit=strike if D==1 else -.32*strike
  elbow=P(D*(.91+.37*hit),-.12-.48*swing-.5*hit,2.03+.7*hit)
  hand=P(D*(.82-.42*hit),-.89-.53*swing-.88*hit,1.48+1.16*hit)
  ball(shoulder,(.354,.37,.37),iron)
  limb(shoulder,elbow,.29,.21,3);limb(elbow,hand,.246,.162,5)
  shaft(elbow,elbow+V((D*.23,0,0)),.175,iron,.149,10)
  ball(hand,(.185,.198,.194),rub)
  for j in range(4):
   pt=hand+V((D*.09,-.12,.108-j*.065))
   shaft(pt,pt+V((-D*.15,-.045,-.018)),.049,hide)
  blade(hand,D,hit)
  tube([T(.06),P(1.2*D,.45,1.42),P(1.34*D,-.17,1.18+.65*hit),elbow+V((.24*D,0,0)),hand],.051,rub)
  tube([P(.45*D,.38,3.03),P(.44*D,-.58,2.64),P(.22*D,-.57,2.05),P(.29*D,-.39,1.62)],.075,strap)
  for j in range(3):rivet(P(.3*D,-.65,2.18+j*.057))
 for j in range(3):shaft(P(0,-.24,2.48+j*.145),P(0,-.24,2.63+j*.145),.77-j*.021,iron,.81-j*.017,32,ratio=.91)
 # recessed enamel mask
 ball(P(0,-.49,3.12),(.662,.598,.717),rub)
 ball(P(0,-.68,3.15),(.596,.565,.66),iron)
 for D in (-1,1):
  def eye(d):return P(D*(.245+d*.31),-1.16-d,3.22+.09*d)
  for j,(d,r,M) in enumerate([(-.086,.236,rub),(.019,.209,edge),(.043,.193,iron),(.062,.163,black),(.072,.084,red),(.078,.052,lamp)]):shaft(eye(d-.09),eye(d),r,M,N=10)
  for i in range(5):rivet(eye(.048)+V((.183*cos(i*1.257),D*.06*cos(i*1.257),.183*sin(i*1.257))))
  tube([P(.058*D,-1.224,3.37),P(.26*D,-1.092,3.51),P(.46*D,-.925,3.47),P(.55*D,-.53,3.28)],.032,rub)
  tube([P(.168*D,-1.21,2.89),P(.41*D,-1.075,2.69),P(.62*D,-.63,2.57),P(.61*D,-.25,2.98)],.065,rub)
  for j in range(5):rivet(P(D*(.12+j*.08),-1.2+.07*j,2.96-.012*j))
 for k in range(4):
  y=-1.06-k*.084
  shaft(P(0,y,2.9),P(0,y-.092,2.884),.21-k*.012,iron if k%2==0 else rub,N=12)
 for i in range(-2,3):shaft(P(-.112,-1.415,2.88+i*.046),P(.112,-1.415,2.88+i*.046),.013,edge)
def aim(o,p):o.rotation_euler=(V(p)-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(-4.6,-10,3.55));cam=b.context.object;aim(cam,(0,-.35,1.88));cam.data.type='ORTHO';cam.data.ortho_scale=4.8;s.camera=cam
for loc,col,w,size in [((-4,-5,7),(.67,.84,1),670,4),((2.2,2,5),(1,.17,.04),1350,3),((-3,3,3),(.42,.7,1),900,2),((2,-4,1),(1,.43,.24),170,2)]:
 b.ops.object.light_add(type='AREA',location=loc);o=b.context.object;o.data.color=col;o.data.energy=w;o.data.shape='DISK';o.data.size=size;aim(o,(0,0,2))
if "--tank" in sys.argv:
 aim(cam,(-.82,.35,2.67));cam.data.ortho_scale=2.23
 reservoir(lambda x,y,z:V((x,y,z+.045)),-1);s.render.filepath=sys.argv[sys.argv.index('--tank')+1];b.ops.render.render(write_still=True)
for f in range(0 if "--tank" in sys.argv else 24):
 if f%3==0:b.ops.outliner.orphans_purge(do_recursive=True)
 build(f);s.render.filepath=sys.argv[sys.argv.index('--')+1]+str(f)+'.png';b.ops.render.render(write_still=True)
 for o in list(s.objects):
  if o.type in ('MESH','CURVE'):b.data.objects.remove(o,do_unlink=True)
