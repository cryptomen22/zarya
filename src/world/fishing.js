function tm(i) {
  let {
      p: e,
      s: t,
      bag: n,
      game: r,
      changed: s,
      sound: o,
      earn: a,
      plus: c,
      wear: h,
      town: l,
      near: u,
      distance: f,
    } = i,
    d = n.counts,
    g = (t.valley ??= {
      records: {},
      catches: 0,
      cache: {},
      gear: {},
      stock: {},
      objects: [],
    }),
    y = () => 24 * (e.day - 1) + e.hour,
    m = () => [Math.round(e.x / 16) * 16, Math.round(e.z / 16) * 16],
    p = () => !e.ice && Ne(e.x, e.z) < Ye - 0.65,
    S = [],
    I = { ...i, v: g, inv: d, clock: y, deep: p, spot: m, hooks: S },
    x = 0,
    R = null;
  S.push(Qp(I)),
    S.push(Dp(I)),
    S.push(Hp(I)),
    S.push(Bp(I)),
    S.push(expedition(I)),
    S.push(createHunts(I));
  climate(e);
  function M(L, U, G) {
    if (L !== 6) return S[L - 7].menu(U, G);
    U(
      "Атлас \xB7 " + Object.keys(g.records).length + "/15",
      "На берегу возьмите удочку. При поклёвке нажмите удар. Затем подсекайте в зелёной зоне. Удочку улучшайте на верстаке.",
    ),
      U(
        "Наживка \xB7 " + (g.bait || 0),
        "Быстрее клюёт, выше шанс редкого улова. Расходуется по одной за заброс.",
      ),
      G("Две наживки", "Смешать", { berry: 2 }, () => {
        g.bait = (g.bait || 0) + 2;
      }),
      U(
        "Рыбацкий заказ \xB7 " + g.catches + "/3",
        "Поймайте три рыбы \xB7 12 монет и 20 опыта",
        "Сдать",
        () => {
          (g.catches -= 3), (t.gold += 12), a(20);
        },
        g.catches >= 3,
      ),
      U(
        "Улов \xB7 " + (d.fish || 0),
        "Рядом с торговцем \xB7 4 монеты за рыбу",
        "Продать",
        () => {
          d.fish--, (t.gold += 4);
        },
        u("Trader", 7) && d.fish > 0,
      );
    for (let [k, w, E] of [
      ["Raft", "Плот", { wood: 6 }],
      ["Skiff", "Лодка", { planks: 8, copperBar: 1 }],
    ])
      g.gear[k]
        ? U(
            w,
            "Войдите в воду. Управляйте джойстиком. Снасти работают на борту.",
            g.boat === k ? "Убрать" : "Спустить",
            () => ((g.boat = g.boat === k ? null : k), (e.dive = !1), !0),
            p() && !e.mount,
          )
        : u("Bench", 4)
          ? G(w, "Собрать", E, () => {
              g.gear[k] = 1;
            })
          : U(w, "Для сборки подойдите к верстаку");
    U(
      "Ныряние",
      "На глубине нажмите прыжок. Сундук открывается при подплытии. Ещё раз \u2014 всплыть.",
    ),
      $p.forEach((k, w) =>
        U(
          k +
            " \xB7 " +
            (w < 5
              ? "обычная"
              : w < 10
                ? "нечастая"
                : w < 12
                  ? "редкая"
                  : "легендарная"),
          (g.records[w] ? "Рекорд " + g.records[w] + " кг" : "Не поймана") +
            " \xB7 " +
            (w === 12
              ? "ночь"
              : w === 13
                ? "ливень"
                : w === 14
                  ? "ночь в реке"
                  : w % 2
                    ? "озеро"
                    : "река"),
        ),
      );
  }
  function T(L, U) {
    return (
      (L.tug = U),
      (L.tension = 0),
      (K("strain").style.left = "0%"),
      (K("pull").textContent = "Удар в зелёной зоне \xB7 " + L.left),
      (K("tension").hidden = !1),
      L
    );
  }
  function v(L, U) {
    if (L.tug) {
      if (Math.abs(L.tension - 0.5) > 0.235)
        return o("water"), be("Леска оборвалась"), null;
      if ((o("bite"), --L.left > 0)) return T(L, U);
      let E = L.kind,
        P = +((0.2 + _p() * 0.7) * (1 + E * 0.87)).toFixed(2);
      return (
        c("fish", g.magic?.luck ? 2 : 1),
        (g.records[E] = Math.max(g.records[E] || 0, P)),
        g.catches++,
        l.progress("fish"),
        a(14 + E, "fish"),
        h("rod"),
        s(),
        o("get"),
        (x = 2),
        (R = { ...e.float, kg: P, kind: E }),
        be($p[E] + " \xB7 " + P + " кг", 2500),
        null
      );
    }
    if (U < L.bite) return be("Рано! Ждите поклёвки"), null;
    let G = [],
      k = e.hour >= 18 || e.hour < 6,
      w = va(e.float.x, e.float.z) < 1.1;
    for (let E = 0; E < 15; E++)
      if (
        E === 12 ? k : E === 13 ? e.rain : E === 14 ? k && !w : !!(E % 2) === w
      )
        for (
          let P = 0;
          P <
          (E < 5 ? 12 : E < 10 ? 5 : E < 12 ? 2 : 1) +
            (L.bait && E >= 8 ? 3 : 0);
          P++
        )
          G.push(E);
    return (
      (L.kind = G[Math.floor(_p() * G.length)]),
      (L.left = L.kind >= 10 ? 3 : L.kind >= 5 ? 2 : 1),
      T(L, U)
    );
  }
  function b(L, U, G) {
    climate(e);
    let k = p();
    k || ((e.dive = !1), (g.boat = null)),
      (e.boat = g.boat),
      (e.swim = k && !e.boat),
      K("hud").classList.toggle("submerged", !!e.dive);
    let w = K("tension");
    if (
      (w.hidden === !!G?.tug && (w.hidden = !G?.tug),
      G?.tug &&
        ((G.tension =
          0.5 - 0.5 * Va((U - G.tug) * (3.12 - 0.24 * n.levels.rod))),
        (K("strain").style.left = G.tension * 100 + "%"),
        (K("pull").textContent = "Удар в зелёной зоне \xB7 " + G.left)),
      G && e.float
        ? ((e.float.phase = Math.min(1, (U - G.start) * 1.8)),
          (e.float.dip = G.signalled),
          (e.reel = G.tug
            ? ki(U * 13) * 0.18
            : ki(e.float.phase * Math.PI) * 0.8))
        : (e.reel = 0),
      (x = Math.max(0, x - L)),
      e.dive)
    ) {
      let [E, P] = m(),
        B = E + "," + P;
      !g.cache[B] &&
        Ne(E, P) < Ye - 1.9 &&
        Y1(E - e.x, P - e.z) < 1.8 &&
        ((g.cache[B] = 1),
        (t.gold += 9),
        c("iron"),
        s(),
        be("Затонувший сундук \xB7 9 монет и железо"),
        o("get"));
    }
    for (let E of S) E.tick?.(L, U);
  }
  let C = "",
    V = [];
  function q(L, U) {
    if (e.boat) {
      let G = e.travel > 0 ? 1 : 0.15;
      L(e.boat, e.x, Ye + 0.08 + 0.04 * ki(U * 3), e.z, e.yaw, 1);
      for (let k of [-1, 1])
        L(
          "Paddle",
          e.x,
          Ye + 0.52,
          e.z,
          e.yaw + (k < 0 ? Math.PI : 0) + k * G * ki(U * 5) * 0.46,
          1,
          -0.3 + G * 0.24 * Va(U * 5),
        );
    }
    if (x && R) {
      let G = Math.min(1, 2 - x),
        k = 1.6;
      L(
        "Fish",
        R.x * (1 - G) + G * (e.x - k * ki(e.yaw)),
        Ye + (e.y + 1.34 - Ye) * G + ki(G * 3.14),
        R.z * (1 - G) + G * (e.z - k * Va(e.yaw)),
        e.yaw,
        0.88 + Math.min(1.25, R.kg * 0.19),
        ki(U * 18) * 0.3,
        [
          15597547, 16763031, 11403144, 16772036, 16760689, 12451702, 16759728,
          13035263, 10061780, 11976703, 13010886, 15590399, 8570879, 12885247,
          16757028,
        ][R.kind],
      );
    }
    if (e.swim || e.boat || e.float) {
      let [G, k] = m(),
        w = Ne(G, k);
      if (
        (!g.cache[G + "," + k] && w < Ye - 1.9 && L("Chest", G, w, k, 0, 0.8),
        C !== G + "," + k)
      ) {
        (C = G + "," + k), (V = []);
        for (let E = 0; E < 22; E++) {
          let P = G + ki(E * 37) * 10,
            B = k + Va(E * 17) * 10,
            F = Ne(P, B);
          F < Ye - 1.3 && V.push([E, P, F, B]);
        }
      }
      for (let [E, P, B, F] of V)
        L("Kelp", P, B, F, E, 0.8 + 0.3 * ki(E)),
          L(
            "Fish",
            P + ki(U + E),
            Ye - 0.55 + 0.14 * ki(U + E),
            F + Va(U + E),
            U + E,
            1.1,
          );
    }
    for (let G of S) G.draw?.(L, U);
  }
  return { menu: M, hook: v, tick: b, draw: q, v: g, hooks: S };
}
var Wu = [
    [
      "Кузнец Мирон",
      "Smith",
      "Улучшай кирку первой. Хорошая жила окупит затраты.",
      "iron",
    ],
    [
      "Купчиха Лада",
      "Trader",
      "Заказы и товары найдёшь во вкладке \xABДеревня\xBB.",
      "planks",
    ],
    [
      "Староста Яна",
      "Trader",
      "С востока больше нет вестей. Выручишь нас?",
      "soup",
    ],
    [
      "Охотник Тихон",
      "Smith",
      "За рекой видели чудовищ. Лук бьёт на двадцать пять шагов.",
      "meat",
    ],
    [
      "Рыбачка Мира",
      "Trader",
      "Когда поплавок уйдёт под воду, сразу тяни!",
      "fish",
    ],
    [
      "Пахарь Борей",
      "Smith",
      "Бери мотыгу до посадки. Так кусты быстрее созреют.",
      "berry",
    ],
    ["Страж Айша", "Trader", "В сумерках держись поближе к огню.", "arrow"],
    [
      "Лекарь Лея",
      "Trader",
      "Жаркое вернёт силы. А от холода помогает броня.",
      "roast",
    ],
    [
      "Лесник Ян",
      "Smith",
      "В печи при мельнице из ягод готовят перекус для деревни.",
      "wood",
    ],
  ],
  nm = [
    [
      [-4.25, -0.63],
      [-4.95, 0],
      [-7.74, -0.8],
      [-4.9, 0],
      [-4.1, 1.9],
    ],
    [
      [4.4, 1.65],
      [4.8, 0],
      [7.8, 0.8],
      [4.75, 0],
      [3.51, -1.82],
    ],
    [
      [0.1, -3.4],
      [0, -5],
      [-0.76, -7.9],
      [0, -5],
      [-1.48, -2.15],
    ],
    [
      [-5, -5.7],
      [-7, -4.4],
      [-5, -3.55],
      [-3.6, -2.14],
    ],
    [
      [3.22, -2.14],
      [2.2, -3.75],
      [1.48, -2.67],
      [3.41, -0.7],
    ],
    [
      [-1.71, 4.36],
      [-2.6, 6.8],
      [-1.2, 8.6],
      [0.5, 5.17],
    ],
    [
      [1.2, 8.1],
      [-1.41, 10.1],
      [-1.9, 5.9],
      [1.77, 4.16],
      [2.72, 8.92],
    ],
    [
      [2.67, 3.73],
      [1.43, 2.29],
      [-0.2, 1.62],
      [0.12, 3.61],
    ],
    [
      [-4.55, 3.53],
      [-4.44, 1.67],
      [-4.05, -1.83],
      [-5.1, -3],
      [-4.56, 0.12],
    ],
  ];
