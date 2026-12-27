extends SceneTree
func _initialize(): run.call_deferred()
func run():
	var g=load("res://Valley.tscn").instantiate()
	g.testing=true
	root.add_child(g)
	g.slot=1
	g.ui.open("menu")
	for i in 42: await process_frame
	var path=OS.get_environment("ZARYA_CAPTURES")
	if not path: path="user://"
	for page in OS.get_cmdline_user_args():
		if page=="game": g.begin(99,true,true,513)
		elif page=="fight":
			g.ui.open("")
			g.wild.clear()
			var m=g.wild.spawn("titan",Vector3(-.4,0,1),"titan")
			g.wild.wake(m)
			g.equip("sword")
		elif page=="station":
			g.ui.station=g.land.spawn("Bench",1,3)
			g.ui.open("station")
		elif page!="menu": g.ui.open(page)
		for i in 4: await process_frame
		await RenderingServer.frame_post_draw
		root.get_texture().get_image().save_png(path.path_join("view_"+page+".png"))
	g.queue_free()
	await create_timer(.24).timeout
	quit()
