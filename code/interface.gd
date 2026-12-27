extends CanvasLayer
const INK="10232a"
const GOLD="ffbd58"
const CREAM="fff3d8"
const SEA="74d9c8"
const DIM="abbdbe"
const IDLE="19333bea"
const TINT="0e2229f6"
const atlas=preload("res://art/items.webp")
const gear=preload("res://art/gear.png")
var ids=JSON.parse_string(FileAccess.get_file_as_string("res://data/icons.json"))
var g
var page="menu"
var meter=Label.new()
var root=Control.new()
var hud=Control.new()
var overlay=Control.new()
var panel
var box
var list
var scroller
var station
var focus_slot=0
var chosen=1
var nav
var inspect_label
var toast
var toast_time=0.
var refresh_time=0.
var stats=[]
var slots=[]
var enemy
var danger
var where
var hotkey
var health_bar
var fonts=[]
var address
var gear_textures={}
var dirty=false
var hint
var accept_input=true

func t(ru,en): return g.tx(ru,en)
func put(p,node):
	p.add_child(node)
	return node
func cover(p,c):
	put(p,c)
	c.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	c.mouse_filter=Control.MOUSE_FILTER_IGNORE
	return c
func rect(c,x,y,w,h,ax=0.,ay=0.):
	c.set_anchor(SIDE_LEFT,ax)
	c.set_anchor(SIDE_RIGHT,ax)
	c.set_anchor(SIDE_TOP,ay)
	c.set_anchor(SIDE_BOTTOM,ay)
	c.position=Vector2(x,y)+c.get_parent().size*Vector2(ax,ay)
	c.size=Vector2(w,h)
	return c
func skin(c,border="",r=10,pad=0):
	var sb=StyleBoxFlat.new()
	sb.bg_color=Color(c)
	sb.set_corner_radius_all(r)
	if border:
		sb.border_color=Color(border)
		sb.set_border_width_all(2)
	for side in 4: sb.set_content_margin(side,pad)
	return sb
func card(p,c=TINT,b="",r=14):
	var node=put(p,Panel.new())
	node.mouse_filter=Control.MOUSE_FILTER_IGNORE
	node.add_theme_stylebox_override("panel",skin(c,b,r))
	return node
func stack(p,horizontal=false,gap=10):
	var node=put(p,HBoxContainer.new() if horizontal else VBoxContainer.new())
	node.add_theme_constant_override("separation",gap)
	return node
func wide(node):
	node.size_flags_horizontal=Control.SIZE_EXPAND_FILL
	return node
func spacer(p,height=0):
	var node=put(p,Control.new())
	node.custom_minimum_size.y=height
	return wide(node)
func font(node,n,c,serif=false):
	node.add_theme_font_override("font",fonts[1 if serif else 0])
	node.add_theme_font_size_override("font_size",n)
	node.add_theme_color_override("font_color",Color(c))
func label(p,msg,n=20,c=CREAM,serif=false,center=false):
	var node=put(p,Label.new())
	node.text=msg
	font(node,n,c,serif)
	if center: node.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	node.vertical_alignment=VERTICAL_ALIGNMENT_CENTER
	return node
func prose(p,msg,c=DIM):
	var node=label(p,msg,19,c)
	node.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
	return node
func btn(p,msg,action,primary=false,w=0,h=50):
	var b=put(p,Button.new())
	b.text=msg
	b.custom_minimum_size=Vector2(w,h)
	b.focus_mode=Control.FOCUS_NONE
	b.mouse_default_cursor_shape=Control.CURSOR_POINTING_HAND
	font(b,19,INK if primary else CREAM)
	b.add_theme_color_override("font_hover_color",Color(INK if primary else "ffffff"))
	b.add_theme_color_override("font_pressed_color",Color(INK))
	b.add_theme_color_override("font_disabled_color",Color("849699"))
	b.add_theme_stylebox_override("normal",skin(GOLD if primary else IDLE,"" if primary else "52707870",9,8))
	b.add_theme_stylebox_override("hover",skin("ffdb88" if primary else "30535b",GOLD if primary else "669d9b",9,8))
	b.add_theme_stylebox_override("pressed",skin(SEA,"",9,8))
	b.add_theme_stylebox_override("disabled",skin("1c32364d","354f55",9,8))
	b.pressed.connect(func():
		g.lib.sound("click",.42)
		action.call())
	return b
func link(p,msg,to,primary=false,w=0,h=50):
	return btn(p,msg,open.bind(to),primary,w,h)
func icon_texture(id):
	if not gear_textures.has(id):
		var tex=AtlasTexture.new()
		var i=g.db.icons.find(id)
		var cols=10
		var s=64
		tex.atlas=atlas
		if i<0:
			i=ids.find(id)
			cols=8
			s=128
			tex.atlas=gear
		tex.region=Rect2(i%cols*s,floori(float(i)/cols)*s,s,s)
		gear_textures[id]=tex
	return gear_textures[id]
func icon(p,id,s=44):
	var n=put(p,TextureRect.new())
	n.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	n.stretch_mode=TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	n.custom_minimum_size=Vector2(s,s)
	if id: n.texture=icon_texture(id)
	n.mouse_filter=Control.MOUSE_FILTER_IGNORE
	return n

func setup(game):
	g=game
	var regular=FontVariation.new()
	regular.base_font=preload("res://art/latin.ttf")
	regular.variation_opentype={TextServerManager.get_primary_interface().name_to_tag("wght"):650}
	var ru=FontVariation.new()
	ru.base_font=preload("res://art/cyrillic.ttf")
	ru.variation_opentype=regular.variation_opentype
	regular.fallbacks=[ru,ThemeDB.fallback_font]
	var title=FontVariation.new()
	title.base_font=preload("res://art/title.ttf")
	title.fallbacks=[regular]
	fonts=[regular,title]
	cover(self,root)
	cover(root,hud)
	cover(root,overlay)
	draw_hud()
	toast=rect(label(root,"",20,CREAM,false,true),-480,108,960,45,.5,0)
	toast.add_theme_constant_override("outline_size",7)
	toast.add_theme_color_override("font_outline_color",Color("0d222ade"))
	rect(put(root,meter),-472,7,446,32,1,0)
	font(meter,17,SEA)
	meter.horizontal_alignment=HORIZONTAL_ALIGNMENT_RIGHT
	meter.add_theme_constant_override("outline_size",5)
