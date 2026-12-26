function openShop(id, subject) {
  Pt(
    ["Anvil", "Smithy", "Mason"].includes(id)
      ? "hammer"
      : ["Kiln", "Furnace", "Fire", "Smoker"].includes(id)
        ? "roasting"
        : id === "Plot"
          ? "dig"
          : "toolbox",
  );
  const station = id === "Bench" || !!An[id];
  if (station) {
    et.valley.hooks[3].station(id);
    et.open(10);
  } else if (id === "Fire" || id === "Furnace") hu.open(subject);
  else et.open(2, subject, id === "Chest");
  K("overlay").dataset.shop = id;
  const title = document.querySelector("#overlay h2");
  title.innerHTML =
    (id === "Chest" ? "" : Zh(id)) +
    (id === "Chest" ? "Сундук в доме" : De[id] || subject?.name || "");

  if (id === "Bench") {
    const b = document.createElement("button");
    b.textContent = "Сетка верстака";
    b.onclick = () => Yt("inventory");
    title.after(b);
    b.id = "handGrid";
  }
}