function Pl(i, e) {
  let [t, n] = Wu[e],
    r = (h) => cn(i.x, i.z, 600 + e * 8 + h),
    [s, o] = nm[e][0],
    a = s + (r(0) - 0.5) * 0.65,
    c = o + (r(1) - 0.5) * 0.65;
  return {
    name: t,
    type: n,
    role: e,
    site: i,
    id: i.id + ":npc" + e,
    npc: !0,
    mob: !0,
    side: a < 0 ? -1 : 1,
    r: 0,
    x: i.x + a,
    y: i.y,
    z: i.z + c,
    base: c,
    route: nm[e],
    leg: 0,
    pace: 0.71 + 0.48 * r(2),
    rest: r(3) * 3,
    walkSeed: r(4),
    a: r(5) * Math.PI * 2,
    s: e === 6 ? 1.09 : 1,
  };
}
var nn = (i, e) => Math.hypot(i.x - e.x, i.z - e.z),
  K1 = ["Лагерь", "Посёлок", "Город"],
  sm = ["wood", "berry", "stone", "fish"],
  im = ["Лесник", "Пахарь", "Рудокоп", "Рыбак"],
  So = {
    fish: ["Рыболовный турнир", "Выловите 2 рыбы за 4 игровых часа", 2],
    bow: ["Стрельба", "Дважды попадите из лука за 4 игровых часа", 2],
    ride: ["Гонки на олене", "Проскачите 120 м за 4 игровых часа", 120],
  },
  X1 = ["Праздник урожая", "Караван", "Набег", "Ярмарка"];
