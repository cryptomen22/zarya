extends Node3D

const TILE=24
const SEA=-1.4
const TREES=["Oak","Maple","Fir","Spruce","Frost"]
const SETTLEMENTS=[
 ["village",52,40],["ruins",-55,47],["cave",28,-5],["village",-145,-80],
 ["dungeon",110,-107],["village",-38,-241],["ruins",83,244],["village",102,486]]
var g
var noise=FastNoiseLite.new()
var land_mat=StandardMaterial3D.new()
var tiles={}
var objects={}
var nearby=[]
var pending=[]
var center=Vector2i(99999,99999)
var radius=3
var winter=false
var water
var sun
var sky
var env
var camp_light
var fire_bits=[]
var falling=[]
var rain
var rng=RandomNumberGenerator.new()
var fx=0.
var last_distance=-1
var last_close=Vector2.INF

func setup(game):
	g=game
	noise.frequency=.019
	noise.fractal_octaves=3
	land_mat.vertex_color_use_as_albedo=true
	land_mat.vertex_color_is_srgb=true
	land_mat.roughness=1
	land_mat.cull_mode=BaseMaterial3D.CULL_DISABLED
	var world=WorldEnvironment.new()
	add_child(world)
	env=Environment.new()
	world.environment=env
	env.background_mode=Environment.BG_SKY
	env.sky=Sky.new()
	sky=ShaderMaterial.new()
	sky.shader=preload("res://art/sky.gdshader")
	env.sky.sky_material=sky
	env.sky.radiance_size=Sky.RADIANCE_SIZE_32
	env.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
	env.reflected_light_source=Environment.REFLECTION_SOURCE_DISABLED
	env.fog_enabled=true
	env.fog_mode=Environment.FOG_MODE_DEPTH
	env.fog_depth_curve=1.65
	env.fog_sky_affect=.12
	sun=DirectionalLight3D.new()
	add_child(sun)
	sun.directional_shadow_max_distance=40
	sun.directional_shadow_mode=DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
	sun.shadow_blur=1
	sun.shadow_bias=.08
	water=MeshInstance3D.new()
	water.mesh=PlaneMesh.new()
	water.mesh.size=Vector2(430,430)
	water.material_override=ShaderMaterial.new()
	water.material_override.shader=preload("res://art/water.gdshader")
	water.cast_shadow=0
	add_child(water)
	camp_light=OmniLight3D.new()
	camp_light.light_color=Color("ff9844")
	camp_light.omni_range=8
	add_child(camp_light)
	rain=GPUParticles3D.new()
	rain.amount=460
	rain.lifetime=1.25
	rain.visibility_aabb=AABB(Vector3(-10,-15,-10),Vector3(20,26,20))
	rain.cast_shadow=0
	rain.draw_pass_1=BoxMesh.new()
	rain.draw_pass_1.size=Vector3(.014,.38,.014)
	var pm=ParticleProcessMaterial.new()
	pm.emission_shape=ParticleProcessMaterial.EMISSION_SHAPE_BOX
	pm.emission_box_extents=Vector3(9,1,9)
	pm.gravity=Vector3(1,-17,0)
	pm.color=Color("bacad4")
	rain.process_material=pm
	add_child(rain)

func ground(x,z):
	if x*x+z*z<81: return 0.
	var h=noise.get_noise_2d(x,z)*5.4+1.3*sin(.094*x+.12*z)
	h+=max(0.,-z-94.)*.061+max(0.,abs(x)-110.)*.013
	h+=max(0.,-z-100.)*.015*noise.get_noise_2d(x*.32,z*.32)
	var lake=Vector2((x+4.)/32.,(z+43.)/27.).length()
	var south=Vector2((x-50.)/60.,(z-388.)/39.).length()
	var river=abs(x-144.-13*sin(z*.036)*smoothstep(12.,58.,abs(z)))
	h=lerpf(-5.,h,smoothstep(.7,1.14,min(lake,south)))
	h=lerpf(-4.5,h,smoothstep(5.,13.,river))
	for site in g.db.places:
		if abs(x-site.x)>26 or abs(z-site.z)>26: continue
		h=lerpf(site.y,h,smoothstep(9.,24.,Vector2(x-site.x,z-site.z).length()))
	for place in SETTLEMENTS:
		if abs(x-place[1])<21 and abs(z-place[2])<21:
			h=lerpf(max(0.,-place[2]-94.)*.061,h,smoothstep(12.,21.,Vector2(x-place[1],z-place[2]).length()))
	return h

func floor_at(p):
	if abs(p.x-144)<12.1 and abs(p.z)<1.46: return .73
	var y=ground(p.x,p.z)
	return max(SEA,y) if winter else y

func id_for(x,z):
	return Vector2i(floori(x/TILE),floori(z/TILE))

