function Sp(i, e, t, n, r) {
  let s = e.counts,
    o = (i.s.heatJobs ??= {}),
    a = "",
    c = !1,
    h = "smelt",
    l = 0;
  function u(y) {
    (c = y.type === "Fire"),
      (a = xu(y)),
      (h = c ? "meat" : "smelt"),
      r("hearth"),
      (document.querySelector("#overlay h2").textContent = c
        ? "Костёр"
        : "Печь"),
      (K("ovenTabs").hidden = c),
      f();
  }
  function f() {
    let y = o[a];
    if (
      (K("ovenList").replaceChildren(),
      (K("ovenProgress").hidden = !y),
      (K("ovenList").hidden = !!y),
      (K("ovenTabs").hidden = c || !!y),
      (K("ovenHelp").textContent = y
        ? "Можно закрыть окно. Готовый предмет попадёт в рюкзак."
        : c
          ? "Выберите количество и нажмите \xABЖаркое\xBB. Одна порция \u2014 5 с, несколько \u2014 10 с."
          : h === "smelt"
            ? "Один слиток \u2014 5 с, несколько \u2014 10 с. На партию нужна одна единица древесины."
            : "На всю партию нужна одна единица древесины."),
      y)
    ) {
      d(y, Date.now());
      return;
    }
    for (let p of K("ovenTabs").children)
      p.setAttribute("aria-pressed", String(p.dataset.heat === h));
    function m(p, S) {
      let I = 1,
        x = document.createElement("button");
      x.dataset.cook = p;
      let R = Object.entries(S),
        M = h !== "smelt",
        T = Math.min(
          ...R.filter(([U]) => U !== "wood").map(([U, G]) =>
            Math.floor((s[U] || 0) / G),
          ),
        ),
        v = (U, G) => (U !== "wood" ? G * I : G),
        b = () => R.some(([U, G]) => (s[U] || 0) < v(U, G)),
        C = () => (I > 1 ? 1e4 : Cp),
        V = document.createElement("div");
      (V.className = "heatCard"),
        V.append(x),
        K("ovenList").append(V),
        (x.innerHTML =
          (mo(p) || Zi(M ? (p === "meal" ? "berry" : "food") : "ingot")) +
          "<span><strong></strong><small></small></span><b></b>");
      let q;
      function L(U) {
        if (
          ((I = Math.max(1, Math.min(U, T))),
          (x.disabled = b()),
          (x.querySelector("strong").textContent =
            De[p] + (I > 1 ? " \xD7 " + I : "")),
          (x.querySelector("small").textContent = R.map(
            ([G, k]) => De[G] + " " + (s[G] || 0) + "/" + v(G, k),
          ).join(" \xB7 ")),
          (x.querySelector("b").textContent = C() / 1e3 + " с"),
          q)
        ) {
          let [G, k, w, E] = q.children;
          (G.disabled = I === 1),
            (w.disabled = E.disabled = I === T),
            (k.textContent = I + " / " + T);
        }
      }
      if (T > 0) {
        (q = document.createElement("div")),
          (q.className = "portions"),
          (q.innerHTML =
            '<button aria-label="Уменьшить количество">\u2212</button><output></output><button aria-label="Увеличить количество">+</button><button>Все</button>');
        let [U, , G, k] = q.children;
        (U.onclick = () => L(I - 1)),
          (G.onclick = () => L(I + 1)),
          (k.onclick = () => L(T)),
          V.append(q);
      }
      L(I),
        (x.onclick = () => {
          if (o[a] || b()) return;
          for (let [G, k] of R) s[G] -= v(G, k);
          let U = C();
          (o[a] = { id: p, count: I, ms: U, end: Date.now() + U }),
            t(),
            n(M ? "roasting" : "smelt"),
            f();
        });
    }
    if (c) m("roast", { meat: 1 });
    else if (h === "food")
      m("soup", { fish: 1, berry: 1, wood: 1 }),
        m("bread", { wheat: 2, wood: 1 }),
        m("cheese", { milk: 2, wood: 1 }),
        m("stew", { potato: 1, carrot: 1, squash: 1, wood: 1 }),
        m("omelet", { egg: 2, tomato: 1, wood: 1 }),
        m("meal", { berry: 1, wood: 1 });
    else for (let [p, S] of Object.entries(F1)) m(S, { [p]: 1, wood: 1 });
  }
  for (let y of K("ovenTabs").children)
    y.onclick = () => {
      (h = y.dataset.heat), f();
    };
  function d(y, m) {
    (K("ovenBar").value = Math.max(0, 1 - (y.end - m) / (y.ms || Cp))),
      (K("ovenClock").textContent =
        De[y.id] +
        " \xD7 " +
        y.count +
        " \xB7 " +
        Math.max(0, (y.end - m) / 1e3).toFixed(1) +
        " с");
  }
  function g(y) {
    if (y < l) return;
    l = y + 80;
    let m = Date.now(),
      p = !1;
    for (let S in o) {
      let I = o[S];
      if (I.end > m) {
        a === S && !K("hearth").hidden && d(I, m);
        continue;
      }
      (p = !0),
        delete o[S],
        (s[I.id] = (s[I.id] || 0) + I.count),
        i.earn(5, "craft"),
        t(),
        n("get"),
        be("Готово \xB7 " + De[I.id] + " \xD7 " + I.count);
    }
    return (
      p && !K("hearth").hidden && !K("ovenProgress").hidden && !o[a] && f(), p
    );
  }
  return { open: u, update: g };
}
var tn = [
  {
    id: "camp",
    name: "Лагерь",
    x: 1,
    z: 1,
    y: 0,
    detail: "Костёр, палатка и озеро у подножия гор.",
  },
  {
    id: "maples",
    name: "Рыжая роща",
    x: -126,
    z: 14,
    y: 2,
    detail: "Клёны и лисы. В сундуке лежат доски.",
    loot: "planks",
    amount: 6,
  },
  {
    id: "pass",
    name: "Перевал",
    x: 38,
    z: -161,
    y: 22,
    detail: "Каменистая тропа к северу. В сундуке кирка.",
    loot: "pick",
    amount: 1,
  },
  {
    id: "snow",
    name: "Белый бор",
    x: -44,
    z: -326,
    y: 23,
    detail: "Заснеженные ели и жила бирюзы. Запас жаркого у камня.",
    loot: "roast",
    amount: 4,
  },
  {
    id: "peak",
    name: "Край неба",
    x: -176,
    z: -739,
    y: 48,
    detail: "Северная вершина. Ночью здесь видно сияние.",
    loot: "ore",
    amount: 15,
  },
  {
    id: "arch",
    name: "Врата ветра",
    x: 316,
    z: -75,
    y: 19,
    detail: "Руины за рекой. Ищите меч у каменной арки.",
    loot: "sword",
    amount: 1,
  },
  {
    id: "shore",
    name: "Тихая бухта",
    x: 52,
    z: 340,
    y: 1,
    detail: "Песчаный берег южного озера. В сундуке еда.",
    loot: "meal",
    amount: 5,
  },
  {
    id: "lighthouse",
    name: "Южный огонь",
    x: 216,
    z: 706,
    y: 6,
    detail: "Дальний берег за рекой. В сундуке палатка.",
    loot: "Tent",
    amount: 1,
  },
];
function Jr(i, e, t) {
  for (let n = 1; n < tn.length; n++) {
    let r = tn[n];
    if (
      Math.abs(r.x - i) < t &&
      Math.abs(r.z - e) < t &&
      (i - r.x) ** 2 + (e - r.z) ** 2 < t * t
    )
      return r;
  }
}
var xo = null,
  Mn = 0,
  go = new Map(),
  Mp = new Set();
