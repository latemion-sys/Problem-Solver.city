"""Blender MCP pass for preview bloom meshes. Keep sharp blade boundaries."""
import bpy, bmesh, json, os, math
from pathlib import Path
folder=Path(os.environ["BLOOM_DIR"])
for source in folder.glob("*.json"):
    vertices,materials=json.loads(source.read_text())
    mesh=bpy.data.meshes.new(source.stem)
    mesh.from_pydata(vertices,[],[(i,i+1,i+2) for i in range(0,len(vertices),3)])
    mesh.polygons.foreach_set("material_index",materials)
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.000005)
    bm.normal_update()
    for face in bm.faces:
        face.smooth=True
    for edge in bm.edges:
        edge.smooth=(edge.is_manifold and edge.calc_face_angle() < math.radians(36)
                     and len({f.material_index for f in edge.link_faces})==1)
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    mesh.calc_loop_triangles()
    coords=[];normals=[];ids=[]
    for tri in mesh.loop_triangles:
        for loop in tri.loops:
            coords.append(tuple(mesh.vertices[mesh.loops[loop].vertex_index].co))
            normals.append(tuple(mesh.corner_normals[loop].vector))
            ids.append(tri.material_index)
    assert set(ids)==set(materials) and len(coords)<65536
    source.with_suffix('.finished').write_text(json.dumps([coords,normals,ids]))
    print(source.stem,len(coords)//3)