func reset():
	center=Vector2i(99999,99999)
	for t in tiles.values(): t.queue_free()
	for node in objects.values(): node.node.queue_free()
	for f in falling: f.node.queue_free()
	falling.clear()
	objects.clear()
	tiles.clear()
	nearby.clear()
	pending.clear()
	fire_bits.clear()
	last_close=Vector2.INF
	noise.seed=int(g.state.seed)
	winter=g.season()==3
	rain.draw_pass_1.size=Vector3(.065,.065,.065) if winter else Vector3(.014,.38,.014)
	configure()
	for piece in [
		["Tent",3.85,-1.5,-.76],["Fire",1,1.72,0],["Fir",-5.7,-.6,0],
		["Spruce",-6.6,-6,0],["Maple",8.2,-4.,0],["Oak",-8.7,4,0],
		["Fir",7.9,-2,1],["Stone",5.4,3.6,0],["Berry",-2.7,2.8,0],
		["Ore",16.,-4.,0],["Vein",16.,-7.,0],["Stone",-3.9,4.6,.2],
		["Spruce",-9.,-10.,0],["Maple",10,9,0],["Bridge",144,0,0]]:
		spawn(piece[0],piece[1],piece[2],piece[3])
	for site in g.db.places:
		if site.id!="camp":
			spawn("Beacon",site.x,site.z)
			spawn("Chest",site.x+2,site.z+.7,0,"loot/"+site.id)
	for item in SETTLEMENTS:
		var x=item[1]
		var z=item[2]
		if item[0]=="village":
			for part in [["Cabin",-6,-4],["Mill",6,-4],["Well",0,2],["LampPost",-4,2],["Trader",3,1],["Smith",-4,-1],["Bench",-2,-1],["Furnace",-6,1],["Plot",7,4]]:
				spawn(part[0],x+part[1],z+part[2])
		else:
			for i in [-1,1]:
				for j in [-1,1]: spawn("Pillar",x+i*4,z+j*5)
			if item[0]=="ruins": spawn("Keep",x-7,z)
			else:
				for j in range(-8,9,4):
					spawn("MineArch",x,z+j)
					for side in [-1,1]: spawn("Stone",x+side*4,z+j,0,"",3.2)
			spawn("Chest",x,z-3)
			spawn("Vein",x+2,z+1)
	for key in g.state.built:
		var p=g.state.built[key]
		spawn(p.type,p.x,p.z,p.yaw,key)
	sync(g.hero.position,true)

func configure():
	var c=g.config
	if c.distance!=last_distance:
		radius=clampi(ceili(float(c.distance)/24),2,6)
		last_distance=c.distance
		center=Vector2i(99999,99999)
		for o in objects.values(): o.node.visibility_range_end=c.distance+10
	sun.shadow_enabled=c.shadows>0
	sun.directional_shadow_max_distance=[0,22,40,68][int(c.shadows)]
	env.fog_depth_begin=c.distance*.22
	env.fog_depth_end=c.distance*1.1
	sky.set_shader_parameter("clouds",c.clouds*.45)
	water.material_override.set_shader_parameter("detail",float(c.water))

func fire(node):
	var mat=StandardMaterial3D.new()
	mat.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.albedo_color=Color("ffb72b")
	for i in 5:
		var flame=MeshInstance3D.new()
		flame.mesh=PrismMesh.new()
		flame.material_override=mat
		flame.cast_shadow=0
		node.add_child(flame)
		flame.position=Vector3(sin(i*3.1)*.25,.7,cos(i*2.)*.19)
		fire_bits.append(flame)

func spawn(kind,x,z,yaw=0.,key="",size=1.,root=null):
	if key=="": key="%s/%.2f/%.2f"%[kind,x,z]
	if g.state.gone.has(key): return null
	var pos=Vector3(x,ground(x,z),z)
	if kind=="Bridge": pos.y=0
	var node=g.lib.prop(kind,root if root else self,pos,yaw,size)
	node.visibility_range_end=g.config.distance+10
	var spec=g.db.objects.get(kind,[kind,0])
	var obj={"type":kind,"key":key,"p":pos,"node":node,"radius":float(spec[1])*size,"hp":int(spec[2]) if spec.size()>2 else 0}
	if kind=="FarmGate" and g.state.open.get(key,false): node.rotation.y+=PI*.5
	if kind=="Fire": fire(node)
	if kind=="LampPost":
		var light=OmniLight3D.new()
		light.position=Vector3(0,2,0)
		light.light_color=Color("ffb748")
		light.omni_range=6
		node.add_child(light)
	if kind=="Mill": obj.sails=g.lib.prop("Sails",node,Vector3(0,2.46,1.36))
	if kind=="Cabin": g.lib.prop("Furniture",node)
	if kind=="Plot" and g.state.crops.has(key): g.lib.prop("Harvest",node)
	objects[key]=obj
	if g.hero.position.distance_squared_to(pos)<324: last_close=Vector2.INF
	return obj

