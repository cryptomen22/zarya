extends Node3D

const DEFAULTS={"en":false,"resolution":85,"shadows":1,"distance":82,"grass":2,"clouds":2,
	"weather":true,"water":true,"msaa":0,"fov":71,"bob":true,"sens":80,"fps":60,
	"adaptive":true,"meter":false,"fullscreen":false,"vsync":true,"sound":75,"music":33,
	"look":[0,0,0,0,0,0],"slot":1}
const PLACES=["Camp","Maple Grove","The Pass","White Pines","Sky's Edge","Wind Gate","Quiet Cove","Southern Light"]
const HOT=["axe","pick","sword","torch","bow","rod","hoe","berry","Bench"]
var db=JSON.parse_string(FileAccess.get_file_as_string("res://data/valley.json"))
var lib=preload("res://code/library.gd").new()
var land=preload("res://code/terrain.gd").new()
var wild=preload("res://code/wildlife.gd").new()
var play=preload("res://code/actions.gd").new()
var ui=preload("res://code/interface.gd").new()
var hero=Node3D.new()
var camera=Camera3D.new()
var light=OmniLight3D.new()
var hand=Node3D.new()
var model
var held
var state={}
var config=DEFAULTS.duplicate(true)
var active=false
var slot=1
var first=true
var yaw=0.
var pitch=-.15
var head=0.
var clock=0.
var selected="axe"
var target=null
var speed=0.
var swim=false
var breath=12.
var airborne=0.
var vertical=0.
var guarding=false
var crouch=false
var dodge=0.
var step=0.
var kick=0.
var save_thread=Thread.new()
var testing=false
var autosave=0.
var buffer=1.
var frame_sum=0.
var frame_count=0
var good_frames=0
var stopped=false
var skiff
var slow_frames=0
var menu_angle=0.
var song=0.
var note=0

var longest=0.


func tx(ru,en): return en if config.en else ru
func item_name(key):
	if db.hunts.has(key): return db.hunts[key].title[int(config.en)]
	if config.en: return db.en.get(key,key.capitalize())
	return db.names.get(key,db.objects.get(key,[key])[0])
func place_name(site): return PLACES[db.places.find(site)] if config.en else site.name
func season(): return int((state.day-1)/4)%4
func wet(): return int(state.day+floor(state.hour/4))%4==0
func night(): return state.hour<6 or state.hour>=18
func near(kind,r):
	for obj in land.nearby:
		if obj.type==kind and obj.p.distance_to(hero.position)<r: return obj
	return null
func count(key): return int(state.inv.get(key,0))
func give(key,n):
	state.inv[key]=count(key)+int(n)
	if state.inv[key]<=0: state.inv.erase(key)
func notice(text): ui.notify(text)

func fresh(seed_id,peace):
	return {"version":1,"seed":seed_id,"peace":peace,"day":1,"hour":8.4,"time":0.,"life":100.,
		"energy":100.,"food":92.,"water":96.,"warmth":100.,"gold":18,"xp":0,"x":-.8,"z":8.,"yaw":0.,"pitch":-.17,
		"inv":{"axe":1,"pick":1,"torch":1,"berry":4,"sword":1,"wood":4,"stone":3},"hot":HOT.duplicate(),
		"selected":"axe","first":true,"visited":["camp"],"destination":"maples","gone":{},"built":{},
		"levels":{},"wear":{},"kills":{},"trophies":{},"open":{},"pets":[],"crops":{},"jobs":[],
		"skills":{"strength":0,"vigor":0,"forage":0},"flasks":2,"shards":0,"charm":false,"coat":false,
		"rations":0,"irrigated":{},"tanks":{},"contract":-1,"boost":{},"reputation":0,"stash":{},"boat":false,"fishing":0,"armor":"","shield":true,"home":[]}

func read_data(path):
	if not FileAccess.file_exists(path): return {}
	var data=JSON.parse_string(FileAccess.get_file_as_string(path))
	return data if data is Dictionary else {}

func save_path(index): return ("user://test_world_%d.json" if testing else "user://valley_%d.json")%index
func slot_data(index):
	var path=save_path(index)
	var data=read_data(path)
	if not data.has("inv"): data=read_data(path+".bak")
	return data

func write_safe(path,data):
	var temp=path+".tmp"
	var file=FileAccess.open(temp,FileAccess.WRITE)
	if not file: return false
	file.store_string(JSON.stringify(data))
	file.flush()
	var written=file.get_error()==OK
	file.close()
	if not written: return false
	var save_dir=DirAccess.open("user://")
	if FileAccess.file_exists(path):
		if save_dir.rename(path,path+".bak")!=OK: return false
	return save_dir.rename(temp,path)==OK