func notify(msg):
	toast.text=msg
	toast_time=3.
	toast.show()
func fade(side=false):
	if not side:
		var plane=cover(overlay,ColorRect.new())
		plane.color=Color("071921ac")
		return
	var screen=cover(overlay,TextureRect.new())
	screen.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	var grad=GradientTexture2D.new()
	grad.gradient=Gradient.new()
	grad.gradient.offsets=PackedFloat32Array([0.,.26,.68,1.])
	grad.gradient.colors=PackedColorArray([Color("081c24fb"),Color("0b2129cf"),Color("0b212909"),Color("081c241a")])
	screen.texture=grad

func open(to):
	page=to
	refresh_time=0.
	for c in overlay.get_children():
		overlay.remove_child(c)
		c.queue_free()
	hud.visible=not page
	Input.mouse_mode=Input.MOUSE_MODE_CAPTURED if not page else Input.MOUSE_MODE_VISIBLE
	scroller=null
	if not to:
		refresh(0.)
		return
	toast.hide()
	toast_time=0.
	if page=="photo": return
	if page=="menu":
		main()
		return
	if page=="dress":
		dress()
		return
	fade()
	if page in ["pause","dead","victory","worlds","new"]:
		simple()
		return
	var names={"bag":t("Рюкзак","Backpack"),"hand":t("Ручная работа","Crafting"),
		"map":t("Карта долины","Valley map"),"hunt":t("Бестиарий","Bestiary"),
		"journal":t("Дневник","Journal"),"season":t("Календарь","Seasons"),
		"controls":t("Управление","Controls"),"settings":t("Настройки","Settings")}
	var heading=g.item_name(station.type) if page=="station" else names.get(page,"")
	panel=rect(card(overlay,TINT,"456069"),-503,-352,1006,704,.5,.5)
	rect(label(panel,heading,43,CREAM,true),34,12,820,66)
	rect(btn(panel,t("Назад   Esc","Back   Esc"),back),820,22,154,48)
	scroller=rect(put(panel,ScrollContainer.new()),32,92,944,585)
	scroller.horizontal_scroll_mode=ScrollContainer.SCROLL_MODE_DISABLED
	list=wide(stack(scroller,false,12))
	match page:
		"settings": settings()
		"controls": controls()
		"hand": recipes("hand")
		"station": work()
		"bag": bag()
		"journal": journal()
		"season": season()
		"map": valley()
		"hunt": hunts()
func redraw():
	var scroll=scroller.scroll_vertical if scroller else 0
	open(page)
	if scroller: scroller.set_deferred("scroll_vertical",scroll)
func back():
	match page:
		"menu","dead": return
		"": open("pause")
		"new": open("worlds")
		"settings","controls","worlds","dress":
			g.preferences()
			if dirty:
				g.land.reset()
				g.target=null
				dirty=false
			open("pause" if g.active else "menu")
		_: open("")
func leave():
	g.shutdown()
func language():
	g.config.en=not g.config.en
	g.preferences()
	redraw()
func main():
	fade(true)
	var x=92
	rect(label(overlay,t("Д О Л И Н А    В Е Т Р О В","V A L L E Y    O F    W I N D S"),18,GOLD),x+5,-326,510,40,0,.5)
	rect(label(overlay,t("ЗАРЯ","ZARYA"),125,CREAM,true),x,-313,610,175,0,.5)
	rect(card(overlay,GOLD,"",1),x+5,-128,72,4,0,.5)
	box=rect(stack(overlay,false,12),x+3,-82,375,394,0,.5)
	var data=g.slot_data(g.slot)
	if data:
		btn(box,t("Продолжить","Continue")+"     /     "+t("День ","Day ")+str(int(data.day)),g.begin.bind(g.slot),true,0,66)
		link(box,t("Мои миры","My worlds"),"worlds")
	else:
		link(box,t("Начать игру","Start game"),"worlds",true,0,66)
	link(box,t("Персонаж","Character"),"dress")
	link(box,t("Настройки","Settings"),"settings")
	var row=stack(box,true,12)
	wide(link(row,t("Управление","Controls"),"controls"))
	btn(row,t("Выход","Exit"),leave,false,136)
	rect(btn(overlay,t("RU    /    EN","EN    /    RU"),language),-176,39,133,46,1)
	rect(label(overlay,"ZARYA    /    0.1.0     ·     WINDOWS",15,DIM),x+4,-64,400,30,0,1)

