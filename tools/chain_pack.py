"""Convert named Oath Blender meshes after gltfpack -kn -sa -si 0.058."""
import json,sys,struct,numpy as np
from PIL import Image
from pathlib import Path
b=Path(sys.argv[1]).read_bytes()
end=20+int.from_bytes(b[12:16],"little")
j=json.loads(b[20:end])
def read(i,n):
 a=j['accessors'][i];v=j['bufferViews'][a['bufferView']]
 dt={5123:'<u2',5120:'i1'}[a['componentType']]
 return np.ndarray((a['count'],n),dtype=dt,buffer=b,offset=end+8+v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',2),np.dtype(dt).itemsize)).astype(float)
verts=[];norm=[];mat=[];idx=[];groups=[]
M=np.array([[-.822,0,.57],[0,1,0],[-.57,0,-.822]])
for parent in j['nodes']:
 if 'children' not in parent:continue
 name=parent['name'].split('.')[0]
 node=j['nodes'][parent['children'][0]]
 p=j['meshes'][node['mesh']]['primitives'][0]
 a=p['attributes']
 xyz=read(a['POSITION'],3)*node['scale']+node['translation']+parent['translation']
 xyz=((xyz-[.093,0,-.383])@M.T+[0,0,.524])*.00076*1000
 N=read(a['NORMAL'],3)@M.T
 faces=read(p['indices'],1).flatten()
 groups.append([name,len(verts),len(xyz),len(idx),len(faces)])
 idx.extend(faces+len(verts));verts.extend(xyz);norm.extend(N)
 mt={'iron':71,'gold':62,'dark':74,'wood':74,'red':97,'edge':72,'steel':98,'hide':99}[j['materials'][p['material']]['name']]
 mat.extend([mt]*len(xyz))
v=np.array(verts);lo=v.min(0);hi=v.max(0);n=len(v)
head=json.dumps(dict(relic='bloom_chain',bb=[lo.tolist(),hi.tolist()],nv=n,nt=len(idx)//3,sl=0,sw=0,groups=groups),separators=(',',':')).encode()
pad=lambda s:s+bytes(-len(s)%4)
data=pad(struct.pack('<I',len(head))+head)+pad(np.rint((v-lo)/(hi-lo)*65534-32767).astype('<i2').tobytes())+bytes(12*n)+pad(np.rint(norm).astype('i1').tobytes())*2+pad(bytes(mat))+np.array(idx,dtype='<u2').tobytes()
h=(len(data)+1535)//1536
Image.frombytes('RGB',(512,h),data.ljust(h*1536,b'\0')).save('public/spr/m/chain-life1.png')
print(len(data),h,lo,hi)
for k,i,l,*_ in groups:
 if k in ['Link00','Link34','Weight','Crescent','Mask','Swivel','Clasp']:print(k,v[i:i+l].mean(0))