func save(wait=false):
	if not active: return
	if save_thread.is_started():
		if not wait and save_thread.is_alive(): return
		if not save_thread.wait_to_finish(): notice(tx("Ошибка записи мира","Save failed"))
	state.x=hero.position.x
	state.z=hero.position.z
	state.yaw=yaw
	state.pitch=pitch
	state.first=first
	state.selected=selected
	var path=save_path(slot)
	if wait:
		if not write_safe(path,state): notice(tx("Ошибка записи мира","Save failed"))
	else:
		save_thread.start(write_safe.bind(path,state.duplicate(true)))
	autosave=20.

func preferences():
	if testing: return
	write_safe("user://settings.json",config)

func apply_video():
	var vp=get_viewport()
	vp.msaa_3d=int(config.msaa)
	vp.scaling_3d_scale=clampf(config.resolution*.01*buffer,.25,1.)
	Engine.max_fps=int(config.fps)
	if DisplayServer.get_name()!="headless":
		var mode=DisplayServer.WINDOW_MODE_FULLSCREEN if config.fullscreen else DisplayServer.WINDOW_MODE_WINDOWED
		if DisplayServer.window_get_mode()!=mode: DisplayServer.window_set_mode(mode)
		DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_ENABLED if config.vsync else DisplayServer.VSYNC_DISABLED)
	lib.volume=config.sound/100.
	land.configure()

func _ready():
	add_child(lib)
	add_child(hero)
	add_child(camera)
	camera.near=.04
	camera.far=295.
	camera.add_child(hand)
	camera.add_child(light)
	light.light_color=Color("ffd277")
	light.omni_range=8.
	hero.add_child(lib.avatar)
	skiff=lib.prop("Skiff",hero)
	skiff.hide()
	lib.pose.play("Idle")
	testing=testing or "--smoke" in OS.get_cmdline_user_args()
	if not testing: config.merge(read_data("user://settings.json"),true)
	slot=int(config.slot)
	lib.style(config.look)
	state=fresh(514,false)
	add_child(land)
	land.setup(self)
	add_child(wild)
	wild.setup(self)
	add_child(play)
	play.g=self
	add_child(ui)
	ui.setup(self)
	apply_video()
	get_window().min_size=Vector2i(800,450)
	get_window().focus_exited.connect(func():
		if active and ui.page in ["","photo"]: ui.open("pause"))
	get_tree().auto_accept_quit=false
	menu()
	if "--smoke" in OS.get_cmdline_user_args(): smoke()

func menu():
	if active: save(true)
	active=false
	target=null
	state=fresh(514,false)
	hero.position=Vector3(-.6,0,5)
	hero.scale.y=1.
	lib.avatar.position.y=0.
	lib.limbs.Hood.rotation.y=0.
	skiff.hide()
	if is_instance_valid(model): model.queue_free()
	hero.hide()
	hand.hide()
	light.hide()
	play.reset()
	wild.clear()
	land.reset()
	ui.open("menu")
	for a in [[-3.4,-4.5],[6.,-5.5]]:
		wild.spawn("Hare" if a[0]>0 else "Deer",Vector3(a[0],0,a[1]))
	menu_camera()

func begin(index,create=false,peace=false,seed_id=0):
	if active: save(true)
	slot=index
	config.slot=slot
	preferences()
	var result={} if create else slot_data(slot)
	state=fresh(seed_id if seed_id else randi_range(10000,99999999),peace)
	if result: state.merge(result,true)
	active=true
	airborne=0.
	vertical=0.
	head=0.
	dodge=0.
	breath=12.
	speed=0.
	swim=false
	guarding=false
	crouch=false
	frame_sum=0.
	frame_count=0
	slow_frames=0
	longest=0.
	first=state.first
	yaw=state.yaw
	pitch=state.pitch
	target=null
	hero.position=Vector3(state.x,0,state.z)
	hero.show()
	hero.rotation=Vector3.ZERO
	play.reset()
	wild.clear()
	land.reset()
	hero.position.y=land.floor_at(hero.position)
	wild.spawn("Hare",hero.position+Vector3(-3,0,-3))
	for kind in state.pets: wild.spawn(kind,hero.position+Vector3(randf_range(-3,3),0,3),"",true)
	equip(state.selected)
	ui.open("")
	update_camera(0.)
	save(true)
	notice(tx("B  Рюкзак   ·   E  Действие   ·   J  Дневник","B  Backpack   ·   E  Interact   ·   J  Journal"))

