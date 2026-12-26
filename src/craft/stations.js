function Bp({
  v: i,
  s: e,
  p: t,
  bag: n,
  game: r,
  inv: s,
  clock: o,
  changed: a,
  plus: c,
  earn: h,
  near: l,
  sound: u,
}) {
  let f = (i.favorites ??= {}),
    d = (i.queue ??= []),
    g = (i.magic ??= {}),
    y = "",
    m = "",
    p = [
      "Все",
      "\u2605",
      "Доступно",
      "Станки",
      "Оружие",
      "Снаряжение",
      "Расходники",
      "Постройки",
    ],
    S = () =>
      l("Bench", 4) ||
      r.world.builds.some(
        (U) => U.data.workshop && Math.hypot(U.x - t.x, U.z - t.z) < 2,
      ),
    I = (U) => U.at === "Hand" || (U.at === "Bench" ? S() : l(U.at, 4)),
    x = (U) => U.at !== "Enchanter" || Object.keys(i.trophies).length > 0,
    R = (U, G) => G === "wood" && ["Smoker", "Kiln"].includes(U.at),
    M = (U, G, k, w) => k * (R(U, G) ? 1 : w),
    T = (U) => {
      if (
        (U.id === "shield" && (s.shield || d.some((k) => k.id === "shield"))) ||
        !x(U) ||
        !I(U) ||
        (U.base && n.reason(U.base, S()))
      )
        return 0;
      let G = U.id === "shield" || (U.base && n.levels[U.id]);
      return Math.min(
        G ? 1 : 1 / 0,
        ...Object.entries(U.cost).map(([k, w]) =>
          R(U, k) && s[k] >= w ? 1 / 0 : Math.floor((s[k] || 0) / w),
        ),
      );
    };
  function v(U, G) {
    if (!(G < 1 || G > T(U))) {
      if (U.base)
        if (G === 1) n.craft(U.base, S());
        else {
          for (let [k, w] of Object.entries(U.cost)) s[k] -= M(U, k, w, G);
          c(U.id, U.n * G);
        }
      else {
        if (d.length >= 6) return;
        for (let [w, E] of Object.entries(U.cost)) s[w] -= M(U, w, E, G);
        let k =
          U.at === "Kiln"
            ? G === 1
              ? 2e3
              : 5e3
            : U.at === "Smoker"
              ? G === 1
                ? 5e3
                : 1e4
              : 1500;
        d.push({
          id: U.id,
          n: U.n * G,
          end: Math.max(Date.now(), d.at(-1)?.end || 0) + k,
        });
      }
      a(),
        u(
          ["Smithy", "Anvil"].includes(U.at)
            ? "hammer"
            : U.at === "Kiln"
              ? "smelt"
              : U.at === "Smoker"
                ? "roasting"
                : U.at === "Sawmill"
                  ? "toolbox"
                  : U.at === "Loom"
                    ? "cloth"
                    : "craft",
        );
    }
  }
  function b() {
    if (!d.length || d[0].end > Date.now()) return !1;
    for (; d.length && d[0].end <= Date.now(); ) {
      let U = d.shift();
      c(U.id, U.n),
        h(5, "craft"),
        be("Готово \xB7 " + De[U.id] + " \xD7 " + U.n);
    }
    return a(), u("get"), !0;
  }
  function C(U) {
    if (!s[U]) return !1;
    if (Pr[U])
      return (
        (i.suit = i.suit === U ? null : U),
        (e.usePlate = !1),
        be(i.suit ? "Надето \xB7 " + De[U] : "Снято"),
        a(),
        !0
      );
    if (U === "scope") return (t.zoom = !t.zoom), (t.fpp = !0), !0;
    if (U === "spade" || U === "pail")
      return Ne(t.x, t.z) > Ye + 0.65
        ? (be("Подойдите ближе к воде"), !0)
        : (U === "spade" ? (c("clay"), c("sand")) : c("waterJar"),
          u("water"),
          (t.action = 1),
          a(),
          be(U === "spade" ? "Глина и песок" : "Набрана вода"),
          !0);
    if (kl[U]) {
      if (g[U]) return be("Руна уже действует"), !0;
      g[U] = !0;
    } else if (Gl[U])
      U === "health" || U === "salve"
        ? (t.life = Math.min(100, t.life + (U === "health" ? 45 : 25)))
        : U === "tonic"
          ? (t.energy = 100)
          : (g[U] = o() + 4),
        (t.action = 1);
    else return !1;
    return s[U]--, u("get"), a(), be(De[U] + " \xB7 " + du[U]), !0;
  }
  function V(U) {
    U.drop === "wood" &&
      (c(["Maple", "Oak"].includes(U.type) ? "oak" : "fir"),
      n.item === "saw" && c("wood", 2)),
      U.drop === "meat" && c("hide"),
      U.drop === "stone" &&
        (s.chisel && c("stone"), Math.random() < 0.36 && c("coal")),
      U.mineral >= 4 &&
        (Math.random() < 0.16 || U.mineral === 5 ? c("gem") : c("silver")),
      U.boss && c("crystal");
  }
  function q(U) {
    (t.haste = g.haste > o()),
      (t.ward = g.ward > o()),
      g.fury > o() && (t.elixir = !0),
      n.item !== "scope" && (t.zoom = !1),
      s[i.suit] || (i.suit = null);
  }
  function L(U, G) {
    let k = K("entries"),
      w = document.createElement("section");
    (w.className = "catalog"),
      (w.innerHTML =
        '<div class="finder"><input placeholder="Поиск рецепта" maxlength="36" aria-label="Поиск рецепта"><select aria-label="Категория"></select></div><small class="pending"></small><section class="results"></section>'),
      k.append(w);
    let E = w.querySelector("input"),
      P = w.querySelector("select"),
      B = w.querySelector(".results");
    E.value = m;
    for (let ee of [...p, ...Object.keys(An)])
      P.add(new Option(An[ee] || ee, ee));
    y && (P.value = y),
      (E.oninput = () => {
        (m = E.value), Z();
      }),
      (P.onchange = () => {
        (y = P.value), Z();
      });
    function F(ee, z, O, j = !1) {
      let D = document.createElement("button");
      return (
        (D.textContent = z), (D.disabled = j), (D.onclick = O), ee.append(D), D
      );
    }
    function Z() {
      B.replaceChildren(),
        (w.querySelector(".pending").textContent = d.length
          ? "Очередь " +
            d.length +
            "/6 \xB7 " +
            d.map((ee) => De[ee.id] + " \xD7" + ee.n).join(" \u2192 ")
          : An[y] || y === "Bench"
            ? "Рецепты станка · " + Jp(y)
            : "Станки собираются у верстака. Установите их из хотбара. Радиус работы \u2014 4 м.");
      for (let ee of z1) {
        let Fe = function (Me) {
            (oe = Math.max(1, Math.min(O, Me))),
              (Ie.textContent = oe),
              (ge.disabled = oe === 1),
              (X.disabled = ce.disabled = oe >= O),
              (ht.textContent =
                (ee.base ? "Создать" : "В очередь") + " \xD7" + oe * ee.n),
              (j.querySelector(".bill").textContent = Object.entries(ee.cost)
                .map(
                  ([Oe, bt]) =>
                    De[Oe] + " " + (s[Oe] || 0) + "/" + M(ee, Oe, bt, oe),
                )
                .join(" \xB7 "));
          },
          z = ee.id,
          O = T(ee);
        if (
          !translate([ee.base?.title || De[z], Jp(ee.at)].join(" "))
            .toLowerCase()
            .includes(m.trim().toLowerCase()) ||
          (y &&
            y !== "Все" &&
            !(
              {
                "\u2605": f[ee.key],
                Доступно: O,
                Станки: An[z],
                Оружие:
                  Zr[z] ||
                  ["sword", "bow", "arrow", "bolt", "pierce", "flare"].includes(
                    z,
                  ),
                Снаряжение:
                  Xr[z] ||
                  Pr[z] ||
                  [
                    "shield",
                    "plate",
                    "axe",
                    "pick",
                    "hoe",
                    "rod",
                    "pack1",
                    "pack2",
                  ].includes(z),
                Расходники: Gl[z] || kl[z] || z === "bomb",
                Постройки: /^[A-Z]/.test(z),
              }[y] || y === ee.at
            ))
        )
          continue;
        let j = document.createElement("section");
        (j.className = "formula"), (j.dataset.formula = z);
        let D = ee.base?.title || De[z],
          ue = du[z] || "";
        Zr[z] &&
          (ue =
            "Урон " +
            Zr[z] +
            " \xB7 сейчас " +
            (Zr[n.item] ||
              (n.item === "sword" ? Is[n.levels.sword]?.sword : 0) ||
              "\u2014")),
          Pr[z] &&
            (ue =
              "Защита " +
              (18 + 8 * Pr[z]) +
              "% \xB7 сейчас " +
              (t.plate ? 18 + 8 * t.armor : 0) +
              "%"),
          (j.innerHTML =
            Zh(z) +
            " <strong>" +
            D +
            "</strong>" +
            (An[y] || y === "Bench" ? "" : " · " + Jp(ee.at)) +
            "<small>" +
            (x(ee) ? ue : "Победите босса для открытия") +
            '</small><small class="bill"></small><div></div>');
        let se = j.lastChild,
          oe = 1;
        F(se, f[ee.key] ? "\u2605" : "\u2606", () => {
          (f[ee.key] = !f[ee.key]), a(), Z();
        });
        let ge = F(se, "\u2212", () => Fe(oe - 1)),
          Ie = document.createElement("b");
        se.append(Ie);
        let ce = F(se, "+", () => Fe(oe + 1)),
          X = F(se, "Все", () => Fe(O)),
          ht = F(
            se,
            "",
            () => {
              v(ee, oe), Z();
            },
            !O || (!ee.base && d.length >= 6),
          );
        Fe(1), B.append(j);
      }
      B.childElementCount || (B.textContent = "Подходящих рецептов нет");
    }
    Z(),
      (!y || y === "Anvil" || (!An[y] && y !== "Bench")) &&
        l("Anvil", 4) &&
        G("Ремонт всех инструментов", "Починить", { ironBar: 1 }, () => {
          for (let ee in n.wear) n.wear[ee] = 100;
        });
  }
  return {
    menu: L,
    tick: q,
    kill: V,
    use: C,
    update: b,
    station(U) {
      (y = An[U] || U === "Bench" ? U : ""), (m = "");
    },
  };
}