function rm(i, e) {
  let t = Math.min(120, Math.floor((e - i.last) / 4));
  if (!(t <= 0)) {
    for (let n = 0; n < t; n++) {
      i.last += 4;
      let r = Math.floor(i.last / 24) + 1,
        s = i.stock;
      for (let o of i.jobs) {
        let a = sm[o];
        s[a] = Math.min(
          60 + i.rank * 10,
          (s[a] || 0) + (o === 1 && i.well ? 3 : 1),
        );
      }
      i.mill &&
        s.berry >= 2 &&
        (s.meal || 0) < 60 &&
        ((s.berry -= 2), (s.meal = (s.meal || 0) + 1)),
        s.wood >= 2 &&
          i.hp < 100 &&
          ((s.wood -= 2), (i.hp = Math.min(100, i.hp + 10))),
        i.last % 24 === 20 &&
          r % 4 === 2 &&
          (i.hp = Math.max(
            0,
            i.hp -
              Math.max(
                0,
                35 -
                  (i.trap ? 15 : 0) -
                  (i.gate && !i.open ? 10 : 0) -
                  (i.defended === r ? 35 : 0),
              ),
          )),
        i.last % 24 === 0 &&
          i.hp > 0 &&
          (i.tax = Math.min(100, i.tax + i.jobs.length + i.rank)),
        i.rank < 2 &&
          s.wood >= 12 &&
          s.stone >= 8 &&
          i.hp >= 75 &&
          ((s.wood -= 12), (s.stone -= 8), i.rank++);
    }
    t === 120 && (i.last = e - (e % 4));
  }
}