func travel(site):
	wild.clear()
	target=null
	hero.position=Vector3(site.x,site.y,site.z+5.5)
	land.sync(hero.position,true)
	hero.position.y=land.floor_at(hero.position)
	for kind in state.pets: wild.spawn(kind,hero.position+Vector3(3,0,1),"",true)
	airborne=0.
	vertical=0.
	yaw=0.
	pitch=-.16
	ui.open("")
	save(true)

func equip(id):
	selected=id
	if is_instance_valid(held): held.queue_free()
	if is_instance_valid(model): model.queue_free()
	held=null
	model=null
	play.cancel_build()
	if count(id)==0: return
	if id in db.build:
		play.ghost(id)
		return
	var tool=db.tools.get(id,"")
	if not tool: return
	held=lib.prop(tool,hand)
	held.rotation=Vector3(-.38,PI+.45,-.24)
	held.scale=Vector3.ONE*.62
	model=lib.prop(tool,lib.limbs.ArmR,Vector3(0,-.42,.14))
	model.rotation.x=1.1

func hurt(value):
	if state.peace or dodge>0 or state.life<=0: return
	var hit=value
	if guarding and state.energy>4:
		state.energy-=4
		hit*=.16 if count("shield") else .58
		lib.sound("block")
	else: lib.sound("hurt")
	if count(state.armor): hit*={"plate":.66,"jersey":.79,"arcane":.4,"gilded":.52}.get(state.armor,.7)
	if buff("ward"): hit*=.5
	state.life=max(0.,state.life-hit)
	kick=.27

func buff(key): return state.boost.get(key,0)>state.time
func facing(): return Vector3.FORWARD.rotated(Vector3.UP,yaw)
func menu_camera():
	camera.fov=56.
	if ui.page=="dress":
		hero.show()
		hero.position=Vector3(-.4,0.,4.6)
		hero.rotation.y=menu_angle
		lib.avatar.show()
		lib.pose.play("Idle")
		camera.position=Vector3(-.4,1.18,7.19)
		camera.look_at(Vector3(.55,.96,4.6))
	else:
		hero.hide()
		camera.position=Vector3(-1.5+sin(clock*.067)*.48,2.07,7.7)
		camera.look_at(Vector3(-1.4,1.42,-.8))

func update_camera(dt):
	var angle=yaw+head
	var dir=Vector3.FORWARD.rotated(Vector3.RIGHT,pitch).rotated(Vector3.UP,angle)
	var h=1.5+(.63 if wild.mount!=null else 0.)-(.43 if crouch else 0.)
	var bob=.024*sin(step*2)*min(1.,speed) if config.bob else 0.
	var eyes=hero.position+Vector3.UP*(h+bob)
	hero.rotation.y=lerp_angle(hero.rotation.y,yaw+PI,1.-exp(-16.*dt))
	hero.scale.y=.76 if crouch else 1.
	lib.avatar.position.y=.57 if wild.mount!=null else 0.
	lib.avatar.visible=not first
	skiff.visible=swim and state.boat
	skiff.position.y=-.32
	lib.limbs.Hood.rotation.y=head
	camera.fov=lerpf(camera.fov,30. if selected=="scope" and count("scope") else float(config.fov),min(1.,dt*10))
	camera.rotation=Vector3(pitch,angle,0)
	camera.position=eyes
	if not first:
		for i in range(1,19):
			var p=eyes-dir*(i*.26)
			if p.y<land.floor_at(p)+.23 or not land.free_at(p,.07): break
			camera.position=p
		lib.avatar.visible=camera.position.distance_to(eyes)>1.
	hand.visible=first
	hand.position=Vector3(.42,-.46+bob,-.64)
	hand.rotation=Vector3(-.08-play.swing*1.16,.1+play.swing*.31,.03+play.swing*.4)
	if guarding: hand.position+=Vector3(-.2,.14,0.)
	light.visible=selected in ["torch","lantern"] and count(selected)>0
	light.light_energy=2.7+sin(clock*8)*.2
	if not play.swing:
		var anim="Jump" if airborne>.03 else ("Idle" if speed<.2 else ("Run" if speed>4 else "Walk"))
		if lib.pose.current_animation!=anim: lib.pose.play(anim,.15)

