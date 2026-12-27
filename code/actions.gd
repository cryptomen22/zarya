extends Node
const STATIONS=["Bench","Fire","Furnace","Smithy","Anvil","Sawmill","Mason","Loom","Lab","Smoker","Kiln","Enchanter","Dryer"]
const CROPS=["wheat","carrot","potato","squash","tomato","flax","corn","beet"]
const POTIONS=["health","haste","fury","salve","tonic","ward","waterJar"]
const ARMOR=["plate","jersey","gilded","arcane"]
const MELEE={"knife":3.,"spear":5.,"mallet":7.,"axe":2.,"pick":2.,"sword":3.}
var g
var swing=0.
var recovery=0.
var duration=.5
var rotation_step=0.
var preview=null
var allowed=false
var fishing=0.
var hook=0.
var cooldown=0.
var shake=null
var base_rotation=Vector3.ZERO

func reset():
	cancel_build()
	recovery=0.
	rotation_step=0.
	swing=0.
	fishing=0.
	hook=0.
	shake=null
	cooldown=0.

func cancel_build():
	if is_instance_valid(preview): preview.queue_free()
	preview=null

func ghost(id):
	preview=g.lib.prop(id,self)
	var mat=StandardMaterial3D.new()
	mat.transparency=BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED
	preview.material_override=mat
	preview.cast_shadow=0
	rotation_step=round(g.yaw*4/PI)*PI*.25
	position_preview()

func position_preview():
	var rad=g.db.objects[g.selected][1]
	var p=g.hero.position+g.facing()*(2.25+rad*.65)
	p.x=snappedf(p.x,.25)
	p.z=snappedf(p.z,.25)
	p.y=g.land.ground(p.x,p.z)
	allowed=g.land.free_at(p,max(.25,rad*.79)) and p.y>g.land.SEA and abs(p.y-g.hero.position.y)<1.5
	for obj in g.land.nearby:
		if obj.p.distance_squared_to(p)<.16 and obj.type==g.selected: allowed=false
	preview.position=p
	preview.rotation.y=rotation_step
	preview.material_override.albedo_color=Color("74ffbf90" if allowed else "ff796490")

func place():
	position_preview()
	if not allowed or not g.count(g.selected): return
	var id=g.selected
	var p=preview.position
	var key="placed/%s/%s"%[Time.get_ticks_usec(),randi()]
	g.state.built[key]={"type":id,"x":p.x,"z":p.z,"yaw":rotation_step}
	g.land.spawn(id,p.x,p.z,rotation_step,key)
	g.give(id,-1)
	g.lib.sound("build")
	if not g.count(id): g.equip("axe")

func dismantle():
	var o=g.target
	if not o or not g.state.built.has(o.key): return
	g.give(o.type,1)
	g.state.built.erase(o.key)
	g.state.crops.erase(o.key)
	g.state.open.erase(o.key)
	g.state.tanks.erase(o.key)
	g.state.irrigated.erase(o.key)
	g.land.remove_obj(o,false)
	g.target=null
	g.lib.sound("wood1")
	g.notice("+ "+g.item_name(o.type))

func aim():
	var eye=g.camera.position
	var dir=-g.camera.global_basis.z
	var bow=g.selected in ["bow","crossbow"] and g.count(g.selected)>0
	var best=100.
	g.target=null
	for list in [g.land.nearby,g.wild.mobs]:
		for o in list:
			if o==g.wild.mount: continue
			var mob=o.has("mob")
			var r=max(.4,o.radius)
			var rel=o.p-eye
			var dist=g.hero.position.distance_to(o.p)
			if dist>(30. if bow and mob else 3.4+r): continue
			var d=dir.dot(rel)
			if d<.05: continue
			var off=dir*d-rel
			var tall=o.type in g.land.TREES
			var upper=5. if tall else (2.1 if mob or o.type in ["Wall","Smith","Trader","Cabin","Tent"] else 1.42)
			if off.y<-.34 or off.y>upper+.3: continue
			var miss=Vector2(off.x,off.z).length()
			if miss>r+.32+min(.21,d*.018): continue
			var score=d-r*.54+miss*2.3
			if score<best:
				best=score
				g.target=o

func tick(dt):
	recovery=max(0.,recovery-dt)
	swing=sin(PI*recovery/duration)
	if is_instance_valid(shake):
		shake.rotation=base_rotation+Vector3(.045,0,.018)*sin(recovery*25.)*swing
		if recovery<=0: shake=null
	aim()
	if preview: position_preview()
	if fishing>0:
		fishing-=dt
		if fishing<=0:
			hook=2.7
			g.lib.sound("water0")
	elif hook>0:
		hook-=dt
	if Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) and not preview and g.selected!="rod" and not g.ui.page: attack()
	cooldown-=dt
	if cooldown<=0:
		cooldown=.35
		collect_jobs()

