extends SceneTree
func _initialize():
	var bank=load("res://art/valley.glb").instantiate()
	var names=[]
	for n in bank.find_children("*","MeshInstance3D"): names.append(str(n.name))
	print(names)
	bank.free()
	quit()
