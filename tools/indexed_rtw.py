"""Weld RTW meshes without smoothing material seams."""
import json, struct

def indexed(blob):
    """Weld matching attributes only, preserving hard edges and material seams."""
    start=(struct.unpack_from('<I',blob)[0]+7)&~3
    header=json.loads(blob[4:start].rstrip(b'\0'))
    arrays=[]
    for step in [6,6,6,3,3,1]:
        arrays.append([blob[start+i*step:start+(i+1)*step] for i in range(header['nv'])])
        start=(start+step*header['nv']+3)&~3
    table={}
    indices=[table.setdefault(row,len(table)) for row in zip(*arrays)]
    header['nv']=len(table)
    pad=lambda x:x+bytes(-len(x)%4)
    h=json.dumps(header,separators=(',',':')).encode()
    return (pad(struct.pack('<I',len(h))+h)+b''.join(pad(b''.join(col)) for col in zip(*table))+
            struct.pack(f'<{len(indices)}H',*indices))
