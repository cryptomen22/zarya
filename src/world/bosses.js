var Au = {
  maples: "Королева пауков",
  peak: "Северный призрак",
  shore: "Панцирник",
};
function Hp({
  p: i,
  s: e,
  v: t,
  clock: n,
  game: r,
  bag: s,
  inv: o,
  plus: a,
  earn: c,
  near: h,
  distance: l,
  sound: u,
}) {
  let f = (t.trophies ??= {}),
    d = 0;
  function g(S) {
    !S.hunt &&
      S.boss &&
      ((f[S.name] = 1),
      Object.keys(Au).every((I) => f[Au[I]]) &&
        !t.relic &&
        ((t.relic = !0), c(100), (e.gold += 50)));
  }
  function y(S, I) {
    (i.action = Math.max(0, (i.action || 0) - S)),
      (i.sleep = Math.max(0, (i.sleep || 0) - S)),
      (i.elixir = n() < (t.powerUntil || 0)),
      (i.rune = t.rune || 0),
      (i.relic = t.relic),
      i.sitting && (i.travel > 0.001 || i.anim === "Jump") && (i.sitting = !1),
      i.sitting && (i.energy = Math.min(100, i.energy + S * 16));
    let x = pn(i.x, i.z);
    x?.kind === 3 &&
      Math.abs(i.z - x.z - 7) < 0.5 &&
      Math.abs(i.x - x.x) < 1.2 &&
      I > d &&
      i.y - Ne(i.x, i.z) < 0.16 &&
      ((d = I + 6),
      (i.snared = 1.7),
      be("Ловушка! Движение замедлено"),
      u("metal")),
      (i.snared = Math.max(0, (i.snared || 0) - S));
  }
  function m(S, I) {
    S(
      "Три печати \xB7 " + (t.relic ? "Финал" : "Путь хранителей"),
      t.relic
        ? "Долина свободна. Получена реликвия ветра \xB7 +3 к урону меча."
        : "Победите троих стражей у камней ветров. Вторую половину боя они проводят в ярости.",
    );
    for (let [x, R] of Object.entries(Au)) {
      let M = tn.find((T) => T.id === x);
      S(
        (f[R] ? "\u2713 " : "") + R,
        M.name +
          " \xB7 " +
          Math.round(l(M)) +
          " м \xB7 " +
          M.x +
          ", " +
          (M.z - 6),
      );
    }
    S("Трофеи", Object.keys(f).join(" \xB7 ") || "Победите первого босса"),
      S(
        "Экспедиции",
        "Ищите башни у руин, крепления старой шахты в гротах и шипы подземелья. Перепрыгните их или обойдите по краю.",
      ),
      h("Fire", 4) &&
        !i.burning &&
        S(
          "Привал",
          "Вид от третьего лица. Для подъёма начните движение.",
          "Сесть",
          () => ((i.fpp = !1), (i.sitting = !0), !0),
        ),
      h("Bench", 4) &&
        o.sword &&
        !t.rune &&
        I(
          "Руна жара \xB7 меч +2",
          "Зачаровать",
          { turquoiseBar: 3, starBar: 1 },
          () => {
            t.rune = 2;
          },
        ),
      h("Furnace", 4)
        ? (I(
            "Настой силы \xB7 +2 на 4 игровых часа",
            "Сварить",
            { berry: 2, ore: 1 },
            () => {
              t.powerUntil = n() + 4;
            },
          ),
          I("Отвар жизни \xB7 +40", "Выпить", { berry: 4, milk: 1 }, () => {
            (i.life = Math.min(100, i.life + 40)), (i.action = 1);
          }))
        : S(
            "Алхимия и зачарование",
            "Подойдите к печи для отваров, к верстаку с мечом для руны.",
          );
  }
  function p(S, I) {
    let x = pn(i.x, i.z);
    x?.kind === 3 &&
      l(x) < 30 &&
      S("Spikes", x.x, Ne(x.x, x.z + 7), x.z + 7, 0, 1);
    for (let R of r.mobs)
      !R.hunt &&
        R.boss &&
        !R.dead &&
        l(R) < 30 &&
        S(
          "Circlet",
          R.x,
          R.y +
            (R.type === "Spinner"
              ? 1.1
              : R.type === "Wisp"
                ? 3.2
                : R.type === "Cinder"
                  ? 1.34
                  : 2.5) +
            0.13 * Math.sin(I * 3),
          R.z,
          I,
          1.42,
        );
  }
  return { kill: g, tick: y, menu: m, draw: p };
}
var Eu = [
    "wheat",
    "carrot",
    "potato",
    "squash",
    "corn",
    "beet",
    "flax",
    "tomato",
  ],
  jp = {
    Hen: ["Курица", "egg"],
    Cow: ["Корова", "milk"],
    Ewe: ["Овца", "wool"],
    Pig: ["Свинья", "meat"],
  };