func place_tile(k):
	var parent=Node3D.new()
	add_child(parent)
	tiles[k]=parent
	var x=k.x*TILE
	var z=k.y*TILE
	var verts=PackedVector3Array()
	var normals=PackedVector3Array()
	var colors=PackedColorArray()
	var idx=PackedInt32Array()
	var heights=[]
	for j in range(-1,14):
		var row=[]
		for i in range(-1,14): row.append(ground(x+2*i,z+2*j))
		heights.append(row)
	for j in 13:
		for i in 13:
			var xx=x+2*i
			var zz=z+2*j
			var h=heights[j+1][i+1]
			verts.append(Vector3(xx,h,zz))
			var n=Vector3(heights[j+1][i]-heights[j+1][i+2],4,heights[j][i+1]-heights[j+2][i+1]).normalized()
			normals.append(n)
			var c=Color("558b42").lerp(Color("98b44d"),.47+.42*noise.get_noise_2d(xx*3,zz*3))
			if h<-.56: c=Color("dac58d")
			if winter or zz < -245: c=Color("e0eff9")
			if n.y<.85: c=Color("94918b")
			if Vector2(xx-2,zz-1).length()<3: c=Color("dabc85")
			colors.append(c)
			if i<12 and j<12:
				var b=i+j*13
				idx.append_array(PackedInt32Array([b,b+1,b+13,b+1,b+14,b+13]))
	var arrays=[]
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX]=verts
	arrays[Mesh.ARRAY_NORMAL]=normals
	arrays[Mesh.ARRAY_COLOR]=colors
	arrays[Mesh.ARRAY_INDEX]=idx
	var patch=MeshInstance3D.new()
	patch.mesh=ArrayMesh.new()
	patch.mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
	patch.material_override=land_mat
	patch.cast_shadow=0
	parent.add_child(patch)
	rng.seed=hash(Vector3i(k.x,k.y,int(g.state.seed)))
	var keys=[]
	var buildings=[]
	for placed in g.state.built.values():
		if abs(placed.x-x-12)<15 and abs(placed.z-z-12)<15: buildings.append(placed)
	for j in 19:
		var xx=x+rng.randf()*TILE
		var zz=z+rng.randf()*TILE
		var a=rng.randf()*TAU
		var size=rng.randf_range(.74,1.31)
		var chance=rng.randf()
		if ground(xx,zz)<-.62 or reserved(xx,zz): continue
		var kind=["Fir","Oak","Spruce","Maple"][j%4]
		if zz < -196: kind="Frost"
		elif xx < -80 and zz > -55: kind="Maple"
		if chance<.35: kind="Stone"
		if chance<.16: kind="Berry"
		if chance<.065: kind="Ore" if j%2 else "Vein"
		var id="%s,%s:%s"%[k.x,k.y,j]
		var blocked=false
		for placed in buildings:
			if abs(placed.x-xx)<2 and abs(placed.z-zz)<2:
				blocked=true
				break
		if blocked: continue
		var obj=spawn(kind,xx,zz,a,id,size,parent)
		if obj: keys.append(id)
	parent.set_meta("keys",keys)
	if g.config.grass>0 and not winter and z> -245:
		var grass=MultiMeshInstance3D.new()
		grass.multimesh=MultiMesh.new()
		var mm=grass.multimesh
		mm.transform_format=MultiMesh.TRANSFORM_3D
		mm.mesh=g.lib.models.Tuft
		mm.instance_count=int(g.config.grass)*90
		var count=0
		for i in mm.instance_count:
			var xx=x+rng.randf()*TILE
			var zz=z+rng.randf()*TILE
			var h=ground(xx,zz)
			if h<-.9 or Vector2(xx-2,zz-1).length()<2.9: continue
			mm.set_instance_transform(count,Transform3D(Basis(Vector3.UP,rng.randf()*TAU).scaled(Vector3.ONE*rng.randf_range(.68,1.38)),Vector3(xx,h-.05,zz)))
			count+=1
		mm.visible_instance_count=count
		grass.material_override=g.lib.white
		grass.cast_shadow=0
		grass.visibility_range_end=28+g.config.grass*9
		parent.add_child(grass)
		parent.set_meta("grass",grass)

func reserved(x,z):
	for s in g.db.places:
		if abs(x-s.x)<10 and abs(z-s.z)<10: return true
	for s in SETTLEMENTS:
		if abs(x-s[1])<11 and abs(z-s[2])<11: return true
	return abs(x-144)<14 and abs(z)<3

