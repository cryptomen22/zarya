var Is = [
    null,
    { name: "Камень", power: 2, period: 0.77, wear: 2, sword: 3 },
    { name: "Бирюза", power: 2.5, period: 0.72, wear: 1.5, sword: 4 },
    { name: "Медь", power: 3.5, period: 0.67, wear: 1, sword: 5 },
    { name: "Железо", power: 5, period: 0.62, wear: 0.65, sword: 7 },
    { name: "Звёздная сталь", power: 10, period: 0.58, wear: 0.4, sword: 10 },
  ],
  xr = Is.map((i) => i?.name || ""),
  dp = ["", "Обычный", "Частая", "Необычная", "Редкая", "Легендарная"];
function pu(i, e, t) {
  let n = Is[e];
  return n
    ? t.mob
      ? i === "sword"
        ? n.sword
        : i === "axe"
          ? Math.max(2, n.sword - 1)
          : 1
      : (i === "axe" && t.drop === "wood") ||
          (i === "pick" && (t.drop === "stone" || t.mineral))
        ? n.power
        : 1
    : 1;
}
function fp(i, e, t) {
  return !t || t.mob
    ? i === "sword"
      ? 0.5 - 0.022 * e
      : 0.57
    : pu(i, e, t) > 1
      ? Is[e].period
      : 0.8;
}
var De = {
    ...cp,
    Fence: "Ограда",
    FarmGate: "Калитка",
    Table: "Обеденный стол",
    wheat: "Пшеница",
    carrot: "Морковь",
    potato: "Картофель",
    squash: "Тыква",
    corn: "Кукуруза",
    beet: "Свёкла",
    flax: "Лён",
    tomato: "Томаты",
    milk: "Молоко",
    egg: "Яйца",
    wool: "Шерсть",
    bread: "Хлеб",
    cheese: "Сыр",
    stew: "Рагу",
    omelet: "Омлет",
    bow: "Лук",
    arrow: "Стрелы",
    rod: "Удочка",
    fish: "Рыба",
    soup: "Уха",
    Furnace: "Печь",
    turquoiseBar: "Сплав бирюзы",
    copperBar: "Медный слиток",
    ironBar: "Железный слиток",
    starBar: "Звёздный слиток",
    LampPost: "Уличный фонарь",
    Cabin: "Сруб",
    Plot: "Грядка",
    wood: "Древесина",
    stone: "Камень",
    ore: "Бирюза",
    copper: "Медь",
    iron: "Железо",
    star: "Звёздная руда",
    hoe: "Мотыга",
    plate: "Доспех",
    shield: "Щит",
    planks: "Доски",
    berry: "Ягоды",
    meat: "Мясо",
    meal: "Ягодный перекус",
    roast: "Жаркое",
    sword: "Меч",
    axe: "Топор",
    pick: "Кирка",
    torch: "Факел",
    Bench: "Верстак",
    Deck: "Настил",
    WindowWall: "Стена с окном",
    Wall: "Стена",
    Tent: "Палатка",
    Log: "Бревно",
    Roof: "Навес",
    Fire: "Костёр",
  },
  mu = [
    ...Object.keys(An),
    "Fence",
    "Table",
    "FarmGate",
    "Furnace",
    "LampPost",
    "Bench",
    "Fire",
    "Tent",
    "Roof",
    "Log",
    "Deck",
    "WindowWall",
    "Wall",
    "Cabin",
    "Plot",
  ],
  pp = {
    smoked: 65,
    bread: 48,
    cheese: 52,
    stew: 87,
    omelet: 61,
    carrot: 14,
    tomato: 12,
    milk: 15,
    soup: 72,
    berry: 12,
    meal: 32,
    roast: 60,
  },
  mp = {
    ...Xr,
    hoe: "Hoe",
    bow: "Bow",
    rod: "Rod",
    sword: "Sword",
    axe: "Axe",
    pick: "Pick",
    torch: "Torch",
  },
  N1 = {
    C: "copperBar",
    I: "ironBar",
    X: "starBar",
    H: "hoe",
    L: "plate",
    W: "wood",
    S: "stone",
    B: "berry",
    P: "planks",
    O: "turquoiseBar",
    A: "axe",
    K: "pick",
    D: "sword",
    R: "rod",
    Y: "bow",
  };