func simple():
	panel=rect(card(overlay,TINT,"466168"),-277,-284,554,568,.5,.5)
	box=rect(stack(panel,false,14),36,28,482,518)
	var titles={"worlds":t("Мои миры","My worlds"),"new":t("Новый мир","New world"),"pause":t("Пауза","Paused"),"dead":t("Вы погибли","You fell"),"victory":t("Свет вернулся","Light restored")}
	label(box,titles[page],46,CREAM,true)
	match page:
		"worlds":
			for i in range(1,4):
				var row=stack(box,true)
				var data=g.slot_data(i)
				var number="0%d     /     "%i
				if data:
					wide(btn(row,number+t("День ","Day ")+str(int(data.day))+"   ·   "+t("Играть","Play"),g.begin.bind(i),true,0,75))
					btn(row,t("Заново","Restart"),select_world.bind(i),false,116,75)
				else: wide(btn(row,number+t("Создать мир","Create world"),select_world.bind(i),i==1,0,75))
			btn(box,t("Импорт старого мира из JSON","Import legacy world JSON"),import_old)
			btn(box,t("Назад","Back"),back)
		"new":
			prose(box,t("Выберите режим. В выживании следите за голодом, жаждой и холодом.","Choose a mode. In survival, watch your hunger, thirst and temperature."))
			if g.slot_data(chosen): prose(box,t("Создание заменит сохранение в слоте ","Creating replaces the save in slot ")+str(chosen),GOLD)
			btn(box,t("Выживание","Survival"),g.begin.bind(chosen,true,false),true,0,66)
			btn(box,t("Исследование без урона","Explore without damage"),g.begin.bind(chosen,true,true))
			link(box,t("Назад","Back"),"worlds")
		"pause":
			link(box,t("Продолжить","Resume"),"",true,0,62)
			link(box,t("Настройки","Settings"),"settings")
			link(box,t("Управление","Controls"),"controls")
			link(box,t("Дневник","Journal"),"journal")
			btn(box,t("Сохранить и выйти в меню","Save and return to title"),g.menu)
			btn(box,t("Выйти из игры","Quit game"),leave)
		"dead":
			prose(box,t("Вы оставили на тропе десятую часть монет. Снаряжение осталось с вами.","You lost a tenth of your coins. Your equipment is safe."))
			btn(box,t("Вернуться домой","Return home"),g.play.respawn,true)
		"victory":
			prose(box,t("Затмение рассеялось. Долина снова открыта для путешествий.","The eclipse has ended. The valley is yours to explore."))
			link(box,t("Продолжить путь","Keep exploring"),"",true)
func select_world(i):
	chosen=i
	open("new")

func dress():
	var p=rect(card(overlay,TINT,"587275"),-598,-340,528,680,1,.5)
	box=rect(stack(p,false,12),31,21,466,646)
	label(box,t("Странник","Traveler"),44,CREAM,true)
	var fields=t(["Куртка","Отделка","Брюки","Глаза","Сапоги"],["Jacket","Trim","Pants","Eyes","Boots"])
	for i in 5:
		label(box,fields[i],17,DIM)
		var row=stack(box,true,10)
		var colors=g.lib.PALETTES[i]
		for j in colors.size():
			var b=btn(row,"",paint.bind(i,j),false,57,41)
			b.add_theme_stylebox_override("normal",skin(colors[j],"ffffff" if g.config.look[i]==j else "",7))
			b.add_theme_stylebox_override("hover",skin(colors[j],GOLD,7))
	var row=stack(box,true)
	for i in 3: wide(btn(row,t(["Капюшон","Уши","Перья"],["Hood","Ears","Feathers"])[i],paint.bind(5,i),g.config.look[5]==i))
	btn(box,t("Готово","Done"),back,true)
	var banner=rect(card(overlay),-206,-100,412,55,.31,1)
	rect(label(banner,t("Зажмите ЛКМ и тяните для поворота","Drag with the left button to rotate"),17,CREAM,false,true),0,0,412,55)
func paint(i,j):
	g.config.look[i]=j
	g.lib.style(g.config.look)
	redraw()

func draw_hud():
	var block=rect(card(hud,"0d242adc","40545b9f"),26,27,309,145)
	for i in 5:
		var name_label=rect(label(block,"",15,CREAM),15,9+i*25,100,24)
		var back_bar=rect(card(block,"ffffff21","",4),111,18+i*25,143,8)
		var bar=rect(card(back_bar,["ff775e","7dddb0","ffc964","63bdf6","f49959"][i],"",4),0,0,143,8)
		var value=rect(label(block,"",15,CREAM,false,true),257,9+i*25,46,24)
		stats.append([name_label,bar,value])
	where=rect(card(hud,"0a1e24db"),-197,27,394,64,.5)
	nav=rect(label(where,"",18,CREAM,false,true),0,2,394,32)
	address=rect(label(where,"",15,SEA,false,true),0,32,394,26)
	var aim=rect(card(hud,"fff9dd","13283389",6),-5,-5,10,10,.5,.5)
	danger=cover(hud,ColorRect.new())
	hint=rect(card(hud,"0d2229d9"),-245,47,490,44,.5,.5)
	inspect_label=rect(label(hint,"",18,CREAM,false,true),0,0,490,44)
	hotkey=rect(label(hud,"",20,CREAM,false,true),-530,-160,1060,44,.5,1)
	hotkey.add_theme_constant_override("outline_size",7)
	hotkey.add_theme_color_override("font_outline_color",Color("10242ae0"))
	enemy=rect(card(hud),-243,172,486,62,.5)
	rect(label(enemy,"",18,CREAM,false,true),0,1,486,34)
	rect(card(enemy,"3a3236","",4),14,41,458,9)
	health_bar=rect(card(enemy,"f27957","",4),14,41,458,9)
	for i in 9:
		var base=rect(card(hud,"10232be0","607779c2",10),-365+i*82,-107,75,78,.5,1)
		var pic=rect(icon(base,"",50),14,14,50,50)
		rect(label(base,str(i+1),14,DIM),7,2,16,22)
		var amount=rect(label(base,"",15,CREAM),25,53,44,22)
		amount.horizontal_alignment=HORIZONTAL_ALIGNMENT_RIGHT
		slots.append([base,pic,amount,false])