function Tp(i, e = {}) {
  if (
    ((Mp = new Set(Object.keys(e))),
    (xo = i ?? null),
    go.clear(),
    (Mn = 0),
    xo === null)
  )
    return;
  let t = 2166136261;
  for (let n = 0; n < xo.length; n++)
    t = Math.imul(t ^ xo.charCodeAt(n), 16777619);
  Mn = Rp(t) || 1;
}
function Rp(i) {
  return (
    (i = Math.imul(i ^ (i >>> 16), 2146121005)),
    (i = Math.imul(i ^ (i >>> 15), 2221713035)),
    (i ^ (i >>> 16)) >>> 0
  );
}
function cn(i, e, t) {
  return (
    Rp(
      Mn ^
        Math.imul(i, 2654435761) ^
        Math.imul(e, 739982445) ^
        Math.imul(t, 2246822507),
    ) / 4294967296
  );
}
function yo(i, e) {
  let t = Mn
    ? cn(i, e, 10) * 4294967296
    : Math.imul(i + 13931, 73856093) ^ Math.imul(e - 67211, 19349663);
  return () => (t = (Math.imul(1664525, t) + 1013904223) >>> 0) / 4294967296;
}
function Jt(i, e, t, n) {
  (i /= t), (e /= t);
  let r = Math.floor(i),
    s = Math.floor(e),
    o = i - r,
    a = e - s;
  return (
    (o *= o * (3 - 2 * o)),
    (a *= a * (3 - 2 * a)),
    ((1 - o) * cn(r, s, n) + o * cn(r + 1, s, n)) * (1 - a) +
      ((1 - o) * cn(r, s + 1, n) + o * cn(r + 1, s + 1, n)) * a
  );
}
var Pi = 144,
  k1 = ["Деревня", "Руины", "Грот", "Подземелье"],
  bp = [
    "Ясеня",
    "Рассвета",
    "Медной горы",
    "Северной звезды",
    "Волчьей реки",
    "Трёх ветров",
    "Туманов",
    "Бурого лиса",
    "Полуночи",
    "Сокола",
  ];
