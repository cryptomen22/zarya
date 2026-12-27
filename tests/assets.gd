extends SceneTree
func _init():
	for k in ["valley","hunts"]:
		var root=load("res://art/"+k+".glb").instantiate()
		print(root.name, " ",root.get_child_count())
		for child in root.get_children():
			if child.name in ["Traveler","leshy","Hood","Fire","Tent","Bench","ArmR","Fir","Hare","Smith","Anvil","Cabin","Axe"]:
				print(child.name,child.get_children().map(func(x):return x.name))
				if child is MeshInstance3D: print(child.mesh.get_aabb()," ",child.mesh.surface_get_material(0).vertex_color_use_as_albedo)
			if child is AnimationPlayer: print(child.get_animation_list())
		root.free()
	quit()
