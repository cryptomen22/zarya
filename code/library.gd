extends Node
var models={}
var beasts={}
var tracks={}
var sounds={}
var ambient={}
var white=StandardMaterial3D.new()
var colors={}
var pose
var avatar
var limbs={}
var paint=[0,0,0,0,0,0]
const PALETTES=[
 ["ee512a","b34136","31afa8","628cef","957cd3","f1e6ce","34405d"],
 ["ffb843","e7bd58","314255","c85c90","50b690","7d55a5","ebe2c9"],
 ["306b78","465087","809246","b7474d","87568b","ede1b9","423642"],
 ["fff6ac","ffd868","ff805f","9ccaef","d5a1ff","edffbf"],
 ["543841","20283a","834936","434854","765269"]]
var volume=0.78
func _ready():
	white.vertex_color_use_as_albedo=true
	white.vertex_color_is_srgb=true
	white.roughness=0.95
	white.cull_mode=BaseMaterial3D.CULL_DISABLED
	var bank=preload("res://art/valley.glb").instantiate()
	for n in bank.find_children("*","MeshInstance3D"):
		n.material_override=white
		models[str(n.name)]=n.mesh
	avatar=Node3D.new()
	var traveler=bank.get_node("Traveler")
	traveler.owner=null
	for item in traveler.find_children("*","",true,false): item.owner=null
	traveler.reparent(avatar,false)
	pose=bank.get_node("AnimationPlayer")
	pose.owner=null
	pose.reparent(avatar,false)
	for key in pose.get_animation_list():
		var anim=pose.get_animation(key)
		if key in ["Idle","Walk","Run"]: anim.loop_mode=Animation.LOOP_LINEAR
	bank.free()
	for n in avatar.find_children("*","MeshInstance3D",true,false):
		limbs[str(n.name)]=n
	var monsters=preload("res://art/hunts.glb").instantiate()
	for n in monsters.get_children():
		for item in n.get_children(): item.material_override=white
		beasts[str(n.name)]=n
	monsters.visible=false
	add_child(monsters)
	for i in 16:
		var ch=AudioStreamPlayer.new()
		add_child(ch)
		tracks[i]=ch

func prop(id,parent,pos=Vector3.ZERO,yaw=0.,size=1.):
	var n=MeshInstance3D.new()
	n.mesh=models[id]
	n.material_override=white
	n.position=pos
	n.rotation.y=yaw
	n.scale=Vector3.ONE*size
	parent.add_child(n)
	return n

func solid(parent,mesh,color,pos,scale3):
	var n=MeshInstance3D.new()
	n.mesh=mesh
	if not colors.has(color):
		var mat=StandardMaterial3D.new()
		mat.albedo_color=Color(color)
		mat.roughness=1
		colors[color]=mat
	n.material_override=colors[color]
	n.position=pos
	n.scale=scale3
	parent.add_child(n)
	return n

func style(look):
	paint=look.duplicate()
	for key in limbs:
		var arrays=models[key].surface_get_arrays(0)
		var cc=arrays[Mesh.ARRAY_COLOR]
		for idx in cc.size():
			var c=cc[idx].srgb_to_linear()
			var group=-1
			if key.begins_with("Foot") or key.begins_with("Knee"): group=4
			elif key=="Hood" and c.r>.68 and c.g>.65 and c.b>.2: group=3
			elif c.r>.55 and c.g>.3 and c.b<.14: group=1
			elif c.r>.42 and c.g<.3 and c.b<.1: group=0
			elif c.g>.35 and c.b>.26 and c.r<.12: group=1
			elif c.b>c.r*1.6 and c.g<.26 and key!="Hood": group=2
			if group>=0:
				cc[idx]=Color(PALETTES[group][int(paint[group])]).darkened(clampf(.22-.23*c.v,0,.22))
		arrays[Mesh.ARRAY_COLOR]=cc
		var mesh=ArrayMesh.new()
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
		limbs[key].mesh=mesh
	var hood=limbs.Hood
	for x in hood.get_children(): x.queue_free()
	if paint[5]==1:
		for d in [-1,1]:
			var ear=solid(hood,SphereMesh.new(),"573d35",Vector3(d*.265,.45,.1),Vector3(.23,.26,.18))
			ear.rotation.z=-d*.38
	elif paint[5]==2:
		for i in 3:
			solid(hood,SphereMesh.new(),["54d4b4","ffc549","ff5842"][i],Vector3(-.3-i*.06,.48-i*.055,.1),Vector3(.105,.35,.1)).rotation.z=.38+i*.28

func sound(key,gain=1.,pitch=1.):
	if volume<=0 or not key: return
	if not sounds.has(key):
		var path="res://audio/"+key+".wav"
		if not ResourceLoader.exists(path): return
		sounds[key]=load(path)
	for ch in tracks.values():
		if ch.playing: continue
		ch.stream=sounds[key]
		ch.pitch_scale=pitch*randf_range(.94,1.06)
		ch.volume_db=linear_to_db(volume*gain)
		ch.play()
		return

func loop(key,gain):
	if not ambient.has(key):
		var ch=AudioStreamPlayer.new()
		ch.stream=load("res://audio/"+key+".wav")
		ch.stream.loop_mode=AudioStreamWAV.LOOP_FORWARD
		ch.stream.loop_end=ch.stream.get_length()*ch.stream.mix_rate
		add_child(ch)
		ambient[key]=ch
	var audio=ambient[key]
	audio.volume_db=linear_to_db(max(.0001,gain*volume))
	if gain>0 and volume>0:
		if not audio.playing: audio.play()
	else: audio.stop()