func collect_jobs():
	var changed=false
	for job in g.state.jobs.duplicate():
		if Time.get_unix_time_from_system()>=job.finish:
			g.give(job.id,job.n)
			g.state.jobs.erase(job)
			g.lib.sound("bell",.55)
			g.notice("+ %d  %s"%[job.n,g.item_name(job.id)])
			changed=true
	return changed

func level(id): return int(g.state.levels.get(id,1))
func tier(id): return g.db.tiers[level(id)]
func spend(cost):
	for id in cost:
		if g.count(id)<cost[id]: return false
	for id in cost: g.give(id,-cost[id])
	return true

func can_make(r):
	if r.tier>1 and level(r.id)!=int(r.tier)-1: return false
	for id in r.cost:
		if g.count(id)<r.cost[id]: return false
	return true

func craft(r):
	if not can_make(r) or not spend(r.cost): return
	if r.at in ["Fire","Furnace","Kiln","Smoker","Dryer"]:
		g.state.jobs.append({"id":r.id,"n":r.n,"finish":Time.get_unix_time_from_system()+4.})
		g.lib.sound("sizzle")
	else:
		g.give(r.id,r.n)
		g.state.levels[r.id]=max(r.tier,level(r.id))
		g.state.wear[r.id]=0.
		g.lib.sound("metal" if r.at in ["Anvil","Smithy"] else "build")
		g.notice("+ %d  %s"%[r.n,g.item_name(r.id)])
		if r.id in g.state.hot or r.id==g.selected: g.equip(r.id)
	g.state.xp+=3

func consume(id):
	if not g.count(id): return
	if id in ARMOR:
		g.state.armor="" if g.state.armor==id else id
		g.lib.sound("cloth")
		return
	if not id in g.db.food and not id in POTIONS: return
	g.give(id,-1)
	g.lib.sound("eat")
	g.state.food=min(100.,g.state.food+g.db.food.get(id,0))
	g.state.water=min(100.,g.state.water+(85 if id=="waterJar" else 10))
	g.state.life=min(100.,g.state.life+(52 if id in ["health","salve"] else 6))
	if id=="tonic": g.state.energy=100.
	if id in ["ward","haste","fury"]: g.state.boost[id]=g.state.time+70.
	if id=="waterJar": g.give("bottle",1)
	g.notice(g.item_name(id))

func water_close():
	if g.swim or g.near("Well",3.6): return true
	var pt=g.hero.position+g.facing()*2.8
	return g.land.ground(pt.x,pt.z)<g.land.SEA and not g.land.winter

func fish():
	if hook>0:
		g.give("fish",2 if g.count("luck") else 1)
		g.state.fishing+=1
		g.lib.sound("pluck")
		g.notice("+ "+g.item_name("fish"))
		hook=0.
	elif not water_close(): g.notice(g.tx("Подойдите к воде","Move closer to water"))
	elif fishing<=0:
		fishing=randf_range(2.5,6.)
		g.lib.sound("water1")

func attack():
	if recovery>.001 or g.guarding or g.state.energy<2: return
	if preview:
		place()
		return
	var id=g.selected if g.count(g.selected)>0 else ""
	if id=="rod":
		fish()
		return
	if g.state.wear.get(id,0)>=100:
		g.notice(g.tx("Нужен ремонт в рюкзаке","Repair it in your backpack"))
		return
	aim()
	var o=g.target
	var ranged=id in ["bow","crossbow"]
	var power=0.
	if ranged:
		var arrow=""
		for item in (["bolt"] if id=="crossbow" else ["pierce","flare","arrow"]):
			if g.count(item):
				arrow=item
				break
		if not arrow:
			g.notice(g.tx("Нет боеприпасов","Out of ammunition"))
			return
		if not g.count("quiver") or randf()>.32: g.give(arrow,-1)
		power={"bolt":10.,"pierce":8.,"flare":7.,"arrow":5.}[arrow]
		g.lib.sound("bow")
	elif id=="bomb":
		g.give(id,-1)
		g.lib.sound("drum")
		for a in g.wild.mobs.duplicate():
			if a.p.distance_to(g.hero.position+g.facing()*3)<5: g.wild.damage(a,18.)
		recovery=.5
		duration=.5
		return
	elif id=="spade" and not o:
		g.give("clay",2)
		g.give("sand",1)
		g.lib.sound("dig")
		g.notice("+ 2 "+g.item_name("clay"))
	else: g.lib.sound("swing",.4)
	duration=.32 if id=="knife" else tier(id).period
	recovery=duration
	g.state.energy-=2.
	g.lib.pose.play("Mine" if id in ["axe","pick"] else "Attack",.05)
	if not o: return
	if o.has("mob"):
		if not ranged: power=tier(id).sword if id=="sword" else MELEE.get(id,1.)
		power+=g.state.skills.strength
		if g.buff("fury"): power*=1.6
		if g.count("edge"): power+=1
		g.lib.sound("hit")
		g.wild.damage(o,power)
		g.target=null
	elif o.hp>0 and not ranged:
		var tree=o.type in g.land.TREES
		var use_tool=id in ["axe","saw"] if tree else id in ["pick","mallet"]
		var strength=tier(id).power if use_tool else 1.
		if id=="saw" and tree: strength=6.
		if g.count("split" if tree else "quarry"): strength+=2.
		g.lib.sound("chop" if tree else ("pluck" if o.type=="Berry" else "rock"))
		o.hp-=strength
		if o.hp<=0:
			harvest(o,tree)
			shake=null
		else:
			shake=o.node
			base_rotation=shake.rotation
	else: return
	if id in g.db.tools: g.state.wear[id]=g.state.wear.get(id,0.)+tier(id).wear