func refresh(dt):
	meter.visible=g.config.meter and not page
	if toast_time>0:
		toast_time-=dt
		toast.modulate.a=clampf(toast_time*2,0,1)
		if toast_time<=0: toast.hide()
	refresh_time-=dt
	if refresh_time>0: return
	refresh_time=.09
	if page:
		if page=="station" and g.play.collect_jobs(): redraw()
		return
	var s=g.state
	var names=t(["Здоровье","Силы","Сытость","Вода","Тепло"],["Health","Energy","Food","Water","Warmth"])
	var values=[s.life,s.energy,s.food,s.water,s.warmth]
	for i in 5:
		stats[i][0].text=names[i]
		stats[i][1].size.x=clamp(values[i],0,100)*1.43
		stats[i][2].text=str(int(values[i]))
	danger.color=Color(1,.12,.03,max(0.,g.kick*.72))
	var cardinal=t(["С","СВ","В","ЮВ","Ю","ЮЗ","З","СЗ"],["N","NE","E","SE","S","SW","W","NW"])
	nav.text="%s     /     %s %d      %02d:%02d"%[cardinal[posmod(roundi(-(g.yaw+g.head)*4/PI),8)],t("День","Day"),s.day,s.hour,fmod(s.hour,1.)*60]
	var sites=g.db.places if s.destination!="pin" else [{"x":s.pin[0],"z":s.pin[1],"id":"pin"}]
	for site in sites:
		if site.id!=s.destination: continue
		var vec=Vector2(site.x-g.hero.position.x,site.z-g.hero.position.z)
		var a=wrapf(atan2(vec.x,-vec.y)+g.yaw+g.head,-PI,PI)
		address.text=("%s   %d "+t("м","m"))%[g.place_name(site) if site.id!="pin" else t("Метка","Pin"),vec.length()]
		if abs(a)>.14: address.text=("<    "+address.text if a<0 else address.text+"    >")
	var o=g.target
	var msg=""
	if o:
		if o.has("mob"):
			msg=g.wild.title(o)
			if not o.hostile: msg+="    ·    E    "+t("Контакт","Interact")
			elif not o.mask: msg+="    ·    %d / %d"%[ceil(o.hp),o.max_hp]
		else:
			msg=g.item_name(o.type)
			if o.hp>0: msg+="    ·    "+t("ЛКМ","LMB")+"    %d"%ceil(o.hp)
			else: msg+="     /     E"
			if s.built.has(o.key): msg+=t("    X  Разобрать","    X  Pack up")
	elif g.play.water_close(): msg=t("E    Выпить воды","E    Drink water")
	if g.wild.mount: msg=t("E    Спешиться","E    Dismount")
	if g.play.fishing>0: msg=t("Ждите поклёвки…","Waiting for a bite…")
	if g.play.hook>0: msg=t("ЛКМ    Подсечь!","LMB    Reel in!")
	if g.swim: msg+="    "+t("Воздух ","Air ")+str(int(g.breath))
	if g.play.preview: msg=t("ЛКМ    Поставить      /      R    Повернуть","LMB    Place      /      R    Rotate")
	hint.visible=msg!=""
	inspect_label.text=msg
	var b=g.wild.boss
	enemy.visible=b!=null
	if b:
		enemy.get_child(0).text=g.wild.title(b)+"   ·   %d / %d"%[ceil(b.hp),b.max_hp]
		health_bar.size.x=458*b.hp/b.max_hp
	var id=g.selected
	hotkey.text=g.item_name(id)+"    ·    "+(t("Нет в рюкзаке","Missing") if not g.count(id) else (str(roundi(100.-s.wear.get(id,0)))+"%" if id in g.db.tools else str(g.count(id))))
	for i in 9:
		var slot=slots[i]
		var key=s.hot[i]
		var on=key==id
		if slot[3]!=on:
			slot[3]=on
			slot[0].add_theme_stylebox_override("panel",skin("573e20eb" if on else "10232be0",GOLD if on else "607779c2",10))
		slot[1].texture=icon_texture(key)
		slot[1].modulate.a=1. if g.count(key)>0 else .23
		slot[2].text=str(g.count(key)) if g.count(key)>1 else ""

func section(title):
	label(list,title,23,SEA)
func row_text(msg):
	var row=stack(list,true,12)
	wide(label(row,msg,19))
	return row
func value_text(key,n):
	if key=="resolution":
		var size=DisplayServer.window_get_size()
		return "%d%%     %d × %d"%[n,roundi(size.x*n*.01),roundi(size.y*n*.01)]
	if key=="fps" and n==0: return t("Без лимита","Uncapped")
	if key=="msaa": return ["0","2×","4×","8×"][int(n)]
	return str(int(n))
func adjust(key,n):
	if g.config[key]==n: return
	g.config[key]=n
	if key=="grass": dirty=true
	if key in ["resolution","adaptive"]: g.buffer=1.
	g.apply_video()
func slider(msg,key,lo,hi,step=1):
	var row=row_text(msg)
	var s=put(row,HSlider.new())
	s.min_value=lo
	s.max_value=hi
	s.step=step
	s.value=g.config[key]
	s.custom_minimum_size=Vector2(361,42)
	s.focus_mode=Control.FOCUS_NONE
	s.add_theme_stylebox_override("grabber_area",skin(GOLD,"",4,4))
	s.add_theme_stylebox_override("slider",skin("3d5863","",4,4))
	var v=label(row,value_text(key,s.value),18,GOLD)
	v.horizontal_alignment=HORIZONTAL_ALIGNMENT_RIGHT
	v.custom_minimum_size.x=206
	s.value_changed.connect(func(n):
		adjust(key,n)
		v.text=value_text(key,n))
func toggle(msg,key):
	var row=row_text(msg)
	var b=btn(row,t("Вкл.","On") if g.config[key] else t("Выкл.","Off"),func():
		adjust(key,not g.config[key])
		redraw(),g.config[key],120,40)
func profile(n):
	var keys=["resolution","shadows","distance","grass","msaa","weather","water","clouds","adaptive"]
	var settings_list=[[58,0,48,0,0,false,false,0,true],[85,1,82,2,0,true,true,2,true],[100,3,144,3,2,true,true,3,false]]
	for i in keys.size(): g.config[keys[i]]=settings_list[n][i]
	dirty=true
	g.buffer=1.
	g.apply_video()
	redraw()
