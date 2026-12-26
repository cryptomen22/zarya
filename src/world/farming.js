function Dp({
  v: i,
  s: e,
  clock: t,
  game: n,
  p: r,
  bag: s,
  near: o,
  inv: a,
  plus: c,
  earn: h,
  distance: l,
  wear: u,
}) {
  let f = (i.herd ??= []),
    d = 0;
  function g(T, v, b, C) {
    if (T.planted == null) {
      if (
        (v(
          "Почва",
          T.tilled ? "Взрыхлена" : "Возьмите мотыгу",
          "Вспахать",
          () => {
            (T.tilled = !0), u("hoe"), (r.action = 0.8);
          },
          !!C && !T.tilled,
        ),
        T.tilled)
      )
        for (let V of Eu)
          b(De[V], "Посадить", { berry: 1 }, () => {
            (T.crop = V), (T.planted = t()), (T.bonus = C), (T.wet = !1);
          });
    } else if (T.crop) {
      let V = Math.max(0, 4 - t() + T.planted);
      v(
        De[T.crop],
        V ? "До урожая " + Math.ceil(V * 15) + " с" : "Урожай готов",
        "Собрать",
        () => {
          c(T.crop, 3 + T.bonus + (a.sickle ? 2 : 0)),
            Object.assign(T, { planted: null, crop: null, tilled: !1 }),
            h(15, "farm");
        },
        !V,
      ),
        V &&
          !T.wet &&
          v(
            "Полив",
            "Лейка из раздела \xABФерма\xBB ускоряет рост на 2 часа",
            "Полить",
            () => ((T.wet = !0), (T.planted -= 2), (r.action = 1), !0),
            !!i.gear.can,
          );
    }
  }
  function y(T, v) {
    const plot = n.world.builds.find(
      (b) => b.type === "Plot" && !b.data.irrigated && l(b) < 4,
    );
    if (plot)
      T(
        fieldText("Автополив грядки", "Plot irrigation"),
        fieldText(
          "1 осколок льда · ускоряет каждый посев на 2 часа",
          "1 frost shard · saves 2 hours per crop",
        ),
        fieldText("Установить", "Install"),
        () => {
          i.expedition.shards--;
          plot.data.irrigated = true;
          h(20);
        },
        i.expedition.shards > 0,
      );
    if (
      (T(
        "Хозяйство",
        "Поставьте грядку. С мотыгой в руке нажмите ладонь на грядке и вспашите землю. Для посева нужна ягода.",
      ),
      i.farmer)
    ) {
      T(
        "Садовник",
        "Обходит засеянные грядки рядом с вами. Поливает и собирает овощи, лён и пшеницу в корзину.",
      );
      for (let [b, C] of Object.entries(i.stock))
        C &&
          T(De[b] + " \xD7 " + C, "Корзина садовника", "Забрать", () => {
            c(b, C), (i.stock[b] = 0), h(10, "farm");
          });
    }
    if (o("Bench", 4)) {
      i.gear.can ||
        v("Лейка", "Собрать", { ironBar: 1, wood: 1 }, () => {
          i.gear.can = 1;
        });
      for (let b of ["Fence", "FarmGate", "Table"])
        v(De[b], "В рюкзак", { planks: 3, wood: 1 }, () => {
          c(b);
        });
    } else T("Лейка, стол, ограда и калитка", "Подойдите к верстаку.");
    if (!r.indoors && !r.swim && !r.boat && f.length < 24)
      for (let [b, [C, V]] of Object.entries(jp)) {
        let q = f.filter((U) => l(U) < 6 && U.id === b && !U.baby),
          L = (U) => f.push({ x: r.x, z: r.z, id: b, baby: U, last: t() });
        v(C + " \xB7 " + De[V], "Купить", { gold: 6 }, () => {
          L(!1);
        }),
          q.length >= 2 &&
            i.litter !== r.day &&
            v(C + " \xB7 пара", "Развести", { wheat: 2 }, () => {
              L(!0), (i.litter = r.day);
            });
      }
    for (let b of f.filter((C) => l(C) < 7)) {
      let [C, V] = jp[b.id],
        q = Math.max(0, 6 - t() + b.last);
      T(
        C,
        b.baby ? "Растёт" : De[V] + " \xB7 " + Math.ceil(q * 15) + " с",
        "Собрать",
        () => {
          c(V, V === "wool" && a.shears ? 3 : 1),
            (b.last = t()),
            b.id === "Pig" && f.splice(f.indexOf(b), 1);
        },
        !q && !b.baby,
      );
    }
    if (o("Trader", 8) || d) {
      let b = Eu[r.day % 8];
      i.order !== r.day &&
        v(
          "Заказ дня \xB7 " + De[b] + " за 15 монет",
          "Сдать",
          { [b]: 3 },
          () => {
            (e.gold += 15), (i.order = r.day), h(20);
          },
        ),
        i.farmer ||
          v(
            "Садовник \xB7 поливает и собирает урожай",
            "Нанять",
            { gold: 18 },
            () => {
              i.farmer = !0;
            },
          ),
        i.hire ||
          v(
            "Телохранитель \xB7 сопровождает и атакует",
            "Нанять",
            { gold: 20 },
            () => {
              i.hire = !0;
            },
          ),
        v("Купец \xB7 4 доски", "Купить", { gold: 2 }, () => {
          c("planks", 4);
        });
    } else
      T(
        "Странствующий купец",
        "Встречается у вашего костра с 9 до 15 часов. Заказы и наём доступны также у купчихи.",
      );
  }
  let m = 0,
    p = 0,
    S = null;
  function I() {
    if (
      ((S = n.nodes.find(
        (v) =>
          v.type === "Plot" &&
          v.data.crop &&
          l(v) < 24 &&
          (!v.data.wet || t() - v.data.planted >= 4),
      )),
      !S)
    )
      return;
    let T = S.data;
    t() - T.planted >= 4
      ? ((i.stock[T.crop] = (i.stock[T.crop] || 0) + 3 + (T.bonus || 0)),
        Object.assign(T, { planted: null, crop: null, tilled: !1 }))
      : ((T.wet = !0), (T.planted -= 2));
  }
  function x(T, v, b) {
    if (
      ((T.cx ??= T.x),
      (T.cz ??= T.z),
      (T.a ??= v * 2.4),
      (T.rest ??= 0),
      (T.rest -= b) <= 0 &&
        ((T.rest = 1.5 + Math.random() * 2), (T.a += Math.random() * 4 - 2)),
      (T.facing ??= T.a),
      (T.facing +=
        Math.atan2(Math.sin(T.a - T.facing), Math.cos(T.a - T.facing)) *
        (1 - Math.exp(-b * 6))),
      T.rest < 0.65)
    )
      return;
    let C = T.x + Math.sin(T.a) * b * 0.48,
      V = T.z + Math.cos(T.a) * b * 0.48;
    if (
      Math.hypot(C - T.cx, V - T.cz) > 4.5 ||
      Ne(C, V) < Ye + 0.03 ||
      n.world.builds.some((q) => {
        if (Math.abs(q.x - C) > 3.5 || Math.abs(q.z - V) > 3.5) return !1;
        if (["Fence", "FarmGate"].includes(q.type)) {
          let [L, U] = Gn(q, C, V);
          return Math.abs(L) < 1.27 && Math.abs(U) < 0.36;
        }
        return Math.hypot(C - q.x, V - q.z) < q.r + 0.19;
      })
    ) {
      (T.a += 2.76), (T.rest = 0.46);
      return;
    }
    (T.x = C), (T.z = V);
  }
  function R(T) {
    (d =
      r.hour >= 9 &&
      r.hour < 15 &&
      n.fires.find((v) => Math.hypot(r.x - v.x - 1.5, r.z - v.z) < 4)),
      i.farmer && (p -= T) <= 0 && ((p = 5), I());
    for (let [v, b] of f.entries())
      b.baby && t() - b.last >= 12 && (b.baby = !1), l(b) < 30 && x(b, v, T);
    if (i.hire && (m -= T) < 0) {
      let v = n.mobs.find((b) => b.hostile && !b.dead && !b.hidden && l(b) < 3);
      v && ((v.hp = Math.max(1, v.hp - 2)), (v.bump = 0.2), (m = 1.4));
    }
  }
  function M(T, v) {
    for (let b of n.world.builds)
      if (b.type === "Plot" && b.data?.crop) {
        let C = Eu.indexOf(b.data.crop),
          V = t() - b.data.planted;
        T(
          "Crop",
          b.x,
          b.y + 0.19,
          b.z,
          b.a,
          V >= 4 ? 1 : V >= 2 ? 0.66 : 0.32,
          0,
          [
            16768869, 16750387, 14460500, 16418850, 15264332, 13000097,
            11120127, 16734039,
          ][C],
        );
      }
    for (let b of f)
      if (l(b) < 30) {
        let C = fn((b.rest - 0.65) * 6, 0, 1);
        T(
          b.id,
          b.x,
          snowFloor(b.x, b.z),
          b.z,
          b.facing ?? b.a,
          b.baby ? 0.56 : 1,
          C,
          16777215,
          0,
          (b.cx ?? b.x) * 2.7 + (b.cz ?? b.z) * 4.6,
        );
      }
    if (S && p > 1 && l(S) < 25) {
      let { x: b, z: C } = S;
      T(
        "Trader",
        b + 1.2,
        Ne(b + 1.2, C),
        C,
        -Math.PI / 2,
        1,
        0,
        9502636,
        0.25 + 0.2 * Math.sin(v * 3),
      );
    }
    if (
      (d &&
        T(
          "Trader",
          d.x + 1.5,
          Ne(d.x + 1.5, d.z),
          d.z,
          Math.atan2(r.x - d.x - 1.5, r.z - d.z),
        ),
      i.hire && !r.swim && !r.indoors && !r.boat)
    ) {
      let b = r.x + 1.5 * Math.cos(r.yaw),
        C = r.z - 1.5 * Math.sin(r.yaw);
      T("Smith", b, Ne(b, C), C, r.yaw + Math.PI, 1, Math.max(0, m - 1));
    }
  }
  return { plot: g, menu: y, tick: R, draw: M };
}
var { sin: Zl, cos: Vu, hypot: Uu } = Math;
function Qp({
  p: i,
  v: e,
  game: t,
  clock: n,
  plus: r,
  changed: s,
  sound: o,
  distance: a,
  inv: c,
}) {
  let h = t.world,
    l = (e.stumps ??= []),
    u = (e.traps ??= []),
    f = [],
    d = [],
    g = 0,
    y = 0,
    m = 0,
    p = ["Весна", "Лето", "Осень", "Зима"];
  function S(M) {
    M.drop === "wood" &&
      l.push({ x: M.x, z: M.z, y: M.y, id: M.id, due: n() + 72 }),
      d.push({
        x: M.x,
        y: M.y,
        z: M.z,
        id:
          M.drop === "wood"
            ? "Timber"
            : M.drop === "meat"
              ? "Meat"
              : M.mineral || M.mob
                ? "Crystal"
                : M.drop === "berry"
                  ? "Berry"
                  : "Stone",
        age: 0,
      });
  }
  function I(M, T) {
    (m = i.season),
      (i.flash = i.rain && m !== 3 && T % 13 < 0.13),
      i.flash && !i.thunder && o("thunderRoll"),
      !!i.thunder !== i.flash &&
        (document.getElementById("world").style.filter = i.flash
          ? "brightness(1.8)"
          : "brightness(" + pref.luma + "%) saturate(" + pref.chroma + "%)"),
      (i.thunder = i.flash);
    for (let v of d) v.age += M;
    for (; d[0]?.age > 1; ) d.shift();
    if (!(T < g)) {
      for (
        g = T + 0.32,
          i.travel > 0 &&
            !i.swim &&
            (kn(i.x, i.z) === 1 || kn(i.x, i.z) === 4 || m === 3) &&
            ((y = -y || 1),
            f.push([
              i.x + y * 0.12 * Vu(i.facing),
              i.y,
              i.z - y * 0.12 * Zl(i.facing),
              i.facing,
              T,
            ]));
        f.length > 20 || f[0]?.[4] < T - 8;

      )
        f.shift();
      for (let v = l.length - 1; v >= 0; v--) {
        let b = l[v];
        b.due <= n() &&
          a(b) > 2 &&
          !h.builds.some((C) => Uu(C.x - b.x, C.z - b.z) < C.r + 1) &&
          (h.restore(b.id), l.splice(v, 1));
      }
      for (let v of u)
        if (a(v) < 26 && !v.full) {
          let b = t.nodes.find(
            (C) =>
              C.mob &&
              !C.dead &&
              !C.pet &&
              !C.npc &&
              !C.hostile &&
              !C.hidden &&
              Uu(C.x - v.x, C.z - v.z) < (v.bait ? 6 : 1.1),
          );
          b &&
            (Uu(b.x - v.x, b.z - v.z) > 1.1
              ? ((b.x += (v.x - b.x) * 0.18),
                (b.z += (v.z - b.z) * 0.18),
                (b.y = Ne(b.x, b.z)))
              : (h.harvest(b, i),
                (v.full = !0),
                (v.bait = !1),
                be("В силке добыча")));
        }
    }
  }
  function x(M, T) {
    M(
      p[m] + " \xB7 " + (i.rain ? (m === 3 ? "снег" : "гроза") : "ясно"),
      "Смена сезона каждые четыре дня. В лесу пни снова прорастают за трое суток.",
    ),
      M(
        "Подкрадывание",
        "Звери замечают вас с двух метров. Скорость ниже.",
        i.crouch ? "Встать" : "Присесть",
        () => ((i.crouch = !i.crouch), !0),
      );
    let v = l.find((b) => a(b) < 4);
    v &&
      T("Саженец на месте пня", "Посадить", { berry: 1 }, () => {
        v.due = Math.min(v.due, n() + 6);
      }),
      !i.swim &&
        !i.boat &&
        !i.indoors &&
        u.length < 20 &&
        T(
          "Охотничий силок",
          "Поставить",
          { wood: 2, planks: 1 },
          () => (u.push({ x: i.x, y: i.y, z: i.z }), !0),
        );
    for (let b of u.filter((C) => a(C) < 4))
      b.full
        ? M("Добыча", "Две порции мяса", "Забрать", () => {
            r("meat", 2), (b.full = !1);
          })
        : b.bait ||
          T("Приманка", "Положить", { berry: 1 }, () => {
            b.bait = !0;
          }),
        M("Силок", b.bait ? "С приманкой" : "Рядом", "Разобрать", () => {
          u.splice(u.indexOf(b), 1), r("wood", 2);
        });
    M(
      "Разведение",
      "Покормите пару взрослых приручённых животных и откройте \xABСпутники\xBB. Для скота есть раздел \xABФерма\xBB.",
    );
  }
  function R(M, T) {
    for (let b of l)
      a(b) < 30 &&
        (M("Stump", b.x, b.y, b.z),
        b.due - n() < 24 &&
          M(
            "Fir",
            b.x,
            b.y + 0.31,
            b.z,
            0,
            0.12 + 0.6 * Math.max(0, 1 - (b.due - n()) / 24),
          ));
    for (let b of u) a(b) < 25 && M("Snare", b.x, b.y, b.z);
    for (let [b, C, V, q] of f) M("Track", b, C + 0.016, V, q);
    for (let b of d) {
      let C = b.age ** 3;
      M(
        b.id,
        b.x + (i.x - b.x) * C,
        b.y + (i.y - b.y) * C + 0.3 + Math.abs(Zl(b.age * 7)) * (1 - C) + C,
        b.z + (i.z - b.z) * C,
        T * 5,
        0.25,
      );
    }
    if (i.indoors || i.dive) return;
    let v = i.hour > 18 || i.hour < 6;
    for (let b = 0; b < (i.rain ? (i.fxTier === 0 ? 32 : 85) : 14); b++) {
      let C = i.x + Zl(b * 9) * 6,
        V = i.z + Vu(b * 3.3) * 6;
      i.rain
        ? M(
            m === 3 ? "Wing" : "Drop",
            C + i.wind * Zl(T + b),
            i.y + 7 - ((T * (m === 3 ? 1 : 10) + b * 0.77) % 8),
            V,
            0,
            m === 3 ? 0.23 : 1,
            0.16,
          )
        : M(
            "Wing",
            C + Zl(T + b),
            i.y + 1.3 + 0.6 * Vu(b + T),
            V,
            T + b,
            v ? 0.23 : 0.57,
            T * 8,
            m === 2 ? 16737826 : 16777215,
          );
    }
  }
  return { draw: R, menu: x, tick: I, kill: S };
}
var { sin: ki, cos: Va, hypot: Y1, random: _p } = Math,
  $p =
    "Плотва,Карась,Окунь,Лещ,Карп,Щука,Форель,Судак,Сом,Хариус,Налим,Стерлядь,Лунный угорь,Грозовой карп,Золотой таймень".split(
      ",",
    ),
  em = ["Рыбалка", "Природа", "Ферма", "Легенды", "Ремёсла", "Сезоны"];
