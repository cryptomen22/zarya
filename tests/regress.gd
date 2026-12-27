extends SceneTree
var checks=0
var problems=0
var g
func check(value,title):
	checks+=1
	if not value:
		problems+=1
		push_error(title)
func _initialize(): run.call_deferred()
func run():
	g=load("res://Valley.tscn").instantiate()
	g.testing=true
	root.add_child(g)
	g.config.sound=0
	g.config.music=0
	for i in 4: await process_frame
	for p in ["menu","dress","worlds","new","controls","settings"]:
		g.ui.open(p)
		await process_frame
	var old={"format":"zarya-world","version":1,"world":{"version":2,"player":g.fresh(0,false),"inv":{"sword":1,"berry":5},"wear":{"sword":31},"levels":{"sword":3},"builds":[["Cabin",12,5,1,0]],"journey":{"xp":140,"valley":{"huntBook":{"kills":{"titan":1}}}}}}
	var legacy=preload("res://code/legacy.gd")
	var copy=legacy.from_json(g,old)
	check(copy.wear.sword==69 and copy.inv.berry==5 and copy.levels.sword==3,"legacy inventory")
	check(copy.built.size()==1 and copy.kills.titan==1 and copy.xp==140,"legacy progress")
	check(legacy.from_json(g,{}).is_empty(),"reject invalid backup")
	g.ui.language()
	g.ui.profile(0)
	check(g.config.resolution==58 and g.config.grass==0,"profile")
	g.ui.adjust("resolution",77)
	check(abs(g.get_viewport().scaling_3d_scale-.77)<.001,"resolution independent")
	g.ui.back()
	g.begin(99,true,true,514)
	var ui=g.ui
	var world=g.land
	check(world.tiles.has(world.id_for(g.hero.position.x,g.hero.position.z)),"spawn terrain")
	world.reset()
	check(world.tiles.size()>=9,"rebuild at same position")
	var a=g.play
	var w=g.wild
	check(g.db.hunts.size()==11 and g.db.recipes.size()==155,"catalog")
	for p in ["bag","journal","map","hunt","hand","season","pause","settings","dead","victory","photo",""]:
		ui.open(p)
		await process_frame
	ui.language()
	ui.open("")
	var before=g.count("wood")
	a.craft(g.db.recipes[0])
	check(g.count("Bench")==1 and g.count("wood")==before-4 and a.preview,"craft")
	a.attack()
	world.sync(g.hero.position)
	check(g.state.built.size()==1 and not a.preview,"place")
	var placed=g.state.built.keys()[0]
	a.interact()
	check(ui.page=="station" and ui.station.type=="Bench","interact")
	ui.open("")
	g.target=world.objects[placed]
	a.dismantle()
	check(g.state.built.is_empty() and g.count("Bench")==1,"dismantle")
	w.clear()
	g.hero.position=Vector3(-5.7,0,1.6)
	world.sync(g.hero.position)
	g.update_camera(.1)
	g.equip("axe")
	var tree=g.near("Fir",3)
	for i in 5:
		a.recovery=0.
		a.attack()
		for j in 48: a.tick(.017)
	check(g.state.gone.has(tree.key) and g.count("wood")>=5,"chop")
	g.equip("Bench")
	a.attack()
	g.equip("axe")
	g.give("fish",3)
	ui.deliver(["fish",3,12])
	check(g.state.gold==30,"orders")
	for id in a.STATIONS+["Tent","Cabin","Table","Trader","Smith","Plot","Mill"]:
		var o=world.spawn(id,5,6,0.,"test/"+id)
		ui.station=o
		ui.open("station")
		await process_frame
		if id=="Plot":
			ui.plant("wheat")
			g.state.crops[o.key].finish=0.
			ui.harvest_crop()
			check(g.count("wheat")==4,"plot")
		if id=="Tent":
			ui.transfer("wood",true)
			ui.transfer("wood",false)
		if id=="Trader":
			ui.trade("egg",5,1)
			check(g.count("egg")==1,"trade")
	ui.open("")
	for id in g.db.names: g.give(id,550)
	for recipe in g.db.recipes:
		if recipe.tier>1: g.state.levels[recipe.id]=recipe.tier-1
		check(a.can_make(recipe),"recipe "+recipe.id)
		a.craft(recipe)
	for job in g.state.jobs: job.finish=0.
	check(a.collect_jobs() and g.state.jobs.is_empty(),"timers")
	ui.open("bag")
	await process_frame
	ui.open("")
	for kind in g.db.hunts:
		var npc=w.spawn(kind,g.hero.position+Vector3(0,0,-2))
		w.wake(npc)
		if kind in ["archer","yeti","dragon","eclipse"]: w.shoot(npc,0.)
		for i in 45: w.tick(.016)
		w.damage(npc,10000)
		check(g.state.kills.has(kind),"fight "+kind)
		w.clear()
	for site in g.db.places:
		g.travel(site)
		w.tick(.016)
		check(g.state.visited.has(site.id),"site "+site.id)
		await process_frame
	g.travel(g.db.places[0])
	g.ui.open("map")
	await process_frame
	g.ui.open("")
	g.state.day=13
	world.reset()
	check(world.winter,"winter")
	check(world.tiles.size()>=9,"winter ground")
	g.save()
	g.save(true)
	var test=g.slot_data(99)
	check(test.get("day")==13 and test.visited.size()==8 and test.seed==514,"save")
	g.menu()
	g.begin(99)
	check(g.state.day==13 and g.state.gone.has(tree.key) and g.state.built.size()==1,"reload")
	check(world.objects.get(tree.key)==null,"chopped tree")
	g.ui.open("")
	var msec=Time.get_ticks_msec()
	var peak=0
	var frames=[]
	for i in 600:
		var start=Time.get_ticks_usec()
		g.hero.position=Vector3(i*.1,0,6)
		world.sync(g.hero.position)
		g._physics_process(.016)
		if i%120==0: g.save()
		var elapsed=Time.get_ticks_usec()-start
		peak=max(peak,elapsed)
		frames.append(elapsed)
		if i%100==0: await process_frame
	frames.sort()
	print("600 simulation steps, CPU only. Total ms: ",Time.get_ticks_msec()-msec," p50 us: ",frames[300]," p99 us: ",frames[594]," peak us: ",peak)
	g.save(true)
	print("Checks: ",checks,"   Failures: ",problems)
	g.queue_free()
	await create_timer(.18).timeout
	quit(1 if problems else 0)
