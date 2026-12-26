var ft = {
  quality: 1,
  shadows: !1,
  adaptive: !0,
  ambience: 65,
  range: 88,
  sfx: 73,
  music: 42,
  sens: 81,
  muted: !1,
  meter: !1,
  skyTexture: !1,
  ...Io("config"),
};
ft.shadows = ft.shadows === !0 ? 2 : Number(ft.shadows) || 0;
ft.scale ??= 100;
ft.plants ??= ft.quality;
var eu = !1,
  np = !1;
try {
  np = sessionStorage.getItem("dawn.advice") === "1";
} catch {}
var {
    sound: Pt,
    unlock: _f,
    ambient: jb,
    volume: Db,
    test: Qb,
    pauseMix: g1,
  } = m1(ft),
  A = {
    x: -7,
    z: 10,
    yaw: 0,
    pitch: 0.14,
    facing: Vt,
    life: 100,
    food: 90,
    energy: 100,
    hour: 8.4,
    day: 1,
    ...kt.player,
    anim: "Idle",
    fpp: !0,
    item: "torch",
  },
  tu = kt.mode === "explore";
function b1() {
  tu && (A.life = A.food = A.energy = 100);
}
b1();
A.y = Ne(A.x, A.z);
var Qe = gp(kt),
  Kn = Qe.counts,
  ma,
  et,
  sn = null,
  nu = 0,
  M1 = 0,
  T1 = 0;
function Ki(i, e = !1) {
  _n?.id === "home" &&
    !Je.world.builds.some(
      (t) => t.type === "Cabin" && t.x === _n.x && t.z === _n.z,
    ) &&
    ($n.pop(), (_n = null), Ii >= $n.length && (Ii = 0)),
    Qe.reconcile(),
    et?.equip(),
    Pe &&
      !Pe.struck &&
      (Pe.cross ? "crossbow" : Pe.item) !== Qe.item &&
      ((Pe = null), (A.swing = 0)),
    Number.isInteger(i) &&
      (i !== Qe.selected && Pe && ((Pe = null), (A.swing = 0)),
      Qe.select(i),
      fr(),
      e &&
        (mu.includes(Qe.item)
          ? op()
          : be(De[Qe.item] || "Свободная рука", 800))),
    Qe.item !== "rod" && (sn = A.float = null),
    (A.legend = et?.s.legend && Qe.item === "sword"),
    (A.item = Qe.item),
    (A.grade = Qe.levels[A.item] || 1),
    (A.lit =
      Qe.slots[27] === "torch" || A.item === "torch" || A.item === "lantern"),
    (A.tool = mp[A.item]),
    ma.bar(),
    scheduleWorldSave();
}
function op(i) {
  if (A.mount || A.up) return be("Строить можно только на земле");
  if (!i && Je.world.builds.length >= 96)
    return be("Достигнут предел построек");
  (Kt = { type: i?.type || Qe.item, moving: i }),
    (ru = 0),
    (K("build").hidden = !1),
    (K("rotate").hidden = Kt.type === "Roof"),
    be(
      Kt.type === "Roof"
        ? "Подойдите к стене со стороны навеса"
        : "Зелёный силуэт \u2014 можно поставить",
    );
}
var _b = {
    hearth: "Печь",
    advice: "Перед входом",
    worlds: "Мои миры",
    journal: "Дневник долины",
    settings: "Настройки",
    about: "Об игре",
    paused: "Пауза",
    atlas: "Карта долины",
    inventory: "Рюкзак и крафт",
    dead: "Силы иссякли",
  },
  $n = [
    ["Лагерь", 1.34, 1.75],
    ["Пещера", 18, 0],
    ["Река", 145, 0],
    ...tn.slice(1).map((i) => [i.name, i.x, i.z]),
    ["Костёр", 0, 0],
  ],
  _n;
function lu(i) {
  _n && $n.pop(), (_n = i), $n.push([i.name, i.x, i.z]), (Ii = $n.length - 1);
}
var ho = new Set(
    tn
      .filter((i) => i.id === "camp" || kt.visited?.includes(i.id))
      .map((i) => i.id),
  ),
  Ii = Math.max(
    0,
    $n.findIndex((i) => i[0] === kt.destination),
  ),
  iu = !1,
  R1,
  cu = (i) => ({
    x: i.x,
    z: i.z,
    id: "home",
    kind: 4,
    name: "Мой дом",
    detail: "Собственный сруб",
  });
