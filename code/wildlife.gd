extends Node3D
const BOSSES={
 "maples":["Spinner",32,"Королева пауков","Spider Queen"],
 "pass":["Wolf",24,"Белый Клык","White Fang"],
 "arch":["Guardian",40,"Хранитель Врат","Gatekeeper"],
 "peak":["Wisp",48,"Северный призрак","Northern Ghost"],
 "shore":["Cinder",38,"Панцирник","Shellback"]}
const PASSIVE=["Fox","Hare","Boar","Deer","Hen","Ewe","Pig","Cow"]
var g
var mobs=[]
var bolts=[]
var patches=[]
var encounter=0.
var spawn_delay=1.
var boss=null
var cold=0.
var mount=null
var birds=[]
var call_time=4.

func setup(game):
	g=game
	for i in 7: birds.append(g.lib.prop("Bird",self))

func clear():
	for a in mobs+bolts+patches: a.node.queue_free()
	mobs.clear()
	bolts.clear()
	patches.clear()
	boss=null
	mount=null
	spawn_delay=2.
	encounter=0.
	cold=0.

func spawn(kind,pos,key="",pet=false):
	var spec=g.db.hunts.get(kind,{})
	var passive=kind in PASSIVE
	var base=g.db.objects.get(kind,[kind,0,3,"meat",2])
	var hp=spec.get("hp",base[2])
	var stats=BOSSES.get(key,[])
	if stats: hp=stats[1]
	var root=Node3D.new()
	add_child(root)
	var body
	if spec:
		body=g.lib.beasts[kind].duplicate()
		root.add_child(body)
	else: body=g.lib.prop(kind,root,Vector3.ZERO,0.,1.6 if key else 1.)
	if passive or kind=="Wolf":
		var motion=ShaderMaterial.new()
		motion.shader=preload("res://art/animals.gdshader")
		motion.set_shader_parameter("shape",body.mesh.get_aabb().end)
		body.material_override=motion
	var mask=null
	if spec.has("mask"):
		mask=g.lib.prop(spec.mask,root)
		body.hide()
	pos.y=height(kind,pos)
	root.position=pos
	var a={"node":root,"body":body,"mask":mask,"type":kind,"hp":hp,"max_hp":hp,"p":pos,"home":pos,
		"heading":randf()*TAU,"key":key,"mob":true,"pet":pet,"hostile":not passive,"spec":spec,
		"timer":randf_range(.8,2.),"wind":0.,"phase":1,"walk":0.,"move":false,"flee":0.,
		"radius":1.15 if key else .55,"summon":0.}
	if key: boss=a
	mobs.append(a)
	return a

func height(kind,p):
	var ground=g.land.floor_at(p)
	if kind in ["Wisp","Bat","dragon","watcher","eclipse"]: return ground+1.3
	if kind=="drowned": return g.land.SEA-.65
	return ground

func title(a):
	if a.mask!=null: return g.item_name(a.spec.mask)
	if a.key in BOSSES: return BOSSES[a.key][3 if g.config.en else 2]
	return g.item_name(a.type)

func wake(a):
	if a.mask!=null:
		a.mask.queue_free()
		a.mask=null
		a.body.show()
		a.timer=.7
		g.lib.sound(a.spec.sounds[0],.65,a.spec.sounds[2])

func remove(a):
	if a==boss: boss=null
	if a==mount: mount=null
	mobs.erase(a)
	a.node.queue_free()

func damage(a,amount):
	if a.pet: return
	wake(a)
	a.hp-=amount
	a.flee=3.
	a.body.scale=Vector3(1.08,.91,1.08)*(1.6 if a.key in BOSSES else 1.)
	if a.hp>0: return
	if a.has("den"): g.state.kills[a.den]=1
	var kind=a.type
	var loot=g.db.objects.get(kind,[kind,0,1,"meat",1])
	var item=a.spec.get("drop",loot[3])
	g.give(item,3 if a.spec else int(loot[4]))
	if item=="meat": g.give("hide",1)
	if a.key:
		g.state.kills[a.key]=1
		g.state.gold+=60
		g.give("gem",2)
		g.give("star",4)
		g.lib.sound("bell")
	g.state.kills[kind]=g.state.kills.get(kind,0)+1 if kind!=a.key else 1
	g.state.xp+=75 if a.key else 8
	if a.spec:
		g.state.trophies[kind]=g.state.trophies.get(kind,0)+1
		g.notice("+ "+a.spec.loot[int(g.config.en)])
	else: g.notice(title(a)+"   ·   + "+g.item_name(item))
	remove(a)
	if kind=="eclipse": g.ui.open("victory")

func hunt_count():
	var n=0
	for m in mobs:
		if m.spec and not m.key: n+=1
	return n

func track(kind):
	if hunt_count()>=5: return false
	var p=g.hero.position
	var forward=Vector3.FORWARD.rotated(Vector3.UP,g.yaw)
	for angle in [0.,.6,-.6,1.3,-1.3,PI]:
		var target=p+forward.rotated(Vector3.UP,angle)*9.
		var wet=g.land.ground(target.x,target.z)<g.land.SEA and not g.land.winter
		if (kind=="drowned")!=wet or not g.land.free_at(target,.55): continue
		spawn(kind,target)
		spawn_delay=25.
		return true
	return false

