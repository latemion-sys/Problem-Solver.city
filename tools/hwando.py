"""Single-edged Korean sabres. The openwork is completed by the in-game smith."""
from math import sin,cos,pi,tau
import atelier as a
from atelier import g,q,path,bud,S,E,D,G,R,B,I,L

def forge(k):
    m=a.m
    # Rounded back, recessed blood groove, long single bevel and swept point.
    sweep=[.179,.115,.205,.105,.145][k]
    def centre(t):return sweep*t*t-.013*t
    def width(t):return [.050,.042,.046,.055,.037][k]*(1-.28*t+.12*sin(t*7))*(min(1,(1-t)*7)**.8)
    rings=[]
    for j in range(97):
        t=j/96;w=width(t)
        rings.append((.108+t*1.02,centre(t)+.027*max(0,7*t-6),0,w,.012*min(1,10*(1-t))))
    side=[(-1,0),(-.37,.8),(.19,1),(.27,.74),(.53,.74),(.62,1),(.92,.96),(1,.65)]
    g.section(rings,side+[(1,-.65)]+[(u,-v) for u,v in side[-2:0:-1]],
      [E,S,G,B,G,S,E,S,E,S,G,B,G,S,E])
    # Inlaid chase running along the steel.
    def line(t):
        u=.036+.81*t
        x=centre(u)+width(u)*(-.13+.22*sin((k+2)*tau*t))
        return (x,.011,.108+1.02*u,.00165*sin(pi*t)**.45)
    path(line,116,G)
    for j in range(5+k*2):
        t=(j+.5)/(5+k*2)*.8
        x,y,z,r=line(t)
        for h in (-1,1):
            g.leaf((x,z),(x+.011*h,z+.024),.0028,.0015,G,h*y,.002*h)
    # Lacquer, braided silk and pierced bronze collars.
    m.band(-.164,.105,.026,.022,[B,L,R,B,B][k],sides=16)
    for j in range(12):
        for h in (-1,1):
            path(lambda t:(.026*cos(pi*t),.023*sin(pi*t),-.149+.019*j+h*.014*(t-.5),.0032),12,L if k in (0,2) else B)
    for z in [-.164,.073,.109,.145]:
        g.ferrule(z,.036 if z<.09 else .05,.021,D)
        for h in (-1,1):g.ferrule(z+h*.01,.037 if z<.09 else .051,.004,G)
    g.hoop(0,-.204,.034,.008,.012,G)
    g.hoop(0,-.204,.025,.002,.01,D)
    # Lobed disc guard. Five different open silhouettes.
    for h in (-1,1):
        n=[3,5,4,7,2][k]
        for j in range(n):
            u=(j+.5)/n
            x=h*(.016+.088*u)
            z=.091+.018*sin(pi*u)
            g.hoop(x,z,.057/n+.007,.005,.017,G,16)
        g.leaf((0,.083),(.113*h,.092),.019,.034,D,0,.011*h)
        bud(.109*h,.003,.091,.012,G)
    # Five different blade roots: falcon, plum, cresting surf, bamboo, compass.
    if k==0:
        for j in range(7):
            z=.123+j*.023
            g.leaf((.006,z),(.135-.012*j,z+.091),.019,.017,D,0,-.018)
            path(lambda t:(.008+t*(.127-.012*j)-.013*sin(t*pi),.015,z+.091*t,.003*sin(pi*t)),14,G)
        for j in range(4):
            g.leaf((0,.132+j*.024),(-.081+j*.009,.17+j*.024),.012,.016,R,0,.01)
    if k==1:
        path(lambda t:(.012+.048*sin(9*t),.016,.11+.36*t,.006*(1-t)),42,D)
        for x,z,r in [(.045,.169,.047),(-.032,.293,.037),(.041,.409,.024),(-.057,.221,.017)]:
            for j in range(5):
                u=j*tau/5
                for h in [-1,1]:
                    g.leaf((x,z),(x+r*cos(u),z+r*sin(u)),r*.38,r*.17,I,h*.018,.004)
            bud(x,.023,z,r*.24,G)
    if k==2:
        for j in range(4):
            r=.064-j*.009;z=.17+j*.079
            for w,y,mat in [(.011,.012,R),(.003,.022,I)]:
                path(lambda t:(.031+(r*(1-.9*t))*cos(8*t-2),y,z+r*(1-.9*t)*sin(8*t-2),w*(1-t*.75)),48,mat)
            g.leaf((-.042,z-.055),(.032,z+.009),.023,.019,R,0,.021)
    if k==3:
        for j in range(4):
            z=.165+j*.076
            g.bar([(z-.045,.021,0,.014,.016),(z,.023,0,.011,.015),(z+.032,.023,0,.015,.016)],R,G)
            g.bar([(z+.029,.023,0,.017,.017),(z+.034,.023,0,.017,.017)],G)
            for h in (-1,1):
                g.leaf((.022,z),(.022+h*(.082-j*.012),z+.089),.013,.012,D,0,h*.016)
                g.leaf((.022,z),(.022+h*(.082-j*.012),z+.089),.003,.003,G,.012,h*.016)
    if k==4:
        for x,z,r in [(0,.171,.069),(.054,.248,.023),(.024,.315,.014)]:
            for size,w,mat in [(1,.006,G),(.82,.008,B),(.62,.003,G)]:g.hoop(x,z,r*size,w,.018,mat,36)
            for j in range(8):
                u=tau*j/8
                d=r*(1 if j%2==0 else .53)
                for h in (-1,1):g.leaf((x,z),(x+d*sin(u),z+d*cos(u)),.12*r,.006,I,h*.02)
            bud(x,.021,z,r*.18,R)
        for j in range(26):
            t=.25+.55*j/26
            x=centre(t);z=.108+t*1.02
            g.relief([(x+.021,z),(x+(.005 if j%5==0 else .013),z)],.0016,.012,G)

if __name__=="__main__":
    for k in range(5):a.run(k,forge)