func move_hero(dt):
	var kb=Input.is_physical_key_pressed
	var input=Vector2(int(kb.call(KEY_D))-int(kb.call(KEY_A)),int(kb.call(KEY_W))-int(kb.call(KEY_S))).normalized()
	var run=kb.call(KEY_SHIFT) and state.energy>2
	crouch=kb.call(KEY_CTRL)
	guarding=Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT) or kb.call(KEY_G)
	var distance=3.3
	if run: distance=5.85
	if crouch: distance=1.65
	if wild.mount!=null: distance=9. if run else 5.8
	if swim: distance=6.2 if state.boat else 2.2
	if buff("haste"): distance*=1.3
	if wild.cold>0: distance*=.47
	var dir=(facing()*input.y+facing().cross(Vector3.UP)*input.x)
	if dodge>0:
		dir=facing() if not input else dir
		distance=9.
		dodge-=dt
	var last=hero.position
	for v in [Vector3(dir.x,0,0),Vector3(0,0,dir.z)]:
		if v==Vector3.ZERO: continue
		var q=hero.position+v*dt*distance
		if land.free_at(q) and land.floor_at(q)-hero.position.y<.48:
			hero.position=q
	speed=last.distance_to(hero.position)/dt
	state.energy=clampf(state.energy+dt*(-9.*(1.-.15*state.skills.vigor) if speed>4 and not wild.mount else 7.),0.,100.)
	var h=land.floor_at(hero.position)
	swim=h<land.SEA-.45
	if swim:
		h=land.SEA+(.15 if state.boat else (-1.85 if crouch else -1.1))
		if crouch and not state.boat: breath-=dt
		else: breath=min(12.,breath+dt*4)
	else: breath=min(12.,breath+dt*4)
	if breath<=0: state.life-=dt*5.
	vertical-=dt*16.
	airborne=max(0.,airborne+vertical*dt)
	if airborne==0.: vertical=0.
	for o in land.nearby:
		if o.type=="Deck" and Vector2(o.p.x-last.x,o.p.z-last.z).length()<1.1: h=max(h,o.p.y+.19)
	hero.position.y=h+airborne
	var prev=int(step/PI)
	step+=speed*dt*4.
	if prev!=int(step/PI) and not airborne:
		var sound="hoof" if wild.mount else ("water" if swim else ("snow" if land.winter else ("stone" if h>12 else "grass")))
		lib.sound(sound+str(prev%2),.42)
	if not kb.call(KEY_ALT): head=lerpf(head,0.,min(1.,dt*10))

func survival(dt):
	state.time+=dt
	state.hour+=dt/15.
	if state.hour>=24.:
		state.day+=1
		state.hour-=24.
		if (season()==3)!=land.winter: land.reset()
	var warm=near("Fire",5)!=null or near("Cabin",3)!=null or near("Tent",3)!=null
	if not state.peace:
		state.food=max(0.,state.food-dt*(.44 if speed>4. else .19))
		state.water=max(0.,state.water-dt*(.667 if state.charm else 1.)*(.32 if season()==1 else .18))
		var cold=(season()==3 or hero.position.y>17 or (wet() and night())) and not warm and not count(state.armor) and not state.coat
		state.warmth=clampf(state.warmth+dt*(-.72 if cold else 1.4),0.,100.)
		if min(state.food,state.water,state.warmth)<=0: state.life-=dt*1.5
		elif warm: state.life=min(100.,state.life+.64*dt)
	else: state.life=100.
	if state.life<=0: ui.open("dead")
	autosave-=dt
	if autosave<0: save()
	if kick>0: kick-=dt

func _physics_process(delta):
	if active and ui.page=="":
		move_hero(delta)
		survival(delta)
		wild.tick(delta)
		play.tick(delta)
		update_camera(delta)

func _process(dt):
	clock+=dt
	if not active: menu_camera()
	if ui.page=="" or not active:
		land.sync(hero.position)
		land.display(min(dt,.09),not active)
		if not active:
			for a in wild.mobs: wild.animate(a,dt,0.)
		for i in wild.birds.size():
			var b=wild.birds[i]
			b.position=hero.position+Vector3(sin(clock*.053)*32.+i*1.7-6,9.+sin(clock+i)*.45,-37+i*.65)
			b.rotation.z=sin(7*clock+i)*.29
			b.rotation.y=PI*.5
		song-=dt
		if song<0:
			song=[1.2,1.6,.6,1.8,1.,1.,3.,1.][note%8]
			if config.music>0:
				lib.sound("lute",config.music*.0023,[.75,1.,1.25,1.5,1.125,1.25,1.,.84][note%8])
			if note%5==0: lib.sound("owl" if night() else "bird"+str(note%3),.15)
			note+=1
		if active:
			frame_count+=1
			frame_sum+=dt
			longest=max(longest,dt)
			if dt>.1: slow_frames+=1
			if frame_sum>=1.:
				var fps=frame_count/frame_sum
				if config.adaptive:
					var goal=clamp(config.fps,30,60) if config.fps else 60
					good_frames=good_frames+1 if fps>goal*.95 else 0
					if fps<goal*.69 or good_frames>9:
						buffer=clamp(buffer+(.05 if good_frames>9 else -.1),.55,1.)
						get_viewport().scaling_3d_scale=max(.25,config.resolution*.01*buffer)
						good_frames=0
				ui.meter.text="%d FPS   ·   %d ms   ·   %d%%   ·   >100 ms  %d"%[fps,longest*1000,100*get_viewport().scaling_3d_scale,slow_frames]
				frame_sum=0.
				longest=0.
				frame_count=0
	ui.refresh(dt)

