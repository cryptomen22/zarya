let editorOpen = false,
  editorScene,
  editorCamera,
  editorModel,
  repaint,
  editorYaw = -0.29,
  dirtyFigure = true;
const palettes = {
  Капюшон: [
    "#ee512a",
    "#df654e",
    "#31afa8",
    "#628cef",
    "#957cd3",
    "#f1e6ce",
    "#34405d",
  ],
  Отделка: [
    "#ffb843",
    "#e7bd58",
    "#314255",
    "#c85c90",
    "#50b690",
    "#7d55a5",
    "#ebe2c9",
  ],
  Куртка: [
    "#306b78",
    "#465087",
    "#809246",
    "#b7474d",
    "#87568b",
    "#ede1b9",
    "#423642",
  ],
  Глаза: [
    "#fff6ac",
    "#ffd868",
    "#ff805f",
    "#9ccaef",
    "#d5a1ff",
    "#edffbf",
    "#ff92be",
  ],
  Сапоги: [
    "#76402b",
    "#302935",
    "#94745a",
    "#3e596c",
    "#b18341",
    "#702637",
    "#244942",
  ],
  Украшение: ["Без украшения", "Ушки", "Перья"],
};
const savedLook = Io("traveler3");
let costume = Object.values(palettes).map((list, i) =>
    list[savedLook[i]] ? savedLook[i] : 0,
  ),
  draft = costume.slice();
function setupFigure(parts, model) {
  const areas = [];
  for (const name of [
    "Hood",
    "Traveler",
    "ArmL",
    "ArmR",
    "Sleeve",
    "HipL",
    "HipR",
    "FootL",
    "FootR",
    "KneeL",
    "KneeR",
  ]) {
    const att = parts[name].geometry.attributes.color;
    const data = att.array.slice();
    const groups = Array.from({ length: att.count }, (_, i) => {
      let r = att.getX(i),
        g = att.getY(i),
        b = att.getZ(i);
      if (/Foot|Knee/.test(name)) return 4;
      if (name === "Hood" && r > 0.68 && g > 0.65 && b > 0.2) return 3;
      if (r > 0.55 && g > 0.3 && b < 0.14) return 1;
      if (r > 0.42 && g < 0.3 && b < 0.1) return 0;
      if (g > 0.35 && b > 0.26 && r < 0.12) return 1;
      if (b > r * 1.6 && g < 0.26 && name !== "Hood") return 2;
      return -1;
    });
    areas.push({ att, data, groups });
  }
  const ornaments = [new un(), new un()];
  for (let side of [-1, 1]) {
    let outer = new It(new hs(1, 7, 5), new ri({ color: 0x483137 })),
      inner = new It(new hs(1, 7, 5), new ri({ color: 0xffb56b }));
    outer.scale.set(0.119, 0.19, 0.078);
    outer.position.set(0.278 * side, 0.45, 0.09);
    outer.rotation.z = -side * 0.35;
    inner.scale.set(0.067, 0.135, 0.043);
    inner.position.copy(outer.position);
    inner.position.z += 0.049;
    inner.rotation.z = outer.rotation.z;
    ornaments[0].add(outer, inner);
  }
  for (let i = 0; i < 3; i++) {
    let plume = new It(
      new hs(1, 6, 5),
      new ri({ color: [0x44ddce, 0xffda81, 0xe95d41][i] }),
    );
    plume.scale.set(0.066, 0.221 - i * 0.029, 0.04);
    plume.position.set(-0.32 - 0.055 * i, 0.45 - 0.066 * i, 0.13);
    plume.rotation.z = 0.36 + i * 0.36;
    ornaments[1].add(plume);
  }
  parts.Hood.add(...ornaments);
  editorScene = new ws();
  editorModel = model.clone();
  editorScene.add(editorModel);
  for (const side of ["L", "R"])
    editorModel.getObjectByName("Hip" + side).position.y = 0.75;
  const sun = new wr(0xffebd0, 2.15),
    rim = new wr(0xffdfab, 2.5);
  sun.position.set(3, 4, 4);
  rim.position.set(-2, 3, -4);
  editorScene.add(sun, rim, new Ps(0xe5f6ff, 0xe7cdb7, 1.75));
  editorCamera = new Dt(33, 1, 0.04, 25);
  const copies = editorModel
    .getObjectByName(parts.Hood.name)
    .children.slice(-2);
  repaint = () => {
    const colors = Object.values(palettes)
      .slice(0, 5)
      .map((list, k) => new Ae(list[draft[k]]));
    for (const { att, data, groups } of areas) {
      att.array.set(data);
      groups.forEach((group, i) => {
        if (group < 0 || !draft[group]) return;
        const col = colors[group],
          shade =
            Math.max(att.getX(i), att.getY(i), att.getZ(i)) /
            [1, 0.88, 0.16, 0.9, 0.24][group];
        att.setXYZ(i, col.r * shade, col.g * shade, col.b * shade);
      });
      att.needsUpdate = true;
    }
    ornaments.forEach((part, i) => {
      copies[i].visible = part.visible = draft[5] === i + 1;
    });
    dirtyFigure = true;
  };
  repaint();
}
function showFigure() {
  const box = K("figure").getBoundingClientRect();
  const asp = innerWidth / innerHeight;
  editorCamera.aspect = asp;
  const height = Math.max(
    (2.7 * innerHeight) / box.height,
    (1.85 * innerHeight) / box.width,
  );
  const centerX =
    (box.x + box.width * (box.width === innerWidth ? 0.5 : 0.42)) / innerWidth;
  const centerY = (box.y + box.height * 0.5) / innerHeight;
  editorCamera.position.set(
    (0.5 - centerX) * height * asp,
    1.04 + (centerY - 0.5) * height,
    height / (2 * Math.tan((33 * Math.PI) / 360)),
  );
  editorCamera.updateProjectionMatrix();
  editorModel.rotation.y = editorYaw;
  Je.renderer.clear();
  Je.renderer.render(editorScene, editorCamera);
  dirtyFigure = false;
}
function choices() {
  K("swatches").replaceChildren();
  Object.entries(palettes).forEach(([title, opts], k) => {
    let titleEl = document.createElement("strong"),
      row = document.createElement("div");
    titleEl.textContent = title;
    row.className = "inks";
    opts.forEach((value, j) => {
      let btn = document.createElement("button");
      btn.className = k === 5 ? "shape" : "ink";
      if (k === 5) btn.textContent = value;
      else {
        btn.style.background = value;
        btn.ariaLabel = title + " " + (j + 1);
      }
      btn.setAttribute("aria-pressed", draft[k] === j);
      btn.onclick = () => {
        draft[k] = j;
        for (const el of row.children)
          el.setAttribute("aria-pressed", el === btn);
        repaint();
      };
      row.append(btn);
    });
    K("swatches").append(titleEl, row);
  });
}
function dress(open, commit = false) {
  editorOpen = open;
  K("tailor").hidden = !open;
  if (open) {
    K("menu").hidden = K("overlay").hidden = K("wallpaper").hidden = true;
    editorYaw = -0.29;
    draft = costume.slice();
    choices();
    K("swatches").scrollTop = 0;
    repaint();
  } else {
    if (commit) {
      costume = draft.slice();
      if (!Cs("traveler3", costume)) be("Не удалось сохранить настройки");
    }
    draft = costume.slice();
    repaint();
    Yt(Zt ? "" : "paused");
    window.dispatchEvent(new Event("resize"));
  }
}
