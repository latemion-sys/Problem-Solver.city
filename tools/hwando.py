"""Preview Joseon sabres. Express the awakening in the load-bearing sections.
Local z follows the grip. x is the spine side. Units are scene metres.
"""
from math import sin,cos,pi,tau
import atelier as a
from scipy.interpolate import PchipInterpolator
from atelier import g,q,S,E,D,G,R,B,I,L

def forge(k):
    m=a.m
    # Oval tang, compression sleeves and a thin disc seen nearly edge-on.
    leather=[B,I,R,L,B][k]
    heel=[-.164,-.187,-.143,-.154,-.148][k]
    def axis(t):return [.017,-.009,.008,.023,0][k]*(1-t)**2
    def hilt(t):return heel+(.088-heel)*t
    def girth(t):return .024+.004*cos(t*tau)+(.001 if k==2 else 0)
    m.loft([(hilt(t),axis(t),0,girth(t),girth(t)*.77) for t in [i/20 for i in range(21)]],leather,16)
    # Wrapped cloth is a continuous lap with a raised edge, not a crisscross decal.
    turns=[13,8,5,12,17][k]
    if k!=2:
        for j in range(turns):
            rows=[]
            for i in range(33 if a.fine else 17):
                u=i/(32 if a.fine else 16)
                t=(j+u)/turns
                r=girth(t)+.0016
                rows.append([(axis(t)+r*cos(tau*u),r*.77*sin(tau*u),hilt(t)+d) for d in [-.005,.004]])
            for p,n in zip(rows,rows[1:]):m.quad(p[0],n[0],n[1],p[1],leather if k!=1 else I)
    else:
        for t in [.18,.79]:g.pin(axis(t),hilt(t),.006,.053,B)
    for z,t,w in [(heel,0,.027),(.078,1,.02)]:
        r=girth(t)+.004
        q.part(m,'cap = cyl(1,1,segs=16) | bevel("all",.12)',D if k in [1,4] else B,
               lambda x,y,v:(axis(t)+r*x,.79*r*y,z+w*v))
    r=[.061,.052,.059,.079,.055][k]
    m.loft([(.098+z,0,0,r*s,r*s*.8) for z,s in [(-.009,.75),(-.005,1),(.005,1),(.01,.86)]],B,24)
    # Actual collar, also covers the blade's insertion point.
    g.bar([(.104,0,0,.034,.017),(.12,0,0,.034,.016),(.148,0,0,.032,.015)],D if k!=1 else S)
    # Distinct envelopes. Edge and back are interpolated separately.
    profiles=[
      # Mass migrates into a broken, heat-fractured striking tip.
      [(0,-.029,.029),(.28,-.028,.023),(.59,-.035,.045),(.75,-.041,.07),(.85,-.035,.092),(.93,-.011,.096),(1,.093,.094)],
      # The absent spine opens into a long negative space.
      [(0,-.029,.028),(.18,-.033,.038),(.46,-.036,.036),(.79,-.014,.05),(.935,.01,.069),(1,.075,.076)],
      # Rescue: the last centimetres of the cutting line roll up into
      # a blunt shoe. A bandage can be lifted without piercing the skin.
      [(0,-.031,.030),(.14,-.026,.025),(.48,-.034,.032),(.72,-.018,.053),(.88,.004,.074),(.94,.014,.081),(.97,.012,.082),(.99,.019,.072),(1,.041,.042)],
      # A thick scabbard back returns over the fingers as the guard.
      [(0,-.034,.037),(.12,-.041,.046),(.46,-.046,.036),(.74,-.03,.046),(.935,.006,.066),(1,.059,.06)],
      # A shallow arch, stiff triangular back and a fine, offset probe point.
      [(0,-.027,.027),(.19,-.028,.024),(.55,-.016,.032),(.82,.004,.048),(.945,.024,.058),(1,.063,.064)]]
    # Monotone cubic rails avoid the facet breaks of a piecewise linear blade.
    stations,cutting,back=zip(*profiles[k])
    rails=PchipInterpolator(stations,list(zip(cutting,back)))
    def envelope(t):
        l,r=rails(t)
        return float(l),float(max(l+.0003,r))
    length=[.91,.98,.82,.865,1.09][k]
    def z(t):return .118+t*length
    def depth(t):return [.014,.009,.018,.016,.011][k]*(1-.45*t)*max(.015,min(1,(1-t)*14))
    def strip(low,high,section,mats,steps=100):
        rows=[]
        for j in range(steps+1):
            t=j/steps
            x,y=envelope(t)
            l=x+(y-x)*low(t);r=x+(y-x)*high(t)
            rows.append((z(t),(r+l)*.5,0,(r-l)*.5,depth(t)))
        g.section(rows,section,mats)
    # Polished single cutting bevel, forged flats and a short secondary bevel.
    side=[(-1,0),(-.42,.77),(.36,1),(.89,.93),(1,.62)]
    face=side+[(1,-.62)]+[(x,-y) for x,y in side[-2:0:-1]]
    def gap(t):return max(0,min(1,(t-.05)*6,(.86-t)*5))
    base=[B,S,S,B,S][k]
    strip(lambda t:0,lambda t:1-.52*gap(t) if k==1 else 1,face,[E,S,base,S,base,S,base,S,E])
    if k==1:
        strip(lambda t:1-.19*gap(t),lambda t:1,g.flat,[I,S,S,S])
    if k==3:
        strip(lambda t:.51,lambda t:1.015,g.flat,[B,D,B,B])
        # A single continuous knuckle bow anchored at both ends.
        g.bar([(heel,-.009,0,.02,.019),(-.137,-.047,0,.021,.019),(-.092,-.075,0,.013,.015),(.05,-.085,0,.011,.014),(.095,-.068,0,.015,.018),(.118,-.017,0,.018,.017)],B,S)
    if k==2:
        # Single smooth folded lip where the cutting bevel ends.
        rows=[]
        for j in range(25):
            t=.922+j*.078/24
            x,y=envelope(t)
            w=.0065*sin(pi*j/24)**.55+.0003
            rows.append((z(t),x+w*.42,0,w,w*.88))
        m.loft(rows,S,10)
    if k==0:
        # One branching fault in the blackened back, thinning toward the edge.
        for h in [-1,1]:
            for fault in [
              [(.39,.99),(.46,.72),(.51,.77),(.54,.63),(.59,.68),(.65,.48),(.68,.5),(.702,.37),(.737,.42),(.76,.28),(.795,.23),(.8,.09)],
              [(.59,.68),(.6,.79),(.636,.85),(.65,1)],
              [(.702,.37),(.74,.61),(.78,.68),(.81,.82),(.86,.77),(.895,.99)],
              [(.78,.68),(.80,.55),(.844,.46)]]:
                line=[]
                for t,u in fault:
                    x,y=envelope(t)
                    d=depth(t)*min(1,.79+u*.42)
                    line.append((x+(y-x)*u,d,z(t),.0005+.002*sin(pi*(t-.39)/.51)))
                q.stroke(line,R,h)
    if k==4:
        # The sight is a machined channel recessed into the flat.
        strip(lambda t:.61,lambda t:.67,g.flat,[R,B,B,B])
if __name__=='__main__':
    for k in range(5):a.run(k,forge)