func settings():
	var row=stack(list,true)
	for i in 3: wide(btn(row,t(["Скорость","Баланс","Качество"],["Performance","Balanced","Quality"])[i],profile.bind(i)))
	btn(row,t("Язык    RU","Language    EN"),language,false,206)
	section(t("Экран","Display"))
	slider(t("Разрешение 3D","3D resolution"),"resolution",25,100)
	prose(list,t("Ползунок меняет разрешение мира. Интерфейс остаётся чётким. Автоподстройка может временно снижать выбранное значение.","This changes the 3D render size. The interface stays sharp. Adaptive scaling may temporarily reduce the selected resolution."))
	toggle(t("Автоподстройка разрешения","Adaptive resolution"),"adaptive")
	toggle(t("Полный экран     F11","Fullscreen     F11"),"fullscreen")
	toggle(t("Вертикальная синхронизация","Vertical sync"),"vsync")
	slider(t("Ограничение FPS","Frame rate limit"),"fps",0,180,15)
	toggle(t("FPS и самый долгий кадр","FPS and slowest frame"),"meter")
	section(t("Детализация мира","World detail"))
	slider(t("Дальность обзора","View distance"),"distance",48,144,2)
	slider(t("Дальность теней","Shadow range"),"shadows",0,3)
	slider(t("Сглаживание MSAA","MSAA"),"msaa",0,3)
	slider(t("Густота травы","Grass density"),"grass",0,3)
	slider(t("Облачность","Cloud cover"),"clouds",0,3)
	toggle(t("Волны на воде","Water ripples"),"water")
	toggle(t("Дождь и снег","Rain and snow"),"weather")
	section(t("Камера и звук","Camera and sound"))
	slider(t("Угол обзора","Field of view"),"fov",55,105)
	slider(t("Чувствительность мыши","Mouse sensitivity"),"sens",20,200,5)
	toggle(t("Покачивание при ходьбе","Head bob"),"bob")
	slider(t("Общая громкость","Master volume"),"sound",0,100)
	slider(t("Музыка","Music"),"music",0,100)
func controls():
	var keys=["W A S D    /    Shift    /    Ctrl","Space    /    Q","Alt   +   Mouse    /    V","LMB    /    RMB","E    /    T","1 – 9","B    /    C","R    /    X","J    /    M","N    /    H","P    /    F12","F5    /    F11"]
	var text=t(["Ходьба, бег, приседание или нырок","Прыжок и уклонение","Свободный взгляд и смена камеры","Удар, добыча или стройка и блок","Действие и использование предмета","Быстрый выбор или колесо мыши","Рюкзак и создание предметов","Поворот и разбор постройки","Дневник и карта","Бестиарий и сезоны","Скрыть интерфейс и сделать снимок","Сохранить мир и полный экран"],
	["Move, sprint, crouch or dive","Jump and dodge","Look around and switch view","Attack, harvest or build and block","Interact and use selected item","Quick slots or mouse wheel","Backpack and crafting","Rotate and dismantle","Journal and map","Bestiary and seasons","Hide interface and take screenshot","Save and fullscreen"])
	for i in keys.size(): label(row_text(text[i]),keys[i],19,GOLD)
	prose(list,t("Для рыбалки забросьте удочку у воды и снова нажмите ЛКМ при поклёвке. Подойдите к животному с двумя ягодами и нажмите E. На прирученном олене или кабане можно ездить.","Cast near water and click again on a bite. Approach an animal with two berries and press E. Tamed deer and boars can be ridden."))

func pick(id):
	var hot=g.state.hot
	var old=hot.find(id)
	if old>=0: hot[old]=hot[focus_slot]
	hot[focus_slot]=id
	g.equip(id)
	open("")
func repair(id):
	if g.play.spend({"stone":1,"wood":1}):
		g.state.wear[id]=0.
		g.lib.sound("metal")
		redraw()
func eat(id):
	g.play.consume(id)
	redraw()
func bag():
	var row=row_text(t("Быстрый слот","Quick slot"))
	for i in 9: btn(row,str(i+1),func():
		focus_slot=i
		redraw(),i==focus_slot,48,45)
	link(row,t("Создание","Craft"),"hand",false,149,45)
	prose(list,t("Выберите номер, затем назначьте предмет в этот слот.","Choose a slot number, then assign an item."))
	section(t("Монеты   ","Coins   ")+str(int(g.state.gold))+"    /    "+t("Опыт   ","XP   ")+str(int(g.state.xp)))
	for id in g.state.inv:
		var r=stack(list,true,12)
		icon(r,id)
		var title=g.item_name(id)+"   × "+str(g.count(id))
		if id in g.db.tools: title+="    /    %d%%  ·  %d"%[100-g.state.wear.get(id,0),g.play.level(id)]
		wide(label(r,title,19))
		if g.state.wear.get(id,0)>0:
			btn(r,t("Ремонт","Repair"),repair.bind(id),false,133,46).disabled=g.count("wood")==0 or g.count("stone")==0
		if id in g.play.ARMOR:
			btn(r,t("Снять","Remove") if g.state.armor==id else t("Надеть","Wear"),eat.bind(id),false,125,46)
		if id in g.db.food or id in g.play.POTIONS: btn(r,t("Применить","Use"),eat.bind(id),true,148,46)
		btn(r,t("В слот ","Assign ")+str(focus_slot+1),pick.bind(id),false,139,46)
func ingredients(cost):
	var names=[]
	for k in cost: names.append("%s %d/%d"%[g.item_name(k),g.count(k),cost[k]])
	return "    ".join(names)
func make(r):
	g.play.craft(r)
	redraw()