if (kt.pin) {
  let i = kt.pin.id === "home" ? cu(kt.pin) : pn(kt.pin.x, kt.pin.z);
  i && i.id === kt.pin.id && lu(i);
}
function $b(
  i = (_n && Ii === $n.length - 1 ? _n : null) ||
    tn.find((e) => e.name === $n[Ii][0]) ||
    tn[0],
) {
  let e = (t) => {
    if (t.kind !== void 0) return lu(t);
    Ii = $n.findIndex((n) => n[0] === t.name);
  };
  dm(
    A,
    ho,
    i,
    (t) => {
      e(t), Yt(), an(), be("Ориентир \u2022 " + t.name);
    },
    (t) => {
      if (ho.has(t.id)) {
        if (
          (fr(),
          (Pe = su = A.target = null),
          (A.swing = Qn = 0),
          (on = !1),
          Object.assign(A, {
            x: t.x,
            z: t.z + 3.6,
            yaw: 0,
            facing: Vt,
            pitch: 0.08,
            travel: 0,
          }),
          (A.y = Ne(A.x, A.z)),
          (A.up = !1),
          (sn = null),
          Je.arrive(A),
          !ms(A.x, A.z))
        ) {
          let n = A.z;
          e: for (let r = 0.55; r <= 9; r += 0.45)
            for (let s = 0; s < 2 * Vt; s += 0.27) {
              let o = t.x + pe(s) * r,
                a = n + Ue(s) * r;
              if (ms(o, a)) {
                (A.x = o), (A.z = a), (A.y = Ne(o, a));
                break e;
              }
            }
        }
        e(t), Yt(), an(), Pt("get"), be(t.name);
      }
    },
    ap,
    Je.world.builds.filter((t) => t.type === "Cabin").map(cu),
  );
}
function ip(i) {
  (iu = i), K("sprint").setAttribute("aria-pressed", String(i));
}
var x1,
  v1 = 12,
  Je,
  Zt = !0,
  Ke = "",
  Kt = null,
  ru = 0,
  su = null,
  Pe = null,
  co = 0,
  yi = !1,
  $f = 0,
  Qn = 0,
  on = !1,
  en = {},
  ua = 0,
  da = 0,
  Yi = null,
  ur = null,
  y1 = "",
  I1 = "",
  ou = !1,
  dr = 0,
  A1 = 0,
  ep = 0,
  uo = () => A.hour < 6 || A.hour >= 18,
  Fn = (i) => nt(i.x - A.x, i.z - A.z),
  au = (i, e) =>
    (i === "Bench" && jr(Je.world.builds, A.x, A.z)?.data.workshop) ||
    Je.nodes.some((t) => t.type === i && Fn(t) < e);
// Coalesce rapid inventory changes. Explicit saves still flush immediately.
let saveTimer = null;
function scheduleWorldSave() {
  if (!ou || pr || saveTimer !== null) return;
  saveTimer = setTimeout(an, 750);
}
function an() {
  clearTimeout(saveTimer);
  saveTimer = null;
  if (!ou || pr) return;
  let { gone: i, builds: e, pets: t } = Je.world.snapshot(),
    {
      x: n,
      z: r,
      yaw: s,
      pitch: o,
      life: a,
      food: c,
      energy: h,
      hour: l,
      day: u,
      facing: f,
    } = A;
  Ap({
    pin: _n && Ii === $n.length - 1 ? { x: _n.x, z: _n.z, id: _n.id } : null,
    player: {
      x: n,
      z: r,
      yaw: s,
      pitch: o,
      life: a,
      food: c,
      energy: h,
      hour: l,
      day: u,
      facing: f,
    },
    pets: t,
    journey: et.snapshot(),
    ...Qe.save(),
    visited: [...ho],
    destination: $n[Ii][0],
    gone: i,
    builds: e,
  }) || be("Браузер не разрешил сохранить мир"),
    (A1 = dr);
}
function rp() {
  resetLook();
  (A.guard = !1),
    K("guard").setAttribute("aria-pressed", "false"),
    ip(!1),
    (en = {}),
    (ua = da = 0),
    (Yi = ur = null),
    (yi = !1),
    (K("joy").firstElementChild.style.transform = "");
}
var hu,
  Nl,
  ap = !1;
