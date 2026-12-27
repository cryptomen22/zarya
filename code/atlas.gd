extends Control
# A local survey around the player, with north always up.
var g
var player
var sheet=Image.new()
var chart
var focus_id=""
var scale_m=1.
var font
func setup(game,typeface):
	g=game
	font=typeface
	player=Vector2(g.hero.position.x,g.hero.position.z)
	custom_minimum_size=Vector2(896,296)
	sheet=Image.create_empty(224,74,false,Image.FORMAT_RGB8)
	for y in 74:
		for x in 224:
			var pt=(Vector2(x,y)-Vector2(112,37))*scale_m*4+player
			var h=g.land.ground(pt.x,pt.y)
			var color=Color("357180") if h<g.land.SEA else Color("507762").lerp(Color("d2ac6b"),clampf(h*.043,0.,1.))
			if h>=g.land.SEA and h<-.78: color=Color("baa674")
			if h>18 or g.land.winter: color=color.lerp(Color("ddedee"),.65)
			sheet.set_pixel(x,y,color)
	chart=ImageTexture.create_from_image(sheet)
	mouse_default_cursor_shape=Control.CURSOR_CROSS
	tooltip_text=g.tx("Щёлкните, чтобы поставить свою метку","Click to set a custom waypoint")
func pixel(world):
	return (world-player)/scale_m+size*.5
func mark(pt,text,c):
	if not Rect2(Vector2.ZERO,size).grow(-7).has_point(pt): return
	draw_circle(pt,6,Color("152827"))
	draw_circle(pt,4,c)
	var v=pt+Vector2(8,-4)
	if v.x+font.get_string_size(text,HORIZONTAL_ALIGNMENT_LEFT,-1,15).x>size.x: v.x=pt.x-font.get_string_size(text,HORIZONTAL_ALIGNMENT_LEFT,-1,15).x-8
	if v.y<20: v.y+=25
	draw_string_outline(font,v,text,HORIZONTAL_ALIGNMENT_LEFT,-1,15,4,Color("142f32"))
	draw_string(font,v,text,HORIZONTAL_ALIGNMENT_LEFT,-1,15,c)
func _draw():
	draw_texture_rect(chart,Rect2(Vector2.ZERO,size),false)
	for i in range(1,19): draw_line(Vector2(50*i,0),Vector2(50*i,size.y),Color("efffe51e"),1.)
	for i in range(1,6): draw_line(Vector2(0,50*i),Vector2(size.x,50*i),Color("efffe51e"),1.)
	var labels={"village":g.tx("Деревня","Village"),"ruins":g.tx("Руины","Ruins"),"cave":g.tx("Шахта","Mine"),"dungeon":g.tx("Склеп","Crypt")}
	for d in g.land.SETTLEMENTS: mark(pixel(Vector2(d[1],d[2])),labels[d[0]],Color("f9dfbc"))
	for site in g.db.places:
		var pt=pixel(Vector2(site.x,site.z))
		mark(pt,g.place_name(site) if pt.distance_to(size*.5)>35 else "",Color("ffbe59"))
	if g.state.destination=="pin": mark(pixel(Vector2(g.state.pin[0],g.state.pin[1])),g.tx("Метка","Pin"),Color("ffaf7b"))
	var pos=size*.5
	draw_circle(pos,11,Color("173b40"))
	var dir=Vector2.UP.rotated(-g.yaw)
	draw_colored_polygon(PackedVector2Array([pos+dir*10,pos+dir.rotated(2.45)*8,pos+dir.rotated(-2.45)*8]),Color("b6ffff"))
	draw_string(font,Vector2(12,24),g.tx("С   /   50 м","N   /   50 m"),HORIZONTAL_ALIGNMENT_LEFT,-1,15,Color.WHITE)
func _gui_input(event):
	if event is InputEventMouseButton and event.button_index==MOUSE_BUTTON_LEFT and event.pressed:
		var point=player+(event.position-size*.5)*scale_m
		g.state.pin=[point.x,point.y]
		g.state.destination="pin"
		g.ui.open("")
		accept_event()