function pn(i, e) {
  let t = Sa(i, e);
  return t?.sparse && !Mp.has(t.id) ? null : t;
}
function Sa(i, e) {
  let t = Math.floor(i / Pi),
    n = Math.floor(e / Pi),
    r = t + ":" + n;
  if (go.has(r)) return go.get(r);
  go.size >= 192 && go.clear();
  let s = G1(t, n, r);
  return go.set(r, s), s;
}
function G1(i, e, t) {
  let n = (i === -1 || i === 0) && (e === -1 || e === 0);
  if (!n && cn(i, e, 5) < 0.23) return null;
  let r = n
    ? (i + 1 + 2 * (e + 1) + (Mn % 4)) % 4
    : Math.floor(cn(i, e, 6) * 4);
  for (let s = 0; s < 35; s++) {
    let o = i * Pi + 36 + Math.floor(cn(i, e, 60 + s) * 72),
      a = e * Pi + 36 + Math.floor(cn(i, e, 80 + s) * 72);
    if (
      Math.hypot(o, a) < (Mn ? 120 : 1066) ||
      Jr(o, a, 53) ||
      Math.hypot(o + 176, a + 739) < 78 ||
      (Math.abs(o - 144) < 38 && Math.abs(a) < 36) ||
      Math.abs(Ma(o, a)) < 36
    )
      continue;
    let h = Math.floor(cn(i, e, 20) * 3),
      l = k1[r] + " " + bp[Math.floor(cn(i, e, 21) * bp.length)],
      u = Math.round((r === 3 ? 6 : r === 2 ? 4 : 1) + Jt(o, a, 110, 9) * 4);
    return {
      id: "land:" + t,
      sparse: r === 0 && !n && cn(i, e, 550) < 0.68,
      kind: r,
      x: o,
      z: a,
      y: u,
      name: l,
      variant: h,
      detail: [
        "Дома, верстак и тёплый очаг.",
        "Каменные колонны и тайник.",
        "Проход в скале с рудой.",
        "Спуститесь под своды за сундуком.",
      ][r],
    };
  }
  return null;
}
function ba(i, e, t = 270) {
  let n = [];
  for (let r = Math.floor((e - t) / Pi); r <= Math.floor((e + t) / Pi); r++)
    for (let s = Math.floor((i - t) / Pi); s <= Math.floor((i + t) / Pi); s++) {
      let o = pn(s * Pi, r * Pi);
      o && Math.hypot(o.x - i, o.z - e) <= t && n.push(o);
    }
  return n.sort(
    (r, s) => Math.hypot(r.x - i, r.z - e) - Math.hypot(s.x - i, s.z - e),
  );
}
function Ma(i, e) {
  let t = Math.round((i - 144) / 410),
    n =
      (Jt(t * 1234, e, 112, 40) - 0.5) * 86 +
      (Jt(t * 1234, e, 39, 41) - 0.5) * 21;
  return (
    i - (144 + 410 * t + n * (t === 0 ? Math.min(1, Math.abs(e) / 78) : 1))
  );
}
