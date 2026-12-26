function explainItem(id) {
  if (!id) return;
  const body = K("description");
  K("itemName").innerHTML = Zh(id) + " " + De[id];
  body.replaceChildren();
  function section(title, content) {
    if (!content) return;
    let block = document.createElement("section"),
      name = document.createElement("strong"),
      text = document.createElement("div");
    name.textContent = title;
    text.textContent = content;
    block.append(name, text);
    body.append(block);
  }
  const status = [De[id] + " × " + (Kn[id] || 0)];
  if (Qe.wear[id] != null)
    status.push("Прочность " + Math.round(Qe.wear[id]) + "%");
  if (Qe.levels[id] && ["sword", "axe", "pick", "hoe"].includes(id))
    status.push(xr[Qe.levels[id]]);
  if (Zr[id]) status.push("Урон " + Zr[id]);
  if (pp[id]) status.push("Сытость +" + pp[id]);
  if (du[id] && !pp[id]) status.push(du[id]);
  section("Рюкзак", status.join(" · "));
  const all = z1.concat([
    { id: "roast", cost: { meat: 1 }, at: "Fire" },
    ...Object.entries(F1).map(([key, value]) => ({
      id: value,
      cost: { [key]: 1, wood: 1 },
      at: "Furnace",
    })),
    ...Object.entries({
      soup: { fish: 1, berry: 1 },
      bread: { wheat: 2 },
      cheese: { milk: 2 },
      stew: { potato: 1, carrot: 1, squash: 1 },
      omelet: { egg: 2, tomato: 1 },
      meal: { berry: 1 },
    }).map(([key, cost]) => ({
      id: key,
      cost: { ...cost, wood: 1 },
      at: "Furnace",
    })),
  ]);
  const recipes = all.filter((r) => r.id === id);
  const output = (r) => r.base?.title || De[r.id];
  const titles = (list) => [...new Set(list.map(output))].join(", ");
  section(
    "Как создать",
    recipes
      .map(
        (r) =>
          Jp(r.at) +
          " · " +
          output(r) +
          " × " +
          (r.n || 1) +
          "\n" +
          Object.entries(r.cost)
            .map(([key, n]) => De[key] + " × " + n)
            .join(" + "),
      )
      .join("\n\n"),
  );
  section("Рецепты станка", titles(all.filter((r) => r.at === id)));
  section("Используется для", titles(all.filter((r) => r.cost[id])));
  if (mu.includes(id))
    section(
      "Постройки",
      "Выберите предмет в хотбаре. R · Повернуть. F · Поставить.",
    );
  K("detail").showModal();
  body.scrollTop = 0;
}