func recipes(id):
	if id=="Bench":
		for kind in g.state.trophies:
			if kind in ["titan","dragon","eclipse"] or g.state.trophies[kind]<1: continue
			btn(list,g.db.hunts[kind].loot[int(g.config.en)]+t("    /    Обменять на 12 монет и 16 опыта","    /    Trade for 12 coins and 16 XP"),trade_trophy.bind(kind))
	if id=="Fire":
		pay(t("Ягодный отвар","Berry tea"),{"berry":2,"wood":1},tea)
		pay(t("Рыбная похлёбка","Fish chowder"),{"fish":1,"carrot":1},soup)
		pay(t("Сушёное мясо  ×2","Dried meat  ×2"),{"meat":1,"wood":1},func(): g.state.rations+=2)
	var timed=id in ["Fire","Furnace","Kiln","Smoker","Dryer"]
	if timed:
		section(t("Обработка за 4 секунды","Processing takes 4 seconds"))
		for job in g.state.jobs: label(list,g.item_name(job.id)+"    ·    "+t("Готовится…","In progress…"),18,GOLD)
	else: section(t("Рецепты","Recipes"))
	link(list,t("Открыть рюкзак","Open backpack"),"bag")
	var items=[]
	for r in g.db.recipes:
		if r.at==id and (r.tier<=1 or g.play.level(r.id)+1==r.tier):
			if g.play.can_make(r): items.push_front(r)
			else: items.append(r)
	for r in items:
		var row=stack(list,true,15)
		icon(row,r.id,54)
		var sub=wide(stack(row,false,2))
		var s=g.item_name(r.id)
		if r.n>1: s+="  × %d"%r.n
		if r.tier>1: s+="   /   "+t("Уровень ","Level ")+str(int(r.tier))
		label(sub,s,20,CREAM)
		prose(sub,ingredients(r.cost))
		var ready=g.play.can_make(r)
		btn(row,t("Создать","Craft") if r.tier==1 else t("Улучшить","Upgrade"),make.bind(r),ready,151,48).disabled=not ready
func work():
	var id=station.type
	if id in g.play.STATIONS:
		recipes(id)
		return
	if id=="Plot":
		if not g.state.irrigated.has(station.key):
			btn(list,t("Автополив    /    1 осколок льда","Irrigation    /    1 ice shard"),upgrade_plot).disabled=g.state.shards<1
		var crop=g.state.crops.get(station.key)
		if crop:
			var wait=max(0,ceili(crop.finish-Time.get_unix_time_from_system()))
			section(g.item_name(crop.id))
			btn(list,t("Собрать","Harvest")+"    %d "%wait+t("с","s") if wait else t("Собрать","Harvest"),harvest_crop,true).disabled=wait>0
			btn(list,t("Проверить рост","Check growth"),redraw)
		else:
			prose(list,t("Посадка стоит 1 монету. Урожай созреет за минуту. С мотыгой урожай вдвое больше.","Planting costs one coin. Crops mature in a minute. A hoe doubles the yield."))
			for key in g.play.CROPS:
				var row=row_text(g.item_name(key))
				btn(row,t("Посадить","Plant"),plant.bind(key),true,141,42).disabled=g.state.gold<1
	elif id in ["Tent","Cabin","Table"]:
		if id=="Cabin" and not g.state.tanks.has(station.key):
			pay(t("Бак для воды","Water tank"),{"planks":3,"iron":1},func(): g.state.tanks[station.key]=true)
		if id!="Table":
			btn(list,t("Спать до рассвета и назначить дом","Sleep until dawn and set home"),g.play.sleep_at.bind(station),true)
		section(t("Домашний сундук","Home chest"))
		for key in g.state.stash:
			btn(row_text("%s    × %d"%[g.item_name(key),g.state.stash[key]]),t("Забрать","Take"),transfer.bind(key,false))
		section(t("Рюкзак","Backpack"))
		for key in g.state.inv:
			btn(row_text("%s    × %d"%[g.item_name(key),g.count(key)]),t("Положить","Store"),transfer.bind(key,true))
	elif id=="Mill":
		var r={"id":"bread","n":2,"cost":{"wheat":3},"at":"Mill","tier":1}
		btn(list,t("Хлеб  ×2    /    ","Bread  ×2    /    ")+ingredients(r.cost),make.bind(r),true).disabled=not g.play.can_make(r)
	elif id in ["Trader","Smith"]:
		section(t("Монеты  ","Coins  ")+str(int(g.state.gold)))
		var goods={"wheat":3,"berry":1,"milk":6,"egg":5,"wool":5,"meat":4,"hide":8,"fish":4,"wood":2,"stone":2,"bread":8} if id=="Trader" else {"iron":8,"copper":7,"star":30,"gem":24,"coal":4,"arrow":2,"sword":20,"shield":25}
		for key in goods:
			var row=row_text(g.item_name(key)+"    ×"+str(g.count(key)))
			var price=goods[key]
			btn(row,t("Купить  ","Buy  ")+str(price),trade.bind(key,price,1),true,160,45).disabled=g.state.gold<price
			btn(row,t("Продать  ","Sell  ")+str(ceili(price*.45)),trade.bind(key,-ceili(price*.45),-1),false,159,45).disabled=g.count(key)<1
		if id=="Trader":
			for kind in ["Cow","Hen","Ewe","Pig"]:
				btn(list,t("Купить   ","Adopt   ")+g.item_name(kind)+"   /   35",adopt.bind(kind)).disabled=g.state.gold<35 or g.state.pets.size()>=6
			if not g.state.boat: btn(list,t("Купить лодку   /   50","Buy boat   /   50"),boat).disabled=g.state.gold<50
func boat():
	g.state.boat=true
	g.state.gold-=50
	redraw()
func adopt(kind):
	g.state.gold-=35
	g.state.pets.append(kind)
	g.wild.spawn(kind,g.hero.position+Vector3(2,0,1),"",true)
	redraw()
