extends RefCounted
# Convert a zarya-world v1 export to native data. Never import scripts or resources.
static func num(x):
	return (x is float or x is int) and is_finite(x)
static func field(d,key,otherwise):
	return d[key] if d.has(key) and typeof(d[key])==typeof(otherwise) else otherwise
static func from_json(g,file):
	if not file is Dictionary or file.get("format")!="zarya-world" or file.get("version")!=1: return {}
	var old=field(file,"world",{})
	if old.get("version")!=2: return {}
	var player=field(old,"player",{})
	var bag=field(old,"inv",{})
	if not player or not bag: return {}
	for k in ["x","z","life","energy","food","day","hour","yaw","pitch"]:
		if not num(player.get(k)): return {}
	if abs(player.x)>10000 or abs(player.z)>10000: return {}
	var s=g.fresh(hash(str(old.get("seed","valley")))%99999999,old.get("mode")=="explore")
	for key in ["x","z","yaw","pitch"]: s[key]=player[key]
	for k in ["life","energy","food"]: s[k]=clampf(player[k],1,100)
	s.day=clampi(player.day,1,999999)
	s.hour=clampf(player.hour,0,23.999)
	s.inv.clear()
	for k in bag:
		if k in g.db.names and num(bag[k]) and bag[k]>0: s.inv[k]=clampi(bag[k],1,99999)
	if not s.inv: return {}
	for k in ["levels","wear"]:
		var values=field(old,k,{})
		for id in values:
			if id not in g.db.names or not num(values[id]): continue
			s[k][id]=clampi(values[id],1,5) if k=="levels" else clampf(100.-values[id],0.,100.)
	var slots=field(old,"slots",[])
	for i in mini(slots.size(),9):
		if slots[i] is String and g.db.names.has(slots[i]): s.hot[i]=slots[i]
	s.selected=s.hot[0]
	for site in g.db.places:
		if site.id in field(old,"visited",[]) and not site.id in s.visited: s.visited.append(site.id)
		if site.id==old.get("destination"): s.destination=site.id
	for p in field(old,"pets",[]):
		if p is Array and p.size() and p[0] in g.wild.PASSIVE and s.pets.size()<6: s.pets.append(p[0])
	for item in field(old,"builds",[]):
		if s.built.size()>=1500: return {}
		if not item is Array or item.size()<3 or item[0] not in g.db.build: continue
		if not num(item[1]) or not num(item[2]) or abs(item[1])>10000 or abs(item[2])>10000: continue
		var yaw=item[4] if item.size()>4 and num(item[4]) else 0.
		s.built["legacy/%d"%s.built.size()]={"type":item[0],"x":item[1],"z":item[2],"yaw":yaw}
	var journey=field(old,"journey",{})
	for k in ["xp","gold"]:
		if num(journey.get(k)): s[k]=clampi(journey[k],0,999999)
	var skills=field(journey,"skills",{})
	for k in s.skills:
		if num(skills.get(k)): s.skills[k]=clampi(skills[k],0,3)
	var valley=field(journey,"valley",{})
	var expedition=field(valley,"expedition",{})
	for k in ["shards","flasks","water","rations"]:
		if num(expedition.get(k)): s[k]=clampi(expedition[k],0,100)
	for k in ["coat","charm"]: s[k]=field(expedition,k,false)
	var book=field(valley,"huntBook",{})
	var kills=field(book,"kills",{})
	var spent=field(book,"spent",{})
	for k in kills:
		if k not in g.db.hunts or not num(kills[k]) or kills[k]<=0: continue
		s.kills[k]=clampi(kills[k],1,9999)
		var used=clampi(spent[k],0,9999) if num(spent.get(k)) else 0
		s.trophies[k]=max(0,s.kills[k]-used)
	for k in field(valley,"trophies",{}):
		if k in g.wild.BOSSES: s.kills[k]=1
	return s
