function om({ p: i, w: e, s: t, bag: n, plus: r, earn: s, banner: o }) {
  let a = (t.towns ??= {}),
    c = () => Math.floor(((i.day - 1) * 24 + i.hour) / 4) * 4,
    h = (p) =>
      (a[p.id] ??= {
        id: p.id,
        x: p.x,
        z: p.z,
        y: p.y,
        name: p.name,
        rep: 0,
        favor: {},
        gift: {},
        last: c(),
        stock: {},
        tax: 0,
        rank: 0,
        jobs: p.own ? [0] : [0, 1, 2, 3],
        hp: 100,
        stage: 0,
        own: !!p.own,
      }),
    l = 0,
    u = null,
    f = () => Object.values(a).sort((p, S) => nn(p, i) - nn(S, i))[0];
  function d() {
    for (let p of e.local) p.npc && nn(p.site, i) < 19 && h(p.site);
  }
  function g(p) {
    let S = t.contest;
    if (S) {
      if ((i.day - 1) * 24 + i.hour > S.end)
        delete t.contest, o("Время вышло \xB7 новый турнир завтра");
      else if (S.id === "ride" && i.mount?.type === "Deer") {
        let I = nn(i, S);
        I < 1.8 && y("ride", I), (S.x = i.x), (S.z = i.z);
      }
    }
    if (((l -= p), !(l > 0))) {
      (l = 0.65), d();
      for (let I of Object.values(a)) {
        rm(I, c());
        let x = nn(I, i);
        if (x > 36) continue;
        for (let [M, T, v] of [
          ["mill", "Mill", 1.25],
          ["well", "Well", 0.79],
          ["gate", "Posts", 2.35],
        ]) {
          if (!I[M]) continue;
          let b = I.id + ":" + M;
          if (e.local.some((L) => L.id === b)) continue;
          let C = e.visible.find((L) => L.id === b);
          if (C) {
            e.local.push(C);
            continue;
          }
          let V = I[M + "Pos"];
          if (!V) continue;
          let q = {
            ...V,
            id: b,
            type: T,
            town: I,
            name:
              M === "mill"
                ? "Мельница"
                : M === "gate"
                  ? "Ворота \xB7 рычаг"
                  : "Колодец",
            townProp: !0,
            r: v,
            a: 0,
            s: 1,
          };
          e.visible.push(q), e.local.push(q);
        }
        if (!I.own && I.stage === 5) {
          let M = e.visible.find((T) => T.id === I.id + ":wagon");
          M ||
            ((M = {
              type: "Wagon",
              townProp: !0,
              name: "Караван",
              x: I.x,
              z: I.z + 3,
              r: 0,
              s: 1,
              a: 0,
              id: I.id + ":wagon",
            }),
            e.visible.push(M),
            e.local.push(M)),
            I.route === 1 &&
              nn(i, M) < 5 &&
              (!I.gate || I.open || M.z < I.gatePos.z - 1.7) &&
              ((I.travel = Math.min(9, (I.travel || 0) + 0.65)),
              I.travel >= 9 &&
                ((I.route = 2),
                o("Обоз у заставы \xB7 проверьте тайник в \xABОбщине\xBB"))),
            (M.z = I.z + 3 + (I.travel || 0)),
            (M.y = Ne(M.x, M.z));
        }
        if (I.stage >= 1 && I.stage <= 3) {
          let M = e.mobs.find((T) => T.scout && T.site.id === I.id);
          M ||
            ((M = Pl(I, 3)),
            (M.scout = !0),
            (M.name = "Следопыт Родан"),
            (M.id = I.id + ":scout"),
            (M.x = I.stage === 3 ? i.x + 1 : I.x + 18),
            (M.z = I.stage === 3 ? i.z : I.z),
            (M.y = Ne(M.x, M.z)),
            e.visible.push(M),
            e.mobs.push(M),
            e.local.push(M));
        }
        if (I.own)
          for (let M = 0; M < I.jobs.length; M++) {
            let T = I.id + ":worker" + M,
              v = e.mobs.find((b) => b.id === T);
            v ||
              ((v = Pl(I, [8, 5, 0, 4, 7, 6][M])),
              (v.id = T),
              (v.x = I.x + (M % 2 ? 4 : -4)),
              (v.base = 3 - Math.floor(M / 2) * 3),
              (v.z = I.z + v.base),
              e.mobs.push(v),
              e.visible.push(v),
              e.local.push(v)),
              (v.name = im[I.jobs[M]] + " \xB7 " + Wu[v.role][0].split(" ")[1]);
          }
        I.stage === 1 &&
          nn(i, { x: I.x + 18, z: I.z }) < 4 &&
          ((I.stage = 2), o("Следопыт найден \xB7 откройте \xABОбщину\xBB")),
          I.stage === 3 &&
            x < 10 &&
            ((I.stage = 4),
            delete t.tracking,
            o("Отряд дома \xB7 откройте \xABОбщину\xBB"));
        let R = e.mobs.find(
          (M) =>
            M.hostile &&
            !M.dead &&
            !M.hidden &&
            !M.boss &&
            !M.keeper &&
            nn(M, I) < (I.trap ? 14 : 9),
        );
        R &&
          (!I.own || I.trap || I.hire === i.day) &&
          ((R.hp -= 1 + (I.trap ? 1 : 0) + (I.hire === i.day ? 2 : 0)),
          (R.bump = 0.2),
          R.hp <= 0 && (e.harvest(R, i), (I.defended = i.day)));
      }
    }
  }
  function y(p, S = 1) {
    let I = t.contest;
    I?.id === p &&
      ((I.score += S),
      I.score >= So[p][2]
        ? (a[I.town].rep++,
          (t.gold += 12),
          s(20),
          delete t.contest,
          o("Победа \xB7 12 монет и 1 доверие"))
        : p !== "ride" && o(So[p][0] + " \xB7 " + I.score + "/" + So[p][2]));
  }
  function m({ row: p, pay: S, focus: I }) {
    if (t.contest) {
      let v = t.contest;
      p(
        So[v.id][0] + " \xB7 " + Math.floor(v.score) + "/" + So[v.id][2],
        "Осталось " +
          Math.max(0, Math.ceil(15 * (v.end - ((i.day - 1) * 24 + i.hour)))) +
          " с игры",
        "Сойти",
        () => {
          delete t.contest;
        },
      );
    }
    d();
    let x = I?.npc ? h(I.site) : f(),
      R = e.builds.find((v) => v.type === "Cabin" && nn(i, v) < 6);
    if (
      (R &&
        !a.home &&
        (!x || nn(x, R) > 26) &&
        S(
          "Основать общину у сруба",
          "Основать",
          { wood: 6, stone: 4 },
          () => {
            let v = h({
              id: "home",
              x: R.x,
              z: R.z,
              y: R.y,
              name: "Мой очаг",
              own: !0,
            });
            (R.data.hall = !0), (v.rep = 5), s(20);
          },
          "found",
        ),
      !x)
    )
      return p(
        "Первые шаги",
        "Посетите деревню на карте или постройте сруб и откройте эту вкладку рядом с ним.",
      );
    rm(x, c());
    let M = nn(i, x);
    if (
      (p(
        x.name + " \xB7 " + K1[x.rank],
        "Доверие " +
          x.rep +
          " \xB7 прочность " +
          x.hp +
          "% \xB7 " +
          X1[i.day % 4] +
          " \xB7 " +
          Math.round(M) +
          " м",
      ),
      x.stage === 1 &&
        p(
          "Ищите следопыта в 18 м к востоку",
          "До следов " +
            Math.ceil(nn(i, { x: x.x + 18, z: x.z })) +
            " м \xB7 X " +
            Math.round(x.x + 18) +
            " / Z " +
            Math.round(x.z),
        ),
      M > 15 && !(x.stage === 2 && M < 24))
    )
      return p(
        "Вернитесь на площадь",
        "Управление и торговля доступны в радиусе 15 м.",
      );
    let T = I?.npc
      ? I
      : e.local
          .filter((v) => v.npc && v.site.id === x.id && !v.hidden)
          .sort((v, b) => nn(v, i) - nn(b, i))[0];
    if (T && !T.scout && !T.hidden && nn(T, i) < 7) {
      let v = T.role,
        [, , b, C] = Wu[v];
      p(
        T.name + " \xB7 дружба " + (x.favor[v] || 0),
        v === 2 && x.stage
          ? x.stage >= 4
            ? "Спасибо за помощь! Деревня в долгу перед тобой."
            : "Жду вестей от Родана."
          : b,
      ),
        x.gift[v] !== i.day &&
          S(
            "Подарок \xB7 +1 доверия",
            "Подарить",
            { [C]: 1 },
            () => {
              (x.gift[v] = i.day),
                x.rep++,
                (x.favor[v] = (x.favor[v] || 0) + 1);
            },
            "gift",
          ),
        v === 7 &&
          S(
            "Лечение до 100",
            "Лечиться",
            { gold: Math.max(1, 4 - (x.favor[v] || 0)) },
            () => {
              i.life = 100;
            },
            "heal",
          );
    }
    if (
      (i.day % 4 === 2 &&
        p(
          "Набег в 20:00",
          x.defended === i.day
            ? "Поселение защищено"
            : "Победите врага рядом с площадью между 18 и 20 часами.",
        ),
      !x.own && x.stage === 2)
    ) {
      p(
        "Родан \xB7 \xABПомоги вернуться к своим\xBB",
        "Доведите следопыта до площади.",
        "Проводить",
        () => ((x.stage = 3), !0),
        !0,
        "escort",
      );
      return;
    }
    if (!x.own) {
      if (
        (x.stage === 3 &&
          p("Доведите Родана домой", "Вернитесь к деревенскому костру."),
        x.stage ||
          (p(
            "Яна \xB7 \xABПропал следопыт. Найдёшь его?\xBB",
            "Вернуть отряд за 18 монет и 3 доверия.",
            "Пойду",
            () => {
              (x.stage = 1), (t.tracking = x.id);
            },
            !0,
            "search",
          ),
          S(
            "Или снарядить поисковый отряд \xB7 +1 доверия",
            "Снабдить",
            { meal: 3, torch: 1 },
            () => {
              (x.stage = 5), x.rep++, s(10);
            },
            "send",
          )),
        x.stage === 4 &&
          p(
            "Яна \xB7 \xABВсе вернулись!\xBB",
            "18 монет \xB7 3 доверия",
            "Награда",
            () => {
              (t.gold += 18), (x.rep += 3), (x.stage = 5), s(35);
            },
            !0,
            "reward",
          ),
        x.stage === 5 &&
          (x.route ||
            p(
              "Обоз Лады",
              "Проводите повозку от площади до южной заставы.",
              "Сопровождать",
              () => ((x.route = 1), !0),
              !0,
              "wagon",
            ),
          x.route === 1 &&
            p(
              "Сопровождение \xB7 " + Math.floor(x.travel || 0) + " / 9 м",
              x.gate && !x.open
                ? "Откройте ворота."
                : "Идите за повозкой на юг, держитесь не дальше 5 м.",
            ),
          x.route === 2 &&
            p(
              "Тайник под заставой",
              "Награда \xB7 3 звёздной руды и 10 монет",
              "Открыть",
              () => {
                (x.route = 3), r("star", 3), (t.gold += 10), x.rep++;
              },
              nn(i, { x: x.x, z: x.z + 12 }) < 4,
              "cache",
            ),
          x.route === 3 &&
            i.day % 4 === 3 &&
            x.lost !== i.day &&
            p(
              "Сбежавший олень",
              "Приведите осёдланного оленя к торговцам. За помощь заплатят 12 монет. Олень останется у вас.",
              "Показать",
              () => {
                (x.lost = i.day), (t.gold += 12);
              },
              i.mount?.type === "Deer",
              "lost",
            )),
        x.stage === 5 &&
          !x.secret &&
          S(
            "Тайна жилы \xB7 обмен у старосты",
            "Раскрыть",
            { iron: 2, copper: 2 },
            () => {
              r("star", 2),
                (x.secret = !0),
                s(25),
                o("Получено 2 ед. звёздной руды");
            },
            "secret",
          ),
        i.day % 4 === 1 &&
          x.caravan !== i.day &&
          S(
            "Караван \xB7 3 железа",
            "Купить",
            { gold: 5 },
            () => {
              (x.caravan = i.day), r("iron", 3);
            },
            "caravan",
          ),
        i.day % 4 === 0 &&
          x.feast !== i.day &&
          p(
            "Праздничный стол",
            "Сытность и силы восстановятся",
            "Поесть",
            () => {
              (x.feast = i.day), (i.food = i.energy = 100);
            },
            !0,
            "feast",
          ),
        x.hire !== i.day &&
          S(
            "Усилить ночной дозор до полуночи",
            "Нанять",
            { gold: 3 },
            () => {
              x.hire = i.day;
            },
            "hire",
          ),
        x.hunt !== i.day &&
          p(
            "Награда за голову",
            "Победите монстра после принятия задания \xB7 7 монет",
            x.hunting ? "Сдать" : "Взять",
            () => {
              x.hunting
                ? ((x.hunt = i.day),
                  (x.hunting = !1),
                  (x.kill = !1),
                  (t.gold += 7),
                  x.rep++)
                : (x.hunting = !0);
            },
            !x.hunting || x.kill,
            "hunt",
          ),
        !t.contest && x.tournament !== i.day)
      )
        for (let [v, [b, C]] of Object.entries(So))
          p(
            b,
            C + " \xB7 приз 12 монет",
            "Начать",
            () => (
              (x.tournament = i.day),
              (t.contest = {
                id: v,
                town: x.id,
                x: i.x,
                z: i.z,
                end: (i.day - 1) * 24 + i.hour + 4,
                score: 0,
              }),
              o(C),
              !0
            ),
            v === "ride"
              ? i.mount?.type === "Deer"
              : !!n.counts[v === "fish" ? "rod" : "bow"],
            "contest-" + v,
          );
      if (
        (x.dice !== i.day
          ? p(
              "Кости \xB7 раз в день",
              "Бросьте 4 или больше и получите 4 монеты",
              "Бросить",
              () => {
                (x.roll = 1 + Math.floor(Math.random() * 6)),
                  (x.dice = i.day),
                  x.roll >= 4 && (t.gold += 4);
              },
              !0,
              "dice",
            )
          : p(
              "Выпало " + x.roll,
              x.roll >= 4 ? "Вы выиграли 4 монеты" : "Новый бросок завтра",
            ),
        x.forge !== i.day)
      ) {
        let v = u?.id === x.id;
        if (
          (p(
            "Кузнечный турнир \xB7 приз 2 меди",
            "Нажмите, когда метка в золотой зоне",
            v ? "Удар!" : "Начать",
            () => {
              if (!v) {
                u = { id: x.id };
                return;
              }
              let b = document.getElementById("timing"),
                V =
                  (b.firstChild.getBoundingClientRect().left -
                    b.getBoundingClientRect().left) /
                  b.clientWidth,
                q = V >= 0.36 && V <= 0.64;
              q && r("copper", 2),
                o(q ? "Точно! +2 меди" : "Мимо \xB7 попробуйте завтра"),
                (x.forge = i.day),
                (u = null);
            },
            !0,
            "timing",
          ),
          v)
        ) {
          let b = document.createElement("div");
          (b.id = "timing"),
            b.append(document.createElement("i")),
            document
              .querySelector("#entries")
              .lastElementChild.firstChild.append(b);
        }
      }
    }
    if (
      (p(
        "Ратуша \xB7 работников " + x.jobs.length,
        "Каждые 4 игровых часа пополняется склад. При 12 дерева и 8 камня посёлок растёт автоматически.",
      ),
      x.own &&
        x.jobs.length < 6 &&
        S(
          "Новый житель",
          "Пригласить",
          { meal: 1, wood: 3 },
          () => {
            x.jobs.push(x.jobs.length % 4);
          },
          "recruit",
        ),
      x.own || x.rep >= 3)
    ) {
      for (let [v, b] of x.jobs.entries())
        p(
          "Работник " + (v + 1) + " \xB7 " + im[b],
          De[sm[b]],
          "Сменить",
          () => {
            x.jobs[v] = (b + 1) % 4;
          },
          !0,
          "job" + v,
        );
      p(
        "Налоги \xB7 " + x.tax,
        "Поступают в полночь",
        "Собрать",
        () => {
          (t.gold += x.tax), (x.tax = 0);
        },
        !!x.tax,
        "tax",
      );
      for (let [v, b] of Object.entries(x.stock))
        b &&
          p(
            De[v] + " \xD7 " + b,
            "Общий склад",
            "Забрать",
            () => {
              r(v, b), (x.stock[v] = 0);
            },
            !0,
            "stock-" + v,
          );
      for (let v of ["wood", "stone"])
        S(
          "Пополнить склад",
          "Внести",
          { [v]: 4 },
          () => {
            x.stock[v] = (x.stock[v] || 0) + 4;
          },
          "give-" + v,
        );
      x.gate &&
        p(
          "Рычаг южных ворот",
          x.open ? "Проезд открыт" : "Ворота закрыты \xB7 защита от набега",
          x.open ? "Закрыть" : "Открыть",
          () => {
            x.open = !x.open;
          },
          Math.abs(i.z - x.gatePos.z) > 0.65 ||
            Math.abs(i.x - x.gatePos.x) > 1.26,
          "lever",
        );
      for (let [v, b, C] of [
        ["well", "Колодец \xB7 утроить сбор ягод", { stone: 5 }],
        [
          "mill",
          "Мельница с печью \xB7 2 ягоды \u2192 перекус",
          { wood: 5, stone: 3, Furnace: 1 },
        ],
        ["trap", "Ловушки \xB7 урон врагам", { iron: 2 }],
        ["gate", "Частокол \xB7 защита от набегов", { wood: 8 }],
      ])
        if (x[v]) p(b, "Построено");
        else {
          let V = null;
          if (
            v === "gate" &&
            ((V = { x: x.x, z: x.z + 11, y: Ne(x.x, x.z + 11) }),
            V.y < Ye ||
              nn(i, V) < 2.7 ||
              e.local.some(
                (q) =>
                  q.r &&
                  !q.dead &&
                  Math.abs(q.x - V.x) < q.r + 2.4 &&
                  Math.abs(q.z - V.z) < q.r + 0.4,
              ))
          ) {
            p(b, "Освободите южный въезд в 11 м от площади.");
            continue;
          }
          if (v === "mill" || v === "well") {
            for (let q = 0; q < 18; q++) {
              let L = x.x + (v === "mill" ? -1 : 1) * ((q % 3) + 1.5),
                U = x.z + 8 + Math.floor(q / 3),
                G = Ne(L, U);
              if (
                !(
                  G < Ye ||
                  Math.hypot(L - i.x, U - i.z) < 2 ||
                  e.local.some(
                    (k) => k.r && !k.dead && nn(k, { x: L, z: U }) < k.r + 1.65,
                  ) ||
                  ["wellPos", "millPos"].some(
                    (k) => x[k] && nn(x[k], { x: L, z: U }) < 3,
                  )
                )
              ) {
                V = { x: L, z: U, y: G };
                break;
              }
            }
            if (!V) {
              p(b, "Освободите площадку южнее центра");
              continue;
            }
          }
          S(
            b,
            "Построить",
            C,
            () => {
              (x[v] = !0), V && (x[v + "Pos"] = V);
            },
            v,
          );
        }
    } else
      p(
        "Доступ к складу и работникам",
        "Заслужите 3 доверия за подарки и задания.",
      );
  }
  return {
    render: m,
    tick: g,
    progress: y,
    victory() {
      for (let p of Object.values(a))
        p.hunting && (p.kill = !0),
          nn(i, p) < 16 && i.hour >= 18 && (p.defended = i.day);
    },
    discount() {
      let p = f();
      return p && nn(p, i) < 15 && p.rep >= 3 ? 1 : 0;
    },
  };
}
function ku(i, e, t, n, r = !1) {
  let [s, o] = Gn(i, e, t);
  if (Math.abs(s) > 4 + n || Math.abs(o) > 4 + n) return false;
  return (r && i.data.loft && s > 0.68 - n && o < -0.4 + n) ||
    (i.data.porch &&
      Math.abs(Math.abs(s) - 1.84) < 0.108 + n &&
      Math.abs(o - 2.7) < 0.56 + n)
    ? !0
    : Math.abs(s) > 2.13 + n || Math.abs(o) > 2.13 + n
      ? !1
      : !!(
          Math.abs(s) > 1.87 - n ||
          o < -1.87 + n ||
          (o > 1.87 - n && (r || !i.data.open || Math.abs(s) > 0.72 - n)) ||
          (!r &&
            ((i.data.workshop && Math.abs(s) < 0.74 + n && o < -1.16 + n) ||
              (i.data.loft &&
                Math.abs(s - 1.31) < 0.38 + n &&
                o < -1.33 + n))) ||
          (!r &&
            i.data.furniture &&
            ((Math.abs(s + 1.31) < 0.49 + n && Math.abs(o + 0.72) < 0.93 + n) ||
              (Math.abs(s - 1.35) < 0.49 + n && Math.abs(o - 0.66) < 0.37 + n)))
        );
}
function jr(i, e, t) {
  return i.find(
    (n) => n.type === "Cabin" && Gn(n, e, t).every((r) => Math.abs(r) <= 2.09),
  );
}
var Nu = (i) => (i.day - 1) * 24 + i.hour,
  Z1 = ["Путь", "Снаряжение", "Дом", "Спутники", "Деревня", "Община", ...em],
  Fu = {
    craft: "Ремесленник",
    fish: "Первый улов",
    farm: "Садовник",
    house: "Свой очаг",
    friend: "Доброе сердце",
    victory: "Защитник",
    boss: "Гроза древних",
    trade: "Караванщик",
    child: "Потомство",
  },
  P1 = {
    strength: ["Сила", "+1 к урону"],
    vigor: ["Дыхание", "Бег тратит на 15% меньше сил"],
    forage: ["Собиратель", "+1 к добыче дерева и камня"],
  },
  Jl = [
    ["wood", 5, 8],
    ["stone", 4, 10],
    ["soup", 1, 16],
    ["ore", 3, 22],
    ["roast", 2, 18],
  ];
