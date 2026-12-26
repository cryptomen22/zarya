function downloadRealm(world) {
  const data = JSON.stringify({
    format: "zarya-world",
    version: 1,
    exported: new Date().toISOString(),
    world: { ...world, version: 2 },
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([data], { type: "application/json" }),
  );
  const label = String(world.name || world.seed || "valley")
    .replace(/[^\p{L}\d_-]/gu, "_")
    .slice(0, 32);
  link.download = "Zarya-" + label + "-" + Date.now() + ".json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

function parseRealmBackup(text) {
  function requireValid(ok) {
    if (!ok) throw new Error("Invalid world");
  }
  const record = (value) =>
    value && typeof value === "object" && !Array.isArray(value);
  const file = JSON.parse(text, (key, value) => {
    requireValid(!["__proto__", "constructor", "prototype"].includes(key));
    if (typeof value === "number") requireValid(Number.isFinite(value));
    return value;
  });
  requireValid(file?.format === "zarya-world" && file.version === 1);
  const w = file.world;
  requireValid(record(w) && w.version === 2);
  requireValid(
    w.seed === null || (typeof w.seed === "string" && w.seed.length <= 128),
  );
  requireValid(w.name === undefined || typeof w.name === "string");
  requireValid([undefined, "survival", "explore"].includes(w.mode));
  if (w.player !== undefined) {
    requireValid(record(w.player));
    for (const key of [
      "x",
      "z",
      "yaw",
      "pitch",
      "life",
      "food",
      "energy",
      "hour",
      "day",
      "facing",
    ])
      requireValid(Number.isFinite(w.player[key]));
    requireValid(Math.max(Math.abs(w.player.x), Math.abs(w.player.z)) < 1e7);
    for (const key of ["slots", "gone", "pets", "builds", "visited"])
      requireValid(Array.isArray(w[key]));
    for (const key of ["inv", "wear", "journey", "levels"])
      requireValid(record(w[key]));
    requireValid(
      w.slots.every((item) => item === null || Object.hasOwn(De, item)),
    );
    requireValid(
      [...w.builds, ...w.pets].every(
        (item) =>
          Array.isArray(item) &&
          Object.hasOwn(jn, item[0]) &&
          Number.isFinite(item[1]) &&
          Number.isFinite(item[2]),
      ),
    );
  } else {
    requireValid(
      Object.keys(w).every((key) =>
        ["name", "mode", "seed", "version", "favorite"].includes(key),
      ),
    );
  }
  return w;
}

function setupRealmImport(refresh) {
  const picker = K("realmFile");
  K("importRealm").onclick = () => picker.click();
  picker.onchange = async () => {
    const file = picker.files[0];
    picker.value = "";
    if (!file) return;
    let world;
    try {
      if (file.size > 8 * 1024 * 1024) throw new Error("Size");
      world = parseRealmBackup(await file.text());
    } catch {
      be("Файл мира повреждён или несовместим", 4000);
      return;
    }
    const label = String(world.name || Ol(world)).slice(0, 18);
    const name = label + " · " + (english() ? "copy" : "копия");
    const summary = world.player
      ? translate("День") +
        " " +
        world.player.day +
        " · " +
        translate("Постройки") +
        " " +
        world.builds.length
      : translate("Новый мир");
    if (
      !confirm(
        translate("Восстановить отдельной копией") +
          "?\n" +
          label +
          "\n" +
          summary,
      )
    )
      return;
    let id;
    do {
      id = "world." + Iu().toLowerCase();
    } while (id === li || Io(id).seed !== undefined);
    if (!Cs(id, { ...world, name, favorite: false }))
      return be("Недостаточно места для копии");
    refresh();
    K("realmList")
      .querySelector('[data-world="' + id + '"]')
      ?.scrollIntoView({ block: "nearest" });
    be("Мир восстановлен");
  };
}