func sync(pos,instant=false):
	var k=id_for(pos.x,pos.z)
	if k!=center:
		center=k
		pending.clear()
		for old in tiles.keys():
			if max(abs(old.x-k.x),abs(old.y-k.y))<=radius: continue
			for key in tiles[old].get_meta("keys"): objects.erase(key)
			tiles[old].queue_free()
			tiles.erase(old)
		for i in range(-radius,radius+1):
			for j in range(-radius,radius+1):
				var p=k+Vector2i(i,j)
				if tiles.has(p): continue
				if instant and abs(i)<=1 and abs(j)<=1: place_tile(p)
				else: pending.append(p)
		pending.sort_custom(func(a,b): return a.distance_squared_to(k)>b.distance_squared_to(k))
		last_close=Vector2.INF
	if pending.size() and not instant: place_tile(pending.pop_back())
	var query=Vector2(pos.x,pos.z)
	if last_close.distance_squared_to(query)>3:
		last_close=query
		nearby.clear()
		for o in objects.values():
			if pos.distance_squared_to(o.p)<17*17: nearby.append(o)
	water.position=Vector3(pos.x,SEA,pos.z)

func free_at(p,extent=.28):
	for o in nearby:
		var dx=p.x-o.p.x
		var dz=p.z-o.p.z
		if o.radius<=0 or abs(dx)>4 or abs(dz)>4 or o.type in ["Plot","Deck","Log","Bridge"]: continue
		if o.type in ["Wall","Fence","WindowWall","Cabin","FarmGate"]:
			var q=(p-o.p).rotated(Vector3.UP,-o.node.rotation.y)
			if o.type=="Cabin":
				if abs(q.z)>2.35+extent or abs(q.x)>2.12+extent: continue
				if q.z>1.6 and abs(q.x)<.65: continue
				if abs(q.x)>1.9-extent or abs(q.z)>2.04-extent: return false
			elif abs(q.x)<1+extent and abs(q.z)<.12+extent and not g.state.open.get(o.key,false): return false
		elif dx*dx+dz*dz<pow(o.radius+extent,2): return false
	return true

func remove_obj(o,tree):
	objects.erase(o.key)
	nearby.erase(o)
	if tree:
		o.node.reparent(self)
		falling.append({"node":o.node,"age":0.,"direction":(o.p-g.hero.position).normalized().cross(Vector3.UP).normalized()})
	else: o.node.queue_free()

func display(delta,menu):
	var h=16.9 if menu else g.state.hour
	var daylight=smoothstep(-.12,.25,sin((h-6)*PI/12))
	var mist=.0 if menu else float(g.wet())
	var v=Vector3(cos((h-6)*PI/12),sin((h-6)*PI/12),-.73).normalized()
	sun.look_at_from_position(v*60.,Vector3.ZERO)
	sun.light_energy=lerpf(.19,.94,daylight)-.14*mist
	sun.light_color=Color("ffce8c").lerp(Color("fff5db"),smoothstep(.06,.62,v.y))
	env.ambient_light_color=Color("7493c6").lerp(Color("d3e6ff"),daylight)
	env.ambient_light_energy=lerpf(.48,.69,daylight)
	env.fog_light_color=Color("253650").lerp(Color("bad9d6"),daylight)
	env.fog_depth_end=g.config.distance*(1.12-.35*mist)
	sky.set_shader_parameter("daylight",daylight)
	sky.set_shader_parameter("sun",v)
	water.material_override.set_shader_parameter("daylight",daylight)
	water.material_override.set_shader_parameter("sun",v)
	water.material_override.set_shader_parameter("ice",float(winter))
	var closest=99.
	for o in nearby:
		if o.type=="Fire":
			var d=g.hero.position.distance_to(o.p)
			if d<closest:
				closest=d
				camp_light.position=o.p+Vector3.UP*1.25
		if o.has("sails"): o.sails.rotation.z+=delta
	camp_light.visible=closest<15
	camp_light.light_energy=4.5+sin(g.clock*11.)*.45
	for f in falling.duplicate():
		f.age+=delta
		f.node.rotate(f.direction,delta*min(3.,f.age*3.))
		if f.age>1.02:
			f.node.queue_free()
			falling.erase(f)
	for i in range(fire_bits.size()-1,-1,-1):
		var n=fire_bits[i]
		if not is_instance_valid(n):
			fire_bits.remove_at(i)
			continue
		n.rotation.y=g.clock+i
		n.scale=Vector3(.32,.65+sin(i*3+g.clock*8)*.26,.32)
	rain.emitting=mist>0 and g.config.weather
	rain.position=g.hero.position+Vector3.UP*7
	fx-=delta
	if fx<0:
		fx=.35
		g.lib.loop("fire",max(0.,1.-closest/12.)*.5)
		g.lib.loop("rain",mist*.48)
		g.lib.loop("leaves",.23)
		g.lib.loop("stream",.35 if g.hero.position.y<-.88 else .03)
