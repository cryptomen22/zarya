extends SceneTree
func _initialize(): create.call_deferred()
func create():
	root.size=Vector2i(1024,640)
	root.content_scale_size=root.size
	root.transparent_bg=true
	var db=JSON.parse_string(FileAccess.get_file_as_string("res://data/valley.json"))
	var lib=load("res://code/library.gd").new()
	root.add_child(lib)
	lib.add_child(lib.avatar)
	lib.avatar.hide()
	var camera=Camera3D.new()
	root.add_child(camera)
	camera.projection=Camera3D.PROJECTION_ORTHOGONAL
	camera.size=5
	camera.position=Vector3(0,0,10)
	var sun=DirectionalLight3D.new()
	root.add_child(sun)
	sun.rotation_degrees=Vector3(-35,-33,0)
	sun.light_energy=1.22
	var world=WorldEnvironment.new()
	root.add_child(world)
	world.environment=Environment.new()
	world.environment.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
	world.environment.ambient_light_color=Color.WHITE
	world.environment.ambient_light_energy=.82
	var icons=[]
	var names={"wood":"Timber","stone":"Pebble","berry":"Fruit","meal":"Fruit","ore":"Crystal","star":"Crystal","iron":"Crystal","copper":"Crystal"}
	for id in db.names:
		if id in db.icons: continue
		var model=names.get(id,db.tools.get(id,id.substr(0,1).to_upper()+id.substr(1)))
		if id.ends_with("Bar"): model="Ingot"
		if not lib.models.has(model):
			print("missing ",id)
			continue
		var i=icons.size()
		icons.append(id)
		var node=lib.prop(model,root)
		node.rotation=Vector3(.27,-.55,.6 if id in db.tools else 0.)
		var bounds=node.transform*node.get_aabb()
		var f=.82/max(bounds.size.x,bounds.size.y)
		node.scale*=f
		node.position=Vector3(i%8-3.5,2-i/8,0)-bounds.get_center()*f
	print(icons)
	FileAccess.open("res://data/icons.json",FileAccess.WRITE).store_string(JSON.stringify(icons))
	for i in 6: await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png("res://art/gear.png")
	quit()
