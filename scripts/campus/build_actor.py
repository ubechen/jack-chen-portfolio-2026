"""Blender 4.5: weld authored surfaces and bake the local rig into a single skin."""
import bpy
import bmesh
import json
import base64
from pathlib import Path
from mathutils import Vector

out = Path.cwd() / "previews.local/campus"
data = json.loads((out / "sculpt.json").read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
def space(v):
    return (v[0],-v[2],v[1])

def activate(obj):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj

def weld(obj, solid=False):
    bm=bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.000012)
    if solid:
        bmesh.ops.holes_fill(bm,edges=[e for e in bm.edges if e.is_boundary],sides=0)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(obj.data)
    bm.free()

arm=bpy.data.armatures.new('Campus')
rig=bpy.data.objects.new('DesignerToy',arm)
scene.collection.objects.link(rig)
activate(rig)
bpy.ops.object.mode_set(mode='EDIT')
for name,info in data['bones'].items():
    b=arm.edit_bones.new(name.replace(' ','_'))
    b.head=space(info['origin'])
    b.tail=b.head+Vector((0,0,.095))
    if info['parent']:
        b.parent=arm.edit_bones[info['parent'].replace(' ','_')]
bpy.ops.object.mode_set(mode='OBJECT')

mats={}
for name,info in data['materials'].items():
    m=mats[name]=bpy.data.materials.new(name)
    m.use_nodes=True
    nodes=m.node_tree.nodes
    p=nodes.get("Principled BSDF")
    p.inputs['Base Color'].default_value=(*info['color'],1)
    p.inputs['Roughness'].default_value=info['roughness']
    p.inputs['Metallic'].default_value=info['metal']
    if 'img' in info:
        file=out/(name+'.png')
        file.write_bytes(base64.b64decode(info['img'].split(',')[1]))
        tex=nodes.new("ShaderNodeTexImage")
        tex.image=bpy.data.images.load(str(file))
        tex.image.pack()
        m.node_tree.links.new(tex.outputs[0],p.inputs[0])

meshes=[]
hair=[]
for row in data['meshes']:
    a=row['xyz']
    points=[space(a[i:i+3]) for i in range(0,len(a),3)]
    tri=row['tri'] or list(range(len(points)))
    mesh=bpy.data.meshes.new(row['material'])
    mesh.from_pydata(points,[],[tri[i:i+3] for i in range(0,len(tri),3)])
    obj=bpy.data.objects.new(row['material'],mesh)
    scene.collection.objects.link(obj)
    mesh.materials.append(mats[row['material']])
    if 'img' in data['materials'][row['material']]:
        uv=mesh.uv_layers.new(name="Fabric")
        for i,loop in enumerate(mesh.loops):
            j=loop.vertex_index*2
            uv.data[i].uv=row['uv'][j:j+2]
    if 'colors' in row:
        attr=mesh.color_attributes.new(name='Blush',type='FLOAT_COLOR',domain='POINT')
        for i,c in enumerate(attr.data):
            c.color=(*row['colors'][i*3:i*3+3],1)
    if row['material']=='hair' and row['parent']=='neck':
        # The first 144 triangles are the two eyebrows. Keep their crisp profile.
        if not hair:
            brow=obj.copy()
            brow.data=mesh.copy()
            scene.collection.objects.link(brow)
            for part,is_brow in [(brow,True),(obj,False)]:
                bm=bmesh.new()
                bm.from_mesh(part.data)
                bmesh.ops.delete(bm,geom=[v for v in bm.verts if (v.index<864)!=is_brow],context='VERTS')
                bm.to_mesh(part.data)
                bm.free()
            weld(brow)
            brow.vertex_groups.new(name='neck').add(list(range(len(brow.data.vertices))),1,'REPLACE')
            meshes.append(brow)
        weld(obj,True)
        hair.append(obj)
        continue
    for i,n in enumerate(row.get('weights',[row['parent']])):
        vg=obj.vertex_groups.new(name=n.replace(' ','_'))
        if 'skin' in row:
            for j,val in enumerate(row['skin'][i::4]):
                if val>0: vg.add([j],val,'REPLACE')
        else:
            vg.add(list(range(len(points))),1,'REPLACE')
    weld(obj, row['material']=='cheeks')
    if row['material']=='cheeks':
        activate(obj)
        smooth=obj.modifiers.new('Soft jaw','SUBSURF')
        smooth.levels=1
        bpy.ops.object.modifier_apply(modifier=smooth.name)
    meshes.append(obj)

# Unite intersecting forelocks, close the underside and round transition ridges.
cap=hair[0]
activate(cap)
for piece in hair:piece.select_set(True)
bpy.ops.object.join()
cap.data.remesh_voxel_size=.005
bpy.ops.object.voxel_remesh()
for kind in ('SMOOTH','DECIMATE'):
    mod=cap.modifiers.new(kind,kind)
    if kind=='SMOOTH':
        mod.factor=.77
        mod.iterations=9
    else:
        mod.ratio=min(1.,4600/len(cap.data.polygons))
    bpy.ops.object.modifier_apply(modifier=mod.name)
cap.vertex_groups.new(name='neck').add(list(range(len(cap.data.vertices))),1,'REPLACE')
meshes.append(cap)
activate(meshes[0])
for piece in meshes:piece.select_set(True)
bpy.ops.object.join()
toy=meshes[0]
toy.name='Jack-sculpt'
bpy.ops.object.shade_smooth()
bpy.ops.object.material_slot_remove_unused()
mod=toy.modifiers.new('Campus skin','ARMATURE')
mod.object=rig
toy.parent=rig
print('Campus:',len(arm.bones),'bones',len(toy.data.vertices),'vertices',len(toy.data.polygons),'faces')
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Jack.blend'))
bpy.ops.export_scene.gltf(filepath=str(Path.cwd()/'public/campus/jack.glb'),export_format='GLB',
    export_animations=False,export_skins=True,export_yup=True,export_vertex_color='ACTIVE',
    export_all_vertex_colors=False,export_force_sampling=False)
