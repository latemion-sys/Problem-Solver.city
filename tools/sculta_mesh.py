"""Import triangles from Sculta 0.4.7 into an RTW Mesh. Set SCULTA to override the CLI path."""
import os, shutil, struct, subprocess, tempfile
from pathlib import Path
from functools import lru_cache

@lru_cache(None)
def triangles(pipe):
    cli = os.getenv('SCULTA') or shutil.which('sculta') or '/workspace/bin/sculta'
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp)/'shape.stl'
        subprocess.run([cli,'eval','--no-fs','-o',str(path),'-'],input=pipe,text=True,check=True)
        data=path.read_bytes()
    n,=struct.unpack_from('<I',data,80)
    if not n or len(data)!=84+50*n: raise ValueError('Expected binary STL')
    return [struct.unpack_from('<9f',data,96+i*50) for i in range(n)]

def part(mesh,pipe,material,transform):
    for t in triangles(pipe):
        mesh.face(*(transform(*t[i:i+3]) for i in (0,3,6)),material)