func habitat():
	var p=g.hero.position
	if g.swim: return ["drowned"]
	var list=[]
	if p.z< -195: list.append("yeti")
	if g.night(): list.append_array(["wendigo","watcher"])
	for site in g.land.SETTLEMENTS:
		if site[0] in ["ruins","dungeon","cave"] and Vector2(p.x-site[1],p.z-site[2]).length()<28:
			list.append_array(["archer","mimic"])
	for o in g.land.nearby:
		if o.type in ["Ore","Vein"] and not list.has("basalt"): list.append("basalt")
		if o.type in g.land.TREES and not list.has("leshy"): list.append("leshy")
	return list

func check_sites(p):
	for site in g.db.places:
		var spot=Vector3(site.x,site.y,site.z)
		var d=spot.distance_to(p)
		if d<8 and not g.state.visited.has(site.id):
			g.state.visited.append(site.id)
			g.lib.sound("bell")
			g.notice(g.place_name(site)+"  ·  "+g.tx("Открыт переход","Fast travel unlocked"))
		if d>21 or boss!=null: continue
		var key=site.id
		var kills=g.state.kills
		if key in BOSSES and not kills.has(key): spawn(BOSSES[key][0],spot+Vector3(0,0,-7),key)
		elif key=="maples" and not kills.has("titan"): spawn("titan",spot+Vector3(0,0,-6),"titan")
		elif key=="snow" and not kills.has("dragon"): spawn("dragon",spot+Vector3(0,0,-7),"dragon")
		elif key=="lighthouse" and kills.has("dragon") and kills.has("titan") and not kills.has("eclipse"):
			spawn("eclipse",spot+Vector3(0,0,-6),"eclipse")
	for site in g.land.SETTLEMENTS:
		if Vector2(p.x-site[1],p.z-site[2]).length()>24: continue
		var key="den"+str(site[1])
		if site[0]!="village" and not g.state.kills.has(key) and not mobs.any(func(m): return m.has("den") and m.den==key):
			var a=spawn("Wraith" if site[0]=="dungeon" else "Spinner",Vector3(site[1],0,site[2]+3))
			a.den=key

func shoot(a,angle):
	var p=a.p+Vector3.UP*1.2
	var dir=(g.hero.position+Vector3.UP-p).normalized().rotated(Vector3.UP,angle)
	var rock=a.type=="yeti"
	var node
	if a.type=="archer":
		node=g.lib.prop("Arrow",self,p)
		node.look_at(p+dir)
		g.lib.sound("bow")
	else:
		node=g.lib.solid(self,SphereMesh.new(),"826441" if rock else ("8cf3fc" if a.type=="dragon" else "ff622d"),p,Vector3.ONE*.56)
		g.lib.sound("swing")
	var speed=9. if rock else 14.
	var velocity=dir*speed
	if rock: velocity.y+=4.5*g.hero.position.distance_to(p)/speed
	bolts.append({"node":node,"v":velocity,"time":3.,"damage":a.spec.damage,"gravity":9. if rock else 0.,"ice":a.type=="dragon"})

func effects(dt):
	cold=max(0.,cold-dt)
	for b in bolts.duplicate():
		b.v.y-=b.gravity*dt
		b.node.position+=b.v*dt
		b.time-=dt
		var p=b.node.position
		var hit=p.distance_to(g.hero.position+Vector3.UP)<.85
		if hit or b.time<=0 or p.y<g.land.floor_at(p) or (b.ice and p.distance_to(g.hero.position)<1.8):
			if hit: g.hurt(b.damage)
			if b.ice:
				p.y=g.land.floor_at(p)+.04
				var patch=g.lib.solid(self,SphereMesh.new(),"8ce7fc",p,Vector3(4,.11,4))
				patches.append({"node":patch,"time":6.})
			b.node.queue_free()
			bolts.erase(b)
	for b in patches.duplicate():
		b.time-=dt
		if b.node.position.distance_to(g.hero.position)<2: cold=.55
		if b.time<0:
			b.node.queue_free()
			patches.erase(b)