var Fi = [16777215, 16777215, 6946802, 16749658, 11254783, 16159999],
  Ca = [
    ["Bench", "WW/WW"],
    ["Furnace", "SSS/S.S/SSS", 1, "Bench"],
    ["planks", "W", 2],
    ["sword", "S/S/W"],
    ["pick", "SSS/.W./.W."],
    ["axe", "SS/SW/.W"],
    ["hoe", "SS/.W/.W"],
    ["shield", "PSP/.P."],
    ["plate", "P.P/SSS/S.S"],
    ["torch", "P/W"],
    ["Fire", "WW/SS"],
    ["Log", "W/W"],
    ["Wall", "PP/PP"],
    ["Tent", "PP/SW"],
    ["Roof", "PPP/W.W", 1, "Bench"],
    ["rod", "W./.W"],
    ["Plot", "WB/PW"],
    ["LampPost", "PPP/.C./.W."],
    ["Cabin", "PPP/P.P/SSS", 1, "Bench"],
    ["bow", "PW/WP"],
    ["arrow", "S/W", 8],
    ...["O", "C", "I", "X"].flatMap((i, e) =>
      ["sword", "axe", "pick", "hoe", "plate", "rod", "bow"].map((t, n) => [
        t,
        n === 4
          ? "###/PLP/#.#".replaceAll("#", i)
          : i.repeat(3) + "/." + "DAKH.RY"[n] + "./.W.",
        1,
        "Bench",
        e + 2,
      ]),
    ),
  ].map(([i, e, t = 1, n, r = 1]) => {
    !n &&
      !["Bench", "planks", "Log", "Fire", "torch"].includes(i) &&
      (n = "Bench");
    let s = r > 1,
      o = e.split("/").map((c) => Array.from(c, (h) => N1[h] || null)),
      a = {};
    for (let c of o.flat()) c && (a[c] = (a[c] || 0) + 1);
    return {
      id: i,
      rows: o,
      costs: a,
      count: t,
      station: n,
      upgrade: s,
      tier: r,
      title:
        De[i] +
        (s || ["sword", "pick", "axe", "hoe"].includes(i)
          ? " \xB7 " + xr[r]
          : ""),
    };
  });
function gu(i, e) {
  let t = [];
  for (let a = 0; a < e; a++) t.push(i.slice(a * e, a * e + e));
  let n = t.filter((a) => a.some(Boolean));
  if (!n.length) return null;
  let r = 0,
    s = e;
  for (; !t.some((a) => a[r]); ) r++;
  for (; !t.some((a) => a[s - 1]); ) s--;
  let o = JSON.stringify(
    t
      .slice(t.indexOf(n[0]), t.indexOf(n[n.length - 1]) + 1)
      .map((a) => a.slice(r, s)),
  );
  return (
    Ca.find(
      (a) => (e === 3 || a.station !== "Bench") && JSON.stringify(a.rows) === o,
    ) || null
  );
}
function gp(i = {}) {
  let e = { ...i.wear },
    t = { berry: 2, torch: 1, ...i.inv },
    n = {
      rod: 1,
      bow: 1,
      hoe: 1,
      plate: 1,
      sword: 1,
      axe: 1,
      pick: 1,
      ...i.levels,
    };
  if (!i.slots)
    for (let l of ["axe", "pick"]) t[l] > 1 && ((n[l] = 2), (t[l] = 1));
  let r = Array.from(
      {
        length: Math.max(
          73,
          Math.ceil((Object.keys(De).length + 1) / 9) * 9 + 19,
        ),
      },
      (l, u) => i.slots?.[u] || null,
    ),
    s = Math.max(0, Math.min(i.selected || 0, 8));
  function o() {
    let l = new Set();
    for (let u = 0; u < r.length; u++) {
      let f = r[u];
      !De[f] || !t[f] || l.has(f) ? (r[u] = null) : l.add(f);
    }
    for (let u of ["torch", "berry", ...Object.keys(De)])
      t[u] &&
        !l.has(u) &&
        ((r[
          r.findIndex(
            (f, d) =>
              d !== 27 && !f && (!["plate", "shield"].includes(u) || d >= 9),
          )
        ] = u),
        l.add(u));
  }
  function a(l, u) {
    return (u === 27 && r[l] !== "torch" && r[l]) ||
      (l === 27 && r[u] && r[u] !== "torch")
      ? !1
      : (([r[u], r[l]] = [r[l], r[u]]), !0);
  }
  function c(l, u) {
    if (!l) return "Разложите материалы";
    if (l.station === "Bench" && !u) return "Подойдите к верстаку";
    if (l.upgrade && n[l.id] + 1 !== l.tier) return "Нужна предыдущая ступень";
    if (
      !l.upgrade &&
      ["hoe", "plate", "shield", "axe", "pick", "sword", "bow", "rod"].includes(
        l.id,
      ) &&
      t[l.id]
    )
      return "Уже в рюкзаке";
    let f = Object.entries(l.costs).filter(([d, g]) => (t[d] || 0) < g);
    return f.length
      ? "Нужно ещё \u2022 " +
          f.map(([d, g]) => De[d] + " \xD7 " + (g - (t[d] || 0))).join(", ")
      : "";
  }
  function h(l, u) {
    if (c(l, u)) return !1;
    for (let [f, d] of Object.entries(l.costs)) t[f] -= d;
    return (
      (t[l.id] = (t[l.id] || 0) + l.count),
      l.upgrade && (n[l.id] = l.tier),
      ["hoe", "bow", "sword", "axe", "pick", "rod"].includes(l.id) &&
        (e[l.id] = 100),
      o(),
      !0
    );
  }
  return (
    o(),
    {
      counts: t,
      wear: e,
      slots: r,
      levels: n,
      swap: a,
      reason: c,
      craft: h,
      reconcile: o,
      get selected() {
        return s;
      },
      get item() {
        return r[s];
      },
      select(l) {
        l >= 0 && l < 9 && (s = l);
      },
      save() {
        return { inv: t, wear: e, slots: r, levels: n, selected: s };
      },
    }
  );
}