func trade(key,price,n):
	if g.count(key)+n<0 or g.state.gold<price: return
	g.give(key,n)
	g.state.gold-=price
	g.lib.sound("bell",.4)
	redraw()
func transfer(id,store):
	var s=g.state.stash
	var n=1 if store else -1
	s[id]=s.get(id,0)+n
	if s[id]==0: s.erase(id)
	g.give(id,-n)
	if g.selected==id: g.equip(id)
	redraw()
func plant(id):
	g.state.gold-=1
	g.state.crops[station.key]={"id":id,"finish":Time.get_unix_time_from_system()+(30 if g.state.irrigated.has(station.key) else 60)}
	g.lib.prop("Harvest",station.node)
	redraw()
func harvest_crop():
	var crop=g.state.crops[station.key]
	if crop.finish>Time.get_unix_time_from_system(): return
	g.give(crop.id,8 if g.count("hoe") else 4)
	g.state.crops.erase(station.key)
	for n in station.node.get_children(): n.queue_free()
	g.lib.sound("pluck")
	redraw()

func journal():
	var top=stack(list,true)
	for pair in [["map",t("Карта","Map")],["hunt",t("Бестиарий","Bestiary")],["season",t("Календарь","Calendar")]]:
		wide(link(top,pair[1],pair[0]))
	section(t("Путь странника","Traveler's path"))
	var done=[g.state.built.values().any(func(o): return o.type=="Bench"),g.state.visited.has("maples"),g.state.kills.has("titan"),g.state.kills.has("dragon"),g.state.kills.has("eclipse")]
	var objectives=t(["Создайте верстак на C. Выберите его и установите левой кнопкой мыши.","Пройдите на запад к Рыжей роще.","Победите Королеву пауков и Лесного титана в роще.","На севере, в Белом бору, одолейте дракона.","После титана и дракона отправляйтесь к Южному огню и остановите Затмение."],["Press C to craft a bench. Select it and place it with the left mouse button.","Reach Maple Grove to the west.","Defeat the Spider Queen, then the Forest Titan in the grove.","Defeat the dragon at White Pines in the north.","After both victories, stop Eclipse at Southern Light."])
	for i in objectives.size(): prose(list,(" +   " if done[i] else "  •   ")+objectives[i],SEA if done[i] else CREAM)
	skill_list()
	section(t("Заказы деревни","Village orders"))
	for pair in [["planks",6,18],["fish",3,24],["ironBar",4,40],["wheat",12,30]]:
		var row=row_text("%s   %d/%d     +%d"%[g.item_name(pair[0]),g.count(pair[0]),pair[1],pair[2]])
		btn(row,t("Сдать","Deliver"),deliver.bind(pair),false,150,41).disabled=g.count(pair[0])<pair[1]
	prose(list,t("Деревня на юго-востоке от лагеря, у отметки 52, 40. Вход в шахту у отметки 28, −5. Вода и ягоды помогают в долгом пути.","The village lies southeast of camp at 52, 40. The mine is at 28, −5. Take water and berries on long journeys."))
func deliver(pair):
	if not g.play.spend({pair[0]:pair[1]}): return
	g.state.gold+=pair[2]
	g.state.reputation+=1
	g.lib.sound("bell")
	redraw()
func season():
	var seasons=t(["Весна","Лето","Осень","Зима"],["Spring","Summer","Autumn","Winter"])
	var tips=t(["Лес оживает. В грядках можно выращивать восемь культур.","Пейте чаще. У колодца можно наполнить сосуд.","Готовьтесь к холодам. Сделайте тёплую одежду и факел.","Озёра покрываются льдом. Отогрейтесь у костра."],["Plant eight kinds of crops in farm plots.","Drink often. Fill bottles at the well.","Make warm clothing and a torch for winter.","Lakes freeze over. Stay near a fire to warm up."])
	section(t("Сегодня   ","Today   ")+seasons[g.season()]+"    ·    %d / 4"%[int(g.state.day-1)%4+1])
	field_kit()
	for i in 4:
		label(list,seasons[i],25,SEA if i==g.season() else CREAM)
		prose(list,tips[i])
func waypoint(site):
	g.state.destination=site.id
	open("")
func valley():
	var p=g.hero.position
	section("%s   %d, %d     /     %d  %s"%[t("Моя позиция","My location"),p.x,p.z,g.state.visited.size(),t("мест открыто","places found")])
	var chart=preload("res://code/atlas.gd").new()
	chart.setup(g,fonts[0])
	list.add_child(chart)
	prose(list,t("Щёлкните по карте для своей метки. К открытым местам можно перейти сразу.","Click the map to set a waypoint. You can travel directly to discovered sites."))
	for site in g.db.places:
		var row=stack(list,true)
		var d=Vector2(site.x-p.x,site.z-p.z).length()
		wide(label(row,g.place_name(site)+"    ·    %d "%d+t("м","m"),21,CREAM))
		label(row,"%d, %d"%[site.x,site.z],17,DIM)
		btn(row,t("Метка","Mark"),waypoint.bind(site),site.id==g.state.destination,135,47)
		btn(row,t("Перейти","Travel"),g.travel.bind(site),false,152,47).disabled=not g.state.visited.has(site.id)
func track(id):
	if g.wild.track(id): open("")
	else: notify(t("Здесь нет подходящего места","No suitable spot nearby"))
func hunts():
	var available=g.wild.habitat()
	prose(list,t("Выследить противника можно в месте его обитания. Боссы встречаются на маршруте из дневника.","Track monsters in their natural habitat. Follow the journal to encounter bosses."))
	for id in g.db.hunts:
		var data=g.db.hunts[id]
		var row=row_text(g.item_name(id)+"     /     "+str(int(g.state.kills.get(id,0))))
		if id not in ["titan","dragon","eclipse"]:
			btn(row,t("Выследить","Track"),track.bind(id),id in available,152,43).disabled=not id in available or g.wild.mobs.size()>16
		prose(list,data.hint[int(g.config.en)])
		if g.state.trophies.has(id):
			label(list,data.loot[int(g.config.en)]+"   ×"+str(int(g.state.trophies[id])),17,GOLD)