func tick(dt):
	var p=g.hero.position
	effects(dt)
	encounter-=dt
	spawn_delay-=dt
	call_time-=dt
	if encounter<=0:
		encounter=.5
		check_sites(p)
		if spawn_delay<=0 and boss==null and not g.near("Fire",9.):
			var list=habitat()
			if list and not mobs.any(func(m):return m.hostile): track(list.pick_random())
			spawn_delay=22.
		if mobs.size()<10:
			var q=p+Vector3.FORWARD.rotated(Vector3.UP,randf()*TAU)*randf_range(12,27)
			if g.land.ground(q.x,q.z)>-.8:
				spawn((["Wolf","Bat","Cinder","Wisp"] if g.night() and randf()<.35 else ["Hare","Fox","Deer","Boar"]).pick_random(),q)
	for a in mobs.duplicate():
		var away=p-a.p
		away.y=0
		var d=away.length()
		if a==mount:
			a.p=p
			a.node.position=p
			a.node.rotation.y=g.yaw+PI
			animate(a,dt,g.speed)
			continue
		if not a.pet and (d>40 or (a.type in ["wendigo","watcher","Wolf","Bat"] and not a.key and not g.night()) or (a.type=="drowned" and not g.swim)):
			remove(a)
			continue
		if a.pet and d>27: a.p=p+Vector3(2,0,1)
		if a.mask!=null:
			if d>3.4: continue
			wake(a)
		if a.type=="watcher" and g.camera.is_position_in_frustum(a.p+Vector3.UP): continue
		a.timer-=dt
		a.flee-=dt
		var speed=0.
		var kind=a.type
		var forward=away.normalized()
		if a.hostile:
			a.heading=atan2(forward.x,forward.z)
			var phase=1+int(3*(1.-a.hp/float(a.max_hp))) if kind=="eclipse" else 1
			a.phase=phase
			var ranged=kind in ["archer","yeti","dragon"] or phase>1
			var reach=2.65 if a.key else 1.62
			var frightened=kind=="wendigo" and (g.selected in ["torch","lantern"] or g.near("Fire",7))
			if frightened:
				a.heading+=PI
				speed=3.
				a.wind=0.
			elif a.wind>0:
				a.wind-=dt
				if a.wind<=0:
					if ranged and d>reach:
						for n in range(1-phase,phase): shoot(a,n*.23)
					elif d<reach+.36: g.hurt(a.spec.get("damage",17 if a.key else 8))
					a.timer=2.4-phase*.37
			elif d>(10. if ranged else reach):
				speed=a.spec.get("speed",2.55)*(.86+.14*phase)
			elif a.timer<=0:
				a.wind=.56 if ranged else .41
				g.lib.sound(a.spec.get("sounds",["swing"])[0],.48)
			if kind=="drowned" and d<5:
				g.hero.position-=forward*dt*1.2
				g.breath-=dt*1.8
			if kind=="titan":
				a.summon-=dt
				if a.summon<0 and mobs.size()<15 and hunt_count()<5:
					wake(spawn("leshy",a.p+Vector3(2,0,1)))
					a.summon=9.
		elif a.pet:
			if d>3.:
				a.heading=atan2(forward.x,forward.z)
				speed=min(6.,d)
		elif d<3. or a.flee>0:
			a.heading=atan2(-forward.x,-forward.z)+sin(g.clock*2.)*.36
			speed=3.4
		else:
			if a.timer<0:
				a.move=not a.move
				a.timer=randf_range(1.8,4.)
				a.heading+=randf_range(-1.8,1.8)
			speed=1.12 if a.move else 0.
		if call_time<=0 and d<13:
			g.lib.sound(kind if kind in ["Hen","Cow","Pig","Ewe"] else kind.to_lower(),.28)
			call_time=randf_range(3.,8.)
		var next=a.p+Vector3(sin(a.heading),0,cos(a.heading))*speed*dt
		var h=height(kind,next)
		if (h>=g.land.SEA or kind=="drowned") and g.land.free_at(next,.22):
			a.p=next
			a.p.y=h
		else: a.heading+=1.2
		a.node.position=a.p
		a.node.rotation.y=lerp_angle(a.node.rotation.y,a.heading,dt*8.)
		animate(a,dt,speed)

func animate(a,dt,speed):
	a.walk+=dt*(speed*3.2+1)
	if a.type in PASSIVE or a.type=="Wolf":
		a.body.material_override.set_shader_parameter("gait",Vector4(a.walk,min(1.,speed),0,0))
	var stride=sin(a.walk)*min(speed,1.)
	var swing=sin(max(a.wind,0.)*6.)
	var body=a.body
	body.position.y=abs(stride)*.09+.021*sin(g.clock*2+a.walk)
	body.rotation.x=stride*.06+swing*.32
	body.rotation.z=stride*.08
	var s=1.6 if a.key in BOSSES else 1.
	body.scale=body.scale.lerp(Vector3(s,s+.024*sin(a.walk*2),s),dt*9)
	if a.type in ["Bat","Wisp","dragon","eclipse"]: body.position.y+=sin(g.clock*3)*.25
	for joint in body.get_children():
		var k=str(joint.name)
		var side=-1 if k.contains("-") else 1
		if k.contains("arm"): joint.rotation.x=side*stride*.55-swing*1.1
		elif k.contains("foot"): joint.rotation.x=-side*stride*.56
		elif k.contains("head"): joint.rotation.x=.13*sin(a.walk)+.23*swing
		elif k.contains("wing"): joint.rotation.z=side*(.52+.5*sin(g.clock*5))
		elif k.contains("leg"): joint.rotation.y=side*.3*stride
		elif k.contains("lid"): joint.rotation.x=-.4-swing*.8
		elif k.contains("halo"): joint.rotation.z=g.clock*a.phase
