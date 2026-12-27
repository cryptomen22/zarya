"""blender -b --factory-startup -P tools/sculpt.py"""
from pathlib import Path
import json, math, bpy
from mathutils import Vector

base = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
def xyz(a):
    return Vector((a[0], -a[2], a[1]))

def make_joint(parent, part):
    verts, faces, colors = [], [], []
    def tri(color,a,b,c):
        if (b-a).cross(c-a).length_squared < 1e-16:
            return
        faces.append((len(verts),len(verts)+1,len(verts)+2))
        verts.extend((a,b,c))
        colors.append(tuple(((color>>k)&255)/255 for k in (16,8,0))+(1,))
    def rod(color,a,b,r,end=None,n=6):
        if end is None: end=r
        a,b=xyz(a),xyz(b)
        axis=(b-a).normalized()
        u=Vector((1,0,0) if abs(axis.z)>.9 else (0,0,1)).cross(axis).normalized()
        v=axis.cross(u)
        for j in range(n+1):
            theta=j*math.tau/n
            radial=u*math.cos(theta)+v*math.sin(theta)
            p,q=a+radial*r,b+radial*end
            if j:
                tri(color,prev,p,tip)
                tri(color,a,p,prev)
                tri(color,tip,p,q)
                tri(color,b,tip,q)
            prev,tip=p,q
    def gem(color,x,y,z,w,h=None,d=None):
        center=xyz([x,y,z])
        up=Vector((0,0,h or w))
        for j in range(8):
            theta=j*math.tau/7
            q=center+Vector((w*math.cos(theta),-(d or w)*math.sin(theta),0))
            if j:
                tri(color,center+up,q,last)
                tri(color,center-up,last,q)
            last=q
    for op,*args in part['ops']:
        if op=='gem': gem(*args)
        elif op=='rod': rod(*args)
        else: tri(args[0],*map(xyz,args[1:]))
    mesh=bpy.data.meshes.new(parent.name+'_'+part['name'])
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    col=mesh.color_attributes.new(name="Paint",type="BYTE_COLOR",domain="CORNER")
    for face,color in zip(mesh.polygons,colors):
        for index in face.loop_indices:
            col.data[index].color_srgb=color
    ob=bpy.data.objects.new(mesh.name,mesh)
    scene.collection.objects.link(ob)
    ob.parent=parent
    ob.location=xyz([part[k] for k in 'xyz'])
    ob.data.materials.append(paint)
paint=bpy.data.materials.new("Hunt")
paint.use_nodes=True
nodes=paint.node_tree.nodes
colors=nodes.new("ShaderNodeVertexColor")
colors.layer_name="Paint"
paint.node_tree.links.new(colors.outputs[0],nodes.get('Principled BSDF').inputs["Base Color"])
for kind,parts in json.loads((base/'tools/joints.json').read_text()).items():
    root=bpy.data.objects.new(kind,None)
    scene.collection.objects.link(root)
    for joint in parts: make_joint(root,joint)
bpy.ops.export_scene.gltf(filepath=str(base/'art/hunts.glb'),export_format='GLB',export_yup=True,export_vertex_color='ACTIVE',export_animations=False)

# Arrange a separate editing copy after exporting origin-centred rigs.
for index,rig in enumerate(o for o in scene.objects if o.parent is None):
    rig.location = ((index % 4) * 8, (index // 4) * 8, 0)
bpy.ops.wm.save_as_mainfile(filepath=str(base/'tools/hunts.blend'),compress=True)