func import_old():
	var window=FileDialog.new()
	window.use_native_dialog=true
	window.file_mode=FileDialog.FILE_MODE_OPEN_FILE
	window.access=FileDialog.ACCESS_FILESYSTEM
	window.title=t("Выберите резервную копию Zarya","Select Zarya world backup")
	window.filters=PackedStringArray(["*.json ; Zarya"])
	root.add_child(window)
	window.canceled.connect(window.queue_free)
	window.file_selected.connect(func(path):
		window.queue_free()
		var file=FileAccess.open(path,FileAccess.READ)
		if file and file.get_length()<8000000:
			var old=preload("res://code/legacy.gd").from_json(g,JSON.parse_string(file.get_as_text()))
			if old:
				for i in range(1,4):
					if not g.slot_data(i) and not FileAccess.file_exists(g.save_path(i)) and g.write_safe(g.save_path(i),old):
						open("worlds")
						notify(t("Прогресс перенесён в слот ","Progress imported into slot ")+str(i))
						return
		notify(t("Нужна копия Zarya v1 и пустой слот","Requires a Zarya v1 backup and an empty slot")))
	window.popup_centered_ratio(.75)

func trade_trophy(kind):
	if g.state.trophies.get(kind,0)<=0 or kind in ["titan","dragon","eclipse"]: return
	g.state.trophies[kind]-=1
	g.state.gold+=12
	g.state.xp+=16
	g.lib.sound("bell")
	redraw()
func learn(key):
	if skill_points()<=0 or g.state.skills[key]>=3: return
	g.state.skills[key]+=1
	g.lib.sound("bell")
	redraw()
func skill_points():
	var v=g.state.skills
	return maxi(0,floori(g.state.xp/60.)-int(v.strength+v.vigor+v.forage))
func skill_list():
	section(t("Навыки    /    Свободные очки   ","Skills    /    Points available   ")+str(skill_points()))
	var titles=t(["Сила    +1 к урону","Дыхание    −15% расхода сил при беге","Собиратель    +1 к добыче камня и дерева"],["Strength    +1 damage","Vigor    −15% stamina drain when sprinting","Foraging    +1 wood and stone yield"])
	var keys=["strength","vigor","forage"]
	for i in keys.size():
		var key=keys[i]
		var n=g.state.skills[key]
		var row=row_text(titles[i]+"    ·    %d / 3"%n)
		btn(row,t("Улучшить","Upgrade"),learn.bind(key),false,162,45).disabled=n>=3 or skill_points()==0

func pay(msg,cost,fn,disabled=false):
	var row=row_text(msg)
	label(row,ingredients(cost),16,DIM)
	var button=btn(row,t("Сделать","Make"),func():
		if g.play.spend(cost):
			fn.call()
			g.lib.sound("build")
			redraw(),false,137,45)
	button.disabled=disabled
	for key in cost:
		if g.count(key)<cost[key]: button.disabled=true

func field_kit():
	var s=g.state
	var fire=g.near("Fire",5)
	var tank=g.near("Cabin",4)
	var source=g.play.water_close() or (g.wet() and not g.land.winter) or (g.land.winter and fire) or (tank and s.tanks.has(tank.key))
	section(t("Фляга    ","Flask    ")+"%d / 3"%s.flasks)
	var row=stack(list,true)
	wide(btn(row,t("Выпить","Drink"),func():
		s.flasks-=1
		s.water=100.
		g.lib.sound("water0")
		redraw())).disabled=s.flasks<1 or s.water>99
	wide(btn(row,t("Наполнить","Refill"),func():
		s.flasks=3
		g.lib.sound("water1")
		redraw())).disabled=not source or s.flasks>=3
	prose(list,t("Запасайтесь водой у колодца, на берегу, под дождём или у бака дома. Зимой топите снег у огня.","Refill near a well, at the shore, in rain or by a home tank. Melt snow by a fire in winter."))
	if not s.coat: pay(t("Шуба от холода","Winter coat"),{"wool":3},func(): s.coat=true)
	if s.rations:
		btn(row_text(t("Сушёное мясо","Dried meat")+"   ×%d"%s.rations),t("Съесть","Eat"),func():
			s.rations-=1
			s.food=min(100,s.food+35)
			redraw())
	if not s.charm:
		btn(row_text(t("Оберег от жажды    /    Осколки льда ","Thirst charm    /    Ice shards ")+"%d / 1"%s.shards),t("Создать","Make"),func():
			s.shards-=1
			s.charm=true
			redraw()).disabled=s.shards<1
	var term=floori((s.day-1)/4.)
	if s.contract!=term:
		if g.season()<3:
			var cost=[{"berry":6},{"wheat":4},{"wool":2}][g.season()]
			pay(t("Заказ сезона    +15 монет","Season order    +15 coins"),cost,func():
				s.contract=term
				s.gold+=15
				s.xp+=40)
		elif int(s.day)%16==0 and s.coat and s.rations>=2:
			btn(list,t("Хранитель зимы    /    Сдать две порции сушёного мяса","Winter keeper    /    Deliver two rations"),func():
				s.contract=term
				s.rations-=2
				s.gold+=30
				s.xp+=100
				redraw())
func soup():
	g.state.water=100.
	g.state.food=min(100.,g.state.food+55.)
func tea():
	g.state.water=100.
	g.state.warmth=100.
	g.state.life=min(100.,g.state.life+15.)
func upgrade_plot():
	g.state.shards-=1
	g.state.irrigated[station.key]=true
	redraw()
