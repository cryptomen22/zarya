extends SceneTree
func _initialize(): run.call_deferred()
func run():
	var g=load("res://Valley.tscn").instantiate()
	g.testing=true
	root.add_child(g)
	g.begin(97,true,true,514)
	g.wild.clear()
	g.hero.position=Vector3(-5.7,0,1.6)
	g.update_camera(.1)
	var start=Time.get_ticks_msec()
	var attacks=0
	var stutters=0
	var slowest=0
	var frames=0
	var previous=start
	while Time.get_ticks_msec()-start<31000:
		var now=Time.get_ticks_msec()
		var elapsed=now-start
		var dt=now-previous
		previous=now
		frames+=1
		slowest=max(slowest,dt)
		if dt>100: stutters+=1
		if elapsed>=1000+attacks*900 and attacks<5:
			g.play.attack()
			attacks+=1
		if elapsed>=6500:
			g.hero.position.x=-5.7+(elapsed-6500)*.005
			g.hero.position.z=1.6
			g.yaw+=.007
		await process_frame
	var done=g.state.gone.has("Fir/-5.70/-0.60") and g.slot_data(97).time>18 and g.land.tiles.size()>50
	print("31s run, frames ",frames,", worst ms ",slowest,", >100ms ",stutters,", harvest + autosave + streaming ",done)
	g.queue_free()
	await create_timer(.2).timeout
	quit(0 if done else 1)