func _input(event):
	if event is InputEventKey and event.pressed and not event.echo:
		var key=event.physical_keycode
		if key==KEY_F12 and DisplayServer.get_name()!="headless":
			var path="user://Zarya-%d.png"%int(Time.get_unix_time_from_system())
			if get_viewport().get_texture().get_image().save_png(path)==OK: notice(ProjectSettings.globalize_path(path))
		if key==KEY_P and ui.page=="photo":
			ui.open("")
			return
		if key==KEY_F11:
			config.fullscreen=not config.fullscreen
			apply_video()
			preferences()
		if key==KEY_ESCAPE:
			ui.back()
			get_viewport().set_input_as_handled()
			return
		if not active: return
		var pages={KEY_B:"bag",KEY_I:"bag",KEY_TAB:"bag",KEY_J:"journal",KEY_M:"map",KEY_N:"hunt",KEY_H:"season",KEY_C:"hand"}
		if pages.has(key) and ui.page in ["","bag","journal","map","hunt","season","hand"]:
			ui.open("" if ui.page==pages[key] else pages[key])
			return
		if ui.page: return
		if key>=KEY_1 and key<=KEY_9: equip(state.hot[key-KEY_1])
		match key:
			KEY_V: first=not first
			KEY_SPACE:
				if not airborne and not swim:
					vertical=5.8
					lib.sound("jump")
			KEY_Q:
				if state.energy>=20:
					dodge=.26
					state.energy-=20.
			KEY_E,KEY_F: play.interact()
			KEY_R: play.rotation_step+=PI*.25
			KEY_T: play.consume(selected)
			KEY_X: play.dismantle()
			KEY_P: ui.open("photo")
			KEY_F5:
				save(true)
				notice(tx("Мир сохранён","World saved"))
	if event is InputEventMouseMotion:
		if ui.page=="dress" and Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT): menu_angle+=event.relative.x*.012
		if active and not ui.page:
			var delta=event.screen_relative*config.sens*.00003
			if Input.is_physical_key_pressed(KEY_ALT): head=clamp(head-delta.x,-1.55,1.55)
			else: yaw-=delta.x
			pitch=clamp(pitch-delta.y,-1.37,1.28)
	if active and not ui.page and event is InputEventMouseButton and event.pressed:
		if event.button_index==MOUSE_BUTTON_LEFT: play.attack()
		if event.button_index in [MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]:
			equip(state.hot[posmod(state.hot.find(selected)+(1 if event.button_index==5 else -1),9)])
func _notification(what):
	if what==NOTIFICATION_WM_CLOSE_REQUEST:
		shutdown()

func _exit_tree():
	if save_thread.is_started(): save_thread.wait_to_finish()

func shutdown():
	if stopped: return
	stopped=true
	set_process(false)
	set_physics_process(false)
	set_process_input(false)
	save(true)
	for ch in lib.tracks.values()+lib.ambient.values(): ch.stop()
	await get_tree().create_timer(.16).timeout
	get_tree().quit()

func smoke():
	var original_slot=config.slot
	var db_ok=db.names.size()>100 and db.recipes.size()==155 and lib.models.size()>180
	for i in 6: await get_tree().process_frame
	begin(98,true,true,514)
	for i in 4: await get_tree().process_frame
	ui.open("settings")
	await get_tree().process_frame
	ui.open("")
	play.craft(db.recipes[0])
	play.attack()
	var mob=wild.spawn("dragon",Vector3(0,1,-4),"dragon")
	for i in 6: await get_tree().process_frame
	var success=land.tiles.size()>=9 and db_ok and state.built.size()==1 and mob.body.visible and lib.sounds.size()>0
	config.slot=original_slot
	preferences()
	print("ZARYA Windows smoke ", "PASS" if success else "FAIL")
	if not success:
		get_tree().quit(1)
		return
	shutdown()
