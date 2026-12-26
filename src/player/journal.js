function am({
  p: i,
  game: e,
  bag: t,
  save: n,
  changed: r,
  display: s,
  sound: o,
  move: a,
  home: c,
  nextDay: h,
  land: l,
}) {
  let u = e.world,
    f = t.counts,
    d = {
      xp: 0,
      gold: 0,
      points: 0,
      temp: 36.6,
      medals: {},
      skills: {},
      shield: !1,
      plate: !1,
      quest: 0,
      ride: -1,
      upper: !1,
      ...n.journey,
    };
  for (let k of ["shield", "plate"]) d[k] && (f[k] = 1);
  let g = om({
      p: i,
      w: u,
      s: d,
      bag: t,
      plus: (...k) => R(...k),
      earn: M,
      banner: v,
    }),
    y = !1,
    m = 0,
    p = null;
  (i.mount = u.pets[d.ride] || null),
    (i.up = d.upper && !!jr(u.builds, i.x, i.z)?.data.loft);
  let S = (k) => Math.hypot(k.x - i.x, k.z - i.z),
    I = () => 1 + Math.floor(d.xp / 60),
    x = (k, w) =>
      e.nodes.some(
        (E) =>
          !E.dead &&
          !E.hidden &&
          E.type === k &&
          (!E.npc || (E.role < 2 && !E.site.own)) &&
          S(E) < w,
      ),
    R = (k, w = 1) => (f[k] = (f[k] || 0) + w);
  function M(k, w) {
    let E = I();
    w &&
      !d.medals[w] &&
      ((d.medals[w] = !0), (k += 10), v(Fu[w] + "  \xB7  +10 опыта")),
      (d.xp += k),
      I() > E &&
        ((d.points += I() - E),
        v("Уровень " + I() + "  \xB7  Доступен навык"),
        o("reward"));
  }
  let T;
  function v(k) {
    (K("award").textContent = k),
      (K("award").hidden = !1),
      clearTimeout(T),
      (T = setTimeout(() => (K("award").hidden = !0), 2600));
  }
  function b() {
    return { ...d, ride: u.pets.indexOf(i.mount), upper: !!i.up };
  }
  function C(k, w = !1) {
    ["hoe", "sword", "bow", "axe", "pick", "rod"].includes(k) &&
      ((t.wear[k] = Math.max(
        0,
        Math.round(((t.wear[k] ?? 100) - (Is[t.levels[k]]?.wear ?? 2)) * 100) /
          100,
      )),
      t.wear[k]
        ? t.wear[k] <= 10 &&
          v(De[k] + " \xB7 прочность " + Math.ceil(t.wear[k]) + "%")
        : v(De[k] + " \xB7 нужен ремонт"),
      w ||
        (k === "axe" || k === "pick" || k === "sword"
          ? (ma.bar(), scheduleWorldSave())
          : r()));
  }
  function V() {
    (d.shield = !!f.shield),
      (d.plate = !!f.plate),
      (i.suit = f[d.valley?.suit] ? d.valley.suit : null),
      (i.armor = Pr[i.suit] || t.levels.plate),
      (i.shield = d.shield && d.useShield !== !1),
      i.shield || (i.guard = !1),
      (i.plate = !!i.suit || (d.plate && d.usePlate !== !1)),
      (i.legend = d.legend && t.item === "sword"),
      (K("guard").hidden = !i.shield);
  }
  function q(k, w, E) {
    let P = w
      ? 37
      : 36.6 -
        (i.ice ? (d.valley?.expedition?.coat ? 0 : 3.2) : 0) -
        (i.rain ? 0.9 : 0) -
        (E ? 3.8 : 0) -
        Ir(i.x, i.z) * 2.8 -
        (i.y < Ye ? 1.8 : 0) +
        (i.plate ? 1.6 : 0) +
        (i.lit ? 0.7 : 0);
    d.temp += (Math.min(37, P) - d.temp) * Math.min(1, k * (w ? 0.24 : 0.065));
    for (let F of u.pets)
      F.age &&
        i.day >= F.age &&
        ((F.age = 0),
        (F.s = 1),
        (F.name = F.name.split(" \xB7")[0] + " \xB7 спутник"));
    for (let F of u.builds)
      F.type === "Plot" &&
        (F.ripe = F.data.planted != null && Nu(i) - F.data.planted >= 4);
    (i.battle = e.mobs.some(
      (F) =>
        F.hostile && (!F.hunt || F.awake) && !F.hidden && !F.dead && S(F) < 15,
    )),
      K("dodge").hidden === i.battle && (K("dodge").hidden = !i.battle);
    let B = e.mobs.find((F) => F.boss && !F.dead && S(F) < 22);
    const chief = K("chief");
    if (chief.hidden === !!B) chief.hidden = !B;
    if (B) {
      const phase =
        B.type === "eclipse" ? " " + ["", "I", "II", "III"][B.phase] : "";
      const name = B.hunt
        ? fieldText(...huntKinds[B.type].title)
        : translate(B.name);
      const text = name + phase + " · " + Math.ceil(B.hp) + " / " + B.maxHP;
      if (chief.textContent !== text) {
        chief.textContent = text;
        chief.style.setProperty(
          "--hp",
          Math.ceil((100 * B.hp) / B.maxHP) + "%",
        );
      }
    }
  }
  function L(k = 0, w = null, E = !1) {
    (y = E),
      (K("chapters").hidden = E),
      (K("entries").scrollTop = 0),
      (m = k),
      (p = w),
      s("journal"),
      U();
  }
  function U() {
    V();
    let k = K("entries"),
      w = k.scrollTop;
    k.replaceChildren(),
      (K("score").textContent =
        "Ур. " +
        I() +
        "   \xB7   " +
        (d.xp % 60) +
        "/60 опыта   \xB7   " +
        d.gold +
        " монет   \xB7   " +
        d.temp.toFixed(1) +
        " \xB0C"),
      K("chapters").replaceChildren(
        ...Z1.map((B, F) => {
          let Z = document.createElement("button");
          return (
            (Z.textContent = B),
            Z.setAttribute("aria-pressed", String(m === F)),
            (Z.onclick = () => {
              (m = F), (p = null), (k.scrollTop = 0), U();
            }),
            Z
          );
        }),
      );
    let E = (B, F, Z, ee, z = !0, O = "") => {
        let j = document.createElement("div"),
          D = document.createElement("div"),
          ue = document.createElement("b"),
          se = document.createElement("small");
        if (
          ((ue.textContent = B),
          (se.textContent = F),
          D.append(ue, se),
          j.append(D),
          Z)
        ) {
          let oe = document.createElement("button");
          (oe.textContent = Z),
            (oe.disabled = !z),
            O && (oe.dataset.do = O),
            (oe.onclick = () => {
              let ge = ee();
              i.action = 1;
              V(),
                r(),
                o(
                  ["buy", "sell", "tax", "caravan"].includes(O)
                    ? "trade"
                    : ["reward", "quest", "cache"].includes(O)
                      ? "reward"
                      : O === "door" || O === "lever"
                        ? "door"
                        : O === "timing"
                          ? "metal"
                          : "click",
                ),
                ge === !0 ? s() : U();
            }),
            j.append(oe);
        }
        k.append(j);
      },
      P = (B, F, Z, ee, z) => {
        let O = Object.entries(Z),
          j = O.map(
            ([D, ue]) =>
              (D === "gold" ? "Монеты" : De[D]) +
              " " +
              (D === "gold" ? d.gold : f[D] || 0) +
              "/" +
              ue,
          ).join(" \xB7 ");
        E(
          B,
          j,
          F,
          () => {
            for (let [D, ue] of O) D === "gold" ? (d.gold -= ue) : (f[D] -= ue);
            return ee();
          },
          O.every(([D, ue]) => (D === "gold" ? d.gold : f[D] || 0) >= ue),
          z,
        );
      };
    if (
      (K("chapters").children[m]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      }),
      m >= 6)
    )
      G.menu(m, E, P);
    else if (m === 5) g.render({ row: E, pay: P, focus: p });
    else if (m === 0) {
      let [B, F, Z] = Jl[d.quest % Jl.length],
        ee = document.createElement("nav");
      ee.className = "chapterLinks";
      for (let z of Array.from(K("chapters").children).slice(6)) {
        let O = z.cloneNode(!0);
        (O.onclick = z.onclick), ee.append(O);
      }
      k.append(ee),
        E(
          seasonLabel(i) + " · " + Math.ceil(d.valley.expedition.water) + "%",
          fieldText(
            "Вода, еда, одежда и экспедиции",
            "Water, food, clothes and expeditions",
          ),
          fieldText("Сезоны", "Seasons"),
          () => {
            m = 11;
            k.scrollTop = 0;
          },
        ),
        E(
          "Заказ \u2116 " + (d.quest + 1) + " \xB7 " + De[B] + " \xD7 " + F,
          "Отнесите купчихе в деревню. Награда \u2014 " +
            Z +
            " монет и 25 опыта.",
          "К торговле",
          () => {
            m = 4;
          },
        );
      for (let [z, [O, j]] of Object.entries(P1)) {
        let D = d.skills[z] || 0;
        E(
          O + " \xB7 " + D + "/3",
          j + " за ранг. Очков \u2014 " + d.points,
          "Улучшить",
          () => {
            d.points--, (d.skills[z] = D + 1);
          },
          d.points > 0 && D < 3,
          z,
        );
      }
      for (let z of u.builds
        .filter((O) => O.type === "Cabin")
        .sort((O, j) => S(O) - S(j)))
        E(
          "Мой дом \xB7 " + Math.round(S(z)) + " м",
          "X " + Math.round(z.x) + "   Z " + Math.round(z.z),
          "Ориентир",
          () => (c(z), !0),
          !0,
          "track-home",
        );
      E(
        "Перевал и Врата ветра",
        "Победите Белого Клыка и Хранителя Врат. Каждый даёт 30 монет и 55 опыта. Первый откроет клинок \xABЗаря\xBB.",
      ),
        E(
          "Достижения \xB7 " +
            Object.keys(d.medals).length +
            "/" +
            Object.keys(Fu).length,
          Object.entries(Fu)
            .map(([z, O]) => (d.medals[z] ? "\u25C6 " : "\u25C7 ") + O)
            .join("   "),
        );
    } else if (m === 1) {
      for (let [B, F] of Object.entries(Pr))
        f[B] &&
          E(
            De[B] + " \xB7 \u2212" + (18 + 8 * F) + "% урона",
            i.suit === B ? "Надето" : "В запасе",
            i.suit === B ? "Снять" : "Надеть",
            () => {
              (d.valley.suit = i.suit === B ? null : B), (d.usePlate = !1);
            },
          );
      for (let [B, F] of [
        ["shield", "Щит \xB7 блок удара"],
        ["plate", "Доспех \xB7 защита и тепло"],
      ]) {
        let Z = B === "shield" ? "useShield" : "usePlate";
        d[B]
          ? E(
              F +
                (B === "plate"
                  ? " \xB7 \u2212" + (18 + 8 * t.levels.plate) + "% урона"
                  : ""),
              d[Z] === !1 ? "В запасе" : "Надето",
              d[Z] === !1 ? "Надеть" : "Снять",
              () => {
                (d[Z] = d[Z] === !1), B === "plate" && (d.valley.suit = null);
              },
              !0,
              Z,
            )
          : E(F, "Создаётся у верстака 3\xD73");
      }
      d.legend &&
        (f.sword
          ? E("Клинок \xABЗаря\xBB", "Меч босса \xB7 +3 к урону")
          : E(
              "Клинок \xABЗаря\xBB",
              "Бонус +3 к урону действует с любым мечом. Создайте меч у верстака.",
            ));
      for (let B of ["hoe", "sword", "axe", "pick", "bow", "rod"]) {
        if (!f[B]) continue;
        let F = t.wear[B] ?? 100;
        E(
          De[B] +
            (t.levels[B]
              ? " \xB7 " +
                (t.levels[B] === 1 && ["bow", "rod"].includes(B)
                  ? "Базовый"
                  : xr[t.levels[B]])
              : "") +
            " \xB7 " +
            Math.ceil(F) +
            "%",
          F === 100 ? "Исправно" : "Ремонт стоит 1 ед. дерева и 1 камень",
          "Починить",
          () => {
            f.wood--, f.stone--, (t.wear[B] = 100);
          },
          F < 100 && f.wood > 0 && f.stone > 0,
          "repair-" + B,
        );
      }
      E(
        "Ступени инструментов",
        "Камень \u2192 Бирюза \u2192 Медь \u2192 Железо \u2192 Звёздная сталь. Для каждой жилы нужна кирка предыдущей ступени или лучше. Звёздную руду ищите в гротах и подземельях.",
      ),
        E(
          "Лук и удочка",
          "Улучшайте у верстака. С уровнем растёт урон стрел и сокращается ожидание поклёвки. Забросьте удочку у воды и нажмите удар второй раз при поклёвке.",
        );
    } else if (m === 2) {
      let B = u.builds
          .filter(
            (Z) =>
              S(Z) < 6 &&
              (!p || (!y && K("overlay").dataset.shop !== "Plot") || p === Z),
          )
          .sort((Z, ee) => S(Z) - S(ee)),
        F = B.includes(p) ? p : B[0];
      if (!F)
        E(
          "Строительство",
          "Создайте сруб у верстака или грядку. Выберите предмет в хотбаре. Подойдите к своей постройке ближе 6 м, чтобы изменить её.",
        );
      else {
        E(
          F.name + " \xB7 " + S(F).toFixed(1) + " м",
          "Свои постройки рядом \u2014 " + B.length,
          B.length > 1 && p?.type !== "Plot" ? "Следующая" : "",
          () => {
            p = B[(B.indexOf(F) + 1) % B.length];
          },
        );
        let Z = F.data,
          ee = jr([F], i.x, i.z);
        if (F.type === "Cabin" && !Z.cistern)
          P(
            fieldText("Бак для дождевой воды", "Rain collector"),
            fieldText("Установить", "Install"),
            { ironBar: 2, planks: 3 },
            () => {
              Z.cistern = true;
              Z.reserve = 0;
              M(20);
            },
          );
        if (Z.cistern)
          E(
            fieldText("Бак у дома", "Rain collector") +
              " · " +
              Z.reserve +
              "/6",
            fieldText("Дождь пополняет запасы", "Rain replenishes the tank"),
            fieldText("Наполнить флягу", "Refill flask"),
            () => {
              const log = d.valley.expedition,
                take = Math.min(3 - log.flasks, Z.reserve);
              Z.reserve -= take;
              log.flasks += take;
            },
            Z.reserve > 0 && d.valley.expedition.flasks < 3,
          );
        if (F.type === "Table")
          E(
            fieldText("Обеденный стол", "Dining table"),
            fieldText(
              "Поставьте стол на настил. Обед за столом восстанавливает силы.",
              "Snap to a deck. A seated meal restores energy.",
            ),
            fieldText("Пообедать", "Dine"),
            () => {
              f.meal--;
              i.energy = 100;
              i.food = Math.min(100, i.food + 45);
              i.action = 1;
              o("eat");
              return true;
            },
            f.meal > 0 && S(F) < 2.6,
          );
        if (F.type === "Cabin") {
          let [se, oe] = Gn(F, i.x, i.z);
          if (
            (E(
              "Входная дверь",
              "Открывается и кнопкой с ладонью.",
              Z.open ? "Закрыть" : "Открыть",
              () => {
                Z.open = !Z.open;
              },
              !Z.open || Math.abs(oe - 2) > 0.52 || Math.abs(se) > 1.23,
              "door",
            ),
            Z.porch
              ? E("Крытое крыльцо", "Перила и два тёплых фонаря у входа.")
              : Yl(F, e.nodes, i)
                ? P(
                    "Крытое крыльцо с фонарями",
                    "Пристроить",
                    { planks: 5, wood: 2, torch: 2 },
                    () => {
                      (Z.porch = !0), u.touch(), M(15);
                    },
                    "porch",
                  )
                : E(
                    "Крытое крыльцо",
                    "Освободите ровное место перед дверью и отойдите от перил.",
                  ),
            Z.workshop
              ? E(
                  "Мастерская",
                  "Внутри дома доступна сетка 3\xD73.",
                  "Открыть",
                  () => {
                    s("inventory");
                  },
                  !!ee,
                  "workbench",
                )
              : P(
                  "Домашняя мастерская \xB7 крафт 3\xD73",
                  "Установить",
                  { Bench: 1, planks: 2 },
                  () => {
                    (Z.workshop = !0), ee && l(F), M(15);
                  },
                  "workshop",
                ),
            Z.loft
              ? E(
                  "Лестница",
                  "Для перехода зайдите в дом.",
                  i.up ? "Спуститься" : "Подняться",
                  () => ((i.up = !i.up), l(F), !0),
                  !!ee && !i.mount,
                  "stairs",
                )
              : P(
                  "Второй этаж и лестница",
                  "Надстроить",
                  { planks: 5, stone: 2 },
                  () => {
                    (Z.loft = !0), ee && l(F), M(15);
                  },
                  "loft",
                ),
            !Z.furniture)
          )
            P(
              "Кровать, светильник и сундук",
              "Обставить",
              { planks: 3, torch: 1 },
              () => {
                (Z.furniture = !0), (Z.stash = {}), ee && l(F);
              },
              "furnish",
            );
          else {
            E(
              "Кровать",
              "Ночной сон восстанавливает здоровье и силы.",
              "Спать",
              () => (
                i.hour >= 18 && h(),
                (i.hour = 7.3),
                (i.food = Math.max(0, i.food - 8)),
                (i.sleep = 1.35),
                (i.life = i.energy = 100),
                (d.temp = 36.8),
                !0
              ),
              ee && (i.hour >= 18 || i.hour < 6),
              "sleep",
            );
            for (let ge of [
              "wood",
              "planks",
              "stone",
              "ore",
              "turquoiseBar",
              "copperBar",
              "ironBar",
              "starBar",
              "copper",
              "iron",
              "star",
              "berry",
              "meat",
              "fish",
              "arrow",
            ]) {
              let Ie = f[ge] || 0,
                ce = Z.stash[ge] || 0;
              Ie &&
                E(
                  De[ge] + " \xD7 " + Ie,
                  "В сундуке " + ce,
                  "Положить",
                  () => {
                    (Z.stash[ge] = ce + Ie), (f[ge] = 0);
                  },
                  !0,
                  "deposit-" + ge,
                ),
                ce &&
                  E(
                    De[ge] + " \xD7 " + ce,
                    "В сундуке",
                    "Забрать",
                    () => {
                      R(ge, ce), (Z.stash[ge] = 0);
                    },
                    !0,
                    "take-" + ge,
                  );
            }
          }
        } else if (F.type === "Plot") {
          let se = t.item === "hoe" && t.wear.hoe !== 0 ? t.levels.hoe : 0;
          if (
            (E(
              "Обработка земли",
              se
                ? "Урожай +" + se + " \xB7 рост быстрее"
                : "Возьмите мотыгу перед посадкой",
            ),
            G.hooks[1].plot(Z, E, P, se),
            !Z.crop && Z.planted == null)
          )
            P(
              "Ягодные кусты",
              "Посадить",
              { berry: 1 },
              () => {
                (Z.bonus = se), (Z.planted = Nu(i) - se * 0.55), se && C("hoe");
              },
              "plant",
            );
          else if (!Z.crop) {
            let oe = Math.max(0, 4 - Nu(i) + Z.planted);
            E(
              "Ягодные кусты",
              oe
                ? "До урожая " + Math.ceil(oe * 15) + " с игры"
                : "Созрело ягод: " + (5 + (Z.bonus || 0)),
              "Собрать",
              () => {
                R("berry", 5 + (Z.bonus || 0)),
                  (Z.planted = null),
                  M(10, "farm");
              },
              !oe,
              "collect",
            );
          }
        }
        let z =
            gn(F.type) &&
            u.builds.some(
              (se) => se.type === "Roof" && se.x === F.x && se.z === F.z,
            ),
          O = d.heatJobs?.[xu(F)]?.end > Date.now();
        O &&
          E(
            "Идёт приготовление",
            "Дождитесь окончания работы перед переносом.",
          );
        let j = F.type === "Deck" && u.builds.some((se) => Ll(F, se));
        j &&
          E(
            fieldText("Настил занят", "Deck occupied"),
            fieldText(
              "Сначала снимите стены и стол.",
              "Remove walls and tables first.",
            ),
          );
        let D = !j && !O && !Z.hall && !ee && !z && !i.mount,
          ue = Z.hall
            ? "Ратушу нельзя перемещать или разбирать."
            : ee
              ? "Сначала выйдите из дома."
              : z
                ? "Сначала снимите навес."
                : i.mount
                  ? "Сначала спешьтесь."
                  : "Поворот и подтверждение как при строительстве.";
        F.type !== "Roof" &&
          E("Перенести", ue, "Выбрать", () => (a(F), !0), D, "move"),
          E(
            "Разобрать",
            "Предмет и содержимое сундука вернутся в рюкзак. Пристройки вернут материалы.",
            "Разобрать",
            () => {
              for (let [se, oe] of Object.entries(Z.stash || {})) R(se, oe);
              Z.irrigated && d.valley.expedition.shards++,
                Z.cistern && (R("ironBar", 2), R("planks", 3)),
                Z.porch && (R("planks", 5), R("wood", 2), R("torch", 2)),
                Z.workshop && (R("Bench"), R("planks", 2)),
                Z.loft && (R("planks", 5), R("stone", 2)),
                Z.furniture && (R("torch"), R("planks", 3)),
                R(F.type),
                u.remove(F),
                (p = null);
            },
            D,
            "dismantle",
          );
      }
    } else if (m === 3) {
      let B = u.mobs
        .filter((F) => !F.pet && !F.dead && !F.hostile && !F.npc && S(F) < 8)
        .sort((F, Z) => S(F) - S(Z))[0];
      if (B && u.pets.length < 6) {
        let F = B.type === "Fox" ? "meat" : "berry";
        P(
          "Приручить \xB7 " + B.name,
          "Приручить",
          { [F]: 2 },
          () => {
            u.harvest(B, i), u.companion(B.type, B.x, B.z), M(20, "friend");
          },
          "tame",
        );
      } else
        E(
          "Спутники \xB7 " + u.pets.length + "/6",
          "Приблизьтесь к зверю на 8 м. Лисе нужно мясо, остальным \u2014 ягоды.",
        );
      for (let F of u.pets) {
        let Z = S(F) < 6,
          ee = F.type === "Fox" ? "meat" : "berry";
        if (
          (E(
            F.name + " \xB7 " + Math.round(S(F)) + " м",
            F === i.mount
              ? "В седле"
              : F.stay
                ? "Ждёт здесь"
                : "Следует за вами",
            F.stay ? "Позвать" : "Ждать",
            () => {
              F.stay = !F.stay;
            },
            i.mount !== F,
          ),
          !Z)
        )
          continue;
        ["Deer", "Boar"].includes(F.type) &&
          !F.age &&
          E(
            "Верховая езда",
            "Выше скорость, меньше расход сил.",
            F === i.mount ? "Спешиться" : "Сесть",
            () => ((i.mount = i.mount ? null : F), (F.stay = !1), !0),
            (!i.mount || i.mount === F) && !jr(u.builds, i.x, i.z),
            "mount",
          ),
          F.fed !== i.day &&
            P(
              "Кормление",
              "Покормить",
              { [ee]: 1 },
              () => {
                F.fed = i.day;
              },
              "feed",
            );
        let z = u.pets.find(
          (O) =>
            O !== F &&
            O.type === F.type &&
            S(O) < 7 &&
            !O.age &&
            O.fed === i.day,
        );
        !F.age &&
          z &&
          F.fed === i.day &&
          u.pets.length < 6 &&
          E(
            "Пара накормлена",
            "Детёныш вырастет завтра.",
            "Развести",
            () => {
              (F.fed = z.fed = -1),
                u.companion(F.type, F.x, F.z, i.day + 1),
                M(25, "child");
            },
            !0,
            "breed",
          );
      }
      E(
        "Разведение",
        "Покормите двух взрослых животных одного вида в один день. Оба должны быть рядом.",
      );
    } else {
      let B = x("Trader", 6),
        F = x("Smith", 6),
        [Z, ee, z] = Jl[d.quest % Jl.length];
      if (B) {
        P(
          "Заказ \xB7 " + z + " монет",
          "Сдать",
          { [Z]: ee },
          () => {
            d.quest++, (d.gold += z), M(25, "trade");
          },
          "quest",
        );
        for (let [O, j, D] of [
          ["berry", 4, 2],
          ["arrow", 10, 4],
          ["ore", 2, 6],
          ["roast", 1, 5],
        ])
          P(
            De[O] + " \xD7 " + j,
            "Купить",
            { gold: D - g.discount() },
            () => {
              R(O, j), M(1, "trade");
            },
            "buy-" + O,
          );
        P(
          "Обменять мясо на 4 монеты",
          "Продать",
          { meat: 1 },
          () => {
            (d.gold += 4), M(2, "trade");
          },
          "sell",
        );
      } else
        E(
          "Купчиха Лада",
          "Найдите деревню на карте \xABРядом\xBB. Подойдите к жительнице в красном на 6 м. Заказ \u2014 " +
            De[Z] +
            " \xD7 " +
            ee,
        );
      if (F) {
        for (let O of ["sword", "axe", "pick"])
          f[O] &&
            t.levels[O] < 2 &&
            P(
              De[O] + " \xB7 уровень II",
              "Улучшить",
              { gold: 6, turquoiseBar: 1 },
              () => {
                (t.levels[O] = 2), (t.wear[O] = 100), M(10, "trade");
              },
              "forge-" + O,
            );
        P(
          "Починить весь инвентарь",
          "Ремонт",
          { gold: 2 },
          () => {
            for (let O in t.wear) t.wear[O] = 100;
          },
          "fix",
        );
      } else
        E(
          "Кузнец Мирон",
          "Кузнец в синем улучшает меч, топор и кирку. Подойдите к нему на 6 м.",
        );
    }
    if (y) {
      let B = Array.from(
        k.querySelectorAll('[data-do^="deposit-"],[data-do^="take-"]'),
        (F) => F.parentElement,
      );
      k.replaceChildren(...B),
        (K("score").textContent = "Сундук"),
        B.length || E("Пусто", "В рюкзаке нет припасов для хранения.");
    }
    k.scrollTop = w;
  }
  V();
  let G = (i.valley = tm({
    p: i,
    s: d,
    bag: t,
    game: e,
    changed: r,
    sound: o,
    earn: M,
    plus: R,
    wear: C,
    town: g,
    near: x,
    distance: S,
  }));
  return {
    valley: G,
    town: g,
    equip: V,
    s: d,
    open: L,
    render: U,
    snapshot: b,
    wear: C,
    earn: M,
    update: q,
  };
}