func harvest(o,tree):
	var spec=g.db.objects[o.type]
	var n=spec[4]
	if tree or spec[3]=="stone": n+=g.state.skills.forage
	if o.type=="Berry" and g.selected=="sickle": n*=2
	g.give(spec[3],n)
	if tree:
		g.give("oak" if o.type in ["Oak","Maple"] else "fir",3)
		g.give("resin",1)
		g.lib.sound("thud")
	elif o.type in ["Vein","Ore"]:
		g.give("copper",3)
		g.give("iron",2)
		if o.p.y>12 or randf()<.12: g.give("star",2)
		if randf()<.2: g.give("gem",1)
	elif o.type=="Stone":
		g.give("coal",1)
		g.give("clay",1)
	g.state.xp+=4
	g.notice("+ %d  %s"%[n,g.item_name(spec[3])])
	g.state.gone[o.key]=1
	g.land.remove_obj(o,tree)
	g.target=null

func pet(a):
	if a.hostile:
		g.wild.wake(a)
		return
	if not a.pet:
		if g.state.pets.size()>=6 or not spend({"berry":2}):
			g.notice(g.tx("Нужны две ягоды и место в стае","Requires two berries and a free companion slot"))
			return
		g.state.pets.append(a.type)
		a.pet=true
		g.lib.sound("bell")
	elif a.type in ["Deer","Boar"]: g.wild.mount=a
	elif a.type in ["Hen","Cow","Ewe"]:
		var drop={"Hen":"egg","Cow":"milk","Ewe":"wool"}[a.type]
		if g.buff(drop): return
		g.give(drop,3 if g.selected=="shears" and drop=="wool" else 1)
		g.state.boost[drop]=g.state.time+50
		g.notice("+ "+g.item_name(drop))

func interact():
	if g.wild.mount:
		g.wild.mount=null
		return
	aim()
	var o=g.target
	if not o:
		if water_close(): drink()
		elif g.selected in g.db.food: consume(g.selected)
		return
	if o.has("mob"):
		if o.p.distance_to(g.hero.position)<4.: pet(o)
	elif o.type=="Well": drink()
	elif o.type=="Chest":
		var id=o.key.get_slice("/",1)
		for s in g.db.places:
			if s.id==id: g.give(s.loot,s.amount)
		g.state.gold+=24
		if not o.key.begins_with("loot/"): g.state.shards+=2
		g.give("gem",1)
		g.give("iron",3)
		g.state.gone[o.key]=1
		g.land.remove_obj(o,false)
		g.target=null
		g.notice(g.tx("Сокровища   +24 монеты","Treasure   +24 coins"))
		g.lib.sound("bell")
	elif o.type=="Beacon": g.ui.open("map")
	elif o.type=="FarmGate":
		g.state.open[o.key]=not g.state.open.get(o.key,false)
		o.node.rotation.y+=PI*.5 if g.state.open[o.key] else -PI*.5
		g.lib.sound("door")
	elif o.type in STATIONS or o.type in ["Tent","Cabin","Table","Trader","Smith","Plot","Mill"]:
		g.ui.station=o
		g.ui.open("station")
	elif o.hp>0: attack()

func drink():
	g.state.water=100.
	if g.count("pail"): g.state.flasks=3
	if g.count("bottle"):
		g.give("bottle",-1)
		g.give("waterJar",1)
	g.lib.sound("water1")
	g.notice(g.tx("Жажда утолена","Thirst quenched"))

func sleep_at(o):
	if g.state.hour>=6: g.state.day+=1
	g.state.hour=7.
	g.state.life=100.
	g.state.warmth=100.
	g.state.energy=100.
	g.state.home=[o.p.x,o.p.z+o.radius+1.]
	g.ui.open("")
	if (g.season()==3)!=g.land.winter: g.land.reset()
	g.save(true)

func respawn():
	var h=g.state.home
	g.state.life=100.
	g.state.food=85.
	g.state.water=90.
	g.state.warmth=100.
	g.state.gold=floor(g.state.gold*.9)
	g.breath=12.
	g.travel({"x":h[0],"y":0.,"z":h[1]-5.5} if h else g.db.places[0])
