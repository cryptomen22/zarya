extends SceneTree
func _initialize():
	var file=FileAccess.open("res://GODOT-LICENSES.txt",FileAccess.WRITE)
	file.store_line(Engine.get_license_text())
	for entry in Engine.get_copyright_info():
		file.store_line(entry.name)
		for part in entry.parts:
			file.store_line("  "+part.license)
			for line in part.copyright: file.store_line("  "+line)
	var terms=Engine.get_license_info()
	for key in terms: file.store_line("\n"+key+"\n"+terms[key])
	file.close()
	quit()
